// Bloque C del M4: capítulo 3 «La foto · Balance General» y capítulo 4 «La cámara de la caja · Flujo de efectivo».
import { icon } from '../ui.js';
import { BG, FE } from '../content.js';
import { useSets, cam, setS, ccard, showCard, open, chapterCover, lbOff, tableHTML, showRows, hlRow, barsHTML, showBars, money } from './common.js';
import { BK_CAM, ST } from '../world/bakery.js';
import { SC_CAM } from '../world/scale.js';
import { RG_CAM } from '../world/register.js';
import { bakeryZero } from './a.js';

const scaleZero = (o = {}) => ({ a0: 0, a1: 0, a2: 0, a3: 0, p0: 0, p1: 0, p2: 0, k0: 0, k1: 0, tilt: 0, eq: 0, hlC: 0, l_a0: 0, l_a1: 0, l_a2: 0, l_a3: 0, l_p0: 0, l_p1: 0, l_p2: 0, l_k0: 0, l_k1: 0, l_A: 0, l_P: 0, ...o });
const scaleFull = (o = {}) => scaleZero({ a0: 1, a1: 1, a2: 1, a3: 1, p0: 1, p1: 1, p2: 1, k0: 1, k1: 1, ...o });
const regZero = (o = {}) => ({ op: 0, inv: 0, fin: 0, cash: 80000, rec: 1, flow: 1, l_op: 0, l_inv: 0, l_fin: 0, l_opn: 0, l_invn: 0, l_finn: 0, l_cash: 0, ...o });
const CCTV = `<div class="cctv" aria-hidden="true"><span class="rec"><i></i>REC</span><span class="ts">CAM 01 · CAJA · 31/12 · <b>23:59</b></span><i class="br tl"></i><i class="br tr"></i><i class="br bl"></i><i class="br br2"></i><i class="scan"></i></div>`;
const showCctv = (ctx, el, t) => { const c = el.querySelector('.cctv'); if (c) ctx.show(c, t, { y: 0, d: 0.6 }); };

// ======================= Capítulo 3 · La foto =======================
const s22 = {
  build(ctx, t) {
    const pol = `<div class="polaroid big"><div class="ph"><span>La Espiga</span></div><b>31 de diciembre · Año 2</b><small>la foto del cierre</small></div>`;
    const three = `<div class="three">${[['coins', 'Lo que tiene', 'activos', '#1A84C4'], ['doc', 'Lo que debe', 'pasivos', '#E8632F'], ['users', 'Lo que es de los dueños', 'capital contable', '#2E9E7A']].map(([ic, a, b, c]) => `<div class="t3" style="--cc:${c}"><span>${icon(ic, 44, 1.6)}</span><b>${a}</b><small>${b}</small></div>`).join('')}</div>`;
    const { el, card, ready } = chapterCover(ctx, t, {
      id: 's22', n: 3, title: 'La foto', kick: 'Capítulo 3 · Balance General', sub: '¡Clic! El Balance General <b>congela</b> a La Espiga en una fecha: el último día del año.', pal: 'photo', sets: ['bakery'],
      camFrom: { ...BK_CAM.wide, dist: 30, tx: -6, tz: 8, el: 8, ...bakeryZero({ bake: 1, cust: 1, ads: 1, adm: 1 }) }, html: pol + three,
    });
    const S = ctx.sets.bakery.S, p = el.querySelector('.polaroid'), th = [...el.querySelectorAll('.t3')];
    cam(ctx, 'bakery', t + 0.3, { az: -4, el: 9, dist: 40, tx: 2, ty: 2.6, tz: 2, shift: -300 }, 3.0, 'inout');
    setS(ctx, 'bakery', t + 0.9, { photo: 1 }, 0.8, 'back.out(1.6)');
    ctx.M.fromTo(S, { flash: 0 }, { flash: 1, duration: 0.06, immediateRender: false }, t + 3.4); ctx.M.to(S, { flash: 0, duration: 0.6 }, t + 3.5);
    ctx.curtain(t + 3.4, '#ffffff', 0.05, 0.05, 0.6); ctx.sfx(t + 3.4, 'click');
    ctx.show(p, t + 3.7, { y: -80, r: 14, s: 0.7, d: 0.9, ease: 'back.out(1.3)' });
    t = ctx.stop(ready + 0.8);
    lbOff(ctx, t);
    ctx.hide(card, t, 0.4);
    ctx.M.to(p, { x: 120, y: -30, rotation: -6, scale: 0.8, duration: 0.8, ease: 'inout' }, t);
    ctx.show(th, t + 0.4, { y: 40, s: 0.9, st: 0.25, ease: 'back.out(1.6)' });
    th.forEach((_, i) => ctx.sfx(t + 0.4 + i * 0.25, 'pop'));
    ctx.valu.act(t + 1.2, 'nod', 1.0);
    return ctx.stop(t + 2.8);
  },
};

