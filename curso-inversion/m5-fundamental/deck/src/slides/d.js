// Bloque D del M5 · Parte 2: capítulo 6 ★ «Valuación por múltiplos» (la ciudad: torres a la altura de su P/E),
// capítulo 7 «La decisión» (noche ámbar en La Espiga: seis preguntas, tesis y simulador final) y cierre.
import { ml, icon } from '../ui.js';
import { REFERENCES } from '../content.js';
import { PAL, useSets, cam, setS, ccard, showCard, open, chapterCover, lbOff } from './common.js';
import { BK_CAM } from '../world/bakery.js';
import { CITY_CAM, CITY0 } from '../world/city.js';
import { simSlide } from './simslide.js';
import { lineChart, drawIn } from './viz.js';
import { E, BASE, PES, OPT, perShare, f0 } from '../fin.js';
import { bakeryZero, dossierHTML } from './parts.js';

const GREEN = '#2E9E7A', AMBER = '#F2A33A', RED = '#E8492F';
const P_BASE = perShare(BASE.total), P_PES = perShare(PES.total), P_OPT = perShare(OPT.total); // 89.38 · 75.42 · 105.47
const EPS = E.ni / E.shares, BVPS = E.equity / E.shares, EV = BASE.total + E.netDebt; // 14.35 · 62.35 · 990,317
const p2 = (v) => '$' + f0(v, 2);

// ======================= Capítulo 6 · ★ Valuación por múltiplos (la ciudad) =======================
// gráfico 8 del documento: P/E y EV/EBITDA por sector (índice de torre en la ciudad)
const SEC8 = [['Servicios públicos', 9, 16, 9], ['Consumo básico', 7, 20, 12], ['Industrial', 1, 18, 10], ['Salud', 8, 22, 14], ['Consumo discrecional', 0, 24, 13], ['Tecnología', 4, 30, 20]];
const CITY_PE = (() => { const o = { ...CITY0 }; for (let i = 0; i < 10; i++) o['h' + i] = 0.55; SEC8.forEach(([, i, pe]) => (o['h' + i] = pe / 20)); return o; })();
function tagCity(ctx) {
  const c = ctx.sets.city; if (!c || !c.tags) return;
  // sólo torres no contiguas (discrecional, tecnología, servicios públicos) para que las etiquetas no se encimen
  const SHOW = [0, 4, 9];
  c.tags.forEach((tg, i) => { const s = SHOW.includes(i) && SEC8.find((x) => x[1] === i); tg.querySelector('.sec-v').textContent = s ? `P/E ${s[2]}` : ''; tg.style.visibility = s ? '' : 'hidden'; });
}
const o15 = {
  build(ctx, t) {
    tagCity(ctx);
    const r = chapterCover(ctx, t, { id: 'o15', n: 6, title: ['Valuación', 'por múltiplos'], sub: 'En lugar de proyectar flujos: ¿cuánto están pagando hoy los inversionistas por empresas parecidas?', kick: 'Capítulo 6 · complementario', pal: 'lilac', sets: ['city'], camFrom: { ...CITY_CAM.coverIn, ...CITY0 }, chips: ['P/E', 'EV/EBITDA', 'P/B', 'PEG', 'CAPE'], look: 'analyst' });
    cam(ctx, 'city', r.t0 + 0.4, CITY_CAM.cover, 3.6, 'inout');
    t = ctx.stop(r.ready);
    lbOff(ctx, t);
    cam(ctx, 'city', t + 0.2, { ...CITY_CAM.cover, dist: 40, ty: 3.4, shift: 520 }, 1.8, 'inout');
    setS(ctx, 'city', t + 0.3, { ...CITY_PE, lt: 1 }, 1.6, 'inout');
    ctx.valu.act(t + 0.6, 'point', 1.2);
    ctx.valu.say(t + 1.0, 'Ningún analista profesional usa <em>un solo método</em>.', { side: 'top', w: 380, dx: -60 });
    return ctx.stop(t + 3.0);
  },
};

