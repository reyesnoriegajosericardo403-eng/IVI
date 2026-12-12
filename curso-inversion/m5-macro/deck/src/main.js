// Motor: escenario escalado, línea de tiempo maestra con paradas, navegación, capas, VALU, herramientas de clase.
import gsap from 'gsap';
import { CustomEase } from 'gsap/CustomEase';
import { SLIDES, CHAPTERS } from './content.js';
import { $, $$, h, icon, fmt } from './ui.js';
import { sfx, toggleSound, muteFor, sound } from './sfx.js';
import { createWorld } from './world/world.js';
import { redrawTextures } from './world/kit.js';
import { createValu } from './valu.js';
import { makeSets } from './world/sets.js';
import { MODULES } from './slides/index.js';
import { presenterMode } from './presenter.js';
import { createFX, FX_KEYS } from './fx.js';
import { createDinamicas } from '../../../shared/dinamicas.js';
import { createValuTalk } from '../../../shared/valuTalk.js';
import TIPS from './tips.js';
import { DYN_SETS, MENU } from './content.js';
import { topics } from './topics.js';
import { SIMS } from './slides/sim.js';
import { DOM_IDS } from './slides/domino.js';
import { createNavegador } from '../../../shared/navegador.js';

gsap.registerPlugin(CustomEase);
CustomEase.create('out', '0.23,1,0.32,1');
CustomEase.create('inout', '0.77,0,0.175,1');

const params = new URLSearchParams(location.search);
if (params.has('presenter')) { presenterMode(); } else { boot(); }

