// Bloque B del M4: capítulo 2 «La película · Estado de Resultados». Primero escenas con VALUs en La Espiga
// (ventas, costo, gastos de operación, banco, gobierno y dueños) y el pan rebanado; después «Ahora con números».
import { icon } from '../ui.js';
import { ER, DA, EBITDA } from '../content.js';
import { useSets, cam, setS, ccard, showCard, open, chapterCover, lbOff, tableHTML, showRows, hlRow, barsHTML, showBars, money } from './common.js';
import { BK_CAM, ST } from '../world/bakery.js';
import { LOAF_X, LOAF_CAM } from '../world/loaf.js';
import { CINE_CAM } from '../world/cinema.js';
import { bakeryZero } from './a.js';

// ---------- utilidades del pan ----------
export const loafZero = (o = {}) => { const z = { kx: LOAF_X[0].b, kd: 0, kv: 0, glow: 0, l_ub: 0, l_uo: 0, l_uai: 0, l_un: 0, l_all: 0 }; for (let i = 0; i < 5; i++) { z['c' + i] = 0; z['w' + i] = 0; z['l_s' + i] = 0; } return { ...z, ...o }; };
// cambia al set del pan a mitad de escena (con la noche del capítulo)
export function toLoaf(ctx, t, state = {}, camp = LOAF_CAM.front, nh = 5) {
  ctx.M.set(ctx.sets.loaf.S, { ...loafZero(state), nightHue: Math.max(0, nh), night: nh >= 0 ? 1 : 0, ...camp }, t);
  useSets(ctx, t, ['loaf'], 0.8);
}
const REM = ['l_ub', 'l_uo', 'l_uai', 'l_un'];
// el cuchillo corta la rebanada i; quien la recibe aparece y se la lleva
export function cut(ctx, t, i, o = {}) {
  const S = ctx.sets.loaf.S;
  ctx.M.to(S, { kv: 1, kx: LOAF_X[i].b, duration: 0.55, ease: 'inout' }, t);
  ctx.M.to(S, { kd: 1, duration: 0.42, ease: 'power2.in' }, t + 0.55);
  ctx.sfx(t + 0.95, 'thump');
  ctx.M.to(S, { kd: 0, duration: 0.45, ease: 'out' }, t + 1.1);
  ctx.M.to(S, { ['w' + i]: 1, duration: 0.6, ease: 'back.out(1.6)' }, t + 0.8);
  ctx.M.to(S, { ['c' + i]: 1, duration: o.fly ?? 1.5, ease: 'inout' }, t + 1.15);
  ctx.sfx(t + 1.3, 'whoosh');
  if (o.label !== false) ctx.M.to(S, { ['l_s' + i]: 1, duration: 0.5 }, t + 2.4);
  if (i > 0) ctx.M.to(S, { [REM[i - 1]]: 0, duration: 0.3 }, t + 0.6);
  if (o.rem !== false) ctx.M.to(S, { [REM[i]]: 1, duration: 0.6 }, t + 2.6);
  if (o.knifeOff) ctx.M.to(S, { kv: 0, duration: 0.4 }, t + 2.4);
  return t + (o.fly ?? 1.5) + 1.3;
}
const camRem = (i, o = {}) => ({ ...LOAF_CAM.front, tx: (LOAF_X[i].a + 6) / 2 + (o.dx ?? 0), dist: o.dist ?? 15 + (6 - LOAF_X[i].a) * 0.35, el: o.el ?? 15, shift: o.shift ?? 0 });
const C0 = { curt: 1, screen: 0.6, frame: 3, beam: 1, clap: 0, clapOn: 0, crowd: 1, house: 0.2 };

