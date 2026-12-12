// Bloque A del M5 · Macro: apertura (portada, mapa del módulo, selector de temas, la empresa no vive en el vacío)
// y capítulo 1 «Ciclos económicos» (fases, dominó, simulador del ciclo, reloj, 2008, la bolsa se adelanta).
import { ml, icon } from '../ui.js';
import { OPTS, DOMS, CHAPTERS, DOM_NODES } from '../content.js';
import { PAL, useSets, cam, setS, ccard, showCard, open, chapterCover, lbOff, CHCOL } from './common.js';
import { CITY_CAM, CITY0 } from '../world/city.js';
import { SECTORS } from '../sectors.js';
import { economy, PHASES, cycleEcon, phaseName } from '../model.js';
import { topics } from '../topics.js';
import { citySim, simSlide } from './simslide.js';
import { lineChart, drawIn, waveSVG, wavePt } from './viz.js';
import { dominoSlide, DOM_VALUE } from './domino.js';
import { dynCardHTML } from '../../../../shared/dinamicas.js';

// alturas de la ciudad para una fase (las mismas del simulador)
export function phaseCity(ph) {
  const e = economy(cycleEcon(ph));
  const o = { act: Math.max(0.12, Math.min(1.1, 0.65 + 0.11 * (e.g - 2))), ind: Math.max(0.1, Math.min(1.1, 0.62 + 0.12 * (e.g - 2))), oil: (e.oil - 30) / 110 };
  e.sec.forEach((v, i) => { o['h' + i] = 1 + v / 100 * 1.8; });
  return o;
}

// ---------- s01 · Portada ----------
const s01 = {
  build(ctx, t) {
    const { M } = ctx;
    const el = ctx.scene('s01', 'cover');
    el.innerHTML = `<div class="scrim"></div><div class="brand">In<i>V</i>alue</div>
      <h1 class="t-display">${ml(['Análisis', 'macroeconómico'])}</h1><div class="sub">${ml('Módulo 5 · Parte 1 de 3')}</div>
      <div class="mod"><span class="chip">${icon('home', 22)} La ciudad de la economía</span><span class="chip">${icon('lever', 22)} Simuladores en vivo</span><span class="chip">${icon('users', 22)} Efecto dominó</span></div>`;
    ctx.palette(t, PAL.n2, 0.1);
    ctx.themeAt(t, 'dark'); ctx.nightAt(t, true);
    ctx.fxTo(t, { dust: 0.5, bokeh: 0.55 }, 0.1);
    ctx.enter(el, t, 0.01);
    const c = ctx.sets.city;
    M.set(c.S, { ...CITY0, night: 1, nightHue: 2, act: 0.95, ind: 0.85, lt: 0 }, t);
    cam(ctx, 'city', t, CITY_CAM.coverIn, 0.01);
    useSets(ctx, t, ['city'], 0.6);
    cam(ctx, 'city', t + 0.2, { ...CITY_CAM.cover, shift: 780 }, 3.6, 'inout');
    M.fromTo(el.querySelector('.scrim'), { opacity: 0 }, { opacity: 1, duration: 1.6, ease: 'inout', immediateRender: false }, t + 1.2);
    ctx.show(el.querySelector('.brand'), t + 1.6, { y: -30 });
    const tt = ctx.reveal(el.querySelector('h1'), t + 1.9, { d: 1.2 });
    ctx.reveal(el.querySelector('.sub'), t + 2.5);
    ctx.show([...el.querySelectorAll('.mod .chip')], t + 2.8, { y: 16, st: 0.15 });
    ctx.valu.set(t, { x: 1560, y: 1000, h: 330, yaw: -18, on: 0, tie: 0, phones: 0, hoodie: 0, lupa: 0, chef: 0, apron: 0, follow: 1, lookX: 0, lookY: 0, sit: 0 }, 0.01);
    ctx.valu.set(t + 2.6, { on: 1 }, 0.9, 'back.out(1.4)');
    ctx.valu.act(t + 3.2, 'nod', 1.2);
    ctx.sfx(t + 2.6, 'pop');
    t = ctx.stop(Math.max(tt, t + 4.0));
    ctx.valu.act(t + 0.2, 'spin', 0.9);
    ctx.valu.set(t + 0.7, { tie: 1 }, 0.6, 'back.out(1.6)');
    ctx.sfx(t + 0.7, 'boing');
    setS(ctx, 'city', t + 0.4, { lt: 1 }, 0.8);
    ctx.valu.act(t + 1.3, 'wave', 1.8);
    ctx.valu.say(t + 1.4, '¡Corbata puesta! Hoy movemos <em>las palancas de la economía</em> y vemos qué le pasa a cada torre.', { side: 'top', w: 470, dx: -60 });
    return ctx.stop(t + 3.2);
  },
};

