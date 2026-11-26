// Buy tab: every live listing for the card picked on Upgrade, fetched as soon as the tab opens
// (from /api/prices when the page runs on `npm run dev` or `npm run preview`, see
// tools/prices-server.mjs), what your current card sells for, a GBP ⇄ EGP converter, and
// search links for the sites that can't be listed live.

import { ic, favicon } from './icons.js';

const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const PKEY = 'gpufps-prices-v1';

// for = the target card id the filters were set for, refine = words added to its name (brand, model),
// offShops = shops hidden from the list, inStock / sort = list filters,
// rate = your own GBP→EGP rate (null = live), lastRate = last live rate seen, ship = % added for postage/customs
let ps = { for: null, refine: '', cond: 'any', all: false, offShops: [], inStock: false, sort: 'asc', rate: null, lastRate: null, ship: 0, gbp: 100 };
try { Object.assign(ps, JSON.parse(localStorage.getItem(PKEY) || '{}')); } catch (e) {}
const save = () => { try { localStorage.setItem(PKEY, JSON.stringify(ps)); } catch (e) {} };

const enc = encodeURIComponent;
const plus = q => enc(q).replace(/%20/g, '+');
const dash = q => q.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const google = (site, q) => `https://www.google.com/search?q=${plus(q)}+site%3A${site}`;
const EBAY_COND = { new: '&LH_ItemCondition=1000', used: '&LH_ItemCondition=3000' };

// Each link: [name, what it is, url builder(query, condition)]
const LINKS = {
  uk: {
    title: 'United Kingdom',
    cur: 'GBP',
    links: [
      ['eBay UK', 'Live listings, graphics cards only, UK sellers', (q, c) => `https://www.ebay.co.uk/sch/i.html?_nkw=${plus(q)}&_sacat=27386&LH_PrefLoc=1${EBAY_COND[c] || ''}`],
      ['eBay UK sold', 'What it actually sold for recently: the real used price', (q, c) => `https://www.ebay.co.uk/sch/i.html?_nkw=${plus(q)}&_sacat=27386&LH_PrefLoc=1&LH_Sold=1&LH_Complete=1${EBAY_COND[c] || ''}`],
      ['eBay UK cheapest', 'Lowest price plus postage first', (q, c) => `https://www.ebay.co.uk/sch/i.html?_nkw=${plus(q)}&_sacat=27386&LH_PrefLoc=1&_sop=15${EBAY_COND[c] || ''}`],
      ['CeX UK', 'Second-hand with a 2-year warranty', q => `https://uk.webuy.com/search?stext=${plus(q)}`],
      ['Amazon UK', 'New and Amazon Warehouse', q => `https://www.amazon.co.uk/s?k=${plus(q + ' graphics card')}`],
      ['Facebook Marketplace', 'Local used sales around London', q => `https://www.facebook.com/marketplace/london/search?query=${enc(q)}`],
      ['Gumtree', 'Local used sales', q => `https://www.gumtree.com/search?search_category=all&q=${plus(q)}`],
      ['Google Shopping UK', 'Every UK shop that lists it', q => `https://www.google.com/search?tbm=shop&gl=uk&hl=en&q=${plus(q)}`],
    ],
  },
  eg: {
    title: 'Egypt',
    cur: 'EGP',
    links: [
      ['Dubizzle Egypt', 'Biggest used marketplace (was OLX)', q => `https://www.dubizzle.com.eg/en/ads/q-${dash(q)}/`],
      ['Facebook Marketplace', 'Local used sales around Cairo', q => `https://www.facebook.com/marketplace/cairo/search?query=${enc(q)}`],
      ['Amazon Egypt', 'amazon.eg', q => `https://www.amazon.eg/s?k=${plus(q)}&language=en_AE`],
      ['Noon Egypt', 'noon.com', q => `https://www.noon.com/egypt-en/search/?q=${plus(q)}`],
      ['Jumia Egypt', 'jumia.com.eg', q => `https://www.jumia.com.eg/catalog/?q=${plus(q)}`],
      ['CompuMarts', 'PC parts shop', q => `https://www.compumarts.com/search?q=${plus(q)}&type=product`],
      ['Kimo Store', 'PC parts shop', q => `https://kimostore.net/search?q=${plus(q)}&type=product`],
      ['AHW Store', 'PC parts shop', q => `https://ahw.store/search?q=${plus(q)}&type=product`],
      ['Sigma Computer', 'PC parts shop', q => `https://sigma-computer.com/en/search?q=${plus(q)}`],
      ['B.TECH', 'Electronics chain and marketplace', q => `https://btech.com/en/s?q=${enc(q)}`],
      ['Elnekhely Technology', 'PC parts shop', q => `https://www.elnekhelytechnology.com/index.php?route=product/search&search=${enc(q)}`],
      ['Maximum Hardware', 'PC parts shop', q => `https://maximumhardware.store/index.php?route=product/search&search=${enc(q)}`],
      ['El Badr Group', 'PC parts shop', q => `https://elbadrgroupeg.store/index.php?route=product/search&search=${enc(q)}`],
      ['Alfrensia', 'PC parts shop', q => `https://alfrensia.com/en/?s=${plus(q)}&post_type=product`],
      ['Up To Date', 'PC parts shop', q => `https://uptodate.store/?s=${plus(q)}&post_type=product`],
      ['Egypt Laptop', 'Laptops and PC parts', q => `https://egyptlaptop.com/?dispatch=products.search&search_performed=Y&subcats=Y&pname=Y&q=${plus(q)}`],
      ['Games2Egypt', 'Gaming shop (through Google)', q => google('games2egypt.com', q)],
      ['Qarenly', 'Price comparison across dozens of Egyptian PC shops, new and used', (q, c) => `https://qarenly.com/en/?searchKeyword=${enc(q)}&category=gpu&in_stock=true${c === 'used' ? '&used=true' : c === 'new' ? '&used=false' : ''}&sort_field=price&sort_dir=asc`],
      ['Pricena Egypt', 'Price comparison', q => `https://eg.pricena.com/en/search?s=${plus(q)}`],
      ['Google Shopping Egypt', 'Every Egyptian shop Google knows', q => `https://www.google.com/search?tbm=shop&gl=eg&hl=en&q=${plus(q)}`],
      ['Google: price in Egypt', 'Shops, forums and Facebook groups', q => `https://www.google.com/search?gl=eg&hl=en&q=${plus(q + ' price in Egypt')}`],
    ],
  },
};

