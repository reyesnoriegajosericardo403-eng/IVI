// Bloque A del M6: apertura (portada, el portafolio traduce metas, selector de temas, la ruta), capítulo 1 «¿Qué quiero
// lograr?» (destino, tres coordenadas + simulador, plazos, varias metas) y capítulo 2 «Mi perfil» (qué es, capacidad y
// tolerancia, los tres perfiles, el perfil cambia).
import { ml, icon, fmt } from '../ui.js';
import { OPTS, SLIDES } from '../content.js';
import { PAL, useSets, cam, setS, ccard, showCard, CHCOL } from './common.js';
import { topics } from '../topics.js';
import { fx, frac, showFx, showRow, showNote, tileHTML } from './parts.js';
import { simSlide } from './simslide.js';
import { scene, beats, money, pc, src, chainHTML, showChain, citeHTML, stackHTML, showStack, roseSVG, partsKick, grow } from './m6.js';
import { SEA_CAM } from '../world/sea.js';
import { CT_CAM, portXZ } from '../world/carta.js';
import { flagSVG } from '../flags.js';
import { CHAPTERS, PARTS } from '../content.js';

const SEA0 = { wave: 0.25, sail: 1, heel: 0, bx: 0, bz: 0, byaw: 0, speed: 0.4, port: 0, portZ: 0, beam: 1, buoys: 0, fleet: 0, trio: 0, gulls: 1, lamp: 0, boat: 1, lhouse: 1, chan: 0, l_port: 0, l_lh: 0, l_bandR: 0, l_bandG: 0, l_lane: 0, l_trio0: 0, l_trio1: 0, l_trio2: 0 };
export const seaSet = (ctx, t, p = {}) => ctx.M.set(ctx.sets.sea.S, { ...SEA0, ...p }, t);
const show = (ctx, el, t, o) => ctx.show(el, t, o);

// ---------- a01 · Portada ----------
const a01 = {
  build(ctx, t) {
    const { M } = ctx;
    const el = ctx.scene('a01', 'cover m6');
    el.innerHTML = `<div class="scrim"></div><div class="brand">In<i>V</i>alue</div>
      <h1 class="t-display">${ml(['Portafolio', 'de inversión'])}</h1><div class="sub">${ml('Módulo 6 · La travesía del portafolio')}</div>
      <div class="mod"><span class="chip">${icon('target', 22)} Metas y perfil</span><span class="chip">${icon('compass', 22)} Estrategias con evidencia</span><span class="chip">${icon('anchor', 22)} Rebalanceo</span></div>`;
    ctx.palette(t, PAL.n0, 0.1);
    ctx.themeAt(t, 'dark'); ctx.nightAt(t, true);
    ctx.fxTo(t, { bokeh: 0.5, dust: 0.25 }, 0.1);
    ctx.enter(el, t, 0.01);
    const s = ctx.sets.sea;
    seaSet(ctx, t, { night: 1, nightHue: 0, sail: 0.05, lamp: 1, beam: 1, gulls: 0, wave: 0.32, speed: 0.25, byaw: 12 });
    cam(ctx, 'sea', t, { ...SEA_CAM.coverIn, shift: 260 }, 0.01);
    useSets(ctx, t, ['sea'], 0.6);
    cam(ctx, 'sea', t + 0.2, { ...SEA_CAM.cover, shift: 300 }, 4.2, 'inout');
    M.fromTo(el.querySelector('.scrim'), { opacity: 0 }, { opacity: 1, duration: 1.6, ease: 'inout', immediateRender: false }, t + 1.2);
    ctx.show(el.querySelector('.brand'), t + 1.6, { y: -30 });
    const tt = ctx.reveal(el.querySelector('h1'), t + 1.9, { d: 1.2 });
    ctx.reveal(el.querySelector('.sub'), t + 2.5);
    ctx.show([...el.querySelectorAll('.mod .chip')], t + 2.8, { y: 16, st: 0.15 });
    ctx.valu.set(t, { x: 1590, y: 1010, h: 320, yaw: -18, on: 0, skipper: 0, tie: 0, phones: 0, hoodie: 0, lupa: 0, chef: 0, apron: 0, follow: 1, lookX: 0, lookY: 0, sit: 0 }, 0.01);
    ctx.valu.set(t + 2.6, { on: 1 }, 0.9, 'back.out(1.4)');
    ctx.valu.act(t + 3.2, 'nod', 1.0);
    ctx.sfx(t + 2.6, 'pop');
    t = ctx.stop(Math.max(tt, t + 4.3));
    ctx.valu.act(t + 0.2, 'spin', 0.9);
    ctx.valu.set(t + 0.8, { skipper: 1 }, 0.6, 'back.out(1.6)');
    ctx.sfx(t + 0.8, 'boing');
    M.to(s.S, { sail: 1, duration: 2.2, ease: 'inout' }, t + 1.0);
    M.to(s.S, { speed: 0.7, duration: 2 }, t + 1.4);
    cam(ctx, 'sea', t + 0.6, { ...SEA_CAM.cover, az: -22, dist: 22, shift: 300 }, 3.0, 'inout');
    ctx.valu.say(t + 2.0, '¡Gorra de capitán! Hoy armamos el portafolio como una <em>travesía</em>: destino, barco, ruta y rumbo.', { side: 'top', w: 500, dx: -80 });
    return ctx.stop(t + 3.8);
  },
};

