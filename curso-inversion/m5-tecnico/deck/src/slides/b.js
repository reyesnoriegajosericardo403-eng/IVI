// Bloque B del M5 · Parte 3: capítulo 2 «Confirmar la entrada» (de noche, morado): promedio móvil simple, EMA, simulador
// simple contra exponencial, cruce dorado (gráfica + los dos corredores), RSI paso a paso (bloques, balanza, curva y
// suavizado de Wilder), simulador del RSI, divergencias, rompimientos, errores, Fibonacci y fuerza relativa.
import { icon, fmt } from '../ui.js';
import { cam, setS, ccard, showCard, open, chapterCover, lbOff, pfTheme } from './common.js';
import { TV, nf, range, makeChart, growCandles, growBars, toPlatform, ohlcLeg, indLeg, FIBCOL } from './chart.js';
import { drawIn } from './viz.js';
import { simSlide } from './simslide.js';
import { stepper, stepOn, fx, frac, showFx, showRow, showNote, pfBox, chartBox, tileHTML, scaleSVG, setScale, rsiCurveSVG, setRsiDot } from './parts.js';
import { TRIGAL, SERIES, makeSeries } from '../data.js';
import { sma, ema, emaK, emaWeights, rsiParts, rsiFromRS, fibLevels, FIB } from '../ta.js';
import { CN_CAM } from '../world/candles.js';
import { DK_CAM } from '../world/desk.js';
import { TR_CAM } from '../world/track.js';

const C = TRIGAL.c, f2 = (v) => nf(v, 2), f1 = (v) => nf(v, 1);
const E50 = ema(C, 50), E200 = ema(C, 200);
const RP = rsiParts(C, 14);

// ---------- s13 · Capítulo 2 ----------
const s13 = {
  build(ctx, t) {
    const r = chapterCover(ctx, t, { id: 's13', n: 2, title: 'Confirmar la entrada', sub: 'Indicadores: fórmulas objetivas y repetibles para quitarle subjetividad al «a mí me parece que ya va a subir». Vamos a dibujar cada una.', pal: 'white', sets: ['desk'], camFrom: DK_CAM.coverIn, chips: ['Medias móviles', 'Cruce dorado', 'RSI', 'Divergencias', 'Rompimientos'] });
    cam(ctx, 'desk', r.t0 + 0.3, DK_CAM.cover, 3.6, 'inout');
    setS(ctx, 'desk', r.t0 + 1.2, { l_m1: 1 }, 0.5);
    t = ctx.stop(Math.max(r.ready, r.t0 + 4.1));
    lbOff(ctx, t); setS(ctx, 'desk', t, { l_m1: 0 }, 0.4);
    return t + 0.8;
  },
};

// ---------- s14 · Promedio móvil simple ----------
const s14 = {
  build(ctx, t) {
    const a = 300, n = 12, cs = C.slice(a, a + n), S5 = sma(C, 5), base = 104, K = 60, W = 1180, H = 540, BX = (i) => 80 + i * 88, BY = (p) => 470 - (p - base) * K;
    const avg0 = S5[a + 4];
    const bars = cs.map((p, i) => `<g class="bk b${i}"><rect x="${BX(i) - 32}" y="${BY(p)}" width="64" height="${(BY(base) - BY(p)).toFixed(1)}" rx="8"/><text class="bv" x="${BX(i)}" y="${BY(p) - 12}">${f2(p)}</text></g>`).join('');
    const lvl = `<g class="lvl"><rect class="water" x="${BX(0) - 40}" y="${BY(avg0)}" width="${BX(4) - BX(0) + 80}" height="${(BY(base) - BY(avg0)).toFixed(1)}" rx="10"/><line x1="${BX(0) - 50}" x2="${BX(4) + 50}" y1="${BY(avg0)}" y2="${BY(avg0)}"/><text x="${BX(4) + 60}" y="${BY(avg0) + 8}">promedio ${f2(avg0)}</text></g>`;
    const winR = `<rect class="win" x="${BX(0) - 44}" y="40" width="${BX(4) - BX(0) + 88}" height="${BY(base) - 30}" rx="16"/>`;
    const dots = Array.from({ length: n - 4 }, (_, k) => `<circle class="sd d${k}" cx="${BX(k + 4)}" cy="${BY(S5[a + 4 + k])}" r="10"/>`).join('');
    const sline = 'M' + Array.from({ length: n - 4 }, (_, k) => `${BX(k + 4)} ${BY(S5[a + 4 + k]).toFixed(1)}`).join(' L');
    const days = cs.map((_, i) => `<text class="dn" x="${BX(i)}" y="${H - 20}">día ${i + 1}</text>`).join('');
    const html = `<div class="smab card glass"><svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><line class="base" x1="40" x2="${W - 40}" y1="${BY(base)}" y2="${BY(base)}"/>${bars}${lvl}${winR}<path class="ln-path sml" pathLength="1" d="${sline}"/>${dots}${days}</svg></div>` +
      fx({ cls: 'smfx', dark: true, k: 'Promedio móvil simple de 5 días', rows: [`SMA<sub>5</sub> = ${frac('C<sub>1</sub> + C<sub>2</sub> + C<sub>3</sub> + C<sub>4</sub> + C<sub>5</sub>', '5')}`, { html: frac(cs.slice(0, 5).map(f2).join(' + '), '5'), cls: 'sm' }, `= <b class="hot">${f2(avg0)}</b>`, 'Mañana: entra el cierre nuevo y sale el más viejo'], note: 'Todos pesan lo mismo: bloques del mismo ancho. El promedio es el nivel del agua si los vacías juntos.', style: 'left:1320px;top:280px;width:510px' });
    const pa = 230, pb = 420, S50 = sma(C, 50), [lo, hi] = range(pa, pb, [TRIGAL.l, TRIGAL.h], 0.05);
    const pf = pfBox({ x: 96, y: 262, w: 1180, h: 690, theme: pfTheme('s14'), a: pa, b: pb, panes: [{ k: 'p', h: 1, lo, hi, dec: 0 }], pad: { r: 80, b: 34 }, legend: ohlcLeg(TRIGAL, pb - 1) + indLeg('SMA 5', [[f2(S5[pb - 1]), '#2196F3']]) + indLeg('SMA 50', [[f2(S50[pb - 1]), '#F7A21B']]),
      build: (Cc) => Cc.grid('p') + Cc.dates(21) + Cc.candles(TRIGAL) + Cc.line(S5, { col: '#2196F3', w: 3, cls: 's5' }) + Cc.line(S50, { col: '#F7A21B', w: 4, cls: 's50' }) + Cc.last(C[pb - 1]) });
    const html2 = pf.html + ccard({ cls: 'win2', dark: true, ic: 'timer', h: 'Ventana más larga…', p: '…línea más suave y más lenta. La de <b style="color:#64b5f6">5 días</b> casi pega al precio; la de <b style="color:#F7A21B">50</b> sigue sólo el movimiento de fondo.', style: 'left:1320px;top:300px;width:510px' });
    const { el, tt, q, qa } = open(ctx, t, { id: 's14', title: 'El promedio móvil simple', kick: stepper(1), pal: 'night', sets: [], html: html + html2 });
    const bx = q('.smab'), svg = bx.querySelector('svg'), fa = q('.smfx');
    ctx.show(bx, t + 0.8, { y: 30 });
    ctx.show([...svg.querySelectorAll('.bk')].slice(0, 5), t + 1.0, { y: 30, st: 0.15, d: 0.5 });
    ctx.show([...svg.querySelectorAll('.dn')].slice(0, 5), t + 1.0, { y: 10, st: 0.15, d: 0.4 });
    ctx.show(svg.querySelector('.win'), t + 1.9, { s: 1.04, y: 0, d: 0.5 });
    showFx(ctx, fa, t + 1.6, 2); showRow(ctx, fa, 2, t + 2.6, { hl: true });
    ctx.show(svg.querySelector('.lvl'), t + 2.9, { y: -20, d: 0.7 });
    ctx.show(svg.querySelector('.d0'), t + 3.4, { s: 0.3, y: 0, d: 0.4 });
    ctx.sfx(t + 2.9, 'pop');
    t = ctx.stop(Math.max(tt, t + 4.2));
    ctx.hide(svg.querySelector('.lvl'), t, 0.3);
    showRow(ctx, fa, 3, t + 0.2);
    const bks = [...svg.querySelectorAll('.bk')], dns = [...svg.querySelectorAll('.dn')], win = svg.querySelector('.win');
    for (let k = 1; k <= n - 5; k++) {
      const tk = t + 0.4 + (k - 1) * 0.42;
      ctx.show([bks[k + 4], dns[k + 4]], tk, { y: 20, d: 0.3 });
      ctx.dim(bks[k - 1], tk, 0.3, 0.3);
      ctx.M.to(win, { x: 88 * k, duration: 0.35, ease: 'inout' }, tk);
      ctx.show(svg.querySelector('.d' + k), tk + 0.2, { s: 0.3, y: 0, d: 0.25 });
      ctx.sfx(tk, 'tick');
    }
    drawIn(ctx, svg, t + 0.4 + (n - 5) * 0.42, { sel: '.sml', d: 0.9 });
    showNote(ctx, fa, t + 1.2);
    t = ctx.stop(t + 0.4 + (n - 5) * 0.42 + 1.4);
    stepOn(ctx, el, 2, t);
    ctx.hide([bx, fa], t, 0.4);
    const p = q('.pf');
    ctx.show(p, t + 0.3, { y: 30 });
    const e = growCandles(ctx, p, t + 0.5, { d: 1.2 });
    drawIn(ctx, p.querySelector('svg.ch'), e, { sel: '.s5, .s50', d: 1.4, st: 0.5 });
    showCard(ctx, q('.win2'), e + 0.6);
    ctx.valu.act(e + 1.0, 'point', 1.2);
    return ctx.stop(e + 2.4);
  },
};

