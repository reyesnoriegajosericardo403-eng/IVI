// Bloque D del M4: capítulo 5 «Todo está conectado», capítulo 6 «Tu turno» (Taquería El Buen Sazón) y cierre.
import { ml, icon } from '../ui.js';
import { TAQ, TAQ_Q, REFERENCES } from '../content.js';
import { useSets, cam, setS, ccard, showCard, valuAt, open, chapterCover, lbOff, PAL, money } from './common.js';
import { BK_CAM } from '../world/bakery.js';
import { CINE_CAM } from '../world/cinema.js';
import { TQ_CAM } from '../world/taqueria.js';
import { bakeryZero } from './a.js';
import { dynCardHTML, dynQuestionHTML, dynButtons } from '../../../../shared/dinamicas.js';

// ======================= Capítulo 5 · Todo está conectado =======================
const mon = (cls, ic, h, rows, col) => `<div class="mon ${cls}" style="--cc:${col}"><div class="mh">${icon(ic, 30, 1.7)}<b>${h}</b></div><div class="mb">${rows.map(([a, b, k]) => `<div class="mr ${k || ''}"><span>${a}</span><b>${b}</b></div>`).join('')}</div></div>`;
const s35 = {
  build(ctx, t) {
    const mons = `<div class="mons">${mon('m1', 'film', 'La película', [['Ventas', '1,200,000'], ['…', ''], ['Utilidad neta', '143,500', 'k']], '#D9434F')}${mon('m2', 'camera', 'La foto', [['Efectivo', '158,500', 'c'], ['…', ''], ['Utilidades retenidas', '323,500', 'k']], '#1A84C4')}${mon('m3', 'cctv', 'La cámara de la caja', [['Utilidad neta', '143,500', 'k'], ['…', ''], ['Efectivo final', '158,500', 'c']], '#20B486')}</div>`;
    const { el, card, ready } = chapterCover(ctx, t, {
      id: 's35', n: 5, title: 'Tres vistas de la misma historia', kick: 'Capítulo 5 · Todo está conectado', sub: 'Las tres cámaras grabaron la misma panadería: sus números <b>se conectan</b> entre sí.', pal: 'gold', sets: ['bakery'],
      camFrom: { ...BK_CAM.wide, dist: 64, el: 20, ...bakeryZero({ bake: 1, cust: 1, pay: 1, ads: 1, adm: 1, film: 1, photo: 1, cctv: 1, own: 1 }) },
      html: mons + ccard({ cls: 'x2', h: 'Si un número no coincide, hay un error', ic: 'check', cc: '#C9A227', style: 'left:96px;top:830px;width:1240px', p: 'Por eso un analista siempre revisa <b>las tres juntas</b>.' }),
    });
    const ms = [...el.querySelectorAll('.mon')], x2 = el.querySelector('.x2');
    cam(ctx, 'bakery', t + 0.3, { ...BK_CAM.wide, dist: 52, tx: 2, shift: 300 }, 3.6, 'inout');
    t = ctx.stop(ready + 0.4);
    lbOff(ctx, t);
    ctx.hide(card, t, 0.4);
    ctx.M.set(el.querySelector('.mons'), { autoAlpha: 1 }, t + 0.3);
    ctx.show(ms, t + 0.4, { y: 40, s: 0.9, st: 0.25, ease: 'back.out(1.5)' });
    ctx.M.fromTo([...el.querySelectorAll('.mr.k')], { backgroundColor: 'rgba(201,162,39,0)' }, { backgroundColor: 'rgba(201,162,39,.28)', duration: 0.6, immediateRender: false }, t + 1.6);
    ctx.M.fromTo([...el.querySelectorAll('.mr.c')], { backgroundColor: 'rgba(32,180,134,0)' }, { backgroundColor: 'rgba(32,180,134,.25)', duration: 0.6, immediateRender: false }, t + 2.1);
    showCard(ctx, x2, t + 2.2);
    ctx.valu.act(t + 2.6, 'nod', 1.0);
    return ctx.stop(t + 3.8);
  },
};

