// Bloque C del M6: capítulo 5 «Activa vs. pasiva» (SPIVA, la aritmética de Sharpe, DALBAR), capítulo 6
// «Diversificación» (noche: Markowitz, simulador de correlación, Statman, crisis, perfiles y la UPIA) y capítulo 7
// «Asset allocation» (lastre y vela, Brinson, rangos por perfil, simulador, Siefores y beta por sector + simulador).
import { icon } from '../ui.js';
import { cam, ccard, showCard } from './common.js';
import { fx, showFx, showRow, showNote, tileHTML } from './parts.js';
import { simSlide } from './simslide.js';
import { scene, beats, pc, src, citeHTML, cartaAt, donutSVG, showDonut, vbarsSVG, showVbars, stackHTML, showStack, partsKick, grow, hbarsHTML, showHbar } from './m6.js';
import { SEA_CAM } from '../world/sea.js';
import { CT_CAM } from '../world/carta.js';
import { lineChart, drawIn } from './viz.js';
import { seaSet } from './a.js';

const f1 = (v) => (v < 0 ? '−' : '') + Math.abs(v).toFixed(1);
// anillo de porcentaje (para el 90 / 40 / 100 de Ibbotson y Kaplan)
const ringSVG = (v, col, txt) => { const R = 70, C = 2 * Math.PI * R, L = (C * v) / 100; return `<svg class="m6-ring" viewBox="0 0 180 180" width="180" height="180" data-len="${L.toFixed(1)}" data-c="${C.toFixed(1)}"><circle cx="90" cy="90" r="${R}" class="rb" stroke-width="18" fill="none"/><circle class="rf" cx="90" cy="90" r="${R}" stroke="${col}" stroke-width="18" fill="none" stroke-linecap="round" stroke-dasharray="${L.toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 90 90)"/><text x="90" y="104" class="rt">${txt}</text></svg>`; };
const showRing = (ctx, svg, t) => { const L = +svg.dataset.len, C = +svg.dataset.c, c = svg.querySelector('.rf'); ctx.gsap.set(c, { attr: { 'stroke-dasharray': `0 ${C}` } }); ctx.M.fromTo(c, { attr: { 'stroke-dasharray': `0 ${C}` } }, { attr: { 'stroke-dasharray': `${L} ${C}` }, duration: 1.1, ease: 'inout', immediateRender: false }, t); return t + 1.1; };

// =====================================================================  Capítulo 5 · Activa vs. pasiva
// ---------- v02 · Dos formas de navegar ----------
const v02 = {
  build(ctx, t, S) {
    const row = (k, a, p) => `<div class="m6-cr"><span>${k}</span><b class="a">${a}</b><b class="p">${p}</b></div>`;
    const html = ccard({ cls: 'm6-v2a', h: 'Activa · el zigzag', ic: 'zigzag', p: 'Busca <b>superar</b> a un índice de referencia, el <i>benchmark</i>. Un gestor, o tú, escoge instrumentos con el análisis fundamental o técnico del Módulo 5.', style: 'left:96px;top:300px;width:740px', cc: '#D7263D' }) +
      ccard({ cls: 'm6-v2b', h: 'Pasiva · la corriente', ic: 'wave', p: 'Renuncia a eso a propósito: <b>copia</b> un índice completo con fondos indexados o ETF, como vimos en el Módulo 3.', style: 'left:900px;top:300px;width:760px', cc: '#1695A8' }) +
      `<div class="card glass cc m6-cost" style="left:96px;top:570px;width:1564px;--cc:#C9862A"><div class="m6-cr m6-hr"><span>Lo que cuesta navegar</span><b class="a">${icon('zigzag', 26, 2)} Activa</b><b class="p">${icon('wave', 26, 2)} Pasiva</b></div>${row('Análisis', 'constante', 'mínimo')}${row('Operaciones', 'frecuentes', 'pocas')}${row('Comisiones', 'más altas', 'bajas')}</div>` +
      `<div class="card glass cc m6-v2q" style="left:96px;top:866px;width:1300px;--cc:#E0892B"><span class="ic">${icon('scale', 34, 1.8)}</span><h4>¿El zigzag gana lo suficiente para pagar sus costos?</h4><span class="m6-next">${icon('arrow', 22, 2.2)} Más de 20 años de datos</span></div>`;
    const { el, tt, q, qa } = scene(ctx, t, S, { sets: ['sea'], html, camFrom: { ...SEA_CAM.wide } });
    seaSet(ctx, t, { fleet: 0, wave: 0.22, gulls: 1 });
    cam(ctx, 'sea', t + 0.3, { ...SEA_CAM.high, el: 22, dist: 40, ty: 4 }, 3, 'inout');
    const sea = ctx.sets.sea.S;
    return beats(ctx, t, tt, [
      (t) => { ctx.M.to(sea, { fleet: 1, duration: 1.4, ease: 'out' }, t + 0.6); return showCard(ctx, q('.m6-v2a'), t + 1.0); },
      (t) => { ctx.valu.act(t + 0.4, 'point', 1); return showCard(ctx, q('.m6-v2b'), t); },
      (t) => { const c = q('.m6-cost'); ctx.show(c, t, { y: 24 }); ctx.show(c.querySelectorAll('.m6-cr'), t + 0.3, { x: -14, y: 0, st: 0.22, d: 0.45 }); return t + 1.6; },
      (t) => { const c = q('.m6-v2q'); ctx.show(c, t, { y: 24, s: 0.96 }); ctx.show(c.querySelector('.m6-next'), t + 0.6, { x: -10, y: 0 }); ctx.valu.act(t + 0.5, 'think', 1.2); return t + 1.4; },
    ]);
  },
};

// ---------- v03 · La evidencia del SPIVA ----------
const v03 = {
  build(ctx, t, S) {
    const html = citeHTML({ cls: 'm6-v3c', yr: '2002', who: 'S&P Dow Jones Indices · reporte SPIVA', h: 'Fondos activos contra su índice', p: 'Cuenta también a los fondos que cerraron por malos resultados: sin sesgo de supervivencia.', style: 'left:96px;top:300px;width:720px', cc: '#1E4FA0' }) +
      `<div class="card glass cc m6-v3b" style="left:880px;top:300px;width:800px;--cc:#D7263D"><h4>Fondos activos de acciones grandes de EE. UU. <b>por debajo</b> del S&amp;P 500</h4>
        ${hbarsHTML([{ k: '1 año · 2025', v: 79, c: '#D7263D', ghost: 65, gk: '2024: 65 %' }, { k: '15 años', v: 89.93, c: '#a51d30', txt: '≈ 90 %' }, { k: '20 años', v: 92.89, c: '#7a1424', txt: '≈ 93 %' }], { cls: 'm6-spiva' })}${src('SPIVA U.S. Year-End 2025')}</div>` +
      `<div class="card glass cc m6-fix" style="left:96px;top:620px;width:720px;--cc:#E0892B"><span class="m6-fixk">${icon('alert', 24, 2)} Corrección al documento</span><p>El gráfico pone <b>65 % a 10 años</b>, pero ése es el dato de <b>2024 a un año</b>. A 10, 15 y 20 años la cifra es mucho más alta.</p></div>` +
      `<div class="card glass cc m6-mx" style="left:880px;top:723px;width:800px;--cc:#2E9E5B"><span class="m6-big t-display">75.6 %</span><div><h4>México · 2025</h4><p>de los fondos de acciones mexicanas quedó por debajo del S&amp;P/BMV IRT, que subió <b>35.2 %</b>.</p>${src('SPIVA Latin America Year-End 2025')}</div></div>`;
    const { el, tt, q, qa } = scene(ctx, t, S, { paper: true, pal: 'chart', html });
    const hb = q('.m6-spiva');
    return beats(ctx, t, tt, [
      (t) => { ctx.show(q('.m6-v3c'), t + 1.0, { y: 24 }); ctx.valu.act(t + 1.6, 'nod', 1); return t + 2; },
      (t) => { ctx.show(q('.m6-v3b'), t, { y: 24 }); ctx.M.set(hb.querySelectorAll('.m6-hb'), { autoAlpha: 0 }, t); ctx.M.set(q('.m6-v3b .m6-src'), { autoAlpha: 0 }, t); ctx.sfx(t + 1.0, 'pop'); return showHbar(ctx, hb, 0, t + 0.3); },
      (t) => { showHbar(ctx, hb, 1, t); showHbar(ctx, hb, 2, t + 0.6); ctx.show(q('.m6-v3b .m6-src'), t + 1.4, { y: 6 }); showCard(ctx, q('.m6-fix'), t + 1.2); ctx.valu.act(t + 1.4, 'think', 1.2); return t + 2.4; },
      (t) => { const c = q('.m6-mx'); ctx.show(c, t, { y: 24 }); ctx.show(c.querySelector('.m6-big'), t + 0.2, { s: 0.6, y: 0, ease: 'back.out(2)' }); ctx.valu.act(t + 0.8, 'point', 1); return t + 1.6; },
    ]);
  },
};

