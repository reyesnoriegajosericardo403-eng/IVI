// Piezas compartidas por las escenas: paletas, pestañas de la agenda y portadas de capítulo.
import { ml } from '../ui.js';

export const PAL = {
  navy: ['#06263d', '#0f4a73', '#041a2b', '#0a2e4a'],
  paper: ['#f7f9fb', '#e9f0f5', '#ffffff', '#e3ebf1'],
  hist: ['#ffffff', '#f4f6f8', '#ffffff', '#f6f1ee'], // blanco (antes crema); el ladrillo queda en los acentos
  histDark: ['#3a1d1b', '#5a2a27', '#241211', '#40201d'],
  temas: ['#f2f8fc', '#d6e8f3', '#f8fbfd', '#cde1ee'],
  gbm: ['#22211d', '#34312b', '#141412', '#2a2823'],
  scam: ['#17070b', '#33101a', '#0a0405', '#200a10'],
  modern: ['#eaf3f8', '#cfe3f0', '#f6efe4', '#d7e7f2'],
};
export const THEME = { navy: 'dark', paper: 'light', hist: 'light', histDark: 'dark', temas: 'light', gbm: 'dark', scam: 'dark', modern: 'light' };

// Agenda: 4 pestañas (colores del original)
export const TABS = [
  { n: 1, label: 'Introducción', color: '#0A2B42' },
  { n: 2, label: 'Historia\ny datos', color: '#8E3F3F' },
  { n: 3, label: 'Inicio de\ntemas', color: '#3889B6' },
  { n: 4, label: 'Apertura de\ncuenta en GBM', color: '#111111' },
];
export const TAB = { x0: 150, w: 360, gap: 60, top: -40, short: 300, long: 880 };
export const tabX = (i) => TAB.x0 + i * (TAB.w + TAB.gap);

export function tabsHTML(active = -1, cls = '') {
  return TABS.map((tb, i) => `<div class="tab ${cls}" data-i="${i}" style="left:${tabX(i)}px;width:${TAB.w}px;top:${TAB.top}px;height:${i === active ? TAB.long : TAB.short}px;background:${tb.color}">
    <span class="tn">${tb.n}</span><span class="tl">${ml(tb.label.split('\n'))}</span></div>`).join('');
}

// Portada de capítulo: la pestaña de la agenda se despliega y se vuelve la tarjeta del capítulo (relevo por transformación)
export function divider(ctx, t, o) {
  const { M } = ctx;
  const el = ctx.scene(o.id, (THEME[o.pal] === 'dark' ? '' : 'light ') + 'divider');
  const tb = TABS[o.n - 1];
  el.innerHTML = `${tabsHTML(o.n - 1, 'mini')}
    <div class="dcard" style="background:${o.card || tb.color}"><h2 class="t-display" style="${o.fs ? `font-size:${o.fs}px` : ''}">${ml(o.title.split('\n'))}</h2><p class="dsub">${o.sub || ''}</p></div>`;
  const tabs = [...el.querySelectorAll('.tab')], active = tabs[o.n - 1], card = el.querySelector('.dcard');
  useSets(ctx, t, o.sets || []);
  ctx.palette(t, PAL[o.pal], 1.4);
  ctx.themeAt(t + 0.3, THEME[o.pal]);
  ctx.enter(el, t);
  const others = tabs.filter((x) => x !== active);
  ctx.gsap.set(card, { autoAlpha: 0 });
  M.fromTo(tabs, { y: -340 }, { y: 0, duration: 0.8, ease: 'out', stagger: 0.06, immediateRender: false }, t + 0.25);
  // la pestaña activa se vuelve la tarjeta
  const cx = 435, cy = 300, cw = 1050, chh = 430;
  M.fromTo(card, { autoAlpha: 1, left: tabX(o.n - 1), top: TAB.top, width: TAB.w, height: TAB.long, borderRadius: 34 },
    { left: cx, top: cy, width: cw, height: chh, borderRadius: 40, duration: 1.3, ease: 'inout', immediateRender: false }, t + 1.1);
  M.to(active, { autoAlpha: 0, duration: 0.2 }, t + 1.1);
  M.to(others, { y: -340, autoAlpha: 0, duration: 0.7, ease: 'inout', stagger: 0.05 }, t + 1.05);
  let tt = ctx.reveal(card.querySelector('h2'), t + 1.9, { d: 1.1 });
  if (o.sub) ctx.show(card.querySelector('.dsub'), t + 2.3, { y: 14 });
  ctx.sfx(t + 1.1, 'whoosh');
  return { el, card, t: Math.max(tt, t + 2.9) };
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
