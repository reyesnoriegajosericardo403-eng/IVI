// Bloque D: ¿qué vamos a usar? (portales, TradingView, bróker), uso de plataforma GBM y cierre.
import { ml, icon } from '../ui.js';
import { PAL, divider, useSets, cam, setS, titleHTML, showTitle, ccard, showCard, CORNER, valuAt } from './common.js';
import { open } from './b.js';
import { REFERENCES } from '../content.js';

// ---------- s19 · portada del capítulo 2 ----------
const s19 = {
  build(ctx, t) {
    const d = divider(ctx, t, { id: 's19', n: 2, title: '¿Qué vamos\na usar?', pal: 'brick', sub: 'Dónde informarnos, dónde ver gráficas y dónde operar', emblem: 'box' });
    ctx.valu.unsay(t);
    ctx.valu.set(t, { on: 1, point: 0, think: 0, hold: 0, lupa: 0, jacket: 0, brow: 0, lookX: 0, lookY: 0, follow: 1 }, 0.3);
    ctx.valu.to(t + 0.2, { x: 1760, y: 1010, h: 260, yaw: -25 }, 1.4);
    ctx.valu.act(t + 3.0, 'hop', 0.7);
    return ctx.stop(d.t + 0.3);
  },
};

// ---------- s20 · Portales de noticias ----------
const s20 = {
  build(ctx, t) {
    const CAMD = { az: 0, el: 12, dist: 14.5, tx: 0, ty: 2.6, tz: 0, shift: 0 };
    const { el, tt } = open(ctx, t, {
      id: 's20', title: 'Portales de noticias', kick: 'Herramienta 1 de 3', pal: 'white', sets: ['desk'], curtain: '#ffffff',
      camFrom: { ...CAMD, dist: 19, m0: 0, m1: 0, ring: 0, focus: -1, l_m0: 0, l_m1: 0 },
      html: ccard({ h: 'Sitios web de información financiera', ic: 'news', cc: '#8E3F3F', style: 'left:96px;top:850px;width:1380px', p: 'Reúnen <b>noticias</b>, <b>precios</b>, <b>indicadores</b> y <b>datos de las empresas</b>.' }),
    });
    const card = el.querySelector('.card');
    cam(ctx, 'desk', t + 0.3, CAMD, 2.6, 'inout');
    showCard(ctx, card, t + 1.4);
    t = ctx.stop(Math.max(tt, t + 2.8));
    // clic 1: primer portal
    ctx.hide(card, t, 0.4);
    cam(ctx, 'desk', t, { az: 10, el: 8, dist: 9.5, tx: -2.3, ty: 2.7, shift: 0 }, 1.5, 'inout');
    setS(ctx, 'desk', t + 0.6, { m0: 1, focus: 0 }, 0.4);
    setS(ctx, 'desk', t + 1.0, { l_m0: 1 }, 0.5);
    ctx.sfx(t + 0.6, 'tick');
    ctx.valu.set(t + 0.3, { lookX: -0.6, lookY: 0.3, follow: 0 }, 0.4);
    t = ctx.stop(t + 2.4);
    // clic 2: el que más usaremos (círculo rojo)
    setS(ctx, 'desk', t, { l_m0: 0 }, 0.3);
    cam(ctx, 'desk', t, { az: -10, el: 8, dist: 10.5, tx: 2.3, ty: 3.0 }, 1.5, 'inout');
    setS(ctx, 'desk', t + 0.6, { m1: 1, focus: 1 }, 0.4);
    setS(ctx, 'desk', t + 1.2, { ring: 1 }, 1.0, 'inout');
    setS(ctx, 'desk', t + 1.8, { l_m1: 1 }, 0.5);
    ctx.sfx(t + 0.6, 'tick');
    ctx.valu.set(t + 0.3, { lookX: 0.4, lookY: 0.3 }, 0.4);
    ctx.valu.say(t + 2.2, '¡Este lo usaremos <em>mucho</em>!', { side: 'left', dy: -30, w: 320 });
    return ctx.stop(t + 3.4);
  },
};

