// Bloque B del M5 · Parte 2: capítulo 2 ★ «Las cinco fuerzas de Porter» (castillo con flechas) y capítulo 3
// «La calidad en números» (noche turquesa: balanza, razones con semáforo, tablero de salud, DuPont, métricas por sector).
import { icon } from '../ui.js';
import { cam, setS, ccard, showCard, open, chapterCover, lbOff, tableHTML, showRows } from './common.js';
import { BK_CAM } from '../world/bakery.js';
import { CS_CAM, FORCES } from '../world/castle.js';
import { SC_CAM } from '../world/scale.js';
import { simSlide } from './simslide.js';
import { money } from './sim.js';
import { gaugeSVG, setGauge } from './viz.js';
import { E, KD0 } from '../fin.js';
import { bakeryZero, castleZero, scaleFull, ratioHTML, showRatio } from './parts.js';

const GREEN = '#2E9E7A', AMBER = '#F2A33A', RED = '#E8492F', GOLD = '#D9A441';

// ======================= Capítulo 2 · ★ Las cinco fuerzas de Porter =======================
const FDESC = ['Guerras de precios, publicidad e innovación. Si es intensa, erosiona los márgenes de todos, incluso de los más eficientes.', 'Si las barreras de entrada son bajas, llegan más competidores y limitan lo que se puede cobrar.', 'Alternativas que cubren la misma necesidad ponen un techo al precio.', 'Proveedores fuertes exigen más por sus insumos.', 'Clientes fuertes piden precios más bajos o mejores condiciones.'];
const FIC = ['bolt', 'arrow', 'swap', 'truck', 'users'];
const forceRows = (rate) => `<div class="card glass frc" style="left:96px;top:250px;width:760px"><h5>${icon('shield', 22, 2)} Las cinco fuerzas <small>${rate ? 'panaderías artesanales' : 'Porter (1979 · 2008)'}</small></h5>${FORCES.map(([n, , c], i) => `<div class="fq" style="--fc:${c}"><span class="fi">${icon(FIC[i], 24, 2)}</span><div><b>${n}</b><small>${rate ? rate[i][1] : FDESC[i]}</small></div>${rate ? `<em class="fz ${rate[i][2]}">${rate[i][0]}</em>` : ''}</div>`).join('')}</div>`;

const o03 = {
  build(ctx, t) {
    const r = chapterCover(ctx, t, { id: 'o03', n: 2, title: ['Las cinco fuerzas', 'de Porter'], sub: 'Michael Porter (Harvard, 1979 y 2008): cinco fuerzas moldean la rentabilidad de toda una industria.', kick: 'Capítulo 2 · complementario', pal: 'dusk', sets: ['castle'], camFrom: castleZero({ ...CS_CAM.coverIn }), chips: ['Rivalidad', 'Nuevos competidores', 'Sustitutos', 'Proveedores', 'Clientes'], look: 'analyst' });
    setS(ctx, 'castle', r.t0, castleZero({ src1: 1, src2: 1 }), 0.4);
    cam(ctx, 'castle', r.t0 + 0.4, CS_CAM.cover, 3.6, 'inout');
    t = ctx.stop(r.ready);
    lbOff(ctx, t);
    cam(ctx, 'castle', t + 0.2, CS_CAM.forces, 2.4, 'inout');
    setS(ctx, 'castle', t + 0.8, { fon: 1, f0: 0.6, f1: 0.6, f2: 0.6, f3: 0.6, f4: 0.6 }, 1.2, 'out');
    ctx.sfx(t + 0.8, 'whoosh');
    ctx.valu.act(t + 1.0, 'nod', 1.0);
    return ctx.stop(t + 3.0);
  },
};

const o04 = {
  build(ctx, t) {
    const html = `<div class="card glass pev" style="left:96px;top:250px;width:760px"><h5>${icon('chart', 22, 2)} La industria importa <small>Porter (2008) · ROIC promedio 1992-2006</small></h5>
        <div class="pb"><span>Bebidas gaseosas y software empaquetado</span><i style="--w:100%"></i><b>≈ 6×</b></div><div class="pb lo"><span>Aerolíneas</span><i style="--w:16.5%"></i><b>1×</b></div>
        <p>La rentabilidad promedio cambia muchísimo entre industrias: <b>la industria importa tanto como la gestión</b>.</p></div>` + forceRows();
    const { el, tt, q, qa } = open(ctx, t, { id: 'o04', title: 'Las cinco fuerzas', kick: 'Porter · complementario', pal: 'dusk', sets: ['castle'], html, camFrom: castleZero({ ...CS_CAM.forces, src1: 1, src2: 1 }), look: 'analyst' });
    setS(ctx, 'castle', t, castleZero({ src1: 1, src2: 1, fon: 0 }), 0.4);
    cam(ctx, 'castle', t + 0.2, CS_CAM.forces, 2.0, 'inout');
    const pe = q('.pev');
    ctx.show(pe, t + 0.9, { y: 30 });
    ctx.M.fromTo(qa('.pev .pb i'), { scaleX: 0 }, { scaleX: 1, duration: 1.0, ease: 'out', stagger: 0.4, immediateRender: false }, t + 1.3);
    ctx.valu.act(t + 2.0, 'point', 1.2);
    t = ctx.stop(Math.max(tt, t + 2.8));
    ctx.hide(pe, t, 0.4);
    const fc = q('.frc'), fq = qa('.fq');
    ctx.show(fc, t + 0.3, { x: -30, y: 0 });
    ctx.M.set(fq, { autoAlpha: 0 }, t);
    setS(ctx, 'castle', t + 0.1, { fon: 1, fv0: 1, fv1: 0, fv2: 0, fv3: 0, fv4: 0, f0: 0.85, l_f0: 1 }, 1.0, 'out');
    ctx.show(fq[0], t + 0.6, { x: -20, y: 0 });
    ctx.sfx(t + 0.4, 'whoosh');
    t = ctx.stop(t + 1.8);
    setS(ctx, 'castle', t, { fv1: 1, fv2: 1, f1: 0.7, f2: 0.7, l_f1: 1, l_f2: 1 }, 1.0, 'out');
    ctx.show([fq[1], fq[2]], t + 0.3, { x: -20, y: 0, st: 0.3 });
    ctx.sfx(t + 0.2, 'whoosh');
    t = ctx.stop(t + 1.8);
    setS(ctx, 'castle', t, { fv3: 1, fv4: 1, f3: 0.7, f4: 0.7, l_f3: 1, l_f4: 1 }, 1.0, 'out');
    ctx.show([fq[3], fq[4]], t + 0.3, { x: -20, y: 0, st: 0.3 });
    ctx.sfx(t + 0.2, 'whoosh');
    ctx.valu.act(t + 0.8, 'nod', 1.0);
    return ctx.stop(t + 2.0);
  },
};