// ---------- s11 · Portada: la película ----------
const s11 = {
  build(ctx, t) {
    const casc = `<div class="casc">${[['Ventas', '#E0457E', 100], ['− costo de ventas', '#D9A441', 82], ['− gastos de operación', '#1A84C4', 64], ['− intereses', '#2d7fc4', 50], ['− impuestos', '#a8324a', 38], ['= utilidad neta', '#2E9E7A', 26]].map(([a, c, w]) => `<div class="cs" style="--cc:${c}"><i style="width:${w}%"></i><span>${a}</span></div>`).join('')}</div>`;
    const { el, card, ready } = chapterCover(ctx, t, {
      id: 's11', n: 2, title: 'La película', kick: 'Capítulo 2 · Estado de Resultados', sub: 'Apaguen las luces: lo que pasó <b>durante todo el año</b> en La Espiga.', sets: ['cinema'],
      camFrom: { ...CINE_CAM.hall, dist: 34, el: 10, curt: 0, screen: 0.25, frame: 1, beam: 0, clap: 0, clapOn: 0, crowd: 1, house: 1 },
      chips: [`${icon('film', 22)} Ventas`, 'Costos', 'Gastos', `${icon('bank', 22)} Banco`, 'Gobierno', 'Dueños'],
      html: ccard({ cls: 'cw', h: 'Se lee como una cascada', ic: 'chart', cc: '#D9434F', style: 'left:96px;top:300px;width:820px', p: 'De arriba hacia abajo: empieza con las <b>ventas</b> y, escena por escena, se restan costos hasta llegar a la <b>utilidad neta</b>.', html: casc }),
    });
    const S = ctx.sets.cinema.S, cw = el.querySelector('.cw');
    cam(ctx, 'cinema', t + 0.3, { ...CINE_CAM.hall, shift: -260 }, 3.6, 'inout');
    setS(ctx, 'cinema', t + 0.5, { house: 0.2 }, 1.6, 'inout');
    ctx.M.to(S, { clapOn: 1, duration: 0.5, ease: 'back.out(1.6)' }, t + 0.9);
    ctx.M.to(S, { clap: 1, duration: 0.12, ease: 'power3.in' }, t + 1.7); ctx.sfx(t + 1.82, 'clap');
    ctx.M.to(S, { clapOn: 0, duration: 0.5, ease: 'inout' }, t + 2.4);
    setS(ctx, 'cinema', t + 1.9, { beam: 1, screen: 1 }, 1.0, 'inout');
    setS(ctx, 'cinema', t + 2.0, { curt: 1 }, 2.4, 'inout');
    t = ctx.stop(ready + 0.6);
    lbOff(ctx, t);
    ctx.hide(card, t, 0.4);
    ctx.M.set(S, { frame: 3 }, t + 0.5);
    ctx.M.fromTo(S, { screen: 0.2 }, { screen: 1, duration: 0.6, immediateRender: false }, t + 0.5);
    cam(ctx, 'cinema', t, { ...CINE_CAM.screen, dist: 21, shift: 330 }, 2.0, 'inout');
    showCard(ctx, cw, t + 0.6);
    ctx.show([...cw.querySelectorAll('.cs')], t + 1.0, { x: -30, y: 0, st: 0.18, d: 0.5 });
    ctx.valu.act(t + 1.6, 'nod', 1.0);
    return ctx.stop(t + 3.2);
  },
};

// ---------- s12 · Escena 1: las ventas ----------
const s12 = {
  build(ctx, t) {
    const { el, tt } = open(ctx, t, {
      id: 's12', title: 'Escena 1 · Las ventas', kick: 'La película · el mostrador', sets: ['bakery'], curtain: '#000',
      camFrom: { ...BK_CAM.counter, dist: 24, az: -10, ...bakeryZero({ bake: 1 }) },
      html: `<div class="hud"><small>Ventas del día</small><b class="hv">$0</b></div>` +
        ccard({ cls: 'v1', ic: 'bread', cc: '#E0457E', style: 'left:96px;top:790px;width:1000px', p: 'Los VALUs venden conchas, bolillos y pasteles: <b>cada cliente que paga suma a las ventas</b>.' }) +
        ccard({ cls: 'v2', h: 'Ventas netas', ic: 'tag', cc: '#E0457E', style: 'left:96px;top:740px;width:1000px', p: 'El punto de partida de la película, ya <b>sin devoluciones ni descuentos</b>.', chips: ['Ventas', '− devoluciones', '− descuentos', '= ventas netas'] }) +
        ccard({ cls: 'v3', h: 'Venta a crédito', ic: 'clock', cc: '#C9A227', style: 'left:96px;top:740px;width:1060px', p: 'La cafetería pide <b>200 conchas</b> y paga en <b>30 días</b>. Aunque el dinero no llega, <b>la venta ya cuenta</b> en la película.' }),
    });
    const [v1, v2, v3] = ['.v1', '.v2', '.v3'].map((s) => el.querySelector(s)), hv = el.querySelector('.hv'), hud = el.querySelector('.hud');
    cam(ctx, 'bakery', t + 0.3, BK_CAM.counter, 2.8, 'inout');
    setS(ctx, 'bakery', t + 0.8, { cust: 1 }, 2.4, 'none');
    setS(ctx, 'bakery', t + 2.6, { pay: 1, r0: 1 }, 1.6, 'none');
    setS(ctx, 'bakery', t + 3.4, { l_sales: 1 }, 0.5);
    ctx.show(hud, t + 2.4, { y: -16 });
    ctx.count(hv, t + 2.7, 0, 105, 1.6, 0, '$');
    [2.75, 3.25, 3.8].forEach((d) => ctx.sfx(t + d, 'clink'));
    showCard(ctx, v1, t + 3.0);
    t = ctx.stop(Math.max(tt, t + 4.6));
    ctx.hide(v1, t, 0.4);
    showCard(ctx, v2, t + 0.3);
    ctx.valu.act(t + 0.8, 'nod', 1.0);
    t = ctx.stop(t + 2.4);
    ctx.hide([v2, hud], t, 0.4);
    cam(ctx, 'bakery', t, { az: 22, el: 10, dist: 13.5, tx: 0.2, ty: 2.1, tz: 0.8, shift: -320 }, 1.8, 'inout');
    setS(ctx, 'bakery', t + 0.6, { cafe: 1 }, 0.8, 'back.out(1.5)');
    setS(ctx, 'bakery', t + 1.4, { iou: 1, l_cxc: 1, l_sales: 0 }, 0.7, 'back.out(1.5)');
    ctx.sfx(t + 1.4, 'pop');
    showCard(ctx, v3, t + 1.0);
    ctx.valu.set(t + 1.2, { brow: 0.4, lookX: 0.3 }, 0.4);
    return ctx.stop(t + 3.0);
  },
};