// ---------- s21 · Cómo usar un portal ----------
const STEPS = [
  ['search', 'Consultar', 'Revisa la información en <b>más de una fuente</b>: por ejemplo, Yahoo Finance e Investing.com.'],
  ['swap', 'Comparar fuentes y fechas', 'Una noticia <b>vieja</b> o de <b>un solo lado</b> puede engañarte.'],
  ['eye', 'Entender el contexto', '¿Por qué se movió el precio? ¿Es algo de <b>la empresa</b> o de <b>todo el mercado</b>?'],
  ['check', 'Verifica la fuente antes de actuar', 'La regla de oro.'],
];
const s21 = {
  build(ctx, t) {
    const { el, tt, qa } = open(ctx, t, {
      id: 's21', title: 'Cómo usar un portal de noticias', kick: 'Herramienta 1 de 3 · El método', pal: 'white', sets: ['desk'],
      valu: { x: 1640, y: 1010, h: 400, yaw: -18 }, valuSet: { lupa: 1 },
      html: `<div class="def" style="top:330px;width:1100px">${ml('Noticias y datos para <b>investigar antes de decidir</b>.')}</div>` +
        `<div class="stepper4">${STEPS.map(([ic, h, p], i) => `<div class="st glass ${i === 3 ? 'gold' : ''}"><i>${i + 1}</i><span class="si">${icon(ic, 34, 1.8)}</span><div><h4>${h}</h4><p>${p}</p></div></div>`).join('')}</div>`,
    });
    const sts = qa('.st');
    cam(ctx, 'desk', t + 0.3, { az: -16, el: 10, dist: 16, tx: 0.6, ty: 2.8, shift: 640, m0: 1, m1: 1, ring: 1, focus: -1, l_m0: 0, l_m1: 0 }, 2.0, 'inout');
    ctx.reveal(el.querySelector('.def'), t + 1.2);
    ctx.valu.act(t + 1.6, 'nod', 0.9);
    t = ctx.stop(Math.max(tt, t + 2.4));
    sts.forEach((s, i) => {
      ctx.show(s, t + 0.1, { x: -40, y: 0, d: 0.7 });
      ctx.sfx(t + 0.1, i === 3 ? 'chime' : 'tick');
      if (i === 0) ctx.valu.set(t + 0.2, { lookX: -0.5, follow: 0 }, 0.4);
      if (i === 3) { ctx.valu.set(t + 0.4, { lupa: 0, lookX: 0, follow: 1 }, 0.4); ctx.valu.act(t + 0.9, 'cheer', 1.2); }
      t = ctx.stop(t + (i === 3 ? 2.4 : 1.6));
    });
    return t;
  },
};

// ---------- s22 · Plataforma de análisis técnico ----------
const s22 = {
  build(ctx, t) {
    const CAMC = { az: 0, el: 4, dist: 30, tx: 0, ty: 4.8, tz: 0, shift: 420 };
    const bub = (txt, x, y, col) => `<div class="cbub glass" style="left:${x}px;top:${y}px"><span class="av" style="background:${col}"></span>${txt}</div>`;
    const { el, tt, qa } = open(ctx, t, {
      id: 's22', title: 'Plataforma de análisis técnico', kick: 'Herramienta 2 de 3', pal: 'white', sets: ['charts'], curtain: '#ffffff',
      camFrom: { ...CAMC, dist: 36, bars: 0, pv: 0, candles: 0, cdraw: 0, vol: 0, lensP: 0, lensV: 0, lensT: 0, future: 0, l_b1: 0, l_b2: 0, l_gain: 0, l_val: 0, l_pre: 0, l_z1: 0, l_z2: 0, l_z3: 0, l_lp: 0, l_lv: 0, l_lt: 0 },
      html: ccard({ h: 'TradingView', ic: 'candle', cc: '#1A84C4', style: 'left:96px;top:300px;width:700px', p: 'La usaremos para el <b>análisis gráfico</b>: las gráficas de casi cualquier activo.' }) +
        ccard({ h: 'También es una red social', ic: 'users', cc: '#8E3F3F', style: 'left:96px;top:600px;width:700px', p: 'Inversionistas que publican sus análisis y opinan sobre las gráficas.' }) +
        bub('«¿Rebota en esta zona?»', 980, 330, '#7B5CC4') + bub('«Mucho volumen hoy»', 1420, 470, '#E07B39') + bub('«Mi idea: tendencia de alza»', 1080, 700, '#2E8B57'),
    });
    const [c1, c2] = [...el.querySelectorAll('.card')];
    cam(ctx, 'charts', t + 0.3, CAMC, 2.4, 'inout');
    setS(ctx, 'charts', t + 0.4, { candles: 1 }, 0.8);
    setS(ctx, 'charts', t + 0.8, { cdraw: 1 }, 2.4, 'none');
    setS(ctx, 'charts', t + 2.0, { vol: 1 }, 1.4, 'none');
    showCard(ctx, c1, t + 1.2);
    t = ctx.stop(Math.max(tt, t + 3.2));
    showCard(ctx, c2, t + 0.1);
    ctx.show(qa('.cbub'), t + 0.5, { y: 20, s: 0.8, st: 0.35, ease: 'back.out(2)' });
    ctx.sfx(t + 0.5, 'pop'); ctx.sfx(t + 0.85, 'pop'); ctx.sfx(t + 1.2, 'pop');
    ctx.valu.act(t + 1.0, 'nod', 0.9);
    return ctx.stop(t + 2.4);
  },
};