let ctx = null;          // { target: () => card|null, current: () => card|null, onPrices?: () => void }
let api = null;          // null = not checked yet, false = unavailable, [] = source list
let fx = null;           // { GBP: 1, EGP: n, USD: n, updated } from /api/fx
const live = { buy: null, sell: null };   // { key, q, cond, results: {src: {...}} }

// live results are kept for this browser session, so coming back to a card (or the Upgrade
// pickers' "from … EGP") doesn't fetch again
const CKEY = 'gpufps-live-v2', FRESH = 2 * 60e3;
let cache = {};
try { cache = JSON.parse(sessionStorage.getItem(CKEY) || '{}') || {}; } catch (e) {}
const saveCache = () => {
  try {
    Object.keys(cache).sort((a, b) => cache[b].at - cache[a].at).slice(16).forEach(k => delete cache[k]);
    sessionStorage.setItem(CKEY, JSON.stringify(cache));
  } catch (e) {}
};

const target = () => ctx?.target() || null;
const current = () => ctx?.current() || null;
const refine = () => (ps.refine || '').trim();
// always the target card's own name, plus any brand or model you add under "Refine"
const query = () => { const t = target(); return t ? `${t.name}${refine() ? ' ' + refine() : ''}` : ''; };
const sellQ = () => current()?.name || '';
const qOf = slot => slot === 'buy' ? query() : sellQ();
const condOf = slot => slot === 'buy' ? ps.cond : 'used';
const keyOf = slot => `${qOf(slot)}|${condOf(slot)}|${ps.all ? 1 : 0}`;
const shown = () => document.body.classList.contains('t-buy');
// the two places that show what a used card really goes for
const SELL = [['uk', /sold/i], ['eg', /dubizzle/i]].map(([r, re]) => LINKS[r]?.links.find(l => re.test(l[0]))).filter(Boolean);

// GBP → EGP: your own rate when set, else today's live rate, else the last one seen, else 64
const num = v => { const n = parseFloat(String(v ?? '').replace(/,/g, '')); return isFinite(n) ? n : null; };
const rate = () => num(ps.rate) > 0 ? num(ps.rate) : fx?.EGP > 0 ? fx.EGP : num(ps.lastRate) > 0 ? num(ps.lastRate) : 64;
const rates = () => ({ GBP: 1, EGP: rate(), ...(fx?.USD ? { USD: fx.USD } : {}) });