// ---------- s13 · Escena 2: el costo de ventas ----------
const s13 = {
  build(ctx, t) {
    const { el, tt } = open(ctx, t, {
      id: 's13', title: 'Escena 2 · El costo de ventas', kick: 'La película · la cocina', sets: ['bakery'], curtain: '#000',
      camFrom: { ...BK_CAM.kitchen, dist: 22, az: -26, ...bakeryZero({ bake: 0.2, cust: 1, pay: 1 }) },
      html: ccard({ cls: 'k1', ic: 'bread', cc: '#D9A441', style: 'left:96px;top:800px;width:1000px', p: 'La cocina: <b>harina, huevo, mantequilla</b> y el <b>horno encendido</b>.' }) +
        ccard({ cls: 'k2', h: 'Costo de ventas', ic: 'coins', cc: '#D9A441', style: 'left:96px;top:760px;width:1060px', p: 'Lo que cuesta <b>hacer el pan que se vendió</b>: ingredientes, el panadero y el horno.', chips: ['Harina', 'Huevo', 'Mantequilla', 'Gas del horno', 'Sueldo del panadero'] }) +
        ccard({ cls: 'k3', h: 'Utilidad bruta', ic: 'bread', cc: '#2E9E7A', style: 'left:96px;top:800px;width:1100px', p: '<b>Ventas − costo de ventas.</b> Del pan de las ventas se va la rebanada del costo; lo que queda es la utilidad bruta.' }),
    });
    const [k1, k2, k3] = ['.k1', '.k2', '.k3'].map((s) => el.querySelector(s));
    cam(ctx, 'bakery', t + 0.3, BK_CAM.kitchen, 2.8, 'inout');
    setS(ctx, 'bakery', t + 0.8, { bake: 1, r1: 1 }, 2.0, 'inout');
    setS(ctx, 'bakery', t + 1.8, { sup: 1 }, 0.8, 'back.out(1.5)');
    setS(ctx, 'bakery', t + 2.4, { l_cost: 1 }, 0.5);
    showCard(ctx, k1, t + 2.0);
    t = ctx.stop(Math.max(tt, t + 3.8));
    ctx.hide(k1, t, 0.4);
    setS(ctx, 'bakery', t, { l_cost: 0 }, 0.3); // en el acercamiento la etiqueta quedaría detrás del título
    cam(ctx, 'bakery', t, { ...BK_CAM.kitchen, az: -4, dist: 11, tx: -13, ty: 2.0 }, 2.2, 'inout');
    showCard(ctx, k2, t + 0.4);
    ctx.valu.act(t + 1.0, 'nod', 1.0);
    t = ctx.stop(t + 2.6);
    // el pan de las ventas pierde la rebanada del costo
    ctx.hide(k2, t, 0.4);
    ctx.curtain(t, '#05030a', 0.3, 0.1, 0.6);
    toLoaf(ctx, t + 0.3, { l_all: 0 }, LOAF_CAM.front);
    setS(ctx, 'loaf', t + 0.9, { l_all: 1 }, 0.5);
    setS(ctx, 'loaf', t + 2.0, { l_all: 0 }, 0.3);
    const te = cut(ctx, t + 1.8, 0);
    cam(ctx, 'loaf', t + 2.6, { ...camRem(1), shift: 0, dist: 21, el: 20, tz: -1.5 }, 2.0, 'inout');
    showCard(ctx, k3, te - 0.4);
    ctx.valu.act(te, 'cheer', 1.0);
    return ctx.stop(te + 1.4);
  },
};