// ---------- o05 · Las cinco fuerzas (simulador) ----------
const P_AIR = { f0: 9, f1: 5, f2: 5, f3: 9, f4: 8, grow: 0 }, P_SOFT = { f0: 5, f1: 3, f2: 3, f3: 2, f4: 3, grow: 0 }, P_MID = { f0: 5, f1: 5, f2: 5, f3: 5, f4: 5, grow: 0 };
const o05 = {
  build(ctx, t, S) {
    const zones = [[0, 0.35, RED], [0.35, 0.65, AMBER], [0.65, 1, GREEN]];
    const vis = `<div class="porter glass" data-hot><div class="pt-bars">${FORCES.map(([n, , c], i) => `<div class="ptb" style="--fc:${c}"><span>${icon(FIC[i], 22, 2)} ${n}</span><i><s></s></i><b class="ptv${i}">5</b></div>`).join('')}<p class="pt-g">La industria crece rápido: <b>+2</b> a nuevos competidores</p></div>
      <div class="pt-gauge"><h5>Atractivo de la industria</h5>${gaugeSVG({ w: 400, zones, ticks: [[0, '0'], [0.5, '50'], [1, '100']] })}<b class="pt-a">0</b><span class="pt-z"></span><small>Tablero ilustrativo: más fuerza, más presión sobre los márgenes.</small></div></div>`;
    const sim = {
      kind: 'custom', custom: vis, state0: { ...P_MID },
      controls: FORCES.map(([n], i) => ({ k: 'f' + i, label: n, min: 1, max: 10, step: 1, dec: 0, unit: '' })),
      toggles: [{ k: 'grow', label: 'La industria crece rápido' }],
      buttons: [{ label: 'Aerolínea', st: { ...P_AIR } }, { label: 'Software empaquetado', st: { ...P_SOFT } }],
      steps: [{ ...P_MID }, { ...P_AIR }, { ...P_SOFT }, { grow: 1 }],
      compute: (st) => { const f = [st.f0, Math.min(10, st.f1 + 2 * (st.grow ? 1 : 0)), st.f2, st.f3, st.f4], mean = f.reduce((a, b) => a + b, 0) / 5; return { f, a: 100 * (1 - (mean - 1) / 9) }; },
      render: (box, v, st) => {
        box.querySelectorAll('.ptb').forEach((b, i) => { b.querySelector('s').style.width = (v.f[i] * 10).toFixed(1) + '%'; b.querySelector('b').textContent = Math.round(v.f[i] * 10) / 10; });
        box.querySelector('.pt-g').classList.toggle('on', !!st.grow);
        setGauge(box.querySelector('.gauge'), v.a / 100);
        box.querySelector('.pt-a').textContent = Math.round(v.a);
        const z = v.a >= 65 ? ['Muy atractiva', 'up'] : v.a >= 35 ? ['Regular', 'warn'] : ['Poco atractiva', 'dn'];
        const e = box.querySelector('.pt-z'); e.textContent = z[0]; e.className = 'pt-z ' + z[1];
      },
      drive: (v) => { const c = ctx.sets.castle; if (!c || !c.drive) return; c.drive.on = 1; c.drive.moat = 0.35; c.drive.src = [0, 1, 1, 0, 0]; c.drive.f = v.f.map((x) => (x - 1) / 9); },
      release: () => { const c = ctx.sets.castle; if (c && c.drive) c.drive.on = 0; },
    };
    return simSlide(ctx, t, S, sim, { pal: 'dusk', sets: ['castle'], camFrom: castleZero({ ...CS_CAM.forces, shift: 470, fon: 1, src1: 1, src2: 1 }), cls: 'porsc',
      intro: (ctx, el) => { setS(ctx, 'castle', t, castleZero({ fon: 1, src1: 1, src2: 1, l_f0: 1, l_f1: 1, l_f2: 1, l_f3: 1, l_f4: 1 }), 0.4); cam(ctx, 'castle', t + 0.3, { ...CS_CAM.forces, dist: 60, shift: 480 }, 2.0); ctx.show(el.querySelector('.porter'), t + 1.0, { y: 30 }); },
      beat: (ctx, el, tb, i) => { ctx.valu.act(tb + 0.3, i === 1 ? 'shake' : i === 2 ? 'cheer' : 'think', 1.1); } });
  },
};