// ---------- o02 · La aritmética de la gestión activa ----------
const o02 = {
  build(ctx, t, S) {
    const html = citeHTML({ cls: 'm6-o2c', yr: '1991', who: 'William F. Sharpe · Financial Analysts Journal (CFA Institute)', h: 'La aritmética de la gestión activa', p: 'Un argumento sin estadística: sólo sumas y restas.', style: 'left:96px;top:300px;width:720px', cc: '#7C5CC4' }) +
      `<div class="card glass cc m6-o2d" style="left:900px;top:300px;width:760px;--cc:#1695A8"><h4>El mercado completo <small>proporción ilustrativa</small></h4><div class="m6-dw">${donutSVG([{ v: 45, c: '#1695A8' }, { v: 55, c: '#D7263D' }], { r: 110, w: 54 })}
        <ul class="m6-leg"><li class="lp"><i style="background:#1695A8"></i><span><b>Pasivos</b> · por definición, el rendimiento del mercado antes de costos</span></li><li class="la"><i style="background:#D7263D"></i><span><b>Activos</b> · en conjunto, también el mercado antes de costos</span></li></ul></div></div>` +
      fx({ k: 'Pura aritmética', cls: 'm6-o2f', style: 'left:96px;top:606px;width:760px', rows: ['Mercado = pasivos + activos', 'Antes de costos: activos <b>en conjunto</b> = mercado', 'Después de costos: activo promedio <b class="hot">&lt;</b> pasivo promedio'], note: 'No dice que ningún gestor gane; dice que <b>el promedio no puede</b>, porque paga más.' });
    const { el, tt, q, qa } = scene(ctx, t, S, { paper: true, pal: 'chart', html });
    const d = q('.m6-o2d');
    return beats(ctx, t, tt, [
      (t) => { ctx.show(q('.m6-o2c'), t + 1.0, { y: 24 }); ctx.valu.act(t + 1.6, 'wave', 1.4); return t + 2; },
      (t) => { ctx.show(d, t, { y: 24 }); showDonut(ctx, d.querySelector('svg'), t + 0.3); ctx.show(d.querySelector('.lp'), t + 0.8, { x: 12, y: 0 }); ctx.M.set(d.querySelector('.la'), { autoAlpha: 0 }, t); return t + 1.6; },
      (t) => { const e = showFx(ctx, q('.m6-o2f'), t, 2); ctx.show(d.querySelector('.la'), t + 0.8, { x: 12, y: 0 }); ctx.valu.act(t + 0.6, 'point', 1); return e; },
      (t) => { showRow(ctx, q('.m6-o2f'), 2, t, { hl: 1 }); showNote(ctx, q('.m6-o2f'), t + 0.7); ctx.valu.act(t + 1, 'nod', 1); return t + 1.6; },
    ]);
  },
};

// ---------- v04 · La brecha del comportamiento ----------
const DAL = [[2022, -18.11, -21.17], [2023, 26.29, 20.79], [2024, 25.02, 16.54], [2025, 17.88, 17.16]];
const v04 = {
  build(ctx, t, S) {
    const W = 800, P = { l: 70, r: 20, b: 60 }, slot = (W - P.l - P.r) / 8;
    const yrs = DAL.map(([y], j) => `<text class="xk m6-yrl" x="${(P.l + slot * (2 * j + 1)).toFixed(1)}" y="${380 - P.b + 36}">${y}</text>`).join('');
    const bars = vbarsSVG(DAL.flatMap(([y, s, i]) => [{ v: s, c: '#1E4FA0', k: '', txt: f1(s) }, { v: i, c: '#E0892B', k: '', txt: f1(i) }]), { w: W, h: 380, min: -25, max: 32, yt: [[-20, '−20 %'], [0, '0'], [10, '10 %'], [20, '20 %'], [30, '30 %']], cls: 'm6-dal', pad: P, extra: yrs });
    const html = citeHTML({ cls: 'm6-v4c', yr: '1994', who: 'DALBAR · Quantitative Analysis of Investor Behavior', h: 'El inversionista contra su propio mercado', p: 'No mide fondos: mide lo que la gente <b>realmente</b> gana al entrar y salir.', style: 'left:96px;top:300px;width:700px', cc: '#E0892B' }) +
      `<div class="card glass cc m6-v4b" style="left:860px;top:300px;width:840px;--cc:#1E4FA0"><div class="m6-lg2"><span><i style="background:#1E4FA0"></i>S&amp;P 500</span><span><i style="background:#E0892B"></i>Inversionista promedio de acciones</span></div>${bars}
        <div class="chips m6-gaps"><span class="chip hot">2024 · brecha de 848 pb</span><span class="chip">2025 · 72 pb: la 3.ª más chica desde 1985</span></div></div>` +
      `<div class="card glass cc m6-capt" style="left:96px;top:610px;width:700px;--cc:#D7263D"><div class="hd"><span class="ic">${icon('anchor', 34, 1.8)}</span><h4>El problema no es el barco: es el capitán</h4></div>
        <div class="m6-emo"><div><b>Euforia</b><span>compra caro</span></div><div><b>Pánico</b><span>vende barato</span></div></div><p>Por eso el perfil bien definido y la disciplina valen tanto como el instrumento.</p></div>`;
    const { el, tt, q, qa } = scene(ctx, t, S, { sets: ['carta'], pal: 'chart', html, camFrom: { ...CT_CAM.table } });
    cartaAt(ctx, t, 5);
    cam(ctx, 'carta', t + 0.3, { ...CT_CAM.table, az: -24, el: 30, dist: 18, tx: 5, tz: 1 }, 3, 'inout');
    const b = q('.m6-v4b'), svg = b.querySelector('svg');
    return beats(ctx, t, tt, [
      (t) => { ctx.show(q('.m6-v4c'), t + 1.0, { y: 24 }); return t + 2; },
      (t) => { ctx.show(b, t, { y: 24 }); ctx.M.set(b.querySelectorAll('.m6-vb .vv, .m6-yrl'), { autoAlpha: 0 }, t); ctx.M.set(b.querySelector('.m6-gaps'), { autoAlpha: 0 }, t); showVbars(ctx, svg, t + 0.3, { only: [0, 1, 2, 3], st: 0.25 }); ctx.show([...b.querySelectorAll('.m6-yrl')].slice(0, 2), t + 0.6, { y: 8, st: 0.3 }); ctx.valu.act(t + 1, 'point', 1); return t + 2; },
      (t) => { showVbars(ctx, svg, t, { only: [4, 5, 6, 7], st: 0.25 }); ctx.show([...b.querySelectorAll('.m6-yrl')].slice(2), t + 0.3, { y: 8, st: 0.3 }); ctx.show(b.querySelectorAll('.m6-gaps .chip'), t + 1.6, { y: 10, st: 0.3 }); ctx.M.set(b.querySelector('.m6-gaps'), { autoAlpha: 1 }, t + 1.6); ctx.valu.act(t + 1.6, 'shake', 1.2); return t + 2.6; },
      (t) => { const c = q('.m6-capt'); ctx.show(c, t, { y: 24 }); ctx.show(c.querySelectorAll('.m6-emo > div'), t + 0.4, { y: 14, st: 0.3 }); ctx.valu.act(t + 0.8, 'nod', 1); return t + 1.6; },
    ]);
  },
};

// ---------- v05 · ¿Qué hago con esto? ----------
const v05 = {
  build(ctx, t, S) {
    const T = [['search', 'No siempre es inútil', 'En mercados menos eficientes, como algunos emergentes o la deuda especulativa, ciertos gestores han mostrado ventajas.', '#2C6FB7'],
      ['percent', 'La pregunta con evidencia', '¿Pago más comisión por una gestión que, en el mercado más grande y estudiado, rara vez compensa su costo?', '#E0892B'],
      ['anchor', 'Y el capitán', 'Aun con un vehículo pasivo y barato, el propio comportamiento puede ser la mayor fuente de bajo rendimiento.', '#D7263D']];
    const html = T.map(([ic, h, p, c], i) => tileHTML(ic, h, p, { cls: 'm6-v5t', style: `left:96px;top:${300 + i * 218}px;width:760px`, cc: c })).join('') +
      `<div class="card glass cc m6-core" style="left:920px;top:300px;width:740px;--cc:#1695A8"><h4>Para Marina: núcleo y satélite</h4><div class="m6-dw">${donutSVG([{ v: 85, c: '#1695A8' }, { v: 15, c: '#D7263D' }], { r: 108, w: 52 })}
        <ul class="m6-leg"><li><i style="background:#1695A8"></i><span><b>Núcleo pasivo y barato</b> · la mayor parte</span></li><li><i style="background:#D7263D"></i><span><b>Satélite activo</b> · una porción pequeña que pueda vigilar</span></li></ul></div><p class="m6-tn">Proporción ilustrativa. Lo esencial: que las emociones no manejen el timón.</p></div>`;
    const { el, tt, q, qa } = scene(ctx, t, S, { sets: ['sea'], html, camFrom: { ...SEA_CAM.stern } });
    seaSet(ctx, t, { wave: 0.2, speed: 0.7 });
    cam(ctx, 'sea', t + 0.3, { ...SEA_CAM.stern, az: 130, dist: 22, shift: 0 }, 3, 'inout');
    const ts = qa('.m6-v5t');
    return beats(ctx, t, tt, [
      (t) => showCard(ctx, ts[0], t + 1.0),
      (t) => { ctx.valu.act(t + 0.4, 'think', 1.2); return showCard(ctx, ts[1], t); },
      (t) => { ctx.valu.act(t + 0.4, 'point', 1); return showCard(ctx, ts[2], t); },
      (t) => { const c = q('.m6-core'); ctx.show(c, t, { y: 24 }); showDonut(ctx, c.querySelector('svg'), t + 0.3); ctx.show(c.querySelectorAll('.m6-leg li, .m6-tn'), t + 0.9, { x: 12, y: 0, st: 0.25 }); ctx.valu.act(t + 1.2, 'nod', 1); return t + 2.2; },
    ]);
  },
};

