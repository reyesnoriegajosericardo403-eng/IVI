// Bloque C del M5 · Parte 3: capítulo 3 «Velas japonesas» (de día, en el mercado de arroz de Dojima) y capítulo 4
// «MACD y Bollinger» (de noche, azul): Homma, cuatro patrones con sus medidas, laboratorio de velas, patrones extra,
// banderas y triángulos, MACD paso a paso (los corredores, la regla, la señal y el histograma), MACD con números y su
// rezago, simulador del MACD, Bollinger paso a paso (desvíos → cuadrados → sigma → bandas), squeeze, simulador y resumen.
import { icon } from '../ui.js';
import { cam, setS, ccard, showCard, open, chapterCover, lbOff, pfTheme, useSets } from './common.js';
import { TV, nf, range, makeChart, growCandles, growBars, ohlcLeg, indLeg } from './chart.js';
import { drawIn } from './viz.js';
import { simSlide } from './simslide.js';
import { stepper, stepOn, fx, frac, showFx, showRow, showNote, pfBox, chartBox, tileHTML } from './parts.js';
import { TRIGAL, SERIES, makeSeries } from '../data.js';
import { ema, sma, rsiParts, macd, bollinger, candleKind } from '../ta.js';
import { DJ_CAM } from '../world/dojima.js';
import { TR_CAM } from '../world/track.js';

const C = TRIGAL.c, f2 = (v) => nf(v, 2), f1 = (v) => nf(v, 1);
const MC = macd(C), BB = bollinger(C, 20, 2);
const crosses = (h, a, b) => { const o = []; for (let i = a + 1; i < b; i++) { if (h[i - 1] <= 0 && h[i] > 0) o.push(['up', i]); if (h[i - 1] >= 0 && h[i] < 0) o.push(['dn', i]); } return o; };
const DJ0 = { relay: 0, lan: 0, wave: 1, l_dojima: 0, l_flags: 0, l_rice: 0 };
const TR0 = { run: 0, tape: 0, names: 1, l_a: 0, l_b: 0, l_tape: 0, l_cross: 0 };

// ---------- velas dibujadas con sus medidas ----------
// list: [{ o, h, l, c, cls }], o: { w, h, lo, hi, bw, gap }
function cdl(list, o) {
  const W = o.w, H = o.h, bw = o.bw || 44, gap = o.gap || 26, n = list.length;
  const Y = (p) => +(16 + ((o.hi - p) / (o.hi - o.lo)) * (H - 32)).toFixed(1);
  const x0 = (W - (n * bw + (n - 1) * gap)) / 2 - (o.dx || 0), X = (i) => +(x0 + i * (bw + gap) + bw / 2).toFixed(1);
  const svg = list.map((k, i) => { const col = k.c >= k.o ? TV.up : TV.dn, y0 = Y(Math.max(k.o, k.c)), y1 = Y(Math.min(k.o, k.c)); return `<g class="kc ${k.cls || ''}"><line x1="${X(i)}" x2="${X(i)}" y1="${Y(k.h)}" y2="${Y(k.l)}" stroke="${col}" stroke-width="4" stroke-linecap="round"/><rect x="${X(i) - bw / 2}" y="${y0}" width="${bw}" height="${Math.max(3, y1 - y0)}" rx="3" fill="${col}"/></g>`; }).join('');
  return { X, Y, bw, svg };
}
// corchete vertical con etiqueta
const brk = (x, y0, y1, label, o = {}) => { const s = o.side === 'l' ? -1 : 1, t = 9 * s; return `<g class="mz ${o.cls || ''}"><path d="M${x} ${y0} h${t} V${y1} h${-t}" /><text x="${x + t + 8 * s}" y="${(y0 + y1) / 2 + 7}" text-anchor="${s < 0 ? 'end' : 'start'}">${label}</text></g>`; };

function patCard(k, o) {
  const d = cdl(o.list, { w: 360, h: 300, lo: o.lo, hi: o.hi, bw: o.bw, gap: o.gap, dx: o.dx ?? 66 });
  return `<div class="pat card glass ${o.cls}" style="${o.style}"><svg viewBox="0 0 360 300" width="360" height="300">${d.svg}<g class="pann">${o.ann(d)}</g></svg><h4>${o.name}</h4><div class="rule">${o.rule}</div><p>${o.p}</p></div>`;
}
function showPat(ctx, card, t) {
  ctx.show(card, t, { y: 30, s: 0.97 });
  ctx.show([...card.querySelectorAll('.kc')], t + 0.3, { y: 0, s: 0.4, st: 0.12, d: 0.4 });
  ctx.show(card.querySelector('.pann'), t + 0.9, { y: 0, d: 0.5 });
  ctx.show([card.querySelector('.rule'), card.querySelector('p')], t + 1.1, { y: 10, st: 0.2, d: 0.5 });
  return t + 1.8;
}

// ---------- s24 · Capítulo 3 ----------
const s24 = {
  build(ctx, t) {
    const r = chapterCover(ctx, t, { id: 's24', n: 3, title: 'Velas japonesas', sub: 'El lenguaje visual más usado por cualquiera que mira una gráfica de precios. Para entenderlo viajamos al Japón del siglo XVIII.', pal: 'sand', sets: ['dojima'], camFrom: { ...DJ_CAM.coverIn, ...DJ0 }, chips: ['Homma', 'Martillo', 'Doji', 'Envolvente', 'Estrella fugaz'] });
    setS(ctx, 'dojima', r.t0, DJ0, 0.1);
    cam(ctx, 'dojima', r.t0 + 0.3, DJ_CAM.cover, 3.8, 'inout');
    t = ctx.stop(Math.max(r.ready, r.t0 + 4.1));
    lbOff(ctx, t);
    return t + 0.8;
  },
};

// ---------- s25 · Homma y el mercado de arroz ----------
const s25 = {
  build(ctx, t) {
    const html = ccard({ cls: 'hm1', ic: 'user', h: 'Munehisa Homma', p: 'Comerciante de Sakata. Hizo fortuna en el siglo XVIII con el arroz del mercado de <b>Dojima</b>, en Osaka. La tradición le atribuye las velas y el libro «La fuente del oro».', style: 'left:96px;top:290px;width:640px' }) +
      ccard({ cls: 'hm2', ic: 'bolt', h: 'Cosecha… y emociones', p: 'El precio del arroz no sólo dependía de la cosecha: también del <b>miedo</b>, la <b>codicia</b> y las <b>expectativas</b> de los comerciantes.', chips: ['Miedo', 'Codicia', 'Expectativas'], style: 'left:96px;top:290px;width:640px' }) +
      `<div class="htl card glass"><div class="hn"><b>Siglo XVIII</b><span>Dojima, Osaka: Homma y el arroz</span></div><i></i><div class="hn"><b>Más de 200 años</b><span>el método se queda en Japón</span></div><i></i><div class="hn"><b>1991</b><span>Steve Nison publica <em>Japanese Candlestick Charting Techniques</em></span></div><i></i><div class="hn"><b>Hoy</b><span>el estándar de casi cualquier plataforma</span></div></div>` +
      ccard({ cls: 'hm3', ic: 'globe', h: 'Como el sushi', p: 'Existía desde hacía generaciones antes de volverse famoso en Occidente.', style: 'left:96px;top:290px;width:560px' });
    const { el, tt, q } = open(ctx, t, { id: 's25', title: 'Homma y el mercado de arroz', kick: 'Dojima · Osaka · siglo XVIII', pal: 'sand', sets: ['dojima'], html, camFrom: { ...DJ_CAM.wide, ...DJ0 } });
    setS(ctx, 'dojima', t, DJ0, 0.1);
    cam(ctx, 'dojima', t + 0.2, { ...DJ_CAM.street, shift: 380 }, 2.4, 'inout');
    setS(ctx, 'dojima', t + 1.6, { l_dojima: 1 }, 0.5);
    setS(ctx, 'dojima', t + 2.4, { l_rice: 1 }, 0.5);
    showCard(ctx, q('.hm1'), t + 1.0);
    t = ctx.stop(Math.max(tt, t + 3.2));
    ctx.hide(q('.hm1'), t, 0.4);
    setS(ctx, 'dojima', t, { l_dojima: 0, l_rice: 0 }, 0.4);
    cam(ctx, 'dojima', t + 0.1, { ...DJ_CAM.flags, ty: 9.5, shift: 380 }, 2.2, 'inout');
    ctx.M.fromTo(ctx.sets.dojima.S, { relay: 0 }, { relay: 1, duration: 2.6, ease: 'none', immediateRender: false }, t + 1.0);
    setS(ctx, 'dojima', t + 2.6, { l_flags: 1 }, 0.5);
    showCard(ctx, q('.hm2'), t + 0.6);
    ctx.sfx(t + 1.2, 'whoosh');
    t = ctx.stop(t + 3.8);
    ctx.hide(q('.hm2'), t, 0.4); setS(ctx, 'dojima', t, { l_flags: 0 }, 0.4);
    cam(ctx, 'dojima', t + 0.1, DJ_CAM.right, 1.8, 'inout');
    const tl = q('.htl');
    ctx.show(tl, t + 0.4, { y: 30 });
    ctx.show([...tl.children], t + 0.7, { x: -20, y: 0, st: 0.22, d: 0.45 });
    showCard(ctx, q('.hm3'), t + 2.0);
    ctx.valu.act(t + 2.4, 'nod', 1.0);
    return ctx.stop(t + 3.4);
  },
};