const s36 = {
  build(ctx, t) {
    const panel = (cls, ic, h, col, rows) => `<div class="jp ${cls}" style="--cc:${col}"><div class="jh">${icon(ic, 30, 1.7)}<b>${h}</b></div>${rows.map(([a, b, k]) => `<div class="jr ${k || ''}"><span>${a}</span><b>${b}</b></div>`).join('')}</div>`;
    const html = `<div class="journey3">
      ${panel('pe', 'film', 'La película · ER', '#D9434F', [['Ventas', '1,200,000'], ['Costo de ventas', '−690,000'], ['Gastos de operación', '−280,000'], ['Intereses e impuestos', '−86,500'], ['Utilidad neta', '143,500', 'un']])}
      ${panel('fo', 'camera', 'La foto · Balance', '#1A84C4', [['Efectivo', '158,500', 'ef'], ['Cuentas por cobrar', '+30,000', 'ch'], ['Inventarios', '+20,000', 'ch'], ['Cuentas por pagar', '+20,000', 'ch'], ['Utilidades retenidas', '<span class="ur">180,000</span>', 'ret']])}
      ${panel('ca', 'cctv', 'La caja · Flujo', '#20B486', [['Utilidad neta', '143,500', 'f0'], ['Depreciación', '+45,000'], ['Cambios del balance', '−30,000', 'adj'], ['Inversión y financiamiento', '−80,000'], ['Efectivo final', '158,500', 'ff']])}
      <div class="token">143,500</div>
      <svg class="jlinks" viewBox="0 0 1728 600"><path class="l1" d="M504 418 L620 418" pathLength="1"/><path class="l2" d="M1108 202 C1170 202 1160 274 1224 274 M1108 274 L1224 274 M1108 346 C1170 346 1160 274 1224 274" pathLength="1"/><path class="l3" d="M1224 418 C1150 418 1180 130 1108 130" pathLength="1"/></svg>
    </div>`;
    const { el, tt, q, qa } = open(ctx, t, {
      id: 's36', title: 'El viaje de la utilidad', kick: 'Todo está conectado', pal: 'gold', sets: ['bakery'], curtain: '#fffaf0', look: 'analyst',
      camFrom: { ...BK_CAM.owners, dist: 30, ...bakeryZero({ bake: 1, own: 1 }) },
      html: html + ccard({ cls: 'j4', h: '¡El cuadre!', ic: 'check', cc: '#2E9E7A', style: 'left:96px;top:790px;width:1400px', p: 'El efectivo final del flujo es <b>el mismo</b> efectivo de la foto. Sobre estas tres cámaras se construye la <b>valuación del Módulo 5</b>.' }),
    });
    const J = q('.journey3'), [pe, fo, ca] = qa('.jp'), tok = q('.token'), un = q('.jr.un'), ur = q('.ur'), ret = q('.jr.ret'), f0 = q('.jr.f0'), ch = qa('.jr.ch'), adj = q('.jr.adj'), ef = q('.jr.ef'), ff = q('.jr.ff'), j4 = q('.j4');
    cam(ctx, 'bakery', t + 0.3, { ...BK_CAM.owners, shift: 0, dist: 26 }, 3.0, 'inout');
    ctx.M.set(J, { autoAlpha: 1 }, t + 0.9);
    ctx.show([pe, fo, ca], t + 1.0, { y: 40, st: 0.2, s: 0.95 });
    const kids = (p) => [...p.children];
    ctx.M.to([...kids(fo), ...kids(ca)], { opacity: 0.32, duration: 0.6 }, t + 1.8);
    const unB = un.querySelector('b');
    ctx.M.fromTo(un, { backgroundColor: 'rgba(201,162,39,0)' }, { backgroundColor: 'rgba(201,162,39,.35)', duration: 0.6, immediateRender: false }, t + 2.0);
    ctx.gsap.set(tok, { autoAlpha: 0 });
    ctx.M.fromTo(tok, { autoAlpha: 0, scale: 0.4, left: 296, top: 387 }, { autoAlpha: 1, scale: 1, duration: 0.6, ease: 'back.out(2)', immediateRender: false }, t + 2.3);
    ctx.M.to(unB, { opacity: 0, duration: 0.2 }, t + 2.4);
    ctx.sfx(t + 2.4, 'clink');
    t = ctx.stop(Math.max(tt, t + 3.4));
    // 1 · a la foto: utilidades retenidas
    ctx.M.to(kids(fo), { opacity: 1, duration: 0.5 }, t);
    ctx.M.to(unB, { opacity: 1, duration: 0.3 }, t + 0.5);
    ctx.M.fromTo(q('.jlinks .l1'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.6, immediateRender: false }, t + 0.2);
    ctx.M.to(tok, { left: 900, top: 387, duration: 1.1, ease: 'inout' }, t + 0.2);
    ctx.M.to(tok, { scale: 0.5, autoAlpha: 0, duration: 0.4 }, t + 1.3);
    ctx.M.fromTo(ret, { backgroundColor: 'rgba(46,158,122,0)' }, { backgroundColor: 'rgba(46,158,122,.3)', duration: 0.5, immediateRender: false }, t + 1.3);
    ctx.count(ur, t + 1.4, 180000, 323500, 1.4, 0);
    ctx.sfx(t + 1.4, 'chime');
    ctx.show(ctx.valu.say(t + 2.0, 'No se repartieron dividendos: <em>se quedó en la panadería</em>.', { side: 'left', w: 380 }), t + 2.0, { y: 0, d: 0.01 });
    t = ctx.stop(t + 3.4);
    // 2 · a la cámara de la caja: primera línea y ajustes del balance
    ctx.valu.unsay(t);
    ctx.M.to(kids(ca), { opacity: 1, duration: 0.5 }, t);
    ctx.M.set(tok, { left: 296, top: 387, scale: 0.5 }, t);
    ctx.M.to(tok, { autoAlpha: 1, scale: 1, duration: 0.4 }, t + 0.1);
    ctx.M.to(unB, { opacity: 0, duration: 0.2 }, t + 0.1); ctx.M.to(unB, { opacity: 1, duration: 0.3 }, t + 0.7);
    ctx.M.to(tok, { left: 1504, top: 99, duration: 1.3, ease: 'inout' }, t + 0.4);
    ctx.M.to(tok, { autoAlpha: 0, scale: 0.5, duration: 0.4 }, t + 1.7);
    ctx.M.fromTo(f0, { backgroundColor: 'rgba(201,162,39,0)' }, { backgroundColor: 'rgba(201,162,39,.35)', duration: 0.5, immediateRender: false }, t + 1.7);
    ctx.M.fromTo(ch, { backgroundColor: 'rgba(26,132,196,0)' }, { backgroundColor: 'rgba(26,132,196,.22)', duration: 0.5, stagger: 0.15, immediateRender: false }, t + 2.0);
    ctx.M.fromTo(adj, { backgroundColor: 'rgba(26,132,196,0)' }, { backgroundColor: 'rgba(26,132,196,.22)', duration: 0.5, immediateRender: false }, t + 2.5);
    ctx.M.fromTo(q('.jlinks .l2'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.8, immediateRender: false }, t + 2.1);
    ctx.sfx(t + 1.8, 'tick'); ctx.sfx(t + 2.5, 'tick');
    t = ctx.stop(t + 3.4);
    // 3 · el cuadre
    ctx.M.fromTo([ff, ef], { backgroundColor: 'rgba(32,180,134,0)' }, { backgroundColor: 'rgba(32,180,134,.35)', duration: 0.6, immediateRender: false }, t + 0.3);
    ctx.M.fromTo(q('.jlinks .l3'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.2, ease: 'inout', immediateRender: false }, t + 0.5);
    ctx.M.fromTo([ff, ef], { scale: 1 }, { scale: 1.05, duration: 0.35, yoyo: true, repeat: 1, immediateRender: false }, t + 1.6);
    ctx.sfx(t + 1.7, 'chime');
    showCard(ctx, j4, t + 1.8);
    ctx.valu.act(t + 2.2, 'cheer', 1.2);
    return ctx.stop(t + 3.8);
  },
};