// ---------- s15 · La media móvil exponencial ----------
function wbars(n, m, W, H, col, cls) {
  const ws = emaWeights(n, m), mx = emaK(10), bw = (W - 60) / m;
  return `<g class="${cls}">${ws.map((w, i) => `<rect class="wb" x="${(W - 30 - (i + 1) * bw).toFixed(1)}" y="${(H - 40 - (w / mx) * (H - 90)).toFixed(1)}" width="${(bw - 3).toFixed(1)}" height="${((w / mx) * (H - 90)).toFixed(1)}" rx="2" fill="${col}"/>`).join('')}</g>`;
}
const s15 = {
  build(ctx, t) {
    const W = 1180, H = 520, m = 60, eq = 1 / 20, mx = emaK(10), bw = (W - 60) / m;
    const sbars = `<g class="eqw">${Array.from({ length: 20 }, (_, i) => `<rect x="${(W - 30 - (i + 1) * bw).toFixed(1)}" y="${(H - 40 - (eq / mx) * (H - 90)).toFixed(1)}" width="${(bw - 3).toFixed(1)}" height="${((eq / mx) * (H - 90)).toFixed(1)}" rx="2"/>`).join('')}</g>`;
    const k50 = emaK(50), k200 = emaK(200), cum = (n) => emaWeights(n, m).reduce((x, y) => x + y, 0);
    const html = `<div class="ewb card glass"><svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><line class="base" x1="20" x2="${W - 20}" y1="${H - 40}" y2="${H - 40}"/>
        <text class="ax" x="${W - 30}" y="${H - 8}" text-anchor="end">hoy</text><text class="ax" x="30" y="${H - 8}">hace ${m} días</text>
        ${sbars}${wbars(10, m, W, H, '#F7A21B', 'w10')}${wbars(50, m, W, H, '#F7A21B', 'w50')}${wbars(200, m, W, H, '#2962FF', 'w200')}
        <text class="lg eqt" x="40" y="60">Simple de 20: 20 bloques iguales (5 % cada uno)</text><text class="lg t10" x="40" y="60">Exponencial: el más reciente pesa más</text>
        <text class="lg t50" x="40" y="60">EMA 50: hoy pesa ${nf(k50 * 100, 1)} %; los pesos se desvanecen</text><text class="lg t200" x="40" y="60">EMA 200: hoy pesa apenas ${nf(k200 * 100, 1)} %</text></svg>
        <div class="cumb"><span>Suma de los pesos de los últimos ${m} días: <span class="cv"><b class="c50">${nf(cum(50) * 100, 1)} %</b><b class="c200">${nf(cum(200) * 100, 1)} %</b></span></span><small>el resto, hasta 100 %, es el pasado más lejano</small></div></div>` +
      `<div class="mix card glass"><div class="mxb"><i class="k" style="width:${(k50 * 100 * 6).toFixed(1)}%"></i><i class="r"></i></div><div class="mxl"><span><b>k</b> × precio de hoy</span><span><b>(1 − k)</b> × EMA de ayer</span></div></div>` +
      fx({ cls: 'emfx', dark: true, k: 'Media móvil exponencial (EMA)', rows: ['EMA<sub>hoy</sub> = <b class="hot">k</b> × P<sub>hoy</sub> + (1 − <b class="hot">k</b>) × EMA<sub>ayer</sub>', `<b class="hot">k</b> = ${frac('2', 'N + 1')}`, `EMA 50: k = ${frac('2', '51')} = <b class="hot">${nf(k50 * 100, 1)} %</b>`, `EMA 200: k = ${frac('2', '201')} = <b class="hot">${nf(k200 * 100, 2)} %</b>`], note: 'Precio arriba de la EMA 200: mercado alcista. Abajo: tendencia bajista estructural.', style: 'left:1320px;top:280px;width:510px' });
    const { el, tt, q, qa } = open(ctx, t, { id: 's15', title: 'La media móvil exponencial', kick: stepper(0), pal: 'night', sets: [], html });
    const bx = q('.ewb'), svg = bx.querySelector('svg'), fa = q('.emfx'), mix = q('.mix');
    const G = (s) => svg.querySelector(s);
    ctx.show(bx, t + 0.8, { y: 30 });
    ctx.show(G('.eqt'), t + 1.0, { y: 8 }); growBars(ctx, G('.eqw'), 'rect', t + 1.1, { d: 0.8 });
    ctx.M.set([G('.w10'), G('.w50'), G('.w200'), G('.t10'), G('.t50'), G('.t200')], { autoAlpha: 0 }, t);
    ctx.hide(G('.eqt'), t + 2.4, 0.3); ctx.dim(G('.eqw'), t + 2.4, 0.25);
    ctx.M.set(G('.w10'), { autoAlpha: 1 }, t + 2.5); growBars(ctx, G('.w10'), 'rect', t + 2.5, { d: 0.9 }); ctx.show(G('.t10'), t + 2.6, { y: 8 });
    ctx.valu.act(t + 2.4, 'think', 1.2);
    t = ctx.stop(Math.max(tt, t + 4.0));
    stepOn(ctx, el, 1, t);
    showFx(ctx, fa, t + 0.1, 2);
    ctx.show(mix, t + 0.6, { y: 20 });
    ctx.M.fromTo(mix.querySelector('.k'), { scaleX: 0, transformOrigin: '0 50%' }, { scaleX: 1, duration: 0.8, ease: 'out', immediateRender: false }, t + 0.9);
    ctx.show([...mix.querySelectorAll('.mxl span')], t + 1.2, { y: 8, st: 0.2, d: 0.4 });
    t = ctx.stop(t + 2.4);
    ctx.hide([G('.w10'), G('.t10'), mix], t, 0.3);
    ctx.M.set(G('.w50'), { autoAlpha: 1 }, t + 0.3); growBars(ctx, G('.w50'), 'rect', t + 0.3, { d: 1.0 }); ctx.show(G('.t50'), t + 0.4, { y: 8 });
    showRow(ctx, fa, 2, t + 0.4, { hl: true });
    ctx.show(q('.cumb'), t + 1.4, { y: 10 }); ctx.M.set(q('.cumb .c200'), { autoAlpha: 0 }, t);
    ctx.count(q('.cumb .c50'), t + 1.5, 0, cum(50) * 100, 1.0, 1, '', ' %');
    t = ctx.stop(t + 2.8);
    ctx.hide([G('.w50'), G('.t50'), q('.cumb .c50')], t, 0.3);
    ctx.M.set(G('.w200'), { autoAlpha: 1 }, t + 0.3); growBars(ctx, G('.w200'), 'rect', t + 0.3, { d: 1.0 }); ctx.show(G('.t200'), t + 0.4, { y: 8 });
    ctx.M.set(q('.cumb .c200'), { autoAlpha: 1 }, t + 0.4); ctx.count(q('.cumb .c200'), t + 0.5, 0, cum(200) * 100, 1.0, 1, '', ' %');
    showRow(ctx, fa, 3, t + 0.4, { hl: true }); showNote(ctx, fa, t + 1.4);
    ctx.valu.act(t + 1.4, 'point', 1.2);
    return ctx.stop(t + 2.8);
  },
};