// ---------- a02 · Un portafolio traduce metas en decisiones ----------
const a02 = {
  build(ctx, t, S) {
    const html = ccard({ cls: 'm6-a2a', h: 'No es una lista de compras', ic: 'compass', p: 'Es la traducción de tus <b>metas de vida</b> en decisiones de <b>cuánto dinero</b> pones en cada tipo de inversión.', style: 'left:96px;top:300px;width:780px' }) +
      `<div class="card glass cc m6-a2b" style="left:96px;top:522px;width:780px;--cc:#1695A8"><div class="hd"><span class="ic">${icon('flag', 34, 1.8)}</span><h4>El orden de la CONDUSEF</h4></div>
        <div class="m6-steps">${[['target', 'Meta clara'], ['wallet', 'Presupuesto'], ['user', 'Perfil de riesgo'], ['grid', 'Instrumentos']].map(([ic, k], i) => `<span class="m6-st ${i === 3 ? 'last' : ''}"><b>${i + 1}</b>${icon(ic, 26, 2)}<span>${k}</span></span>`).join('')}</div></div>
      <div class="card glass cc m6-marina" style="left:96px;top:764px;width:780px;--cc:#E0892B"><span class="m6-av">M</span><div><h4>Marina · 32 años <small>inversionista ficticia</small></h4>
        <div class="m6-goals"><span>${icon('shield', 24, 2)} Fondo de emergencia</span><span>${icon('home', 24, 2)} Enganche · 5 años</span><span>${icon('sun', 24, 2)} Retiro · 30 años</span></div></div></div>`;
    const { el, tt, q, qa } = scene(ctx, t, S, { kick: 'Apertura · el punto de partida', pal: 'sky', sets: ['sea'], html, camFrom: { ...SEA_CAM.wide, shift: 380 } });
    seaSet(ctx, t, { port: 1, wave: 0.2 });
    cam(ctx, 'sea', t + 0.3, { ...SEA_CAM.boat, az: -30, dist: 24, shift: 420 }, 3.2, 'inout');
    return beats(ctx, t, tt, [
      (t) => showCard(ctx, q('.m6-a2a'), t + 1.0),
      (t) => { const c = q('.m6-a2b'); ctx.show(c, t, { y: 26 }); ctx.show(c.querySelectorAll('.m6-st'), t + 0.3, { x: -16, y: 0, st: 0.3, d: 0.5 }); ctx.valu.act(t + 0.8, 'point', 1.0); return t + 1.8; },
      (t) => { const c = q('.m6-marina'); ctx.show(c, t, { y: 26 }); ctx.show(c.querySelectorAll('.m6-goals span'), t + 0.4, { y: 12, st: 0.2, d: 0.5 }); ctx.M.to(ctx.sets.sea.S, { l_port: 1, duration: 0.6 }, t + 0.6); ctx.valu.act(t + 0.6, 'wave', 1.4); return t + 1.6; },
    ]);
  },
};

// ---------- a03 · Selector de temas ----------
const CORE = ['¿Qué quiero lograr?', 'Mi perfil de inversionista', 'Datos del portafolio', 'Portafolio profesional', 'Pasiva vs. activa', 'Diversificación', 'Asset allocation', 'DCA', 'Rebalanceo'];
function pickerHTML() {
  return `<div class="picker" data-hot>
    <div class="pk-core glass-dark"><h5>${icon('anchor', 24, 2.2)} Los 9 puertos de hoy</h5><ul>${CORE.map((c, i) => `<li class="m6-pkl">${flagSVG('ABCDEFGHI'[i], 30, 21)}<span>${c}</span></li>`).join('')}</ul></div>
    <div class="pk-opts"><h5>Temas complementarios <small>tócalos para prenderlos o apagarlos</small></h5>
      <div class="pk-grid">${OPTS.map((o) => `<button class="pk" data-opt="${o.k}" style="--cc:${CHCOL[o.ch]}"><span class="pki">${icon(o.ic, 34, 1.8)}</span><b>${o.name}</b><small>${o.sub}</small><i class="sw"></i></button>`).join('')}</div>
      <div class="pk-dyn"><span class="pkf">${icon('users', 20, 2)} Dinámica de participación: <b>por definir</b></span><span class="pkx">R ruleta · M marcador · T temporizador · $15 por participación</span></div>
      <div class="pk-acts"><button class="sp" data-all="1">${icon('check', 20, 2.2)}<span>Prender todos</span></button><button class="sp ghost" data-all="0">${icon('x', 20, 2.2)}<span>Sólo el temario</span></button><span class="pk-n"></span></div>
    </div></div>`;
}
export function wirePicker(root) {
  const P = root.querySelector('.picker'); if (!P) return;
  const sync = () => {
    P.querySelectorAll('[data-opt]').forEach((b) => b.classList.toggle('on', topics.isOn(b.dataset.opt)));
    const n = OPTS.filter((o) => topics.isOn(o.k)).length;
    P.querySelector('.pk-n').textContent = `${n} de ${OPTS.length} temas encendidos`;
  };
  P.addEventListener('click', (e) => {
    const b = e.target.closest('[data-opt]'); if (b) { topics.toggle(b.dataset.opt); return; }
    const a = e.target.closest('[data-all]'); if (a) topics.setMany(OPTS.map((o) => o.k), a.dataset.all === '1');
  });
  topics.on(sync); sync();
}
const a03 = {
  build(ctx, t, S) {
    const { el, tt } = scene(ctx, t, S, { kick: 'Selector de temas · también desde el botón Índice', pal: 'navy', night: 0, sets: ['sea'], html: pickerHTML(), fx: { bokeh: 0.4, dust: 0.3 }, camFrom: { ...SEA_CAM.wide, el: 5 } });
    seaSet(ctx, t, { lamp: 1, gulls: 0 });
    wirePicker(el);
    const P = el.querySelector('.picker');
    ctx.show(P.querySelector('.pk-core'), t + 0.9, { x: -30, y: 0 });
    ctx.show([...P.querySelectorAll('.pk-opts > h5, .pk, .pk-dyn, .pk-acts')], t + 1.1, { y: 24, st: 0.06, d: 0.5 });
    ctx.valu.act(t + 2.0, 'point', 1.2);
    return ctx.stop(Math.max(tt, t + 2.6));
  },
};

