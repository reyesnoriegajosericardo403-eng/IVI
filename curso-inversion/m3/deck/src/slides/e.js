// Bloque E: Forex, criptomonedas, síntesis y cierre.
import { ml, icon } from '../ui.js';
import { PAL, useSets, cam, setS, titleHTML, showTitle, ccard, showCard, valuAt, open, coverScene, historyScene, balanceScene, camPed, Q } from './common.js';
import { levelHTML } from '../world/gallery.js';
import { NAMES, LEVELS, RISK } from '../world/props.js';
import { REFERENCES } from '../content.js';

// ---------- s42 · portada: Forex ----------
const s42 = { build: (ctx, t) => coverScene(ctx, t, 's42', 7) };

// ---------- s43 · Forex: una moneda por otra ----------
const CBX = { az: 0, el: 7, dist: 22, tx: 0, ty: 3.4, tz: 0, shift: 0 };
const s43 = {
  build(ctx, t) {
    const B = ctx.sets.balance.S;
    const { el, tt, qa } = open(ctx, t, {
      id: 's43', title: 'Forex: una moneda por otra', kick: `${Q[0]} · ${Q[1]}`, pal: 'ember', sets: ['balance'], curtain: '#ffffff',
      camFrom: { ...CBX, dist: 30, az: -14, wl: 0, wr: 0, tilt: 0, item: 7, emb: 0, fx: 1, eur: 0, usd: 0, glowL: 0, glowR: 0, l_base: 0, l_quote: 0, l_price: 0 },
      html: `<div class="pair" style="left:96px;top:270px"><b class="pe">EUR</b><i>/</i><b class="pu">USD</b><small>siempre en pares</small></div>` +
        ccard({ h: 'Forex', ic: 'swap', cc: '#E8632F', style: 'left:96px;top:840px;width:1240px', p: 'El intercambio de <b>una moneda por otra</b>. Se cotiza en <b>pares</b>.' }) +
        ccard({ h: 'Moneda base: EUR', ic: 'coins', cc: '#2F8FD8', style: 'left:96px;top:840px;width:1240px', p: 'La <b>primera</b> del par: lo que compras o vendes.' }) +
        ccard({ h: 'Moneda cotizada: USD', ic: 'coins', cc: '#2E8B57', style: 'left:96px;top:840px;width:1240px', p: 'La <b>segunda</b> del par: con lo que pagas.' }) +
        ccard({ h: 'EUR/USD = 1.08', ic: 'tag', cc: '#E8632F', style: 'left:96px;top:840px;width:1240px', p: 'Necesitas <b>1.08 dólares</b> para comprar <b>1 euro</b>.' }),
    });
    const cs = qa('.card.cc'), pair = el.querySelector('.pair');
    cam(ctx, 'balance', t + 0.3, CBX, 2.6, 'inout');
    ctx.show(pair, t + 1.0, { y: 20 });
    showCard(ctx, cs[0], t + 1.6);
    t = ctx.stop(Math.max(tt, t + 3.0));
    // clic 1: base
    ctx.hide(cs[0], t, 0.4);
    cam(ctx, 'balance', t, { ...CBX, az: 8, tx: -2.0, dist: 18 }, 1.6, 'inout');
    setS(ctx, 'balance', t + 0.3, { eur: 1 }, 1.0, 'out');
    setS(ctx, 'balance', t + 0.8, { tilt: -0.7, glowL: 1 }, 1.4, 'elastic.out(1,0.5)');
    setS(ctx, 'balance', t + 1.0, { l_base: 1 }, 0.5);
    ctx.M.to(pair.querySelector('.pe'), { scale: 1.15, duration: 0.5, ease: 'back.out(2)' }, t + 0.6);
    ctx.sfx(t + 0.9, 'thump');
    showCard(ctx, cs[1], t + 1.0);
    ctx.valu.set(t + 0.3, { lookX: -0.5, lookY: 0.2, follow: 0 }, 0.5);
    t = ctx.stop(t + 2.8);
    // clic 2: cotizada
    ctx.hide(cs[1], t, 0.4);
    ctx.M.to(pair.querySelector('.pe'), { scale: 1, duration: 0.4 }, t);
    cam(ctx, 'balance', t, { ...CBX, az: -8, tx: 2.0, dist: 18 }, 1.6, 'inout');
    setS(ctx, 'balance', t + 0.3, { usd: 1 }, 1.2, 'out');
    setS(ctx, 'balance', t + 1.0, { tilt: 0, glowL: 0, glowR: 1 }, 1.6, 'elastic.out(1,0.5)');
    setS(ctx, 'balance', t + 1.0, { l_quote: 1 }, 0.5);
    ctx.M.to(pair.querySelector('.pu'), { scale: 1.15, duration: 0.5, ease: 'back.out(2)' }, t + 0.6);
    ctx.sfx(t + 0.9, 'clink'); ctx.sfx(t + 1.4, 'clink');
    showCard(ctx, cs[2], t + 1.0);
    ctx.valu.set(t + 0.3, { lookX: 0.1 }, 0.5);
    t = ctx.stop(t + 2.8);
    // clic 3: el precio
    ctx.hide(cs[2], t, 0.4);
    ctx.M.to(pair.querySelector('.pu'), { scale: 1, duration: 0.4 }, t);
    cam(ctx, 'balance', t, CBX, 1.6, 'inout');
    setS(ctx, 'balance', t + 0.2, { glowR: 0 }, 0.6);
    ctx.sfx(t + 0.6, 'chime');
    showCard(ctx, cs[3], t + 0.8);
    ctx.valu.set(t + 0.3, { lookX: 0, lookY: 0, follow: 1 }, 0.5);
    ctx.valu.act(t + 1.6, 'nod', 1.0);
    return ctx.stop(t + 3.0);
  },
};

