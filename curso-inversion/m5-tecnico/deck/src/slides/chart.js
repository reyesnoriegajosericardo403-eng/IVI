// Gráficas de precios en SVG para el M5 · Parte 3. Dos aspectos con el mismo dibujo:
// · pizarra (explicación): fondo de cristal, trazos gruesos, para construir cada fórmula;
// · plataforma: el marco de una plataforma de gráficas (barra de temporalidades, herramientas, leyenda, escala de
//   precios a la derecha con la etiqueta del último precio y eje de fechas) con los colores por defecto de cada indicador.
// Todas las líneas llevan pathLength = 1 para dibujarse en la línea de tiempo (drawIn de viz.js).
import { dateOf, monthOf } from '../data.js';
import { icon } from '../ui.js';

export const TV = { up: '#089981', dn: '#F23645', blue: '#2962FF', orange: '#FF6D00', purple: '#7E57C2', gray: '#787B86', sky: '#2196F3', h1: '#26A69A', h2: '#B2DFDB', h3: '#FFCDD2', h4: '#FF5252', amber: '#F7A21B', teal: '#00BCD4', green: '#4CAF50' };
export const FIBCOL = { 0: '#787B86', 0.236: '#F23645', 0.382: '#FF9800', 0.5: '#4CAF50', 0.618: '#089981', 0.786: '#00BCD4', 1: '#787B86' };
const f1 = (v) => +v.toFixed(1);
export const nf = (v, d = 2) => (v == null || !Number.isFinite(v) ? '—' : v.toLocaleString('es-MX', { minimumFractionDigits: d, maximumFractionDigits: d }));

function nice(lo, hi, n = 5) {
  const span = hi - lo || 1, raw = span / n, p = Math.pow(10, Math.floor(Math.log10(raw)));
  const st = [1, 2, 2.5, 5, 10].map((m) => m * p).find((s) => span / s <= n + 1) || 10 * p;
  const out = []; for (let v = Math.ceil(lo / st) * st; v <= hi + 1e-9; v += st) out.push(+v.toFixed(6));
  return { st, ticks: out };
}

