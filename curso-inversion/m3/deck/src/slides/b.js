// Bloque B: deuda corporativa y fondos indexados.
import { ml, icon } from '../ui.js';
import { cam, setS, ccard, showCard, open, coverScene, historyScene, balanceScene, Q, galleryBg, galleryDrift, flowHTML, showFlow, pillHTML, showPill, camPed } from './common.js';

// ---------- s08 · portada: deuda corporativa ----------
const s08 = { build: (ctx, t) => coverScene(ctx, t, 's08', 1) };

// ---------- s09 · Un préstamo a una empresa ----------
const CAMD = { az: 0, el: 9, dist: 21, tx: 0.6, ty: 2.4, tz: 0, shift: 0 };
const s09 = {
  build(ctx, t) {
    const D = ctx.sets.deal.S;
    const D0 = { who: 1, give: 0, cert: 0, cal: 0, calOn: 0, back: 0, coupon: 0, income: 0, path: 0, l_you: 0, l_gov: 0, l_corp: 0, l_cap: 0, l_cert: 0, l_back: 0, l_inc: 0, l_pay: 0 };
    const { el, tt, qa } = open(ctx, t, {
      id: 's09', title: 'Un préstamo a una empresa', kick: `${Q[0]} · ${Q[1]}`, pal: 'ice', sets: ['deal'], curtain: '#ffffff',
      camFrom: { ...CAMD, dist: 28, az: 12, ...D0 },
      html: ccard({ h: 'Deuda corporativa', ic: 'bank', cc: '#2F8FD8', style: 'left:96px;top:810px;width:1100px', p: 'Un préstamo a una empresa, <b>con condiciones de pago</b>.' }) +
        ccard({ h: 'Las tres preguntas de todo bono', ic: 'doc', cc: '#2F8FD8', style: 'left:96px;top:700px;width:1180px', kv: [['¿Quién paga?', 'La <b>empresa emisora</b>'], ['¿Cuánto?', 'El <b>principal</b>: capital prestado'], ['¿Cuándo?', '<b>Intereses</b> y <b>vencimiento</b>']] }) +
        ccard({ h: '¿Con qué te paga?', ic: 'coins', cc: '#2E8B57', style: 'left:96px;top:800px;width:1180px', p: 'Con los <b>ingresos de su negocio</b>. De ellos depende su <b>capacidad de pago</b>.' }) +
        `<div class="card glass cc acre" style="left:96px;top:740px;width:1180px;--cc:#2F8FD8"><div class="cmp2"><div class="yes">${icon('check', 40, 2.2)}<div><b>Eres acreedor</b><span>La empresa te debe capital + intereses</span></div></div><div class="no">${icon('x', 40, 2.2)}<div><b>No eres accionista</b><span>No eres dueño de la empresa</span></div></div></div></div>`,
    });
    const [c0, c1, c2, c3] = qa('.card.cc');
    cam(ctx, 'deal', t + 0.3, CAMD, 2.8, 'inout');
    setS(ctx, 'deal', t + 1.4, { l_you: 1 }, 0.5);
    setS(ctx, 'deal', t + 1.8, { l_corp: 1 }, 0.5);
    showCard(ctx, c0, t + 1.6);
    t = ctx.stop(Math.max(tt, t + 3.2));
    // clic 1: quién, cuánto, cuándo
    ctx.hide(c0, t, 0.4);
    setS(ctx, 'deal', t + 0.2, { path: 1 }, 1.0, 'inout');
    ctx.M.to(D, { give: 1, duration: 1.8, ease: 'inout' }, t + 0.4);
    setS(ctx, 'deal', t + 0.4, { l_cap: 1 }, 0.3); setS(ctx, 'deal', t + 2.0, { l_cap: 0 }, 0.3);
    ctx.M.to(D, { cert: 1, duration: 1.6, ease: 'inout' }, t + 2.2);
    setS(ctx, 'deal', t + 3.6, { l_cert: 1 }, 0.4);
    ctx.sfx(t + 0.5, 'clink'); ctx.sfx(t + 3.8, 'pop');
    showCard(ctx, c1, t + 0.8);
    ctx.valu.set(t + 0.3, { lookX: -0.4, lookY: 0.3, follow: 0 }, 0.5);
    t = ctx.stop(t + 5.0);
    // clic 2: los ingresos del negocio
    ctx.hide(c1, t, 0.4);
    setS(ctx, 'deal', t, { l_cert: 0, l_corp: 0 }, 0.3);
    cam(ctx, 'deal', t, { ...CAMD, az: -12, dist: 19, tx: 4.2, ty: 2.6 }, 1.8, 'inout');
    setS(ctx, 'deal', t + 0.6, { income: 1 }, 1.2, 'out');
    setS(ctx, 'deal', t + 1.4, { l_inc: 1 }, 0.5);
    setS(ctx, 'deal', t + 2.4, { l_pay: 1 }, 0.5);
    ctx.sfx(t + 1.0, 'clink'); ctx.sfx(t + 1.6, 'clink');
    showCard(ctx, c2, t + 1.2);
    ctx.valu.set(t + 0.3, { lookX: 0.4 }, 0.5);
    t = ctx.stop(t + 4.0);
    // clic 3: acreedor, no accionista
    ctx.hide(c2, t, 0.4);
    setS(ctx, 'deal', t, { l_inc: 0, l_pay: 0 }, 0.3);
    cam(ctx, 'deal', t, { ...CAMD, az: 10, dist: 17, tx: -3.0, ty: 2.4 }, 1.8, 'inout');
    setS(ctx, 'deal', t + 0.8, { l_cert: 1 }, 0.4);
    showCard(ctx, c3, t + 0.9);
    ctx.show([...c3.querySelectorAll('.yes, .no')], t + 1.3, { y: 16, st: 0.5 });
    ctx.sfx(t + 1.3, 'chime'); ctx.sfx(t + 1.8, 'tick');
    ctx.valu.set(t + 0.3, { lookX: -0.3, follow: 1 }, 0.5);
    ctx.valu.act(t + 2.4, 'nod', 1.0);
    return ctx.stop(t + 3.8);
  },
};