// ---------- s44 · Historia del Forex ----------
const s44 = {
  build: (ctx, t) => historyScene(ctx, t, {
    id: 's44', title: 'Historia del Forex', kick: Q[2], story: 'fx',
    intro: { h: 'De lo fijo a lo flotante', p: 'De tipos de cambio fijos a un <b>mercado global</b>.' },
    cards: [
      { h: '1944 · Bretton Woods', p: 'Las monedas se fijan al dólar y el dólar al oro: <b>paridades fijas</b>.' },
      { h: '1971 · fin del dólar-oro', p: 'Se rompe la <b>convertibilidad</b> del dólar en oro.' },
      { h: '1973 · tipos flotantes', p: 'Los tipos de cambio <b>flotan</b>: el mercado se vuelve más flexible.' },
      { h: 'Hoy · mercado global', p: 'Opera de forma <b>continua</b> entre semana, en todo el mundo.' },
    ],
    close: 'El Forex moderno surge cuando las monedas <b>dejan de estar fijas</b> al dólar y al oro.',
  }),
};

// ---------- s45 · Ventajas y riesgos del Forex ----------
const s45 = {
  build: (ctx, t) => balanceScene(ctx, t, {
    id: 's45', title: 'Ventajas y riesgos del Forex', kick: Q[3], item: 7, pal: 'ember', center: 'Qué te ofrece y <b>qué debes vigilar</b>',
    L: { h: 'Ventajas', items: ['<b>Liquidez</b> muy alta', 'Opera <b>24 horas</b> entre semana', 'Sirve para <b>cubrirse</b> del tipo de cambio'] },
    R: { h: 'Riesgos', items: ['<b>Volatilidad</b>', '<b>Apalancamiento:</b> multiplica ganancias y pérdidas', '<b>Costos y spreads</b>'] },
    seq: [{ L: [0, 1, 2] }, { R: [0, 1, 2], note: 1, endTilt: 0.2 }],
    note: 'Puede ser útil, pero <b>exige entender el riesgo</b> antes de operar.',
  }),
};