const o16 = {
  build(ctx, t) {
    const card = (cls, ic, h, f, rows, res, suf) => `<div class="card glass mult ${cls}"><div class="mh"><span class="ic">${icon(ic, 26, 2)}</span><b>${h}</b><small>${f}</small></div><div class="mr">${rows}</div><strong class="mv" data-v="${res}" data-s="${suf}">0</strong></div>`;
    const html = `<div class="mults">` +
      card('pe', 'coins', 'P/E · precio ÷ utilidad', 'precio por acción ÷ utilidad por acción', `<span>Con 10,000 acciones: utilidad por acción = 143,500 ÷ 10,000 = <b>$14.35</b></span><span class="q1">Precio de $89.38 (el valor DCF ÷ acciones) → 89.38 ÷ 14.35</span>`, 6.2, '×') +
      card('pb', 'doc', 'P/B · precio ÷ valor en libros', 'precio por acción ÷ capital contable por acción', `<span>Valor en libros por acción: 623,500 ÷ 10,000 = <b>$62.35</b> → 89.38 ÷ 62.35 · <b>43 % arriba</b> de su valor contable</span>`, 1.43, '×') +
      card('ev', 'bank', 'EV/EBITDA', 'valor de empresa ÷ EBITDA', `<span>EV = acciones a $89.38 (893,817) + deuda neta 96,500 = <b>$990,317</b> · EBITDA del Módulo 4 = <b>$275,000</b></span><span>Excluye intereses, impuestos, depreciación y amortización: compara mejor empresas con distinta deuda.</span>`, 3.6, '×') + `</div>`;
    const { el, tt, q, qa } = open(ctx, t, { id: 'o16', title: 'Tres múltiplos clásicos', kick: 'Múltiplos · complementario', pal: 'lilac', sets: ['city'], html, camFrom: { ...CITY_CAM.right, shift: 620, ...CITY_PE, lt: 0 }, look: 'analyst' });
    setS(ctx, 'city', t, { ...CITY_PE, lt: 0 }, 0.5);
    cam(ctx, 'city', t + 0.3, { ...CITY_CAM.right, shift: 640 }, 2.0, 'inout');
    const cs = qa('.mult');
    const showM = (c, tt0, num = true) => { ctx.show(c, tt0, { x: -30, y: 0 }); if (num) { const v = c.querySelector('.mv'); ctx.count(v, tt0 + 0.6, 0, +v.dataset.v, 1.0, v.dataset.v.includes('.') && +v.dataset.v < 2 ? 2 : 1, '', v.dataset.s); } };
    ctx.show(cs[0], t + 0.9, { x: -30, y: 0 });
    ctx.M.set([cs[0].querySelector('.q1'), cs[0].querySelector('.mv')], { autoAlpha: 0 }, t);
    ctx.valu.act(t + 1.8, 'point', 1.2);
    t = ctx.stop(Math.max(tt, t + 2.6));
    ctx.show([cs[0].querySelector('.q1'), cs[0].querySelector('.mv')], t + 0.1, { y: 10, st: 0.3 });
    const v0 = cs[0].querySelector('.mv'); ctx.count(v0, t + 0.5, 0, 6.2, 1.0, 1, '', '×');
    showM(cs[1], t + 0.9);
    t = ctx.stop(t + 2.6);
    showM(cs[2], t + 0.1);
    ctx.valu.act(t + 1.0, 'nod', 1.0);
    return ctx.stop(t + 2.4);
  },
};

