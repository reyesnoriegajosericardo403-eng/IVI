// Bloque A del M5 · Parte 3: apertura (portada, qué-cuánto-cuándo, selector de temas, no predice) y capítulo 1
// «Leer la gráfica» (anatomía de la vela, velas contra línea, Heikin-Ashi y Renko, tendencias, Dow, temporalidades,
// multitemporalidad, soportes y resistencias, volumen, OBV, VWAP, sesgos y la plataforma completa).
import { ml, icon, fmt } from '../ui.js';
import { OPTS } from '../content.js';
import { PAL, useSets, cam, setS, ccard, showCard, open, chapterCover, lbOff, CHCOL, pfTheme } from './common.js';
import { topics } from '../topics.js';
import { TV, nf, range, growCandles, growBars, toPlatform, ohlcLeg, indLeg } from './chart.js';
import { drawIn } from './viz.js';
import { stepper, stepOn, fx, frac, showFx, showRow, showNote, pfBox, chartBox, tileHTML } from './parts.js';
import { TRIGAL, SERIES, DAY, Q15, IDX, dateOf, slice } from '../data.js';
import { obv, vwap, heikin, renko, aggregate } from '../ta.js';
import { CN_CAM } from '../world/candles.js';
import { DK_CAM } from '../world/desk.js';

const CN0 = { grow: 1, sup: 0, res: 0, flip: 0, ball: 0, vol: 0, hot: 0, l_sup: 0, l_res: 0, l_flip: 0, l_vol: 0, l_brk: 0 };
const f2 = (v) => nf(v, 2);

// ---------- s01 · Portada ----------
const s01 = {
  build(ctx, t) {
    const { M } = ctx;
    const el = ctx.scene('s01', 'cover');
    el.innerHTML = `<div class="scrim"></div><div class="brand">In<i>V</i>alue</div>
      <h1 class="t-display">${ml(['Análisis', 'técnico'])}</h1><div class="sub">${ml('Módulo 5 · Parte 3 de 3')}</div>
      <div class="mod"><span class="chip">${icon('candle', 22)} Trigal: el momento de entrar</span><span class="chip">${icon('spark', 22)} De la ecuación a la pantalla</span><span class="chip">${icon('lever', 22)} Simuladores en vivo</span></div>`;
    ctx.palette(t, PAL.n2, 0.1);
    ctx.themeAt(t, 'dark'); ctx.nightAt(t, true);
    ctx.fxTo(t, { dust: 0.5, bokeh: 0.55 }, 0.1);
    ctx.enter(el, t, 0.01);
    const c = ctx.sets.candles;
    M.set(c.S, { ...CN0, grow: 0, night: 1, nightHue: 2 }, t);
    cam(ctx, 'candles', t, CN_CAM.coverIn, 0.01);
    useSets(ctx, t, ['candles'], 0.6);
    M.to(c.S, { grow: 1, duration: 3.4, ease: 'none' }, t + 0.2);
    M.to(c.S, { vol: 1, duration: 2.2, ease: 'none' }, t + 1.4);
    cam(ctx, 'candles', t + 0.2, CN_CAM.cover, 3.8, 'inout');
    M.fromTo(el.querySelector('.scrim'), { opacity: 0 }, { opacity: 1, duration: 1.6, ease: 'inout', immediateRender: false }, t + 1.2);
    ctx.show(el.querySelector('.brand'), t + 1.6, { y: -30 });
    const tt = ctx.reveal(el.querySelector('h1'), t + 1.9, { d: 1.2 });
    ctx.reveal(el.querySelector('.sub'), t + 2.5);
    ctx.show([...el.querySelectorAll('.mod .chip')], t + 2.8, { y: 16, st: 0.15 });
    ctx.valu.set(t, { x: 1560, y: 1000, h: 330, yaw: -18, on: 0, tie: 0, phones: 0, hoodie: 0, lupa: 0, chef: 0, apron: 0, follow: 1, lookX: 0, lookY: 0, sit: 0 }, 0.01);
    ctx.valu.set(t + 2.6, { on: 1 }, 0.9, 'back.out(1.4)');
    ctx.valu.act(t + 3.2, 'nod', 1.0);
    ctx.sfx(t + 2.6, 'pop');
    t = ctx.stop(Math.max(tt, t + 4.3));
    ctx.valu.act(t + 0.2, 'spin', 0.9);
    ctx.valu.set(t + 0.7, { tie: 1 }, 0.6, 'back.out(1.6)');
    ctx.sfx(t + 0.7, 'boing');
    ctx.valu.set(t + 1.3, { phones: 1 }, 0.6, 'back.out(1.6)');
    ctx.sfx(t + 1.3, 'pop');
    M.to(c.S, { sup: 1, res: 1, duration: 1.2, ease: 'inout' }, t + 0.4);
    cam(ctx, 'candles', t + 0.4, { ...CN_CAM.cover, az: -8, dist: 48 }, 2.6, 'inout');
    ctx.valu.say(t + 2.0, '¡Audífonos de analista técnico! Hoy seguimos a <em>Trigal</em> para decidir <em>cuándo</em> comprar.', { side: 'top', w: 480, dx: -60 });
    return ctx.stop(t + 3.6);
  },
};

// ---------- s02 · Qué, cuánto y cuándo ----------
const PARTS = [['1', 'Análisis macroeconómico', '¿Qué está pasando?', 'Ciclo, PIB, inflación, tasas y eventos', 'globe', '#3FA9F5'], ['2', 'Análisis fundamental', '¿Cuánto vale?', 'Negocio, razones, gobierno y valuación', 'search', '#D9A441'], ['3', 'Análisis técnico', '¿Cuándo entrar o salir?', 'Gráficas, indicadores, velas y riesgo', 'candle', '#20A070']];
const s02 = {
  build(ctx, t) {
    const html = `<div class="m5map">${PARTS.map(([n, a, b, c, ic, col], i) => `<div class="mp glass-dark ${i === 2 ? 'today' : 'done'}" style="--cc:${col}"><span class="mpn">${n}</span><span class="mpi">${icon(ic, 46, 1.7)}</span><b>${a}</b><em>${b}</em><small>${c}</small>${i === 2 ? '<span class="mpt">Hoy</span>' : `<span class="mpt ok">${icon('check', 18, 2.6)} Vista</span>`}</div>`).join('')}</div>
      <div class="trig glass-dark"><div class="tg-hd"><span class="tg-ic">${icon('bread', 40, 1.8)}</span><div><b class="t-display">Trigal</b><small>Harinera ficticia · le vende la harina a La Espiga</small></div></div>
        <ul><li class="ok">${icon('check', 24, 2.6)} El entorno la favorece <em>macro</em></li><li class="ok">${icon('check', 24, 2.6)} Su valor supera su precio <em>fundamental</em></li><li class="q">${icon('clock', 24, 2.2)} ¿Cuándo la compramos? <em>técnico</em></li></ul></div>
      <div class="meth glass-dark"><h5>${icon('alert', 26, 2)} Se aprende rápido a usar… y a usar mal</h5><p>Por eso hoy cada herramienta se cuenta en tres tiempos:</p><div class="m3">${stepper(-1)}</div></div>`;
    const { el, tt, q, qa } = open(ctx, t, { id: 's02', title: 'Qué, cuánto y cuándo', kick: 'Módulo 5 · Análisis de inversiones', pal: 'navy', sets: [], html, curtain: '#04111b' });
    const mp = qa('.mp');
    ctx.show(mp, t + 1.0, { y: 40, st: 0.18, s: 0.95 });
    ctx.M.to(mp[2], { scale: 1.04, duration: 0.6, ease: 'back.out(2)' }, t + 2.0);
    ctx.valu.act(t + 1.8, 'nod', 1.0);
    t = ctx.stop(Math.max(tt, t + 2.7));
    ctx.dim(mp, t, 0.5);
    const tg = q('.trig');
    ctx.show(tg, t + 0.2, { y: 30 });
    ctx.show([...tg.querySelectorAll('li')], t + 0.6, { x: -18, y: 0, st: 0.35, d: 0.5 });
    ctx.sfx(t + 0.7, 'tick'); ctx.sfx(t + 1.05, 'tick');
    ctx.valu.act(t + 1.6, 'think', 1.2);
    t = ctx.stop(t + 2.9);
    const me = q('.meth');
    ctx.show(me, t + 0.1, { y: 30 });
    ctx.show([...me.querySelectorAll('.sp3')], t + 0.6, { y: 12, st: 0.3, d: 0.5 });
    ctx.valu.act(t + 1.2, 'point', 1.2);
    return ctx.stop(t + 2.6);
  },
};

