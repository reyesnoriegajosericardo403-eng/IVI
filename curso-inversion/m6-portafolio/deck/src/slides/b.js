// Bloque B del M6: capítulo 3 «Datos del portafolio» (la bitácora de Marina, peso y clase, costo base y valor) y
// capítulo 4 «Portafolio profesional» (rendimiento total, ponderado por tiempo o por dinero, volatilidad, Sharpe +
// simulador, pesos, comisiones y GIPS).
import { icon, fmt } from '../ui.js';
import { cam, ccard, showCard } from './common.js';
import { fx, frac, showFx, showRow, showNote } from './parts.js';
import { simSlide } from './simslide.js';
import { scene, beats, money, pc, src, citeHTML, donutSVG, showDonut, vbarsSVG, showVbars, stackHTML, showStack, partsKick, grow } from './m6.js';
import { SEA_CAM } from '../world/sea.js';
import { CT_CAM } from '../world/carta.js';
import { lineChart, drawIn } from './viz.js';
import { seaSet } from './a.js';

const cartaSet = (ctx, t, p = {}) => ctx.M.set(ctx.sets.carta.S, { route: 1, pins: 10, lbl: 0, lbl0: 0, one: -1, oneA: 0, hot: 0, token: 1, follow: 0, prog: 3, book: 1, ...p }, t);
// la bitácora de Marina (ficticia)
export const POS = [
  { k: 'Cetes 28 días', e: 'Gobierno Federal', f: '15-ene-2026', p: '$9.95', n: '≈ 6,030', c: 60000, v: 60600, cl: 'Renta fija', col: '#7fb3d8' },
  { k: 'Fondo de deuda', e: 'Operadora «Ancla»', f: '15-ene-2026', p: '$2.00', n: '20,000', c: 40000, v: 40800, cl: 'Renta fija', col: '#3d86c6' },
  { k: 'ETF acciones México', e: 'ETF «Marea MX»', f: '15-ene-2026', p: '$50.00', n: '1,000', c: 50000, v: 56000, cl: 'Renta variable', col: '#D7263D' },
  { k: 'ETF global', e: 'ETF «Marea Global»', f: '15-ene-2026', p: '$300.00', n: '100', c: 30000, v: 33000, cl: 'Renta variable', col: '#f08a5d' },
  { k: 'La Espiga', e: 'La Espiga, S.A.', f: '15-ene-2026', p: '$120.00', n: '100', c: 12000, v: 13500, cl: 'Renta variable', col: '#C9A227' },
  { k: 'Efectivo', e: 'Cuenta de inversión', f: '—', p: '—', n: '—', c: 8000, v: 8000, cl: 'Efectivo', col: '#9aa8b4' },
];
const TOT = POS.reduce((a, p) => a + p.v, 0);