// ---------- o17 · Comparables (simulador) ----------
const PE0 = P_BASE / EPS, EV0 = EV / E.ebitda; // 6.23 · 3.60 → ambos dan 89.38
const pxPE = (m) => m * EPS, pxEV = (m) => (m * E.ebitda - E.netDebt) / E.shares;
const o17 = {
  build(ctx, t, S) {
    const MAXP = 450, X = (v) => Math.max(0, Math.min(100, (v / MAXP) * 100)).toFixed(2) + '%';
    const vis = `<div class="comps glass" data-hot><h5>${icon('chart', 22, 2)} Precio por acción que implican los múltiplos</h5>
        <div class="cbars"><div class="cmb pe"><span>Por P/E <small class="cpe">6.2 × $14.35</small></span><div class="ct"><i></i><u style="left:${X(P_BASE)}"></u></div><b class="cpv">$0</b></div>
          <div class="cmb ev"><span>Por EV/EBITDA <small class="cev">3.6 × $275,000 − deuda neta</small></span><div class="ct"><i></i><u style="left:${X(P_BASE)}"></u></div><b class="cevv">$0</b></div>
          <div class="cax"><span style="left:0">$0</span><span style="left:${X(100)}">$100</span><span style="left:${X(200)}">$200</span><span style="left:${X(300)}">$300</span><span style="left:${X(400)}">$400</span><em style="left:${X(P_BASE)}">DCF $89.38</em></div></div>
        <p class="cnote"></p></div>`;
    const sim = {
      kind: 'custom', custom: vis, state0: { pe: PE0, ev: EV0 },
      controls: [{ k: 'pe', label: 'P/E de las comparables', min: 3, max: 35, step: 0.1, unit: '×', dec: 1 }, { k: 'ev', label: 'EV/EBITDA de las comparables', min: 2, max: 22, step: 0.1, unit: '×', dec: 1 }],
      buttons: [{ label: 'Panaderías locales (7 · 3.5)', st: { pe: 7, ev: 3.5 } }, { label: 'Consumo básico (20 · 12)', st: { pe: 20, ev: 12 } }, { label: 'Tecnología (30 · 20)', st: { pe: 30, ev: 20 } }],
      steps: [{ pe: PE0, ev: EV0 }, { pe: 7, ev: 3.5 }, { pe: 20, ev: 12 }, null],
      ctrlNote: 'Panaderías locales: múltiplos ilustrativos. Sectores: gráfico 8 del documento.',
      compute: (st) => ({ a: pxPE(st.pe), b: pxEV(st.ev), pe: st.pe, ev: st.ev }),
      render: (box, v) => {
        box.querySelector('.cmb.pe .ct i').style.width = X(v.a); box.querySelector('.cmb.ev .ct i').style.width = X(v.b);
        box.querySelector('.cpv').textContent = p2(v.a); box.querySelector('.cevv').textContent = p2(v.b);
        box.querySelector('.cpe').textContent = `${v.pe.toFixed(1)} × $14.35`; box.querySelector('.cev').textContent = `${v.ev.toFixed(1)} × $275,000 − deuda neta, ÷ 10,000`;
        const hi = Math.max(v.a, v.b) > 2 * P_BASE;
        const n = box.querySelector('.cnote'); n.innerHTML = hi ? '¿Ganga? <b>No: no son comparables.</b> Tamaño, liquidez y marcas globales justifican otro múltiplo.' : Math.abs(v.a - P_BASE) < 1 && Math.abs(v.b - P_BASE) < 1 ? 'Con sus propios múltiplos, los dos métodos dan el valor DCF: $89.38.' : 'Comparables de tamaño parecido: alrededor del valor DCF de $89.38.';
        n.className = 'cnote ' + (hi ? 'warn' : 'up');
      },
    };
    return simSlide(ctx, t, S, sim, { pal: 'lilac', sets: ['city'], camFrom: { ...CITY_CAM.right, shift: 640, ...CITY_PE, lt: 0 }, cls: 'compsc',
      intro: (ctx, el) => { setS(ctx, 'city', t, { ...CITY_PE, lt: 0 }, 0.5); cam(ctx, 'city', t + 0.3, { ...CITY_CAM.right, shift: 640 }, 2.0); ctx.show(el.querySelector('.comps'), t + 1.0, { y: 30 }); },
      beat: (ctx, el, tb, i) => { ctx.valu.act(tb + 0.3, i === 2 ? 'shake' : i === 3 ? 'think' : 'nod', 1.1); } });
  },
};

// ---------- o18 · PEG y CAPE ----------
const CAPE = [[1881, 18.5], [1901, 25.2], [1920.9, 4.8], [1929.7, 32.6], [1932.5, 5.6], [1937.1, 22], [1942.3, 8.8], [1966, 24.1], [1982.6, 6.6], [1999.9, 44.2], [2003.2, 21.2], [2007.4, 27.3], [2009.2, 13.3], [2018, 33.3], [2021.9, 38.6], [2022.8, 27.5], [2024.9, 37]];
function capeChart() {
  return lineChart({ w: 1180, h: 400, x0: 1880, x1: 2026, y0: 0, y1: 50, cls: 'onlight', pad: { l: 70, r: 40 },
    series: [{ pts: [[1880, 17], [2026, 17]], col: '#7d8a96', w: 3, dash: '10 8' }, { pts: CAPE, col: '#5B6EE1', w: 5 }],
    xt: [[1900, '1900'], [1929, '1929'], [1960, '1960'], [2000, '2000'], [2021, '2021']], yt: [[10, '10'], [17, '17'], [30, '30'], [40, '40']],
    dots: [{ x: 1929.7, y: 32.6, col: '#E8632F', label: '1929 ≈ 32', dy: -16 }, { x: 1999.9, y: 44.2, col: '#E8632F', label: '1999 ≈ 44', dx: -16, anchor: 'end' }, { x: 2021.9, y: 38.6, col: '#E8632F', label: '2021 ≈ 38', dx: -16, dy: 6, anchor: 'end' }],
    extra: ({ X, Y }) => `<text class="avgt" x="${X(1883)}" y="${Y(17) + 30}">promedio histórico ≈ 17</text>` });
}
const o18 = {
  build(ctx, t) {
    const html = ccard({ cls: 'pegc', ic: 'spark', h: 'PEG · Peter Lynch', p: 'El P/E no distingue a una empresa lenta de una que crece rápido. Lynch (Fondo Magellan de Fidelity) popularizó: <b>PEG = P/E ÷ crecimiento esperado de las utilidades (%)</b>.', style: 'left:96px;top:250px;width:1180px' }) +
      `<div class="card glass pegs" style="left:96px;top:520px;width:1180px"><div class="pz"><i class="g">muy abajo de 1<br><b>posible ganga</b></i><i class="m">cerca de 1<br><b>razonable</b></i><i class="r">muy arriba de 1<br><b>pagas caro el crecimiento</b></i></div><span class="pmk" style="--x:${((6.2 / 6 / 2) * 100).toFixed(1)}%"><b>La Espiga · 6.23 ÷ 6 ≈ 1.04 <small>(crecimiento ilustrativo de 6 %)</small></b></span></div>` +
      ccard({ cls: 'capec', ic: 'clock', h: 'CAPE · Robert Shiller', p: 'Yale, Premio Nobel de Economía 2013: el P/E con el <b>promedio de diez años de utilidades ajustadas por inflación</b>, para suavizar el ciclo.', style: 'left:96px;top:250px;width:1180px' }) +
      `<div class="card glass capech" style="left:96px;top:450px;width:1240px"><h5>${icon('chart', 22, 2)} CAPE del S&amp;P 500 <small>trazo que une puntos clave · datos de Shiller redondeados</small></h5>${capeChart()}</div>`;
    const { el, tt, q, qa } = open(ctx, t, { id: 'o18', title: 'PEG y CAPE', kick: 'Múltiplos · gráfico 9', pal: 'lilac', sets: [], html, look: 'analyst' });
    showCard(ctx, q('.pegc'), t + 0.9);
    ctx.valu.act(t + 1.8, 'point', 1.2);
    t = ctx.stop(Math.max(tt, t + 2.6));
    const pg = q('.pegs');
    ctx.show(pg, t + 0.1, { y: 26 });
    ctx.M.fromTo(pg.querySelector('.pmk'), { left: '0%' }, { left: pg.querySelector('.pmk').style.getPropertyValue('--x'), duration: 1.2, ease: 'out', immediateRender: false }, t + 0.5);
    ctx.valu.act(t + 1.0, 'nod', 1.0);
    t = ctx.stop(t + 2.2);
    ctx.hide([q('.pegc'), pg], t, 0.4);
    showCard(ctx, q('.capec'), t + 0.4);
    t = ctx.stop(t + 1.8);
    const ch = q('.capech');
    ctx.show(ch, t + 0.1, { y: 26 });
    drawIn(ctx, ch.querySelector('svg'), t + 0.4, { d: 2.4, st: 0.3 });
    ctx.show([...ch.querySelectorAll('.dot, .avgt')], t + 2.4, { y: 10, st: 0.3 });
    ctx.valu.act(t + 1.6, 'think', 1.4);
    return ctx.stop(t + 4.4);
  },
};

