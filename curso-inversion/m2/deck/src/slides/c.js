// Bloque C: conceptos 5 a 10 (mercado/portafolio, rendimiento, liquidez/solvencia, precio/valor, apalancamiento, volatilidad).
import { ml, icon } from '../ui.js';
import { PAL, cam, setS, conceptKick, ccard, showCard, CORNER, valuAt } from './common.js';
import { open } from './b.js';
import { STALL_X } from '../world/market.js';

// ---------- s12 · Mercado vs. Portafolio ----------
const s12 = {
  build(ctx, t) {
    const K = ctx.sets.market;
    const CAM0 = { az: 0, el: 11, dist: 26, tx: 0, ty: 3.0, tz: 0, shift: 0, fov: 30 };
    const CAMW = { az: 0, el: 10, dist: 26, tx: 0, ty: 2.9, tz: 0, shift: 0, fov: 30 };
    const { el, tt, q } = open(ctx, t, {
      id: 's12', title: 'Mercado vs. Portafolio', kick: conceptKick(5), pal: 'white', sets: ['market'], curtain: '#ffffff',
      camFrom: { ...CAM0, dist: 36, ty: 4.4, stalls: 0, pick: 0, l_s0: 0, l_s1: 0, l_s2: 0, l_s3: 0, l_s4: 0 },
      html: `<div class="def" style="top:880px;width:1400px">${ml('<b>Mercado:</b> sistema organizado donde distintos instrumentos se negocian entre <b>compradores y vendedores</b>.')}</div>` +
        ccard({ h: 'Portafolio', ic: 'basket', cc: '#1A84C4', style: 'left:96px;top:300px;width:760px', p: 'La <b>canasta</b> con los instrumentos que decides mantener.', items: ['Cada instrumento se comporta diferente', 'Según tu <b>perfil</b>, elige los adecuados para ti'] }),
    });
    const card = el.querySelector('.card');
    cam(ctx, 'market', t + 0.3, CAM0, 2.6, 'inout');
    ctx.M.to(K.S, { stalls: 1, duration: 2.2, ease: 'none' }, t + 0.6);
    ctx.reveal(q('.def'), t + 1.8);
    ctx.sfx(t + 0.7, 'whoosh');
    t = ctx.stop(Math.max(tt, t + 3.0));
    // clic 1: qué vende cada puesto
    ctx.conceal(q('.def'), t);
    STALL_X.forEach((_, i) => setS(ctx, 'market', t + 0.2 + i * 0.25, { ['l_s' + i]: 1 }, 0.5));
    ctx.valu.set(t + 0.2, { lookX: -0.6, lookY: 0.2, follow: 0 }, 0.5);
    t = ctx.stop(t + 2.2);
    // clic 2: VALU recorre los puestos con su canasta
    STALL_X.forEach((_, i) => setS(ctx, 'market', t, { ['l_s' + i]: 0 }, 0.3));
    cam(ctx, 'market', t, CAMW, 1.4, 'inout');
    const pos = STALL_X.map((x) => valuAt(K, [x, 0, 2.9], 2.5, CAMW));
    const start = valuAt(K, [-13.5, 0, 2.9], 2.5, CAMW);
    ctx.valu.set(t, { basket: 1, carry: 1, fill: 0, lookX: 0, lookY: 0, follow: 1 }, 0.4);
    ctx.valu.to(t + 0.2, { x: start.x, y: start.y, h: start.h, yaw: 30 }, 1.0);
    let tt2 = t + 1.3;
    pos.forEach((p, i) => {
      ctx.valu.to(tt2, { x: p.x, y: p.y, h: p.h, yaw: 20 }, 0.85, 'inout');
      ctx.valu.set(tt2 + 0.85, { lookY: 0.35 }, 0.25);
      ctx.M.to(K.S, { pick: i + 1, duration: 0.9, ease: 'none' }, tt2 + 0.9);
      ctx.valu.set(tt2 + 1.6, { fill: i + 1, lookY: 0 }, 0.2);
      ctx.sfx(tt2 + 1.6, 'pop');
      tt2 += 1.85;
    });
    t = ctx.stop(tt2 + 0.2);
    // clic 3: la canasta es el portafolio
    cam(ctx, 'market', t, { ...CAMW, dist: 22, tx: -3, ty: 3.2, shift: 380 }, 1.6, 'inout');
    ctx.valu.to(t + 0.1, { x: 1500, y: 1010, h: 420, yaw: -18 }, 1.3);
    showCard(ctx, card, t + 0.9);
    ctx.valu.act(t + 1.6, 'cheer', 1.3);
    ctx.valu.say(t + 2.2, '¡Mi <em>portafolio</em>!', { side: 'left', dy: -10, w: 280 });
    return ctx.stop(t + 3.6);
  },
};