export function initPrices(c) {
  ctx = c;
  let t0;
  $('prQ').addEventListener('input', e => { ps.refine = e.target.value; save(); drawLinks(); clearTimeout(t0); t0 = setTimeout(() => ensureLive('buy'), 700); });
  $('prQ').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); clearTimeout(t0); ensureLive('buy'); } });
  $('prCond').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    ps.cond = b.dataset.c; save(); drawCond(); drawLinks(); ensureLive('buy'); drawLive('buy');
  });
  $('prSort').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; ps.sort = b.dataset.s; save(); drawSort(); drawLive('buy'); });
  $('prStock').addEventListener('change', e => { ps.inStock = e.target.checked; save(); drawLive('buy'); });
  $('prAll').addEventListener('change', e => { ps.all = e.target.checked; save(); ensureLive('buy'); ensureLive('sell'); });
  $('prLive').addEventListener('click', e => {
    const b = e.target.closest('[data-shop]'); if (!b) return;
    const n = b.dataset.shop, off = new Set(ps.offShops || []);
    if (e.altKey || b.dataset.only) { off.clear(); Object.values(live.buy?.results || {}).forEach(r => { if (r.name !== n) off.add(r.name); }); }
    else if (off.has(n)) off.delete(n); else off.add(n);
    ps.offShops = [...off]; save(); drawLive('buy');
  });
  $('prLive').addEventListener('dblclick', e => {
    const b = e.target.closest('[data-shop]'); if (!b) return;
    ps.offShops = Object.values(live.buy?.results || {}).map(r => r.name).filter(n => n !== b.dataset.shop); save(); drawLive('buy');
  });
  $('prLinks').addEventListener('click', e => {
    const b = e.target.closest('[data-openall]'); if (!b) return;
    const region = LINKS[b.dataset.openall], q = query();
    if (!q) return;
    let blocked = 0;
    region.links.forEach(([, , fn]) => { const w = window.open(fn(q, ps.cond), '_blank'); if (w) w.opener = null; else blocked++; });
    $('prMsg').textContent = blocked ? `Your browser blocked ${blocked} of ${region.links.length} tabs. Allow pop-ups for this page (icon at the right of the address bar), then click again.` : '';
  });
  $('prGo').addEventListener('click', () => runLive('buy'));
  $('prSellGo').addEventListener('click', () => runLive('sell'));
  // converter: typing in either amount updates the other
  $('fxGbp').addEventListener('input', e => { const v = num(e.target.value); ps.src = 'gbp'; ps.gbp = v; save(); $('fxEgp').value = v == null ? '' : round(v * rate()); drawLanded(); });
  $('fxEgp').addEventListener('input', e => { const v = num(e.target.value); ps.src = 'egp'; ps.egp = v; ps.gbp = v == null ? null : v / rate(); save(); $('fxGbp').value = v == null ? '' : round(ps.gbp, 2); drawLanded(); });
  $('fxRate').addEventListener('input', e => { const v = num(e.target.value); ps.rate = v > 0 ? v : null; save(); drawFx(); drawLive('buy'); drawLive('sell'); });
  $('fxShip').addEventListener('input', e => { const v = num(e.target.value); ps.ship = v > 0 ? v : 0; save(); drawLanded(); });
  $('fxLiveBtn').addEventListener('click', () => { ps.rate = null; save(); drawFx(true); drawLive('buy'); drawLive('sell'); });
  apiReady ??= checkApi();
}

export function drawPrices() {
  if (!ctx) return;
  const t = target(), y = current();
  // a new target card: start again from its own name with every shop shown
  if (t && ps.for !== t.id) { ps.for = t.id; ps.refine = ''; ps.offShops = []; save(); }
  if (!t && ps.for) { ps.for = null; ps.refine = ''; live.buy = null; save(); }
  $('sellName').textContent = y ? y.name : 'card';
  if (document.activeElement !== $('prQ')) $('prQ').value = ps.refine || '';
  $('prAll').checked = !!ps.all;
  $('prStock').checked = !!ps.inStock;
  drawCond(); drawSort(); drawLinks(); drawSell(); drawFx();
  if (shown()) { ensureLive('buy'); ensureLive('sell'); }
  drawLive('buy'); drawLive('sell');
}

