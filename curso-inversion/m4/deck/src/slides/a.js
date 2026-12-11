// Bloque A del M4: apertura (portada, dinámica, por qué leer finanzas, La Espiga, tres cámaras, el reparto)
// y capítulo 1 «Mis finanzas como empresa» (calculadoras en vivo y ruleta de imprevistos).
import { ml, icon } from '../ui.js';
import { IMP_NAMES } from '../content.js';
import { PAL, useSets, cam, setS, ccard, showCard, valuAt, open, chapterCover, lbOff, calcHTML, wireCalc } from './common.js';
import { BK_CAM, ST } from '../world/bakery.js';
import { CINE_CAM } from '../world/cinema.js';
import { dynCardHTML, dynButtons } from '../../../../shared/dinamicas.js';

const B0 = { cust: 0, pay: 0, cafe: 0, iou: 0, van: 0, ads: 0, adm: 0, bank: 0, gov: 0, own: 0, sup: 0, photo: 0, flash: 0, cctv: 0, film: 0, bake: 0.6, r0: 0, r1: 0, r2: 0, r3: 0, r4: 0, r5: 0 };
const LBL = ['l_sales', 'l_cost', 'l_cxc', 'l_trans', 'l_mkt', 'l_adm', 'l_int', 'l_tax', 'l_net', 'l_cash', 'l_inv', 'l_ppe', 'l_cxp', 'l_debt', 'l_cap', 'l_van', 'l_dep', 'l_rb', 'l_rs', 'l_rd', 'l_rm', 'l_ra'];
export const bakeryZero = (o = {}) => ({ ...B0, ...Object.fromEntries(LBL.map((k) => [k, 0])), ...o });
const C0 = { curt: 0, screen: 0.3, frame: 0, beam: 0, clap: 0, clapOn: 0, crowd: 1, house: 1 };

// ---------- s01 · Portada ----------
const s01 = {
  build(ctx, t) {
    const { M } = ctx;
    const el = ctx.scene('s01', 'cover');
    el.innerHTML = `<div class="scrim"></div><div class="brand">In<i>V</i>alue</div>
      <h1 class="t-display">${ml(['Finanzas', 'para inversores'])}</h1><div class="sub">${ml('Cuarta clase')}</div>
      <div class="mod"><span class="chip">${icon('flag', 22)} Módulo 4 · Inversión en bolsa</span><span class="chip">${icon('film', 22)} Una película en tres cámaras</span></div>`;
    ctx.palette(t, PAL.night, 0.1);
    ctx.themeAt(t, 'dark');
    ctx.fxTo(t, { dust: 0.5, bokeh: 0.4 }, 0.1);
    ctx.enter(el, t, 0.01);
    const st = ctx.sets.studio;
    const CAM0 = { az: -34, el: 9, dist: 5.2, tx: -2.3, ty: 1.2, tz: 1.5, shift: 0, fov: 30 };
    const CAM1 = { az: -16, el: 11, dist: 14.5, tx: 0.4, ty: 1.9, tz: 0.2, shift: 360, fov: 30 };
    cam(ctx, 'studio', t, CAM0, 0.01);
    useSets(ctx, t, ['studio'], 0.6);
    cam(ctx, 'studio', t + 0.2, CAM1, 3.2, 'inout');
    const scr = el.querySelector('.scrim'), brand = el.querySelector('.brand');
    M.fromTo(scr, { opacity: 0 }, { opacity: 1, duration: 1.6, ease: 'inout', immediateRender: false }, t + 1.2);
    ctx.show(brand, t + 1.6, { y: -30 });
    const tt = ctx.reveal(el.querySelector('h1'), t + 1.9, { d: 1.2 });
    ctx.reveal(el.querySelector('.sub'), t + 2.5);
    ctx.show([...el.querySelectorAll('.mod .chip')], t + 2.8, { y: 16, st: 0.15 });
    const seat = valuAt(st, st.spots.seat, 3.3, CAM1);
    ctx.valu.set(t, { x: seat.x, y: seat.y, h: seat.h, yaw: -14, on: 0, phones: 1, hoodie: 1, sit: 1, follow: 0, lookX: -0.7, lookY: -0.3, chef: 0, apron: 0, lupa: 0 }, 0.01);
    ctx.valu.set(t + 2.6, { on: 1 }, 0.9, 'back.out(1.4)');
    ctx.valu.act(t + 3.2, 'nod', 1.2);
    ctx.sfx(t + 2.6, 'pop');
    t = ctx.stop(Math.max(tt, t + 4.0));
    // clic: VALU se pone el mandil y el gorro de panadero
    ctx.valu.set(t + 0.1, { phones: 0, hoodie: 0, lookX: 0, lookY: 0, follow: 1, yaw: -22 }, 0.6);
    ctx.valu.act(t + 0.4, 'spin', 0.9);
    ctx.valu.set(t + 0.8, { apron: 1, chef: 1 }, 0.7, 'back.out(1.6)');
    ctx.sfx(t + 0.8, 'boing');
    ctx.valu.act(t + 1.5, 'wave', 1.8);
    setS(ctx, 'studio', t + 0.6, { l_books: 1 }, 0.6);
    ctx.valu.say(t + 1.6, '¡Me pongo el mandil! Hoy las finanzas son <em>una película en una panadería</em>.', { side: 'right', dy: 30, w: 420 });
    return ctx.stop(t + 3.4);
  },
};