const ruler = (a, b, cls = '') => `<div class="ruler ${cls}"><i></i><span>${a}</span><span>${b}</span></div>`;
const s23 = {
  build(ctx, t) {
    const { el, tt } = open(ctx, t, {
      id: 's23', title: 'Lo que tiene: activos', kick: 'La foto · de lo más líquido a lo menos líquido', pal: 'bakery', sets: ['bakery'], curtain: '#fffaf2',
      camFrom: { ...BK_CAM.wide, dist: 56, ...bakeryZero({ bake: 1, cust: 1, ads: 1, adm: 1 }) },
      html: ccard({ cls: 'a1', h: 'Los activos', ic: 'coins', cc: '#1A84C4', style: 'left:96px;top:760px;width:1040px', p: 'Lo que la panadería <b>tiene</b>, ordenado de lo más líquido a lo menos líquido.', html: ruler('más líquido', 'menos líquido') }) +
        ccard({ cls: 'a2', h: 'Activo circulante', ic: 'clock', cc: '#3FA9F5', style: 'left:96px;top:740px;width:1100px', p: 'Se vuelve efectivo en <b>menos de un año</b>.', chips: ['Efectivo · la caja', 'Cuentas por cobrar · el pagaré', 'Inventarios · harina y pan'] }) +
        ccard({ cls: 'a3', h: 'Propiedad, planta y equipo', ic: 'home', cc: '#0B4F8A', style: 'left:96px;top:760px;width:1100px', p: 'El horno, la camioneta y el local: <b>activo no circulante</b>, de largo plazo.' }),
    });
    const [a1, a2, a3] = ['.a1', '.a2', '.a3'].map((s) => el.querySelector(s));
    cam(ctx, 'bakery', t + 0.3, { ...BK_CAM.wide, tx: 2 }, 2.6, 'inout');
    showCard(ctx, a1, t + 1.4);
    ctx.M.fromTo(a1.querySelector('.ruler i'), { scaleX: 0 }, { scaleX: 1, duration: 1.2, ease: 'inout', immediateRender: false }, t + 2.0);
    t = ctx.stop(Math.max(tt, t + 3.4));
    ctx.hide(a1, t, 0.4);
    cam(ctx, 'bakery', t, { az: 10, el: 12, dist: 17, tx: -2.5, ty: 2.4, tz: -1.5, shift: 0 }, 1.8, 'inout');
    setS(ctx, 'bakery', t + 0.6, { l_cash: 1, r0: 1 }, 0.5); ctx.sfx(t + 0.6, 'clink');
    setS(ctx, 'bakery', t + 1.2, { cafe: 1, iou: 1 }, 0.8, 'back.out(1.5)');
    setS(ctx, 'bakery', t + 1.6, { l_cxc: 1 }, 0.5); ctx.sfx(t + 1.6, 'pop');
    setS(ctx, 'bakery', t + 2.2, { l_inv: 1 }, 0.5); ctx.sfx(t + 2.2, 'pop');
    showCard(ctx, a2, t + 0.8);
    t = ctx.stop(t + 3.6);
    ctx.hide(a2, t, 0.4);
    setS(ctx, 'bakery', t, { l_cash: 0, l_cxc: 0, l_inv: 0, r0: 0 }, 0.4);
    cam(ctx, 'bakery', t, { az: -6, el: 11, dist: 30, tx: -4, ty: 2.6, tz: 0, shift: 0 }, 2.0, 'inout');
    setS(ctx, 'bakery', t + 0.8, { l_ppe: 1, r1: 1 }, 0.5);
    setS(ctx, 'bakery', t + 1.3, { l_van: 1, r2: 1 }, 0.5);
    ctx.sfx(t + 0.8, 'thump'); ctx.sfx(t + 1.3, 'thump');
    showCard(ctx, a3, t + 1.0);
    ctx.valu.act(t + 1.6, 'nod', 1.0);
    return ctx.stop(t + 3.0);
  },
};

const s24 = {
  build(ctx, t) {
    const { el, tt } = open(ctx, t, {
      id: 's24', title: 'Lo que debe: pasivos', kick: 'La foto · ordenados por plazo', pal: 'bakery', sets: ['bakery'], curtain: '#fffaf2',
      camFrom: { ...BK_CAM.wide, ...bakeryZero({ bake: 1, cust: 1, ads: 1, adm: 1 }) },
      html: ccard({ cls: 'p1', h: 'Los pasivos', ic: 'doc', cc: '#E8632F', style: 'left:96px;top:760px;width:1040px', p: 'Lo que la panadería <b>debe</b>, ordenado por <b>plazo</b>.', html: ruler('menos de un año', 'más de un año', 'warm') }) +
        ccard({ cls: 'p2', h: 'Pasivo circulante', ic: 'clock', cc: '#F2A33A', style: 'left:96px;top:740px;width:1100px', p: 'Se paga en <b>menos de un año</b>.', chips: ['Cuenta por pagar · la factura de la harina', 'Porción corriente · lo que toca pagar este año del préstamo'] }) +
        ccard({ cls: 'p3', h: 'Deuda de largo plazo', ic: 'bank', cc: '#D9434F', style: 'left:96px;top:760px;width:1100px', p: 'El resto del préstamo del horno: <b>pasivo no circulante</b>.' }),
    });
    const [p1, p2, p3] = ['.p1', '.p2', '.p3'].map((s) => el.querySelector(s));
    cam(ctx, 'bakery', t + 0.3, { ...BK_CAM.wide, tx: 4 }, 2.6, 'inout');
    showCard(ctx, p1, t + 1.4);
    ctx.M.fromTo(p1.querySelector('.ruler i'), { scaleX: 0 }, { scaleX: 1, duration: 1.2, ease: 'inout', immediateRender: false }, t + 2.0);
    t = ctx.stop(Math.max(tt, t + 3.4));
    ctx.hide(p1, t, 0.4);
    cam(ctx, 'bakery', t, { az: -18, el: 10, dist: 15, tx: ST.kitchen - 4.2, ty: 2.2, tz: 1.0, shift: -300 }, 1.8, 'inout');
    setS(ctx, 'bakery', t + 0.6, { sup: 1 }, 0.8, 'back.out(1.5)');
    setS(ctx, 'bakery', t + 1.2, { l_cxp: 1 }, 0.5); ctx.sfx(t + 1.2, 'pop');
    showCard(ctx, p2, t + 0.8);
    t = ctx.stop(t + 3.0);
    ctx.hide(p2, t, 0.4);
    setS(ctx, 'bakery', t, { l_cxp: 0 }, 0.3);
    cam(ctx, 'bakery', t, { ...BK_CAM.finance, tx: ST.bank + 0.5, dist: 15, shift: -300 }, 2.2, 'inout');
    setS(ctx, 'bakery', t + 1.0, { l_debt: 1, r3: 1 }, 0.5); ctx.sfx(t + 1.0, 'thump');
    showCard(ctx, p3, t + 1.0);
    ctx.valu.act(t + 1.6, 'nod', 1.0);
    return ctx.stop(t + 3.0);
  },
};