// ---------- s46 · Forex en la práctica ----------
const CAMT = { az: 0, el: 11, dist: 27, tx: 0, ty: 2.0, tz: 0, shift: 0 };
const s46 = {
  build(ctx, t) {
    const T0 = { mx: 0, need: 0, conv: 0, hedge: 0, pay: 0, sail: 0, l_mx: 0, l_need: 0, l_conv: 0, l_fx: 0, l_ex: 0, l_ship: 0 };
    const { el, tt, qa } = open(ctx, t, {
      id: 's46', title: 'Forex en la práctica', kick: `${Q[4]} · Una importación desde México`, pal: 'ember', sets: ['port'], curtain: '#ffffff',
      camFrom: { ...CAMT, dist: 34, az: 12, ...T0 },
      html: ccard({ h: 'Una importación', ic: 'flag', cc: '#E8632F', style: 'left:96px;top:850px;width:1240px', p: 'Una empresa en México compra mercancía en el extranjero.' }) +
        ccard({ h: '1 · Debe pagar en dólares', ic: 'alert', cc: '#E8632F', style: 'left:96px;top:850px;width:1240px', p: 'Su proveedor cobra en <b>USD</b>; ella tiene <b>pesos</b>.' }) +
        ccard({ h: '2 · Convierte pesos a dólares', ic: 'swap', cc: '#E8632F', style: 'left:96px;top:850px;width:1240px', p: 'Cambia <b>MXN por USD</b> en un banco o casa de cambio.' }) +
        ccard({ h: '3 · Fija o cubre el tipo de cambio', ic: 'lock', cc: '#2E8B57', style: 'left:96px;top:850px;width:1240px', p: 'Para no llevarse sorpresas: <b>reduce la incertidumbre</b>.' }) +
        ccard({ h: '4 · Paga y la mercancía zarpa', ic: 'check', cc: '#2E8B57', style: 'left:96px;top:820px;width:1240px', p: 'Cumple su compromiso. El Forex también sirve para <b>pagos y planeación internacional</b>, no solo para trading.' }),
    });
    const cs = qa('.card.cc');
    cam(ctx, 'port', t + 0.3, CAMT, 2.8, 'inout');
    setS(ctx, 'port', t + 0.6, { mx: 1 }, 1.6, 'none');
    setS(ctx, 'port', t + 1.8, { l_mx: 1, l_ex: 1 }, 0.5);
    ctx.sfx(t + 0.7, 'boing');
    showCard(ctx, cs[0], t + 1.6);
    t = ctx.stop(Math.max(tt, t + 3.2));
    // clic 1: necesita dólares
    ctx.hide(cs[0], t, 0.4);
    setS(ctx, 'port', t, { l_ex: 0 }, 0.3);
    cam(ctx, 'port', t, { ...CAMT, az: 10, dist: 17, tx: -5.6, ty: 2.0 }, 1.6, 'inout');
    setS(ctx, 'port', t + 0.6, { l_need: 1 }, 0.5);
    ctx.sfx(t + 0.7, 'alarm');
    showCard(ctx, cs[1], t + 0.8);
    ctx.valu.set(t + 0.3, { lookX: -0.6, lookY: 0.3, follow: 0, brow: 0.4 }, 0.5);
    t = ctx.stop(t + 2.6);
    // clic 2: conversión
    ctx.hide(cs[1], t, 0.4);
    setS(ctx, 'port', t, { l_need: 0, l_mx: 0 }, 0.3);
    cam(ctx, 'port', t, { ...CAMT, az: 4, dist: 19, tx: -2.4, ty: 2.2 }, 1.6, 'inout');
    setS(ctx, 'port', t + 0.4, { conv: 1, l_conv: 1, l_fx: 1 }, 0.5);
    [0, 1, 2].forEach((i) => ctx.sfx(t + 0.9 + i * 0.6, 'clink'));
    showCard(ctx, cs[2], t + 0.8);
    ctx.valu.set(t + 0.3, { brow: 0, lookX: -0.3 }, 0.5);
    t = ctx.stop(t + 3.0);
    // clic 3: cobertura
    ctx.hide(cs[2], t, 0.4);
    setS(ctx, 'port', t, { l_conv: 0 }, 0.3);
    cam(ctx, 'port', t, { ...CAMT, az: 0, dist: 15, tx: 0, ty: 2.6 }, 1.6, 'inout');
    setS(ctx, 'port', t + 0.6, { hedge: 1 }, 0.7, 'out');
    ctx.sfx(t + 0.7, 'chime');
    showCard(ctx, cs[3], t + 0.8);
    ctx.valu.act(t + 1.4, 'nod', 1.0);
    t = ctx.stop(t + 2.8);
    // clic 4: paga y zarpa
    ctx.hide(cs[3], t, 0.4);
    setS(ctx, 'port', t, { l_fx: 0 }, 0.3);
    cam(ctx, 'port', t, { ...CAMT, az: -6, dist: 22, tx: 3.2, ty: 2.2 }, 1.6, 'inout');
    setS(ctx, 'port', t + 0.3, { conv: 0 }, 0.01);
    setS(ctx, 'port', t + 0.3, { pay: 1 }, 1.6, 'none');
    setS(ctx, 'port', t + 1.8, { l_ex: 1 }, 0.4);
    cam(ctx, 'port', t + 2.2, { ...CAMT, az: 0, dist: 28, tx: 0, ty: 1.6, el: 14 }, 2.6, 'inout');
    setS(ctx, 'port', t + 2.4, { sail: 1, l_ship: 1, l_ex: 0 }, 3.4, 'inout');
    ctx.sfx(t + 0.5, 'clink'); ctx.sfx(t + 2.4, 'whoosh');
    showCard(ctx, cs[4], t + 1.2);
    ctx.valu.set(t + 0.3, { follow: 1, lookX: 0, lookY: 0 }, 0.5);
    ctx.valu.act(t + 3.4, 'cheer', 1.2);
    return ctx.stop(t + 5.6);
  },
};