const o19 = {
  build(ctx, t) {
    const bars = `<div class="card glass sec8" style="left:96px;top:250px;width:860px"><h5>${icon('chart', 22, 2)} Múltiplos por sector <small>gráfico 8 del documento</small></h5><div class="lg"><i class="a"></i>P/E <i class="b"></i>EV/EBITDA</div>
      ${SEC8.map(([n, , pe, ev]) => `<div class="s8"><span>${n}</span><div class="s8b"><i class="a" style="width:${(pe / 32) * 100}%"><b>${pe}</b></i><i class="b" style="width:${(ev / 32) * 100}%"><b>${ev}</b></i></div></div>`).join('')}
      <p>Más crecimiento esperado, más múltiplo; y eso conecta con las cinco fuerzas.</p></div>`;
    const html = bars + ccard({ cls: 'pro', ic: 'check', h: 'Ventajas', items: ['Rápidos', 'Datos observables de hoy', 'Permiten comparar docenas de empresas'], style: 'left:990px;top:250px;width:600px' }) +
      ccard({ cls: 'con', ic: 'alert', h: 'Desventajas', items: ['Necesitan comparables de verdad', 'Pueden arrastrar una sobrevaluación general', 'No capturan lo particular de una empresa'], chips: ['Se usan junto con el DCF'], style: 'left:990px;top:560px;width:600px' });
    const { el, tt, q, qa } = open(ctx, t, { id: 'o19', title: 'Por sector · DCF vs. múltiplos', kick: 'Múltiplos · complementario', pal: 'lilac', sets: ['city'], html, camFrom: { ...CITY_CAM.wide, ...CITY_PE, lt: 0 }, look: 'analyst' });
    setS(ctx, 'city', t, { ...CITY_PE, lt: 0 }, 0.5);
    cam(ctx, 'city', t + 0.3, { ...CITY_CAM.wide, dist: 40, ty: 6, tz: -6, shift: 0 }, 2.0, 'inout');
    const s8 = q('.sec8');
    ctx.show(s8, t + 0.9, { y: 26 });
    ctx.M.fromTo(qa('.s8b i'), { scaleX: 0 }, { scaleX: 1, duration: 0.8, ease: 'out', stagger: 0.08, immediateRender: false }, t + 1.2);
    ctx.valu.act(t + 2.0, 'point', 1.2);
    t = ctx.stop(Math.max(tt, t + 3.0));
    showCard(ctx, q('.pro'), t + 0.1);
    t = ctx.stop(t + 1.6);
    showCard(ctx, q('.con'), t + 0.1);
    ctx.valu.act(t + 0.6, 'nod', 1.0);
    return ctx.stop(t + 2.0);
  },
};

