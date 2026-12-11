// Bloque D: acciones individuales y commodities.
import { ml, icon } from '../ui.js';
import { cam, setS, ccard, showCard, open, coverScene, historyScene, balanceScene, Q } from './common.js';

// ---------- s33 · portada: acciones ----------
const s33 = { build: (ctx, t) => coverScene(ctx, t, 's33', 5) };

// ---------- s34 · Una acción: una parte de la empresa ----------
const CAMP = { az: 0, el: 10, dist: 24, tx: 0, ty: 2.2, tz: 0, shift: 0 };
const s34 = {
  build(ctx, t) {
    const P = ctx.sets.pie.S;
    const P0 = { co: 0, info: 0, cut: 0, take: 0, div: 0, vote: 0, other: 0, trade: 0, l_co: 0, l_i0: 0, l_i1: 0, l_i2: 0, l_one: 0, l_eco: 0, l_corp: 0, l_you: 0, l_oth: 0, l_no: 0 };
    const { el, tt, qa } = open(ctx, t, {
      id: 's34', title: 'Una acción: una parte de la empresa', kick: `${Q[0]} · ${Q[1]}`, pal: 'sand', sets: ['pie'], curtain: '#ffffff',
      camFrom: { ...CAMP, dist: 16, az: -16, ty: 3.0, ...P0 },
      html: ccard({ h: 'Acción', ic: 'grid', cc: '#F2A33A', style: 'left:96px;top:840px;width:1240px', p: 'Representa una <b>fracción del capital social</b> de una empresa.' }) +
        ccard({ h: 'Cada rebanada es una acción', ic: 'grid', cc: '#F2A33A', style: 'left:96px;top:840px;width:1240px', p: 'La empresa es su <b>negocio</b>, sus <b>activos y deudas</b> y sus <b>resultados</b>.' }) +
        `<div class="card glass cc rights" style="left:96px;top:770px;width:1240px;--cc:#F2A33A"><div class="hd"><span class="ic">${icon('key', 34, 1.8)}</span><h4>Tu rebanada te da derechos</h4></div><div class="two"><div><b>$</b><span><strong>Económicos:</strong> posibles dividendos y el cambio de valor.</span></div><div><b>✓</b><span><strong>Corporativos:</strong> como el voto, según el tipo de acción.</span></div></div></div>` +
        ccard({ h: 'En bolsa le compras a otro inversionista', ic: 'swap', cc: '#F2A33A', style: 'left:96px;top:840px;width:1240px', p: 'Normalmente <b>no le compras a la empresa</b>.' }),
    });
    const cs = qa('.card.cc');
    cam(ctx, 'pie', t + 0.3, CAMP, 2.8, 'inout');
    setS(ctx, 'pie', t + 0.6, { co: 1 }, 1.2, 'out');
    setS(ctx, 'pie', t + 1.6, { l_co: 1 }, 0.5);
    ctx.sfx(t + 0.7, 'boing');
    showCard(ctx, cs[0], t + 1.6);
    t = ctx.stop(Math.max(tt, t + 3.0));
    // clic 1: qué la compone y se parte
    ctx.hide(cs[0], t, 0.4);
    cam(ctx, 'pie', t, { ...CAMP, az: 8, dist: 17, ty: 2.0, el: 16 }, 1.8, 'inout');
    [0, 1, 2].forEach((i) => { setS(ctx, 'pie', t + 0.4 + i * 0.5, { ['l_i' + i]: 1 }, 0.4); ctx.sfx(t + 0.4 + i * 0.5, 'tick'); });
    setS(ctx, 'pie', t + 2.0, { cut: 1 }, 1.4, 'out');
    setS(ctx, 'pie', t + 2.0, { l_i0: 0, l_i1: 0, l_i2: 0, l_co: 0 }, 0.4);
    setS(ctx, 'pie', t + 2.8, { l_one: 1 }, 0.5);
    ctx.sfx(t + 2.1, 'whoosh'); ctx.sfx(t + 2.9, 'chime');
    showCard(ctx, cs[1], t + 0.8);
    ctx.valu.set(t + 0.3, { lookX: -0.4, lookY: 0.3, follow: 0 }, 0.5);
    t = ctx.stop(t + 4.2);
    // clic 2: tu rebanada y tus derechos
    ctx.hide(cs[1], t, 0.4);
    setS(ctx, 'pie', t, { l_one: 0 }, 0.3);
    cam(ctx, 'pie', t, { ...CAMP, az: -8, dist: 21, tx: 3.2, ty: 2.4 }, 1.8, 'inout');
    setS(ctx, 'pie', t + 0.3, { take: 1 }, 1.6, 'inout');
    setS(ctx, 'pie', t + 1.2, { l_you: 1 }, 0.4);
    setS(ctx, 'pie', t + 2.0, { div: 1, l_eco: 1 }, 0.5);
    ctx.M.to(P, { vote: 1, duration: 1.6, ease: 'none' }, t + 3.0);
    setS(ctx, 'pie', t + 3.4, { l_corp: 1 }, 0.5);
    ctx.sfx(t + 0.4, 'whoosh'); [0, 1, 2].forEach((i) => ctx.sfx(t + 2.3 + i * 0.5, 'clink')); ctx.sfx(t + 4.4, 'pop');
    showCard(ctx, cs[2], t + 1.0);
    ctx.show([...cs[2].querySelectorAll('.two > div')], t + 1.6, { y: 16, st: 1.4 });
    t = ctx.stop(t + 5.2);
    // clic 3: le compras a otro inversionista
    ctx.hide(cs[2], t, 0.4);
    setS(ctx, 'pie', t, { div: 0, l_eco: 0, l_corp: 0 }, 0.4);
    cam(ctx, 'pie', t, { ...CAMP, dist: 27, ty: 2.6 }, 1.8, 'inout');
    setS(ctx, 'pie', t + 0.3, { other: 1 }, 1.0, 'out');
    setS(ctx, 'pie', t + 0.9, { l_oth: 1 }, 0.4);
    setS(ctx, 'pie', t + 1.4, { trade: 1 }, 2.0, 'inout');
    setS(ctx, 'pie', t + 2.2, { l_no: 1 }, 0.5);
    ctx.sfx(t + 0.4, 'boing'); ctx.sfx(t + 1.5, 'whoosh'); ctx.sfx(t + 3.3, 'clink');
    showCard(ctx, cs[3], t + 1.2);
    ctx.valu.set(t + 0.3, { lookX: 0, lookY: 0, follow: 1, brow: 0.3 }, 0.5);
    ctx.valu.act(t + 3.0, 'nod', 1.0); ctx.valu.set(t + 4.0, { brow: 0 }, 0.3);
    return ctx.stop(t + 4.4);
  },
};