// ---------- s16 · Simulador simple contra exponencial ----------
const A16 = 270, B16 = 420;
const [lo16, hi16] = range(A16, B16, [TRIGAL.l, TRIGAL.h], 0.05);
const CH16 = makeChart({ w: 1180, h: 370, a: A16, b: B16, panes: [{ k: 'p', h: 1, lo: lo16, hi: hi16, dec: 0 }], pad: { r: 70, b: 10, t: 10 } });
const WM = 40, WW = 1180, WH = 100, wbw = (WW - 90) / WM;
const SIM16 = {
  state0: { N: 20, showS: 1, showE: 1 },
  controls: [{ k: 'N', label: 'Periodo N', min: 5, max: 100, step: 1, dec: 0, unit: ' días' }],
  toggles: [{ k: 'showS', label: 'Simple (SMA)' }, { k: 'showE', label: 'Exponencial (EMA)' }],
  buttons: [{ label: 'N = 10', st: { N: 10 } }, { label: 'N = 50', st: { N: 50 } }],
  steps: [null, { N: 10 }, { N: 50 }],
  custom: `<div class="s16 card glass-dark"><h5>${icon('chart', 22, 2)} Trigal con su promedio <small class="k16"></small></h5>${CH16.svg(CH16.grid('p') + CH16.candles(TRIGAL, { cls: 'dimc' }) + '<path class="sm16" fill="none" stroke="#2196F3" stroke-width="4"/><path class="em16" fill="none" stroke="#F7A21B" stroke-width="4"/>')}
    <svg class="w16" viewBox="0 0 ${WW} ${WH}" width="${WW}" height="${WH}"><line x1="20" x2="${WW - 20}" y1="${WH - 22}" y2="${WH - 22}" class="base"/>${Array.from({ length: WM }, (_, i) => `<rect class="ws" data-i="${i}" x="${(WW - 60 - (i + 1) * wbw).toFixed(1)}" width="${(wbw * 0.45).toFixed(1)}" rx="2"/><rect class="we" data-i="${i}" x="${(WW - 60 - (i + 1) * wbw + wbw * 0.48).toFixed(1)}" width="${(wbw * 0.45).toFixed(1)}" rx="2"/>`).join('')}<text class="ax" x="${WW - 60}" y="${WH - 2}" text-anchor="end">hoy</text><text class="ax" x="30" y="${WH - 2}">hace ${WM} días</text><text class="ax t" x="30" y="16">pesos de cada día</text></svg></div>`,
  compute(st) {
    const N = Math.round(st.N), s = sma(C, N), e = ema(C, N), k = emaK(N);
    return { N, k, ds: CH16.path(s, 'p'), de: CH16.path(e, 'p'), ws: Array.from({ length: WM }, (_, i) => (i < N ? 1 / N : 0)), we: emaWeights(N, WM) };
  },
  render(box, v, st) {
    box.querySelector('.sm16').setAttribute('d', v.ds); box.querySelector('.em16').setAttribute('d', v.de);
    box.querySelector('.sm16').style.opacity = st.showS ? 1 : 0; box.querySelector('.em16').style.opacity = st.showE ? 1 : 0;
    const mx = 0.2, hh = WH - 34;
    box.querySelectorAll('.ws').forEach((r, i) => { const h = Math.min(1, v.ws[i] / mx) * hh; r.setAttribute('y', (WH - 22 - h).toFixed(1)); r.setAttribute('height', h.toFixed(1)); r.style.opacity = st.showS ? 1 : 0; });
    box.querySelectorAll('.we').forEach((r, i) => { const h = Math.min(1, v.we[i] / mx) * hh; r.setAttribute('y', (WH - 22 - h).toFixed(1)); r.setAttribute('height', h.toFixed(1)); r.style.opacity = st.showE ? 1 : 0; });
    box.querySelector('.k16').innerHTML = `N = ${v.N} · simple: cada día pesa <b>${nf(100 / v.N, 1)} %</b> · exponencial: hoy pesa <b>${nf(v.k * 100, 1)} %</b>`;
  },
};
const FX16 = fx({ cls: 'f16', dark: true, k: 'Lo que cambia N', rows: [`Simple: cada día pesa ${frac('1', 'N')}`, `Exponencial: hoy pesa ${frac('2', 'N + 1')}`], note: 'N chico: la línea pega al precio y voltea rápido (más señales falsas). N grande: suave y lenta.', style: 'left:1320px;top:262px;width:510px' });
const s16 = { build: (ctx, t, S) => simSlide(ctx, t, S, SIM16, { pal: 'night', sets: [], title: 'Simple contra exponencial', html: FX16, intro: (c, el, t0) => { const f = el.querySelector('.f16'); showFx(c, f, t0 + 1.2, 2); showNote(c, f, t0 + 2.0); } }) };

// ---------- s17 · El cruce dorado ----------
const s17 = {
  build(ctx, t) {
    const a = 199, b = 330, gc = 215, [lo, hi] = range(a, b, [TRIGAL.l, TRIGAL.h, E50, E200], 0.05);
    const pf = pfBox({ x: 96, y: 262, w: 1150, h: 690, theme: pfTheme('s17'), a, b, panes: [{ k: 'p', h: 1, lo, hi, dec: 0 }], pad: { r: 80, b: 34 }, legend: ohlcLeg(TRIGAL, b - 1) + indLeg('EMA 50', [[f2(E50[b - 1]), '#F7A21B']]) + indLeg('EMA 200', [[f2(E200[b - 1]), '#2962FF']]),
      build: (Cc) => Cc.grid('p') + Cc.dates(21) + `<g class="cdl">${Cc.candles(TRIGAL)}</g>` + Cc.line(E50, { col: '#F7A21B', w: 4, cls: 'e50' }) + Cc.line(E200, { col: '#2962FF', w: 4, cls: 'e200' }) +
        `<g class="gcm"><circle cx="${Cc.X(gc)}" cy="${Cc.Y('p', E50[gc])}" r="34" class="halo"/>` + Cc.dot(gc, E50[gc], { col: '#FFD27A', stroke: '#131722', label: 'Cruce dorado', dx: 22, dy: 52, tc: '#FFD27A' }) + `</g>` + Cc.last(C[b - 1]) });
    const html = pf.html +
      ccard({ cls: 'gc1', dark: true, ic: 'chart', h: 'Dos medias sobre Trigal', items: ['<b style="color:#F7A21B">EMA 50</b>: mediano plazo', '<b style="color:#6f95ff">EMA 200</b>: largo plazo'], style: 'left:1290px;top:280px;width:540px' }) +
      ccard({ cls: 'gc2', dark: true, ic: 'spark', h: 'Cruce dorado', p: '<i>Golden Cross</i>: la EMA 50 cruza <b>por encima</b> de la EMA 200 y confirma la tendencia alcista. Al revés: <b>cruce de la muerte</b>.', style: 'left:1290px;top:500px;width:540px' }) +
      ccard({ cls: 'gc3', dark: true, ic: 'users', h: 'Dos corredores', p: 'El rápido reacciona a cada cambio de ritmo; el lento es constante. Cuando el rápido rebasa al lento, el ritmo reciente se acelera <b>de forma sostenida</b>.', style: 'left:96px;top:300px;width:620px' });
    const { el, tt, q, qa } = open(ctx, t, { id: 's17', title: 'El cruce dorado', kick: 'Dos medias, una señal', pal: 'night', sets: ['track'], html, camFrom: { ...TR_CAM.wide, xa: -9, xb: -5, run: 0, tape: 0, names: 0, l_a: 0, l_b: 0, l_tape: 0, l_cross: 0 } });
    setS(ctx, 'track', t, { xa: -9, xb: -5, run: 0, tape: 0, names: 0, l_a: 0, l_b: 0, l_tape: 0, l_cross: 0, tx: -6 }, 0.1);
    const p = q('.pf');
    ctx.M.set(p.querySelector('.gcm'), { autoAlpha: 0 }, t);
    ctx.show(p, t + 0.8, { y: 30 });
    const e = growCandles(ctx, p, t + 1.0, { d: 1.1 });
    ctx.dim(p.querySelector('.cdl'), e, 0.45);
    drawIn(ctx, p.querySelector('svg.ch'), e, { sel: '.e50, .e200', d: 1.4, st: 0.4 });
    showCard(ctx, q('.gc1'), t + 1.6);
    t = ctx.stop(Math.max(tt, e + 2.0));
    ctx.show(p.querySelector('.gcm'), t + 0.2, { s: 0.4, y: 0, d: 0.6, ease: 'back.out(2)' });
    ctx.M.fromTo(p.querySelector('.halo'), { attr: { r: 12 }, opacity: 0.9 }, { attr: { r: 60 }, opacity: 0, duration: 1.2, repeat: 1, ease: 'out', immediateRender: false }, t + 0.4);
    ctx.sfx(t + 0.3, 'pop');
    showCard(ctx, q('.gc2'), t + 0.8);
    ctx.valu.act(t + 1.0, 'nod', 1.0);
    t = ctx.stop(t + 3.2);
    ctx.hide([p, q('.gc1'), q('.gc2')], t, 0.5);
    const S = ctx.sets.track.S;
    cam(ctx, 'track', t + 0.2, { ...TR_CAM.follow, tx: -4, shift: 300 }, 0.9, 'inout');
    setS(ctx, 'track', t + 0.4, { run: 1, l_a: 1, l_b: 1 }, 0.5);
    ctx.M.to(S, { xa: 7, xb: 1.5, duration: 3.6, ease: 'none' }, t + 0.6);
    ctx.M.to(S, { tx: 3.5, duration: 3.6, ease: 'none' }, t + 0.6);
    setS(ctx, 'track', t + 2.2, { l_cross: 1 }, 0.4);
    ctx.sfx(t + 2.3, 'boing');
    showCard(ctx, q('.gc3'), t + 0.8);
    setS(ctx, 'track', t + 4.2, { run: 0.3 }, 0.4);
    return ctx.stop(t + 4.8);
  },
};