// ---------- s47 · portada: criptomonedas ----------
const s47 = { build: (ctx, t) => coverScene(ctx, t, 's47', 8) };

// ---------- s48 · ¿Qué son las criptomonedas? ----------
const CAMK = { az: 0, el: 9, dist: 24, tx: 0, ty: 2.8, tz: 0, shift: 0 };
const K0 = { blocks: 0, txn: 0, link: 0, tamper: 0, net: 0, bank: 1, bankOn: 0, u0: 0, u1: 0, u2: 0, dim: 0, l_chain: 0, l_tx: 0, l_tamper: 0, l_net: 0, l_bank: 0, l_u0: 0, l_u1: 0, l_u2: 0 };
const s48 = {
  build(ctx, t) {
    const K = ctx.sets.chain.S;
    const { el, tt, qa } = open(ctx, t, {
      id: 's48', title: '¿Qué son las criptomonedas?', kick: `${Q[0]} · ${Q[1]}`, pal: 'crypto', sets: ['chain'], curtain: '#0e1024',
      camFrom: { ...CAMK, dist: 32, az: 16, ...K0 },
      html: ccard({ dark: 1, h: 'Activos digitales', ic: 'link', cc: '#6f7dff', style: 'left:96px;top:850px;width:1240px', p: 'Usan la tecnología <b>blockchain</b> para registrar y validar transacciones.' }) +
        ccard({ dark: 1, h: 'Bloques encadenados', ic: 'link', cc: '#6f7dff', style: 'left:96px;top:850px;width:1240px', p: 'Cada transacción entra a un bloque; <b>cambiar uno rompería toda la cadena</b>.' }) +
        ccard({ dark: 1, h: 'Sin intermediario central', ic: 'users', cc: '#6f7dff', style: 'left:96px;top:850px;width:1240px', p: 'No hay un banco en medio: <b>muchas computadoras de la red</b> validan juntas.' }) +
        `<div class="card glass-dark cc props3" style="left:96px;top:820px;width:1240px;--cc:#6f7dff"><div class="hd"><span class="ic">${icon('shield', 34, 1.8)}</span><h4>Por diseño buscan ser…</h4></div><div class="chips"><span class="chip">${icon('lock', 22)} Seguras</span><span class="chip">${icon('users', 22)} Descentralizadas</span><span class="chip">${icon('eye', 22)} Transparentes</span></div></div>`,
    });
    const cs = qa('.card.cc');
    cam(ctx, 'chain', t + 0.3, CAMK, 2.8, 'inout');
    ctx.M.to(K, { blocks: 1, duration: 1.6, ease: 'none' }, t + 0.6);
    setS(ctx, 'chain', t + 1.6, { link: 1 }, 1.0);
    setS(ctx, 'chain', t + 2.0, { l_chain: 1 }, 0.5);
    [0, 1, 2, 3, 4].forEach((i) => ctx.sfx(t + 0.7 + i * 0.18, 'pop'));
    showCard(ctx, cs[0], t + 1.6);
    t = ctx.stop(Math.max(tt, t + 3.2));
    // clic 1: transacción y alteración
    ctx.hide(cs[0], t, 0.4);
    setS(ctx, 'chain', t, { l_chain: 0 }, 0.3);
    cam(ctx, 'chain', t, { ...CAMK, az: -10, dist: 17, tx: 3.6 }, 1.6, 'inout');
    setS(ctx, 'chain', t + 0.4, { l_tx: 1 }, 0.4);
    setS(ctx, 'chain', t + 0.4, { txn: 1 }, 1.6, 'none');
    ctx.sfx(t + 0.6, 'whoosh'); ctx.sfx(t + 1.8, 'clink');
    setS(ctx, 'chain', t + 2.2, { l_tx: 0 }, 0.3);
    cam(ctx, 'chain', t + 2.2, { ...CAMK, az: 8, dist: 19, tx: -1.8 }, 1.4, 'inout');
    setS(ctx, 'chain', t + 3.0, { tamper: 1 }, 0.8, 'out');
    setS(ctx, 'chain', t + 3.2, { l_tamper: 1 }, 0.4);
    ctx.sfx(t + 3.0, 'crash');
    showCard(ctx, cs[1], t + 0.8);
    ctx.valu.set(t + 0.3, { lookX: -0.4, lookY: 0.3, follow: 0 }, 0.5); ctx.valu.set(t + 3.0, { brow: 0.6 }, 0.3);
    t = ctx.stop(t + 4.6);
    // clic 2: la red valida, sin banco
    ctx.hide(cs[1], t, 0.4);
    setS(ctx, 'chain', t, { tamper: 0, l_tamper: 0 }, 0.6);
    cam(ctx, 'chain', t, { ...CAMK, dist: 27, ty: 3.6, el: 16 }, 1.8, 'inout');
    setS(ctx, 'chain', t + 0.4, { bankOn: 1 }, 0.8, 'out');
    setS(ctx, 'chain', t + 0.8, { l_bank: 1 }, 0.4);
    setS(ctx, 'chain', t + 1.4, { bank: 0 }, 1.4, 'inout');
    ctx.M.to(K, { net: 1, duration: 1.6, ease: 'none' }, t + 1.8);
    setS(ctx, 'chain', t + 2.8, { l_net: 1, l_bank: 0 }, 0.5);
    ctx.sfx(t + 1.5, 'thump'); [0, 1, 2, 3].forEach((i) => ctx.sfx(t + 2.0 + i * 0.3, 'tick'));
    showCard(ctx, cs[2], t + 1.0);
    ctx.valu.set(t + 0.3, { brow: 0, lookX: 0, lookY: 0.2 }, 0.5);
    t = ctx.stop(t + 4.4);
    // clic 3: seguras, descentralizadas, transparentes
    ctx.hide(cs[2], t, 0.4);
    setS(ctx, 'chain', t, { l_net: 0, bankOn: 0 }, 0.4);
    cam(ctx, 'chain', t, CAMK, 1.6, 'inout');
    setS(ctx, 'chain', t + 0.4, { l_chain: 1 }, 0.4);
    showCard(ctx, cs[3], t + 0.4);
    ctx.valu.set(t + 0.3, { follow: 1, lookX: 0, lookY: 0 }, 0.5);
    ctx.valu.act(t + 1.4, 'nod', 1.0);
    return ctx.stop(t + 2.8);
  },
};

