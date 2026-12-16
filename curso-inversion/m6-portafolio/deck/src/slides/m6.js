// Piezas propias del M6 «La travesía del portafolio»: tira «Parte n de N» con la bandera del puerto, escena con papel de
// carta náutica, portadas de capítulo sobre la carta (el barquito llega al puerto y la cámara lo sigue), ritmo de pasos
// y gráficas SVG (dona, barras verticales, barras apiladas) que se dibujan en la línea de tiempo.
import { ml, icon, fmt } from '../ui.js';
import { open, cam, CHCOL, PAL } from './common.js';
import { CHAPTERS, PARTS, BLOCKS } from '../content.js';
import { flagSVG } from '../flags.js';
import { CT_CAM } from '../world/carta.js';

export const money = (n, d = 0) => (n < 0 ? '−' : '') + '$' + fmt(Math.abs(n), d);
export const pc = (v, d = 1) => (v < 0 ? '−' : '') + fmt(Math.abs(v), d) + ' %';
export const src = (s) => `<div class="m6-src">${icon('book', 18, 2)}<span>${s}</span></div>`;

// ---------- encabezado: bandera + «Parte n de N · nombre» + puntos de avance ----------
export function partsKick(S) {
  const c = CHAPTERS[S.ch], names = PARTS[S.ch] || [], [n, N] = S.part || [0, 0];
  const star = S.opt ? '<span class="m6-opt">★ Complementario</span>' : '';
  return `<span class="m6-pk">${c.flag ? flagSVG(c.flag, 38, 27) : ''}${star}<span class="m6-pkt">Parte ${n} de ${N} · ${names[n - 1] || ''}</span><span class="m6-pkd">${names.map((_, i) => `<i class="${i < n - 1 ? 'done' : i === n - 1 ? 'on' : ''}"></i>`).join('')}</span></span>`;
}
// escena estándar: o = { pal, sets, html, paper, kick, title, look, valu, valuSet, camFrom, cls, curtain, fx }
export function scene(ctx, t, S, o = {}) {
  const r = open(ctx, t, { id: S.id, title: o.title ?? S.title, kick: o.kick ?? (S.part ? partsKick(S) : ''), pal: o.pal || 'sky', night: o.night, sets: o.sets || [], html: o.html || '', look: o.look, valu: o.valu, valuSet: o.valuSet, camFrom: o.camFrom, cls: 'm6 ' + (o.cls || ''), curtain: o.curtain, fx: o.fx, noScrim: o.noScrim });
  if (o.paper) r.el.insertAdjacentHTML('afterbegin', `<div class="m6-paper">${roseSVG()}</div>`);
  return r;
}
// ritmo: fns[i](t) anima el paso i y regresa su fin; entre pasos, una parada
export function beats(ctx, t, tt, fns) {
  let e = fns[0](t);
  t = ctx.stop(Math.max(tt, e ?? t) + 0.15);
  for (let i = 1; i < fns.length; i++) { e = fns[i](t); t = ctx.stop(Math.max(e ?? t + 1, t + 0.9) + 0.1); }
  return t;
}
// rosa de los vientos (marca de agua del papel)
export function roseSVG(cls = 'm6-rose') {
  const pts = Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * Math.PI * 2 - Math.PI / 2, L = i % 4 === 0 ? 190 : i % 2 ? 90 : 135, w = i % 4 === 0 ? 22 : 14; const p = (aa, r) => `${(200 + Math.cos(aa) * r).toFixed(1)} ${(200 + Math.sin(aa) * r).toFixed(1)}`; return `<path d="M200 200L${p(a, L)}L${p(a + 0.5, w)}Z" class="${i % 2 ? 'rb' : 'ra'}"/><path d="M200 200L${p(a, L)}L${p(a - 0.5, w)}Z" class="${i % 2 ? 'rd' : 'rc'}"/>`; }).join('');
  return `<svg class="${cls}" viewBox="0 0 400 400" aria-hidden="true"><circle cx="200" cy="200" r="196" class="rr"/><circle cx="200" cy="200" r="160" class="rr"/>${pts}<text x="200" y="-6" class="rn">N</text></svg>`;
}

