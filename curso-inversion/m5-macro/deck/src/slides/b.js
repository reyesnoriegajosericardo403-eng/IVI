// Bloque B del M5 · Macro: capítulo 2 «Indicadores macroeconómicos» (noche en la ciudad): sorpresa, PIB, inflación,
// política fiscal, tasas, Fisher, desempleo, Volcker, cinco crisis y Efecto Tequila, con sus simuladores y dominós.
import { icon } from '../ui.js';
import { cam, setS, ccard, showCard, open, chapterCover, lbOff, showBars, barsHTML } from './common.js';
import { CITY_CAM, CITY0 } from '../world/city.js';
import { reactRate, okunInv } from '../model.js';
import { citySim, simSlide } from './simslide.js';
import { lineChart, drawIn } from './viz.js';
import { dominoSlide } from './domino.js';
import { pct } from './sim.js';

const dom = { build: dominoSlide };
const cityBg = (ctx, t, c = CITY_CAM.right) => { setS(ctx, 'city', t, { ...CITY0 }, 0.6); cam(ctx, 'city', t + 0.2, c, 1.8); };
const steps = (pts) => pts.flatMap(([x, y], i) => (i ? [[x, pts[i - 1][1]], [x, y]] : [[x, y]]));

// ---------- s13 · Portada del capítulo 2 ----------
const s13 = {
  build(ctx, t) {
    const r = chapterCover(ctx, t, { id: 's13', n: 2, title: ['Indicadores', 'macroeconómicos'], sub: 'La temperatura y la dirección de la economía: PIB, inflación, tasas de interés y desempleo.', sets: ['city'], camFrom: CITY_CAM.coverIn, chips: ['PIB', 'Inflación', 'Tasas', 'Desempleo'] });
    setS(ctx, 'city', r.t0, { ...CITY0, act: 0.85 }, 0.4);
    cam(ctx, 'city', r.t0 + 0.4, CITY_CAM.cover, 3.6);
    t = ctx.stop(r.ready);
    lbOff(ctx, t);
    setS(ctx, 'city', t + 0.3, { lt: 1, l_bank: 1 }, 0.8);
    ctx.valu.act(t + 0.4, 'nod', 1.0);
    return ctx.stop(t + 1.8);
  },
};

// ---------- o01 · Sorpresa vs. consenso (simulador propio) ----------
const FORE = 4.2, PREV = 4.0;
const o01 = {
  build(ctx, t, S) {
    const custom = `<div class="cal glass-dark" data-hot><div class="ch"><span>Evento</span><span>Real</span><span>Previsión</span><span>Previo</span></div>
        <div class="cr"><span>${icon('news', 24, 2)} Inflación anual · ciudad VALU</span><b class="c-real">4.2 %</b><span>${FORE.toFixed(1)} %</span><span>${PREV.toFixed(1)} %</span></div>
        <div class="csur"><span>Sorpresa</span><b class="c-sur">0.0</b><small>puntos contra lo esperado</small></div></div>
      <div class="react glass-dark"><h5>${icon('clock', 24, 2)} Reacción en los minutos de la publicación</h5>
        <svg class="rx" viewBox="0 0 900 330" width="900" height="330"><line class="g" x1="40" x2="880" y1="165" y2="165"/><line class="pub" x1="330" x2="330" y1="20" y2="310"/><text class="pt" x="340" y="40">se publica el dato</text><path class="rl" d=""/><path class="bl" d=""/></svg>
        <div class="rk"><span class="k1">${icon('chart', 22, 2)} Bolsa <b class="r-eq">0.0 %</b></span><span class="k2">${icon('percent', 22, 2)} Tasa del bono 10 años <b class="r-y">+0.00</b></span></div></div>`;
    const sim = {
      kind: 'custom', custom, state0: { real: FORE },
      controls: [{ k: 'real', label: 'Dato real publicado', min: 3.0, max: 5.4, step: 0.05, unit: ' %', dec: 2 }],
      buttons: [{ label: 'Igual a la previsión', st: { real: FORE } }, { label: 'Más alto', st: { real: 4.9 } }, { label: 'Más bajo', st: { real: 3.6 } }],
      steps: [{ real: FORE }, { real: FORE }, { real: 4.9 }],
      compute: (st) => { const s = st.real - FORE; return { s, eq: -2.5 * s, dy: 0.25 * s }; },
      render: (box, v) => {
        box.querySelector('.c-real').textContent = v.s + FORE >= 0 ? (v.s + FORE).toFixed(2) + ' %' : '';
        const su = box.querySelector('.c-sur'); su.textContent = (v.s > 0.02 ? '+' : v.s < -0.02 ? '−' : '') + Math.abs(v.s).toFixed(2); su.className = 'c-sur ' + (Math.abs(v.s) < 0.05 ? '' : v.s > 0 ? 'dn' : 'up');
        const path = (amp, noise) => Array.from({ length: 61 }, (_, i) => { const x = 40 + i * 14, pre = i < 21; const y = 165 - (pre ? Math.sin(i * 1.7) * 3 : amp * (1 - Math.exp(-(i - 20) / 2.2)) + Math.sin(i * 2.3) * noise); return (i ? 'L' : 'M') + x + ' ' + y.toFixed(1); }).join(' ');
        box.querySelector('.rl').setAttribute('d', path(v.eq * 22, 2));
        box.querySelector('.bl').setAttribute('d', path(v.dy * 220, 1.5));
        box.querySelector('.r-eq').textContent = pct(v.eq, 1); box.querySelector('.r-y').textContent = (v.dy >= 0 ? '+' : '−') + Math.abs(v.dy).toFixed(2);
        box.querySelector('.k1').className = 'k1 ' + (v.eq > 0.05 ? 'up' : v.eq < -0.05 ? 'dn' : '');
      },
    };
    return simSlide(ctx, t, S, sim, { kick: 'Indicadores · complementario', cls: 'sorpresa', sets: ['city'], intro: () => cityBg(ctx, t, { ...CITY_CAM.cover, shift: 560 }) });
  },
};