// ---------- s10 · Historia ----------
const s10 = {
  build: (ctx, t) => historyScene(ctx, t, {
    id: 's10', title: 'Historia de la deuda corporativa', kick: Q[2], story: 'corp',
    intro: { h: 'Siglo XX: crecer exigía capital', p: 'Las empresas necesitaban nuevas fuentes de dinero para proyectos enormes.' },
    cards: [
      { h: 'Proyectos de gran escala', p: 'Ferrocarriles, fábricas y plantas requerían <b>más capital del que tenían</b>.' },
      { h: 'Las empresas emiten bonos', p: '<b>Muchos inversionistas</b> aportan, cada uno, una parte del capital.' },
      { h: 'Calificadoras: A · BBB · C', p: 'Emisores con riesgos distintos: las agencias calificadoras <b>comparan su capacidad de pago</b>.' },
    ],
    close: 'El mercado <b>amplió el acceso al capital</b> y exigió <b>evaluar el crédito</b>.',
  }),
};

// ---------- s11 · La tasa no cuenta toda la historia ----------
const s11 = {
  build(ctx, t) {
    const node = (ic, h, vis) => `<div class="cnode"><div class="hd"><span class="ic">${icon(ic, 30, 2)}</span><h4>${h}</h4></div><div class="cv">${vis}</div></div>`;
    const health = `<div class="hbars"><div><span>Entradas</span><i class="g" style="width:92%"></i></div><div><span>Salidas</span><i class="r" style="width:80%"></i></div><div><span>Flujo disponible</span><i class="y" style="width:12%"></i></div></div>`;
    const gauge = `<svg viewBox="0 0 220 130" class="gauge"><path d="M20 115 A90 90 0 0 1 200 115" fill="none" stroke="url(#gg)" stroke-width="22" stroke-linecap="round"/><defs><linearGradient id="gg"><stop offset="0" stop-color="#2E8B57"/><stop offset=".5" stop-color="#F2A33A"/><stop offset="1" stop-color="#E8492F"/></linearGradient></defs><g class="ndl" style="transform-origin:110px 115px"><path d="M110 115 L110 38" stroke="#0B2236" stroke-width="8" stroke-linecap="round"/><circle cx="110" cy="115" r="12" fill="#0B2236"/></g></svg>`;
    const comp = `<div class="compv"><span>+ riesgo</span>${icon('arrow', 34, 2.6)}<span>+ premio</span></div>`;
    const rate = `<div class="ratev"><b class="rv">8.0</b><i>%</i><small>tasa que exigen los inversionistas</small></div>`;
    const { el, tt, qa } = open(ctx, t, {
      id: 's11', title: 'La tasa no cuenta toda la historia', kick: Q[3], pal: 'ice', ...galleryBg(1, { shift: 0, dist: 20 }),
      html: `<div class="chain">${node('chart', 'Salud financiera', health)}<span class="car">${icon('arrow', 40, 2.6)}</span>${node('alert', 'Riesgo de impago', gauge)}<span class="car">${icon('arrow', 40, 2.6)}</span>${node('scale', 'Más riesgo, mayor compensación', comp)}<span class="car">${icon('arrow', 40, 2.6)}</span>${node('percent', 'Rendimiento exigido', rate)}</div>` +
        ccard({ cls: 'x1', h: 'Pocos compradores', ic: 'users', cc: '#F2A33A', style: 'left:96px;top:640px;width:800px', p: '<b>Menor liquidez:</b> más difícil vender sin perder valor.' }) +
        ccard({ cls: 'x2', h: 'Diversificar emisores', ic: 'grid', cc: '#1E9FB0', style: 'left:930px;top:640px;width:780px', p: 'Prestarle a varias empresas <b>reduce la concentración</b>.' }) +
        `<div class="card glass cc x3" style="left:96px;top:830px;width:1500px;--cc:#2F8FD8"><div class="queue"><span class="qt">Si la empresa quiebra, ¿quién cobra primero?</span><span class="qi a">1 · Acreedores</span><span class="qi b">2 · Accionistas</span><span class="chip">${icon('alert', 22)} También existe riesgo de tasas</span></div></div>`,
    });
    galleryDrift(ctx, t, 1, { shift: 0, dist: 20 });
    const nodes = qa('.cnode'), arrows = qa('.car'), [x1, x2, x3] = ['.x1', '.x2', '.x3'].map((s) => el.querySelector(s));
    ctx.gsap.set([...nodes, ...arrows], { autoAlpha: 0 });
    ctx.show(nodes[0], t + 1.4, { y: 24 });
    t = ctx.stop(Math.max(tt, t + 2.6));
    // clic 1: la cadena completa
    const bars = [...nodes[0].querySelectorAll('.hbars i')];
    ctx.M.fromTo(bars, { scaleX: 0 }, { scaleX: 1, duration: 0.8, stagger: 0.3, ease: 'out', immediateRender: false }, t + 0.1);
    ctx.show(arrows[0], t + 1.1, { x: -16, y: 0, d: 0.4 }); ctx.show(nodes[1], t + 1.3, { y: 24 });
    ctx.M.fromTo(nodes[1].querySelector('.ndl'), { rotation: -70 }, { rotation: 58, duration: 1.6, ease: 'elastic.out(1,0.5)', immediateRender: false }, t + 1.7);
    ctx.show(arrows[1], t + 2.6, { x: -16, y: 0, d: 0.4 }); ctx.show(nodes[2], t + 2.8, { y: 24 });
    ctx.show(arrows[2], t + 3.6, { x: -16, y: 0, d: 0.4 }); ctx.show(nodes[3], t + 3.8, { y: 24 });
    ctx.count(nodes[3].querySelector('.rv'), t + 4.2, 8, 13, 1.6, 1);
    [1.3, 2.8, 3.8].forEach((d) => ctx.sfx(t + d, 'tick')); ctx.sfx(t + 5.4, 'alarm');
    ctx.valu.set(t + 0.3, { lookX: -0.3, lookY: 0.4, follow: 0, brow: 0.4 }, 0.5);
    t = ctx.stop(t + 6.2);
    // clic 2: liquidez y diversificación
    showCard(ctx, x1, t + 0.1); showCard(ctx, x2, t + 0.7);
    ctx.valu.set(t + 0.3, { lookY: -0.1, brow: 0 }, 0.5);
    t = ctx.stop(t + 2.4);
    // clic 3: prelación y riesgo de tasas
    showCard(ctx, x3, t + 0.1);
    ctx.show([...x3.querySelectorAll('.qt, .qi, .chip')], t + 0.4, { x: -16, y: 0, st: 0.4, d: 0.5 });
    ctx.valu.act(t + 1.6, 'nod', 1.0);
    return ctx.stop(t + 3.0);
  },
};

