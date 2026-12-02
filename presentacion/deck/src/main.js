import gsap from 'gsap';
import { CustomEase } from 'gsap/CustomEase';
import { createBg, palette } from './bg.js';
import { createWorld, redrawTextures } from './world/world.js';
import { createJars } from './world/jars.js';
import { createGlobe } from './world/globe.js';
import { createContainer } from './world/container.js';
import { createShip } from './world/ship.js';
import { createPlant } from './world/plant.js';
import { createCustoms } from './world/customs.js';
import { createChannels } from './world/channels.js';
import { createRisks } from './world/risks.js';
import { SLIDES, TEAM } from './content.js';
import * as A from './slides/a.js';
import * as B from './slides/b.js';
import * as Cc from './slides/c.js';
import * as D from './slides/d.js';
import * as E from './slides/e.js';

gsap.registerPlugin(CustomEase);
CustomEase.create('out', '0.23,1,0.32,1');      // entradas (Emil Kowalski)
CustomEase.create('inout', '0.77,0,0.175,1');   // desplazamientos en pantalla
const $ = (s) => document.querySelector(s);
const stage = $('#stage');
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---- escala del escenario 1920×1080 ----
let world = null;
function fit() {
  const s = Math.min(innerWidth / 1920, innerHeight / 1080);
  stage.style.transform = `translate(${(innerWidth - 1920 * s) / 2}px,${(innerHeight - 1080 * s) / 2}px) scale(${s})`;
  world && world.setPixelRatio(Math.min(1.6, Math.max(0.9, s * (devicePixelRatio || 1))));
}

// ---- fondo vivo y mundo 3D (con respaldo si no hay WebGL) ----
let bg;
try { bg = createBg($('#bg')); } catch (e) { $('#bg').style.background = 'linear-gradient(135deg,#5E0618,#B2122F 55%,#D8791B)'; bg = { mix() {} }; }
const stub = (extra) => ({ P: { on: 0 }, update() {}, ...extra });
let jars, globe, cont, ship, plant, customs, channels, risks;
try {
  world = createWorld($('#world'));
  world.renderer.shadowMap.enabled = true; world.renderer.shadowMap.type = world.THREE.PCFSoftShadowMap;
  globe = world.add(createGlobe(world, $('#lbl-globe')));
  cont = world.add(createContainer(world, $('#lbl-container')));
  ship = world.add(createShip(world, $('#lbl-ship')));
  plant = world.add(createPlant(world, $('#lbl-plant')));
  customs = world.add(createCustoms(world, $('#lbl-customs')));
  channels = world.add(createChannels(world, $('#lbl-channels')));
  risks = world.add(createRisks(world, $('#lbl-risks')));
  jars = world.add(createJars(world));
} catch (e) {
  console.warn('Sin WebGL: escenas 3D desactivadas', e);
  world = null;
  jars = stub({ J: { fresa: {}, mango: {}, guayaba: {} } }); globe = stub({ G: {}, L: {} }); cont = stub({ S: {} }); ship = stub({ S: {} }); plant = stub({ S: {} }); customs = stub({ S: {} }); channels = stub({ S: {} }); risks = stub({ S: {} });
}
addEventListener('resize', fit); fit();
document.fonts && document.fonts.ready.then(() => jars.redraw && jars.redraw());
Promise.all(['700 60px Bodoni', 'italic 600 54px Bodoni', '700 60px BodoniTitle', 'italic 600 54px BodoniTitle', '500 30px Jost', '400 30px Jost'].map((f) => document.fonts.load(f, 'Джем ábc'))).then(() => { jars.redraw && jars.redraw(); redrawTextures(); });

