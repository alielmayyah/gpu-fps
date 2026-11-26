// Live price lookups for the Prices tab, served by the Vite dev and preview servers
// at /api/prices and /api/fx. The page itself is static, and browsers do not let it
// read other shops directly, so these requests run here in Node instead.
//
// Only sources that answer ordinary requests are fetched: Shopify shops (through their
// public search endpoint), WooCommerce shops (public Store API), server-rendered search
// pages (Noon, B.TECH, Sigma, OpenCart and CS-Cart shops, Qarenly), and eBay UK through
// eBay's official Browse API. eBay needs a free developer key in .env:
//   EBAY_CLIENT_ID=...
//   EBAY_CLIENT_SECRET=...
// Dubizzle, Jumia, Amazon and the rest block automated requests, so the page links to
// their searches instead of fetching them.

import { lookup } from 'node:dns/promises';
import { get as httpsGet } from 'node:https';
import { BlockList, isIP } from 'node:net';

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
const STOCK_TTL = 2 * 60 * 1000;
const CACHE_MAX = 300;
const EMPTY_TTL = 60 * 1000;
const cache = new Map();

// Caches the promise itself, so identical requests that arrive together share one fetch.
// Failures are not kept, empty lists only briefly, and the oldest entries go first.
function cached(key, ttl, fn) {
  const hit = cache.get(key);
  if (hit && (hit.pending || Date.now() - hit.t < (Array.isArray(hit.v) && !hit.v.length ? Math.min(ttl, EMPTY_TTL) : ttl))) return hit.p;
  const entry = { pending: true, t: Date.now(), v: undefined, p: null };
  entry.p = Promise.resolve().then(fn).then(
    v => { entry.pending = false; entry.t = Date.now(); entry.v = v; return v; },
    e => { if (cache.get(key) === entry) cache.delete(key); throw e; });
  cache.delete(key);
  cache.set(key, entry);
  while (cache.size > CACHE_MAX) cache.delete(cache.keys().next().value);
  return entry.p;
}

// A bot check or "please wait" page instead of results. Nothing is done to get past it;
// the error just says so, and it is not cached.
const CHALLENGE = /_cf_chl_opt|<title>\s*(just a moment|attention required|access denied|verify you are human|security check|are you a robot)/i;

async function getText(url, opts = {}) {
  const host = new URL(url).hostname;
  const r = await fetch(url, {
    ...opts,
    headers: { 'user-agent': UA, 'accept-language': 'en-GB,en;q=0.9', ...(opts.headers || {}) },
    signal: AbortSignal.timeout(15000),
  });
  if (!r.ok) throw new Error(`${host} answered ${r.status}`);
  const text = await r.text();
  if (text.length < 200000 && CHALLENGE.test(text.slice(0, 20000))) throw new Error(`${host} sent a bot check page instead of results`);
  return text;
}

async function getJSON(url, opts = {}) {
  const text = await getText(url, { ...opts, headers: { accept: 'application/json', ...(opts.headers || {}) } });
  try { return JSON.parse(text); } catch (e) { throw new Error(`${new URL(url).hostname} sent an unexpected page`); }
}

const safe = u => /^https?:\/\//i.test(u || '') ? u : null;

const decode = s => String(s || '')
  .replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'")
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ');

// Retailer links can come from an aggregator. Only connect to public HTTPS
// addresses and pin the DNS result for each connection, including redirects.
const nonPublic = new BlockList();
for (const [ip, bits] of [
  ['0.0.0.0', 8], ['10.0.0.0', 8], ['100.64.0.0', 10], ['127.0.0.0', 8],
  ['169.254.0.0', 16], ['172.16.0.0', 12], ['192.0.0.0', 24], ['192.0.2.0', 24],
  ['192.88.99.0', 24], ['192.168.0.0', 16], ['198.18.0.0', 15], ['198.51.100.0', 24],
  ['203.0.113.0', 24], ['224.0.0.0', 3],
]) nonPublic.addSubnet(ip, bits);