// ---------- s18 · RSI: la fuerza relativa ----------
const R0 = 256, RN = 14;
const s18 = {
  build(ctx, t) {
    const ch = Array.from({ length: RN }, (_, k) => +(C[R0 + k + 1] - C[R0 + k]).toFixed(2));
    const su = ch.reduce((s, d) => s + Math.max(d, 0), 0), sd = ch.reduce((s, d) => s + Math.max(-d, 0), 0), au = su / RN, ad = sd / RN, rs = au / ad;
    const W = 1180, H = 520, K = 120, Z = 250, BX = (i) => 60 + i * 68, TK = 0.3;
    const blocks = ch.map((d, i) => d === 0 ? `<g class="blk z"><rect x="${BX(i) - 26}" y="${Z - 2}" width="52" height="4"/><text class="bv" x="${BX(i)}" y="${Z - 14}">0</text></g>` : `<g class="blk ${d > 0 ? 'u' : 'd'}"><rect x="${BX(i) - 26}" y="${d > 0 ? Z - d * K : Z}" width="52" height="${(Math.abs(d) * K).toFixed(1)}" rx="6"/><text class="bv" x="${BX(i)}" y="${d > 0 ? Z - d * K - 12 : Z + Math.abs(d) * K + 28}">${d > 0 ? '+' : '−'}${f2(Math.abs(d))}</text></g>`).join('');
    const days = ch.map((_, i) => `<text class="dn" x="${BX(i)}" y="${H - 14}">${i + 1}</text>`).join('');
    const html = `<div class="rsb card glass"><svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><line class="base" x1="30" x2="${W - 30}" y1="${Z}" y2="${Z}"/>${blocks}${days}
        <g class="tot u"><rect x="${W - 140}" y="${Z - su * K * TK}" width="90" height="${(su * K * TK).toFixed(1)}" rx="10"/><text x="${W - 95}" y="${Z - su * K * TK - 14}">Σ +${f2(su)}</text></g>
        <g class="tot d"><rect x="${W - 140}" y="${Z}" width="90" height="${(sd * K * TK).toFixed(1)}" rx="10"/><text x="${W - 95}" y="${Z + sd * K * TK + 30}">Σ −${f2(sd)}</text></g></svg></div>` +
      `<div class="rsg card glass-dark"><b class="t-display">RSI</b><span>0</span><div class="rsg-b"><i></i></div><span>100</span><small>Mide qué tan rápido y qué tan fuerte se movió el precio últimamente. J. Welles Wilder, 1978 · ventana de 14 periodos.</small></div>` +
      fx({ cls: 'rsfx', dark: true, k: 'Los dos promedios (14 cambios)', rows: [`Ganancias: ${frac(f2(su), '14')} = <b class="u">${nf(au, 3)}</b>`, `Pérdidas: ${frac(f2(sd), '14')} = <b class="d">${nf(ad, 3)}</b>`, `<b>RS</b> = ${frac(nf(au, 3), nf(ad, 3))} = <b class="hot">${f2(rs)}</b>`], note: 'Ojo: se divide entre los 14 días. Los que no subieron cuentan como cero en las ganancias, y los que no bajaron, como cero en las pérdidas.', style: 'left:1320px;top:280px;width:510px' }) +
      `<div class="rscw card glass">${scaleSVG()}</div>`;
    const { el, tt, q, qa } = open(ctx, t, { id: 's18', title: 'RSI: la fuerza relativa', kick: stepper(0), pal: 'night', sets: [], html });
    const g = q('.rsg');
    ctx.show(g, t + 0.9, { y: 30 });
    ctx.M.fromTo(g.querySelector('.rsg-b i'), { scaleX: 0 }, { scaleX: 1, duration: 1.2, ease: 'inout', immediateRender: false }, t + 1.3);
    ctx.valu.act(t + 1.8, 'nod', 1.0);
    t = ctx.stop(Math.max(tt, t + 2.8));
    stepOn(ctx, el, 1, t);
    ctx.hide(g, t, 0.4);
    const bx = q('.rsb'), svg = bx.querySelector('svg');
    ctx.show(bx, t + 0.3, { y: 30 });
    ctx.show([...svg.querySelectorAll('.blk')], t + 0.6, { y: 0, s: 0.5, st: 0.12, d: 0.4 });
    ctx.show([...svg.querySelectorAll('.dn')], t + 0.6, { y: 8, st: 0.12, d: 0.3 });
    t = ctx.stop(t + 2.8);
    ctx.dim([...svg.querySelectorAll('.blk')], t + 0.1, 0.35);
    ctx.show([...svg.querySelectorAll('.tot')], t + 0.3, { y: 0, s: 0.4, st: 0.4, d: 0.6, ease: 'back.out(1.6)' });
    const fa = q('.rsfx');
    showFx(ctx, fa, t + 0.6, 2); showNote(ctx, fa, t + 1.8);
    ctx.sfx(t + 0.4, 'tick'); ctx.sfx(t + 0.8, 'tick');
    t = ctx.stop(t + 3.0);
    ctx.hide(bx, t, 0.4);
    const sc = q('.rscw'), ss = sc.querySelector('svg');
    ctx.show(sc, t + 0.3, { y: 30 });
    const pr = { u: 1, d: 1 };
    ctx.M.fromTo(pr, { u: 1, d: 1 }, { u: au, d: ad, duration: 1.4, ease: 'inout', immediateRender: false, onUpdate: () => setScale(ss, pr.u, pr.d) }, t + 0.6);
    setScale(ss, 1, 1);
    showRow(ctx, fa, 2, t + 1.2, { hl: true });
    ctx.valu.act(t + 2.0, 'point', 1.2);
    return ctx.stop(t + 3.2);
  },
};