// ---------- s13 · Rendimiento ----------
const s13 = {
  build(ctx, t) {
    const C = ctx.sets.charts;
    const CAMR = { az: 0, el: 8, dist: 20.5, tx: 0, ty: 2.9, tz: 0, shift: 510 };
    const FORM = `<div class="formula"><span>Rendimiento</span><span class="op">=</span><span class="fr"><i>Ganancia neta</i><i>Inversión inicial</i></span><span class="op">×&nbsp;100</span></div>`;
    const RES = `<div class="formula" style="margin-top:14px"><span class="fr"><i>$100</i><i>$1,000</i></span><span class="op">×&nbsp;100</span><span class="op">=</span><span class="res big-pct"><b class="pc">0</b>&nbsp;%</span></div>`;
    const { el, tt, q } = open(ctx, t, {
      id: 's13', title: 'Rendimiento', kick: conceptKick(6), pal: 'white', sets: ['charts'],
      camFrom: { ...CAMR, dist: 22.5, bars: 0, b1: 0, b2: 0, gain: 0, pv: 0, candles: 0, l_b1: 0, l_b2: 0, l_gain: 0, l_val: 0, l_pre: 0, l_z1: 0, l_z2: 0, l_z3: 0, l_lp: 0, l_lv: 0, l_lt: 0 },
      valu: valuAt(C, [0, 0, 1.4], 2.2, CAMR),
      html: `<div class="def" style="top:300px;width:860px">${ml(['Es el <b>beneficio</b> que genera una inversión,', 'expresado como <b>porcentaje</b> del capital', 'invertido en un periodo.'])}</div>` +
        `<div class="card glass cc" style="left:96px;top:470px;width:980px;--cc:#1A84C4">${FORM}</div>` +
        `<div class="card glass cc" style="left:96px;top:720px;width:980px;--cc:#2E8B57"><p>Invertiste <b>$1,000</b>; al final del periodo tienes <b>$1,100</b>. Ganancia neta: <b>$100</b>.</p>${RES}</div>`,
    });
    const [cF, cE] = [...el.querySelectorAll('.card')];
    const res = cE.querySelector('.formula');
    cam(ctx, 'charts', t + 0.3, CAMR, 2.4, 'inout');
    setS(ctx, 'charts', t + 0.4, { bars: 1 }, 1.0);
    ctx.reveal(q('.def'), t + 1.0);
    t = ctx.stop(Math.max(tt, t + 2.4));
    // clic 1: la fórmula
    showCard(ctx, cF, t + 0.1);
    ctx.valu.set(t + 0.2, { lookX: -0.8, lookY: 0.1, follow: 0 }, 0.5);
    ctx.valu.act(t + 0.8, 'nod', 0.9);
    t = ctx.stop(t + 1.8);
    // clic 2: el ejemplo con monedas
    ctx.gsap.set(res, { autoAlpha: 0 });
    showCard(ctx, cE, t + 0.1);
    ctx.M.to(C.S, { b1: 1, duration: 1.4, ease: 'none' }, t + 0.4);
    setS(ctx, 'charts', t + 1.0, { l_b1: 1 }, 0.5);
    ctx.M.to(C.S, { b2: 1, duration: 1.4, ease: 'none' }, t + 1.6);
    setS(ctx, 'charts', t + 2.2, { l_b2: 1 }, 0.5);
    ctx.sfx(t + 0.5, 'clink');
    ctx.valu.set(t + 0.2, { lookX: 0.4, lookY: 0.1 }, 0.5);
    t = ctx.stop(t + 3.4);
    // clic 3: 10 %
    setS(ctx, 'charts', t + 0.1, { gain: 1, l_gain: 1 }, 0.8);
    ctx.show(res, t + 0.6, { y: 16 });
    ctx.count(res.querySelector('.pc'), t + 0.9, 0, 10, 1.2);
    ctx.sfx(t + 0.3, 'clink');
    ctx.valu.set(t + 0.2, { lookX: 0, lookY: 0, follow: 1 }, 0.4);
    ctx.valu.act(t + 1.8, 'cheer', 1.2);
    return ctx.stop(t + 3.0);
  },
};

