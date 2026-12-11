// Bloque C: ETF y FIBRAS.
import { ml, icon } from '../ui.js';
import { cam, setS, ccard, showCard, open, coverScene, historyScene, balanceScene, Q, galleryBg, galleryDrift } from './common.js';

// ---------- s22 · portada: ETF ----------
const s22 = { build: (ctx, t) => coverScene(ctx, t, 's22', 3) };

// ---------- s23 · ETF: una cartera que cotiza ----------
const CAME = { az: 0, el: 9, dist: 24, tx: -0.4, ty: 2.6, tz: 0, shift: 0 };
const s23 = {
  build(ctx, t) {
    const E = ctx.sets.etf.S;
    const E0 = { mode: 0, port: 0, tk1: 0, link: 0, mkt: 0, tk2: 0, trade: 0, clock: 0, nav: 0, l_port: 0, l_tk: 0, l_sell: 0, l_buy: 0, l_clock: 0, l_nav: 0, l_px: 0 };
    const { el, tt, qa } = open(ctx, t, {
      id: 's23', title: 'ETF: una cartera que cotiza', kick: `${Q[0]} · ${Q[1]}`, pal: 'mint', sets: ['etf'], curtain: '#ffffff',
      camFrom: { ...CAME, dist: 18, az: 16, tx: 0.2, ty: 3.4, ...E0 },
      html: ccard({ h: 'ETF · fondo que cotiza en bolsa', ic: 'basket', cc: '#2E9E7A', style: 'left:96px;top:820px;width:1240px', p: 'Compras una <b>participación de un fondo</b>, pero <b>en la bolsa</b>, como si fuera una acción.' }) +
        ccard({ h: 'Una participación, toda la cartera', ic: 'grid', cc: '#2E9E7A', style: 'left:96px;top:820px;width:1240px', p: 'El fondo tiene <b>acciones A, B y C</b>: tu participación te da <b>exposición a todas</b>.' }) +
        ccard({ h: 'Se negocia como una acción', ic: 'swap', cc: '#1A84C4', style: 'left:96px;top:820px;width:1240px', p: 'Durante el <b>horario bursátil</b>, un comprador y un vendedor se encuentran en la bolsa.' }) +
        ccard({ h: 'Valor y precio no son idénticos', ic: 'eye', cc: '#2E9E7A', style: 'left:96px;top:820px;width:1240px', p: 'El <b>valor de la cartera</b> y el <b>precio en bolsa</b> pueden diferir un poco en cada momento.' }),
    });
    const cs = qa('.card.cc');
    cam(ctx, 'etf', t + 0.3, { ...CAME, dist: 10.5, el: 5, tx: 0.9, ty: 3.3 }, 2.6, 'inout');
    setS(ctx, 'etf', t + 1.6, { l_tk: 1 }, 0.5);
    showCard(ctx, cs[0], t + 1.4);
    ctx.sfx(t + 0.8, 'whoosh');
    t = ctx.stop(Math.max(tt, t + 3.0));
    // clic 1: la cartera A·B·C
    ctx.hide(cs[0], t, 0.4);
    cam(ctx, 'etf', t, { ...CAME, az: 10, dist: 19, tx: -4.0, ty: 2.4 }, 1.8, 'inout');
    ctx.M.to(E, { port: 1, duration: 1.8, ease: 'none' }, t + 0.3);
    setS(ctx, 'etf', t + 0.5, { tk1: 1 }, 1.6, 'inout');
    setS(ctx, 'etf', t + 1.6, { l_port: 1 }, 0.5);
    setS(ctx, 'etf', t + 2.2, { link: 1 }, 0.8);
    [0, 1, 2].forEach((i) => ctx.sfx(t + 0.9 + i * 0.4, 'pop')); ctx.sfx(t + 2.3, 'chime');
    showCard(ctx, cs[1], t + 1.0);
    ctx.valu.set(t + 0.3, { lookX: -0.6, lookY: 0.3, follow: 0 }, 0.5);
    t = ctx.stop(t + 4.0);
    // clic 2: la bolsa, comprador y vendedor, horario
    ctx.hide(cs[1], t, 0.4);
    setS(ctx, 'etf', t, { link: 0, l_port: 0, l_tk: 0 }, 0.4);
    cam(ctx, 'etf', t, { ...CAME, az: -6, dist: 19, tx: 2.4, ty: 2.8 }, 2.0, 'inout');
    setS(ctx, 'etf', t + 0.2, { mkt: 1 }, 1.0, 'out');
    setS(ctx, 'etf', t + 0.6, { tk2: 1 }, 1.6, 'inout');
    setS(ctx, 'etf', t + 1.0, { l_sell: 1, l_buy: 1 }, 0.5);
    setS(ctx, 'etf', t + 1.6, { clock: 1 }, 0.8, 'out'); setS(ctx, 'etf', t + 2.0, { l_clock: 1 }, 0.5);
    setS(ctx, 'etf', t + 2.6, { trade: 1 }, 1.6, 'inout');
    ctx.sfx(t + 0.3, 'boing'); ctx.sfx(t + 1.7, 'tick'); ctx.sfx(t + 2.8, 'whoosh'); ctx.sfx(t + 4.0, 'clink');
    showCard(ctx, cs[2], t + 1.0);
    ctx.valu.set(t + 0.3, { lookX: -0.2, lookY: 0.2 }, 0.5);
    t = ctx.stop(t + 4.8);
    // clic 3: valor de la cartera vs precio en bolsa
    ctx.hide(cs[2], t, 0.4);
    setS(ctx, 'etf', t, { l_sell: 0, l_buy: 0, l_clock: 0 }, 0.3);
    cam(ctx, 'etf', t, { ...CAME, dist: 25, ty: 3.2 }, 1.8, 'inout');
    setS(ctx, 'etf', t + 0.3, { nav: 1 }, 0.3);
    setS(ctx, 'etf', t + 0.8, { l_nav: 1 }, 0.5); setS(ctx, 'etf', t + 1.4, { l_px: 1 }, 0.5);
    ctx.sfx(t + 0.8, 'tick'); ctx.sfx(t + 1.4, 'tick');
    showCard(ctx, cs[3], t + 1.0);
    ctx.valu.set(t + 0.3, { lookX: 0, lookY: 0, follow: 1, brow: 0.3 }, 0.5);
    ctx.valu.act(t + 2.2, 'nod', 1.0); ctx.valu.set(t + 3.2, { brow: 0 }, 0.4);
    return ctx.stop(t + 3.8);
  },
};