// ---------- s14 · PIB ----------
const GDP = [['C · Consumo', 68, '#3FA9F5'], ['I · Inversión', 18, '#D9A441'], ['G · Gobierno', 17, '#2E9E7A'], ['X − M · Exportaciones netas', -3, '#E8632F']];
const s14 = {
  build(ctx, t) {
    const html = `<div class="formula glass-dark"><b>PIB</b> = <span style="--c:#3FA9F5">C</span> + <span style="--c:#D9A441">I</span> + <span style="--c:#2E9E7A">G</span> + (<span style="--c:#E8632F">X − M</span>)</div>
      <div class="gdpbar glass-dark"><h5>Composición ilustrativa · Estados Unidos <small>enfoque del gasto (BEA)</small></h5><div class="gb">${GDP.filter((g) => g[1] > 0).map(([k, v, c]) => `<i style="--w:${v}%;--c:${c}"><b>${v} %</b></i>`).join('')}</div>
        <div class="gl">${GDP.map(([k, v, c]) => `<span style="--c:${c}"><i></i>${k} <b>${v > 0 ? '' : '−'}${Math.abs(v)} %</b></span>`).join('')}</div><p class="gnote">El consumo es cerca de <b>dos terceras partes</b>.</p></div>
      ${ccard({ cls: 'def', style: 'left:96px;top:300px;width:820px', dark: true, cc: '#3FA9F5', ic: 'globe', h: 'Producto Interno Bruto', p: 'Valor de todos los bienes y servicios <b>finales</b> que produce un país en un periodo.' })}
      ${ccard({ cls: 'conf', style: 'left:1140px;top:300px;width:700px', dark: true, cc: '#D9A441', ic: 'check', h: 'Confirma, no anticipa', p: 'Cuando sale el dato, la bolsa normalmente ya se movió. Es la base del crecimiento de largo plazo <b>g</b> que usaremos en valuación.' })}`;
    const { el, tt, q } = open(ctx, t, { id: 's14', title: 'Producto Interno Bruto', kick: 'Indicadores · PIB', sets: ['city'], html });
    cityBg(ctx, t, { ...CITY_CAM.right, shift: 520, dist: 34 });
    showCard(ctx, q('.def'), t + 0.9);
    t = ctx.stop(Math.max(tt, t + 2.2));
    ctx.hide(q('.def'), t, 0.4);
    const fo = q('.formula'), gb = q('.gdpbar');
    ctx.show(fo, t + 0.3, { y: 20 });
    ctx.show([...fo.querySelectorAll('span')], t + 0.6, { y: -20, st: 0.15, d: 0.5, ease: 'back.out(2)' });
    ctx.show(gb, t + 1.2, { y: 24 });
    ctx.M.fromTo([...gb.querySelectorAll('.gb i')], { scaleX: 0 }, { scaleX: 1, transformOrigin: '0 50%', duration: 0.8, stagger: 0.25, ease: 'out', immediateRender: false }, t + 1.5);
    ctx.show([...gb.querySelectorAll('.gl span, .gnote')], t + 2.2, { y: 10, st: 0.1, d: 0.4 });
    t = ctx.stop(t + 3.4);
    showCard(ctx, q('.conf'), t);
    ctx.valu.act(t + 0.6, 'nod', 1.0);
    return ctx.stop(t + 1.8);
  },
};