// ---------- d01 · Dinámica: Mi peor error financiero ----------
const d01 = {
  build(ctx, t) {
    const intro = dynCardHTML({
      kick: 'Dinámica · Para romper el hielo', title: 'Mi peor error financiero', icon: 'users', style: 'left:96px;top:290px;width:1000px',
      meta: [['users', '4 personas al azar'], ['coins', '$10 por participación'], ['timer', '10 min']],
      steps: ['La ruleta elige a <b>cuatro personas</b>.', 'Cada una cuenta su historia en un minuto (sin juicios: a todos nos ha pasado).', 'Cada participación suma <b>$10</b> al marcador.'],
      buttons: [{ dyn: 'ruleta', label: '¿Quién cuenta?', value: 10, reason: 'Mi peor error financiero', cls: 'gold' }, { dyn: 'timer', min: 10, label: '10 min', cls: 'ghost' }, { dyn: 'marcador', label: 'Marcador', cls: 'ghost' }],
    });
    const qs = `<div class="bigq q1"><span class="qn">1</span><p>¿Cuál ha sido uno de tus <b>peores errores financieros</b>?</p></div>
      <div class="bigq q2"><span class="qn">2</span><p>¿Qué crees que te habría ayudado a <b>evitarlo</b> o a <b>reducir su impacto</b>?</p></div>
      <div class="dyn-btns qbtns">${dynButtons([{ dyn: 'ruleta', label: '¿Quién sigue?', value: 10, reason: 'Mi peor error financiero', cls: 'gold' }, { dyn: 'award', label: '+$10 a…', value: 10, reason: 'Mi peor error financiero', cls: 'ghost' }])}</div>`;
    const keep = `<div class="card glass cc keep" style="left:96px;top:300px;width:1180px;--cc:#C9A227"><div class="hd"><span class="ic">${icon('film', 34, 1.8)}</span><h4>Guarden esas historias</h4></div>
      <p>Al final de la clase verán que casi todos esos errores se entienden con <b>tres cámaras</b>:</p>
      <div class="cam3">${[['film', 'La película', 'lo que entra y lo que sale'], ['camera', 'La foto', 'lo que tienes y lo que debes'], ['cctv', 'La cámara de la caja', 'el efectivo de verdad']].map(([ic, a, b]) => `<div class="c3"><span>${icon(ic, 46, 1.6)}</span><b>${a}</b><small>${b}</small></div>`).join('')}</div></div>`;
    const { el, tt, qa } = open(ctx, t, { id: 'd01', title: 'Mi peor error financiero', kick: 'Dinámica · Icebreaker', pal: 'navy', sets: [], html: intro + qs + keep, curtain: '#04111b', fx: { dust: 0.9, bokeh: 0.5 } });
    const card = el.querySelector('.dyn-card'), [q1, q2] = qa('.bigq'), qb = el.querySelector('.qbtns'), kp = el.querySelector('.keep');
    showCard(ctx, card, t + 1.0);
    ctx.valu.act(t + 1.6, 'cheer', 1.2);
    t = ctx.stop(Math.max(tt, t + 2.6));
    ctx.hide(card, t, 0.4);
    ctx.show(q1, t + 0.4, { x: -40, y: 0, s: 0.96 }); ctx.show(q2, t + 0.9, { x: -40, y: 0, s: 0.96 }); ctx.show(qb, t + 1.4, { y: 16 });
    ctx.sfx(t + 0.4, 'pop'); ctx.sfx(t + 0.9, 'pop');
    ctx.valu.set(t + 0.3, { think: 1, lookX: -0.6, lookY: 0.2, follow: 0 }, 0.5);
    t = ctx.stop(t + 2.4);
    ctx.hide([q1, q2, qb], t, 0.4);
    ctx.valu.set(t, { think: 0, follow: 1 }, 0.4);
    showCard(ctx, kp, t + 0.4);
    ctx.show([...kp.querySelectorAll('.c3')], t + 0.9, { y: 20, st: 0.2, s: 0.9, ease: 'back.out(1.8)' });
    ctx.valu.act(t + 1.4, 'nod', 1.0);
    return ctx.stop(t + 2.8);
  },
};

