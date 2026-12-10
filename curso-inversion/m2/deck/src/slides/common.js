// Piezas compartidas por las escenas: paletas, pestañas de la agenda y portadas de capítulo.
import { ml, icon } from '../ui.js';

export const PAL = {
  navy: ['#06263d', '#0f4a73', '#041a2b', '#0a2e4a'],
  night: ['#0a1a2e', '#1a2c4c', '#060f1c', '#23203a'],
  paper: ['#ffffff', '#eaf2f7', '#ffffff', '#e2edf4'],
  white: ['#ffffff', '#f1f6f9', '#ffffff', '#eef4f8'],
  brick: ['#3a1d1b', '#5a2a27', '#241211', '#40201d'],
  brickPaper: ['#ffffff', '#f6eeee', '#ffffff', '#f1e6e6'],
  gbm: ['#22211d', '#34312b', '#141412', '#2a2823'],
  trade: ['#0b1220', '#1a2440', '#05080f', '#2a1630'],
  storm: ['#0d1620', '#2a3a48', '#060a10', '#1c2732'],
  calm: ['#e9f6fb', '#bfe3f2', '#fdf6e6', '#cfe9f5'],
  market: ['#fff6e8', '#f3e0c4', '#ffffff', '#eed8b8'],
};
export const THEME = { navy: 'dark', night: 'dark', paper: 'light', white: 'light', brick: 'dark', brickPaper: 'light', gbm: 'dark', trade: 'dark', storm: 'dark', calm: 'light', market: 'light' };

// Agenda: 3 pestañas (colores del original)
export const TABS = [
  { n: 1, label: 'Conceptos\nclave', color: '#0A2B42' },
  { n: 2, label: '¿Qué vamos\na ocupar?', color: '#8E3F3F' },
  { n: 3, label: 'Uso de\nplataforma GBM', color: '#3A3833' },
];
export const TAB = { x0: 150, w: 440, gap: 80, top: -40, short: 300, long: 880 };
export const tabX = (i) => TAB.x0 + i * (TAB.w + TAB.gap);

export function tabsHTML(active = -1, cls = '') {
  return TABS.map((tb, i) => `<div class="tab ${cls}" data-i="${i}" style="left:${tabX(i)}px;width:${TAB.w}px;top:${TAB.top}px;height:${i === active ? TAB.long : TAB.short}px;background:${tb.color}">
    <span class="tn">${tb.n}</span><span class="tl">${ml(tb.label.split('\n'))}</span></div>`).join('');
}