// ---------- s02 · El Módulo 5 en tres partes ----------
const PARTS = [['1', 'Análisis macroeconómico', 'El clima', 'Ciclo, PIB, inflación, tasas, empleo y eventos', 'globe', '#3FA9F5'], ['2', 'Análisis fundamental', 'La empresa', 'Estados financieros, razones y valuación', 'search', '#D9A441'], ['3', 'Análisis técnico', 'El momento', 'Gráficas, tendencias y señales de entrada y salida', 'candle', '#2E9E7A']];
const s02 = {
  build(ctx, t) {
    const html = `<div class="m5map">${PARTS.map(([n, a, b, c, ic, col], i) => `<div class="mp glass-dark ${i ? '' : 'today'}" style="--cc:${col}"><span class="mpn">${n}</span><span class="mpi">${icon(ic, 46, 1.7)}</span><b>${a}</b><em>${b}</em><small>${c}</small>${i ? '' : '<span class="mpt">Hoy</span>'}</div>`).join('')}</div>
      <div class="funnel"><span>${icon('globe', 30, 1.8)} Entorno</span><i>${icon('arrow', 30, 2.2)}</i><span>${icon('bank', 30, 1.8)} Empresa</span><i>${icon('arrow', 30, 2.2)}</i><span>${icon('clock', 30, 1.8)} Momento</span><em>Top-down · de lo general a lo particular · CFA Institute</em></div>
      <div class="bigq m5q"><span class="qn">?</span><p>¿Qué hago con mi dinero, y <b>por qué</b>, dado lo que está pasando en la economía?</p></div>`;
    const { el, tt, qa } = open(ctx, t, { id: 's02', title: 'El Módulo 5 en tres partes', kick: 'Módulo 5 · Análisis de inversiones', pal: 'navy', sets: [], html, curtain: '#04111b' });
    const mp = qa('.mp'), fu = el.querySelector('.funnel'), q = el.querySelector('.m5q');
    ctx.show(mp, t + 1.0, { y: 40, st: 0.18, s: 0.95 });
    ctx.valu.act(t + 1.8, 'nod', 1.0);
    t = ctx.stop(Math.max(tt, t + 2.4));
    ctx.show(fu, t + 0.1, { y: 20 });
    ctx.show([...fu.querySelectorAll('span, i, em')], t + 0.3, { x: -20, y: 0, st: 0.14, d: 0.5 });
    ctx.sfx(t + 0.3, 'whoosh');
    t = ctx.stop(t + 1.8);
    ctx.dim(mp.slice(1), t, 0.35);
    ctx.M.to(mp[0], { scale: 1.04, duration: 0.6, ease: 'back.out(2)' }, t);
    ctx.hide(fu, t, 0.4);
    ctx.show(q, t + 0.4, { x: -30, y: 0, s: 0.96 });
    ctx.valu.set(t + 0.4, { think: 1, lookX: -0.5, follow: 0 }, 0.5);
    ctx.valu.set(t + 2.0, { think: 0, follow: 1 }, 0.5);
    return ctx.stop(t + 2.4);
  },
};

// ---------- s03 · Selector de temas ----------
function pickerHTML() {
  const core = ['Ciclos económicos', 'PIB', 'Inflación', 'Tasas de interés', 'Desempleo', 'Geopolítica y petróleo', 'Regulación', 'Recompras', 'Flujos de fondos', 'De la macro a la empresa', 'La Espiga'];
  return `<div class="picker" data-hot>
    <div class="pk-core glass-dark"><h5>${icon('check', 24, 2.2)} Temario de hoy</h5><ul>${core.map((c) => `<li>${c}</li>`).join('')}</ul></div>
    <div class="pk-opts"><h5>Temas complementarios <small>tócalos para prenderlos o apagarlos</small></h5>
      <div class="pk-grid">${OPTS.map((o) => `<button class="pk" data-opt="${o.k}" style="--cc:${CHCOL[o.ch]}"><span class="pki">${icon(o.ic, 34, 1.8)}</span><b>${o.name}</b><small>${o.sub}</small><i class="sw"></i></button>`).join('')}</div>
      <h5 class="h-d">Efecto dominó <small>4 participaciones de $${DOM_VALUE}: ciclos (2) + las que elijas</small></h5>
      <div class="pk-doms"><span class="pkf">${icon('check', 20, 2.4)} Recesión</span><span class="pkf">${icon('check', 20, 2.4)} Recuperación</span>${DOMS.map((o) => `<button class="pkd" data-opt="${o.k}"><i class="sw"></i><b>${o.name.replace('Dominó de ', '').replace('Dominó del ', '')}</b></button>`).join('')}</div>
      <div class="pk-acts"><button class="sp" data-all="1">${icon('check', 20, 2.2)}<span>Prender todos</span></button><button class="sp ghost" data-all="0">${icon('x', 20, 2.2)}<span>Sólo el temario</span></button><span class="pk-n"></span></div>
    </div></div>`;
}
export function wirePicker(root) {
  const P = root.querySelector('.picker'); if (!P) return;
  const sync = () => {
    P.querySelectorAll('[data-opt]').forEach((b) => b.classList.toggle('on', topics.isOn(b.dataset.opt)));
    const n = OPTS.filter((o) => topics.isOn(o.k)).length, d = 2 + DOMS.filter((o) => topics.isOn(o.k)).length;
    P.querySelector('.pk-n').textContent = `${n} de ${OPTS.length} temas · ${d} dominós`;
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
    ctx.show([...P.querySelectorAll('.pk-opts > h5, .pk, .pk-doms, .pk-acts')], t + 1.1, { y: 24, st: 0.06, d: 0.5 });
    ctx.valu.act(t + 2.0, 'point', 1.2);
    return ctx.stop(Math.max(tt, t + 2.6));
  },
};