// the Buy tab was opened: list prices for the target and your card straight away
export function pricesShown() { ensureLive('buy'); ensureLive('sell'); drawLive('buy'); drawLive('sell'); }

// ---------- cheapest in-stock price per card (Games panels, Upgrade pickers) ----------
// /api/lowest searches every shop for one card and returns its cheapest in-stock listing.
// Answers are kept for the browser session; a few cards are looked up at a time.
const LKEY = 'gpufps-lowest-v4';
let low = {};
try { low = JSON.parse(sessionStorage.getItem(LKEY) || '{}') || {}; } catch (e) {}
const lowPending = new Map();
let lowRunning = 0;
const lowQueue = [];
const memOf = c => parseInt(c?.vram) || 0;
const lowKey = c => `${c.name}|${memOf(c)}`;
let apiReady = null;

function lowestFetch(c) {
  const k = lowKey(c);
  const hit = low[k];
  if (hit && Date.now() - hit.at < FRESH) return Promise.resolve(hit);
  if (lowPending.has(k)) return lowPending.get(k);
  const p = new Promise(resolve => lowQueue.push({ c, k, resolve }));
  lowPending.set(k, p);
  pump();
  return p;
}
function pump() {
  while (lowRunning < 3 && lowQueue.length) {
    const { c, k, resolve } = lowQueue.shift();
    lowRunning++;
    fetch(`./api/lowest?q=${enc(c.name)}&mem=${memOf(c) || ''}`)
      .then(r => r.ok ? r.json() : null).catch(() => null)
      .then(j => {
        const v = j && !j.error ? { at: Date.now(), egp: j.egp, gbp: j.gbp, egpUsed: j.egpUsed, gbpUsed: j.gbpUsed, unverified: j.unverified, failed: j.failed || [] } : null;
        if (v) { low[k] = v; try { sessionStorage.setItem(LKEY, JSON.stringify(low)); } catch (e) {} }
        lowPending.delete(k); lowRunning--; resolve(v); pump();
      });
  }
}

// Price lines for a card: cheapest new in stock, and cheapest used underneath.
const cheapest = xs => xs.filter(Boolean).map(x => ({ x, e: conv(x.price, x.currency, 'EGP') })).filter(o => o.e > 0).sort((a, b) => a.e - b.e)[0]?.x || null;
const lowestOffer = (x, unverified) => {
  const o = x.currency === 'EGP' ? 'GBP' : 'EGP', alt = conv(x.price, x.currency, o);
  return {
    url: String(x.url),
    title: `${x.title} · ${x.condition}${x.via ? ` · via ${x.via}` : ''}`,
    price: money(x.price, x.currency),
    converted: alt ? money(alt, o) : null,
    shop: `${x.tray ? 'tray · ' : ''}${x.shop}${unverified ? ' · Stock unverified' : ''}`,
    unverified: Boolean(unverified),
  };
};
export function lowestOffers(v) {
  const row = (verified, fallback) => {
    const offer = cheapest(verified);
    if (offer) return lowestOffer(offer, false);
    const listed = cheapest(fallback);
    return listed ? lowestOffer(listed, true) : null;
  };
  return {
    new: row([v.egp, v.gbp], [v.unverified?.egp, v.unverified?.gbp]),
    used: row([v.egpUsed, v.gbpUsed], [v.unverified?.egpUsed, v.unverified?.gbpUsed]),
  };
}

export async function getLowest(card) {
  if (api === null) await (apiReady ??= checkApi());
  if (!api) return { supported: false, offers: null };
  const result = await lowestFetch(card);
  if (result) ctx?.onPrices?.();
  return { supported: true, offers: result ? lowestOffers(result) : null };
}

// lowest in-stock price seen this session for a card name, in EGP (for the Upgrade pickers)
export function priceFrom(name) {
  let lo = null;
  Object.entries(low).forEach(([k, v]) => {
    if (k.split('|')[0] !== name || !v || Date.now() - v.at >= FRESH) return;
    [v.egp, v.gbp, v.egpUsed, v.gbpUsed].forEach(x => { const e = x && conv(x.price, x.currency, 'EGP'); if (e > 0 && (lo == null || e < lo)) lo = e; });
  });
  Object.values(cache).forEach(c => {
    if (!c || c.q !== name || Date.now() - c.at >= FRESH) return;
    Object.values(c.results || {}).forEach(r => (r.items || []).forEach(it => {
      if (it.inStock !== true || it.auction || !(it.price > 0)) return;
      const v = conv(total(it), it.currency, 'EGP');
      if (v > 0 && (lo == null || v < lo)) lo = v;
    }));
  });
  return lo;
}