// ---------- a04 · La ruta de la travesía (carta) ----------
const BLK = [
  { h: 'Bloque I · Planear la travesía', p: 'Qué quiero lograr · mi perfil · los datos del portafolio · lo que vigila un profesional', col: '#1695A8', ports: [1, 4], cam: { tx: -2.9, tz: -0.9 } },
  { h: 'Bloque II · Elegir el rumbo', p: 'Pasiva contra activa · diversificación · asset allocation · DCA', col: '#D7263D', ports: [5, 8], cam: { tx: 2.6, tz: 1.0 } },
  { h: 'Bloque III · Mantener el rumbo', p: 'Rebalanceo: el tema que se agregó a la investigación', col: '#2E9E5B', ports: [9, 10], cam: { tx: 6.0, tz: -3.0 } },
];
const a04 = {
  build(ctx, t, S) {
    const html = `<div class="card glass cc m6-route" style="left:96px;top:300px;width:620px;--cc:#C9A227"><div class="hd"><span class="ic">${icon('compass', 34, 1.8)}</span><h4>9 puertos · 3 bloques</h4></div>
      <p>El mismo orden del documento del módulo. Cada tema viene en <b>3 o 4 partes</b>.</p>
      ${BLK.map((b, i) => `<div class="m6-blk" data-b="${i}" style="--bc:${b.col}"><b>${b.h}</b><small>${b.p}</small></div>`).join('')}
      <div class="m6-pkdemo">${'<i class="done"></i><i class="on"></i><i></i><i></i>'}<span>Arriba siempre verás «Parte n de N»</span></div></div>`;
    const { el, tt, q, qa } = scene(ctx, t, S, { kick: 'Apertura · la carta de navegación', pal: 'chart', sets: ['carta'], html, camFrom: { ...CT_CAM.over, dist: 30, shift: 300 } });
    const C = ctx.sets.carta, M = ctx.M;
    M.set(C.S, { route: 0, pins: 0, lbl: 0, lbl0: 0, one: -1, oneA: 0, hot: 0, token: 1, prog: 0, follow: 0, book: 1 }, t);
    cam(ctx, 'carta', t + 0.3, { ...CT_CAM.over, dist: 27, shift: 330, tx: 0.4 }, 2.6, 'inout');
    M.to(C.S, { route: 1, duration: 3.0, ease: 'inout' }, t + 0.8);
    M.to(C.S, { pins: 10, duration: 2.4, ease: 'none' }, t + 1.2);
    const blk = qa('.m6-blk');
    return beats(ctx, t, tt, [
      (t) => { const c = q('.m6-route'); ctx.show(c, t + 0.9, { y: 24 }); ctx.dim(blk, t + 0.9, 0.35, 0.01); return t + 3.6; },
      ...BLK.map((b, i) => (t) => {
        const [a, z] = b.ports;
        M.set(C.S, { lbl0: a }, t);
        M.fromTo(C.S, { lbl: a }, { lbl: z + 1, duration: 1.2, ease: 'none', immediateRender: false }, t + 0.8);
        cam(ctx, 'carta', t, { ...CT_CAM.over, el: 58, dist: 12.5, shift: 330, ...b.cam }, 1.8, 'inout');
        M.to(blk[i], { opacity: 1, duration: 0.5 }, t + 0.2);
        if (i) M.to(blk[i - 1], { opacity: 0.45, duration: 0.5 }, t + 0.2);
        if (i === 2) ctx.show(q('.m6-pkdemo'), t + 1.2, { y: 12 });
        M.to(C.S, { prog: i === 2 ? 10 : a, duration: 1.6, ease: 'inout' }, t + 0.1);
        ctx.valu.act(t + 1, i % 2 ? 'nod' : 'point', 1.0);
        return t + 2.2;
      }),
    ]);
  },
};

// ---------- m02 · La meta es el destino ----------
const m02 = {
  build(ctx, t, S) {
    const html = ccard({ cls: 'm6-m2a', h: 'Ningún capitán zarpa sin destino', ic: 'flag', p: 'Sin destino no hay forma de escoger barco, ruta ni provisiones. Sin meta no se puede escoger <b>horizonte</b>, <b>riesgo</b> ni <b>instrumentos</b>.', style: 'left:96px;top:300px;width:760px' }) +
      chainHTML([['target', 'Meta', '¿para qué es el dinero?'], ['clock', 'Horizonte', '¿cuánto tiempo falta?'], ['wave', 'Riesgo', '¿cuánto oleaje aguanta?']], { cls: 'm6-m2c', style: 'left:96px;top:540px;width:1000px' }) +
      `<div class="m6-pair m6-m2p" style="left:96px;top:760px;width:1000px">${ccard({ h: 'Meta a 30 años', ic: 'sun', p: 'Puede aguantar las caídas de la bolsa: hay tiempo para recuperarse.', cc: '#14325a', cls: 'm6-half' })}${ccard({ h: 'Meta a 3 años', ic: 'shield', p: 'Necesita aguas tranquilas: instrumentos líquidos y estables.', cc: '#1695A8', cls: 'm6-half' })}</div>` +
      `<div class="card glass cc m6-ips" style="left:1150px;top:300px;width:540px;--cc:#C9A227"><div class="m6-ipsh">${icon('doc', 30, 1.8)}<b>Política de Inversión</b><small>la carta de navegación por escrito</small></div>
        <h5>Objetivos</h5><ul><li>Rendimiento</li><li>Riesgo</li></ul><h5>Restricciones</h5><ul><li>Horizonte</li><li>Liquidez</li><li>Impuestos</li><li>Legales y regulatorias</li><li>Circunstancias de cada quien</li></ul>${src('CFA Institute · Elements of an Investment Policy Statement for Individual Investors')}</div>`;
    const { el, tt, q, qa } = scene(ctx, t, S, { sets: ['sea'], html, camFrom: { ...SEA_CAM.stern, shift: 300 } });
    seaSet(ctx, t, { port: 1, byaw: 30, speed: 0.6 });
    cam(ctx, 'sea', t + 0.3, { ...SEA_CAM.stern, az: 125, dist: 24, ty: 4, shift: 360 }, 3.0, 'inout');
    ctx.M.to(ctx.sets.sea.S, { l_port: 1, duration: 0.6 }, t + 2.0);
    return beats(ctx, t, tt, [
      (t) => showCard(ctx, q('.m6-m2a'), t + 1.0),
      (t) => { ctx.valu.act(t + 0.6, 'point', 1.0); return showChain(ctx, q('.m6-m2c'), t); },
      (t) => { ctx.M.to(ctx.sets.sea.S, { wave: 0.55, duration: 1.5, ease: 'inout' }, t); ctx.show(qa('.m6-m2p .card'), t, { y: 24, st: 0.3 }); return t + 1.6; },
      (t) => { ctx.M.to(ctx.sets.sea.S, { wave: 0.25, duration: 1.5, ease: 'inout' }, t); const c = q('.m6-ips'); ctx.show(c, t, { x: 30, y: 0 }); ctx.show(c.querySelectorAll('li'), t + 0.4, { x: -10, y: 0, st: 0.1, d: 0.4 }); ctx.valu.act(t + 1, 'nod', 1); return t + 1.8; },
    ]);
  },
};