// ---------- s14 · Escena 3: los gastos de operación ----------
const s14 = {
  build(ctx, t) {
    const { el, tt } = open(ctx, t, {
      id: 's14', title: 'Escena 3 · Los gastos de operación', kick: 'La película · hacer que el negocio funcione', sets: ['bakery'], curtain: '#000',
      camFrom: { ...BK_CAM.ops, dist: 30, ...bakeryZero({ bake: 1, cust: 1, pay: 1 }) },
      html: ccard({ cls: 'o1', ic: 'bread', cc: '#1A84C4', style: 'left:96px;top:800px;width:1000px', p: 'El pan ya está hecho, pero el negocio <b>necesita más</b> para funcionar.' }) +
        ccard({ cls: 'o2', h: 'Transporte', ic: 'truck', cc: '#1A84C4', style: 'left:96px;top:780px;width:1000px', p: 'El VALU repartidor lleva pedidos en la camioneta: <b>gasolina y mantenimiento</b> son gastos de operación.' }) +
        ccard({ cls: 'o3', h: 'Marketing y oficina', ic: 'mega', cc: '#E0457E', style: 'left:96px;top:760px;width:1060px', p: 'Carteles y publicaciones en redes; el administrador paga <b>renta, luz y sueldos</b> de la oficina.' }) +
        ccard({ cls: 'o4', h: 'Utilidad de operación (EBIT)', ic: 'chart', cc: '#2E9E7A', style: 'left:96px;top:780px;width:1100px', p: '<b>Utilidad bruta − gastos de operación.</b> Lo que deja el negocio en sí, <b>antes del banco y del gobierno</b>.' }),
    });
    const [o1, o2, o3, o4] = ['.o1', '.o2', '.o3', '.o4'].map((s) => el.querySelector(s));
    cam(ctx, 'bakery', t + 0.3, BK_CAM.ops, 2.8, 'inout');
    setS(ctx, 'bakery', t + 1.0, { r2: 1 }, 1.0);
    showCard(ctx, o1, t + 1.6);
    t = ctx.stop(Math.max(tt, t + 3.2));
    ctx.hide(o1, t, 0.4);
    cam(ctx, 'bakery', t, { az: -16, el: 9, dist: 15, tx: ST.ops - 2.2, ty: 1.9, tz: 1.5, shift: -300 }, 1.8, 'inout');
    setS(ctx, 'bakery', t + 0.8, { van: 1 }, 3.2, 'inout');
    setS(ctx, 'bakery', t + 1.2, { l_trans: 1 }, 0.5);
    ctx.sfx(t + 0.9, 'whoosh');
    showCard(ctx, o2, t + 0.6);
    t = ctx.stop(t + 3.4);
    ctx.hide(o2, t, 0.4);
    setS(ctx, 'bakery', t, { l_trans: 0 }, 0.3);
    cam(ctx, 'bakery', t, { az: 8, el: 9, dist: 16, tx: ST.ops + 3.4, ty: 2.4, tz: -1, shift: -260 }, 1.8, 'inout');
    setS(ctx, 'bakery', t + 0.6, { ads: 1, l_mkt: 1 }, 0.9, 'back.out(1.4)');
    setS(ctx, 'bakery', t + 1.4, { adm: 1, l_adm: 1 }, 0.9, 'back.out(1.4)');
    ctx.sfx(t + 0.7, 'pop'); ctx.sfx(t + 1.5, 'pop');
    showCard(ctx, o3, t + 0.8);
    t = ctx.stop(t + 3.2);
    ctx.hide(o3, t, 0.4);
    ctx.curtain(t, '#05030a', 0.3, 0.1, 0.6);
    toLoaf(ctx, t + 0.3, { c0: 1, w0: 1, l_ub: 1 }, { ...camRem(1), dist: 21, el: 20, tz: -1.5 });
    const te = cut(ctx, t + 1.4, 1);
    cam(ctx, 'loaf', t + 2.2, { ...camRem(2), dist: 22, el: 21, tz: -1.8 }, 2.0, 'inout');
    showCard(ctx, o4, te - 0.4);
    ctx.valu.act(te, 'nod', 1.0);
    return ctx.stop(te + 1.4);
  },
};

// ---------- s15 · Escena 4: banco, gobierno y dueños ----------
const s15 = {
  build(ctx, t) {
    const { el, tt } = open(ctx, t, {
      id: 's15', title: 'Escena 4 · Banco, gobierno y dueños', kick: 'La película · quién más se lleva su parte', sets: ['bakery'], curtain: '#000',
      camFrom: { ...BK_CAM.finance, dist: 28, ...bakeryZero({ bake: 1, cust: 1, pay: 1, ads: 1, adm: 1 }) },
      html: ccard({ cls: 'b1', h: 'Intereses', ic: 'bank', cc: '#2d7fc4', style: 'left:96px;top:790px;width:1000px', p: 'El horno se compró con un <b>préstamo</b>: el banco cobra sus intereses.' }) +
        ccard({ cls: 'b2', h: 'Impuestos', ic: 'doc', cc: '#a8324a', style: 'left:96px;top:790px;width:1000px', p: 'El gobierno cobra impuestos sobre la utilidad: en La Espiga, el <b>30 %</b>.' }) +
        ccard({ cls: 'b3', h: 'Utilidad neta', ic: 'coins', cc: '#2E9E7A', style: 'left:96px;top:790px;width:1000px', p: 'Lo que queda al final: lo que <b>de verdad es para los dueños</b>.' }),
    });
    const [b1, b2, b3] = ['.b1', '.b2', '.b3'].map((s) => el.querySelector(s));
    cam(ctx, 'bakery', t + 0.3, { ...BK_CAM.finance, tx: ST.bank + 1, shift: -300 }, 2.6, 'inout');
    setS(ctx, 'bakery', t + 1.0, { r3: 1 }, 0.8);
    setS(ctx, 'bakery', t + 1.6, { bank: 1 }, 1.4, 'inout');
    setS(ctx, 'bakery', t + 2.6, { l_int: 1 }, 0.5);
    ctx.sfx(t + 1.7, 'whoosh'); ctx.sfx(t + 2.7, 'clink');
    showCard(ctx, b1, t + 2.0);
    t = ctx.stop(Math.max(tt, t + 3.8));
    ctx.hide(b1, t, 0.4);
    setS(ctx, 'bakery', t, { l_int: 0, r3: 0 }, 0.3);
    cam(ctx, 'bakery', t, { ...BK_CAM.finance, tx: ST.gov + 0.5, dist: 15, shift: -300 }, 1.6, 'inout');
    setS(ctx, 'bakery', t + 0.4, { r4: 1 }, 0.8);
    setS(ctx, 'bakery', t + 0.8, { gov: 1 }, 1.4, 'inout');
    setS(ctx, 'bakery', t + 1.8, { l_tax: 1 }, 0.5);
    ctx.sfx(t + 0.9, 'whoosh'); ctx.sfx(t + 1.9, 'clink');
    showCard(ctx, b2, t + 0.8);
    t = ctx.stop(t + 3.0);
    ctx.hide(b2, t, 0.4);
    setS(ctx, 'bakery', t, { l_tax: 0, r4: 0 }, 0.3);
    cam(ctx, 'bakery', t, { ...BK_CAM.owners, shift: -320 }, 1.8, 'inout');
    setS(ctx, 'bakery', t + 0.5, { r5: 1 }, 0.8);
    setS(ctx, 'bakery', t + 0.9, { own: 1 }, 1.4, 'inout');
    setS(ctx, 'bakery', t + 2.0, { l_net: 1 }, 0.5);
    ctx.sfx(t + 1.0, 'whoosh'); ctx.sfx(t + 2.1, 'chime');
    showCard(ctx, b3, t + 1.0);
    ctx.valu.act(t + 2.2, 'cheer', 1.2);
    return ctx.stop(t + 3.6);
  },
};