async function retailerPage(url, redirects = 2) {
  const target = new URL(url);
  if (target.protocol !== 'https:' || target.port || target.username || target.password
      || !target.hostname.includes('.') || isIP(target.hostname)) return '';
  const addresses = await lookup(target.hostname, { all: true, family: 4 });
  if (!addresses.length || addresses.some(({ address }) => nonPublic.check(address))) return '';
  return new Promise((resolve, reject) => {
    const req = httpsGet(target, {
      agent: false,
      autoSelectFamily: false,
      lookup: (_host, _opts, callback) => callback(null, addresses[0].address, 4),
      headers: { 'user-agent': UA, 'accept-language': 'en-GB,en;q=0.9' },
      signal: AbortSignal.timeout(8000),
    }, res => {
      if (res.statusCode === 404 || res.statusCode === 410) {
        res.destroy();
        resolve(null);
        return;
      }
      if (redirects && [301, 302, 303, 307, 308].includes(res.statusCode) && res.headers.location) {
        res.destroy();
        try { resolve(retailerPage(new URL(res.headers.location, target), redirects - 1)); }
        catch (e) { reject(e); }
        return;
      }
      if (res.statusCode !== 200 || !/^text\/html\b/i.test(res.headers['content-type'] || '')) {
        res.destroy();
        resolve('');
        return;
      }
      const chunks = [];
      let size = 0;
      res.on('data', chunk => {
        size += chunk.length;
        if (size > 3_000_000) req.destroy(new Error('Product page exceeded size limit'));
        else chunks.push(chunk);
      });
      res.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
      res.on('error', reject);
    });
    req.on('error', reject);
  });
}