// ---------- o06 · La Espiga frente a las cinco fuerzas ----------
const RATE = [['Moderada-alta', 'Muchas panaderías locales e industriales compiten por el mismo cliente.', 'warn'], ['Alta', 'Abrir una panadería pequeña cuesta poco.', 'dn'], ['Significativa', 'Supermercados y pan empaquetado.', 'warn'], ['Moderado', 'Sujeto a la volatilidad del precio de la harina.', 'mid'], ['Bajo', 'Bajo poder individual, aunque como grupo son sensibles al precio.', 'up']];
const o06 = {
  build(ctx, t) {
    const html = forceRows(RATE) + ccard({ cls: 'pcon', ic: 'shield', h: 'Conclusión', p: 'En una industria así, el <b>ROIC de 18.3 %</b> de La Espiga depende sobre todo de <b>su marca y la lealtad de sus clientes</b> —su foso— más que de la industria.', style: 'left:96px;top:250px;width:760px' });
    const { el, tt, q, qa } = open(ctx, t, { id: 'o06', title: 'La Espiga frente a las cinco fuerzas', kick: 'Porter · aplicación', pal: 'dusk', sets: ['castle'], html, camFrom: castleZero({ ...CS_CAM.forces, src1: 1, src2: 1 }), look: 'analyst' });
    const fc = q('.frc'), fq = qa('.fq');
    setS(ctx, 'castle', t, castleZero({ src1: 1, src2: 1, fon: 1, fv0: 1, fv1: 0, fv2: 0, fv3: 0, fv4: 0, f0: 0.7, l_f0: 1 }), 0.8);
    cam(ctx, 'castle', t + 0.2, CS_CAM.forces, 2.0, 'inout');
    ctx.show(fc, t + 0.9, { x: -30, y: 0 });
    ctx.M.set(fq, { autoAlpha: 0 }, t);
    ctx.show(fq[0], t + 1.2, { x: -20, y: 0 });
    ctx.valu.act(t + 1.8, 'point', 1.2);
    t = ctx.stop(Math.max(tt, t + 2.6));
    setS(ctx, 'castle', t, { fv1: 1, fv2: 1, f1: 0.85, f2: 0.7, l_f1: 1, l_f2: 1, atk: 0.5 }, 1.0, 'out');
    ctx.show([fq[1], fq[2]], t + 0.3, { x: -20, y: 0, st: 0.3 });
    t = ctx.stop(t + 1.8);
    setS(ctx, 'castle', t, { fv3: 1, fv4: 1, f3: 0.5, f4: 0.3, l_f3: 1, l_f4: 1 }, 1.0, 'out');
    ctx.show([fq[3], fq[4]], t + 0.3, { x: -20, y: 0, st: 0.3 });
    t = ctx.stop(t + 1.8);
    ctx.hide(fc, t, 0.4);
    setS(ctx, 'castle', t, { l_f0: 0, l_f1: 0, l_f2: 0, l_f3: 0, l_f4: 0, l_moat: 1 }, 0.6);
    cam(ctx, 'castle', t + 0.2, { ...CS_CAM.moat, dist: 36, shift: 540 }, 1.8, 'inout');
    showCard(ctx, q('.pcon'), t + 0.5);
    ctx.valu.act(t + 1.0, 'cheer', 1.1);
    return ctx.stop(t + 2.4);
  },
};

// ======================= Capítulo 3 · La calidad en números (noche turquesa) =======================
const s12 = {
  build(ctx, t) {
    const r = chapterCover(ctx, t, { id: 's12', n: 3, title: ['La calidad', 'en números'], sub: 'Cuatro familias de razones financieras, primero en términos técnicos y luego con la panadería.', pal: 'photo', sets: ['scale'], camFrom: { ...SC_CAM.front, dist: 16, ty: 4.2, az: 24, ...scaleFull() }, chips: ['Liquidez', 'Endeudamiento', 'Eficiencia', 'Rentabilidad'], look: 'analyst' });
    cam(ctx, 'scale', r.t0 + 0.4, { ...SC_CAM.front, dist: 34, shift: 520 }, 3.6, 'inout');
    t = ctx.stop(r.ready);
    lbOff(ctx, t);
    setS(ctx, 'scale', t + 0.3, { l_A: 1, l_P: 1 }, 0.6);
    ctx.valu.act(t + 0.5, 'nod', 1.0);
    ctx.valu.say(t + 0.9, 'Más una métrica <em>propia de cada industria</em>.', { side: 'top', w: 360, dx: -60 });
    return ctx.stop(t + 2.6);
  },
};

const s13 = {
  build(ctx, t) {
    const html = ccard({ cls: 'bal', ic: 'scale', h: 'Balance General · Año 2', kv: [['Activo total', '$988,500'], ['Pasivo total', '$365,000'], ['Capital contable', '$623,500']], chips: ['Activo = pasivo + capital'], style: 'left:96px;top:250px;width:640px' }) +
      tableHTML([['Ventas', E.sales, null, 'top'], ['Costo de ventas', -E.cogs, null, 'neg'], ['Utilidad bruta', E.sales - E.cogs, null, 'sub'], ['Gastos de operación', -E.opex, null, 'neg'], ['Utilidad de operación', E.ebit, null, 'sub'], ['Gastos financieros', -E.int, null, 'neg'], ['Impuestos (30 %)', -(E.ebit - E.int) * E.tax, null, 'neg'], ['Utilidad neta', E.ni, null, 'total']], { cols: ['Año 2'], h0: 'Estado de Resultados', style: 'left:96px;top:250px;width:700px' });
    const { el, tt, q } = open(ctx, t, { id: 's13', title: 'La Espiga en números', kick: 'La calidad en números · cifras del Módulo 4', pal: 'photo', sets: ['scale'], html, camFrom: { ...SC_CAM.front, dist: 34, shift: 520, ...scaleFull() }, look: 'analyst' });
    cam(ctx, 'scale', t + 0.3, { ...SC_CAM.front, dist: 32, shift: 540 }, 2.0, 'inout');
    setS(ctx, 'scale', t + 0.8, { l_A: 1, l_P: 1 }, 0.6);
    showCard(ctx, q('.bal'), t + 0.9);
    ctx.valu.act(t + 1.8, 'point', 1.2);
    t = ctx.stop(Math.max(tt, t + 2.6));
    const tb = q('.ntable');
    ctx.hide(q('.bal'), t, 0.4);
    ctx.show(tb, t + 0.4, { y: 20 });
    showRows(ctx, tb, [0, 1, 2, 3, 4, 5, 6, 7], t + 0.6, { st: 0.3 });
    ctx.valu.act(t + 2.4, 'nod', 1.0);
    return ctx.stop(t + 3.8);
  },
};