// ---------- s24 · Historia: la idea que dio origen a SPY ----------
const s24 = {
  build: (ctx, t) => historyScene(ctx, t, {
    id: 's24', title: 'La idea que dio origen a SPY', kick: Q[2], story: 'spy',
    intro: { h: 'Una idea', p: 'Una <b>cartera amplia</b>, negociada como <b>un solo valor</b>.' },
    cards: [
      { h: '1987 · el reto', p: 'Después de la caída de 1987: representar <b>todo un conjunto de acciones</b> en un solo valor negociable.' },
      { h: 'La cartera del S&P 500', p: 'La respuesta: tomar esa cartera y ponerla a <b>negociar en la bolsa</b>.' },
      { h: 'Enero de 1993 · nace SPY', p: 'El <b>primer ETF</b> listado en Estados Unidos: con una operación, exposición a <b>muchas empresas</b>.' },
    ],
    close: 'Con <b>una sola operación</b>: exposición a toda una cartera.',
  }),
};

// ---------- s25 · ETF: ventajas y límites ----------
const s25 = {
  build: (ctx, t) => balanceScene(ctx, t, {
    id: 's25', title: 'ETF: ventajas y límites', kick: Q[3], item: 3, pal: 'mint', center: 'La estructura facilita invertir; <b>el riesgo depende de lo que contiene</b>',
    L: { h: 'Facilita', items: ['<b>Una cartera</b> en una operación', '<b>Cotiza durante el día:</b> flexibilidad para comprar y vender', 'Muchos con <b>costos bajos</b>'] },
    R: { h: 'Revisa', items: ['La diversificación <b>depende de la cartera</b>', '<b>Liquidez y spread</b> varían entre ETF', '<b>Comisión del fondo</b> y posibles costos de corretaje'] },
    seq: [{ L: [0], R: [0], tilt: 0 }, { L: [1], R: [1], tilt: 0 }, { L: [2], R: [2], note: 1, endTilt: 0 }],
    note: '<b>Diversificar no elimina</b> las caídas del mercado.',
  }),
};