// ---------- s26 · Cuatro patrones clásicos ----------
const PATS = [
  { cls: 'p0', name: 'Martillo', lo: 96, hi: 105, list: [{ o: 104.2, h: 104.5, l: 102.6, c: 102.9 }, { o: 102.9, h: 103.2, l: 101.3, c: 101.6 }, { o: 101.6, h: 101.9, l: 100.1, c: 100.3 }, { o: 100, h: 100.8, l: 96.5, c: 100.6, cls: 'hl' }],
    ann: (d) => brk(d.X(3) + 30, d.Y(100.6), d.Y(100), 'cuerpo 0.6') + brk(d.X(3) + 30, d.Y(100), d.Y(96.5), 'sombra 3.5', { cls: 'hot' }),
    rule: `sombra inferior ≥ 2 × cuerpo<br><b>3.5 ≥ 1.2 ✓</b>`, p: 'Tras una caída: los vendedores dominaron casi todo el día, pero los compradores remontaron al cierre.' },
  { cls: 'p1', name: 'Doji', lo: 98.4, hi: 101.8, list: [{ o: 100.4, h: 101.2, l: 99.6, c: 99.9 }, { o: 99.9, h: 100.9, l: 99.2, c: 100.5 }, { o: 100.5, h: 101, l: 99.5, c: 100 }, { o: 100, h: 101.5, l: 98.6, c: 100.1, cls: 'hl' }],
    ann: (d) => `<g class="mz hot"><line x1="${d.X(3) - 30}" x2="${d.X(3) + 30}" y1="${d.Y(100.05)}" y2="${d.Y(100.05)}" stroke-dasharray="6 5"/><text x="${d.X(3) + 38}" y="${d.Y(100.05) + 7}">A ≈ C</text></g>` + brk(d.X(3) - 34, d.Y(101.5), d.Y(98.6), 'rango 2.9', { side: 'l' }),
    rule: `cuerpo ≤ 10 % del rango<br><b>0.1 ≤ 0.29 ✓</b>`, p: 'Indecisión: un empate en el juego de tira y afloja.' },
  { cls: 'p2', name: 'Envolvente alcista', lo: 97.7, hi: 104, list: [{ o: 103.5, h: 103.8, l: 102, c: 102.2 }, { o: 102.2, h: 102.5, l: 100.8, c: 101 }, { o: 101, h: 101.3, l: 99.4, c: 99.6, cls: 'hl' }, { o: 99.3, h: 101.9, l: 99.1, c: 101.6, cls: 'hl' }],
    ann: (d) => `<g class="mz"><rect x="${d.X(2) - 28}" y="${d.Y(101.6)}" width="${d.X(3) - d.X(2) + 56}" height="${d.Y(99.3) - d.Y(101.6)}" rx="6" fill="none" stroke-dasharray="7 5"/><text x="${(d.X(2) + d.X(3)) / 2}" y="${d.Y(98.3)}" text-anchor="middle">la verde envuelve a la roja</text></g>`, dx: 40,
    rule: `cuerpo verde 99.3–101.6<br><b>cubre al rojo 99.6–101.0 ✓</b>`, p: 'Los compradores tomaron el control, como el equipo que no sólo empata: remonta.' },
  { cls: 'p3', name: 'Estrella fugaz', lo: 95.5, hi: 104.5, list: [{ o: 96, h: 97.7, l: 95.8, c: 97.5 }, { o: 97.5, h: 99.2, l: 97.3, c: 99 }, { o: 99, h: 100.3, l: 98.8, c: 100.1 }, { o: 100, h: 104, l: 99.85, c: 100.5, cls: 'hl' }],
    ann: (d) => brk(d.X(3) + 30, d.Y(104), d.Y(100.5), 'sombra 3.5', { cls: 'hot' }) + brk(d.X(3) + 30, d.Y(100.5), d.Y(100), 'cuerpo 0.5'),
    rule: `sombra superior ≥ 2 × cuerpo<br><b>3.5 ≥ 1.0 ✓</b>`, p: 'Tras una subida: el impulso existió, pero lo rechazaron, como el salto que tumba la barra.' },
];
const s26 = {
  build(ctx, t) {
    const html = PATS.map((p, k) => patCard(k, { ...p, style: `left:${96 + k * 388}px;top:280px;width:370px` })).join('');
    const { el, tt, q } = open(ctx, t, { id: 's26', title: 'Cuatro patrones clásicos', kick: 'Cada patrón es una regla que se puede medir', pal: 'sand', sets: [], html });
    showPat(ctx, q('.p0'), t + 0.9);
    ctx.valu.act(t + 2.4, 'point', 1.2);
    t = ctx.stop(Math.max(tt, t + 3.0));
    for (let k = 1; k < 4; k++) {
      showPat(ctx, q('.p' + k), t + 0.1);
      ctx.sfx(t + 0.4, 'pop');
      t = ctx.stop(t + 2.2);
    }
    return t;
  },
};

// ---------- s27 · Laboratorio de velas ----------
const LW = 520, LH = 520, LLO = 94, LHI = 106, LY = (p) => +(24 + ((LHI - p) / (LHI - LLO)) * (LH - 48)).toFixed(1);
const SIM27 = {
  state0: { o: 100, h: 102, l: 98.5, c: 101.2 },
  controls: [{ k: 'o', label: 'Apertura', min: 94, max: 106, step: 0.05, dec: 2 }, { k: 'h', label: 'Máximo', min: 94, max: 106, step: 0.05, dec: 2 }, { k: 'l', label: 'Mínimo', min: 94, max: 106, step: 0.05, dec: 2 }, { k: 'c', label: 'Cierre', min: 94, max: 106, step: 0.05, dec: 2 }],
  buttons: [{ label: 'Martillo', st: { o: 100, h: 100.8, l: 96.5, c: 100.6 } }, { label: 'Doji', st: { o: 100, h: 101.5, l: 98.6, c: 100.1 } }, { label: 'Estrella fugaz', st: { o: 100, h: 104, l: 99.85, c: 100.5 } }],
  steps: [null, { o: 100, h: 100.8, l: 96.5, c: 100.6 }, { o: 100, h: 101.5, l: 98.6, c: 100.1 }, { o: 100, h: 104, l: 99.85, c: 100.5 }],
  custom: `<div class="s27a card glass"><svg viewBox="0 0 ${LW} ${LH}" width="${LW}" height="${LH}">${[96, 98, 100, 102, 104].map((p) => `<line class="g" x1="20" x2="${LW - 20}" y1="${LY(p)}" y2="${LY(p)}"/>`).join('')}
      <line class="wk" x1="260" x2="260"/><rect class="bd" x="210" width="100" rx="5"/><text class="th" x="260" text-anchor="middle"></text><text class="tl" x="260" text-anchor="middle"></text>
      <g class="mz mu"><path/><text x="346"></text></g><g class="mz mb"><path/><text x="346"></text></g><g class="mz ml"><path/><text x="346"></text></g>
      <g class="oc"><line class="lo" x1="120" x2="210"/><text class="to" x="114" text-anchor="end"></text><line class="lc" x1="120" x2="210"/><text class="tc" x="114" text-anchor="end"></text></g></svg></div>
    <div class="s27b card glass"><h5>${icon('check', 22, 2)} Las reglas</h5><div class="rr r0"><i></i><span>Cuerpo ≤ 10 % del rango <small>doji</small></span><b></b></div><div class="rr r1"><i></i><span>Sombra inferior ≥ 2 × cuerpo <small>martillo</small></span><b></b></div><div class="rr r2"><i></i><span>Sombra superior ≥ 2 × cuerpo <small>estrella fugaz</small></span><b></b></div></div>
    <div class="s27c card glass"><small>La vela es</small><b class="kn"></b><p class="kt"></p><em>El patrón por sí solo no basta: cuenta dónde aparece.</em></div>`,
  compute(st) {
    const o = st.o, c = st.c, h = Math.max(st.h, o, c), l = Math.min(st.l, o, c);
    const body = Math.abs(c - o), rng = Math.max(1e-9, h - l), up = h - Math.max(o, c), lo = Math.min(o, c) - l;
    return { o, h, l, c, body, rng, up, lo, k: candleKind(o, h, l, c) };
  },
  render(box, v) {
    const S = box.querySelector('.s27a svg'), col = v.c >= v.o ? TV.up : TV.dn, top = Math.max(v.o, v.c), bot = Math.min(v.o, v.c);
    const wk = S.querySelector('.wk'); wk.setAttribute('y1', LY(v.h)); wk.setAttribute('y2', LY(v.l)); wk.setAttribute('stroke', col);
    const bd = S.querySelector('.bd'); bd.setAttribute('y', LY(top)); bd.setAttribute('height', Math.max(3, LY(bot) - LY(top))); bd.setAttribute('fill', col);
    const setB = (sel, y0, y1, txt) => { const g = S.querySelector(sel); g.querySelector('path').setAttribute('d', `M322 ${y0} h9 V${y1} h-9`); const tx = g.querySelector('text'); tx.setAttribute('y', (y0 + y1) / 2 + 7); tx.textContent = txt; g.style.opacity = Math.abs(y1 - y0) < 2 ? 0.25 : 1; };
    setB('.mu', LY(v.h), LY(top), 'sombra sup. ' + v.up.toFixed(2)); setB('.mb', LY(top), LY(bot), 'cuerpo ' + v.body.toFixed(2)); setB('.ml', LY(bot), LY(v.l), 'sombra inf. ' + v.lo.toFixed(2));
    const th = S.querySelector('.th'), tl = S.querySelector('.tl'); th.setAttribute('y', LY(v.h) - 12); th.textContent = 'Máx ' + v.h.toFixed(2); tl.setAttribute('y', LY(v.l) + 30); tl.textContent = 'Mín ' + v.l.toFixed(2);
    const g = S.querySelector('.oc'); g.querySelector('.lo').setAttribute('y1', LY(v.o)); g.querySelector('.lo').setAttribute('y2', LY(v.o)); g.querySelector('.lc').setAttribute('y1', LY(v.c)); g.querySelector('.lc').setAttribute('y2', LY(v.c));
    const near = Math.abs(LY(v.o) - LY(v.c)) < 26, oUp = v.o >= v.c;
    const to = g.querySelector('.to'), tc = g.querySelector('.tc'); to.textContent = 'A ' + v.o.toFixed(2); tc.textContent = 'C ' + v.c.toFixed(2);
    to.setAttribute('y', LY(v.o) + (near ? (oUp ? -8 : 22) : 7)); tc.setAttribute('y', LY(v.c) + (near ? (oUp ? 22 : -8) : 7));
    const rows = [[v.body <= 0.1 * v.rng, `${v.body.toFixed(2)} ≤ ${(0.1 * v.rng).toFixed(2)}`], [v.lo >= 2 * v.body, `${v.lo.toFixed(2)} ≥ ${(2 * v.body).toFixed(2)}`], [v.up >= 2 * v.body, `${v.up.toFixed(2)} ≥ ${(2 * v.body).toFixed(2)}`]];
    rows.forEach(([ok, s], i) => { const r = box.querySelector('.r' + i); r.classList.toggle('ok', ok); r.querySelector('b').textContent = s; r.querySelector('i').textContent = ok ? '✓' : '✗'; });
    box.querySelector('.kn').textContent = v.k.name; box.querySelector('.kt').textContent = v.k.note;
    box.querySelector('.s27c').dataset.k = v.k.k;
  },
};
const s27 = { build: (ctx, t, S) => simSlide(ctx, t, S, SIM27, { pal: 'sand', sets: [], title: 'Laboratorio de velas' }) };