// ---------- s02 · ¿Por qué un inversionista lee finanzas? ----------
const s02 = {
  build(ctx, t) {
    const road = `<div class="road"><i class="rline"></i>${[['M4', 'Hoy', 'Leer los estados financieros', '#D9434F'], ['M5', '¿Cara o barata?', 'Valuar una acción', '#1A84C4'], ['M6', 'Portafolio', 'Armar tu cartera', '#2E9E7A']].map(([m, a, b, c], i) => `<div class="rstop ${i ? '' : 'now'}" style="--cc:${c}"><span class="rm">${m}</span><b>${a}</b><small>${b}</small></div>`).join('')}</div>`;
    const docs = `<div class="docs3">${[['film', 'Estado de Resultados', 'la película', '#D9434F'], ['camera', 'Balance General', 'la foto', '#1A84C4'], ['cctv', 'Estado de Flujo de Efectivo', 'la cámara de la caja', '#20B486']].map(([ic, a, b, c]) => `<div class="doc" style="--cc:${c}"><span class="di">${icon(ic, 54, 1.5)}</span><b>${a}</b><small>${b}</small><i class="dl"></i><i class="dl"></i><i class="dl s"></i></div>`).join('')}</div>`;
    const rules = `<div class="rules"><div class="seal" style="--cc:#2E9E7A"><b>NIF</b><span>Normas de Información Financiera</span><small>CINIF · México</small></div><div class="seal" style="--cc:#1A84C4"><b>IFRS</b><span>Normas internacionales</span><small>IASB · el mundo</small></div></div>`;
    const { el, tt, qa } = open(ctx, t, {
      id: 's02', title: '¿Por qué un inversionista lee finanzas?', kick: 'Apertura', pal: 'white', sets: [], curtain: '#ffffff',
      html: road + docs + rules + ccard({ cls: 'c2', ic: 'doc', cc: '#0A2B42', style: 'left:96px;top:820px;width:1180px', p: 'Toda empresa que cotiza en bolsa está <b>obligada a publicarlos</b> periódicamente.' }) +
        ccard({ cls: 'c3r', ic: 'check', cc: '#2E9E7A', style: 'left:96px;top:850px;width:1180px', p: 'Las reglas hacen que se puedan <b>comparar</b>: mismas cuentas, mismo orden, mismos criterios.' }),
    });
    const rd = el.querySelector('.road'), stops = qa('.rstop'), line = el.querySelector('.rline'), dc = qa('.doc'), c2 = el.querySelector('.c2'), rl = el.querySelector('.rules'), seals = qa('.seal'), c3 = el.querySelector('.c3r');
    ctx.M.set(rd, { autoAlpha: 1 }, t + 0.8);
    ctx.M.fromTo(line, { scaleX: 0 }, { scaleX: 1, duration: 1.6, ease: 'inout', immediateRender: false }, t + 1.0);
    ctx.show(stops, t + 1.1, { y: 30, st: 0.45, s: 0.9, ease: 'back.out(1.6)' });
    stops.forEach((_, i) => ctx.sfx(t + 1.1 + i * 0.45, 'pop'));
    ctx.valu.set(t + 1.0, { lookX: -0.5, lookY: 0.2, follow: 0 }, 0.5);
    t = ctx.stop(Math.max(tt, t + 3.4));
    ctx.M.to(rd, { y: -40, scale: 0.8, autoAlpha: 0.35, duration: 0.8, ease: 'inout' }, t);
    ctx.show(dc, t + 0.3, { y: 60, st: 0.3, s: 0.92, r: -3, ease: 'back.out(1.4)' });
    dc.forEach((d, i) => ctx.sfx(t + 0.3 + i * 0.3, 'whoosh'));
    showCard(ctx, c2, t + 1.4);
    ctx.valu.act(t + 1.2, 'nod', 1.0);
    t = ctx.stop(t + 3.0);
    ctx.hide(c2, t, 0.4);
    ctx.M.to(dc, { y: -60, scale: 0.86, duration: 0.8, ease: 'inout', stagger: 0.05 }, t);
    ctx.M.set(rl, { autoAlpha: 1 }, t + 0.4);
    ctx.show(seals, t + 0.5, { y: 0, s: 0.4, r: -12, st: 0.35, d: 0.7, ease: 'back.out(2)' });
    ctx.sfx(t + 0.6, 'thump'); ctx.sfx(t + 0.95, 'thump');
    showCard(ctx, c3, t + 1.4);
    ctx.valu.act(t + 1.8, 'nod', 1.0);
    return ctx.stop(t + 3.0);
  },
};

