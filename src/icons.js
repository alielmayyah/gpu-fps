// One small inline-SVG icon set (24×24, 2px strokes, currentColor), drawn in the style of Lucide (ISC).
// ic('cart') returns the markup; elements with data-ic="cart" get it prepended by fillIcons().
export const iconPaths = {
  upgrade: '<path d="M22 7 13.5 15.5l-5-5L2 17"/><path d="M16 7h6v6"/>',
  buy: '<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>',
  compare: '<path d="M8 3 4 7l4 4"/><path d="M4 7h16"/><path d="m16 21 4-4-4-4"/><path d="M20 17H4"/>',
  games: '<path d="M6 11h4M8 9v4M15 12h.01M18 10h.01"/><path d="M17.32 5H6.68a4 4 0 0 0-3.98 3.59C2.6 9.42 2 14.46 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.41-1.41A2 2 0 0 1 9.83 16h4.34a2 2 0 0 1 1.41.59L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.55-.6-6.58-.69-7.26A4 4 0 0 0 17.32 5z"/>',
  table: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18M3 15h18M9 3v18"/>',
  overview: '<path d="M3 3v18h18"/><path d="M7 16h8M7 11h12M7 6h5"/>',
  add: '<circle cx="12" cy="12" r="10"/><path d="M8 12h8M12 8v8"/>',
  pc: '<rect width="20" height="14" x="2" y="3" rx="2"/><path d="M8 21h8M12 17v4"/>',
  edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
  notes: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
  more: '<circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/>',
  chev: '<path d="m6 9 6 6 6-6"/>',
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  ext: '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
  arrow: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  gpu: '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="9" cy="12" r="3"/><path d="M15 10h4M15 14h4M6 18v2M10 18v2"/>',
  tag: '<path d="M12.59 2.59A2 2 0 0 0 11.17 2H4a2 2 0 0 0-2 2v7.17a2 2 0 0 0 .59 1.42l8.7 8.7a2.43 2.43 0 0 0 3.42 0l6.58-6.58a2.43 2.43 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r="1"/>',
  coins: '<circle cx="8" cy="8" r="6"/><path d="M18.09 10.37A6 6 0 1 1 10.34 18"/><path d="M7 6h1v4"/>',
  zap: '<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>',
  cash: '<rect width="20" height="12" x="2" y="6" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/>',
  pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  gauge: '<path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/>',
  db: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
  upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5"/><path d="M12 3v12"/>',
  filter: '<path d="M22 3H2l8 9.46V19l4 2v-8.54L22 3z"/>',
  info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
  cpu: '<rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2"/>',
  layers: '<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5"/><path d="m2 12 10 5 10-5"/>',
  refresh: '<path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15 6.7L3 16"/><path d="M3 21v-5h5"/>',
  swap: '<path d="M8 3 4 7l4 4"/><path d="M4 7h16"/><path d="m16 21 4-4-4-4"/><path d="M20 17H4"/>',
  sort: '<path d="m3 16 4 4 4-4"/><path d="M7 20V4"/><path d="M11 4h10M11 8h7M11 12h4"/>',
  plug: '<path d="M12 22v-5"/><path d="M9 8V2M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/>',
};
export const ic = (n, cls = '') => iconPaths[n] ? `<svg class="ic${cls ? ' ' + cls : ''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${iconPaths[n]}</svg>` : '';
export const fillIcons = (root = document) => root.querySelectorAll('[data-ic]').forEach(e => { if (!e.querySelector(':scope > svg.ic')) e.insertAdjacentHTML('afterbegin', ic(e.dataset.ic)); });

// GPU maker from a card's name: nv | amd | intel | ''
export const maker = n => /nvidia|geforce|^\s*(rtx|gtx|gt |titan|quadro)/i.test(n || '') ? 'nv' : /amd|radeon|^\s*(rx|r9|r7|vega)/i.test(n || '') ? 'amd' : /intel|^\s*arc/i.test(n || '') ? 'intel' : '';
export const makerMarks = {
  nv: ['NVIDIA', '#76b900', '<path d="M5 12c2.2-3.3 4.6-4.8 7-4.8s4.8 1.5 7 4.8c-2.2 3.3-4.6 4.8-7 4.8S7.2 15.3 5 12Z" fill="none" stroke="#fff" stroke-width="2"/><circle cx="12" cy="12" r="2.2" fill="#fff"/>'],
  amd: ['AMD', '#ed1c24', '<path d="M7 7h10v10l-3-3V10h-4Z" fill="#fff"/><path d="M7 10v7h7l-3-3H10v-1Z" fill="#fff" opacity=".85"/>'],
  intel: ['Intel', '#0071c5', '<rect x="7" y="10" width="2.4" height="7" rx=".6" fill="#fff"/><rect x="7" y="6.4" width="2.4" height="2.4" rx=".6" fill="#fff"/><path d="M12 17v-7h3.2a2.8 2.8 0 0 1 2.8 2.8V17" fill="none" stroke="#fff" stroke-width="2.2"/>'],
};
// small square maker badge; empty string for an unknown maker
export const brandMark = (n, cls = '') => { const m = makerMarks[maker(n)]; return m ? `<svg class="bm${cls ? ' ' + cls : ''}" viewBox="0 0 24 24" role="img" aria-label="${m[0]}"><rect width="24" height="24" rx="6" fill="${m[1]}"/>${m[2]}</svg>` : ''; };

// shop logo from a link: the favicon of its host (or of the site inside a Google site: search),
// falling back to a letter tile if it doesn't load
export const hostOf = url => {
  try { const u = new URL(url), s = /site:([^\s&+]+)/i.exec(decodeURIComponent(u.search.replace(/\+/g, ' '))); return (s ? s[1] : u.hostname).replace(/^www\./, ''); } catch (e) { return ''; }
};
export const favicon = (url, name = '') => {
  const h = hostOf(url), c = (name || h || '').trim().charAt(0).toUpperCase(), l = /[A-Z0-9]/.test(c) ? c : '•';
  if (!h) return `<span class="fav fl" aria-hidden="true">${l}</span>`;
  return `<span class="fav" aria-hidden="true" data-l="${l}"><img src="https://www.google.com/s2/favicons?domain=${encodeURIComponent(h)}&amp;sz=64" alt="" loading="lazy" onerror="this.parentNode.classList.add('fl');this.parentNode.textContent=this.parentNode.dataset.l"></span>`;
};