const s14 = {
  build(ctx, t) {
    const html = ccard({ cls: 'ldef', ic: 'drop', h: 'Liquidez', p: '¿Puede cubrir sus obligaciones de <b>corto plazo</b> con su activo circulante: efectivo, cuentas por cobrar e inventarios?', style: 'left:96px;top:250px;width:720px' }) +
      ratioHTML({ k: 'Razón circulante', ic: 'drop', num: ['Activo circulante', 428500], den: ['Pasivo circulante', 145000], res: 2.96, min: 0, max: 4, zones: [[0, 1, RED, 'Riesgo'], [1, 1.5, AMBER, 'Justa'], [1.5, 4, GREEN, 'Sana']], ticks: [[1, '1'], [1.5, '1.5'], [2, '2'], [3, '3']], note: 'Referencia habitual: de 1.5 a 2.0. Si la quincena cuesta 145,000, tiene casi tres veces esa cantidad.', style: 'left:96px;top:250px;width:720px' }) +
      ratioHTML({ k: 'Prueba ácida', ic: 'bread', num: ['Activo circulante − inventarios', 288500], den: ['Pasivo circulante', 145000], res: 1.99, min: 0, max: 3, zones: [[0, 0.7, RED, 'Riesgo'], [0.7, 1, AMBER, 'Justa'], [1, 3, GREEN, 'Sana']], ticks: [[0.7, '0.7'], [1, '1'], [2, '2']], note: 'Aunque no vendiera un solo pan, cubriría sus deudas inmediatas.', style: 'left:96px;top:584px;width:760px', cls: 'acid' });
    const { el, tt, q, qa } = open(ctx, t, { id: 's14', title: 'Liquidez', kick: 'La calidad en números · corto plazo', pal: 'photo', sets: ['scale'], html, camFrom: { ...SC_CAM.front, dist: 32, shift: 540, ...scaleFull() }, look: 'analyst' });
    cam(ctx, 'scale', t + 0.3, { ...SC_CAM.front, dist: 30, shift: 660, ty: 5.2 }, 2.0, 'inout');
    setS(ctx, 'scale', t + 0.8, { hlC: 1, l_a0: 1, l_a1: 1, l_a2: 1, l_p0: 1 }, 0.8);
    showCard(ctx, q('.ldef'), t + 0.9);
    ctx.valu.act(t + 1.8, 'point', 1.2);
    t = ctx.stop(Math.max(tt, t + 2.6));
    ctx.hide(q('.ldef'), t, 0.4);
    const rs = qa('.ratio');
    showRatio(ctx, rs[0], t + 0.3);
    ctx.valu.act(t + 1.6, 'nod', 1.0);
    t = ctx.stop(t + 2.6);
    setS(ctx, 'scale', t, { l_a2: 0 }, 0.4);
    showRatio(ctx, rs[1], t + 0.2);
    ctx.valu.act(t + 1.4, 'cheer', 1.0);
    return ctx.stop(t + 2.6);
  },
};

const s15 = {
  build(ctx, t) {
    const html = ccard({ cls: 'ddef', ic: 'bank', h: 'Endeudamiento', p: 'Qué parte de los activos financian <b>terceros</b> y qué parte los <b>accionistas</b>: la solvencia de largo plazo.', style: 'left:96px;top:250px;width:720px' }) +
      ratioHTML({ k: 'Deuda a capital', ic: 'bank', num: ['Pasivo total', 365000], den: ['Capital contable', 623500], res: 0.59, min: 0, max: 3, zones: [[0, 1.5, GREEN, 'Moderado'], [1.5, 2, AMBER, 'Alto'], [2, 3, RED, 'Excesivo']], ticks: [[0.5, '0.5'], [1, '1'], [1.5, '1.5'], [2, '2']], note: 'Por cada peso propio debe 59 centavos. Referencia: de 0.5 a 1.5.', style: 'left:96px;top:250px;width:720px' }) +
      ratioHTML({ k: 'Cobertura de intereses', ic: 'percent', num: ['Utilidad de operación', 230000], den: ['Gastos financieros', 25000], res: 9.2, dec: 1, min: 0, max: 12, zones: [[0, 1.5, RED, 'Peligro'], [1.5, 3, AMBER, 'Vigilancia'], [3, 5, GOLD, 'Justa'], [5, 12, GREEN, 'Holgada']], ticks: [[1.5, '1.5'], [3, '3'], [5, '5'], [9.2, '9.2']], note: 'Cómoda, aunque un ciclo de alza de tasas (Parte 1) podría reducirla mucho.', style: 'left:96px;top:584px;width:760px' });
    const { el, tt, q, qa } = open(ctx, t, { id: 's15', title: 'Endeudamiento', kick: 'La calidad en números · largo plazo', pal: 'photo', sets: ['scale'], html, camFrom: { ...SC_CAM.front, dist: 30, shift: 560, ...scaleFull({ hlC: 0 }) }, look: 'analyst' });
    setS(ctx, 'scale', t, { hlC: 0, l_a0: 0, l_a1: 0, l_a2: 0, l_A: 0 }, 0.5);
    cam(ctx, 'scale', t + 0.3, { ...SC_CAM.right, dist: 31, ty: 5.0, shift: 440 }, 2.0, 'inout');
    setS(ctx, 'scale', t + 0.8, { l_p0: 1, l_p2: 1, l_k0: 1, l_k1: 1 }, 0.8);
    showCard(ctx, q('.ddef'), t + 0.9);
    ctx.valu.act(t + 1.8, 'point', 1.2);
    t = ctx.stop(Math.max(tt, t + 2.6));
    ctx.hide(q('.ddef'), t, 0.4);
    const rs = qa('.ratio');
    showRatio(ctx, rs[0], t + 0.3);
    t = ctx.stop(t + 2.6);
    showRatio(ctx, rs[1], t + 0.2);
    ctx.valu.act(t + 1.4, 'think', 1.4);
    return ctx.stop(t + 2.8);
  },
};