// ---------- o09 · Tres patrones más ----------
const PATS2 = [
  { cls: 'q0', name: 'Envolvente bajista', lo: 95.5, hi: 102.2, list: [{ o: 96, h: 97.6, l: 95.8, c: 97.4 }, { o: 97.4, h: 99, l: 97.2, c: 98.8 }, { o: 98.8, h: 100.4, l: 98.6, c: 100.2, cls: 'hl' }, { o: 100.5, h: 100.7, l: 98, c: 98.3, cls: 'hl' }],
    ann: (d) => `<g class="mz"><rect x="${d.X(2) - 28}" y="${d.Y(100.5)}" width="${d.X(3) - d.X(2) + 56}" height="${d.Y(98.3) - d.Y(100.5)}" rx="6" fill="none" stroke-dasharray="7 5"/><text x="${(d.X(2) + d.X(3)) / 2}" y="${d.Y(101.4)}" text-anchor="middle">la roja envuelve a la verde</text></g>`, dx: 40,
    rule: 'cuerpo rojo 98.3–100.5<br><b>cubre al verde 98.8–100.2 ✓</b>', p: 'Después de una subida larga: los vendedores tomaron el control.' },
  { cls: 'q1', name: 'Estrella del amanecer', lo: 98, hi: 104.6, list: [{ o: 104, h: 104.3, l: 102.4, c: 102.6 }, { o: 102.6, h: 102.8, l: 99.4, c: 99.6, cls: 'hl' }, { o: 99.2, h: 99.6, l: 98.5, c: 99.0, cls: 'hl' }, { o: 99.3, h: 102.3, l: 99.1, c: 102.0, cls: 'hl' }],
    ann: (d) => `<g class="mz"><line x1="${d.X(1) - 30}" x2="${d.X(3) + 30}" y1="${d.Y(101.1)}" y2="${d.Y(101.1)}" stroke-dasharray="6 5"/><text x="${d.X(3) + 36}" y="${d.Y(101.1) + 7}">mitad</text>${[1, 2, 3].map((i, k) => `<text class="nn" x="${d.X(i)}" y="${d.Y(98.2) + 4}" text-anchor="middle">${k + 1}</text>`).join('')}</g>`,
    rule: 'tres actos: roja larga, indecisión,<br><b>verde que recupera más de la mitad</b>', p: 'Más confiable: pide tres periodos de confirmación.' },
  { cls: 'q2', name: 'Tres soldados blancos', lo: 97.9, hi: 104.8, list: [{ o: 100.3, h: 100.6, l: 99.2, c: 99.5 }, { o: 99.6, h: 101.3, l: 99.4, c: 101.1, cls: 'hl' }, { o: 100.9, h: 102.7, l: 100.7, c: 102.5, cls: 'hl' }, { o: 102.3, h: 104.2, l: 102.1, c: 104, cls: 'hl' }],
    ann: (d) => `<g class="mz"><path d="M${d.X(1) + 24} ${d.Y(101.1)} L${d.X(2) + 24} ${d.Y(102.5)} L${d.X(3) + 24} ${d.Y(104)}" fill="none" stroke-dasharray="6 5"/>${[1, 2, 3].map((i) => `<circle cx="${d.X(i) + 24}" cy="${d.Y([0, 101.1, 102.5, 104][i])}" r="6"/>`).join('')}<text x="16" y="${d.Y(98.25)}">cierres cada vez más altos</text></g>`,
    rule: 'tres verdes seguidas, cuerpos largos,<br><b>cada cierre más alto ✓</b>', p: 'Tres victorias claras convencen más que una sola.' },
];
const o09 = {
  build(ctx, t) {
    const html = PATS2.map((p, k) => patCard(k, { ...p, style: `left:${96 + k * 520}px;top:280px;width:500px` })).join('');
    const { el, tt, q } = open(ctx, t, { id: 'o09', title: 'Tres patrones más', kick: 'Complementario · reversión y confirmación', pal: 'sand', sets: [], html });
    showPat(ctx, q('.q0'), t + 0.9);
    t = ctx.stop(Math.max(tt, t + 3.0));
    showPat(ctx, q('.q1'), t + 0.1); ctx.sfx(t + 0.4, 'pop');
    t = ctx.stop(t + 2.2);
    showPat(ctx, q('.q2'), t + 0.1); ctx.sfx(t + 0.4, 'pop');
    ctx.valu.act(t + 1.4, 'nod', 1.0);
    return ctx.stop(t + 2.6);
  },
};

// ---------- o10 · Banderas y triángulos ----------
const FLAG = makeSeries({ seed: 31, sigma: 0.003, anchors: [[0, 100], [6, 101], [14, 112], [16, 111.2], [18, 111.9], [20, 110.4], [22, 111], [24, 109.7], [26, 110.3], [33, 118.5]], wick: 0.005 });
const TRI = makeSeries({ seed: 32, sigma: 0.003, anchors: [[0, 100], [5, 108], [10, 101.5], [15, 106.6], [19, 102.9], [23, 105.4], [26, 103.9], [28, 104.6], [34, 112]], wick: 0.005 });
const argx = (S, a, b, k, mx) => { let j = a; for (let i = a; i <= b; i++) if (mx ? S[k][i] > S[k][j] : S[k][i] < S[k][j]) j = i; return j; };
function lineThru(Cc, i0, v0, i1, v1, a, b, col, cls) { const m = (v1 - v0) / (i1 - i0), y = (i) => v0 + m * (i - i0); return `<line class="${cls}" x1="${Cc.X(a)}" y1="${Cc.Y('p', y(a))}" x2="${Cc.X(b)}" y2="${Cc.Y('p', y(b))}" stroke="${col}" stroke-width="3.5" stroke-dasharray="9 6"/>`; }
const o10 = {
  build(ctx, t) {
    const [fl, fh] = range(0, FLAG.n, [FLAG.l, FLAG.h], 0.06), [tl, th] = range(0, TRI.n, [TRI.l, TRI.h], 0.06);
    const u1 = argx(FLAG, 13, 16, 'h', 1), u2 = argx(FLAG, 21, 25, 'h', 1), d1 = argx(FLAG, 15, 19, 'l', 0), d2 = argx(FLAG, 23, 26, 'l', 0);
    const fb = chartBox({ x: 96, y: 280, w: 740, h: 380, a: 0, b: FLAG.n, hd: 'Bandera', cls: 'flg', panes: [{ k: 'p', h: 1, lo: fl, hi: fh }], pad: { l: 10, r: 10, t: 10, b: 10 },
      build: (Cc) => Cc.candles(FLAG, { body: 0.62 }) + `<g class="fan"><line class="pole" x1="${Cc.X(6)}" y1="${Cc.Y('p', FLAG.l[6])}" x2="${Cc.X(6)}" y2="${Cc.Y('p', FLAG.h[14])}" stroke="#1E9FB0" stroke-width="5"/><text class="lab" x="${Cc.X(6) - 12}" y="${Cc.Y('p', 107)}" text-anchor="end" fill="#1E9FB0">mástil</text>` + lineThru(Cc, u1, FLAG.h[u1], u2, FLAG.h[u2], 13, 27, '#F7A21B', 'fl') + lineThru(Cc, d1, FLAG.l[d1], d2, FLAG.l[d2], 14, 27, '#F7A21B', 'fl') + `<text class="lab" x="${Cc.X(20)}" y="${Cc.Y('p', FLAG.l[d1]) + 44}" text-anchor="middle" fill="#c97a00">bandera: pausa inclinada</text><text class="lab" x="${Cc.X(31)}" y="${Cc.Y('p', 115)}" text-anchor="middle" fill="#089981">sigue ↑</text></g>` });
    const t1 = argx(TRI, 3, 7, 'h', 1), t2 = argx(TRI, 21, 25, 'h', 1), b1 = argx(TRI, 8, 12, 'l', 0), b2 = argx(TRI, 24, 27, 'l', 0);
    const tb = chartBox({ x: 900, y: 280, w: 700, h: 380, a: 0, b: TRI.n, hd: 'Triángulo simétrico', cls: 'tri', panes: [{ k: 'p', h: 1, lo: tl, hi: th }], pad: { l: 10, r: 10, t: 10, b: 10 },
      build: (Cc) => Cc.candles(TRI, { body: 0.62 }) + `<g class="fan">` + lineThru(Cc, t1, TRI.h[t1], t2, TRI.h[t2], 2, 29, '#F23645', 'tl') + lineThru(Cc, b1, TRI.l[b1], b2, TRI.l[b2], 7, 29, '#089981', 'tl') + `<text class="lab" x="${Cc.X(16)}" y="${Cc.Y('p', tl) - 14}" text-anchor="middle" fill="#3D5466">dos líneas que convergen</text><text class="lab" x="${Cc.X(32)}" y="${Cc.Y('p', 110.5)}" text-anchor="middle" fill="#089981">rompe</text></g>` });
    const html = fb.html + tb.html +
      ccard({ cls: 'fc', ic: 'flag', h: 'Patrón de continuación', p: 'Tras un movimiento fuerte, una pausa pequeña e inclinada contra la tendencia… y sigue. El corredor baja el ritmo unos segundos.', style: 'left:96px;top:785px;width:780px' }) +
      ccard({ cls: 'tc', ic: 'zigzag', h: 'Un resorte que se comprime', p: 'Ascendente, descendente o simétrico: el rango se comprime y acumula energía para el siguiente movimiento, arriba o abajo.', style: 'left:900px;top:785px;width:740px' });
    const { el, tt, q } = open(ctx, t, { id: 'o10', title: 'Banderas y triángulos', kick: 'Complementario · patrones de continuación', pal: 'sand', sets: [], html });
    const a = q('.flg'), b = q('.tri');
    ctx.show(a, t + 0.8, { y: 30 });
    const e = growCandles(ctx, a, t + 1.0, { d: 1.2 });
    ctx.show([...a.querySelectorAll('.fan > *')], e, { y: 0, st: 0.15, d: 0.5 });
    showCard(ctx, q('.fc'), e + 0.4);
    t = ctx.stop(Math.max(tt, e + 1.8));
    ctx.show(b, t + 0.1, { y: 30 });
    const e2 = growCandles(ctx, b, t + 0.3, { d: 1.2 });
    ctx.show([...b.querySelectorAll('.fan > *')], e2, { y: 0, st: 0.15, d: 0.5 });
    showCard(ctx, q('.tc'), e2 + 0.4);
    ctx.valu.act(e2 + 0.8, 'think', 1.2);
    return ctx.stop(e2 + 2.2);
  },
};