// ---------- s04 · Ninguna empresa vive en el vacío ----------
const LINKS = [['users', 'Vende a consumidores', 'cuyo ingreso depende del <b>empleo</b>', '#3FA9F5'], ['bank', 'Se financia con deuda', 'cuyo costo depende de las <b>tasas</b>', '#0A2B42'], ['truck', 'Compra insumos', 'cuyo precio depende de la <b>inflación</b>', '#E8632F'], ['chart', 'Su acción cotiza', 'en un mercado que sube y baja con el <b>ciclo</b>', '#2E9E7A']];
const s04 = {
  build(ctx, t) {
    const html = `<div class="links4">${LINKS.map(([ic, a, b, col]) => `<div class="lk glass" style="--cc:${col}"><span class="ic">${icon(ic, 30, 1.9)}</span><div><b>${a}</b><small>${b}</small></div></div>`).join('')}</div>
      <div class="why glass vacio"><b>La macro es el techo</b> bajo el que vive toda decisión de inversión.</div>`;
    const { el, tt, qa } = open(ctx, t, { id: 's04', title: 'Ninguna empresa vive en el vacío', kick: 'Introducción', pal: 'dawn', sets: ['city'], html, camFrom: CITY_CAM.wide });
    const lk = qa('.lk'), why = el.querySelector('.vacio');
    setS(ctx, 'city', t, { ...CITY0 }, 0.6);
    cam(ctx, 'city', t + 0.3, CITY_CAM.right, 2.2);
    setS(ctx, 'city', t + 1.6, { lt: 1 }, 0.8);
    ctx.valu.act(t + 2.0, 'point', 1.2);
    t = ctx.stop(Math.max(tt, t + 2.8));
    cam(ctx, 'city', t, CITY_CAM.home, 1.6);
    setS(ctx, 'city', t + 0.6, { l_home: 1, lt: 0.25, act: 0.9 }, 0.7);
    ctx.show(lk[0], t + 0.5, { x: -30, y: 0 });
    t = ctx.stop(t + 2.0);
    cam(ctx, 'city', t, CITY_CAM.bank, 1.5);
    setS(ctx, 'city', t + 0.5, { l_home: 0, l_bank: 1 }, 0.6);
    ctx.show(lk[1], t + 0.5, { x: -30, y: 0 });
    cam(ctx, 'city', t + 2.0, CITY_CAM.fac, 1.5);
    setS(ctx, 'city', t + 2.5, { l_bank: 0, l_fac: 1, ind: 1 }, 0.6);
    ctx.show(lk[2], t + 2.4, { x: -30, y: 0 });
    t = ctx.stop(t + 3.8);
    cam(ctx, 'city', t, CITY_CAM.right, 1.8);
    setS(ctx, 'city', t + 0.4, { l_fac: 0, lt: 1, ind: 0.6, act: 0.65 }, 0.6);
    ctx.show(lk[3], t + 0.5, { x: -30, y: 0 });
    ctx.show(why, t + 1.2, { y: 20 });
    // la ciudad «respira» con el ciclo
    const up = phaseCity(1), dn = phaseCity(3);
    setS(ctx, 'city', t + 1.2, up, 1.2, 'inout');
    setS(ctx, 'city', t + 2.5, dn, 1.4, 'inout');
    setS(ctx, 'city', t + 4.0, { ...CITY0, lt: 1 }, 1.2, 'inout');
    ctx.valu.act(t + 1.4, 'nod', 1.0);
    return ctx.stop(t + 5.0);
  },
};

// ---------- s05 · Portada del capítulo 1 ----------
const s05 = {
  build(ctx, t) {
    const r = chapterCover(ctx, t, { id: 's05', n: 1, title: ['Ciclos', 'económicos'], sub: 'La economía no crece en línea recta: respira. Qué pasa en cada fase y qué sectores conviene favorecer.', pal: 'dawn', sets: ['city'], camFrom: CITY_CAM.coverIn, chips: ['Expansión', 'Auge', 'Recesión', 'Recuperación'] });
    setS(ctx, 'city', r.t0, { ...CITY0 }, 0.4);
    cam(ctx, 'city', r.t0 + 0.4, CITY_CAM.cover, 3.6);
    t = ctx.stop(r.ready);
    lbOff(ctx, t);
    setS(ctx, 'city', t + 0.3, phaseCity(1), 1.2, 'inout');
    setS(ctx, 'city', t + 1.6, phaseCity(3), 1.2, 'inout');
    setS(ctx, 'city', t + 2.9, { ...CITY0 }, 1.0, 'inout');
    ctx.valu.act(t + 0.4, 'cheer', 1.2);
    return ctx.stop(t + 3.6);
  },
};