// ---------- s19 · De RS a una escala de 0 a 100 ----------
const s19 = {
  build(ctx, t) {
    const u1 = (13 * 1.2 + 2.0) / 14, d1 = (13 * 0.6 + 0) / 14, rs1 = u1 / d1;
    const html = `<div class="rcw card glass">${rsiCurveSVG()}</div>` +
      fx({ cls: 'r19', dark: true, k: 'De RS a RSI', rows: [`RSI = 100 − ${frac('100', '1 + RS')}`, { html: `RS = 1 → 100 − ${frac('100', '2')} = <b class="hot">50</b>`, cls: 'md' }, { html: `RS = ${frac('1.2', '0.6')} = 2 → 100 − ${frac('100', '3')} = <b class="hot">66.7</b>`, cls: 'md' }], note: 'Ejemplo del texto: impulso alcista fuerte, cerca de 70 pero sin sobrecompra.', style: 'left:1320px;top:280px;width:510px' }) +
      fx({ cls: 'wil', dark: true, k: 'Al día siguiente: suavizado de Wilder', rows: [{ html: `Nuevo = ${frac('13 × anterior + hoy', '14')}`, cls: 'md' }, { html: `Sube 2.00: ${frac('13 × 1.2 + 2.00', '14')} = <b class="u">${nf(u1, 3)}</b>`, cls: 'md' }, { html: `Pérdidas: ${frac('13 × 0.6 + 0', '14')} = <b class="d">${nf(d1, 3)}</b>`, cls: 'md' }, { html: `RS = ${f2(rs1)} → RSI = <b class="hot">${f1(rsiFromRS(rs1))}</b>`, cls: 'md' }], note: 'No se vuelve a sumar todo: el promedio anterior pesa 13 de 14. Así lo calculan las plataformas.', style: 'left:1300px;top:270px;width:540px' }) +
      `<div class="w14 card glass"><div class="w14b">${Array.from({ length: 14 }, (_, i) => `<i class="${i === 13 ? 'n' : ''}"></i>`).join('')}</div><div class="w14l"><span>13 partes: el promedio anterior</span><span>1 parte: hoy</span></div></div>`;
    const a = 230, b = 420, R = RP.rsi, [lo, hi] = range(a, b, [TRIGAL.l, TRIGAL.h], 0.05);
    const pf = pfBox({ x: 96, y: 262, w: 1180, h: 690, theme: pfTheme('s19'), a, b, panes: [{ k: 'p', h: 0.6, lo, hi, dec: 0 }, { k: 'r', h: 0.4, lo: 0, hi: 100 }], gap: 14, pad: { r: 80, b: 34 },
      legend: ohlcLeg(TRIGAL, b - 1), legends: [[0.6 * (690 - 52 - 16 - 34 - 14) + 26, indLeg('RSI 14', [[f2(R[b - 1]), '#7E57C2']])]],
      build: (Cc) => Cc.grid('p') + Cc.dates(21) + Cc.sep() + Cc.candles(TRIGAL) + Cc.zone(30, 70, { pane: 'r', fill: 'rgba(126,87,194,.10)' }) + Cc.hline(70, { pane: 'r', dash: '6 6', w: 1.5, label: '70 · sobrecompra', ly: -8 }) + Cc.hline(50, { pane: 'r', dash: '3 6', w: 1.2 }) + Cc.hline(30, { pane: 'r', dash: '6 6', w: 1.5, label: '30 · sobreventa', ly: 24 }) + Cc.line(R, { pane: 'r', col: '#7E57C2', w: 3, cls: 'rl' }) + Cc.last(C[b - 1]) });
    const html2 = pf.html + ccard({ cls: 'acc', dark: true, ic: 'timer', h: 'El acelerómetro del coche', p: 'No dice a dónde vas, sino qué tan brusco fue el acelerón. Arriba de 70: el precio subió muy rápido. Abajo de 30: bajó muy rápido.', style: 'left:1320px;top:300px;width:510px' });
    const { el, tt, q, qa } = open(ctx, t, { id: 's19', title: 'RSI: de RS a una escala de 0 a 100', kick: stepper(1), pal: 'night', sets: [], html: html + html2 });
    const cw = q('.rcw'), sv = cw.querySelector('svg'), fa = q('.r19');
    const pr = { rs: 0 };
    setRsiDot(sv, 0);
    ctx.show(cw, t + 0.8, { y: 30 });
    drawIn(ctx, sv, t + 1.0, { sel: '.rc', d: 1.6 });
    ctx.show(sv.querySelector('.rdot'), t + 2.4, { s: 0.4, y: 0, d: 0.4 });
    ctx.M.fromTo(pr, { rs: 0 }, { rs: 1, duration: 0.9, ease: 'inout', immediateRender: false, onUpdate: () => setRsiDot(sv, pr.rs) }, t + 2.5);
    showFx(ctx, fa, t + 1.4, 2);
    t = ctx.stop(Math.max(tt, t + 3.8));
    ctx.M.fromTo(pr, { rs: 1 }, { rs: 2, duration: 1.0, ease: 'inout', immediateRender: false, onUpdate: () => setRsiDot(sv, pr.rs) }, t + 0.3);
    showRow(ctx, fa, 2, t + 0.3, { hl: true }); showNote(ctx, fa, t + 1.2);
    ctx.valu.act(t + 1.0, 'nod', 1.0);
    t = ctx.stop(t + 2.4);
    ctx.hide(fa, t, 0.4);
    const wl = q('.wil'), w14 = q('.w14');
    showFx(ctx, wl, t + 0.3, 1);
    ctx.dim(cw, t + 0.2, 0.25);
    ctx.show(w14, t + 0.5, { y: 20 });
    ctx.show([...w14.querySelectorAll('.w14b i')], t + 0.7, { s: 0.5, y: 0, st: 0.05, d: 0.3 });
    ctx.show([...w14.querySelectorAll('.w14l span')], t + 1.5, { y: 8, st: 0.2, d: 0.4 });
    showRow(ctx, wl, 1, t + 1.6); showRow(ctx, wl, 2, t + 2.0); showRow(ctx, wl, 3, t + 2.4, { hl: true }); showNote(ctx, wl, t + 2.9);
    ctx.M.fromTo(pr, { rs: 2 }, { rs: rs1, duration: 0.8, ease: 'inout', immediateRender: false, onUpdate: () => setRsiDot(sv, pr.rs) }, t + 2.4);
    t = ctx.stop(t + 3.8);
    stepOn(ctx, el, 2, t);
    ctx.hide([cw, wl, w14], t, 0.4);
    const p = q('.pf');
    ctx.show(p, t + 0.3, { y: 30 });
    const e = growCandles(ctx, p, t + 0.5, { d: 1.1 });
    ctx.show([...p.querySelectorAll('.czone, .chl')], t + 0.6, { y: 0, st: 0.1, d: 0.4 });
    drawIn(ctx, p.querySelector('svg.ch'), e - 0.3, { sel: '.rl', d: 1.6 });
    showCard(ctx, q('.acc'), e + 0.4);
    ctx.valu.act(e + 1.0, 'point', 1.2);
    return ctx.stop(e + 2.2);
  },
};

// ---------- s20 · Simulador del RSI ----------
const SIM20 = {
  state0: { g: 1.0, l: 1.0 },
  controls: [{ k: 'g', label: 'Promedio de ganancias', min: 0, max: 3, step: 0.05, dec: 2, fmt: (v) => '$' + (+v).toFixed(2) }, { k: 'l', label: 'Promedio de pérdidas', min: 0.1, max: 3, step: 0.05, dec: 2, fmt: (v) => '$' + (+v).toFixed(2) }],
  buttons: [{ label: '1.2 y 0.6', st: { g: 1.2, l: 0.6 } }, { label: '1.5 y 0.6', st: { g: 1.5, l: 0.6 } }, { label: '0.4 y 1.0', st: { g: 0.4, l: 1.0 } }],
  steps: [null, { g: 1.2, l: 0.6 }, { g: 1.5, l: 0.6 }, { g: 0.4, l: 1.0 }],
  custom: `<div class="s20a card glass">${scaleSVG({ w: 560, h: 330 })}</div><div class="s20b card glass">${rsiCurveSVG({ w: 620, h: 360 })}</div><div class="s20r card glass-dark"><span>RS = <b class="r20"></b></span><span>RSI = <b class="v20"></b></span><em class="z20"></em></div>`,
  compute(st) { const rs = st.l > 0 ? st.g / st.l : 99, v = rsiFromRS(rs); return { rs, v, z: v > 70 ? 'sobrecompra' : v < 30 ? 'sobreventa' : 'zona neutral' }; },
  render(box, v, st) {
    setScale(box.querySelector('.s20a svg'), st.g, st.l);
    setRsiDot(box.querySelector('.s20b svg'), v.rs);
    box.querySelector('.r20').textContent = v.rs.toFixed(2); box.querySelector('.v20').textContent = v.v.toFixed(1);
    const z = box.querySelector('.z20'); z.textContent = v.z; z.dataset.z = v.v > 70 ? 'ob' : v.v < 30 ? 'os' : 'n';
  },
};
const s20 = { build: (ctx, t, S) => simSlide(ctx, t, S, SIM20, { pal: 'night', sets: [], title: 'El RSI', intro: (c, el) => { el.querySelector('.s20b .rc').style.strokeDasharray = 'none'; } }) };