// ---- línea de tiempo maestra ----
const M = gsap.timeline({ paused: true, defaults: { ease: 'out' } });
const stops = [], meta = [];
const lines = (t) => gsap.utils.toArray(t).flatMap((e) => (e.classList && e.classList.contains('ln') ? [e] : [...e.querySelectorAll('.ln')]));
const ctx = {
  M, gsap, bg, palette: (t, d, a, b) => palette(M, t, d, a, b, bg), world, jars, J: jars.J, globe, G: globe.G, GL: globe.L, cont, CS: cont.S, ship, SS: ship.S, plant, PS: plant.S, customs, CU: customs.S, channels, CH: channels.S, risks, RS: risks.S, reduced,
  stop(t, slide, step) { stops.push(t); meta.push({ slide, step }); },
  pad(t) { M.set({}, {}, t); },
  // texto revelado desde una máscara, con desenfoque que se disuelve; cascada no uniforme
  reveal(targets, t, o = {}) {
    const ls = lines(targets); if (!ls.length) return;
    const ics = gsap.utils.toArray(targets).flatMap((e) => (e.querySelectorAll ? [...e.querySelectorAll('.ic, .hair')] : []));
    if (ics.length) { gsap.set(ics, { autoAlpha: 0 }); M.to(ics, { autoAlpha: 1, duration: 0.6, ease: 'power2.out', stagger: 0.05 }, t + 0.1); }
    gsap.set(ls, { yPercent: 108 });
    M.fromTo(ls, { yPercent: 108, filter: `blur(${o.blur ?? 6}px)` }, {
      yPercent: 0, filter: 'blur(0px)', duration: o.dur ?? 1.0, ease: 'out', immediateRender: false,
      stagger: (i) => (o.stagger ?? 0.075) * i * (1 - i * 0.035),
    }, t);
  },
  conceal(targets, t, o = {}) {
    const ls = lines(targets); if (!ls.length) return;
    const ics = gsap.utils.toArray(targets).flatMap((e) => (e.querySelectorAll ? [...e.querySelectorAll('.ic, .hair')] : []));
    if (ics.length) M.to(ics, { autoAlpha: 0, duration: 0.3, ease: 'power2.out' }, t);
    M.to(ls, { yPercent: -60, opacity: 0, duration: o.dur ?? 0.4, ease: 'power2.out', stagger: 0.025 }, t);
  },
  show(el, t, o = {}) { gsap.set(el, { autoAlpha: 0, y: o.y ?? 24, scale: o.s ?? 1 }); M.to(el, { autoAlpha: 1, y: 0, scale: 1, duration: o.dur ?? 0.8, ease: 'out', stagger: o.stagger ?? 0 }, t); },
  hide(el, t, o = {}) { M.to(el, { autoAlpha: 0, y: o.y ?? -16, duration: o.dur ?? 0.35, ease: 'power2.out', stagger: o.stagger ?? 0 }, t); },
  sceneOn(el, t) { M.set(el, { autoAlpha: 1 }, t); },
  sceneOff(el, t) { M.set(el, { autoAlpha: 0 }, t); },
  on3d(set, t, v = 1) { M.set(set.P, { on: v }, t); },
  jar(k, props, t, dur = 1.4, ease = 'inout') { M.to(jars.J[k], { ...props, duration: dur, ease }, t); },
  hideLT(el, t) { const lt = el.querySelector('.lt'); if (lt) M.to(lt, { autoAlpha: 0, y: 10, duration: 0.4, ease: 'power2.out' }, t); },
  lowerThird(el, t) {
    const lt = el.querySelector('.lt'); if (!lt) return;
    gsap.set(lt.querySelector('.rule'), { scaleX: 0 });
    M.to(lt.querySelector('.rule'), { scaleX: 1, duration: 0.6, ease: 'out' }, t);
    ctx.reveal(lt, t + 0.1, { stagger: 0.08, blur: 3 });
  },
  hint(t, on = true) { M.to('#hint', { autoAlpha: on ? 0.8 : 0, duration: 0.4 }, t); },
};

// ---- escenas ----
const MODS = [A.s01, A.s02, A.s03, A.s04, B.s05, B.s06, B.s07, Cc.s08, Cc.s09, Cc.s10, D.s11, D.s12, D.s13, E.s14, E.s15, E.s16, E.s17, E.s18];
const scenesEl = $('#scenes');
MODS.forEach((m, i) => {
  const el = document.createElement('section'); el.className = 'scene'; el.id = 'sc-' + m.id;
  scenesEl.appendChild(el); m.el = el; m.content = SLIDES[i]; m.mount(el, ctx);
});
ctx.scene = (id) => MODS.find((m) => m.id === id).el;
let t = 0;
MODS.forEach((m, i) => {
  const before = stops.length;
  t = m.build(ctx, t + 0.06, i);
  const made = stops.length - before, want = SLIDES[i].steps.length;
  if (made !== want) console.warn(`Diapositiva ${m.id}: ${made} paradas, guion ${want}`);
});
ctx.pad(t + 0.1);
gsap.set('.scene', { autoAlpha: 0 }); gsap.set('#sc-s01', { autoAlpha: 1 }); bg.mix('guinda', 'guinda', 1); $('#lbl-container').classList.add('on-light-labels');
$('#hint').innerHTML = `${'<svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M8 13V6.5a1.5 1.5 0 0 1 3 0V12M11 11V5a1.5 1.5 0 0 1 3 0v6M14 11.5V7a1.5 1.5 0 0 1 3 0v6.5c0 4-2.5 7.5-6.5 7.5-3 0-4.6-1.6-6-4l-1.8-3a1.5 1.5 0 0 1 2.4-1.7L8 15"/></svg>'}<span>Arrastra para girar</span>`;
window.__M = M; window.__stops = stops; window.__world = world;