// ---------- s12 · Ejemplos de deuda corporativa ----------
const s12 = {
  build(ctx, t) {
    const ex = (h, ic, c, a, b, pos) => `<div class="card glass cc exc" style="${pos};--cc:${c}"><div class="hd"><span class="ic">${icon(ic, 32, 2)}</span><h4>${h}</h4></div><div class="mini"><span>${a}</span>${icon('arrow', 28, 2.6)}<span>${b}</span></div></div>`;
    const { el, tt, qa } = open(ctx, t, {
      id: 's12', title: 'Ejemplos de deuda corporativa', kick: `${Q[4]} · Qué cambia en cada uno`, pal: 'ice', ...galleryBg(1),
      html: ex('Grado de inversión', 'shield', '#2E8B57', 'Mayor calidad crediticia', 'Menor riesgo relativo', 'left:96px;top:270px;width:600px') +
        ex('Alto rendimiento', 'bolt', '#E8632F', 'Mayor riesgo de impago', 'Mayor rendimiento ofrecido', 'left:726px;top:270px;width:600px') +
        ex('Convertible', 'swap', '#7B5CC4', 'Bono + derecho de conversión', 'Acciones según condiciones', 'left:96px;top:560px;width:600px') +
        ex('Papel comercial', 'timer', '#2F8FD8', 'Necesidad de liquidez', 'Deuda de corto plazo', 'left:726px;top:560px;width:600px') +
        ccard({ cls: 'exn', style: 'left:96px;top:860px;width:1230px', cc: '#2F8FD8', p: '<b>Riesgo, estructura y plazo</b> son características que pueden combinarse.' }),
    });
    galleryDrift(ctx, t, 1);
    const cs = qa('.exc'), note = el.querySelector('.exn');
    t = ctx.stop(Math.max(tt, t + 2.4));
    [cs.slice(0, 2), cs.slice(2)].forEach((pair, k) => {
      pair.forEach((c, j) => { ctx.show(c, t + 0.1 + j * 0.7, { y: 30, s: 0.97 }); ctx.show([...c.querySelectorAll('.mini > *')], t + 0.5 + j * 0.7, { x: -14, y: 0, st: 0.25, d: 0.45 }); ctx.sfx(t + 0.1 + j * 0.7, 'tick'); });
      if (k === 1) { showCard(ctx, note, t + 2.0); ctx.valu.act(t + 2.6, 'nod', 1.0); }
      ctx.valu.set(t + 0.3, { lookX: -0.5, lookY: k ? -0.1 : 0.3, follow: 0 }, 0.5);
      t = ctx.stop(t + (k ? 3.6 : 2.4));
    });
    return t;
  },
};

// ---------- s13 · portada: fondos indexados ----------
const s13 = { build: (ctx, t) => coverScene(ctx, t, 's13', 2) };

