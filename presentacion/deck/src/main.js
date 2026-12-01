import gsap from 'gsap';
import { createBg } from './bg.js';
import { createGlobe } from './globe.js';
import { jar, JARS, strawberry, mango, guava } from './art.js';
import { s01 } from './slides/s01.js';
import { s02 } from './slides/s02.js';
import { s06 } from './slides/s06.js';
import { s07 } from './slides/s07.js';
import { s08 } from './slides/s08.js';

const $ = (s) => document.querySelector(s);
const stage = $('#stage');

// ---- escala del escenario 1920×1080 ----
function fit() {
  const s = Math.min(innerWidth / 1920, innerHeight / 1080);
  stage.style.transform = `translate(${(innerWidth - 1920 * s) / 2}px,${(innerHeight - 1080 * s) / 2}px) scale(${s})`;
  stage.style.left = '0'; stage.style.top = '0';
  window.__globe && window.__globe.setPixelRatio(Math.min(2, Math.max(1, s * (devicePixelRatio || 1))));
}

let bg;
try { bg = createBg($('#bg')); } catch (e) {
  console.warn('Sin WebGL: fondo estático', e);
  $('#bg').style.background = 'linear-gradient(135deg,#5E0618,#B2122F 55%,#D8791B)';
  bg = { mix() {} };
}
let globe;
try { globe = createGlobe($('#globe'), $('#glabels')); } catch (e) {
  console.warn('Sin WebGL: globo desactivado', e);
  globe = { G: {}, render() {}, canvas: $('#globe'), setPixelRatio() {} };
}
window.__globe = globe;
addEventListener('resize', fit); fit();

// ---- capa persistente de frascos y frutas flotantes ----
const jarsEl = $('#jars');
for (const k of ['fresa', 'mango', 'guayaba']) {
  const w = document.createElement('div'); w.className = 'jarwrap'; w.dataset.k = k;
  w.innerHTML = `<div class="bob">${jar(JARS[k])}</div>`; jarsEl.appendChild(w);
}
const floaters = $('#floaters');
const FRUITS = [strawberry, mango, guava];
const fl = [];
for (let i = 0; i < 14; i++) {
  const d = document.createElement('div'); d.className = 'fl';
  const sz = 70 + ((i * 37) % 70);
  d.innerHTML = `<svg viewBox="0 0 100 100" width="${sz}" height="${sz}">${FRUITS[i % 3](1)}</svg>`;
  floaters.appendChild(d); fl.push(d);
}

const M = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' } });
const stops = [], meta = [];
const ctx = {
  M, bg, globe, $, jars: [...document.querySelectorAll('.jarwrap')], floaters: fl,
  stop(t, info) { stops.push(t); meta.push(info); },
  pad(t) { M.set({}, {}, t); },
  mask(targets, t, o = {}) {
    return M.fromTo(gsap.utils.toArray(targets).flatMap((e) => [...e.querySelectorAll(':scope > span')]), { yPercent: 112, skewY: 4 },
      { yPercent: 0, skewY: 0, duration: o.dur ?? 1, ease: 'expo.out', stagger: o.stagger ?? 0.12 }, t);
  },
  unmask(targets, t, o = {}) {
    return M.to(gsap.utils.toArray(targets).flatMap((e) => [...e.querySelectorAll(':scope > span')]), { yPercent: -112, duration: o.dur ?? 0.6, ease: 'power3.in', stagger: o.stagger ?? 0.06 }, t);
  },
  sceneOn(el, t) { M.set(el, { autoAlpha: 1 }, t); },
  sceneOff(el, t) { M.set(el, { autoAlpha: 0 }, t); },
};

// ---- escenas ----
const slides = [s01, s02, s06, s07, s08];
const scenesEl = $('#scenes');
for (const s of slides) {
  const el = document.createElement('section'); el.className = 'scene'; el.id = 'sc-' + s.id;
  scenesEl.appendChild(el); s.el = el; s.mount(el, ctx);
}
let t = 0;
slides.forEach((s, i) => { s.firstStop = stops.length; t = s.build(ctx, t + 0.05, i); s.stopCount = stops.length - s.firstStop; });
ctx.pad(t + 0.1);
window.__M = M; window.__stops = stops;