// ---------- portada de capítulo sobre la carta: el barquito navega del puerto anterior a éste ----------
// o: { title, sub, chips, pal }
export function portCover(ctx, t, S, o = {}) {
  const n = S.ch, c = CHAPTERS[n], col = CHCOL[n], nh = ctx.sets.carta ? 1 : 0;
  const night = [2, 4, 6, 8, 10].includes(n);
  ctx.wipe(t, night ? '#07050c' : col);
  t += 0.45;
  ctx.letterbox(t + 0.2, 1, 0.9);
  const parts = PARTS[n] || [];
  const html = `<div class="vnum m6-vnum" style="--cc:${col}"><small>Puerto</small>${c.flag || n}</div>
    <div class="card glass cc vcover chcover m6-cover" style="left:96px;top:${o.top ?? 210}px;width:${o.w ?? 860}px;--cc:${col}"><i class="sweep"></i>
      <div class="vk">${c.flag ? flagSVG(c.flag, 44, 31) : ''}<span>${BLOCKS[c.block] || ''} · Puerto ${n} de 9</span></div>
      <h2 class="t-display">${ml(Array.isArray(o.title) ? o.title : [o.title || S.title])}</h2>
      <p class="vsub">${o.sub || ''}</p>
      <ol class="m6-plist">${parts.map((p, i) => `<li><b>${i + 1}</b><span>${p}</span></li>`).join('')}</ol></div>`;
  const r = open(ctx, t, { id: S.id, pal: o.pal || 'chart', sets: ['carta'], html, noScrim: true, look: 'skipper', cls: 'm6' });
  const C = ctx.sets.carta, M = ctx.M;
  M.set(C.S, { route: 1, pins: 10, lbl: 0, one: n, oneA: 0, hot: 0, hotI: n, token: 1, follow: 1, prog: n - 1, book: 1 }, t);
  cam(ctx, 'carta', t, { ...CT_CAM.portIn, az: -26 + (n % 2 ? 8 : -8) }, 0.01);
  M.to(C.S, { prog: n, duration: 3.4, ease: 'inout' }, t + 0.3);
  cam(ctx, 'carta', t + 0.3, CT_CAM.port, 3.6, 'inout');
  M.to(C.S, { hot: 1, duration: 0.8, ease: 'inout' }, t + 3.2);
  M.to(C.S, { oneA: 1, duration: 0.6 }, t + 3.4);
  ctx.sfx(t + 3.4, 'pop');
  const card = r.el.querySelector('.chcover'), num = r.el.querySelector('.vnum');
  M.fromTo(num, { autoAlpha: 0, scale: 1.35, x: 120, filter: 'blur(14px)' }, { autoAlpha: 0.95, scale: 1, x: 0, filter: 'blur(0px)', duration: 1.1, ease: 'out', immediateRender: false }, t + 0.45);
  M.to(num, { autoAlpha: 0, scale: 0.92, x: -60, filter: 'blur(8px)', duration: 0.7, ease: 'inout' }, t + 1.8);
  M.fromTo(card.querySelector('.sweep'), { '--sx': '-140%' }, { '--sx': '420%', duration: 1.5, ease: 'inout', immediateRender: false }, t + 2.6);
  ctx.show(card, t + 1.7, { y: 30, s: 0.97 });
  ctx.reveal(card.querySelector('h2'), t + 2.0, { d: 1.0 });
  ctx.show(card.querySelector('.vk'), t + 1.9, { y: 10 });
  ctx.show(card.querySelector('.vsub'), t + 2.4, { y: 12 });
  ctx.show([...card.querySelectorAll('.m6-plist li')], t + 2.8, { x: -16, y: 0, st: 0.14, d: 0.5 });
  ctx.sfx(t + 0.3, 'whoosh');
  ctx.valu.act(t + 2.6, 'nod', 1.0);
  return { ...r, card, ready: t + 4.2 };
}