// ---------- s14 · ¿Qué es un fondo de inversión? ----------
const CAMF = { az: 0, el: 12, dist: 24, tx: -0.6, ty: 1.2, tz: 0, shift: 0 };
const s14 = {
  build(ctx, t) {
    const F = ctx.sets.fund.S;
    const F0 = { pour: 0, fill: 0, mix: 0, admin: 0, part: 0, fee: 0, inv: 1, l_inv: 0, l_fund: 0, l_cart: 0, l_adm: 0, l_part: 0, l_fee: 0 };
    const { el, tt, qa } = open(ctx, t, {
      id: 's14', title: '¿Qué es un fondo de inversión?', kick: `Pieza 1 de 2 · ${Q[0]}`, pal: 'mint', sets: ['fund'], curtain: '#ffffff',
      camFrom: { ...CAMF, dist: 32, az: -14, ...F0 },
      html: ccard({ h: 'Fondo de inversión', ic: 'users', cc: '#1E9FB0', style: 'left:96px;top:820px;width:1180px', p: 'Muchas personas reúnen su capital para invertir <b>bajo una misma estrategia</b>.' }) +
        ccard({ h: 'Aportan su dinero', ic: 'coins', cc: '#1E9FB0', style: 'left:96px;top:820px;width:1180px', p: 'Todo se junta en el fondo: <b>capital reunido</b>.' }) +
        ccard({ h: 'Cartera y administradora', ic: 'search', cc: '#1E9FB0', style: 'left:96px;top:790px;width:1180px', p: 'Activos elegidos según el <b>objetivo del fondo</b>. La administradora <b>analiza, invierte y da seguimiento</b>.' }) +
        ccard({ h: 'Tienes una parte del fondo', ic: 'doc', cc: '#1E9FB0', style: 'left:96px;top:760px;width:1180px', p: 'Su valor <b>puede subir o bajar</b>. La administradora <b>cobra comisiones</b> por la gestión.', src: 'Fuente: CNBV · Fondos de inversión.' }),
    });
    const cs = qa('.card.cc');
    cam(ctx, 'fund', t + 0.3, CAMF, 2.8, 'inout');
    setS(ctx, 'fund', t + 1.6, { l_fund: 1 }, 0.5);
    showCard(ctx, cs[0], t + 1.4);
    t = ctx.stop(Math.max(tt, t + 3.0));
    // clic 1: aportan
    ctx.hide(cs[0], t, 0.4);
    cam(ctx, 'fund', t, { ...CAMF, az: 10, tx: -2.6, dist: 21 }, 1.6, 'inout');
    setS(ctx, 'fund', t + 0.3, { l_inv: 1 }, 0.5);
    ctx.M.to(F, { pour: 1, duration: 2.6, ease: 'none' }, t + 0.6);
    ctx.M.to(F, { fill: 1, duration: 2.4, ease: 'inout' }, t + 1.4);
    [0, 1, 2, 3].forEach((i) => ctx.sfx(t + 1.2 + i * 0.32, 'clink'));
    showCard(ctx, cs[1], t + 1.0);
    ctx.valu.set(t + 0.3, { lookX: -0.6, lookY: 0.2, follow: 0 }, 0.5);
    t = ctx.stop(t + 4.2);
    // clic 2: cartera y administradora
    ctx.hide(cs[1], t, 0.4);
    setS(ctx, 'fund', t, { l_inv: 0, l_fund: 0 }, 0.3);
    cam(ctx, 'fund', t, { ...CAMF, az: -8, tx: 1.8, dist: 20, ty: 1.6 }, 1.6, 'inout');
    setS(ctx, 'fund', t + 0.4, { mix: 1 }, 1.4, 'out');
    setS(ctx, 'fund', t + 1.0, { l_cart: 1 }, 0.5);
    setS(ctx, 'fund', t + 1.6, { admin: 1 }, 0.9, 'out');
    setS(ctx, 'fund', t + 2.2, { l_adm: 1 }, 0.5);
    ctx.sfx(t + 0.5, 'pop'); ctx.sfx(t + 1.7, 'boing');
    showCard(ctx, cs[2], t + 1.2);
    t = ctx.stop(t + 4.0);
    // clic 3: participaciones y comisión
    ctx.hide(cs[2], t, 0.4);
    setS(ctx, 'fund', t, { l_cart: 0 }, 0.3);
    cam(ctx, 'fund', t, CAMF, 1.6, 'inout');
    ctx.M.to(F, { part: 1, duration: 2.4, ease: 'none' }, t + 0.4);
    setS(ctx, 'fund', t + 1.6, { l_part: 1 }, 0.5);
    ctx.M.to(F, { fee: 1, duration: 1.2, ease: 'inout' }, t + 2.4);
    setS(ctx, 'fund', t + 3.0, { l_fee: 1 }, 0.4);
    ctx.sfx(t + 0.6, 'whoosh'); ctx.sfx(t + 3.2, 'clink');
    showCard(ctx, cs[3], t + 1.2);
    ctx.valu.set(t + 0.3, { lookX: 0, lookY: 0, follow: 1 }, 0.5);
    ctx.valu.act(t + 3.4, 'nod', 1.0);
    return ctx.stop(t + 4.6);
  },
};