// ---------- s26 · Mismo formato, exposiciones distintas ----------
const CAMC = { az: 0, el: 8, dist: 24, tx: 0, ty: 2.4, tz: 0, shift: 0 };
const s26 = {
  build(ctx, t) {
    const E = ctx.sets.etf.S;
    const E0 = { mode: 1, k0: 0, k1: 0, k2: 0, k3: 0, l_c0: 0, l_c1: 0, l_c2: 0, l_c3: 0, l_port: 0, l_tk: 0, l_sell: 0, l_buy: 0, l_clock: 0, l_nav: 0, l_px: 0 };
    const { el, tt, qa } = open(ctx, t, {
      id: 's26', title: 'Mismo formato, exposiciones distintas', kick: Q[4], pal: 'mint', sets: ['etf'], curtain: '#ffffff',
      camFrom: { ...CAMC, dist: 30, az: -12, ...E0 },
      html: ccard({ h: 'El ETF es el vehículo', ic: 'basket', cc: '#2E9E7A', style: 'left:96px;top:850px;width:1240px', p: '<b>La cartera define</b> lo que estás comprando.' }) +
        ccard({ cls: 'enote', cc: '#2E9E7A', style: 'left:96px;top:870px;width:1240px', p: 'Revisa <b>la cartera y los costos</b>, no solo el nombre.' }),
    });
    const [c0, note] = qa('.card.cc');
    cam(ctx, 'etf', t + 0.3, CAMC, 2.8, 'inout');
    showCard(ctx, c0, t + 1.6);
    ctx.sfx(t + 1.0, 'whoosh');
    t = ctx.stop(Math.max(tt, t + 3.0));
    const pair = (a, b, look, camO) => {
      ctx.hide(c0, t, 0.4);
      cam(ctx, 'etf', t, camO, 1.6, 'inout');
      [a, b].forEach((k, j) => {
        setS(ctx, 'etf', t + 0.4 + j * 1.4, { ['k' + k]: 1 }, 1.0, 'out');
        setS(ctx, 'etf', t + 0.8 + j * 1.4, { ['l_c' + k]: 1 }, 0.5);
        ctx.sfx(t + 0.5 + j * 1.4, 'pop');
      });
      ctx.valu.set(t + 0.3, { lookX: look, lookY: 0.2, follow: 0 }, 0.5);
    };
    pair(0, 1, -0.5, { ...CAMC, az: 6, dist: 17, tx: -3.6 });
    t = ctx.stop(t + 3.4);
    pair(2, 3, -0.1, { ...CAMC, az: -6, dist: 17, tx: 3.6 });
    t = ctx.stop(t + 3.4);
    cam(ctx, 'etf', t, CAMC, 1.8, 'inout');
    showCard(ctx, note, t + 0.5);
    ctx.valu.set(t + 0.3, { lookX: 0, lookY: 0, follow: 1 }, 0.5);
    ctx.valu.act(t + 1.2, 'nod', 1.0);
    return ctx.stop(t + 2.6);
  },
};