// Portada de capítulo: la pestaña de la agenda se despliega y se vuelve la tarjeta del capítulo (relevo por transformación).
// o.emblem = 'bulb' | 'box' | 'phone' → emblema 3D que flota a la derecha de la tarjeta.
export function divider(ctx, t, o) {
  const { M } = ctx;
  const el = ctx.scene(o.id, (THEME[o.pal] === 'dark' ? '' : 'light ') + 'divider');
  const tb = TABS[o.n - 1];
  el.innerHTML = `${tabsHTML(o.n - 1, 'mini')}
    <div class="dcard" style="background:${o.card || tb.color}"><div class="dnum t-display">${String(o.n).padStart(2, '0')}</div><h2 class="t-display" style="${o.fs ? `font-size:${o.fs}px` : ''}">${ml(o.title.split('\n'))}</h2><p class="dsub">${o.sub || ''}</p></div>`;
  const tabs = [...el.querySelectorAll('.tab')], active = tabs[o.n - 1], card = el.querySelector('.dcard');
  useSets(ctx, t, o.emblem ? ['emblem', ...(o.sets || [])] : (o.sets || []));
  if (o.emblem) {
    const E = ctx.sets.emblem;
    setS(ctx, 'emblem', t, { bulb: 0, box: 0, phone: 0, spin: 0 }, 0.01);
    cam(ctx, 'emblem', t, { az: 0, el: 6, dist: 12, ty: 0.8, shift: 520 }, 0.01);
    setS(ctx, 'emblem', t + 2.0, { [o.emblem]: 1 }, 1.3, 'out');
    ctx.M.fromTo(E.S, { spin: 0 }, { spin: 1, duration: 1.8, ease: 'inout', immediateRender: false }, t + 2.0);
  }
  ctx.palette(t, PAL[o.pal], 1.4);
  ctx.themeAt(t + 0.3, THEME[o.pal]);
  ctx.enter(el, t);
  const others = tabs.filter((x) => x !== active);
  ctx.gsap.set(card, { autoAlpha: 0 });
  M.fromTo(tabs, { y: -340 }, { y: 0, duration: 0.8, ease: 'out', stagger: 0.06, immediateRender: false }, t + 0.25);
  // la pestaña activa se vuelve la tarjeta (a la izquierda si hay emblema)
  const [cx, cy, cw, chh] = o.emblem ? [150, 290, 1000, 470] : [435, 300, 1050, 430];
  M.fromTo(card, { autoAlpha: 1, left: tabX(o.n - 1), top: TAB.top, width: TAB.w, height: TAB.long, borderRadius: 34 },
    { left: cx, top: cy, width: cw, height: chh, borderRadius: 40, duration: 1.3, ease: 'inout', immediateRender: false }, t + 1.1);
  M.to(active, { autoAlpha: 0, duration: 0.2 }, t + 1.1);
  M.to(others, { y: -340, autoAlpha: 0, duration: 0.7, ease: 'inout', stagger: 0.05 }, t + 1.05);
  ctx.show(card.querySelector('.dnum'), t + 1.8, { y: 20 });
  let tt = ctx.reveal(card.querySelector('h2'), t + 1.9, { d: 1.1 });
  if (o.sub) ctx.show(card.querySelector('.dsub'), t + 2.3, { y: 14 });
  ctx.sfx(t + 1.1, 'whoosh');
  return { el, card, t: Math.max(tt, t + 3.0) };
}

// ---- Sets 3D activos: apaga los que sobran y enciende los pedidos ----
export function useSets(ctx, t, names, d = 0.8) {
  ctx._on = ctx._on || new Set();
  for (const n of [...ctx._on]) if (!names.includes(n)) { ctx.setOn(n, t, 0, d); ctx._on.delete(n); }
  for (const n of names) if (!ctx._on.has(n)) { ctx.setOn(n, t, 1, d); ctx._on.add(n); }
}
// Proyecta un punto de un set a px del escenario con una cámara dada (para poner a VALU encima de un objeto 3D)
import { THREE, camRig } from '../world/kit.js';
export function proj(set, p, over = {}) {
  if (!set || !set.camera) return { x: 960, y: 540 };
  const save = { ...set.S }, yaw = set._yaw, pitch = set._pitch;
  Object.assign(set.S, over); set._yaw = 0; set._pitch = 0;
  camRig(set, 0, null); set.camera.updateMatrixWorld(true);
  const v = new THREE.Vector3(...p).project(set.camera);
  Object.assign(set.S, save); set._yaw = yaw; set._pitch = pitch;
  return { x: (v.x * 0.5 + 0.5) * 1920, y: (-v.y * 0.5 + 0.5) * 1080 };
}
// Tween de parámetros de un set (sin tocar fade)
export function cam(ctx, name, t, p, d = 1.4, ease = 'inout') { const s = ctx.sets[name]; if (s) ctx.M.to(s.S, { ...p, duration: d, ease }, t); return t + d; }
export function setS(ctx, name, t, p, d = 0.9, ease = 'out') { const s = ctx.sets[name]; if (s) ctx.M.to(s.S, { ...p, duration: d, ease }, t); return t + d; }

// Título con regla
export const conceptKick = (n) => `Concepto ${n} de 10`;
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
// Píldora de título (como en el original)
export function pillHTML(text, o = {}) {
  return `<div class="pill ${o.cls || ''}" style="${o.style || ''}"><span class="mask"><span class="ln">${text}</span></span></div>`;
}
export function showPill(ctx, el, t) {
  const p = el.querySelector('.pill');
  ctx.M.fromTo(p, { clipPath: 'inset(0 50% 0 50% round 999px)', autoAlpha: 1 }, { clipPath: 'inset(0 0% 0 0% round 999px)', duration: 0.9, ease: 'inout', immediateRender: false }, t);
  ctx.gsap.set(p, { autoAlpha: 0 });
  return ctx.reveal(p, t + 0.35);
}