// ---------- s23 · Análisis gráfico en TradingView ----------
const candleSVG = `<svg viewBox="0 0 520 230" width="520" height="230" class="anat"><g font-family="Open Sans" font-weight="700" font-size="20" fill="#1d3346">
  <line x1="110" y1="20" x2="110" y2="210" stroke="#1A84C4" stroke-width="5"/><rect x="85" y="60" width="50" height="110" rx="6" fill="#1A84C4"/>
  <text x="150" y="26">Máximo</text><text x="150" y="66">Cierre</text><text x="150" y="172">Apertura</text><text x="150" y="214">Mínimo</text>
  <line x1="390" y1="20" x2="390" y2="210" stroke="#E2556A" stroke-width="5"/><rect x="365" y="60" width="50" height="110" rx="6" fill="#E2556A"/>
  <text x="430" y="66">Apertura</text><text x="430" y="172">Cierre</text></g>
  <text x="58" y="20" font-family="Open Sans" font-weight="800" font-size="20" fill="#1A84C4" text-anchor="end">↑</text></svg>`;
const s23 = {
  build(ctx, t) {
    const CAMC = { az: 0, el: 4, dist: 27, tx: 0, ty: 4.6, tz: 0, shift: -340 };
    const { el, tt } = open(ctx, t, {
      id: 's23', title: 'Análisis gráfico en TradingView', kick: 'Herramienta 2 de 3', pal: 'white', sets: ['charts'],
      html: ccard({ h: 'Cada vela es un periodo', ic: 'candle', cc: '#1A84C4', style: 'left:1180px;top:300px;width:660px', p: 'Con la gráfica observamos <b>cómo se ha movido</b> un activo.' }) +
        ccard({ h: '1 · Precio', ic: 'tag', cc: '#1A84C4', style: 'left:1180px;top:300px;width:660px', p: 'Dónde abrió, dónde cerró, el máximo y el mínimo. <b style="color:#1A84C4">Azul</b> si cerró arriba; <b style="color:#E2556A">roja</b> si cerró abajo.', html: candleSVG }) +
        ccard({ h: '2 · Volumen', ic: 'chart', cc: '#7B5CC4', style: 'left:1180px;top:300px;width:660px', p: 'Las barras de abajo: <b>cuántas acciones se negociaron</b> en cada periodo.' }) +
        ccard({ h: '3 · Periodo', ic: 'clock', cc: '#E07B39', style: 'left:1180px;top:300px;width:660px', p: 'Cada vela puede ser de:', chips: ['1 minuto', '1 día', '1 semana', '1 mes'] }) +
        ccard({ h: 'Muy importante', ic: 'alert', cc: '#c0392b', style: 'left:1180px;top:300px;width:660px', p: 'El gráfico muestra <b>el pasado</b>; <b>no asegura el futuro</b>.' }),
    });
    const C = [...el.querySelectorAll('.card')];
    cam(ctx, 'charts', t + 0.2, CAMC, 1.6, 'inout');
    setS(ctx, 'charts', t, { candles: 1, cdraw: 1, vol: 0, lensP: 0, lensV: 0, lensT: 0, future: 0 }, 0.6);
    showCard(ctx, C[0], t + 1.0);
    t = ctx.stop(Math.max(tt, t + 2.2));
    const parts = [[{ lensP: 1 }, { l_lp: 1 }], [{ vol: 1, lensV: 1 }, { l_lv: 1 }], [{ lensT: 1 }, { l_lt: 1 }], [{ future: 1, lensP: 0, lensV: 0, lensT: 0 }, { l_lp: 0, l_lv: 0, l_lt: 0 }]];
    parts.forEach(([a, b], i) => {
      ctx.hide(C[i], t, 0.3);
      setS(ctx, 'charts', t + 0.2, a, i === 1 ? 1.4 : 0.8, i === 1 ? 'none' : 'out');
      setS(ctx, 'charts', t + 0.6, b, 0.5);
      showCard(ctx, C[i + 1], t + 0.5);
      ctx.sfx(t + 0.2, i === 3 ? 'thump' : 'whoosh');
      if (i === 3) { ctx.valu.set(t + 0.4, { brow: 0.6 }, 0.3); ctx.valu.act(t + 0.8, 'shake', 1.0); }
      t = ctx.stop(t + 2.4);
    });
    ctx.valu.set(t, { brow: 0 }, 0.3);
    return t;
  },
};