// =====================================================================  Capítulo 6 · Diversificación (noche)
const P1 = 'M5 60 L40 35 L75 50 L110 20 L145 45 L180 25 L215 40', P1b = 'M5 67 L40 42 L75 57 L110 27 L145 52 L180 32 L215 47', P0 = 'M5 42 L40 58 L75 30 L110 50 L145 62 L180 36 L215 52', PM = 'M5 30 L40 55 L75 40 L110 70 L145 45 L180 65 L215 50';
const mini = (a, b) => `<svg viewBox="0 0 220 90" width="220" height="90"><path d="${a}" class="r1"/><path d="${b}" class="r2"/></svg>`;
const HULL = 'M20 50 L620 50 L575 170 Q320 198 65 170 Z';
const hullSVG = () => `<svg class="m6-hull" viewBox="0 0 640 210" width="640" height="210"><defs><clipPath id="m6hc"><path d="${HULL}"/></clipPath></defs>
  <g clip-path="url(#m6hc)"><rect x="0" y="40" width="640" height="170" class="hb"/><rect class="wt" x="170" y="190" width="150" height="0"/></g><path d="${HULL}" class="hl"/>
  ${[170, 320, 470].map((x) => `<line x1="${x}" x2="${x}" y1="50" y2="192" class="bk"/>`).join('')}<line x1="0" x2="640" y1="150" y2="150" class="wl"/>
  <text x="245" y="34" class="tk wtk">inundado</text><text x="545" y="34" class="tk ok">a flote</text></svg>`;
const x02 = {
  build(ctx, t, S) {
    const html = ccard({ cls: 'm6-x2a', dark: 1, h: 'Compartimentos estancos', ic: 'layers', p: 'Repartir el capital entre activos que <b>no se mueven igual</b>: baja el riesgo total sin sacrificar en la misma proporción el rendimiento.', html: hullSVG(), style: 'left:96px;top:300px;width:760px' }) +
      citeHTML({ cls: 'm6-x2c', dark: 1, yr: '1952', who: 'Harry Markowitz · «Portfolio Selection», Journal of Finance', h: 'Nobel de Economía 1990', p: 'La pregunta dejó de ser qué acción es barata y pasó a ser <b>cómo se mueven juntas</b>.', style: 'left:900px;top:300px;width:760px', cc: '#7fe3d0' }) +
      `<div class="card glass-dark cc m6-rho" style="left:900px;top:564px;width:760px;--cc:#7fe3d0"><h4>La correlación ρ · de −1 a +1</h4><div class="m6-rhos">
        <div><b>ρ = +1</b>${mini(P1, P1b)}<small>se mueven idéntico: no hay diversificación</small></div><div><b>ρ = 0</b>${mini(P1, P0)}<small>independientes</small></div><div><b>ρ = −1</b>${mini(P1, PM)}<small>se mueven al revés</small></div></div><div class="m6-rhobar"><i></i><span>−1</span><span>0</span><span>+1</span></div></div>` +
      fx({ k: 'Dos activos: 60 % acciones (σ 18 %) y 40 % bonos (σ 6 %)', dark: 1, cls: 'm6-x2f', style: 'left:96px;top:300px;width:760px', rows: ['σ<sub>p</sub>² = w₁²σ₁² + w₂²σ₂² + 2·w₁·w₂·<b class="hot">ρ</b>·σ₁·σ₂', { cls: 'm6-x2r', html: hbarsHTML([{ k: 'ρ = 1', v: 13.2, c: '#ff7a8a', txt: '13.2 %' }, { k: 'ρ = 0', v: 11.06, c: '#FFD27A', txt: '11.1 %' }, { k: 'ρ = −1', v: 8.4, c: '#7fe3d0', txt: '8.4 %' }], { max: 15, cls: 'm6-x2h' }) }] });
    const { el, tt, q, qa } = scene(ctx, t, S, { sets: ['sea'], html, camFrom: { ...SEA_CAM.boat } });
    seaSet(ctx, t, { lamp: 1, gulls: 0, wave: 0.3 });
    cam(ctx, 'sea', t + 0.3, { ...SEA_CAM.side, az: -70, dist: 26, el: 7 }, 3, 'inout');
    const a = q('.m6-x2a'), wt = a.querySelector('.wt');
    return beats(ctx, t, tt, [
      (t) => { showCard(ctx, a, t + 1.0); ctx.gsap.set(a.querySelectorAll('.tk'), { autoAlpha: 0 }); ctx.M.fromTo(wt, { attr: { y: 190, height: 0 } }, { attr: { y: 66, height: 124 }, duration: 1.6, ease: 'inout', immediateRender: false }, t + 1.8); ctx.show(a.querySelector('.wtk'), t + 2.4, { y: 6 }); ctx.show(a.querySelector('.ok'), t + 3.0, { y: 6 }); return t + 3.7; },
      (t) => { ctx.show(q('.m6-x2c'), t, { y: 24 }); ctx.valu.act(t + 0.6, 'wave', 1.4); return t + 1.4; },
      (t) => { const c = q('.m6-rho'); ctx.show(c, t, { y: 24 }); ctx.show(c.querySelectorAll('.m6-rhos > div'), t + 0.4, { y: 14, st: 0.3 }); grow(ctx, [c.querySelector('.m6-rhobar i')], t + 0.3, { d: 1 }); ctx.valu.act(t + 1, 'point', 1); return t + 1.8; },
      (t) => { ctx.hide(a, t); const f = q('.m6-x2f'), e = showFx(ctx, f, t + 0.3, 1); showRow(ctx, f, 1, e); const h = f.querySelector('.m6-x2h'); ctx.M.set(h.querySelectorAll('.m6-hb'), { autoAlpha: 0 }, t); [0, 1, 2].forEach((i) => showHbar(ctx, h, i, e + 0.3 + i * 0.5)); ctx.valu.act(e + 1.6, 'nod', 1); return e + 2.4; },
    ]);
  },
};