// ---------- s28 · Antes de confiar en una vela ----------
const s28 = {
  build(ctx, t) {
    const html = tileHTML('chart', 'El contexto correcto', 'Un martillo sobre un soporte, después de una caída larga, pesa más que uno en medio de un rango.', { cls: 'k1', cc: '#1E9FB0', style: 'left:96px;top:290px;width:800px' }) +
      tileHTML('candle', 'Confírmalo con el volumen', 'Una vela con volumen alto dice que mucha gente participó en esa decisión.', { cls: 'k2', cc: '#F7A21B', style: 'left:96px;top:490px;width:800px' }) +
      tileHTML('clock', 'Temporalidades amplias', 'Las de minutos dan más señales… y más errores.', { cls: 'k3', cc: '#7E57C2', style: 'left:96px;top:690px;width:800px' }) +
      ccard({ cls: 'nison', ic: 'doc', h: 'Confirmación, no predicción', p: 'Steve Nison insiste: las velas se leen junto con la tendencia, el volumen y los indicadores de impulso. <b>Ningún patrón garantiza nada por sí solo.</b>', style: 'left:960px;top:290px;width:640px' });
    const { el, tt, q } = open(ctx, t, { id: 's28', title: 'Antes de confiar en una vela', kick: 'Tres recomendaciones', pal: 'sand', sets: ['dojima'], html, camFrom: { ...DJ_CAM.flags, ...DJ0, relay: 1, ty: 9.5, shift: 520 } });
    setS(ctx, 'dojima', t, { ...DJ0, relay: 1 }, 0.1);
    cam(ctx, 'dojima', t + 0.2, { ...DJ_CAM.flags, az: -24, ty: 9.5, shift: 520 }, 3.0, 'inout');
    showCard(ctx, q('.k1'), t + 1.0); showCard(ctx, q('.k2'), t + 1.5); showCard(ctx, q('.k3'), t + 2.0);
    ctx.valu.act(t + 2.4, 'point', 1.2);
    t = ctx.stop(Math.max(tt, t + 3.4));
    showCard(ctx, q('.nison'), t + 0.1);
    ctx.valu.act(t + 0.8, 'nod', 1.0);
    return ctx.stop(t + 2.0);
  },
};

// ---------- s29 · Capítulo 4 ----------
const s29 = {
  build(ctx, t) {
    const r = chapterCover(ctx, t, { id: 's29', n: 4, title: 'MACD y Bandas de Bollinger', sub: 'Los dos indicadores más usados en la práctica profesional: uno mide el impulso; el otro, la volatilidad.', pal: 'white', sets: ['track'], camFrom: { ...TR_CAM.close, ...TR0, xa: -3, xb: -1, run: 1, tx: -2 }, chips: ['MACD', 'Señal', 'Histograma', 'Bollinger', 'Squeeze'] });
    const S = ctx.sets.track.S;
    setS(ctx, 'track', r.t0, { ...TR0, run: 1 }, 0.1);
    ctx.M.fromTo(S, { xa: -3, xb: -1 }, { xa: 6, xb: 3, duration: 4.0, ease: 'none', immediateRender: false }, r.t0 + 0.2);
    cam(ctx, 'track', r.t0 + 0.3, { ...TR_CAM.cover, tx: 3 }, 3.8, 'inout');
    t = ctx.stop(Math.max(r.ready, r.t0 + 4.2));
    lbOff(ctx, t); setS(ctx, 'track', t, { run: 0.2 }, 0.6);
    return t + 0.8;
  },
};

// ---------- s30 · MACD paso a paso ----------
const A30 = 300, B30 = 420, RUL = [305, 318, 331, 344, 357, 370, 383, 396, 409];
const s30 = {
  build(ctx, t) {
    const [lo, hi] = range(A30, B30, [TRIGAL.l, TRIGAL.h], 0.05), [mlo, mhi] = range(A30, B30, [MC.line, MC.signal, MC.hist], 0.12);
    const i0 = 344, m0 = MC.line[i0];
    const box = chartBox({ x: 96, y: 262, w: 1180, h: 620, a: A30, b: B30, dark: true, cls: 'mc', panes: [{ k: 'p', h: 0.55, lo, hi, dec: 0 }, { k: 'm', h: 0.45, lo: mlo, hi: mhi, dec: 1 }], gap: 22, pad: { r: 80, b: 10, t: 10 },
      build: (Cc) => Cc.grid('p') + Cc.grid('m', { n: 4, dec: 1 }) + Cc.sep() + `<g class="dimk">${Cc.candles(TRIGAL)}</g>` + Cc.line(MC.ef, { col: '#F7A21B', w: 3.5, cls: 'e12' }) + Cc.line(MC.es, { col: '#6f95ff', w: 3.5, cls: 'e26' }) +
        Cc.hline(0, { pane: 'm', dash: '4 6', w: 1.5, cls: 'z0' }) +
        `<g class="rul">${RUL.map((i) => `<g class="ru"><line x1="${Cc.X(i)}" x2="${Cc.X(i)}" y1="${Cc.Y('p', MC.ef[i])}" y2="${Cc.Y('p', MC.es[i])}" stroke="#FFD27A" stroke-width="5" stroke-linecap="round"/><line x1="${Cc.X(i)}" x2="${Cc.X(i)}" y1="${Cc.Y('p', Math.min(MC.ef[i], MC.es[i]))}" y2="${Cc.Y('m', MC.line[i])}" stroke="rgba(255,210,122,.35)" stroke-width="1.5" stroke-dasharray="3 5"/><circle cx="${Cc.X(i)}" cy="${Cc.Y('m', MC.line[i])}" r="8" fill="#2962FF" stroke="#fff" stroke-width="2.5"/></g>`).join('')}</g>` +
        `<text class="lab l12" x="${Cc.X(B30 - 1) + 10}" y="${Cc.Y('p', MC.ef[B30 - 1]) - 8}" fill="#F7A21B">EMA 12</text><text class="lab l26" x="${Cc.X(B30 - 1) + 10}" y="${Cc.Y('p', MC.es[B30 - 1]) + 26}" fill="#6f95ff">EMA 26</text>` +
        Cc.hist(MC.hist, { pane: 'm', cls: 'h30' }) + Cc.line(MC.line, { pane: 'm', col: '#2962FF', w: 3.5, cls: 'ml' }) + Cc.line(MC.signal, { pane: 'm', col: '#FF6D00', w: 3, cls: 'sg' }) });
    const xs = crosses(MC.hist, A30, B30), up = xs.find((x) => x[0] === 'up' && x[1] >= 390), dn = xs.filter((x) => x[0] === 'dn' && x[1] < up[1]).pop();
    const pf = pfBox({ x: 96, y: 262, w: 1180, h: 690, theme: pfTheme('s30'), a: A30, b: B30, panes: [{ k: 'p', h: 0.58, lo, hi, dec: 0 }, { k: 'm', h: 0.42, lo: mlo, hi: mhi, dec: 1 }], gap: 14, pad: { r: 80, b: 34 },
      legend: ohlcLeg(TRIGAL, B30 - 1), legends: [[0.58 * (690 - 52 - 16 - 34 - 14) + 30, indLeg('MACD 12 26 9', [[f2(MC.line[B30 - 1]), '#2962FF'], [f2(MC.signal[B30 - 1]), '#FF6D00'], [f2(MC.hist[B30 - 1]), MC.hist[B30 - 1] >= 0 ? TV.h1 : TV.h4]])]],
      build: (Cc) => Cc.grid('p') + Cc.grid('m', { n: 4, dec: 1 }) + Cc.dates(21) + Cc.sep() + Cc.candles(TRIGAL) + Cc.hline(0, { pane: 'm', dash: '4 6', w: 1.2 }) + Cc.hist(MC.hist, { pane: 'm' }) + Cc.line(MC.line, { pane: 'm', col: '#2962FF', w: 3 }) + Cc.line(MC.signal, { pane: 'm', col: '#FF6D00', w: 3 }) +
        `<g class="xm">${Cc.dot(up[1], MC.line[up[1]], { pane: 'm', col: TV.up, r: 9, label: 'cruce alcista', dy: 34, anchor: 'middle', dx: 0, tc: '#3fd6b4' })}${Cc.dot(dn[1], MC.line[dn[1]], { pane: 'm', col: TV.dn, r: 9, label: 'cruce bajista', dy: -18, anchor: 'middle', dx: 0, tc: '#ff6b78' })}</g>` + Cc.last(C[B30 - 1]) });
    const html = box.html + pf.html +
      ccard({ cls: 'ap', dark: true, ic: 'users', h: 'Dos corredores sobre el precio', p: 'Gerald Appel, finales de los setenta: la <b style="color:#F7A21B">EMA 12</b> es rápida; la <b style="color:#6f95ff">EMA 26</b>, lenta. El MACD mide la distancia entre ellas.', style: 'left:96px;top:290px;width:640px' }) +
      fx({ cls: 'mfx', dark: true, k: 'MACD: convergencia y divergencia de medias', rows: [`MACD = EMA 12 − EMA 26`, `Un día: ${f2(MC.ef[i0])} − ${f2(MC.es[i0])} = <b class="hot">${f2(m0)}</b>`, `Señal = EMA 9 del MACD`, `Histograma = MACD − Señal`], note: 'Cada medida de la regla es un punto de la línea de abajo.', style: 'left:1320px;top:280px;width:510px' }) +
      ccard({ cls: 'mx', dark: true, ic: 'chart', h: 'Así se lee', items: ['<b style="color:#6f95ff">MACD</b> cruza arriba de la <b style="color:#FF9a40">señal</b>: referencia alcista', 'Cruza abajo: referencia bajista', 'Barras más oscuras cuando crecen, más claras cuando se encogen'], style: 'left:1320px;top:300px;width:510px' });
    const { el, tt, q } = open(ctx, t, { id: 's30', title: 'MACD paso a paso', kick: stepper(0), pal: 'white', sets: ['track'], html, camFrom: { ...TR_CAM.follow, ...TR0, xa: -7, xb: -5, tx: -5, shift: 320 } });
    const S = ctx.sets.track.S, set = ctx.sets.track;
    setS(ctx, 'track', t, { ...TR0, xa: -7, xb: -5, tx: -5 }, 0.1);
    ctx.M.call(() => { if (set.tapeText) set.tapeText.textContent = 'EMA 12 − EMA 26'; }, null, t + 0.05);
    setS(ctx, 'track', t + 0.6, { run: 1, l_a: 1, l_b: 1 }, 0.5);
    ctx.M.to(S, { xa: 3.5, xb: -1, tx: 1, duration: 3.2, ease: 'none' }, t + 0.8);
    setS(ctx, 'track', t + 2.2, { tape: 1, l_tape: 1 }, 0.7);
    showCard(ctx, q('.ap'), t + 1.0);
    t = ctx.stop(Math.max(tt, t + 4.2));
    stepOn(ctx, el, 1, t);
    setS(ctx, 'track', t, { run: 0, l_a: 0, l_b: 0, l_tape: 0, tape: 0 }, 0.4);
    useSets(ctx, t + 0.2, [], 0.8);
    ctx.hide(q('.ap'), t, 0.4);
    const b = q('.mc'), sv = b.querySelector('svg'), fa = q('.mfx');
    ctx.M.set([...sv.querySelectorAll('.h30, .sg')], { autoAlpha: 0 }, t);
    ctx.show(b, t + 0.5, { y: 30 });
    drawIn(ctx, sv, t + 0.7, { sel: '.e12, .e26', d: 1.2, st: 0.2 });
    ctx.show([...sv.querySelectorAll('.l12, .l26')], t + 1.6, { y: 0, d: 0.4 });
    ctx.show([...sv.querySelectorAll('.ru')], t + 2.0, { y: 0, s: 0.7, st: 0.18, d: 0.35 });
    drawIn(ctx, sv, t + 3.6, { sel: '.ml', d: 1.4 });
    showFx(ctx, fa, t + 1.0, 2);
    t = ctx.stop(t + 5.4);
    ctx.dim(sv.querySelector('.rul'), t, 0.25);
    ctx.M.set(sv.querySelector('.sg'), { autoAlpha: 1 }, t + 0.2); drawIn(ctx, sv, t + 0.2, { sel: '.sg', d: 1.2 });
    ctx.M.set(sv.querySelector('.h30'), { autoAlpha: 1 }, t + 1.2); growBars(ctx, sv.querySelector('.h30'), '.hb', t + 1.2, { d: 1.0, origin: '50% 50%' });
    showRow(ctx, fa, 2, t + 0.3, { hl: true }); showRow(ctx, fa, 3, t + 1.3, { hl: true }); showNote(ctx, fa, t + 2.0);
    t = ctx.stop(t + 3.2);
    stepOn(ctx, el, 2, t);
    ctx.hide([b, fa], t, 0.4);
    const p = q('.pf');
    ctx.M.set(p.querySelector('.xm'), { autoAlpha: 0 }, t);
    ctx.show(p, t + 0.3, { y: 30 });
    const e = growCandles(ctx, p, t + 0.5, { d: 1.0 });
    ctx.show(p.querySelector('.xm'), e + 0.2, { y: 0, s: 0.6, d: 0.5 });
    showCard(ctx, q('.mx'), e + 0.4);
    ctx.valu.act(e + 1.0, 'point', 1.2);
    return ctx.stop(e + 2.4);
  },
};