// ---------- s16 · La cascada completa ----------
const s16 = {
  build(ctx, t) {
    const { el, tt } = open(ctx, t, {
      id: 's16', title: 'La cascada completa', kick: 'Toda la película en un solo pan', sets: ['loaf'], curtain: '#000',
      camFrom: { ...LOAF_CAM.front, dist: 26, el: 24, ...loafZero() },
      html: ccard({ cls: 'q1', ic: 'bread', cc: '#E0457E', style: 'left:96px;top:820px;width:900px', p: 'Las <b>ventas</b> son el pan completo.' }) +
        ccard({ cls: 'q3', h: 'La última rebanada', ic: 'eye', cc: '#2E9E7A', style: 'left:96px;top:800px;width:1000px', p: 'Es la <b>utilidad neta</b>: la línea que todo inversionista busca primero.' }),
    });
    const [q1, q3] = ['.q1', '.q3'].map((s) => el.querySelector(s));
    cam(ctx, 'loaf', t + 0.3, LOAF_CAM.front, 2.6, 'inout');
    setS(ctx, 'loaf', t + 1.4, { l_all: 1 }, 0.5);
    showCard(ctx, q1, t + 1.6);
    t = ctx.stop(Math.max(tt, t + 3.0));
    ctx.hide(q1, t, 0.4);
    setS(ctx, 'loaf', t, { l_all: 0 }, 0.3);
    cam(ctx, 'loaf', t, LOAF_CAM.wide, 2.0, 'inout');
    let tc = t + 0.3;
    for (let i = 0; i < 4; i++) tc = cut(ctx, tc, i, { fly: 1.3, rem: i === 3, knifeOff: i === 3 }) - 0.9;
    ctx.valu.set(t + 0.4, { lookX: -0.4, lookY: 0.1, follow: 0 }, 0.5);
    t = ctx.stop(tc + 1.4);
    setS(ctx, 'loaf', t + 0.2, { glow: 1, w4: 1 }, 0.8, 'back.out(1.4)');
    cam(ctx, 'loaf', t, { ...LOAF_CAM.wide, tx: 3.2, dist: 21, az: 8 }, 2.0, 'inout');
    ctx.sfx(t + 0.4, 'chime');
    showCard(ctx, q3, t + 0.8);
    ctx.valu.set(t + 0.3, { follow: 1 }, 0.4);
    ctx.valu.act(t + 1.2, 'cheer', 1.2);
    return ctx.stop(t + 3.0);
  },
};

// ---------- s17 · Ahora con números: la película de La Espiga ----------
const ROWS17 = [...ER, ['Depreciación y amortización (D&A)', DA[0], DA[1], 'base note']];
const s17 = {
  build(ctx, t) {
    const { el, tt } = open(ctx, t, {
      id: 's17', title: 'Ahora con números: la película', kick: 'Estado de Resultados de La Espiga · en pesos', sets: ['cinema'], curtain: '#000', look: 'analyst',
      camFrom: { ...CINE_CAM.hall, ...C0, frame: 0, screen: 0.4 },
      html: tableHTML(ROWS17, { style: 'left:96px;top:250px;width:1240px', cls: 'er' }),
    });
    const tb = el.querySelector('.ntable');
    cam(ctx, 'cinema', t + 0.3, { ...CINE_CAM.screen, dist: 24, shift: -560, ty: 4.6 }, 2.6, 'inout');
    ctx.show(tb.querySelector('.nhead'), t + 1.2, { y: -12 });
    ctx.gsap.set(tb.querySelectorAll('.nrow'), { autoAlpha: 0 });
    ctx.M.set(tb, { autoAlpha: 1 }, t + 1.0);
    ctx.valu.set(t + 1.0, { lookX: -0.5, lookY: 0.2, follow: 0 }, 0.5);
    showRows(ctx, tb, [0], t + 1.7);
    t = ctx.stop(Math.max(tt, t + 3.0));
    let te = showRows(ctx, tb, [1, 2], t + 0.1);
    hlRow(ctx, tb, 2, te - 0.4, 1, 'rgba(46,158,122,.18)');
    t = ctx.stop(te + 0.4);
    hlRow(ctx, tb, 2, t, 0);
    te = showRows(ctx, tb, [3, 4], t + 0.1);
    hlRow(ctx, tb, 4, te - 0.4, 1, 'rgba(46,158,122,.18)');
    t = ctx.stop(te + 0.4);
    hlRow(ctx, tb, 4, t, 0);
    te = showRows(ctx, tb, [5, 6, 7], t + 0.1);
    t = ctx.stop(te + 0.4);
    te = showRows(ctx, tb, [8, 9], t + 0.1);
    hlRow(ctx, tb, 8, t + 0.4, 1, 'rgba(46,158,122,.22)');
    ctx.sfx(t + 0.5, 'chime');
    ctx.valu.act(t + 1.2, 'cheer', 1.0);
    return ctx.stop(te + 0.8);
  },
};