// ---------- x03 · Simulador · La correlación ----------
const sgP = (w, r) => Math.sqrt(Math.max(0, (18 * w) ** 2 + (6 * (1 - w)) ** 2 + 2 * r * 18 * w * 6 * (1 - w)));
const CW = 840, CHh = 420, CP = { l: 74, r: 30, t: 30, b: 58 };
const cX = (s) => CP.l + (s / 20) * (CW - CP.l - CP.r), cY = (e) => CHh - CP.b - ((e - 6.5) / 4) * (CHh - CP.t - CP.b);
const SIM_RHO = {
  state0: { rho: 0.5, w: 60 },
  controls: [
    { k: 'rho', label: 'Correlación ρ', min: -1, max: 1, step: 0.05, fmt: (v) => (v < -0.001 ? '−' : '') + Math.abs(v).toFixed(2), minL: '−1', maxL: '+1' },
    { k: 'w', label: 'Peso en acciones', min: 0, max: 100, step: 1, fmt: (v) => Math.round(v) + ' %', minL: '0 %', maxL: '100 %' },
  ],
  buttons: [{ label: 'ρ = 1', st: { rho: 1 } }, { label: 'ρ = 0', st: { rho: 0 } }, { label: 'ρ = −1', st: { rho: -1, w: 25 } }],
  steps: [null, { rho: 1 }, { rho: 0 }, { rho: -1, w: 25 }],
  compute(st) {
    const w = st.w / 100; let mw = 0, ms = 99;
    for (let k = 0; k <= 100; k++) { const x = sgP(k / 100, st.rho); if (x < ms - 1e-9) { ms = x; mw = k; } }
    return { s: sgP(w, st.rho), E: 10 * w + 7 * (1 - w), mw, ms };
  },
  render(box, v, st) {
    box.querySelector('.k1').textContent = v.s.toFixed(1) + ' %';
    box.querySelector('.k2').textContent = v.E.toFixed(1) + ' %';
    box.querySelector('.k3').textContent = v.ms.toFixed(1) + ' %';
    box.querySelector('.k3w').textContent = `con ${v.mw} % en acciones`;
    const g = box.querySelector('svg.m6-fr'); let d = '';
    for (let k = 0; k <= 60; k++) { const w = k / 60; d += `${k ? 'L' : 'M'}${cX(sgP(w, st.rho)).toFixed(1)} ${cY(10 * w + 7 * (1 - w)).toFixed(1)} `; }
    g.querySelector('.cv').setAttribute('d', d);
    g.querySelector('.pt').setAttribute('transform', `translate(${cX(v.s).toFixed(1)} ${cY(v.E).toFixed(1)})`);
    g.querySelector('.mn').setAttribute('transform', `translate(${cX(v.ms).toFixed(1)} ${cY(10 * v.mw / 100 + 7 * (1 - v.mw / 100)).toFixed(1)})`);
  },
};
const x03 = {
  build(ctx, t, S) {
    const grid = [7, 8, 9, 10].map((e) => `<line class="g" x1="${CP.l}" x2="${CW - CP.r}" y1="${cY(e)}" y2="${cY(e)}"/><text class="yt" x="${CP.l - 12}" y="${cY(e) + 7}">${e} %</text>`).join('') + [0, 5, 10, 15, 20].map((s) => `<text class="xt" x="${cX(s)}" y="${CHh - CP.b + 34}">${s} %</text>`).join('');
    const custom = `<div class="card glass-dark m6-simk m6-rk" style="left:96px;top:300px;width:520px"><small>Volatilidad de la cartera</small><b class="k1 t-display">0</b>
        <dl class="m6-kv3"><dt>Rendimiento esperado</dt><dd class="k2"></dd><dt>Mínimo riesgo posible</dt><dd><span class="k3"></span> <small class="k3w"></small></dd></dl><p class="m6-tn">Acciones: 10 % esperado, σ 18 % · bonos: 7 %, σ 6 % · ilustrativo</p></div>
      <div class="card glass-dark m6-simg" style="left:680px;top:300px;width:${CW + 40}px"><svg class="m6-fr" viewBox="0 0 ${CW} ${CHh}" width="${CW}" height="${CHh}">${grid}
        <text class="ax2" x="${CW - CP.r}" y="${CHh - 6}" style="text-anchor:end">volatilidad (oleaje) →</text><text class="ax2" x="${CP.l}" y="20">rendimiento ↑</text>
        <path class="ghost" d="M${cX(6)} ${cY(7)} L${cX(18)} ${cY(10)}"/><path class="cv"/>
        <g transform="translate(${cX(6)} ${cY(7)})"><circle r="10" fill="#7fb3d8"/><text x="-16" y="6" class="lb" style="text-anchor:end">bonos</text></g><g transform="translate(${cX(18)} ${cY(10)})"><circle r="10" fill="#ff7a8a"/><text x="-16" y="6" class="lb" style="text-anchor:end">acciones</text></g>
        <g class="mn"><circle r="9" class="mnc"/><text x="14" y="30" class="lb">mínimo</text></g><g class="pt"><circle r="15" fill="#7fe3d0"/><circle r="24" class="halo"/></g></svg></div>`;
    seaSet(ctx, t, { lamp: 1, gulls: 0, wave: 0.4 });
    const sea = ctx.sets.sea;
    const drive = (v) => { sea.S.wave = 0.08 + (v.s / 18) * 0.8; };
    return simSlide(ctx, t, S, { ...SIM_RHO, drive, custom, ctrlNote: 'σ² = w₁²σ₁² + w₂²σ₂² + 2·w₁·w₂·ρ·σ₁·σ₂ · el oleaje del mar sigue la volatilidad' }, { sets: ['sea'], camFrom: { ...SEA_CAM.boat }, kick: partsKick(S), cls: 'm6', intro: (ctx, el, t) => { ctx.show([el.querySelector('.m6-rk'), el.querySelector('.m6-simg')], t + 0.9, { y: 24, st: 0.2 }); cam(ctx, 'sea', t + 0.3, { ...SEA_CAM.boat, az: -20, dist: 30, el: 12 }, 3, 'inout'); } });
  },
};

// ---------- x04 · Tipos de diversificación ----------
const TYP = [['layers', 'Clase de activo', 'Renta fija, variable, efectivo y alternativos'], ['globe', 'Geográfica', 'Varios países: menos riesgo político y cambiario'], ['grid', 'Sectorial', 'Industrias con ciclos distintos'], ['bank', 'Por emisor', 'No concentrar en una empresa'], ['calendar', 'Temporal', 'Aportar a lo largo del tiempo (DCA)']];
const x04 = {
  build(ctx, t, S) {
    const N = [[1, 35], [2, 27.93], [5, 23.32], [10, 21.97], [20, 21.0], [30, 20.68], [40, 20.51], [60, 20.34], [100, 20.2]];
    const curve = lineChart({ w: 900, h: 330, x0: 0, x1: 100, y0: 15, y1: 37, yt: [[20, '20 %'], [25, '25 %'], [30, '30 %'], [35, '35 %']], xt: [[1, '1'], [30, '30'], [40, '40'], [100, '100 acciones']],
      bands: [{ x0: 30, x1: 40, label: '30 a 40', col: 'rgba(127,227,208,.16)' }],
      series: [{ pts: N, col: '#7fe3d0', w: 6 }, { pts: [[0, 20], [100, 20]], col: '#ff7a8a', w: 3, dash: '10 10', label: 'riesgo de mercado', lx: 62, ly: 18.6 }], pad: { r: 40, l: 80 } });
    const html = `<div class="m6-types" style="left:96px;top:300px;width:1564px">${TYP.map(([ic, h, p], i) => tileHTML(ic, h, p, { dark: 1, cls: 'm6-ty', style: '', cc: ['#7fe3d0', '#3fb6d6', '#FFD27A', '#ff9f6b', '#b79cff'][i] })).join('')}</div>
      <div class="card glass-dark cc m6-stat" style="left:96px;top:560px;width:960px;--cc:#7fe3d0"><h4>¿Cuántas acciones bastan? <small>modelo ilustrativo</small></h4>${curve}</div>
      ${citeHTML({ cls: 'm6-stc', dark: 1, yr: '1987', who: 'Meir Statman · Journal of Financial and Quantitative Analysis', h: 'Al menos 30 a 40 acciones al azar', p: 'El riesgo propio de cada empresa se puede eliminar casi por completo; <b>el del mercado, no</b>.', style: 'left:1100px;top:560px;width:580px', cc: '#FFD27A' })}`;
    const { el, tt, q, qa } = scene(ctx, t, S, { sets: ['carta'], html, camFrom: { ...CT_CAM.table } });
    cartaAt(ctx, t, 6);
    cam(ctx, 'carta', t + 0.3, { ...CT_CAM.table, az: 20, el: 34, dist: 18, tx: 2, tz: 0 }, 3, 'inout');
    const ty = qa('.m6-ty');
    return beats(ctx, t, tt, [
      (t) => { ctx.show(ty, t + 1.0, { y: 20, st: 0.15, a: 0.45 }); return t + 2.2; },
      (t) => { [0, 1].forEach((i) => ctx.M.to(ty[i], { opacity: 1, scale: 1.03, duration: 0.4 }, t + i * 0.3)); ctx.valu.act(t + 0.5, 'point', 1); return t + 1.2; },
      (t) => { [0, 1].forEach((i) => ctx.M.to(ty[i], { scale: 1, duration: 0.3 }, t)); [2, 3, 4].forEach((i, k) => ctx.M.to(ty[i], { opacity: 1, duration: 0.4 }, t + k * 0.3)); ctx.valu.act(t + 0.8, 'nod', 1); return t + 1.4; },
      (t) => { const c = q('.m6-stat'); ctx.show(c, t, { y: 24 }); drawIn(ctx, c.querySelector('svg'), t + 0.3, { d: 1.6 }); ctx.show(c.querySelector('.band'), t + 1.4, { y: 0 }); ctx.show(q('.m6-stc'), t + 1.2, { y: 24 }); ctx.valu.act(t + 1.8, 'think', 1.2); return t + 2.6; },
    ]);
  },
};