// ---------- s06 · ¿Qué es un ciclo? ----------
const WV = { w: 1040, h: 360, amp: 86, per: 1.25, trend: 0.11 };
const s06 = {
  build(ctx, t) {
    const pk = wavePt(WV, 0.2), tr = wavePt(WV, 0.6);
    const html = `<div class="card glass cc wavecard" style="left:96px;top:276px;width:1100px;--cc:#2E9E7A">${waveSVG({ ...WV, extra: `<g class="wl"><circle cx="${pk[0]}" cy="${pk[1]}" r="12"/><text x="${pk[0]}" y="${pk[1] - 26}">pico</text><circle cx="${tr[0]}" cy="${tr[1]}" r="12"/><text x="${tr[0]}" y="${tr[1] + 44}">valle</text></g>` })}
      <p class="wdef">Subidas y bajadas <b>recurrentes y naturales</b> de la actividad alrededor de su tendencia de largo plazo.</p></div>
      <div class="d3 glass" style="left:96px;top:800px"><span class="no">«Dos trimestres con PIB negativo»</span><b>El NBER mide:</b>${['Profundidad', 'Difusión', 'Duración'].map((x) => `<span class="chip">${x}</span>`).join('')}</div>
      ${ccard({ cls: 'inv', style: 'left:1250px;top:290px;width:600px', cc: '#2E9E7A', ic: 'chart', h: 'Para invertir', p: 'Lo que mueve tu cartera es saber <b>qué sectores favorecer y cuáles evitar</b> en cada fase, con evidencia histórica.' })}`;
    const { el, tt, q } = open(ctx, t, { id: 's06', title: '¿Qué es un ciclo económico?', kick: 'Ciclos económicos', pal: 'dawn', sets: ['city'], html });
    setS(ctx, 'city', t, { ...CITY0 }, 0.6);
    cam(ctx, 'city', t + 0.2, CITY_CAM.right, 1.8);
    const wc = q('.wavecard'), svg = wc.querySelector('svg');
    showCard(ctx, wc, t + 0.9);
    ctx.M.fromTo(svg.querySelector('.trend'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.2, ease: 'inout', immediateRender: false }, t + 1.2);
    svg.querySelector('.trend').style.strokeDasharray = '1 1';
    drawIn(ctx, svg, t + 1.6, { d: 2.2 });
    ctx.show([...svg.querySelectorAll('.wl circle, .wl text, .tl')], t + 3.2, { y: 8, st: 0.12, d: 0.5 });
    ctx.show(wc.querySelector('.wdef'), t + 2.2, { y: 12 });
    t = ctx.stop(Math.max(tt, t + 3.8));
    const d3 = q('.d3');
    ctx.show(d3, t, { y: 24 });
    ctx.M.fromTo(d3.querySelector('.no'), { '--strike': 0 }, { '--strike': 1, duration: 0.6, ease: 'inout', immediateRender: false }, t + 0.7);
    ctx.show([...d3.querySelectorAll('.chip')], t + 1.0, { y: 14, st: 0.15, d: 0.5 });
    t = ctx.stop(t + 2.2);
    showCard(ctx, q('.inv'), t);
    ctx.valu.act(t + 0.6, 'nod', 1.0);
    return ctx.stop(t + 1.8);
  },
};

// ---------- s07 · Las cuatro fases ----------
const FASE = [
  { ph: 1, eco: 'PIB, consumo, crédito y empleo al alza.', bolsa: 'Mercado alcista; cíclicos al frente.', sec: ['Discrecional', 'Tecnología', 'Industriales'] },
  { ph: 2, eco: 'Fábricas al límite, inflación, el banco central sube tasas.', bolsa: 'Volatilidad; rota a energía, materiales y defensivos.', sec: ['Energía', 'Materiales', 'Defensivos'] },
  { ph: 3, eco: 'Cae el consumo, sube el desempleo.', bolsa: 'Mercado bajista; defensivos aguantan mejor.', sec: ['Básico', 'Salud', 'Serv. públicos'] },
  { ph: 0, eco: 'Toca fondo; tasas bajas y estímulos. Desempleo aún alto.', bolsa: 'La bolsa sube antes que la economía.', sec: ['Discrecional', 'Tecnología', 'Industriales'] },
];
const WS = { w: 1100, h: 230, amp: 64, per: 1, trend: 0.03, ph: 0 };
const s07 = {
  build(ctx, t) {
    const marks = [0.25, 0.5, 0.75, 1.0].map((k, i) => { const [x, y] = wavePt(WS, k - 0.125); return `<g class="pm" data-i="${i}"><circle cx="${x}" cy="${y}" r="14" fill="${PHASES[FASE[i].ph].col}"/><text x="${x}" y="${y + (i === 2 ? 50 : -28)}">${PHASES[FASE[i].ph].name}</text></g>`; }).join('');
    const cards = FASE.map((f, i) => { const P = PHASES[f.ph]; return `<div class="fcard glass" data-i="${i}" style="--cc:${P.col}"><div class="fh"><span class="fn">${i + 1}</span><b class="t-display">${P.name}</b></div>
      <dl><dt>${icon('home', 24, 2)} Economía</dt><dd>${f.eco}</dd><dt>${icon('chart', 24, 2)} Bolsa</dt><dd>${f.bolsa}</dd></dl><div class="chips">${f.sec.map((s) => `<span class="chip">${s}</span>`).join('')}</div></div>`; }).join('');
    const html = `<div class="fstack">${cards}</div><div class="card glass wstrip" style="left:96px;top:780px;width:1160px">${waveSVG({ ...WS, extra: marks + '<circle class="wdot" r="18" cx="0" cy="0"/>' })}</div>`;
    const { el, tt, q, qa } = open(ctx, t, { id: 's07', title: 'Las cuatro fases', kick: 'Ciclos económicos · CFA Institute', pal: 'dawn', sets: ['city'], html });
    setS(ctx, 'city', t, { ...CITY0, lt: 1 }, 0.6);
    cam(ctx, 'city', t + 0.2, { ...CITY_CAM.right, dist: 29, shift: 400 }, 1.8);
    const ws = q('.wstrip'), svg = ws.querySelector('svg'), dot = svg.querySelector('.wdot'), fc = qa('.fcard'), pm = [...svg.querySelectorAll('.pm')];
    ctx.show(ws, t + 0.9, { y: 30 });
    svg.querySelector('.trend').style.opacity = 0.35;
    drawIn(ctx, svg, t + 1.2, { d: 1.8 });
    ctx.show(pm, t + 2.4, { y: 10, st: 0.15, d: 0.5, s: 0.7 });
    ctx.M.set(dot, { autoAlpha: 0 }, t);
    t = ctx.stop(Math.max(tt, t + 3.4));
    FASE.forEach((f, i) => {
      const [x, y] = wavePt(WS, 0.125 + i * 0.25);
      if (i) ctx.hide(fc[i - 1], t, 0.35);
      ctx.show(fc[i], t + 0.3, { x: -30, y: 0, d: 0.6 });
      ctx.show([...fc[i].querySelectorAll('.chip')], t + 0.8, { y: 12, st: 0.1, d: 0.4 });
      ctx.M.to(dot, { autoAlpha: 1, attr: { cx: x, cy: y }, fill: PHASES[f.ph].col, duration: 1.0, ease: 'inout' }, t);
      pm.forEach((m, k) => ctx.M.to(m, { opacity: k === i ? 1 : 0.4, duration: 0.4 }, t));
      setS(ctx, 'city', t + 0.2, phaseCity(f.ph), 1.6, 'inout');
      if (f.ph === 3) { ctx.valu.set(t + 0.4, { brow: 1 }, 0.4); ctx.sfx(t + 0.4, 'whoosh'); } else ctx.valu.set(t + 0.4, { brow: 0 }, 0.4);
      if (f.ph === 0) ctx.valu.act(t + 1.0, 'cheer', 1.2);
      t = ctx.stop(t + 2.0);
    });
    return t;
  },
};