// ---------- s27 · ¿Cómo distinguirlos al comprar? ----------
const s27 = {
  build(ctx, t) {
    const day = (etf) => {
      const W = 1500, y = 34;
      const wig = Array.from({ length: 31 }, (_, i) => { const x = 40 + (i * (W - 80)) / 30; const v = Math.sin(i * 0.9) * 10 + Math.sin(i * 2.3) * 6; return `${i ? 'L' : 'M'}${x.toFixed(0)} ${(y + v).toFixed(1)}`; }).join(' ');
      return `<svg class="day" viewBox="0 0 ${W} 72" width="${W}" height="72"><path class="dbase" d="M40 ${y} L ${W - 40} ${y}"/>` +
        (etf ? `<path class="dwig" d="${wig}"/>` + [5, 11, 17, 23, 29].map((i) => `<circle class="dpt" cx="${(40 + (i * (W - 80)) / 30).toFixed(0)}" cy="${(y + Math.sin(i * 0.9) * 10 + Math.sin(i * 2.3) * 6).toFixed(1)}" r="9"/>`).join('') : `<circle class="dend" cx="${W - 40}" cy="${y}" r="16"/>`) +
        `<text x="40" y="70">Apertura</text><text x="${W - 40}" y="70" text-anchor="end">Cierre</text></svg>`;
    };
    const lane = (cls, ic, h, steps, etf, cc, top) => `<div class="lane ${cls}" style="top:${top}px;--cc:${cc}"><div class="lh"><span class="ic">${icon(ic, 30, 2)}</span><b class="t-display">${h}</b></div><div class="lsteps">${steps.map((s, i) => (i ? `<span class="lar">${icon('arrow', 30, 2.6)}</span>` : '') + `<div class="ls">${s}</div>`).join('')}</div>${day(etf)}</div>`;
    const { el, tt, qa } = open(ctx, t, {
      id: 's27', title: '¿Cómo distinguirlos al comprar?', kick: 'ETF vs. fondo tradicional', pal: 'mint', ...galleryBg(3, { shift: 0, dist: 20 }),
      html: `<div class="card glass cc both" style="left:96px;top:262px;width:1600px;--cc:#2E9E7A"><p>${icon('check', 30, 2.4)} Ambos invierten en <b>una cartera</b> · en ambos el riesgo depende de <b>la cartera y la estrategia</b> · cambia <b>cómo compras</b></p></div>` +
        lane('l1', 'users', 'Fondo tradicional', ['Solicitas <b>compra o rescate</b>', 'Se procesa <b>con el fondo</b>', 'Precio: <b>valor al cierre</b> del día'], false, '#7B5CC4', 366) +
        lane('l2', 'basket', 'ETF', ['Envías una <b>orden a tu bróker</b>', 'Se ejecuta <b>en bolsa</b> si hay contraparte', '<b>Precio de mercado</b> durante el día'], true, '#2E9E7A', 614) +
        ccard({ cls: 'onel', cc: '#2E9E7A', style: 'left:96px;top:880px;width:1400px', p: '<b>En una frase:</b> un ETF es un fondo que <b>cotiza en bolsa</b>. Horarios y condiciones dependen de cada fondo.' }),
    });
    galleryDrift(ctx, t, 3, { shift: 0, dist: 20 });
    const both = el.querySelector('.both'), [L1, L2] = qa('.lane'), one = el.querySelector('.onel');
    showCard(ctx, both, t + 1.2);
    t = ctx.stop(Math.max(tt, t + 2.6));
    [L1, L2].forEach((L, k) => {
      ctx.show(L, t + 0.1, { x: -24, y: 0, d: 0.6 });
      const parts = [...L.querySelectorAll('.ls, .lar')];
      ctx.show(parts, t + 0.6, { x: -16, y: 0, st: 0.35, d: 0.5 });
      [0, 1, 2].forEach((i) => ctx.sfx(t + 0.6 + i * 0.7, 'tick'));
      const svg = L.querySelector('.day');
      ctx.show(svg, t + 2.3, { y: 0, d: 0.4 });
      if (k === 0) { const d = svg.querySelector('.dend'); ctx.M.fromTo(d, { attr: { r: 0 } }, { attr: { r: 16 }, duration: 0.7, ease: 'back.out(3)', immediateRender: false }, t + 3.1); ctx.sfx(t + 3.1, 'clink'); }
      else {
        const w = svg.querySelector('.dwig'), Lw = 1600; w.style.strokeDasharray = Lw;
        ctx.M.fromTo(w, { strokeDashoffset: Lw }, { strokeDashoffset: 0, duration: 1.8, ease: 'inout', immediateRender: false }, t + 2.5);
        ctx.M.fromTo([...svg.querySelectorAll('.dpt')], { attr: { r: 0 } }, { attr: { r: 9 }, duration: 0.4, stagger: 0.3, ease: 'back.out(3)', immediateRender: false }, t + 2.7);
        [0, 1, 2, 3, 4].forEach((i) => ctx.sfx(t + 2.7 + i * 0.3, 'tick'));
      }
      ctx.valu.set(t + 0.3, { lookX: -0.5, lookY: k ? -0.1 : 0.3, follow: 0 }, 0.5);
      t = ctx.stop(t + 4.2);
    });
    showCard(ctx, one, t + 0.1);
    ctx.valu.set(t + 0.2, { lookX: 0, lookY: 0, follow: 1 }, 0.5);
    ctx.valu.act(t + 0.9, 'nod', 1.0);
    return ctx.stop(t + 2.4);
  },
};

// ---------- s28 · portada: FIBRAS ----------
const s28 = { build: (ctx, t) => coverScene(ctx, t, 's28', 4) };

