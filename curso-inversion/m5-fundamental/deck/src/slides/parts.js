// Piezas propias del M5 · Parte 2: expediente de seis preguntas, tarjeta de razón financiera con semáforo,
// cascada de utilidades, cita, cara de Mr. Market y la ayuda «bakeryZero» para la panadería del M4.
import { icon, fmt } from '../ui.js';

// ---------- panadería en reposo (todas las acciones y etiquetas en 0) ----------
const B0 = { cust: 0, pay: 0, cafe: 0, iou: 0, van: 0, ads: 0, adm: 0, bank: 0, gov: 0, own: 0, sup: 0, photo: 0, flash: 0, cctv: 0, film: 0, bake: 0.6, work: 1, r0: 0, r1: 0, r2: 0, r3: 0, r4: 0, r5: 0 };
const LBL = ['l_sales', 'l_cost', 'l_cxc', 'l_trans', 'l_mkt', 'l_adm', 'l_int', 'l_tax', 'l_net', 'l_cash', 'l_inv', 'l_ppe', 'l_cxp', 'l_debt', 'l_cap', 'l_van', 'l_dep', 'l_rb', 'l_rs', 'l_rd', 'l_rm', 'l_ra'];
export const bakeryZero = (o = {}) => ({ ...B0, ...Object.fromEntries(LBL.map((k) => [k, 0])), ...o });
export const scaleZero = (o = {}) => ({ a0: 0, a1: 0, a2: 0, a3: 0, p0: 0, p1: 0, p2: 0, k0: 0, k1: 0, tilt: 0, eq: 0, hlC: 0, l_a0: 0, l_a1: 0, l_a2: 0, l_a3: 0, l_p0: 0, l_p1: 0, l_p2: 0, l_k0: 0, l_k1: 0, l_A: 0, l_P: 0, ...o });
export const scaleFull = (o = {}) => scaleZero({ a0: 1, a1: 1, a2: 1, a3: 1, p0: 1, p1: 1, p2: 1, k0: 1, k1: 1, ...o });
const CS0 = { moat: 0.35, fon: 0, atk: 0, bridge: 0, l_castle: 0, l_moat: 0 };
for (let i = 0; i < 5; i++) Object.assign(CS0, { ['src' + i]: 0, ['f' + i]: 0.5, ['fv' + i]: 1, ['l_m' + i]: 0, ['l_f' + i]: 0 });
export const castleZero = (o = {}) => ({ ...CS0, ...o });
export const riverZero = (o = {}) => ({ show: 0, tv: 0, disc: 0, arch: 0, l_y: 0, l_tv: 0, l_today: 0, ...o });

// ---------- expediente de seis preguntas ----------
export const QS = [
  ['bread', '¿Qué hace?', 'El modelo de negocio en palabras simples'],
  ['shield', 'Fortalezas', 'Su foso, su industria y su administración'],
  ['alert', 'Riesgos', 'Competitivos, operativos, macro y de gobierno'],
  ['chart', 'Métricas', 'Sus razones contra competidores y su industria'],
  ['scale', '¿Cara o barata?', 'DCF y múltiplos contra el precio'],
  ['check', 'Decisión', 'Tesis y recomendación con margen de seguridad'],
];
// o: { ans: [html×6] (respuestas; vacío = muestra la pregunta guía), style, cls, stamp }
export function dossierHTML(o = {}) {
  return `<div class="dossier ${o.cls || ''}" style="${o.style || ''}"><div class="ds-tab">${icon('search', 22, 2.2)} Expediente</div>
    <div class="ds-hd"><b class="t-display">La Espiga</b><small>Panadería artesanal · Año 2 (Módulo 4)</small>${o.stamp ? `<span class="ds-stamp">${o.stamp}</span>` : ''}</div>
    <ol class="ds-q">${QS.map(([ic, q, sub], i) => `<li class="dq" style="--i:${i}"><span class="dn">${i + 1}</span><span class="di">${icon(ic, 26, 2)}</span><div><b>${q}</b>${o.ans && o.ans[i] ? `<p class="da">${o.ans[i]}</p>` : `<small>${sub}</small>`}</div></li>`).join('')}</ol></div>`;
}