// ---------- d01 · Reglas del Efecto dominó ----------
const d01 = {
  build(ctx, t) {
    const card = dynCardHTML({
      kick: 'Dinámica · Efecto dominó', title: 'Efecto dominó', icon: 'users', style: 'left:96px;top:290px;width:980px',
      meta: [['users', 'Equipos de dos'], ['wheel', '4 equipos al azar'], ['coins', `$${DOM_VALUE} por equipo`], ['timer', '5 min por situación']],
      steps: ['Formen <b>equipos de dos</b>.', 'La ruleta elige a un alumno: <b>pasa su equipo</b>.', 'Dos participaciones en ciclos y dos más durante la clase.'],
      buttons: [{ dyn: 'ruleta', label: '¿Qué equipo?', value: DOM_VALUE, reason: 'Efecto dominó', cls: 'gold' }, { dyn: 'marcador', label: 'Marcador', cls: 'ghost' }],
    });
    const chain = `<div class="dchain glass-dark"><div class="dc0"><small>Situación</small><b>¿Qué pasa si…?</b></div>${DOM_NODES.map((n, i) => `<i class="dca">${icon('arrow', 28, 2.4)}</i><div class="dcn" style="--nc:${n.col}"><span>${icon(n.ic, 30, 2)}</span><b>${n.name}</b></div>`).join('')}<i class="dca">${icon('arrow', 28, 2.4)}</i><div class="dcn x"><span>${icon('spark', 30, 2)}</span><b>¿Más fichas?</b></div></div>
      <div class="why glass-dark dthen"><b>Y después, la realidad:</b> en el simulador vemos qué pasa de verdad con cada ficha.</div>`;
    const { el, tt, q } = open(ctx, t, { id: 'd01', title: 'Efecto dominó', kick: 'Dinámica · 4 participaciones', pal: 'navy', sets: [], html: card + chain, look: 'casual', curtain: '#04111b', fx: { dust: 0.9, bokeh: 0.5 } });
    const c = q('.dyn-card'), ch = q('.dchain'), th = q('.dthen');
    showCard(ctx, c, t + 1.0);
    ctx.valu.act(t + 1.6, 'cheer', 1.2);
    t = ctx.stop(Math.max(tt, t + 2.6));
    ctx.hide(c, t, 0.4);
    ctx.show(ch, t + 0.3, { y: 30 });
    const parts = [...ch.children];
    ctx.show(parts, t + 0.6, { y: -40, r: -14, st: 0.16, d: 0.5, ease: 'back.out(1.8)' });
    parts.forEach((p, i) => { if (p.classList.contains('dcn')) ctx.sfx(t + 0.6 + i * 0.16, 'tick'); });
    t = ctx.stop(t + 2.6);
    ctx.show(th, t + 0.2, { y: 20 });
    ctx.show(c, t + 0.2, { y: 0, d: 0.5 });
    ctx.M.to(c, { y: 360, scale: 0.86, transformOrigin: '0 0', duration: 0.01 }, t + 0.19);
    ctx.valu.act(t + 0.6, 'point', 1.2);
    return ctx.stop(t + 2.0);
  },
};
const dom = { build: dominoSlide };