// ---------- s03 · Selector de temas ----------
const CORE = ['Leer la gráfica: velas, tendencia y temporalidad', 'Soportes, resistencias y volumen', 'Medias móviles y cruce dorado', 'RSI y divergencias', 'Velas japonesas', 'MACD y Bandas de Bollinger', 'Órdenes y caso aplicado', 'Riesgo/beneficio y tamaño de posición'];
function pickerHTML() {
  return `<div class="picker" data-hot>
    <div class="pk-core glass-dark"><h5>${icon('check', 24, 2.2)} Temario de hoy</h5><ul>${CORE.map((c) => `<li>${c}</li>`).join('')}</ul></div>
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
const s03 = {
  build(ctx, t) {
    const { el, tt } = open(ctx, t, { id: 's03', title: 'Hoy vemos…', kick: 'Selector de temas · también desde el botón Índice', pal: 'navy', sets: [], html: pickerHTML(), fx: { dust: 0.4, bokeh: 0.4 } });
    wirePicker(el);
    const P = el.querySelector('.picker');
    ctx.show(P.querySelector('.pk-core'), t + 0.9, { x: -30, y: 0 });
    ctx.show([...P.querySelectorAll('.pk-opts > h5, .pk, .pk-dyn, .pk-acts')], t + 1.1, { y: 24, st: 0.06, d: 0.5 });
    ctx.valu.act(t + 2.0, 'point', 1.2);
    return ctx.stop(Math.max(tt, t + 2.6));
  },
};

// ---------- s04 · No predice: inclina la probabilidad ----------
const s04 = {
  build(ctx, t) {
    const html = tileHTML('x', 'Nada predice con certeza', 'Ninguna herramienta de hoy sabe qué va a pasar mañana.', { cls: 'pr1', cc: '#F23645', style: 'left:96px;top:300px;width:560px' }) +
      tileHTML('scale', 'Bien combinadas, inclinan la balanza', 'Varias señales que coinciden ponen la probabilidad un poco a tu favor.', { cls: 'pr2', cc: '#089981', style: 'left:96px;top:560px;width:560px' }) +
      `<div class="tilt card glass"><svg viewBox="0 0 760 300" width="760" height="300"><text class="tl0" x="380" y="40">Sin señales</text><text class="tl1" x="380" y="40">Con señales combinadas</text>
        <rect class="tb" x="40" y="80" width="680" height="54" rx="27"/><rect class="tf" x="40" y="80" width="340" height="54" rx="27"/><line class="tmid" x1="380" x2="380" y1="66" y2="148"/>
        <text class="tx" x="60" y="190">en contra</text><text class="tx r" x="700" y="190">a tu favor</text>
        <g class="cards">${[0, 1, 2, 3, 4].map((i) => `<g class="cd1"><g transform="translate(${215 + i * 70} 214) rotate(${(i - 2) * 9})"><rect x="-30" y="-6" width="60" height="84" rx="9"/><text x="0" y="48">${['A', 'K', 'Q', 'J', '10'][i]}</text></g></g>`).join('')}</g></svg></div>` +
      tileHTML('shield', 'El riesgo pesa tanto como la señal', 'Al final veremos cómo decidir cuánto arriesgar y dónde salir.', { cls: 'pr3', cc: '#F7A21B', style: 'left:720px;top:700px;width:760px' });
    const { el, tt, q } = open(ctx, t, { id: 's04', title: 'No predice: inclina la probabilidad', kick: 'Antes de empezar', pal: 'white', sets: ['desk'], html, camFrom: DK_CAM.side });
    cam(ctx, 'desk', t + 0.3, { ...DK_CAM.right, shift: 520 }, 2.6, 'inout');
    showCard(ctx, q('.pr1'), t + 1.0);
    const tl = q('.tilt'), tf = tl.querySelector('.tf');
    ctx.show(tl, t + 1.4, { y: 30 });
    ctx.show(tl.querySelector('.tl0'), t + 1.6, { y: 8 });
    showCard(ctx, q('.pr2'), t + 2.2);
    ctx.hide(tl.querySelector('.tl0'), t + 2.6, 0.3); ctx.show(tl.querySelector('.tl1'), t + 2.8, { y: 8 });
    ctx.M.fromTo(tf, { attr: { width: 340 } }, { attr: { width: 430 }, duration: 1.2, ease: 'back.out(1.6)', immediateRender: false }, t + 2.8);
    ctx.sfx(t + 2.9, 'tick');
    ctx.valu.act(t + 2.4, 'nod', 1.0);
    t = ctx.stop(Math.max(tt, t + 4.2));
    ctx.show([...tl.querySelectorAll('.cards .cd1')], t + 0.1, { y: 40, st: 0.12, d: 0.5 });
    ctx.sfx(t + 0.2, 'whoosh');
    showCard(ctx, q('.pr3'), t + 1.2);
    ctx.valu.act(t + 1.4, 'point', 1.2);
    return ctx.stop(t + 2.6);
  },
};

// ---------- s05 · Capítulo 1 ----------
const s05 = {
  build(ctx, t) {
    const r = chapterCover(ctx, t, { id: 's05', n: 1, title: 'Leer la gráfica', sub: 'Cinco elementos que aparecen en cualquier gráfica de cualquier acción. No piden fórmulas: piden práctica.', pal: 'white', sets: ['candles'], camFrom: { ...CN_CAM.coverIn, ...CN0, grow: 0, vol: 0 }, chips: ['Velas', 'Tendencia', 'Temporalidad', 'Soportes y resistencias', 'Volumen'] });
    setS(ctx, 'candles', r.t0, { ...CN0, grow: 0, vol: 0 }, 0.1);
    ctx.M.to(ctx.sets.candles.S, { grow: 1, duration: 3.0, ease: 'none' }, r.t0 + 0.3);
    ctx.M.to(ctx.sets.candles.S, { vol: 1, duration: 2.0, ease: 'none' }, r.t0 + 1.6);
    cam(ctx, 'candles', r.t0 + 0.3, CN_CAM.cover, 3.6, 'inout');
    t = ctx.stop(Math.max(r.ready, r.t0 + 4.1));
    lbOff(ctx, t);
    return t + 0.8;
  },
};

// ---------- s06 · Anatomía de una vela ----------
const s06 = {
  build(ctx, t) {
    const W = 1500, H = 470, lo = 100.0, hi = 103.7, X = (i) => 80 + (i / 59) * 720, Y = (p) => +(30 + ((hi - p) / (hi - lo)) * (H - 70)).toFixed(1), CXc = 965;
    const d = DAY.c.map((p, i) => (i ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(p)).join(' ');
    const grid = [100.5, 101, 101.5, 102, 102.5, 103, 103.5].map((p) => `<line class="g" x1="70" x2="1400" y1="${Y(p)}" y2="${Y(p)}"/><text class="yt" x="58" y="${Y(p) + 6}">${p.toFixed(1)}</text>`).join('');
    const pts = [['o', 0, DAY.o, 'Apertura', 'Open', '#2962FF', -1], ['h', DAY.iH, DAY.h, 'Máximo', 'High', '#089981', -1], ['l', DAY.iL, DAY.l, 'Mínimo', 'Low', '#F23645', 1], ['c', 59, DAY.cl, 'Cierre', 'Close', '#7E57C2', 1]];
    const dots = pts.map(([k, i, p, es, en, col, s]) => `<g class="pdot p-${k}"><circle cx="${X(i)}" cy="${Y(p)}" r="11" fill="${col}"/><text x="${k === 'o' ? X(i) - 14 : X(i)}" y="${Y(p) + s * 30 + (s > 0 ? 10 : 0)}" fill="${col}"${k === 'o' ? ' text-anchor="start"' : ''}>${es} · ${f2(p)}</text></g>`).join('');
    const guides = pts.map(([k, i, p, , , col]) => `<line class="guide gd-${k}" x1="${X(i) + 14}" x2="${CXc - 40}" y1="${Y(p)}" y2="${Y(p)}" stroke="${col}"/>`).join('');
    const yb = Y(DAY.cl), yo = Y(DAY.o);
    const candle = `<g class="big"><line class="wk" x1="${CXc}" x2="${CXc}" y1="${Y(DAY.h)}" y2="${Y(DAY.l)}"/><rect class="bd" x="${CXc - 46}" y="${yb}" width="92" height="${(yo - yb).toFixed(1)}" rx="6"/></g>
      <g class="ann"><path class="br" d="M${CXc + 70} ${Y(DAY.h)} q14 0 14 14 V${yb - 14} q0 14 -14 14"/><text x="${CXc + 100}" y="${(Y(DAY.h) + yb) / 2 + 8}">mecha superior → máximo</text>
        <path class="br" d="M${CXc + 70} ${yb} q14 0 14 14 V${yo - 14} q0 14 -14 14"/><text x="${CXc + 100}" y="${(yb + yo) / 2 + 8}">cuerpo → apertura a cierre</text>
        <path class="br" d="M${CXc + 70} ${yo} q14 0 14 14 V${Y(DAY.l) - 14} q0 14 -14 14"/><text x="${CXc + 100}" y="${(yo + Y(DAY.l)) / 2 + 8}">mecha inferior → mínimo</text></g>
      <g class="mini"><line x1="1430" x2="1430" y1="${Y(103.0)}" y2="${Y(101.6)}" stroke="#F23645" stroke-width="4"/><rect x="1414" y="${Y(102.8)}" width="32" height="${(Y(101.9) - Y(102.8)).toFixed(1)}" rx="4" fill="#F23645"/><text x="1430" y="${Y(101.6) + 34}">si cierra abajo</text><text x="1430" y="${Y(101.6) + 58}">de donde abrió:</text><text x="1430" y="${Y(101.6) + 82}">roja</text></g>`;
    const html = `<div class="anat card glass"><svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">${grid}<path class="ln-path dayp" pathLength="1" d="${d}"/>${guides}${dots}${candle}</svg></div>` +
      ccard({ cls: 'match', ic: 'flag', h: 'Una vela = el resumen de un partido de un día', p: `Empezó en <b>${f2(DAY.o)}</b>, terminó en <b>${f2(DAY.cl)}</b>, llegó hasta <b>${f2(DAY.h)}</b> y bajó a <b>${f2(DAY.l)}</b>. Cerró arriba de donde abrió: <b style="color:#089981">ganaron los compradores</b>.`, style: 'left:96px;top:806px;width:1440px' });
    const { el, tt, q, qa } = open(ctx, t, { id: 's06', title: 'Anatomía de una vela', kick: 'Elemento 1 · las velas', pal: 'white', sets: [], html });
    const svg = q('.anat svg');
    ctx.show(q('.anat'), t + 0.8, { y: 30 });
    drawIn(ctx, svg, t + 1.2, { sel: '.dayp', d: 2.4 });
    ctx.valu.act(t + 2.2, 'think', 1.2);
    t = ctx.stop(Math.max(tt, t + 4.0));
    ctx.show(qa('.pdot'), t + 0.1, { s: 0.6, y: 0, st: 0.3, d: 0.5 });
    ctx.show(qa('.guide'), t + 1.4, { x: -20, y: 0, st: 0.12, d: 0.5 });
    ctx.sfx(t + 0.2, 'tick');
    t = ctx.stop(t + 2.6);
    ctx.show(q('.big .wk'), t + 0.1, { y: 0, s: 1, d: 0.5 });
    ctx.show(q('.big .bd'), t + 0.4, { y: 0, d: 0.25 });
    ctx.M.fromTo(q('.big .bd'), { scaleY: 0, transformOrigin: '50% 100%', transformBox: 'fill-box' }, { scaleY: 1, duration: 0.8, ease: 'back.out(1.4)', immediateRender: false }, t + 0.4);
    ctx.dim(qa('.guide'), t + 1.0, 0.25);
    ctx.show(qa('.ann path, .ann text'), t + 1.2, { x: -12, y: 0, st: 0.12, d: 0.45 });
    ctx.show(q('.mini'), t + 2.2, { y: 16 });
    ctx.sfx(t + 0.5, 'pop');
    t = ctx.stop(t + 3.2);
    showCard(ctx, q('.match'), t + 0.1);
    ctx.valu.act(t + 0.8, 'nod', 1.0);
    return ctx.stop(t + 2.2);
  },
};