// ---------- tarjeta de razón financiera: fórmula, resultado y semáforo ----------
// o: { k, ic, num: [etiqueta, valor], den: [etiqueta, valor], res, dec, suf, pre, zones: [[desde, hasta, color, nombre]], min, max, val, note, cc, style }
export function ratioHTML(o) {
  const pos = (v) => (Math.max(0, Math.min(1, (v - o.min) / (o.max - o.min))) * 100).toFixed(1);
  const zones = (o.zones || []).map(([a, b, c, n]) => `<i style="left:${pos(a)}%;width:${(pos(b) - pos(a)).toFixed(1)}%;--zc:${c}"><em>${n || ''}</em></i>`).join('');
  return `<div class="ratio card glass-dark cc ${o.cls || ''}" style="${o.style || ''};--cc:${o.cc || '#20B486'}">
    <div class="rk">${o.ic ? `<span class="ic">${icon(o.ic, 28, 2)}</span>` : ''}<b>${o.k}</b></div>
    <div class="rf"><div class="frac"><span class="fn"><small>${o.num[0]}</small><b class="rn" data-v="${o.num[1]}">0</b></span><span class="fd"><small>${o.den[0]}</small><b class="rn" data-v="${o.den[1]}">0</b></span></div>
      <span class="eq">=</span><b class="rres" data-v="${o.res}" data-dec="${o.dec ?? 2}" data-suf="${o.suf ?? '×'}" data-pre="${o.pre || ''}">0</b></div>
    ${zones ? `<div class="rband"><div class="rz">${zones}</div><span class="rmk" style="--x:${pos(o.val ?? o.res)}%"><i></i></span>${o.ticks ? `<div class="rtk">${o.ticks.map(([v, tx]) => `<span style="left:${pos(v)}%">${tx}</span>`).join('')}</div>` : ''}</div>` : ''}
    ${o.note ? `<p class="rnote">${o.note}</p>` : ''}</div>`;
}
export function showRatio(ctx, el, t, o = {}) {
  ctx.show(el, t, { y: 30, s: 0.97, d: 0.7 });
  el.querySelectorAll('.rn').forEach((n, i) => ctx.count(n, t + 0.3 + i * 0.15, 0, +n.dataset.v, 0.9, 0));
  const r = el.querySelector('.rres');
  ctx.count(r, t + 0.7, 0, +r.dataset.v, 1.1, +r.dataset.dec, r.dataset.pre, r.dataset.suf);
  const mk = el.querySelector('.rmk'), band = el.querySelector('.rband');
  if (band) { ctx.show(band, t + 0.6, { y: 10, d: 0.5 }); ctx.M.fromTo(mk, { left: '0%' }, { left: mk.style.getPropertyValue('--x'), duration: 1.3, ease: 'out', immediateRender: false }, t + 0.8); }
  const n = el.querySelector('.rnote'); if (n) ctx.show(n, t + 1.4, { y: 10, d: 0.5 });
  ctx.sfx(t + 0.7, 'tick');
  return t + 2.0;
}