// ---------- s24 · Bróker ----------
const s24 = {
  build(ctx, t) {
    const CAMT = { az: -14, el: 8, dist: 23, tx: 0, ty: 4.9, tz: 0, shift: 420 };
    const { el, tt } = open(ctx, t, {
      id: 's24', title: 'Bróker', kick: 'Herramienta 3 de 3', pal: 'white', sets: ['broker'], curtain: '#ffffff',
      camFrom: { ...CAMT, dist: 26, ty: 6, nodes: 0, path: 0, assets: 0, pickA: 0, send: 0, route: 0, counter: 0, match: 0, tower: 0, l_c: 0, l_g: 0, l_m: 0, l_cnbv: 0 },
      html: ccard({ h: 'Bróker o casa de bolsa', ic: 'bank', cc: '#3A3833', style: 'left:96px;top:300px;width:760px', p: 'En este curso usaremos <b>GBM</b>.' }) +
        ccard({ h: 'GBM · Grupo Bursátil Mexicano', ic: 'shield', cc: '#3A3833', style: 'left:96px;top:300px;width:760px', p: 'Intermediario <b>autorizado por la CNBV</b> para comprar y vender valores <b>por cuenta de sus clientes</b> en la bolsa.', chips: ['BMV', 'BIVA', 'Ley del Mercado de Valores'] }),
    });
    const [c0, c1] = [...el.querySelectorAll('.card')];
    cam(ctx, 'broker', t + 0.3, CAMT, 3.0, 'inout');
    setS(ctx, 'broker', t + 0.6, { tower: 1 }, 1.4);
    ctx.sfx(t + 0.8, 'whoosh');
    showCard(ctx, c0, t + 1.6);
    t = ctx.stop(Math.max(tt, t + 3.2));
    ctx.hide(c0, t, 0.3);
    showCard(ctx, c1, t + 0.4);
    setS(ctx, 'broker', t + 0.8, { l_cnbv: 1 }, 0.5);
    cam(ctx, 'broker', t, { az: -8, dist: 21, ty: 4.7 }, 2.0, 'inout');
    ctx.valu.act(t + 1.2, 'nod', 0.9);
    return ctx.stop(t + 2.6);
  },
};