// ---------- s07 · Velas contra línea ----------
const s07 = {
  build(ctx, t) {
    const a = 395, b = 420, [lo, hi] = range(a, b, [TRIGAL.l, TRIGAL.h], 0.08);
    const ch = chartBox({ x: 96, y: 280, w: 1180, h: 560, a, b, panes: [{ k: 'p', h: 1, lo, hi, dec: 0 }], pad: { r: 70, b: 44 }, build: (C) => C.grid('p') + C.dates(5) + `<g class="cdl">${C.candles(TRIGAL)}</g>` + C.line(TRIGAL.c, { col: '#2962FF', w: 5, cls: 'close' }) + `<g class="cdots">${Array.from({ length: b - a }, (_, k) => `<circle cx="${C.X(a + k)}" cy="${C.Y('p', TRIGAL.c[a + k])}" r="6" fill="#2962FF"/>`).join('')}</g>` });
    const html = ch.html +
      ccard({ cls: 'vc1', ic: 'candle', h: 'Velas', p: 'El estándar de la industria: guardan <b>los cuatro datos</b> de cada periodo.', style: 'left:1340px;top:300px;width:480px' }) +
      ccard({ cls: 'vc2', ic: 'chart', h: 'Línea', p: 'Sólo une los <b>cierres</b>. Se lee más fácil, pero pierde lo que pasó dentro de cada día.', style: 'left:1340px;top:560px;width:480px' });
    const { el, tt, q, qa } = open(ctx, t, { id: 's07', title: 'Velas contra línea', kick: 'Elemento 1 · tipos de gráfica', pal: 'white', sets: [], html });
    const bx = q('.chbox');
    ctx.show(bx, t + 0.8, { y: 30 });
    const t2 = growCandles(ctx, bx, t + 1.1, { d: 1.5 });
    showCard(ctx, q('.vc1'), t + 1.6);
    t = ctx.stop(Math.max(tt, t2 + 0.3, t + 3.2));
    ctx.dim(q('.cdl'), t + 0.1, 0.16, 0.6);
    drawIn(ctx, bx.querySelector('svg'), t + 0.3, { sel: '.close', d: 1.6 });
    ctx.show([...bx.querySelectorAll('.cdots circle')], t + 0.3, { s: 0.4, y: 0, st: 0.05, d: 0.35 });
    showCard(ctx, q('.vc2'), t + 1.4);
    ctx.valu.act(t + 1.6, 'point', 1.2);
    return ctx.stop(t + 2.9);
  },
};

// ---------- o01 · Heikin-Ashi y Renko ----------
const o01 = {
  build(ctx, t) {
    const a = 330, b = 420, HA = heikin(TRIGAL.o, TRIGAL.h, TRIGAL.l, TRIGAL.c), [lo, hi] = range(a, b, [TRIGAL.l, TRIGAL.h], 0.06);
    const ch = chartBox({ x: 96, y: 280, w: 1140, h: 580, a, b, panes: [{ k: 'p', h: 1, lo, hi, dec: 0 }], pad: { r: 70, b: 44 }, build: (C) => C.grid('p') + C.dates(21) + `<g class="nrm">${C.candles(TRIGAL)}</g><g class="ha">${C.candles(HA)}</g>` });
    // Renko de $2 sobre los mismos cierres
    const bricks = renko(TRIGAL.c.slice(a, b), 2), rW = 1140, rH = 580, bw = Math.min(46, (rW - 120) / bricks.length);
    const rlo = Math.min(...bricks.map((k) => Math.min(k.o, k.c))) - 2, rhi = Math.max(...bricks.map((k) => Math.max(k.o, k.c))) + 2, RY = (p) => 20 + ((rhi - p) / (rhi - rlo)) * (rH - 60);
    const rk = bricks.map((k, i) => `<rect class="rb" x="${(30 + i * bw).toFixed(1)}" y="${RY(Math.max(k.o, k.c)).toFixed(1)}" width="${(bw - 4).toFixed(1)}" height="${(RY(Math.min(k.o, k.c)) - RY(Math.max(k.o, k.c))).toFixed(1)}" rx="3" fill="${k.c > k.o ? TV.up : TV.dn}"/>`).join('');
    const rgrid = []; for (let p = Math.ceil(rlo / 4) * 4; p <= rhi; p += 4) rgrid.push(`<line class="cg" x1="20" x2="${rW - 70}" y1="${RY(p)}" y2="${RY(p)}"/><text class="cy" x="${rW - 60}" y="${RY(p) + 6}">${p}</text>`);
    const html = ch.html + `<div class="renko card glass" style="left:96px;top:280px;width:${rW + 40}px;height:${rH + 40}px"><svg class="ch" viewBox="0 0 ${rW} ${rH}" width="${rW}" height="${rH}">${rgrid.join('')}${rk}</svg></div>` +
      fx({ cls: 'hafx', k: 'Heikin-Ashi · «barra promedio»', rows: [`C<sub>HA</sub> = ${frac('A + Máx + Mín + C', '4')}`, `A<sub>HA</sub> = ${frac('A<sub>HA</sub> ant. + C<sub>HA</sub> ant.', '2')}`, 'Máx y Mín: los extremos entre los precios reales y los de HA'], note: 'Velas más suaves, con rachas largas del mismo color. A cambio: ya no muestran el precio exacto del día.', style: 'left:1300px;top:280px;width:540px' }) +
      fx({ cls: 'rkfx', k: 'Renko · ladrillos de $2', rows: ['Un ladrillo nuevo sólo cuando el precio avanza <b>$2</b> desde el último', 'El tiempo no cuenta: los días tranquilos no dibujan nada'], note: `${bricks.length} ladrillos en lugar de ${b - a} velas. Cambias detalle por claridad.`, style: 'left:1300px;top:280px;width:540px' });
    const { el, tt, q, qa } = open(ctx, t, { id: 'o01', title: 'Heikin-Ashi y Renko', kick: 'Complementario · otras dos formas de dibujar el precio', pal: 'white', sets: [], html });
    const bx = q('.chbox'), ha = bx.querySelector('.ha'), nrm = bx.querySelector('.nrm');
    ctx.M.set(ha, { autoAlpha: 0 }, t);
    ctx.show(bx, t + 0.8, { y: 30 });
    const t2 = growCandles(ctx, nrm, t + 1.1, { d: 1.4 });
    const fa = q('.hafx');
    showFx(ctx, fa, t + 1.6, 2);
    t = ctx.stop(Math.max(tt, t2 + 0.2, t + 3.4));
    ctx.M.to(nrm, { autoAlpha: 0, duration: 0.8, ease: 'inout' }, t + 0.2);
    ctx.M.to(ha, { autoAlpha: 1, duration: 0.8, ease: 'inout' }, t + 0.4);
    showRow(ctx, fa, 2, t + 0.3); showNote(ctx, fa, t + 1.2);
    ctx.sfx(t + 0.3, 'whoosh');
    ctx.valu.act(t + 1.3, 'nod', 1.0);
    t = ctx.stop(t + 2.6);
    ctx.hide([bx, fa], t + 0.1, 0.4);
    const rb = q('.renko');
    ctx.show(rb, t + 0.4, { y: 20 });
    ctx.show([...rb.querySelectorAll('.rb')], t + 0.7, { y: -14, s: 0.6, st: Math.min(0.06, 1.6 / bricks.length), d: 0.35 });
    showFx(ctx, q('.rkfx'), t + 0.8, 2); showNote(ctx, q('.rkfx'), t + 2.0);
    ctx.valu.act(t + 2.0, 'point', 1.2);
    return ctx.stop(t + 3.2);
  },
};