// ---------- m03 · Las tres coordenadas ----------
const m03 = {
  build(ctx, t, S) {
    const dial = (k, ic, lab, val, cc) => `<div class="card glass cc m6-coord m6-c${k}" style="--cc:${cc}"><span class="m6-cn">${k}</span><span class="m6-ci">${icon(ic, 34, 1.9)}</span><small>${lab}</small><b class="t-display">${val}</b></div>`;
    const html = `<div class="m6-coords">${dial(1, 'target', 'Monto objetivo · cuánto', '<span class="cv1">$0</span>', '#1695A8')}${dial(2, 'calendar', 'Fecha objetivo · cuándo', '<span class="cv2">0</span> años', '#E0892B')}${dial(3, 'coins', 'Aportación · con cuánto al mes', '<span class="cv3q">¿?</span><span class="cv3" style="display:none">$0</span>', '#1E4FA0')}</div>` +
      fx({ k: 'La aportación que llega a la meta', cls: 'm6-m3f', style: 'left:96px;top:540px;width:780px', rows: [`Aportación = ${frac('Meta × r', '(1 + r)<sup>n</sup> − 1')}`, 'r = 7 % ÷ 12 = 0.583 % al mes · n = 5 × 12 = 60 meses', `= ${frac('300,000 × 0.00583', '1.4176 − 1')} ≈ <b class="hot">$4,190</b>`] }) +
      `<div class="card glass cc m6-m3r" style="left:930px;top:540px;width:760px;--cc:#1E4FA0"><h4>De los $300,000…</h4>${stackHTML([{ v: 83.8, c: '#14325a', k: 'Tú pones $251,422' }, { v: 16.2, c: '#1695A8', k: '' }], { cls: 'm6-m3s' })}
        <div class="m6-kv2"><span><i style="background:#14325a"></i>Tú pones · 60 × $4,190</span><b>$251,422</b><span><i style="background:#1695A8"></i>Pone el interés compuesto</span><b>$48,578</b><span><i style="background:#9aa8b4"></i>Sin rendimiento: $300,000 ÷ 60</span><b>$5,000 al mes</b></div></div>` +
      `<div class="card glass cc m6-m3i" style="left:96px;top:826px;width:1200px;--cc:#C9A227"><span class="ic">${icon('thermo', 34, 1.8)}</span><div><h4>Meta en pesos del futuro</h4><p>$300,000 × (1.03)<sup>5</sup> ≈ <b>$347,782</b> · inflación en el objetivo del Banco de México (3 %)</p></div></div>`;
    const { el, tt, q, qa } = scene(ctx, t, S, { paper: true, pal: 'chart', html });
    const ds = qa('.m6-coord');
    return beats(ctx, t, tt, [
      (t) => { ctx.show(ds, t + 0.9, { y: 30, st: 0.2 }); return t + 2.0; },
      (t) => { ctx.M.to(ds[0], { scale: 1.04, duration: 0.3, yoyo: true, repeat: 1 }, t); ctx.count(q('.cv1'), t + 0.2, 0, 300000, 1.4, 0, '$'); ctx.sfx(t + 0.2, 'tick'); return t + 1.8; },
      (t) => { ctx.M.to(ds[1], { scale: 1.04, duration: 0.3, yoyo: true, repeat: 1 }, t); ctx.count(q('.cv2'), t + 0.2, 0, 5, 1.0, 0); ctx.sfx(t + 0.2, 'tick'); return t + 1.6; },
      (t) => { const f = q('.m6-m3f'); const e = showFx(ctx, f, t, 2); ctx.M.fromTo(q('.cv3q'), { opacity: 1 }, { opacity: 0.35, duration: 0.4, yoyo: true, repeat: 3, immediateRender: false }, t + 0.4); ctx.valu.act(t + 0.8, 'think', 1.2); return e; },
      (t) => { const f = q('.m6-m3f'); showRow(ctx, f, 2, t, { hl: 1 }); ctx.M.set(q('.cv3q'), { display: 'none' }, t + 0.3); ctx.M.set(q('.cv3'), { display: 'inline' }, t + 0.3); ctx.count(q('.cv3'), t + 0.3, 0, 4190, 1.2, 0, '$'); const r = q('.m6-m3r'); ctx.show(r, t + 0.6, { y: 24 }); showStack(ctx, r.querySelector('.m6-stack'), t + 1.0); ctx.show(r.querySelectorAll('.m6-kv2 > *'), t + 1.2, { y: 8, st: 0.06, d: 0.4 }); ctx.valu.act(t + 1.4, 'nod', 1); return t + 2.4; },
      (t) => { const c = q('.m6-m3i'); ctx.show(c, t, { y: 24 }); ctx.valu.act(t + 0.6, 'point', 1); return t + 1.4; },
    ]);
  },
};