const s25 = {
  build(ctx, t) {
    const eq = `<div class="minieq"><span>Activo total</span><i>−</i><span>Pasivo total</span><i>=</i><b>Capital contable</b></div>`;
    const { el, tt } = open(ctx, t, {
      id: 's25', title: 'Lo que es de los dueños: capital contable', kick: 'La foto · palabra clave del reparto', pal: 'bakery', sets: ['bakery'], curtain: '#fffaf2',
      camFrom: { ...BK_CAM.owners, dist: 22, ...bakeryZero({ bake: 1, cust: 1, ads: 1, adm: 1 }) },
      html: ccard({ cls: 'k1', h: 'Capital contable', ic: 'users', cc: '#2E9E7A', style: 'left:96px;top:780px;width:1000px', p: 'Lo que <b>es de los dueños</b>: la primera palabra clave del reparto.' }) +
        ccard({ cls: 'k2', h: 'Se forma con dos cosas', ic: 'coins', cc: '#2E9E7A', style: 'left:96px;top:740px;width:1100px', chips: ['Capital social · lo que pusieron los socios', 'Utilidades retenidas · lo que se quedó en la panadería'] }) +
        ccard({ cls: 'k3', h: 'Valor en libros', ic: 'doc', cc: '#2E9E7A', style: 'left:96px;top:700px;width:1180px', p: 'Puede ser distinto de lo que el <b>mercado</b> paga por la empresa, y es la base del <b>ROE</b> del Módulo 5.', html: eq }),
    });
    const [k1, k2, k3] = ['.k1', '.k2', '.k3'].map((s) => el.querySelector(s));
    cam(ctx, 'bakery', t + 0.3, { ...BK_CAM.owners, shift: -320 }, 2.6, 'inout');
    setS(ctx, 'bakery', t + 1.0, { r5: 1 }, 0.6);
    setS(ctx, 'bakery', t + 1.4, { own: 1 }, 1.0, 'inout');
    showCard(ctx, k1, t + 1.4);
    ctx.sfx(t + 1.6, 'chime');
    t = ctx.stop(Math.max(tt, t + 3.2));
    ctx.hide(k1, t, 0.4);
    setS(ctx, 'bakery', t + 0.4, { l_cap: 1 }, 0.5);
    showCard(ctx, k2, t + 0.4);
    t = ctx.stop(t + 2.6);
    ctx.hide(k2, t, 0.4);
    showCard(ctx, k3, t + 0.4);
    ctx.show(k3.querySelector('.minieq'), t + 1.0, { y: 14 });
    ctx.valu.act(t + 1.4, 'nod', 1.0);
    return ctx.stop(t + 3.0);
  },
};