// ---------- s08 · Tendencias ----------
const SW = { up: [[8, 'H'], [12, 'L'], [20, 'H'], [25, 'L'], [33, 'H'], [38, 'L'], [46, 'H']], down: [[8, 'L'], [12, 'H'], [20, 'L'], [25, 'H'], [33, 'L'], [38, 'H'], [46, 'L']], side: [[6, 'H'], [13, 'L'], [20, 'H'], [27, 'L'], [34, 'H'], [41, 'L'], [48, 'H']] };
function trendCard(k, i, title, col) {
  const S = SERIES[k], [lo, hi] = range(0, S.n, [S.l, S.h], 0.08), x = 96 + i * 580;
  return chartBox({ x, y: 300, w: 500, h: 380, a: 0, b: S.n, hd: title, cls: 'tr-' + k, panes: [{ k: 'p', h: 1, lo, hi }], pad: { l: 10, r: 10, t: 14, b: 14 }, build: (C) => {
    const pts = SW[k].map(([j, s]) => [C.X(j), C.Y('p', S.c[j]), s]);
    const st = `M${C.X(0)} ${C.Y('p', S.c[0])} ` + pts.map(([px, py]) => `L${px} ${py}`).join(' ');
    return C.candles(S, { body: 0.6 }) + `<path class="ln-path swl" pathLength="1" d="${st}" stroke="${col}"/>` + pts.map(([px, py, s], n) => `<g class="sw"><circle cx="${px}" cy="${py}" r="9" fill="${col}"/><text x="${px}" y="${s === 'H' ? py - 18 : py + 34}" fill="${col}">${s === 'H' ? (k === 'side' ? 'techo' : k === 'up' ? 'máx ↑' : 'máx ↓') : k === 'side' ? 'piso' : k === 'up' ? 'mín ↑' : 'mín ↓'}</text></g>`).join('') +
      (k === 'side' ? `<rect class="corr" x="${C.X(0) - 10}" y="${C.Y('p', 105.6)}" width="${C.X(S.n - 1) - C.X(0) + 20}" height="${C.Y('p', 94.4) - C.Y('p', 105.6)}" fill="rgba(120,123,134,.12)"/>` : '');
  } });
}
const s08 = {
  build(ctx, t) {
    const A = trendCard('up', 0, 'Alcista: una escalera', '#089981'), B = trendCard('down', 1, 'Bajista: escalera de bajada', '#F23645'), Cc = trendCard('side', 2, 'Lateral: un pasillo plano', '#787B86');
    const html = A.html + B.html + Cc.html + ccard({ cls: 'cfa', ic: 'info', h: 'CFA Institute', p: 'Lo que define una tendencia es el <b>patrón de máximos y mínimos sucesivos</b>, no un precio aislado. Saber en qué pasillo camina el precio es el primer paso.', style: 'left:96px;top:780px;width:1460px' });
    const { el, tt, q } = open(ctx, t, { id: 's08', title: 'Tendencias', kick: 'Elemento 2 · la dirección del precio', pal: 'white', sets: [], html });
    const show1 = (bx, tt0) => { ctx.show(bx, tt0, { y: 30 }); const e = growCandles(ctx, bx, tt0 + 0.3, { d: 1.1 }); drawIn(ctx, bx.querySelector('svg'), e, { sel: '.swl', d: 1.2 }); ctx.show([...bx.querySelectorAll('.sw')], e + 0.2, { s: 0.5, y: 0, st: 0.12, d: 0.4 }); return e + 1.4; };
    const e1 = show1(q('.tr-up'), t + 0.9);
    ctx.valu.act(t + 2.4, 'nod', 1.0);
    t = ctx.stop(Math.max(tt, e1 + 0.3));
    const e2 = show1(q('.tr-down'), t + 0.1);
    const cs = q('.tr-side'); const e3 = show1(cs, t + 1.0); ctx.show(cs.querySelector('.corr'), e3 - 0.6, { y: 0, d: 0.6 });
    t = ctx.stop(Math.max(e2, e3) + 0.3);
    showCard(ctx, q('.cfa'), t + 0.1);
    ctx.valu.act(t + 0.8, 'point', 1.2);
    return ctx.stop(t + 2.4);
  },
};

// ---------- o02 · Teoría de Dow ----------
const PREM = [['eye', 'El mercado lo descuenta todo'], ['zigzag', 'Tiene tres tendencias: primaria, secundaria y menor'], ['flag', 'Las primarias tienen tres fases'], ['link', 'Los índices se confirman entre sí'], ['chart', 'El volumen confirma la tendencia'], ['hourglass', 'Sigue vigente hasta una señal clara de reversión']];
const o02 = {
  build(ctx, t) {
    const W = 1000, H = 440;
    const curve = 'M30 380 C 160 380 230 360 330 300 S 520 140 640 110 S 840 90 970 150';
    const html = ccard({ cls: 'dow1', ic: 'news', h: 'Charles Dow', p: 'Cofundador de Dow Jones &amp; Company y primer editor del <i>Wall Street Journal</i>. Entre <b>1900 y 1902</b> escribió los editoriales que dieron forma a la Teoría de Dow.', style: 'left:96px;top:300px;width:620px' }) +
      `<div class="dowc card glass"><svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><rect class="ph a" x="20" y="20" width="300" height="400" rx="16"/><rect class="ph b" x="330" y="20" width="330" height="400" rx="16"/><rect class="ph c" x="670" y="20" width="310" height="400" rx="16"/>
        <path class="ln-path dwl" pathLength="1" d="${curve}"/>
        <g class="phl a"><text x="170" y="64">1 · Acumulación</text><text class="s" x="170" y="96">llegan los que ya sabían</text></g>
        <g class="phl b"><text x="495" y="64">2 · Participación</text><text class="s" x="495" y="96">llega casi todo el mundo</text></g>
        <g class="phl c"><text x="825" y="64">3 · Distribución</text><text class="s" x="825" y="96">los primeros ya se van</text></g>
        <g class="ppl a">${[0, 1].map((i) => `<circle cx="${130 + i * 46}" cy="330" r="16"/>`).join('')}</g><g class="ppl b">${[0, 1, 2, 3, 4, 5].map((i) => `<circle cx="${380 + i * 46}" cy="${250 - (i % 2) * 22}" r="16"/>`).join('')}</g><g class="ppl c">${[0, 1, 2].map((i) => `<circle cx="${760 + i * 46}" cy="230" r="16"/>`).join('')}</g></svg><p class="cap">Como una fiesta: primero los que sabían que iba a estar buena, luego casi todos y al final los rezagados.</p></div>` +
      `<div class="prem">${PREM.map(([ic, s], i) => `<div class="pm card glass"><span class="pmn">${i + 1}</span>${icon(ic, 30, 1.8)}<b>${s}</b></div>`).join('')}</div>`;
    const { el, tt, q, qa } = open(ctx, t, { id: 'o02', title: 'El origen: la Teoría de Dow', kick: 'Complementario · 1900–1902', pal: 'white', sets: ['desk'], html, camFrom: DK_CAM.wide });
    cam(ctx, 'desk', t + 0.3, DK_CAM.right, 2.4, 'inout');
    showCard(ctx, q('.dow1'), t + 1.0);
    ctx.valu.act(t + 1.8, 'nod', 1.0);
    t = ctx.stop(Math.max(tt, t + 2.8));
    ctx.hide(q('.dow1'), t, 0.4);
    const dc = q('.dowc');
    ctx.show(dc, t + 0.3, { y: 30 });
    drawIn(ctx, dc.querySelector('svg'), t + 0.6, { sel: '.dwl', d: 2.0 });
    ['a', 'b', 'c'].forEach((k, i) => { ctx.show(dc.querySelector('.ph.' + k), t + 0.6 + i * 0.6, { y: 0, d: 0.5 }); ctx.show(dc.querySelector('.phl.' + k), t + 0.7 + i * 0.6, { y: 10, d: 0.5 }); ctx.show([...dc.querySelectorAll('.ppl.' + k + ' circle')], t + 0.9 + i * 0.6, { s: 0.3, y: 0, st: 0.06, d: 0.4 }); });
    ctx.show(dc.querySelector('.cap'), t + 2.6, { y: 10 });
    t = ctx.stop(t + 3.4);
    ctx.hide(dc, t, 0.4);
    ctx.show(qa('.pm'), t + 0.3, { y: 30, st: 0.14, d: 0.55 });
    ctx.valu.act(t + 1.2, 'point', 1.2);
    return ctx.stop(t + 2.6);
  },
};

