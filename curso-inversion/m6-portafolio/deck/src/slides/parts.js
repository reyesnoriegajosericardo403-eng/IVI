// Piezas propias del M5 · Parte 3: el método «de la ecuación a la pantalla» (los tres pasos en el encabezado), tarjetas
// de fórmula que se escriben renglón por renglón, la plataforma con su gráfica, la balanza del RSI y su curva.
import { icon } from '../ui.js';
import { makeChart, platform } from './chart.js';

// ---------- método en tres pasos (va en el lugar del «kick» del título) ----------
const STEPS = [['bolt', 'La idea'], ['spark', 'La ecuación dibujada'], ['chart', 'En la plataforma']];
export const stepper = (k0 = 0) => `<span class="stp">${STEPS.map(([ic, s], i) => `<span class="sp3" data-k="${i}"><i class="on" style="opacity:${i === k0 ? 1 : 0}"></i>${icon(ic, 18, 2.2)}<b>${i + 1}</b> ${s}</span>`).join('<em>›</em>')}</span>`;
export function stepOn(ctx, el, k, t) {
  el.querySelectorAll('.stp .sp3').forEach((p, i) => ctx.M.to(p.querySelector('.on'), { opacity: i === k ? 1 : 0, duration: 0.45, ease: 'inout' }, t));
}

// ---------- tarjeta de fórmula ----------
export const frac = (a, b, cls = '') => `<span class="fr ${cls}"><span>${a}</span><span>${b}</span></span>`;
// o: { k (encabezado), rows: [html | { html, cls }], note, dark, cls, style }
export function fx(o) {
  return `<div class="fx card ${o.dark ? 'glass-dark' : 'glass'} ${o.cls || ''}" style="${o.style || ''}">${o.k ? `<div class="fxk">${o.k}</div>` : ''}` +
    (o.rows || []).map((r, i) => `<div class="fq ${typeof r === 'object' ? r.cls || '' : ''}" data-i="${i}">${typeof r === 'object' ? r.html : r}</div>`).join('') +
    (o.note ? `<p class="fxn">${o.note}</p>` : '') + '</div>';
}
// muestra la tarjeta con sus primeros renglones; luego showRow para cada renglón nuevo
export function showFx(ctx, card, t, n = 1) {
  ctx.show(card, t, { y: 24, s: 0.98, d: 0.6 });
  const k = card.querySelector('.fxk'); if (k) ctx.show(k, t + 0.15, { y: 8, d: 0.4 });
  const rows = [...card.querySelectorAll('.fq')].slice(0, n);
  rows.forEach((r, i) => ctx.show(r, t + 0.3 + i * 0.35, { y: 14, d: 0.5 }));
  rows.forEach((r) => (r.dataset.shown = '1'));
  return t + 0.8 + rows.length * 0.35;
}
export function showRow(ctx, card, i, t, o = {}) {
  const r = card.querySelectorAll('.fq')[i]; if (!r) return t;
  ctx.show(r, t, { y: 14, d: 0.5 });
  if (o.hl) { ctx.M.fromTo(r, { backgroundColor: 'rgba(247,162,27,.28)' }, { backgroundColor: 'rgba(247,162,27,0)', duration: 1.4, ease: 'inout', immediateRender: false }, t + 0.3); }
  return t + 0.6;
}
export function showNote(ctx, card, t) { const n = card.querySelector('.fxn'); if (n) ctx.show(n, t, { y: 10, d: 0.5 }); return t + 0.6; }

// ---------- plataforma + gráfica ----------
// o: { x, y, w, h, theme, math, tf, legend, legends, a, b, panes, gap, pad, build(C) → cuerpo SVG, cls, tools }
export function pfBox(o) {
  const C = makeChart({ w: o.w - 50, h: o.h - 52, a: o.a, b: o.b, panes: o.panes, gap: o.gap, pad: o.pad });
  const body = o.build(C);
  return { C, html: platform({ ...o, svg: C.svg(body), style: `left:${o.x}px;top:${o.y}px;width:${o.w}px;height:${o.h}px;${o.style || ''}` }) };
}
// gráfica suelta (pizarra sin marco): o: { w, h, a, b, panes, pad, build(C), cls, style }
export function chartBox(o) {
  const C = makeChart({ w: o.w, h: o.h, a: o.a, b: o.b, panes: o.panes, gap: o.gap, pad: o.pad });
  return { C, html: `<div class="chbox card ${o.dark ? 'glass-dark' : 'glass'} ${o.cls || ''}" style="left:${o.x}px;top:${o.y}px;width:${o.w + 40}px;height:${o.h + 40 + (o.hd ? 50 : 0)}px;${o.style || ''}">${o.hd ? `<h5 class="chh">${o.hd}</h5>` : ''}${C.svg(o.build(C))}</div>` };
}