const s16 = {
  build(ctx, t) {
    const html = ccard({ cls: 'edef', ic: 'swap', h: 'Eficiencia', p: 'Qué tan bien aprovecha la empresa sus recursos. <b>Rotación de inventarios</b> = costo de ventas ÷ inventario promedio.', style: 'left:96px;top:250px;width:740px' }) +
      `<div class="card glass avg" style="left:96px;top:572px;width:740px"><span>Año 1<b>$120,000</b></span><i>+</i><span>Año 2<b>$140,000</b></span><i>÷ 2 =</i><span class="hot">Promedio<b>$130,000</b></span></div>` +
      ratioHTML({ k: 'Rotación de inventarios', ic: 'swap', num: ['Costo de ventas', 690000], den: ['Inventario promedio', 130000], res: 5.3, dec: 1, min: 0, max: 8, zones: [[0, 3, AMBER, 'Lenta'], [3, 8, GREEN, 'Sana']], ticks: [[3, '3'], [5.3, '5.3']], note: '365 ÷ 5.3 ≈ <b>69 días</b>: renueva su harina y su pan unas cinco veces al año. Razonable para perecederos.', style: 'left:96px;top:676px;width:740px' });
    const { el, tt, q } = open(ctx, t, { id: 's16', title: 'Eficiencia', kick: 'La calidad en números · rotación', pal: 'bakery', sets: ['bakery'], html, camFrom: { ...BK_CAM.counter, shift: 560, ...bakeryZero({ bake: 1 }) }, look: 'analyst' });
    setS(ctx, 'bakery', t, bakeryZero({ bake: 1, cust: 1 }), 0.5);
    cam(ctx, 'bakery', t + 0.3, { ...BK_CAM.counter, az: 4, dist: 18, ty: 2.6, shift: 600 }, 2.0, 'inout');
    setS(ctx, 'bakery', t + 1.0, { l_inv: 1 }, 0.6);
    showCard(ctx, q('.edef'), t + 0.9);
    ctx.valu.act(t + 1.8, 'point', 1.2);
    t = ctx.stop(Math.max(tt, t + 2.6));
    const av = q('.avg');
    ctx.show(av, t + 0.1, { y: 20 });
    ctx.show([...av.children], t + 0.3, { x: -14, y: 0, st: 0.18, d: 0.45 });
    showRatio(ctx, q('.ratio'), t + 1.4);
    ctx.valu.act(t + 2.6, 'nod', 1.0);
    return ctx.stop(t + 3.6);
  },
};

const s17 = {
  build(ctx, t) {
    const html = ratioHTML({ k: 'ROE · rentabilidad sobre el capital', ic: 'percent', num: ['Utilidad neta', 143500], den: ['Capital contable', 623500], res: 23.0, dec: 1, suf: ' %', min: 0, max: 40, zones: [[0, 5, RED, 'Baja'], [5, 10, AMBER, 'Justa'], [10, 40, GREEN, 'Sólida']], ticks: [[10, '10 %'], [20, 'ref. 20 %']], note: 'Siempre junto con la deuda: aquí la deuda a capital es 0.59, moderada.', style: 'left:96px;top:250px;width:740px' }) +
      ccard({ cls: 'nopat', ic: 'coins', h: 'NOPAT y capital invertido', kv: [['NOPAT', '230,000 × 0.70 = <b>161,000</b>'], ['Deuda con costo', '255,000'], ['Capital contable', '623,500'], ['Capital invertido', '<b>878,500</b>']], style: 'left:96px;top:250px;width:740px' }) +
      ratioHTML({ k: 'ROIC · rentabilidad sobre el capital invertido', ic: 'shield', num: ['NOPAT', 161000], den: ['Capital invertido', 878500], res: 18.3, dec: 1, suf: ' %', min: 0, max: 30, zones: [[0, 10, RED, 'Destruye valor'], [10, 12, AMBER, 'Justo'], [12, 30, GREEN, 'Crea valor']], ticks: [[10, 'WACC 10 %'], [18.3, '18.3 %']], note: 'Arriba de su costo de capital: la señal en números de que tiene un foso.', style: 'left:96px;top:584px;width:760px' });
    const { el, tt, q, qa } = open(ctx, t, { id: 's17', title: 'Rentabilidad', kick: 'La calidad en números · ROE y ROIC', pal: 'mint', sets: ['castle'], html, camFrom: castleZero({ ...CS_CAM.right, shift: 560, src1: 1, src2: 1 }), look: 'analyst' });
    setS(ctx, 'castle', t, castleZero({ src1: 1, src2: 1, moat: 0.35 }), 0.5);
    cam(ctx, 'castle', t + 0.3, { ...CS_CAM.right, shift: 560 }, 2.0, 'inout');
    const rs = qa('.ratio');
    showRatio(ctx, rs[0], t + 0.9);
    ctx.valu.act(t + 2.0, 'point', 1.2);
    t = ctx.stop(Math.max(tt, t + 3.0));
    ctx.hide(rs[0], t, 0.4);
    showCard(ctx, q('.nopat'), t + 0.4);
    t = ctx.stop(t + 1.8);
    showRatio(ctx, rs[1], t + 0.1);
    setS(ctx, 'castle', t + 0.8, { moat: 0.5, l_moat: 1 }, 1.4, 'inout');
    ctx.valu.act(t + 1.4, 'cheer', 1.1);
    return ctx.stop(t + 2.8);
  },
};