// o: { w, h, a, b (velas visibles [a, b)), panes: [{ k, h (fracción), lo, hi, pad, ticks, dec }], gap, pad: { l, r, t, b } }
export function makeChart(o) {
  const P = { l: 14, r: 86, t: 16, b: 40, ...(o.pad || {}) }, W = o.w, H = o.h, gap = o.gap ?? 18;
  const n = o.b - o.a, plotW = W - P.l - P.r, bw = plotW / n;
  const totH = H - P.t - P.b - gap * (o.panes.length - 1);
  let y = P.t;
  const panes = {};
  for (const p of o.panes) { const ph = totH * p.h; panes[p.k] = { ...p, y0: y, y1: y + ph }; y += ph + gap; }
  const X = (i) => f1(P.l + (i - o.a + 0.5) * bw);
  const Y = (k, v) => { const p = panes[k]; return f1(p.y1 - ((v - p.lo) / (p.hi - p.lo)) * (p.y1 - p.y0)); };
  const C = { o, P, W, H, bw, panes, X, Y, a: o.a, b: o.b };
  const segs = (arr, k) => { let d = '', pen = false; for (let i = o.a; i < o.b; i++) { const v = arr[i]; if (v == null || !Number.isFinite(v)) { pen = false; continue; } d += (pen ? 'L' : 'M') + X(i) + ' ' + Y(k, v) + ' '; pen = true; } return d.trim(); };
  C.path = segs;

  C.grid = (k, o2 = {}) => {
    const p = panes[k], t = o2.ticks || nice(p.lo, p.hi, o2.n || 5).ticks;
    const ln = t.map((v) => `<line class="cg" x1="${P.l}" x2="${W - P.r}" y1="${Y(k, v)}" y2="${Y(k, v)}"/>`).join('');
    const tx = t.map((v) => `<text class="cy" x="${W - P.r + 10}" y="${Y(k, v) + 6}">${o2.fmt ? o2.fmt(v) : nf(v, o2.dec ?? p.dec ?? (p.hi - p.lo < 8 ? 2 : 0))}</text>`).join('');
    return `<g class="cgrid">${ln}</g><g class="caxy">${tx}</g>`;
  };
  C.vgrid = (step = 21) => { let s = ''; for (let i = o.a + step; i < o.b; i += step) s += `<line class="cg" x1="${X(i)}" x2="${X(i)}" y1="${P.t}" y2="${H - P.b}"/>`; return `<g class="cgrid">${s}</g>`; };
  C.dates = (step = 21, i0 = 0, o2 = {}) => {
    let s = '', last = '';
    for (let i = o.a; i < o.b; i++) { const d = dateOf(i + i0), m = monthOf(d); if (m !== last && i > o.a + 2) s += `<text class="cx" x="${X(i)}" y="${H - P.b + 28}">${m}${d.getUTCMonth() === 0 ? ' ' + d.getUTCFullYear() : ''}</text>`; last = m; }
    return `<g class="caxx ${o2.cls || ''}">${s}</g>`;
  };
  // velas: cada una en su <g class="cd"> (mecha + cuerpo) para animarlas una por una
  C.candles = (S, o2 = {}) => {
    let s = '';
    const k = o2.pane || 'p', w = Math.max(1.5, bw * (o2.body ?? 0.68));
    for (let i = Math.max(o.a, o2.i0 ?? o.a); i < Math.min(o.b, o2.i1 ?? o.b); i++) {
      const up = S.c[i] >= S.o[i], col = o2.mono || (up ? TV.up : TV.dn), y0 = Y(k, Math.max(S.o[i], S.c[i])), y1 = Y(k, Math.min(S.o[i], S.c[i]));
      s += `<g class="cd ${up ? 'u' : 'd'}" data-i="${i}" style="--cc:${col}"><line x1="${X(i)}" x2="${X(i)}" y1="${Y(k, S.h[i])}" y2="${Y(k, S.l[i])}" stroke="${col}" stroke-width="${Math.max(1.4, Math.min(3, bw * 0.12))}"/><rect x="${f1(X(i) - w / 2)}" y="${y0}" width="${f1(w)}" height="${Math.max(1.4, f1(y1 - y0))}" fill="${col}" rx="${bw > 14 ? 2 : 0}"/></g>`;
    }
    return `<g class="cdls ${o2.cls || ''}">${s}</g>`;
  };
  C.line = (arr, o2 = {}) => `<path class="ln-path cl ${o2.cls || ''}" pathLength="1" d="${segs(arr, o2.pane || 'p')}" stroke="${o2.col || TV.blue}" stroke-width="${o2.w || 3}" fill="none" ${o2.dash ? `stroke-dasharray="${o2.dash}"` : ''}/>`;
  C.band = (up, lo, o2 = {}) => {
    const k = o2.pane || 'p'; let top = '', bot = [];
    for (let i = o.a; i < o.b; i++) { if (up[i] == null || lo[i] == null) continue; top += (top ? 'L' : 'M') + X(i) + ' ' + Y(k, up[i]) + ' '; bot.unshift('L' + X(i) + ' ' + Y(k, lo[i])); }
    return `<path class="cband ${o2.cls || ''}" d="${top}${bot.join(' ')} Z" fill="${o2.fill || 'rgba(33,150,243,.08)'}"/>`;
  };
  C.hist = (arr, o2 = {}) => {
    const k = o2.pane || 'm', z = Y(k, 0), w = Math.max(1.2, bw * 0.62); let s = '';
    for (let i = o.a; i < o.b; i++) {
      const v = arr[i]; if (v == null) continue;
      const pv = arr[i - 1] ?? v;
      const col = o2.col ? o2.col(v, pv, i) : v >= 0 ? (pv < v ? TV.h1 : TV.h2) : (pv < v ? TV.h3 : TV.h4);
      const yv = Y(k, v);
      s += `<rect class="hb" data-i="${i}" x="${f1(X(i) - w / 2)}" y="${Math.min(z, yv)}" width="${f1(w)}" height="${Math.max(0.8, f1(Math.abs(yv - z)))}" fill="${col}"/>`;
    }
    return `<g class="chist ${o2.cls || ''}">${s}</g>`;
  };
  C.vol = (S, o2 = {}) => {
    const k = o2.pane || 'v', w = Math.max(1.2, bw * 0.68); let s = '';
    for (let i = o.a; i < o.b; i++) { const up = S.c[i] >= S.o[i], hot = o2.hot && o2.hot(i); const col = hot ? (o2.hotCol || '#F7A21B') : up ? 'rgba(8,153,129,.5)' : 'rgba(242,54,69,.5)'; s += `<rect class="vb${hot ? ' hot' : ''}" data-i="${i}" x="${f1(X(i) - w / 2)}" y="${Y(k, S.v[i])}" width="${f1(w)}" height="${f1(Y(k, 0) - Y(k, S.v[i]))}" fill="${col}"/>`; }
    return `<g class="cvol ${o2.cls || ''}">${s}</g>`;
  };
  C.hline = (v, o2 = {}) => { const k = o2.pane || 'p'; return `<g class="chl ${o2.cls || ''}"><line x1="${o2.x0 != null ? X(o2.x0) : P.l}" x2="${o2.x1 != null ? X(o2.x1) : W - P.r}" y1="${Y(k, v)}" y2="${Y(k, v)}" stroke="${o2.col || TV.gray}" stroke-width="${o2.w || 2}" ${o2.dash ? `stroke-dasharray="${o2.dash}"` : ''}/>${o2.label ? `<text x="${o2.lx ?? (o2.x1 != null ? X(o2.x1) - 8 : W - P.r - 10)}" y="${Y(k, v) + (o2.ly ?? -10)}" text-anchor="end" fill="${o2.tc || o2.col || TV.gray}">${o2.label}</text>` : ''}</g>`; };
  C.zone = (v0, v1, o2 = {}) => { const k = o2.pane || 'p'; return `<rect class="czone ${o2.cls || ''}" x="${o2.x0 != null ? X(o2.x0) : P.l}" width="${(o2.x1 != null ? X(o2.x1) : W - P.r) - (o2.x0 != null ? X(o2.x0) : P.l)}" y="${Y(k, Math.max(v0, v1))}" height="${Math.abs(Y(k, v0) - Y(k, v1))}" fill="${o2.fill || 'rgba(126,87,194,.1)'}"/>`; };
  C.dot = (i, v, o2 = {}) => `<g class="cdot ${o2.cls || ''}"><circle cx="${X(i)}" cy="${Y(o2.pane || 'p', v)}" r="${o2.r || 9}" fill="${o2.col || '#F7A21B'}" stroke="${o2.stroke || '#fff'}" stroke-width="3"/>${o2.label ? `<text x="${X(i) + (o2.dx ?? 16)}" y="${Y(o2.pane || 'p', v) + (o2.dy ?? -14)}" text-anchor="${o2.anchor || 'start'}" fill="${o2.tc || o2.col || '#F7A21B'}">${o2.label}</text>` : ''}</g>`;
  C.last = (v, o2 = {}) => `<g class="clast ${o2.cls || ''}"><line x1="${P.l}" x2="${W - P.r}" y1="${Y(o2.pane || 'p', v)}" y2="${Y(o2.pane || 'p', v)}" stroke="${o2.col || TV.up}" stroke-dasharray="2 4" stroke-width="1.5"/><rect x="${W - P.r + 2}" y="${Y(o2.pane || 'p', v) - 15}" width="${P.r - 4}" height="30" rx="4" fill="${o2.col || TV.up}"/><text x="${W - P.r + P.r / 2}" y="${Y(o2.pane || 'p', v) + 7}" text-anchor="middle" fill="#fff">${nf(v, o2.dec ?? 2)}</text></g>`;
  C.sep = () => Object.values(panes).slice(1).map((p) => `<line class="csep" x1="0" x2="${W}" y1="${f1(p.y0 - gap / 2)}" y2="${f1(p.y0 - gap / 2)}"/>`).join('');
  C.svg = (body, o2 = {}) => `<svg class="ch ${o2.cls || ''}" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" style="${o2.style || ''}">${body}</svg>`;
  return C;
}