// ---------- s15 · Un índice, muchos movimientos ----------
const CAMI = { az: 0, el: 9, dist: 22, tx: -0.2, ty: 2.3, tz: 0, shift: 0 };
const s15 = {
  build(ctx, t) {
    const I = ctx.sets.index.S;
    const I0 = { dA: 0, dB: 0, dC: 0, cols: 0, idx: 0, rep: 0, build: 0, you: 0, crowd: 0, l_a: 0, l_b: 0, l_c: 0, l_i: 0, l_w: 0, l_rule: 0, l_fund: 0, l_you: 0, l_crowd: 0 };
    const { el, tt, qa } = open(ctx, t, {
      id: 's15', title: 'Un índice, muchos movimientos', kick: 'Pieza 2 de 2 · El índice', pal: 'mint', sets: ['index'], curtain: '#ffffff',
      camFrom: { ...CAMI, dist: 30, az: 14, ...I0 },
      html: ccard({ h: 'Índice bursátil', ic: 'chart', cc: '#1E9FB0', style: 'left:96px;top:830px;width:1240px', p: 'Combina lo que pasa con sus componentes: una <b>muestra seleccionada</b> de acciones, cada una con su <b>peso</b>.' }) +
        ccard({ h: 'Cada acción se mueve distinto', ic: 'zigzag', cc: '#1E9FB0', style: 'left:96px;top:850px;width:1240px', p: 'La A sube, la B baja, la C sube.' }) +
        `<div class="card glass cc" style="left:96px;top:790px;width:1300px;--cc:#1E9FB0"><div class="two"><div><b>1</b><span><strong>No es una votación:</strong> no basta contar cuántas suben o bajan.</span></div><div><b>2</b><span><strong>Importa el efecto combinado:</strong> el peso y la magnitud de cada cambio.</span></div></div></div>` +
        `<div class="card glass cc tally" style="left:96px;top:820px;width:1300px;--cc:#1E9FB0"><p class="t1"><span class="chip dn">2 bajan</span><span class="chip up">1 sube</span>${icon('arrow', 30, 2.6)}<b class="up">el índice sube</b></p><p class="t2"><span class="chip up">2 suben</span><span class="chip dn">1 baja</span>${icon('arrow', 30, 2.6)}<b class="dn">el índice baja</b></p></div>`,
    });
    const cs = qa('.card.cc'), tally = el.querySelector('.tally');
    cam(ctx, 'index', t + 0.3, CAMI, 2.8, 'inout');
    setS(ctx, 'index', t + 1.0, { cols: 1 }, 1.0, 'out');
    setS(ctx, 'index', t + 1.8, { l_w: 1 }, 0.5);
    showCard(ctx, cs[0], t + 1.6);
    t = ctx.stop(Math.max(tt, t + 3.0));
    // clic 1: A sube, B baja, C sube
    ctx.hide(cs[0], t, 0.4);
    setS(ctx, 'index', t + 0.2, { l_a: 1, l_b: 1, l_c: 1 }, 0.5);
    ctx.M.to(I, { dA: 4, duration: 1.0, ease: 'out' }, t + 0.4); ctx.sfx(t + 0.4, 'pop');
    ctx.M.to(I, { dB: -6, duration: 1.0, ease: 'out' }, t + 1.2); ctx.sfx(t + 1.2, 'thump');
    ctx.M.to(I, { dC: 3, duration: 1.0, ease: 'out' }, t + 2.0); ctx.sfx(t + 2.0, 'pop');
    showCard(ctx, cs[1], t + 0.8);
    ctx.valu.set(t + 0.3, { lookX: -0.4, lookY: 0.3, follow: 0 }, 0.5);
    t = ctx.stop(t + 3.6);
    // clic 2: el índice combina pesos y magnitudes
    ctx.hide(cs[1], t, 0.4);
    cam(ctx, 'index', t, { ...CAMI, az: -8, tx: 1.0 }, 1.6, 'inout');
    setS(ctx, 'index', t + 0.4, { idx: 1 }, 1.0, 'out');
    setS(ctx, 'index', t + 1.0, { l_i: 1 }, 0.5);
    ctx.sfx(t + 0.5, 'chime');
    showCard(ctx, cs[2], t + 1.0);
    ctx.show([...cs[2].querySelectorAll('.two > div')], t + 1.3, { y: 16, st: 0.5 });
    t = ctx.stop(t + 3.4);
    // clic 3: sube aunque algunas bajen… y al revés
    ctx.hide(cs[2], t, 0.4);
    cam(ctx, 'index', t, CAMI, 1.4, 'inout');
    ctx.M.to(I, { dA: 6, dB: -3, dC: -2, duration: 1.4, ease: 'inout' }, t + 0.3);
    ctx.gsap.set(tally, { autoAlpha: 0 });
    ctx.show(tally, t + 0.8, { y: 20 });
    ctx.show(tally.querySelector('.t1'), t + 1.0, { x: -16, y: 0 });
    ctx.M.to(I, { dA: -5, dB: 3, dC: 4, duration: 1.4, ease: 'inout' }, t + 3.6);
    ctx.show(tally.querySelector('.t2'), t + 4.2, { x: -16, y: 0 });
    ctx.sfx(t + 0.4, 'whoosh'); ctx.sfx(t + 3.7, 'whoosh');
    ctx.valu.act(t + 1.6, 'nod', 0.9); ctx.valu.set(t + 4.0, { brow: 0.5 }, 0.4); ctx.valu.act(t + 4.6, 'shake', 0.9);
    ctx.valu.set(t + 5.6, { brow: 0, follow: 1, lookX: 0 }, 0.4);
    return ctx.stop(t + 6.0);
  },
};