// ---------- s03 · Conoce La Espiga ----------
const s03 = {
  build(ctx, t) {
    const { el, tt } = open(ctx, t, {
      id: 's03', title: 'Conoce La Espiga', kick: 'Nuestra protagonista', pal: 'bakery', sets: ['bakery'], curtain: '#fffaf2',
      camFrom: { ...BK_CAM.wide, dist: 70, el: 24, az: -18, ...bakeryZero({ cust: 0.6 }) },
      html: ccard({ cls: 'e1', h: 'Panadería artesanal La Espiga', ic: 'bread', cc: '#D9A441', style: 'left:96px;top:790px;width:1060px', p: 'Es <b>ficticia</b>, pero sus números son <b>realistas</b> y cuadran entre sí.' }) +
        `<div class="yrs"><span class="chip">Año 1</span><i>${icon('arrow', 30, 2.4)}</i><span class="chip solid">Año 2</span></div>`,
    });
    const e1 = el.querySelector('.e1'), yrs = el.querySelector('.yrs');
    cam(ctx, 'bakery', t + 0.3, BK_CAM.wide, 3.2, 'inout');
    setS(ctx, 'bakery', t + 1.2, { cust: 1, bake: 1 }, 2.4, 'none');
    showCard(ctx, e1, t + 2.0);
    ctx.sfx(t + 2.2, 'chime');
    t = ctx.stop(Math.max(tt, t + 3.8));
    // recorrido: cocina → mostrador → camioneta → marketing → oficina
    ctx.hide(e1, t, 0.4);
    const tour = [['kitchen', 'l_rb', 'r1'], ['counter', 'l_rs', 'r0'], ['ops', 'l_rd', 'r2']];
    tour.forEach(([k, l, r], i) => { cam(ctx, 'bakery', t + i * 1.5, BK_CAM[k], 1.5, 'inout'); setS(ctx, 'bakery', t + i * 1.5 + 0.6, { [l]: 1, [r]: 1 }, 0.5); ctx.sfx(t + i * 1.5 + 0.6, 'pop'); });
    setS(ctx, 'bakery', t + 3.6, { l_rm: 1 }, 0.5); setS(ctx, 'bakery', t + 4.0, { l_ra: 1 }, 0.5);
    setS(ctx, 'bakery', t + 3.0, { van: 0.45, ads: 1, adm: 1 }, 2.0, 'inout');
    cam(ctx, 'bakery', t + 4.6, { ...BK_CAM.wide, dist: 46, tx: 4 }, 2.2, 'inout');
    setS(ctx, 'bakery', t + 4.6, { r0: 0, r1: 0, r2: 0 }, 0.6);
    ctx.show(yrs, t + 5.2, { y: 20 });
    ctx.valu.act(t + 5.6, 'cheer', 1.2);
    ctx.valu.say(t + 5.8, 'Vamos a seguir <em>dos años</em> de su vida.', { side: 'left', w: 380 });
    return ctx.stop(t + 7.2);
  },
};

// ---------- s04 · Tres cámaras graban la panadería ----------
const s04 = {
  build(ctx, t) {
    const badges = `<div class="cbadges">${[['film', 'La película', 'Estado de Resultados', '#D9434F'], ['camera', 'La foto', 'Balance General', '#1A84C4'], ['cctv', 'La cámara de la caja', 'Flujo de efectivo', '#20B486']].map(([ic, a, b, c]) => `<div class="cb" style="--cc:${c}"><span>${icon(ic, 40, 1.6)}</span><div><b>${a}</b><small>${b}</small></div></div>`).join('')}</div>`;
    const { el, tt, qa } = open(ctx, t, {
      id: 's04', title: 'Tres cámaras graban la panadería', kick: 'El método de la clase', pal: 'bakery', sets: ['bakery'], curtain: '#fffaf2',
      camFrom: { ...BK_CAM.wide, ...bakeryZero({ cust: 1, bake: 1, van: 0, ads: 1, adm: 1 }) },
      html: badges +
        ccard({ cls: 'k0', ic: 'eye', cc: '#0A2B42', style: 'left:96px;top:300px;width:900px', p: 'Para entender un negocio <b>no basta una sola toma</b>. Imaginen que tres cámaras graban la misma panadería.' }) +
        ccard({ cls: 'k1', h: '1 · La película', ic: 'film', cc: '#D9434F', style: 'left:96px;top:300px;width:900px', p: '<b>Estado de Resultados:</b> lo que pasó <b>durante</b> el año. Cómo las ventas se convierten en utilidad.' }) +
        ccard({ cls: 'k2', h: '2 · La foto', ic: 'camera', cc: '#1A84C4', style: 'left:96px;top:300px;width:900px', p: '<b>Balance General:</b> en una <b>fecha</b>, lo que la panadería tiene, lo que debe y lo que es de sus dueños.' }) +
        ccard({ cls: 'k3', h: '3 · La cámara de la caja', ic: 'cctv', cc: '#20B486', style: 'left:96px;top:300px;width:900px', p: '<b>Flujo de efectivo:</b> solo el dinero que <b>de verdad</b> entró y salió.' }),
    });
    const [k0, k1, k2, k3] = ['.k0', '.k1', '.k2', '.k3'].map((s) => el.querySelector(s)), cb = qa('.cb');
    const W = { az: -8, el: 13, dist: 44, tx: -3, ty: 2.6, tz: 2, shift: 420 };
    cam(ctx, 'bakery', t + 0.3, W, 2.8, 'inout');
    showCard(ctx, k0, t + 1.4);
    t = ctx.stop(Math.max(tt, t + 3.0));
    const shots = [
      [k0, k1, { az: -22, el: 10, dist: 16, tx: -14.5, ty: 2.6, tz: 6.5, shift: 420 }, { film: 1 }, 0],
      [k1, k2, { az: -14, el: 10, dist: 15, tx: -6.2, ty: 2.4, tz: 6.5, shift: 420 }, { photo: 1 }, 1],
      [k2, k3, { az: -6, el: 4, dist: 13, tx: -0.8, ty: 4.4, tz: -3.5, shift: 420 }, { cctv: 1 }, 2],
    ];
    shots.forEach(([prev, card, c, p, i]) => {
      ctx.hide(prev, t, 0.4);
      cam(ctx, 'bakery', t, c, 1.8, 'inout');
      setS(ctx, 'bakery', t + 0.7, p, 0.8, 'back.out(1.6)');
      if (i === 1) { ctx.M.fromTo(ctx.sets.bakery.S, { flash: 0 }, { flash: 1, duration: 0.08, immediateRender: false }, t + 1.7); ctx.M.to(ctx.sets.bakery.S, { flash: 0, duration: 0.6 }, t + 1.8); ctx.sfx(t + 1.7, 'click'); ctx.curtain(t + 1.7, '#ffffff', 0.05, 0.02, 0.5); }
      showCard(ctx, card, t + 1.0);
      ctx.show(cb[i], t + 1.3, { y: 30, s: 0.85, ease: 'back.out(1.8)' });
      ctx.sfx(t + 0.8, i === 0 ? 'whoosh' : i === 1 ? 'pop' : 'tick');
      ctx.valu.set(t + 0.3, { lookX: -0.4, lookY: 0.1, follow: 0 }, 0.5);
      t = ctx.stop(t + 3.0);
    });
    ctx.valu.set(t, { follow: 1 }, 0.4);
    return t;
  },
};