// ---------- s49 · Historia y evolución ----------
const s49 = {
  build: (ctx, t) => historyScene(ctx, t, {
    id: 's49', title: 'Historia y evolución', kick: Q[2], story: 'cripto',
    intro: { h: 'Cuarenta años de ideas', p: 'Del dinero digital a los activos digitales.' },
    cards: [
      { h: '1980–2000 · dinero digital', p: 'Primeros conceptos de pagos electrónicos; antecedentes como <b>e-cash</b> y <b>b-money</b>.' },
      { h: '2008 · documento de Bitcoin', p: 'Un sistema de <b>dinero electrónico entre pares</b>.' },
      { h: '2009–2013 · la red arranca', p: 'Se lanza la red de Bitcoin y se <b>consolida la blockchain</b>.' },
      { h: '2014–2019 · diversificación', p: '<b>Altcoins</b>, contratos inteligentes, finanzas descentralizadas y tokens.' },
      { h: '2020 a hoy · expansión', p: 'Adopción institucional, <b>ETF de criptomonedas</b>, pagos, NFT y stablecoins.' },
    ],
    close: 'De una idea académica a una <b>nueva clase de activos</b>.',
  }),
};

// ---------- s50 · Ventajas y desventajas ----------
const s50 = {
  build: (ctx, t) => balanceScene(ctx, t, {
    id: 's50', title: 'Criptomonedas: ventajas y desventajas', kick: Q[3], item: 8, pal: 'ember', center: 'Riesgo orientativo: <b>muy alto · 5 de 5</b>',
    L: { h: 'Ventajas', items: ['<b>Descentralización:</b> sin intermediario central', '<b>Accesibilidad:</b> basta una conexión a internet', '<b>Transferencias globales</b> en minutos'] },
    R: { h: 'Desventajas', items: ['<b>Volatilidad extrema</b>', '<b>Seguridad:</b> hackeos, fraudes o pérdida de claves', '<b>Regulación incierta</b>, distinta en cada país'] },
    seq: [{ L: [0, 1, 2] }, { R: [0, 1, 2], note: 1, endTilt: 0.35 }],
    note: '«Seguras por diseño» <b>no significa libres de riesgo</b>.',
  }),
};