// ---------- s18 · Tablero de salud (simulador) ----------
const TILES = [['rc', 'Razón circulante', 'drop', 'AC ÷ PC'], ['pa', 'Prueba ácida', 'bread', '(AC − inventarios) ÷ PC'], ['dc', 'Deuda a capital', 'bank', 'pasivo ÷ capital'], ['ci', 'Cobertura de intereses', 'percent', 'utilidad de operación ÷ intereses'], ['rot', 'Rotación de inventarios', 'swap', 'costo de ventas ÷ inventario promedio'], ['roe', 'ROE', 'chart', 'utilidad neta ÷ capital'], ['roic', 'ROIC', 'shield', 'NOPAT ÷ capital invertido (WACC 10 %)']];
const zoneOf = {
  rc: (v) => (v >= 1.5 ? ['Sana', 'up'] : v >= 1 ? ['Justa', 'warn'] : ['Riesgo', 'dn']),
  pa: (v) => (v >= 1 ? ['Sana', 'up'] : v >= 0.7 ? ['Justa', 'warn'] : ['Riesgo', 'dn']),
  dc: (v) => (v <= 1.5 ? ['Moderada', 'up'] : v <= 2 ? ['Alta', 'warn'] : ['Excesiva', 'dn']),
  ci: (v) => (v >= 5 ? ['Holgada', 'up'] : v >= 3 ? ['Justa', 'mid'] : v >= 1.5 ? ['Vigilancia', 'warn'] : ['Peligro', 'dn']),
  rot: (v) => (v >= 3 ? ['Sana', 'up'] : ['Lenta', 'warn']),
  roe: (v) => (v >= 10 ? ['Sólida', 'up'] : v >= 5 ? ['Justa', 'warn'] : ['Baja', 'dn']),
  roic: (v) => (v > 12 ? ['Crea valor', 'up'] : v >= 10 ? ['Justo', 'warn'] : ['Destruye valor', 'dn']),
};
const fmtT = { rc: (v) => v.toFixed(2) + '×', pa: (v) => v.toFixed(2) + '×', dc: (v) => v.toFixed(2) + '×', ci: (v) => v.toFixed(1) + '×', rot: (v) => v.toFixed(1) + '×', roe: (v) => v.toFixed(1) + ' %', roic: (v) => v.toFixed(1) + ' %' };
const H0 = { dd: 0, rate: KD0, ebit: 230000, inv: 0 };
const s18 = {
  build(ctx, t, S) {
    const vis = `<div class="health" data-hot>${TILES.map(([k, n, ic, f]) => `<div class="ht glass" data-k="${k}"><div class="hh"><span class="hi">${icon(ic, 24, 2)}</span><b>${n}</b></div><b class="hv">0</b><span class="hz"></span><small>${f}</small></div>`).join('')}
      <div class="ht glass hx"><div class="hh"><span class="hi">${icon('coins', 24, 2)}</span><b>Intereses al año</b></div><b class="hv hint">$25,000</b><small>(deuda con costo + préstamo nuevo) × tasa</small></div></div>`;
    const sim = {
      kind: 'custom', custom: vis, state0: { ...H0 },
      controls: [{ k: 'dd', label: 'Préstamo nuevo (se queda en la caja)', min: 0, max: 500000, step: 10000, fmt: (v) => money(v) }, { k: 'rate', label: 'Tasa de la deuda', min: 4, max: 24, step: 0.1, unit: ' %', dec: 1 }, { k: 'ebit', label: 'Utilidad de operación', min: 100000, max: 320000, step: 5000, fmt: (v) => money(v) }, { k: 'inv', label: 'Inventario comprado a crédito', min: 0, max: 300000, step: 10000, fmt: (v) => money(v) }],
      buttons: [{ label: 'Préstamo de 300,000', st: { dd: 300000 } }, { label: 'Tasa 18 %', st: { rate: 18 } }],
      steps: [{ ...H0 }, { dd: 300000 }, { rate: 18 }, { ebit: 140000 }, { ...H0, inv: 150000 }],
      ctrlNote: 'Supuestos: el préstamo es de largo plazo y se queda en la caja; el inventario se paga a proveedores después; impuestos de 30 %.',
      compute: (st) => {
        const int = ((E.debt + st.dd) * st.rate) / 100;
        return { int, rc: (E.ca + st.dd + st.inv) / (E.cl + st.inv), pa: (E.ca - E.inv2 + st.dd) / (E.cl + st.inv), dc: (E.liab + st.dd + st.inv) / E.equity, ci: st.ebit / int,
          rot: E.cogs / ((E.inv1 + E.inv2 + st.inv) / 2), roe: (((st.ebit - int) * (1 - E.tax)) / E.equity) * 100, roic: ((st.ebit * (1 - E.tax)) / (E.debt + E.equity + st.dd)) * 100 };
      },
      render: (box, v) => {
        box.querySelectorAll('.ht[data-k]').forEach((tl) => {
          const k = tl.dataset.k, x = v[k], z = zoneOf[k](x);
          tl.querySelector('.hv').textContent = fmtT[k](x);
          const hz = tl.querySelector('.hz'); hz.textContent = z[0]; tl.className = 'ht glass ' + z[1];
        });
        box.querySelector('.hint').textContent = money(v.int);
      },
    };
    return simSlide(ctx, t, S, sim, { pal: 'photo', cls: 'healthsc', intro: (ctx, el) => { ctx.show([...el.querySelectorAll('.ht')], t + 1.0, { y: 24, st: 0.08, d: 0.5 }); },
      beat: (ctx, el, tb, i) => { ctx.valu.act(tb + 0.3, i === 3 ? 'shake' : i === 4 ? 'think' : 'nod', 1.1); } });
  },
};