// ---------- s16 · Mismo país, distintas muestras ----------
function dots() {
  // universo de empresas de EE. UU. (girasol): las más grandes al centro
  let s = 7; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const N = 380, out = [];
  for (let i = 0; i < N; i++) {
    const a = i * 2.39996, d = 12.5 * Math.sqrt(i + 0.5), x = 300 + d * Math.cos(a), y = 270 + d * Math.sin(a) * 0.98;
    const size = Math.max(2.6, 13 - Math.sqrt(i) * 0.62);
    const cls = [i < 300 ? 'sp' : 'ru', i % 13 === 0 && i < 260 ? 'dj' : '', r() < 0.42 ? 'nq' : ''].join(' ');
    out.push(`<circle class="${cls}" fill="#c7d3dc" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${size.toFixed(1)}"/>`);
  }
  return `<svg viewBox="0 0 600 540" class="universe">${out.join('')}</svg>`;
}
const IDX = [['sp', 'S&P 500', '500 grandes empresas', '#1A84C4'], ['dj', 'Dow Jones', '30 grandes referentes', '#D9A441'], ['ru', 'Russell 2000', 'Empresas más pequeñas', '#2E8B57'], ['nq', 'Nasdaq Composite', 'Las que cotizan en Nasdaq', '#7B5CC4']];
const s16 = {
  build(ctx, t) {
    const row = ([k, n, d, c]) => `<div class="irow" data-k="${k}" style="--cc:${c}"><i></i><div><b class="t-display">${n}</b><span>${d}</span></div></div>`;
    const { el, tt, qa } = open(ctx, t, {
      id: 's16', title: 'Mismo país, distintas muestras', kick: 'Recuerda el índice por el grupo que observa', pal: 'mint', sets: [], curtain: '#ffffff',
      html: `<div class="card glass cc upanel" style="left:96px;top:270px;width:760px;--cc:#1A84C4"><div class="uh">Estados Unidos <small>cada punto es una empresa · las más grandes al centro</small></div>${dots()}</div>` +
        `<div class="ilist" style="left:900px;top:270px">${IDX.map(row).join('')}</div>` +
        `<div class="ilist l2" style="left:900px;top:704px">${row(['dax', 'DAX · Alemania', '40 grandes empresas de Fráncfort', '#E0457E'])}${row(['ipc', 'S&P/BMV IPC · México', 'Acciones grandes y líquidas de la BMV', '#2E8B57'])}</div>` +
        ccard({ cls: 'inote', cc: '#1E9FB0', style: 'left:900px;top:930px;width:780px', p: '<b>Cambiar de índice cambia la muestra</b> que estás midiendo.' }),
    });
    const panel = el.querySelector('.upanel'), rows = qa('.ilist:not(.l2) .irow'), rows2 = qa('.l2 .irow'), note = el.querySelector('.inote');
    const C = (k) => [...panel.querySelectorAll('circle.' + k)];
    const all = [...panel.querySelectorAll('circle')];
    showCard(ctx, panel, t + 1.0);
    ctx.show(all, t + 1.2, { y: 0, s: 0.2, d: 0.4, st: 0.003 });
    t = ctx.stop(Math.max(tt, t + 3.0));
    // clic 1: cuatro muestras en EE. UU.
    IDX.forEach(([k, , , c], i) => {
      const tt2 = t + 0.2 + i * 1.6;
      ctx.show(rows[i], tt2, { x: -20, y: 0, d: 0.5 });
      if (i) { ctx.M.to(C(IDX[i - 1][0]), { attr: { fill: '#c7d3dc' }, duration: 0.3 }, tt2); ctx.M.to(rows[i - 1], { opacity: 0.55, duration: 0.3 }, tt2); }
      ctx.M.to(C(k), { attr: { fill: c }, duration: 0.5, stagger: 0.002 }, tt2 + 0.1);
      ctx.sfx(tt2, 'tick');
    });
    const tEnd = t + 0.2 + 4 * 1.6;
    ctx.M.to(C('nq'), { attr: { fill: '#c7d3dc' }, duration: 0.3 }, tEnd);
    ctx.M.to(C('sp'), { attr: { fill: '#1A84C4' }, duration: 0.4 }, tEnd + 0.1);
    ctx.M.to(rows, { opacity: 1, duration: 0.3 }, tEnd);
    ctx.valu.set(t + 0.3, { lookX: -0.6, lookY: 0.2, follow: 0 }, 0.5);
    t = ctx.stop(tEnd + 0.8);
    // clic 2: Alemania y México
    rows2.forEach((r, i) => ctx.show(r, t + 0.2 + i * 0.8, { x: -20, y: 0, d: 0.5 }));
    ctx.sfx(t + 0.2, 'tick'); ctx.sfx(t + 1.0, 'tick');
    ctx.valu.set(t + 0.3, { lookX: -0.2, lookY: -0.2 }, 0.5);
    t = ctx.stop(t + 2.4);
    // clic 3: la idea
    showCard(ctx, note, t + 0.1);
    ctx.valu.set(t + 0.2, { follow: 1, lookX: 0, lookY: 0 }, 0.4);
    ctx.valu.act(t + 0.8, 'nod', 1.0);
    return ctx.stop(t + 2.0);
  },
};