// ---------- m04 · Simulador: la calculadora de la meta ----------
const payOf = (M, yrs, tasa) => { const n = Math.max(1, Math.round(yrs * 12)), r = tasa / 1200; return r > 0 ? (M * r) / ((1 + r) ** n - 1) : M / n; };
const SIM_META = {
  state0: { monto: 300000, anos: 5, tasa: 7 },
  controls: [
    { k: 'monto', label: 'Meta', min: 50000, max: 3000000, step: 10000, fmt: (v) => money(v), minL: '$50 mil', maxL: '$3 millones' },
    { k: 'anos', label: 'Años', min: 1, max: 40, step: 1, fmt: (v) => Math.round(v) + ' años', minL: '1', maxL: '40' },
    { k: 'tasa', label: 'Rendimiento anual', min: 0, max: 12, step: 0.5, fmt: (v) => pc(v, 1), minL: '0 %', maxL: '12 %' },
  ],
  buttons: [{ label: 'Enganche', ic: 'home', st: { monto: 300000, anos: 5, tasa: 7 } }, { label: 'Retiro', ic: 'sun', st: { monto: 3000000, anos: 30, tasa: 8 } }],
  steps: [null, { anos: 10 }, { monto: 3000000, anos: 30, tasa: 8 }, { tasa: 0 }],
  compute(st) {
    const n = Math.max(1, Math.round(st.anos) * 12), A = payOf(st.monto, Math.round(st.anos), st.tasa), you = A * n;
    return { A, n, you, gain: Math.max(0, st.monto - you), plain: st.monto / n, r: st.tasa / 1200 };
  },
  render(box, v, st) {
    box.querySelector('.k1').textContent = money(v.A);
    box.querySelector('.k2').textContent = money(v.you);
    box.querySelector('.k3').textContent = money(v.gain);
    box.querySelector('.k4').textContent = money(v.plain);
    const pY = (100 * v.you) / st.monto; box.querySelector('.m6-sy').style.flex = pY; box.querySelector('.m6-sg').style.flex = 100 - pY;
    box.querySelector('.m6-sy span').textContent = Math.round(pY) + ' % tú'; box.querySelector('.m6-sg span').textContent = Math.round(100 - pY) + ' % rendimiento';
    // gráfica: saldo contra aportado
    const W = 900, H = 330, P = 56, X = (m) => P + (m / v.n) * (W - P - 20), Y = (y) => H - 40 - (y / st.monto) * (H - 70);
    let bal = '', you = '';
    for (let k = 0; k <= 60; k++) { const m = (k / 60) * v.n, b = v.r > 0 ? (v.A * ((1 + v.r) ** m - 1)) / v.r : v.A * m; bal += `${k ? 'L' : 'M'}${X(m).toFixed(1)} ${Y(b).toFixed(1)} `; you += `${k ? 'L' : 'M'}${X(m).toFixed(1)} ${Y(v.A * m).toFixed(1)} `; }
    box.querySelector('.ga').setAttribute('d', bal + `L${X(v.n)} ${Y(0)} L${X(0)} ${Y(0)} Z`);
    box.querySelector('.gb').setAttribute('d', you + `L${X(v.n)} ${Y(0)} L${X(0)} ${Y(0)} Z`);
    box.querySelector('.gl').setAttribute('d', bal);
    box.querySelector('.gx').textContent = Math.round(st.anos) + ' años';
    box.querySelector('.gm').textContent = money(st.monto);
  },
};
const m04 = {
  build(ctx, t, S) {
    const custom = `<div class="card glass m6-simk" style="left:96px;top:300px;width:560px"><small>Aportación mensual</small><b class="k1 t-display">$0</b>
        <div class="m6-stack m6-simst"><i class="m6-sy" style="--bc:#14325a"><span></span></i><i class="m6-sg" style="--bc:#1695A8"><span></span></i></div>
        <dl class="m6-kv3"><dt>Tú pones</dt><dd class="k2"></dd><dt>Pone el rendimiento</dt><dd class="k3"></dd><dt>Sin rendimiento, al mes</dt><dd class="k4"></dd></dl></div>
      <div class="card glass m6-simg" style="left:700px;top:300px;width:990px"><h5>${icon('chart', 24, 2)} El ahorro de la meta mes a mes</h5>
        <svg viewBox="0 0 900 330" width="900" height="330"><path class="ga" fill="rgba(22,149,168,.30)"/><path class="gb" fill="rgba(20,50,90,.55)"/><path class="gl" fill="none" stroke="#1695A8" stroke-width="5"/><line x1="56" x2="880" y1="290" y2="290" class="ax"/><text class="gx" x="880" y="322" text-anchor="end" style="text-anchor:end"></text><text class="gm" x="60" y="22"></text>
        <g class="lg"><rect x="600" y="8" width="18" height="18" fill="#14325a" rx="4"/><text x="626" y="24">aportado</text><rect x="740" y="8" width="18" height="18" fill="#1695A8" rx="4"/><text x="766" y="24">rendimiento</text></g></svg></div>`;
    seaSet(ctx, t, { port: 1, l_port: 0 });
    const sea = ctx.sets.sea;
    const drive = (v, st) => { sea.S.portZ = Math.max(-8, Math.min(60, (Math.round(st.anos) - 5) * 1.6)); };
    return simSlide(ctx, t, S, { ...SIM_META, drive, custom, ctrlNote: 'Fórmula: Meta × r ÷ ((1 + r)ⁿ − 1), con r mensual · ilustrativo, sin comisiones ni impuestos' }, { pal: 'sky', sets: ['sea'], camFrom: { ...SEA_CAM.port, shift: 0 }, kick: partsKick(S), cls: 'm6', intro: (ctx, el, t) => { ctx.show([el.querySelector('.m6-simk'), el.querySelector('.m6-simg')], t + 0.9, { y: 24, st: 0.2 }); cam(ctx, 'sea', t + 0.3, { ...SEA_CAM.port, el: 5, dist: 40 }, 3, 'inout'); } });
  },
};

// ---------- m05 · Corto, mediano y largo plazo ----------
const ZONES = [
  { k: 'Corto plazo', r: 'menos de 2 años', c: '#1695A8', ex: ['Fondo de emergencia', 'Enganche cercano', 'Viaje planeado'], ins: ['Cetes', 'Deuda de corto plazo'], p: 'Muy líquidos y de bajo riesgo.' },
  { k: 'Mediano plazo', r: 'de 2 a 7 años', c: '#E0892B', ex: ['Estudios', 'Iniciar un negocio'], ins: ['Mezcla deuda + renta variable'], p: 'Una mezcla moderada.' },
  { k: 'Largo plazo', r: 'más de 7 años', c: '#14325a', ex: ['Retiro', 'Patrimonio familiar'], ins: ['Más renta variable'], p: 'El tiempo diluye la volatilidad de corto plazo.' },
];
const m05 = {
  build(ctx, t, S) {
    const html = `<div class="m6-ruler" style="left:96px;top:300px;width:1560px"><i class="z0" style="--zc:#1695A8;flex:2"></i><i class="z1" style="--zc:#E0892B;flex:5"></i><i class="z2" style="--zc:#14325a;flex:9"></i>
        <span style="left:0">hoy</span><span style="left:${(2 / 16) * 100}%">2 años</span><span style="left:${(7 / 16) * 100}%">7 años</span><span style="left:100%">30+ años</span></div>
      <div class="m6-zones">${ZONES.map((z, i) => `<div class="card glass cc m6-zone" data-z="${i}" style="--cc:${z.c}"><small>${z.r}</small><h4>${z.k}</h4><p>${z.p}</p><ul>${z.ex.map((e) => `<li>${e}</li>`).join('')}</ul><div class="chips">${z.ins.map((c) => `<span class="chip">${c}</span>`).join('')}</div></div>`).join('')}</div>
      <div class="card glass cc m6-abrigo" style="left:96px;top:826px;width:1240px;--cc:#2E9E5B"><span class="ic">${icon('anchor', 36, 1.8)}</span><div><h4>Antes de todo, el puerto de abrigo</h4><p>Fondo de emergencia de <b>3 a 6 meses</b> de gastos fijos. Si Marina gasta $15,000 al mes: <b>$45,000 a $90,000</b> donde los pueda sacar rápido.</p></div>${src('CONDUSEF')}</div>`;
    const { el, tt, q, qa } = scene(ctx, t, S, { sets: ['sea'], html, camFrom: { ...SEA_CAM.side, shift: 0 } });
    seaSet(ctx, t, { wave: 0.15 });
    cam(ctx, 'sea', t + 0.3, { ...SEA_CAM.wide, el: 6, dist: 40, ty: 6 }, 3, 'inout');
    const zs = qa('.m6-zone'), rl = q('.m6-ruler');
    return beats(ctx, t, tt, [
      (t) => { ctx.show(rl, t + 0.9, { y: 16 }); grow(ctx, rl.querySelectorAll('i'), t + 1.0, { d: 0.7, st: 0.25 }); ctx.show(rl.querySelectorAll('span'), t + 1.4, { y: 8, st: 0.15, d: 0.4 }); return t + 2.4; },
      ...[0, 1, 2].map((i) => (t) => { showCard(ctx, zs[i], t); ctx.M.to(rl.querySelector('.z' + i), { scaleY: 1.6, duration: 0.3, yoyo: true, repeat: 1 }, t); ctx.valu.act(t + 0.5, i === 1 ? 'nod' : 'point', 1); return t + 1.3; }),
      (t) => { showCard(ctx, q('.m6-abrigo'), t); ctx.valu.act(t + 0.6, 'wave', 1.4); return t + 1.4; },
    ]);
  },
};