function boot() {
  const stage = $('#stage');
  const REDUCE = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let quality = 1;

  // ---------- Escenario ----------
  let scale = 1;
  function fit() {
    const W = innerWidth, H = innerHeight;
    scale = Math.min(W / 1920, H / 1080);
    stage.style.transform = `translate(${(W - 1920 * scale) / 2}px,${(H - 1080 * scale) / 2}px) scale(${scale})`;
    const pr = Math.min(1.6, Math.max(0.9, scale * (devicePixelRatio || 1))) * quality;
    if (world) world.resize(pr);
    if (valu) valu.resize(pr);
    ink.resize();
  }
  const toStage = (e) => { const r = stage.getBoundingClientRect(); return { x: (e.clientX - r.left) / scale, y: (e.clientY - r.top) / scale }; };

  // ---------- 3D ----------
  let world = null, valu = null;
  try { world = createWorld($('#world')); } catch (e) { console.warn('Sin WebGL para el mundo', e); }
  try { valu = createValu($('#valu')); } catch (e) { console.warn('Sin WebGL para VALU', e); }
  if (!world) stage.classList.add('nogl');
  const sets = makeSets();
  if (world) Object.values(sets).filter((s) => s.scene).forEach((s) => world.add(s));
  const V = valu ? valu.S : { on: 0, x: 0, y: 0, h: 1 };
  // Capa de cine: partículas, cortinilla y barras de cinemascope
  const fx = createFX($('#fx'));
  if (REDUCE) fx.enabled = false;
  const wipeEl = h('div', '', '<i></i>', { id: 'wipe', 'aria-hidden': 'true' }); stage.appendChild(wipeEl);
  const lbox = h('div', '', '<i class="lb-t"></i><i class="lb-b"></i>', { id: 'lbox', 'aria-hidden': 'true' }); stage.appendChild(lbox);
  gsap.set(wipeEl.firstChild, { x: -3500, skewX: -12 });
  // Dinámicas en vivo (ruleta R, marcador M, temporizador T)
  const D = createDinamicas({ stage, module: 'M5 · Macro', sfx, budget: 60, value: 15, dock: true });
  // VALU habla sólo cuando le dan clic: datos curiosos, pistas y plática de cada escena
  const VT = createValuTalk({ stage, valu, sfx, tips: TIPS, slideId: () => (SLIDES[(stops[idx] || {}).slide] || {}).id || '' });
  for (const [k, v] of Object.entries(DYN_SETS || {})) D.register(k, v.title, v.items);

  // ---------- Línea de tiempo maestra ----------
  const M = gsap.timeline({ paused: true, defaults: { ease: 'out' } });
  const stops = [];
  let dir = 1, fast = false;

  const ctx = {
    M, gsap, stage, sets, world, V, REDUCE,
    slide: 0, step: 0, current: null, theme: 'dark', pal: null, valuCur: { x: V.x, y: V.y, h: V.h }, bubble: null,
    stop(t) { stops.push({ t, slide: ctx.slide, step: ctx.step++ }); return t; },
    scene(id, cls = '') { const el = h('section', 'scene ' + cls, '', { id: 'sc-' + id, 'data-scene': id }); $('#scenes').appendChild(el); return el; },
    enter(el, t, d = 0.5) {
      if (ctx.current && ctx.current !== el) M.to(ctx.current, { autoAlpha: 0, duration: d, ease: 'inout' }, t);
      M.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01, immediateRender: false }, t + d * 0.6);
      ctx.current = el;
    },
    lines(el) { return el.classList && el.classList.contains('ln') ? [el] : [...el.querySelectorAll('.ln')]; },
    reveal(el, t, o = {}) {
      const ls = ctx.lines(el);
      gsap.set(ls, { yPercent: 108 });
      M.fromTo(ls, { yPercent: 108, filter: 'blur(6px)' }, { yPercent: 0, filter: 'blur(0px)', duration: o.d || 1, ease: 'out', stagger: (i) => (o.st ?? 0.075) * i * (1 - i * 0.035), immediateRender: false }, t);
      return t + (o.d || 1) + ls.length * (o.st ?? 0.075);
    },
    conceal(el, t, o = {}) { const ls = ctx.lines(el); M.to(ls, { yPercent: -60, opacity: 0, duration: o.d || 0.4, stagger: 0.025, ease: 'inout' }, t); },
    show(el, t, o = {}) {
      const els = Array.isArray(el) ? el : [el];
      gsap.set(els, { autoAlpha: 0 });
      const from = { autoAlpha: 0, y: o.y ?? 26, x: o.x ?? 0, scale: o.s ?? 1, rotation: o.r ?? 0 };
      M.fromTo(els, from, { autoAlpha: o.a ?? 1, y: 0, x: 0, scale: 1, rotation: 0, duration: o.d || 0.8, ease: o.ease || 'out', stagger: o.st ? (i) => o.st * i * (1 - i * 0.04) : 0, immediateRender: false }, t);
      return t + (o.d || 0.8);
    },
    hide(el, t, d = 0.4) { M.to(el, { autoAlpha: 0, duration: d, ease: 'inout' }, t); },
    dim(el, t, v = 0.55, d = 0.5) { M.to(el, { opacity: v, duration: d, ease: 'inout' }, t); },
    themeAt(t, v) { if (ctx.theme === v) return; M.set(stage, { attr: { 'data-theme': v } }, t); ctx.theme = v; },
    palette(t, B, d = 1.6) {
      const A = ctx.pal || B; ctx.pal = B;
      if (!world) return;
      const o = { k: 0 };
      M.fromTo(o, { k: 0 }, { k: 1, duration: d, ease: 'inout', immediateRender: false, onUpdate: () => world.setBg(A, B, o.k) }, t);
    },
    setOn(name, t, on = 1, d = 0.8) {
      const s = sets[name];
      if (on) { M.set(s.P, { on: 1 }, t); M.fromTo(s.S, { fade: 0 }, { fade: 1, duration: d, ease: 'inout', immediateRender: false }, t); }
      else { M.to(s.S, { fade: 0, duration: d, ease: 'inout' }, t); M.set(s.P, { on: 0 }, t + d); }
    },
    sfx(t, name) { M.call(() => { if (dir > 0 && !fast) sfx(name); }, null, t); },
    // acción en vivo (simuladores): sólo al avanzar normal; al saltar o retroceder la aplica arrived()
    live(t, fn) { M.call(() => { if (dir > 0 && !fast) fn(); }, null, t); },
    count(el, t, from, to, d = 1.4, dec = 0, pre = '', suf = '') {
      const o = { v: from };
      el.textContent = pre + fmt(from, dec) + suf;
      M.fromTo(o, { v: from }, { v: to, duration: d, ease: 'out', immediateRender: false, onUpdate: () => { el.textContent = pre + fmt(o.v, dec) + suf; } }, t);
    },
    curtain(t, color = '#04111b', dIn = 0.3, hold = 0.12, dOut = 0.7) {
      const c = $('#curtain');
      M.set(c, { backgroundColor: color }, t);
      M.fromTo(c, { opacity: 0 }, { opacity: 1, duration: dIn, ease: 'inout', immediateRender: false }, t);
      M.to(c, { opacity: 0, duration: dOut, ease: 'inout' }, t + dIn + hold);
      return t + dIn + hold * 0.5; // instante para cambiar de set
    },
    // ---- capa de cine ----
    fxTo(t, o = {}, d = 1.4) { const to = {}; for (const k of FX_KEYS) to[k] = o[k] || 0; M.to(fx.S, { ...to, duration: d, ease: 'inout' }, t); },
    nightAt(t, on) { const v = on ? '1' : '0'; if (ctx.night === v) return; M.set(stage, { attr: { 'data-night': v } }, t); ctx.night = v; },
    wipe(t, color = '#1A84C4') {
      const band = wipeEl.firstChild;
      M.set(wipeEl, { autoAlpha: 1, '--wc': color }, t);
      M.fromTo(band, { x: -3500 }, { x: -640, duration: 0.5, ease: 'power3.out', immediateRender: false }, t);
      M.to(band, { x: 2200, duration: 0.6, ease: 'power2.in' }, t + 0.95);
      M.set(wipeEl, { autoAlpha: 0 }, t + 1.56);
      ctx.sfx(t, 'whoosh');
      return t + 0.5;
    },
    letterbox(t, on, d = 0.8) { M.to(lbox.children, { height: on ? 92 : 0, duration: d, ease: 'inout' }, t); },
    hint(t, on, text = 'Arrastra para girar') {
      const el = $('#hint');
      if (on) { M.call(() => { el.innerHTML = icon('drag', 28) + text; }, null, t); M.to(el, { opacity: 1, duration: 0.6 }, t); }
      else M.to(el, { opacity: 0, duration: 0.3 }, t);
    },
    // ---- VALU en la línea de tiempo ----
    valu: {
      to(t, p, d = 1.2, ease = 'inout') { M.to(V, { ...p, duration: d, ease }, t); Object.assign(ctx.valuCur, p); return t + d; },
      set(t, p, d = 0.5, ease = 'out') { M.to(V, { ...p, duration: d, ease }, t); Object.assign(ctx.valuCur, p); },
      act(t, name, d = 1.2) { M.fromTo(V, { [name]: 0 }, { [name]: 1, duration: d, ease: 'none', immediateRender: false }, t); return t + d; },
      say(t, html, o = {}) {
        ctx.valu.unsay(t);
        const c = ctx.valuCur, side = o.side || 'left';
        const el = h('div', 'say-b', html);
        $('#say').appendChild(el);
        if (o.w) el.style.maxWidth = o.w + 'px';
        let x, y, origin;
        if (side === 'left') { el.classList.add('tail-r'); el.style.right = (1920 - (c.x - c.h * 0.33 - 26 + (o.dx || 0))) + 'px'; y = c.y - c.h * 0.8 + (o.dy || 0); origin = '100% 50%'; }
        else if (side === 'right') { el.classList.add('tail-l'); el.style.left = (c.x + c.h * 0.33 + 26 + (o.dx || 0)) + 'px'; y = c.y - c.h * 0.8 + (o.dy || 0); origin = '0% 50%'; }
        else { el.classList.add(o.tail || 'tail-b'); el.style.left = (c.x - (o.w || 430) / 2 + (o.dx || 0)) + 'px'; y = c.y - c.h * 1.06 - 30 + (o.dy || 0); origin = '50% 100%'; }
        el.style.top = y + 'px';
        gsap.set(el, { yPercent: side === 'top' ? -100 : -50, transformOrigin: origin, autoAlpha: 0 });
        M.fromTo(el, { autoAlpha: 0, scale: 0.9 }, { autoAlpha: 1, scale: 1, duration: 0.5, ease: 'back.out(2)', immediateRender: false }, t);
        M.to(V, { talk: 1, duration: 0.3 }, t);
        ctx.bubble = el;
        ctx.sfx(t, 'pop');
        return el;
      },
      unsay(t) { if (ctx.bubble) { M.to(ctx.bubble, { autoAlpha: 0, scale: 0.96, duration: 0.3, ease: 'inout' }, t); M.to(V, { talk: 0, duration: 0.3 }, t); ctx.bubble = null; } },
    },
  };

  // ---------- Simuladores: uno activo a la vez; la ciudad vuelve a la línea de tiempo cuando no hay ninguno ----------
  function releaseSims(keepId) {
    for (const [id, s] of Object.entries(SIMS)) if (id !== keepId && s.active) s.deactivate();
    if (!SIMS[keepId] && sets.city && sets.city.drive) { sets.city.drive.on = 0; if (sets.city.resetTags) sets.city.resetTags(); }
  }

  // ---------- Construcción ----------
  let t = 0.2;
  const slideStart = [];
  SLIDES.forEach((S, i) => {
    const mod = MODULES[S.id];
    ctx.slide = i; ctx.step = 0;
    const before = stops.length;
    slideStart[i] = t;
    if (ctx.bubble) ctx.valu.unsay(t);
    { const id = S.id; ctx.live(t, () => releaseSims(id)); }
    if (!mod) { console.warn('Falta módulo', S.id); return; }
    const tEnd = mod.build(ctx, t, S);
    const n = stops.length - before;
    if (n !== S.steps.length) console.warn(`Paradas ≠ pasos en ${S.id}: ${n} paradas vs ${S.steps.length} pasos`);
    t = tEnd + 0.06;
  });
  M.to({}, { duration: 0.1 }, t);

  // ---------- Journey ----------
  const jr = $('#journey');
  const segs = [1, 2, 3, 4, 5, 6].map((c) => { const s = h('div', 'seg', '<i></i>'); s.firstChild.style.background = CHAPTERS[c].color; jr.appendChild(s); return s; });
  const chOn = (c) => SLIDES.some((S, i) => S.ch === c && topics.slideOn(i));
  const slidesOf = (c) => SLIDES.map((s, i) => [s, i]).filter(([s]) => s.ch === c);
  function updateJourney(st) {
    const ch = SLIDES[st.slide].ch;
    segs.forEach((seg, k) => {
      const c = k + 1; let f = 0;
      seg.style.display = chOn(c) ? '' : 'none';
      if (ch === 7 || c < ch) f = 1;
      else if (c === ch) { const list = slidesOf(c); const pos = list.findIndex(([, i]) => i === st.slide); f = (pos + (st.step + 1) / SLIDES[st.slide].steps.length) / list.length; }
      seg.firstChild.style.transform = `scaleX(${f})`;
    });
  }

  // ---------- Navegación ----------
  let idx = 0, tw = null, nav = null;
  const chan = 'BroadcastChannel' in window ? new BroadcastChannel('invalue-m5-macro') : null;
  function arrived() {
    VT.hide(); if (valu) valu.poke();
    const st = stops[idx];
    updateJourney(st); updateNotes();
    history.replaceState(null, '', '#p' + idx);
    if (chan) chan.postMessage({ type: 'state', idx, slide: st.slide, step: st.step, total: stops.length });
    closeFichas();
    if (st.slide !== arrived._slide) { arrived._slide = st.slide; D.onSlide(); }
    // simulador de la escena: lleva sus palancas al escenario de este paso
    const S = SLIDES[st.slide];
    releaseSims(S.id);
    if (SIMS[S.id]) SIMS[S.id].activate(st.step);
    // dinámica «Efecto dominó»: número de participación entre las escenas encendidas
    if (DOM_IDS.includes(S.id)) {
      const on = SLIDES.map((x, i) => [x, i]).filter(([x, i]) => DOM_IDS.includes(x.id) && topics.slideOn(i));
      const n = on.findIndex(([, i]) => i === st.slide) + 1;
      $$('#sc-' + S.id + ' .dom-n').forEach((e) => { e.innerHTML = `Participación <b>${n}</b> de ${on.length}` + (on.length !== 4 ? ` <small>(el plan es 4)</small>` : ''); });
    }
    if (nav) nav.refresh();
  }
  function go(i, isFast) {
    i = Math.max(0, Math.min(stops.length - 1, i));
    if (tw) { tw.kill(); tw = null; }
    dir = i >= idx ? 1 : -1;
    const target = stops[i].t;
    if (isFast || REDUCE && Math.abs(i - idx) > 0) {
      fast = true; muteFor(150); M.time(target); fast = false; idx = i; arrived(); return;
    }
    const dist = Math.abs(target - M.time());
    const dur = dir > 0 ? dist : Math.min(dist * 0.5, 2);
    idx = i;
    if (dir < 0) muteFor(dur * 1000 + 100);
    tw = gsap.to(M, { time: target, duration: dur, ease: 'none', onComplete: () => { tw = null; arrived(); } });
    updateNotes();
  }
  // Temas apagados: sus escenas se saltan. El salto pasa por una cortina breve y luego anima la escena de llegada.
  const stopOn = (i) => topics.slideOn(stops[i].slide);
  function seek(from, d) { let i = from + d; while (i >= 0 && i < stops.length && !stopOn(i)) i += d; return i >= 0 && i < stops.length ? i : -1; }
  const skipCov = h('div', '', '', { id: 'skipcov', 'aria-hidden': 'true' }); stage.appendChild(skipCov);
  function skipTo(j, animate) {
    if (tw) { tw.kill(); tw = null; }
    gsap.killTweensOf(skipCov);
    gsap.to(skipCov, { autoAlpha: 1, duration: 0.22, ease: 'inout', onComplete: () => {
      const s0 = slideStart[stops[j].slide];
      fast = true; muteFor(220); M.time(animate ? s0 : stops[j].t); fast = false;
      idx = j; dir = 1;
      gsap.to(skipCov, { autoAlpha: 0, duration: 0.45, ease: 'inout' });
      if (!animate) { arrived(); return; }
      const dist = stops[j].t - s0;
      tw = gsap.to(M, { time: stops[j].t, duration: dist, ease: 'none', onComplete: () => { tw = null; arrived(); } });
      updateNotes();
    } });
  }
  const next = () => {
    if (tw) { go(idx, true); return; }
    const j = seek(idx, 1); if (j < 0) return;
    if (j === idx + 1) go(j); else skipTo(j, true);
  };
  const prev = () => {
    if (tw) { go(idx, true); return; }
    const j = seek(idx, -1); if (j < 0) return;
    if (j === idx - 1) go(j); else skipTo(j, false);
  };
  // salto directo a una parada (índice, menú, Inicio/Fin): si es de un tema apagado, lo enciende
  function jump(i) {
    i = Math.max(0, Math.min(stops.length - 1, i));
    const S = SLIDES[stops[i].slide];
    if (S.opt && !topics.isOn(S.opt)) { topics.set(S.opt, true); toast('Tema encendido: ' + topics.name(S.opt)); }
    sfx('whoosh'); go(i, true);
  }
  const firstStop = (si) => stops.findIndex((s) => s.slide === si);
  nav = createNavegador({ stage, icon, chapters: CHAPTERS, slides: SLIDES, firstStop, current: () => (stops[idx] || {}).slide || 0, go: jump, sfx, topics,
    tag: (S) => (/^Cómo impacta/.test(S.title) ? { cls: 'sim', ic: 'lever', label: 'Simulador' } : DOM_IDS.includes(S.id) ? { cls: 'dom', ic: 'users', label: 'Dominó' } : S.opt ? { cls: 'opt', label: '★ Complementario' } : null) });
  topics.on(() => { updateJourney(stops[idx]); });
  if (chan) chan.onmessage = (e) => { const m = e.data; if (m.type === 'next') next(); else if (m.type === 'prev') prev(); else if (m.type === 'go') go(m.idx, true); else if (m.type === 'hello') arrived(); };

  // ---------- Notas, ayuda, menú ----------
  const notes = $('#notes'), help = $('#help'), menu = $('#menu');
  function updateNotes() {
    const st = stops[idx], S = SLIDES[st.slide];
    notes.innerHTML = `<b>${st.slide + 1}/${SLIDES.length} · ${S.title} · paso ${st.step + 1}/${S.steps.length}</b>${S.steps[st.step]}`;
  }
  help.innerHTML = `<h2>Controles</h2><dl>
    <dt>Clic · → · Espacio</dt><dd>Avanzar</dd><dt>← · clic derecho</dt><dd>Retroceder (clic en el borde izquierdo también)</dd>
    <dt>Arrastrar</dt><dd>Girar la escena 3D o a VALU</dd><dt>Clic en VALU</dt><dd>VALU reacciona (no avanza)</dd>
    <dt>N</dt><dd>Notas del presentador</dd><dt>P</dt><dd>Ventana del presentador</dd><dt>F</dt><dd>Pantalla completa</dd>
    <dt>S</dt><dd>Sonido (apagado al inicio)</dd><dt>D · L</dt><dd>Lápiz · Foco de luz (Esc borra)</dd>
    <dt>G · I</dt><dd>Índice: capítulos, escenas y temas</dd><dt>Q</dt><dd>Calidad alta / ligera</dd>${D.helpHTML}<dt>Inicio · Fin</dt><dd>Primera · última</dd></dl>`;
  menu.innerHTML = '<h2>Capítulos</h2>' + SLIDES.map((S, i) => [S, i]).filter(([S]) => MENU.includes(S.id)).map(([S, i]) => `<button data-go="${stops.findIndex((s) => s.slide === i)}"><span>${i + 1}</span>${S.title}</button>`).join('');
  menu.addEventListener('click', (e) => { const b = e.target.closest('[data-go]'); if (b) { menu.hidden = true; jump(+b.dataset.go); } });
  const toggle = (el) => { el.hidden = !el.hidden; };
  function toast(msg) { const tt = $('#toast'); tt.textContent = msg; tt.classList.add('on'); clearTimeout(toast._t); toast._t = setTimeout(() => tt.classList.remove('on'), 1600); }

  // Fichas «i» y temporizadores (tiempo real, no avanzan)
  function closeFichas() { $$('.ficha').forEach((f) => { if (f._open) { f._open = false; gsap.to(f, { autoAlpha: 0, y: 10, duration: 0.25 }); } }); }
  stage.addEventListener('click', (e) => {
    const sk = e.target.closest('[data-skipto]');
    if (sk) { const si = SLIDES.findIndex((x) => x.id === sk.dataset.skipto), k = stops.findIndex((s) => s.slide === si); if (k >= 0) jump(k); return; }
    const b = e.target.closest('[data-ficha]');
    if (b) { const f = document.getElementById(b.dataset.ficha); f._open = !f._open; gsap.to(f, { autoAlpha: f._open ? 1 : 0, y: f._open ? 0 : 10, duration: 0.35, ease: 'out' }); sfx('tick'); }
    const tm = e.target.closest('.timer');
    if (tm && tm._toggle) tm._toggle();
  });

  // ---------- Lápiz y foco ----------
  const ink = (() => {
    const c = $('#ink'), g = c.getContext('2d'); let on = false, strokes = [], cur = null;
    const api = {
      get on() { return on; },
      resize() { const pr = Math.min(2, scale * (devicePixelRatio || 1)); c.width = 1920 * pr; c.height = 1080 * pr; g.setTransform(pr, 0, 0, pr, 0, 0); },
      toggle() { on = !on; c.classList.toggle('on', on); toast(on ? 'Lápiz activado (D para salir, Esc borra)' : 'Lápiz desactivado'); },
      clear() { strokes = []; },
      down(p) { cur = { pts: [p], t: performance.now() }; strokes.push(cur); },
      move(p) { if (cur) { cur.pts.push(p); cur.t = performance.now(); } },
      up() { cur = null; },
      draw() {
        if (!strokes.length) { if (api._dirty) { g.clearRect(0, 0, 1920, 1080); api._dirty = false; } return; }
        const now = performance.now(); g.clearRect(0, 0, 1920, 1080); api._dirty = true;
        strokes = strokes.filter((s) => now - s.t < 9000);
        for (const s of strokes) {
          const a = Math.min(1, Math.max(0, 1 - (now - s.t - 7000) / 2000));
          g.strokeStyle = `rgba(255,196,64,${a})`; g.lineWidth = 7; g.lineCap = g.lineJoin = 'round'; g.shadowColor = 'rgba(0,0,0,.35)'; g.shadowBlur = 6;
          g.beginPath(); s.pts.forEach((p, i) => (i ? g.lineTo(p.x, p.y) : g.moveTo(p.x, p.y))); g.stroke();
        }
      },
    };
    return api;
  })();
  const spot = $('#spot');

  // ---------- Entrada ----------
  let down = null, cursorT = 0;
  const HOT = '[data-hot], .ficha, .ibtn, .timer, button, [contenteditable], #notes, #help, #menu, a';
  stage.addEventListener('pointerdown', (e) => {
    if (e.button === 2) return;
    const p = toStage(e);
    if (ink.on) { ink.down(p); stage.setPointerCapture(e.pointerId); return; }
    if (e.target.closest(HOT)) return;
    const onValu = valu && valu.hit(p.x, p.y);
    down = { x: p.x, y: p.y, moved: false, valu: onValu };
    stage.setPointerCapture(e.pointerId);
  });
  stage.addEventListener('pointermove', (e) => {
    const p = toStage(e);
    document.body.classList.remove('nocursor'); cursorT = performance.now();
    if (valu) valu.pointer(p.x, p.y);
    spot.style.setProperty('--x', p.x + 'px'); spot.style.setProperty('--y', p.y + 'px');
    if (ink.on) { ink.move(p); return; }
    if (!down) return;
    const dx = p.x - down.x, dy = p.y - down.y;
    if (!down.moved && Math.hypot(dx, dy) > 10) down.moved = true;
    if (down.moved) {
      if (down.valu) valu.drag(dx, true);
      else if (world) { const s = world.activeSet(); world.drag.active = true; world.drag.set = s && s.name; world.drag.x = dx / 200; world.drag.y = dy / 200; }
    }
  });
  const end = (e) => {
    if (ink.on) { ink.up(); return; }
    if (!down) return;
    const d = down; down = null;
    if (world) world.drag.active = false;
    if (d.valu && valu) valu.drag(0, false);
    if (d.moved) return;
    if (d.valu) { VT.click(); return; }
    if (d.x < 1920 * 0.12) prev(); else next();
  };
  stage.addEventListener('pointerup', end);
  stage.addEventListener('pointercancel', () => { down = null; if (world) world.drag.active = false; });
  addEventListener('contextmenu', (e) => { e.preventDefault(); prev(); });

  addEventListener('keydown', (e) => {
    if (valu) valu.poke();
    if (D.key(e)) return;
    if (e.target.closest && e.target.closest('[contenteditable]')) { if (e.key === 'Escape') e.target.blur(); return; }
    if (e.target.tagName === 'INPUT') { if (e.key === 'Escape' || e.key === 'Enter') e.target.blur(); return; }
    const k = e.key;
    if (['ArrowRight', 'PageDown', ' ', 'Enter'].includes(k)) { e.preventDefault(); next(); }
    else if (['ArrowLeft', 'PageUp', 'Backspace'].includes(k)) { e.preventDefault(); prev(); }
    else if (k === 'Home') go(0, true);
    else if (k === 'End') { let j = stops.length - 1; while (j > 0 && !stopOn(j)) j--; go(j, true); }
    else if (k === 'n' || k === 'N') toggle(notes);
    else if (k === 'f' || k === 'F') { try { const pr = document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen(); if (pr && pr.catch) pr.catch(() => toast('Pantalla completa no disponible aquí')); } catch (er) { toast('Pantalla completa no disponible aquí'); } }
    else if (k === 's' || k === 'S') toast(toggleSound() ? 'Sonido activado' : 'Sonido apagado');
    else if (k === 'd' || k === 'D') ink.toggle();
    else if (k === 'l' || k === 'L') { spot.classList.toggle('on'); }
    else if (k === 'g' || k === 'G' || k === 'i' || k === 'I') nav.toggle();
    else if (k === '?' || k === 'h' || k === 'H') toggle(help);
    else if (k === 'q' || k === 'Q') { quality = quality === 1 ? 0.7 : 1; if (world) world.renderer.shadowMap.enabled = quality === 1; fit(); toast(quality === 1 ? 'Calidad alta' : 'Calidad ligera'); }
    else if (k === 'p' || k === 'P') { const u = location.href.split('#')[0]; window.open(u + (u.includes('?') ? '&' : '?') + 'presenter=1', 'invalue-presenter', 'width=1100,height=760'); }
    else if (k === 'Escape') { nav.close(); help.hidden = true; menu.hidden = true; ink.clear(); spot.classList.remove('on'); closeFichas(); }
  });
  setInterval(() => { if (performance.now() - cursorT > 1800) document.body.classList.add('nocursor'); }, 600);

  // ---------- Reloj ambiente y render ----------
  const t0 = performance.now();
  const renderMode = params.has('render');
  let frozen = renderMode ? +(params.get('clock') || 4) : null;
  let frames = 0, acc = 0, lastNow = performance.now(), governed = false;
  gsap.ticker.add(() => {
    const now = performance.now();
    const time = frozen ?? (now - t0) / 1000;
    if (world) world.render(time);
    if (valu) { valu.update(time); valu.render(); }
    fx.render(time);
    ink.draw();
    // gobernador de calidad (U9): primeros 90 cuadros
    if (!governed && !renderMode) {
      const dt = now - lastNow; lastNow = now;
      if (frames > 20) acc += dt;
      if (++frames === 110) { governed = true; const ms = acc / 90; if (ms > 26) { quality = 0.75; if (world) world.renderer.shadowMap.enabled = false; fit(); console.info('[calidad] ligera', ms.toFixed(1), 'ms'); } else console.info('[calidad] alta', ms.toFixed(1), 'ms'); }
    }
  });

  addEventListener('resize', fit);
  fit();
  if (document.fonts) document.fonts.load('700 40px "InValue Titulos"').then(() => document.fonts.load('700 40px Comfortaa')).then(() => Promise.all(['600 40px Fraunces', 'italic 500 40px Fraunces', '700 40px "Open Sans"', '400 40px "Open Sans"'].map((f) => document.fonts.load(f)))).then(() => redrawTextures()).catch(() => {});

  // ---------- QA / depuración ----------
  Object.assign(window, { __topics: topics, __sims: SIMS, __nav: nav, __D: D, __fx: fx, __M: M, __stops: stops, __go: go, __world: world, __valu: valu, __slideStart: slideStart, __sets: sets });
  Object.defineProperty(window, '__idx', { get: () => idx, configurable: true });
  if (renderMode && params.has('t')) { M.time(+params.get('t'), true); }
  const m = location.hash.match(/#p(\d+)/);
  go(m ? +m[1] : 0, true);
  if (!m && !renderMode) { M.time(0); go(0); }
}