// ---------- o02 · PIB real y brecha ----------
const POT = Array.from({ length: 33 }, (_, i) => [i, 40 + i * 1.3]);
const REAL = POT.map(([x, y]) => [x, y + 9 * Math.sin(x / 5.1 + 0.6)]);
const o02 = {
  build(ctx, t) {
    const bars = barsHTML([{ k: 'Nominal', v: 8, c: '#7fd0ff', txt: '8 %' }, { k: '− Inflación', v: 6, c: '#E8632F', txt: '6 %' }, { k: '= Real', v: 2, c: '#2E9E7A', txt: '≈ 2 %' }], { max: 10, h: 'Crecimiento del PIB', cls: 'nr', style: 'left:96px;top:300px;width:760px' });
    const gap = lineChart({ w: 960, h: 440, pad: { r: 170 }, x0: 0, x1: 32, y0: 20, y1: 90, series: [{ pts: POT, col: 'rgba(255,255,255,.7)', w: 5, dash: '10 10', label: 'PIB potencial', lx: 32, ly: 81 }, { pts: REAL, col: '#3FA9F5', w: 7, label: 'PIB real', lx: 26, ly: 82 }],
      extra: ({ X, Y }) => `<g class="gz"><text x="${X(4)}" y="${Y(64)}" fill="#ffb28a">por encima: auge, inflación</text><text x="${X(19)}" y="${Y(34)}" fill="#9fd8ff">por debajo: recesión</text></g>` });
    const html = `${bars}<div class="card glass gapcard" style="left:880px;top:290px;width:980px">${gap}</div>`;
    const { el, tt, q } = open(ctx, t, { id: 'o02', title: 'PIB real y brecha del producto', kick: 'Indicadores · complementario', sets: [], html });
    showBars(ctx, q('.nr'), t + 0.9, { st: 0.45 });
    t = ctx.stop(Math.max(tt, t + 2.8));
    const gc = q('.gapcard');
    ctx.show(gc, t, { y: 30 });
    drawIn(ctx, gc.querySelector('svg'), t + 0.3, { d: 2.0 });
    t = ctx.stop(t + 2.8);
    ctx.show(gc.querySelector('.gz'), t, { y: 10 });
    ctx.valu.act(t + 0.4, 'nod', 1.0);
    return ctx.stop(t + 1.6);
  },
};

// ---------- s15 · Simulador del PIB ----------
const s15 = {
  build(ctx, t, S) {
    const sim = citySim({
      state0: { g: 2 }, fin: 'job',
      controls: [{ k: 'g', label: 'Crecimiento del PIB', min: -5, max: 7, step: 0.1, fmt: (v) => pct(v, 1) }],
      buttons: [{ label: 'PIB +5 %', st: { g: 5 } }, { label: 'Normal +2 %', st: { g: 2 } }, { label: 'PIB −3 %', st: { g: -3 } }],
      steps: [{ g: 2 }, { g: 5 }, { g: -3 }, null],
      econ: (st) => ({ g: st.g }),
    });
    return simSlide(ctx, t, S, sim);
  },
};

// ---------- s16 · Inflación ----------
const CPI = [[0, 1.4], [3, 4.2], [5, 5.4], [8, 5.4], [11, 7.0], [14, 8.5], [17, 9.1], [20, 8.2], [23, 6.5], [26, 5.0], [29, 3.0], [32, 3.7], [35, 3.4]];
const s16 = {
  build(ctx, t) {
    const target = `<div class="target glass-dark"><h5>${icon('bank', 24, 2)} Meta de Banxico <small>desde enero de 2008</small></h5><div class="tband"><i class="tb"></i><i class="tc"></i><span style="left:25%">2 %</span><span class="c" style="left:50%">3 %</span><span style="left:75%">4 %</span></div>
      <div class="tsub"><span><b>Subyacente</b> · la tendencia, sin lo más volátil</span><span><b>No subyacente</b> · choques que la política monetaria casi no controla</span></div></div>`;
    const chart = lineChart({ w: 900, h: 400, x0: 0, x1: 35, y0: 0, y1: 10.5, series: [{ pts: CPI, col: '#E8632F', w: 7, area: 1 }], yt: [[0, '0 %'], [3, '3 %'], [6, '6 %'], [9, '9 %']], xt: [[0, '2021'], [12, '2022'], [24, '2023'], [35, 'dic']], dots: [{ x: 17, y: 9.1, col: '#E8632F', label: '9.1 % · junio 2022', dx: 18, dy: -14 }] });
    const html = `${ccard({ cls: 'def', style: 'left:96px;top:290px;width:760px', dark: true, cc: '#E8632F', ic: 'cart', h: 'Inflación', p: 'Aumento <b>generalizado y sostenido</b> de los precios. En México se mide con el INPC (INEGI).' })}${target}
      <div class="card glass cpicard" style="left:900px;top:290px;width:960px"><h5>Inflación anual de Estados Unidos (CPI) <small>datos aproximados · BLS</small></h5>${chart}</div>
      <div class="pce glass-dark"><b>Detalle de experto:</b> la Fed no usa el CPI para su meta de <b>2 %</b>, sino el <b>PCE</b>, que suele marcar un poco menos.</div>`;
    const { el, tt, q } = open(ctx, t, { id: 's16', title: 'Inflación', kick: 'Indicadores · inflación', sets: [], html });
    showCard(ctx, q('.def'), t + 0.9);
    const tg = q('.target');
    ctx.show(tg, t + 1.6, { y: 24 });
    ctx.M.fromTo(tg.querySelector('.tb'), { scaleX: 0 }, { scaleX: 1, duration: 0.8, ease: 'out', immediateRender: false }, t + 1.9);
    t = ctx.stop(Math.max(tt, t + 3.0));
    const cc = q('.cpicard');
    ctx.show(cc, t, { x: 30, y: 0 });
    drawIn(ctx, cc.querySelector('svg'), t + 0.3, { d: 2.2 });
    ctx.show(cc.querySelector('.dot'), t + 2.2, { s: 0.5, y: 0, ease: 'back.out(2)' });
    t = ctx.stop(t + 3.2);
    ctx.show(q('.pce'), t, { y: 20 });
    ctx.valu.act(t + 0.4, 'nod', 1.0);
    return ctx.stop(t + 1.6);
  },
};

