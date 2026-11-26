// Finds a product photo for every NVIDIA desktop graphics card and writes public/card-images.js
//   (run: npm run update-card-images — needs the dev server running at http://localhost:5173)
// Photos come from the shops behind the local /api/prices endpoint (its matcher picks the right
// model); cards no shop sells fall back to Wikimedia Commons. Image URLs are hotlinked, not
// downloaded. Raw responses are cached (CARD_IMG_CACHE, default: the OS temp dir) so reruns are quick.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import vm from 'node:vm';
import crypto from 'node:crypto';
import { matcher } from './prices-server.mjs';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, '$1')), '..');
const API = process.env.PRICES_API || 'http://localhost:5173/api/prices';
const CACHE = process.env.CARD_IMG_CACHE || path.join(os.tmpdir(), 'gpu-fps-imgcache');
const UA = 'gpu-fps-card-images/1.0 (personal hobby script; hotlinks product photos)';
const SHOPS = ['kimo', 'compumarts', 'ahw', 'sigma', 'elnekhely', 'maxhw', 'uptodate', 'egyptlaptop', 'qarenly'];
const BRANDS = /\b(asus|msi|gigabyte|zotac|sapphire|powercolor|xfx|asrock|palit|gainward|pny|inno3d|galax|evga|biostar|colorful|acer|sparkle|yeston)\b/i;
const sleep = ms => new Promise(r => setTimeout(r, ms));
fs.mkdirSync(CACHE, { recursive: true });

// ---------- polite cached fetch: sequential, 300 ms between real requests ----------
let last = 0;
async function polite() { const w = last + 300 - Date.now(); if (w > 0) await sleep(w); last = Date.now(); }
const key = s => path.join(CACHE, crypto.createHash('sha1').update(s).digest('hex') + '.json');
function cached(k) { try { return JSON.parse(fs.readFileSync(key(k), 'utf8')); } catch { return undefined; } }
function store(k, v) { fs.writeFileSync(key(k), JSON.stringify(v)); return v; }

async function getJson(url) {
  const hit = cached(url); if (hit !== undefined) return hit;
  await polite();
  try {
    const r = await fetch(url, { headers: { 'User-Agent': UA, accept: 'application/json' }, signal: AbortSignal.timeout(30000) });
    if (!r.ok) return null; // not cached: may be transient
    return store(url, await r.json());
  } catch { return null; }
}

// HEAD (then GET if HEAD is refused) and check for an image content-type.
async function isImage(url) {
  const k = 'img:' + url; const hit = cached(k); if (hit !== undefined) return hit;
  let ok = false;
  for (const method of ['HEAD', 'GET']) {
    await polite();
    try {
      const r = await fetch(url, { method, headers: { 'User-Agent': UA, accept: 'image/*' }, redirect: 'follow', signal: AbortSignal.timeout(20000) });
      const ct = r.headers.get('content-type') || '';
      if (method === 'GET') r.body?.cancel().catch(() => {});
      if (r.ok && /^image\//i.test(ct)) { ok = true; break; }
      if (r.ok && method === 'HEAD' && ct && !/^image\//i.test(ct)) break;
    } catch {}
  }
  return store(k, ok);
}

// ---------- card list ----------
function load(file) { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'public', file), 'utf8'), ctx); return ctx.window; }
const { CHECKFPS } = load('checkfps.js');
const { GPU_DATA } = load('data.js');
// NVIDIA only: the site covers GeForce and TITAN desktop cards.
const NVIDIA = s => /^(NVIDIA |GeForce )?(RTX|GTX|GT|TITAN)\b/i.test(s);
const desktop = CHECKFPS.gpus.filter(g => !g[5] && NVIDIA(g[1])).map(g => ({ key: g[0], short: g[1], full: g[2] }));
const prio = new Set(GPU_DATA.cards.map(c => c.cf).filter(Boolean));
const extra = GPU_DATA.cards.filter(c => !c.cf && NVIDIA(c.name)).map(c => ({ key: c.id, short: c.name, full: c.name, data: true }));
for (const c of desktop) c.data = prio.has(c.key);
const cards = [...extra, ...desktop.filter(c => c.data), ...desktop.filter(c => !c.data)];

const norm = s => ' ' + String(s || '').toLowerCase().replace(/[™®]/g, '').replace(/(\d+)\s*gb\b/g, '$1gb').replace(/[^a-z0-9]+/g, ' ').trim() + ' ';
// Sibling variants ("RTX 3080" vs "RTX 3080 12GB", "RTX 3060 Ti" vs "... GDDR6X"): titles naming the
// other variant score lower for the base card.
function avoidFor(card) {
  const base = norm(card.short);
  return desktop.filter(o => o !== card && norm(o.short).startsWith(base) && o.short.length > card.short.length)
    .map(o => norm(o.short).slice(base.length).trim()).filter(Boolean);
}
const queryName = c => c.short.replace(/^Intel /, '').replace(/^NVIDIA /, '');
// Words a variant card's own name adds to its base ("12gb", "gddr6x"): titles naming them score higher.
const want = card => { const base = desktop.find(o => o !== card && norm(card.short).startsWith(norm(o.short)));
  return base ? norm(card.short).slice(norm(base.short).length).trim().split(' ').filter(Boolean) : []; };
// The shop matcher misses glued suffixes like "RTX2070S" (a 2070 Super): reject those for non-Super cards.
function variantOk(title, card) {
  const n = (norm(card.short).match(/ (\d{3,4}) /) || [])[1]; if (!n) return true;
  const glued = new RegExp(`${n}s\\b`, 'i').test(title.replace(/\s+/g, ''));
  return !(glued && !/ super /.test(norm(card.short)));
}