// ---------- s05 · El reparto: seis palabras clave ----------
const CAST = [['Capital contable', 'lo que es de los dueños', 'La foto', '#1A84C4'], ['Margen de utilidad', 'qué parte de cada peso se queda', 'La película', '#D9434F'], ['Liquidez', 'poder pagar lo de corto plazo', 'La foto', '#1A84C4'], ['Análisis vertical y horizontal', 'dos formas de leer una tabla', 'La película', '#D9434F'], ['EBITDA', 'útil, con letra chiquita', 'La película', '#D9434F'], ['Capital de trabajo', 'el colchón del día a día', 'La foto', '#1A84C4']];
const s05 = {
  build(ctx, t) {
    const posters = `<div class="cast">${CAST.map(([a, b, c, col], i) => `<div class="poster" style="--cc:${col}"><span class="pn">${i + 1}</span><b>${a}</b><small>${b}</small><em>${c}</em></div>`).join('')}</div>`;
    const { el, tt, qa } = open(ctx, t, {
      id: 's05', title: 'El reparto: seis palabras clave', kick: 'Toda película tiene su reparto', pal: 'navy', sets: ['cinema'], curtain: '#05030a',
      camFrom: { ...CINE_CAM.hall, dist: 30, ...C0 }, fx: { dust: 0.9, bokeh: 0.4 },
      html: posters + ccard({ cls: 'r1', ic: 'spark', cc: '#C9A227', style: 'left:420px;top:870px;width:1080px', p: '<b>No hay que memorizarlas ahora:</b> cada una aparece en su escena, justo cuando la necesitamos.' }),
    });
    const ps = qa('.poster'), r1 = el.querySelector('.r1'), em = qa('.poster em');
    cam(ctx, 'cinema', t + 0.3, { ...CINE_CAM.hall, ty: 5.0 }, 3.0, 'inout');
    setS(ctx, 'cinema', t + 0.6, { house: 0.25, beam: 1, screen: 1, frame: 2 }, 1.6, 'inout');
    setS(ctx, 'cinema', t + 1.0, { curt: 1 }, 2.4, 'inout');
    ctx.gsap.set(em, { autoAlpha: 0 });
    ctx.show(ps, t + 2.2, { y: 50, s: 0.85, r: (i) => (i % 2 ? 3 : -3), st: 0.22, ease: 'back.out(1.5)' });
    ps.forEach((_, i) => ctx.sfx(t + 2.2 + i * 0.22, 'pop'));
    ctx.valu.act(t + 3.4, 'cheer', 1.2);
    t = ctx.stop(Math.max(tt, t + 4.4));
    ctx.show(em, t + 0.2, { y: 10, st: 0.12, d: 0.4 });
    showCard(ctx, r1, t + 0.8);
    ctx.valu.act(t + 1.2, 'nod', 1.0);
    return ctx.stop(t + 2.6);
  },
};