// ---------- s18 · Análisis vertical ----------
const V1 = [60, 25, 2, 3.9, 9.1], V2 = [57.5, 23.3, 2.1, 5.1, 12.0], VC = ['#D9A441', '#1A84C4', '#2d7fc4', '#a8324a', '#2E9E7A'], VN = ['Costo de ventas', 'Gastos de operación', 'Intereses', 'Impuestos', 'Utilidad neta'];
const stack = (vals, yr) => `<div class="stk"><span class="sy">${yr}</span><div class="sb">${vals.map((v, i) => `<i style="width:${v}%;--cc:${VC[i]}"><b>${v.toFixed(1)}</b></i>`).join('')}</div></div>`;
const s18 = {
  build(ctx, t) {
    const legend = `<div class="sleg">${VN.map((n, i) => `<span style="--cc:${VC[i]}"><i></i>${n}</span>`).join('')}</div>`;
    const { el, tt } = open(ctx, t, {
      id: 's18', title: 'Análisis vertical', kick: 'Gráfico 1 · ¿a dónde se va cada peso?', sets: ['loaf'], curtain: '#000', look: 'analyst',
      camFrom: { ...LOAF_CAM.front, dist: 26, ty: 3.4, ...loafZero() },
      html: ccard({ cls: 'a1', h: 'Cada renglón entre las ventas del año', ic: 'percent', cc: '#D9434F', style: 'left:96px;top:300px;width:1040px', p: 'Así se ve la <b>estructura</b>: qué parte de cada peso vendido se va a cada lugar.' }) +
        `<div class="card glass-dark cc gstack" style="left:96px;top:700px;width:1600px;--cc:#D9434F">${stack(V1, 'Año 1')}${stack(V2, 'Año 2')}${legend}</div>` +
        ccard({ cls: 'a3', h: 'Solo 12 centavos de cada peso', ic: 'coins', cc: '#2E9E7A', style: 'left:96px;top:300px;width:900px', p: 'se convierten en <b>utilidad neta</b>. Así se compara la estructura de empresas de <b>tamaños muy distintos</b>.' }),
    });
    const [a1, g, a3] = ['.a1', '.gstack', '.a3'].map((s) => el.querySelector(s));
    cam(ctx, 'loaf', t + 0.3, { ...LOAF_CAM.front, ty: 3.7, dist: 21, el: 22 }, 2.6, 'inout');
    for (let i = 0; i < 5; i++) setS(ctx, 'loaf', t + 1.6 + i * 0.25, { ['l_s' + i]: 1 }, 0.5);
    showCard(ctx, a1, t + 1.2);
    t = ctx.stop(Math.max(tt, t + 3.2));
    ctx.hide(a1, t, 0.4);
    cam(ctx, 'loaf', t, { ...LOAF_CAM.front, ty: 2.6, dist: 21, el: 22 }, 1.4, 'inout');
    ctx.show(g, t + 0.3, { y: 40 });
    const segs = [...g.querySelectorAll('.sb i')];
    ctx.M.fromTo(segs, { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease: 'out', stagger: 0.12, immediateRender: false }, t + 0.6);
    ctx.show([...g.querySelectorAll('.sleg span')], t + 1.4, { y: 10, st: 0.08, d: 0.4 });
    ctx.sfx(t + 0.6, 'whoosh');
    ctx.valu.set(t + 0.4, { lookX: -0.3, lookY: -0.3, follow: 0 }, 0.5);
    t = ctx.stop(t + 2.8);
    setS(ctx, 'loaf', t, { glow: 1, l_s0: 0.25, l_s1: 0.25, l_s2: 0.25, l_s3: 0.25 }, 0.8);
    ctx.M.to(segs.filter((_, i) => i % 5 !== 4), { opacity: 0.35, duration: 0.6 }, t);
    showCard(ctx, a3, t + 0.4);
    ctx.valu.act(t + 1.0, 'nod', 1.0);
    return ctx.stop(t + 2.6);
  },
};