// ---------- m06 · Varias metas a la vez ----------
const m06 = {
  build(ctx, t, S) {
    const html = ccard({ cls: 'm6-m6a', h: 'Tres metas, tres horizontes', ic: 'target', items: ['<b>Emergencia</b> · ya', '<b>Enganche</b> · 5 años', '<b>Retiro</b> · 30 años'], style: 'left:96px;top:300px;width:600px' }) +
      `<div class="card glass cc m6-split" style="left:96px;top:300px;width:600px;--cc:#1695A8"><h4>Un portafolio, tres compartimentos</h4><div class="m6-boxes"><i style="--bc:#1695A8">Emergencia</i><i style="--bc:#E0892B">Enganche</i><i style="--bc:#14325a">Retiro</i></div><p>Inversión por objetivos <em>(goals-based investing)</em>: una sub-cartera por meta.</p></div>` +
      citeHTML({ cls: 'm6-m6c', yr: '2010', who: 'Das, Markowitz, Scheid y Statman · Journal of Financial and Quantitative Analysis', h: 'Cajitas a propósito', p: 'Thaler estudió la <b>contabilidad mental</b>; usar una cartera por meta puede ser tan eficiente como una sola.', style: 'left:96px;top:620px;width:600px', cc: '#7C5CC4' }) +
      `<div class="card glass cc m6-mix" style="left:96px;top:300px;width:600px;--cc:#14325a"><h4>La mezcla de cada barco <small>ilustrativa</small></h4>${[['Emergencia', 100, 0], ['Enganche', 60, 40], ['Retiro', 20, 80]].map(([k, d, r]) => `<div class="m6-mxr"><b>${k}</b>${stackHTML([{ v: d, c: '#7fb3d8', k: d ? d + ' % deuda' : '' }, { v: r, c: '#D7263D', k: r ? r + ' % RV' : '' }])}</div>`).join('')}</div>`;
    const { el, tt, q, qa } = scene(ctx, t, S, { sets: ['sea'], html, camFrom: { ...SEA_CAM.wide, shift: 300 } });
    seaSet(ctx, t, { boat: 0, trio: 0, wave: 0.22 });
    cam(ctx, 'sea', t + 0.3, { az: -12, el: 9, dist: 30, tx: 1, ty: 3.5, tz: -7, fov: 34, shift: 360 }, 3, 'inout');
    const s = ctx.sets.sea.S;
    return beats(ctx, t, tt, [
      (t) => { ctx.M.to(s, { trio: 1, duration: 1.4, ease: 'back.out(1.2)' }, t + 0.8); ctx.M.to(s, { l_trio0: 1, l_trio1: 1, l_trio2: 1, duration: 0.6, stagger: 0.2 }, t + 1.8); return showCard(ctx, q('.m6-m6a'), t + 1.0); },
      (t) => { ctx.hide(q('.m6-m6a'), t); const c = q('.m6-split'); ctx.show(c, t + 0.2, { y: 24 }); ctx.gsap.set(c.querySelectorAll('.m6-boxes i'), { scaleY: 0 }); ctx.M.fromTo(c.querySelectorAll('.m6-boxes i'), { scaleY: 0 }, { scaleY: 1, duration: 0.6, stagger: 0.2, ease: 'back.out(1.6)', immediateRender: false }, t + 0.6); return t + 1.6; },
      (t) => { ctx.show(q('.m6-m6c'), t, { y: 24 }); ctx.valu.act(t + 0.5, 'think', 1.2); return t + 1.4; },
      (t) => { ctx.hide([q('.m6-split'), q('.m6-m6c')], t); const c = q('.m6-mix'); ctx.show(c, t + 0.3, { y: 24 }); c.querySelectorAll('.m6-stack').forEach((st, i) => showStack(ctx, st, t + 0.6 + i * 0.3)); ctx.valu.act(t + 1, 'nod', 1); return t + 2.2; },
    ]);
  },
};

// ---------- p02 · Qué es el perfil ----------
const PIECES = [['target', 'Objetivos'], ['clock', 'Horizonte'], ['user', 'Edad'], ['briefcase', 'Estabilidad de ingresos'], ['book', 'Conocimientos y experiencia'], ['wave', 'Disposición a pérdidas']];
const p02 = {
  build(ctx, t, S) {
    const html = ccard({ cls: 'm6-p2a', dark: 1, h: 'Qué barco tienes y qué tan bien navegas', ic: 'user', p: 'El perfil describe tu <b>tolerancia al riesgo</b>, tu <b>horizonte</b> y tu <b>experiencia</b>.', style: 'left:96px;top:300px;width:720px' }) +
      `<div class="m6-pieces" style="left:900px;top:300px;width:760px">${PIECES.map(([ic, k], i) => `<div class="m6-pc glass-dark"><span>${icon(ic, 32, 1.9)}</span><b>${k}</b></div>`).join('')}</div>` +
      citeHTML({ cls: 'm6-p2c', yr: '2015', who: 'CNBV · Disposiciones de servicios de inversión (DOF, 9 de enero de 2015)', h: 'Conocer al cliente antes de asesorarlo', p: 'Perfil del cliente (cuestionario) y perfil del producto.', style: 'left:96px;top:530px;width:720px', cc: '#7C5CC4' }) +
      `<div class="card glass-dark cc m6-razon" style="left:900px;top:640px;width:760px;--cc:#7C5CC4"><h4>${icon('scale', 30, 2)} Razonabilidad</h4>
        <div class="m6-rz"><span class="ok">${icon('check', 26, 2.6)} Riesgo del producto ≤ tu perfil</span><span class="no">${icon('x', 26, 2.6)} Producto más riesgoso que tu perfil: no te lo deberían recomendar</span></div><p>Contesta el cuestionario con honestidad, no con la respuesta que suena mejor.</p></div>`;
    const { el, tt, q, qa } = scene(ctx, t, S, { sets: ['sea'], html, camFrom: { ...SEA_CAM.wide, az: 10, shift: 0 } });
    seaSet(ctx, t, { lamp: 1, beam: 1, gulls: 0, wave: 0.3 });
    cam(ctx, 'sea', t + 0.3, { az: 18, el: 6, dist: 34, tx: 10, ty: 5, tz: -14, fov: 34, shift: 0 }, 3, 'inout');
    return beats(ctx, t, tt, [
      (t) => showCard(ctx, q('.m6-p2a'), t + 1.0),
      (t) => { const ps = qa('.m6-pc'); ctx.show(ps, t, { s: 0.7, y: 0, st: 0.15, d: 0.5, ease: 'back.out(1.8)' }); ctx.sfx(t + 0.3, 'tick'); ctx.valu.act(t + 0.8, 'point', 1); return t + 1.6; },
      (t) => { ctx.show(q('.m6-p2c'), t, { y: 24 }); ctx.M.to(ctx.sets.sea.S, { l_lh: 1, duration: 0.5 }, t + 0.4); return t + 1.3; },
      (t) => { ctx.dim(qa('.m6-pc'), t, 0.4); const c = q('.m6-razon'); ctx.show(c, t, { y: 24 }); ctx.show(c.querySelectorAll('.m6-rz span'), t + 0.4, { x: -14, y: 0, st: 0.3 }); ctx.valu.act(t + 0.9, 'nod', 1); return t + 1.6; },
    ]);
  },
};

