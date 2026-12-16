// Piezas de las escenas: tarjetas de fórmula que se escriben renglón por renglón y tarjetas con ícono grande.
import { icon } from '../ui.js';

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

// ---------- tarjeta con ícono grande (errores, sesgos, recomendaciones) ----------
export const tileHTML = (ic, h, p, o = {}) => `<div class="tile card ${o.dark ? 'glass-dark' : 'glass'} ${o.cls || ''}" style="${o.style || ''};--cc:${o.cc || '#1E9FB0'}"><span class="ti">${icon(ic, 40, 1.8)}</span><h4>${h}</h4>${p ? `<p>${p}</p>` : ''}</div>`;