// ---------- s21 · Divergencias ----------
const s21 = {
  build(ctx, t) {
    const S = SERIES.div, R = rsiParts(S.c, 14).rsi, a = 14, b = S.n, cut = 56, i1 = 27, i2 = 53, [lo, hi] = range(a, b, [S.l, S.h], 0.06);
    const pf = pfBox({ x: 96, y: 262, w: 1150, h: 690, theme: pfTheme('s21'), a, b, panes: [{ k: 'p', h: 0.6, lo, hi, dec: 0 }, { k: 'r', h: 0.4, lo: 20, hi: 100 }], gap: 14, pad: { r: 80, b: 20 }, sym: 'EJEMPLO', legend: '<span class="pl-sym">EJEMPLO · 1D</span>', legends: [[388, indLeg('RSI 14', [[f1(R[b - 1]), '#7E57C2']])]],
      build: (Cc) => Cc.grid('p') + Cc.sep() + Cc.hline(70, { pane: 'r', dash: '6 6', w: 1.5 }) + Cc.hline(30, { pane: 'r', dash: '6 6', w: 1.5 }) +
        `<g class="pre">${Cc.candles(S, { i1: cut })}</g><g class="post">${Cc.candles(S, { i0: cut })}</g>` +
        Cc.line(R.map((v, i) => (i < cut ? v : null)), { pane: 'r', col: '#7E57C2', w: 3, cls: 'r1' }) + Cc.line(R.map((v, i) => (i >= cut - 1 ? v : null)), { pane: 'r', col: '#7E57C2', w: 3, cls: 'r2' }) +
        `<g class="dv"><line x1="${Cc.X(i1)}" y1="${Cc.Y('p', S.h[i1]) - 10}" x2="${Cc.X(i2)}" y2="${Cc.Y('p', S.h[i2]) - 10}" stroke="${TV.dn}" stroke-width="4" stroke-dasharray="10 7"/><line x1="${Cc.X(i1)}" y1="${Cc.Y('r', R[i1]) - 8}" x2="${Cc.X(i2)}" y2="${Cc.Y('r', R[i2]) - 8}" stroke="${TV.dn}" stroke-width="4" stroke-dasharray="10 7"/>
          <text class="lab" x="${Cc.X(i2) + 14}" y="${Cc.Y('p', S.h[i2]) - 20}" fill="${TV.dn}">precio: máximo más alto ↑</text><text class="lab" x="${Cc.X(i2) + 14}" y="${Cc.Y('r', R[i2]) + 40}" fill="${TV.dn}">RSI: máximo más bajo ↓</text>` +
        Cc.dot(i1, S.h[i1] + 0.3, { col: TV.dn, r: 8 }) + Cc.dot(i2, S.h[i2] + 0.3, { col: TV.dn, r: 8 }) + Cc.dot(i1, R[i1], { pane: 'r', col: TV.dn, r: 8, label: f1(R[i1]), dy: -14 }) + Cc.dot(i2, R[i2], { pane: 'r', col: TV.dn, r: 8, label: f1(R[i2]), dy: -14 }) + '</g>' });
    const html = pf.html + ccard({ cls: 'dv1', dark: true, ic: 'alert', h: 'Divergencia bajista', p: `El precio marca un máximo más alto (<b>${f2(S.h[i1])} → ${f2(S.h[i2])}</b>), pero el RSI marca uno más bajo (<b>${f1(R[i1])} → ${f1(R[i2])}</b>).`, style: 'left:1290px;top:290px;width:540px' }) +
      ccard({ cls: 'dv2', dark: true, ic: 'users', h: 'El corredor que se cansa', p: 'Avanza, pero respira cada vez con más dificultad: suele anticipar el cambio de tendencia.', style: 'left:1290px;top:540px;width:540px' });
    const { el, tt, q } = open(ctx, t, { id: 's21', title: 'Divergencias', kick: 'Comparar el RSI con el precio', pal: 'night', sets: [], html });
    const p = q('.pf'), svg = p.querySelector('svg.ch');
    ctx.show(p, t + 0.8, { y: 30 });
    const e = growCandles(ctx, p.querySelector('.pre'), t + 1.0, { d: 1.2 });
    drawIn(ctx, svg, t + 1.2, { sel: '.r1', d: 1.4 });
    ctx.show([...p.querySelectorAll('.dv > *')], e + 0.3, { y: 0, s: 0.8, st: 0.12, d: 0.4 });
    ctx.M.set(p.querySelector('.post'), { autoAlpha: 0 }, t); ctx.M.set(svg.querySelector('.r2'), { autoAlpha: 0 }, t);
    showCard(ctx, q('.dv1'), e + 0.6);
    t = ctx.stop(Math.max(tt, e + 1.9));
    ctx.M.set(p.querySelector('.post'), { autoAlpha: 1 }, t + 0.1);
    growCandles(ctx, p.querySelector('.post'), t + 0.1, { d: 0.9 });
    ctx.M.set(svg.querySelector('.r2'), { autoAlpha: 1 }, t + 0.1); drawIn(ctx, svg, t + 0.1, { sel: '.r2', d: 0.9 });
    showCard(ctx, q('.dv2'), t + 0.8);
    ctx.valu.act(t + 1.2, 'think', 1.2);
    return ctx.stop(t + 2.6);
  },
};

// ---------- s22 · Rompimientos y rebotes ----------
const s22 = {
  build(ctx, t) {
    const html = `<ol class="rb3 card glass-dark"><li><span>1</span><b>Rompe el techo con volumen alto</b></li><li><span>2</span><b>Espera el rebote: el «testeo» del antiguo techo, que ahora es piso</b></li><li><span>3</span><b>Entra con más confianza y un riesgo controlado</b></li></ol>` +
      ccard({ cls: 'door', dark: true, ic: 'home', h: 'Como cruzar una puerta que estaba cerrada', p: 'Cuando por fin se abre, no corres sin ver: te asomas, confirmas que sí se abrió bien, y cruzas.', style: 'left:96px;top:640px;width:700px' });
    const { el, tt, q } = open(ctx, t, { id: 's22', title: 'Rompimientos y rebotes', kick: 'El operador prudente espera', pal: 'night', sets: ['candles'], html, camFrom: { ...CN_CAM.brk, az: 20, grow: 1, sup: 0.4, res: 1, flip: 0, ball: 0.62, vol: 1, hot: 1, l_sup: 0, l_res: 0, l_flip: 0, l_vol: 0, l_brk: 0 } });
    const S = ctx.sets.candles.S;
    setS(ctx, 'candles', t, { grow: 1, sup: 0.4, res: 1, flip: 0, ball: 0.62, vol: 1, hot: 1, l_sup: 0, l_res: 0, l_flip: 0, l_vol: 0, l_brk: 0 }, 0.2);
    cam(ctx, 'candles', t + 0.2, { ...CN_CAM.brk, shift: 520 }, 2.0, 'inout');
    ctx.M.fromTo(S, { ball: 0.62 }, { ball: 0.9, duration: 3.0, ease: 'none', immediateRender: false }, t + 1.0);
    setS(ctx, 'candles', t + 2.0, { l_vol: 1 }, 0.4);
    setS(ctx, 'candles', t + 3.4, { flip: 1, l_flip: 1 }, 0.7);
    const ol = q('.rb3');
    ctx.show(ol, t + 0.9, { x: -30, y: 0 });
    [1.0, 2.6, 3.6].forEach((d, i) => ctx.show(ol.children[i], t + d, { x: -16, y: 0, d: 0.45 }));
    ctx.sfx(t + 1.6, 'boing'); ctx.sfx(t + 3.4, 'pop');
    t = ctx.stop(Math.max(tt, t + 4.6));
    showCard(ctx, q('.door'), t + 0.1);
    ctx.valu.act(t + 0.8, 'nod', 1.0);
    return ctx.stop(t + 2.2);
  },
};