// ---------- cascada de utilidades (horizontal) ----------
// valores en pesos; dom = [mínimo, máximo] del eje
export function fallRows(S, C, O) {
  const gb = S - C, op = gb - O;
  return [['Ventas', 0, S, 'tot', S], ['Costo de ventas', gb, S, 'neg', -C], ['Utilidad bruta', 0, gb, 'sub', gb], ['Gastos de operación', op, gb, 'neg', -O], ['Utilidad de operación', 0, op, 'res', op]];
}
export function fallHTML(rows, dom, o = {}) {
  const X = (v) => (((v - dom[0]) / (dom[1] - dom[0])) * 100).toFixed(2);
  return `<div class="fall ${o.cls || ''}" style="${o.style || ''};--z:${X(0)}%">${o.h ? `<h5>${o.h}</h5>` : ''}<div class="fz"></div>${rows.map(([k, a, b, cls, v]) => `<div class="fr ${cls}"><span class="fk">${k}</span><span class="ft"><i style="left:${X(Math.min(a, b))}%;width:${Math.abs(X(b) - X(a)).toFixed(2)}%"></i></span><b class="fv" data-v="${v}">${(v < 0 ? '−' : '') + '$' + fmt(Math.abs(v))}</b></div>`).join('')}</div>`;
}
export function setFall(box, rows, dom) {
  const X = (v) => ((v - dom[0]) / (dom[1] - dom[0])) * 100;
  box.querySelectorAll('.fr').forEach((r, i) => {
    const [, a, b, , v] = rows[i], bar = r.querySelector('.ft i');
    bar.style.left = X(Math.min(a, b)).toFixed(2) + '%'; bar.style.width = Math.abs(X(b) - X(a)).toFixed(2) + '%';
    r.querySelector('.fv').textContent = (v < 0 ? '−' : '') + '$' + fmt(Math.abs(Math.round(v)));
    r.classList.toggle('loss', i === 4 && v < 0);
  });
}
export function showFall(ctx, box, t, o = {}) {
  const rs = [...box.querySelectorAll('.fr')];
  ctx.M.set(box, { autoAlpha: 1 }, t);
  rs.forEach((r, k) => {
    const tt = t + k * (o.st ?? 0.45);
    ctx.show(r, tt, { x: -20, y: 0, d: 0.5 });
    ctx.M.fromTo(r.querySelector('.ft i'), { scaleX: 0 }, { scaleX: 1, duration: 0.8, ease: 'out', immediateRender: false }, tt + 0.1);
    const v = r.querySelector('.fv'), n = +v.dataset.v; ctx.count(v, tt + 0.1, 0, Math.abs(n), 0.8, 0, n < 0 ? '−$' : '$', '');
    ctx.sfx(tt + 0.1, 'tick');
  });
  return t + rs.length * (o.st ?? 0.45) + 0.9;
}

// ---------- cita ----------
export const quoteHTML = (q, who, o = {}) => `<figure class="quote card glass ${o.dark ? 'qd' : ''} ${o.cls || ''}" style="${o.style || ''}"><span class="qm">“</span><blockquote>${q}</blockquote><figcaption>${who}</figcaption></figure>`;

// ---------- cara de Mr. Market (mood −1 deprimido … +1 eufórico) ----------
export function faceSVG(w = 180) {
  return `<svg class="mmface" viewBox="-60 -60 120 120" width="${w}" height="${w}"><circle class="fc" r="54"/><ellipse class="eye" cx="-19" cy="-12" rx="7" ry="9"/><ellipse class="eye" cx="19" cy="-12" rx="7" ry="9"/>
    <path class="brow bl" d="M-30 -30 L-10 -28"/><path class="brow br" d="M10 -28 L30 -30"/><path class="mouth" d="M-26 22 Q0 22 26 22"/><circle class="ck l" cx="-32" cy="12" r="8"/><circle class="ck r" cx="32" cy="12" r="8"/></svg>`;
}
export function setFace(svg, mood) {
  const m = Math.max(-1, Math.min(1, mood)), c = 22 + 26 * m;
  svg.querySelector('.mouth').setAttribute('d', `M-26 ${18 - 4 * m} Q0 ${c} 26 ${18 - 4 * m}`);
  svg.querySelector('.bl').setAttribute('d', `M-30 ${-30 - 6 * m} L-10 ${-28 + 6 * m}`);
  svg.querySelector('.br').setAttribute('d', `M10 ${-28 + 6 * m} L30 ${-30 - 6 * m}`);
  svg.style.setProperty('--mood', m.toFixed(2));
  svg.querySelectorAll('.ck').forEach((k) => (k.style.opacity = Math.max(0, m).toFixed(2)));
}