function retailerStock(html) {
  const signals = [];
  const add = value => {
    const status = String(value || '').split('/').pop().toLowerCase().replace(/[^a-z]/g, '');
    if (status === 'instock') signals.push(true);
    if (/^(outofstock|soldout|discontinued|backorder|preorder|presale)$/.test(status)) signals.push(false);
  };
  const inspect = node => {
    if (!node || typeof node !== 'object') return;
    if (Array.isArray(node)) { node.forEach(inspect); return; }
    inspect(node['@graph']);
    if (![node['@type']].flat().some(type => /(?:^|\/)Product$/i.test(type))) return;
    add(node.availability);
    for (const offer of [node.offers].flat()) add(offer?.availability);
  };
  for (const script of html.matchAll(/<script\b[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)) {
    try { inspect(JSON.parse(script[1])); } catch { /* Other stock signals may still be present. */ }
  }
  for (const tag of html.matchAll(/<(?:link|meta)\b[^>]*\bitemprop=["']availability["'][^>]*>/gi)) {
    add(tag[0].match(/\b(?:href|content)=["']([^"']+)["']/i)?.[1]);
  }
  const markup = html.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, '');
  for (const button of markup.matchAll(/<button\b([^>]*)>([\s\S]*?)<\/button>/gi)) {
    const label = decode(button[2]).replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
    if (/^(?:out of stock|sold out|المنتج غير متوفر|نفد المخزون)[!.]?$/i.test(label)) signals.push(false);
    if (/\bsingle_add_to_cart_button\b/i.test(button[1]) && !/\bdisabled\b/i.test(button[1])) signals.push(true);
  }
  // The product:availability social tag can disagree with the purchase state.
  return signals.includes(false) ? false : signals.includes(true) ? true : null;
}

let stockRunning = 0;
const stockQueue = [];
async function verifyStock(item) {
  if (!item.verifyStock || item.inStock === false) return item.inStock;
  return cached('stock|' + item.url, STOCK_TTL, async () => {
    if (stockRunning >= 8) await new Promise(resolve => stockQueue.push(resolve));
    else stockRunning++;
    try {
      const page = await retailerPage(item.url);
      return page === null ? false : retailerStock(page);
    }
    catch { return null; }
    finally {
      const next = stockQueue.shift();
      if (next) next();
      else stockRunning--;
    }
  });
}

// ---------- matching: keep listings for this exact card, drop laptops and parts ----------

// Lower-case, punctuation to spaces, and split glued family/number/suffix runs
// ("rx7800xt" -> "rx 7800 xt", "rtx5060ti" -> "rtx 5060 ti"). A single letter glued to
// digits stays whole, so Intel model names such as "b580" and "a770" survive. Memory
// sizes are then joined back into one token: "16 GB", "16gb", "16G" -> "16gb".
const norm = s => ' ' + String(s || '').toLowerCase()
  .replace(/[^a-z0-9]+/g, ' ')
  .replace(/([a-z]{2,})(?=\d)/g, '$1 ')
  .replace(/(\d)(?=[a-z])/g, '$1 ')
  .replace(/(\d+) gb\b/g, '$1gb')
  .replace(/(\d+) g\b/g, (m, n) => (+n >= 2 && +n <= 32 ? n + 'gb' : m))
  .replace(/ +/g, ' ').trim() + ' ';
const SUFFIXES = ['ti', 'super', 'xt', 'xtx', 'gre'];
// Whole laptops and PCs, and cards sold only with a PC ("Build ONLY", "with Full PC").
// Needs a strong signal, since card titles often say
// "for desktop PC", "Ryzen-ready" or "144Hz ready".
const SYSTEMS = /\b(laptop|notebook|ssd|\d+ ?tb|\d+gb (ddr ?\d+ )?ram|core i\d|core ultra|i[3579] \d{4,5}|ryzen [3579] \d{4}|\d+( \d)? ?inch|gaming pc|desktop pc build|full pc|build only|with pc build|prebuilt|pre built|all in one|legion|loq|victus|zephyrus|alienware|tuf gaming [af]\d+|rog strix [gs]\d+|katana|raider)\b/;
// Parts and broken cards: a part word leading the title or followed by "only"/"for",
// or a phrase that says the card does not work.
const JUNK_WORD = '(?:replacement )?(?:backplate|fans?|bracket|support bracket|waterblock|water block|cooler|heatsink|shroud|riser|cable|sticker)';
const JUNK = new RegExp(`^ (?:gpu |graphics card )?${JUNK_WORD} |\\b${JUNK_WORD} only\\b|\\b(?:backplate|bracket|waterblock|water block|shroud|riser|cable) for\\b|\\bcompatible (?:\\w+ ){0,2}${JUNK_WORD} |\\b(?:box only|empty box|faulty|for parts|not working|spares|broken)\\b`);

// The run of suffix tokens right after the model number, e.g. "4070 ti super" -> "super,ti".
const suffixSet = (toks, i) => {
  const out = [];
  for (let j = i + 1; j < toks.length && SUFFIXES.includes(toks[j]); j++) out.push(toks[j]);
  return [...new Set(out)].sort().join(',');
};

export function matcher(q, { all = false } = {}) {
  const nq = norm(q);
  const toks = nq.trim().split(' ');
  const mi = toks.findIndex(t => /^\d{3,5}$/.test(t) || /^[a-z]\d{3}$/.test(t));
  const model = mi >= 0 ? toks[mi] : null;
  const want = mi >= 0 ? suffixSet(toks, mi) : '';
  const family = toks.find(t => ['rtx', 'gtx', 'rx', 'arc', 'gt'].includes(t));
  const mem = (nq.match(/ (\d+)gb /) || [])[1];
  const wantsSystem = SYSTEMS.test(nq);
  return title => {
    const t = norm(title);
    if (model) {
      const tt = t.trim().split(' ');
      const at = tt.indexOf(model);
      if (at < 0) return false;
      if (suffixSet(tt, at) !== want) return false;
    } else if (!toks.every(w => t.includes(' ' + w + ' '))) return false;
    const alias = { rtx: / geforce /, gtx: / geforce /, rx: / radeon /, arc: / intel / }[family];
    if (family && !t.includes(' ' + family + ' ') && !(alias && alias.test(t))) return false;
    if (mem) { const other = [...t.matchAll(/ (\d+)gb /g)].map(m => m[1]).filter(x => +x >= 2 && +x <= 32); if (other.length && !other.includes(mem)) return false; }
    if (!all && !wantsSystem && SYSTEMS.test(t)) return false;
    if (!all && JUNK.test(t)) return false;
    return true;
  };
}

// ---------- sources ----------

// Shopify's search returns at most 10 products, often laptops first, so it searches
// twice (as typed, and with "graphics card" added) and merges the results.
const shopify = (host) => async (q) => {
  const one = async term => {
    const url = `https://${host}/search/suggest.json?q=${encodeURIComponent(term)}&resources[type]=product&resources[limit]=10&resources[options][unavailable_products]=last`;
    const j = await getJSON(url);
    const list = j?.resources?.results?.products;
    return Array.isArray(list) ? list : [];
  };
  const lists = await Promise.allSettled([one(q), one(q + ' graphics card')]);
  if (lists.every(l => l.status === 'rejected')) throw lists[0].reason;
  const seen = new Set();
  const products = lists.flatMap(l => l.status === 'fulfilled' ? l.value : []).filter(p => !seen.has(p.id) && seen.add(p.id));
  return products.map(p => ({
    title: p.title,
    price: parseFloat(p.price),
    currency: 'EGP',
    url: new URL(p.url, `https://${host}`).href.split('?')[0],
    img: typeof p.image === 'string' ? p.image : p.featured_image?.url || null,
    inStock: typeof p.available === 'boolean' ? p.available : null,
    condition: 'New',
  }));
};

async function noon(q) {
  const html = await getText(`https://www.noon.com/egypt-en/search/?q=${encodeURIComponent(q)}`);
  const out = [];
  // Each product's price follows its title and its link precedes it, so search only
  // between this title and the next (price) or the previous one (link).
  const hits = [...html.matchAll(/data-qa="plp-product-box-name" title="([^"]+)"/g)];
  hits.forEach((m, k) => {
    const end = k + 1 < hits.length ? hits[k + 1].index : html.length;
    const tail = html.slice(m.index, Math.min(end, m.index + 6000));
    const price = (tail.match(/_amount_\w+">([\d,.]+)</) || [])[1];
    if (!price) return;
    const start = k > 0 ? hits[k - 1].index + hits[k - 1][0].length : 0;
    const head = html.slice(Math.max(start, m.index - 12000), m.index);
    const hrefAt = head.lastIndexOf('href="/egypt-en/');
    const href = hrefAt >= 0 ? head.slice(hrefAt + 6, head.indexOf('"', hrefAt + 6)) : null;
    if (!href) return;
    out.push({
      title: decode(m[1]),
      price: parseFloat(price.replace(/,/g, '')),
      currency: 'EGP',
      url: 'https://www.noon.com' + decode(href),
      img: null,
      inStock: null,
      verifyStock: true,
      condition: 'New',
    });
  });
  return out;
}

// Next.js pages (B.TECH, Qarenly) send their data as JSON strings inside
// self.__next_f.push([1,"..."]) script calls. Join them back into one text.
function nextFlight(html) {
  let out = '';
  for (const m of html.matchAll(/self\.__next_f\.push\(\[1,("(?:[^"\\]|\\.)*")\]\)/g)) {
    try { out += JSON.parse(m[1]); } catch (e) { /* skip a broken chunk */ }
  }
  return out;
}

// Parse the JSON object or array that starts at text[i].
function jsonAt(text, i) {
  let depth = 0, inStr = false;
  for (let j = i; j < text.length; j++) {
    const c = text[j];
    if (inStr) { if (c === '\\') j++; else if (c === '"') inStr = false; continue; }
    if (c === '"') inStr = true;
    else if (c === '{' || c === '[') depth++;
    else if (c === '}' || c === ']') { if (--depth === 0) return JSON.parse(text.slice(i, j + 1)); }
  }
  throw new Error('Could not read the page data');
}

// Searches as typed and with "graphics card" added, then merges, for shops whose
// search puts laptops with that GPU ahead of the cards themselves.
async function twice(q, one, key) {
  const lists = await Promise.allSettled([one(q), one(q + ' graphics card')]);
  if (lists.every(l => l.status === 'rejected')) throw lists[0].reason;
  const seen = new Set();
  return lists.flatMap(l => l.status === 'fulfilled' ? l.value : []).filter(it => !seen.has(key(it)) && seen.add(key(it)));
}

// B.TECH: its search page carries the product list in the Next.js data.
async function btech(q) {
  const one = async term => {
    const p = nextFlight(await getText(`https://btech.com/en/s?q=${encodeURIComponent(term)}`));
    const out = [];
    let i = -1;
    while ((i = p.indexOf('[{"variant_id"', i + 1)) >= 0) out.push(...jsonAt(p, i));
    return out;
  };
  const products = await twice(q, one, p => p.offer_id);
  return products.map(p => ({
    title: p.name,
    price: Number(p.price?.final_price),
    currency: 'EGP',
    url: `https://btech.com/en/p/${p.variant_id}?offering_id=${p.offer_id}`,
    img: p.thumbnail_url ? 'https://media.btech.com/catalogs/' + p.thumbnail_url : null,
    inStock: typeof p.is_in_stock === 'boolean' ? p.is_in_stock : null,
    condition: 'New',
  }));
}

// Sigma Computer: server-rendered search page. Laptops crowd the results, so it
// searches twice like Shopify (as typed, and with "graphics card" added).
async function sigma(q) {
  const one = async term => {
    const html = await getText(`https://sigma-computer.com/en/search?q=${encodeURIComponent(term)}&pageSize=40`);
    const out = [];
    const re = /<a title="([^"]+)"[^>]*href="(\/en\/item\?id=[^"]+)">[^<]*<\/a>/g;
    let m;
    while ((m = re.exec(html))) {
      const tail = html.slice(re.lastIndex, re.lastIndex + 3000);
      const price = (tail.slice(0, 600).match(/>([\d,.]+)<!-- --> <!-- -->EGP</) || [])[1];
      if (!price) continue;
      const badges = html.slice(Math.max(html.lastIndexOf('badges-container', m.index), m.index - 2000), m.index);
      const img = (tail.match(/src="(https:\/\/api\.sigma-computer\.com\/media\/[^"?]+)/) || [])[1];
      out.push({
        title: decode(m[1]),
        price: parseFloat(price.replace(/,/g, '')),
        currency: 'EGP',
        url: 'https://sigma-computer.com' + decode(m[2]),
        img: img || null,
        inStock: /out of stock/i.test(badges) ? false : null,
        verifyStock: true,
        condition: 'New',
      });
    }
    return out;
  };
  return twice(q, one, it => it.url);
}

// OpenCart shops on the Journal theme (Elnekhely, Maximum Hardware, El Badr Group).
const opencart = host => async q => {
  const html = await getText(`https://${host}/index.php?route=product/search&search=${encodeURIComponent(q)}&limit=100`);
  const out = [];
  for (const b of html.split(/class="product-layout/).slice(1)) {
    const name = b.match(/class="name">\s*<a\s+href="([^"]+)"[^>]*>([^<]+)</);
    const price = (b.match(/class="price-(?:new|normal)">\s*([\d,.]+)/) || [])[1];
    if (!name || !price) continue;
    const stock = (b.match(/Stock:<\/span>\s*<span>([^<]*)/) || [])[1] || '';
    out.push({
      title: decode(name[2]).trim(),
      price: parseFloat(price.replace(/,/g, '')),
      currency: 'EGP',
      url: decode(name[1]).split('?')[0],
      img: (b.match(/<img\s+src="([^"]+)"/) || [])[1] || null,
      inStock: /out-of-stock/.test(b.slice(0, b.indexOf('"'))) || /out of stock/i.test(stock) ? false : /\bin stock\b/i.test(stock) ? true : null,
      verifyStock: true,
      condition: 'New',
    });
  }
  return out;
};

// WooCommerce shops through the public Store API, limited to the graphics card category.
// Some titles read "RTX™ 5070", which the shop's word search misses, so if nothing
// comes back it searches the model number alone and leaves the rest to matcher().
const woo = (host, category) => async q => {
  const one = async term => {
    const j = await getJSON(`https://${host}/wp-json/wc/store/v1/products?search=${encodeURIComponent(term)}&category=${category}&per_page=50`);
    if (Array.isArray(j)) return j.filter(p => p && p.prices);
    throw new Error(j?.message ? `${host}: ${String(j.message).slice(0, 120)}` : `${host} sent an unexpected page`);
  };
  let list = await one(q);
  const model = (q.match(/\b\d{3,5}\b/) || [])[0];
  if (!list.length && model && model !== q.trim()) list = await one(model);
  return list.filter(p => p.is_purchasable !== false || p.is_in_stock).map(p => ({
    title: decode(p.name),
    price: parseFloat(p.prices.price) / 10 ** (p.prices.currency_minor_unit || 0),
    currency: p.prices.currency_code || 'EGP',
    url: p.permalink,
    img: p.images?.[0]?.thumbnail || p.images?.[0]?.src || null,
    inStock: p.is_in_stock === true && p.is_purchasable !== false,
    condition: 'New',
  }));
};

// Egypt Laptop: CS-Cart search page.
async function egyptlaptop(q) {
  const html = await getText(`https://egyptlaptop.com/?dispatch=products.search&search_performed=Y&subcats=Y&pname=Y&q=${encodeURIComponent(q)}`);
  const out = [];
  for (const b of html.split(/name="product_form_\d+"/).slice(1)) {
    const name = b.match(/<a href="([^"]+)" class="product-title" title="([^"]+)"/);
    const price = (b.match(/id="discounted_price_\d+" class="ty-price-num">([\d,.]+)</) || [])[1];
    if (!name || !price) continue;
    out.push({
      title: decode(name[2]).replace(/​/g, '').trim(),
      price: parseFloat(price.replace(/,/g, '')),
      currency: 'EGP',
      url: name[1],
      img: (b.match(/<img class="ty-pict[^>]*src="([^"]+)"/) || [])[1] || null,
      inStock: /ty-qty-out-of-stock/.test(b) ? false : null,
      verifyStock: true,
      condition: 'New',
    });
  }
  return out;
}

// Qarenly (was eg-pc.com): an Egyptian price comparison site that tracks dozens of PC
// shops, new and used. Its public search page carries only the first 60 offers, cheapest
// first, and it matches any word: "RTX 4060" also finds every other RTX card, which
// crowds the 4060s out. So it searches the model number and its suffixes alone
// ("4070 Ti Super", "9060 XT"), and falls back to the query as typed if that finds nothing.
const pretty = s => String(s || '').replace(/[-_]+/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
async function qarenly(q, cond) {
  if (cond === 'any') {
    const lists = await Promise.allSettled(['new', 'used'].map(kind =>
      cached(`qarenly|${q}|${kind}`, STOCK_TTL, () => qarenly(q, kind))));
    if (lists.every(result => result.status === 'rejected')) throw lists[0].reason;
    return lists.flatMap(result => result.status === 'fulfilled' ? result.value : []);
  }
  const used = cond === 'used' ? '&used=true' : cond === 'new' ? '&used=false' : '';
  const one = async term => {
    const p = nextFlight(await getText(`https://qarenly.com/en/?searchKeyword=${encodeURIComponent(term)}&category=gpu&in_stock=true${used}&limit=60&sort_field=price&sort_dir=asc`));
    const at = p.indexOf('"pages":[{"data":');
    if (at < 0) return [];
    const list = jsonAt(p, at + '"pages":[{"data":'.length);
    return Array.isArray(list) ? list.filter(it => it && it.name) : [];
  };
  const toks = norm(q).trim().split(' ');
  const mi = toks.findIndex(t => /^\d{3,5}$/.test(t) || /^[a-z]\d{3}$/.test(t));
  let term = null;
  if (mi >= 0) { let j = mi + 1; while (j < toks.length && SUFFIXES.includes(toks[j])) j++; term = toks.slice(mi, j).join(' '); }
  let list = term && term !== q.trim().toLowerCase() ? await one(term) : [];
  if (!list.length) list = await one(q);
  return list.map(it => ({
    title: `${it.name} (${pretty(it.store)})`,
    match: it.name,
    price: Number(it.price),
    currency: 'EGP',
    url: it.url,
    img: it.image || null,
    inStock: it.in_stock === false ? false : null,
    verifyStock: true,
    condition: it.used ? 'Used' : 'New',
  }));
}

let ebayTok = null;
async function ebayToken(env) {
  if (ebayTok && ebayTok.exp > Date.now() + 60000) return ebayTok.v;
  const r = await fetch('https://api.ebay.com/identity/v1/oauth2/token', {
    method: 'POST',
    headers: {
      'content-type': 'application/x-www-form-urlencoded',
      authorization: 'Basic ' + Buffer.from(`${env.EBAY_CLIENT_ID}:${env.EBAY_CLIENT_SECRET}`).toString('base64'),
    },
    body: 'grant_type=client_credentials&scope=' + encodeURIComponent('https://api.ebay.com/oauth/api_scope'),
    signal: AbortSignal.timeout(15000),
  });
  if (!r.ok) throw new Error(`eBay sign-in failed (${r.status}). Check EBAY_CLIENT_ID and EBAY_CLIENT_SECRET in .env.`);
  const j = await r.json();
  ebayTok = { v: j.access_token, exp: Date.now() + j.expires_in * 1000 };
  return ebayTok.v;
}

const EBAY_COND = { new: '{1000|1500}', used: '{3000}' };
const ebay = env => async (q, cond) => {
  if (!env.EBAY_CLIENT_ID || !env.EBAY_CLIENT_SECRET) {
    const e = new Error('Needs a free eBay developer key: add EBAY_CLIENT_ID and EBAY_CLIENT_SECRET to .env, then restart npm run dev.');
    e.setup = true;
    throw e;
  }
  const tok = await ebayToken(env);
  const filter = ['buyingOptions:{FIXED_PRICE|AUCTION}', 'itemLocationCountry:GB'];
  if (EBAY_COND[cond]) filter.push('conditionIds:' + EBAY_COND[cond]);
  const url = `https://api.ebay.com/buy/browse/v1/item_summary/search?q=${encodeURIComponent(q)}&category_ids=27386&limit=100&filter=${encodeURIComponent(filter.join(','))}`;
  const r = await fetch(url, {
    headers: { authorization: 'Bearer ' + tok, 'X-EBAY-C-MARKETPLACE-ID': 'EBAY_GB', 'accept-language': 'en-GB' },
    signal: AbortSignal.timeout(15000),
  });
  if (!r.ok) throw new Error(`eBay search failed (${r.status})`);
  const j = await r.json();
  return (j.itemSummaries || []).map(it => {
    const ship = it.shippingOptions?.[0]?.shippingCost?.value;
    return {
      title: it.title,
      price: parseFloat(it.price?.value),
      ship: ship != null ? parseFloat(ship) : null,
      currency: it.price?.currency || 'GBP',
      url: it.itemWebUrl,
      img: it.image?.imageUrl || null,
      inStock: true,
      condition: it.condition || '',
      auction: (it.buyingOptions || []).includes('AUCTION') && !(it.buyingOptions || []).includes('FIXED_PRICE'),
    };
  });
};

export function sources(env) {
  return {
    ebay: { name: 'eBay UK', fetch: ebay(env), used: true },
    compumarts: { name: 'CompuMarts', fetch: shopify('www.compumarts.com') },
    kimo: { name: 'Kimo Store', fetch: shopify('kimostore.net') },
    ahw: { name: 'AHW Store', fetch: shopify('ahw.store') },
    noon: { name: 'Noon Egypt', fetch: noon },
    btech: { name: 'B.TECH', fetch: btech },
    sigma: { name: 'Sigma Computer', fetch: sigma },
    elnekhely: { name: 'Elnekhely Technology', fetch: opencart('www.elnekhelytechnology.com') },
    maxhw: { name: 'Maximum Hardware', fetch: opencart('maximumhardware.store') },
    elbadr: { name: 'El Badr Group', fetch: opencart('elbadrgroupeg.store') },
    alfrensia: { name: 'Alfrensia', fetch: woo('alfrensia.com', 'graphics-card') },
    uptodate: { name: 'Up To Date', fetch: woo('uptodate.store', 'graphic-card') },
    egyptlaptop: { name: 'Egypt Laptop', fetch: egyptlaptop },
    qarenly: { name: 'Qarenly (many shops)', fetch: qarenly, used: true },
  };
}

// Minimum believable price, to drop placeholders such as "1.00" and accessories.
const FLOOR = { GBP: 25, EGP: 1500 };

async function fxRates() {
  return cached('fx', 6 * 60 * 60 * 1000, async () => {
    const j = await getJSON('https://open.er-api.com/v6/latest/GBP');
    if (j.result !== 'success') throw new Error('Exchange rate service failed');
    return { GBP: 1, EGP: j.rates.EGP, USD: j.rates.USD, updated: j.time_last_update_utc };
  });
}

function send(res, code, body) {
  res.statusCode = code;
  res.setHeader('content-type', 'application/json; charset=utf-8');
  res.setHeader('cache-control', 'no-store');
  res.end(JSON.stringify(body));
}

// Cheapest in-stock listing for one card across every shop: one in Egypt (EGP) and one in
// the UK (GBP, eBay only, when a key is set). Auctions, out-of-stock items and prices far
// below the rest (usually a mismatched or placeholder listing) are left out.
async function lowest(src, q, mem) {
  // shops are searched by name alone; the memory size only filters (RTX 3060 8GB is a slower card)
  const ok = matcher(mem ? `${q} ${mem}gb` : q);
  const out = { q, checked: 0, failed: [], unverified: {}, count: {} };
  const items = [];
  const unavailable = new Set();
  await Promise.all(Object.entries(src).map(async ([id, s]) => {
    try {
      const got = await cached(`${id}|${q}|${s.used ? 'any' : ''}`, STOCK_TTL, () => s.fetch(q, 'any'));
      out.checked++;
      (Array.isArray(got) ? got : []).forEach(it => {
        if (!it || typeof it.title !== 'string' || !isFinite(it.price)) return;
        if (it.auction) return;
        if (it.price < (FLOOR[it.currency] || 0) || !ok(it.match || it.title)) return;
        const url = safe(it.url);
        if (!url) return;
        if (it.inStock === false) {
          unavailable.add(url);
          return;
        }
        // shops don't always label used cards, so the title counts too ("RTX 2070 8GB-USED")
        const used = USED.test(it.title) || USED.test(it.condition || '');
        const tray = !used && /\btray\b/i.test(it.title);
        // comparison sites put the real shop in brackets at the end of the title
        const via = /many shops/i.test(s.name) && (it.title.match(/\(([^()]{2,40})\)\s*$/) || [])[1];
        items.push({ shop: via || s.name, via: via ? s.name.replace(/\s*\(.*\)/, '') : null, title: it.title, price: it.price + (it.ship || 0), currency: it.currency, url, img: safe(it.img), used, tray, condition: used ? 'Used' : tray ? 'New (tray)' : 'New', inStock: it.inStock, verifyStock: it.verifyStock });
      });
    } catch (e) { if (!e.setup) out.failed.push(s.name); }
  }));
  await Promise.all(['EGP', 'GBP'].flatMap(cur => [false, true].map(async used => {
    const xs = items.filter(i => i.currency === cur && i.used === used && !unavailable.has(i.url)).sort((a, b) => a.price - b.price);
    const prices = xs.map(i => i.price);
    const med = prices.length ? prices[prices.length >> 1] : 0;
    // with enough listings, ignore anything under 40% of the median
    const pool = prices.length >= 5 ? xs.filter(i => i.price >= med * 0.4) : xs;
    const key = cur.toLowerCase() + (used ? 'Used' : '');
    out.count[key] = 0;
    out[key] = null;
    const seen = new Set();
    for (let start = 0; start < pool.length && !out[key];) {
      const batch = [];
      while (start < pool.length && batch.length < 3) {
        const item = pool[start++];
        // Keep the retailer check and the shop's structured stock status distinct.
        const duplicate = `${item.url}|${item.verifyStock ? 'retailer' : 'direct'}`;
        if (seen.has(duplicate)) continue;
        seen.add(duplicate);
        batch.push(item);
        if (!item.verifyStock && item.inStock === true) break;
      }
      const statuses = await Promise.all(batch.map(verifyStock));
      for (const [index, { verifyStock: check, inStock, ...offer }] of batch.entries()) {
        const stock = statuses[index];
        if (stock === true) {
          out.count[key] = 1;
          out[key] = offer;
          break;
        }
        // Star's stock hints can disagree with its purchase state, so require a
        // positive retailer check for its offers, even in the fallback row.
        const star = /^https?:\/\/(?:www\.)?starcomputermarket\.com(?=[:/]|$)/i.test(offer.url);
        if (stock == null && !star) out.unverified[key] ??= offer;
      }
    }
    if (out[key]) delete out.unverified[key];
  })));
  return out;
}
const USED = /\b(used|pre-?owned|second[- ]?hand|refurb\w*|open[- ]box|mining)\b|مستعمل|استعمال/i;

export function pricesApi(env = {}) {
  const src = sources(env);
  const handler = async (req, res, next) => {
    const u = new URL(req.url, 'http://x');
    if (u.pathname === '/api/fx') {
      try { send(res, 200, await fxRates()); } catch (e) { send(res, 502, { error: e.message }); }
      return;
    }
    if (u.pathname === '/api/lowest') {
      const q = (u.searchParams.get('q') || '').trim().slice(0, 80);
      const mem = parseInt(u.searchParams.get('mem')) || 0;
      if (!q) { send(res, 400, { error: 'Need q' }); return; }
      const key = `lowest|${q}|${mem}`;
      try {
        const r = await cached(key, STOCK_TTL, () => lowest(src, q, mem >= 2 && mem <= 48 ? mem : 0));
        // a shop that failed gets another try next time instead of waiting out the cache
        if (r.failed.length) cache.delete(key);
        send(res, 200, r);
      } catch (e) { send(res, 502, { q, error: e.message }); }
      return;
    }
    if (u.pathname !== '/api/prices') return next();
    const id = u.searchParams.get('src');
    const q = (u.searchParams.get('q') || '').trim().slice(0, 80);
    const cond = u.searchParams.get('cond') || 'any';
    const all = u.searchParams.get('all') === '1';
    if (id === 'list') { send(res, 200, Object.entries(src).map(([k, s]) => ({ id: k, name: s.name }))); return; }
    const s = src[id];
    if (!s || !q) { send(res, 400, { error: 'Need src and q' }); return; }
    // New-only shops have nothing to offer for used listings, so skip the fetch.
    if (cond === 'used' && !s.used) { send(res, 200, { src: id, name: s.name, items: [], skipped: true, seen: 0 }); return; }
    try {
      const got = await cached(`${id}|${q}|${s.used ? cond : ''}`, STOCK_TTL, () => s.fetch(q, cond));
      const raw = Array.isArray(got) ? got : [];
      const ok = matcher(q, { all });
      const matches = raw
        .filter(it => it && typeof it.title === 'string' && isFinite(it.price) && it.price >= (all ? 0 : FLOOR[it.currency] || 0) && ok(it.match || it.title))
        .filter(it => cond === 'new' ? !USED.test(`${it.title} ${it.condition}`) : cond === 'used' ? USED.test(`${it.title} ${it.condition}`) : true)
        .map(it => ({ ...it, url: safe(it.url), img: safe(it.img) }))
        .filter(it => it.url)
        .sort((a, b) => a.price - b.price);
      const items = await Promise.all(matches.map(async it => {
        const inStock = await verifyStock(it);
        const { match, verifyStock: check, ...listing } = it;
        return { ...listing, inStock, condition: USED.test(`${it.title} ${it.condition}`) && it.condition === 'New' ? 'Used' : it.condition };
      }));
      send(res, 200, { src: id, name: s.name, items, seen: raw.length });
    } catch (e) {
      send(res, e.setup ? 200 : 502, { src: id, name: s.name, items: [], error: e.message, setup: !!e.setup });
    }
  };
  return {
    name: 'gpu-prices-api',
    configureServer(server) { server.middlewares.use(handler); },
    configurePreviewServer(server) { server.middlewares.use(handler); },
  };
}
