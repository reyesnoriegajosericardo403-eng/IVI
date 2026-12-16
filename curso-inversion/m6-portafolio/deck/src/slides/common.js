// Piezas compartidas de las escenas del M6 (Portafolio de inversión): paletas, títulos, tarjetas Liquid Glass, portadas de
// capítulo, tablas con contadores y barras. (Los simuladores viven en sim.js; las piezas náuticas, en m6.js.)
import { ml, icon, fmt } from '../ui.js';
import { THREE, camRig } from '../world/kit.js';
import { STUDY, SLIDES, SKIP, CHAPTERS } from '../content.js';

export const PAL = {
  navy: ['#06263d', '#0f4a73', '#041a2b', '#0a2e4a'],
  night: ['#0a1a2e', '#1a2c4c', '#060f1c', '#23203a'],
  white: ['#ffffff', '#f1f6f9', '#ffffff', '#eef4f8'],
  ice: ['#f2f9ff', '#d6eefc', '#ffffff', '#e3f3fc'],
  mint: ['#f1fbf8', '#d5f0e8', '#ffffff', '#e2f4ee'],
  sand: ['#fffaf2', '#f8e7cf', '#ffffff', '#f6ead8'],
  bakery: ['#fffaf2', '#f6e6cf', '#ffffff', '#f3e3cc'],
  photo: ['#f7fbff', '#e2edf7', '#ffffff', '#e6f0f8'],
  gold: ['#fffaf0', '#f6ebcc', '#ffffff', '#f4e8c8'],
  // cielos de la ciudad por capítulo de día
  dawn: ['#f2fbf7', '#d2efe4', '#ffffff', '#e0f3ec'],
  dusk: ['#fff6ef', '#fbe0cc', '#ffffff', '#f7e7da'],
  lilac: ['#f6f3ff', '#e2dafb', '#ffffff', '#ebe6fb'],
  // noches: 1 turquesa (la calidad en números) · 3 ámbar (la decisión) · 4 morado (gobierno corporativo)
  n1: ['#03161a', '#0b3b40', '#020b0d', '#0a2f33'],
  n2: ['#070a1f', '#1a2552', '#04050f', '#141a40'],
  n3: ['#170d05', '#4a2a10', '#0a0502', '#3a200c'],
  n4: ['#0c0a1f', '#2a1f55', '#05040f', '#1e1745'],
  // Parte 3: n0 azul plataforma (MACD y Bollinger)
  n0: ['#050d1f', '#10264a', '#030814', '#0b1c3a'],
  // M6: cielo de mar (día) y noche de farol (cierre)
  sky: ['#eef8fd', '#cfe8f6', '#ffffff', '#dcedf7'],
  chart: ['#f4f9fc', '#dcecf6', '#ffffff', '#e6f1f8'],
  n7: ['#120a06', '#3a2412', '#080402', '#2c1a0c'],
};
export const THEME = { navy: 'dark', night: 'dark', n0: 'dark', n1: 'dark', n2: 'dark', n3: 'dark', n4: 'dark', n7: 'dark' };
// Capítulos de noche (alternan con los de día): 2 perfil (morado) · 4 portafolio profesional (azul medianoche) ·
// 6 diversificación (verde azulado) · 8 DCA (ámbar) · 10 cierre (farol cálido).
export const NIGHT_CH = { 2: 4, 4: 0, 6: 1, 8: 3, 10: 7 };
export const FXCH = { 0: { dust: 0.35, bokeh: 0.35 }, 1: { dust: 0.4 }, 2: { bokeh: 0.45, dust: 0.3 }, 3: { dust: 0.45 }, 4: { bokeh: 0.4, frost: 0.25 }, 5: { dust: 0.4 }, 6: { bubbles: 0.35, bokeh: 0.3 }, 7: { dust: 0.4 }, 8: { embers: 0.3, dust: 0.35 }, 9: { dust: 0.4 }, 10: { embers: 0.25, bokeh: 0.4 } };
export const pfTheme = (id) => (nightOf(id) >= 0 ? 'dark' : 'light');
export const CHCOL = CHAPTERS.map((c) => c.color);
export const chOf = (id) => { const S = SLIDES.find((x) => x.id === id); return S ? S.ch : 0; };
export const nightOf = (id) => NIGHT_CH[chOf(id)] ?? -1;
export const themeOf = (p) => THEME[p] || 'light';
export const money = (n) => '$' + fmt(n);