// ---------- s17 · Ahora sí: fondos indexados ----------
const s17 = {
  build(ctx, t) {
    const { el } = open(ctx, t, {
      id: 's17', pal: 'gallery', ...galleryBg(2, { shift: 420, dist: 13 }), noScrim: true,
      html: `<div class="nowyes"><div class="k">Ahora sí:</div><h2 class="t-display">${ml(['Fondos', 'indexados'])}</h2><div class="eq"><span class="chip">${icon('users', 26)} Un fondo</span><b>+</b><span class="chip">${icon('chart', 26)} Un índice</span><b>=</b><span class="chip solid">${icon('basket', 26)} Fondo indexado</span></div></div>`,
    });
    cam(ctx, 'gallery', t + 0.3, camPed(2, { shift: 420, dist: 11, az: 8 }), 3.4, 'inout');
    const box = el.querySelector('.nowyes');
    ctx.show(box.querySelector('.k'), t + 0.8, { y: 14 });
    ctx.reveal(box.querySelector('h2'), t + 1.0, { d: 1.1 });
    ctx.show([...box.querySelectorAll('.eq > *')], t + 1.9, { y: 16, st: 0.25, d: 0.5 });
    ctx.sfx(t + 1.0, 'whoosh'); ctx.sfx(t + 3.1, 'chime');
    ctx.M.fromTo(ctx.sets.gallery.S, { spin: 0 }, { spin: 1, duration: 1.6, ease: 'inout', immediateRender: false }, t + 2.4);
    ctx.valu.act(t + 3.0, 'cheer', 1.2);
    return ctx.stop(t + 4.0);
  },
};

// ---------- s18 · El índice marca las reglas ----------
const CAMR = { az: 0, el: 10, dist: 23, tx: 1.0, ty: 2.3, tz: 0, shift: 0 };
const s18 = {
  build(ctx, t) {
    const I = ctx.sets.index.S;
    const I0 = { rep: 1, build: 0, you: 0, crowd: 0, cols: 0, idx: 0, l_a: 0, l_b: 0, l_c: 0, l_i: 0, l_w: 0, l_rule: 0, l_fund: 0, l_you: 0, l_crowd: 0 };
    const { el, tt, qa } = open(ctx, t, {
      id: 's18', title: 'El índice marca las reglas', kick: `${Q[0]} · ${Q[1]} · Fondo indexado`, pal: 'mint', sets: ['index'], curtain: '#ffffff',
      camFrom: { ...CAMR, dist: 30, az: -12, ...I0 },
      html: ccard({ h: 'Fondo indexado', ic: 'basket', cc: '#1E9FB0', style: 'left:96px;top:830px;width:1240px', p: 'El índice marca las reglas; <b>el fondo construye la cartera</b>.' }) +
        ccard({ h: 'Replicar el índice', ic: 'swap', cc: '#1E9FB0', style: 'left:96px;top:830px;width:1240px', p: 'El índice define <b>activos y pesos</b> (A, B, C); el fondo invierte para <b>copiarlos</b>.' }) +
        ccard({ h: 'Tú', ic: 'user', cc: '#24C5CB', style: 'left:96px;top:830px;width:1240px', p: 'Entregas tu <b>capital</b> y recibes <b>participaciones</b> del fondo.' }) +
        ccard({ h: 'Propiedad colectiva', ic: 'users', cc: '#1E9FB0', style: 'left:96px;top:780px;width:1240px', p: 'Muchos inversionistas mantienen la <b>misma cartera del índice</b>. Tu resultado depende de los <b>activos, costos y seguimiento</b>.' }),
    });
    const cs = qa('.card.cc');
    cam(ctx, 'index', t + 0.3, CAMR, 2.8, 'inout');
    setS(ctx, 'index', t + 1.4, { l_rule: 1 }, 0.5);
    showCard(ctx, cs[0], t + 1.6);
    t = ctx.stop(Math.max(tt, t + 3.0));
    ctx.hide(cs[0], t, 0.4);
    ctx.M.to(I, { build: 1, duration: 2.4, ease: 'inout' }, t + 0.4);
    setS(ctx, 'index', t + 1.0, { l_fund: 1 }, 0.5);
    [0, 1, 2].forEach((i) => ctx.sfx(t + 0.5 + i * 0.8, 'pop'));
    showCard(ctx, cs[1], t + 0.9);
    ctx.valu.set(t + 0.3, { lookX: -0.4, lookY: 0.3, follow: 0 }, 0.5);
    t = ctx.stop(t + 3.6);
    ctx.hide(cs[1], t, 0.4);
    setS(ctx, 'index', t, { l_rule: 0, l_fund: 0 }, 0.3);
    cam(ctx, 'index', t, { ...CAMR, az: -14, tx: 4.6, dist: 18 }, 1.6, 'inout');
    ctx.M.to(I, { you: 1, duration: 2.6, ease: 'none' }, t + 0.4);
    setS(ctx, 'index', t + 0.8, { l_you: 1 }, 0.5);
    ctx.sfx(t + 1.4, 'clink'); ctx.sfx(t + 2.6, 'pop');
    showCard(ctx, cs[2], t + 0.9);
    t = ctx.stop(t + 3.6);
    ctx.hide(cs[2], t, 0.4);
    setS(ctx, 'index', t, { l_you: 0 }, 0.3);
    setS(ctx, 'index', t + 1.2, { l_rule: 1, l_fund: 1 }, 0.4);
    cam(ctx, 'index', t, CAMR, 1.6, 'inout');
    ctx.M.to(I, { crowd: 1, duration: 1.4, ease: 'none' }, t + 0.4);
    setS(ctx, 'index', t + 1.2, { l_crowd: 1 }, 0.5);
    ctx.sfx(t + 0.5, 'boing');
    showCard(ctx, cs[3], t + 1.0);
    ctx.valu.set(t + 0.3, { lookX: 0, lookY: 0, follow: 1 }, 0.5);
    ctx.valu.act(t + 2.0, 'nod', 1.0);
    return ctx.stop(t + 3.6);
  },
};