const s26 = {
  build(ctx, t) {
    const { el, tt } = open(ctx, t, {
      id: 's26', title: 'La ecuación que nunca se rompe', kick: 'La foto · la balanza', pal: 'photo', sets: ['scale'], curtain: '#ffffff',
      camFrom: { ...SC_CAM.front, dist: 34, ...scaleZero() },
      html: `<div class="bigeq"><span class="be a">Activo total</span><i>=</i><span class="be p">Pasivo total</span><i>+</i><span class="be k">Capital contable</span></div>` +
        ccard({ cls: 'e1', ic: 'scale', cc: '#1A84C4', style: 'left:96px;top:830px;width:820px', p: 'Izquierda: todo lo que <b>tiene</b>. Derecha: <b>quién lo financió</b>, los acreedores y los dueños.' }) +
        ccard({ cls: 'e2', ic: 'check', cc: '#2E9E7A', style: 'left:520px;top:870px;width:880px', p: 'No importa el tamaño ni la industria: <b>siempre cuadra</b>.' }),
    });
    const [e1, e2, be] = ['.e1', '.e2', '.bigeq'].map((s) => el.querySelector(s));
    const S = ctx.sets.scale.S;
    cam(ctx, 'scale', t + 0.3, SC_CAM.front, 2.6, 'inout');
    ['a0', 'a1', 'a2', 'a3'].forEach((k, i) => { ctx.M.to(S, { [k]: 1, duration: 0.9, ease: 'none' }, t + 1.0 + i * 0.4); ctx.M.to(S, { ['l_' + k]: 1, duration: 0.4 }, t + 1.6 + i * 0.4); ctx.sfx(t + 1.6 + i * 0.4, 'thump'); });
    ['p0', 'p1', 'p2', 'k0', 'k1'].forEach((k, i) => { ctx.M.to(S, { [k]: 1, duration: 0.9, ease: 'none' }, t + 3.2 + i * 0.4); ctx.M.to(S, { ['l_' + k]: 1, duration: 0.4 }, t + 3.8 + i * 0.4); ctx.sfx(t + 3.8 + i * 0.4, 'thump'); });
    showCard(ctx, e1, t + 1.2);
    ctx.valu.set(t + 1.0, { lookX: -0.5, lookY: 0.2, follow: 0 }, 0.5);
    t = ctx.stop(Math.max(tt, t + 6.4));
    ctx.hide(e1, t, 0.4);
    setS(ctx, 'scale', t, { l_a0: 0, l_a1: 0, l_a2: 0, l_a3: 0, l_p0: 0, l_p1: 0, l_p2: 0, l_k0: 0, l_k1: 0 }, 0.4);
    setS(ctx, 'scale', t + 0.5, { eq: 1, l_A: 1, l_P: 1 }, 0.8);
    ctx.M.set(be, { autoAlpha: 1 }, t + 0.4);
    ctx.show([...be.children], t + 0.5, { y: 30, s: 0.8, st: 0.15, ease: 'back.out(1.8)' });
    ctx.sfx(t + 0.6, 'chime');
    showCard(ctx, e2, t + 1.4);
    ctx.valu.set(t + 0.3, { follow: 1 }, 0.4);
    ctx.valu.act(t + 1.2, 'cheer', 1.2);
    return ctx.stop(t + 3.0);
  },
};

const s27 = {
  build(ctx, t) {
    const cushion = `<div class="cushion"><div class="cu ac"><b>Activo circulante</b><small>efectivo · cuentas por cobrar · inventarios</small></div><i>−</i><div class="cu pc"><b>Pasivo circulante</b><small>cuentas por pagar · porción corriente</small></div><i>=</i><div class="cu ct"><b>Capital de trabajo</b><small>el colchón del día a día</small></div></div>`;
    const { el, tt } = open(ctx, t, {
      id: 's27', title: 'Liquidez y capital de trabajo', kick: 'La foto · dos palabras clave del reparto', pal: 'photo', sets: ['scale'], curtain: '#ffffff',
      camFrom: { ...SC_CAM.front, ...scaleFull() },
      html: ccard({ cls: 'l1', h: 'Liquidez', ic: 'drop', cc: '#3FA9F5', style: 'left:96px;top:300px;width:780px', p: 'Poder pagar lo de <b>corto plazo</b> con lo que tienes o con lo que puedes convertir <b>pronto</b> en efectivo.' }) +
        `<div class="card glass cc l2" style="left:96px;top:760px;width:1500px;--cc:#2E9E7A">${cushion}</div>` +
        ccard({ cls: 'l3a', h: 'Ganar no basta', ic: 'alert', cc: '#E8632F', style: 'left:96px;top:300px;width:760px', p: 'Una panadería puede ganar mucho y <b>quedarse sin efectivo</b> si su dinero está atrapado en harina o en clientes que pagan tarde.' }) +
        ccard({ cls: 'l3b', h: 'Negativo no siempre es malo', ic: 'cart', cc: '#2E9E7A', style: 'left:1080px;top:300px;width:740px', p: 'Los <b>supermercados</b> cobran de contado y pagan después: operan así a propósito.' }),
    });
    const [l1, l2, l3a, l3b] = ['.l1', '.l2', '.l3a', '.l3b'].map((s) => el.querySelector(s));
    cam(ctx, 'scale', t + 0.3, { ...SC_CAM.front, shift: -360 }, 2.6, 'inout');
    setS(ctx, 'scale', t + 1.2, { hlC: 1 }, 1.2, 'inout');
    setS(ctx, 'scale', t + 1.6, { l_a0: 1, l_a1: 1, l_a2: 1, l_p0: 1, l_p1: 1 }, 0.6);
    showCard(ctx, l1, t + 1.2);
    t = ctx.stop(Math.max(tt, t + 3.2));
    ctx.hide(l1, t, 0.4);
    cam(ctx, 'scale', t, { ...SC_CAM.front, ty: 3.2, dist: 29, shift: 0 }, 1.8, 'inout');
    showCard(ctx, l2, t + 0.4);
    ctx.show([...l2.querySelectorAll('.cu, i')], t + 0.8, { y: 18, st: 0.18, d: 0.5 });
    ctx.sfx(t + 1.6, 'chime');
    t = ctx.stop(t + 3.0);
    ctx.hide(l2, t, 0.4);
    setS(ctx, 'scale', t, { l_a0: 0, l_a1: 0, l_a2: 0, l_p0: 0, l_p1: 0 }, 0.4);
    cam(ctx, 'scale', t, { ...SC_CAM.front, dist: 30, ty: 5.2 }, 1.8, 'inout');
    showCard(ctx, l3a, t + 0.4);
    showCard(ctx, l3b, t + 1.2);
    ctx.valu.act(t + 1.0, 'shake', 1.0);
    ctx.valu.act(t + 2.2, 'nod', 1.0);
    return ctx.stop(t + 3.4);
  },
};