// ---------- s08 · Simulador del ciclo ----------
function nextPh(cur, ph) { const base = Math.floor(cur / 4) * 4; let v = base + ph; if (v < cur - 0.001) v += 4; return v; }
const s08 = {
  build(ctx, t, S) {
    const sim = citySim({
      state0: { ph: 0.6 }, fin: 'cetes',
      controls: [{ k: 'ph', label: 'Fase del ciclo', min: 0, max: 4, step: 0.01, minL: 'Recuperación', maxL: 'Recuperación', fmt: (v) => phaseName(v) }],
      buttons: [1, 2, 3, 0].map((ph) => ({ label: PHASES[ph].name, st: (st) => ({ ph: nextPh(st.ph, ph) }) })),
      normalize: (st) => { st.ph = ((st.ph % 4) + 4) % 4; if (st.ph > 3.999) st.ph = 0; },
      steps: [{ ph: 0.6 }, (st) => ({ ph: nextPh(st.ph, 1) }), (st) => ({ ph: nextPh(st.ph, 2) }), (st) => ({ ph: nextPh(st.ph, 3) }), (st) => ({ ph: nextPh(st.ph, 4 % 4) })],
      econ: (st) => cycleEcon(st.ph),
      ctrlNote: 'La bolsa ya descuenta lo que viene: mira ~un tercio de fase adelante.',
    });
    return simSlide(ctx, t, S, sim, { pal: 'dawn' });
  },
};

// ---------- s09 · El reloj del ciclo ----------
const CLOCK = [[0, 'Recuperación', 'Temprana', ['Discrecional', 'Tecnología', 'Industriales']], [1, 'Expansión', 'Media', ['Tecnología', 'Discrecional', 'Industriales']], [2, 'Auge', 'Tardía', ['Energía', 'Materiales', 'Defensivos']], [3, 'Recesión', 'Contracción', ['Consumo básico', 'Salud', 'Serv. públicos']]];
const s09 = {
  build(ctx, t) {
    const R = 250, cx = 300, cy = 300;
    const quad = CLOCK.map(([ph, n, sub, secs], i) => {
      const a0 = -Math.PI / 2 + i * Math.PI / 2, a1 = a0 + Math.PI / 2, am = (a0 + a1) / 2;
      const p = (a, r) => `${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)}`;
      return `<path class="qd" data-i="${i}" d="M${cx} ${cy} L${p(a0, R)} A${R} ${R} 0 0 1 ${p(a1, R)} Z" fill="${PHASES[ph].col}"/><text class="qn" x="${(cx + R * 0.58 * Math.cos(am)).toFixed(1)}" y="${(cy + R * 0.58 * Math.sin(am)).toFixed(1)}">${n}</text><text class="qs" x="${(cx + R * 0.58 * Math.cos(am)).toFixed(1)}" y="${(cy + R * 0.58 * Math.sin(am) + 32).toFixed(1)}">${sub}</text>`;
    }).join('');
    const svg = `<svg class="clock" viewBox="0 0 600 600" width="600" height="600">${quad}<circle cx="${cx}" cy="${cy}" r="58" class="hub"/><g class="hand" style="transform-origin:${cx}px ${cy}px"><path d="M${cx - 10} ${cy} L${cx} ${cy - 210} L${cx + 10} ${cy} Z"/></g><circle cx="${cx}" cy="${cy}" r="16" class="pin"/></svg>`;
    const lead = CLOCK.map(([ph, n, , secs], i) => `<div class="cl glass" data-i="${i}" style="--cc:${PHASES[ph].col}"><b>${n}</b><div class="chips">${secs.map((s) => `<span class="chip">${s}</span>`).join('')}</div></div>`).join('');
    const html = `<div class="clockwrap">${svg}</div><div class="clead">${lead}</div>
      ${ccard({ cls: 'tact', style: 'left:1240px;top:300px;width:600px', cc: '#2E9E7A', ic: 'lever', h: 'Asignación táctica', p: 'Ajustes <b>temporales</b> hacia los sectores con viento a favor, sobre la estructura de largo plazo del Módulo 6. Sin abandonar la diversificación.' })}
      ${ccard({ cls: 'trap', style: 'left:1240px;top:640px;width:600px', cc: '#F2A33A', ic: 'alert', h: 'La trampa del auge', p: 'Perseguir a los ganadores de la expansión justo cuando pierden impulso. Señal: el <b>ritmo de alzas de tasas</b>.' })}`;
    const { el, tt, q, qa } = open(ctx, t, { id: 's09', title: 'El reloj del ciclo', kick: 'Fidelity · rotación sectorial desde 1962', pal: 'dawn', sets: [], html });
    const cw = q('.clockwrap'), hand = cw.querySelector('.hand'), cl = qa('.cl');
    ctx.show(cw, t + 0.8, { s: 0.8, y: 0, d: 0.9, ease: 'back.out(1.4)' });
    ctx.show([...cw.querySelectorAll('.qd, .qn, .qs')], t + 1.0, { y: 0, s: 0.9, st: 0.06, d: 0.4 });
    ctx.show(cl, t + 1.6, { x: -20, y: 0, st: 0.15, d: 0.5 });
    ctx.M.fromTo(hand, { rotation: -20 }, { rotation: 360 + 45, duration: 3.2, ease: 'inout', immediateRender: false }, t + 1.4);
    t = ctx.stop(Math.max(tt, t + 4.6));
    showCard(ctx, q('.tact'), t);
    t = ctx.stop(t + 1.6);
    ctx.M.to(hand, { rotation: 360 + 225, duration: 1.4, ease: 'inout' }, t);
    ctx.M.to(cl[2], { scale: 1.05, duration: 0.5, ease: 'back.out(2)' }, t + 1.2);
    showCard(ctx, q('.trap'), t + 0.6);
    ctx.valu.set(t + 0.8, { brow: 1 }, 0.4);
    ctx.valu.set(t + 2.4, { brow: 0 }, 0.4);
    return ctx.stop(t + 2.6);
  },
};