// ---------- d02 · La bitácora mínima ----------
const FIELDS = [['grid', 'Instrumento', 0], ['bank', 'Emisor', 0], ['calendar', 'Fecha de compra', 1], ['tag', 'Precio de adquisición', 1], ['layers', 'Títulos', 2], ['coins', 'Monto invertido', 2], ['globe', 'Moneda', 3], ['percent', 'Peso en la cartera', 3], ['pie', 'Clase de activo', 3]];
const GRP = ['Qué compré', 'Cuándo y a cuánto', 'Cuánto', 'Cómo encaja'];
const d02 = {
  build(ctx, t, S) {
    const html = `<div class="card glass cc m6-ledger" style="left:96px;top:300px;width:1000px;--cc:#C9862A"><div class="m6-lh">${icon('book', 30, 1.8)}<b>Bitácora · por cada posición</b></div>
        <div class="m6-fields">${FIELDS.map(([ic, k, g]) => `<span class="m6-fd" data-g="${g}">${icon(ic, 26, 2)}<b>${k}</b><small>${GRP[g]}</small></span>`).join('')}</div></div>
      <div class="card glass cc m6-tbl" style="left:96px;top:300px;width:1560px;--cc:#C9862A"><div class="m6-lh">${icon('book', 30, 1.8)}<b>La bitácora de Marina</b><small>ficticia · costo total $200,000</small></div>
        <table><thead><tr><th>Instrumento</th><th>Emisor</th><th>Fecha</th><th>Precio</th><th>Títulos</th><th>Monto</th><th>Moneda</th><th>Clase</th></tr></thead>
        <tbody>${POS.map((p) => `<tr><td><i style="background:${p.col}"></i>${p.k}</td><td>${p.e}</td><td>${p.f}</td><td>${p.p}</td><td>${p.n}</td><td>${money(p.c)}</td><td>MXN</td><td>${p.cl}</td></tr>`).join('')}</tbody></table>
        <p class="m6-tn">Sin este registro, Marina no sabría si su estrategia funciona o si sólo reacciona a las noticias del día.</p></div>`;
    const { el, tt, q, qa } = scene(ctx, t, S, { pal: 'chart', sets: ['carta'], html, camFrom: { ...CT_CAM.book, dist: 10 } });
    cartaSet(ctx, t);
    cam(ctx, 'carta', t + 0.3, { ...CT_CAM.book, tx: -9.6, shift: 560 }, 3, 'inout');
    const fs = qa('.m6-fd');
    return beats(ctx, t, tt, [
      (t) => { ctx.show(q('.m6-ledger'), t + 0.9, { y: 24 }); ctx.show(fs, t + 1.2, { y: 14, st: 0.08, d: 0.45 }); return t + 2.4; },
      (t) => { fs.forEach((f) => ctx.M.to(f, { opacity: +f.dataset.g < 3 ? 1 : 0.35, duration: 0.4 }, t)); fs.filter((f) => +f.dataset.g < 3).forEach((f, i) => ctx.M.fromTo(f, { backgroundColor: 'rgba(201,134,42,.35)' }, { backgroundColor: 'rgba(201,134,42,0)', duration: 1.2, immediateRender: false }, t + i * 0.08)); ctx.valu.act(t + 0.4, 'point', 1); return t + 1.4; },
      (t) => { fs.forEach((f) => ctx.M.to(f, { opacity: +f.dataset.g === 3 ? 1 : 0.35, duration: 0.4 }, t)); ctx.valu.act(t + 0.4, 'nod', 1); return t + 1.2; },
      (t) => { ctx.hide(q('.m6-ledger'), t); const c = q('.m6-tbl'); ctx.show(c, t + 0.3, { y: 24 }); ctx.show(c.querySelectorAll('tbody tr'), t + 0.6, { x: -16, y: 0, st: 0.12, d: 0.4 }); ctx.show(c.querySelector('.m6-tn'), t + 1.5, { y: 8 }); cam(ctx, 'carta', t, { ...CT_CAM.table, shift: 0 }, 2, 'inout'); return t + 2.2; },
    ]);
  },
};

// ---------- d03 · Peso y clase de activo ----------
const d03 = {
  build(ctx, t, S) {
    const legend = POS.map((p) => `<li><i style="background:${p.col}"></i><span>${p.k}</span><b>${pc((100 * p.v) / TOT)}</b></li>`).join('');
    const cls = [['Renta fija', 47.9, '#3d86c6'], ['Renta variable', 48.4, '#D7263D'], ['Efectivo', 3.8, '#9aa8b4']];
    const html = fx({ k: 'El dato que más se vigila', cls: 'm6-d3f', style: 'left:96px;top:300px;width:700px', rows: [`Peso = ${frac('valor de la posición', 'valor total de la cartera')}`, `Cetes: ${frac('$60,600', '$211,900')} = <b class="hot">28.6 %</b>`, `ETF México: ${frac('$56,000', '$211,900')} = <b class="hot">26.4 %</b>`] }) +
      `<div class="card glass cc m6-d3d" style="left:860px;top:300px;width:820px;--cc:#C9862A"><h4>La cartera de Marina · ${money(TOT)}</h4><div class="m6-dw">${donutSVG(POS.map((p) => ({ v: (100 * p.v) / TOT, c: p.col })), { r: 118, w: 50, cls: 'dA' })}<ul class="m6-leg">${legend}</ul></div></div>` +
      `<div class="card glass cc m6-d3c" style="left:96px;top:730px;width:700px;--cc:#1E4FA0"><h4>Por clase de activo: su mezcla real</h4>${stackHTML(cls.map(([k, v, c]) => ({ v, c, k: `${k} ${pc(v)}` })), { cls: 'm6-d3s' })}<p>Ésta es la mezcla que define su riesgo.</p></div>` +
      `<div class="card glass cc m6-d3r" style="left:860px;top:300px;width:820px;--cc:#2E9E5B"><h4>Si las acciones suben 30 % <small>y lo demás se queda igual</small></h4>
        <div class="m6-drift"><div><small>Hoy</small>${stackHTML([{ v: 47.9, c: '#3d86c6' }, { v: 48.4, c: '#D7263D', k: '48.4 %' }, { v: 3.8, c: '#9aa8b4' }])}</div><div><small>Después</small>${stackHTML([{ v: 41.8, c: '#3d86c6' }, { v: 54.9, c: '#D7263D', k: '54.9 %' }, { v: 3.3, c: '#9aa8b4' }])}</div></div>
        <p>El peso de la renta variable <b>crece solo</b>. Vigilarlo es lo que avisa cuándo rebalancear.</p><span class="m6-next">${icon('arrow', 22, 2.2)} Puerto 9 · Rebalanceo</span></div>`;
    const { el, tt, q, qa } = scene(ctx, t, S, { paper: true, pal: 'chart', html });
    return beats(ctx, t, tt, [
      (t) => showFx(ctx, q('.m6-d3f'), t + 0.9, 1),
      (t) => { showRow(ctx, q('.m6-d3f'), 1, t, { hl: 1 }); showRow(ctx, q('.m6-d3f'), 2, t + 0.5, { hl: 1 }); const d = q('.m6-d3d'); ctx.show(d, t + 0.3, { y: 24 }); showDonut(ctx, d.querySelector('svg'), t + 0.6); ctx.show(d.querySelectorAll('.m6-leg li'), t + 0.8, { x: 12, y: 0, st: 0.12, d: 0.4 }); return t + 2.4; },
      (t) => { const c = q('.m6-d3c'); ctx.show(c, t, { y: 24 }); showStack(ctx, c.querySelector('.m6-stack'), t + 0.3); ctx.valu.act(t + 0.8, 'point', 1); return t + 1.6; },
      (t) => { ctx.hide(q('.m6-d3d'), t); const c = q('.m6-d3r'); ctx.show(c, t + 0.3, { y: 24 }); c.querySelectorAll('.m6-stack').forEach((s, i) => showStack(ctx, s, t + 0.6 + i * 0.6)); ctx.show(c.querySelector('.m6-next'), t + 1.8, { x: -10, y: 0 }); ctx.valu.act(t + 1.2, 'nod', 1); return t + 2.6; },
    ]);
  },
};