// ======================= Capítulo 6 · Tu turno: Taquería El Buen Sazón =======================
const data = () => `<div class="card glass-dark cc taqdata" style="left:1240px;top:250px;width:600px;--cc:#EE7F35"><div class="hd"><span class="ic">${icon('film', 30, 1.8)}</span><h4>Su película</h4></div>
  <dl class="td">${TAQ.er.map(([a, b]) => `<dt>${a}</dt><dd>${money(b).slice(1)}</dd>`).join('')}</dl>
  <div class="hd" style="margin-top:14px"><span class="ic">${icon('camera', 30, 1.8)}</span><h4>Su foto</h4></div>
  <dl class="td">${TAQ.bg.map(([a, b]) => `<dt>${a}</dt><dd>${money(b).slice(1)}</dd>`).join('')}</dl></div>`;
const TQ0 = { lights: 1, steam: 1, crowd: 1, cook: 1 };
function qScene(ctx, t, id, idx, o = {}) {
  const qs = idx.map((k) => dynQuestionHTML({ tag: TAQ_Q[k].tag, hard: TAQ_Q[k].hard, q: TAQ_Q[k].q, a: TAQ_Q[k].a, value: 10, reason: `Taquería · ${TAQ_Q[k].tag}`, style: 'left:96px;top:290px;width:1080px' })).join('');
  const { el, tt, qa } = open(ctx, t, {
    id, title: o.title, kick: 'Tu turno · Taquería El Buen Sazón', sets: ['taqueria'], curtain: '#000', look: 'plain',
    camFrom: { ...TQ_CAM.front, ...TQ0, ...(o.camFrom || {}) }, html: data() + qs + `<div class="dyn-btns qtools" style="position:absolute;left:96px;top:930px">${dynButtons([{ dyn: 'timer', min: 3, label: '3 min', cls: 'ghost' }, { dyn: 'marcador', label: 'Marcador', cls: 'ghost' }])}</div>`,
  });
  const Q = qa('.dyn-q'), d = el.querySelector('.taqdata'), tools = el.querySelector('.qtools');
  cam(ctx, 'taqueria', t + 0.3, { ...(o.cam || TQ_CAM.side), shift: 0 }, 2.6, 'inout');
  showCard(ctx, d, t + 1.0, { x: 30, y: 0 });
  ctx.show(Q[0], t + 1.4, { y: 30, s: 0.97 });
  ctx.show(tools, t + 1.8, { y: 14 });
  ctx.valu.set(t + 1.2, { think: 1, lookX: -0.5, lookY: 0.2, follow: 0 }, 0.5);
  t = ctx.stop(Math.max(tt, t + 2.8));
  for (let i = 1; i < Q.length; i++) {
    ctx.hide(Q[i - 1], t, 0.4);
    cam(ctx, 'taqueria', t, { ...(o.cam2 || TQ_CAM.left), shift: 0 }, 2.0, 'inout');
    ctx.show(Q[i], t + 0.35, { y: 30, s: 0.97 });
    ctx.sfx(t + 0.3, TAQ_Q[idx[i]].hard ? 'thump' : 'pop');
    t = ctx.stop(t + 1.8);
  }
  ctx.valu.set(t, { think: 0, follow: 1 }, 0.4);
  return { el, t };
}
const s37 = {
  build(ctx, t) {
    const intro = dynCardHTML({
      kick: 'Ejercicio práctico', title: 'Trabajen en parejas', icon: 'users', style: 'left:96px;top:300px;width:1060px',
      meta: [['users', 'En parejas'], ['timer', '15 a 20 min'], ['coins', '$10 por respuesta compartida']],
      steps: ['Con los datos de su película y de su foto, respondan las 7 preguntas.', 'La ruleta elige qué pareja comparte cada respuesta.', 'Comprobamos con «Ver respuesta».'],
      buttons: [{ dyn: 'ruleta', label: '¿Qué pareja comparte?', value: 10, reason: 'Taquería El Buen Sazón', cls: 'gold' }, { dyn: 'timer', min: 15, label: '15 min', cls: 'ghost' }, { dyn: 'marcador', label: 'Marcador', cls: 'ghost' }],
    });
    const { el, card, ready } = chapterCover(ctx, t, {
      id: 's37', n: 6, title: 'Tu turno', kick: 'Capítulo 6 · Taquería El Buen Sazón', sub: 'La protagonista ahora es una <b>taquería</b>, con cifras redondas para calcular a mano.', sets: ['taqueria'],
      camFrom: { ...TQ_CAM.front, dist: 30, el: 14, ...TQ0 }, look: 'plain', html: data() + intro,
    });
    const d = el.querySelector('.taqdata'), ic = el.querySelector('.dyn-card');
    cam(ctx, 'taqueria', t + 0.3, { ...TQ_CAM.front, shift: 360 }, 3.6, 'inout');
    ctx.valu.act(t + 3.2, 'cheer', 1.2);
    t = ctx.stop(ready + 0.6);
    lbOff(ctx, t);
    ctx.hide(card, t, 0.4);
    cam(ctx, 'taqueria', t, { ...TQ_CAM.side, shift: 0 }, 2.2, 'inout');
    showCard(ctx, d, t + 0.4, { x: 30, y: 0 });
    showCard(ctx, ic, t + 0.8);
    ctx.valu.act(t + 1.4, 'nod', 1.0);
    return ctx.stop(t + 2.8);
  },
};
const s38 = { build: (ctx, t) => qScene(ctx, t, 's38', [0, 1], { title: 'Preguntas 1 y 2' }).t };
const s39 = { build: (ctx, t) => qScene(ctx, t, 's39', [2, 3], { title: 'Preguntas 3 y 4', cam: TQ_CAM.left, cam2: TQ_CAM.close }).t };
const s40 = { build: (ctx, t) => qScene(ctx, t, 's40', [4, 5], { title: 'Preguntas 5 y 6', cam: TQ_CAM.close, cam2: TQ_CAM.side }).t };
const s41 = {
  build(ctx, t) {
    const k = 6, Qh = TAQ_Q[k];
    const qh = dynQuestionHTML({ tag: Qh.tag, hard: true, q: Qh.q, a: Qh.a, value: 10, reason: 'Taquería · Pregunta 7', style: 'left:96px;top:290px;width:1080px' });
    const { el, tt } = open(ctx, t, {
      id: 's41', title: 'Pregunta 7: para pensar', kick: 'Tu turno · Taquería El Buen Sazón', sets: ['taqueria'], curtain: '#000', look: 'plain',
      camFrom: { ...TQ_CAM.side, ...TQ0 }, html: data() + qh +
        ccard({ cls: 'p7', h: 'No necesariamente', ic: 'cart', cc: '#2E9E7A', style: 'left:96px;top:720px;width:1080px', p: 'Hay negocios que <b>cobran de contado y pagan después</b>, como los supermercados. Lo importante es ver la liquidez junto con <b>cómo opera</b> el negocio, no una cifra aislada.' }),
    });
    const Q = el.querySelector('.dyn-q'), d = el.querySelector('.taqdata'), p7 = el.querySelector('.p7');
    cam(ctx, 'taqueria', t + 0.3, { ...TQ_CAM.close, shift: 0 }, 2.6, 'inout');
    showCard(ctx, d, t + 1.0, { x: 30, y: 0 });
    ctx.show(Q, t + 1.4, { y: 30, s: 0.97 });
    ctx.valu.set(t + 1.2, { think: 1, lookX: -0.5, lookY: 0.2, follow: 0, brow: 0.4 }, 0.5);
    t = ctx.stop(Math.max(tt, t + 2.8));
    ctx.valu.set(t, { think: 0, brow: 0, follow: 1 }, 0.4);
    cam(ctx, 'taqueria', t, { ...TQ_CAM.front, shift: 0 }, 2.0, 'inout');
    showCard(ctx, p7, t + 0.4);
    ctx.valu.act(t + 1.0, 'nod', 1.0);
    return ctx.stop(t + 2.6);
  },
};