// ---------- s10 · 2008 ----------
// S&P 500 en base 100 (máximo de octubre de 2007); cierres mensuales aproximados y el mínimo intradía de marzo de 2009
const SP = [[0, 99], [3, 88], [6, 89], [9, 81], [11, 75], [12, 62], [13, 57], [14, 58], [15, 53], [16, 47], [17, 43.2], [18, 51], [20, 59], [23, 68], [26, 71], [29, 75]];
const s10 = {
  build(ctx, t) {
    const chart = lineChart({ w: 1120, h: 520, x0: 0, x1: 29, y0: 30, y1: 105, cls: 'onlight', series: [{ pts: SP, col: '#E8492F', w: 7 }],
      yt: [[100, '100'], [75, '75'], [50, '50']], xt: [[0, 'oct 2007'], [11, 'sep 2008'], [17, 'mar 2009'], [29, 'mar 2010']],
      marks: [{ x: 11, label: 'Quiebra de Lehman', col: '#0A2B42', y: 98 }], dots: [{ x: 17, y: 43.2, col: '#E8492F', label: 'más de −50 %', dy: 44, dx: -20, anchor: 'end' }] });
    const html = `<div class="card glass chart8" style="left:96px;top:280px;width:1180px"><h5>S&amp;P 500 · base 100 en el máximo <small>datos aproximados</small></h5>${chart}</div>
      ${ccard({ cls: 'c1', style: 'left:1320px;top:290px;width:520px', cc: '#E8492F', ic: 'home', h: 'Subprime → Lehman', p: 'Colapso de las hipotecas de alto riesgo y quiebra de Lehman Brothers, septiembre de 2008.' })}
      ${ccard({ cls: 'c2', style: 'left:1320px;top:560px;width:520px', cc: '#2E9E7A', ic: 'shield', h: 'Defensivos', p: 'Consumo básico y salud cayeron <b>bastante menos</b> que el mercado.' })}
      <div class="quote glass-dark"><p>«Sé temeroso cuando otros son codiciosos, y codicioso cuando otros son temerosos.»</p><small>Warren Buffett · The New York Times, 2008</small><em>El error más caro: vender en pánico cerca del mínimo.</em></div>`;
    const { el, tt, q } = open(ctx, t, { id: 's10', title: '2008 · La Gran Recesión', kick: 'Ciclos · ejemplo histórico', pal: 'dawn', sets: [], html });
    const ch = q('.chart8'), svg = ch.querySelector('svg');
    ctx.show(ch, t + 0.8, { y: 30 });
    showCard(ctx, q('.c1'), t + 1.2);
    ctx.show(svg.querySelector('.mark'), t + 1.6, { y: 0, d: 0.5 });
    const path = svg.querySelector('.ln-path'); path.style.strokeDasharray = '1 1';
    ctx.M.fromTo(path, { strokeDashoffset: 1 }, { strokeDashoffset: 1 - 11 / 29, duration: 1.6, ease: 'inout', immediateRender: false }, t + 1.4);
    t = ctx.stop(Math.max(tt, t + 3.2));
    ctx.M.to(path, { strokeDashoffset: 1 - 17.5 / 29, duration: 1.6, ease: 'power2.in' }, t);
    ctx.show(svg.querySelector('.dot'), t + 1.5, { s: 0.5, y: 0, d: 0.5, ease: 'back.out(2)' });
    ctx.sfx(t + 1.5, 'boing');
    showCard(ctx, q('.c2'), t + 1.8);
    ctx.valu.set(t + 0.3, { brow: 1 }, 0.4);
    t = ctx.stop(t + 3.0);
    ctx.M.to(path, { strokeDashoffset: 0, duration: 1.4, ease: 'inout' }, t);
    ctx.show(q('.quote'), t + 0.4, { y: 30 });
    ctx.valu.set(t + 0.4, { brow: 0 }, 0.4);
    ctx.valu.act(t + 1.0, 'nod', 1.0);
    return ctx.stop(t + 2.4);
  },
};