// ---------- x05 · Errores comunes ----------
const ERR = [['copy', 'Diversificación de nombre', '15 acciones distintas del mismo sector y país: ante el mismo golpe, se mueven juntas.', '#ff7a8a'], ['grid', 'Sobrediversificar', 'Tantos pedazos que costos y seguimiento se vuelven inmanejables, sin bajar más el riesgo.', '#FFD27A'], ['alert', 'Ignorar la correlación real', 'En las crisis las correlaciones tienden a subir: la protección se debilita cuando más se necesita.', '#ff9f6b'], ['doc', 'Contar líneas, no movimientos', 'Importa cómo se mueven entre sí, no cuántos renglones tiene el estado de cuenta.', '#7fe3d0']];
const x05 = {
  build(ctx, t, S) {
    const html = ERR.map(([ic, h, p, c], i) => tileHTML(ic === 'copy' ? 'layers' : ic, `<span class="m6-en">${i + 1}</span>${h}`, p, { dark: 1, cls: 'm6-err', style: `left:${96 + (i % 2) * 560}px;top:${300 + Math.floor(i / 2) * 262}px;width:530px`, cc: c })).join('');
    const { el, tt, q, qa } = scene(ctx, t, S, { sets: ['sea'], html, camFrom: { ...SEA_CAM.boat } });
    seaSet(ctx, t, { lamp: 1, gulls: 0, wave: 0.35 });
    cam(ctx, 'sea', t + 0.3, { ...SEA_CAM.boat, az: -10, dist: 24, el: 6, shift: 420 }, 3, 'inout');
    const sea = ctx.sets.sea.S, ts = qa('.m6-err');
    return beats(ctx, t, tt, [
      (t) => showCard(ctx, ts[0], t + 1.0),
      (t) => { ctx.valu.act(t + 0.4, 'shake', 1.2); return showCard(ctx, ts[1], t); },
      (t) => { ctx.M.to(sea, { wave: 0.9, heel: 10, duration: 2, ease: 'inout' }, t); ctx.valu.act(t + 0.6, 'shake', 1.4); return showCard(ctx, ts[2], t); },
      (t) => { ctx.M.to(sea, { wave: 0.35, heel: 0, duration: 2, ease: 'inout' }, t); ctx.valu.act(t + 0.6, 'nod', 1); return showCard(ctx, ts[3], t); },
    ]);
  },
};

// ---------- o03 · La correlación en crisis ----------
const o03 = {
  build(ctx, t, S) {
    const html = citeHTML({ cls: 'm6-o3c', dark: 1, yr: '2001', who: 'François Longin y Bruno Solnik · Journal of Finance', h: 'La correlación sube en los mercados bajistas', p: 'No en los alcistas: justo cuando más duele.', style: 'left:96px;top:300px;width:760px', cc: '#ff7a8a' }) +
      `<div class="card glass-dark cc m6-o3b" style="left:900px;top:300px;width:760px;--cc:#ff7a8a"><h4>Correlación entre mercados accionarios <small>ilustrativo</small></h4>${hbarsHTML([{ k: 'Mercado alcista', v: 35, c: '#7fe3d0', txt: 'más baja' }, { k: 'Mercado bajista', v: 80, c: '#ff7a8a', txt: 'más alta' }], { cls: 'm6-o3h' })}<p class="m6-quote">«En las crisis, las correlaciones se van a uno»</p></div>` +
      ccard({ cls: 'm6-o3d', dark: 1, h: 'La defensa: otra clase de activo', ic: 'shield', p: 'No más acciones de otros países, sino <b>deuda de alta calidad y efectivo</b>, que suelen comportarse distinto en esos momentos.', chips: ['Deuda de alta calidad', 'Efectivo'], style: 'left:96px;top:576px;width:760px', cc: '#7fe3d0' }) +
      ccard({ cls: 'm6-o3e', dark: 1, h: 'El primer compartimento estanco', ic: 'anchor', p: 'Por eso el <b>asset allocation</b>, el siguiente puerto, va antes que cualquier acción.', style: 'left:900px;top:680px;width:760px', cc: '#FFD27A' });
    const { el, tt, q, qa } = scene(ctx, t, S, { sets: ['sea'], html, camFrom: { ...SEA_CAM.side } });
    seaSet(ctx, t, { lamp: 1, gulls: 0, wave: 0.7, heel: 6 });
    cam(ctx, 'sea', t + 0.3, { ...SEA_CAM.side, az: -110, dist: 24, el: 5 }, 3, 'inout');
    const sea = ctx.sets.sea.S, h = q('.m6-o3h');
    return beats(ctx, t, tt, [
      (t) => { ctx.show(q('.m6-o3c'), t + 1.0, { y: 24 }); return t + 2; },
      (t) => { const b = q('.m6-o3b'); ctx.show(b, t, { y: 24 }); ctx.M.set(h.querySelectorAll('.m6-hb'), { autoAlpha: 0 }, t); showHbar(ctx, h, 0, t + 0.3); showHbar(ctx, h, 1, t + 0.9); ctx.show(b.querySelector('.m6-quote'), t + 1.8, { y: 10 }); ctx.M.to(sea, { wave: 1, heel: 12, duration: 2, ease: 'inout' }, t + 0.6); ctx.valu.act(t + 1.2, 'shake', 1.4); return t + 2.6; },
      (t) => { ctx.M.to(sea, { wave: 0.35, heel: 0, duration: 2.2, ease: 'inout' }, t); return showCard(ctx, q('.m6-o3d'), t); },
      (t) => { ctx.valu.act(t + 0.5, 'nod', 1); return showCard(ctx, q('.m6-o3e'), t); },
    ]);
  },
};

// ---------- x06 · Recomendaciones por perfil ----------
const PRF = [['Conservador', 10, 20, '10 a 20 %', 'La mayor parte en renta fija de corto y mediano plazo; una porción en un fondo indexado global para que la inflación no se coma el poder de compra.', '#3fb6d6'],
  ['Moderado', 40, 60, '40 a 60 %', 'Mezcla equilibrada, con diversificación geográfica y sectorial a propósito dentro de las acciones.', '#FFD27A'],
  ['Agresivo', 70, 90, '70 a 90 % o más', 'Renta variable diversificada en el mundo, incluso emergentes, aceptando más volatilidad de corto plazo.', '#ff7a8a']];
const x06 = {
  build(ctx, t, S) {
    const html = PRF.map(([k, a, b, txt, p, c], i) => `<div class="card glass-dark cc m6-pr" style="left:${96 + i * 528}px;top:300px;width:500px;--cc:${c}"><h4>${k}</h4><small>Renta variable</small><div class="m6-rng"><i style="left:${a}%;width:${b - a}%"></i><span style="left:0">0</span><span style="left:50%">50</span><span style="left:100%">100 %</span></div><b class="m6-rv">${txt}</b><p>${p}</p></div>`).join('') +
      citeHTML({ cls: 'm6-upia', dark: 1, yr: '1994', who: 'Uniform Prudent Investor Act · Uniform Law Commission (EE. UU.)', h: 'Diversificar es un deber legal', p: 'Quien administra dinero ajeno debe diversificar. Se basa en las reglas de inversión prudente del <i>Restatement</i> de 1992.', style: 'left:96px;top:700px;width:1100px', cc: '#7fe3d0' }) +
      `<div class="m6-stamp m6-st2" style="left:1240px;top:740px">Corrección · la ley es de <b>1994</b>, no 1992</div>`;
    const { el, tt, q, qa } = scene(ctx, t, S, { sets: ['carta'], html, camFrom: { ...CT_CAM.table } });
    cartaAt(ctx, t, 6);
    cam(ctx, 'carta', t + 0.3, { ...CT_CAM.table, az: -16, el: 40, dist: 17, tx: -1, tz: 1 }, 3, 'inout');
    const ps = qa('.m6-pr');
    return beats(ctx, t, tt, [
      ...[0, 1, 2].map((i) => (t) => { const c = ps[i]; ctx.show(c, t + (i ? 0 : 1.0), { y: 24 }); grow(ctx, [c.querySelector('.m6-rng i')], t + (i ? 0.4 : 1.4), { d: 0.8 }); ctx.valu.act(t + 0.8, i === 1 ? 'nod' : 'point', 1); return t + (i ? 1.4 : 2.4); }),
      (t) => { ctx.show(q('.m6-upia'), t, { y: 24 }); const st = q('.m6-st2'); ctx.gsap.set(st, { autoAlpha: 0 }); ctx.M.fromTo(st, { autoAlpha: 0, scale: 1.6, rotation: -12 }, { autoAlpha: 1, scale: 1, rotation: -6, duration: 0.5, ease: 'back.out(2)', immediateRender: false }, t + 0.8); ctx.sfx(t + 1.0, 'boing'); return t + 1.6; },
    ]);
  },
};