// Temporizador de participación (clic para iniciar / pausar / reiniciar)
export function timerHTML(secs = 60, label = 'Participación') {
  const C = 2 * Math.PI * 27;
  return `<div class="timer" data-secs="${secs}"><svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="27" fill="none" stroke="currentColor" stroke-opacity=".18" stroke-width="6"/><circle class="arc" cx="32" cy="32" r="27" fill="none" stroke="#1E9FB0" stroke-width="6" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="0" transform="rotate(-90 32 32)"/></svg>
    <div><div class="tt">${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}</div><div class="tl">${label} · toca para iniciar</div></div></div>`;
}
export function wireTimer(el) {
  const secs = +el.dataset.secs, C = 2 * Math.PI * 27, arc = el.querySelector('.arc'), tt = el.querySelector('.tt'), tl = el.querySelector('.tl');
  let left = secs, iv = null;
  const paint = () => { tt.textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`; arc.setAttribute('stroke-dashoffset', String(C * (1 - left / secs))); arc.setAttribute('stroke', left <= 10 ? '#E0457E' : '#1E9FB0'); };
  el._toggle = () => {
    if (left <= 0) { left = secs; paint(); tl.textContent = tl.textContent.replace(/·.*/, '· toca para iniciar'); return; }
    if (iv) { clearInterval(iv); iv = null; tl.textContent = tl.textContent.replace(/·.*/, '· en pausa'); return; }
    tl.textContent = tl.textContent.replace(/·.*/, '· corriendo');
    iv = setInterval(() => { left = Math.max(0, left - 1); paint(); if (left <= 0) { clearInterval(iv); iv = null; tl.textContent = tl.textContent.replace(/·.*/, '· ¡tiempo!'); } }, 1000);
  };
}
// Ficha «i» con términos (se abre al tocarla; no entra en la línea de tiempo)
export function fichaHTML(id, title, items, o = {}) {
  const x = o.x ?? 1828, y = o.y ?? 96;
  return `<button class="ibtn" data-ficha="fi-${id}" style="left:${x}px;top:${y}px" aria-label="Ficha: ${title}">i</button>
  <div class="ficha" id="fi-${id}" style="left:${o.fx ?? x - 540}px;top:${o.fy ?? y + 70}px"><h5>${title}</h5><dl>${items.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl></div>`;
}

// Pone a VALU de pie sobre un punto 3D de un set: devuelve {x, y, h} en px del escenario (h = altura en unidades del set)
export function valuAt(set, p, height, camOver) {
  const a = proj(set, p, camOver), b = proj(set, [p[0], p[1] + height, p[2]], camOver);
  return { x: Math.round(a.x), y: Math.round(a.y), h: Math.round(Math.abs(a.y - b.y)) };
}
// Lista con viñetas que se revela por líneas
export const bullets = (items, cls = '') => `<ul class="blist ${cls}">${items.map((x) => `<li><span class="mask"><span class="ln">${x}</span></span></li>`).join('')}</ul>`;
// Cartela de vidrio con título y texto
export const glassCard = (h, p, style, cls = '') => `<div class="card glass ${cls}" style="${style}">${h ? `<h4>${h}</h4>` : ''}${p ? `<p>${p}</p>` : ''}</div>`;

// Cartela de concepto (Liquid Glass): {h, ic, p, items, kv, chips, html, src, style, dark, cc}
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
  const ls = card.querySelectorAll(".ln"); if (ls.length) ctx.reveal(card, t + 0.25, { st: 0.12 });
  const ch = [...card.querySelectorAll('.chips .chip, .kv dt, .kv dd')]; if (ch.length) ctx.show(ch, t + 0.35, { y: 14, st: 0.07, d: 0.5 });
  return t + 0.9 + ls.length * 0.12;
}
// VALU narrador en la esquina inferior derecha
export const CORNER = { x: 1800, y: 1040, h: 210 };