// ---------- s09 · Temporalidades ----------
const TFS = [['1M', 'un mes'], ['1S', 'una semana'], ['1D', 'un día'], ['4h', 'cuatro horas'], ['1h', 'una hora'], ['1m', 'un minuto']];
const s09 = {
  build(ctx, t) {
    const a = 302, n = 5, d5 = { o: TRIGAL.o.slice(a, a + n), h: TRIGAL.h.slice(a, a + n), l: TRIGAL.l.slice(a, a + n), c: TRIGAL.c.slice(a, a + n), v: TRIGAL.v.slice(a, a + n) };
    const wk = aggregate(d5, 5)[0], lo = Math.min(...d5.l) - 0.6, hi = Math.max(...d5.h) + 0.6, W = 1100, H = 470, Y = (p) => +(30 + ((hi - p) / (hi - lo)) * (H - 80)).toFixed(1), XD = (i) => 90 + i * 110, XW = 900;
    const cnd = (x, o, h, l, c, w, cls) => { const col = c >= o ? TV.up : TV.dn; return `<g class="${cls}"><line x1="${x}" x2="${x}" y1="${Y(h)}" y2="${Y(l)}" stroke="${col}" stroke-width="4"/><rect x="${x - w / 2}" y="${Y(Math.max(o, c))}" width="${w}" height="${Math.max(3, Y(Math.min(o, c)) - Y(Math.max(o, c))).toFixed(1)}" rx="4" fill="${col}"/></g>`; };
    const iH = d5.h.indexOf(wk.h), iL = d5.l.indexOf(wk.l);
    const days = d5.o.map((o, i) => cnd(XD(i), o, d5.h[i], d5.l[i], d5.c[i], 54, 'dd') + `<text class="dl" x="${XD(i)}" y="${H - 12}">${['lun', 'mar', 'mié', 'jue', 'vie'][dateOf(a + i).getUTCDay() - 1] || ''}</text>`).join('');
    const links = [['A = apertura del lunes', 0, d5.o[0], '#2962FF'], ['Máx = el más alto de la semana', iH, wk.h, '#089981'], ['Mín = el más bajo de la semana', iL, wk.l, '#F23645'], ['C = cierre del viernes', 4, wk.c, '#7E57C2']];
    const lk = links.map(([s, i, p, col], k) => `<g class="lk3"><line x1="${XD(i) + 30}" x2="${XW - 60}" y1="${Y(p)}" y2="${Y(p)}" stroke="${col}"/><circle cx="${XD(i)}" cy="${Y(p)}" r="8" fill="${col}"/><text x="${XW + 80}" y="${Y(p) + 8}" fill="${col}">${s}</text></g>`).join('');
    const grid = []; for (let p = Math.ceil(lo); p <= hi; p += 1) grid.push(`<line class="g" x1="40" x2="${W}" y1="${Y(p)}" y2="${Y(p)}"/><text class="yt" x="30" y="${Y(p) + 6}">${p}</text>`);
    const html = `<div class="tfrow">${TFS.map(([k, s]) => `<div class="tfp card glass"><b>${k}</b><small>cada vela = ${s}</small></div>`).join('')}</div>
      <div class="agg card glass"><svg viewBox="0 0 1500 ${H}" width="1500" height="${H}">${grid.join('')}${days}${lk}${cnd(XW, wk.o, wk.h, wk.l, wk.c, 90, 'wk')}<text class="wl" x="${XW}" y="${H - 12}">1 vela semanal</text></svg></div>` +
      `<div class="tfuse">${[['film', 'Resumen de un minuto', 'Velas semanales · largo plazo'], ['play', 'Tiempo real', 'Diarias y de 4 horas · swing trading'], ['timer', 'Súper cámara lenta', 'De minutos · trading intradía']].map(([ic, a2, b2]) => `<div class="tu card glass">${icon(ic, 34, 1.8)}<b>${a2}</b><small>${b2}</small></div>`).join('')}</div>`;
    const { el, tt, q, qa } = open(ctx, t, { id: 's09', title: 'Temporalidades', kick: 'Elemento 3 · cuánto tiempo dura cada vela', pal: 'white', sets: [], html });
    ctx.show(qa('.tfp'), t + 0.9, { y: 26, st: 0.12, d: 0.5 });
    ctx.valu.act(t + 1.8, 'nod', 1.0);
    t = ctx.stop(Math.max(tt, t + 2.6));
    ctx.M.to(q('.tfrow'), { y: -10, scale: 0.86, transformOrigin: '0 0', opacity: 0.6, duration: 0.6, ease: 'inout' }, t);
    const ag = q('.agg');
    ctx.show(ag, t + 0.3, { y: 30 });
    ctx.show([...ag.querySelectorAll('.dd, .dl')], t + 0.6, { y: 20, st: 0.1, d: 0.45 });
    ctx.show([...ag.querySelectorAll(".lk3")], t + 1.6, { x: -20, y: 0, st: 0.4, d: 0.5 });
    ctx.show(ag.querySelector('.wk'), t + 3.4, { y: 0, d: 0.3 });
    ctx.M.fromTo(ag.querySelector('.wk'), { scaleY: 0.1, transformOrigin: '50% 50%', transformBox: 'fill-box' }, { scaleY: 1, duration: 0.8, ease: 'back.out(1.4)', immediateRender: false }, t + 3.4);
    ctx.show(ag.querySelector('.wl'), t + 3.8, { y: 8 });
    ctx.sfx(t + 3.5, 'pop');
    t = ctx.stop(t + 4.6);
    ctx.hide(ag, t, 0.4);
    ctx.show(qa('.tu'), t + 0.3, { y: 30, st: 0.2, d: 0.55 });
    ctx.valu.act(t + 1.0, 'point', 1.2);
    return ctx.stop(t + 2.4);
  },
};