// ---------- s29 · Del inmueble al certificado ----------
const CAMB = { az: 0, el: 11, dist: 27, tx: -0.8, ty: 2.0, tz: 0, shift: 0 };
const F0 = { mode: 0, fid: 0, wall: 0, bld: 0, rent: 0, cbfi: 0, pay: 0, you: 1, px: 0, hotel: 0, h0: 0, h1: 0, h2: 0, h3: 0, whole: 0, solo: 0, split: 0, share: 0, trust: 0, l_fid: 0, l_b0: 0, l_b1: 0, l_b2: 0, l_b3: 0, l_rent: 0, l_you: 0, l_cbfi: 0, l_dist: 0, l_px: 0, l_whole: 0, l_solo: 0, l_crowd: 0, l_trust: 0 };
const s29 = {
  build(ctx, t) {
    const F = ctx.sets.fibra.S;
    const { el, tt, qa } = open(ctx, t, {
      id: 's29', title: 'Del inmueble al certificado', kick: `${Q[0]} · ${Q[1]}`, pal: 'sand', sets: ['fibra'], curtain: '#ffffff',
      camFrom: { ...CAMB, dist: 20, az: 14, tx: 1.6, ...F0 },
      html: ccard({ h: 'FIBRA · un fideicomiso', ic: 'shield', cc: '#C9A227', style: 'left:96px;top:830px;width:1240px', p: 'Separa <b>la operación del inmueble</b> de <b>tu participación</b>.' }) +
        ccard({ h: 'Lo que posee', ic: 'home', cc: '#C9A227', style: 'left:96px;top:850px;width:1240px', p: '<b>Naves industriales, oficinas y locales comerciales.</b>' }) +
        ccard({ h: 'Lo que hace', ic: 'key', cc: '#C9A227', style: 'left:96px;top:830px;width:1240px', p: '<b>Arrienda, opera y mantiene</b> los inmuebles y gestiona su financiamiento. Las rentas entran al fideicomiso.' }) +
        ccard({ h: 'Lo que tú compras: un CBFI', ic: 'doc', cc: '#C9A227', style: 'left:96px;top:830px;width:1240px', p: 'Certificado de participación en el fideicomiso, que <b>se negocia en bolsa</b>.' }) +
        `<div class="card glass cc earn" style="left:96px;top:770px;width:1240px;--cc:#C9A227"><div class="hd"><span class="ic">${icon('coins', 34, 1.8)}</span><h4>Ganas de dos formas</h4></div><div class="two"><div><b>1</b><span><strong>Distribuciones:</strong> por ley, al menos el 95 % del resultado fiscal.</span></div><div><b>2</b><span><strong>Cambio de precio</strong> del certificado al venderlo. Ambos pueden variar.</span></div></div></div>`,
    });
    const cs = qa('.card.cc'), F_ = ctx.sets.fibra.S;
    cam(ctx, 'fibra', t + 0.3, { ...CAMB, dist: 20, tx: 3.0, ty: 2.2 }, 2.6, 'inout');
    setS(ctx, 'fibra', t + 0.8, { fid: 1 }, 1.0, 'out');
    setS(ctx, 'fibra', t + 1.6, { wall: 1 }, 1.0);
    setS(ctx, 'fibra', t + 1.8, { l_fid: 1, l_you: 1 }, 0.5);
    ctx.sfx(t + 0.9, 'boing'); ctx.sfx(t + 1.7, 'chime');
    showCard(ctx, cs[0], t + 1.6);
    t = ctx.stop(Math.max(tt, t + 3.2));
    // clic 1: los inmuebles
    ctx.hide(cs[0], t, 0.4);
    setS(ctx, 'fibra', t, { l_fid: 0, l_you: 0 }, 0.3);
    cam(ctx, 'fibra', t, { ...CAMB, az: 10, dist: 19, tx: -5.0, ty: 1.8 }, 1.8, 'inout');
    ctx.M.to(F, { bld: 1, duration: 1.6, ease: 'none' }, t + 0.4);
    [0, 1, 2].forEach((i) => { setS(ctx, 'fibra', t + 1.0 + i * 0.4, { ['l_b' + i]: 1 }, 0.4); ctx.sfx(t + 0.5 + i * 0.32, 'pop'); });
    showCard(ctx, cs[1], t + 1.0);
    ctx.valu.set(t + 0.3, { lookX: -0.6, lookY: 0.3, follow: 0 }, 0.5);
    t = ctx.stop(t + 3.4);
    // clic 2: arrienda, opera, mantiene → rentas al fideicomiso
    ctx.hide(cs[1], t, 0.4);
    setS(ctx, 'fibra', t, { l_b0: 0, l_b1: 0, l_b2: 0 }, 0.3);
    cam(ctx, 'fibra', t, { ...CAMB, az: 4, dist: 22, tx: -2.6, ty: 2.0 }, 1.8, 'inout');
    setS(ctx, 'fibra', t + 0.4, { rent: 1, l_rent: 1, l_fid: 1 }, 0.5);
    [0, 1, 2, 3].forEach((i) => ctx.sfx(t + 0.9 + i * 0.55, 'clink'));
    showCard(ctx, cs[2], t + 1.0);
    t = ctx.stop(t + 3.6);
    // clic 3: el CBFI llega a ti
    ctx.hide(cs[2], t, 0.4);
    setS(ctx, 'fibra', t, { l_rent: 0, l_fid: 0 }, 0.3);
    cam(ctx, 'fibra', t, { ...CAMB, az: -10, dist: 19, tx: 3.8, ty: 2.2 }, 1.8, 'inout');
    setS(ctx, 'fibra', t + 0.3, { l_you: 1 }, 0.4);
    setS(ctx, 'fibra', t + 0.4, { cbfi: 1 }, 1.8, 'inout');
    setS(ctx, 'fibra', t + 2.0, { l_cbfi: 1 }, 0.5);
    ctx.sfx(t + 0.5, 'whoosh'); ctx.sfx(t + 2.2, 'chime');
    showCard(ctx, cs[3], t + 1.2);
    ctx.valu.set(t + 0.3, { lookX: 0.2, lookY: 0.2 }, 0.5);
    t = ctx.stop(t + 3.6);
    // clic 4: dos formas de ganar
    ctx.hide(cs[3], t, 0.4);
    setS(ctx, 'fibra', t, { l_cbfi: 0 }, 0.3);
    cam(ctx, 'fibra', t, { ...CAMB, az: -6, dist: 21, tx: 3.2, ty: 2.4 }, 1.6, 'inout');
    setS(ctx, 'fibra', t + 0.4, { pay: 1, l_dist: 1 }, 0.5);
    [0, 1, 2].forEach((i) => ctx.sfx(t + 0.9 + i * 0.5, 'clink'));
    setS(ctx, 'fibra', t + 2.2, { l_px: 1 }, 0.4);
    ctx.M.fromTo(F_, { px: 0 }, { px: 0.9, duration: 1.2, ease: 'inout', immediateRender: false }, t + 2.4);
    ctx.M.to(F_, { px: -0.6, duration: 1.4, ease: 'inout' }, t + 3.8);
    showCard(ctx, cs[4], t + 1.0);
    ctx.show([...cs[4].querySelectorAll('.two > div')], t + 1.4, { y: 16, st: 0.9 });
    ctx.valu.set(t + 0.3, { lookX: 0, lookY: 0, follow: 1 }, 0.5);
    ctx.valu.act(t + 2.6, 'nod', 1.0); ctx.valu.set(t + 4.0, { brow: 0.4 }, 0.3); ctx.valu.set(t + 5.2, { brow: 0 }, 0.3);
    return ctx.stop(t + 5.6);
  },
};