// ---------- d04 · Costo base y valor de mercado ----------
const d04 = {
  build(ctx, t, S) {
    const html = `<div class="card glass cc m6-esp" style="left:96px;top:300px;width:760px;--cc:#C9A227"><div class="m6-eh"><span class="m6-eic">${icon('bread', 36, 1.8)}</span><div><b>La Espiga</b><small>100 acciones · panadería ficticia</small></div></div>
        <div class="m6-cb"><div class="m6-cbr"><span>Costo base</span><em>100 × $120</em><i class="b1"></i><b>$12,000</b></div><div class="m6-cbr"><span>Valor de mercado</span><em>100 × $135</em><i class="b2"></i><b>$13,500</b></div></div></div>
      <div class="card glass cc m6-gnr" style="left:900px;top:300px;width:760px;--cc:#2E9E5B"><span class="m6-big t-display">+$1,500</span><h4>Ganancia no realizada</h4><p>Existe <b>en papel</b> mientras no vendas.</p><div class="m6-stamp">VENDIDA · <b>realizada</b></div></div>
      ${fx({ k: 'Al vender: el ISR', cls: 'm6-isr', style: 'left:900px;top:640px;width:760px', rows: ['Ganancia = $13,500 − $12,000 = $1,500', 'ISR 10 % × $1,500 = <b class="hot">$150</b>'], note: 'Acciones vendidas en bolsa en México · artículo 129 de la Ley del ISR. Por eso el costo base se guarda siempre.' })}`;
    const { el, tt, q, qa } = scene(ctx, t, S, { pal: 'chart', sets: ['carta'], html, camFrom: { ...CT_CAM.table } });
    cartaSet(ctx, t);
    cam(ctx, 'carta', t + 0.3, { ...CT_CAM.book, az: -20, el: 40, dist: 9, tx: -9.8, shift: 0 }, 3, 'inout');
    const e = q('.m6-esp');
    return beats(ctx, t, tt, [
      (t) => { ctx.show(e, t + 0.9, { y: 24 }); ctx.show(e.querySelectorAll('.m6-cbr'), t + 1.2, { x: -12, y: 0, st: 0.2 }); return t + 2.2; },
      (t) => { grow(ctx, e.querySelectorAll('.m6-cbr i'), t, { d: 0.85, st: 0.5 }); ctx.valu.act(t + 0.6, 'point', 1); return t + 1.6; },
      (t) => { const g = q('.m6-gnr'); ctx.show(g, t, { y: 24 }); ctx.show(g.querySelector('.m6-big'), t + 0.2, { s: 0.6, y: 0, ease: 'back.out(2)' }); ctx.M.set(g.querySelector('.m6-stamp'), { autoAlpha: 0 }, t); ctx.sfx(t + 0.3, 'pop'); return t + 1.4; },
      (t) => { const st = q('.m6-gnr .m6-stamp'); ctx.M.fromTo(st, { autoAlpha: 0, scale: 1.6, rotation: -14 }, { autoAlpha: 1, scale: 1, rotation: -8, duration: 0.5, ease: 'back.out(2)', immediateRender: false }, t); ctx.sfx(t + 0.3, 'boing'); const e2 = showFx(ctx, q('.m6-isr'), t + 0.5, 2); showNote(ctx, q('.m6-isr'), e2); ctx.valu.act(t + 1, 'nod', 1); return e2 + 0.6; },
    ]);
  },
};