// ---------- s35 · VOC ----------
const s35 = {
  build: (ctx, t) => historyScene(ctx, t, {
    id: 's35', title: 'VOC: de los viajes a las acciones', kick: `${Q[2]} · Lo vimos en la primera clase`, story: 'voc',
    intro: { h: 'La VOC, 1602', p: 'La Compañía Neerlandesa de las Indias Orientales.' },
    cards: [
      { h: 'Oportunidad y necesidad', p: 'Comerciar <b>especias</b> entre Asia y Europa exigía viajes <b>largos y costosos</b>: mucho capital.' },
      { h: '1602 · nace la VOC', p: 'Varias compañías se unen, con respaldo del Estado: se financia <b>una compañía</b>, no solo un viaje.' },
      { h: 'Acciones negociables', p: 'El público aporta capital y <b>puede vender su participación</b>: la primera en ofrecerlas a un público amplio.' },
    ],
    close: 'De financiar un viaje a <b>ser dueño de una parte</b> de la compañía.',
  }),
};

// ---------- s36 · Cada ventaja tiene una contraparte ----------
const s36 = {
  build: (ctx, t) => balanceScene(ctx, t, {
    id: 's36', title: 'Cada ventaja tiene una contraparte', kick: Q[3], item: 5, pal: 'sand', center: 'Compara <b>lo que controlas</b> con <b>lo que arriesgas</b>',
    L: { h: 'Lo que controlas', items: ['<span class="mot">Selección →</span> eliges negocios que entiendes', '<span class="mot">Concentración →</span> un acierto puede pesar más', '<span class="mot">Costos →</span> sin comisión de gestión de un fondo', '<span class="mot">Liquidez →</span> compras o vendes en la sesión'] },
    R: { h: 'Lo que arriesgas', items: ['Exige analizar <b>deuda, resultados y precio</b>', 'Un error también pesa: <b>puede haber pérdida total</b>', 'Comisiones, <b>diferencial e impuestos</b>', 'Sin compradores suficientes, <b>salir cuesta más</b>'] },
    seq: [{ L: [0], R: [0], tilt: 0 }, { L: [1], R: [1], tilt: 0.25 }, { L: [2, 3], R: [2, 3], tilt: 0 }, { note: 1, endTilt: 0 }],
    note: '<b>Buena empresa no es buena compra</b> a cualquier precio. Y los dividendos <b>pueden reducirse o suspenderse</b>.',
    noteL: 420, noteW: 1080,
  }),
};