// rango vertical con margen a partir de varias series en [a, b)
export function range(a, b, arrs, padK = 0.08, lo0, hi0) {
  let lo = Infinity, hi = -Infinity;
  for (const x of arrs) for (let i = a; i < b; i++) { const v = x[i]; if (v != null && Number.isFinite(v)) { lo = Math.min(lo, v); hi = Math.max(hi, v); } }
  if (lo0 != null) lo = Math.min(lo, lo0); if (hi0 != null) hi = Math.max(hi, hi0);
  const pd = (hi - lo) * padK || 1;
  return [lo - pd, hi + pd];
}

// ---------- Marco de plataforma ----------
// o: { sym, tf, theme: 'light'|'dark', legend, legends: [[top px, html]], svg, cls, style, tools, math }
// math = true: arranca como pizarra (sólo el dibujo sobre cristal); toPlatform() enciende el fondo y los controles.
const TFS = ['1m', '1h', '4h', 'D', 'S', 'M'];
export function platform(o) {
  const tf = o.tf || 'D';
  return `<div class="pf ${o.theme === 'dark' ? 'pf-dark' : 'pf-light'} ${o.math ? 'math' : ''} ${o.cls || ''}" style="${o.style || ''}">
    <div class="pf-glass"></div><div class="pf-bg"></div>
    <div class="pf-top"><span class="pf-sym">${icon('search', 18, 2.2)} ${o.sym || 'TRIGAL'}</span>
      <span class="pf-tfs">${TFS.map((x) => `<b class="${x === tf ? 'on' : ''}">${x}</b>`).join('')}</span>
      <span class="pf-sep"></span><span class="pf-btn">${icon('candle', 18, 2)} Velas</span><span class="pf-btn">ƒx Indicadores</span><span class="pf-btn pf-r">${icon('clock', 18, 2)}</span></div>
    <div class="pf-side">${(o.tools || ['cursor', 'trend', 'fib', 'text', 'ruler']).map((k) => `<i class="pf-t" data-t="${k}">${TOOL[k] || ''}</i>`).join('')}</div>
    <div class="pf-main">${o.svg}<div class="pf-leg">${o.legend || ''}</div>${(o.legends || []).map(([top, html]) => `<div class="pf-leg pf-leg2" style="top:${top}px">${html}</div>`).join('')}</div></div>`;
}
const TOOL = {
  cursor: '<svg viewBox="0 0 24 24"><path d="M12 3v18M3 12h18" /></svg>',
  trend: '<svg viewBox="0 0 24 24"><path d="M4 19 20 5"/><circle cx="4" cy="19" r="2"/><circle cx="20" cy="5" r="2"/></svg>',
  fib: '<svg viewBox="0 0 24 24"><path d="M3 5h18M3 10h18M3 14h18M3 19h18"/></svg>',
  text: '<svg viewBox="0 0 24 24"><path d="M5 5h14M12 5v14"/></svg>',
  ruler: '<svg viewBox="0 0 24 24"><path d="M4 16 16 4l4 4L8 20z"/><path d="M8 12l2 2M11 9l2 2"/></svg>',
};
// leyenda OHLC de una vela
export const ohlcLeg = (S, i, o = {}) => {
  const up = S.c[i] >= S.o[i], c = up ? TV.up : TV.dn;
  return `<span class="pl-sym">${o.sym || 'TRIGAL'} · ${o.tf || '1D'}</span> <span class="pl-k">A</span><b style="color:${c}">${nf(S.o[i])}</b> <span class="pl-k">Máx</span><b style="color:${c}">${nf(S.h[i])}</b> <span class="pl-k">Mín</span><b style="color:${c}">${nf(S.l[i])}</b> <span class="pl-k">C</span><b style="color:${c}">${nf(S.c[i])}</b>`;
};
export const indLeg = (name, items) => `<span class="pl-ind">${name}</span> ${items.map(([v, col]) => `<b style="color:${col}">${v}</b>`).join(' ')}`;