// ---------- f02 · Rendimiento total ----------
const f02 = {
  build(ctx, t, S) {
    const html = ccard({ cls: 'm6-f2a', dark: 1, h: 'Lo que subió + lo que te pagaron', ic: 'coins', p: 'Suma el cambio de precio y los <b>dividendos o intereses</b> cobrados en el camino.', style: 'left:96px;top:300px;width:720px' }) +
      fx({ k: 'Rendimiento total', dark: 1, cls: 'm6-f2f', style: 'left:96px;top:540px;width:720px', rows: [`RT = ${frac('P<sub>final</sub> − P<sub>inicial</sub> + dividendos', 'P<sub>inicial</sub>')}`, `La Espiga: ${frac('135 − 120 + 3', '120')} = ${frac('18', '120')} = <b class="hot">15 %</b>`] }) +
      `<div class="card glass-dark cc m6-f2b" style="left:900px;top:300px;width:760px;--cc:#FFD27A"><h4>La historia completa</h4>
        <div class="m6-rt"><div class="m6-rtc"><i class="p" style="height:${12.5 * 18}px"><span>Precio · 12.5 %</span></i><i class="d" style="height:${2.5 * 18}px"><span>Dividendo · 2.5 %</span></i><b>15 %</b><small>rendimiento total</small></div>
        <div class="m6-rtc only"><i class="p" style="height:${12.5 * 18}px"><span>Precio · 12.5 %</span></i><b>12.5 %</b><small>sólo precio</small></div></div></div>`;
    const { el, tt, q, qa } = scene(ctx, t, S, { sets: ['carta'], html, camFrom: { ...CT_CAM.table } });
    cartaSet(ctx, t, { prog: 4 });
    cam(ctx, 'carta', t + 0.3, { ...CT_CAM.table, az: 18, el: 30, dist: 17, tx: 4, tz: 2 }, 3, 'inout');
    return beats(ctx, t, tt, [
      (t) => showCard(ctx, q('.m6-f2a'), t + 1.0),
      (t) => { ctx.valu.act(t + 0.4, 'point', 1); return showFx(ctx, q('.m6-f2f'), t, 1); },
      (t) => { showRow(ctx, q('.m6-f2f'), 1, t, { hl: 1 }); const c = q('.m6-f2b'); ctx.show(c, t + 0.4, { y: 24 }); grow(ctx, c.querySelectorAll('.m6-rtc i'), t + 0.7, { axis: 'y', d: 0.7, st: 0.25 }); ctx.show(c.querySelectorAll('.m6-rtc b, .m6-rtc small'), t + 1.4, { y: 8, st: 0.1 }); ctx.valu.act(t + 1.4, 'nod', 1); return t + 2.4; },
    ]);
  },
};