// ======================= Capítulo 1 · Mis finanzas como empresa =======================
const s06 = {
  build(ctx, t) {
    const id = `<div class="idcard"><div class="idt">${icon('id', 30, 1.8)} Acta constitutiva</div><div class="idb"><dl>
      <dt>Empresa</dt><dd><b>Tú, S.A.</b></dd><dt>Giro</dt><dd>estudiar, trabajar, vivir</dd><dt>Socios</dt><dd>tú (y a veces tu familia)</dd><dt>Ventas</dt><dd>tu sueldo o tu mesada</dd></dl></div></div>`;
    const { el, card, ready } = chapterCover(ctx, t, {
      id: 's06', n: 1, title: 'Tú también eres una empresa', sub: 'Antes de ver la panadería, nos vemos a nosotros: tu semana, tu foto y tu cartera.', pal: 'mint', sets: [],
      chips: [`${icon('film', 22)} Tu película`, `${icon('camera', 22)} Tu foto`, `${icon('wallet', 22)} Tu cartera`], look: 'casual', html: id + ccard({ cls: 'r2', ic: 'doc', cc: '#2E9E7A', style: 'left:96px;top:700px;width:1100px', p: '¿Ya hicieron su <b>presupuesto</b> y su <b>balance</b> la clase pasada? Los revisamos rápido y los usamos. ¿No? Los hacemos <b>aquí mismo, juntos</b>.' }),
      valu: { x: 1560, y: 1000, h: 470, yaw: -24 },
    });
    const idc = el.querySelector('.idcard'), r2 = el.querySelector('.r2');
    ctx.show(idc, t + 3.2, { y: 40, r: 6, s: 0.9, ease: 'back.out(1.6)' });
    ctx.sfx(t + 3.4, 'thump');
    ctx.valu.act(t + 3.6, 'wave', 1.6);
    t = ctx.stop(ready + 0.4);
    lbOff(ctx, t);
    ctx.M.to(card, { y: -60, scale: 0.92, duration: 0.7, ease: 'inout' }, t);
    showCard(ctx, r2, t + 0.5);
    ctx.valu.act(t + 1.0, 'nod', 1.0);
    return ctx.stop(t + 2.4);
  },
};

const s07 = {
  build(ctx, t) {
    const calc = calcHTML('sem', [
      { h: `${icon('coins', 26)} Lo que te entra`, sign: 1, cls: 'pos', rows: [['Sueldo o mesada', '1,500'], ['Otros ingresos', '0']] },
      { h: `${icon('cart', 26)} Lo que gastas`, sign: -1, cls: 'neg', rows: [['Transporte', '300'], ['Comida', '600'], ['Salidas', '400'], ['Suscripciones', '150']] },
    ], { result: 'Lo que te queda (tu utilidad de la semana)', style: 'left:96px;top:290px;width:1180px' });
    const { el, tt } = open(ctx, t, {
      id: 's07', title: 'Tu semana es una película', kick: 'Capítulo 1 · Tu película', pal: 'mint', sets: [], curtain: '#ffffff', look: 'casual',
      html: `<div class="strip">${['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'].map((d) => `<span>${d}</span>`).join('')}</div>` +
        ccard({ cls: 'w1', ic: 'film', cc: '#2E9E7A', style: 'left:96px;top:600px;width:1120px', p: 'Lo que te <b>entra</b>, menos lo que <b>gastas</b>, es lo que te <b>queda</b>.' }) + calc +
        ccard({ cls: 'w3', ic: 'alert', cc: '#D9434F', style: 'left:1320px;top:560px;width:520px', p: 'Si sale <b>negativo</b>, tu película tuvo <b>pérdida</b>: gastaste más de lo que ganaste.' }),
    });
    wireCalc(el, 'sem', { posNote: 'Utilidad: tu semana dejó algo.', negNote: 'Pérdida: gastaste más de lo que te entró.', zeroNote: 'Ni ganaste ni perdiste.' });
    const strip = el.querySelector('.strip'), w1 = el.querySelector('.w1'), cb = el.querySelector('.calc'), w3 = el.querySelector('.w3');
    ctx.show(strip, t + 1.0, { y: 0, x: 200 });
    ctx.M.fromTo(strip, { x: 0 }, { x: -300, duration: 6, ease: 'none', immediateRender: false }, t + 1.0);
    ctx.show([...strip.children], t + 1.1, { y: 20, st: 0.1, d: 0.4 });
    showCard(ctx, w1, t + 1.6);
    t = ctx.stop(Math.max(tt, t + 3.0));
    ctx.hide([strip, w1], t, 0.4);
    ctx.show(cb, t + 0.4, { y: 30, s: 0.97 });
    ctx.show([...cb.querySelectorAll('.crow, .csum, .cres')], t + 0.7, { y: 14, st: 0.08, d: 0.4 });
    ctx.valu.set(t + 0.3, { lookX: -0.6, lookY: 0.2, follow: 0, think: 1 }, 0.5);
    t = ctx.stop(t + 2.4);
    ctx.M.fromTo(cb.querySelector('.cres'), { boxShadow: '0 0 0 0 rgba(46,158,122,0)' }, { boxShadow: '0 0 0 8px rgba(46,158,122,.35)', duration: 0.6, yoyo: true, repeat: 1, immediateRender: false }, t + 0.2);
    showCard(ctx, w3, t + 0.4);
    ctx.valu.set(t + 0.2, { think: 0, follow: 1 }, 0.4);
    ctx.valu.act(t + 0.8, 'nod', 1.0);
    return ctx.stop(t + 2.2);
  },
};