// ---------- s19 · DuPont ----------
const s19 = {
  build(ctx, t) {
    const html = ccard({ cls: 'dpdef', ic: 'chart', h: 'El análisis DuPont', p: 'Desarrollado por la química DuPont a principios del siglo XX: descompone el ROE en <b>tres causas</b>.', html: '<div class="dpf">ROE = <span>margen neto</span> × <span>rotación de activos</span> × <span>multiplicador de capital</span></div>', style: 'left:96px;top:250px;width:1300px' }) +
      `<div class="dp3">${[['Margen neto', 'utilidad neta ÷ ventas', '143,500 ÷ 1,200,000', 11.96, ' %', 2, 'coins'], ['Rotación de activos', 'ventas ÷ activo total', '1,200,000 ÷ 988,500', 1.21, '×', 2, 'swap'], ['Multiplicador de capital', 'activo total ÷ capital', '988,500 ÷ 623,500', 1.59, '×', 2, 'bank']].map(([h, f, n, v, suf, dec, ic], i) => `${i ? '<i class="dpx">×</i>' : ''}<div class="dpc glass"><span class="ic">${icon(ic, 30, 1.9)}</span><b>${h}</b><small>${f}</small><em>${n}</em><strong class="dpv" data-v="${v}" data-s="${suf}" data-d="${dec}">0</strong></div>`).join('')}<i class="dpx">=</i><div class="dpc glass res"><span class="ic">${icon('percent', 30, 1.9)}</span><b>ROE</b><small>el mismo de antes</small><em>11.96 % × 1.21 × 1.59</em><strong class="dpr">23.0 %</strong></div></div>` +
      `<div class="why glass dpw"><b>Mezcla balanceada</b> de los tres factores, sin depender demasiado de la deuda.</div>`;
    const { el, tt, q, qa } = open(ctx, t, { id: 's19', title: 'El análisis DuPont', kick: 'La calidad en números · ¿de dónde sale el ROE?', pal: 'photo', sets: [], html, look: 'analyst' });
    showCard(ctx, q('.dpdef'), t + 0.9);
    ctx.show(qa('.dpf span'), t + 1.5, { y: 10, st: 0.2, d: 0.5 });
    ctx.valu.act(t + 1.8, 'point', 1.2);
    t = ctx.stop(Math.max(tt, t + 2.6));
    const cs = qa('.dpc:not(.res)');
    ctx.M.set(q('.dp3'), { autoAlpha: 1 }, t);
    cs.forEach((c, i) => { ctx.show(c, t + 0.2 + i * 0.4, { y: 30, s: 0.95 }); const v = c.querySelector('.dpv'); ctx.count(v, t + 0.5 + i * 0.4, 0, +v.dataset.v, 0.9, +v.dataset.d, '', v.dataset.s); });
    ctx.show(qa('.dpx').slice(0, 2), t + 0.6, { s: 0.5, y: 0, st: 0.4 });
    t = ctx.stop(t + 2.4);
    ctx.show(qa('.dpx')[2], t + 0.1, { s: 0.5, y: 0 });
    const res = q('.dpc.res');
    ctx.show(res, t + 0.3, { y: 30, s: 0.9, ease: 'back.out(1.6)' });
    ctx.count(res.querySelector('.dpr'), t + 0.6, 0, 23.0, 1.0, 1, '', ' %');
    ctx.show(q('.dpw'), t + 1.3, { y: 20 });
    ctx.sfx(t + 0.6, 'chime');
    ctx.valu.act(t + 1.0, 'cheer', 1.1);
    return ctx.stop(t + 2.6);
  },
};