// ---------- o01 · Ponderado por tiempo o por dinero ----------
const o01 = {
  build(ctx, t, S) {
    const box = (k, v, cls = '') => `<div class="m6-tb ${cls}"><small>${k}</small><b>${v}</b></div>`;
    const html = `<div class="m6-tline" style="left:96px;top:320px;width:1560px">${box('1 de enero', '$100,000')}<span class="m6-ta">+10 %</span>${box('30 de junio', '$110,000')}<span class="m6-ta add">+ $100,000</span>${box('Aporta Marina', '$210,000', 'hot')}<span class="m6-ta dn">−10 %</span>${box('31 de diciembre', '$189,000')}</div>` +
      fx({ k: 'Ponderado por tiempo (lo que piden las GIPS)', dark: 1, cls: 'm6-twr', style: 'left:96px;top:560px;width:760px', rows: ['(1 + 10 %) × (1 − 10 %) − 1', '1.10 × 0.90 − 1 = <b class="hot">−1 %</b>'], note: 'Mide la habilidad del gestor, sin importar cuándo entró el dinero.' }) +
      fx({ k: 'Ponderado por dinero (tu experiencia)', dark: 1, cls: 'm6-mwr', style: 'left:900px;top:560px;width:760px', rows: ['Puso $200,000 · terminó con $189,000', 'Tasa interna de retorno ≈ <b class="hot">−7.3 %</b> al año'], note: 'La diferencia la causó el momento de su aportación: justo antes de la caída.' });
    const { el, tt, q, qa } = scene(ctx, t, S, { pal: 'n0', html, fx: { bokeh: 0.4 } });
    const tl = q('.m6-tline');
    return beats(ctx, t, tt, [
      (t) => { ctx.show(tl, t + 0.9, { y: 10 }); ctx.show([...tl.children].slice(0, 1), t + 1.1, { y: 14 }); return t + 2; },
      (t) => { ctx.show([...tl.children].slice(1), t, { x: -16, y: 0, st: 0.35, d: 0.5 }); ctx.valu.act(t + 1, 'point', 1); return t + 2.6; },
      (t) => { const e = showFx(ctx, q('.m6-twr'), t, 2); showNote(ctx, q('.m6-twr'), e); return e + 0.6; },
      (t) => { const e = showFx(ctx, q('.m6-mwr'), t, 2); showNote(ctx, q('.m6-mwr'), e); ctx.valu.act(t + 0.8, 'think', 1.2); return e + 0.6; },
    ]);
  },
};

// ---------- f03 · Volatilidad ----------
const RA = [6, 9, 7, 10, 8], RB = [25, -12, 18, -5, 14];
const f03 = {
  build(ctx, t, S) {
    const bars = vbarsSVG(RA.flatMap((a, i) => [{ v: a, c: '#3fb6d6', k: i ? '' : '', txt: a + ' %' }, { v: RB[i], c: '#ff7a8a', k: '', txt: RB[i] + ' %' }]), { w: 760, h: 330, min: -15, max: 28, yt: [[-10, '−10 %'], [0, '0'], [10, '10 %'], [20, '20 %']], cls: 'm6-f3b', pad: { b: 40 } });
    const growth = lineChart({ w: 760, h: 340, x0: 0, x1: 5, y0: 95000, y1: 152000, yt: [[100000, '$100k'], [125000, '$125k'], [150000, '$150k']], xt: [[0, 'hoy'], [5, 'año 5']], series: [{ pts: [[0, 100000], [1, 106000], [2, 115540], [3, 123628], [4, 135991], [5, 146870]], col: '#3fb6d6', w: 6, label: 'A · $146,870', ly: 150000 }, { pts: [[0, 100000], [1, 125000], [2, 110000], [3, 129800], [4, 123310], [5, 140573]], col: '#ff7a8a', w: 6, label: 'B · $140,573', ly: 138000 }], pad: { r: 190 } });
    const html = ccard({ cls: 'm6-f3a', dark: 1, h: 'El oleaje de la travesía', ic: 'wave', p: 'La <b>desviación estándar</b> dice qué tanto se alejan los rendimientos de su promedio.', style: 'left:96px;top:300px;width:700px' }) +
      `<div class="card glass-dark cc m6-f3c" style="left:900px;top:300px;width:800px;--cc:#3fb6d6"><h4>Mismo promedio: 8 % al año</h4><div class="m6-lg2"><span><i style="background:#3fb6d6"></i>A · agua tranquila</span><span><i style="background:#ff7a8a"></i>B · tormenta</span></div>${bars}</div>` +
      `<div class="m6-sig" style="left:96px;top:540px;width:700px"><div class="glass-dark"><small>σ de A</small><b class="t-display" style="color:#3fb6d6">1.6</b></div><div class="glass-dark"><small>σ de B</small><b class="t-display" style="color:#ff7a8a">15.8</b></div><p>Mismo promedio, oleaje <b>diez veces mayor</b>.</p></div>` +
      `<div class="card glass-dark cc m6-f3g" style="left:900px;top:300px;width:800px;--cc:#FFD27A"><h4>Con $100,000 · la volatilidad le cobra al interés compuesto</h4>${growth}</div>`;
    const { el, tt, q, qa } = scene(ctx, t, S, { sets: ['sea'], html, camFrom: { ...SEA_CAM.boat } });
    seaSet(ctx, t, { lamp: 1, gulls: 0, wave: 0.15 });
    cam(ctx, 'sea', t + 0.3, { ...SEA_CAM.side, dist: 24, el: 5, shift: -300 }, 3, 'inout');
    const sea = ctx.sets.sea.S;
    return beats(ctx, t, tt, [
      (t) => showCard(ctx, q('.m6-f3a'), t + 1.0),
      (t) => { const c = q('.m6-f3c'); ctx.show(c, t, { y: 24 }); showVbars(ctx, c.querySelector('svg'), t + 0.3, { st: 0.12 }); return t + 2.2; },
      (t) => { ctx.M.to(sea, { wave: 0.95, heel: 8, duration: 2.2, ease: 'inout' }, t); ctx.show(qa('.m6-sig > *'), t + 0.3, { y: 16, st: 0.25 }); ctx.valu.act(t + 0.8, 'shake', 1.4); return t + 2.2; },
      (t) => { ctx.M.to(sea, { wave: 0.3, heel: 0, duration: 2, ease: 'inout' }, t); ctx.hide(q('.m6-f3c'), t); const g = q('.m6-f3g'); ctx.show(g, t + 0.2, { y: 24 }); drawIn(ctx, g.querySelector('svg'), t + 0.5, { d: 1.6 }); ctx.valu.act(t + 1.4, 'nod', 1); return t + 2.6; },
    ]);
  },
};