// ---- render y ambiente ----
const t0 = performance.now();
const lblLayers = { globe: $('#lbl-globe'), container: $('#lbl-container'), ship: $('#lbl-ship'), plant: $('#lbl-plant'), customs: $('#lbl-customs'), channels: $('#lbl-channels'), risks: $('#lbl-risks') };
gsap.ticker.add(() => {
  const time = (performance.now() - t0) / 1000;
  if (reduced) jars.J && Object.values(jars.J).forEach((j) => (j.float = 0));
  if (world) {
    for (const s of world.sets) if (lblLayers[s.name]) lblLayers[s.name].style.display = s.P.on > 0.001 ? 'block' : 'none';
    if (world.anyOn()) world.render(time); else world.renderer.clear();
  }
});

// ---- navegación (clic avanza, arrastre gira el 3D) ----
let idx = 0, tw = null;
const segs = [...document.querySelectorAll('#journey i b')];
const ORDER = ['diego', 'daniel', 'tania', 'jose', 'natalia'];
function hud() {
  const { slide, step } = meta[idx];
  const sl = SLIDES[slide];
  const who = ORDER.indexOf(sl.who);
  const mine = SLIDES.map((s, i) => [s, i]).filter(([s]) => s.who === sl.who);
  const pos = mine.findIndex(([, i]) => i === slide);
  segs.forEach((b, i) => { b.style.width = i < who ? '100%' : i > who ? '0%' : `${((pos + (step + 1) / sl.steps.length) / mine.length) * 100}%`; });
  $('#notesWho').textContent = `${sl.n}. ${sl.title} — ${TEAM[sl.who].name} (${sl.sec} s)`;
  $('#notesTxt').textContent = sl.steps[step];
}
function go(i, fast) {
  i = Math.max(0, Math.min(stops.length - 1, i));
  if (tw) { tw.kill(); tw = null; }
  if (meta[i] && meta[idx] && meta[i].slide !== meta[idx].slide && world) { world.drag.x = 0; world.drag.y = 0; }
  const target = stops[i], from = M.time();
  idx = i; hud();
  [plant, customs].forEach((s) => s.closeFicha && s.closeFicha());
  if (fast) { M.time(target); return; }
  const dist = Math.abs(target - from);
  tw = gsap.to(M, { time: target, duration: target >= from ? dist : Math.min(dist * 0.5, 2), ease: 'none', onComplete: () => { tw = null; } });
}
function next() { if (tw && tw.isActive()) { go(idx, true); return; } go(idx + 1); }
function prev() { if (tw && tw.isActive()) { go(idx, true); return; } go(idx - 1); }
let down = null;
addEventListener('pointerdown', (e) => { if (e.button !== 0) return; if (e.target.closest && e.target.closest('[data-hot], .ficha')) { down = null; return; } down = { x: e.clientX, y: e.clientY, bx: world ? world.drag.x : 0, by: world ? world.drag.y : 0, moved: false }; });
addEventListener('pointermove', (e) => {
  document.body.style.cursor = 'default'; clearTimeout(hideCursor); hideCursor = setTimeout(() => (document.body.style.cursor = 'none'), 1800);
  if (!down || !world) return;
  const dx = e.clientX - down.x, dy = e.clientY - down.y;
  if (!down.moved && Math.hypot(dx, dy) > 10) down.moved = true;
  if (down.moved) { const s = 1920 / innerWidth; world.drag.active = true; world.drag.x = down.bx + dx * s; world.drag.y = down.by + dy * s; }
});
addEventListener('pointerup', (e) => { if (down && !down.moved) { if (e.clientX < innerWidth * 0.12) prev(); else next(); } if (world) world.drag.active = false; down = null; });
addEventListener('contextmenu', (e) => { e.preventDefault(); prev(); });
addEventListener('keydown', (e) => {
  if (['ArrowRight', 'PageDown', ' ', 'Enter'].includes(e.key)) { e.preventDefault(); next(); }
  else if (['ArrowLeft', 'PageUp', 'Backspace'].includes(e.key)) { e.preventDefault(); prev(); }
  else if (e.key === 'Home') go(0, true);
  else if (e.key === 'End') go(stops.length - 1, true);
  else if (e.key === 'n' || e.key === 'N') { const n = $('#notes'); n.hidden = !n.hidden; }
  else if (e.key === 'f' || e.key === 'F') { try { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen(); } catch (_) {} }
});
let hideCursor;
window.__go = go; window.__idx = () => idx;
M.time(0); hud();
const q = location.hash.match(/^#p(\d+)$/);
if (q) go(+q[1], true);