// ---------- la balanza del RSI ----------
export function scaleSVG(o = {}) {
  const W = o.w || 520, H = o.h || 340, cx = W / 2;
  return `<svg class="rsc ${o.cls || ''}" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
    <path class="rsc-base" d="M${cx - 70} ${H - 14} L${cx + 70} ${H - 14} L${cx + 20} ${H - 40} L${cx - 20} ${H - 40} Z"/><rect class="rsc-post" x="${cx - 9}" y="92" width="18" height="${H - 130}" rx="9"/>
    <g class="rsc-beam" style="transform-origin:${cx}px 96px">
      <rect x="${cx - 210}" y="88" width="420" height="16" rx="8" class="rsc-bar"/><circle cx="${cx}" cy="96" r="16" class="rsc-hub"/>
      <g class="pan pl" transform="translate(${cx - 190} 96)"><path class="cord" d="M0 0 L-62 120 M0 0 L62 120"/><path class="dish up" d="M-80 120 Q0 168 80 120 Z"/><text class="pt" x="0" y="196">Ganancias</text><text class="pv" x="0" y="232">—</text></g>
      <g class="pan pr" transform="translate(${cx + 190} 96)"><path class="cord" d="M0 0 L-62 120 M0 0 L62 120"/><path class="dish dn" d="M-80 120 Q0 168 80 120 Z"/><text class="pt" x="0" y="196">Pérdidas</text><text class="pv" x="0" y="232">—</text></g>
    </g></svg>`;
}
// inclina la balanza (pura, para el simulador): rs ≥ 0
export function setScale(svg, up, dn) {
  const rs = dn > 0 ? up / dn : 9, ang = Math.max(-14, Math.min(14, -Math.log(Math.max(0.05, rs)) * 11));
  const beam = svg.querySelector('.rsc-beam'); beam.style.transform = `rotate(${ang.toFixed(2)}deg)`;
  svg.querySelectorAll('.pan').forEach((p, i) => { const base = p.getAttribute('transform').replace(/ rotate\(.*\)/, ''); p.setAttribute('transform', `${base} rotate(${(-ang).toFixed(2)})`); });
  const v = svg.querySelectorAll('.pv'); v[0].textContent = up.toFixed(2); v[1].textContent = dn.toFixed(2);
  return ang;
}

// ---------- curva RSI = 100 − 100 / (1 + RS) ----------
export const RSI_CURVE = { w: 640, h: 380, rsMax: 6, pad: { l: 70, r: 26, t: 26, b: 56 } };
export function rsiCurveSVG(o = {}) {
  const W = o.w || RSI_CURVE.w, H = o.h || RSI_CURVE.h, P = RSI_CURVE.pad, M = RSI_CURVE.rsMax;
  const X = (rs) => P.l + (rs / M) * (W - P.l - P.r), Y = (v) => H - P.b - (v / 100) * (H - P.t - P.b);
  let d = ''; for (let k = 0; k <= 120; k++) { const rs = (k / 120) * M; d += (k ? 'L' : 'M') + X(rs).toFixed(1) + ' ' + Y(100 - 100 / (1 + rs)).toFixed(1) + ' '; }
  const gy = [0, 30, 50, 70, 100].map((v) => `<line class="g" x1="${P.l}" x2="${W - P.r}" y1="${Y(v)}" y2="${Y(v)}" ${v === 30 || v === 70 ? 'stroke-dasharray="8 8"' : ''}/><text class="yt" x="${P.l - 12}" y="${Y(v) + 7}">${v}</text>`).join('');
  const gx = [0, 1, 2, 3, 4, 5, 6].map((r) => `<text class="xt" x="${X(r)}" y="${H - P.b + 34}">${r}</text>`).join('');
  return `<svg class="rcurve ${o.cls || ''}" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
    <rect class="zob" x="${P.l}" y="${Y(100)}" width="${W - P.l - P.r}" height="${Y(70) - Y(100)}"/><rect class="zos" x="${P.l}" y="${Y(30)}" width="${W - P.l - P.r}" height="${Y(0) - Y(30)}"/>
    ${gy}${gx}<text class="ax" x="${W - P.r}" y="${H - 8}" text-anchor="end">RS</text><text class="ax" x="${P.l - 50}" y="${P.t - 4}">RSI</text>
    <path class="ln-path rc" pathLength="1" d="${d}"/>
    <g class="rdot"><line class="rg1" x1="0" x2="0" y1="0" y2="0"/><line class="rg2" x1="0" x2="0" y1="0" y2="0"/><circle r="12"/><text class="rl" x="0" y="0"></text></g></svg>`;
}
export function setRsiDot(svg, rs) {
  const W = +svg.getAttribute('width'), H = +svg.getAttribute('height'), P = RSI_CURVE.pad, M = RSI_CURVE.rsMax;
  const r = Math.min(M, Math.max(0, rs)), v = 100 - 100 / (1 + r);
  const x = P.l + (r / M) * (W - P.l - P.r), y = H - P.b - (v / 100) * (H - P.t - P.b);
  const g = svg.querySelector('.rdot'); g.querySelector('circle').setAttribute('cx', x.toFixed(1)); g.querySelector('circle').setAttribute('cy', y.toFixed(1));
  const l1 = g.querySelector('.rg1'), l2 = g.querySelector('.rg2');
  l1.setAttribute('x1', x); l1.setAttribute('x2', x); l1.setAttribute('y1', y); l1.setAttribute('y2', H - P.b);
  l2.setAttribute('x1', P.l); l2.setAttribute('x2', x); l2.setAttribute('y1', y); l2.setAttribute('y2', y);
  const t = g.querySelector('.rl'); t.setAttribute('x', Math.min(W - 150, x + 16)); t.setAttribute('y', Math.max(22, y - 16)); t.textContent = `RSI ${v.toFixed(1)}`;
  return v;
}

// ---------- tarjeta con ícono grande (errores, sesgos, recomendaciones) ----------
export const tileHTML = (ic, h, p, o = {}) => `<div class="tile card ${o.dark ? 'glass-dark' : 'glass'} ${o.cls || ''}" style="${o.style || ''};--cc:${o.cc || '#1E9FB0'}"><span class="ti">${icon(ic, 40, 1.8)}</span><h4>${h}</h4>${p ? `<p>${p}</p>` : ''}</div>`;