// ======================= Cierre =======================
const CAST = [['Capital contable', 'Activo total menos pasivo total: lo que es de los dueños.'], ['Margen de utilidad', 'Qué parte de cada peso vendido se convierte en utilidad (bruto, operativo y neto).'], ['Liquidez', 'Poder pagar lo de corto plazo con lo que tienes o conviertes pronto en efectivo.'], ['Análisis vertical y horizontal', 'Vertical: cada renglón como % de las ventas. Horizontal: cuánto cambió entre años.'], ['EBITDA', 'Utilidad de operación + depreciación: útil, pero no es efectivo disponible.'], ['Capital de trabajo', 'Activo circulante menos pasivo circulante: el colchón del día a día.']];
const s42 = {
  build(ctx, t) {
    const roll = `<div class="credits"><div class="cr-in">${CAST.map(([a, b], i) => `<div class="crl"><span class="crn">${i + 1}</span><b>${a}</b><small>${b}</small></div>`).join('')}</div></div>`;
    const { el, tt, qa } = open(ctx, t, {
      id: 's42', title: 'El reparto, en una línea', kick: 'Cierre · los créditos', pal: 'navy', sets: ['cinema'], curtain: '#05030a', look: 'plain',
      camFrom: { ...CINE_CAM.hall, curt: 1, screen: 0.3, frame: 0, beam: 0, clap: 0, clapOn: 0, crowd: 1, house: 0.3 }, fx: { dust: 0.7, bokeh: 0.5 },
      html: roll + ccard({ cls: 'z2', dark: true, ic: 'spark', cc: '#C9A227', style: 'left:96px;top:850px;width:1300px', p: 'Leer estados financieros <b>no se memoriza, se construye</b>: de dónde viene cada cifra, qué significa y cómo se conectan las tres cámaras.' }),
    });
    const rows = qa('.crl'), z2 = el.querySelector('.z2');
    cam(ctx, 'cinema', t + 0.3, { ...CINE_CAM.hall, dist: 26, shift: 420 }, 3.0, 'inout');
    setS(ctx, 'cinema', t + 0.6, { beam: 1, screen: 1, house: 0.15 }, 1.4, 'inout');
    ctx.M.set(el.querySelector('.credits'), { autoAlpha: 1 }, t + 1.0);
    ctx.show(rows, t + 1.2, { y: 40, st: 0.28, d: 0.6 });
    rows.forEach((_, i) => ctx.sfx(t + 1.2 + i * 0.28, 'tick'));
    t = ctx.stop(Math.max(tt, t + 3.4));
    showCard(ctx, z2, t + 0.4);
    ctx.valu.act(t + 1.0, 'nod', 1.0);
    return ctx.stop(t + 2.6);
  },
};

