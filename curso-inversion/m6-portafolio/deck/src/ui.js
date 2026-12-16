// Utilidades de DOM: elementos, líneas con máscara, íconos de un trazo.
export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];

export function h(tag, cls = '', html = '', attrs = {}) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html) e.innerHTML = html;
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  return e;
}

// ml('línea 1\nlínea 2') → spans con máscara para revelar línea por línea
export function ml(text, cls = '') {
  const lines = Array.isArray(text) ? text : String(text).split('\n');
  return lines.map((l) => `<span class="mask ${cls}"><span class="ln">${l}</span></span>`).join('');
}

const P = {
  search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
  globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.6 2.6 2.6 14.4 0 17M12 3.5c-2.6 2.6-2.6 14.4 0 17"/>',
  shield: '<path d="M12 3l7 3v5.5c0 4.4-3 8-7 9.5-4-1.5-7-5.1-7-9.5V6z"/><path d="M8.8 12.2l2.2 2.2 4.4-4.6"/>',
  eye: '<path d="M2.5 12s3.5-6.5 9.5-6.5S21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>',
  chat: '<path d="M4 5.5h16v10H9l-5 4z"/><path d="M8 10h8M8 13h5"/>',
  doc: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  alert: '<path d="M12 3.5l9.5 16.5h-19z"/><path d="M12 10v4.5M12 17.5v.01"/>',
  coins: '<ellipse cx="9" cy="7" rx="5.5" ry="2.5"/><path d="M3.5 7v4c0 1.4 2.5 2.5 5.5 2.5s5.5-1.1 5.5-2.5V7"/><path d="M9.5 15.4c.9 2 3.2 3.1 6 3.1 3 0 5.5-1.1 5.5-2.5v-4c0-1.2-1.9-2.2-4.4-2.4"/>',
  phone: '<rect x="6.5" y="2.5" width="11" height="19" rx="2.5"/><path d="M10.5 18.5h3"/>',
  mail: '<rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="M3.5 6.5L12 13l8.5-6.5"/>',
  lock: '<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V8a4 4 0 018 0v2.5M12 14.5v2.5"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4.5 20.5c1-4 4-6 7.5-6s6.5 2 7.5 6"/>',
  home: '<path d="M3.5 11L12 4l8.5 7"/><path d="M6 9.5V20h12V9.5M10 20v-5h4v5"/>',
  bank: '<path d="M3 9.5L12 4l9 5.5z"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20.5h18"/>',
  arrow: '<path d="M4 12h15M13.5 6.5L19 12l-5.5 5.5"/>',
  swap: '<path d="M4 9h15l-4-4M20 15H5l4 4"/>',
  users: '<circle cx="9" cy="8.5" r="3.5"/><path d="M2.5 19.5c.8-3.4 3.4-5 6.5-5s5.7 1.6 6.5 5"/><path d="M15.5 5.2a3.5 3.5 0 010 6.6M18 14.8c1.9.6 3.1 2.2 3.5 4.7"/>',
  timer: '<circle cx="12" cy="13.5" r="7.5"/><path d="M12 9.5v4l2.5 2M9.5 2.5h5"/>',
  drag: '<path d="M8 13V6.5a1.5 1.5 0 013 0V12M11 11.5v-6a1.5 1.5 0 013 0V12M14 12V7.5a1.5 1.5 0 013 0V15c0 3.6-2.4 6-5.8 6-2.4 0-3.7-1-5-3l-2.4-3.9a1.5 1.5 0 012.5-1.6L8 14"/>',
  bolt: '<path d="M13 2.5L5 13.5h6l-1 8 8-11h-6z"/>',
  key: '<circle cx="8" cy="12" r="4.5"/><path d="M12.5 12H21M18 12v3.5M15.5 12v2.5"/>',
  link: '<path d="M10 14a4 4 0 005.7 0l3.2-3.2a4 4 0 00-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 00-5.7 0l-3.2 3.2a4 4 0 005.7 5.7l1-1"/>',
  id: '<rect x="2.5" y="5" width="19" height="14" rx="2"/><circle cx="8.5" cy="11" r="2.3"/><path d="M5 16.2c.6-1.5 1.9-2.3 3.5-2.3s2.9.8 3.5 2.3M14 10h5M14 13.5h4"/>',
  download: '<path d="M12 3.5v11M7.5 10l4.5 4.5 4.5-4.5M4.5 19.5h15"/>',
  sign: '<path d="M4 18.5c2.5 0 3.5-5 5.5-5s.5 4.5 2.5 4.5 2.5-3 4-3 1.5 2 4 2"/><path d="M4 21h16"/>',
  info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5.5M12 7.8v.01"/>',
  flag: '<path d="M5.5 21V4M5.5 4.5h11l-2.5 4 2.5 4h-11"/>',
  chart: '<path d="M3.5 19.5h17"/><path d="M5 15.5l4.5-4.5 3.5 3 6-6.5"/><path d="M15 7.5h4v4"/>',
  hourglass: '<path d="M6.5 3.5h11M6.5 20.5h11"/><path d="M7.5 3.5c0 5 9 6 9 8.5s-9 3.5-9 8.5M16.5 3.5c0 5-9 6-9 8.5s9 3.5 9 8.5"/>',
  rails: '<path d="M3.5 18.5L20.5 9.5"/><path d="M3.5 13.5c3-4 5 4 8.5 0s5-6 8.5-2"/>',
  basket: '<path d="M3.5 10.5h17l-2 9h-13z"/><path d="M8 10.5l3-6M16 10.5l-3-6M9 14v3M12 14v3M15 14v3"/>',
  percent: '<path d="M18.5 5.5l-13 13"/><circle cx="7.5" cy="7.5" r="2.5"/><circle cx="16.5" cy="16.5" r="2.5"/>',
  drop: '<path d="M12 3.5c3.5 4.5 6 7.5 6 10.5a6 6 0 01-12 0c0-3 2.5-6 6-10.5z"/>',
  tag: '<path d="M3.5 12.5V4.5h8l9 9-8 8z"/><circle cx="8" cy="9" r="1.6"/>',
  lever: '<path d="M2.5 15.5l19-6"/><path d="M12 12.5l-3 7h6z"/><rect x="2.5" y="10" width="4" height="4" rx="1"/>',
  zigzag: '<path d="M2.5 16.5l4-7 3.5 6 4-10 3 8 4.5-5"/>',
  candle: '<path d="M7 3.5v17M17 5.5v14"/><rect x="5" y="7.5" width="4" height="8" rx="1"/><rect x="15" y="9.5" width="4" height="6" rx="1"/>',
  news: '<rect x="3.5" y="4.5" width="14" height="15" rx="2"/><path d="M17.5 8.5h3v9a2 2 0 01-2 2"/><path d="M7 8.5h7M7 12h7M7 15.5h4"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  card: '<rect x="2.5" y="5.5" width="19" height="13" rx="2"/><path d="M2.5 9.5h19M6 15h4"/>',
  grid: '<rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/>',
  cart: '<path d="M3 4.5h2.5l2 10.5h10.5l2-7.5H7"/><circle cx="9" cy="19" r="1.5"/><circle cx="17" cy="19" r="1.5"/>',
  scale: '<path d="M12 4v16M6 20.5h12M5 7.5h14"/><path d="M5 7.5l-2.5 6h5zM19 7.5l-2.5 6h5z"/>',
  spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M18 6l-2.5 2.5M8.5 15.5L6 18"/>',
  film: '<rect x="3" y="4.5" width="18" height="15" rx="2"/><path d="M7 4.5v15M17 4.5v15M3 8.5h4M3 12h4M3 15.5h4M17 8.5h4M17 12h4M17 15.5h4"/>',
  camera: '<path d="M4 7.5h3.5L9 5h6l1.5 2.5H20a1 1 0 0 1 1 1V18a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8.5a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="3.6"/>',
  cctv: '<path d="M3 7.5l13-4 2 6-13 4z"/><path d="M8 12.5l1.5 4.5H5M18 9l3 1"/><circle cx="12.5" cy="7.5" r="1"/>',
  truck: '<path d="M2.5 6.5h11v9h-11zM13.5 9.5h4l3 3v3h-7"/><circle cx="6.5" cy="17.5" r="1.8"/><circle cx="16.5" cy="17.5" r="1.8"/>',
  mega: '<path d="M3.5 10v4h3l8 4.5v-13l-8 4.5z"/><path d="M18 9a4 4 0 0 1 0 6M7 14l1.5 5h2.5l-1.2-4.4"/>',
  bread: '<path d="M4 11.5a8 5.5 0 0 1 16 0v6.5a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18z"/><path d="M8.5 9.5l1.5 2M12 8.5l1.5 2M15.5 9.5l1.5 2"/>',
  wallet: '<path d="M4 7.5h14.5a1.5 1.5 0 0 1 1.5 1.5v9a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18z"/><path d="M4 7.5l11-3v3M15.5 13.5h4.5"/><circle cx="16.5" cy="13.5" r=".6"/>',
  play: '<circle cx="12" cy="12" r="9"/><path d="M10 8.5l5.5 3.5-5.5 3.5z"/>',
  // M6 · náutica
  anchor: '<circle cx="12" cy="5" r="2"/><path d="M12 7v13.5M8 10.5h8"/><path d="M4.5 14c.5 4 3.5 6.5 7.5 6.5s7-2.5 7.5-6.5M3 15.5l1.5-1.5 1.5 1.5M18 15.5l1.5-1.5 1.5 1.5"/>',
  compass: '<circle cx="12" cy="12" r="8.5"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/><path d="M12 3.5v1.5M12 19v1.5M3.5 12H5M19 12h1.5"/>',
  wave: '<path d="M2.5 9c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 3-2"/><path d="M2.5 15c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 3-2"/>',
  sail: '<path d="M11 3v15"/><path d="M11 4l7 12h-7zM9.5 6L5 16h4.5"/><path d="M3 19c1.5 1 3 1.5 9 1.5s7.5-.5 9-1.5"/>',
  light: '<path d="M9 21l1-11h4l1 11zM10 10l.5-3h3l.5 3M12 7V4.5"/><path d="M15.5 6l4-2M15.5 9l4 1M8.5 6l-4-2M8.5 9l-4 1"/>',
  target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
  calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 9.5h17M8 3v4M16 3v4M7.5 13h2M11 13h2M14.5 13h2M7.5 16.5h2M11 16.5h2"/>',
  layers: '<path d="M12 3.5l9 4.5-9 4.5-9-4.5z"/><path d="M3 12l9 4.5 9-4.5M3 16l9 4.5 9-4.5"/>',
  book: '<path d="M12 6c-2-1.5-5-2-8.5-1.5V19c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V4.5C17 4 14 4.5 12 6z"/><path d="M12 6v14.5"/>',
  gauge: '<path d="M4 17a8 8 0 1 1 16 0"/><path d="M12 17l4-5.5"/><circle cx="12" cy="17" r="1.3"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.2 5.2l1.8 1.8M17 17l1.8 1.8M18.8 5.2L17 7M7 17l-1.8 1.8"/>',
  ring: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4"/><path d="M6 6l3.2 3.2M18 6l-3.2 3.2M6 18l3.2-3.2M18 18l-3.2-3.2"/>',
  baby: '<circle cx="12" cy="7.5" r="3.5"/><path d="M6 20.5c.5-4.5 3-7 6-7s5.5 2.5 6 7"/><path d="M10.5 7.5h.01M13.5 7.5h.01"/>',
  briefcase: '<rect x="3" y="7.5" width="18" height="12" rx="2"/><path d="M8.5 7.5V5.5a1.5 1.5 0 0 1 1.5-1.5h4a1.5 1.5 0 0 1 1.5 1.5v2M3 12.5h18"/>',
  gift: '<rect x="3.5" y="9" width="17" height="11.5" rx="1.5"/><path d="M3.5 13h17M12 9v11.5M12 9c-1.5-3-5-4-5-1.5S10 9 12 9zM12 9c1.5-3 5-4 5-1.5S14 9 12 9z"/>',
  thermo: '<path d="M10 14.5V5a2 2 0 0 1 4 0v9.5a4 4 0 1 1-4 0z"/><path d="M12 9v7"/>',
  barrel: '<ellipse cx="12" cy="5" rx="6" ry="2"/><path d="M6 5c-1 5-1 9 0 14M18 5c1 5 1 9 0 14"/><ellipse cx="12" cy="19" rx="6" ry="2"/><path d="M5.5 10h13M5.5 14h13"/>',
  ruler: '<path d="M3 16.5L16.5 3 21 7.5 7.5 21z"/><path d="M7 12.5l1.5 1.5M10 9.5l2 2M13 6.5l1.5 1.5"/>',
  pie: '<path d="M12 3.5a8.5 8.5 0 1 0 8.5 8.5H12z"/><path d="M15 2.5v6.5h6.5A6.5 6.5 0 0 0 15 2.5z"/>',
  crown: '<path d="M4 18.5h16M5 16l-1.5-9 5 4 3.5-6 3.5 6 5-4-1.5 9z"/>',
};
export function icon(name, size = 24, stroke = 1.6) {
  return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[name] || ''}</svg>`;
}

// Símbolo de VALU (barra + anillo) en SVG, para fondos y marca
export function valuMark(color = '#fff', opacity = 1) {
  return `<svg viewBox="0 0 120 80" aria-hidden="true"><g fill="none" stroke="${color}" stroke-opacity="${opacity}" stroke-linecap="round"><path d="M22 10h76" stroke-width="13"/><rect x="16" y="32" width="88" height="42" rx="21" stroke-width="12"/></g></svg>`;
}

export const fmt = (n, d = 0) => n.toLocaleString('es-MX', { minimumFractionDigits: d, maximumFractionDigits: d });