// ---------- s11 · La bolsa se adelanta ----------
const ECO = Array.from({ length: 25 }, (_, i) => [i, 60 - 26 * Math.exp(-Math.pow((i - 12) / 4.2, 2)) + i * 0.6]);
const MKT = Array.from({ length: 25 }, (_, i) => [i, 66 - 30 * Math.exp(-Math.pow((i - 7.5) / 3.6, 2)) + i * 1.0]);
const s11 = {
  build(ctx, t) {
    const chart = lineChart({ w: 1200, h: 520, x0: 0, x1: 24, y0: 25, y1: 95, cls: 'onlight', pad: { r: 150 }, series: [{ pts: MKT, col: '#1A84C4', w: 7, label: 'Bolsa', lx: 24, ly: 90 }, { pts: ECO, col: '#2E9E7A', w: 7, label: 'Economía', lx: 24, ly: 74 }],
      yt: [], xt: [[0, 'meses →'], [7.5, ''], [12, '']], dots: [{ x: 7.5, y: 36.5, col: '#1A84C4', label: 'mínimo de la bolsa', dy: 52, anchor: 'middle', dx: 0 }, { x: 12, y: 41.2, col: '#2E9E7A', label: 'mínimo de la economía', dy: 52, anchor: 'middle', dx: 60 }],
      extra: ({ X, Y }) => `<g class="lag"><path d="M${X(7.5)} ${Y(30)} L${X(12)} ${Y(30)}" marker-end="url(#ah)"/><text x="${(X(7.5) + X(12)) / 2}" y="${Y(30) + 40}">3 a 6 meses</text></g><defs><marker id="ah" markerWidth="10" markerHeight="10" refX="6" refY="5" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#0A2B42"/></marker></defs>` });
    const html = `<div class="card glass chart11" style="left:96px;top:280px;width:1260px">${chart}</div>
      ${ccard({ cls: 'c1', style: 'left:1390px;top:300px;width:460px', cc: '#1A84C4', ic: 'clock', h: '3 a 6 meses', p: 'La bolsa suele tocar fondo <b>antes</b> que la economía (AnalystPrep, 2023).' })}
      ${ccard({ cls: 'c2', style: 'left:1390px;top:548px;width:460px', cc: '#2E9E7A', ic: 'alert', h: 'El error contrario', p: 'Esperar a que todas las noticias suenen bien. Al arranque lideran discrecional, tecnología e industriales.' })}`;
    const { el, tt, q } = open(ctx, t, { id: 's11', title: 'La bolsa se adelanta', kick: 'Ciclos · recuperación', pal: 'dawn', sets: [], html });
    const ch = q('.chart11'), svg = ch.querySelector('svg');
    ctx.show(ch, t + 0.8, { y: 30 });
    drawIn(ctx, svg, t + 1.1, { d: 2.2, st: 0.4 });
    t = ctx.stop(Math.max(tt, t + 3.8));
    ctx.show([...svg.querySelectorAll('.dot')], t, { s: 0.5, y: 0, st: 0.5, d: 0.5, ease: 'back.out(2)' });
    ctx.show(svg.querySelector('.lag'), t + 1.1, { x: -20, y: 0 });
    showCard(ctx, q('.c1'), t + 1.3);
    t = ctx.stop(t + 2.6);
    showCard(ctx, q('.c2'), t);
    ctx.valu.act(t + 0.5, 'nod', 1.0);
    return ctx.stop(t + 1.8);
  },
};

// ---------- s12 · Ningún ciclo es igual ----------
const s12 = {
  build(ctx, t) {
    const zz = Array.from({ length: 41 }, (_, i) => [i, 50 + 20 * Math.sin(i / 3.2) * (i > 18 && i < 26 ? 0.25 : 1) + (i > 30 ? -8 : 0)]);
    const html = `<div class="card glass chart12" style="left:96px;top:300px;width:1000px">${lineChart({ w: 940, h: 320, x0: 0, x1: 40, y0: 20, y1: 80, cls: 'onlight', series: [{ pts: zz, col: '#2E9E7A', w: 6 }], yt: [], xt: [], bands: [{ x0: 18, x1: 26, label: 'se salta una fase', col: 'rgba(242,163,58,.18)' }, { x0: 30, x1: 36, label: 'regresa', col: 'rgba(232,73,47,.14)' }] })}<small class="cap">Ilustración: el ciclo típico de Fidelity es hipotético.</small></div>
      ${ccard({ cls: 'c1', style: 'left:1140px;top:300px;width:700px', cc: '#2E9E7A', ic: 'percent', h: 'Un marco de probabilidades', p: 'Sirve para <b>ajustar poco a poco</b> la cartera, nunca para apostar todo o nada.', chips: ['Gradual', 'Diversificado', 'Con evidencia'] })}`;
    const { el, tt, q } = open(ctx, t, { id: 's12', title: 'Ningún ciclo es igual', kick: 'Ciclos · advertencia', pal: 'dawn', sets: [], html });
    const ch = q('.chart12');
    ctx.show(ch, t + 0.8, { y: 30 });
    drawIn(ctx, ch.querySelector('svg'), t + 1.1, { d: 2.4 });
    ctx.show([...ch.querySelectorAll('.band')], t + 2.4, { y: 0, st: 0.4, d: 0.5 });
    t = ctx.stop(Math.max(tt, t + 3.6));
    showCard(ctx, q('.c1'), t);
    ctx.valu.act(t + 0.6, 'nod', 1.0);
    return ctx.stop(t + 1.8);
  },
};

export default { s01, s02, s03, s04, s05, s06, s07, d01, d02: dom, d03: dom, s08, s09, s10, s11, s12 };
void SECTORS; void CHAPTERS;