// ---------- s14 · Liquidez y solvencia ----------
const s14 = {
  build(ctx, t) {
    const L = ctx.sets.liquidity;
    const CAMS = { az: 0, el: 12, dist: 20, tx: 0, ty: 1.9, tz: 0, shift: 0 };
    const { el, tt, q } = open(ctx, t, {
      id: 's14', title: 'Liquidez y solvencia', kick: conceptKick(7), pal: 'white', sets: ['liquidity'],
      camFrom: { ...CAMS, dist: 24, stands: 0, liq: 0, spec: 0, solv: 0, tilt: 0, l_spread: 0, l_i0: 0, l_i1: 0, l_i2: 0, l_i3: 0, l_mas: 0, l_menos: 0, l_act: 0, l_deb: 0 },
      html: `<div class="def" style="top:860px;width:1400px">${ml('<b>Liquidez:</b> capacidad de un activo de convertirse en <b>efectivo</b> rápidamente y <b>sin perder su valor</b>.')}</div>` +
        ccard({ h: 'Alta liquidez', ic: 'drop', cc: '#2E8B57', style: 'left:96px;top:790px;width:1380px', p: 'Muchas órdenes de compra y de venta · precios <b>muy cerca</b> uno del otro · vender es <b>fácil y rápido</b>.' }) +
        ccard({ h: 'Baja liquidez', ic: 'drop', cc: '#D2463F', style: 'left:96px;top:790px;width:1380px', p: 'Pocas órdenes · <b>mayor diferencia</b> entre compra y venta · para vender rápido tendrías que <b>bajar tu precio</b>.' }) +
        ccard({ h: 'Depende del activo y del momento', ic: 'scale', cc: '#1A84C4', style: 'left:96px;top:790px;width:1380px', p: 'El <b>efectivo</b> es lo más líquido que existe; una <b>casa</b> suele ser de lo menos líquido.' }) +
        ccard({ h: 'Solvencia', ic: 'bank', cc: '#0A2B42', style: 'left:96px;top:300px;width:740px', p: 'No mide la rapidez: mide si <b>todo lo que tienes</b> alcanza para cubrir <b>todo lo que debes</b> a largo plazo.', src: 'Banxico y la CNBV vigilan que los bancos mantengan niveles mínimos de solvencia y liquidez.' }),
    });
    const [cH, cL, cS, cV] = [...el.querySelectorAll('.card')];
    cam(ctx, 'liquidity', t + 0.3, CAMS, 2.4, 'inout');
    setS(ctx, 'liquidity', t + 0.6, { stands: 1 }, 1.2);
    ctx.reveal(q('.def'), t + 1.4);
    t = ctx.stop(Math.max(tt, t + 2.6));
    // clic 1: alta liquidez
    ctx.conceal(q('.def'), t);
    cam(ctx, 'liquidity', t, { dist: 16, ty: 1.6 }, 1.4, 'inout');
    setS(ctx, 'liquidity', t + 0.4, { l_spread: 1 }, 0.5);
    showCard(ctx, cH, t + 0.5);
    ctx.valu.act(t + 0.8, 'nod', 0.9);
    t = ctx.stop(t + 2.4);
    // clic 2: baja liquidez — los precios se separan y se van los clientes
    ctx.hide(cH, t, 0.3);
    cam(ctx, 'liquidity', t, { dist: 21, ty: 1.9 }, 1.8, 'inout');
    ctx.M.to(L.S, { liq: 1, duration: 2.0, ease: 'inout' }, t + 0.2);
    showCard(ctx, cL, t + 1.0);
    ctx.valu.set(t + 0.6, { brow: 0.7 }, 0.4);
    ctx.valu.act(t + 1.2, 'shake', 1.0);
    t = ctx.stop(t + 2.8);
    // clic 3: espectro de liquidez
    ctx.hide(cL, t, 0.3);
    setS(ctx, 'liquidity', t, { l_spread: 0, stands: 0 }, 0.6, 'inout');
    cam(ctx, 'liquidity', t + 0.2, { az: 0, el: 16, dist: 17, ty: -0.4 }, 1.4, 'inout');
    setS(ctx, 'liquidity', t + 0.6, { spec: 1 }, 1.0);
    ['l_i0', 'l_i1', 'l_i2', 'l_i3'].forEach((k, i) => setS(ctx, 'liquidity', t + 1.0 + i * 0.2, { [k]: 1 }, 0.4));
    showCard(ctx, cS, t + 1.4);
    ctx.valu.set(t + 0.2, { brow: 0 }, 0.4);
    t = ctx.stop(t + 3.0);
    // clic 4: solvencia — la balanza
    ctx.hide(cS, t, 0.3);
    setS(ctx, 'liquidity', t, { spec: 0, l_i0: 0, l_i1: 0, l_i2: 0, l_i3: 0, l_mas: 0, l_menos: 0 }, 0.5, 'inout');
    cam(ctx, 'liquidity', t + 0.2, { az: 0, el: 8, dist: 19, ty: 2.6, shift: 380 }, 1.6, 'inout');
    setS(ctx, 'liquidity', t + 0.6, { solv: 1 }, 1.0);
    setS(ctx, 'liquidity', t + 1.4, { tilt: 1 }, 1.6, 'elastic.out(1,0.5)');
    setS(ctx, 'liquidity', t + 1.6, { l_act: 1, l_deb: 1 }, 0.5);
    showCard(ctx, cV, t + 0.8);
    ctx.valu.act(t + 2.4, 'nod', 0.9);
    return ctx.stop(t + 3.4);
  },
};