// ---------- s19 · Historia ----------
const s19 = {
  build: (ctx, t) => historyScene(ctx, t, {
    id: 's19', title: 'Historia de los fondos indexados', kick: Q[2], story: 'idx',
    intro: { h: 'Una pregunta incómoda', p: 'Todo empezó con una duda sobre los costos de intentar ganarle al mercado.' },
    cards: [
      { h: 'La pregunta', p: '¿Vale la pena pagar <b>más comisiones</b> por intentar superar al mercado, si la mayoría no lo logra de forma constante?' },
      { h: 'La propuesta', p: 'Seguir un <b>índice</b> con <b>menores costos</b>, en lugar de elegir ganadores.' },
      { h: '1976 · John Bogle, Vanguard', p: 'Abre la estrategia a inversionistas individuales: el <b>Vanguard 500 Index Fund</b> busca seguir al <b>S&P 500</b>.' },
    ],
    close: '<b>Una idea:</b> capturar el mercado en lugar de elegir ganadores.',
  }),
};

// ---------- s20 · Ventajas y desventajas ----------
const s20 = {
  build: (ctx, t) => balanceScene(ctx, t, {
    id: 's20', title: 'Ventajas y desventajas: el motivo', kick: Q[3], item: 2, pal: 'mint',
    L: { h: 'Ventajas', items: ['<span class="mot">Menos selección activa →</span> costos <b>generalmente menores</b>', '<span class="mot">Exposición a varios activos →</span> <b>menor dependencia</b> de una sola empresa'] },
    R: { h: 'Desventajas', items: ['<span class="mot">Sigue reglas fijas →</span> <b>no busca superar</b> al índice', '<span class="mot">Sigue al índice →</span> <b>también participa en sus caídas</b>'] },
    seq: [{ L: [0], R: [0], tilt: 0 }, { L: [1] }, { R: [1], note: 1, endTilt: 0 }],
    note: '<b>Diversificar no elimina</b> el riesgo de mercado.',
  }),
};

// ---------- s21 · Ejemplos de fondos indexados ----------
const s21 = {
  build(ctx, t) {
    const rows = [
      { c: '#1A84C4', n: ['Vanguard 500 Index Fund', 'S&P 500', 'Grandes empresas de EE. UU.'], w: [420, 260, 440] },
      { c: '#2F8FD8', n: ['Indexado de bonos', 'Índice de renta fija', 'Cartera de bonos'], w: [420, 260, 440] },
      { c: '#2E9E7A', n: ['Indexado internacional', 'Mercados del exterior', 'Exposición fuera de EE. UU.'], w: [420, 260, 440] },
      { c: '#2E8B57', n: ['Indexado en México', 'S&P/BMV IPC', 'Acciones mexicanas'], w: [420, 260, 440] },
    ];
    const { el, tt, qa } = open(ctx, t, {
      id: 's21', title: 'Ejemplos de fondos indexados', kick: Q[4], pal: 'mint', ...galleryBg(2),
      html: `<div class="fhead" style="left:96px;top:262px"><span style="width:420px">Fondo</span><span style="width:260px">Sigue al índice</span><span style="width:440px">Exposición</span></div>` + flowHTML(rows, { top: 320, gap: 132 }) +
        ccard({ cls: 'fnote', cc: '#1E9FB0', style: 'left:96px;top:880px;width:1240px', p: '<b>Cambia el índice:</b> cambia la exposición y el riesgo.' }),
    });
    galleryDrift(ctx, t, 2);
    const fr = qa('.frow'), head = el.querySelector('.fhead'), note = el.querySelector('.fnote');
    ctx.show(head, t + 1.2, { y: 10 });
    showCard(ctx, note, t + 1.4);
    t = ctx.stop(Math.max(tt, t + 2.6));
    showFlow(ctx, fr[0], t + 0.1); showFlow(ctx, fr[1], t + 1.3);
    ctx.valu.set(t + 0.3, { lookX: -0.5, lookY: 0.3, follow: 0 }, 0.5);
    t = ctx.stop(t + 2.8);
    showFlow(ctx, fr[2], t + 0.1); showFlow(ctx, fr[3], t + 1.3);
    ctx.valu.set(t + 0.3, { lookY: -0.1 }, 0.5);
    ctx.valu.act(t + 2.4, 'nod', 1.0);
    return ctx.stop(t + 3.4);
  },
};

export default { s08, s09, s10, s11, s12, s13, s14, s15, s16, s17, s18, s19, s20, s21 };