export function useSets(ctx, t, names, d = 0.8) {
  ctx._on = ctx._on || new Set();
  for (const n of [...ctx._on]) if (!names.includes(n)) { ctx.setOn(n, t, 0, d); ctx._on.delete(n); }
  for (const n of names) if (!ctx._on.has(n)) { ctx.setOn(n, t, 1, d); ctx._on.add(n); }
}
export function proj(set, p, over = {}) {
  if (!set || !set.camera) return { x: 960, y: 540 };
  const save = { ...set.S }, yaw = set._yaw, pitch = set._pitch;
  Object.assign(set.S, over); set._yaw = 0; set._pitch = 0;
  camRig(set, 0, null); set.camera.updateMatrixWorld(true);
  const v = new THREE.Vector3(...p).project(set.camera);
  Object.assign(set.S, save); set._yaw = yaw; set._pitch = pitch;
  return { x: (v.x * 0.5 + 0.5) * 1920, y: (-v.y * 0.5 + 0.5) * 1080 };
}
export function cam(ctx, name, t, p, d = 1.4, ease = 'inout') { const s = ctx.sets[name]; if (s) ctx.M.to(s.S, { ...p, duration: d, ease }, t); return t + d; }
export function setS(ctx, name, t, p, d = 0.9, ease = 'out') { const s = ctx.sets[name]; if (s) ctx.M.to(s.S, { ...p, duration: d, ease }, t); return t + d; }
export function valuAt(set, p, height, camOver) {
  const a = proj(set, p, camOver), b = proj(set, [p[0], p[1] + height, p[2]], camOver);
  return { x: Math.round(a.x), y: Math.round(a.y), h: Math.round(Math.abs(a.y - b.y)) };
}

// ---- títulos ----
export function titleHTML(title, o = {}) {
  // títulos largos: se encogen para no chocar con el cuadro de participaciones (arriba a la derecha)
  const len = (Array.isArray(title) ? title.join(' ') : String(title)).replace(/<[^>]+>/g, '').length;
  const fs = !o.size && len > 27 ? ` style="font-size:${Math.max(52, Math.round((72 * 27.5) / len))}px"` : '';
  return `<div class="title-bar ${o.cls || ''}" style="${o.style || ''}">${o.kick ? `<div class="kick">${o.kick}</div>` : ''}<h2 class="${o.size || 'h2'} ${o.font || 't-display'}"${fs}>${ml(Array.isArray(title) ? title : [title])}</h2><div class="rule"></div></div>`;
}
export function showTitle(ctx, el, t) {
  const tb = el.querySelector('.title-bar');
  const k = tb.querySelector('.kick'); if (k) ctx.show(k, t, { y: 12 });
  const tt = ctx.reveal(tb.querySelector('h2'), t + 0.1);
  ctx.M.fromTo(tb.querySelector('.rule'), { scaleX: 0 }, { scaleX: 1, duration: 0.9, ease: 'inout', immediateRender: false }, t + 0.5);
  return tt;
}
export function fichaHTML(id, title, items, o = {}) {
  const x = o.x ?? 1828, y = o.y ?? 96;
  return `<button class="ibtn" data-ficha="fi-${id}" style="left:${x}px;top:${y}px" aria-label="Ficha: ${title}">i</button>
  <div class="ficha" id="fi-${id}" style="left:${o.fx ?? x - 540}px;top:${o.fy ?? y + 70}px"><h5>${title}</h5><dl>${items.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl></div>`;
}
export const bullets = (items, cls = '') => `<ul class="blist ${cls}">${items.map((x) => `<li><span class="mask"><span class="ln">${x}</span></span></li>`).join('')}</ul>`;
export function ccard(o) {
  return `<div class="card ${o.dark ? 'glass-dark' : 'glass'} cc ${o.cls || ''}" style="${o.style || ''};${o.cc ? `--cc:${o.cc}` : ''}">` +
    (o.h ? `<div class="hd">${o.ic ? `<span class="ic">${icon(o.ic, 34, 1.8)}</span>` : ''}<h4>${o.h}</h4></div>` : '') +
    (o.p ? `<p>${o.p}</p>` : '') + (o.items ? bullets(o.items) : '') +
    (o.kv ? `<dl class="kv">${o.kv.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl>` : '') +
    (o.chips ? `<div class="chips">${o.chips.map((c) => `<span class="chip">${c}</span>`).join('')}</div>` : '') +
    (o.html || '') + (o.src ? `<div class="src">${o.src}</div>` : '') + '</div>';
}
export function showCard(ctx, card, t, o = {}) {
  ctx.show(card, t, { y: o.y ?? 34, x: o.x ?? 0, s: 0.97, d: 0.8 });
  const ls = card.querySelectorAll('.ln'); if (ls.length) ctx.reveal(card, t + 0.25, { st: 0.12 });
  const ch = [...card.querySelectorAll('.chips .chip, .kv dt, .kv dd')]; if (ch.length) ctx.show(ch, t + 0.35, { y: 14, st: 0.07, d: 0.5 });
  return t + 0.9 + ls.length * 0.12;
}
export const CORNER = { x: 1800, y: 1040, h: 210 };