// ---------- s17 · Simulador de inflación ----------
const s17 = {
  build(ctx, t, S) {
    const sim = citySim({
      state0: { pi: 4, react: 0 }, fin: 'salary',
      controls: [{ k: 'pi', label: 'Inflación anual', min: 0, max: 14, step: 0.1, unit: ' %' }],
      toggles: [{ k: 'react', label: 'El banco central reacciona (sube la tasa)' }],
      buttons: [{ label: 'Meta 3 %', st: { pi: 3 } }, { label: 'Inflación 9 %', st: { pi: 9 } }],
      steps: [{ pi: 4, react: 0 }, { pi: 9, react: 0 }, { react: 1 }, null],
      econ: (st) => { const r = st.react ? reactRate(st.pi) : 7; return { pi: st.pi, r, ge: 2 - 0.3 * (r - 7) }; },
    });
    return simSlide(ctx, t, S, sim);
  },
};

// ---------- o03 · Política fiscal ----------
const o03 = {
  build(ctx, t) {
    const bars = `<div class="tax glass-dark"><h5>De cada $100 de utilidad antes de impuestos quedan…</h5>
      <div class="tx"><span>Tasa de 35 %</span><i style="--w:65%;--c:#7fd0ff"><b>$65</b></i></div><div class="tx"><span>Tasa de 21 %</span><i style="--w:79%;--c:#2E9E7A"><b>$79</b></i></div>
      <p class="tdiff"><b>+21.5 %</b> de utilidad neta con el mismo negocio → mucho se fue a <b>recompras</b>.</p></div>`;
    const html = `${ccard({ cls: 'def', style: 'left:96px;top:300px;width:820px', dark: true, cc: '#2E9E7A', ic: 'bank', h: 'Gasto e impuestos', p: 'La deciden el gobierno y el congreso. Es la <b>G</b> del PIB y su calendario es menos predecible que el del banco central.', chips: ['Reformas', 'Estímulos', 'Recortes'] })}${bars}`;
    const { el, tt, q } = open(ctx, t, { id: 'o03', title: 'Política fiscal', kick: 'Indicadores · complementario', sets: [], html });
    showCard(ctx, q('.def'), t + 0.9);
    t = ctx.stop(Math.max(tt, t + 2.4));
    const tx = q('.tax');
    ctx.show(tx, t, { x: 30, y: 0 });
    ctx.M.fromTo([...tx.querySelectorAll('.tx i')], { scaleX: 0 }, { scaleX: 1, transformOrigin: '0 50%', duration: 0.9, stagger: 0.4, ease: 'out', immediateRender: false }, t + 0.4);
    ctx.show(tx.querySelector('.tdiff'), t + 1.6, { y: 12 });
    ctx.valu.act(t + 1.8, 'cheer', 1.0);
    return ctx.stop(t + 2.8);
  },
};