// ---------- f04 · Índice de Sharpe ----------
const f04 = {
  build(ctx, t, S) {
    const html = citeHTML({ cls: 'm6-f4c', yr: '1966', who: 'William F. Sharpe · «Mutual Fund Performance», Journal of Business', h: 'Nobel de Economía 1990', p: 'Compartido con Harry Markowitz y Merton Miller.', style: 'left:96px;top:300px;width:720px', cc: '#FFD27A', dark: 1 }) +
      ccard({ cls: 'm6-f4q', dark: 1, h: '¿Cuánto rendimiento extra por cada unidad de oleaje?', ic: 'scale', style: 'left:96px;top:610px;width:720px' }) +
      fx({ k: 'Índice de Sharpe', dark: 1, cls: 'm6-f4f', style: 'left:900px;top:300px;width:760px', rows: [`Sharpe = ${frac('R<sub>p</sub> − R<sub>f</sub>', 'σ<sub>p</sub>')}`, '<span class="m6-lbl">arriba: el <b>premio</b> sobre Cetes · abajo: el <b>oleaje</b></span>'] }) +
      `<div class="card glass-dark cc m6-f4ab" style="left:900px;top:570px;width:760px;--cc:#3fb6d6"><div class="m6-ab"><div><h5>A · 12 % · σ 15 %</h5><p>${frac('12 − 7', '15')} = <b>0.33</b></p><i style="--w:33%;--bc:#ff7a8a"></i></div><div class="win"><h5>B · 10 % · σ 6 %</h5><p>${frac('10 − 7', '6')} = <b>0.50</b></p><i style="--w:50%;--bc:#3fb6d6"></i></div></div><small>Cetes al 7 % · B ganó menos, pero pagó más por cada unidad de oleaje.</small></div>`;
    const { el, tt, q, qa } = scene(ctx, t, S, { sets: ['carta'], html, camFrom: { ...CT_CAM.table } });
    cartaSet(ctx, t, { prog: 4 });
    cam(ctx, 'carta', t + 0.3, { ...CT_CAM.table, az: -30, el: 26, dist: 19, tx: 7, tz: 1.5 }, 3, 'inout');
    return beats(ctx, t, tt, [
      (t) => { ctx.show(q('.m6-f4c'), t + 1.0, { y: 24 }); ctx.valu.act(t + 1.6, 'wave', 1.4); return t + 2; },
      (t) => showCard(ctx, q('.m6-f4q'), t),
      (t) => { const e = showFx(ctx, q('.m6-f4f'), t, 2); ctx.valu.act(t + 0.6, 'point', 1); return e; },
      (t) => { const c = q('.m6-f4ab'); ctx.show(c, t, { y: 24 }); grow(ctx, c.querySelectorAll('.m6-ab i'), t + 0.5, { st: 0.4 }); ctx.valu.act(t + 1.2, 'nod', 1); return t + 2; },
    ]);
  },
};