const VS = { on: 1, point: 0, think: 0, hold: 0, carry: 0, hoodie: 0, phones: 0, sit: 0, hardhat: 0, jacket: 0, shieldH: 0, coinH: 0, arrowH: 0, basket: 0, fill: 0, brow: 0, lupa: 0, chef: 0, apron: 0, tie: 0, skipper: 0, captain: 0, lookX: 0, lookY: 0, follow: 1 };
// Vestuarios de VALU: en el M6, gorra de capitán (skipper) toda la travesía; con lupa al revisar evidencia
export const LOOK = { skipper: { skipper: 1 }, lupa: { skipper: 1, lupa: 1 }, plain: {} };
// Arranque común de una escena: fondo, título, set, glosario «i» y VALU en su esquina.
export function open(ctx, t, o) {
  const nh = o.night ?? nightOf(o.id);
  let pal = o.pal || 'white';
  if (nh >= 0 && themeOf(pal) !== 'dark') pal = 'n' + nh;
  const dark = themeOf(pal) === 'dark';
  const el = ctx.scene(o.id, (dark ? '' : 'light ') + (nh >= 0 ? 'night ' : '') + 'cz ' + (o.cls || ''));
  for (const n of o.sets || []) { const s = ctx.sets[n]; if (!s) continue; ctx.M.set(s.S, { nightHue: Math.max(0, nh) }, t); ctx.M.to(s.S, { night: nh >= 0 ? 1 : 0, duration: 1.0, ease: 'inout' }, t + 0.05); }
  ctx.nightAt(t + 0.3, nh >= 0);
  ctx.fxTo(t + 0.3, o.fx || FXCH[chOf(o.id)] || {}, 1.6);
  const top = PAL[pal][0], rgb = [1, 3, 5].map((i) => parseInt(top.slice(i, i + 2), 16)).join(',');
  const st = STUDY[o.id];
  el.innerHTML = (o.noScrim ? '' : `<div class="topscrim" style="background:linear-gradient(180deg,rgba(${rgb},.92) 0%,rgba(${rgb},.72) 45%,rgba(${rgb},0) 100%)"></div>`) +
    (o.title ? titleHTML(o.title, { kick: o.kick }) : '') + (o.html || '') + (st && st.terms ? fichaHTML(o.id, 'Glosario', st.terms) : '') +
    (SKIP[o.id] ? `<button class="skipnum" data-skipto="${SKIP[o.id]}" title="Para los grupos que no ven el caso con números">Saltar números ${icon('arrow', 26, 2.2)}</button>` : '');
  ctx.valu.unsay(t);
  if (o.curtain) ctx.curtain(t, nh >= 0 ? '#05030a' : o.curtain, 0.35, 0.15, 0.7);
  ctx.palette(t + 0.2, PAL[pal], 1.0);
  ctx.themeAt(t + 0.3, dark ? 'dark' : 'light');
  if (o.camFrom && o.sets && o.sets[0]) cam(ctx, o.sets[0], t, o.camFrom, 0.01);
  useSets(ctx, t + 0.3, o.sets || [], 0.8);
  ctx.enter(el, t + 0.3, 0.4);
  const v = { ...CORNER, ...(o.valu || {}) };
  ctx.valu.set(t, { ...VS, ...LOOK[o.look || 'skipper'], ...(o.valuSet || {}) }, 0.3);
  ctx.valu.to(t + 0.2, { x: v.x, y: v.y, h: v.h, yaw: v.yaw ?? -20 }, 1.2);
  const tt = o.title ? showTitle(ctx, el, t + 0.7) : t + 1.2;
  const sk = el.querySelector('.skipnum'); if (sk) ctx.show(sk, t + 1.4, { y: -10 });
  return { el, tt, q: (s) => el.querySelector(s), qa: (s) => [...el.querySelectorAll(s)] };
}