// ---------- s31 · El MACD con números ----------
const s31 = {
  build(ctx, t) {
    const W = 1000, H = 520, Y = (p) => 40 + ((107 - p) / 6) * (H - 90);
    const col = (x, title, a, b, show) => `<g class="cl ${show}"><text class="ct" x="${x}" y="${H - 6}">${title}</text>${a != null ? `<line x1="${x - 110}" x2="${x + 110}" y1="${Y(a)}" y2="${Y(a)}" stroke="#F7A21B" stroke-width="6" stroke-linecap="round"/><text class="tv" x="${x + 122}" y="${Y(a) + 8}" fill="#F7A21B">EMA 12 · ${f2(a)}</text><line x1="${x - 110}" x2="${x + 110}" y1="${Y(b)}" y2="${Y(b)}" stroke="#6f95ff" stroke-width="6" stroke-linecap="round"/><text class="tv" x="${x + 122}" y="${Y(b) + 8}" fill="#6f95ff">EMA 26 · ${f2(b)}</text>` : ''}</g>`;
    const bar = (x, y0, y1, label, cls) => `<g class="mbar ${cls}"><rect x="${x - 18}" y="${Y(y1)}" width="36" height="${Y(y0) - Y(y1)}" rx="8"/><text x="${x}" y="${Y(y1) - 14}" text-anchor="middle">${label}</text></g>`;
    const ax = [101, 102, 103, 104, 105, 106].map((p) => `<line class="g" x1="60" x2="${W - 20}" y1="${Y(p)}" y2="${Y(p)}"/><text class="yt" x="50" y="${Y(p) + 7}" text-anchor="end">${p}</text>`).join('');
    const html = `<div class="mnum card glass"><svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">${ax}${col(330, 'hace unos días', null, null, 'c0')}${bar(330, 103.1, 104.2, 'MACD 1.10', 'b0')}${col(700, 'hoy', 105.4, 103.1, 'c1')}${bar(700, 103.1, 105.4, 'MACD 2.30', 'b1')}<path class="arw" d="M380 ${Y(104.6)} Q 520 ${Y(106.4)} 650 ${Y(105.9)}" fill="none" stroke="#3fd6b4" stroke-width="5" stroke-dasharray="10 7"/><text class="arl" x="515" y="${Y(106.55)}" text-anchor="middle">la distancia se amplía</text></svg></div>` +
      fx({ cls: 'nfx', dark: true, k: 'El ejemplo del documento', rows: ['MACD = 105.40 − 103.10 = <b class="hot">2.30</b>', 'Antes: 1.10 → hoy: 2.30', 'El impulso alcista <b class="hot">se acelera</b>'], note: 'Si la distancia entre las medias crece, el impulso crece.', style: 'left:1180px;top:280px;width:560px' });
    const a = 350, b = 420, lowB = 388, xs = crosses(MC.hist, lowB, b), cx = xs.find((x) => x[0] === 'up')[1], [lo, hi] = range(a, b, [TRIGAL.l, TRIGAL.h], 0.06), [mlo, mhi] = range(a, b, [MC.line, MC.signal, MC.hist], 0.15);
    const pf = pfBox({ x: 96, y: 262, w: 1180, h: 690, theme: pfTheme('s31'), a, b, panes: [{ k: 'p', h: 0.58, lo, hi, dec: 0 }, { k: 'm', h: 0.42, lo: mlo, hi: mhi, dec: 1 }], gap: 14, pad: { r: 80, b: 34 }, legend: ohlcLeg(TRIGAL, b - 1),
      build: (Cc) => Cc.grid('p') + Cc.grid('m', { n: 4, dec: 1 }) + Cc.dates(15) + Cc.sep() + Cc.candles(TRIGAL) + Cc.hline(0, { pane: 'm', dash: '4 6', w: 1.2 }) + Cc.hist(MC.hist, { pane: 'm' }) + Cc.line(MC.line, { pane: 'm', col: '#2962FF', w: 3 }) + Cc.line(MC.signal, { pane: 'm', col: '#FF6D00', w: 3 }) +
        `<g class="lag"><line x1="${Cc.X(lowB)}" x2="${Cc.X(lowB)}" y1="${Cc.Y('p', hi)}" y2="${Cc.Y('m', mlo)}" stroke="#FFD27A" stroke-width="2.5" stroke-dasharray="6 6"/><line x1="${Cc.X(cx)}" x2="${Cc.X(cx)}" y1="${Cc.Y('p', hi)}" y2="${Cc.Y('m', mlo)}" stroke="#3fd6b4" stroke-width="2.5" stroke-dasharray="6 6"/>
          <path d="M${Cc.X(lowB)} ${Cc.Y('p', lo) - 44} H${Cc.X(cx)}" stroke="#FFD27A" stroke-width="4" marker-end="url(#ar31)"/><defs><marker id="ar31" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="#FFD27A"/></marker></defs>
          <text class="lab" x="${Cc.X(lowB) - 10}" y="${Cc.Y('p', lo) - 14}" text-anchor="end" fill="#FFD27A">mínimo del precio</text><text class="lab" x="${Cc.X(cx) + 12}" y="${Cc.Y('p', lo) - 14}" fill="#3fd6b4">cruce del MACD: ${cx - lowB} días después</text></g>` + Cc.last(C[b - 1]) });
    const html2 = pf.html + tileHTML('timer', 'Indicador rezagado', `Refleja cambios que ya están en marcha: aquí el cruce llegó <b>${cx - lowB} días</b> después del mínimo.`, { cls: 'lg1', cc: '#2962FF', dark: true, style: 'left:1320px;top:290px;width:510px' }) +
      tileHTML('alert', 'No es para el intradía', 'Marvin Appel, hijo de su creador: en periodos muy cortos genera demasiado ruido. Se diseñó para semanas o meses.', { cls: 'lg2', cc: '#F23645', dark: true, style: 'left:1320px;top:530px;width:510px' });
    const { el, tt, q } = open(ctx, t, { id: 's31', title: 'El MACD con números', kick: stepper(1), pal: 'white', sets: [], html: html + html2 });
    const bx = q('.mnum'), sv = bx.querySelector('svg'), fa = q('.nfx');
    ctx.show(bx, t + 0.8, { y: 30 });
    ctx.show(sv.querySelector('.c0'), t + 1.0, { y: 10 }); ctx.show(sv.querySelector('.b0'), t + 1.3, { y: 0, s: 0.5 });
    ctx.show(sv.querySelector('.c1'), t + 1.9, { y: 10 }); ctx.show(sv.querySelector('.b1'), t + 2.3, { y: 0, s: 0.5 });
    ctx.show([sv.querySelector('.arw'), sv.querySelector('.arl')], t + 2.9, { y: 0, d: 0.6 });
    showFx(ctx, fa, t + 1.2, 3); showNote(ctx, fa, t + 3.0);
    t = ctx.stop(Math.max(tt, t + 4.0));
    stepOn(ctx, el, 2, t);
    ctx.hide([bx, fa], t, 0.4);
    const p = q('.pf');
    ctx.M.set(p.querySelector('.lag'), { autoAlpha: 0 }, t);
    ctx.show(p, t + 0.3, { y: 30 });
    const e = growCandles(ctx, p, t + 0.5, { d: 0.9 });
    ctx.show(p.querySelector('.lag'), e + 0.1, { y: 0, d: 0.6 });
    showCard(ctx, q('.lg1'), e + 0.5); showCard(ctx, q('.lg2'), e + 0.9);
    ctx.valu.act(e + 1.2, 'think', 1.2);
    return ctx.stop(e + 2.4);
  },
};