// =====================================================================  Capítulo 7 · Asset allocation
// ---------- k02 · Entre clases, no dentro ----------
const k02 = {
  build(ctx, t, S) {
    const html = ccard({ cls: 'm6-k2a', h: '¿Qué porcentaje va a cada clase?', ic: 'pie', p: 'Se decide <b>antes</b> de escoger los instrumentos concretos.', chips: ['Renta fija', 'Renta variable', 'Efectivo', 'Alternativos'], style: 'left:96px;top:300px;width:760px', cc: '#2C6FB7' }) +
      `<div class="card glass cc m6-k2b" style="left:900px;top:300px;width:760px;--cc:#16A085"><div class="m6-cls"><div class="m6-cl"><b>Renta fija</b><i></i><i></i><i></i></div><div class="m6-cl"><b>Renta variable</b><i></i><i></i><i></i></div><div class="m6-cl"><b>Efectivo</b><i></i></div></div>
        <div class="m6-cll"><span class="aa">${icon('swap', 22, 2)} <b>Asset allocation</b> · entre clases</span><span class="dv">${icon('grid', 22, 2)} <b>Diversificación</b> · dentro de cada clase</span></div></div>` +
      `<div class="card glass cc m6-k2c" style="left:96px;top:300px;width:620px;--cc:#2C6FB7"><h4>El barco</h4><div class="m6-kv"><div><span class="m6-sw sail"></span><b>Vela = renta variable</b><small>da velocidad</small></div><div><span class="m6-sw keel"></span><b>Lastre = renta fija</b><small>da estabilidad</small></div></div><p>Mucha vela y poco lastre: rápido, pero se escora con cada ráfaga.</p></div>` +
      ccard({ cls: 'm6-k2d', h: 'La mezcla decide cómo se siente la travesía', ic: 'compass', p: 'Más que cualquier acción en particular.', style: 'left:96px;top:620px;width:620px', cc: '#E0892B' });
    const { el, tt, q, qa } = scene(ctx, t, S, { sets: ['sea'], html, camFrom: { ...SEA_CAM.boat } });
    seaSet(ctx, t, { wave: 0.25 });
    cam(ctx, 'sea', t + 0.3, { ...SEA_CAM.boat, shift: 0 }, 3, 'inout');
    const sea = ctx.sets.sea.S, b = q('.m6-k2b');
    return beats(ctx, t, tt, [
      (t) => showCard(ctx, q('.m6-k2a'), t + 1.0),
      (t) => { ctx.show(b, t, { y: 24 }); ctx.show(b.querySelectorAll('.m6-cl'), t + 0.3, { y: 14, st: 0.2 }); ctx.show(b.querySelectorAll('.m6-cll span'), t + 1.0, { x: -10, y: 0, st: 0.4 }); ctx.valu.act(t + 0.8, 'point', 1); return t + 2.2; },
      (t) => { ctx.hide([q('.m6-k2a'), b], t); showCard(ctx, q('.m6-k2c'), t + 0.4); cam(ctx, 'sea', t, { ...SEA_CAM.side, az: -95, dist: 20, el: 4, shift: 380 }, 2.2, 'inout'); ctx.M.to(sea, { sail: 1.3, heel: 20, wave: 0.5, duration: 1.6, ease: 'inout' }, t + 1.2); ctx.M.to(sea, { sail: 1, heel: 6, wave: 0.3, duration: 1.6, ease: 'inout' }, t + 3.2); ctx.valu.act(t + 1.6, 'shake', 1.2); return t + 4.8; },
      (t) => { ctx.valu.act(t + 0.5, 'nod', 1); return showCard(ctx, q('.m6-k2d'), t); },
    ]);
  },
};

// ---------- k03 · La decisión que más pesa ----------
const k03 = {
  build(ctx, t, S) {
    const html = citeHTML({ cls: 'm6-k3c', yr: '1986', who: 'Brinson, Hood y Beebower · Financial Analysts Journal', h: '91 planes de pensiones de EE. UU.', p: 'De 1974 a 1983: ¿qué explica los altibajos del rendimiento de cada plan?', style: 'left:96px;top:300px;width:720px', cc: '#2C6FB7' }) +
      `<div class="m6-bnum" style="left:880px;top:300px;width:800px"><div class="glass card"><small>1986 · 91 planes</small><b class="t-display n1">93.6 %</b><span>la política de asignación de activos</span></div><div class="glass card"><small>1991 · 82 planes</small><b class="t-display n2">91.5 %</b><span>lo confirmaron</span></div></div>` +
      `<div class="card glass cc m6-ik" style="left:96px;top:610px;width:1564px;--cc:#E0892B"><span class="m6-fixk">${icon('alert', 24, 2)} Corrección a la lectura del documento · Ibbotson y Kaplan, Financial Analysts Journal, 2000</span>
        <div class="m6-rings"><div>${ringSVG(90, '#2C6FB7', '≈ 90 %')}<b>de los altibajos</b><small>de un fondo en el tiempo</small></div><div>${ringSVG(40, '#E0892B', '≈ 40 %')}<b>de las diferencias</b><small>entre fondos</small></div><div>${ringSVG(100, '#2E9E5B', '≈ 100 %')}<b>del nivel</b><small>de rendimiento</small></div></div></div>` +
      `<div class="card glass cc m6-k3z" style="left:96px;top:300px;width:1564px;--cc:#2C6FB7"><span class="ic">${icon('pie', 40, 1.8)}</span><h4>La decisión más importante no es qué acción comprar, sino <b>qué porcentaje</b> va a renta variable frente a renta fija.</h4></div>`;
    const { el, tt, q, qa } = scene(ctx, t, S, { paper: true, pal: 'chart', html });
    const ik = q('.m6-ik');
    return beats(ctx, t, tt, [
      (t) => { ctx.show(q('.m6-k3c'), t + 1.0, { y: 24 }); ctx.valu.act(t + 1.6, 'wave', 1.4); return t + 2; },
      (t) => { const c = qa('.m6-bnum > div'); ctx.show(c, t, { y: 24, st: 0.4 }); ctx.count(q('.m6-bnum .n1'), t + 0.3, 0, 93.6, 1.4, 1, '', ' %'); ctx.count(q('.m6-bnum .n2'), t + 0.7, 0, 91.5, 1.4, 1, '', ' %'); ctx.sfx(t + 1.6, 'pop'); return t + 2.2; },
      (t) => { ctx.show(ik, t, { y: 24 }); ctx.show(ik.querySelectorAll('.m6-rings > div'), t + 0.3, { y: 14, st: 0.3 }); ik.querySelectorAll('.m6-ring').forEach((r, i) => showRing(ctx, r, t + 0.5 + i * 0.35)); ctx.valu.act(t + 1, 'think', 1.4); return t + 2.4; },
      (t) => { ctx.hide([q('.m6-k3c'), q('.m6-bnum')], t); ctx.show(q('.m6-k3z'), t + 0.3, { y: 24, s: 0.97 }); ctx.valu.act(t + 0.8, 'nod', 1); return t + 1.4; },
    ]);
  },
};

// ---------- k04 · Asignación según el perfil ----------
const ALLOC = [['Conservador', '#1695A8', [[70, 85], [10, 20], [5, 10]]], ['Moderado', '#E0892B', [[40, 55], [40, 55], [5, 10]]], ['Agresivo', '#D7263D', [[10, 25], [70, 85], [0, 5]]]];
const CLS = [['Renta fija', '#3d86c6'], ['Renta variable', '#D7263D'], ['Efectivo o alternativos', '#9aa8b4']];
const k04 = {
  build(ctx, t, S) {
    const rows = ALLOC.map(([k, c, rr], i) => `<div class="m6-ar" data-i="${i}" style="--cc:${c}"><b class="an">${k}</b>${rr.map(([a, b], j) => `<div class="m6-at"><div class="m6-rng"><i style="left:${a}%;width:${Math.max(2, b - a)}%;--bc:${CLS[j][1]}"></i>${i === 1 && j === 1 ? '<em class="m6-marina" style="left:48%"><small>Marina · 48 %</small></em>' : ''}</div><span>${a === 0 ? 'hasta ' + b : a + ' a ' + b} %</span></div>`).join('')}</div>`).join('');
    const html = `<div class="card glass cc m6-alloc" style="left:96px;top:300px;width:1564px;--cc:#2C6FB7"><div class="m6-ar m6-hr"><span></span>${CLS.map(([k, c]) => `<b style="--bc:${c}"><i></i>${k}</b>`).join('')}</div>${rows}
      <p class="m6-tn">Rangos ilustrativos: se ajustan a la meta, el horizonte y la situación de cada quien.</p></div>`;
    const { el, tt, q, qa } = scene(ctx, t, S, { sets: ['carta'], pal: 'chart', html, camFrom: { ...CT_CAM.table } });
    cartaAt(ctx, t, 7);
    cam(ctx, 'carta', t + 0.3, { ...CT_CAM.table, az: 26, el: 36, dist: 18, tx: 4, tz: 0 }, 3, 'inout');
    const c = q('.m6-alloc'), rs = qa('.m6-alloc .m6-ar[data-i]');
    const row = (i, t) => { ctx.show(rs[i], t, { x: -16, y: 0 }); grow(ctx, rs[i].querySelectorAll('.m6-rng i'), t + 0.3, { d: 0.7, st: 0.2 }); return t + 1.3; };
    return beats(ctx, t, tt, [
      (t) => { ctx.show(c, t + 1.0, { y: 24 }); ctx.show(c.querySelector('.m6-hr'), t + 1.2, { y: 10 }); ctx.show(c.querySelector('.m6-tn'), t + 1.5, { y: 8 }); ctx.M.set(rs, { autoAlpha: 0 }, t); return t + 2.2; },
      (t) => row(0, t),
      (t) => row(1, t),
      (t) => { row(2, t); const m = c.querySelector('.m6-marina'); ctx.gsap.set(m, { autoAlpha: 0 }); ctx.M.fromTo(m, { autoAlpha: 0, y: -20 }, { autoAlpha: 1, y: 0, duration: 0.6, ease: 'back.out(2)', immediateRender: false }, t + 1.2); ctx.sfx(t + 1.4, 'pop'); ctx.valu.act(t + 1.4, 'nod', 1); return t + 2.2; },
    ]);
  },
};