// ---------- o03 · Multitemporalidad ----------
const o03 = {
  build(ctx, t) {
    const WK = aggregate(slice(TRIGAL, 2, 417), 5), WS = { o: WK.map((x) => x.o), h: WK.map((x) => x.h), l: WK.map((x) => x.l), c: WK.map((x) => x.c), v: WK.map((x) => x.v) };
    const [lo, hi] = range(0, WK.length, [WS.l, WS.h], 0.06), a = 360, b = 420, [lo2, hi2] = range(a, b, [TRIGAL.l, TRIGAL.h], 0.06);
    const w1 = chartBox({ x: 96, y: 300, w: 740, h: 420, a: 0, b: WK.length, hd: 'Semanal · el bosque (la tendencia de fondo)', cls: 'mw', panes: [{ k: 'p', h: 1, lo, hi, dec: 0 }], pad: { r: 60, b: 16 }, build: (C) => C.grid('p') + C.candles(WS, { body: 0.6 }) + `<rect class="zoomr" x="${C.X(72) - 6}" y="${C.Y('p', hi2)}" width="${C.X(WK.length - 1) - C.X(72) + 14}" height="${C.Y('p', lo2) - C.Y('p', hi2)}"/>` });
    const w2 = chartBox({ x: 900, y: 300, w: 740, h: 420, a, b, hd: 'Diaria · el árbol (afinar la entrada)', cls: 'md', panes: [{ k: 'p', h: 1, lo: lo2, hi: hi2, dec: 0 }], pad: { r: 60, b: 16 }, build: (C) => C.grid('p') + C.candles(TRIGAL) + C.hline(100, { col: TV.up, dash: '8 6', label: 'soporte 100', w: 2.5 }) });
    const html = w1.html + w2.html + `<svg class="mlink" viewBox="0 0 1920 1080" width="1920" height="1080"><path class="ln-path" pathLength="1" d="M800 420 C 850 420 860 420 905 420"/></svg>` +
      ccard({ cls: 'trip', ic: 'globe', h: 'Como planear un viaje', p: 'Primero el mapa del país para saber la dirección; luego el de la ciudad para encontrar la calle. Y va con tu perfil: quien invierte a largo plazo no necesita gráficas de un minuto (perfiles: Módulo 6).', style: 'left:96px;top:800px;width:1420px' });
    const { el, tt, q } = open(ctx, t, { id: 'o03', title: 'El bosque y el árbol', kick: 'Complementario · multitemporalidad', pal: 'white', sets: [], html });
    const b1 = q('.mw'), b2 = q('.md');
    ctx.show(b1, t + 0.8, { y: 30 }); const e1 = growCandles(ctx, b1, t + 1.0, { d: 1.2 });
    ctx.show(b1.querySelector('.zoomr'), e1 + 0.1, { s: 1.2, y: 0, d: 0.5 });
    ctx.show(b2, e1 + 0.5, { x: 40, y: 0 }); const e2 = growCandles(ctx, b2, e1 + 0.7, { d: 1.0 });
    drawIn(ctx, q('.mlink'), e1 + 0.4, { d: 0.6 });
    ctx.show(b2.querySelector('.chl'), e2, { y: 0, d: 0.5 });
    t = ctx.stop(Math.max(tt, e2 + 0.7));
    showCard(ctx, q('.trip'), t + 0.1);
    ctx.valu.act(t + 0.8, 'nod', 1.0);
    return ctx.stop(t + 2.4);
  },
};

// ---------- s10 · Soportes y resistencias (valle de velas 3D) ----------
const s10 = {
  build(ctx, t) {
    const html = ccard({ cls: 'pol', ic: 'swap', h: 'Cambio de polaridad', p: 'Cuando una resistencia se rompe con fuerza, tiende a convertirse en el <b>nuevo soporte</b>.', style: 'left:96px;top:300px;width:560px' });
    const { el, tt, q } = open(ctx, t, { id: 's10', title: 'Soportes y resistencias', kick: 'Elemento 4 · el piso y el techo', pal: 'white', sets: ['candles'], html, camFrom: { ...CN_CAM.wide, ...CN0, grow: 0 } });
    const S = ctx.sets.candles.S;
    setS(ctx, 'candles', t, { ...CN0, grow: 0 }, 0.1);
    ctx.M.to(S, { grow: 1, duration: 2.2, ease: 'none' }, t + 0.4);
    cam(ctx, 'candles', t + 0.3, CN_CAM.range, 2.8, 'inout');
    setS(ctx, 'candles', t + 2.4, { sup: 1, res: 1 }, 0.9, 'inout');
    setS(ctx, 'candles', t + 2.8, { l_sup: 1, l_res: 1 }, 0.5);
    ctx.sfx(t + 2.5, 'whoosh');
    ctx.valu.act(t + 3.0, 'point', 1.2);
    t = ctx.stop(Math.max(tt, t + 3.9));
    setS(ctx, 'candles', t, { l_sup: 0, l_res: 0 }, 0.4);
    ctx.M.fromTo(S, { ball: 0 }, { ball: 0.62, duration: 4.2, ease: 'none', immediateRender: false }, t + 0.3);
    cam(ctx, 'candles', t + 0.2, { ...CN_CAM.range, tx: -4, dist: 46 }, 4.0, 'inout');
    [0.6, 1.25, 1.95, 2.6, 3.3].forEach((d) => ctx.sfx(t + d, 'tick'));
    ctx.valu.act(t + 2.0, 'think', 1.4);
    t = ctx.stop(t + 4.8);
    ctx.M.fromTo(S, { ball: 0.62 }, { ball: 0.998, duration: 3.2, ease: 'none', immediateRender: false }, t + 0.1);
    cam(ctx, 'candles', t + 0.1, CN_CAM.brk, 3.0, 'inout');
    setS(ctx, 'candles', t + 1.4, { l_brk: 1 }, 0.4);
    setS(ctx, 'candles', t + 2.4, { flip: 1 }, 0.9, 'inout');
    setS(ctx, 'candles', t + 2.8, { l_flip: 1, l_brk: 0 }, 0.5);
    ctx.sfx(t + 1.3, 'boing'); ctx.sfx(t + 2.4, 'pop');
    showCard(ctx, q('.pol'), t + 2.6);
    ctx.valu.act(t + 3.2, 'nod', 1.0);
    return ctx.stop(t + 4.3);
  },
};

// ---------- s11 · Volumen ----------
const s11 = {
  build(ctx, t) {
    const sr = SERIES.sr, avg = sr.v.slice(39, 59).reduce((x, y) => x + y, 0) / 20, vx = sr.v[59] / avg;
    const html = fx({ cls: 'vfx', k: 'Volumen del rompimiento contra lo normal', rows: [`${frac('Volumen del día del rompimiento', 'Promedio de los 20 días anteriores')}`, `${frac(fmt(sr.v[59]), fmt(Math.round(avg)))} = <b class="hot">×${vx.toFixed(2)}</b>`], note: 'Más del doble: el rompimiento llega con fuerza. Sin volumen, crece el riesgo de un falso rompimiento.', style: 'left:96px;top:300px;width:640px' }) +
      ccard({ cls: 'clap', ic: 'users', h: 'El volumen es el aplauso', p: 'Si aplauden tres personas, no significa mucho; si todo el estadio se pone de pie, algo real está pasando.', style: 'left:96px;top:300px;width:640px' });
    const { el, tt, q } = open(ctx, t, { id: 's11', title: 'Volumen', kick: 'Elemento 5 · cuántas acciones cambiaron de manos', pal: 'white', sets: ['candles'], html, camFrom: { ...CN_CAM.wide, ...CN0, sup: 1, res: 1, flip: 1 } });
    setS(ctx, 'candles', t, { ...CN0, sup: 0.5, res: 0.5, flip: 1, vol: 0 }, 0.3);
    cam(ctx, 'candles', t + 0.3, { ...CN_CAM.vol, tx: 0, dist: 52, el: 12, shift: 340 }, 2.6, 'inout');
    ctx.M.to(ctx.sets.candles.S, { vol: 1, duration: 1.8, ease: 'none' }, t + 0.8);
    ctx.valu.act(t + 2.0, 'point', 1.2);
    t = ctx.stop(Math.max(tt, t + 3.0));
    cam(ctx, 'candles', t + 0.1, { ...CN_CAM.vol, shift: 380 }, 2.2, 'inout');
    setS(ctx, 'candles', t + 0.6, { hot: 1, l_vol: 1 }, 0.6);
    ctx.sfx(t + 0.7, 'pop');
    showFx(ctx, q('.vfx'), t + 0.8, 2); showNote(ctx, q('.vfx'), t + 2.0);
    t = ctx.stop(t + 3.0);
    ctx.hide(q('.vfx'), t, 0.4);
    showCard(ctx, q('.clap'), t + 0.4);
    ctx.valu.act(t + 0.8, 'nod', 1.0);
    return ctx.stop(t + 2.2);
  },
};