// ======================= Capítulo 7 · La decisión (noche ámbar) =======================
const s29 = {
  build(ctx, t) {
    const r = chapterCover(ctx, t, { id: 's29', n: 7, title: ['La', 'decisión'], sub: 'Una tesis de inversión reúne todo en un solo argumento: comprar, mantener o vender. Y se escribe, no sólo se piensa.', pal: 'bakery', sets: ['bakery'], camFrom: { ...BK_CAM.counter, az: 30, dist: 10, shift: 0, ...bakeryZero({ bake: 0.8 }) }, chips: ['Seis preguntas', 'La tesis', 'Comprar · mantener · vender'], look: 'analyst' });
    cam(ctx, 'bakery', r.t0 + 0.4, { ...BK_CAM.front, dist: 30, shift: 560 }, 3.6, 'inout');
    t = ctx.stop(r.ready);
    lbOff(ctx, t);
    setS(ctx, 'bakery', t + 0.2, { cust: 1 }, 1.0);
    ctx.valu.act(t + 0.4, 'nod', 1.0);
    ctx.valu.say(t + 0.8, 'Idealmente en <em>una o dos páginas</em>.', { side: 'top', w: 340, dx: -50 });
    return ctx.stop(t + 2.6);
  },
};

const s30 = {
  build(ctx, t) {
    const { el, tt, q, qa } = open(ctx, t, { id: 's30', title: 'Las seis preguntas de la tesis', kick: 'La decisión · gráfico 11', pal: 'bakery', sets: ['bakery'], html: dossierHTML({ style: 'left:96px;top:250px;width:860px' }), camFrom: { ...BK_CAM.front, dist: 30, shift: 600, ...bakeryZero({ bake: 0.8, cust: 1 }) }, look: 'analyst' });
    setS(ctx, 'bakery', t, bakeryZero({ bake: 0.8, cust: 1 }), 0.5);
    const ds = q('.dossier'), dq = qa('.dq');
    ctx.show(ds, t + 0.8, { x: -30, y: 0 });
    ctx.M.set(dq, { autoAlpha: 0 }, t);
    ctx.show(dq.slice(0, 2), t + 1.1, { x: -20, y: 0, st: 0.3 });
    ctx.valu.act(t + 1.8, 'point', 1.2);
    t = ctx.stop(Math.max(tt, t + 2.6));
    ctx.show(dq.slice(2, 4), t + 0.1, { x: -20, y: 0, st: 0.3 });
    ctx.sfx(t + 0.2, 'tick');
    t = ctx.stop(t + 1.6);
    ctx.show(dq.slice(4, 6), t + 0.1, { x: -20, y: 0, st: 0.3 });
    ctx.sfx(t + 0.2, 'tick');
    ctx.valu.act(t + 0.8, 'nod', 1.0);
    return ctx.stop(t + 1.8);
  },
};

const ANS = ['Panadería artesanal con clientes recurrentes y contratos con cafeterías.', 'Costos de transición, marca y recetas; ROIC de 18.3 % con deuda moderada.', 'Rivalidad alta y barreras bajas; insumos agrícolas; un ciclo de alza de tasas.', 'Razón circulante 2.96 · deuda a capital 0.59 · ROE 23 % · ROIC 18.3 %.', 'DCF base de $893,817 (rango de 754,000 a 1,055,000) contra libros de $623,500.', 'Comprar o mantener, sólo con margen de seguridad y sin alertas de gobierno.'];
const s31 = {
  build(ctx, t) {
    const { el, tt, q, qa } = open(ctx, t, { id: 's31', title: 'La tesis de La Espiga', kick: 'La decisión · el expediente lleno', pal: 'bakery', sets: ['bakery'], html: dossierHTML({ ans: ANS, stamp: 'Con margen de seguridad', style: 'left:96px;top:250px;width:900px', cls: 'filled' }), camFrom: { ...BK_CAM.front, dist: 30, shift: 640, ...bakeryZero({ bake: 0.8, cust: 1 }) }, look: 'analyst' });
    setS(ctx, 'bakery', t, bakeryZero({ bake: 0.8, cust: 1 }), 0.5);
    const ds = q('.dossier'), dq = qa('.dq'), st = q('.ds-stamp');
    ctx.show(ds, t + 0.8, { x: -30, y: 0 });
    ctx.M.set([...dq, st], { autoAlpha: 0 }, t);
    ctx.show(dq.slice(0, 2), t + 1.1, { x: -20, y: 0, st: 0.4 });
    ctx.valu.act(t + 1.8, 'point', 1.2);
    t = ctx.stop(Math.max(tt, t + 2.6));
    ctx.show(dq.slice(2, 4), t + 0.1, { x: -20, y: 0, st: 0.4 });
    ctx.valu.act(t + 0.8, 'think', 1.4);
    t = ctx.stop(t + 1.8);
    ctx.show(dq.slice(4, 6), t + 0.1, { x: -20, y: 0, st: 0.4 });
    ctx.show(st, t + 1.2, { s: 1.8, y: 0, r: -18, d: 0.45, ease: 'back.out(1.4)' });
    ctx.sfx(t + 1.3, 'thump');
    ctx.valu.act(t + 1.5, 'cheer', 1.1);
    return ctx.stop(t + 2.8);
  },
};