// ---------- s15 · Precio vs. Valor ----------
const s15 = {
  build(ctx, t) {
    const Y = ctx.sets.layers;
    const CAMW = { az: 0, el: 10, dist: 21, tx: 0, ty: 2.6, tz: 0, shift: 0 };
    const { el, tt, q } = open(ctx, t, {
      id: 's15', title: 'Precio vs. Valor', kick: conceptKick(8), pal: 'white', sets: ['layers'], curtain: '#ffffff',
      camFrom: { ...CAMW, dist: 26, pre: 0, val: 0, jitter: 1, caps: 0 },
      valu: valuAt(Y, [0, 0, 1.6], 2.4, CAMW),
      html: `<div class="def" style="top:300px;width:900px">${ml('Parecen lo mismo… pero <b>no lo son</b>.')}</div>` +
        ccard({ h: 'Precio', ic: 'tag', cc: '#1A84C4', style: 'left:96px;top:300px;width:720px', p: 'La cifra que se paga <b>al instante</b> por un activo. Es un <b>acuerdo del mercado</b>: cambia con las órdenes, la oferta y la demanda, y las noticias.' }) +
        ccard({ h: 'Valor', ic: 'coins', cc: '#C8902E', style: 'left:1104px;top:300px;width:720px', p: 'Lo que <b>recibes</b>: el beneficio económico futuro que puedes estimar. Se calcula con los <b>flujos de caja descontados</b>.' }) +
        `<div class="card glass cc" style="left:96px;top:330px;width:780px;--cc:#C8902E"><div class="bq">«El precio es lo que pagas; el valor es lo que obtienes».<small>Warren Buffett, carta a los accionistas de Berkshire Hathaway, 2008</small></div><p style="margin-top:22px">Distinguirlos es clave para identificar <b>activos baratos</b> y oportunidades.</p></div>`,
    });
    const [cP, cV, cQ] = [...el.querySelectorAll('.card')];
    cam(ctx, 'layers', t + 0.3, CAMW, 2.4, 'inout');
    setS(ctx, 'layers', t + 0.8, { caps: 1 }, 1.0);
    ctx.sfx(t + 0.9, 'pop');
    ctx.reveal(q('.def'), t + 1.2);
    ctx.valu.set(t + 1.4, { think: 1 }, 0.6);
    t = ctx.stop(Math.max(tt, t + 2.6));
    // clic 1: la torre del precio (nerviosa)
    ctx.conceal(q('.def'), t);
    ctx.valu.set(t, { think: 0 }, 0.4);
    ctx.valu.to(t + 0.1, CORNER, 1.0);
    cam(ctx, 'layers', t, { az: -8, el: 10, dist: 15, tx: -3.4, ty: 3.0, shift: 400 }, 1.6, 'inout');
    ctx.M.to(Y.S, { pre: 4.6, duration: 2.6, ease: 'none' }, t + 0.6);
    showCard(ctx, cP, t + 0.8);
    ctx.sfx(t + 0.6, 'pop');
    t = ctx.stop(t + 3.8);
    // clic 2: la torre del valor (firme)
    ctx.hide(cP, t, 0.3);
    cam(ctx, 'layers', t, { az: 8, el: 10, dist: 15, tx: 3.4, ty: 3.0, shift: -400 }, 1.8, 'inout');
    ctx.M.to(Y.S, { val: 4.6, duration: 2.6, ease: 'none' }, t + 0.8);
    showCard(ctx, cV, t + 1.0);
    ctx.valu.set(t + 0.2, { lookX: -0.5, follow: 0 }, 0.4);
    t = ctx.stop(t + 4.0);
    // clic 3: Buffett
    ctx.hide(cV, t, 0.3);
    cam(ctx, 'layers', t, { az: -6, el: 10, dist: 26.5, tx: 0, ty: 3.0, shift: 400 }, 1.8, 'inout');
    showCard(ctx, cQ, t + 0.8);
    ctx.valu.set(t + 0.2, { lookX: 0, follow: 1 }, 0.4);
    ctx.valu.act(t + 1.8, 'nod', 1.0);
    return ctx.stop(t + 3.4);
  },
};