// ---------- Portada de capítulo: cortinilla, cinemascope, número gigante y tarjeta con barrido ----------
// o: { id, n, title, sub, kick, pal, sets, camFrom, chips, html, top, w }
export function chapterCover(ctx, t, o) {
  const col = CHCOL[chOf(o.id)], nh = nightOf(o.id);
  ctx.wipe(t, nh >= 0 ? '#07050c' : col);
  t += 0.45;
  ctx.letterbox(t + 0.2, 1, 0.9);
  const html = `<div class="vnum" style="--cc:${col}"><small>Capítulo</small>${o.n}</div><div class="card glass cc vcover chcover" style="left:96px;top:${o.top ?? 220}px;width:${o.w ?? 900}px;--cc:${col}"><i class="sweep"></i>
      <div class="vk">${o.kick || `Capítulo ${o.n}`}</div>
      <h2 class="t-display">${ml(Array.isArray(o.title) ? o.title : [o.title])}</h2>
      <p class="vsub">${o.sub}</p>${o.chips ? `<div class="vq">${o.chips.map((c) => `<span class="chip">${c}</span>`).join('')}</div>` : ''}</div>` + (o.html || '');
  const r = open(ctx, t, { id: o.id, pal: o.pal, sets: o.sets, html, noScrim: true, camFrom: o.camFrom, look: o.look, valu: o.valu, valuSet: o.valuSet, fx: o.fx });
  const card = r.el.querySelector('.chcover'), num = r.el.querySelector('.vnum');
  ctx.M.fromTo(num, { autoAlpha: 0, scale: 1.35, x: 120, filter: 'blur(14px)' }, { autoAlpha: 0.95, scale: 1, x: 0, filter: 'blur(0px)', duration: 1.1, ease: 'out', immediateRender: false }, t + 0.45);
  ctx.M.to(num, { autoAlpha: 0, scale: 0.92, x: -60, filter: 'blur(8px)', duration: 0.7, ease: 'inout' }, t + 1.8);
  ctx.M.fromTo(card.querySelector('.sweep'), { '--sx': '-140%' }, { '--sx': '420%', duration: 1.5, ease: 'inout', immediateRender: false }, t + 2.6);
  ctx.show(card, t + 1.7, { y: 30, s: 0.97 });
  ctx.reveal(card.querySelector('h2'), t + 2.0, { d: 1.0 });
  ctx.show(card.querySelector('.vk'), t + 1.9, { y: 10 });
  ctx.show(card.querySelector('.vsub'), t + 2.4, { y: 12 });
  const chips = [...card.querySelectorAll('.vq .chip')]; if (chips.length) ctx.show(chips, t + 2.8, { y: 14, st: 0.12, d: 0.5 });
  ctx.sfx(t + 0.3, 'whoosh');
  ctx.valu.act(t + 2.6, 'nod', 1.0);
  return { ...r, card, t0: t, ready: t + 4.2 };
}
// quita el cinemascope (después de la primera parada de la portada)
export const lbOff = (ctx, t) => ctx.letterbox(t + 0.05, 0, 0.7);

// ---------- «Ahora con números»: tabla con contadores ----------
// rows: [concepto, año1, año2, clase] (clase: top · neg · sub · total · base · op · inv · fin)
export function tableHTML(rows, o = {}) {
  const cols = o.cols || ['Año 1', 'Año 2'];
  const cell = (v) => (v === null || v === undefined || v === '' ? '<span class="nv"></span>' : `<span class="nv" data-v="${v}"></span>`);
  return `<div class="ntable ${cols.length === 1 ? 'c1' : ''} ${o.cls || ''}" style="${o.style || ''}" data-hot>
    <div class="nhead"><span>${o.h0 || 'Concepto'}</span>${cols.map((c) => `<span>${c}</span>`).join('')}</div>
    ${rows.map((r) => `<div class="nrow ${r[3] || ''}"><i class="nhl"></i><span class="nc">${r[0]}</span>${cell(r[1])}${cols.length > 1 ? cell(r[2]) : ''}</div>`).join('')}
  </div>`;
}
export function showRows(ctx, el, idx, t, o = {}) {
  const rows = [...el.querySelectorAll('.nrow')];
  let end = t;
  idx.forEach((i, k) => {
    const r = rows[i], tt = t + k * (o.st ?? 0.42);
    ctx.show(r, tt, { x: -26, y: 0, d: 0.55 });
    [...r.querySelectorAll('.nv')].forEach((c, j) => {
      if (c.dataset.v === undefined) return;
      const v = +c.dataset.v, neg = v < 0 || r.classList.contains('neg') && v > 0 && o.negSign;
      ctx.count(c, tt + 0.12 + j * 0.12, 0, Math.abs(v), o.d ?? 1.0, 0, v < 0 ? '−' : (o.plus && v > 0 && r.classList.contains('adj') ? '+' : ''), '');
    });
    ctx.sfx(tt + 0.1, 'tick');
    end = tt + 1.2;
  });
  return end;
}
export function hlRow(ctx, el, i, t, on = 1, col) {
  const r = el.querySelectorAll('.nrow')[i]; if (!r) return;
  const h = r.querySelector('.nhl');
  if (col) ctx.M.set(h, { backgroundColor: col }, t);
  ctx.M.to(h, { opacity: on ? 1 : 0, duration: 0.5, ease: 'inout' }, t);
}