// ---------- s32 · ¿Compro, mantengo o vendo? (simulador) ----------
const s32 = {
  build(ctx, t, S) {
    const LO = 40, HI = 130, X = (v) => (((Math.max(LO, Math.min(HI, v)) - LO) / (HI - LO)) * 100).toFixed(2) + '%';
    const vis = `<div class="decide glass" data-hot>
        <div class="dz"><i class="zb"></i><i class="zh"></i><i class="zs"></i>
          ${[[P_PES, 'Pesimista', 'p'], [P_BASE, 'Base', 'b'], [P_OPT, 'Optimista', 'o']].map(([v, n, c]) => `<span class="dm ${c}" style="left:${X(v)}"><em>${n}<br><b>${p2(v)}</b></em></span>`).join('')}
          <span class="dpin"><b class="dpx">$0</b></span></div>
        <div class="dlg"><span class="b">Comprar</span><span class="h">Mantener</span><span class="s">Vender</span><small>$${LO} — $${HI} por acción</small></div>
        <div class="dk"><div><small>Margen contra el caso base</small><b class="dmg">0 %</b></div><div><small>Margen exigido</small><b class="dreq">20 %</b></div><div><small>Comprar sólo abajo de</small><b class="dlim">$0</b></div></div>
        <div class="dst"><span class="stamp">—</span><small class="dwhy"></small></div></div>`;
    const sim = {
      kind: 'custom', custom: vis, state0: { price: P_BASE, m: 20, flag: 0 },
      controls: [{ k: 'price', label: 'Precio por acción', min: LO, max: HI, step: 0.5, fmt: (v) => p2(v) }, { k: 'm', label: 'Margen de seguridad exigido', min: 0, max: 50, step: 1, unit: ' %', dec: 0 }],
      toggles: [{ k: 'flag', label: 'Señal de alerta de gobierno (+15 puntos)' }],
      buttons: [{ label: '$70', st: { price: 70 } }, { label: '$80', st: { price: 80 } }, { label: '$100', st: { price: 100 } }],
      steps: [{ price: P_BASE, m: 20, flag: 0 }, { price: 70 }, { price: 80 }, { price: 70, flag: 1 }, { price: 100, flag: 0 }],
      ctrlNote: 'Regla escrita antes: comprar si el precio ≤ mínimo entre base × (1 − margen) y el pesimista; mantener hasta el valor base; vender arriba.',
      compute: (st) => {
        const c2 = (v) => Math.round(v * 100) / 100, pb = c2(P_BASE), px = c2(st.price);
        const req = st.m + (st.flag ? 15 : 0), lim = c2(Math.min(P_BASE * (1 - req / 100), P_PES)), mg = ((pb - px) / pb) * 100;
        const d = px <= lim ? 'buy' : px <= pb ? 'hold' : 'sell';
        return { req, lim, mg, d, price: st.price };
      },
      render: (box, v) => {
        box.querySelector('.zb').style.width = X(v.lim);
        box.querySelector('.zh').style.left = X(v.lim); box.querySelector('.zh').style.width = (parseFloat(X(P_BASE)) - parseFloat(X(v.lim))).toFixed(2) + '%';
        box.querySelector('.zs').style.left = X(P_BASE);
        box.querySelector('.dpin').style.left = X(v.price); box.querySelector('.dpx').textContent = p2(v.price);
        const mg = box.querySelector('.dmg'); mg.textContent = (v.mg <= -0.05 ? '−' : '') + Math.abs(v.mg).toFixed(1) + ' %'; mg.className = 'dmg ' + (v.mg >= v.req ? 'up' : v.mg >= 0 ? 'warn' : 'dn');
        box.querySelector('.dreq').textContent = v.req + ' %'; box.querySelector('.dlim').textContent = p2(v.lim);
        const S2 = { buy: ['Comprar', 'up', 'El precio deja el margen exigido y no supera el escenario pesimista.'], hold: ['Mantener', 'warn', 'Hasta el valor base, pero sin el margen exigido: no compramos más.'], sell: ['Vender', 'dn', 'Arriba del valor base: el margen desapareció.'] }[v.d];
        const s = box.querySelector('.stamp'); s.textContent = S2[0]; s.className = 'stamp ' + S2[1]; box.querySelector('.dwhy').textContent = S2[2];
      },
    };
    return simSlide(ctx, t, S, sim, { pal: 'bakery', sets: ['bakery'], camFrom: { ...BK_CAM.counter, dist: 17, ty: 1.5, el: 9, shift: 640, ...bakeryZero({ bake: 0.8, cust: 1 }) }, cls: 'decsc',
      intro: (ctx, el) => { setS(ctx, 'bakery', t, bakeryZero({ bake: 0.8, cust: 1 }), 0.5); ctx.show(el.querySelector('.decide'), t + 1.0, { y: 30 }); },
      beat: (ctx, el, tb, i) => { ctx.valu.act(tb + 0.3, i === 1 ? 'cheer' : i === 4 ? 'shake' : 'think', 1.1); } });
  },
};

