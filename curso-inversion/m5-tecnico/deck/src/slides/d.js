// Bloque D del M5 · Parte 3: capítulo 5 «El último paso» (de día, menta: la orden, el caso aplicado de Trigal con sus
// seis señales, riesgo/beneficio, regla del 1 %, simulador de riesgo y tamaño, trailing stop, caso espejo, backtesting,
// diario y recomendaciones) y capítulo 6 «Cierre» (de noche, ámbar: proceso, checklist, fórmulas, las 16 herramientas,
// el Módulo 5 completo, fuentes y fin).
import { ml, icon, fmt } from '../ui.js';
import { REFERENCES } from '../content.js';
import { PAL, useSets, cam, setS, ccard, showCard, open, chapterCover, lbOff, pfTheme, money } from './common.js';
import { TV, nf, range, makeChart, ohlcLeg, indLeg } from './chart.js';
import { drawIn, lineChart } from './viz.js';
import { simSlide } from './simslide.js';
import { stepper, stepOn, fx, frac, showFx, showRow, showNote, pfBox, tileHTML } from './parts.js';
import { TRIGAL, dateOf, fmtDate } from '../data.js';
import { ema, rsi, macd, risk, candleKind } from '../ta.js';
import { DK_CAM } from '../world/desk.js';

const C = TRIGAL.c, f2 = (v) => nf(v, 2);
const E50 = ema(C, 50), E200 = ema(C, 200), R = rsi(C, 14), MC = macd(C);
const HAM = 388, FILL = 389;
const cut = (arr, i0, i1) => arr.map((v, i) => (i >= i0 && i <= i1 ? v : null));
const dd = (i) => fmtDate(dateOf(i));
// color de cada barra del histograma con la barra anterior real (aunque la serie esté recortada)
const hcol = (H) => (v, pv, i) => { const p = H[i - 1] ?? v; return v >= 0 ? (p < v ? TV.h1 : TV.h2) : (p < v ? TV.h3 : TV.h4); };
// barras de volumen en un tramo [i0, i1]
function volBars(Cc, S, i0, i1, o = {}) {
  const k = o.pane || 'v', w = Math.max(1.2, Cc.bw * 0.68); let s = '';
  for (let i = Math.max(Cc.a, i0); i <= Math.min(Cc.b - 1, i1); i++) {
    const up = S.c[i] >= S.o[i], hot = o.hot && o.hot(i), col = hot ? '#F7A21B' : up ? 'rgba(8,153,129,.5)' : 'rgba(242,54,69,.5)';
    s += `<rect class="vb${hot ? ' hot' : ''}" data-i="${i}" x="${+(Cc.X(i) - w / 2).toFixed(1)}" y="${Cc.Y(k, S.v[i])}" width="${+w.toFixed(1)}" height="${+(Cc.Y(k, 0) - Cc.Y(k, S.v[i])).toFixed(1)}" fill="${col}"/>`;
  }
  return `<g class="cvol ${o.cls || ''}">${s}</g>`;
}
// etiqueta de precio sobre la escala derecha (como las líneas de órdenes de la plataforma)
const tag = (Cc, v, col, o = {}) => `<g class="ptag ${o.cls || ''}"><rect x="${Cc.W - Cc.P.r + 2}" y="${Cc.Y(o.pane || 'p', v) - 15}" width="${Cc.P.r - 4}" height="30" rx="4" fill="${col}"/><text x="${Cc.W - Cc.P.r / 2}" y="${Cc.Y(o.pane || 'p', v) + 6}" text-anchor="middle" fill="#fff">${o.txt ?? f2(v)}</text></g>`;
// aparecer creciendo (oculto desde el principio aunque se salte directo a una parada anterior)
function grow(ctx, els, t, o = {}) {
  if (!els.length) return t;
  const st = o.st ?? Math.min(0.05, (o.d ?? 1.6) / els.length);
  ctx.gsap.set(els, { autoAlpha: 0 });
  ctx.M.fromTo(els, { autoAlpha: 0, scaleY: o.flat ? 1 : 0.15, transformOrigin: o.origin || '50% 50%', transformBox: 'fill-box' }, { autoAlpha: 1, scaleY: 1, duration: 0.35, ease: 'out', stagger: st, immediateRender: false }, t);
  return t + els.length * st + 0.35;
}
// muchos elementos con escalonado de gsap (ctx.show sólo sirve para pocos)
function pop(ctx, els, t, o = {}) {
  ctx.gsap.set(els, { autoAlpha: 0 });
  ctx.M.fromTo(els, { autoAlpha: 0, scale: o.s ?? 0.5, y: o.y ?? 0 }, { autoAlpha: 1, scale: 1, y: 0, duration: o.d ?? 0.4, ease: 'back.out(1.8)', stagger: { amount: o.amount ?? 0.8, grid: o.grid, from: o.from ?? 0 }, immediateRender: false }, t);
  return t + (o.amount ?? 0.8) + (o.d ?? 0.4);
}
// herramienta «posición larga» de la plataforma: zona verde (entrada → objetivo), roja (stop → entrada) y sus etiquetas
function longPos(Cc, i0, i1, e, s, tg, o = {}) {
  const x0 = +(Cc.X(i0) - Cc.bw / 2).toFixed(1), x1 = +(Cc.X(i1) + Cc.bw / 2).toFixed(1), w = +(x1 - x0).toFixed(1), Y = (v) => Cc.Y('p', v), sh = o.shares ?? 250;
  const rr = (tg - e) / (e - s), lw = o.lw ?? 440;
  const lab = (y, cls, txt) => `<g class="lpl ${cls}"><rect x="${+(x0 + w / 2 - lw / 2).toFixed(1)}" y="${+(y - 17).toFixed(1)}" width="${lw}" height="34" rx="6"/><text x="${+(x0 + w / 2).toFixed(1)}" y="${+(y + 6).toFixed(1)}" text-anchor="middle">${txt}</text></g>`;
  return `<g class="lpos ${o.cls || ''}"><rect class="lpg" x="${x0}" y="${Y(tg)}" width="${w}" height="${+(Y(e) - Y(tg)).toFixed(1)}"/><rect class="lpr" x="${x0}" y="${Y(e)}" width="${w}" height="${+(Y(s) - Y(e)).toFixed(1)}"/><line class="lpe" x1="${x0}" x2="${x1}" y1="${Y(e)}" y2="${Y(e)}"/>
    ${lab(Y(tg) - 24, 'g', `Objetivo: ${f2(tg - e)} (${f2((100 * (tg - e)) / e)} %) · Monto: ${money(sh * (tg - e))}`)}
    ${lab(Y(e), 'n', `Relación riesgo/beneficio: ${Number.isInteger(rr) ? rr : nf(rr, 1)}`)}
    ${lab(Y(s) + 24, 'r', `Stop: ${f2(e - s)} (${f2((100 * (e - s)) / e)} %) · Monto: ${money(sh * (e - s))}`)}</g>`;
}

// ======================= Capítulo 5 · El último paso =======================
const s37 = {
  build(ctx, t) {
    const r = chapterCover(ctx, t, { id: 's37', n: 5, title: 'El último paso', sub: 'Todo lo anterior sirve para una decisión concreta: a qué precio comprar, cuánto arriesgar y cómo ejecutar la orden en la plataforma de tu casa de bolsa, la del Módulo 2.', pal: 'mint', sets: ['desk'], camFrom: DK_CAM.coverIn, chips: ['Orden limitada', 'Caso Trigal', 'Riesgo/beneficio', 'Regla del 1 %', 'Stop loss'] });
    cam(ctx, 'desk', r.t0 + 0.3, DK_CAM.cover, 3.6, 'inout');
    setS(ctx, 'desk', r.t0 + 1.2, { focus: 3 }, 0.5);
    t = ctx.stop(Math.max(r.ready, r.t0 + 4.1));
    lbOff(ctx, t); setS(ctx, 'desk', t, { focus: 0 }, 0.4);
    return t + 0.8;
  },
};

// ---------- s38 · Orden a mercado contra orden limitada ----------
const ASK = [[101.0, 400], [100.5, 200], [100.2, 250], [100.0, 300]], BID = [[99.8, 500], [99.6, 800], [99.4, 1100]], QMX = 1100;
const MKT = [[100.0, 300], [100.2, 250], [100.5, 200], [101.0, 150]], MKT_COST = MKT.reduce((s, [p, q]) => s + p * q, 0); // 90,300
function bookHTML(cls, eat) {
  const row = ([p, q], side, extra = '') => `<div class="obr ${side} ${extra}" data-p="${p.toFixed(2)}"><b class="op">${f2(p)}</b><span class="oq"><i style="width:${((100 * q) / QMX).toFixed(1)}%"></i>${side === 'a' ? `<em class="eat" style="width:${((100 * (eat[p.toFixed(2)] || 0)) / QMX).toFixed(1)}%"></em>` : ''}</span><b class="on">${fmt(q)}</b>${extra === 'mine' ? '<small class="me">tu orden</small>' : ''}</div>`;
  return `<div class="obk card glass ${cls}"><h5>${icon('grid', 22, 2)} Libro de órdenes · TRIGAL</h5><div class="obh"><span>Precio</span><span>Acciones disponibles</span></div>
    <div class="obs a">Venden (ofertas) <small>la más barata, abajo</small></div>${ASK.map((r) => row(r, 'a')).join('')}
    <div class="obm"><span>último precio</span><b>100.00</b></div><div class="obs b">Compran (posturas)</div>${cls.includes('b2') ? row([100.0, 600], 'b', 'mine') : ''}${BID.map((r) => row(r, 'b')).join('')}</div>`;
}
const s38 = {
  build(ctx, t) {
    const tk1 = `<div class="otk card glass t1"><div class="oth"><span class="opill mk">A mercado</span><b>Comprar 900 acciones</b><small>al mejor precio disponible, ya</small></div>${MKT.map(([p, q]) => `<div class="ofl"><span>${fmt(q)} × $${f2(p)}</span><b>$${fmt(p * q)}</b></div>`).join('')}<div class="oft"><span>900 acciones</span><b>$${fmt(MKT_COST)}</b></div></div>`;
    const tk2 = `<div class="otk card glass t2"><div class="oth"><span class="opill lm">Limitada</span><b>Comprar 900 · límite $100.00</b><small>sólo a $100.00 o a un precio mejor</small></div><div class="ofl ok"><span>300 × $100.00</span><b>ejecutadas</b></div><div class="ofl wait"><span>600 × $100.00</span><b>esperando su precio</b></div><div class="oft"><span>Si el precio nunca llega</span><b>no se ejecuta</b></div></div>`;
    const f38 = fx({ cls: 'fx38', k: 'El precio promedio que pagaste', rows: ['Promedio = ' + frac('Σ (lote × precio)', 'total de acciones'), { html: '(300×100 + 250×100.20 + 200×100.50 + 150×101) ÷ 900', cls: 'sm' }, '= 90,300 ÷ 900 = <b class="hot">$100.33</b>', 'Deslizamiento: +0.33 por acción = <b class="hot">+$300</b>'], note: 'En pantalla veías $100.00: pasa más con alta volatilidad.', style: 'left:900px;top:598px;width:700px' });
    const html = bookHTML('b1', Object.fromEntries(MKT.map(([p, q]) => [p.toFixed(2), q]))) + tk1 + f38 + bookHTML('b2', { '100.00': 300 }) + tk2 +
      tileHTML('basket', 'Como con el vendedor de mangos', '«Te compro el kilo, pero sólo si me lo dejas en <b>25 pesos o menos</b>.» En cualquier casa de bolsa: cambia el botón, no el principio.', { cls: 't38', cc: '#20A070', style: 'left:900px;top:600px;width:700px' });
    const { el, tt, q, qa } = open(ctx, t, { id: 's38', title: 'Orden a mercado contra orden limitada', kick: 'Cómo se ejecuta una compra', pal: 'mint', sets: [], html });
    const b1 = q('.obk.b1'), k1 = q('.otk.t1'), fa = q('.fx38'), b2 = q('.obk.b2'), k2 = q('.otk.t2');
    ctx.M.set(qa('.eat'), { scaleX: 0, transformOrigin: '0% 50%' }, t);
    ctx.show(b1, t + 0.8, { y: 30 });
    ctx.show(k1, t + 1.6, { y: 30 });
    const fl = [...k1.querySelectorAll('.ofl')];
    MKT.forEach(([p, qn], i) => {
      const t2 = t + 2.5 + i * 0.6, r = b1.querySelector(`.obr.a[data-p="${p.toFixed(2)}"]`), q0 = ASK.find((x) => x[0] === p)[1];
      ctx.M.fromTo(r.querySelector('.eat'), { scaleX: 0 }, { scaleX: 1, duration: 0.5, ease: 'inout', immediateRender: false }, t2);
      ctx.count(r.querySelector('.on'), t2, q0, q0 - qn, 0.5);
      ctx.M.fromTo(r, { backgroundColor: 'rgba(242,54,69,0)' }, { backgroundColor: 'rgba(242,54,69,.16)', duration: 0.3, yoyo: true, repeat: 1, ease: 'inout', immediateRender: false }, t2);
      ctx.show(fl[i], t2 + 0.1, { x: 20, y: 0, d: 0.4 });
      ctx.sfx(t2, 'tick');
    });
    ctx.show(k1.querySelector('.oft'), t + 5.0, { y: 10, d: 0.4 });
    ctx.valu.act(t + 3.2, 'point', 1.2);
    t = ctx.stop(Math.max(tt, t + 5.8));
    showFx(ctx, fa, t + 0.2, 1);
    showRow(ctx, fa, 1, t + 1.0); showRow(ctx, fa, 2, t + 1.7, { hl: 1 }); showRow(ctx, fa, 3, t + 2.4, { hl: 1 }); showNote(ctx, fa, t + 3.1);
    ctx.sfx(t + 2.4, 'clink');
    ctx.valu.act(t + 1.8, 'think', 1.2);
    t = ctx.stop(t + 4.0);
    ctx.hide([b1, k1, fa], t, 0.4);
    ctx.show(b2, t + 0.4, { y: 0, d: 0.5 });
    ctx.show(k2, t + 0.7, { y: 30 });
    const r0 = b2.querySelector('.obr.a[data-p="100.00"]'), kr = [...k2.querySelectorAll('.ofl')];
    ctx.M.fromTo(r0.querySelector('.eat'), { scaleX: 0 }, { scaleX: 1, duration: 0.5, ease: 'inout', immediateRender: false }, t + 1.5);
    ctx.count(r0.querySelector('.on'), t + 1.5, 300, 0, 0.5);
    ctx.show(kr[0], t + 1.6, { x: 20, y: 0, d: 0.4 }); ctx.sfx(t + 1.5, 'tick');
    ctx.show(b2.querySelector('.mine'), t + 2.2, { x: -24, y: 0, d: 0.5 }); ctx.show(kr[1], t + 2.3, { x: 20, y: 0, d: 0.4 }); ctx.sfx(t + 2.2, 'pop');
    ctx.show(k2.querySelector('.oft'), t + 2.8, { y: 10, d: 0.4 });
    ctx.show(q('.t38'), t + 3.2, { y: 30 });
    ctx.valu.act(t + 3.4, 'nod', 1.0);
    return ctx.stop(t + 4.6);
  },
};