// ---------- p03 · Capacidad y tolerancia ----------
const gauge = (k, col, anim) => `<svg class="m6-gauge" viewBox="0 0 240 140" width="240" height="140"><path d="M20 125A100 100 0 0 1 220 125" class="gb"/><path d="M20 125A100 100 0 0 1 220 125" class="gf" stroke="${col}" pathLength="1" style="stroke-dasharray:${k} 1"/><g class="gn" ${anim ? '' : `transform="rotate(${(k * 180 - 90).toFixed(0)} 120 125)"`}><line x1="120" y1="125" x2="120" y2="42"/><circle cx="120" cy="125" r="10"/></g></svg>`;
const p03 = {
  build(ctx, t, S) {
    const html = `<div class="card glass-dark cc m6-cap" style="left:96px;top:300px;width:760px;--cc:#3fb6d6"><small>Objetiva · el barco</small><h4>Capacidad</h4><p>Cuánto riesgo te <b>puedes permitir</b> sin poner en peligro la meta.</p>
        <div class="m6-gw">${gauge(0.8, '#3fb6d6')}<ul><li>${icon('clock', 22, 2)} Horizonte largo</li><li>${icon('briefcase', 22, 2)} Ingresos estables</li><li>${icon('anchor', 22, 2)} Colchón de liquidez</li></ul></div></div>
      <div class="card glass-dark cc m6-tol" style="left:900px;top:300px;width:760px;--cc:#b48cff"><small>Subjetiva · el estómago</small><h4>Tolerancia</h4><p>Cuánta caída <b>aguantas</b> sin tomar decisiones impulsivas.</p>
        <div class="m6-gw">${gauge(0.25, '#b48cff')}<ul><li>${icon('wave', 22, 2)} «¿Vendería si cae 20 %?»</li><li>${icon('alert', 22, 2)} Se marea con poco</li></ul></div></div>
      <div class="card glass-dark cc m6-min" style="left:300px;top:748px;width:1160px;--cc:#FFD27A"><span class="m6-mn t-display">mín( capacidad , tolerancia )</span><p>Si no coinciden, manda <b>la más conservadora</b>: barco fuerte + capitán que se marea = se navega como barco pequeño, para no abandonar la ruta en el peor momento.</p></div>`;
    const { el, tt, q, qa } = scene(ctx, t, S, { sets: ['sea'], html, camFrom: { ...SEA_CAM.boat, shift: 0 } });
    seaSet(ctx, t, { lamp: 1, gulls: 0, wave: 0.5 });
    cam(ctx, 'sea', t + 0.3, { ...SEA_CAM.side, dist: 26, ty: 2, el: 4 }, 3, 'inout');
    return beats(ctx, t, tt, [
      (t) => { ctx.show([q('.m6-cap'), q('.m6-tol')], t + 0.9, { y: 30, st: 0.2, a: 0.35 }); return t + 2; },
      (t) => { const c = q('.m6-cap'); ctx.M.to(c, { opacity: 1, duration: 0.5 }, t); ctx.show(c.querySelectorAll('li'), t + 0.3, { x: -12, y: 0, st: 0.2 }); ctx.valu.act(t + 0.6, 'point', 1); return t + 1.4; },
      (t) => { const c = q('.m6-tol'); ctx.M.to(c, { opacity: 1, duration: 0.5 }, t); ctx.show(c.querySelectorAll('li'), t + 0.3, { x: -12, y: 0, st: 0.2 }); ctx.M.to(ctx.sets.sea.S, { wave: 0.8, duration: 1.4, ease: 'inout' }, t); ctx.valu.act(t + 0.6, 'dizzy', 2.0); return t + 1.6; },
      (t) => { ctx.M.to(ctx.sets.sea.S, { wave: 0.3, duration: 1.4, ease: 'inout' }, t); ctx.dim(q('.m6-cap'), t, 0.55); showCard(ctx, q('.m6-min'), t + 0.2); ctx.valu.act(t + 0.8, 'nod', 1); return t + 1.6; },
    ]);
  },
};