// ---------- s18 · Tasas de interés ----------
const FED = steps([[0, 0.25], [2, 0.5], [4, 1.0], [5, 1.75], [6, 2.5], [8, 3.25], [10, 4.0], [11, 4.5], [13, 4.75], [14, 5.0], [16, 5.25], [18, 5.5], [21, 5.5]]);
const s18 = {
  build(ctx, t) {
    const chart = lineChart({ w: 900, h: 400, x0: 0, x1: 21, y0: 0, y1: 6.2, series: [{ pts: FED, col: '#7fd0ff', w: 7, area: 1 }], yt: [[0, '0 %'], [2, '2 %'], [4, '4 %'], [5.5, '5.5 %']], xt: [[0, 'ene 2022'], [12, 'ene 2023'], [18, 'jul 2023']], dots: [{ x: 18, y: 5.5, col: '#7fd0ff', label: '5.25-5.50 %', dx: -10, dy: -22, anchor: 'end' }] });
    const html = `${ccard({ cls: 'def', style: 'left:96px;top:290px;width:760px', dark: true, cc: '#3FA9F5', ic: 'percent', h: 'El costo del dinero', p: 'La <b>tasa de referencia</b> es a la que el banco central presta a los bancos a un día.' })}
      <div class="mode2"><div class="md dn glass-dark">${icon('lock', 34, 1.8)}<b>Sube · restrictiva</b><small>crédito caro, se frena el consumo, sube el ahorro</small></div><div class="md up glass-dark">${icon('key', 34, 1.8)}<b>Baja · acomodaticia</b><small>crédito barato, se estimula la actividad</small></div></div>
      <div class="card glass fedcard" style="left:900px;top:290px;width:960px"><h5>Tasa de la Fed (límite superior) <small>uno de los ciclos más rápidos de la historia</small></h5>${chart}</div>
      ${ccard({ cls: 'ndq', style: 'left:900px;top:820px;width:780px', dark: true, cc: '#7B5BD6', ic: 'chart', h: 'El Nasdaq, el más golpeado', p: 'Las empresas de crecimiento valen por utilidades <b>muy lejanas</b>: con tasas altas valen menos hoy.' })}`;
    const { el, tt, q, qa } = open(ctx, t, { id: 's18', title: 'Tasas de interés', kick: 'Indicadores · tasas', sets: [], html });
    showCard(ctx, q('.def'), t + 0.9);
    ctx.show(qa('.md'), t + 1.6, { y: 24, st: 0.2 });
    t = ctx.stop(Math.max(tt, t + 2.8));
    const fc = q('.fedcard');
    ctx.show(fc, t, { x: 30, y: 0 });
    drawIn(ctx, fc.querySelector('svg'), t + 0.3, { d: 2.4 });
    ctx.show(fc.querySelector('.dot'), t + 2.4, { s: 0.5, y: 0, ease: 'back.out(2)' });
    t = ctx.stop(t + 3.2);
    showCard(ctx, q('.ndq'), t);
    ctx.valu.set(t + 0.4, { brow: 1 }, 0.4); ctx.valu.set(t + 1.8, { brow: 0 }, 0.4);
    return ctx.stop(t + 2.0);
  },
};

// ---------- s19 · Fisher ----------
const s19 = {
  build(ctx, t) {
    const row = (n, p, r, cls) => `<div class="fr ${cls}"><span class="fv">${n} %</span><i>−</i><span class="fv inf">${p} %</span><i>=</i><span class="fv res">${r}</span></div>`;
    const html = `<div class="fisher glass-dark"><div class="fhd"><span>Tasa nominal</span><i></i><span>Inflación esperada</span><i></i><span>Tasa real</span></div>${row(11, 4, '+7 %', 'pos')}${row(7, 9, '−2 %', 'neg')}</div>
      ${ccard({ cls: 'neg2', style: 'left:1180px;top:330px;width:660px', dark: true, cc: '#E8632F', ic: 'alert', h: 'Tasa real negativa', p: 'Una tasa que parece alta puede seguir siendo <b>acomodaticia</b> si la inflación es mayor. Los bancos centrales deciden mirando la tasa real.' })}`;
    const { el, tt, q, qa } = open(ctx, t, { id: 's19', title: 'Tasa real: la ecuación de Fisher', kick: 'Indicadores · tasas', sets: [], html });
    const fi = q('.fisher'), rows = qa('.fr');
    ctx.show(fi, t + 0.8, { y: 30 });
    ctx.show(rows[0], t + 1.3, { x: -30, y: 0 });
    ctx.show(rows[0].querySelector('.res'), t + 2.0, { s: 0.6, y: 0, ease: 'back.out(2)' });
    ctx.sfx(t + 2.0, 'pop');
    t = ctx.stop(Math.max(tt, t + 2.8));
    ctx.show(rows[1], t, { x: -30, y: 0 });
    ctx.show(rows[1].querySelector('.res'), t + 0.7, { s: 0.6, y: 0, ease: 'back.out(2)' });
    ctx.sfx(t + 0.7, 'boing');
    showCard(ctx, q('.neg2'), t + 1.2);
    return ctx.stop(t + 2.6);
  },
};