// ---------- s37 · portada: commodities ----------
const s37 = { build: (ctx, t) => coverScene(ctx, t, 's37', 6) };

// ---------- s38 · La lógica de una materia prima ----------
const CAMM = { az: 0, el: 10, dist: 24, tx: 0, ty: 2.4, tz: 0, shift: 0 };
const M0 = { mode: 0, items: 0, sacks: 0, std: 0, swap: 0, sup: 0, dem: 0, price: 0, farm: 0, unc: 0, deal: 0, lock: 0, f0: 0, f1: 0, f2: 0, l_items: 0, l_sa: 0, l_sb: 0, l_sup: 0, l_dem: 0, l_price: 0, l_q1: 0, l_q2: 0, l_tick: 0, l_deal: 0, l_f0: 0, l_f1: 0, l_f2: 0 };
const s38 = {
  build(ctx, t) {
    const C = ctx.sets.commod.S;
    const { el, tt, qa } = open(ctx, t, {
      id: 's38', title: 'La lógica de una materia prima', kick: Q[0], pal: 'sand', sets: ['commod'], curtain: '#ffffff',
      camFrom: { ...CAMM, dist: 15, az: 14, ty: 2.8, ...M0 },
      html: ccard({ h: 'Commodities', ic: 'grid', cc: '#EE7F35', style: 'left:96px;top:840px;width:1240px', p: 'Bienes básicos que se negocian con <b>estándares de calidad y cantidad</b>.' }) +
        ccard({ h: 'Intercambiables', ic: 'swap', cc: '#EE7F35', style: 'left:96px;top:840px;width:1240px', p: 'Si cumplen el mismo estándar de <b>calidad, cantidad y entrega</b>, se pueden intercambiar.' }) +
        ccard({ h: 'Precio = oferta vs. demanda', ic: 'scale', cc: '#EE7F35', style: 'left:96px;top:840px;width:1240px', p: 'Más oferta, <b>baja</b> el precio; más demanda, <b>sube</b>.' }) +
        `<div class="card glass cc ideas" style="left:96px;top:780px;width:1240px;--cc:#EE7F35"><div class="hd"><span class="ic">${icon('info', 34, 1.8)}</span><h4>Dos ideas clave</h4></div><div class="two"><div><b>1</b><span>El bien físico <strong>no genera dividendos ni intereses</strong> por sí mismo.</span></div><div><b>2</b><span>La materia prima <strong>no es lo mismo</strong> que la acción de una empresa productora.</span></div></div></div>`,
    });
    const cs = qa('.card.cc');
    cam(ctx, 'commod', t + 0.3, { ...CAMM, dist: 17, ty: 1.8 }, 2.6, 'inout');
    setS(ctx, 'commod', t + 0.6, { items: 1 }, 1.2, 'out');
    setS(ctx, 'commod', t + 1.6, { l_items: 1 }, 0.5);
    ctx.sfx(t + 0.7, 'boing');
    showCard(ctx, cs[0], t + 1.6);
    t = ctx.stop(Math.max(tt, t + 3.0));
    // clic 1: trigo de Argentina y de EE. UU.
    ctx.hide(cs[0], t, 0.4);
    setS(ctx, 'commod', t, { l_items: 0 }, 0.3);
    cam(ctx, 'commod', t, { ...CAMM, dist: 24, ty: 2.2 }, 1.6, 'inout');
    setS(ctx, 'commod', t + 0.3, { sacks: 1 }, 1.0, 'out');
    setS(ctx, 'commod', t + 0.9, { l_sa: 1, l_sb: 1 }, 0.5);
    setS(ctx, 'commod', t + 1.6, { std: 1 }, 0.8, 'out');
    setS(ctx, 'commod', t + 2.6, { swap: 1, l_sa: 0, l_sb: 0 }, 1.8, 'inout');
    ctx.sfx(t + 0.4, 'pop'); ctx.sfx(t + 1.7, 'chime'); ctx.sfx(t + 2.7, 'whoosh');
    showCard(ctx, cs[1], t + 1.0);
    ctx.valu.set(t + 0.3, { lookX: -0.3, lookY: 0.3, follow: 0 }, 0.5);
    t = ctx.stop(t + 4.8);
    // clic 2: oferta vs demanda
    ctx.hide(cs[1], t, 0.4);
    setS(ctx, 'commod', t, { std: 0, items: 0, sacks: 0 }, 0.6);
    cam(ctx, 'commod', t, { ...CAMM, dist: 21, ty: 2.6, tz: -2.6, el: 12 }, 1.8, 'inout');
    setS(ctx, 'commod', t + 0.4, { price: 1 }, 1.0, 'out');
    setS(ctx, 'commod', t + 1.0, { l_sup: 1, l_dem: 1, l_price: 1 }, 0.5);
    ctx.M.to(C, { sup: 1, duration: 1.4, ease: 'inout' }, t + 1.8);
    ctx.M.to(C, { dem: 1.6, duration: 1.6, ease: 'inout' }, t + 3.6);
    ctx.sfx(t + 1.9, 'thump'); ctx.sfx(t + 3.7, 'pop');
    showCard(ctx, cs[2], t + 1.0);
    ctx.valu.set(t + 0.3, { lookX: 0, lookY: 0.2 }, 0.5);
    t = ctx.stop(t + 5.6);
    // clic 3: dos ideas clave
    ctx.hide(cs[2], t, 0.4);
    setS(ctx, 'commod', t, { l_sup: 0, l_dem: 0 }, 0.4);
    showCard(ctx, cs[3], t + 0.3);
    ctx.show([...cs[3].querySelectorAll('.two > div')], t + 0.8, { y: 16, st: 0.9 });
    ctx.valu.set(t + 0.3, { follow: 1, lookX: 0, lookY: 0 }, 0.5);
    ctx.valu.act(t + 2.0, 'nod', 1.0);
    return ctx.stop(t + 3.2);
  },
};