// ---------- s51 · Ejemplos de uso ----------
const s51 = {
  build(ctx, t) {
    const { el, tt, qa } = open(ctx, t, {
      id: 's51', title: 'Ejemplos de uso', kick: `${Q[4]} · Todos sobre la blockchain`, pal: 'crypto', sets: ['chain'], curtain: '#0e1024',
      camFrom: { ...CAMK, dist: 30, ty: 3.4, ...K0, blocks: 1, link: 1, dim: 1 },
      html: ccard({ dark: 1, h: 'Sobre la blockchain', ic: 'link', cc: '#6f7dff', style: 'left:96px;top:850px;width:1240px', p: 'Tres formas en que se usan las criptomonedas.' }) +
        ccard({ dark: 1, h: 'Pagos digitales internacionales', ic: 'globe', cc: '#3FA9F5', style: 'left:96px;top:850px;width:1240px', p: 'Enviar y recibir dinero <b>en cualquier parte del mundo</b>.' }) +
        ccard({ dark: 1, h: 'Inversión y almacén de valor', ic: 'lock', cc: '#F2A33A', style: 'left:96px;top:850px;width:1240px', p: '<b>Comprar y mantener</b> como activo digital.' }) +
        ccard({ dark: 1, h: 'Contratos inteligentes y aplicaciones', ic: 'doc', cc: '#8f9bff', style: 'left:96px;top:820px;width:1240px', p: 'Programas que <b>se ejecutan solos</b> en la blockchain: préstamos, intercambios o seguros.' }),
    });
    const cs = qa('.card.cc');
    cam(ctx, 'chain', t + 0.3, { ...CAMK, dist: 25, ty: 3.0, el: 12 }, 2.8, 'inout');
    setS(ctx, 'chain', t + 1.4, { l_chain: 1 }, 0.5);
    showCard(ctx, cs[0], t + 1.6);
    t = ctx.stop(Math.max(tt, t + 3.0));
    [0, 1, 2].forEach((i) => {
      ctx.hide(cs[i], t, 0.4);
      if (i === 0) setS(ctx, 'chain', t, { l_chain: 0 }, 0.3);
      cam(ctx, 'chain', t, { ...CAMK, dist: 16, ty: 2.2, el: 10, tx: [-5.4, 0, 5.4][i] * 0.85, tz: 2.4 }, 1.6, 'inout');
      setS(ctx, 'chain', t + 0.3, { ['u' + i]: 1 }, 1.0, 'out');
      setS(ctx, 'chain', t + 0.9, { ['l_u' + i]: 1 }, 0.5);
      ctx.sfx(t + 0.4, 'pop'); ctx.sfx(t + 1.0, ['whoosh', 'clink', 'chime'][i]);
      showCard(ctx, cs[i + 1], t + 0.8);
      ctx.valu.set(t + 0.3, { lookX: [-0.6, -0.3, 0][i], lookY: 0.2, follow: 0 }, 0.5);
      if (i === 2) { cam(ctx, 'chain', t + 2.4, { ...CAMK, dist: 25, ty: 2.6, el: 12, tz: 1.2 }, 1.8, 'inout'); ctx.valu.set(t + 2.6, { follow: 1, lookX: 0, lookY: 0 }, 0.5); ctx.valu.act(t + 3.0, 'nod', 1.0); }
      t = ctx.stop(t + (i === 2 ? 4.4 : 2.8));
    });
    return t;
  },
};