// ---------- s30 · El problema que buscaban resolver ----------
const CAMS = { az: 0, el: 9, dist: 23, tx: 1.6, ty: 2.8, tz: 0, shift: 0 };
const s30 = {
  build(ctx, t) {
    const F = ctx.sets.fibra.S;
    const { el, tt, qa } = open(ctx, t, {
      id: 's30', title: 'El problema que buscaban resolver', kick: Q[2], pal: 'sand', sets: ['fibra'], curtain: '#ffffff',
      camFrom: { ...CAMS, dist: 30, az: -14, ...F0, mode: 1 },
      html: ccard({ h: 'El problema', ic: 'home', cc: '#C9A227', style: 'left:96px;top:840px;width:1240px', p: 'Participar en bienes raíces <b>sin comprar un inmueble completo</b>.' }) +
        ccard({ h: 'Antes: inversión directa', ic: 'key', cc: '#E0457E', style: 'left:96px;top:830px;width:1240px', p: 'Capital para <b>todo el inmueble</b>, y tú te encargas del <b>arrendamiento y el mantenimiento</b>.' }) +
        ccard({ h: 'Con el vehículo bursátil', ic: 'users', cc: '#C9A227', style: 'left:96px;top:830px;width:1240px', p: 'La administración se concentra en el <b>fideicomiso</b> y la participación se divide en <b>certificados</b>.' }) +
        `<div class="card glass cc ytl" style="left:96px;top:760px;width:1240px;--cc:#C9A227"><div class="yrow"><div class="yy"><b class="t-display">1960</b><span>EE. UU. · nacen los <strong>REITs</strong></span></div><span class="yline"></span><div class="yy"><b class="t-display">2011</b><span>México · primera FIBRA: <strong>FUNO</strong></span></div></div><p>El inmueble sigue siendo real: <b>cambia la forma de participar</b>.</p></div>`,
    });
    const cs = qa('.card.cc');
    cam(ctx, 'fibra', t + 0.3, CAMS, 2.8, 'inout');
    ctx.M.to(F, { whole: 1, duration: 1.6, ease: 'none' }, t + 0.6);
    setS(ctx, 'fibra', t + 2.0, { l_whole: 1 }, 0.5);
    ctx.sfx(t + 0.8, 'thump');
    showCard(ctx, cs[0], t + 1.6);
    t = ctx.stop(Math.max(tt, t + 3.2));
    // clic 1: antes
    ctx.hide(cs[0], t, 0.4);
    cam(ctx, 'fibra', t, { ...CAMS, az: -10, dist: 18, tx: 1.8 }, 1.6, 'inout');
    setS(ctx, 'fibra', t + 0.3, { solo: 1 }, 0.9, 'out');
    setS(ctx, 'fibra', t + 1.0, { l_solo: 1 }, 0.5);
    ctx.sfx(t + 0.4, 'boing');
    showCard(ctx, cs[1], t + 1.0);
    ctx.valu.set(t + 0.3, { lookX: -0.4, lookY: 0.3, follow: 0, brow: 0.5 }, 0.5);
    t = ctx.stop(t + 3.2);
    // clic 2: se divide en certificados
    ctx.hide(cs[1], t, 0.4);
    setS(ctx, 'fibra', t, { l_solo: 0, l_whole: 0 }, 0.3);
    cam(ctx, 'fibra', t, { ...CAMS, az: -6, dist: 27, tx: 2.2, ty: 3.0, el: 12 }, 1.8, 'inout');
    setS(ctx, 'fibra', t + 0.2, { trust: 1 }, 0.9);
    setS(ctx, 'fibra', t + 0.8, { l_trust: 1 }, 0.5);
    setS(ctx, 'fibra', t + 0.6, { split: 1 }, 1.6, 'inout');
    ctx.M.to(F, { share: 1, duration: 2.4, ease: 'none' }, t + 1.8);
    setS(ctx, 'fibra', t + 3.2, { l_crowd: 1 }, 0.5);
    ctx.sfx(t + 0.7, 'whoosh'); [0, 1, 2, 3].forEach((i) => ctx.sfx(t + 2.0 + i * 0.4, 'pop'));
    showCard(ctx, cs[2], t + 1.2);
    ctx.valu.set(t + 0.3, { lookX: 0, brow: 0 }, 0.5);
    t = ctx.stop(t + 4.8);
    // clic 3: 1960 REITs · 2011 FUNO
    ctx.hide(cs[2], t, 0.4);
    setS(ctx, 'fibra', t, { l_crowd: 0 }, 0.3);
    cam(ctx, 'fibra', t, { ...CAMS, dist: 26, ty: 3.6 }, 1.6, 'inout');
    showCard(ctx, cs[3], t + 0.3);
    ctx.show([...cs[3].querySelectorAll('.yy')], t + 0.7, { y: 16, st: 0.8 });
    ctx.M.fromTo(cs[3].querySelector('.yline'), { scaleX: 0 }, { scaleX: 1, duration: 0.8, ease: 'inout', immediateRender: false }, t + 1.0);
    ctx.sfx(t + 0.7, 'tick'); ctx.sfx(t + 1.5, 'chime');
    ctx.valu.set(t + 0.3, { follow: 1, lookX: 0, lookY: 0 }, 0.5);
    ctx.valu.act(t + 2.0, 'nod', 1.0);
    return ctx.stop(t + 3.4);
  },
};