// ---------- gráficas ----------
// dona: items [{ v, c, k }] (v suma 100) · o: { r, w, size, center: html }
export function donutSVG(items, o = {}) {
  const R = o.r || 120, W = o.w || 46, S = o.size || (R + W) * 2 + 8, C = 2 * Math.PI * R; let acc = 0;
  const segs = items.map((it, i) => { const len = (C * it.v) / 100, off = -acc; acc += len; return `<circle class="m6-dseg" data-i="${i}" data-len="${len.toFixed(2)}" cx="${S / 2}" cy="${S / 2}" r="${R}" stroke="${it.c}" stroke-width="${W}" fill="none" stroke-dasharray="${len.toFixed(2)} ${(C - len).toFixed(2)}" stroke-dashoffset="${(off + C * 0.25).toFixed(2)}"/>`; }).join('');
  return `<svg class="m6-donut ${o.cls || ''}" viewBox="0 0 ${S} ${S}" width="${S}" height="${S}" data-c="${C.toFixed(2)}"><circle cx="${S / 2}" cy="${S / 2}" r="${R}" class="m6-dbg" stroke-width="${W}" fill="none"/>${segs}</svg>`;
}
export function showDonut(ctx, svg, t, o = {}) {
  const C = +svg.dataset.c, segs = [...svg.querySelectorAll('.m6-dseg')];
  ctx.M.set(svg, { autoAlpha: 1 }, t);
  segs.forEach((s, i) => { const L = +s.dataset.len; ctx.gsap.set(s, { attr: { 'stroke-dasharray': `0 ${C}` } }); ctx.M.fromTo(s, { attr: { 'stroke-dasharray': `0 ${C}` } }, { attr: { 'stroke-dasharray': `${L} ${C - L}` }, duration: o.d ?? 0.7, ease: 'inout', immediateRender: false }, t + i * (o.st ?? 0.22)); });
  return t + segs.length * (o.st ?? 0.22) + (o.d ?? 0.7);
}
// barras verticales: items [{ v, c, k, txt }] · o: { w, h, max, min, pad, gw (ancho de barra), yt: [[v, txt]], groups }
export function vbarsSVG(items, o = {}) {
  const W = o.w || 700, H = o.h || 380, P = { l: 70, r: 20, t: 30, b: 60, ...(o.pad || {}) }, max = o.max ?? Math.max(...items.map((i) => i.v)), min = o.min ?? 0;
  const Y = (v) => H - P.b - ((v - min) / (max - min)) * (H - P.t - P.b), n = items.length, slot = (W - P.l - P.r) / n, bw = o.gw || slot * 0.58;
  const grid = (o.yt || []).map(([v, tx]) => `<line class="g" x1="${P.l}" x2="${W - P.r}" y1="${Y(v).toFixed(1)}" y2="${Y(v).toFixed(1)}"/><text class="yt" x="${P.l - 12}" y="${(Y(v) + 7).toFixed(1)}">${tx}</text>`).join('');
  const y0 = Y(Math.max(min, 0));
  const bars = items.map((it, i) => {
    const x = P.l + slot * i + (slot - bw) / 2, y1 = Y(it.v), top = Math.min(y0, y1), hh = Math.abs(y1 - y0);
    return `<g class="m6-vb" data-i="${i}"><rect x="${x.toFixed(1)}" y="${top.toFixed(1)}" width="${bw.toFixed(1)}" height="${Math.max(1, hh).toFixed(1)}" rx="8" fill="${it.c}" data-o="${(x + bw / 2).toFixed(1)} ${y0.toFixed(1)}"/>
      <text class="vv" x="${(x + bw / 2).toFixed(1)}" y="${(it.v >= 0 ? top - 12 : top + hh + 30).toFixed(1)}" fill="${it.tc || it.c}">${it.txt ?? it.v}</text><text class="xk" x="${(x + bw / 2).toFixed(1)}" y="${(H - P.b + 36).toFixed(1)}">${it.k}</text></g>`;
  }).join('');
  return `<svg class="m6-vbars ${o.cls || ''}" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">${grid}<line class="ax" x1="${P.l}" x2="${W - P.r}" y1="${y0.toFixed(1)}" y2="${y0.toFixed(1)}"/>${bars}${o.extra || ''}</svg>`;
}
export function showVbars(ctx, svg, t, o = {}) {
  const gs = [...svg.querySelectorAll('.m6-vb')].filter((g, i) => !o.only || o.only.includes(i));
  ctx.M.set(svg, { autoAlpha: 1 }, t);
  gs.forEach((g, k) => {
    const tt = t + k * (o.st ?? 0.2);
    const r = g.querySelector('rect'), so = r.dataset.o;
    ctx.gsap.set(r, { scaleY: 0, svgOrigin: so });
    ctx.M.fromTo(r, { scaleY: 0, svgOrigin: so }, { scaleY: 1, svgOrigin: so, duration: 0.8, ease: 'out', immediateRender: false }, tt);
    ctx.show([g.querySelector('.vv'), g.querySelector('.xk')], tt + 0.3, { y: 8, d: 0.4 });
  });
  return t + gs.length * (o.st ?? 0.2) + 0.9;
}
// crece barras (scaleX por defecto, o.axis 'y' para scaleY) desde cero; las deja en cero hasta su momento
export function grow(ctx, els, t, o = {}) {
  const list = Array.isArray(els) ? els : [...els], a = o.axis === 'y' ? 'scaleY' : 'scaleX';
  if (list[0] && list[0].dataset && list[0].dataset.o) {
    list.forEach((el, i) => { const so = el.dataset.o; ctx.gsap.set(el, { [a]: 0, svgOrigin: so }); ctx.M.fromTo(el, { [a]: 0, svgOrigin: so }, { [a]: 1, svgOrigin: so, duration: o.d ?? 0.8, ease: o.ease || 'out', immediateRender: false }, t + i * (o.st ?? 0.2)); });
  } else {
    ctx.gsap.set(list, { [a]: 0 });
    ctx.M.fromTo(list, { [a]: 0 }, { [a]: 1, duration: o.d ?? 0.8, ease: o.ease || 'out', stagger: o.st ?? 0.2, immediateRender: false }, t);
  }
  return t + (o.d ?? 0.8) + list.length * (o.st ?? 0.2);
}
// barras horizontales: rows [{ k, v (0..100), c, txt, note }] · o: { cls, style, max }
export const hbarsHTML = (rows, o = {}) => `<div class="m6-hbars ${o.cls || ''}" style="${o.style || ''}">${rows.map((r, i) => `<div class="m6-hb" data-i="${i}"><span class="hk">${r.k}</span><div class="ht"><i style="width:${((100 * r.v) / (o.max || 100)).toFixed(1)}%;--bc:${r.c}"></i>${r.ghost != null ? `<em style="left:${((100 * r.ghost) / (o.max || 100)).toFixed(1)}%"><small>${r.gk || ''}</small></em>` : ''}</div><b style="color:${r.tc || r.c}">${r.txt ?? r.v + ' %'}</b>${r.note ? `<small class="hn">${r.note}</small>` : ''}</div>`).join('')}</div>`;
export function showHbar(ctx, el, i, t) {
  const r = el.querySelectorAll('.m6-hb')[i]; if (!r) return t;
  ctx.show(r, t, { x: -14, y: 0, d: 0.5 });
  grow(ctx, [r.querySelector('i')], t + 0.2, { d: 0.9 });
  const g = r.querySelector('em'); if (g) ctx.show(g, t + 1.0, { y: -8, d: 0.4 });
  return t + 1.3;
}
// barra apilada horizontal: items [{ v, c, k }] (suma 100)
export const stackHTML = (items, o = {}) => `<div class="m6-stack ${o.cls || ''}" style="${o.style || ''}">${items.map((it) => `<i style="flex:${it.v};--bc:${it.c}"><span>${it.k ?? ''}</span></i>`).join('')}</div>`;
export function showStack(ctx, el, t, o = {}) {
  const segs = [...el.querySelectorAll('i')];
  ctx.M.set(el, { autoAlpha: 1 }, t);
  ctx.gsap.set(segs, { scaleX: 0 });
  ctx.M.fromTo(segs, { scaleX: 0 }, { scaleX: 1, duration: 0.7, ease: 'out', stagger: o.st ?? 0.15, immediateRender: false }, t);
  return t + segs.length * (o.st ?? 0.15) + 0.7;
}
// nodo de cadena (meta → horizonte → riesgo)
export const chainHTML = (nodes, o = {}) => `<div class="m6-chain ${o.cls || ''}" style="${o.style || ''}">${nodes.map(([ic, h, p], i) => `${i ? `<span class="m6-arr">${icon('arrow', 40, 2.4)}</span>` : ''}<div class="m6-node"><span class="ni">${icon(ic, 40, 1.9)}</span><b>${h}</b>${p ? `<small>${p}</small>` : ''}</div>`).join('')}</div>`;
export function showChain(ctx, el, t) {
  const items = [...el.children];
  ctx.M.set(el, { autoAlpha: 1 }, t);
  ctx.show(items, t, { y: 20, st: 0.28, d: 0.55 });
  return t + items.length * 0.28 + 0.6;
}
// tarjeta de cita (estudio, ley o reporte) con «sello» del año
export const cartaAt = (ctx, t, ch, p = {}) => ctx.M.set(ctx.sets.carta.S, { route: 1, pins: 10, lbl: 0, lbl0: 0, one: -1, oneA: 0, hot: 1, hotI: ch, token: 1, follow: 0, prog: ch, book: 1, ...p }, t);
export const citeHTML = (o) => `<div class="card ${o.dark ? 'glass-dark' : 'glass'} cc m6-cite ${o.cls || ''}" style="${o.style || ''};--cc:${o.cc || '#1E4FA0'}"><span class="m6-yr">${o.yr}</span><div class="m6-ct"><small>${o.who}</small><h4>${o.h}</h4>${o.p ? `<p>${o.p}</p>` : ''}</div></div>`;
export { PAL, icon, fmt, ml };