// ---------- s19 · Análisis horizontal ----------
const s19 = {
  build(ctx, t) {
    const g1 = barsHTML([{ k: 'Ventas', v: 20.0, c: '#E0457E' }, { k: 'Costo de ventas', v: 15.0, c: '#D9A441' }, { k: 'Gastos de operación', v: 12.0, c: '#1A84C4' }], { max: 60, cls: 'gh1', style: 'left:96px;top:520px;width:1180px' });
    const g2 = barsHTML([{ k: 'Utilidad de operación', v: 53.3, c: '#2E9E7A' }, { k: 'Utilidad neta', v: 57.7, c: '#20B486' }], { max: 60, cls: 'gh2', style: 'left:96px;top:740px;width:1180px' });
    const { el, tt } = open(ctx, t, {
      id: 's19', title: 'Análisis horizontal: ¿qué creció más?', kick: 'Gráfico 2 · crecimiento del Año 1 al Año 2', sets: ['cinema'], curtain: '#000', look: 'analyst',
      camFrom: { ...CINE_CAM.low, ...C0, frame: 0, screen: 0.5 },
      html: ccard({ cls: 'hz1', h: 'El mismo renglón, dos años', ic: 'chart', cc: '#D9434F', style: 'left:96px;top:290px;width:1180px', p: 'Cambio = (Año 2 − Año 1) / Año 1. ¿Qué creció más rápido?' }) + g1 + g2 +
        ccard({ cls: 'hz3', h: 'Apalancamiento operativo', ic: 'lever', cc: '#2E9E7A', style: 'left:1320px;top:520px;width:520px', p: 'Los costos crecieron <b>menos</b> que las ventas, así que la utilidad creció <b>mucho más</b>.' }),
    });
    const [h1, b1, b2, h3] = ['.hz1', '.gh1', '.gh2', '.hz3'].map((s) => el.querySelector(s));
    cam(ctx, 'cinema', t + 0.3, { ...CINE_CAM.low, shift: -420 }, 2.6, 'inout');
    showCard(ctx, h1, t + 1.2);
    t = ctx.stop(Math.max(tt, t + 2.8));
    showBars(ctx, b1, t + 0.2, { count: true, pre: '+', st: 0.35 });
    t = ctx.stop(t + 2.6);
    showBars(ctx, b2, t + 0.2, { count: true, pre: '+', st: 0.4 });
    ctx.sfx(t + 0.4, 'chime');
    showCard(ctx, h3, t + 1.2);
    ctx.valu.act(t + 1.6, 'cheer', 1.0);
    return ctx.stop(t + 3.0);
  },
};

// ---------- s20 · Margen de utilidad: tres lentes ----------
const LENS = [['Margen bruto', 'utilidad bruta entre ventas', 40.0, 42.5, '#D9A441'], ['Margen operativo', 'utilidad de operación entre ventas', 15.0, 19.2, '#1A84C4'], ['Margen neto', 'utilidad neta entre ventas', 9.1, 12.0, '#2E9E7A']];
const s20 = {
  build(ctx, t) {
    const lenses = `<div class="lenses">${LENS.map(([a, b, y1, y2, c]) => `<div class="lens" style="--cc:${c}"><div class="lr"><span class="y1">${y1.toFixed(1)} %</span><i>${icon('arrow', 26, 2.4)}</i><b class="y2">0 %</b></div><h5>${a}</h5><small>${b}</small></div>`).join('')}</div>`;
    const { el, tt, qa } = open(ctx, t, {
      id: 's20', title: 'Margen de utilidad: tres lentes', kick: 'Uno por cada piso de la cascada', sets: ['loaf'], curtain: '#000', look: 'analyst',
      camFrom: { ...LOAF_CAM.front, dist: 26, ...loafZero() },
      html: lenses + ccard({ cls: 'm1', ic: 'percent', cc: '#D9434F', style: 'left:96px;top:300px;width:1180px', p: 'Qué parte de <b>cada peso vendido</b> se convierte en utilidad.' }) +
        ccard({ cls: 'm4', ic: 'coins', cc: '#2E9E7A', style: 'left:96px;top:300px;width:1180px', p: 'El neto responde lo más directo: <b>de cada peso vendido, ¿cuánto le queda a la empresa?</b>' }),
    });
    const ls = qa('.lens'), m1 = el.querySelector('.m1'), m4 = el.querySelector('.m4'), lx = el.querySelector('.lenses');
    const S = ctx.sets.loaf.S;
    cam(ctx, 'loaf', t + 0.3, { ...LOAF_CAM.front, ty: 2.8, dist: 19 }, 2.6, 'inout');
    showCard(ctx, m1, t + 1.2);
    ctx.M.set(lx, { autoAlpha: 1 }, t + 1.0);
    ctx.show(ls, t + 1.6, { y: 30, s: 0.85, st: 0.2, ease: 'back.out(1.6)' });
    t = ctx.stop(Math.max(tt, t + 3.2));
    ctx.hide(m1, t, 0.4);
    const steps = [[0, 1], [1, 2], [3, 4]];
    steps.forEach(([cIdx, rem], k) => {
      const st = {}; for (let i = 0; i <= cIdx; i++) { st['c' + i] = 1; st['w' + i] = 1; }
      ctx.M.to(S, { ...st, duration: 1.2, ease: 'inout' }, t + 0.2);
      ctx.M.to(S, { l_ub: 0, l_uo: 0, l_un: 0, duration: 0.3 }, t + 0.1);
      if (k === 2) ctx.M.to(S, { glow: 1, duration: 0.6 }, t + 1.2);
      cam(ctx, 'loaf', t, { ...camRem(rem, { dist: 17, el: 18 }), ty: 2.6 }, 1.6, 'inout');
      ctx.M.to(ls, { opacity: (i) => (i === k ? 1 : 0.45), scale: (i) => (i === k ? 1.06 : 0.96), duration: 0.5 }, t + 0.2);
      ctx.count(ls[k].querySelector('.y2'), t + 0.8, LENS[k][2], LENS[k][3], 1.2, 1, '', ' %');
      ctx.sfx(t + 0.9, 'tick');
      if (k === 2) showCard(ctx, m4, t + 1.6);
      t = ctx.stop(t + (k === 2 ? 3.2 : 2.6));
    });
    return t;
  },
};