function drawCond() {
  $('prCond').innerHTML = [['any', 'New or used'], ['new', 'New'], ['used', 'Used']].map(([k, l]) => `<button type="button" data-c="${k}" aria-pressed="${ps.cond === k}">${l}</button>`).join('');
}
function drawSort() {
  const s = ps.sort === 'desc' ? 'desc' : 'asc';
  $('prSort').innerHTML = [['asc', 'Cheapest first'], ['desc', 'Dearest first']].map(([k, l]) => `<button type="button" data-s="${k}" aria-pressed="${s === k}">${l}</button>`).join('');
}

// each shop's logo comes from its link's host, so new or renamed LINKS entries get one automatically
const logoOf = (n, fn) => { let u = ''; try { u = fn('gpu', 'any'); } catch (e) {} return favicon(u, n); };
const linkHtml = (q, cond) => ([n, d, fn]) => q
  ? `<a class="prlink" href="${esc(fn(q, cond))}" target="_blank" rel="noopener">${logoOf(n, fn)}<span class="prt-x"><b>${esc(n)}</b><small>${esc(d)}</small></span>${ic('ext', 'go')}</a>`
  : `<span class="prlink off">${logoOf(n, fn)}<span class="prt-x"><b>${esc(n)}</b><small>${esc(d)}</small></span></span>`;

function drawLinks() {
  const q = query();
  $('prLinks').innerHTML = Object.entries(LINKS).map(([k, r]) => `
    <div class="box prbox">
      <div class="addhead"><h4>${ic('pin')}${esc(r.title)} <span class="mute">· ${r.links.length} places</span></h4>
        <button type="button" class="btn sm" data-openall="${k}" ${q ? '' : 'disabled'}>${ic('ext')}Open all ${r.links.length}</button></div>
      <div class="prl">${r.links.map(linkHtml(q, ps.cond)).join('')}</div>
    </div>`).join('');
}

function drawSell() {
  $('sellLinks').innerHTML = SELL.map(linkHtml(sellQ(), 'used')).join('');
}

// ---------- GBP ⇄ EGP ----------

const round = (v, d) => { const k = d ?? (Math.abs(v) >= 100 ? 0 : 2); return +v.toFixed(k); };
function drawFx(force) {
  const r = rate(), act = document.activeElement;
  if (ps.src === 'egp') ps.gbp = num(ps.egp) == null ? null : num(ps.egp) / r;
  if (force || act !== $('fxRate')) $('fxRate').value = round(r, 2);
  if (act !== $('fxGbp')) $('fxGbp').value = ps.gbp == null ? '' : round(ps.gbp, 2);
  if (act !== $('fxEgp')) $('fxEgp').value = ps.src === 'egp' ? (num(ps.egp) == null ? '' : ps.egp) : ps.gbp == null ? '' : round(ps.gbp * r);
  if (act !== $('fxShip')) $('fxShip').value = ps.ship || '';
  const own = num(ps.rate) > 0, day = fx?.updated ? new Date(fx.updated) : null;
  const when = day && !isNaN(day) ? day.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : '';
  const guess = !fx && !(num(ps.rate) > 0) && !(num(ps.lastRate) > 0);
  $('fxNote').innerHTML = guess && api !== null ? `Approximate rate (1 GBP ≈ ${r} EGP). Enter today’s rate above for real figures.` : fx
    ? (own ? `Using your own rate. Live rate: 1 GBP = ${fx.EGP.toFixed(2)} EGP${when ? ` (${esc(when)})` : ''}.` : `Live rate${when ? ` from ${esc(when)}` : ''}: 1 GBP = ${fx.EGP.toFixed(2)} EGP${fx.USD ? ` · 1 GBP = ${fx.USD.toFixed(3)} USD` : ''}. Type over it to use your own.`)
    : api === null ? 'Checking for today’s rate…'
    : `No live rate here, so type today’s rate (bank or street). It’s saved in this browser${num(ps.lastRate) > 0 ? `; the last live rate seen was ${num(ps.lastRate).toFixed(2)}` : ''}.`;
  $('fxLiveBtn').hidden = !(fx && own);
  drawLanded();
}
function drawLanded() {
  const g = num(ps.gbp), s = ps.ship || 0;
  $('fxLanded').innerHTML = g > 0
    ? `£${g.toLocaleString('en-GB', { maximumFractionDigits: 2 })}${s ? ` + ${s}%` : ''} landed in Egypt ≈ <b>${money(g * (1 + s / 100) * rate(), 'EGP')}</b>`
    : 'Type a price to convert it.';
}