// ---------- s28 · Ahora con números: la foto ----------
const ROWS28 = [['Activo', null, null, 'grp'], ...BG.act, ['Pasivo', null, null, 'grp'], ...BG.pas, ['Capital contable', null, null, 'grp'], ...BG.cap];
const s28 = {
  build(ctx, t) {
    const { el, tt } = open(ctx, t, {
      id: 's28', title: 'Ahora con números: la foto', kick: 'Balance General de La Espiga · al cierre de cada año', pal: 'photo', sets: ['scale'], curtain: '#ffffff', look: 'analyst',
      camFrom: { ...SC_CAM.front, dist: 30, shift: -520, ...scaleFull() },
      html: tableHTML(ROWS28, { style: 'left:96px;top:236px;width:1060px', cls: 'bg compact' }) +
        `<div class="card glass cc chk" style="left:1200px;top:560px;width:620px;--cc:#2E9E7A"><div class="hd"><span class="ic">${icon('check', 34, 2)}</span><h4>¿Cuadra? Año 2</h4></div><p class="ceq"><span>365,000</span> + <span>623,500</span> = <b>988,500</b></p><p>Pasivo + capital = <b>activo total</b>. ✔ Cuadra.</p></div>`,
    });
    const tb = el.querySelector('.ntable'), chk = el.querySelector('.chk');
    cam(ctx, 'scale', t + 0.3, { ...SC_CAM.front, dist: 26, shift: -560 }, 2.6, 'inout');
    ctx.gsap.set(tb.querySelectorAll('.nrow'), { autoAlpha: 0 });
    ctx.M.set(tb, { autoAlpha: 1 }, t + 1.0);
    ctx.show(tb.querySelector('.nhead'), t + 1.2, { y: -12 });
    ctx.valu.set(t + 1.0, { lookX: -0.5, lookY: 0.2, follow: 0 }, 0.5);
    t = ctx.stop(Math.max(tt, t + 2.6));
    let te = showRows(ctx, tb, [0, 1, 2, 3, 4, 5, 6], t + 0.1, { st: 0.32 });
    hlRow(ctx, tb, 6, te - 0.3, 1, 'rgba(26,132,196,.16)');
    t = ctx.stop(te + 0.4);
    te = showRows(ctx, tb, [7, 8, 9, 10, 11, 12, 13, 14, 15, 16], t + 0.1, { st: 0.26 });
    t = ctx.stop(te + 0.4);
    hlRow(ctx, tb, 12, t, 1, 'rgba(232,99,47,.14)'); hlRow(ctx, tb, 16, t + 0.2, 1, 'rgba(46,158,122,.16)');
    showCard(ctx, chk, t + 0.5);
    ctx.show([...chk.querySelectorAll('.ceq span, .ceq b')], t + 0.9, { y: 12, st: 0.25, d: 0.5 });
    ctx.sfx(t + 1.6, 'chime');
    ctx.valu.act(t + 1.8, 'cheer', 1.0);
    return ctx.stop(t + 3.2);
  },
};