// ======================= Capítulo 8 · Cierre =======================
const TOOLS = [['bread', 'El negocio y su foso'], ['shield', 'Las cinco fuerzas'], ['chart', 'Las razones financieras'], ['users', 'El gobierno corporativo'], ['clock', 'El DCF'], ['grid', 'Los múltiplos'], ['doc', 'La tesis']];
const s33 = {
  build(ctx, t) {
    const html = `<div class="tools7">${TOOLS.map(([ic, n]) => `<div class="tl7 glass-dark"><span class="ic">${icon(ic, 34, 1.8)}</span><b>${n}</b></div>`).join('')}</div>` +
      ccard({ cls: 'nosub', dark: true, ic: 'link', h: 'Ninguna sustituye a las demás', items: ['Un gran negocio con mala administración sigue siendo riesgoso', 'Un DCF impecable sobre una industria poco rentable descansa en supuestos irreales'], style: 'left:96px;top:560px;width:840px' }) +
      `<div class="card glass-dark comp2" style="left:980px;top:560px;width:720px"><h5>${icon('spark', 22, 2)} El premio <small>ilustrativo · todo se reinvierte 10 años</small></h5>
        <div class="cp"><span>ROIC de 18 %</span><i class="a"><b>× 5.2</b></i></div><div class="cp"><span>ROIC igual al costo de capital (10 %)</span><i class="b"><b>× 2.6</b></i></div><p>El interés compuesto del Módulo 2, aplicado a una empresa.</p></div>`;
    const { el, tt, q, qa } = open(ctx, t, { id: 's33', title: 'La caja de herramientas del analista', kick: 'Cierre', pal: 'navy', sets: [], html, curtain: '#04111b', look: 'analyst' });
    ctx.show(qa('.tl7'), t + 0.9, { y: 30, st: 0.12, s: 0.94 });
    ctx.valu.act(t + 1.8, 'cheer', 1.1);
    t = ctx.stop(Math.max(tt, t + 2.6));
    showCard(ctx, q('.nosub'), t + 0.1);
    ctx.valu.act(t + 0.6, 'think', 1.4);
    t = ctx.stop(t + 1.8);
    const cp = q('.comp2');
    ctx.show(cp, t + 0.1, { y: 26 });
    ctx.M.fromTo([...cp.querySelectorAll('.cp i')], { scaleX: 0 }, { scaleX: 1, duration: 1.0, ease: 'out', stagger: 0.3, immediateRender: false }, t + 0.4);
    ctx.valu.act(t + 1.0, 'nod', 1.0);
    return ctx.stop(t + 2.4);
  },
};

const F1 = [['Razón circulante', 'AC ÷ PC', '2.96×'], ['Prueba ácida', '(AC − inventarios) ÷ PC', '1.99×'], ['Deuda a capital', 'pasivo ÷ capital', '0.59×'], ['Cobertura de intereses', 'UO ÷ intereses', '9.2×'], ['Rotación de inventarios', 'costo de ventas ÷ inventario prom.', '5.3×'], ['ROE', 'utilidad neta ÷ capital', '23.0 %'], ['ROIC', 'NOPAT ÷ capital invertido', '18.3 %'], ['DuPont', 'margen × rotación × multiplicador', '23.0 %']];
const F2 = [['Valor terminal (Gordon)', 'FCF₅ × (1 + g) ÷ (WACC − g)', '1,053,470'], ['Margen de seguridad', '(valor − precio) ÷ valor', '21.7 %'], ['CAPM', 'Rf + β × prima', '11.25 %'], ['WACC', '% capital × Ke + % deuda × Kd(1 − t)', '9.98 %'], ['P/E', 'precio ÷ utilidad por acción', '6.2×'], ['P/B', 'precio ÷ valor en libros por acción', '1.43×'], ['EV/EBITDA', '(valor de las acciones + deuda neta) ÷ EBITDA', '3.6×'], ['PEG', 'P/E ÷ crecimiento (%) · 6 % ilustrativo', '1.04']];
const s34 = {
  build(ctx, t) {
    const grid = (L, cls) => `<div class="fgrid ${cls}">${L.map(([n, f, v]) => `<div class="fc glass"><b>${n}</b><small>${f}</small><strong>${v}</strong></div>`).join('')}</div>`;
    const html = grid(F1, 'g1') + grid(F2, 'g2');
    const { el, tt, qa } = open(ctx, t, { id: 's34', title: 'Las fórmulas de hoy', kick: 'Cierre · con los números de La Espiga', pal: 'navy', sets: [], html, look: 'analyst' });
    ctx.show(qa('.g1 .fc'), t + 0.9, { y: 24, st: 0.08, s: 0.96, d: 0.5 });
    ctx.valu.act(t + 1.8, 'point', 1.2);
    t = ctx.stop(Math.max(tt, t + 2.6));
    ctx.show(qa('.g2 .fc'), t + 0.1, { y: 24, st: 0.08, s: 0.96, d: 0.5 });
    ctx.valu.act(t + 1.0, 'nod', 1.0);
    return ctx.stop(t + 2.0);
  },
};

