// Refreshes public/checkfps.js from https://checkfps.io   (run: npm run update-checkfps)
// Reads the sitemap for every game and GPU, then one page each for the calculator inputs
// (GPU benchmark scores, game weights and caps, the CPU list). Takes a minute or two.
import fs from 'node:fs';

const UA = { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' };
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function get(url) {
  for (let i = 0; i < 4; i++) {
    try { const r = await fetch(url, { headers: UA, signal: AbortSignal.timeout(20000) }); if (r.ok) return await r.text(); if (r.status === 404) return null; }
    catch (e) {}
    await sleep(1500 * (i + 1));
  }
  return null;
}
async function pool(items, n, fn) {
  const out = []; let i = 0;
  await Promise.all(Array.from({ length: n }, async () => { while (i < items.length) { const k = i++; out[k] = await fn(items[k]); } }));
  return out.filter(Boolean);
}
const unq = s => s.replace(/\\"/g, '"');
const num = (h, k) => { const m = unq(h).match(new RegExp('"' + k + '":(null|-?[0-9.]+)')); return m ? (m[1] === 'null' ? null : +m[1]) : null; };
const crumbs = h => { const m = h.match(/"@type":"BreadcrumbList","itemListElement":(\[.*?\])\}/); try { return JSON.parse(m[1]).map(x => x.name); } catch { return []; } };

// 1. every game and GPU from the sitemap
const sm = await get('https://checkfps.io/sitemap/en.xml');
if (!sm) throw new Error('Could not read the CheckFPS sitemap');
const paths = [...sm.matchAll(/<loc>https:\/\/checkfps\.io([^<]*)<\/loc>/g)].map(m => m[1]);
const gameSlugs = [...new Set(paths.filter(u => /^\/en\/fps-calculator\/[^/]+$/.test(u)).map(u => u.split('/').pop()))];
const gpuSlugs = [...new Set(paths.filter(u => u.startsWith('/en/fps-calculator/marvel-rivals/')).map(u => u.split('/').pop()))];
console.log(`Found ${gameSlugs.length} games and ${gpuSlugs.length} GPUs`);

// 2. GPU scores (and the CPU list, which every page carries)
let cpuList = null;
const gpuRows = await pool(gpuSlugs, 5, async slug => {
  const h = await get(`https://checkfps.io/en/fps-calculator/marvel-rivals/${slug}`);
  if (!h) { console.warn('skipped GPU', slug); return null; }
  if (!cpuList) { const m = unq(h).match(/"cpus":(\[\{.*?\}\])/); if (m) cpuList = JSON.parse(m[1]); }
  const full = (h.match(/"description":"(.*?) achieves/) || [])[1] || null;
  return { slug, name: crumbs(h)[2] || slug, full, s: [num(h, 'benchmarkScore1080p'), num(h, 'benchmarkScore1440p'), num(h, 'benchmarkScore4k')] };
});

// 3. game weights, caps and artwork
const gameRows = await pool(gameSlugs, 5, async slug => {
  const h = await get(`https://checkfps.io/en/fps-calculator/${slug}/gtx-1050-ti`);
  if (!h) { console.warn('skipped game', slug); return null; }
  const img = ((h.match(/og:image" content="([^"]+)"/) || [])[1] || '').replace(/&amp;/g, '&') || null;
  const app = img && (img.match(/steam\/apps\/(\d+)/) || [])[1];
  return { slug, name: crumbs(h)[1] || slug, app: app ? +app : null, img: app ? null : img,
    gw: num(h, 'gpuWeight'), cw: num(h, 'cpuWeight'), rec: num(h, 'recommendedGpuScore'), cap: num(h, 'fpsCap'), ceil: num(h, 'cpuFpsCeiling') };
});

// 4. write public/checkfps.js  (CheckFPS doesn't publish VRAM, so known configurations use this list)
const VRAM = {'rtx-5090':32,'rtx-5080':16,'rtx-5070-ti':16,'rtx-5070':12,'rtx-5060-ti':16,'rtx-5060-ti-8gb':8,'rtx-5060':8,'rtx-5050':8,'rtx-4090':24,'rtx-4080-super':16,'rtx-4080':16,'rtx-4070-ti-super':16,'rtx-4070-ti':12,'rtx-4070-super':12,'rtx-4070':12,'rtx-4060-ti-16gb':16,'rtx-4060-ti':8,'rtx-4060':8,'rtx-4050-laptop':6,'rtx-3090-ti':24,'rtx-3090':24,'rtx-3080-ti':12,'rtx-3080-12gb':12,'rtx-3080':10,'rtx-3070-ti':8,'rtx-3070':8,'rtx-3060-ti':8,'rtx-3060-ti-gddr6x':8,'rtx-3060':12,'rtx-3050':8,'rtx-3050-6gb':6,'rtx-2080-ti':11,'rtx-2080-super':8,'rtx-2080':8,'rtx-2070-super':8,'rtx-2070':8,'rtx-2060-super':8,'rtx-2060':6,'rtx-2060-12gb':12,'gtx-1660-super':6,'gtx-1660-ti':6,'gtx-1660':6,'gtx-1650-super':4,'gtx-1650':4,'gtx-1080-ti':11,'gtx-1080':8,'gtx-1070-ti':8,'gtx-1070':8,'gtx-1060-6gb':6,'gtx-1050-ti':4,'gtx-980-ti':6,'rtx-titan':24,'titan-xp':12,'titan-x-pascal':12,'rx-9070-xt':16,'rx-9070':16,'rx-9070-gre':12,'rx-9060-xt-16gb':16,'rx-9060-xt-8gb':8,'rx-7900-xtx':24,'rx-7900-xt':20,'rx-7900-gre':16,'rx-7800-xt':16,'rx-7700-xt':12,'rx-7600-xt':16,'rx-7600':8,'rx-6950-xt':16,'rx-6900-xt':16,'rx-6800-xt':16,'rx-6800':16,'rx-6750-xt':12,'rx-6700-xt':12,'rx-6700':10,'rx-6650-xt':8,'rx-6600-xt':8,'rx-6600':8,'rx-5700-xt':8,'rx-5700':8,'rx-5600-xt':6,'rx-590':8,'rx-580-8gb':8,'rx-vega-64':8,'arc-a770':16,'arc-a750':8,'arc-a580':8,'arc-b580':12,'arc-b570':10,
  'rtx-4090-laptop':16,
  'rtx-4080-laptop':12,
  'rtx-5090-laptop':24,
  'rtx-5080-laptop':16,
  'rtx-5070-ti-laptop':12,
  'rtx-5070-laptop':8
};
const isLaptop = s => /laptop|\d+m\b|\d+s\b|-m-|7900m|6\d00m|7\d00[ms]/i.test(s);
const today = new Date().toISOString().slice(0, 10);
const rows = a => a.map(x => '  ' + JSON.stringify(x)).join(',\n');
const js = `// CheckFPS calculator inputs, copied from https://checkfps.io on ${today}.
// The page re-creates CheckFPS's own formula from these, so every number matches the site
// for the CPU and RAM chosen on the Your PC tab. Refresh with: npm run update-checkfps
// gpus:  [slug, name, full name, [score 1080p, 1440p, 4K], VRAM GB, laptop?]
// games: [slug, name, Steam app id, image (non-Steam games), GPU weight, CPU weight, recommended GPU score, FPS cap, CPU FPS ceiling]
// cpus:  [slug, name, single-core score, multi-core score]
window.CHECKFPS = {
 "fetched": "${today}",
 "gpus": [
${rows(gpuRows.map(g => [g.slug, g.name, g.full, g.s, VRAM[g.slug] || null, isLaptop(g.slug) ? 1 : 0]))}
 ],
 "games": [
${rows(gameRows.map(g => [g.slug, g.name, g.app, g.img, g.gw, g.cw, g.rec, g.cap, g.ceil]))}
 ],
 "cpus": [
${rows((cpuList || []).map(c => [c.slug, c.name, c.benchmarkSingleCore, c.benchmarkMultiCore]))}
 ]
};
`;
fs.writeFileSync(new URL('../public/checkfps.js', import.meta.url), js);
console.log(`Wrote public/checkfps.js: ${gpuRows.length} GPUs, ${gameRows.length} games, ${(cpuList || []).length} CPUs. Run npm run build to update dist/.`);