// ---------- s39 · De la cosecha al contrato ----------
const s39 = {
  build(ctx, t) {
    const C = ctx.sets.commod.S;
    const { el, tt, qa } = open(ctx, t, {
      id: 's39', title: 'De la cosecha al contrato', kick: Q[2], pal: 'sand', sets: ['commod'], curtain: '#ffffff',
      camFrom: { ...CAMM, dist: 30, az: -12, ...M0, mode: 1 },
      html: ccard({ h: 'Organizar el comercio', ic: 'flag', cc: '#EE7F35', style: 'left:96px;top:840px;width:1240px', p: 'El mercado moderno nació para <b>gestionar la incertidumbre</b>.' }) +
        ccard({ h: 'Dos preguntas, un mismo miedo', ic: 'alert', cc: '#EE7F35', style: 'left:96px;top:840px;width:1240px', p: 'El precio <b>se mueve</b> y nadie sabe dónde estará en la cosecha.' }) +
        ccard({ h: 'La solución: pactar hoy', ic: 'doc', cc: '#2E8B57', style: 'left:96px;top:840px;width:1240px', p: '<b>Precio, cantidad, calidad y fecha</b> quedan fijos desde hoy.' }) +
        `<div class="card glass cc ytl" style="left:96px;top:760px;width:1240px;--cc:#EE7F35"><div class="yrow"><div class="yy"><b class="t-display">1848</b><span>Chicago · se funda el <strong>CBOT</strong></span></div><span class="yline"></span><div class="yy"><b class="t-display">1865</b><span>se formalizan los <strong>futuros</strong></span></div></div><p>Una cobertura <b>reduce la incertidumbre</b>, pero <b>limita el beneficio</b> si el precio se mueve a tu favor.</p></div>`,
    });
    const cs = qa('.card.cc');
    cam(ctx, 'commod', t + 0.3, CAMM, 2.8, 'inout');
    setS(ctx, 'commod', t + 0.6, { farm: 1 }, 1.2, 'out');
    ctx.sfx(t + 0.7, 'boing');
    showCard(ctx, cs[0], t + 1.6);
    t = ctx.stop(Math.max(tt, t + 3.0));
    // clic 1: las dos preguntas y el precio que se mueve
    ctx.hide(cs[0], t, 0.4);
    setS(ctx, 'commod', t + 0.3, { l_q1: 1 }, 0.5); setS(ctx, 'commod', t + 1.2, { l_q2: 1 }, 0.5);
    setS(ctx, 'commod', t + 2.0, { l_tick: 1 }, 0.5);
    ctx.sfx(t + 0.3, 'tick'); ctx.sfx(t + 1.2, 'tick'); ctx.sfx(t + 2.0, 'alarm');
    cam(ctx, 'commod', t, { ...CAMM, dist: 22, ty: 2.8 }, 1.6, 'inout');
    showCard(ctx, cs[1], t + 2.0);
    ctx.valu.set(t + 0.3, { lookX: -0.3, lookY: 0.3, follow: 0, brow: 0.5 }, 0.5);
    t = ctx.stop(t + 4.0);
    // clic 2: el contrato
    ctx.hide(cs[1], t, 0.4);
    setS(ctx, 'commod', t, { l_q1: 0, l_q2: 0 }, 0.4);
    cam(ctx, 'commod', t, { ...CAMM, dist: 18, ty: 2.6, el: 8 }, 1.6, 'inout');
    setS(ctx, 'commod', t + 0.4, { deal: 1 }, 1.2, 'out');
    setS(ctx, 'commod', t + 1.2, { l_deal: 1 }, 0.5);
    setS(ctx, 'commod', t + 1.8, { lock: 1 }, 0.6, 'out');
    ctx.sfx(t + 0.5, 'whoosh'); ctx.sfx(t + 1.9, 'chime');
    showCard(ctx, cs[2], t + 1.0);
    ctx.valu.set(t + 0.3, { brow: 0, lookY: 0.1 }, 0.5);
    ctx.valu.act(t + 2.2, 'nod', 1.0);
    t = ctx.stop(t + 3.6);
    // clic 3: 1848 · 1865
    ctx.hide(cs[2], t, 0.4);
    setS(ctx, 'commod', t, { l_deal: 0 }, 0.4);
    cam(ctx, 'commod', t, { ...CAMM, dist: 24, ty: 3.2 }, 1.6, 'inout');
    showCard(ctx, cs[3], t + 0.3);
    ctx.show([...cs[3].querySelectorAll('.yy')], t + 0.7, { y: 16, st: 0.8 });
    ctx.M.fromTo(cs[3].querySelector('.yline'), { scaleX: 0 }, { scaleX: 1, duration: 0.8, ease: 'inout', immediateRender: false }, t + 1.0);
    ctx.sfx(t + 0.7, 'tick'); ctx.sfx(t + 1.5, 'tick');
    ctx.valu.set(t + 0.3, { follow: 1, lookX: 0, lookY: 0 }, 0.5);
    return ctx.stop(t + 3.4);
  },
};