const s29 = {
  build(ctx, t) {
    const g3 = barsHTML([{ k: 'Año 1', v: 180000, c: '#7CCB8E', txt: '180,000' }, { k: 'Año 2', v: 283500, c: '#2E9E7A', txt: '283,500' }], { max: 320000, h: 'Gráfico 3 · capital de trabajo', cls: 'g3', style: 'left:96px;top:300px;width:1100px' });
    const gauge = (v, y) => `<div class="gauge"><svg viewBox="0 0 200 120"><path d="M20 110 A80 80 0 0 1 180 110" class="gt"/><path d="M20 110 A80 80 0 0 1 180 110" class="gv" pathLength="100" style="stroke-dasharray:${(v / 4) * 100} 100"/></svg><b>${v.toFixed(2)}</b><small>${y}</small></div>`;
    const { el, tt } = open(ctx, t, {
      id: 's29', title: 'Con números: el colchón y la razón circulante', kick: 'Capital de trabajo y liquidez', pal: 'photo', sets: ['scale'], curtain: '#ffffff', look: 'analyst',
      camFrom: { ...SC_CAM.front, shift: -560, ...scaleFull({ hlC: 1 }) },
      html: g3 + `<div class="g3f"><span>300,000 − 120,000 = <b>180,000</b></span><span>428,500 − 145,000 = <b>283,500</b></span></div>` +
        ccard({ cls: 'w2', h: 'Creció 103,500', ic: 'coins', cc: '#2E9E7A', style: 'left:96px;top:660px;width:1100px', p: 'Ese dinero está <b>trabajando</b> en caja, en clientes y en inventario: por eso el efectivo no creció al mismo ritmo que la utilidad.' }) +
        `<div class="card glass cc rc" style="left:96px;top:300px;width:1100px;--cc:#1A84C4"><div class="hd"><span class="ic">${icon('drop', 34, 1.8)}</span><h4>Razón circulante = activo circulante ÷ pasivo circulante</h4></div><div class="gauges">${gauge(2.5, 'Año 1 · 300,000 ÷ 120,000')}${gauge(2.96, 'Año 2 · 428,500 ÷ 145,000')}</div><p>Por cada peso que debe a corto plazo, tiene <b>casi tres</b> para pagarlo.</p></div>`,
    });
    const [g, f, w2, rc] = ['.g3', '.g3f', '.w2', '.rc'].map((s) => el.querySelector(s));
    cam(ctx, 'scale', t + 0.3, { ...SC_CAM.front, dist: 26, shift: -560 }, 2.6, 'inout');
    ctx.M.set(g, { autoAlpha: 1 }, t + 1.0);
    showBars(ctx, g, t + 1.1, { st: 0.5 });
    ctx.show(f, t + 2.2, { y: 14 });
    t = ctx.stop(Math.max(tt, t + 3.4));
    showCard(ctx, w2, t + 0.2);
    ctx.valu.act(t + 0.8, 'nod', 1.0);
    t = ctx.stop(t + 2.4);
    ctx.hide([g, f, w2], t, 0.4);
    showCard(ctx, rc, t + 0.4);
    ctx.M.fromTo([...rc.querySelectorAll('.gv')], { strokeDashoffset: 100 }, { strokeDashoffset: 0, duration: 1.2, ease: 'out', stagger: 0.4, immediateRender: false }, t + 0.9);
    ctx.sfx(t + 1.0, 'tick'); ctx.sfx(t + 1.4, 'tick');
    ctx.valu.act(t + 1.8, 'cheer', 1.0);
    return ctx.stop(t + 3.2);
  },
};

// ======================= Capítulo 4 · La cámara de la caja =======================
const s30 = {
  build(ctx, t) {
    const { el, ready } = chapterCover(ctx, t, {
      id: 's30', n: 4, title: 'La cámara de la caja', kick: 'Capítulo 4 · Flujo de efectivo', sub: 'Está grabando y <b>no le importan las promesas</b>: solo registra el dinero que de verdad entra y sale.', sets: ['register'],
      camFrom: { ...RG_CAM.tank, dist: 22, az: -30, ...regZero({ rec: 0 }) }, html: CCTV, chips: [`${icon('cctv', 22)} Operación`, 'Inversión', 'Financiamiento'],
    });
    cam(ctx, 'register', t + 0.3, { ...RG_CAM.tank, shift: -380 }, 3.6, 'inout');
    setS(ctx, 'register', t + 1.0, { rec: 1 }, 0.3);
    showCctv(ctx, el, t + 1.0);
    ctx.sfx(t + 1.0, 'alarm');
    t = ctx.stop(ready + 0.6);
    lbOff(ctx, t);
    return t + 0.1;
  },
};

const s31 = {
  build(ctx, t) {
    const split = `<div class="split2"><div class="sp peli"><div class="sh">${icon('film', 36, 1.6)} La película</div><div class="big">Venta ✔</div><p>200 conchas a la cafetería: <b>ya cuenta</b>.</p></div>
      <div class="sp caja"><div class="sh">${icon('cctv', 36, 1.6)} La cámara de la caja <span class="rec">● REC</span></div><div class="big">$0</div><p>El dinero llega en <b>30 días</b>: hoy no hay nada.</p></div></div>`;
    const { el, tt } = open(ctx, t, {
      id: 's31', title: 'Ganar no es tener efectivo', kick: 'La cámara de la caja', sets: ['bakery'], curtain: '#000',
      camFrom: { ...BK_CAM.counter, ...bakeryZero({ bake: 1, cust: 1, pay: 1, cctv: 1 }) },
      html: CCTV + ccard({ cls: 'c1', h: 'Base de acumulación (devengado)', ic: 'doc', cc: '#20B486', style: 'left:96px;top:760px;width:1100px', p: 'La contabilidad registra una venta <b>cuando se hace</b>, aunque el cliente todavía no pague.' }) + split +
        ccard({ cls: 'c3', h: 'El único que muestra el dinero real', ic: 'cctv', cc: '#20B486', style: 'left:96px;top:800px;width:1200px', p: 'De los tres estados, el <b>flujo de efectivo</b> es el único que muestra el movimiento real del dinero.' }),
    });
    const [c1, c3] = ['.c1', '.c3'].map((s) => el.querySelector(s)), sp = [...el.querySelectorAll('.sp')], spl = el.querySelector('.split2');
    showCctv(ctx, el, t + 0.6);
    cam(ctx, 'bakery', t + 0.3, { ...BK_CAM.counter, az: 14, tx: -1.5, shift: -300 }, 2.6, 'inout');
    setS(ctx, 'bakery', t + 1.0, { cafe: 1 }, 0.8, 'back.out(1.5)');
    showCard(ctx, c1, t + 1.4);
    t = ctx.stop(Math.max(tt, t + 3.0));
    ctx.hide(c1, t, 0.4);
    setS(ctx, 'bakery', t + 0.3, { iou: 1, l_cxc: 1 }, 0.7, 'back.out(1.5)');
    ctx.show(sp[0], t + 0.6, { x: -40, y: 0 }); ctx.show(sp[1], t + 1.2, { x: 40, y: 0 });
    ctx.sfx(t + 0.7, 'clink'); ctx.sfx(t + 1.3, 'thump');
    ctx.valu.set(t + 1.3, { brow: -0.4, lookX: 0.4 }, 0.4);
    t = ctx.stop(t + 2.8);
    ctx.M.to(spl, { y: -170, duration: 0.8, ease: 'inout' }, t);
    showCard(ctx, c3, t + 0.5);
    ctx.valu.set(t + 0.3, { brow: 0, lookX: 0 }, 0.4);
    ctx.valu.act(t + 1.0, 'nod', 1.0);
    return ctx.stop(t + 2.6);
  },
};