const d02 = {
  build(ctx, t) {
    const card = dynCardHTML({
      kick: 'Tarea para la siguiente clase', title: 'El perfil financiero de tus padres', icon: 'users', style: 'left:96px;top:290px;width:1180px',
      meta: [['users', 'Papá, mamá o uno de tus padres'], ['timer', '15 a 20 min'], ['spark', 'Lo usaremos más adelante']],
      steps: ['Entrevista a uno de tus padres con el <b>cuestionario de perfil de inversionista</b> del curso.', 'Anota su resultado: <b>conservador, moderado o de mayor tolerancia</b>.', 'Guárdalo: lo vamos a usar en los siguientes módulos.'],
      buttons: [{ dyn: 'marcador', label: 'Ver el marcador de hoy', cls: 'ghost' }],
    });
    const { el, tt } = open(ctx, t, { id: 'd02', title: 'Tarea: el perfil de tus padres', kick: 'Dinámica · Tarea', pal: 'navy', sets: [], curtain: '#04111b', fx: { dust: 0.8, bokeh: 0.4 }, look: 'plain', html: card });
    const c = el.querySelector('.dyn-card');
    showCard(ctx, c, t + 1.0);
    ctx.show([...c.querySelectorAll('.dyn-steps li')], t + 1.4, { x: -20, y: 0, st: 0.2, d: 0.5 });
    ctx.valu.act(t + 1.8, 'wave', 1.4);
    return ctx.stop(Math.max(tt, t + 3.0));
  },
};