// ---------- s25 · Bróker: tu acceso al mercado ----------
const s25 = {
  build(ctx, t) {
    const B = ctx.sets.broker;
    const CAMW = { az: 0, el: 12, dist: 33, tx: 1.2, ty: 4.9, tz: 0, shift: 0 };
    const strip = (inner) => `<div class="card glass cc strip" style="left:96px;top:880px;width:1480px">${inner}</div>`;
    const { el, tt } = open(ctx, t, {
      id: 's25', title: 'Bróker: tu acceso al mercado', kick: 'Herramienta 3 de 3', pal: 'white', sets: ['broker'],
      html: strip(`<p style="margin:0">Una <b>orden</b> recorre tres pasos.</p>`) +
        strip(`<p style="margin:0"><b>1 · Eliges un activo</b> dentro de tu cuenta de inversión: una acción, un ETF o una FIBRA.</p>`) +
        strip(`<p style="margin:0"><b>2 · Envías una orden.</b> El bróker (GBM) recibe tu instrucción, por ejemplo «comprar», y la tramita al mercado.</p>`) +
        strip(`<p style="margin:0"><b>3 · Busca contraparte.</b> Se cruza con una orden contraria de otro participante: tu compra con su venta.</p>`) +
        strip(`<div class="eq" style="font-size:30px"><span class="b navy">Tu cuenta de inversión</span><span>→</span><span class="b" style="background:#3A3833;color:#fff">GBM · intermediario</span><span>→</span><span class="b" style="background:#1A84C4;color:#fff">Mercado</span></div><p style="margin-top:14px">${icon('alert', 26)} Antes de operar, revisa siempre <b>costos y condiciones</b>.</p>`),
    });
    const C = [...el.querySelectorAll('.card')];
    setS(ctx, 'broker', t, { tower: 1, l_cnbv: 0 }, 0.4);
    cam(ctx, 'broker', t + 0.2, CAMW, 2.4, 'inout');
    setS(ctx, 'broker', t + 0.8, { nodes: 1 }, 1.2);
    setS(ctx, 'broker', t + 1.6, { l_c: 1, l_g: 1, l_m: 1 }, 0.6);
    showCard(ctx, C[0], t + 1.6);
    t = ctx.stop(Math.max(tt, t + 3.0));
    // 1 · eliges un activo
    ctx.hide(C[0], t, 0.3);
    setS(ctx, 'broker', t, { l_c: 0, l_g: 0, l_m: 0 }, 0.3);
    cam(ctx, 'broker', t, { az: 10, el: 10, dist: 16, tx: -8.0, ty: 2.8, shift: 0 }, 1.6, 'inout');
    ctx.M.to(B.S, { assets: 1, duration: 1.0, ease: 'none' }, t + 0.8);
    setS(ctx, 'broker', t + 2.0, { pickA: 1 }, 0.5, 'back.out(2)');
    showCard(ctx, C[1], t + 0.6);
    ctx.sfx(t + 2.0, 'pop');
    t = ctx.stop(t + 3.0);
    // 2 · envías una orden
    ctx.hide(C[1], t, 0.3);
    setS(ctx, 'broker', t, { path: 0.5 }, 0.8, 'inout');
    cam(ctx, 'broker', t, { az: 0, el: 10, dist: 22, tx: -3.5, ty: 4.0, shift: 240 }, 2.4, 'inout');
    setS(ctx, 'broker', t + 0.6, { send: 1 }, 1.8, 'inout');
    showCard(ctx, C[2], t + 0.6);
    ctx.sfx(t + 0.6, 'whoosh');
    t = ctx.stop(t + 3.0);
    // 3 · busca contraparte
    ctx.hide(C[2], t, 0.3);
    setS(ctx, 'broker', t, { path: 1 }, 0.8, 'inout');
    cam(ctx, 'broker', t, { az: -8, el: 10, dist: 20, tx: 8.5, ty: 3.6, shift: -260 }, 2.2, 'inout');
    setS(ctx, 'broker', t + 0.3, { route: 1 }, 1.8, 'inout');
    setS(ctx, 'broker', t + 0.6, { counter: 1 }, 1.4, 'inout');
    setS(ctx, 'broker', t + 2.1, { match: 1 }, 0.8);
    showCard(ctx, C[3], t + 0.6);
    ctx.sfx(t + 2.1, 'chime');
    t = ctx.stop(t + 3.4);
    // la cadena completa
    ctx.hide(C[3], t, 0.3);
    cam(ctx, 'broker', t, CAMW, 2.0, 'inout');
    setS(ctx, 'broker', t + 1.0, { l_c: 1, l_g: 1, l_m: 1 }, 0.6);
    showCard(ctx, C[4], t + 0.8);
    ctx.valu.act(t + 1.6, 'nod', 0.9);
    return ctx.stop(t + 3.0);
  },
};

// ---------- s26 · portada del capítulo 3 ----------
const s26 = {
  build(ctx, t) {
    const d = divider(ctx, t, { id: 's26', n: 3, title: 'Uso de\nplataforma GBM', fs: 78, pal: 'gbm', sub: 'Lo que conviene revisar antes de tu primera operación', emblem: 'phone' });
    ctx.valu.unsay(t);
    ctx.valu.set(t, { on: 1, point: 0, think: 0, lupa: 0, brow: 0, lookX: 0, lookY: 0, follow: 1 }, 0.3);
    ctx.valu.to(t + 0.2, { x: 1760, y: 1010, h: 260, yaw: -25 }, 1.4);
    ctx.valu.act(t + 3.0, 'wave', 1.4);
    return ctx.stop(d.t + 0.3);
  },
};