const s32 = {
  build(ctx, t) {
    const { el, tt } = open(ctx, t, {
      id: 's32', title: 'Tres tuberías', kick: 'La cámara de la caja', sets: ['register'], curtain: '#000',
      camFrom: { ...RG_CAM.wide, dist: 38, ...regZero() },
      html: CCTV + ccard({ cls: 't1', ic: 'cctv', cc: '#20B486', style: 'left:96px;top:820px;width:900px', p: 'Imaginen la <b>caja</b> con tres tuberías.' }) +
        ccard({ cls: 't2', h: 'Operación', ic: 'bread', cc: '#20B486', style: 'left:96px;top:780px;width:980px', p: 'El dinero de <b>vender pan</b>, menos lo que se paga de harina, sueldos y renta.' }) +
        ccard({ cls: 't3', h: 'Inversión', ic: 'home', cc: '#EE7F35', style: 'left:96px;top:780px;width:980px', p: 'Comprar o vender cosas de <b>largo plazo</b>, como un horno nuevo.' }) +
        ccard({ cls: 't4', h: 'Financiamiento', ic: 'bank', cc: '#1A84C4', style: 'left:96px;top:760px;width:1040px', p: 'Lo que entra o sale con los <b>bancos y los dueños</b>: préstamos, pagos de deuda, aportaciones y dividendos.' }),
    });
    const [t1, t2, t3, t4] = ['.t1', '.t2', '.t3', '.t4'].map((s) => el.querySelector(s));
    showCctv(ctx, el, t + 0.6);
    cam(ctx, 'register', t + 0.3, RG_CAM.wide, 2.8, 'inout');
    setS(ctx, 'register', t + 1.4, { l_cash: 1 }, 0.5);
    showCard(ctx, t1, t + 1.4);
    t = ctx.stop(Math.max(tt, t + 3.0));
    const P = [[t1, t2, 'op', 'l_op', RG_CAM.op], [t2, t3, 'inv', 'l_inv', RG_CAM.inv], [t3, t4, 'fin', 'l_fin', RG_CAM.fin]];
    P.forEach(([prev, card, k, l, c], i) => {
      ctx.hide(prev, t, 0.4);
      if (i) setS(ctx, 'register', t, { [P[i - 1][3]]: 0 }, 0.3); else setS(ctx, 'register', t, { l_cash: 0 }, 0.3);
      cam(ctx, 'register', t, c, 1.8, 'inout');
      setS(ctx, 'register', t + 0.5, { [k]: 1 }, 2.0, 'none');
      setS(ctx, 'register', t + 1.6, { [l]: 1 }, 0.5);
      ctx.sfx(t + 0.6, 'whoosh');
      showCard(ctx, card, t + 0.8);
      t = ctx.stop(t + 3.0);
    });
    return t;
  },
};