// ---------- s21 · EBITDA ----------
const s21 = {
  build(ctx, t) {
    const eq = (y, a, b, c) => `<div class="eqrow"><span class="ey">${y}</span><b>${money(a)}</b><i>+</i><b>${money(b)}</b><i>=</i><b class="eb">${money(c)}</b></div>`;
    const { el, tt } = open(ctx, t, {
      id: 's21', title: 'EBITDA: útil, pero con letra chiquita', kick: 'Utilidad antes de intereses, impuestos, depreciación y amortización', sets: ['bakery'], curtain: '#000', look: 'analyst',
      camFrom: { ...BK_CAM.kitchen, dist: 24, ...bakeryZero({ bake: 1, cust: 1, pay: 1 }) },
      html: ccard({ cls: 'e1', h: 'EBITDA = utilidad de operación + depreciación', ic: 'chart', cc: '#C9A227', style: 'left:96px;top:300px;width:1000px', p: 'Le «regresa» a la utilidad de operación el desgaste del equipo.' }) +
        `<div class="card glass-dark cc e2" style="left:96px;top:300px;width:1060px;--cc:#C9A227"><div class="hd"><span class="ic">${icon('clock', 34, 1.8)}</span><h4>La depreciación: el horno y la camioneta se desgastan</h4></div><p>Es un gasto que <b>no sale de la caja</b> este año.</p><div class="eqh"><span></span><small>Utilidad de operación</small><i></i><small>Depreciación</small><i></i><small>EBITDA</small></div>${eq('Año 1', 150000, DA[0], EBITDA[0])}${eq('Año 2', 230000, DA[1], EBITDA[1])}</div>` +
        `<div class="card glass-dark cc e3 warn" style="left:96px;top:300px;width:1100px;--cc:#E8632F"><div class="hd"><span class="ic">${icon('alert', 34, 1.8)}</span><h4>La letra chiquita</h4></div><p>Sirve para comparar empresas con <b>deudas distintas</b>. Pero, como advierte <b>Damodaran</b>, no incluye lo que hay que <b>reinvertir</b> para seguir operando ni el <b>capital de trabajo</b>.</p><p class="big"><b>Un EBITDA alto no siempre es efectivo disponible.</b></p></div>`,
    });
    const [e1, e2, e3] = ['.e1', '.e2', '.e3'].map((s) => el.querySelector(s));
    cam(ctx, 'bakery', t + 0.3, { ...BK_CAM.kitchen, shift: -330, az: -18 }, 2.8, 'inout');
    setS(ctx, 'bakery', t + 1.2, { l_ppe: 1 }, 0.5);
    showCard(ctx, e1, t + 1.2);
    t = ctx.stop(Math.max(tt, t + 3.0));
    ctx.hide(e1, t, 0.4);
    setS(ctx, 'bakery', t, { l_ppe: 0, l_dep: 1 }, 0.5);
    cam(ctx, 'bakery', t, { az: 6, el: 9, dist: 26, tx: -2, ty: 2.2, tz: 1, shift: -360 }, 2.4, 'inout');
    setS(ctx, 'bakery', t + 0.8, { van: 0.3 }, 2.0, 'inout');
    showCard(ctx, e2, t + 0.5);
    const rows = [...e2.querySelectorAll('.eqrow')];
    ctx.show(rows, t + 1.2, { x: -20, y: 0, st: 0.5, d: 0.5 });
    rows.forEach((r, i) => ctx.M.fromTo(r.querySelector('.eb'), { scale: 0.6, color: '#ffffff' }, { scale: 1, color: '#FFD27A', duration: 0.6, ease: 'back.out(2)', immediateRender: false }, t + 1.7 + i * 0.5));
    ctx.sfx(t + 1.7, 'tick'); ctx.sfx(t + 2.2, 'tick');
    t = ctx.stop(t + 3.2);
    ctx.hide(e2, t, 0.4);
    setS(ctx, 'bakery', t, { l_dep: 0 }, 0.3);
    showCard(ctx, e3, t + 0.4);
    ctx.valu.set(t + 0.3, { brow: 0.6, lookX: -0.3 }, 0.4);
    ctx.valu.act(t + 1.0, 'shake', 1.0);
    ctx.valu.set(t + 2.2, { brow: 0, lookX: 0 }, 0.4);
    return ctx.stop(t + 3.0);
  },
};

export default { s11, s12, s13, s14, s15, s16, s17, s18, s19, s20, s21 };