// ---------- s31 · FIBRAS: acceso con riesgos ----------
const s31 = {
  build: (ctx, t) => balanceScene(ctx, t, {
    id: 's31', title: 'FIBRAS: acceso con riesgos', kick: Q[3], item: 4, pal: 'sand', center: 'La facilidad de participar <b>no elimina los riesgos</b> del negocio',
    L: { h: 'Lo que facilitan', items: ['<b>Menos capital</b> que un inmueble completo', '<b>Administración</b> profesional', 'Posibles <b>distribuciones</b> y venta en bolsa'] },
    R: { h: 'Lo que arriesgas', items: ['<span class="mot">Inmueble →</span> locales vacíos, impagos, gastos', '<span class="mot">Financiero →</span> deuda y tasas', '<span class="mot">Mercado →</span> precio y liquidez del certificado'] },
    seq: [{ L: [0, 1, 2], tilt: -0.6 }, { R: [0, 1, 2] }, { note: 1, endTilt: 0.15 }],
    note: 'Puedes recibir distribuciones <b>y aun así perder</b> por una caída del precio.',
  }),
};

// ---------- s32 · ¿Qué negocio hay detrás? ----------
const CAMX = { az: 4, el: 13, dist: 22, tx: -3.2, ty: 1.6, tz: 0, shift: -330 };
const s32 = {
  build(ctx, t) {
    const F = ctx.sets.fibra.S;
    const row = (n, d, c) => `<div class="irow" style="--cc:${c}"><i></i><div><b class="t-display">${n}</b><span>${d}</span></div></div>`;
    const { el, tt, qa } = open(ctx, t, {
      id: 's32', title: '¿Qué negocio hay detrás?', kick: Q[4], pal: 'sand', sets: ['fibra'], curtain: '#ffffff',
      camFrom: { ...CAMX, dist: 30, az: 18, ...F0, bld: 1, hotel: 1, fid: 0, you: 0 },
      html: ccard({ h: 'El nombre no basta', ic: 'search', cc: '#C9A227', style: 'left:1180px;top:270px;width:640px', p: 'Revisa su <b>portafolio de inmuebles</b>.' }) +
        `<div class="ilist fl" style="left:1180px;top:270px;width:640px">${row('FUNO', 'Diversificada: distintos segmentos', '#C9A227')}${row('Fibra Prologis', 'Industrial y logística', '#1A84C4')}${row('FibraHotel', 'Hoteles: operación o arrendamiento', '#8E3F3F')}${row('REITs · EE. UU.', 'La figura que inspiró a las FIBRAS', '#2E8B57')}</div>` +
        ccard({ cls: 'fnote2', cc: '#C9A227', style: 'left:1180px;top:700px;width:560px', p: '<b>El sector cambia</b> los motores de ingreso y los riesgos.' }),
    });
    const [c0, note] = [el.querySelector('.card.cc:not(.fnote2)'), el.querySelector('.fnote2')], rows = qa('.fl .irow');
    cam(ctx, 'fibra', t + 0.3, CAMX, 2.8, 'inout');
    [0, 1, 2, 3].forEach((i) => setS(ctx, 'fibra', t + 1.4 + i * 0.25, { ['l_b' + i]: 1 }, 0.4));
    showCard(ctx, c0, t + 1.4);
    t = ctx.stop(Math.max(tt, t + 3.0));
    // clic 1: FUNO (todo) → Fibra Prologis (naves)
    ctx.hide(c0, t, 0.4);
    ctx.show(rows[0], t + 0.3, { x: 20, y: 0 });
    setS(ctx, 'fibra', t + 0.4, { h0: 1, h1: 1, h2: 1, h3: 1 }, 0.6);
    ctx.sfx(t + 0.4, 'chime');
    ctx.show(rows[1], t + 2.4, { x: 20, y: 0 });
    ctx.M.to(rows[0], { opacity: 0.5, duration: 0.3 }, t + 2.4);
    setS(ctx, 'fibra', t + 2.4, { h1: 0, h2: 0, h3: 0, l_b1: 0, l_b2: 0, l_b3: 0 }, 0.5);
    cam(ctx, 'fibra', t + 2.3, { ...CAMX, az: 14, dist: 19, tx: -6.4 }, 1.6, 'inout');
    ctx.sfx(t + 2.5, 'tick');
    ctx.valu.set(t + 0.3, { lookX: -0.6, lookY: 0.3, follow: 0 }, 0.5);
    t = ctx.stop(t + 4.4);
    // clic 2: FibraHotel
    ctx.M.to(rows[1], { opacity: 0.5, duration: 0.3 }, t);
    ctx.show(rows[2], t + 0.2, { x: 20, y: 0 });
    setS(ctx, 'fibra', t + 0.2, { h0: 0, h3: 1, l_b0: 0, l_b3: 1 }, 0.5);
    cam(ctx, 'fibra', t, { ...CAMX, az: -4, dist: 19, tx: -3.0, ty: 1.4 }, 1.6, 'inout');
    ctx.sfx(t + 0.3, 'tick');
    t = ctx.stop(t + 2.6);
    // clic 3: REITs + idea
    ctx.M.to(rows[2], { opacity: 0.5, duration: 0.3 }, t);
    ctx.show(rows[3], t + 0.2, { x: 20, y: 0 });
    setS(ctx, 'fibra', t + 0.2, { h3: 0, l_b0: 1, l_b1: 1, l_b2: 1, l_b3: 1 }, 0.5);
    cam(ctx, 'fibra', t, CAMX, 1.6, 'inout');
    ctx.M.to(rows, { opacity: 1, duration: 0.4 }, t + 1.4);
    showCard(ctx, note, t + 1.4);
    ctx.valu.set(t + 0.3, { lookX: 0, lookY: 0, follow: 1 }, 0.5);
    ctx.valu.act(t + 2.0, 'nod', 1.0);
    return ctx.stop(t + 3.4);
  },
};

export default { s22, s23, s24, s25, s26, s27, s28, s29, s30, s31, s32 };