// ---------- s23 · Errores al adivinar el piso o el techo ----------
const s23 = {
  build(ctx, t) {
    const S = SERIES.down, [lo, hi] = range(0, S.n, [S.l, S.h], 0.08), dips = [8, 20, 33];
    const kn = chartBox({ x: 96, y: 300, w: 700, h: 400, a: 0, b: S.n, dark: true, hd: '«Ya bajó mucho»… y siguió bajando', cls: 'knife', panes: [{ k: 'p', h: 1, lo, hi }], pad: { l: 10, r: 10, t: 14, b: 14 }, build: (Cc) => Cc.candles(S, { body: 0.6 }) + dips.map((i) => Cc.dot(i, S.l[i] - 0.6, { col: '#F7A21B', r: 9, label: '¿compro?', dy: 34, anchor: 'middle', dx: 0 })).join('') });
    const html = kn.html + tileHTML('alert', 'Adivinar el piso o el techo', 'Comprar sólo porque «ya bajó mucho», sin confirmación y contra la tendencia. Es atrapar un cuchillo que va cayendo: mejor esperar a que caiga y se quede quieto.', { cls: 'e1', cc: '#F23645', dark: true, style: 'left:860px;top:300px;width:720px' }) +
      tileHTML('flag', 'Mover la portería', 'Bajar el stop loss cuando el precio se le acerca.', { cls: 'e2', cc: '#F7A21B', dark: true, style: 'left:96px;top:290px;width:720px' }) +
      tileHTML('chart', 'Un solo indicador', 'Comprar porque el RSI está en 25 con la tendencia claramente bajista.', { cls: 'e3', cc: '#7E57C2', dark: true, style: 'left:860px;top:290px;width:720px' }) +
      tileHTML('grid', 'Saturar la gráfica', 'Tantos indicadores que llega la parálisis por análisis.', { cls: 'e4', cc: '#2962FF', dark: true, style: 'left:96px;top:510px;width:720px' }) +
      tileHTML('globe', 'Ignorar el contexto', 'Ningún patrón resiste un mal reporte trimestral: las Partes 1 y 2 siguen contando.', { cls: 'e5', cc: '#1E9FB0', dark: true, style: 'left:860px;top:510px;width:720px' }) +
      tileHTML('swap', 'Cambiar de estrategia a la primera', 'Abandonarla tras una o dos pérdidas, sin darle tiempo.', { cls: 'e6', cc: '#20A070', dark: true, style: 'left:96px;top:730px;width:720px' });
    const { el, tt, q } = open(ctx, t, { id: 's23', title: 'Errores al adivinar el piso o el techo', kick: 'Lo que no hay que hacer', pal: 'night', sets: [], html });
    const k = q('.knife');
    ctx.show(k, t + 0.8, { y: 30 });
    const e = growCandles(ctx, k, t + 1.0, { d: 1.3 });
    ctx.show([...k.querySelectorAll('.cdot')], e - 0.4, { s: 0.4, y: 0, st: 0.3, d: 0.4 });
    showCard(ctx, q('.e1'), t + 1.4);
    t = ctx.stop(Math.max(tt, e + 0.6, t + 3.4));
    ctx.hide([k, q('.e1')], t, 0.4);
    showCard(ctx, q('.e2'), t + 0.4); showCard(ctx, q('.e3'), t + 0.7); showCard(ctx, q('.e4'), t + 1.0);
    ctx.valu.act(t + 1.4, 'point', 1.2);
    t = ctx.stop(t + 2.6);
    showCard(ctx, q('.e5'), t + 0.1); showCard(ctx, q('.e6'), t + 0.4);
    ctx.valu.act(t + 1.0, 'nod', 1.0);
    return ctx.stop(t + 2.2);
  },
};

// ---------- o07 · Retrocesos de Fibonacci ----------
const FIBS = [1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, 233];
const o07 = {
  build(ctx, t) {
    const lv = fibLevels(80, 120), W = 560, H = 560, Y = (p) => 40 + ((124 - p) / 48) * (H - 80);
    const ruler = `<svg class="fibr" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><line class="rl0" x1="120" x2="120" y1="${Y(120)}" y2="${Y(80)}"/>
      <g class="mv"><circle cx="120" cy="${Y(80)}" r="10"/><circle cx="120" cy="${Y(120)}" r="10"/><text x="100" y="${Y(80) + 8}" text-anchor="end">mín 80</text><text x="100" y="${Y(120) + 8}" text-anchor="end">máx 120</text></g>
      ${lv.map(({ r, p }) => `<g class="fl"><line x1="140" x2="${W - 20}" y1="${Y(p)}" y2="${Y(p)}" stroke="${FIBCOL[r]}"/><text x="150" y="${Y(p) - 8}" fill="${FIBCOL[r]}">${nf(r * 100, 1)} %</text><text x="${W - 24}" y="${Y(p) - 8}" text-anchor="end" fill="${FIBCOL[r]}">${f2(p)}</text></g>`).join('')}</svg>`;
    const a = 100, b = 420, il = 155, ih = 312, flo = TRIGAL.l[il], fhi = TRIGAL.h[ih], fl2 = fibLevels(flo, fhi), [lo, hi] = range(a, b, [TRIGAL.l, TRIGAL.h], 0.04);
    const pf = pfBox({ x: 96, y: 262, w: 1180, h: 690, theme: pfTheme('o07'), a, b, panes: [{ k: 'p', h: 1, lo, hi, dec: 0 }], pad: { r: 80, b: 34 }, legend: ohlcLeg(TRIGAL, b - 1), tools: ['cursor', 'trend', 'fib', 'text', 'ruler'],
      build: (Cc) => Cc.grid('p') + Cc.dates(42) + `<g class="fibz">${fl2.slice(0, -1).map(({ r, p }, k) => `<rect x="${Cc.X(il)}" width="${Cc.X(b - 1) - Cc.X(il)}" y="${Cc.Y('p', p)}" height="${Cc.Y('p', fl2[k + 1].p) - Cc.Y('p', p)}" fill="${FIBCOL[fl2[k + 1].r]}" fill-opacity=".13"/>`).join('')}${fl2.map(({ r, p }) => `<line x1="${Cc.X(il)}" x2="${Cc.X(b - 1)}" y1="${Cc.Y('p', p)}" y2="${Cc.Y('p', p)}" stroke="${FIBCOL[r]}" stroke-width="2"/><text class="lab" x="${Cc.X(il) + 6}" y="${Cc.Y('p', p) - 6}" fill="${FIBCOL[r]}" style="font-size:17px">${r} (${f2(p)})</text>`).join('')}<line x1="${Cc.X(il)}" y1="${Cc.Y('p', flo)}" x2="${Cc.X(ih)}" y2="${Cc.Y('p', fhi)}" stroke="#787B86" stroke-width="2" stroke-dasharray="6 6"/></g>` + Cc.candles(TRIGAL) + Cc.last(C[b - 1]) });
    const html = `<div class="fseq card glass">${FIBS.map((n2, i) => `<span class="fn">${n2}</span>`).join('<i>·</i>')}<p class="fsum">cada número es la suma de los dos anteriores: 34 + 55 = 89</p></div>` +
      fx({ cls: 'frat', dark: true, k: 'Los cocientes', rows: [`${frac('55', '89')} = <b class="hot">0.618</b> · el siguiente`, `${frac('55', '144')} = <b class="hot">0.382</b> · dos lugares adelante`, `${frac('55', '233')} = <b class="hot">0.236</b> · tres lugares adelante`], note: 'Leonardo de Pisa (Fibonacci), siglo XIII.', style: 'left:96px;top:540px;width:760px' }) +
      `<div class="fibw card glass">${ruler}</div>` +
      fx({ cls: 'flev', dark: true, k: 'Niveles entre un mínimo y un máximo', rows: [`Nivel = máx − (máx − mín) × %`, `120 − 40 × 0.382 = <b class="hot">104.72</b>`, `120 − 40 × 0.618 = <b class="hot">95.28</b>`], note: 'El 50 % no sale de la sucesión: es una convención. El 78.6 % es la raíz de 0.618.', style: 'left:720px;top:280px;width:620px' }) + pf.html +
      ccard({ cls: 'prof', dark: true, ic: 'alert', h: 'Advertencia', p: 'No hay una explicación causal comprobada: funcionan en parte porque muchos operadores los vigilan. Una profecía que, hasta cierto punto, se cumple sola.', style: 'left:1320px;top:300px;width:510px' });
    const { el, tt, q, qa } = open(ctx, t, { id: 'o07', title: 'Retrocesos de Fibonacci', kick: stepper(1), pal: 'night', sets: [], html });
    const fs = q('.fseq');
    ctx.show(fs, t + 0.8, { y: 30 });
    ctx.show([...fs.querySelectorAll('.fn')], t + 1.0, { y: 14, s: 0.6, st: 0.1, d: 0.35 });
    ctx.show(fs.querySelector('.fsum'), t + 2.4, { y: 8 });
    showFx(ctx, q('.frat'), t + 2.6, 3);
    t = ctx.stop(Math.max(tt, t + 4.6));
    ctx.hide([fs, q('.frat')], t, 0.4);
    const fw = q('.fibw'), fv = q('.flev');
    ctx.show(fw, t + 0.3, { y: 30 });
    ctx.show([...fw.querySelectorAll('.rl0, .mv')], t + 0.5, { y: 0, d: 0.4 });
    ctx.show([...fw.querySelectorAll('.fl')], t + 1.0, { x: -16, y: 0, st: 0.2, d: 0.4 });
    showFx(ctx, fv, t + 1.0, 1); showRow(ctx, fv, 1, t + 2.0, { hl: true }); showRow(ctx, fv, 2, t + 2.5, { hl: true }); showNote(ctx, fv, t + 3.0);
    t = ctx.stop(t + 4.0);
    stepOn(ctx, el, 2, t);
    ctx.hide([fw, fv], t, 0.4);
    const p = q('.pf');
    ctx.show(p, t + 0.3, { y: 30 });
    const e = growCandles(ctx, p, t + 0.5, { d: 1.1 });
    const ft = p.querySelector('[data-t="fib"]');
    ctx.M.fromTo(ft, { backgroundColor: 'rgba(41,98,255,0)' }, { backgroundColor: 'rgba(41,98,255,.25)', duration: 0.4, ease: 'inout', immediateRender: false }, e);
    ctx.show([...p.querySelectorAll('.fibz > *')], e + 0.3, { y: 0, st: 0.05, d: 0.35 });
    showCard(ctx, q('.prof'), e + 0.8);
    ctx.valu.act(e + 1.2, 'think', 1.2);
    return ctx.stop(e + 2.6);
  },
};