// ---------- s27 · GBM: lo que debes revisar ----------
const TOPICS = [
  ['lock', 'Seguridad', ['Autorizada y supervisada por la <b>CNBV</b>', 'Tu inversión <b>no</b> la protege el IPAB: el riesgo de mercado es tuyo', 'Activa la <b>verificación en dos pasos</b> y cuida tu contraseña']],
  ['bank', 'Enlazar cuenta bancaria', ['El dinero se mueve por <b>SPEI</b>, el sistema de pagos de Banxico', 'Con tu <b>CLABE de 18 dígitos</b>', 'La cuenta debe estar <b>a tu nombre</b>: no se puede retirar a la de un tercero']],
  ['percent', 'Comisiones', ['Por operación, por manejo de cuenta o por retiro', 'Por pequeñas que parezcan, <b>se acumulan</b>', 'Importa tu rendimiento <b>neto</b>, no el bruto']],
  ['clock', 'Horarios', ['La bolsa <b>no opera las 24 horas</b>', 'BMV y BIVA se alinean con Nueva York: <b>9:30 a 16:00</b> (hora de NY)', 'Fuera de ese horario no hay negociación activa']],
  ['grid', 'Servicios', ['Fondos de inversión propios', 'Asesoría', 'Acciones extranjeras por el <b>SIC</b>', 'Herramientas de análisis']],
  ['cart', 'Formas de comprar', ['<b>A mercado:</b> al precio de ese momento', '<b>Limitada:</b> tú pones el precio máximo', '<b>Programadas:</b> cada periodo, la forma disciplinada']],
];
const s27 = {
  build(ctx, t) {
    const P = ctx.sets.phone;
    const CAMP = { az: 0, el: 4, dist: 13.5, tx: 0, ty: 0.1, tz: 0, shift: 600 };
    const { el, tt, qa } = open(ctx, t, {
      id: 's27', title: 'GBM: lo que debes revisar', kick: 'Uso de plataforma', pal: 'gbm', dark: true, sets: ['phone'], curtain: '#141412',
      camFrom: { ...CAMP, dist: 16, show: 0, topic: 0, swing: 0 },
      valu: { x: 1170, y: 1040, h: 170, yaw: 20 },
      html: `<div class="tlist">${TOPICS.map(([ic, n], i) => `<div class="ti glass-dark"><span class="ic">${icon(ic, 30, 1.8)}</span><span class="tn">${n}</span><span class="tk">${i + 1}</span></div>`).join('')}</div>` +
        TOPICS.map(([ic, n, items]) => ccard({ dark: true, h: n, ic, cc: '#C9A86A', style: 'left:540px;top:290px;width:600px', items })).join(''),
    });
    const tiles = qa('.ti'), cards = [...el.querySelectorAll('.card')];
    cam(ctx, 'phone', t + 0.3, CAMP, 2.4, 'inout');
    setS(ctx, 'phone', t + 0.6, { show: 1 }, 1.2);
    ctx.show(tiles, t + 1.0, { x: -40, y: 0, st: 0.12, d: 0.6 });
    ctx.sfx(t + 0.6, 'whoosh');
    t = ctx.stop(Math.max(tt, t + 2.6));
    TOPICS.forEach((_, i) => {
      if (i > 0) ctx.hide(cards[i - 1], t, 0.3);
      tiles.forEach((x, j) => { ctx.M.to(x, { opacity: j === i ? 1 : 0.45, scale: j === i ? 1.04 : 1, duration: 0.5, ease: 'inout' }, t); });
      setS(ctx, 'phone', t + 0.1, { swing: 0.25 }, 0.35, 'inout');
      setS(ctx, 'phone', t + 0.3, { topic: i + 1 }, 0.05, 'none');
      setS(ctx, 'phone', t + 0.45, { swing: 0 }, 0.6, 'back.out(2)');
      showCard(ctx, cards[i], t + 0.4);
      ctx.sfx(t + 0.3, 'tick');
      if (i === 0) ctx.valu.set(t + 0.2, { lookX: 0.6, lookY: 0.1, follow: 0 }, 0.4);
      if (i === 5) ctx.valu.act(t + 1.4, 'cheer', 1.2);
      t = ctx.stop(t + 2.2);
    });
    return t;
  },
};