// ---------- s39 · Caso aplicado: seis señales ----------
const SIG = [['zigzag', 'Tendencia'], ['rails', 'Soporte 100'], ['spark', 'RSI 34'], ['candle', 'Martillo'], ['chart', 'MACD se agota'], ['coins', 'Volumen × 2.3']];
const s39 = {
  build(ctx, t) {
    const a = 262, b = 420, k = HAM, V = TRIGAL.v;
    const [lo, hi] = range(a, b, [TRIGAL.l, TRIGAL.h], 0.03, 95.2, 114.6);
    const [mlo, mhi] = range(a, b, [MC.line, MC.signal, MC.hist], 0.12), vmx = Math.max(...V.slice(a, b)) * 1.15;
    const panes = [{ k: 'p', h: 0.52, lo, hi, dec: 0 }, { k: 'v', h: 0.14, lo: 0, hi: vmx }, { k: 'r', h: 0.17, lo: 5, hi: 95 }, { k: 'm', h: 0.17, lo: mlo, hi: mhi, dec: 1 }];
    const spec = { w: 1100, h: 588, a, b, panes, gap: 10, pad: { r: 80, b: 30, t: 12 } }, Z = makeChart(spec).panes;
    const avg = V.slice(378, 388).reduce((s, x) => s + x, 0) / 10;
    const pre = (arr) => cut(arr, a, k), aft = (arr) => cut(arr, k, b - 1);
    const pf = pfBox({ x: 96, y: 262, w: 1150, h: 640, theme: pfTheme('s39'), a, b, panes, gap: 10, pad: spec.pad, legend: ohlcLeg(TRIGAL, k),
      legends: [[36, indLeg('EMA 50', [[f2(E50[k]), '#E08E0B']]) + indLeg('EMA 200', [[f2(E200[k]), TV.blue]])], [Z.v.y0 + 2, indLeg('Volumen', [[fmt(V[k]), '#E08E0B']])], [Z.r.y0 + 2, indLeg('RSI 14', [[f2(R[k]), TV.purple]])], [Z.m.y0 + 2, indLeg('MACD 12 26 9', [[f2(MC.line[k]), TV.blue], [f2(MC.signal[k]), TV.orange], [f2(MC.hist[k]), '#E57373']])]],
      build: (Cc) => {
        const X = Cc.X, Y = Cc.Y, bw = Cc.bw, rx = X(FILL) + 6;
        return Cc.grid('p') + Cc.grid('r', { ticks: [30, 50, 70], dec: 0 }) + Cc.grid('m', { n: 3, dec: 1 }) + Cc.dates(21) + Cc.sep() +
          `<g class="g1">${Cc.band(pre(E50), pre(E200), { fill: 'rgba(247,162,27,.12)' })}${Cc.line(pre(E200), { col: TV.blue, w: 3, cls: 'e200' })}${Cc.line(pre(E50), { col: '#F7A21B', w: 3, cls: 'e50' })}</g>` +
          `<g class="g2a">${Cc.zone(100, 102.4, { x0: 263, x1: 289, fill: 'rgba(242,54,69,.12)' })}<text class="lab" x="${X(263)}" y="${Y('p', 103.1)}" fill="#C62F3B">techo antiguo</text></g>` +
          `<g class="g2b">${Cc.hline(100, { col: TV.up, w: 3, dash: '10 7', x0: 289, x1: k + 1, cls: 'sup' })}</g>` +
          `<g class="g2c">${Cc.dot(331, TRIGAL.l[331], { col: TV.up, label: '1.º rebote · ' + dd(331), dx: 0, dy: 36, anchor: 'middle' })}</g>` +
          `<g class="g2d">${Cc.dot(363, TRIGAL.l[363], { col: TV.up, label: '2.º · ' + dd(363), dx: 0, dy: 36, anchor: 'middle' })}</g>` +
          `<g class="g3">${Cc.zone(30, 70, { pane: 'r', fill: 'rgba(126,87,194,.08)' })}${Cc.hline(70, { pane: 'r', dash: '5 6', w: 1.5 })}${Cc.hline(30, { pane: 'r', dash: '5 6', w: 1.5 })}${Cc.line(pre(R), { pane: 'r', col: TV.purple, w: 2.5 })}</g>` +
          `<g class="g3b">${Cc.dot(k, R[k], { pane: 'r', col: TV.purple, r: 7, label: '33.9', dx: 14, dy: 8 })}</g>` +
          `<g class="g4"><circle cx="${X(k)}" cy="${Y('p', (TRIGAL.h[k] + TRIGAL.l[k]) / 2)}" r="${Math.max(18, bw * 2.4)}" fill="none" stroke="#F7A21B" stroke-width="3.5"/><text class="lab ann" x="${rx + 20}" y="${Y('p', 98.6)}" fill="#B06D00">martillo</text></g>` +
          `<g class="g5">${Cc.hist(pre(MC.hist), { pane: 'm', col: hcol(MC.hist) })}${Cc.line(pre(MC.line), { pane: 'm', col: TV.blue, w: 2 })}${Cc.line(pre(MC.signal), { pane: 'm', col: TV.orange, w: 2 })}</g>` +
          `<g class="g5b"><rect x="${X(384) - bw}" y="${Z.m.y0 + 2}" width="${X(k) - X(384) + 2 * bw}" height="${Z.m.y1 - Z.m.y0 - 4}" rx="6" fill="none" stroke="#F7A21B" stroke-width="2.5"/><text class="lab ann" x="${rx + 8}" y="${Y('m', 0) + 30}" fill="#B06D00">se encoge</text></g>` +
          `<g class="g6">${volBars(Cc, TRIGAL, a, k, { hot: (i) => i === k })}<line x1="${X(378) - bw / 2}" x2="${X(387) + bw / 2}" y1="${Y('v', avg)}" y2="${Y('v', avg)}" stroke="#3D5466" stroke-width="2" stroke-dasharray="5 4"/><text class="lab ann" x="${rx + 8}" y="${Y('v', V[k]) + 18}" fill="#B06D00">× 2.3</text></g>` +
          Cc.candles(TRIGAL, { i1: FILL, cls: 'pre' }) +
          `<g class="g7a">${Cc.hline(112, { col: TV.up, w: 2, x0: k })}${Cc.hline(100, { col: TV.blue, w: 2.5, x0: k })}${Cc.hline(96, { col: TV.dn, w: 2, x0: k })}${tag(Cc, 112, TV.up)}${tag(Cc, 100, TV.blue)}${tag(Cc, 96, TV.dn)}</g>` +
          `<g class="g7l">${Cc.line(aft(E200), { col: TV.blue, w: 3 })}${Cc.line(aft(E50), { col: '#F7A21B', w: 3 })}${Cc.line(aft(R), { pane: 'r', col: TV.purple, w: 2.5 })}${Cc.line(aft(MC.line), { pane: 'm', col: TV.blue, w: 2 })}${Cc.line(aft(MC.signal), { pane: 'm', col: TV.orange, w: 2 })}</g>` +
          `<g class="g7h">${Cc.hist(cut(MC.hist, FILL, b - 1), { pane: 'm', col: hcol(MC.hist) })}</g>${volBars(Cc, TRIGAL, FILL, b - 1, { cls: 'g7v' })}` +
          Cc.candles(TRIGAL, { i0: FILL, cls: 'aft' }) +
          `<g class="g7d">${Cc.dot(FILL, 100, { col: TV.blue, r: 8, label: 'se ejecuta · ' + dd(FILL), dx: 16, dy: 36, anchor: 'start', tc: '#1E4FD8' })}</g>` +
          `<g class="g7e">${Cc.dot(408, 112, { col: TV.up, r: 8, label: 'llega a 112 · ' + dd(408), dx: -14, dy: -22, anchor: 'end', tc: '#067a66' })}</g>`;
      } });
    // tarjetas de detalle (la matemática de cada señal)
    const DX = 'left:1290px;top:270px;width:540px';
    const hamSVG = (() => {
      const W = 500, H = 300, lo2 = 97.2, hi2 = 101.4, Y = (p) => +(16 + ((hi2 - p) / (hi2 - lo2)) * (H - 32)).toFixed(1), x = 150, bw = 62;
      const o = TRIGAL.o[k], h = TRIGAL.h[k], l = TRIGAL.l[k], c = C[k];
      const br = (x2, y0, y1, label, cls) => `<g class="hb4 ${cls}"><path d="M${x2} ${Y(y0)} h10 V${Y(y1)} h-10"/><text x="${x2 + 22}" y="${(Y(y0) + Y(y1)) / 2 + 7}">${label}</text></g>`;
      return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><line x1="20" x2="${W - 20}" y1="${Y(100)}" y2="${Y(100)}" stroke="${TV.up}" stroke-width="2.5" stroke-dasharray="9 7"/><text class="s4" x="24" y="${Y(100) - 10}">soporte 100</text>
        <line x1="${x}" x2="${x}" y1="${Y(h)}" y2="${Y(l)}" stroke="${TV.up}" stroke-width="6" stroke-linecap="round"/><rect x="${x - bw / 2}" y="${Y(c)}" width="${bw}" height="${Y(o) - Y(c)}" rx="4" fill="${TV.up}"/>
        ${br(x + bw / 2 + 14, c, o, `cuerpo ${f2(c - o)}`, 'b')}${br(x + bw / 2 + 14, o, l, `sombra inferior ${f2(o - l)}`, 'l')}
        <text class="s4 v" x="${x - bw / 2 - 16}" y="${Y(h) + 6}" text-anchor="end">Máx ${f2(h)}</text><text class="s4 v" x="${x - bw / 2 - 16}" y="${Y(l) + 6}" text-anchor="end">Mín ${f2(l)}</text></svg>`;
    })();
    const histSVG = (() => {
      const W = 500, H = 230, ids = [383, 384, 385, 386, 387, 388], mn = -1.25, Y = (v) => +(30 + (v / mn) * (H - 80)).toFixed(1);
      return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><line x1="20" x2="${W - 20}" y1="30" y2="30" stroke="#787B86" stroke-width="2"/><text class="s4" x="${W - 22}" y="22" text-anchor="end">0</text>${ids.map((i, n) => { const v = MC.hist[i], x = 50 + n * 78; return `<rect x="${x}" y="30" width="52" height="${Y(v) - 30}" rx="4" fill="${hcol(MC.hist)(v, 0, i)}" ${i === k ? 'stroke="#B06D00" stroke-width="3"' : ''}/><text class="s4 v" x="${x + 26}" y="${Y(v) + 26}" text-anchor="middle">${nf(v, 2)}</text>`; }).join('')}</svg>`;
    })();
    const volSVG = (() => {
      const W = 500, H = 230, ids = Array.from({ length: 11 }, (_, n) => 378 + n), mx = 270000, Y = (v) => +(H - 34 - (v / mx) * (H - 60)).toFixed(1);
      return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">${ids.map((i, n) => { const x = 22 + n * 42; return `<rect x="${x}" y="${Y(V[i])}" width="30" height="${H - 34 - Y(V[i])}" rx="3" fill="${i === k ? '#F7A21B' : C[i] >= TRIGAL.o[i] ? 'rgba(8,153,129,.55)' : 'rgba(242,54,69,.55)'}"/>`; }).join('')}
        <line x1="16" x2="${22 + 10 * 42 - 8}" y1="${Y(avg)}" y2="${Y(avg)}" stroke="#3D5466" stroke-width="2.5" stroke-dasharray="6 5"/><text class="s4" x="20" y="${Y(avg) - 10}">promedio de 10 días · ${fmt(avg)}</text><text class="s4 v" x="${22 + 10 * 42 + 15}" y="${Y(V[k]) - 10}" text-anchor="middle">${fmt(V[k])}</text>
        <text class="s4" x="${22 + 10 * 42 + 15}" y="${H - 8}" text-anchor="middle">30 jun</text><text class="s4" x="37" y="${H - 8}" text-anchor="middle">16 jun</text></svg>`;
    })();
    const rsiBar = `<div class="rs39"><div class="rb"><i class="z1"></i><i class="z2"></i><i class="z3"></i><b class="mk" style="left:${R[k].toFixed(1)}%"><em>${nf(R[k], 1)}</em></b></div><div class="rt"><span style="left:0">0</span><span style="left:30%">30</span><span style="left:70%">70</span><span style="left:100%">100</span></div></div>`;
    const cards = fx({ cls: 'd39 dz1', k: '1 · La tendencia', rows: [`EMA 50 = <b class="c50">${f2(E50[k])}</b>`, `EMA 200 = <b class="c200">${f2(E200[k])}</b>`, `EMA 50 &gt; EMA 200 desde el <b>30 oct 2025</b>`], note: 'Tendencia de mediano plazo alcista: buscamos comprar, no vender.', style: DX }) +
      fx({ cls: 'd39 dz2', k: '2 · El soporte', rows: ['Dic – feb: era el <b>techo</b> (máximos de 100 a 102)', `${dd(331)}: mínimo <b>${f2(TRIGAL.l[331])}</b> → rebota`, `${dd(363)}: mínimo <b>${f2(TRIGAL.l[363])}</b> → rebota`], note: 'El techo roto ahora funciona como piso: cambio de polaridad.', style: DX }) +
      fx({ cls: 'd39 dz3', k: '3 · El RSI', rows: [{ html: rsiBar, cls: 'rsr' }, `RSI = ${nf(R[k], 1)} ≈ <b class="hot">34</b>: cerca de la sobreventa`, 'Sin divergencia bajista'], note: 'Ya bajó bastante y rápido: el rebote es probable, no seguro.', style: DX }) +
      `<div class="d39 dz4 card glass" style="${DX}"><div class="fxk">4 · El martillo · ${dd(k)}</div>${hamSVG}<div class="r4">sombra inferior = <b>${nf((TRIGAL.o[k] - TRIGAL.l[k]) / (C[k] - TRIGAL.o[k]), 0)} ×</b> el cuerpo <span>(la regla pide ≥ 2)</span></div></div>` +
      `<div class="d39 dz5 card glass" style="${DX}"><div class="fxk">5 · El histograma del MACD</div>${histSVG}<div class="r4">${nf(MC.hist[387], 2)} → ${nf(MC.hist[k], 2)}: la barra <b>deja de crecer</b></div><p class="fxn">En la plataforma la barra se aclara: el impulso bajista se agota.</p></div>` +
      `<div class="d39 dz6 card glass" style="${DX}"><div class="fxk">6 · El volumen</div>${volSVG}<div class="r4">${fmt(V[k])} ÷ ${fmt(avg)} = <b>× ${nf(V[k] / avg, 1)}</b></div><p class="fxn">Más del doble de lo normal: muchos participantes respaldan el rebote.</p></div>` +
      ccard({ cls: 'd39 dz7', ic: 'tag', h: 'Las seis juntas → la orden', kv: [['Orden limitada', 'comprar en <b>$100.00</b>'], ['Stop loss', `<b>$96.00</b> · bajo el mínimo del martillo (${f2(TRIGAL.l[k])})`], ['Objetivo', '<b>$112</b> · la resistencia'], ['Se ejecutó', `${dd(FILL)} · mínimo ${f2(TRIGAL.l[FILL])}`], ['Llegó a 112', `${dd(408)} · máximo ${f2(TRIGAL.h[408])}`]], style: DX });
    const chips = `<div class="sig6 card glass">${SIG.map(([ic, s], i) => `<span class="sg"><i class="n">${i + 1}</i>${icon(ic, 20, 2)}<span>${s}</span><b class="ck">${icon('check', 18, 3)}</b></span>`).join('')}</div>`;
    const { el, tt, q, qa } = open(ctx, t, { id: 's39', title: 'Caso aplicado: seis señales', kick: `Trigal · ${dd(k)} 2026 · velas diarias`, pal: 'mint', sets: [], html: pf.html + cards + chips });
    const p = q('.pf'), G = (s) => p.querySelector('.' + s), legs = [...p.querySelectorAll('.pf-leg2')], sg = qa('.sig6 .sg'), D = (n) => q('.d39.dz' + n);
    ctx.M.set(sg, { opacity: 0.4 }, t);
    const chipOn = (i, t2) => { ctx.M.to(sg[i], { opacity: 1, backgroundColor: 'rgba(32,160,112,.16)', duration: 0.4 }, t2); ctx.show(sg[i].querySelector('.ck'), t2 + 0.1, { y: 0, s: 0.3, d: 0.45, ease: 'back.out(2)' }); ctx.sfx(t2, 'pop'); };
    const fxCard = (n, t2) => { const c = D(n); showFx(ctx, c, t2, 3); showNote(ctx, c, t2 + 1.4); };
    const box = (n, t2) => { const c = D(n); ctx.show(c, t2, { y: 24, s: 0.98, d: 0.6 }); ctx.show([...c.querySelectorAll('.r4, .fxn')], t2 + 0.8, { y: 10, st: 0.25, d: 0.5 }); };
    // 1 · tendencia
    ctx.show(p, t + 0.8, { y: 30, s: 0.98 });
    ctx.show(q('.sig6'), t + 1.1, { y: 20 });
    let e = grow(ctx, [...p.querySelectorAll('.pre .cd')], t + 1.0, { d: 1.4 });
    ctx.show(G('g1'), e, { y: 0, d: 0.5 }); drawIn(ctx, G('g1'), e, { d: 1.2, st: 0.25 }); ctx.show(legs[0], e + 0.4, { y: 6 });
    fxCard(1, e + 0.5); chipOn(0, e + 1.5);
    t = ctx.stop(Math.max(tt, e + 2.6));
    // 2 · soporte
    ctx.hide(D(1), t, 0.4);
    ctx.show(G('g2a'), t + 0.3, { y: 0, d: 0.5 });
    const sl = G('g2b').querySelector('line');
    ctx.show(G('g2b'), t + 0.9, { y: 0, d: 0.2 });
    ctx.M.fromTo(sl, { attr: { x2: sl.getAttribute('x1') } }, { attr: { x2: sl.getAttribute('x2') }, duration: 0.8, ease: 'inout', immediateRender: false }, t + 0.9);
    ctx.show(G('g2c'), t + 1.7, { y: -10, d: 0.4 }); ctx.show(G('g2d'), t + 2.1, { y: -10, d: 0.4 }); ctx.sfx(t + 1.7, 'tick'); ctx.sfx(t + 2.1, 'tick');
    fxCard(2, t + 0.5); chipOn(1, t + 2.4);
    t = ctx.stop(t + 3.4);
    // 3 · RSI
    ctx.hide(D(2), t, 0.4);
    ctx.show(G('g3'), t + 0.3, { y: 0, d: 0.4 }); drawIn(ctx, G('g3'), t + 0.3, { d: 1.2 }); ctx.show(legs[2], t + 0.5, { y: 6 });
    ctx.show(G('g3b'), t + 1.5, { y: 0, s: 0.5, d: 0.4 });
    fxCard(3, t + 0.5); chipOn(2, t + 2.0);
    t = ctx.stop(t + 3.0);
    // 4 · martillo
    ctx.hide(D(3), t, 0.4);
    ctx.show(G('g4'), t + 0.3, { y: 0, s: 0.7, d: 0.5 });
    box(4, t + 0.5); chipOn(3, t + 1.8);
    ctx.valu.act(t + 1.2, 'point', 1.2);
    t = ctx.stop(t + 2.8);
    // 5 · MACD
    ctx.hide(D(4), t, 0.4);
    ctx.show(G('g5'), t + 0.3, { y: 0, d: 0.5 }); drawIn(ctx, G('g5'), t + 0.3, { d: 1.0, st: 0.15 }); ctx.show(legs[3], t + 0.5, { y: 6 });
    ctx.show(G('g5b'), t + 1.5, { y: 0, d: 0.4 });
    box(5, t + 0.5); chipOn(4, t + 2.0);
    t = ctx.stop(t + 3.0);
    // 6 · volumen
    ctx.hide(D(5), t, 0.4);
    ctx.show(G('g6'), t + 0.3, { y: 0, d: 0.5 }); ctx.show(legs[1], t + 0.5, { y: 6 });
    box(6, t + 0.5); chipOn(5, t + 1.8);
    ctx.valu.act(t + 2.0, 'cheer', 1.1);
    t = ctx.stop(t + 3.0);
    // 7 · la orden y lo que pasó después
    ctx.hide([D(6), ...p.querySelectorAll('.ann')], t, 0.4);
    showCard(ctx, D(7), t + 0.4);
    ctx.show(G('g7a'), t + 0.5, { x: 30, y: 0, d: 0.6 }); ctx.sfx(t + 0.5, 'click');
    const e7 = grow(ctx, [...p.querySelectorAll('.aft .cd')], t + 1.4, { d: 1.6 });
    grow(ctx, [...p.querySelectorAll('.g7v .vb')], t + 1.4, { d: 1.6, origin: '50% 100%' });
    grow(ctx, [...p.querySelectorAll('.g7h .hb')], t + 1.4, { d: 1.6, flat: 1 });
    drawIn(ctx, G('g7l'), t + 1.4, { d: 1.8, st: 0 });
    ctx.show(G('g7d'), t + 1.6, { y: 0, s: 0.5, d: 0.4 }); ctx.sfx(t + 1.6, 'pop');
    ctx.show(G('g7e'), e7, { y: 0, s: 0.5, d: 0.4 }); ctx.sfx(e7, 'chime');
    ctx.valu.act(e7 + 0.2, 'cheer', 1.1);
    return ctx.stop(e7 + 1.6);
  },
};

// ---------- s40 · La relación riesgo/beneficio ----------
const s40 = {
  build(ctx, t) {
    const W = 600, H = 560, Y = (p) => +(28 + ((114 - p) / 20) * (H - 56)).toFixed(1), xb = 270, bw = 64;
    const tick = [94, 96, 98, 100, 102, 104, 106, 108, 110, 112, 114].map((p) => `<line class="g" x1="70" x2="${W - 20}" y1="${Y(p)}" y2="${Y(p)}"/><text class="yt" x="60" y="${Y(p) + 7}">${p}</text>`).join('');
    const pt = (p, col, txt) => `<g class="pt"><rect x="78" y="${Y(p) - 17}" width="150" height="34" rx="8" fill="${col}"/><text x="153" y="${Y(p) + 7}">${txt}</text></g>`;
    const blocks = [0, 1, 2].map((n) => `<g class="bk"><rect x="${xb + bw + 34}" y="${Y(104 + 4 * n)}" width="${bw}" height="${Y(100 + 4 * n) - Y(104 + 4 * n) - 3}" rx="8"/><text x="${xb + bw * 1.5 + 34}" y="${(Y(104 + 4 * n) + Y(100 + 4 * n)) / 2 + 8}">4</text></g>`).join('');
    const ruler = `<div class="rr40 card glass"><svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">${tick}
      <g class="seg r"><rect x="${xb}" y="${Y(100)}" width="${bw}" height="${Y(96) - Y(100)}" rx="8"/><text x="${xb + bw + 16}" y="${(Y(96) + Y(100)) / 2 + 8}">arriesgas 4</text></g>
      <g class="seg g"><rect x="${xb}" y="${Y(112)}" width="${bw}" height="${Y(100) - Y(112)}" rx="8"/><text class="tg40" x="${xb + bw + 16}" y="${Y(112) + 30}">puedes ganar 12</text></g>
      ${pt(112, TV.up, 'objetivo 112')}${pt(100, TV.blue, 'entrada 100')}${pt(96, TV.dn, 'stop 96')}
      <g class="bks">${blocks}<text class="x340" x="${xb + bw * 2 + 50}" y="${Y(106) + 10}">12 = 3 × 4</text></g></svg></div>`;
    const kv40 = ccard({ cls: 'k40', ic: 'scale', h: 'Antes de cualquier orden', kv: [['Entrada', '$100'], ['Stop loss', '$96 → arriesgas <b>$4</b>'], ['Objetivo', '$112 → puedes ganar <b>$12</b>']], p: 'El objetivo es la siguiente resistencia; el stop, un poco debajo del soporte.', style: 'left:760px;top:300px;width:640px' });
    const f40 = fx({ cls: 'f40', k: 'La relación riesgo/beneficio', rows: ['Relación = ' + frac('objetivo − entrada', 'entrada − stop'), frac('112 − 100', '100 − 96') + ' = 12 ÷ 4 = <b class="hot">3</b>', 'Se escribe <b class="hot">1:3</b>'], note: 'Por cada peso que arriesgas, buscas ganar tres.', style: 'left:760px;top:300px;width:640px' });
    const a = 356, b = 420, k = HAM;
    const pf = pfBox({ x: 96, y: 262, w: 1150, h: 620, theme: pfTheme('s40'), a, b, panes: [{ k: 'p', h: 1, lo: 93.5, hi: 116, dec: 0 }], pad: { r: 80, b: 30, t: 14 }, legend: ohlcLeg(TRIGAL, k), tools: ['cursor', 'trend', 'fib', 'ruler', 'text'],
      build: (Cc) => Cc.grid('p') + Cc.dates(10) + longPos(Cc, FILL, b - 1, 100, 96, 112, { cls: 'lp40' }) + Cc.candles(TRIGAL, { i1: FILL, cls: 'pre' }) + Cc.candles(TRIGAL, { i0: FILL, cls: 'aft' }) + tag(Cc, 112, TV.up) + tag(Cc, 100, TV.blue) + tag(Cc, 96, TV.dn) +
        `<g class="hit">${Cc.dot(408, 112, { col: TV.up, r: 8, label: 'objetivo alcanzado', dx: 0, dy: -60, anchor: 'middle', tc: '#067a66' })}</g>` });
    const be = `<div class="be40 card glass"><div class="fxk">¿Cuántas veces hay que acertar?</div><div class="tk4"><span class="w">+12</span><span class="l">−4</span><span class="l">−4</span><span class="l">−4</span><b>= 0</b></div><div class="fq">${frac('1', '1 + 3')} = <b class="hot">25 %</b></div><p>Con 1:3 basta acertar una de cada cuatro para no perder (sin contar comisiones).</p></div>`;
    const feria = tileHTML('tag', 'Como en la feria', 'Jugar cuesta 4 y ganar paga 12. Por eso muchos profesionales no entran con menos de <b>1:2</b>.', { cls: 'fe40', cc: '#20A070', style: 'left:1290px;top:600px;width:540px' });
    const { el, tt, q, qa } = open(ctx, t, { id: 's40', title: 'La relación riesgo/beneficio', kick: stepper(0), pal: 'mint', sets: [], html: ruler + kv40 + f40 + pf.html + be + feria });
    const rr = q('.rr40'), sv = rr.querySelector('svg');
    ctx.show(rr, t + 0.8, { y: 30 });
    ctx.show([...sv.querySelectorAll('.pt')], t + 1.2, { x: -16, y: 0, st: 0.25, d: 0.5 });
    ctx.show(sv.querySelector('.seg.r'), t + 2.0, { y: 0, d: 0.5 }); ctx.sfx(t + 2.0, 'thump');
    ctx.show(sv.querySelector('.seg.g'), t + 2.6, { y: 0, d: 0.5 }); ctx.sfx(t + 2.6, 'pop');
    showCard(ctx, q('.k40'), t + 1.4);
    ctx.valu.act(t + 2.4, 'point', 1.2);
    t = ctx.stop(Math.max(tt, t + 3.8));
    stepOn(ctx, el, 1, t);
    ctx.hide(q('.k40'), t, 0.4);
    const fa = q('.f40');
    showFx(ctx, fa, t + 0.4, 1); showRow(ctx, fa, 1, t + 1.3, { hl: 1 }); showRow(ctx, fa, 2, t + 3.4, { hl: 1 }); showNote(ctx, fa, t + 3.9);
    ctx.hide(sv.querySelector('.tg40'), t + 1.3, 0.3);
    ctx.show(sv.querySelector('.bks'), t + 1.6, { y: 0, d: 0.3 });
    ctx.show([...sv.querySelectorAll('.bk')], t + 1.8, { y: 40, st: 0.35, d: 0.5 });
    ctx.show(sv.querySelector('.x340'), t + 3.0, { x: -10, y: 0, d: 0.5 }); ctx.sfx(t + 3.0, 'clink');
    ctx.valu.act(t + 3.4, 'nod', 1.0);
    t = ctx.stop(t + 4.8);
    stepOn(ctx, el, 2, t);
    ctx.hide([rr, fa], t, 0.4);
    const p = q('.pf');
    ctx.show(p, t + 0.5, { y: 30, s: 0.98 });
    const e = grow(ctx, [...p.querySelectorAll('.pre .cd')], t + 0.7, { d: 0.9 });
    ctx.show(p.querySelector('.lp40'), e, { x: 0, y: 0, s: 0.96, d: 0.6 }); ctx.sfx(e, 'whoosh');
    const e2 = grow(ctx, [...p.querySelectorAll('.aft .cd')], e + 1.0, { d: 1.4 });
    ctx.show(p.querySelector('.hit'), e2, { y: 0, s: 0.5, d: 0.4 }); ctx.sfx(e2, 'chime');
    const bb = q('.be40');
    ctx.show(bb, e + 0.6, { y: 24 });
    ctx.show([...bb.querySelectorAll('.tk4 > *')], e + 1.0, { y: 14, st: 0.2, d: 0.4 });
    ctx.show([...bb.querySelectorAll('.fq, p')], e + 2.2, { y: 10, st: 0.3, d: 0.5 });
    ctx.show(q('.fe40'), e2 + 0.3, { y: 24 });
    ctx.valu.act(e2 + 0.4, 'cheer', 1.0);
    return ctx.stop(e2 + 1.6);
  },
};

// ---------- s41 · La regla del 1 % al 2 % ----------
const s41 = {
  build(ctx, t) {
    const cells = Array.from({ length: 100 }, (_, i) => `<i data-i="${i}"></i>`).join('');
    const grid = `<div class="g41 card glass"><div class="fxk">Portafolio de $100,000 · cada cuadro = $1,000</div><div class="gc">${cells}</div>
      <div class="lg"><span class="lr"><i></i>lo que arriesgas: 1 % = $1,000</span><span class="lb"><i></i>lo que compras: 250 × $100 = $25,000 (25 %)</span></div></div>`;
    const f1 = fx({ cls: 'f41a', k: 'Paso 1 · Cuánto arriesgar', rows: ['Capital = $100,000', 'Riesgo máximo = capital × 1 %', '100,000 × 0.01 = <b class="hot">$1,000</b>'], note: 'Del 1 al 2 % por operación, por muy convencido que estés.', style: 'left:720px;top:290px;width:640px' });
    const f2b = fx({ cls: 'f41b', k: 'Paso 2 · Cuántas acciones', rows: ['Acciones = ' + frac('riesgo máximo', 'distancia al stop'), '1,000 ÷ (100 − 96) = <b class="hot">250 acciones</b>', 'Posición = 250 × $100 = $25,000 = <b>25 %</b>'], note: 'El 1 % es lo que arriesgas, no lo que compras. Si cae de 100 a 96, la posición pierde 4 % = $1,000.', style: 'left:720px;top:290px;width:640px' });
    const pts = Array.from({ length: 61 }, (_, L) => [L, (100 * L) / (100 - L)]);
    const curve = `<div class="rc41 card glass"><div class="fxk">Lo que hay que ganar para regresar</div>${lineChart({ w: 900, h: 520, x0: 0, x1: 60, y0: 0, y1: 160, pad: { l: 80, b: 60 }, cls: 'lc41',
      yt: [[0, '0 %'], [40, '40 %'], [80, '80 %'], [120, '120 %'], [160, '160 %']], xt: [[0, '0 %'], [10, '−10 %'], [20, '−20 %'], [30, '−30 %'], [40, '−40 %'], [50, '−50 %'], [60, '−60 %']],
      series: [{ pts: [[0, 0], [60, 60]], col: '#9AA5B1', w: 3, dash: '8 8' }, { pts, col: TV.dn, w: 6 }],
      dots: [{ x: 10, y: 11.1, col: '#E08E0B', label: '−10 % → +11.1 %', dx: -24, dy: -46, anchor: 'middle' }, { x: 25, y: 33.3, col: '#E08E0B', label: '−25 % → +33.3 %', dx: -16, dy: -30, anchor: 'end' }, { x: 50, y: 100, col: TV.dn, label: '−50 % → +100 %', dx: -18, dy: -20, anchor: 'end' }],
      extra: ({ X, Y }) => `<text class="ttl" x="${X(60)}" y="${Y(0) + 54}" text-anchor="end">pérdida</text><text class="ttl" x="${X(0) - 8}" y="${Y(160) - 14}">ganancia necesaria</text><text class="sym" x="${X(58)}" y="${Y(58) + 34}" text-anchor="end">si fuera simétrico</text>` })}</div>`;
    const f3 = fx({ cls: 'f41c', k: 'La razón matemática', rows: ['Ganancia necesaria = ' + frac('pérdida', '1 − pérdida'), '0.10 ÷ 0.90 = <b class="hot">11.1 %</b>', '0.50 ÷ 0.50 = <b class="hot">100 %</b>'], note: 'Las pérdidas grandes cuestan desproporcionadamente más: limitar el riesgo por operación es lo que más protege tu capital.', style: 'left:1100px;top:290px;width:600px' });
    const { el, tt, q, qa } = open(ctx, t, { id: 's41', title: 'La regla del 1 % al 2 %', kick: 'Gestión de capital', pal: 'mint', sets: [], html: grid + f1 + f2b + curve + f3 });
    const g = q('.g41'), cs = [...g.querySelectorAll('.gc i')], fa = q('.f41a'), fb = q('.f41b');
    ctx.show(g, t + 0.8, { y: 30 });
    pop(ctx, cs, t + 1.0, { grid: [10, 10], from: 0, amount: 0.9 });
    ctx.M.to(cs[0], { backgroundColor: TV.dn, duration: 0.4 }, t + 2.6); ctx.M.fromTo(cs[0], { scale: 1 }, { scale: 1.35, duration: 0.3, yoyo: true, repeat: 1, ease: 'inout', immediateRender: false }, t + 2.6);
    ctx.show(g.querySelector('.lr'), t + 2.8, { x: -14, y: 0, d: 0.4 }); ctx.sfx(t + 2.6, 'pop');
    showFx(ctx, fa, t + 1.2, 3); showNote(ctx, fa, t + 2.6);
    ctx.valu.act(t + 2.4, 'point', 1.2);
    t = ctx.stop(Math.max(tt, t + 3.8));
    ctx.hide(fa, t, 0.4);
    showFx(ctx, fb, t + 0.4, 1); showRow(ctx, fb, 1, t + 1.2, { hl: 1 }); showRow(ctx, fb, 2, t + 2.2, { hl: 1 }); showNote(ctx, fb, t + 3.0);
    ctx.M.to(cs.slice(1, 25), { backgroundColor: '#2962FF', duration: 0.3, stagger: 0.04 }, t + 2.2);
    ctx.show(g.querySelector('.lb'), t + 2.6, { x: -14, y: 0, d: 0.4 }); ctx.sfx(t + 2.2, 'tick');
    ctx.valu.act(t + 3.0, 'think', 1.2);
    t = ctx.stop(t + 4.2);
    ctx.hide([g, fb], t, 0.4);
    const rc = q('.rc41');
    ctx.show(rc, t + 0.4, { y: 30 });
    drawIn(ctx, rc.querySelector('svg.lc'), t + 0.8, { d: 1.6, st: 0.4 });
    ctx.show([...rc.querySelectorAll('.dot')], t + 2.4, { y: 10, st: 0.4, d: 0.5 });
    ctx.show([...rc.querySelectorAll('.ttl, .sym')], t + 1.0, { y: 0, st: 0.2, d: 0.5 });
    const fc = q('.f41c');
    showFx(ctx, fc, t + 0.8, 1); showRow(ctx, fc, 1, t + 2.4, { hl: 1 }); showRow(ctx, fc, 2, t + 3.2, { hl: 1 }); showNote(ctx, fc, t + 3.8);
    ctx.sfx(t + 3.2, 'alarm');
    ctx.valu.act(t + 3.4, 'nod', 1.0);
    return ctx.stop(t + 4.8);
  },
};

// ---------- s42 · Simulador de riesgo y tamaño de posición ----------
const PMIN = -20, PMAX = 30, RY = (pc) => +(26 + ((PMAX - Math.max(PMIN, Math.min(PMAX, pc))) / (PMAX - PMIN)) * 470).toFixed(1);
const SIM42 = {
  state0: { cap: 50000, pct: 2, entry: 50, stop: 45, target: 60 },
  controls: [
    { k: 'cap', label: 'Capital', min: 10000, max: 500000, step: 5000, fmt: (v) => money(v), minL: '$10 mil', maxL: '$500 mil' },
    { k: 'pct', label: 'Riesgo por operación', min: 0.5, max: 3, step: 0.1, dec: 1, unit: ' %' },
    { k: 'entry', label: 'Entrada', min: 50, max: 150, step: 0.5, fmt: (v) => '$' + f2(v) },
    { k: 'stop', label: 'Stop loss', min: 40, max: 148, step: 0.5, fmt: (v) => '$' + f2(v) },
    { k: 'target', label: 'Objetivo', min: 52, max: 200, step: 0.5, fmt: (v) => '$' + f2(v) },
  ],
  buttons: [{ label: 'Caso del documento', st: { cap: 100000, pct: 1, entry: 100, stop: 96, target: 112 } }, { label: 'Stop lejano (92)', st: { stop: 92 } }, { label: 'Riesgo 2 %', st: { pct: 2 } }],
  steps: [null, { cap: 100000, pct: 1, entry: 100, stop: 96, target: 112 }, { stop: 92 }],
  ctrlNote: 'Acciones enteras, sin comisiones. Riesgo por acción = entrada − stop.',
  custom: `<div class="s42 card glass"><div class="lp42"><h5>${icon('chart', 22, 2)} La posición en la plataforma</h5><svg class="lpsv" viewBox="0 0 560 520" width="500" height="464">
      ${[-20, -10, 0, 10, 20, 30].map((pc) => `<line class="g" x1="96" x2="540" y1="${RY(pc)}" y2="${RY(pc)}"/><text class="yt" data-pc="${pc}" x="86" y="${RY(pc) + 7}">—</text>`).join('')}
      <rect class="zg" x="150" width="330" rx="6"/><rect class="zr" x="150" width="330" rx="6"/><line class="ze" x1="150" x2="480"/>
      <g class="lt g"><rect x="160" width="310" height="34" rx="6"/><text x="315" text-anchor="middle"></text></g><g class="lt n"><rect x="160" width="310" height="34" rx="6"/><text x="315" text-anchor="middle"></text></g><g class="lt r"><rect x="160" width="310" height="34" rx="6"/><text x="315" text-anchor="middle"></text></g></svg></div>
    <div class="gp42"><h5>${icon('grid', 22, 2)} Tu capital <small>cada cuadro = 1 %</small></h5><div class="gc">${Array.from({ length: 100 }, () => '<i></i>').join('')}</div><div class="lg"><span class="lr"><i></i>arriesgas</span><span class="lb"><i></i>compras</span></div><p class="w42"></p></div></div>
    <div class="s42r card glass"><span>Relación</span><b class="o-rr"></b><span>Acciones</span><b class="o-sh"></b><dl><dt>Monto</dt><dd class="o-pos"></dd><dt>Pérdida máxima</dt><dd class="o-loss"></dd><dt>Ganancia al objetivo</dt><dd class="o-gain"></dd><dt>Aciertos mínimos</dt><dd class="o-be"></dd></dl></div>`,
  compute(st) {
    const v = risk({ cap: st.cap, pct: st.pct, entry: st.entry, stop: st.stop, target: st.target });
    return { ...v, ok: st.stop < st.entry && st.target > st.entry, st: { ...st } };
  },
  render(box, v) {
    const s = v.st, pc = (x) => ((x - s.entry) / s.entry) * 100, sv = box.querySelector('svg.lpsv');
    sv.querySelectorAll('.yt').forEach((tx) => { tx.textContent = f2(s.entry * (1 + +tx.dataset.pc / 100)); });
    const yT = RY(pc(s.target)), yE = RY(0), yS = RY(pc(s.stop));
    const zg = sv.querySelector('.zg'), zr = sv.querySelector('.zr'), ze = sv.querySelector('.ze');
    zg.setAttribute('y', Math.min(yT, yE)); zg.setAttribute('height', Math.max(0, yE - yT));
    zr.setAttribute('y', yE); zr.setAttribute('height', Math.max(0, yS - yE));
    ze.setAttribute('y1', yE); ze.setAttribute('y2', yE);
    const lt = (cls, y, txt) => { const g = sv.querySelector('.lt.' + cls); g.querySelector('rect').setAttribute('y', y - 17); const tx = g.querySelector('text'); tx.setAttribute('y', y + 6); tx.textContent = txt; };
    const rr = Number.isFinite(v.ratio) && v.ok ? v.ratio : NaN;
    lt('g', Math.max(20, yT - 22), `Objetivo ${f2(s.target)} · +${f2(s.target - s.entry)} (${nf(pc(s.target), 1)} %)`);
    lt('n', yE, `Entrada ${f2(s.entry)} · 1:${Number.isFinite(rr) ? nf(rr, 1) : '—'}`);
    lt('r', Math.min(504, yS + 22), `Stop ${f2(s.stop)} · −${f2(Math.max(0, s.entry - s.stop))} (${nf(-pc(s.stop), 1)} %)`);
    const riskPct = v.ok ? (v.maxLoss / s.cap) * 100 : 0, posPct = v.ok ? v.posPct : 0;
    box.querySelectorAll('.gp42 .gc i').forEach((c, i) => {
      const rf = Math.max(0, Math.min(1, riskPct - i)) * 100, pf = Math.max(0, Math.min(1, posPct - i)) * 100;
      c.style.background = `linear-gradient(90deg, #F23645 0 ${rf.toFixed(0)}%, #2962FF ${rf.toFixed(0)}% ${Math.max(rf, pf).toFixed(0)}%, var(--cell) ${Math.max(rf, pf).toFixed(0)}%)`;
    });
    const w = box.querySelector('.w42');
    w.textContent = !v.ok ? 'El stop va debajo de la entrada y el objetivo arriba.' : posPct > 100 ? `La posición (${nf(posPct, 0)} %) supera tu capital: necesitarías apalancamiento. Aleja el stop o baja el riesgo.` : `Compras el ${nf(posPct, 1)} % del capital; arriesgas el ${nf(riskPct, 1)} %.`;
    w.classList.toggle('bad', !v.ok || posPct > 100);
    const o = (c, txt) => (box.querySelector('.' + c).textContent = txt);
    o('o-rr', Number.isFinite(rr) ? `1:${nf(rr, rr % 1 ? 1 : 0)}` : '—');
    o('o-sh', v.ok ? fmt(v.shares) : '—');
    o('o-pos', v.ok ? `${money(v.pos)} · ${nf(posPct, 1)} %` : '—');
    o('o-loss', v.ok ? `${money(v.maxLoss)}` : '—');
    o('o-gain', v.ok ? `${money(v.gain)}` : '—');
    o('o-be', Number.isFinite(rr) ? `${nf(v.breakeven, 1)} % de las veces` : '—');
  },
};
const s42 = { build: (ctx, t, S) => simSlide(ctx, t, S, SIM42, { pal: 'mint', sets: [], title: 'Riesgo y tamaño de posición', beat: (ctx, el, tb, i) => ctx.valu.act(tb + 0.3, i === 2 ? 'think' : 'nod', 1.1) }) };

// ---------- o11 · Trailing stop ----------
const TDIST = 7;
const TRAIL = (() => { const o = []; let st = 96, mx = -Infinity; for (let i = FILL; i < 420; i++) { if (i > FILL) { mx = Math.max(mx, TRIGAL.h[i - 1]); st = Math.max(st, +(mx - TDIST).toFixed(2)); } o[i] = st; } return o; })();
const o11 = {
  build(ctx, t) {
    const a = 372, b = 420, mxh = (() => { const o = []; let m = -Infinity; for (let i = FILL; i < b; i++) { m = Math.max(m, TRIGAL.h[i]); o[i] = m; } return o; })();
    const pf = pfBox({ x: 96, y: 262, w: 1150, h: 640, theme: pfTheme('o11'), a, b, panes: [{ k: 'p', h: 1, lo: 94, hi: 116, dec: 0 }], pad: { r: 80, b: 30, t: 14 }, legend: ohlcLeg(TRIGAL, b - 1) + indLeg('Stop dinámico', [[f2(TRAIL[b - 1]), TV.dn]]),
      build: (Cc) => {
        const X = Cc.X, Y = (v) => Cc.Y('p', v), hw = Cc.bw / 2;
        let d = '', dm = '';
        for (let i = FILL; i < b; i++) { d += (i === FILL ? `M${X(i) - hw} ${Y(TRAIL[i])}` : ` V${Y(TRAIL[i])}`) + ` H${X(i) + hw}`; dm += (i === FILL ? `M${X(i) - hw} ${Y(mxh[i])}` : ` V${Y(mxh[i])}`) + ` H${X(i) + hw}`; }
        return Cc.grid('p') + Cc.dates(10) + Cc.hline(100, { col: TV.blue, w: 2, x0: FILL, dash: '6 5', label: 'entrada 100', ly: 28 }) + Cc.candles(TRIGAL) +
          `<path class="ln-path mxh" pathLength="1" d="${dm}" stroke="#787B86" stroke-width="2" fill="none" stroke-dasharray="4 5"/><path class="ln-path trl" pathLength="1" d="${d}" stroke="${TV.dn}" stroke-width="4" fill="none" stroke-linejoin="round"/>` +
          `<g class="t0">${Cc.dot(FILL, 96, { col: TV.dn, r: 7, label: 'arranca en 96', dx: 14, dy: 30 })}</g>` +
          `<g class="t1"><text class="lab" x="${X(409)}" y="${Y(102.5)}" text-anchor="middle" fill="#C62F3B">el precio baja,</text><text class="lab" x="${X(409)}" y="${Y(101.3)}" text-anchor="middle" fill="#C62F3B">el stop no</text></g>` +
          `<g class="t2">${tag(Cc, TRAIL[b - 1], TV.dn)}<text class="lab" x="${X(b - 1) - 8}" y="${Y(TRAIL[b - 1]) + 30}" text-anchor="end" fill="#C62F3B">106.92 asegurado</text></g>` +
          `<g class="t3"><text class="lab" x="${X(392)}" y="${Y(113.2)}" fill="#5d6570">— máximo alcanzado</text></g>`;
      } });
    const f11 = fx({ cls: 'f11', k: 'La regla', rows: [{ html: 'stop<sub>hoy</sub> = máx(stop<sub>ayer</sub>, máximo − 7)', cls: 'md' }, 'Arranca en 96, el stop inicial', 'Sube con cada máximo nuevo: 99.12 → 102.25 → 104.07 → 106.92', 'Si el precio baja, el stop <b class="hot">no se mueve</b>'], note: 'Distancia de ejemplo: 7 pesos debajo del máximo alcanzado.', style: 'left:1290px;top:270px;width:540px' });
    const html = pf.html + f11 + tileHTML('shield', 'La cuerda de una escalera', 'Se acorta con cada escalón que subes, pero nunca se afloja. Casi todas las casas de bolsa permiten programarlo.', { cls: 'l11', cc: TV.dn, style: 'left:1290px;top:270px;width:540px' }) +
      ccard({ cls: 'k11', ic: 'lock', h: 'Lo que va asegurando', p: 'Peor caso por acción si toca el stop:', kv: [['Al entrar', '<b>−$4.00</b> · −$1,000'], [dd(419), '<b>+$6.92</b> · +$1,730']], style: 'left:1290px;top:542px;width:540px' });
    const { el, tt, q } = open(ctx, t, { id: 'o11', title: 'El stop loss dinámico', kick: 'Trailing stop · Trigal después del martillo', pal: 'mint', sets: [], html });
    const p = q('.pf'), fa = q('.f11');
    ctx.show(p, t + 0.8, { y: 30, s: 0.98 });
    const e = grow(ctx, [...p.querySelectorAll('.cd')], t + 1.0, { d: 1.2 });
    ctx.show(p.querySelector('.t0'), e, { y: 0, s: 0.5, d: 0.4 });
    drawIn(ctx, p.querySelector('svg.ch'), e + 0.3, { sel: '.trl', d: 3.0 });
    drawIn(ctx, p.querySelector('svg.ch'), e + 0.3, { sel: '.mxh' });
    ctx.show(p.querySelector('.t3'), e + 0.8, { y: 0, d: 0.5 });
    ctx.show(p.querySelector('.t1'), e + 2.6, { y: 10, d: 0.5 }); ctx.show(p.querySelector('.t2'), e + 3.3, { x: 10, y: 0, d: 0.5 }); ctx.sfx(e + 3.3, 'clink');
    showFx(ctx, fa, t + 1.2, 2); showRow(ctx, fa, 2, e + 1.4); showRow(ctx, fa, 3, e + 2.6, { hl: 1 }); showNote(ctx, fa, e + 3.4);
    ctx.valu.act(e + 1.6, 'point', 1.2);
    t = ctx.stop(Math.max(tt, e + 4.4));
    ctx.hide(fa, t, 0.4);
    ctx.show(q('.l11'), t + 0.4, { y: 30 });
    showCard(ctx, q('.k11'), t + 1.0);
    ctx.valu.act(t + 1.6, 'nod', 1.0);
    return ctx.stop(t + 2.8);
  },
};

// ---------- o12 · El caso espejo ----------
const MIR = { o: TRIGAL.o.map((v) => 200 - v), h: TRIGAL.l.map((v) => 200 - v), l: TRIGAL.h.map((v) => 200 - v), c: C.map((v) => 200 - v), v: TRIGAL.v };
const o12 = {
  build(ctx, t) {
    const a = 336, b = 408, k = HAM, mk = (S, E5, E2, Rr, Mh, o) => {
      const [lo, hi] = range(a, k + 1, [S.l, S.h, E2], 0.05), [mlo, mhi] = range(a, k + 1, [Mh], 0.15);
      return pfBox({ x: o.x, y: 262, w: 760, h: 540, theme: pfTheme('o12'), sym: o.sym, a, b, panes: [{ k: 'p', h: 0.6, lo, hi, dec: 0 }, { k: 'r', h: 0.2, lo: 5, hi: 95 }, { k: 'm', h: 0.2, lo: mlo, hi: mhi, dec: 1 }], gap: 8, pad: { r: 70, b: 28, t: 12 }, legend: `<span class="pl-sym">${o.leg}</span>`, tools: ['cursor', 'trend', 'text'],
        build: (Cc) => Cc.grid('p') + Cc.grid('r', { ticks: [30, 70], dec: 0 }) + Cc.sep() + Cc.dates(15) + Cc.hline(70, { pane: 'r', dash: '5 6', w: 1.5 }) + Cc.hline(30, { pane: 'r', dash: '5 6', w: 1.5 }) +
          Cc.line(E2, { col: TV.blue, w: 2.5 }) + Cc.line(E5, { col: '#F7A21B', w: 2.5 }) + Cc.hist(Mh, { pane: 'm' }) + Cc.line(Rr, { pane: 'r', col: TV.purple, w: 2.2 }) + Cc.candles(S, { i1: k + 1 }) +
          `<g class="an">${Cc.hline(100, { col: o.lc, w: 2.5, dash: '8 6', label: o.lvl, ly: o.ly, lx: Cc.X(a + 2) + 150 })}<circle cx="${Cc.X(k)}" cy="${Cc.Y('p', (S.h[k] + S.l[k]) / 2)}" r="22" fill="none" stroke="#F7A21B" stroke-width="3"/><text class="lab" x="${Cc.X(k) + 26}" y="${Cc.Y('p', (S.h[k] + S.l[k]) / 2) + 7}" fill="#B06D00">${o.pat}</text>${Cc.dot(k, Rr[k], { pane: 'r', col: TV.purple, r: 6, label: nf(Rr[k], 0), dx: 12, dy: 7 })}</g>` });
    };
    const L = mk(TRIGAL, cut(E50, a, k), cut(E200, a, k), cut(R, a, k), cut(MC.hist, a, k), { x: 96, sym: 'TRIGAL', leg: 'Compra · el caso real', lc: TV.up, lvl: 'soporte', ly: 26, pat: 'martillo' });
    const M5 = ema(MIR.c, 50), M2 = ema(MIR.c, 200), MR = rsi(MIR.c, 14), MM = macd(MIR.c);
    const Rt = mk(MIR, cut(M5, a, k), cut(M2, a, k), cut(MR, a, k), cut(MM.hist, a, k), { x: 880, sym: 'ESPEJO', leg: 'Venta · el mismo dibujo, reflejado (200 − precio)', lc: TV.dn, lvl: 'resistencia', ly: -12, pat: 'estrella fugaz' });
    const chips = [['EMA 50 cruza bajo la EMA 200'], ['Resistencia respetada'], ['Divergencia bajista del RSI'], ['Estrella fugaz o envolvente bajista'], ['El histograma positivo se encoge'], ['Volumen alto en la reversión']];
    const html = L.html.replace('class="pf ', 'class="pf pL ') + Rt.html.replace('class="pf ', 'class="pf pR ') + `<div class="mirl"><i></i><span>espejo</span></div>` +
      `<div class="mir6">${chips.map(([s], i) => `<span class="mc6"><i>${i + 1}</i>${s}</span>`).join('')}</div>` +
      ccard({ cls: 'k12', ic: 'scale', h: 'La venta, con el mismo rigor que la compra', p: 'Ninguna señal sola justifica vender, y la salida también va con <b>orden limitada</b>. Tratarla con disciplina, y no como una reacción emocional tardía, separa a los inversionistas consistentes de los que no lo son.', style: 'left:96px;top:832px;width:1540px' });
    const { el, tt, q, qa } = open(ctx, t, { id: 'o12', title: 'El caso espejo: señales de venta', kick: 'Las seis señales al revés', pal: 'mint', sets: [], html });
    const pl = q('.pL'), pr = q('.pR');
    ctx.show(pl, t + 0.8, { x: -30, y: 0 });
    grow(ctx, [...pl.querySelectorAll('.cd')], t + 1.0, { d: 0.9 }); drawIn(ctx, pl.querySelector('svg.ch'), t + 1.0, { d: 1.0, st: 0.1 });
    ctx.show(pl.querySelector('.an'), t + 2.0, { y: 0, d: 0.5 });
    ctx.show(q('.mirl'), t + 2.4, { y: 0, s: 0.6, d: 0.5 });
    ctx.gsap.set(pr, { autoAlpha: 0 });
    ctx.M.fromTo(pr, { autoAlpha: 0, scaleY: -1, transformOrigin: '50% 50%' }, { autoAlpha: 1, scaleY: 1, duration: 1.1, ease: 'inout', immediateRender: false }, t + 2.6); ctx.sfx(t + 2.6, 'whoosh');
    drawIn(ctx, pr.querySelector('svg.ch'), t + 3.0, { d: 0.8, st: 0.05 });
    ctx.show(pr.querySelector('.an'), t + 3.7, { y: 0, d: 0.5 });
    ctx.show(qa('.mc6'), t + 4.0, { y: 16, st: 0.18, d: 0.45 });
    ctx.valu.act(t + 3.8, 'point', 1.2);
    t = ctx.stop(Math.max(tt, t + 5.6));
    ctx.hide(q('.mir6'), t, 0.4);
    showCard(ctx, q('.k12'), t + 0.4);
    ctx.valu.act(t + 1.0, 'nod', 1.0);
    return ctx.stop(t + 2.4);
  },
};

// ---------- o13 · Backtesting, cuándo no operar y diario ----------
// regla probada sobre la serie de Trigal: martillo con la EMA 50 sobre la EMA 200; stop 0.50 bajo el mínimo; objetivo 3 × riesgo
const BT = (() => {
  const out = [];
  for (let i = 210; i < 410; i++) {
    const l = TRIGAL.l[i], c = C[i];
    if (candleKind(TRIGAL.o[i], TRIGAL.h[i], l, c).k !== 'hammer' || !(E50[i] > E200[i])) continue;
    const e = c, s = +(l - 0.5).toFixed(2), tg = e + 3 * (e - s);
    let res = null; for (let j = i + 1; j < 420; j++) { if (TRIGAL.l[j] <= s) { res = { j, r: -1 }; break; } if (TRIGAL.h[j] >= tg) { res = { j, r: 3 }; break; } }
    if (res) out.push({ i, e, s, tg, ...res });
  }
  return out;
})();
const o13 = {
  build(ctx, t) {
    const a = 200, b = 420, wins = BT.filter((x) => x.r > 0).length, tot = BT.reduce((s, x) => s + x.r, 0);
    const [lo, hi] = range(a, b, [TRIGAL.l, TRIGAL.h], 0.06);
    const pf = pfBox({ x: 96, y: 262, w: 1150, h: 600, theme: pfTheme('o13'), a, b, panes: [{ k: 'p', h: 1, lo, hi, dec: 0 }], pad: { r: 80, b: 30, t: 14 }, legend: ohlcLeg(TRIGAL, b - 1) + indLeg('EMA 50', [[f2(E50[b - 1]), '#E08E0B']]) + indLeg('EMA 200', [[f2(E200[b - 1]), TV.blue]]),
      build: (Cc) => Cc.grid('p') + Cc.dates(21) + Cc.line(E200, { col: TV.blue, w: 2.5 }) + Cc.line(E50, { col: '#F7A21B', w: 2.5 }) + Cc.candles(TRIGAL) +
        `<g class="bts">${BT.map((x) => { const X0 = Cc.X(x.i), X1 = Cc.X(x.j), win = x.r > 0, yb = Cc.Y('p', TRIGAL.l[x.i]) + 12, ye = win ? Cc.Y('p', TRIGAL.h[x.j]) - 14 : Cc.Y('p', TRIGAL.l[x.j]) + 14;
          return `<g class="bt"><path d="M${X0} ${yb} l-8 14 h16 z" fill="${TV.blue}"/><line x1="${X0}" y1="${yb + 7}" x2="${X1}" y2="${ye}" stroke="${win ? TV.up : TV.dn}" stroke-width="2" stroke-dasharray="4 4"/><circle cx="${X1}" cy="${ye}" r="13" fill="${win ? TV.up : TV.dn}"/><text class="btx" x="${X1}" y="${ye + 6}" text-anchor="middle">${win ? '✓' : '✗'}</text><text class="lab" x="${X1}" y="${win ? ye - 22 : ye + 40}" text-anchor="middle" fill="${win ? '#067a66' : '#C62F3B'}">${win ? '+3R' : '−1R'}</text></g>`; }).join('')}</g>` });
    const tester = ccard({ cls: 'k13', ic: 'chart', h: 'Probador de estrategias', p: 'Probarse la ropa antes de comprarla. Cinco operaciones son poca muestra: el pasado no garantiza el futuro.', kv: [['Regla', 'martillo + EMA 50 &gt; 200'], ['Stop', '0.50 bajo el mínimo'], ['Objetivo', '3 × el riesgo'], ['Resultado', `<b>${wins} de ${BT.length}</b> ganan · <b>${tot > 0 ? '+' : ''}${tot} R</b>`]], style: 'left:1290px;top:270px;width:540px' });
    const tiles = [['drop', 'Muy poco volumen', 'Como antes de un día festivo: pocos participantes y precios poco confiables.'], ['doc', 'Antes de un reporte', 'Justo antes del reporte trimestral, el precio puede saltar en cualquier dirección.'], ['globe', 'Incertidumbre macro', 'Periodos de alta incertidumbre económica, como los del Módulo 5, Parte 1.']].map(([ic, h, p], i) => tileHTML(ic, h, p, { cls: 'tn13', cc: '#E08E0B', style: `left:${96 + i * 520}px;top:290px;width:500px` })).join('') +
      ccard({ cls: 'st13', ic: 'alert', h: 'Como no manejar en una tormenta', p: 'aunque tu coche esté perfecto. Esperar también es una decisión.', style: 'left:96px;top:600px;width:1020px' });
    const JR = [['Fecha', '15 mar 2026'], ['Señal', 'cruce dorado + martillo sobre soporte'], ['Entrada', '$100'], ['Stop loss', '$96'], ['Objetivo', '$112'], ['Relación', '1:3'], ['Tamaño', '250 acciones'], ['Cerrada en', '$109'], ['Resultado', '<b class="up">+$2,250</b>']];
    const jr = `<div class="jr13 card glass"><div class="jh">${icon('doc', 26, 2)} Diario de trading <small>una línea por operación</small></div>${JR.map(([k, v]) => `<div class="jl"><span>${k}</span><b>${v}</b></div>`).join('')}</div>`;
    const fj = fx({ cls: 'f13', k: 'El resultado que el documento no calculó', rows: ['Resultado = (salida − entrada) × acciones', '(109 − 100) × 250 = <b class="hot">+$2,250</b>', 'Arriesgabas 4 × 250 = $1,000', '2,250 ÷ 1,000 = <b class="hot">2.25 R</b>'], note: 'Con el diario descubres qué te funciona y qué no.', style: 'left:1180px;top:290px;width:540px' });
    const { el, tt, q, qa } = open(ctx, t, { id: 'o13', title: 'Probar, registrar y saber esperar', kick: 'Backtesting · cuándo no operar · diario', pal: 'mint', sets: [], html: pf.html + tester + tiles + jr + fj });
    const p = q('.pf');
    ctx.show(p, t + 0.8, { y: 30, s: 0.98 });
    const e = grow(ctx, [...p.querySelectorAll('.cd')], t + 1.0, { d: 1.2 });
    drawIn(ctx, p.querySelector('svg.ch'), t + 1.0, { d: 1.2, st: 0.2 });
    ctx.show([...p.querySelectorAll('.bt')], e, { y: 0, s: 0.6, st: 0.3, d: 0.4 });
    BT.forEach((x, i) => ctx.sfx(e + i * 0.3, x.r > 0 ? 'pop' : 'thump'));
    showCard(ctx, q('.k13'), e + 0.4);
    ctx.valu.act(e + 1.4, 'think', 1.2);
    t = ctx.stop(Math.max(tt, e + 3.4));
    ctx.hide([p, q('.k13')], t, 0.4);
    ctx.show(qa('.tn13'), t + 0.5, { y: 30, st: 0.25 });
    showCard(ctx, q('.st13'), t + 1.6);
    ctx.valu.act(t + 1.8, 'nod', 1.0);
    t = ctx.stop(t + 2.8);
    ctx.hide([...qa('.tn13'), q('.st13')], t, 0.4);
    const j = q('.jr13'), jl = [...j.querySelectorAll('.jl')];
    ctx.show(j, t + 0.4, { y: 30 });
    ctx.show(jl, t + 0.7, { x: -20, y: 0, st: 0.22, d: 0.4 });
    const fa = q('.f13');
    showFx(ctx, fa, t + 2.4, 1); showRow(ctx, fa, 1, t + 3.0, { hl: 1 }); showRow(ctx, fa, 2, t + 3.6); showRow(ctx, fa, 3, t + 4.2, { hl: 1 }); showNote(ctx, fa, t + 4.8);
    ctx.sfx(t + 3.0, 'clink');
    ctx.valu.act(t + 4.2, 'cheer', 1.0);
    return ctx.stop(t + 5.6);
  },
};

// ---------- o14 · Recomendaciones y preguntas frecuentes ----------
const o14 = {
  build(ctx, t) {
    const REC = [['coins', 'Entra en partes', 'Dos o tres compras parciales, no todo de golpe.'], ['link', 'Que todo cuadre', 'La señal técnica, consistente con el análisis fundamental y el ciclo.'], ['shield', 'Stop antes de comprar', 'Decide la salida de emergencia antes de entrar.'], ['doc', 'Anota la razón', 'Por qué entraste, en tu diario, cada vez.'], ['chart', 'Compárate', 'Contra un índice: ¿le ganas al mercado?'], ['eye', 'Sin «casarte»', 'Revisa si las señales que te hicieron entrar siguen vigentes.']];
    const FAQ = [['¿Necesito las 16 herramientas?', 'No. Los analistas consistentes usan de <b>tres a cinco</b> que conocen a fondo.'], ['¿Y si dos indicadores se contradicen?', 'Manda la <b>temporalidad más amplia</b>. Ante la duda, espera.'], ['¿Cuánto toma dominarlas?', 'Meses de estudio, backtesting y diario. Mejor primero con <b>práctica simulada</b>.']];
    const html = REC.map(([ic, h, p], i) => tileHTML(ic, h, p, { cls: 'rc14', cc: '#20A070', style: `left:${96 + (i % 3) * 520}px;top:${290 + Math.floor(i / 3) * 240}px;width:500px` })).join('') +
      FAQ.map(([qq, aa], i) => `<div class="fq14 card glass" style="left:${96 + i * 520}px"><span class="qm">?</span><h4>${qq}</h4><p>${aa}</p></div>`).join('');
    const { el, tt, qa } = open(ctx, t, { id: 'o14', title: 'Al iniciar una posición', kick: 'Recomendaciones y preguntas frecuentes', pal: 'mint', sets: [], html });
    ctx.show(qa('.rc14'), t + 0.9, { y: 30, st: 0.18, s: 0.96 });
    ctx.valu.act(t + 2.0, 'point', 1.2);
    t = ctx.stop(Math.max(tt, t + 3.2));
    ctx.hide(qa('.rc14'), t, 0.4);
    ctx.show(qa('.fq14'), t + 0.4, { y: 30, st: 0.3, s: 0.96 });
    ctx.valu.act(t + 1.4, 'nod', 1.0);
    return ctx.stop(t + 2.6);
  },
};

// ======================= Capítulo 6 · Cierre (noche ámbar) =======================
const FLOW = [['zigzag', 'Tendencia', 'EMA 50 y 200 · temporalidad amplia'], ['rails', 'Soportes y resistencias', 'el piso y el techo'], ['check', 'Confirmar', 'EMA, RSI y MACD'], ['candle', 'Patrón de vela', 'martillo, envolvente…'], ['chart', 'Volumen', '¿lo respalda?'], ['tag', 'Orden limitada', 'en tu nivel, no en el del mercado']];
const s43 = {
  build(ctx, t) {
    const html = `<div class="flow6">${FLOW.map(([ic, h, p], i) => `<div class="fl6 card glass"><span class="fi">${icon(ic, 40, 1.8)}</span><b class="fn">${i + 1}</b><h4>${h}</h4><p>${p}</p></div>${i < 5 ? '<i class="fa6"></i>' : ''}`).join('')}</div>` +
      `<div class="gate43 card glass"><div class="gh">${icon('lock', 26, 2)} Antes de colocarla</div><div class="gc3"><span>${icon('grid', 22, 2)} Tamaño de posición</span><span>${icon('shield', 22, 2)} Stop loss</span><span>${icon('scale', 22, 2)} Riesgo/beneficio</span></div><p class="t-display">La paciencia también es una decisión activa.</p></div>`;
    const { el, tt, q, qa } = open(ctx, t, { id: 's43', title: 'El proceso en seis pasos', kick: 'Cierre · todo junto', pal: 'n3', sets: [], html, curtain: '#05030a' });
    const ns = qa('.fl6'), ar = qa('.fa6');
    ns.forEach((n, i) => { ctx.show(n, t + 0.9 + i * 0.45, { y: 30, s: 0.9 }); if (ar[i]) ctx.M.fromTo(ar[i], { scaleX: 0 }, { scaleX: 1, transformOrigin: '0% 50%', duration: 0.35, ease: 'inout', immediateRender: false }, t + 1.2 + i * 0.45); ctx.sfx(t + 0.9 + i * 0.45, 'tick'); });
    ctx.gsap.set(ar, { scaleX: 0 });
    ctx.valu.act(t + 2.6, 'point', 1.2);
    t = ctx.stop(Math.max(tt, t + 4.0));
    const g = q('.gate43');
    ctx.show(g, t + 0.2, { y: 30 });
    ctx.show([...g.querySelectorAll('.gc3 span')], t + 0.6, { y: 14, st: 0.2, d: 0.45 });
    ctx.show(g.querySelector('p'), t + 1.4, { y: 12, d: 0.6 });
    ctx.valu.act(t + 1.6, 'nod', 1.0);
    return ctx.stop(t + 2.8);
  },
};

const CHK = [['Tendencia', '¿La temporalidad amplia apoya la operación?'], ['Nivel', '¿Entro en un soporte, una resistencia rota o un Fibonacci?'], ['Volumen', '¿Confirma el movimiento o es sospechosamente bajo?'], ['RSI', '¿Hay una divergencia que contradiga la señal?'], ['Vela', '¿Hay un patrón claro, no una interpretación forzada?'], ['MACD y Bollinger', '¿Refuerzan la señal o la contradicen?']];
const CHK2 = [['Riesgo/beneficio', '¿Es de al menos 1:2?'], ['Tamaño', '¿Respeta la regla del 1 al 2 %?'], ['Stop', '¿Ya decidí, antes de entrar, dónde va?'], ['Coherencia', '¿Cuadra con el análisis fundamental y el ciclo?']];
const s44 = {
  build(ctx, t) {
    const row = ([h, p], i) => `<div class="ck44"><span class="bx">${icon('check', 22, 3)}</span><i>${i}</i><div><b>${h}</b><p>${p}</p></div></div>`;
    const html = `<div class="cl44 c1 card glass"><h5>${icon('chart', 22, 2)} Técnica</h5>${CHK.map((r, i) => row(r, i + 1)).join('')}</div><div class="cl44 c2 card glass"><h5>${icon('shield', 22, 2)} Disciplina</h5>${CHK2.map((r, i) => row(r, i + 7)).join('')}<p class="nb">Si varias respuestas son «no», <b>esperar es válido</b>.</p></div>`;
    const { el, tt, q } = open(ctx, t, { id: 's44', title: 'Checklist antes de cualquier orden', kick: 'Anexo · diez preguntas', pal: 'n3', sets: [], html });
    const c1 = q('.c1'), c2 = q('.c2'), r1 = [...c1.querySelectorAll('.ck44')], r2 = [...c2.querySelectorAll('.ck44')];
    ctx.show(c1, t + 0.8, { y: 30 });
    r1.forEach((r, i) => { ctx.show(r, t + 1.1 + i * 0.3, { x: -20, y: 0, d: 0.4 }); ctx.show(r.querySelector('.bx svg'), t + 1.5 + i * 0.3, { y: 0, s: 0.3, d: 0.35, ease: 'back.out(2)' }); ctx.sfx(t + 1.5 + i * 0.3, 'tick'); });
    ctx.valu.act(t + 2.4, 'point', 1.2);
    t = ctx.stop(Math.max(tt, t + 3.6));
    ctx.show(c2, t + 0.2, { y: 30 });
    r2.forEach((r, i) => { ctx.show(r, t + 0.5 + i * 0.3, { x: -20, y: 0, d: 0.4 }); ctx.show(r.querySelector('.bx svg'), t + 0.9 + i * 0.3, { y: 0, s: 0.3, d: 0.35, ease: 'back.out(2)' }); ctx.sfx(t + 0.9 + i * 0.3, 'tick'); });
    ctx.show(c2.querySelector('.nb'), t + 2.0, { y: 10, d: 0.5 });
    ctx.valu.act(t + 2.2, 'nod', 1.0);
    return ctx.stop(t + 3.2);
  },
};

const FORM = [['SMA', '(C₁ + … + Cₙ) ÷ n', 'todos los días pesan igual', '#2196F3'], ['EMA', 'k × precio + (1 − k) × EMA ayer', 'k = 2 ÷ (n + 1)', '#F7A21B'], ['RSI', '100 − 100 ÷ (1 + RS)', 'RS = prom. ganancias ÷ prom. pérdidas (14)', '#7E57C2'], ['MACD', 'EMA 12 − EMA 26', 'señal = EMA 9 · histograma = MACD − señal', '#2962FF'], ['Bollinger', 'SMA 20 ± 2σ', 'σ = desviación estándar de 20 cierres', '#F23645'],
  ['OBV', 'OBV ayer ± volumen de hoy', '+ si cerró al alza, − si a la baja', '#26A69A'], ['VWAP', 'Σ(precio típico × vol.) ÷ Σ vol.', 'precio típico = (Máx + Mín + C) ÷ 3', '#00BCD4'], ['Fibonacci', 'máx − (máx − mín) × %', '23.6 · 38.2 · 50 · 61.8 · 78.6 %', '#4CAF50'], ['Riesgo/beneficio', '(objetivo − entrada) ÷ (entrada − stop)', '12 ÷ 4 = 3 → 1:3', '#089981'], ['Tamaño de posición', '(capital × % riesgo) ÷ distancia al stop', '1,000 ÷ 4 = 250 acciones', '#E08E0B']];
const s45 = {
  build(ctx, t) {
    const html = `<div class="fm45">${FORM.map(([n, f, s, c]) => `<div class="fc45 card glass" style="--cc:${c}"><small>${n}</small><b>${f}</b><p>${s}</p></div>`).join('')}</div>`;
    const { el, tt, qa } = open(ctx, t, { id: 's45', title: 'Las fórmulas de hoy', kick: 'Anexo · glosario de fórmulas', pal: 'n3', sets: [], html });
    ctx.show(qa('.fc45'), t + 0.9, { y: 26, st: 0.12, s: 0.96, d: 0.5 });
    ctx.valu.act(t + 2.0, 'point', 1.2);
    return ctx.stop(Math.max(tt, t + 3.4));
  },
};

const TOOLS16 = [['Velas japonesas / líneas', 'El detalle completo (o simplificado) del precio de un periodo', 1], ['Tendencia', 'La dirección general del mercado', 1], ['Temporalidades', 'Qué tanto «zoom» darle a la gráfica según tu horizonte', 1], ['Soportes y resistencias', 'El piso y el techo recientes del precio', 1], ['Fibonacci', 'Niveles probables donde una corrección podría detenerse', 1], ['Volumen y OBV', 'Qué tan real o creíble es un movimiento', 1], ['VWAP', 'El precio promedio ponderado del día', 1], ['EMA 50 / EMA 200', 'La tendencia de mediano y largo plazo', 2],
  ['RSI y sus divergencias', 'Qué tan «acelerado» está el precio recientemente', 2], ['Patrones de una vela', 'Posible cambio de ánimo en un solo periodo', 3], ['Patrones de varias velas', 'Confirmación de un cambio de ánimo en varios periodos', 3], ['Patrones de continuación', 'Una pausa dentro de la misma tendencia', 3], ['MACD', 'Si el impulso de la tendencia se acelera o se apaga', 4], ['Bandas de Bollinger', 'Qué tan alta o baja está la volatilidad reciente', 4], ['Riesgo/beneficio y tamaño', 'Cuánto arriesgar de forma razonable en cada operación', 5], ['Backtesting y diario', 'Si tu estrategia realmente funciona con el tiempo', 5]];
const s46 = {
  build(ctx, t) {
    const col = (L, o) => `<div class="tb46 card glass ${o}"><div class="th"><span>Herramienta</span><span>¿Qué te dice?</span><span>Parte</span></div>${L.map(([h, p, n], i) => `<div class="tr"><b><i>${(o === 'c2' ? 8 : 0) + i + 1}</i>${h}</b><span>${p}</span><em>${n}</em></div>`).join('')}</div>`;
    const html = col(TOOLS16.slice(0, 8), 'c1') + col(TOOLS16.slice(8), 'c2');
    const { el, tt, qa } = open(ctx, t, { id: 's46', title: 'Las 16 herramientas', kick: 'Tabla maestra de referencia rápida', pal: 'n3', sets: [], html });
    ctx.show(qa('.tb46'), t + 0.8, { y: 30, st: 0.3 });
    ctx.show(qa('.tb46 .tr'), t + 1.1, { x: -14, y: 0, st: 0.08, d: 0.4 });
    ctx.valu.act(t + 2.2, 'point', 1.2);
    return ctx.stop(Math.max(tt, t + 3.6));
  },
};

const s47 = {
  build(ctx, t) {
    const P3 = [['globe', 'Macroeconómico', '¿Qué pasa en la economía?', 'Parte 1'], ['scale', 'Fundamental', '¿La empresa vale lo que cuesta?', 'Parte 2'], ['candle', 'Técnico', '¿Cuándo entrar o salir?', 'Parte 3']];
    const html = `<div class="m3w">${P3.map(([ic, h, qq, pp], i) => `<div class="m3c card glass"><span class="ic">${icon(ic, 44, 1.7)}</span><small>${pp}</small><h4>${h}</h4><p>${qq}</p></div>${i < 2 ? '<b class="pl">+</b>' : ''}`).join('')}</div>` +
      `<p class="m3n">Se complementan: ignorar uno deja parte de la decisión al azar.</p>` +
      `<div class="id47 i1 card glass"><span class="bn">1</span><h4>Ninguna señal técnica funciona el 100 % de las veces</h4></div><div class="id47 i2 card glass"><span class="bn">2</span><h4>Por eso la gestión de riesgo no es opcional: es la condición de supervivencia</h4><div class="chips"><span class="chip">Tamaño</span><span class="chip">Stop loss</span><span class="chip">Riesgo/beneficio</span></div></div>` +
      `<div class="nx47 card glass"><div class="nh">${icon('play', 26, 2)} Lo que sigue: practicar</div><ol><li>Abre una plataforma de gráficas, como TradingView</li><li>Observa gráficas reales varias semanas antes de arriesgar dinero</li><li>Lleva tu diario desde la primera operación simulada</li><li>Revisa con honestidad qué te funciona</li></ol></div>`;
    const { el, tt, q, qa } = open(ctx, t, { id: 's47', title: 'El Módulo 5 completo', kick: 'Conclusión', pal: 'n3', sets: [], html });
    ctx.show(qa('.m3c'), t + 0.9, { y: 30, st: 0.4, s: 0.94 });
    ctx.show(qa('.m3w .pl'), t + 1.4, { y: 0, s: 0.4, st: 0.4, d: 0.4 });
    ctx.show(q('.m3n'), t + 2.6, { y: 10 });
    ctx.valu.act(t + 2.2, 'cheer', 1.1);
    t = ctx.stop(Math.max(tt, t + 3.6));
    ctx.hide([q('.m3w'), q('.m3n')], t, 0.4);
    showCard(ctx, q('.i1'), t + 0.4);
    showCard(ctx, q('.i2'), t + 1.4);
    ctx.valu.act(t + 1.8, 'nod', 1.0);
    t = ctx.stop(t + 3.0);
    ctx.hide([q('.i1'), q('.i2')], t, 0.4);
    const nx = q('.nx47');
    ctx.show(nx, t + 0.4, { y: 30 });
    ctx.show([...nx.querySelectorAll('li')], t + 0.8, { x: -20, y: 0, st: 0.3, d: 0.45 });
    ctx.valu.act(t + 1.6, 'point', 1.2);
    return ctx.stop(t + 3.0);
  },
};

const s48 = {
  build(ctx, t) {
    const html = `<div class="card glass cc refs p3refs" data-hot><h5>${icon('doc', 22, 2)} Fuentes (APA) <small>documento del módulo + Wilder, Appel y Bollinger</small></h5><ol>${REFERENCES.map((r) => `<li>${r}</li>`).join('')}</ol></div>`;
    const { el, tt, q } = open(ctx, t, { id: 's48', title: 'Fuentes', kick: 'Referencias', pal: 'n3', sets: [], html });
    ctx.show(q('.refs'), t + 0.8, { y: 26 });
    return ctx.stop(Math.max(tt, t + 2.2));
  },
};

const s49 = {
  build(ctx, t) {
    const { M } = ctx;
    const el = ctx.scene('s49', 'cover fin p3fin');
    el.innerHTML = `<div class="scrim"></div><div class="brand">In<i>V</i>alue</div><h1 class="t-display">${ml(['Fin de la Parte 3', 'y del Módulo 5'])}</h1>
      <div class="sub">${ml('Entorno, empresa y momento: siempre protegiendo el capital')}</div><div class="mod"><span class="chip">${icon('arrow', 22)} Nos vemos en el Módulo 6</span></div>`;
    ctx.curtain(t, '#05030a', 0.4, 0.15, 0.8);
    ctx.palette(t + 0.2, PAL.n3, 1.0);
    ctx.themeAt(t + 0.3, 'dark'); ctx.nightAt(t + 0.3, true);
    ctx.fxTo(t + 0.3, { dust: 0.5, embers: 0.3 }, 1.4);
    ctx.enter(el, t + 0.3, 0.4);
    const d = ctx.sets.desk;
    if (d) { M.set(d.S, { nightHue: 3, focus: 0, l_m0: 0, l_m1: 0, l_m2: 0 }, t + 0.3); M.to(d.S, { night: 1, duration: 0.8 }, t + 0.3); }
    useSets(ctx, t + 0.3, ['desk'], 0.8);
    cam(ctx, 'desk', t + 0.3, { ...DK_CAM.center, shift: 1000 }, 0.01);
    cam(ctx, 'desk', t + 0.5, { ...DK_CAM.wide, az: -14, dist: 17, shift: 1000 }, 4.0, 'inout');
    ctx.valu.unsay(t);
    M.fromTo(el.querySelector('.scrim'), { opacity: 0 }, { opacity: 1, duration: 1.4, ease: 'inout', immediateRender: false }, t + 0.6);
    ctx.show(el.querySelector('.brand'), t + 1.0, { y: -30 });
    const tt = ctx.reveal(el.querySelector('h1'), t + 1.2, { d: 1.2 });
    ctx.reveal(el.querySelector('.sub'), t + 1.8);
    ctx.show(el.querySelector('.mod .chip'), t + 2.2, { y: 16 });
    ctx.valu.to(t + 0.4, { x: 1680, y: 1010, h: 300, yaw: -18 }, 1.2);
    ctx.valu.act(t + 2.4, 'wave', 1.8);
    ctx.sfx(t + 2.4, 'chime');
    return ctx.stop(Math.max(tt, t + 4.6));
  },
};

export default { s37, s38, s39, s40, s41, s42, o11, o12, o13, o14, s43, s44, s45, s46, s47, s48, s49 };