// ---------- o08 · Fuerza relativa comparada y correlación ----------
const TRG = makeSeries({ seed: 61, sigma: 0.008, anchors: [[0, 100], [15, 104], [30, 108], [45, 111], [60, 115]] }).c;
const IND = makeSeries({ seed: 62, sigma: 0.005, anchors: [[0, 100], [20, 102], [40, 101.5], [60, 105]] }).c;
const PEER = makeSeries({ seed: 63, sigma: 0.004, anchors: [[0, 100], [15, 103.6], [30, 107.4], [45, 110.2], [60, 114]] }).c.map((v, i) => +(v * 0.5 + TRG[i] * 0.5).toFixed(2));
const o08 = {
  build(ctx, t) {
    const n = 61, RL = TRG.map((v, i) => v / IND[i]);
    const a1 = chartBox({ x: 96, y: 290, w: 1140, h: 330, a: 0, b: n, dark: true, cls: 'rs1', panes: [{ k: 'p', h: 1, lo: 97, hi: 118 }], pad: { r: 120, b: 10 }, build: (Cc) => Cc.grid('p', { ticks: [100, 105, 110, 115] }) + Cc.line(TRG, { col: '#F7A21B', w: 4, cls: 'lt' }) + Cc.line(IND, { col: '#B2B5BE', w: 4, cls: 'li' }) + `<text class="lab" x="${Cc.X(60) + 10}" y="${Cc.Y('p', 115) + 6}" fill="#F7A21B">Trigal +15 %</text><text class="lab" x="${Cc.X(60) + 10}" y="${Cc.Y('p', 105) + 6}" fill="#B2B5BE">Índice +5 %</text>` });
    const a2 = chartBox({ x: 96, y: 680, w: 1140, h: 190, a: 0, b: n, dark: true, cls: 'rs2', panes: [{ k: 'r', h: 1, lo: 0.98, hi: 1.11 }], pad: { r: 120, b: 10 }, build: (Cc) => Cc.grid('r', { ticks: [1, 1.05, 1.1], dec: 2 }) + Cc.line(RL, { pane: 'r', col: '#36CBCA', w: 4, cls: 'lr' }) + `<text class="lab" x="${Cc.X(60) + 10}" y="${Cc.Y('r', RL[60]) + 6}" fill="#36CBCA">${nf(RL[60], 3)}</text><text class="lab" x="${Cc.X(1)}" y="${Cc.Y('r', 1.09)}" fill="#36CBCA">línea de fuerza relativa = Trigal ÷ índice</text>` });
    const a3 = chartBox({ x: 96, y: 290, w: 1140, h: 400, a: 0, b: n, dark: true, cls: 'cor', hd: 'Dos harineras del mismo sector', panes: [{ k: 'p', h: 1, lo: 97, hi: 118 }], pad: { r: 140, b: 10 }, build: (Cc) => Cc.grid('p', { ticks: [100, 105, 110, 115] }) + Cc.line(TRG, { col: '#F7A21B', w: 4, cls: 'c1' }) + Cc.line(PEER, { col: '#2962FF', w: 4, cls: 'c2' }) + `<text class="lab" x="${Cc.X(60) + 10}" y="${Cc.Y('p', TRG[60]) - 4}" fill="#F7A21B">Trigal</text><text class="lab" x="${Cc.X(60) + 10}" y="${Cc.Y('p', PEER[60]) + 24}" fill="#6f95ff">otra harinera</text>` });
    const html = a1.html + a2.html + a3.html +
      fx({ cls: 'rsfx2', dark: true, k: 'Fuerza relativa comparada (no es el RSI)', rows: [`Línea = ${frac('precio de la acción', 'nivel del índice')}`, `De 1 a ${frac('1.15', '1.05')} = <b class="hot">1.095</b>`, '<b class="hot">9.5 %</b> mejor que el mercado'], note: 'Como sacar 8 cuando el promedio del salón fue 6.', style: 'left:1300px;top:290px;width:530px' }) +
      ccard({ cls: 'corc', dark: true, ic: 'link', h: 'Correlación', p: 'Si dos acciones de tu portafolio dan la misma señal al mismo tiempo, probablemente responden al mismo factor, no a dos análisis independientes. Como dos amigos que leyeron la misma reseña antes de opinar.', style: 'left:1300px;top:290px;width:530px' });
    const { el, tt, q } = open(ctx, t, { id: 'o08', title: 'Contra el índice y entre tus acciones', kick: 'Complementario · fuerza relativa y correlación', pal: 'night', sets: [], html });
    const b1 = q('.rs1'), b2 = q('.rs2'), fa = q('.rsfx2');
    ctx.show(b1, t + 0.8, { y: 30 });
    drawIn(ctx, b1.querySelector('svg'), t + 1.0, { sel: '.lt, .li', d: 1.4, st: 0.3 });
    ctx.show([...b1.querySelectorAll('.lab')], t + 2.4, { y: 8, st: 0.2 });
    showFx(ctx, fa, t + 1.4, 1);
    t = ctx.stop(Math.max(tt, t + 3.7));
    ctx.show(b2, t + 0.1, { y: 20 });
    drawIn(ctx, b2.querySelector('svg'), t + 0.3, { sel: '.lr', d: 1.4 });
    ctx.show([...b2.querySelectorAll('.lab')], t + 1.5, { y: 8, st: 0.2 });
    showRow(ctx, fa, 1, t + 0.6, { hl: true }); showRow(ctx, fa, 2, t + 1.2); showNote(ctx, fa, t + 1.8);
    ctx.valu.act(t + 1.4, 'nod', 1.0);
    t = ctx.stop(t + 2.8);
    ctx.hide([b1, b2, fa], t, 0.4);
    const c3 = q('.cor');
    ctx.show(c3, t + 0.3, { y: 30 });
    drawIn(ctx, c3.querySelector('svg'), t + 0.5, { sel: '.c1, .c2', d: 1.4, st: 0.1 });
    ctx.show([...c3.querySelectorAll('.lab')], t + 1.8, { y: 8, st: 0.2 });
    showCard(ctx, q('.corc'), t + 0.8);
    ctx.valu.act(t + 1.6, 'think', 1.2);
    return ctx.stop(t + 3.0);
  },
};

export default { s13, s14, s15, s16, s17, s18, s19, s20, s21, s22, s23, o07, o08 };