const s08 = {
  build(ctx, t) {
    const calc = calcHTML('foto', [
      { h: `${icon('coins', 26)} Lo que tienes`, sign: 1, cls: 'pos', rows: [['Efectivo', '800'], ['Lo de tu cuenta', '3,000'], ['Celular o computadora', '6,000']] },
      { h: `${icon('card', 26)} Lo que debes`, sign: -1, cls: 'neg', rows: [['Tarjeta de crédito', '2,500'], ['Préstamo', '0'], ['A tu familia', '1,000']] },
    ], { result: 'Tu patrimonio (lo que de verdad es tuyo)', style: 'left:96px;top:290px;width:1180px' });
    const { el, tt } = open(ctx, t, {
      id: 's08', title: 'Tu foto de hoy', kick: 'Capítulo 1 · Tu foto', pal: 'mint', sets: [], curtain: '#ffffff', look: 'casual',
      html: `<div class="polaroid"><div class="ph">${icon('camera', 120, 1.2)}</div><b>Hoy</b><small>lo que tienes · lo que debes</small></div>` +
        ccard({ cls: 'f1', ic: 'camera', cc: '#1A84C4', style: 'left:96px;top:620px;width:1000px', p: 'Una <b>foto de hoy</b>: lo que <b>tienes</b> y lo que <b>debes</b>, en este momento.' }) + calc +
        ccard({ cls: 'f3', h: 'Patrimonio = capital contable', ic: 'scale', cc: '#2E9E7A', style: 'left:1320px;top:520px;width:520px', p: 'Lo que tienes menos lo que debes. En una empresa se llama <b>capital contable</b>.' }),
    });
    wireCalc(el, 'foto', { posNote: 'Tu patrimonio es positivo.', negNote: 'Debes más de lo que tienes.', zeroNote: '' });
    const pol = el.querySelector('.polaroid'), f1 = el.querySelector('.f1'), cb = el.querySelector('.calc'), f3 = el.querySelector('.f3');
    ctx.show(pol, t + 1.0, { y: -60, r: -12, s: 0.8, ease: 'back.out(1.4)' });
    ctx.curtain(t + 1.0, '#ffffff', 0.05, 0.02, 0.5); ctx.sfx(t + 1.0, 'click');
    showCard(ctx, f1, t + 1.5);
    t = ctx.stop(Math.max(tt, t + 3.0));
    ctx.hide([pol, f1], t, 0.4);
    ctx.show(cb, t + 0.4, { y: 30, s: 0.97 });
    ctx.show([...cb.querySelectorAll('.crow, .csum, .cres')], t + 0.7, { y: 14, st: 0.08, d: 0.4 });
    ctx.valu.set(t + 0.3, { lookX: -0.6, lookY: 0.2, follow: 0, think: 1 }, 0.5);
    t = ctx.stop(t + 2.4);
    showCard(ctx, f3, t + 0.3);
    ctx.valu.set(t + 0.2, { think: 0, follow: 1 }, 0.4);
    ctx.valu.act(t + 0.8, 'cheer', 1.0);
    return ctx.stop(t + 2.2);
  },
};