// ---------- s20 · Tres caminos al mismo ROE (simulador) ----------
const LG = (o) => ({ lm: Math.log(o.m), lr: Math.log(o.r), lk: Math.log(o.k) });
const DP = { esp: { m: 11.958, r: 1.214, k: 1.5854 }, lux: { m: 25, r: 0.6, k: 1.5333 }, sup: { m: 2.5, r: 3, k: 3.0667 }, deb: { m: 8, r: 0.5, k: 5.75 } };
const s20 = {
  build(ctx, t, S) {
    const col = (cls, h, ic, sub) => `<div class="dpb ${cls}"><span class="ic">${icon(ic, 26, 2)}</span><b>${h}</b><div class="bt"><i></i></div><strong class="bv">0</strong><small>${sub}</small></div>`;
    const vis = `<div class="dupont glass" data-hot><div class="dpcols">${col('m', 'Margen neto', 'coins', 'centavos por peso vendido')}<i class="dpx">×</i>${col('r', 'Rotación', 'swap', 'ventas ÷ activos')}<i class="dpx">×</i>${col('k', 'Multiplicador', 'bank', 'activos ÷ capital')}<i class="dpx">=</i>
        <div class="dpres"><small>ROE</small><b class="dp-roe">0 %</b><span class="dp-dc"></span><span class="dp-tag"></span></div></div><p class="dp-path"></p></div>`;
    const sim = {
      // estado en logaritmos: al pasar de un camino a otro el ROE (producto) se mantiene en 23 % durante toda la transición
      kind: 'custom', custom: vis, state0: LG(DP.esp),
      controls: [{ k: 'lm', label: 'Margen neto', min: Math.log(1), max: Math.log(30), step: 0.001, fmt: (v) => Math.exp(v).toFixed(1) + ' %', minL: '1 %', maxL: '30 %' }, { k: 'lr', label: 'Rotación de activos', min: Math.log(0.3), max: Math.log(4), step: 0.001, fmt: (v) => Math.exp(v).toFixed(2) + '×', minL: '0.3', maxL: '4' }, { k: 'lk', label: 'Multiplicador de capital', min: 0, max: Math.log(7), step: 0.001, fmt: (v) => Math.exp(v).toFixed(2) + '×', minL: '1', maxL: '7' }],
      buttons: [{ label: 'La Espiga', st: LG(DP.esp) }, { label: 'Marca de lujo', st: LG(DP.lux) }, { label: 'Supermercado', st: LG(DP.sup) }, { label: 'Mucha deuda', st: LG(DP.deb) }],
      steps: [LG(DP.esp), LG(DP.lux), LG(DP.sup), LG(DP.deb)],
      compute: (st) => { const m = Math.exp(st.lm), r = Math.exp(st.lr), k = Math.exp(st.lk); return { roe: m * r * k, dc: k - 1, m, r, k }; },
      render: (box, v) => {
        const set = (c, x, max, txt) => { const b = box.querySelector('.dpb.' + c); b.querySelector('.bt i').style.height = Math.min(100, (x / max) * 100).toFixed(1) + '%'; b.querySelector('.bv').textContent = txt; };
        set('m', v.m, 30, v.m.toFixed(1) + ' %'); set('r', v.r, 4, v.r.toFixed(2) + '×'); set('k', v.k, 7, v.k.toFixed(2) + '×');
        box.querySelector('.dp-roe').textContent = v.roe.toFixed(1) + ' %';
        box.querySelector('.dp-dc').textContent = 'Deuda a capital: ' + v.dc.toFixed(2);
        const tg = box.querySelector('.dp-tag'), fr = v.k >= 3;
        tg.textContent = fr ? 'Frágil si suben las tasas' : 'Poca dependencia de la deuda'; tg.className = 'dp-tag ' + (fr ? 'dn' : 'up');
        const mx = Math.max(v.m / 12, v.r / 1.2, v.k / 1.6);
        box.querySelector('.dp-path').innerHTML = mx === v.m / 12 && v.m > 15 ? '<b>Camino del margen:</b> poder de fijación de precios, un foso.' : mx === v.r / 1.2 && v.r > 2 ? '<b>Camino de la rotación:</b> poco margen, mucho volumen.' : mx === v.k / 1.6 && v.k > 3 ? '<b>Camino de la deuda:</b> el ROE más frágil con tasas altas.' : '<b>Mezcla balanceada</b> de los tres factores.';
        ['m', 'r', 'k'].forEach((c) => box.querySelector('.dpb.' + c).classList.toggle('top1', (c === 'm' && v.m > 15) || (c === 'r' && v.r > 2) || (c === 'k' && v.k > 3)));
      },
    };
    return simSlide(ctx, t, S, sim, { pal: 'photo', cls: 'dpsc', intro: (ctx, el) => ctx.show(el.querySelector('.dupont'), t + 1.0, { y: 30 }),
      beat: (ctx, el, tb, i) => { ctx.valu.act(tb + 0.3, i === 3 ? 'shake' : 'nod', 1.1); } });
  },
};

// ---------- o07 · Métricas por sector ----------
const NICHE = [['FIBRAS', 'home', 'LTV', 'Deuda ÷ valor de los inmuebles'], ['Bancos', 'bank', 'ICAP', 'Índice de capitalización'], ['Aerolíneas', 'globe', 'Factor de ocupación', 'Asientos vendidos ÷ disponibles'], ['Software', 'spark', 'Retención neta (NRR)', 'Ingresos recurrentes que se quedan y crecen'], ['Minoristas', 'cart', 'Ventas mismas tiendas', 'Crecimiento sin contar tiendas nuevas']];
const o07 = {
  build(ctx, t) {
    const html = ccard({ cls: 'ndef', ic: 'tag', h: 'Cada industria tiene sus métricas', p: 'Aplicar sólo las razones universales a un sector especializado puede llevar a <b>conclusiones engañosas</b>.', style: 'left:96px;top:250px;width:1100px' }) +
      `<div class="niche">${NICHE.map(([s, ic, m, d]) => `<div class="nc glass"><span class="ic">${icon(ic, 30, 1.9)}</span><small>${s}</small><b>${m}</b><em>${d}</em></div>`).join('')}</div>` +
      `<div class="why glass ntip"><b>Un buen analista</b> investiga las dos o tres métricas que usan los especialistas de esa industria antes de opinar.</div>`;
    const { el, tt, q, qa } = open(ctx, t, { id: 'o07', title: 'Métricas por sector', kick: 'Complementario · más allá de las cuatro familias', pal: 'photo', sets: [], html, look: 'analyst' });
    showCard(ctx, q('.ndef'), t + 0.9);
    ctx.valu.act(t + 1.8, 'point', 1.2);
    t = ctx.stop(Math.max(tt, t + 2.6));
    ctx.show(qa('.nc'), t + 0.1, { y: 30, st: 0.18, s: 0.95 });
    ctx.sfx(t + 0.2, 'tick');
    t = ctx.stop(t + 2.0);
    ctx.show(q('.ntip'), t + 0.1, { y: 20 });
    ctx.valu.act(t + 0.5, 'nod', 1.0);
    return ctx.stop(t + 1.8);
  },
};

export default { o03, o04, o05, o06, s12, s13, s14, s15, s16, s17, s18, s19, s20, o07 };