// ---------- s33 · De la utilidad al efectivo (sin números todavía) ----------
const BR = [['Utilidad neta', 143.5, 'base', 'de la película'], ['+ depreciación', 45, 'up', 'fue gasto, no salió de la caja'], ['− más cuentas por cobrar', -30, 'dn', 'clientes que no han pagado'], ['− más inventario', -20, 'dn', 'harina y pan en el anaquel'], ['+ más cuentas por pagar', 20, 'up', 'lo que todavía no pagamos'], ['Flujo de operación', 158.5, 'tot', 'el efectivo de la operación']];
const s33 = {
  build(ctx, t) {
    const MAX = 200, H = 430;
    let run = 0;
    const cols = BR.map(([k, v, cls, sub]) => {
      let b0, b1;
      if (cls === 'base' || cls === 'tot') { b0 = 0; b1 = v; run = v; } else { b0 = run; b1 = run + v; run = b1; }
      const lo = Math.min(b0, b1), hi = Math.max(b0, b1);
      return `<div class="bc ${cls}"><div class="bt"><i style="bottom:${(lo / MAX) * H}px;height:${Math.max(6, ((hi - lo) / MAX) * H)}px"></i></div><b>${k}</b><small>${sub}</small></div>`;
    }).join('');
    const { el, tt, qa } = open(ctx, t, {
      id: 's33', title: 'De la utilidad al efectivo', kick: 'Flujo de operación · método indirecto', sets: ['register'], curtain: '#000', look: 'analyst',
      camFrom: { ...RG_CAM.op, ...regZero({ op: 1, l_op: 0 }) },
      html: CCTV + `<div class="bridge" style="left:96px;top:300px;width:1560px">${cols}</div>`,
    });
    const bc = qa('.bc');
    showCctv(ctx, el, t + 0.6);
    cam(ctx, 'register', t + 0.3, { ...RG_CAM.op, dist: 26, shift: 0, el: 22 }, 2.6, 'inout');
    ctx.M.set(el.querySelector('.bridge'), { autoAlpha: 1 }, t + 1.0);
    const grow = (b, tt2) => { ctx.show(b, tt2, { y: 20, d: 0.5 }); ctx.M.fromTo(b.querySelector('.bt i'), { scaleY: 0 }, { scaleY: 1, duration: 0.8, ease: 'out', immediateRender: false }, tt2 + 0.2); ctx.sfx(tt2 + 0.2, 'tick'); };
    grow(bc[0], t + 1.2);
    ctx.valu.set(t + 1.0, { lookX: -0.5, follow: 0 }, 0.5);
    t = ctx.stop(Math.max(tt, t + 2.8));
    grow(bc[1], t + 0.2);
    t = ctx.stop(t + 2.0);
    grow(bc[2], t + 0.2); grow(bc[3], t + 0.8);
    ctx.valu.set(t + 0.6, { brow: -0.4 }, 0.4);
    t = ctx.stop(t + 2.4);
    grow(bc[4], t + 0.2); grow(bc[5], t + 1.0);
    ctx.valu.set(t + 0.3, { brow: 0, follow: 1 }, 0.4);
    ctx.sfx(t + 1.4, 'chime');
    ctx.valu.act(t + 1.6, 'nod', 1.0);
    return ctx.stop(t + 3.0);
  },
};

// ---------- s34 · Ahora con números: la cámara de La Espiga ----------
const ROWS34 = FE.map(([k, v, c]) => [k, v, null, c + (['op', 'inv', 'fin'].includes(c) ? ' adj' : '')]);
const s34 = {
  build(ctx, t) {
    const { el, tt } = open(ctx, t, {
      id: 's34', title: 'Ahora con números: la cámara de La Espiga', kick: 'Flujo de efectivo · Año 2', sets: ['register'], curtain: '#000', look: 'analyst',
      camFrom: { ...RG_CAM.tank, dist: 20, shift: -560, ...regZero({ op: 1, inv: 1, fin: 1, flow: 0 }) },
      html: CCTV + tableHTML(ROWS34, { cols: ['Año 2'], style: 'left:96px;top:236px;width:1040px', cls: 'fe compact' }),
    });
    const tb = el.querySelector('.ntable'), S = ctx.sets.register.S;
    showCctv(ctx, el, t + 0.6);
    cam(ctx, 'register', t + 0.3, { ...RG_CAM.tank, dist: 17, shift: -560, ty: 3.2 }, 2.6, 'inout');
    setS(ctx, 'register', t + 1.0, { l_cash: 1 }, 0.5);
    ctx.gsap.set(tb.querySelectorAll('.nrow'), { autoAlpha: 0 });
    ctx.M.set(tb, { autoAlpha: 1 }, t + 0.9);
    ctx.show(tb.querySelector('.nhead'), t + 1.0, { y: -12 });
    const te0 = showRows(ctx, tb, [0, 1], t + 1.3, { plus: true });
    ctx.valu.set(t + 1.0, { lookX: -0.5, lookY: 0.2, follow: 0 }, 0.5);
    t = ctx.stop(Math.max(tt, te0 + 0.3));
    let te = showRows(ctx, tb, [2, 3, 4, 5], t + 0.1, { plus: true });
    hlRow(ctx, tb, 5, te - 0.3, 1, 'rgba(32,180,134,.2)');
    setS(ctx, 'register', te - 0.6, { flow: 1, l_cash: 0, l_opn: 1 }, 0.6);
    t = ctx.stop(te + 0.4);
    te = showRows(ctx, tb, [6, 7, 8, 9], t + 0.1, { plus: true });
    setS(ctx, 'register', t + 0.6, { l_invn: 1 }, 0.5); setS(ctx, 'register', t + 1.6, { l_finn: 1 }, 0.5);
    t = ctx.stop(te + 0.4);
    te = showRows(ctx, tb, [10, 11, 12], t + 0.1, { plus: true });
    hlRow(ctx, tb, 12, t + 1.2, 1, 'rgba(32,180,134,.25)');
    setS(ctx, 'register', t, { l_opn: 0, l_invn: 0, l_finn: 0, l_cash: 1 }, 0.4);
    cam(ctx, 'register', t, { ...RG_CAM.tank, dist: 13, shift: -560, ty: 3.4, az: -4 }, 1.8, 'inout');
    ctx.M.to(S, { cash: 158500, duration: 2.4, ease: 'inout' }, t + 0.6);
    ctx.sfx(t + 0.8, 'clink'); ctx.sfx(t + 2.9, 'chime');
    ctx.valu.act(t + 2.4, 'cheer', 1.2);
    return ctx.stop(te + 1.2);
  },
};

export default { s22, s23, s24, s25, s26, s27, s28, s29, s30, s31, s32, s33, s34 };