const s09 = {
  build(ctx, t) {
    const split = `<div class="split2"><div class="sp peli"><div class="sh">${icon('film', 36, 1.6)} Tu película</div><div class="big">+$500</div><p>Ya <b>ganaste</b>: la venta cuenta hoy.</p></div>
      <div class="sp caja"><div class="sh">${icon('wallet', 36, 1.6)} Tu cartera <span class="rec">● REC</span></div><div class="big">$0</div><p>Todavía <b>no entra nada</b>: te paga la otra semana.</p></div></div>`;
    const { el, tt, qa } = open(ctx, t, {
      id: 's09', title: 'Tu cartera bajo la cámara', kick: 'Capítulo 1 · Tu cartera', pal: 'mint', sets: [], curtain: '#ffffff', look: 'casual',
      html: ccard({ cls: 'g1', ic: 'cctv', cc: '#20B486', style: 'left:96px;top:300px;width:1100px', p: 'La cámara de tu cartera solo cuenta el dinero que <b>de verdad</b> entró y salió.' }) +
        ccard({ cls: 'g2', ic: 'users', cc: '#0A2B42', style: 'left:96px;top:300px;width:1100px', p: 'Le vendiste algo a un amigo en <b>$500</b> y te paga <b>la otra semana</b>.' }) + split +
        ccard({ cls: 'g3', h: 'Ganar no es tener efectivo', ic: 'key', cc: '#C9A227', style: 'left:96px;top:820px;width:1300px', p: 'Por eso alguien puede ganar bien y aun así <b>quedarse sin efectivo</b>. Esta idea es la llave del flujo de efectivo.' }),
    });
    const [g1, g2, g3] = ['.g1', '.g2', '.g3'].map((s) => el.querySelector(s)), sp = qa('.sp'), big = qa('.sp .big');
    showCard(ctx, g1, t + 1.0);
    ctx.valu.act(t + 1.6, 'nod', 1.0);
    t = ctx.stop(Math.max(tt, t + 2.8));
    ctx.hide(g1, t, 0.4);
    showCard(ctx, g2, t + 0.3);
    ctx.show(sp[0], t + 1.0, { x: -40, y: 0 }); ctx.show(sp[1], t + 1.6, { x: 40, y: 0 });
    ctx.M.fromTo(big[0], { scale: 0.4 }, { scale: 1, duration: 0.6, ease: 'back.out(2)', immediateRender: false }, t + 1.2);
    ctx.sfx(t + 1.2, 'clink'); ctx.sfx(t + 1.8, 'thump');
    ctx.valu.set(t + 1.8, { brow: -0.4, lookX: 0.4 }, 0.4);
    t = ctx.stop(t + 3.0);
    ctx.hide(g2, t, 0.4);
    ctx.M.to(el.querySelector('.split2'), { y: -150, duration: 0.8, ease: 'inout' }, t);
    showCard(ctx, g3, t + 0.6);
    ctx.valu.set(t + 0.3, { brow: 0, lookX: 0 }, 0.4);
    ctx.valu.act(t + 1.0, 'nod', 1.0);
    return ctx.stop(t + 2.6);
  },
};

const s10 = {
  build(ctx, t) {
    const card = dynCardHTML({
      kick: 'Dinámica · Casos hipotéticos', title: 'La ruleta de imprevistos', icon: 'alert', style: 'left:96px;top:290px;width:1040px',
      meta: [['users', 'Todo el grupo'], ['timer', '2 min por caso'], ['coins', '$10 por participación']],
      steps: ['La ruleta elige una situación.', 'Entre todos decimos qué se mueve: <b>tu película</b>, <b>tu foto</b> o <b>tu cartera</b>.', 'Abrimos «Ver qué se mueve» para comprobar.'],
      buttons: [{ dyn: 'casos', set: 'imprevistos', label: 'Girar la ruleta', cls: 'gold' }, { dyn: 'ruleta', label: '¿Quién responde?', value: 10, reason: 'Ruleta de imprevistos', cls: 'ghost' }, { dyn: 'timer', min: 2, label: '2 min', cls: 'ghost' }],
    });
    const legend = `<div class="leg3">${[['film', 'Película', 'lo que entra y lo que sale', '#D9434F'], ['camera', 'Foto', 'lo que tienes y lo que debes', '#1A84C4'], ['wallet', 'Cartera', 'el efectivo de verdad', '#20B486']].map(([ic, a, b, c]) => `<div style="--cc:${c}"><span>${icon(ic, 34, 1.6)}</span><b>${a}</b><small>${b}</small></div>`).join('')}</div>`;
    const chips = `<div class="impchips">${IMP_NAMES.map((n, i) => `<span class="ichip"><i>${i + 1}</i>${n}</span>`).join('')}</div>`;
    const { el, tt, qa } = open(ctx, t, { id: 's10', title: 'Ruleta de imprevistos', kick: 'Capítulo 1 · Dinámica', pal: 'mint', sets: [], curtain: '#ffffff', look: 'casual', html: card + legend + chips });
    const c = el.querySelector('.dyn-card'), lg = el.querySelector('.leg3'), ch = qa('.ichip');
    showCard(ctx, c, t + 1.0);
    ctx.show(lg, t + 1.6, { x: 40, y: 0 });
    ctx.valu.act(t + 1.8, 'cheer', 1.2);
    t = ctx.stop(Math.max(tt, t + 3.0));
    ctx.show(ch, t + 0.2, { y: 24, s: 0.8, st: 0.12, d: 0.5, ease: 'back.out(2)' });
    ch.forEach((_, i) => ctx.sfx(t + 0.2 + i * 0.12, 'tick'));
    ctx.valu.act(t + 1.2, 'spin', 1.0);
    return ctx.stop(t + 2.4);
  },
};

export default { s01, d01, s02, s03, s04, s05, s06, s07, s08, s09, s10 };