// ---------- o04 · OBV ----------
const o04 = {
  build(ctx, t) {
    const S = SERIES.acc, OB = obv(S.c, S.v), a = 0, b = S.n, [lo, hi] = range(a, b, [S.l, S.h], 0.06), [olo, ohi] = range(a, b, [OB], 0.08);
    const ch = chartBox({ x: 96, y: 280, w: 1160, h: 600, a, b, panes: [{ k: 'p', h: 0.55, lo, hi, dec: 0 }, { k: 'o', h: 0.45, lo: olo, hi: ohi, dec: 0 }], gap: 22, pad: { r: 110, b: 16 }, build: (C) =>
      C.grid('p') + C.grid('o', { ticks: [0, 1e6, 2e6, 3e6, 4e6].filter((v) => v >= olo && v <= ohi), fmt: (v) => (v / 1e6).toFixed(0) + ' M' }) + C.sep() + C.candles(S) +
      `<rect class="side" x="${C.X(0) - 8}" y="${C.Y('p', 103.6)}" width="${C.X(56) - C.X(0) + 16}" height="${C.Y('p', 97.8) - C.Y('p', 103.6)}"/>` +
      C.line(OB, { pane: 'o', col: '#2962FF', w: 4, cls: 'obl' }) + `<g class="stairs">${Array.from({ length: 7 }, (_, i) => { const j = i + 1, up = S.c[j] > S.c[j - 1]; return `<g class="stp1"><rect x="${C.X(j) - 9}" y="${Math.min(C.Y('o', OB[j]), C.Y('o', OB[j - 1]))}" width="18" height="${Math.abs(C.Y('o', OB[j]) - C.Y('o', OB[j - 1])).toFixed(1)}" fill="${up ? TV.up : TV.dn}"/></g>`; }).join('')}</g>` });
    const rows = Array.from({ length: 6 }, (_, i) => { const j = i + 1, d = S.c[j] - S.c[j - 1]; return `<div class="lr ${d > 0 ? 'u' : 'd'}"><span>Día ${j}</span><span>${f2(S.c[j])}</span><b>${d > 0 ? '+' : '−'}${fmt(S.v[j])}</b><em>${fmt(OB[j])}</em></div>`; }).join('');
    const html = ch.html + `<div class="ledger card glass"><div class="lh"><span>Día</span><span>Cierre</span><b>± volumen</b><em>OBV</em></div>${rows}</div>` +
      fx({ cls: 'obfx', k: 'On-Balance Volume · Granville, años sesenta', rows: ['OBV<sub>hoy</sub> = OBV<sub>ayer</sub> <b class="u">+ Vol</b> si cerró al alza', 'OBV<sub>hoy</sub> = OBV<sub>ayer</sub> <b class="d">− Vol</b> si cerró a la baja', 'Si el cierre no cambia, el OBV tampoco'], style: 'left:1300px;top:300px;width:530px' }) +
      ccard({ cls: 'pool', ic: 'drop', h: 'La alberca y la manguera', p: 'El precio va de lado, pero el OBV sube: la presión compradora se acumula por debajo. Si la manguera lleva horas abierta, el nivel va a subir.', style: 'left:1300px;top:610px;width:530px' });
    const { el, tt, q, qa } = open(ctx, t, { id: 'o04', title: 'On-Balance Volume (OBV)', kick: stepper(0), pal: 'white', sets: [], html });
    const bx = q('.chbox'), lg = q('.ledger'), fa = q('.obfx');
    ctx.show(bx, t + 0.8, { y: 30 }); const e = growCandles(ctx, bx, t + 1.0, { d: 1.4 });
    showFx(ctx, fa, t + 1.4, 2);
    t = ctx.stop(Math.max(tt, e + 0.2, t + 3.2));
    stepOn(ctx, el, 1, t);
    ctx.show(lg, t + 0.1, { y: 20 });
    ctx.show([...lg.querySelectorAll('.lr')], t + 0.3, { x: -16, y: 0, st: 0.22, d: 0.4 });
    ctx.show([...bx.querySelectorAll('.stp1')], t + 0.4, { y: 0, s: 0.4, st: 0.2, d: 0.35 });
    showRow(ctx, fa, 2, t + 1.5);
    ctx.hide(lg, t + 2.6, 0.4);
    drawIn(ctx, bx.querySelector('svg'), t + 2.7, { sel: '.obl', d: 1.6 });
    t = ctx.stop(t + 4.6);
    stepOn(ctx, el, 2, t);
    ctx.show(bx.querySelector('.side'), t + 0.1, { y: 0, d: 0.6 });
    showCard(ctx, q('.pool'), t + 0.6);
    ctx.valu.act(t + 1.2, 'point', 1.2);
    return ctx.stop(t + 2.6);
  },
};

// ---------- o05 · VWAP ----------
const o05 = {
  build(ctx, t) {
    // cinco tramos del día con su precio típico y volumen (redondos para hacer la cuenta a mano)
    const TR = [[100.2, 60000], [100.8, 20000], [101.4, 10000], [100.6, 70000], [101.0, 40000]];
    const pv = TR.reduce((s, [p, v]) => s + p * v, 0), vv = TR.reduce((s, [, v]) => s + v, 0), VW = pv / vv, simple = TR.reduce((s, [p]) => s + p, 0) / TR.length;
    const W = 760, H = 330, X = (p) => 60 + ((p - 99.9) / 1.8) * (W - 120);
    const beam = `<svg class="seesaw" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><line class="axl" x1="40" x2="${W - 40}" y1="200" y2="200"/>${[100, 100.5, 101, 101.5].map((p) => `<text class="tk" x="${X(p)}" y="240">${p.toFixed(1)}</text>`).join('')}
      ${TR.map(([p, v], i) => `<g class="wt"><rect x="${X(p) - 26}" y="${196 - v / 600}" width="52" height="${v / 600}" rx="6"/><text x="${X(p)}" y="${186 - v / 600}">${fmt(v / 1000)} mil</text></g>`).join('')}
      <g class="fulc"><path d="M${X(VW)} 204 l-30 52 h60 z"/><text x="${X(VW)}" y="292">VWAP ${f2(VW)}</text></g><g class="avg"><line x1="${X(simple)}" x2="${X(simple)}" y1="60" y2="200"/><text x="${X(simple)}" y="48">promedio simple ${f2(simple)}</text></g></svg>`;
    const Q = Q15, VWL = vwap(Q.h, Q.l, Q.c, Q.v), [lo, hi] = range(0, Q.n, [Q.l, Q.h, VWL], 0.1);
    const pf = pfBox({ x: 96, y: 270, w: 1160, h: 640, theme: pfTheme('o05'), math: false, tf: '1h', a: 0, b: Q.n, panes: [{ k: 'p', h: 0.74, lo, hi }, { k: 'v', h: 0.26, lo: 0, hi: Math.max(...Q.v) * 1.1 }], gap: 14, pad: { r: 86, b: 30 }, legend: ohlcLeg(Q, Q.n - 1, { tf: '15m' }) + ' ' + indLeg('VWAP', [[f2(VWL[Q.n - 1]), '#2962FF']]),
      build: (C) => C.grid('p') + C.sep() + C.vol(Q) + C.zone(lo, VWL[Q.n - 1], { fill: 'rgba(8,153,129,.07)', x1: Q.n - 1 }) + C.candles(Q) + C.line(VWL, { col: '#2962FF', w: 4, cls: 'vwl' }) + C.last(Q.c[Q.n - 1], { cls: 'pfx' }) + C.hline(VWL[Q.n - 1] - 0.2, { col: TV.up, label: 'abajo del VWAP: buena compra relativa', w: 0.01, ly: 30, lx: 520 }) });
    const html = `<div class="w2 card glass"><div class="wa">${icon('user', 30, 1.8)}<b>100 acciones</b></div><span>no pesa igual que</span><div class="wb">${icon('users', 40, 1.8)}<b>100,000 acciones</b></div></div>` +
      `<div class="seeb card glass">${beam}</div>` +
      fx({ cls: 'vwfx', k: 'VWAP · precio promedio ponderado por volumen', rows: [`Precio típico = ${frac('Máx + Mín + C', '3')}`, `VWAP = ${frac('Σ (precio típico × volumen)', 'Σ volumen')}`, `${frac(fmt(Math.round(pv)), fmt(vv))} = <b class="hot">${f2(VW)}</b>`], note: 'Es el centro de gravedad del volumen: donde se equilibra la balanza.', style: 'left:960px;top:300px;width:620px' }) + pf.html +
      ccard({ cls: 'school', ic: 'doc', h: 'Como el promedio de la escuela', p: 'que pesa más los exámenes finales que las tareas. Los institucionales califican su compra contra el VWAP del día.', style: 'left:1300px;top:300px;width:530px' });
    const { el, tt, q, qa } = open(ctx, t, { id: 'o05', title: 'Precio promedio ponderado por volumen (VWAP)', kick: stepper(0), pal: 'white', sets: ['desk'], html, camFrom: DK_CAM.wide });
    cam(ctx, 'desk', t + 0.3, DK_CAM.right, 2.4, 'inout');
    const w2 = q('.w2');
    ctx.show(w2, t + 0.9, { y: 30 }); ctx.show([...w2.children], t + 1.1, { y: 14, st: 0.25, d: 0.5 });
    ctx.valu.act(t + 2.0, 'think', 1.2);
    t = ctx.stop(Math.max(tt, t + 2.8));
    stepOn(ctx, el, 1, t);
    ctx.hide(w2, t, 0.4);
    const sb = q('.seeb'), fa = q('.vwfx');
    ctx.show(sb, t + 0.3, { y: 30 });
    ctx.show([...sb.querySelectorAll('.wt')], t + 0.6, { y: -30, st: 0.18, d: 0.45 });
    ctx.show(sb.querySelector('.avg'), t + 1.6, { y: 0, d: 0.4 });
    ctx.show(sb.querySelector('.fulc'), t + 2.2, { y: 20, d: 0.6, ease: 'back.out(1.6)' });
    showFx(ctx, fa, t + 0.5, 2); showRow(ctx, fa, 2, t + 2.0, { hl: true }); showNote(ctx, fa, t + 2.6);
    ctx.sfx(t + 2.3, 'pop');
    t = ctx.stop(t + 3.6);
    stepOn(ctx, el, 2, t);
    ctx.hide([sb, fa], t, 0.4);
    const p = q('.pf');
    ctx.show(p, t + 0.3, { y: 30 });
    const e = growCandles(ctx, p, t + 0.6, { d: 1.2 }); growBars(ctx, p, '.vb', t + 0.6, { d: 1.0 });
    drawIn(ctx, p.querySelector('svg.ch'), e, { sel: '.vwl', d: 1.2 });
    ctx.show([...p.querySelectorAll('.czone, .chl')], e + 1.0, { y: 0, d: 0.5 });
    showCard(ctx, q('.school'), e + 0.6);
    ctx.valu.act(e + 1.0, 'point', 1.2);
    return ctx.stop(e + 2.4);
  },
};