// ---------- s52 · La galería completa ----------
const SYN = [
  ['Intereses', 'Alta'],
  ['Intereses', 'Media: según la emisión'],
  ['Valor de la cartera', 'Según el fondo'],
  ['Valor de la cartera', 'En bolsa, en el día'],
  ['Rentas + precio', 'En bolsa'],
  ['Dividendos + precio', 'En bolsa: varía'],
  ['Solo el precio', 'Según el vehículo'],
  ['Solo el precio', 'Muy alta'],
  ['Solo el precio', 'Alta, pero variable'],
];
const OVS = { az: 0, el: 12, dist: 44, tx: 0, ty: 2.4, tz: -3.5, shift: 0 };
const s52 = {
  build(ctx, t) {
    const zero = { hl: -1, snow: 0.6, ember: 0.6, spin: 0 }; for (let i = 0; i < 9; i++) { zero['p' + i] = 1; zero['l_n' + i] = 0; }
    const row = (i) => `<div class="srow" style="--cc:${RISK[i]}"><span class="sn">${NAMES[i]}</span><span class="sl">${levelHTML(LEVELS[i], 22)}</span><span class="sp">${SYN[i][0]}</span><span class="sq">${SYN[i][1]}</span></div>`;
    const { el, tt, qa } = open(ctx, t, {
      id: 's52', title: 'La galería completa', kick: 'Riesgo · cómo te paga · facilidad para vender', pal: 'gallery', sets: ['gallery'], curtain: '#ffffff',
      camFrom: { ...OVS, dist: 56, el: 18, ...zero },
      html: `<div class="card glass cc synth" style="left:96px;top:262px;width:1240px;--cc:#0A2B42"><div class="shead"><span>Instrumento</span><span>Riesgo</span><span>Cómo te paga</span><span>Facilidad para vender</span></div>${NAMES.map((_, i) => row(i)).join('')}<p class="snote">Riesgo orientativo: depende del instrumento específico, del vehículo y del momento.</p></div>` +
        ccard({ cls: 'sfin', h: 'No hay un instrumento «mejor»', ic: 'spark', cc: '#0A2B42', style: 'left:96px;top:800px;width:1300px', p: 'Cada uno cumple una función. La mezcla depende de <b>tu perfil y tu horizonte</b>. En la siguiente clase: <b>tu portafolio</b>.' }),
    });
    const tab = el.querySelector('.synth'), rows = qa('.srow'), fin = el.querySelector('.sfin');
    cam(ctx, 'gallery', t + 0.3, OVS, 3.0, 'inout');
    setS(ctx, 'gallery', t + 1.0, { snow: 1, ember: 1 }, 1.2);
    showCard(ctx, tab, t + 1.6);
    ctx.gsap.set(rows, { autoAlpha: 0 });
    t = ctx.stop(Math.max(tt, t + 3.2));
    [[0, 1, 2, 3], [4, 5, 6], [7, 8]].forEach((g, k) => {
      g.forEach((i, j) => {
        const ti = t + j * 1.0;
        cam(ctx, 'gallery', ti, camPed(i, { shift: 660, dist: 14, az: -10, ty: 2.4 }), j ? 0.9 : 1.6, 'inout');
        setS(ctx, 'gallery', ti + (j ? 0.4 : 0.9), { hl: i }, 0.3);
        ctx.show(rows[i], ti + (j ? 0.45 : 0.95), { x: -16, y: 0, d: 0.5 });
        ctx.sfx(ti + (j ? 0.45 : 0.95), LEVELS[i] < 3 ? 'clink' : 'pop');
      });
      ctx.valu.set(t + 0.3, { lookX: -0.6, lookY: 0.1, follow: 0 }, 0.5);
      t = ctx.stop(t + 1.0 + g.length * 1.0);
    });
    // la galería completa, del hielo al fuego
    ctx.hide(tab, t, 0.5);
    setS(ctx, 'gallery', t, { hl: -1 }, 0.3);
    cam(ctx, 'gallery', t + 0.2, { ...OVS, dist: 40, ty: 1.3, el: 9 }, 2.4, 'inout');
    showCard(ctx, fin, t + 1.2);
    ctx.sfx(t + 0.3, 'whoosh'); ctx.sfx(t + 1.4, 'chime');
    ctx.valu.set(t + 0.3, { follow: 1, lookX: 0, lookY: 0 }, 0.5);
    ctx.valu.act(t + 1.8, 'cheer', 1.2);
    return ctx.stop(t + 3.6);
  },
};

// ---------- s53 · Fin ----------
const s53 = {
  build(ctx, t) {
    const el = ctx.scene('s53', 'light refsc');
    el.innerHTML = `<div class="topscrim" style="background:linear-gradient(180deg,rgba(255,255,255,.92),rgba(255,255,255,0))"></div>` + titleHTML('Fuentes del módulo', { kick: 'Bancos centrales, reguladores, bolsas y gestoras' }) +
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
    const tt = showTitle(ctx, el, t + 0.6);
    ctx.show(card, t + 1.0, { y: 30 });
    ctx.show([...card.querySelectorAll('li')], t + 1.2, { y: 10, st: 0.05, d: 0.4 });
    t = ctx.stop(Math.max(tt, t + 2.6));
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

export default { s42, s43, s44, s45, s46, s47, s48, s49, s50, s51, s52, s53 };