// ---------- s16 · Precio por debajo / por encima del valor ----------
const s16 = {
  build(ctx, t) {
    const CAMP = { az: 0, el: 4, dist: 20.5, tx: 0, ty: 4.4, tz: 0, shift: 0 };
    const { el, tt } = open(ctx, t, {
      id: 's16', title: 'Precio por debajo o por encima del valor', kick: conceptKick(8), pal: 'white', sets: ['charts'],
      camFrom: { ...CAMP, dist: 24, bars: 0, pv: 0, vdraw: 0, pdraw: 0, zones: 0, candles: 0, l_val: 0, l_pre: 0, l_z1: 0, l_z2: 0, l_z3: 0, l_b1: 0, l_b2: 0, l_gain: 0, l_lp: 0, l_lv: 0, l_lt: 0 },
      html: ccard({ h: '«Mr. Market»', ic: 'users', cc: '#0A2B42', style: 'left:1180px;top:300px;width:660px', p: 'Benjamin Graham: un socio que cada día te ofrece precios según su <b>estado de ánimo</b>, no según el valor real del negocio.', src: 'Más adelante en el curso veremos cómo calcular el valor intrínseco.' }),
    });
    const card = el.querySelector('.card');
    cam(ctx, 'charts', t + 0.3, CAMP, 2.2, 'inout');
    setS(ctx, 'charts', t + 0.5, { pv: 1 }, 0.9);
    setS(ctx, 'charts', t + 1.2, { vdraw: 1 }, 2.0, 'inout');
    setS(ctx, 'charts', t + 2.8, { l_val: 1 }, 0.5);
    t = ctx.stop(Math.max(tt, t + 3.4));
    // clic 1: el precio
    setS(ctx, 'charts', t + 0.1, { pdraw: 1 }, 2.6, 'inout');
    setS(ctx, 'charts', t + 1.4, { l_pre: 1 }, 0.5);
    ctx.sfx(t + 0.1, 'whoosh');
    t = ctx.stop(t + 3.0);
    // clic 2: zonas
    setS(ctx, 'charts', t, { l_pre: 0 }, 0.3);
    setS(ctx, 'charts', t + 0.2, { zones: 1 }, 1.0);
    setS(ctx, 'charts', t + 0.6, { l_z1: 1 }, 0.5);
    setS(ctx, 'charts', t + 1.0, { l_z2: 1 }, 0.5);
    setS(ctx, 'charts', t + 1.4, { l_z3: 1 }, 0.5);
    ctx.valu.act(t + 1.2, 'nod', 0.9);
    t = ctx.stop(t + 2.6);
    // clic 3: Mr. Market
    setS(ctx, 'charts', t, { l_z1: 0, l_z2: 0, l_z3: 0, l_val: 0 }, 0.3);
    cam(ctx, 'charts', t, { dist: 27, ty: 4.2, shift: -330 }, 1.6, 'inout');
    showCard(ctx, card, t + 0.8);
    ctx.valu.set(t + 0.3, { think: 1 }, 0.5);
    ctx.valu.set(t + 2.4, { think: 0 }, 0.5);
    return ctx.stop(t + 3.0);
  },
};