// ---- ambiente (no depende de los clics) ----
const t0 = performance.now();
gsap.ticker.add(() => {
  const time = (performance.now() - t0) / 1000;
  document.querySelectorAll('.bob').forEach((b, i) => { b.style.transform = `translateY(${Math.sin(time * 1.1 + i * 1.7) * 9}px) rotate(${Math.sin(time * .8 + i) * 1.2}deg)`; });
  fl.forEach((d, i) => {
    const ph = i * 1.37;
    d.style.transform = `translate(${(d._x ?? 0) + Math.sin(time * .5 + ph) * 40}px, ${(d._y ?? 0) + Math.cos(time * .4 + ph) * 34}px) rotate(${Math.sin(time * .35 + ph) * 25}deg) scale(${d._s ?? 1})`;
  });
  if (globe.canvas.style.opacity !== '0') globe.render(time);
});
fl.forEach((d, i) => { const right = i % 4 !== 0; d._x = right ? 1000 + ((i * 131) % 820) : (i * 211) % 700; d._y = right ? 30 + ((i * 197) % 900) : 930 + (i % 2) * 60; d._s = .8 + (i % 4) * .15; gsap.set(d, { autoAlpha: 0 }); });
gsap.set(['.scene'], { autoAlpha: 0 }); gsap.set('#sc-s01', { autoAlpha: 1 });
window.__fl = fl;

// ---- navegación ----
let idx = 0, tw = null;
const hudNum = $('#hudNum'), hudStep = $('#hudStep'), barFill = $('#barFill');
function hud() {
  const info = meta[idx] || {};
  hudNum.textContent = String(info.n ?? 1).padStart(2, '0');
  hudStep.textContent = info.step ? `· ${info.step}` : '';
  barFill.style.width = `${(idx / (stops.length - 1)) * 100}%`;
  const n = $('#notes'); $('#notesWho').textContent = `${info.speaker || ''} — ${info.title || ''}`; $('#notesTxt').textContent = info.notes || '';
}
function go(i, fast) {
  i = Math.max(0, Math.min(stops.length - 1, i));
  if (tw) { tw.kill(); tw = null; }
  const target = stops[i], from = M.time();
  const forward = target >= from;
  idx = i; hud();
  if (fast) { M.time(target); return; }
  const dist = Math.abs(target - from);
  tw = gsap.to(M, { time: target, duration: forward ? dist : Math.min(dist * 0.55, 2.2), ease: 'none', onComplete: () => { tw = null; } });
}
function next() { if (tw && tw.isActive()) { go(idx, true); return; } go(idx + 1); }
function prev() { if (tw && tw.isActive()) { go(idx, true); return; } go(idx - 1); }
addEventListener('pointerdown', (e) => { if (e.button === 0) next(); });
addEventListener('contextmenu', (e) => { e.preventDefault(); prev(); });
addEventListener('keydown', (e) => {
  if (['ArrowRight', 'PageDown', ' ', 'Enter'].includes(e.key)) { e.preventDefault(); next(); }
  else if (['ArrowLeft', 'PageUp', 'Backspace'].includes(e.key)) { e.preventDefault(); prev(); }
  else if (e.key === 'Home') go(0, true);
  else if (e.key === 'End') go(stops.length - 1, true);
  else if (e.key === 'n' || e.key === 'N') { const n = $('#notes'); n.hidden = !n.hidden; }
  else if (e.key === 'f' || e.key === 'F') { try { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen(); } catch (_) {} }
});
let hide; addEventListener('pointermove', () => { document.body.style.cursor = 'default'; clearTimeout(hide); hide = setTimeout(() => (document.body.style.cursor = 'none'), 1800); });
window.__go = go; window.__idx = () => idx;
M.time(0); hud();
const q = new URLSearchParams(location.search);
if (q.has('at')) go(+q.get('at'), true);