// ---------- k05 · Simulador · Lastre y vela ----------
const SIM_LV = {
  state0: { w: 30 },
  controls: [{ k: 'w', label: 'Renta variable (vela)', min: 0, max: 100, step: 1, fmt: (v) => Math.round(v) + ' %', minL: '0 % · todo lastre', maxL: '100 % · toda vela' }],
  buttons: [{ label: 'Conservador', ic: 'anchor', st: { w: 15 } }, { label: 'Moderado', ic: 'compass', st: { w: 50 } }, { label: 'Agresivo', ic: 'sail', st: { w: 80 } }],
  steps: [null, { w: 15 }, { w: 50 }, { w: 80 }],
  compute(st) { const w = st.w / 100, E = 10 * w + 7 * (1 - w), s = sgP(w, 0.1); return { w, E, s, bad: E - 2 * s }; },
  render(box, v) {
    box.querySelector('.k1').textContent = pc(v.E);
    box.querySelector('.k2').textContent = pc(v.s);
    box.querySelector('.k3').textContent = pc(v.bad);
    box.querySelector('.m6-lvs .rv').style.flex = Math.max(0.001, v.w * 100); box.querySelector('.m6-lvs .rf').style.flex = Math.max(0.001, 100 - v.w * 100);
    box.querySelector('.m6-lvs .rv span').textContent = Math.round(v.w * 100) + ' % vela'; box.querySelector('.m6-lvs .rf span').textContent = Math.round(100 - v.w * 100) + ' % lastre';
    const set = (cls, k) => { box.querySelector(cls).style.transform = `scaleX(${Math.max(0, Math.min(1, k)).toFixed(3)})`; };
    set('.m6-mt.e i', v.E / 12); set('.m6-mt.s i', v.s / 20); set('.m6-mt.b i', -v.bad / 30);
  },
};
const k05 = {
  build(ctx, t, S) {
    const custom = `<div class="card glass m6-simk m6-lvk" style="left:96px;top:300px;width:520px"><small>Rendimiento esperado</small><b class="k1 t-display">0</b>
        <div class="m6-stack m6-lvs"><i class="rv" style="--bc:#D7263D"><span></span></i><i class="rf" style="--bc:#3d86c6"><span></span></i></div><p class="m6-tn">Acciones 10 %, σ 18 % · renta fija 7 %, σ 6 % · ρ 0.1 · ilustrativo</p></div>
      <div class="card glass m6-board" style="left:1220px;top:300px;width:460px"><h5>${icon('gauge', 24, 2)} Lo que se siente</h5>
        <div class="m6-mt e"><span>Rendimiento esperado</span><div><i style="--bc:#2E9E5B"></i></div><b class="k1b"></b></div>
        <div class="m6-mt s"><span>Oleaje · volatilidad</span><div><i style="--bc:#E0892B"></i></div><b class="k2"></b></div>
        <div class="m6-mt b"><span>Año muy malo · E − 2σ</span><div><i style="--bc:#D7263D"></i></div><b class="k3"></b></div></div>`;
    seaSet(ctx, t, { wave: 0.3 });
    const sea = ctx.sets.sea;
    const sim = { ...SIM_LV, render: (box, v, st) => { SIM_LV.render(box, v, st); box.querySelector('.k1b').textContent = pc(v.E); } };
    const drive = (v) => { sea.S.sail = 0.55 + v.w * 0.85; sea.S.heel = v.w * 24; sea.S.wave = 0.12 + (v.s / 18) * 0.7; sea.S.speed = 0.2 + v.w * 0.8; };
    return simSlide(ctx, t, S, { ...sim, drive, custom, ctrlNote: 'Año muy malo = rendimiento esperado − 2 × volatilidad · la vela y la escora del barco siguen la mezcla' }, { pal: 'sky', sets: ['sea'], camFrom: { ...SEA_CAM.boat }, kick: partsKick(S), cls: 'm6', intro: (ctx, el, t) => { ctx.show([el.querySelector('.m6-lvk'), el.querySelector('.m6-board')], t + 0.9, { y: 24, st: 0.2 }); cam(ctx, 'sea', t + 0.3, { ...SEA_CAM.boat, az: -60, dist: 22, el: 6 }, 3, 'inout'); } });
  },
};

// ---------- o04 · Las Siefores generacionales ----------
const o04 = {
  build(ctx, t, S) {
    const ages = [[20, 82], [30, 78], [40, 66], [50, 50], [60, 34], [65, 28]];
    const glide = lineChart({ w: 860, h: 330, x0: 20, x1: 65, y0: 0, y1: 100, yt: [[0, ''], [50, '50 %'], [100, '100 %']], xt: [[20, 'joven'], [42.5, 'a lo largo de la vida laboral'], [65, 'retiro']],
      series: [{ pts: ages, col: '#D7263D', w: 6, area: 1, label: 'renta variable', lx: 22, ly: 90 }, { pts: [[20, 100], [65, 100]], col: '#3d86c6', w: 0, label: 'renta fija', lx: 50, ly: 92 }], pad: { r: 40 } });
    const html = citeHTML({ cls: 'm6-o4c', yr: '2019', who: 'CONSAR · diciembre de 2019', h: 'Siefores generacionales', p: 'Tu Afore invierte en un fondo agrupado por <b>año de nacimiento</b>.', style: 'left:96px;top:300px;width:720px', cc: '#2C6FB7' }) +
      `<div class="card glass cc m6-o4g" style="left:880px;top:300px;width:800px;--cc:#D7263D"><h4>Fondo con fecha objetivo <small>trayectoria ilustrativa</small></h4><div class="m6-glw">${glide}</div></div>` +
      ccard({ cls: 'm6-o4d', h: 'Asset allocation que cambia por diseño', ic: 'compass', p: 'Una ruta de lastre y vela pensada para tu edad.', style: 'left:96px;top:586px;width:720px', cc: '#16A085' }) +
      `<div class="m6-ba" style="left:880px;top:806px;width:800px"><div class="card glass"><small>Antes</small><b>Cambiabas de Siefore</b><span>al cumplir ciertas edades</span></div><span class="m6-arr">${icon('arrow', 34, 2.4)}</span><div class="card glass on"><small>Ahora</small><b>Tu fondo te acompaña</b><span>toda la vida laboral y se ajusta solo</span></div></div>`;
    const { el, tt, q, qa } = scene(ctx, t, S, { sets: ['carta'], pal: 'chart', html, camFrom: { ...CT_CAM.table } });
    cartaAt(ctx, t, 7);
    cam(ctx, 'carta', t + 0.3, { ...CT_CAM.table, az: -30, el: 32, dist: 19, tx: 3, tz: 2 }, 3, 'inout');
    return beats(ctx, t, tt, [
      (t) => { ctx.show(q('.m6-o4c'), t + 1.0, { y: 24 }); ctx.valu.act(t + 1.6, 'wave', 1.4); return t + 2; },
      (t) => { const g = q('.m6-o4g'); ctx.show(g, t, { y: 24 }); drawIn(ctx, g.querySelector('svg'), t + 0.3, { d: 1.6 }); return t + 2.2; },
      (t) => showCard(ctx, q('.m6-o4d'), t),
      (t) => { ctx.show(qa('.m6-ba > *'), t, { y: 16, st: 0.3 }); ctx.valu.act(t + 0.8, 'nod', 1); return t + 1.6; },
    ]);
  },
};