// ---------- s40 · Lo que aportan… y lo que no garantizan ----------
const s40 = {
  build: (ctx, t) => balanceScene(ctx, t, {
    id: 's40', title: 'Lo que aportan… y lo que no garantizan', kick: Q[3], item: 6, pal: 'sand', center: 'Depende del <b>activo</b>, del <b>entorno</b> y del <b>vehículo</b>',
    L: { h: 'Pueden aportar', items: ['<span class="mot">Diversificación →</span> otra oferta y demanda', '<span class="mot">Inflación →</span> algunas suben si escasean insumos', '<span class="mot">Refugio →</span> el oro atrae demanda en la incertidumbre', '<span class="mot">Cobertura →</span> pactar precios con futuros'] },
    R: { h: 'No garantizan', items: ['La correlación cambia: <b>pueden caer juntos</b>', '<b>No protegen siempre</b> ni por igual', 'El oro también cae; <b>petróleo y maíz no son refugio</b>', 'Sacrificas parte de una <b>evolución favorable</b>'] },
    seq: [{ L: [0, 1], R: [0, 1], tilt: 0 }, { L: [2, 3], R: [2, 3], tilt: 0 }, { note: 1, endTilt: 0 }],
    note: 'El bien físico <b>no paga intereses ni dividendos</b>; el vehículo y sus costos también afectan tu resultado.',
    noteL: 400, noteW: 1120, top: 330,
  }),
};