// ---------- s32 · Simulador del MACD ----------
const A32 = 300, B32 = 420;
const [lo32, hi32] = range(A32, B32, [TRIGAL.l, TRIGAL.h], 0.05);
const CH32 = makeChart({ w: 1180, h: 500, a: A32, b: B32, panes: [{ k: 'p', h: 0.5, lo: lo32, hi: hi32, dec: 0 }, { k: 'm', h: 0.5, lo: -4.5, hi: 4.5, dec: 0 }], gap: 18, pad: { r: 70, b: 8, t: 8 } });
const SIM32 = {
  state0: { f: 12, s: 26, g: 9 },
  controls: [{ k: 'f', label: 'Periodo rápido', min: 3, max: 30, step: 1, dec: 0 }, { k: 's', label: 'Periodo lento', min: 8, max: 60, step: 1, dec: 0 }, { k: 'g', label: 'Señal', min: 3, max: 20, step: 1, dec: 0 }],
  buttons: [{ label: '6 · 13 · 5', st: { f: 6, s: 13, g: 5 } }, { label: '12 · 26 · 9', st: { f: 12, s: 26, g: 9 } }, { label: '19 · 39 · 9', st: { f: 19, s: 39, g: 9 } }],
  steps: [null, { f: 6, s: 13, g: 5 }, { f: 19, s: 39, g: 9 }],
  custom: `<div class="s32 card glass"><h5>${icon('chart', 22, 2)} Trigal · MACD <small class="k32"></small></h5>${CH32.svg(CH32.grid('p') + CH32.grid('m', { ticks: [-4, -2, 0, 2, 4] }) + CH32.sep() + CH32.candles(TRIGAL, { cls: 'dimc' }) + CH32.hline(0, { pane: 'm', dash: '4 6', w: 1.2 }) + '<g class="h32"></g><path class="m32" fill="none" stroke="#2962FF" stroke-width="3.5"/><path class="g32" fill="none" stroke="#FF6D00" stroke-width="3"/><g class="x32"></g>')}</div>
    <div class="s32r card glass"><span>Cruces en 120 días</span><b class="n32"></b><small>Cada cruce es una «señal». Más cruces = más reacciones… y más falsas alarmas.</small></div>`,
  compute(st) {
    const f = Math.round(st.f), s = Math.max(Math.round(st.s), f + 2), g = Math.round(st.g), m = macd(C, f, s, g);
    return { f, s, g, m, xs: crosses(m.hist, A32, B32) };
  },
  render(box, v) {
    const cl = (x) => Math.max(-4.4, Math.min(4.4, x));
    box.querySelector('.m32').setAttribute('d', CH32.path(v.m.line.map((x) => (x == null ? null : cl(x))), 'm'));
    box.querySelector('.g32').setAttribute('d', CH32.path(v.m.signal.map((x) => (x == null ? null : cl(x))), 'm'));
    box.querySelector('.h32').innerHTML = CH32.hist(v.m.hist.map((x) => (x == null ? null : cl(x))), { pane: 'm' });
    box.querySelector('.x32').innerHTML = v.xs.map(([k, i]) => `<circle cx="${CH32.X(i)}" cy="${CH32.Y('m', cl(v.m.line[i]))}" r="7" fill="${k === 'up' ? TV.up : TV.dn}" stroke="#fff" stroke-width="2"/>`).join('');
    box.querySelector('.n32').textContent = v.xs.length;
    box.querySelector('.k32').textContent = `${v.f} · ${v.s} · ${v.g}`;
  },
};
const FX32 = fx({ cls: 'f32', k: 'Tres perillas', rows: ['MACD = EMA rápida − EMA lenta', 'Señal = EMA de la línea MACD'], note: '12, 26 y 9: el punto medio clásico.', style: 'left:1320px;top:500px;width:510px' });
const s32 = { build: (ctx, t, S) => simSlide(ctx, t, S, SIM32, { pal: 'white', sets: [], title: 'El MACD', html: FX32, intro: (c, el, t0) => { const f = el.querySelector('.f32'); showFx(c, f, t0 + 1.4, 2); showNote(c, f, t0 + 2.2); } }) };

// ---------- s33 · Bandas de Bollinger paso a paso ----------
const BW0 = 340, BWN = 20;
const s33 = {
  build(ctx, t) {
    const w = C.slice(BW0, BW0 + BWN), m = w.reduce((a, b) => a + b, 0) / BWN, d = w.map((x) => x - m), v = d.reduce((a, x) => a + x * x, 0) / BWN, sd = Math.sqrt(v);
    const W = 1180, H = 640, X = (i) => 90 + i * 52, Y = (p) => +(30 + ((113.5 - p) / 9) * 340).toFixed(1), SQ = Math.min(32, 840 / d.reduce((a2, x) => a2 + Math.abs(x), 0));
    const dots = w.map((p, i) => `<circle class="dt" cx="${X(i)}" cy="${Y(p)}" r="9"/>`).join('');
    const devs = d.map((x, i) => `<g class="dv ${x >= 0 ? 'u' : 'n'}"><line x1="${X(i)}" x2="${X(i)}" y1="${Y(m)}" y2="${Y(w[i])}"/>${Math.abs(x) > 1.6 ? `<text x="${X(i) + 8}" y="${x >= 0 ? Y(w[i]) - 14 : Y(w[i]) + 30}">${x >= 0 ? '+' : '−'}${f2(Math.abs(x))}</text>` : ''}</g>`).join('');
    let sx = 70; const sqs = d.map((x, i) => { const s = Math.abs(x) * SQ, r = `<rect class="sq ${x >= 0 ? 'u' : 'n'}" x="${sx.toFixed(1)}" y="${(600 - s).toFixed(1)}" width="${s.toFixed(1)}" height="${s.toFixed(1)}" rx="3"/>`; sx += s + 6; return r; }).join('');
    const avgS = sd * SQ, avgX = sx + 70;
    const ax = [106, 108, 110, 112].map((p) => `<line class="g" x1="60" x2="${W - 20}" y1="${Y(p)}" y2="${Y(p)}"/><text class="yt" x="${W - 16}" y="${Y(p) - 6}" text-anchor="end">${p}</text>`).join('');
    const bands = `<g class="bnd"><line x1="60" x2="${W - 90}" y1="${Y(m + 2 * sd)}" y2="${Y(m + 2 * sd)}" stroke="#F23645" stroke-width="4"/><text x="${W - 84}" y="${Y(m + 2 * sd) + 8}" fill="#ff6b78">+2σ</text><line x1="60" x2="${W - 90}" y1="${Y(m - 2 * sd)}" y2="${Y(m - 2 * sd)}" stroke="#089981" stroke-width="4"/><text x="${W - 84}" y="${Y(m - 2 * sd) + 8}" fill="#3fd6b4">−2σ</text>
      ${w.map((p, i) => (p > m + 2 * sd || p < m - 2 * sd ? `<circle cx="${X(i)}" cy="${Y(p)}" r="18" fill="none" stroke="#FFD27A" stroke-width="3"/>` : '')).join('')}</g>`;
    const html = `<div class="bbx card glass"><svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">${ax}<line class="mid" x1="60" x2="${W - 90}" y1="${Y(m)}" y2="${Y(m)}"/><text class="midt" x="${W - 84}" y="${Y(m) + 8}">SMA 20</text>${devs}${dots}${bands}
        <g class="tray"><line class="base" x1="60" x2="${W - 20}" y1="602" y2="602"/>${sqs}<text class="eq" x="${avgX - 40}" y="${600 - avgS / 2 + 10}" text-anchor="middle">→</text><rect class="sqa" x="${avgX}" y="${(600 - avgS).toFixed(1)}" width="${avgS.toFixed(1)}" height="${avgS.toFixed(1)}" rx="3"/><text class="sqt" x="${avgX + avgS / 2}" y="${600 - avgS - 16}" text-anchor="middle">lado σ</text><text class="trt" x="70" y="430">cada desvío, elevado al cuadrado (un cuadrado de verdad)</text></g></svg></div>` +
      fx({ cls: 'bfx', dark: true, k: 'Bandas de Bollinger · 20 cierres de Trigal', rows: [`SMA 20 = ${frac('Σ cierres', '20')} = <b class="hot">${f2(m)}</b>`, `desvío = cierre − SMA 20`, { html: `σ = √${frac('Σ desvío²', '20')} = √${f2(v)} = <b class="hot">${f2(sd)}</b>`, cls: 'md' }, { html: `Bandas = ${f2(m)} ± 2 × ${f2(sd)}`, cls: 'md' }, { html: `→ <b class="hot">${f2(m + 2 * sd)}</b> y <b class="hot">${f2(m - 2 * sd)}</b>`, cls: 'md' }], note: 'σ es el lado del cuadrado promedio: qué tanto se aleja, en promedio, el precio de su media.', style: 'left:1320px;top:270px;width:520px' });
    const a = 300, b = 420, [lo, hi] = range(a, b, [TRIGAL.l, TRIGAL.h, BB.up, BB.lo], 0.04);
    const pf = pfBox({ x: 96, y: 262, w: 1180, h: 690, theme: pfTheme('s33'), a, b, panes: [{ k: 'p', h: 1, lo, hi, dec: 0 }], pad: { r: 80, b: 34 }, legend: ohlcLeg(TRIGAL, b - 1) + indLeg('BB 20 2', [[f2(BB.mid[b - 1]), '#2962FF'], [f2(BB.up[b - 1]), TV.dn], [f2(BB.lo[b - 1]), TV.up]]),
      build: (Cc) => Cc.grid('p') + Cc.dates(21) + Cc.band(BB.up, BB.lo, { fill: 'rgba(33,150,243,.07)', cls: 'bf' }) + Cc.candles(TRIGAL) + Cc.line(BB.mid, { col: '#2962FF', w: 2.5, cls: 'bm' }) + Cc.line(BB.up, { col: TV.dn, w: 2.5, cls: 'bu' }) + Cc.line(BB.lo, { col: TV.up, w: 2.5, cls: 'bl' }) + Cc.last(C[b - 1]) +
        `<rect class="wz" x="${Cc.X(BW0) - Cc.bw / 2}" y="${Cc.Y('p', hi) + 4}" width="${Cc.X(BW0 + BWN - 1) - Cc.X(BW0) + Cc.bw}" height="${Cc.Y('p', lo) - Cc.Y('p', hi) - 8}" fill="rgba(255,210,122,.08)" stroke="#FFD27A" stroke-dasharray="6 6" stroke-width="2"/>` });
    const html2 = pf.html + ccard({ cls: 'bbc', dark: true, ic: 'chart', h: 'En la plataforma', items: ['<b style="color:#6f95ff">Base</b>: SMA 20', '<b style="color:#ff6b78">Superior</b>: + 2σ', '<b style="color:#3fd6b4">Inferior</b>: − 2σ', 'Relleno azul tenue'], src: 'El recuadro marca los 20 cierres que usamos arriba.', style: 'left:1320px;top:300px;width:510px' });
    const { el, tt, q } = open(ctx, t, { id: 's33', title: 'Bandas de Bollinger paso a paso', kick: stepper(0), pal: 'white', sets: [], html: html + html2 });
    const bx = q('.bbx'), sv = bx.querySelector('svg'), fa = q('.bfx'), G = (s) => [...sv.querySelectorAll(s)];
    ctx.show(bx, t + 0.8, { y: 30 });
    ctx.show(G('.dt'), t + 1.0, { y: 0, s: 0.4, st: 0.05, d: 0.3 });
    ctx.show(G('.mid, .midt'), t + 2.2, { y: 0, d: 0.6 });
    showFx(ctx, fa, t + 1.4, 1);
    ctx.valu.act(t + 2.4, 'nod', 1.0);
    t = ctx.stop(Math.max(tt, t + 3.4));
    stepOn(ctx, el, 1, t);
    ctx.show(G('.dv'), t + 0.1, { y: 0, st: 0.06, d: 0.35 });
    showRow(ctx, fa, 1, t + 0.4, { hl: true });
    t = ctx.stop(t + 2.2);
    ctx.dim(G('.dv'), t, 0.35);
    ctx.show(G('.trt'), t + 0.1, { y: 8 });
    ctx.show(G('.tray .base'), t + 0.1, { y: 0, d: 0.3 });
    ctx.show(G('.sq'), t + 0.3, { y: 0, s: 0.2, st: 0.06, d: 0.35 });
    ctx.show(G('.eq'), t + 1.8, { y: 0, d: 0.3 });
    ctx.show(G('.sqa, .sqt'), t + 2.0, { y: 0, s: 0.2, d: 0.6, ease: 'back.out(2)' });
    showRow(ctx, fa, 2, t + 2.2, { hl: true }); showNote(ctx, fa, t + 2.8);
    ctx.sfx(t + 2.0, 'pop');
    t = ctx.stop(t + 3.8);
    ctx.hide(G('.tray'), t, 0.3);
    ctx.show(G('.bnd'), t + 0.2, { y: 0, d: 0.6 });
    showRow(ctx, fa, 3, t + 0.3); showRow(ctx, fa, 4, t + 0.7, { hl: true });
    stepOn(ctx, el, 2, t + 2.2);
    ctx.hide([bx, fa], t + 2.2, 0.4);
    const p = q('.pf');
    ctx.show(p, t + 2.5, { y: 30 });
    const e = growCandles(ctx, p, t + 2.7, { d: 1.0 });
    drawIn(ctx, p.querySelector('svg.ch'), e - 0.4, { sel: '.bm, .bu, .bl', d: 1.2, st: 0.15 });
    showCard(ctx, q('.bbc'), e);
    return ctx.stop(e + 2.0);
  },
};