// ---------- k06 · Beta por sector ----------
const BETAS = [['Semiconductores', 1.55], ['Tecnología', 1.3], ['Consumo discrecional', 1.15], ['Mercado', 1.0], ['Salud', 0.75], ['Consumo básico', 0.6], ['Servicios públicos', 0.45]];
function betaSVG() {
  const W = 800, L = 270, R = 70, T = 16, rh = 46, H = T + BETAS.length * rh + 46, X = (b) => L + (b / 1.7) * (W - L - R);
  const rows = BETAS.map(([k, b], i) => { const y = T + i * rh, c = b > 1.001 ? '#D7263D' : b < 0.999 ? '#2E9E5B' : '#7d8a96'; return `<g class="m6-bb" data-i="${i}"><text class="bk" x="${L - 14}" y="${y + 29}">${k}</text><rect x="${L}" y="${y + 8}" width="${(X(b) - L).toFixed(1)}" height="${rh - 14}" rx="7" fill="${c}" data-o="${L} ${y + 8}"/><text class="bv" x="${(X(b) + 10).toFixed(1)}" y="${y + 29}">${b.toFixed(2)}</text></g>`; }).join('');
  const ticks = [0, 0.5, 1, 1.5].map((b) => `<text class="xt" x="${X(b)}" y="${H - 10}">${b.toFixed(1)}</text>`).join('');
  return `<svg class="m6-beta" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">${rows}<line class="b1" x1="${X(1)}" x2="${X(1)}" y1="${T}" y2="${T + BETAS.length * rh}"/><text class="b1t" x="${X(1) + 8}" y="${T + BETAS.length * rh + 18}">β = 1</text>${ticks}</svg>`;
}
const k06 = {
  build(ctx, t, S) {
    const html = ccard({ cls: 'm6-k6a', h: '¿Cuánto viento atrapa la vela?', ic: 'sail', p: 'La <b>beta</b> mide qué tan sensible es una acción o un sector a los movimientos del mercado.', style: 'left:96px;top:300px;width:720px', cc: '#2C6FB7' }) +
      `<div class="card glass cc m6-k6b" style="left:880px;top:300px;width:800px;--cc:#D7263D"><h4>Beta ilustrativa por sector <small>metodología Damodaran · NYU Stern</small></h4>${betaSVG()}</div>` +
      citeHTML({ cls: 'm6-k6c', yr: '1964', who: 'William F. Sharpe · modelo CAPM, a partir de Markowitz', h: 'Betas por sector, no por acción', p: 'Aswath Damodaran (NYU Stern) publica una base que promedia muchas empresas para reducir el ruido de una sola.', style: 'left:96px;top:300px;width:720px', cc: '#7C5CC4' }) +
      fx({ k: 'Beta de la cartera', cls: 'm6-k6f', style: 'left:96px;top:645px;width:720px', rows: ['β<sub>cartera</sub> = Σ peso × β', '<span class="m6-lbl">Un conservador lleno de semiconductores carga más riesgo de mercado del que tolera.</span>'] });
    const { el, tt, q, qa } = scene(ctx, t, S, { paper: true, pal: 'chart', html });
    const b = q('.m6-k6b'), bars = b.querySelectorAll('.m6-bb');
    return beats(ctx, t, tt, [
      (t) => showCard(ctx, q('.m6-k6a'), t + 1.0),
      (t) => { ctx.show(b, t, { y: 24 }); ctx.gsap.set(b.querySelectorAll('.bv'), { autoAlpha: 0 }); grow(ctx, b.querySelectorAll('.m6-bb rect'), t + 0.3, { d: 0.7, st: 0.14 }); ctx.show(b.querySelectorAll('.bv'), t + 1.0, { x: -8, y: 0, st: 0.14 }); ctx.valu.act(t + 1.2, 'point', 1); return t + 2.4; },
      (t) => { ctx.hide(q('.m6-k6a'), t); ctx.show(q('.m6-k6c'), t + 0.3, { y: 24 }); return t + 1.5; },
      (t) => { const e = showFx(ctx, q('.m6-k6f'), t, 2); ctx.valu.act(t + 0.8, 'think', 1.2); return e; },
    ]);
  },
};

// ---------- k07 · Simulador · La beta de la cartera ----------
const SIM_BETA = {
  state0: { cic: 30, def: 30 },
  controls: [
    { k: 'cic', label: 'Cíclicos · β 1.40', min: 0, max: 100, step: 1, fmt: (v) => Math.round(v) + ' %', minL: '0 %', maxL: '100 %' },
    { k: 'def', label: 'Defensivos · β 0.55', min: 0, max: 100, step: 1, fmt: (v) => Math.round(v) + ' %', minL: '0 %', maxL: '100 %' },
  ],
  buttons: [{ label: 'Todo mercado', ic: 'globe', st: { cic: 0, def: 0 } }, { label: 'Todo cíclicos', ic: 'bolt', st: { cic: 100, def: 0 } }, { label: 'Todo defensivos', ic: 'shield', st: { cic: 0, def: 100 } }],
  steps: [null, { cic: 0, def: 0 }, { cic: 100, def: 0 }, { cic: 0, def: 100 }],
  compute(st) { let c = st.cic, d = st.def; const s = c + d; if (s > 100) { c = (c * 100) / s; d = (d * 100) / s; } const m = 100 - c - d, b = (c * 1.4 + d * 0.55 + m) / 100; return { c, d, m, b, drop: -10 * b }; },
  render(box, v) {
    box.querySelector('.k1').textContent = v.b.toFixed(2);
    box.querySelector('.k2').textContent = pc(v.drop);
    const sk = box.querySelector('.m6-bmix'); sk.querySelector('.d').style.flex = Math.max(0.001, v.d); sk.querySelector('.m').style.flex = Math.max(0.001, v.m); sk.querySelector('.c').style.flex = Math.max(0.001, v.c);
    sk.querySelector('.d span').textContent = v.d > 8 ? Math.round(v.d) + ' %' : ''; sk.querySelector('.m span').textContent = v.m > 8 ? Math.round(v.m) + ' %' : ''; sk.querySelector('.c span').textContent = v.c > 8 ? Math.round(v.c) + ' %' : '';
    const n = box.querySelector('.m6-bg .nd'); n.setAttribute('transform', `rotate(${(((v.b - 0.4) / 1.2) * 180 - 90).toFixed(1)} 160 160)`);
  },
};
const k07 = {
  build(ctx, t, S) {
    const arc = (a, b, c) => { const p = (k) => [160 - 120 * Math.cos(Math.PI * k), 160 - 120 * Math.sin(Math.PI * k)]; const [x0, y0] = p(a), [x1, y1] = p(b); return `<path d="M${x0.toFixed(1)} ${y0.toFixed(1)} A120 120 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)}" stroke="${c}" stroke-width="26" fill="none"/>`; };
    const k = (b) => (b - 0.4) / 1.2;
    const custom = `<div class="card glass m6-simk m6-bk" style="left:96px;top:300px;width:520px"><small>Beta de tus acciones</small><b class="k1 t-display">1.00</b>
        <dl class="m6-kv3"><dt>Si el mercado cae 10 %</dt><dd class="k2"></dd></dl>
        <div class="m6-stack m6-bmix"><i class="d" style="--bc:#2E9E5B"><span></span></i><i class="m" style="--bc:#7d8a96"><span></span></i><i class="c" style="--bc:#D7263D"><span></span></i></div>
        <div class="m6-bml"><span><i style="background:#2E9E5B"></i>defensivos</span><span><i style="background:#7d8a96"></i>mercado</span><span><i style="background:#D7263D"></i>cíclicos</span></div><p class="m6-tn">Betas ilustrativas con base en la metodología de Damodaran</p></div>
      <div class="card glass m6-board m6-bg" style="left:1260px;top:300px;width:420px"><h5>${icon('gauge', 24, 2)} Sensibilidad al mercado</h5><svg viewBox="0 0 320 190" width="320" height="190">${arc(0, k(0.95), '#2E9E5B')}${arc(k(0.95), k(1.05), '#9aa8b4')}${arc(k(1.05), 1, '#D7263D')}
        <text x="34" y="184" class="gtx">0.4</text><text x="160" y="22" class="gtx">1.0</text><text x="286" y="184" class="gtx">1.6</text><g class="nd"><line x1="160" y1="160" x2="160" y2="56" stroke-width="8" stroke-linecap="round"/><circle cx="160" cy="160" r="14"/></g></svg></div>`;
    seaSet(ctx, t, { wave: 0.3 });
    const sea = ctx.sets.sea;
    const drive = (v) => { sea.S.sail = 0.45 + ((v.b - 0.55) / 0.85) * 0.9; sea.S.heel = 4 + (v.b - 0.55) * 22; sea.S.speed = 0.2 + (v.b - 0.55) * 0.8; };
    return simSlide(ctx, t, S, { ...SIM_BETA, drive, custom, ctrlNote: 'Lo que no va a cíclicos ni a defensivos va al mercado completo (β 1) · la vela crece con la beta' }, { pal: 'sky', sets: ['sea'], camFrom: { ...SEA_CAM.boat }, kick: partsKick(S), cls: 'm6', intro: (ctx, el, t) => { ctx.show([el.querySelector('.m6-bk'), el.querySelector('.m6-bg')], t + 0.9, { y: 24, st: 0.2 }); cam(ctx, 'sea', t + 0.3, { ...SEA_CAM.boat, az: -30, dist: 22, el: 7 }, 3, 'inout'); } });
  },
};

export default { v02, v03, o02, v04, v05, x02, x03, x04, x05, o03, x06, k02, k03, k04, k05, o04, k06, k07 };