// ---------- s41 · Tres familias, distintos motores ----------
const s41 = {
  build(ctx, t) {
    const fam = (cls, h, items, drivers, c, left) => `<div class="card glass cc fam ${cls}" style="left:${left}px;top:760px;width:520px;--cc:${c}"><div class="hd"><span class="ic">${icon('grid', 30, 1.8)}</span><h4>${h}</h4></div><p class="fi">${items}</p><div class="chips">${drivers.map((d) => `<span class="chip">${d}</span>`).join('')}</div></div>`;
    const { el, tt, qa } = open(ctx, t, {
      id: 's41', title: 'Tres familias, distintos motores', kick: Q[4], pal: 'sand', sets: ['commod'], curtain: '#ffffff',
      camFrom: { ...CAMM, dist: 32, az: 12, ...M0, mode: 2 },
      html: ccard({ h: 'No todos reaccionan igual', ic: 'bolt', cc: '#EE7F35', style: 'left:96px;top:820px;width:1240px', p: 'Cada familia responde a <b>noticias distintas</b>.' }) +
        fam('f0', 'Metales', 'Oro · plata · cobre', ['inversión', 'industria', 'disponibilidad'], '#C9A227', 96) +
        fam('f1', 'Energéticos', 'Petróleo WTI y Brent · gas natural', ['producción', 'inventarios', 'consumo', 'geopolítica'], '#E8632F', 646) +
        fam('f2', 'Agrícolas', 'Trigo · maíz · café · azúcar', ['clima', 'cosechas', 'existencias', 'demanda'], '#2E8B57', 1196) +
        `<div class="card glass cc fnote3" style="left:96px;top:262px;width:1360px;--cc:#EE7F35"><p>El oro <b>no se comporta igual</b> que el petróleo: <b>estudia el mercado específico</b>.</p></div>`,
    });
    const [c0] = qa('.card.cc'), fs = qa('.fam'), note = el.querySelector('.fnote3');
    cam(ctx, 'commod', t + 0.3, { ...CAMM, dist: 21, ty: 0.6, el: 15 }, 2.8, 'inout');
    showCard(ctx, c0, t + 1.6);
    t = ctx.stop(Math.max(tt, t + 3.0));
    ctx.hide(c0, t, 0.4);
    [0, 1, 2].forEach((i) => {
      cam(ctx, 'commod', t, { ...CAMM, dist: 15, ty: 0.8, el: 14, tx: [-6.2, 0, 6.2][i] * 0.8 }, 1.6, 'inout');
      setS(ctx, 'commod', t + 0.3, { ['f' + i]: 1 }, 1.0, 'out');
      setS(ctx, 'commod', t + 0.9, { ['l_f' + i]: 1 }, 0.5);
      ctx.sfx(t + 0.4, 'pop');
      showCard(ctx, fs[i], t + 0.8);
      if (i) ctx.M.to(fs.slice(0, i), { opacity: 0.55, duration: 0.4 }, t + 0.2);
      ctx.valu.set(t + 0.3, { lookX: [-0.6, -0.3, 0][i], lookY: 0.2, follow: 0 }, 0.5);
      if (i === 2) {
        cam(ctx, 'commod', t + 2.6, { ...CAMM, dist: 21, ty: 0.6, el: 15 }, 1.6, 'inout');
        ctx.M.to(fs, { opacity: 1, duration: 0.4 }, t + 2.6);
        showCard(ctx, note, t + 2.8);
        ctx.valu.set(t + 2.8, { follow: 1, lookX: 0, lookY: 0 }, 0.5);
        ctx.valu.act(t + 3.4, 'nod', 1.0);
      }
      t = ctx.stop(t + (i === 2 ? 4.6 : 2.8));
    });
    return t;
  },
};

export default { s33, s34, s35, s36, s37, s38, s39, s40, s41 };