// ---------- s28 · Fin ----------
const s28 = {
  build(ctx, t) {
    const el = ctx.scene('s28', 'light refsc');
    el.innerHTML = `<div class="topscrim" style="background:linear-gradient(180deg,rgba(255,255,255,.92),rgba(255,255,255,0))"></div>` + titleHTML('Fuentes del módulo', { kick: 'Reguladores, bancos centrales, bolsas y casas de inversión' }) +
      `<div class="card glass cc refcard" style="left:96px;top:290px;width:1560px"><ul class="refs" style="position:static">${REFERENCES.map((r) => `<li>${r}</li>`).join('')}</ul></div>` +
      `<div class="finscrim"></div><div class="finwrap"><div class="fin">FIN</div><p class="lead">¡Nos vemos en la siguiente clase!</p></div>`;
    const st = ctx.sets.studio;
    ctx.valu.unsay(t);
    ctx.curtain(t, '#ffffff', 0.35, 0.15, 0.7);
    ctx.palette(t + 0.2, PAL.white, 0.8);
    ctx.themeAt(t + 0.3, 'light');
    useSets(ctx, t + 0.3, [], 0.6);
    ctx.enter(el, t + 0.3, 0.4);
    ctx.valu.set(t, { on: 1, point: 0, think: 0, hold: 0, lupa: 0, brow: 0, lookX: 0, lookY: 0, follow: 1, sit: 0, phones: 0, hoodie: 0 }, 0.3);
    ctx.valu.to(t + 0.2, { x: 1800, y: 1040, h: 220, yaw: -20 }, 1.2);
    const card = el.querySelector('.refcard'), fin = el.querySelector('.finwrap'), fsc = el.querySelector('.finscrim');
    ctx.gsap.set([fin, fsc], { autoAlpha: 0 });
    let tt = showTitle(ctx, el, t + 0.6);
    ctx.show(card, t + 1.0, { y: 30 });
    ctx.show([...card.querySelectorAll('li')], t + 1.2, { y: 10, st: 0.05, d: 0.4 });
    t = ctx.stop(Math.max(tt, t + 2.6));
    // de vuelta al cuarto de VALU: termina la clase
    const CAM1 = { az: -16, el: 11, dist: 14.5, tx: 0.4, ty: 1.9, tz: 0.2, shift: 360, fov: 30 };
    ctx.curtain(t, '#060f1c', 0.4, 0.2, 0.9);
    ctx.palette(t + 0.3, PAL.night, 0.6);
    ctx.themeAt(t + 0.4, 'dark');
    ctx.hide([card, el.querySelector('.title-bar'), el.querySelector('.topscrim')], t + 0.3, 0.2);
    ctx.M.to(el, { '--ink': '#ffffff', '--ink-2': 'rgba(255,255,255,.8)', duration: 0.2 }, t + 0.4);
    cam(ctx, 'studio', t + 0.3, { ...CAM1, dist: 12 }, 0.01);
    useSets(ctx, t + 0.45, ['studio'], 0.5);
    cam(ctx, 'studio', t + 0.5, CAM1, 3.0, 'inout');
    ctx.show(fsc, t + 0.9, { y: 0, d: 1.2 });
    ctx.show(fin, t + 1.2, { y: 30, d: 1.0 });
    const seat = valuAt(st, st.spots.seat, 3.3, CAM1);
    ctx.valu.set(t + 0.4, { x: seat.x, y: seat.y, h: seat.h, yaw: -14, sit: 1, hoodie: 1 }, 0.01);
    ctx.valu.act(t + 1.4, 'wave', 1.8);
    ctx.valu.set(t + 3.2, { phones: 1, lookX: -0.7, lookY: -0.3, follow: 0 }, 0.6);
    ctx.sfx(t + 1.2, 'chime');
    return ctx.stop(t + 4.0);
  },
};

export default { s19, s20, s21, s22, s23, s24, s25, s26, s27, s28 };