// ---------- shops ----------
const shopNames = Object.fromEntries(((await getJson(`${API}?src=list`)) || []).map(s => [s.id, s.name]));
function score(item, card, avoid) {
  const t = norm(item.title); let s = 0;
  if (/ graphics? card | graphic card | video card /.test(t)) s += 3;
  if (BRANDS.test(item.title)) s += 3;
  if (/ founders? edition | reference /.test(t)) s += 4;
  if (/cdn\.shopify\.com/.test(item.img)) s += 2;
  if (/ tray | used | open box | refurb/.test(t)) s -= 3;
  if (want(card).some(w => t.includes(" " + w + " "))) s += 4;
  if (avoid.some(a => t.includes(' ' + a + ' '))) s -= 6;
  return s;
}
async function fromShops(card) {
  const avoid = avoidFor(card); const cands = [];
  const ok = matcher(queryName(card));
  for (const src of SHOPS) {
    const j = await getJson(`${API}?src=${src}&q=${encodeURIComponent(queryName(card))}&all=0`);
    for (const it of j?.items || []) {
      if (!it.img || !it.title || !ok(it.title) || !variantOk(it.title, card)) continue;
      const img = it.img.replace(/^http:\/\//, 'https://').replace(/^\/\//, 'https://');
      if (!img.startsWith('https://')) continue;
      cands.push({ img, from: shopNames[src] || src, title: it.title.trim(), s: score({ ...it, img }, card, avoid) });
    }
    // a strong Shopify product shot from a branded retail card is good enough; stop early
    if (cands.some(c => c.s >= 8)) break;
  }
  cands.sort((a, b) => b.s - a.s);
  for (const c of cands.slice(0, 6)) if (await isImage(c.img)) return { img: c.img, from: c.from, title: c.title };
  return null;
}

// ---------- Wikimedia Commons fallback ----------
const strip = s => String(s || '').replace(/<[^>]*>/g, '').trim();
async function fromCommons(card) {
  const ok = matcher(queryName(card), { all: true });
  const terms = [...new Set([card.full, queryName(card)])];
  const avoid = avoidFor(card);
  for (const term of terms) {
    const url = 'https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6&gsrlimit=20'
      + `&gsrsearch=${encodeURIComponent(term)}&prop=imageinfo&iiprop=url|extmetadata|mime&iiurlwidth=400&format=json`;
    const j = await getJson(url);
    const pages = Object.values(j?.query?.pages || {}).sort((a, b) => (a.index || 0) - (b.index || 0));
    const cands = [];
    for (const p of pages) {
      const name = p.title.replace(/^File:/, '').replace(/\.[a-z0-9]+$/i, '').replace(/_/g, ' ');
      const ii = p.imageinfo?.[0]; const t = norm(name);
      if (!ii?.thumburl || !/^image\/(jpeg|png|webp)/.test(ii.mime || '') || !ok(name)) continue;
      if (/ (die|chip|core|logo|screenshot|benchmark|chart|graph|laptop|notebook|box|package|packaging|pcb back|xray|x ray|wafer|truck|bus|ad|ads|advert|advertisement|poster|billboard|booth|event|expo|computex|youbike|metal|layer|dsc|gm\d{3}|gp\d{3}|tu\d{3}|ga\d{3}) /.test(t) || name.includes("@")) continue;
      if (avoid.some(a => t.includes(' ' + a + ' '))) continue;
      let s = 0;
      if (/ (card|graphics|founders|reference|front|top|side) /.test(t)) s += 2;
      if (BRANDS.test(name) || / nvidia | amd | intel | geforce | radeon /.test(t)) s += 1;
      cands.push({ s, img: ii.thumburl.replace(/^http:/, 'https:'), title: name, license: strip(ii.extmetadata?.LicenseShortName?.value) });
    }
    cands.sort((a, b) => b.s - a.s);
    for (const c of cands.slice(0, 4)) if (await isImage(c.img)) return { img: c.img, from: 'Wikimedia Commons', title: c.title, ...(c.license ? { license: c.license } : {}) };
  }
  return null;
}

// ---------- run ----------
const out = {}; const missing = [];
for (const [i, card] of cards.entries()) {
  const hit = (await fromShops(card)) || (await fromCommons(card));
  if (hit) out[card.key] = hit; else missing.push(card);
  console.log(`${String(i + 1).padStart(3)}/${cards.length} ${card.key.padEnd(20)} ${hit ? hit.from + ' · ' + hit.title : '— no photo'}`);
}

const head = `// Product photos for each graphics card, keyed by CheckFPS slug (or the data.js id for cards\n`
  + `// without one). Hotlinked from the shop or Wikimedia Commons; show a fallback if one fails to load.\n`
  + `// Generated ${new Date().toISOString().slice(0, 10)} by: npm run update-card-images\n`;
fs.writeFileSync(path.join(ROOT, 'public', 'card-images.js'), head + 'window.CARD_IMAGES = ' + JSON.stringify(out, null, 1) + ';\n');

const dataCards = cards.filter(c => c.data);
const deskGot = desktop.filter(c => out[c.key]).length;
console.log(`\nWrote public/card-images.js with ${Object.keys(out).length} photos.`);
console.log(`data.js cards: ${dataCards.filter(c => out[c.key]).length}/${dataCards.length}`);
console.log(`Desktop CheckFPS cards: ${deskGot}/${desktop.length}`);
console.log(`Missing: ${missing.map(c => c.key + (c.data ? ' (data.js)' : '')).join(', ') || 'none'}`);