// ---------- live prices ----------

async function checkApi() {
  if (location.protocol === 'file:') { api = false; drawFx(); drawLive('buy'); drawLive('sell'); return; }
  try {
    const r = await fetch('./api/prices?src=list');
    api = r.ok && (r.headers.get('content-type') || '').includes('json') ? await r.json() : false;
  } catch (e) { api = false; }
  try {
    const r = await fetch('./api/fx');
    if (r.ok && (r.headers.get('content-type') || '').includes('json')) { const j = await r.json(); if (j && j.EGP > 0) { fx = j; ps.lastRate = j.EGP; save(); } }
  } catch (e) {}
  drawFx();
  if (shown()) { ensureLive('buy'); ensureLive('sell'); }
  drawLive('buy'); drawLive('sell');
}

// Recheck completed searches when their stock results expire.
function ensureLive(slot) {
  if (!api || !qOf(slot)) return;
  const k = keyOf(slot);
  if (live[slot]?.key === k && (!live[slot].at || Date.now() - live[slot].at < FRESH)) return;
  const c = cache[k];
  if (c && !c.partial && Date.now() - c.at < FRESH && !Object.values(c.results || {}).some(r => r.loading)) {
    live[slot] = { key: k, q: c.q, cond: c.cond, results: c.results, at: c.at };
    drawLive(slot); return;
  }
  runLive(slot);
}

async function runLive(slot) {
  const q = qOf(slot), cond = condOf(slot), k = keyOf(slot);
  if (!q || !api) return;
  const mine = live[slot] = { key: k, q, cond, results: {} };
  api.forEach(s => { mine.results[s.id] = { name: s.name, loading: true }; });
  drawLive(slot);
  await Promise.all(api.map(async s => {
    let res;
    try {
      const r = await fetch(`./api/prices?src=${enc(s.id)}&q=${enc(q)}&cond=${enc(cond)}${ps.all ? '&all=1' : ''}`);
      res = await r.json();
    } catch (e) { res = { name: s.name, items: [], error: 'The local server did not answer.' }; }
    if (live[slot] !== mine) return;
    mine.results[s.id] = { ...res, name: res?.name || s.name };
    drawLive(slot);
  }));
  if (live[slot] !== mine) return;
  mine.at = Date.now();
  // a search where some shops failed is kept for the pickers' prices but fetched again next time
  cache[k] = { at: mine.at, q, cond, results: mine.results, partial: Object.values(mine.results).some(r => r.error) };
  saveCache(); drawLive(slot);
  ctx?.onPrices?.();
}