// ---------- Barras horizontales simples (gráficos 1 a 3) ----------
// items: [{ k: etiqueta, v: valor (0..max), c: color, txt: texto a la derecha }]
export function barsHTML(items, o = {}) {
  return `<div class="hbars ${o.cls || ''}" style="${o.style || ''}">${o.h ? `<h5>${o.h}</h5>` : ''}${items.map((b) => `<div class="hb" style="--bc:${b.c || '#1A84C4'}"><span class="hk">${b.k}</span><span class="ht"><i style="width:${(100 * b.v) / (o.max || 100)}%"></i></span><b class="hv" data-v="${b.v}">${b.txt ?? ''}</b></div>`).join('')}</div>`;
}
export function showBars(ctx, el, t, o = {}) {
  const bs = [...el.querySelectorAll('.hb')];
  ctx.M.set(el, { autoAlpha: 1 }, t); // el contenedor aparece junto con su primera barra (no antes, vacío)
  bs.forEach((b, k) => {
    const tt = t + k * (o.st ?? 0.25);
    ctx.show(b, tt, { x: -20, y: 0, d: 0.5 });
    ctx.M.fromTo(b.querySelector('.ht i'), { scaleX: 0 }, { scaleX: 1, duration: 1.0, ease: 'out', immediateRender: false }, tt + 0.1);
    const v = b.querySelector('.hv'); if (o.count) ctx.count(v, tt + 0.1, 0, +v.dataset.v, 1.0, o.dec ?? 1, o.pre || '', o.suf ?? ' %');
  });
  return t + bs.length * (o.st ?? 0.25) + 1.1;
}

// ---------- Calculadora en vivo (capítulo 1): renglones editables que suman ----------
// groups: [{ h, sign: 1|-1, cls, rows: [[etiqueta, valor inicial], ...] }]; result: { h, pos, neg }
export function calcHTML(id, groups, o = {}) {
  return `<div class="calc" id="calc-${id}" data-hot style="${o.style || ''}">${groups.map((g, gi) => `<div class="cgrp ${g.cls || ''}" data-sign="${g.sign}"><h5>${g.h}</h5>${g.rows.map(([k, v]) => `<label class="crow"><span>${k}</span><input type="text" inputmode="numeric" value="${v}" data-g="${gi}" aria-label="${k}"></label>`).join('')}<div class="csum"><span>Total</span><b data-sum="${gi}">$0</b></div></div>`).join('')}
    <div class="cres"><span>${o.result || 'Resultado'}</span><b class="cout">$0</b><small class="cnote"></small></div>
    <button class="creset" data-k="reset">${icon('swap', 22, 2)} Limpiar</button></div>`;
}
// Conecta la calculadora (fuera de la línea de tiempo): recalcula al teclear
export function wireCalc(el, id, o = {}) {
  const box = el.querySelector('#calc-' + id); if (!box) return;
  const ins = [...box.querySelectorAll('input')], init = ins.map((i) => i.value);
  const num = (s) => { const n = parseFloat(String(s).replace(/[^0-9.\-]/g, '')); return isNaN(n) ? 0 : n; };
  const calc = () => {
    const sums = {};
    ins.forEach((i) => { sums[i.dataset.g] = (sums[i.dataset.g] || 0) + num(i.value); });
    let total = 0;
    box.querySelectorAll('.cgrp').forEach((g, gi) => { const s = sums[gi] || 0; total += s * +g.dataset.sign; g.querySelector('[data-sum]').textContent = money(s); });
    const out = box.querySelector('.cout'), note = box.querySelector('.cnote');
    out.textContent = (total < 0 ? '−' : '') + money(Math.abs(total));
    box.classList.toggle('neg', total < 0); box.classList.toggle('pos', total > 0);
    note.innerHTML = total < 0 ? (o.negNote || '') : total > 0 ? (o.posNote || '') : (o.zeroNote || '');
  };
  ins.forEach((i) => { i.addEventListener('input', calc); i.addEventListener('focus', () => i.select()); });
  box.querySelector('.creset').addEventListener('click', () => { ins.forEach((i, k) => (i.value = init[k])); calc(); });
  calc();
}