// ---------- s17 · Apalancamiento ----------
const s17 = {
  build(ctx, t) {
    const V = ctx.sets.lever;
    const CAML = { az: 0, el: 9, dist: 24, tx: 1.0, ty: 3.4, tz: 0, shift: 0 };
    const strip = (inner, style = '') => `<div class="card glass cc strip" style="left:96px;top:850px;width:1480px;${style}">${inner}</div>`;
    const { el, tt } = open(ctx, t, {
      id: 's17', title: 'Apalancamiento', kick: conceptKick(9), pal: 'white', sets: ['lever'], curtain: '#ffffff',
      camFrom: { ...CAML, dist: 30, show: 0, you: 0, loan: 0, tilt: 0, crash: 0, gauge: 0, l_pos: 0, l_you: 0, l_loan: 0, l_tip: 0, l_hinge: 0 },
      html: strip(`<p style="margin:0">Usar <b>dinero prestado</b> (deuda o margen) para tener una posición <b>más grande</b> que tu propio capital. Como una palanca: con poca fuerza mueves algo grande.</p>`) +
        strip(`<div class="eq"><span class="b gold">Tú: $1,000</span><span>+</span><span class="b grey">Prestado: $9,000</span><span>=</span><span class="b navy">Posición: $10,000</span><span style="color:#1A84C4">· 10× tu dinero</span></div>`) +
        strip(`<div class="eq"><span>Mercado</span><span class="b" style="background:#e6f5ec;color:#1f8a52">+10 %</span><span>→</span><span class="up">+$1,000</span><span>→</span><span class="big-pct up">+100 %</span><span style="font-size:26px">de tu dinero</span></div>`) +
        strip(`<div class="eq"><span>Mercado</span><span class="b" style="background:#fbe9e7;color:#c0392b">−10 %</span><span>→</span><span class="dn">−$1,000</span><span>→</span><span class="big-pct dn">−100 %</span><span style="font-size:26px">y además debes intereses</span></div>`) +
        strip(`<p style="margin:0">${icon('alert', 30)} La <b>CONDUSEF</b> advierte sobre endeudarse para invertir y la <b>CNBV</b> regula las operaciones con margen. Para quien empieza: <b>herramienta de alto riesgo</b>.</p>`),
    });
    const [c0, c1, c2, c3, c4] = [...el.querySelectorAll('.card')];
    cam(ctx, 'lever', t + 0.3, CAML, 2.4, 'inout');
    setS(ctx, 'lever', t + 0.5, { show: 1, l_hinge: 1 }, 1.0);
    showCard(ctx, c0, t + 1.4);
    t = ctx.stop(Math.max(tt, t + 2.8));
    // clic 1: tu dinero + el préstamo
    ctx.hide(c0, t, 0.3);
    setS(ctx, 'lever', t, { l_hinge: 0 }, 0.3);
    setS(ctx, 'lever', t + 0.2, { you: 1, l_you: 1 }, 0.7);
    ctx.M.to(V.S, { loan: 1, duration: 1.6, ease: 'none' }, t + 0.9);
    setS(ctx, 'lever', t + 1.6, { l_loan: 1 }, 0.5);
    setS(ctx, 'lever', t + 2.4, { l_pos: 1, l_tip: 1 }, 0.5);
    showCard(ctx, c1, t + 1.2);
    ctx.sfx(t + 0.9, 'clink');
    t = ctx.stop(t + 3.2);
    // clic 2: el mercado sube 10 %
    ctx.hide(c1, t, 0.3);
    setS(ctx, 'lever', t, { l_you: 0, l_loan: 0 }, 0.3);
    setS(ctx, 'lever', t + 0.2, { gauge: 1 }, 0.6);
    setS(ctx, 'lever', t + 0.6, { tilt: 1 }, 1.8, 'inout');
    showCard(ctx, c2, t + 1.2);
    ctx.valu.act(t + 2.0, 'cheer', 1.2);
    ctx.sfx(t + 2.2, 'clink');
    t = ctx.stop(t + 3.4);
    // clic 3: el mercado baja 10 %
    ctx.hide(c2, t, 0.3);
    setS(ctx, 'lever', t + 0.2, { tilt: -1 }, 1.8, 'inout');
    setS(ctx, 'lever', t + 1.9, { crash: 1 }, 0.1);
    showCard(ctx, c3, t + 1.2);
    ctx.valu.set(t + 1.8, { brow: 0.9 }, 0.3);
    ctx.valu.act(t + 2.0, 'shake', 1.0);
    ctx.sfx(t + 1.9, 'thump');
    t = ctx.stop(t + 3.4);
    // clic 4: advertencia
    ctx.hide(c3, t, 0.3);
    setS(ctx, 'lever', t, { crash: 0 }, 0.1);
    setS(ctx, 'lever', t + 0.2, { tilt: 0 }, 1.4, 'inout');
    showCard(ctx, c4, t + 0.8);
    ctx.valu.set(t + 0.3, { brow: 0 }, 0.4);
    ctx.valu.act(t + 1.4, 'nod', 0.9);
    return ctx.stop(t + 2.8);
  },
};