// ---------- s20 · Simulador de tasas ----------
const s20 = {
  build(ctx, t, S) {
    const sim = citySim({
      state0: { r: 7 }, fin: 'credit',
      controls: [{ k: 'r', label: 'Tasa de referencia', min: 2, max: 14, step: 0.25, unit: ' %', dec: 2 }],
      buttons: [{ label: 'Sube a 11 %', st: { r: 11 } }, { label: 'Hoy 7 %', st: { r: 7 } }, { label: 'Baja a 4 %', st: { r: 4 } }],
      steps: [{ r: 7 }, { r: 11 }, null, { r: 4 }, null],
      econ: (st) => ({ r: st.r, ge: 2 - 0.4 * (st.r - 7) }),
      ctrlNote: 'El crecimiento que descuenta la bolsa baja 0.4 puntos por cada punto de tasa.',
    });
    return simSlide(ctx, t, S, sim, {
      beat: (ctx, el, t, i) => {
        const hl = el.querySelector('.bwrap .hl');
        if (i === 2) { ctx.show(hl, t + 0.2, { y: 0, s: 0.96 }); ctx.valu.act(t + 0.3, 'point', 1.2); }
        if (i === 3) ctx.hide(hl, t, 0.3);
      },
    });
  },
};

// ---------- o04 · La Era Volcker ----------
const FF = [[1977, 4.7], [1978, 6.8], [1979, 10.1], [1979.6, 10.9], [1980.25, 17.6], [1980.55, 9.0], [1981, 19.1], [1981.5, 19.1], [1981.9, 13.3], [1982.5, 14.2], [1982.9, 8.9], [1983.5, 9.0], [1984.5, 11.2], [1985.5, 7.9], [1986.5, 6.5]];
const CP = [[1977, 5.2], [1978, 6.8], [1979, 9.3], [1980.2, 14.8], [1981, 11.8], [1981.5, 9.6], [1982, 8.4], [1982.5, 6.4], [1983, 3.7], [1983.5, 2.6], [1984.5, 4.2], [1985.5, 3.6], [1986.5, 1.6]];
const UN = [[1977, 7.5], [1978, 6.4], [1979, 5.9], [1980.5, 7.8], [1981.5, 7.3], [1982, 8.6], [1982.9, 10.8], [1983.5, 10.1], [1984.5, 7.5], [1985.5, 7.3], [1986.5, 7.0]];
const o04 = {
  build(ctx, t) {
    const chart = lineChart({ w: 1200, h: 520, x0: 1977, x1: 1987, y0: 0, y1: 21, series: [{ pts: CP, col: '#E8632F', w: 6, label: 'Inflación', lx: 1979.6, ly: 15.5 }, { pts: FF, col: '#7fd0ff', w: 7, label: 'Tasa de la Fed', lx: 1981.6, ly: 20.2 }, { pts: UN, col: '#D9A441', w: 6, label: 'Desempleo', lx: 1983.2, ly: 11.8 }],
      yt: [[0, '0 %'], [5, '5 %'], [10, '10 %'], [15, '15 %'], [20, '20 %']], xt: [[1977, '1977'], [1979, '1979'], [1981, '1981'], [1983, '1983'], [1985, '1985'], [1987, '1987']],
      bands: [{ x0: 1980.0, x1: 1980.55, col: 'rgba(255,255,255,.08)' }, { x0: 1981.5, x1: 1982.9, col: 'rgba(255,255,255,.08)', label: 'recesiones' }], marks: [{ x: 1979.6, label: 'Llega Volcker', col: '#fff', y: 3 }] });
    const html = `<div class="card glass vchart" style="left:96px;top:270px;width:1250px">${chart}<small class="cap">Datos aproximados (Fed, BLS)</small></div>
      ${ccard({ cls: 'v1', style: 'left:1380px;top:290px;width:470px', dark: true, cc: '#7fd0ff', ic: 'bolt', h: 'Más de 19 %', p: 'La tasa de fondos federales a principios de 1981. Costo: dos recesiones y desempleo de más de 10 %.' })}
      ${ccard({ cls: 'v2', style: 'left:1380px;top:640px;width:470px', dark: true, cc: '#2E9E7A', ic: 'shield', h: 'La Gran Moderación', p: 'Casi dos décadas estables. Un banco central puede provocar una recesión para <b>anclar la inflación</b>.' })}`;
    const { el, tt, q } = open(ctx, t, { id: 'o04', title: 'La Era Volcker', kick: 'Indicadores · complementario · 1979-1982', sets: [], html, valu: { x: 1260, y: 1046, h: 180 } });
    const vc = q('.vchart'), svg = vc.querySelector('svg'), ser = [...svg.querySelectorAll('.ser')];
    ctx.show(vc, t + 0.8, { y: 30 });
    ctx.M.set(ser.slice(1), { autoAlpha: 0 }, t);
    drawIn(ctx, ser[0], t + 1.1, { d: 1.8 });
    ctx.show(svg.querySelector('.mark'), t + 2.4, { y: 0 });
    t = ctx.stop(Math.max(tt, t + 3.2));
    ctx.M.set(ser.slice(1), { autoAlpha: 1 }, t);
    drawIn(ctx, ser[1], t, { d: 2.0 });
    drawIn(ctx, ser[2], t + 1.2, { d: 1.8 });
    ctx.show([...svg.querySelectorAll('.band')], t + 1.0, { y: 0, st: 0.3 });
    showCard(ctx, q('.v1'), t + 1.4);
    t = ctx.stop(t + 3.6);
    showCard(ctx, q('.v2'), t);
    ctx.valu.act(t + 0.5, 'nod', 1.0);
    return ctx.stop(t + 1.8);
  },
};