// ---------- s34 · Bollinger con números y el squeeze ----------
const s34 = {
  build(ctx, t) {
    const W = 560, H = 560, Y = (p) => 40 + ((55 - p) / 10) * (H - 80);
    const lines = [[53, 'superior 53', TV.dn], [51.5, '+1σ 51.5', '#787B86'], [50, 'promedio 50', '#2962FF'], [48.5, '−1σ 48.5', '#787B86'], [47, 'inferior 47', TV.up]];
    const nl = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><rect class="bz" x="110" y="${Y(53)}" width="260" height="${Y(47) - Y(53)}" rx="10"/>${lines.map(([p, l, c], i) => `<g class="nl n${i}"><line x1="110" x2="370" y1="${Y(p)}" y2="${Y(p)}" stroke="${c}" stroke-width="${i % 2 ? 2 : 4}" ${i % 2 ? 'stroke-dasharray="6 6"' : ''}/><text x="380" y="${Y(p) + 8}" fill="${c}">${l}</text></g>`).join('')}
      <g class="sig"><path d="M100 ${Y(50)} h-10 V${Y(51.5)} h10" /><text x="80" y="${(Y(50) + Y(51.5)) / 2 + 7}" text-anchor="end">σ = 1.50</text></g><g class="px"><circle cx="240" cy="${Y(52.8)}" r="14"/><text x="240" y="${Y(52.8) + 44}" text-anchor="middle">precio 52.80</text></g></svg>`;
    const S = SERIES.sq, B = bollinger(S.c, 20, 2), M2 = macd(S.c), a = 19, b = S.n, [lo, hi] = range(a, b, [S.l, S.h, B.up, B.lo], 0.05);
    let mi = a; for (let i = a; i < b; i++) if (B.width[i] < B.width[mi]) mi = i;
    let mx = mi; for (let i = mi; i < b; i++) if (B.width[i] > B.width[mx]) mx = i;
    let br = mi; while (br < b - 1 && !(S.c[br] > B.up[br])) br++;
    const wmax = Math.max(...B.width.slice(a, b)) * 100 * 1.15, [mlo, mhi] = range(a, b, [M2.line, M2.signal, M2.hist], 0.15);
    const pf = pfBox({ x: 96, y: 262, w: 1180, h: 690, theme: pfTheme('s34'), a, b, sym: 'EJEMPLO', panes: [{ k: 'p', h: 0.52, lo, hi, dec: 0 }, { k: 'w', h: 0.2, lo: 0, hi: wmax, dec: 0 }, { k: 'm', h: 0.28, lo: mlo, hi: mhi }], gap: 14, pad: { r: 80, b: 16 },
      legend: '<span class="pl-sym">EJEMPLO · 1D</span>' + indLeg('BB 20 2', [[f2(B.mid[b - 1]), '#2962FF'], [f2(B.up[b - 1]), TV.dn], [f2(B.lo[b - 1]), TV.up]]), legends: [[0.52 * (638 - 16 - 16 - 28) + 30, indLeg('Ancho de banda %', [[f1(B.width[b - 1] * 100) + ' %', '#B2B5BE']])], [0.72 * (638 - 16 - 16 - 28) + 44, '<span class="mleg">' + indLeg('MACD 12 26 9', [[f2(M2.line[b - 1]), '#2962FF'], [f2(M2.signal[b - 1]), '#FF6D00']]) + '</span>']],
      build: (Cc) => Cc.grid('p') + Cc.sep() + Cc.band(B.up, B.lo, { fill: 'rgba(33,150,243,.07)' }) + Cc.candles(S) + Cc.line(B.mid, { col: '#2962FF', w: 2.5 }) + Cc.line(B.up, { col: TV.dn, w: 2.5 }) + Cc.line(B.lo, { col: TV.up, w: 2.5 }) +
        Cc.line(B.width.map((x) => (x == null ? null : x * 100)), { pane: 'w', col: '#B2B5BE', w: 3, cls: 'wl' }) +
        `<g class="sqm">${Cc.dot(a, B.width[a] * 100, { pane: 'w', col: '#B2B5BE', r: 7, label: f1(B.width[a] * 100) + ' %', dy: -12, tc: '#D1D4DC' })}${Cc.dot(mi, B.width[mi] * 100, { pane: 'w', col: '#FFD27A', r: 9, label: 'squeeze: ' + f1(B.width[mi] * 100) + ' %', dy: -14, anchor: 'middle', dx: 0, tc: '#FFD27A' })}${Cc.dot(mx, B.width[mx] * 100, { pane: 'w', col: '#B2B5BE', r: 7, label: f1(B.width[mx] * 100) + ' %', dx: -14, anchor: 'end', dy: 6, tc: '#D1D4DC' })}</g>` +
        `<g class="mp">${Cc.hline(0, { pane: 'm', dash: '4 6', w: 1.2 })}${Cc.hist(M2.hist, { pane: 'm' })}${Cc.line(M2.line, { pane: 'm', col: '#2962FF', w: 3 })}${Cc.line(M2.signal, { pane: 'm', col: '#FF6D00', w: 3 })}<line x1="${Cc.X(br)}" x2="${Cc.X(br)}" y1="${Cc.Y('p', hi)}" y2="${Cc.Y('m', mlo)}" stroke="#FFD27A" stroke-width="2.5" stroke-dasharray="6 6"/><text class="lab" x="${Cc.X(br) - 12}" y="${Cc.Y('p', lo) - 14}" text-anchor="end" fill="#FFD27A">rompe la banda y el MACD confirma</text></g>` });
    const html = `<div class="bnl card glass">${nl}</div>` +
      fx({ cls: 'sfx', dark: true, k: 'El ejemplo del documento', rows: ['Superior = 50 + 2 × 1.50 = <b class="hot">53</b>', 'Inferior = 50 − 2 × 1.50 = <b class="hot">47</b>', 'Precio 52.80: ronda la banda superior'], note: 'Posible sobrecompra de corto plazo.', style: 'left:760px;top:300px;width:620px' }) + pf.html +
      ccard({ cls: 'liga', dark: true, ic: 'bolt', h: 'La liga elástica', p: 'Bandas juntas: volatilidad inusualmente baja. Como una liga muy encogida: tarde o temprano algo la va a estirar.', style: 'left:1320px;top:290px;width:510px' }) +
      ccard({ cls: 'bdir', dark: true, ic: 'alert', h: '¿Hacia dónde?', p: 'Las bandas no lo dicen: sólo que un movimiento es probable. Si el precio rompe la banda superior justo cuando el MACD confirma impulso, la señal conjunta es más confiable.', style: 'left:1320px;top:290px;width:510px' });
    const { el, tt, q } = open(ctx, t, { id: 's34', title: 'Bollinger con números y el squeeze', kick: stepper(1), pal: 'white', sets: [], html });
    const nb = q('.bnl'), ns = nb.querySelector('svg'), fa = q('.sfx');
    ctx.show(nb, t + 0.8, { y: 30 });
    ctx.show(ns.querySelector('.bz'), t + 1.0, { y: 0, s: 0.9 });
    ctx.show([...ns.querySelectorAll('.nl')].reverse(), t + 1.1, { x: -14, y: 0, st: 0.18, d: 0.4 });
    ctx.show(ns.querySelector('.sig'), t + 2.0, { y: 0 });
    ctx.show(ns.querySelector('.px'), t + 3.0, { y: -20, d: 0.6, ease: 'back.out(2)' });
    showFx(ctx, fa, t + 1.4, 3); showNote(ctx, fa, t + 3.4);
    t = ctx.stop(Math.max(tt, t + 4.4));
    stepOn(ctx, el, 2, t);
    ctx.hide([nb, fa], t, 0.4);
    const p = q('.pf'), sv = p.querySelector('svg.ch');
    ctx.M.set([sv.querySelector('.mp'), sv.querySelector('.sqm'), p.querySelector('.mleg')], { autoAlpha: 0 }, t);
    ctx.show(p, t + 0.3, { y: 30 });
    const e = growCandles(ctx, p, t + 0.5, { d: 1.0 });
    drawIn(ctx, sv, e - 0.3, { sel: '.wl', d: 1.2 });
    ctx.show(sv.querySelector('.sqm'), e + 0.8, { y: 0, d: 0.5 });
    showCard(ctx, q('.liga'), e + 0.6);
    t = ctx.stop(e + 2.2);
    ctx.hide(q('.liga'), t, 0.4);
    ctx.show([sv.querySelector('.mp'), p.querySelector('.mleg')], t + 0.2, { y: 0, d: 0.6 });
    showCard(ctx, q('.bdir'), t + 0.5);
    ctx.valu.act(t + 1.0, 'point', 1.2);
    return ctx.stop(t + 2.4);
  },
};

// ---------- s35 · Simulador de Bollinger ----------
const A35 = 300, B35 = 420;
const [lo35, hi35] = range(A35, B35, [TRIGAL.l, TRIGAL.h, bollinger(C, 20, 3).up, bollinger(C, 20, 3).lo], 0.02);
const CH35 = makeChart({ w: 1180, h: 500, a: A35, b: B35, panes: [{ k: 'p', h: 1, lo: lo35, hi: hi35, dec: 0 }], pad: { r: 70, b: 8, t: 8 } });
const SIM35 = {
  state0: { n: 20, k: 2 },
  controls: [{ k: 'n', label: 'Periodo', min: 10, max: 50, step: 1, dec: 0 }, { k: 'k', label: 'Sigmas (k)', min: 1, max: 3, step: 0.1, dec: 1, fmt: (v) => (+v).toFixed(1) + ' σ' }],
  buttons: [{ label: '1 σ', st: { k: 1 } }, { label: '2 σ', st: { k: 2 } }, { label: '3 σ', st: { k: 3 } }],
  steps: [null, { k: 1 }, { k: 3 }],
  custom: `<div class="s35 card glass"><h5>${icon('chart', 22, 2)} Trigal · Bandas de Bollinger <small class="k35"></small></h5>${CH35.svg(CH35.grid('p') + '<path class="f35" fill="rgba(33,150,243,.09)"/>' + CH35.candles(TRIGAL) + '<path class="m35" fill="none" stroke="#2962FF" stroke-width="2.5"/><path class="u35" fill="none" stroke="#F23645" stroke-width="2.5"/><path class="l35" fill="none" stroke="#089981" stroke-width="2.5"/><g class="o35"></g>')}</div>
    <div class="s35r card glass"><span>Cierres dentro de las bandas</span><b class="in35"></b><small class="pc35"></small><span>Ancho promedio</span><b class="w35"></b></div>`,
  compute(st) {
    const n = Math.round(st.n), k = +st.k, b = bollinger(C, n, k);
    let inn = 0, w = 0; const out = [];
    for (let i = A35; i < B35; i++) { if (C[i] <= b.up[i] && C[i] >= b.lo[i]) inn++; else out.push(i); w += b.width[i]; }
    return { n, k, b, inn, out, w: (w / (B35 - A35)) * 100 };
  },
  render(box, v) {
    const cl = (arr) => arr.map((x) => (x == null ? null : Math.max(lo35, Math.min(hi35, x))));
    const up = cl(v.b.up), lo = cl(v.b.lo);
    box.querySelector('.m35').setAttribute('d', CH35.path(v.b.mid, 'p')); box.querySelector('.u35').setAttribute('d', CH35.path(up, 'p')); box.querySelector('.l35').setAttribute('d', CH35.path(lo, 'p'));
    box.querySelector('.f35').setAttribute('d', CH35.band(up, lo).match(/ d="([^"]*)"/)[1]);
    box.querySelector('.o35').innerHTML = v.out.map((i) => `<circle cx="${CH35.X(i)}" cy="${CH35.Y('p', C[i])}" r="7" fill="none" stroke="#c97a00" stroke-width="2.5"/>`).join('');
    box.querySelector('.in35').textContent = `${v.inn} de ${B35 - A35}`; box.querySelector('.pc35').textContent = `${((v.inn / (B35 - A35)) * 100).toFixed(1)} % · los de fuera llevan círculo`;
    box.querySelector('.w35').textContent = v.w.toFixed(1) + ' %'; box.querySelector('.k35').textContent = `${v.n} periodos · ${v.k.toFixed(1)} σ`;
  },
};
const s35 = { build: (ctx, t, S) => simSlide(ctx, t, S, SIM35, { pal: 'white', sets: [], title: 'Bandas de Bollinger' }) };

// ---------- s36 · ¿Cuándo usar cada indicador? ----------
const s36 = {
  build(ctx, t) {
    const a = 300, b = 420, R = rsiParts(C, 14).rsi, E50 = ema(C, 50), E200 = ema(C, 200);
    const mini = (k, build, panes) => { const Cc = makeChart({ w: 330, h: 250, a, b, panes, pad: { l: 6, r: 6, t: 8, b: 8 } }); return Cc.svg(build(Cc), { cls: 'mini' }); };
    const [plo, phi] = range(a, b, [TRIGAL.l, TRIGAL.h, E200], 0.04), [mlo, mhi] = range(a, b, [MC.line, MC.signal, MC.hist], 0.1), [blo, bhi] = range(a, b, [BB.up, BB.lo], 0.04);
    const cards = [
      ['i0', 'EMA 50 y 200', 'Dirección', '¿Hacia dónde va la tendencia?', mini(0, (Cc) => Cc.line(C, { col: '#B2B5BE', w: 2 }) + Cc.line(E50, { col: '#F7A21B', w: 3 }) + Cc.line(E200, { col: '#2962FF', w: 3 }), [{ k: 'p', h: 1, lo: plo, hi: phi }]), '#F7A21B'],
      ['i1', 'RSI', 'Velocidad', '¿Qué tan rápido se movió?', mini(1, (Cc) => Cc.zone(30, 70, { fill: 'rgba(126,87,194,.12)' }) + Cc.hline(70, { dash: '5 5', w: 1.5 }) + Cc.hline(30, { dash: '5 5', w: 1.5 }) + Cc.line(R, { col: '#7E57C2', w: 3 }), [{ k: 'p', h: 1, lo: 10, hi: 90 }]), '#7E57C2'],
      ['i2', 'MACD', 'Aceleración', '¿El impulso crece o se apaga?', mini(2, (Cc) => Cc.hist(MC.hist, { pane: 'p' }) + Cc.line(MC.line, { col: '#2962FF', w: 2.5 }) + Cc.line(MC.signal, { col: '#FF6D00', w: 2.5 }), [{ k: 'p', h: 1, lo: mlo, hi: mhi }]), '#2962FF'],
      ['i3', 'Bandas de Bollinger', 'Volatilidad', '¿Qué tan amplio es el rango?', mini(3, (Cc) => Cc.band(BB.up, BB.lo, { fill: 'rgba(33,150,243,.12)' }) + Cc.line(BB.up, { col: TV.dn, w: 2.5 }) + Cc.line(BB.lo, { col: TV.up, w: 2.5 }) + Cc.line(C, { col: '#B2B5BE', w: 2 }), [{ k: 'p', h: 1, lo: blo, hi: bhi }]), '#F23645'],
    ];
    const html = cards.map(([cls, n, dim, qq, sv, cc], k) => `<div class="ind4 card glass ${cls}" style="left:${96 + k * 384}px;--cc:${cc}"><small>${n}</small><b>${dim}</b>${sv}<p>${qq}</p></div>`).join('') +
      ccard({ cls: 'nsup', dark: true, ic: 'grid', h: 'Ninguno es superior a los demás', p: 'Cada uno mide una dimensión distinta. Su valor aparece cuando se usan juntos, como en el caso aplicado del siguiente capítulo.', style: 'left:96px;top:740px;width:1150px' });
    const { el, tt, q, qa } = open(ctx, t, { id: 's36', title: '¿Cuándo usar cada indicador?', kick: 'Cuatro dimensiones del precio', pal: 'white', sets: [], html });
    qa('.ind4').forEach((c, k) => { ctx.show(c, t + 0.9 + k * 0.3, { y: 30, s: 0.97 }); drawIn(ctx, c.querySelector('svg'), t + 1.2 + k * 0.3, { d: 1.0, st: 0.1 }); });
    ctx.valu.act(t + 2.4, 'point', 1.2);
    t = ctx.stop(Math.max(tt, t + 3.6));
    showCard(ctx, q('.nsup'), t + 0.1);
    ctx.valu.act(t + 0.8, 'nod', 1.0);
    return ctx.stop(t + 2.0);
  },
};

export default { s24, s25, s26, s27, o09, o10, s28, s29, s30, s31, s32, s33, s34, s35, s36 };