const s43 = {
  build(ctx, t) {
    const { el, tt } = open(ctx, t, {
      id: 's43', title: 'Fuentes', kick: 'Referencias (APA)', pal: 'white', sets: [], curtain: '#ffffff', look: 'plain',
      html: `<div class="card glass cc refs" style="left:96px;top:270px;width:1600px;--cc:#0A2B42"><ol>${REFERENCES.map((r) => `<li>${r}</li>`).join('')}</ol></div>`,
    });
    const r = el.querySelector('.refs');
    showCard(ctx, r, t + 1.0);
    ctx.show([...r.querySelectorAll('li')], t + 1.2, { y: 10, st: 0.05, d: 0.4 });
    return ctx.stop(Math.max(tt, t + 2.4));
  },
};

const s44 = {
  build(ctx, t) {
    const { M } = ctx;
    const el = ctx.scene('s44', 'cover finale');
    el.innerHTML = `<div class="scrim"></div><div class="brand">In<i>V</i>alue</div><h1 class="t-display">${ml(['FIN'])}</h1><div class="sub">${ml('Tres cámaras para ver una empresa')}</div>
      <div class="mod">${[['film', 'La película'], ['camera', 'La foto'], ['cctv', 'La cámara de la caja']].map(([ic, a]) => `<span class="chip">${icon(ic, 22)} ${a}</span>`).join('')}</div>
      <div class="next card glass-dark cc" style="--cc:#1A84C4"><div class="hd"><span class="ic">${icon('chart', 34, 1.8)}</span><h4>Siguiente clase · Módulo 5</h4></div><p>Usaremos estas tres cámaras para decidir si una acción está <b>cara o barata</b>. ¡Nos vemos!</p></div>`;
    ctx.palette(t, PAL.night, 0.8);
    ctx.themeAt(t, 'dark');
    ctx.nightAt(t, false);
    ctx.fxTo(t, { dust: 0.5, bokeh: 0.6 }, 1.0);
    ctx.curtain(t, '#04111b', 0.35, 0.15, 0.7);
    ctx.enter(el, t + 0.3, 0.4);
    const st = ctx.sets.studio;
    const CAM1 = { az: -16, el: 11, dist: 14.5, tx: 0.4, ty: 1.9, tz: 0.2, shift: 450, fov: 30, night: 0 };
    cam(ctx, 'studio', t, { ...CAM1, dist: 18, az: -30 }, 0.01);
    useSets(ctx, t + 0.3, ['studio'], 0.8);
    cam(ctx, 'studio', t + 0.4, CAM1, 3.0, 'inout');
    M.fromTo(el.querySelector('.scrim'), { opacity: 0 }, { opacity: 1, duration: 1.2, immediateRender: false }, t + 0.6);
    ctx.show(el.querySelector('.brand'), t + 1.0, { y: -30 });
    const tt = ctx.reveal(el.querySelector('h1'), t + 1.2, { d: 1.2 });
    ctx.reveal(el.querySelector('.sub'), t + 1.8);
    ctx.show([...el.querySelectorAll('.mod .chip')], t + 2.2, { y: 16, st: 0.15 });
    const seat = valuAt(st, st.spots.seat, 3.3, CAM1);
    ctx.valu.set(t, { on: 1, x: seat.x, y: seat.y, h: seat.h, yaw: -14, chef: 0, apron: 0, lupa: 0, hoodie: 1, phones: 0, sit: 1, follow: 1, think: 0, brow: 0 }, 0.6);
    ctx.valu.act(t + 2.4, 'wave', 1.8);
    t = ctx.stop(Math.max(tt, t + 3.6));
    ctx.show(el.querySelector('.next'), t + 0.3, { y: 30 });
    ctx.valu.act(t + 0.6, 'cheer', 1.2);
    ctx.valu.say(t + 1.0, '¡Nos vemos en el <em>Módulo 5</em>!', { side: 'right', dy: 30, w: 360 });
    return ctx.stop(t + 2.8);
  },
};

export default { s35, s36, s37, s38, s39, s40, s41, s42, d02, s43, s44 };