const money = (v, cur) => v == null || !isFinite(v) ? '–' : cur === 'GBP' ? '£' + v.toLocaleString('en-GB', { minimumFractionDigits: v < 1000 ? 2 : 0, maximumFractionDigits: v < 1000 ? 2 : 0 }) : cur === 'USD' ? '$' + Math.round(v).toLocaleString('en-GB') : `${Math.round(v).toLocaleString('en-GB')} EGP`;
const conv = (v, from, to) => { if (from === to) return v; const R = rates(); return R[from] && R[to] ? v / R[from] * R[to] : null; };
const median = xs => { if (!xs.length) return null; const s = xs.slice().sort((a, b) => a - b), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
const total = it => it.price + (it.ship || 0);
const egp = it => conv(total(it), it.currency, 'EGP');
const gbp = it => conv(total(it), it.currency, 'GBP');
const okUrl = u => /^https?:\/\//i.test(u || '');

// every listing from every shop, links checked, in-stock first
function rowsOf(L, dir = 1) {
  const rows = [];
  Object.values(L.results).forEach(r => {
    if (r.skipped) return;
    (r.items || []).forEach(it => { if (!okUrl(it.url) || !(it.price > 0)) return; rows.push({ ...it, img: okUrl(it.img) ? it.img : '', src: r.name }); });
  });
  const stockOrder = it => it.inStock === true ? 0 : it.inStock === false ? 2 : 1;
  return rows.sort((a, b) => stockOrder(a) - stockOrder(b) || ((egp(a) ?? 0) - (egp(b) ?? 0)) * dir);
}

const condTag = c => { const s = String(c || ''); return s ? `<span class="ptag${/new/i.test(s) && !/like|open/i.test(s) ? ' new' : ''}">${esc(s)}</span>` : ''; };
const item = (it, small) => `<a class="pitem${it.inStock === false ? ' oos' : ''}${small ? ' sm' : ''}" href="${esc(it.url)}" target="_blank" rel="noopener">
    <span class="pimg">${it.img ? `<img src="${esc(it.img)}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()">` : ''}${ic('gpu')}</span>
    <span class="pmain"><b class="pt">${esc(it.title)}</b>
      <span class="pmeta">${favicon(it.url, it.src)}<span class="psrc">${esc(it.src)}</span>${condTag(it.condition)}${it.inStock === false ? '<span class="ptag out">Out of stock</span>' : it.inStock === true ? '<span class="ptag in">In stock</span>' : '<span class="ptag">Stock unverified</span>'}${it.auction ? '<span class="ptag">Auction</span>' : ''}</span></span>
    <span class="pprice"><b>${money(egp(it), 'EGP')}</b><small>${money(gbp(it), 'GBP')}${it.ship ? ' incl. post' : ''}</small></span>
    ${ic('ext', 'go')}</a>`;

function drawLive(slot) {
  const el = $(slot === 'buy' ? 'prLive' : 'prSellLive'), L = live[slot], q = qOf(slot);
  if (!el) return;
  $(slot === 'buy' ? 'prGo' : 'prSellGo').disabled = !api || !q;
  if (!q) { el.innerHTML = slot === 'buy' ? '' : ''; return; }
  if (api === null) { el.innerHTML = `<div class="empty"><span class="spin" aria-hidden="true"></span><p>Connecting to the price server…</p></div>`; return; }
  if (api === false) {
    el.innerHTML = slot === 'buy'
      ? `<div class="empty">${ic('plug')}<p>Live prices need the local server: run <code>npm run dev</code> (or <code>npm run preview</code>) and open the page from there. Until then, use the shop links under <b>Search on other sites</b>.</p></div>`
      : `<p class="mute m-0 text-[13px]">Live used prices need the local server.</p>`;
    return;
  }
  if (!L) { el.innerHTML = `<div class="empty"><span class="spin" aria-hidden="true"></span><p>Getting prices for the ${esc(q)}…</p></div>`; return; }

  const res = Object.values(L.results), waiting = res.filter(r => r.loading).length, done = res.length - waiting;
  if (slot === 'sell') return drawSellLive(el, L, waiting);

  const off = new Set(ps.offShops || []);
  const all = rowsOf(L, ps.sort === 'desc' ? -1 : 1);
  const rows = all.filter(it => !off.has(it.src) && (!ps.inStock || it.inStock === true));
  const count = n => all.filter(it => it.src === n).length;

  // shop chips double as live status and as the shop filter (click to hide a shop, double-click to show only it)
  const chips = res.map(r => {
    const n = r.name, k = count(n), first = all.find(it => it.src === n);
    const link = Object.values(LINKS).flatMap(g => g.links).find(l => l[0].toLowerCase() === n.toLowerCase().replace(/\s*\(.*\)$/, ''));
    const logo = first ? favicon(first.url, n) : link ? logoOf(n, link[2]) : `<span class="fav fl" aria-hidden="true">${esc((n[0] || '?').toUpperCase())}</span>`;
    if (r.loading) return `<span class="shopchip wait">${logo}${esc(n)}<span class="spin" aria-hidden="true"></span></span>`;
    if (r.skipped) return `<span class="shopchip dim" title="Sells new cards only">${logo}${esc(n)}<small>new only</small></span>`;
    if (r.setup || r.error) return `<span class="shopchip bad" title="${esc(r.error || 'Needs setup')}">${logo}${esc(n)}<small>${r.setup ? 'needs setup' : 'failed'}</small></span>`;
    if (!k) return `<span class="shopchip dim">${logo}${esc(n)}<small>0</small></span>`;
    return `<button type="button" class="shopchip" data-shop="${esc(n)}" aria-pressed="${!off.has(n)}" title="Click to hide or show; double-click to show only this shop">${logo}${esc(n)}<small>${k}</small></button>`;
  }).join('');

  const stocked = rows.filter(r => r.inStock === true && !r.auction);
  const inEg = stocked.filter(r => r.currency === 'EGP'), inUk = stocked.filter(r => r.currency === 'GBP');
  const lo = xs => xs.reduce((m, r) => !m || egp(r) < egp(m) ? r : m, null);
  const eg = lo(inEg), uk = lo(inUk), md = median(stocked.map(egp).filter(v => v > 0));
  const shops = new Set(rows.map(r => r.src)).size;
  const card = (lab, it, extra) => `<div class="prsum">${ic('tag')}<small>${lab}</small>${it ? `<b>${money(egp(it), 'EGP')}</b><span>${money(gbp(it), 'GBP')} · ${esc(it.src)}</span>` : `<b class="mute">–</b><span>${extra || 'none in stock'}</span>`}</div>`;
  const sums = `<div class="prsums">
      ${card('Cheapest in Egypt', eg)}
      ${card('Cheapest in the UK', uk)}
      <div class="prsum">${ic('gauge')}<small>Median, in stock</small>${md ? `<b>${money(md, 'EGP')}</b><span>${money(conv(md, 'EGP', 'GBP'), 'GBP')}</span>` : '<b class="mute">–</b><span>no listings yet</span>'}</div>
      <div class="prsum">${ic('layers')}<small>Listings</small><b>${rows.length}</b><span>from ${shops} shop${shops === 1 ? '' : 's'}${off.size ? ` · ${off.size} hidden` : ''}</span></div>
    </div>`;
  const prog = waiting ? `<div class="prprog"><span class="spin" aria-hidden="true"></span>Checked ${done} of ${res.length} shops…<i style="width:${Math.round(done / res.length * 100)}%"></i></div>` : '';
  const notes = res.filter(r => r.error && !r.loading).map(r => `<li><b>${esc(r.name)}:</b> ${esc(r.error)}</li>`).join('');
  const list = rows.length ? `<div class="plist">${rows.map(it => item(it)).join('')}</div>`
    : waiting ? '' : `<div class="empty">${ic('search')}<p>No listings for “${esc(L.q)}”${all.length ? ' with these filters' : ''}. Older cards are rarely sold new in Egyptian shops: try <b>Used</b>, or the Dubizzle, Facebook and eBay sold links under <b>Search on other sites</b>.</p></div>`;

  el.innerHTML = `${sums}<div class="shopchips" role="group" aria-label="Shops">${chips}</div>${prog}${list}
    ${notes ? `<details class="prmore"><summary>${res.filter(r => r.error).length} shop${res.filter(r => r.error).length === 1 ? '' : 's'} didn’t answer</summary><ul class="notes prnotes">${notes}</ul></details>` : ''}
    <p class="mute prfoot">${L.at ? `Fetched ${new Date(L.at).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}. ` : ''}Prices include postage where the shop gives it; EGP ⇄ GBP at 1 GBP = ${rate().toFixed(2)} EGP${num(ps.rate) > 0 ? ' (your rate)' : ''}. Dubizzle, Facebook, Jumia and Amazon can’t be listed here; use their links below.</p>`;
}

function drawSellLive(el, L, waiting) {
  const rows = rowsOf(L).filter(r => r.inStock === true && !r.auction);
  const eg = rows.filter(r => r.currency === 'EGP'), uk = rows.filter(r => r.currency === 'GBP');
  const md = xs => median(xs.map(egp).filter(v => v > 0));
  const line = (lab, xs) => xs.length ? `<div class="sline"><small>${lab}</small><b>${money(md(xs), 'EGP')}</b><span>median of ${xs.length} · from ${money(Math.min(...xs.map(egp)), 'EGP')}</span></div>` : '';
  el.innerHTML = (waiting ? `<p class="mute m-0 text-[13px]"><span class="spin" aria-hidden="true"></span> Checking used prices…</p>` : '')
    + (rows.length ? `<div class="slines">${line('Used in Egypt', eg)}${line('Used in the UK', uk)}</div>
      <div class="plist">${rows.slice(0, 5).map(it => item(it, true)).join('')}</div>
      ${rows.length > 5 ? `<details class="prmore"><summary>Show all ${rows.length} used listings</summary><div class="plist">${rows.slice(5).map(it => item(it, true)).join('')}</div></details>` : ''}`
      : waiting ? '' : `<p class="mute m-0 text-[13px]">No used listings found for the ${esc(L.q)}. eBay sold and Dubizzle below show what it really goes for.</p>`);
}