// ---------- Animaciones en la línea de tiempo ----------
// velas que aparecen de izquierda a derecha (crecen desde el centro de su cuerpo)
export function growCandles(ctx, root, t, o = {}) {
  const cs = [...root.querySelectorAll(o.sel || '.cd')];
  const st = o.st ?? Math.min(0.05, (o.d ?? 1.6) / Math.max(1, cs.length));
  ctx.M.set(cs, { autoAlpha: 0 }, Math.max(0, t - 0.01));
  ctx.M.fromTo(cs, { autoAlpha: 0, scaleY: 0.15, transformOrigin: '50% 50%', transformBox: 'fill-box' }, { autoAlpha: 1, scaleY: 1, duration: 0.35, ease: 'out', stagger: st, immediateRender: false }, t);
  return t + cs.length * st + 0.35;
}
export function growBars(ctx, root, sel, t, o = {}) {
  const bs = [...root.querySelectorAll(sel)];
  const st = o.st ?? Math.min(0.04, (o.d ?? 1.4) / Math.max(1, bs.length));
  ctx.M.fromTo(bs, { scaleY: 0, transformOrigin: o.origin || '50% 100%', transformBox: 'fill-box' }, { scaleY: 1, duration: 0.4, ease: 'out', stagger: st, immediateRender: false }, t);
  return t + bs.length * st + 0.4;
}
// de pizarra a plataforma: se enciende el fondo de la plataforma alrededor del mismo dibujo, se apagan las anotaciones
// de la pizarra (.anno) y aparecen la escala, la etiqueta del último precio y la leyenda (.pfx)
export function toPlatform(ctx, box, t) {
  const q = (s) => [...box.querySelectorAll(s)];
  ctx.hide(q('.anno'), t, 0.35);
  ctx.M.to(box.querySelector('.pf-glass'), { autoAlpha: 0, duration: 0.6, ease: 'inout' }, t + 0.1);
  ctx.show(box.querySelector('.pf-bg'), t + 0.1, { y: 0, s: 1, d: 0.6 });
  ctx.show(q('.pf-top, .pf-side'), t + 0.3, { y: -10, st: 0.1, d: 0.5 });
  const px = q('.pfx, .pf-leg'); if (px.length) ctx.show(px, t + 0.55, { y: 6, st: 0.05, d: 0.45 });
  ctx.sfx(t, 'whoosh');
  return t + 1.2;
}
// muestra una plataforma completa de golpe (sin pasar por la pizarra)
export function showPlatform(ctx, box, t) {
  ctx.show(box, t, { y: 30, s: 0.98, d: 0.7 });
  return t + 0.8;
}