// ---------- o06 · Sesgos ----------
const o06 = {
  build(ctx, t) {
    const html = tileHTML('alert', 'Operar por venganza', 'Después de una pérdida, abrir de inmediato una posición más grande para recuperar todo de un golpe, sin una señal real. Como apostar el doble en la ruleta justo después de perder.', { cls: 'sb1', cc: '#F23645', style: 'left:96px;top:300px;width:720px' }) +
      tileHTML('mega', 'El FOMO: miedo a quedarse fuera', 'Comprar tarde sólo porque ya subió mucho, sin revisar si el RSI o las Bandas de Bollinger marcan sobrecompra. Es correr tras un autobús sin fijarte a dónde va.', { cls: 'sb2', cc: '#F7A21B', style: 'left:870px;top:300px;width:720px' }) +
      ccard({ cls: 'vac', ic: 'doc', h: 'La mejor vacuna', p: 'El <b>diario de trading</b> del capítulo 5: anotar la razón de cada entrada antes de entrar.', style: 'left:96px;top:690px;width:1000px' });
    const { el, tt, q } = open(ctx, t, { id: 'o06', title: 'Sesgos frente a la gráfica', kick: 'Complementario · la mente también opera', pal: 'white', sets: ['desk'], html, camFrom: DK_CAM.side });
    cam(ctx, 'desk', t + 0.3, DK_CAM.wide, 2.4, 'inout');
    showCard(ctx, q('.sb1'), t + 0.9);
    ctx.valu.act(t + 1.6, 'think', 1.2);
    t = ctx.stop(Math.max(tt, t + 2.8));
    showCard(ctx, q('.sb2'), t + 0.1);
    showCard(ctx, q('.vac'), t + 1.2);
    ctx.valu.act(t + 1.6, 'nod', 1.0);
    return ctx.stop(t + 2.8);
  },
};

// ---------- s12 · Así se ve en la plataforma ----------
const s12 = {
  build(ctx, t) {
    const a = 230, b = 420, [lo, hi] = range(a, b, [TRIGAL.l, TRIGAL.h], 0.05), hb = IDX.breakout, hm = IDX.hammer;
    const pf = pfBox({ x: 96, y: 262, w: 1500, h: 700, theme: pfTheme('s12'), tf: 'D', a, b, panes: [{ k: 'p', h: 0.76, lo, hi, dec: 0 }, { k: 'v', h: 0.24, lo: 0, hi: Math.max(...TRIGAL.v.slice(a, b)) * 1.08 }], gap: 12, pad: { r: 86, b: 34 },
      legend: `<span class="lg0">${ohlcLeg(TRIGAL, b - 1)}</span><span class="lg1">${ohlcLeg(TRIGAL, hm)}</span>`,
      build: (C) => C.grid('p') + C.vgrid(21) + C.dates(21) + C.sep() + C.vol(TRIGAL, { hot: (i) => i === hb, hotCol: '#F7A21B' }) + C.candles(TRIGAL) +
        C.hline(100, { col: TV.up, w: 3, cls: 'tl tl1', label: 'soporte 100', x0: 262 }) + C.hline(112, { col: TV.dn, w: 3, cls: 'tl tl2', label: 'resistencia 112', x0: 300 }) +
        `<g class="xh"><line x1="${C.X(hm)}" x2="${C.X(hm)}" y1="10" y2="${C.H - 34}" stroke="#787B86" stroke-dasharray="6 6" stroke-width="1.5"/><line x1="10" x2="${C.W - 86}" y1="${C.Y('p', TRIGAL.c[hm])}" y2="${C.Y('p', TRIGAL.c[hm])}" stroke="#787B86" stroke-dasharray="6 6" stroke-width="1.5"/></g>` +
        C.dot(hb, TRIGAL.v[hb], { pane: 'v', col: '#F7A21B', cls: 'vhot', label: 'la barra más alta = el rompimiento', dy: -18 }) + C.last(TRIGAL.c[b - 1]) });
    const html = pf.html;
    const { el, tt, q, qa } = open(ctx, t, { id: 's12', title: 'Así se ve en la plataforma', kick: 'Todo junto · Trigal en velas diarias', pal: 'white', sets: ['desk'], html, camFrom: DK_CAM.screens });
    cam(ctx, 'desk', t + 0.2, { ...DK_CAM.wide, az: -14, shift: 0 }, 2.2, 'inout');
    const p = q('.pf');
    ctx.M.set(qa('.tl, .xh, .vhot, .lg1'), { autoAlpha: 0 }, t);
    ctx.show(p, t + 0.9, { y: 30, s: 0.98 });
    const e = growCandles(ctx, p, t + 1.2, { d: 1.6 }); growBars(ctx, p, '.vb', t + 1.2, { d: 1.4 });
    ctx.valu.act(t + 2.0, 'point', 1.2);
    t = ctx.stop(Math.max(tt, e + 0.3));
    const tfs = [...p.querySelectorAll('.pf-tfs b')];
    ctx.M.fromTo(tfs, { backgroundColor: 'rgba(41,98,255,0)' }, { backgroundColor: 'rgba(41,98,255,.16)', duration: 0.25, stagger: 0.12, yoyo: true, repeat: 1, ease: 'inout', immediateRender: false }, t + 0.1);
    const tool = p.querySelector('[data-t="trend"]');
    ctx.M.fromTo(tool, { backgroundColor: 'rgba(41,98,255,0)' }, { backgroundColor: 'rgba(41,98,255,.18)', duration: 0.4, ease: 'inout', immediateRender: false }, t + 1.0);
    qa('.tl line').forEach((ln, i) => { ctx.M.set(ln.parentNode, { autoAlpha: 1 }, t + 1.3 + i * 0.8); ctx.M.fromTo(ln, { attr: { x2: ln.getAttribute('x1') } }, { attr: { x2: ln.getAttribute('x2') }, duration: 0.7, ease: 'inout', immediateRender: false }, t + 1.3 + i * 0.8); });
    ctx.show(p.querySelector('.vhot'), t + 3.0, { y: -10, d: 0.5 });
    ctx.sfx(t + 1.3, 'tick'); ctx.sfx(t + 2.1, 'tick'); ctx.sfx(t + 3.0, 'pop');
    t = ctx.stop(t + 3.9);
    ctx.show(p.querySelector('.xh'), t + 0.1, { y: 0, d: 0.4 });
    ctx.hide(p.querySelector('.lg0'), t + 0.4, 0.3); ctx.show(p.querySelector('.lg1'), t + 0.6, { y: 6, d: 0.4 });
    ctx.M.fromTo(p.querySelector('.pf-leg'), { scale: 1 }, { scale: 1.08, transformOrigin: '0 50%', duration: 0.35, yoyo: true, repeat: 1, ease: 'inout', immediateRender: false }, t + 1.1);
    ctx.valu.act(t + 1.4, 'nod', 1.0);
    ctx.valu.say(t + 1.8, 'Ya sabes leer una gráfica. Ahora: <em>confirmar con matemáticas</em>.', { side: 'top', w: 420, dx: -60 });
    return ctx.stop(t + 3.4);
  },
};

export default { s01, s02, s03, s04, s05, s06, s07, o01, s08, o02, s09, o03, s10, s11, o04, o05, o06, s12 };