// ---------- f05 · Simulador de Sharpe ----------
const SC = { W: 760, H: 440, P: { l: 70, r: 30, t: 30, b: 60 }, xm: 25, ym: 20 };
const sx = (s) => SC.P.l + (s / SC.xm) * (SC.W - SC.P.l - SC.P.r), sy = (r) => SC.H - SC.P.b - (r / SC.ym) * (SC.H - SC.P.t - SC.P.b);
const SIM_SH = {
  state0: { rA: 12, sA: 15, rB: 10, sB: 6, rf: 7 },
  controls: [
    { k: 'rA', label: 'Rendimiento A', min: 0, max: 20, step: 0.5, fmt: (v) => pc(v), minL: '0 %', maxL: '20 %' },
    { k: 'sA', label: 'Volatilidad A', min: 1, max: 25, step: 0.5, fmt: (v) => pc(v), minL: '1 %', maxL: '25 %' },
    { k: 'rB', label: 'Rendimiento B', min: 0, max: 20, step: 0.5, fmt: (v) => pc(v), minL: '0 %', maxL: '20 %' },
    { k: 'sB', label: 'Volatilidad B', min: 1, max: 25, step: 0.5, fmt: (v) => pc(v), minL: '1 %', maxL: '25 %' },
    { k: 'rf', label: 'Cetes (libre de riesgo)', min: 0, max: 12, step: 0.5, fmt: (v) => pc(v), minL: '0 %', maxL: '12 %' },
  ],
  buttons: [{ label: 'Ejemplo', ic: 'swap', st: { rA: 12, sA: 15, rB: 10, sB: 6, rf: 7 } }],
  steps: [null, { rA: 16 }, { rf: 9 }, { rA: 12, rf: 7, sB: 15 }],
  compute(st) { const A = (st.rA - st.rf) / st.sA, B = (st.rB - st.rf) / st.sB; return { A, B }; },
  render(box, v, st) {
    const f = (x) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(2);
    box.querySelector('.sa').textContent = f(v.A); box.querySelector('.sb').textContent = f(v.B);
    box.querySelector('.ka').classList.toggle('win', v.A > v.B + 0.005); box.querySelector('.kb').classList.toggle('win', v.B > v.A + 0.005);
    const g = box.querySelector('.m6-shg svg');
    const ray = (r, s) => { const k = (r - st.rf) / s, xe = SC.xm, ye = st.rf + k * xe; return `M${sx(0)} ${sy(st.rf)} L${sx(xe)} ${sy(Math.max(-2, Math.min(SC.ym + 2, ye)))}`; };
    g.querySelector('.la').setAttribute('d', ray(st.rA, st.sA)); g.querySelector('.lb').setAttribute('d', ray(st.rB, st.sB));
    const pa = g.querySelector('.pa'), pb = g.querySelector('.pb'), rf = g.querySelector('.rf');
    pa.setAttribute('transform', `translate(${sx(st.sA)} ${sy(st.rA)})`); pb.setAttribute('transform', `translate(${sx(st.sB)} ${sy(st.rB)})`); rf.setAttribute('transform', `translate(${sx(0)} ${sy(st.rf)})`);
  },
};
const f05 = {
  build(ctx, t, S) {
    const grid = [0, 5, 10, 15, 20].map((r) => `<line class="g" x1="${SC.P.l}" x2="${SC.W - SC.P.r}" y1="${sy(r)}" y2="${sy(r)}"/><text class="yt" x="${SC.P.l - 12}" y="${sy(r) + 7}">${r} %</text>`).join('') + [0, 5, 10, 15, 20, 25].map((s) => `<text class="xt" x="${sx(s)}" y="${SC.H - SC.P.b + 34}">${s}</text>`).join('');
    const custom = `<div class="m6-shk" style="left:96px;top:300px;width:560px"><div class="glass-dark m6-sk ka"><small>Sharpe de A</small><b class="sa t-display">0</b></div><div class="glass-dark m6-sk kb"><small>Sharpe de B</small><b class="sb t-display">0</b></div>
        <p class="glass-dark">La <b>pendiente</b> de cada línea, desde Cetes hasta el barco, es su Sharpe: más inclinada, mejor pagada cada ola.</p></div>
      <div class="card glass-dark m6-shg" style="left:700px;top:300px;width:${SC.W + 40}px"><svg viewBox="0 0 ${SC.W} ${SC.H}" width="${SC.W}" height="${SC.H}">${grid}
        <text class="ax2" x="${SC.W - SC.P.r}" y="${SC.H - 8}" style="text-anchor:end">volatilidad (oleaje) →</text><text class="ax2" x="${SC.P.l}" y="20">rendimiento ↑</text>
        <path class="la" stroke="#ff7a8a"/><path class="lb" stroke="#3fb6d6"/>
        <g class="rf"><circle r="9" fill="#FFD27A"/><text x="16" y="6">Cetes</text></g><g class="pa"><circle r="14" fill="#ff7a8a"/><text x="0" y="6">A</text></g><g class="pb"><circle r="14" fill="#3fb6d6"/><text x="0" y="6">B</text></g></svg></div>`;
    return simSlide(ctx, t, S, { ...SIM_SH, custom, ctrlNote: 'Sharpe = (rendimiento − Cetes) ÷ volatilidad · cifras ilustrativas', ctrlCls: 'm6-c5' }, { pal: 'n0', sets: [], kick: partsKick(S), cls: 'm6', intro: (ctx, el, t) => ctx.show([el.querySelector('.m6-shk'), el.querySelector('.m6-shg')], t + 0.9, { y: 24, st: 0.2 }) });
  },
};