const s35 = {
  build(ctx, t) {
    const html = `<div class="next3 glass-dark"><span class="ic">${icon('candle', 46, 1.7)}</span><div><small>Módulo 5 · Parte 3</small><b class="t-display">Análisis técnico</b><p>Ya sabemos <b>qué</b> comprar y <b>por qué</b>. Falta la última pieza: <b>cuándo</b>.</p></div></div>
      <div class="card glass cc refs m5refs p2refs" data-hot><h5>${icon('doc', 22, 2)} Fuentes (APA) <small>documento del módulo</small></h5><ol>${REFERENCES.map((r) => `<li>${r}</li>`).join('')}</ol></div>`;
    const { el, tt, q } = open(ctx, t, { id: 's35', title: 'Lo que sigue', kick: 'Cierre', pal: 'navy', sets: [], html, look: 'analyst' });
    ctx.show(q('.next3'), t + 0.9, { x: -30, y: 0 });
    ctx.valu.act(t + 1.8, 'point', 1.2);
    t = ctx.stop(Math.max(tt, t + 2.6));
    ctx.hide(q('.next3'), t, 0.4);
    ctx.show(q('.refs'), t + 0.4, { y: 26 });
    return ctx.stop(t + 1.6);
  },
};

const s36 = {
  build(ctx, t) {
    const { M } = ctx;
    const el = ctx.scene('s36', 'cover fin');
    el.innerHTML = `<div class="scrim"></div><div class="brand">In<i>V</i>alue</div><h1 class="t-display">${ml(['Fin de la', 'Parte 2'])}</h1>
      <div class="sub">${ml('Información pública → una decisión razonada')}</div><div class="mod"><span class="chip">${icon('candle', 22)} Próxima: análisis técnico</span></div>`;
    ctx.curtain(t, '#05030a', 0.4, 0.15, 0.8);
    ctx.palette(t + 0.2, PAL.n3, 1.0);
    ctx.themeAt(t + 0.3, 'dark'); ctx.nightAt(t + 0.3, true);
    ctx.fxTo(t + 0.3, { dust: 0.5, bokeh: 0.6 }, 1.4);
    ctx.enter(el, t + 0.3, 0.4);
    const b = ctx.sets.bakery;
    M.set(b.S, { ...bakeryZero({ bake: 1, cust: 1, own: 1 }), nightHue: 3 }, t + 0.3);
    M.to(b.S, { night: 1, duration: 0.8 }, t + 0.3);
    useSets(ctx, t + 0.3, ['bakery'], 0.8);
    cam(ctx, 'bakery', t + 0.3, { ...BK_CAM.counter, az: -20, dist: 16, shift: 760 }, 0.01);
    cam(ctx, 'bakery', t + 0.5, { ...BK_CAM.wide, az: 6, dist: 46, shift: 760 }, 4.0, 'inout');
    ctx.valu.unsay(t);
    M.fromTo(el.querySelector('.scrim'), { opacity: 0 }, { opacity: 1, duration: 1.4, ease: 'inout', immediateRender: false }, t + 0.6);
    ctx.show(el.querySelector('.brand'), t + 1.0, { y: -30 });
    const tt = ctx.reveal(el.querySelector('h1'), t + 1.2, { d: 1.2 });
    ctx.reveal(el.querySelector('.sub'), t + 1.8);
    ctx.show(el.querySelector('.mod .chip'), t + 2.2, { y: 16 });
    ctx.valu.to(t + 0.4, { x: 1560, y: 1000, h: 330, yaw: -18 }, 1.2);
    ctx.valu.act(t + 2.4, 'wave', 1.8);
    ctx.sfx(t + 2.4, 'chime');
    return ctx.stop(Math.max(tt, t + 4.6));
  },
};

export default { o15, o16, o17, o18, o19, s29, s30, s31, s32, s33, s34, s35, s36 };
