// Piezas compartidas de las escenas del M3: paletas, títulos, tarjetas Liquid Glass y las tres escenas-plantilla
// (portada de vitrina, museo de la historia y balanza de «qué me da / qué arriesgo»).
import { ml, icon } from '../ui.js';
import { THREE, camRig } from '../world/kit.js';
import { STUDY, CHAPTERS, SLIDES } from '../content.js';
import { GX, GZ, levelHTML } from '../world/gallery.js';
import { NAMES, LEVELS, RISK } from '../world/props.js';
import { STORIES, STORY_KEYS, MX } from '../world/museum.js';

export const PAL = {
  navy: ['#06263d', '#0f4a73', '#041a2b', '#0a2e4a'],
  night: ['#0a1a2e', '#1a2c4c', '#060f1c', '#23203a'],
  white: ['#ffffff', '#f1f6f9', '#ffffff', '#eef4f8'],
  ice: ['#f2f9ff', '#d6eefc', '#ffffff', '#e3f3fc'],
  mint: ['#f1fbf8', '#d5f0e8', '#ffffff', '#e2f4ee'],
  sand: ['#fffaf2', '#f8e7cf', '#ffffff', '#f6ead8'],
  ember: ['#fff6f0', '#fddccb', '#ffffff', '#fbe5d9'],
  museum: ['#faf6f0', '#efe3d2', '#ffffff', '#efe6d9'],
  gallery: ['#f7fbff', '#e6f2fb', '#fff7f1', '#fde9dd'],
  crypto: ['#0e1024', '#2a1a48', '#06070f', '#3d1c22'],
  // noches de cine por capítulo (alternan con los de día)
  n0: ['#071a33', '#123f70', '#030c18', '#0d2a52'],
  n1: ['#05191c', '#0f4d52', '#020d10', '#0b3a44'],
  n2: ['#0d0b20', '#2c2050', '#06050f', '#3e2645'],
  n3: ['#160c05', '#4d2c10', '#0a0502', '#3c1d0c'],
  n4: ['#0e1024', '#2a1a48', '#06070f', '#3d1c22'],
  sea: ['#eaf6fb', '#bfe3f2', '#fdf6e6', '#cfe9f5'],
};
export const THEME = { navy: 'dark', night: 'dark', crypto: 'dark', n0: 'dark', n1: 'dark', n2: 'dark', n3: 'dark', n4: 'dark' };
// Capítulos de noche (alternan con los de día): capítulo → tono de noche (ver NIGHTS en world/kit.js)
export const NIGHT_CH = { 1: 0, 3: 1, 5: 2, 7: 3, 9: 4 };
// Partículas de cada capítulo
export const FXCH = { 0: { dust: 0.45 }, 1: { frost: 1 }, 2: { dust: 0.75 }, 3: { bubbles: 0.9 }, 4: { dust: 0.75 }, 5: { bokeh: 1 }, 6: { dust: 0.75 }, 7: { embers: 1 }, 8: { dust: 0.75 }, 9: { sparks: 1 }, 10: { dust: 0.45 } };
export const chOf = (id) => { const S = SLIDES.find((x) => x.id === id); return S ? S.ch : 0; };
export const nightOf = (id) => NIGHT_CH[chOf(id)] ?? -1;
export const themeOf = (p) => THEME[p] || 'light';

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
  return `<div class="title-bar ${o.cls || ''}" style="${o.style || ''}">${o.kick ? `<div class="kick">${o.kick}</div>` : ''}<h2 class="${o.size || 'h2'} ${o.font || 't-display'}">${ml(Array.isArray(title) ? title : [title])}</h2><div class="rule"></div></div>`;
}
export function showTitle(ctx, el, t) {
  const tb = el.querySelector('.title-bar');
  const k = tb.querySelector('.kick'); if (k) ctx.show(k, t, { y: 12 });
  const tt = ctx.reveal(tb.querySelector('h2'), t + 0.1);
  ctx.M.fromTo(tb.querySelector('.rule'), { scaleX: 0 }, { scaleX: 1, duration: 0.9, ease: 'inout', immediateRender: false }, t + 0.5);
  return tt;
}
export function pillHTML(text, o = {}) { return `<div class="pill ${o.cls || ''}" style="${o.style || ''}"><span class="mask"><span class="ln">${text}</span></span></div>`; }
export function showPill(ctx, el, t) {
  const p = el.querySelector('.pill');
  ctx.M.fromTo(p, { clipPath: 'inset(0 50% 0 50% round 999px)', autoAlpha: 1 }, { clipPath: 'inset(0 0% 0 0% round 999px)', duration: 0.9, ease: 'inout', immediateRender: false }, t);
  ctx.gsap.set(p, { autoAlpha: 0 });
  return ctx.reveal(p, t + 0.35);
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
// Las cinco preguntas de cada vitrina
export const Q = ['① ¿Qué es?', '② ¿Cómo funciona?', '③ ¿De dónde viene?', '④ ¿Qué me da y qué arriesgo?', '⑤ Ejemplos'];
export const qk = (n, name) => `${Q[n - 1]} · ${name}`;

const VS = { on: 1, point: 0, think: 0, hold: 0, carry: 0, hoodie: 0, phones: 0, sit: 0, hardhat: 0, jacket: 0, shieldH: 0, coinH: 0, arrowH: 0, basket: 0, fill: 0, brow: 0, lupa: 0, chef: 0, tie: 0, lookX: 0, lookY: 0, follow: 1 };
// Arranque común de una escena: fondo, título, set, glosario «i» y VALU en su esquina.
export function open(ctx, t, o) {
  const nh = o.night ?? nightOf(o.id);
  let pal = o.pal || 'white';
  if (nh >= 0 && themeOf(pal) !== 'dark') pal = 'n' + nh;
  const dark = themeOf(pal) === 'dark';
  const el = ctx.scene(o.id, (dark ? '' : 'light ') + (nh >= 0 ? 'night ' : '') + 'cz ' + (o.cls || ''));
  // día / noche del set y de la capa de cine
  for (const n of o.sets || []) { const s = ctx.sets[n]; if (!s) continue; ctx.M.set(s.S, { nightHue: Math.max(0, nh) }, t); ctx.M.to(s.S, { night: nh >= 0 ? 1 : 0, duration: 1.0, ease: 'inout' }, t + 0.05); }
  ctx.nightAt(t + 0.3, nh >= 0);
  ctx.fxTo(t + 0.3, o.fx || FXCH[chOf(o.id)] || {}, 1.6);
  const top = PAL[pal][0], rgb = [1, 3, 5].map((i) => parseInt(top.slice(i, i + 2), 16)).join(',');
  const st = STUDY[o.id];
  el.innerHTML = (o.noScrim ? '' : `<div class="topscrim" style="background:linear-gradient(180deg,rgba(${rgb},.92) 0%,rgba(${rgb},.72) 45%,rgba(${rgb},0) 100%)"></div>`) +
    (o.title ? titleHTML(o.title, { kick: o.kick }) : '') + (o.html || '') + (st && st.terms ? fichaHTML(o.id, 'Glosario', st.terms) : '');
  ctx.valu.unsay(t);
  if (o.curtain) ctx.curtain(t, nh >= 0 ? '#040a12' : o.curtain, 0.35, 0.15, 0.7);
  ctx.palette(t + 0.2, PAL[pal], 1.0);
  ctx.themeAt(t + 0.3, dark ? 'dark' : 'light');
  if (o.camFrom && o.sets && o.sets[0]) cam(ctx, o.sets[0], t, o.camFrom, 0.01);
  useSets(ctx, t + 0.3, o.sets || [], 0.8);
  ctx.enter(el, t + 0.3, 0.4);
  const v = { ...CORNER, ...(o.valu || {}) };
  ctx.valu.set(t, { ...VS, ...(o.valuSet || {}) }, 0.3);
  ctx.valu.to(t + 0.2, { x: v.x, y: v.y, h: v.h, yaw: v.yaw ?? -20 }, 1.2);
  const tt = o.title ? showTitle(ctx, el, t + 0.7) : t + 1.2;
  return { el, tt, q: (s) => el.querySelector(s), qa: (s) => [...el.querySelectorAll(s)] };
}

// ---------- Portada de vitrina (galería) ----------
const SUB = ['Le prestas al gobierno', 'Le prestas a una empresa', 'Un fondo que copia a un índice', 'Un fondo que cotiza en bolsa', 'Bienes raíces desde la bolsa', 'Una parte de una empresa', 'Materias primas del mundo', 'El mercado de las monedas', 'Activos digitales sobre blockchain'];
const QUAL = ['Muy bajo', 'Bajo a moderado', 'Bajo · según su contenido', 'Depende de su contenido', 'Moderado', 'Moderado a alto', 'Moderado', 'Moderado a alto', 'Muy alto'];
export const camPed = (i, o = {}) => ({ az: o.az ?? -8, el: o.el ?? 9, dist: o.dist ?? 13, tx: GX(i), ty: o.ty ?? 2.3, tz: GZ(i), shift: o.shift ?? 470 });
export function coverScene(ctx, t, id, i) {
  const col = RISK[i], lvl = LEVELS[i], nh = nightOf(id);
  // cortinilla del color del capítulo; la escena cambia mientras la banda cubre la pantalla
  ctx.wipe(t, nh >= 0 ? '#06121f' : col);
  t += 0.45;
  ctx.letterbox(t + 0.2, 1, 0.9);
  const html = `<div class="vnum" style="--cc:${col}"><small>Vitrina</small>${i + 1}</div><div class="card glass cc vcover" style="left:96px;top:200px;width:860px;--cc:${col}"><i class="sweep"></i>
      <div class="vk">Vitrina ${i + 1} de 9</div>
      <h2 class="t-display">${ml(NAMES[i])}</h2>
      <p class="vsub">${SUB[i]}</p>
      <div class="vlvl">${levelHTML(lvl, 54)}<div><b>${lvl} de 5 · ${QUAL[i]}</b><small>Riesgo orientativo</small></div></div>
      <div class="vq">${Q.map((q) => `<span class="chip">${q}</span>`).join('')}</div></div>`;
  const { el } = open(ctx, t, { id, pal: 'gallery', sets: ['gallery'], html, noScrim: true });
  const card = el.querySelector('.vcover'), num = el.querySelector('.vnum');
  // número gigante: entra, respira y se va cuando llega la tarjeta
  ctx.M.fromTo(num, { autoAlpha: 0, scale: 1.35, x: 120, filter: 'blur(14px)' }, { autoAlpha: 0.95, scale: 1, x: 0, filter: 'blur(0px)', duration: 1.1, ease: 'out', immediateRender: false }, t + 0.45);
  ctx.M.to(num, { autoAlpha: 0, scale: 0.92, x: -60, filter: 'blur(8px)', duration: 0.7, ease: 'inout' }, t + 1.7);
  ctx.M.fromTo(card.querySelector('.sweep'), { '--sx': '-140%' }, { '--sx': '420%', duration: 1.5, ease: 'inout', immediateRender: false }, t + 2.5);
  const G = ctx.sets.gallery;
  // desde la vista anterior: se aleja y vuela a la vitrina
  setS(ctx, 'gallery', t, { hl: -1, snow: 0.5, ember: 0.5 }, 0.4);
  cam(ctx, 'gallery', t + 0.2, { az: 0, el: 13, dist: 40, tx: GX(i) * 0.6, ty: 3.0, tz: -2, shift: 0 }, 1.2, 'inout');
  cam(ctx, 'gallery', t + 1.3, camPed(i), 2.2, 'inout');
  setS(ctx, 'gallery', t + 2.2, { hl: i }, 0.8);
  ctx.M.fromTo(G.S, { spin: 0 }, { spin: 1, duration: 1.6, ease: 'inout', immediateRender: false }, t + 2.4);
  setS(ctx, 'gallery', t + 2.2, { snow: i < 4 ? 1 : 0.2, ember: i > 4 ? 1 : 0.2 }, 1.0);
  ctx.show(card, t + 1.6, { y: 30, s: 0.97 });
  ctx.reveal(card.querySelector('h2'), t + 1.9, { d: 1.0 });
  ctx.show(card.querySelector('.vk'), t + 1.8, { y: 10 });
  ctx.show(card.querySelector('.vsub'), t + 2.3, { y: 12 });
  ctx.show(card.querySelector('.vlvl'), t + 2.6, { y: 12 });
  const icons = [...card.querySelectorAll('.therm i')];
  ctx.show(icons, t + 2.8, { y: 0, s: 0.3, st: 0.18, d: 0.5, ease: 'back.out(2)' });
  icons.forEach((ic, k) => { if (k < lvl) ctx.sfx(t + 2.8 + k * 0.18, k < 2 ? 'clink' : 'pop'); });
  ctx.show([...card.querySelectorAll('.vq .chip')], t + 3.5, { y: 14, st: 0.1, d: 0.5 });
  ctx.sfx(t + 0.3, 'whoosh');
  ctx.valu.set(t + 2.4, { lookX: -0.5, lookY: 0.2, follow: 0 }, 0.6);
  ctx.valu.act(t + 3.2, i === 8 ? 'shake' : 'nod', 1.0);
  const end = ctx.stop(t + 4.6);
  ctx.letterbox(end + 0.05, 0, 0.7);
  return end;
}

// ---------- Museo de la historia ----------
// o: { id, title, kick, story, pal, intro: {h, p}, cards: [{h, p}], close }
export function historyScene(ctx, t, o) {
  const st = STORIES[o.story], n = st.items.length, si = STORY_KEYS.indexOf(o.story);
  const cards = o.cards.map((c, i) => ccard({ h: c.h, cc: st.col, cls: 'hcard', style: 'left:96px;top:640px;width:900px', p: c.p })).join('');
  const html = ccard({ h: o.intro.h, ic: 'hourglass', cc: st.col, cls: 'hintro', style: 'left:96px;top:300px;width:760px', p: o.intro.p }) + cards +
    `<div class="card glass cc hclose" style="left:300px;top:850px;width:1320px;--cc:${st.col}"><p>${o.close}</p></div>`;
  const ov = { az: 0, el: 8, dist: 6 + n * 4.4, tx: 0, ty: 2.2, tz: 0, shift: 0 };
  const zero = { story: si, hl: -1 }; for (let i = 0; i < 6; i++) zero['q' + i] = 0;
  const { el, tt, qa } = open(ctx, t, { id: o.id, title: o.title, kick: o.kick, pal: o.pal || 'museum', sets: ['museum'], html, curtain: '#faf6f0', camFrom: { ...ov, dist: ov.dist + 6, az: -10, ...zero } });
  const intro = el.querySelector('.hintro'), hc = qa('.hcard'), close = el.querySelector('.hclose');
  cam(ctx, 'museum', t + 0.3, { ...ov, shift: 420 }, 2.6, 'inout');
  showCard(ctx, intro, t + 1.4);
  for (let i = 0; i < n; i++) setS(ctx, 'museum', t + 1.0 + i * 0.12, { ['q' + i]: 0.25 }, 0.6);
  t = ctx.stop(Math.max(tt, t + 3.0));
  ctx.hide(intro, t, 0.4);
  for (let i = 0; i < n; i++) {
    if (i > 0) ctx.hide(hc[i - 1], t, 0.4);
    cam(ctx, 'museum', t, { az: -12, el: 9, dist: 10.5, tx: MX(i, n) - 0.5, ty: 1.9, tz: 0, shift: 360 }, 1.6, 'inout');
    setS(ctx, 'museum', t + 0.5, { ['q' + i]: 1, hl: i }, 1.0);
    showCard(ctx, hc[i], t + 1.0);
    ctx.sfx(t + 0.6, 'chime');
    ctx.valu.set(t + 0.3, { lookX: -0.4, lookY: 0.3, follow: 0 }, 0.5);
    if (i === n - 1) {
      // al final: vista completa y la idea que une la historia
      ctx.hide(hc[i], t + 4.2, 0.4);
      cam(ctx, 'museum', t + 4.2, { ...ov, ty: 1.6, shift: 0 }, 2.0, 'inout');
      setS(ctx, 'museum', t + 4.6, { hl: -1 }, 0.6);
      showCard(ctx, close, t + 5.0);
      ctx.valu.act(t + 5.6, 'nod', 1.0);
      return ctx.stop(t + 7.0);
    }
    t = ctx.stop(t + 3.2);
  }
}

// ---------- Balanza: qué me da / qué arriesgo ----------
// o: { id, title, kick, item, pal, L: {h, items}, R: {h, items}, seq: [{L:[i], R:[i], tilt}], note, center }
export function balanceScene(ctx, t, o) {
  const col = RISK[o.item];
  const li = (arr) => `<ul class="blist bl">${arr.map((x) => `<li>${x}</li>`).join('')}</ul>`;
  const html = `<div class="card glass cc bal L" style="left:96px;top:${o.top || 270}px;width:${o.w || 520}px;--cc:#2E8B57"><div class="hd"><span class="ic">${icon('check', 34, 2)}</span><h4>${o.L.h}</h4></div>${li(o.L.items)}</div>` +
    `<div class="card glass cc bal R" style="left:${1824 - (o.w || 520)}px;top:${o.top || 270}px;width:${o.w || 520}px;--cc:#E0457E"><div class="hd"><span class="ic">${icon('alert', 34, 2)}</span><h4>${o.R.h}</h4></div>${li(o.R.items)}</div>` +
    (o.center ? `<div class="bcenter" style="--cc:${col}">${o.center}</div>` : '') +
    (o.note ? `<div class="card glass cc bnote" style="left:${o.noteL || 470}px;top:${o.noteTop || 870}px;width:${o.noteW || 980}px;--cc:${col}"><p>${o.note}</p></div>` : '');
  const CB = { az: 0, el: 7, dist: 25, tx: 0, ty: 3.5, shift: 0 };
  const { el, tt, qa } = open(ctx, t, { id: o.id, title: o.title, kick: o.kick, pal: o.pal || 'white', sets: ['balance'], html, curtain: '#ffffff', camFrom: { ...CB, dist: 32, az: 14, wl: 0, wr: 0, tilt: 0, item: o.item, emb: 0, fx: 0, eur: 0, usd: 0, glowL: 0, glowR: 0, l_base: 0, l_quote: 0, l_price: 0 } });
  const [cL, cR] = qa('.bal'), liL = [...cL.querySelectorAll('li')], liR = [...cR.querySelectorAll('li')], note = el.querySelector('.bnote'), center = el.querySelector('.bcenter');
  cam(ctx, 'balance', t + 0.3, CB, 2.6, 'inout');
  setS(ctx, 'balance', t + 1.2, { emb: 1 }, 1.0);
  ctx.gsap.set([...liL, ...liR], { autoAlpha: 0 });
  if (center) ctx.show(center, t + 1.8, { y: 16 });
  t = ctx.stop(Math.max(tt, t + 3.0));
  let wl = 0, wr = 0;
  o.seq.forEach((s, k) => {
    const L = s.L || [], R = s.R || [];
    if (L.length && !cL._shown) { ctx.show(cL, t, { x: -30, y: 0, s: 0.97 }); cL._shown = 1; }
    if (R.length && !cR._shown) { ctx.show(cR, t + (L.length ? 0.6 : 0), { x: 30, y: 0, s: 0.97 }); cR._shown = 1; }
    L.forEach((i, j) => { ctx.show(liL[i], t + 0.4 + j * 0.55, { x: -16, y: 0, d: 0.5 }); wl++; ctx.M.to(ctx.sets.balance.S, { wl, duration: 0.7, ease: 'none' }, t + 0.35 + j * 0.55); ctx.sfx(t + 0.85 + j * 0.55, 'thump'); });
    const t2 = t + (L.length ? 0.6 + L.length * 0.55 : 0);
    R.forEach((i, j) => { ctx.show(liR[i], t2 + 0.4 + j * 0.55, { x: 16, y: 0, d: 0.5 }); wr++; ctx.M.to(ctx.sets.balance.S, { wr, duration: 0.7, ease: 'none' }, t2 + 0.35 + j * 0.55); ctx.sfx(t2 + 0.85 + j * 0.55, 'thump'); });
    const tend = t2 + (R.length ? 0.4 + R.length * 0.55 : 0.2);
    setS(ctx, 'balance', t + 0.6, { tilt: s.tilt ?? Math.max(-1, Math.min(1, (wr - wl) * 0.33)), glowL: L.length ? 1 : 0, glowR: R.length ? 1 : 0 }, 1.6, 'elastic.out(1,0.5)');
    if (L.length && !R.length) cam(ctx, 'balance', t, { ...CB, az: -8, tx: -1.2 }, 1.6, 'inout');
    else if (R.length && !L.length) cam(ctx, 'balance', t, { ...CB, az: 8, tx: 1.2 }, 1.6, 'inout');
    else cam(ctx, 'balance', t, CB, 1.6, 'inout');
    ctx.valu.set(t + 0.2, { lookX: L.length && !R.length ? -0.7 : 0.2, lookY: 0.2, follow: 0, brow: R.length && !L.length ? -0.4 : 0 }, 0.5);
    if (s.note) {
      setS(ctx, 'balance', tend + 0.4, { tilt: s.endTilt ?? 0, glowL: 0, glowR: 0 }, 1.4, 'inout');
      cam(ctx, 'balance', tend + 0.2, CB, 1.4, 'inout');
      if (center) ctx.hide(center, tend + 0.3, 0.4);
      showCard(ctx, note, tend + 0.6);
      ctx.valu.act(tend + 1.0, 'nod', 1.0);
    }
    t = ctx.stop(tend + (s.note ? 2.4 : 1.2));
  });
  return t;
}

// ---------- Fondo de galería para escenas de ejemplos (la vitrina del instrumento a la derecha) ----------
export function galleryBg(i, o = {}) {
  const zero = { hl: i, snow: i < 4 ? 0.8 : 0.2, ember: i > 4 ? 0.8 : 0.2 }; for (let k = 0; k < 9; k++) { zero['p' + k] = 1; zero['l_n' + k] = 0; }
  return { sets: ['gallery'], camFrom: { ...camPed(i, { shift: o.shift ?? 600, dist: (o.dist ?? 12) + 5, az: -20 }), ...zero } };
}
export function galleryDrift(ctx, t, i, o = {}) { return cam(ctx, 'gallery', t + 0.3, camPed(i, { shift: o.shift ?? 600, dist: o.dist ?? 12, az: o.az ?? -6 }), 3.0, 'inout'); }

// ---------- Filas de flujo: [A] → [B] → [C] ----------
export function flowHTML(rows, o = {}) {
  const top = o.top ?? 280, gap = o.gap ?? 150, left = o.left ?? 96;
  return rows.map((r, i) => `<div class="frow" style="left:${left}px;top:${top + i * gap}px;--cc:${r.c || '#1A84C4'}">` +
    r.n.map((x, k) => (k ? `<span class="far">${icon('arrow', 30, 2.4)}</span>` : '') + `<div class="fn ${k === 0 ? 'f0' : ''}" style="${r.w && r.w[k] ? `width:${r.w[k]}px` : ''}">${x}</div>`).join('') + '</div>').join('');
}
export function showFlow(ctx, row, t) {
  const parts = [...row.children];
  ctx.M.set(row, { autoAlpha: 1 }, t);
  parts.forEach((p, k) => ctx.show(p, t + k * 0.28, { x: -20, y: 0, d: 0.5 }));
  ctx.sfx(t, 'tick');
  return t + parts.length * 0.28 + 0.5;
}