// ---------- s21 · Desempleo ----------
const UR = [[0, 4.0], [6, 3.7], [12, 3.5], [13, 3.5], [14, 4.4], [15, 14.7], [16, 13.2], [17, 11.0], [18, 10.2], [19, 8.4], [20, 7.8], [21, 6.8], [23, 6.7], [26, 6.0], [29, 5.9], [32, 4.7], [35, 3.9], [41, 3.6], [47, 3.5], [51, 3.4]];
const s21 = {
  build(ctx, t) {
    const chart = lineChart({ w: 960, h: 420, x0: 0, x1: 51, y0: 0, y1: 16, series: [{ pts: UR, col: '#D9A441', w: 7, area: 1 }], yt: [[0, '0 %'], [5, '5 %'], [10, '10 %'], [15, '15 %']], xt: [[0, '2019'], [12, '2020'], [24, '2021'], [36, '2022'], [48, '2023']], dots: [{ x: 12, y: 3.5, col: '#D9A441', label: '3.5 % · ene 2020', dx: -14, dy: -16, anchor: 'end' }, { x: 15, y: 14.7, col: '#E8632F', label: '14.7 % · abril 2020', dx: 18, dy: 6 }] });
    const html = `${ccard({ cls: 'def', style: 'left:96px;top:290px;width:760px', dark: true, cc: '#D9A441', ic: 'users', h: 'Indicador rezagado', p: 'Mide qué parte de la población activa busca trabajo y no lo encuentra. Se mueve <b>después</b> de que la economía ya cambió.' })}
      <div class="card glass urcard" style="left:900px;top:290px;width:960px"><h5>Desempleo en Estados Unidos <small>datos aproximados · BLS</small></h5>${chart}</div>
      ${ccard({ cls: 'conf', style: 'left:96px;top:640px;width:760px', dark: true, cc: '#2E9E7A', ic: 'check', h: 'Confirma, no avisa', p: 'Cuando sube fuerte, la bolsa probablemente ya cayó meses antes. Úsalo para confirmar una fase.' })}`;
    const { el, tt, q } = open(ctx, t, { id: 's21', title: 'Desempleo', kick: 'Indicadores · desempleo', sets: [], html });
    showCard(ctx, q('.def'), t + 0.9);
    t = ctx.stop(Math.max(tt, t + 2.4));
    const uc = q('.urcard');
    ctx.show(uc, t, { x: 30, y: 0 });
    drawIn(ctx, uc.querySelector('svg'), t + 0.3, { d: 2.4 });
    ctx.show([...uc.querySelectorAll('.dot')], t + 1.2, { s: 0.5, y: 0, st: 0.6, ease: 'back.out(2)' });
    ctx.sfx(t + 1.8, 'boing');
    t = ctx.stop(t + 3.2);
    showCard(ctx, q('.conf'), t);
    return ctx.stop(t + 1.6);
  },
};

// ---------- s22 · Simulador de desempleo ----------
const s22 = {
  build(ctx, t, S) {
    const sim = citySim({
      state0: { u: 4 }, fin: 'job',
      controls: [{ k: 'u', label: 'Tasa de desempleo', min: 2.5, max: 8, step: 0.1, unit: ' %' }],
      buttons: [{ label: 'Desempleo 7 %', st: { u: 7 } }, { label: 'Normal 4 %', st: { u: 4 } }, { label: 'Pleno empleo 3 %', st: { u: 3 } }],
      steps: [{ u: 4 }, { u: 7 }, { u: 3 }, null],
      econ: (st) => ({ g: okunInv(st.u), u: st.u, pi: 4 + Math.max(0, 4 - st.u) * 0.8 }),
      ctrlNote: 'Ley de Okun: cada punto de desempleo arriba de 4 % resta 2 puntos de crecimiento.',
    });
    return simSlide(ctx, t, S, sim);
  },
};