// ---------- s18 · Riesgo o volatilidad ----------
const spark = (pts, col, labels) => `<svg class="spark" viewBox="0 0 640 230" width="600" height="216"><g font-family="Open Sans" font-weight="700" font-size="22" fill="currentColor" opacity=".7">${labels.map(([y, t]) => `<text x="0" y="${y + 7}">${t}</text><line x1="64" x2="636" y1="${y}" y2="${y}" stroke="currentColor" stroke-opacity=".25" stroke-dasharray="6 8"/>`).join('')}</g>
  <polyline points="${pts}" fill="none" stroke="${col}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/></svg>`;
const s18 = {
  build(ctx, t) {
    const W = ctx.sets.sea;
    const CAMS = { az: -14, el: 9, dist: 15, tx: 0, ty: 1.6, tz: 0, shift: 400 };
    const zig = '64,170 110,120 150,150 190,40 230,175 270,60 310,150 350,30 390,190 430,80 470,140 510,45 550,170 600,90 636,120';
    const calm = '64,140 160,132 260,124 360,116 460,108 560,100 636,94';
    const { el, tt } = open(ctx, t, {
      id: 's18', title: 'Riesgo o volatilidad', kick: conceptKick(10), pal: 'storm', dark: true, sets: ['sea'], curtain: '#060a10',
      camFrom: { ...CAMS, dist: 19, storm: 0.85 },
      html: ccard({ dark: true, h: '¿Qué es?', ic: 'zigzag', cc: '#1A84C4', style: 'left:96px;top:300px;width:720px', p: 'La <b>magnitud</b> y la <b>frecuencia</b> con la que cambia el precio de un activo. Representa su <b>nivel de riesgo</b>.' }) +
        ccard({ dark: true, h: 'Mayor volatilidad', ic: 'bolt', cc: '#D2463F', style: 'left:96px;top:300px;width:720px', p: 'Mayor <b>incertidumbre</b>: el precio brinca de 100 a 140 y vuelve a caer.', html: spark(zig, '#ff7a7a', [[40, '140'], [170, '100']]) }) +
        ccard({ h: 'Menor volatilidad', ic: 'chart', cc: '#2E8B57', style: 'left:96px;top:300px;width:720px', p: 'El precio es más <b>predecible y estable</b>.', html: spark(calm, '#1f8a52', [[40, '140'], [170, '100']]) }) +
        ccard({ h: 'VIX · el «índice del miedo»', ic: 'alert', cc: '#0A2B42', style: 'left:96px;top:300px;width:720px', p: 'De la bolsa de Chicago (Cboe). Calcula cuánto se espera que se mueva el mercado (S&amp;P 500) en los <b>próximos 30 días</b>.', items: ['Mide el tamaño del movimiento esperado', '<b>No</b> dice si va a subir o a bajar'] }),
    });
    const [c0, c1, c2, c3] = [...el.querySelectorAll('.card')];
    const sc2 = document.createElement('div'); sc2.className = 'topscrim'; sc2.style.background = 'linear-gradient(180deg,rgba(233,246,251,.94) 0%,rgba(233,246,251,.78) 45%,rgba(233,246,251,0) 100%)'; sc2.style.opacity = 0;
    el.querySelector('.topscrim').after(sc2);
    cam(ctx, 'sea', t + 0.3, CAMS, 2.6, 'inout');
    showCard(ctx, c0, t + 1.2);
    t = ctx.stop(Math.max(tt, t + 2.6));
    // clic 1: tormenta
    ctx.hide(c0, t, 0.3);
    setS(ctx, 'sea', t, { storm: 1 }, 1.6, 'inout');
    cam(ctx, 'sea', t, { dist: 13, el: 7 }, 1.6, 'inout');
    showCard(ctx, c1, t + 0.5);
    ctx.M.to(c1.querySelector('polyline'), { attr: { 'stroke-dashoffset': 0 }, duration: 1.8, ease: 'inout' }, t + 1.0);
    ctx.valu.set(t + 0.6, { brow: 0.9 }, 0.3);
    ctx.valu.act(t + 0.8, 'shake', 1.0);
    ctx.sfx(t + 0.4, 'thump');
    t = ctx.stop(t + 3.0);
    // clic 2: lago en calma
    ctx.hide(c1, t, 0.3);
    ctx.palette(t, PAL.calm, 1.6);
    ctx.themeAt(t + 0.8, 'light');
    ctx.M.to(sc2, { opacity: 1, duration: 1.4, ease: 'inout' }, t + 0.2);
    ctx.M.to(el, { '--ink': '#0B2236', '--ink-2': '#3D5466', duration: 1.4, ease: 'inout' }, t + 0.2);
    setS(ctx, 'sea', t, { storm: 0 }, 2.0, 'inout');
    cam(ctx, 'sea', t, { dist: 16, el: 10 }, 2.0, 'inout');
    showCard(ctx, c2, t + 0.9);
    ctx.M.to(c2.querySelector('polyline'), { attr: { 'stroke-dashoffset': 0 }, duration: 1.6, ease: 'inout' }, t + 1.4);
    ctx.valu.set(t + 0.6, { brow: 0 }, 0.4);
    ctx.valu.act(t + 1.6, 'nod', 0.9);
    t = ctx.stop(t + 3.2);
    // clic 3: VIX
    ctx.hide(c2, t, 0.3);
    showCard(ctx, c3, t + 0.4);
    ctx.valu.say(t + 1.6, 'Mide el tamaño de las olas, <em>no su dirección</em>.', { side: 'left', dy: -40, w: 360 });
    return ctx.stop(t + 3.0);
  },
};

export default { s12, s13, s14, s15, s16, s17, s18 };