// ---------- p04 · Los tres perfiles ----------
const PROF = [
  ['Conservador', '#3fb6d6', 0.18, 'Cuida el capital antes que el rendimiento', 'Corto a mediano', ['Cetes', 'Deuda gubernamental', 'Pagarés bancarios']],
  ['Moderado', '#FFD27A', 0.5, 'Algo de volatilidad a cambio de más rendimiento esperado', 'Mediano a largo', ['Deuda + renta variable', 'Indexados balanceados']],
  ['Agresivo', '#ff7a8a', 0.85, 'Prioriza el crecimiento; aguanta caídas temporales importantes', 'Largo', ['Renta variable', 'ETF sectoriales', 'Emergentes']],
];
const p04 = {
  build(ctx, t, S) {
    const html = `<div class="m6-profs">${PROF.map(([k, c, g, p, hz, ins]) => `<div class="card glass-dark cc m6-prof" style="--cc:${c}"><div class="m6-pg">${gauge(g, c, 1)}</div><h4 class="t-display">${k}</h4><p>${p}</p><dl><dt>Horizonte</dt><dd>${hz}</dd></dl><div class="chips">${ins.map((x) => `<span class="chip">${x}</span>`).join('')}</div></div>`).join('')}</div>
      <div class="card glass-dark cc m6-loss" style="left:96px;top:796px;width:1300px;--cc:#ff7a8a"><svg viewBox="0 0 260 150" width="260" height="150" class="m6-vf"><line x1="10" x2="250" y1="75" y2="75" class="ax"/><line x1="130" x2="130" y1="8" y2="142" class="ax"/><path pathLength="1" class="vf" d="M14 146 C60 140 110 118 130 75 C150 50 200 34 250 28"/><text x="200" y="22">ganancia</text><text x="18" y="132">pérdida</text></svg>
        <div><h4>Perder duele el doble</h4><p>Una pérdida pesa más o menos <b>dos veces</b> lo que alegra una ganancia del mismo tamaño. Un conservador con todo en bolsa probablemente venda en pánico y vuelva real una caída temporal.</p>${src('Kahneman y Tversky (1979, 1992)')}</div></div>`;
    const { el, tt, q, qa } = scene(ctx, t, S, { sets: ['sea'], html, camFrom: { ...SEA_CAM.wide } });
    seaSet(ctx, t, { lamp: 1, gulls: 0, wave: 0.3, trio: 1, boat: 0 });
    cam(ctx, 'sea', t + 0.3, { az: -12, el: 12, dist: 34, tx: 1, ty: 2, tz: -7, fov: 34 }, 3, 'inout');
    const ps = qa('.m6-prof');
    ps.forEach((p) => ctx.gsap.set(p.querySelector('.gn'), { rotation: -90, svgOrigin: '120 125' }));
    return beats(ctx, t, tt, [
      (t) => { ctx.valu.act(t + 1, 'point', 1); return t + 1.6; },
      ...[0, 1, 2].map((i) => (t) => { showCard(ctx, ps[i], t); ctx.M.fromTo(ps[i].querySelector('.gn'), { rotation: -90 }, { rotation: PROF[i][2] * 180 - 90, duration: 1.2, ease: 'back.out(1.4)', immediateRender: false, svgOrigin: '120 125' }, t + 0.3); return t + 1.4; }),
      (t) => { const c = q('.m6-loss'); ctx.show(c, t, { y: 24 }); const v = c.querySelector('.vf'); v.style.strokeDasharray = '1 1'; ctx.M.fromTo(v, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.4, ease: 'inout', immediateRender: false }, t + 0.3); ctx.valu.act(t + 0.8, 'think', 1.2); return t + 1.8; },
    ]);
  },
};

// ---------- p05 · El perfil cambia ----------
const p05 = {
  build(ctx, t, S) {
    const html = ccard({ cls: 'm6-p5a', dark: 1, h: 'El perfil no es un tatuaje', ic: 'swap', p: 'Revísalo cuando cambien tu edad, tus ingresos, tu familia o tu experiencia.', src: 'CONDUSEF', style: 'left:96px;top:300px;width:700px' }) +
      `<div class="card glass-dark cc m6-quiz" style="left:96px;top:520px;width:700px;--cc:#b48cff"><small>Pregunta de cuestionario</small><h4>Tu cartera cae 20 %. ¿Qué haces?</h4><ol>${['Vendo todo', 'Vendo una parte', 'No hago nada', 'Compro más'].map((x, i) => `<li><b>${'ABCD'[i]}</b>${x}<i>${'●'.repeat(i + 1)}</i></li>`).join('')}</ol><p>Cada respuesta suma puntos; contestarlo cada año muestra con números si tu perfil cambió.</p></div>` +
      `<div class="m6-events" style="left:860px;top:300px;width:800px">${[['baby', 'Un hijo'], ['briefcase', 'Cambio de trabajo'], ['gift', 'Una herencia'], ['flag', 'Se acerca la fecha de tu meta']].map(([ic, k]) => `<div class="m6-ev glass-dark">${icon(ic, 32, 1.9)}<b>${k}</b></div>`).join('')}</div>` +
      `<div class="card glass-dark cc m6-glide" style="left:860px;top:560px;width:800px;--cc:#FFD27A"><h4>El enganche de Marina <small>ilustrativo</small></h4>
        <svg viewBox="0 0 740 250" width="740" height="250"><line class="ax" x1="60" x2="720" y1="210" y2="210"/><text class="yt" x="50" y="60">40 %</text><text class="yt" x="50" y="212">0 %</text>
        <path class="gp" pathLength="1" d="M60 58 L300 58 L420 120 L560 168 L720 200"/><circle cx="60" cy="58" r="9"/><circle cx="720" cy="200" r="9"/>
        <text class="xt" x="60" y="240">faltan 5 años</text><text class="xt" x="420" y="240">faltan 2</text><text class="xt" x="700" y="240" style="text-anchor:end">la fecha</text>
        <text class="lb" x="80" y="40">moderado · 40 % en renta variable</text><text class="lb" x="460" y="150">→ conservador</text></svg></div>`;
    const { el, tt, q, qa } = scene(ctx, t, S, { sets: ['sea'], html, camFrom: { ...SEA_CAM.stern } });
    seaSet(ctx, t, { lamp: 1, gulls: 0, wave: 0.28, port: 1 });
    cam(ctx, 'sea', t + 0.3, { ...SEA_CAM.port, el: 6 }, 3, 'inout');
    return beats(ctx, t, tt, [
      (t) => showCard(ctx, q('.m6-p5a'), t + 1.0),
      (t) => { const c = q('.m6-quiz'); ctx.show(c, t, { y: 24 }); ctx.show(c.querySelectorAll('li'), t + 0.3, { x: -12, y: 0, st: 0.15 }); ctx.valu.act(t + 0.6, 'think', 1.2); return t + 1.6; },
      (t) => { ctx.show(qa('.m6-ev'), t, { y: 20, st: 0.2, s: 0.9 }); ctx.sfx(t + 0.2, 'tick'); return t + 1.4; },
      (t) => { const c = q('.m6-glide'); ctx.show(c, t, { y: 24 }); const p = c.querySelector('.gp'); p.style.strokeDasharray = '1 1'; ctx.M.fromTo(p, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.6, ease: 'inout', immediateRender: false }, t + 0.3); ctx.valu.act(t + 1, 'nod', 1); return t + 2; },
    ]);
  },
};

export default { a01, a02, a03, a04, m02, m03, m04, m05, m06, p02, p03, p04, p05 };