// ---------- f06 · Pesos, comisiones y honestidad ----------
const f06 = {
  build(ctx, t, S) {
    const fee = lineChart({ w: 780, h: 270, x0: 0, x1: 20, y0: 80000, y1: 560000, yt: [[100000, '$100k'], [300000, '$300k'], [500000, '$500k']], xt: [[0, 'hoy'], [10, '10 años'], [20, '20 años']],
      series: [{ pts: Array.from({ length: 21 }, (_, y) => [y, 100000 * 1.0875 ** y]), col: '#3fb6d6', w: 6, label: '0.25 % · $535,285', ly: 545000 }, { pts: Array.from({ length: 21 }, (_, y) => [y, 100000 * 1.0725 ** y]), col: '#ff7a8a', w: 6, label: '1.75 % · $405,458', ly: 395000 }], pad: { r: 230 } });
    const W = [['Renta fija', 47.9, 50, '#3d86c6'], ['Renta variable', 48.4, 45, '#D7263D'], ['Efectivo', 3.8, 5, '#9aa8b4']];
    const html = `<div class="card glass-dark cc m6-wt" style="left:96px;top:300px;width:720px;--cc:#3fb6d6"><h4>Peso real contra peso meta <small>meta ilustrativa</small></h4>${W.map(([k, v, m, c]) => `<div class="m6-wr"><span>${k}</span><div class="m6-wbar"><i style="width:${v * 1.6}%;--bc:${c}"></i><em style="left:${m * 1.6}%"></em></div><b>${pc(v)}</b></div>`).join('')}<p>Nada debe crecer de más: es la señal que activa el rebalanceo.</p></div>
      ${ccard({ cls: 'm6-fee', dark: 1, h: 'Comisiones: erosión silenciosa', ic: 'percent', p: 'La CONDUSEF pide <b>investigarlas y vigilarlas</b>: se cobran año tras año, ganes o pierdas.', src: 'CONDUSEF (2022)', style: 'left:96px;top:669px;width:720px' })}
      <div class="card glass-dark cc m6-feeg" style="left:880px;top:300px;width:820px;--cc:#ff7a8a"><h4>$100,000 · 20 años · 9 % bruto</h4>${fee}<p class="m6-gap">La diferencia, <b>$129,827</b>, se la quedó la comisión.</p></div>
      ${citeHTML({ cls: 'm6-gips', yr: '1999', who: 'CFA Institute · Global Investment Performance Standards (GIPS)', h: 'Medir igual, siempre', p: 'Normas voluntarias y mundiales: prohíben mostrar sólo la mejor cuenta o escoger el periodo que más luce.', style: 'left:880px;top:742px;width:820px', cc: '#FFD27A', dark: 1 })}`;
    const { el, tt, q, qa } = scene(ctx, t, S, { sets: ['carta'], html, camFrom: { ...CT_CAM.table } });
    cartaSet(ctx, t, { prog: 4 });
    cam(ctx, 'carta', t + 0.3, { ...CT_CAM.table, az: 24, el: 34, dist: 20, tx: -3, tz: 2 }, 3, 'inout');
    return beats(ctx, t, tt, [
      (t) => { const c = q('.m6-wt'); ctx.show(c, t + 0.9, { y: 24 }); grow(ctx, c.querySelectorAll('.m6-wbar i'), t + 1.2); ctx.show(c.querySelectorAll('.m6-wbar em'), t + 1.9, { y: -6, st: 0.15 }); return t + 2.9; },
      (t) => showCard(ctx, q('.m6-fee'), t),
      (t) => { const g = q('.m6-feeg'); ctx.show(g, t, { y: 24 }); drawIn(ctx, g.querySelector('svg'), t + 0.3, { d: 1.6 }); ctx.show(g.querySelector('.m6-gap'), t + 2.0, { y: 8 }); ctx.valu.act(t + 1.8, 'think', 1.2); return t + 2.8; },
      (t) => { ctx.show(q('.m6-gips'), t, { y: 24 }); ctx.valu.act(t + 0.6, 'nod', 1); return t + 1.4; },
    ]);
  },
};

export default { d02, d03, d04, f02, o01, f03, f04, f05, f06 };