// ---------- o05 · Cinco crisis ----------
const CRISES = [['2000-2002', 'Puntocom', 'Nasdaq', 'más de −75 %', '#7B5BD6'], ['2008-2009', 'Gran Recesión', 'Desempleo', 'más de 10 %', '#E8492F'], ['2013', 'Taper Tantrum', 'Sólo una insinuación', 'tasas largas ↑', '#3FA9F5'], ['2020', 'COVID-19', 'S&P 500', 'más de −30 % en < 1 mes', '#D9A441'], ['2022', 'Inflación y alzas', 'Acciones y bonos', 'cayeron juntos', '#E8632F']];
const o05 = {
  build(ctx, t) {
    const html = `<div class="crises"><i class="cline"></i>${CRISES.map(([y, n, k, v, c]) => `<div class="cz glass-dark" style="--cc:${c}"><span class="cy">${y}</span><b>${n}</b><small>${k}</small><em>${v}</em></div>`).join('')}</div>
      <div class="why glass-dark crisisq"><b>Patrón común:</b> en las cinco, la bolsa se movió <b>antes</b> que los indicadores trimestrales o mensuales.</div>`;
    const { el, tt, q, qa } = open(ctx, t, { id: 'o05', title: 'Cinco crisis, una lección', kick: 'Indicadores · complementario', sets: [], html });
    const cz = qa('.cz'), ln = q('.cline');
    ctx.M.fromTo(ln, { scaleX: 0 }, { scaleX: 1, transformOrigin: '0 50%', duration: 1.4, ease: 'inout', immediateRender: false }, t + 0.8);
    ctx.show(cz.slice(0, 2), t + 1.2, { y: 40, st: 0.3, s: 0.94 });
    t = ctx.stop(Math.max(tt, t + 2.6));
    ctx.show(cz.slice(2, 4), t, { y: 40, st: 0.3, s: 0.94 });
    t = ctx.stop(t + 1.6);
    ctx.show(cz[4], t, { y: 40, s: 0.94 });
    ctx.show(q('.crisisq'), t + 0.8, { y: 20 });
    ctx.valu.act(t + 1.0, 'nod', 1.0);
    return ctx.stop(t + 2.2);
  },
};

// ---------- o06 · Efecto Tequila ----------
const TEQ = [['Devaluación del peso', 100, 'más de', '%', '#E8632F'], ['Inflación 1995', 50, 'más de', '%', '#D9A441'], ['CETES', 80, 'más de', '%', '#7fd0ff']];
const o06 = {
  build(ctx, t) {
    const chain = ['Déficit de cuenta corriente', 'Tipo de cambio semifijo', 'Diciembre 1994: se deja de defender al peso', 'Devaluación', 'Inflación y tasas', 'PIB y bolsa'];
    const html = `<div class="tqchain">${chain.map((c, i) => `<span class="tq">${c}</span>${i < chain.length - 1 ? `<i>${icon('arrow', 24, 2.2)}</i>` : ''}`).join('')}</div>
      <div class="tqnums">${TEQ.map(([k, v, pre, suf, c]) => `<div class="tn glass-dark" style="--cc:${c}"><small>${pre}</small><b data-v="${v}">0</b><span>${suf}</span><em>${k}</em></div>`).join('')}</div>
      ${ccard({ cls: 'resc', style: 'left:96px;top:760px;width:1400px', dark: true, cc: '#2E9E7A', ic: 'shield', h: 'Rescate internacional', p: 'Coordinado por Estados Unidos y organismos multilaterales. Lección: <b>ningún indicador se analiza aislado</b>; todo se movió a la vez.' })}`;
    const { el, tt, q, qa } = open(ctx, t, { id: 'o06', title: 'El Efecto Tequila', kick: 'Indicadores · complementario · México 1994-1995', sets: [], html });
    const ch = q('.tqchain');
    ctx.show([...ch.children], t + 0.8, { x: -20, y: 0, st: 0.16, d: 0.45 });
    t = ctx.stop(Math.max(tt, t + 2.8));
    const tn = qa('.tn');
    ctx.show(tn, t, { y: 30, st: 0.25, s: 0.92 });
    tn.forEach((n, i) => { const b = n.querySelector('b'); ctx.count(b, t + 0.3 + i * 0.25, 0, +b.dataset.v, 1.4, 0, '', ''); });
    ctx.sfx(t + 0.3, 'tick');
    t = ctx.stop(t + 2.4);
    showCard(ctx, q('.resc'), t);
    ctx.valu.act(t + 0.5, 'nod', 1.0);
    return ctx.stop(t + 1.8);
  },
};

export default { s13, o01, s14, o02, d04: dom, s15, s16, d05: dom, s17, o03, s18, s19, d06: dom, s20, o04, s21, d07: dom, s22, o05, o06 };
