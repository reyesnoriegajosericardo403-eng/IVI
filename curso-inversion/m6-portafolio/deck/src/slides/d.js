// Bloque D del M6: capítulo 8 «DCA» (noche ámbar: barriles por puerto, Vanguard 68 %, momentos, ejemplo y simulador),
// capítulo 9 «Rebalanceo» (deriva en el canal de boyas, simulador de 10 años, métodos, evidencia y costos) y el cierre
// (llegada al puerto, bitácora del capitán, referencias y «Buen viento»).
import { icon, ml } from '../ui.js';
import { cam, ccard, showCard, useSets, PAL } from './common.js';
import { fx, frac, showFx, showRow, showNote, tileHTML } from './parts.js';
import { simSlide } from './simslide.js';
import { scene, beats, money, pc, src, citeHTML, cartaAt, donutSVG, showDonut, stackHTML, showStack, partsKick, grow, hbarsHTML, showHbar, chainHTML, showChain } from './m6.js';
import { SEA_CAM } from '../world/sea.js';
import { CT_CAM } from '../world/carta.js';
import { lineChart, drawIn } from './viz.js';
import { seaSet } from './a.js';
import { REFERENCES, BLOCKS, CHAPTERS } from '../content.js';
import { flagSVG } from '../flags.js';

const ringSVG = (v, col, txt) => { const R = 84, C = 2 * Math.PI * R, L = (C * v) / 100; return `<svg class="m6-ring big" viewBox="0 0 210 210" width="210" height="210" data-len="${L.toFixed(1)}" data-c="${C.toFixed(1)}"><circle cx="105" cy="105" r="${R}" class="rb" stroke-width="22" fill="none"/><circle class="rf" cx="105" cy="105" r="${R}" stroke="${col}" stroke-width="22" fill="none" stroke-linecap="round" stroke-dasharray="${L.toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 105 105)"/><text x="105" y="120" class="rt">${txt}</text></svg>`; };
const showRing = (ctx, svg, t) => { const L = +svg.dataset.len, C = +svg.dataset.c, c = svg.querySelector('.rf'); ctx.gsap.set(c, { attr: { 'stroke-dasharray': `0 ${C}` } }); ctx.M.fromTo(c, { attr: { 'stroke-dasharray': `0 ${C}` } }, { attr: { 'stroke-dasharray': `${L} ${C}` }, duration: 1.2, ease: 'inout', immediateRender: false }, t); return t + 1.2; };
const PR = [100, 80, 110, 95], UN = PR.map((p) => 2000 / p);

// =====================================================================  Capítulo 8 · DCA (noche)
// barriles: cada barril = 5 unidades (el último, parcial)
const barrels = (u) => { const n = u / 5, full = Math.floor(n), part = n - full; return Array.from({ length: full }, () => '<i></i>').join('') + (part > 0.05 ? `<i class="pt" style="--pt:${(part * 100).toFixed(0)}%"></i>` : ''); };
const c02 = {
  build(ctx, t, S) {
    const html = ccard({ cls: 'm6-c2a', dark: 1, h: 'Una cantidad fija, cada mes', ic: 'calendar', p: 'Inviertes lo mismo cada cierto tiempo, <b>sin importar</b> si el precio está alto o bajo.', style: 'left:96px;top:300px;width:740px', cc: '#FFB25B' }) +
      `<div class="card glass-dark cc m6-brl" style="left:880px;top:300px;width:800px;--cc:#FFB25B"><h4>$2,000 por puerto <small>1 barril = 5 unidades</small></h4><div class="m6-bps">${PR.map((p, i) => `<div class="m6-bp" data-i="${i}"><small>Mes ${i + 1}</small><b class="pz">$${p}</b><div class="m6-brs">${barrels(UN[i])}</div><span>${UN[i].toFixed(UN[i] % 1 ? 2 : 0)} unidades</span></div>`).join('')}</div><p class="m6-tn">Donde están baratos, el mismo dinero carga más barriles.</p></div>` +
      fx({ k: 'Costo promedio', dark: 1, cls: 'm6-c2f', style: 'left:96px;top:540px;width:740px', rows: [`Costo promedio = ${frac('Σ aportaciones', 'Σ unidades compradas')}`] }) +
      ccard({ cls: 'm6-c2p', dark: 1, h: 'Siempre igual o por debajo del precio promedio simple', ic: 'check', p: 'Los meses baratos pesan más. Es una <b>propiedad matemática</b>, no una predicción.', style: 'left:96px;top:760px;width:740px', cc: '#7fe3d0' });
    const { el, tt, q, qa } = scene(ctx, t, S, { sets: ['carta'], html, camFrom: { ...CT_CAM.table } });
    cartaAt(ctx, t, 8);
    cam(ctx, 'carta', t + 0.3, { ...CT_CAM.table, az: 14, el: 40, dist: 17, tx: 3, tz: 0 }, 3, 'inout');
    const b = q('.m6-brl'), bps = b.querySelectorAll('.m6-bp');
    return beats(ctx, t, tt, [
      (t) => showCard(ctx, q('.m6-c2a'), t + 1.0),
      (t) => { ctx.show(b, t, { y: 24 }); bps.forEach((p, i) => { ctx.show(p, t + 0.3 + i * 0.4, { y: 14, d: 0.45 }); ctx.show(p.querySelectorAll('.m6-brs i'), t + 0.5 + i * 0.4, { y: -18, s: 0.6, st: 0.06, d: 0.35, ease: 'back.out(2)' }); }); ctx.show(b.querySelector('.m6-tn'), t + 2.2, { y: 8 }); ctx.sfx(t + 0.9, 'pop'); ctx.valu.act(t + 1.4, 'point', 1); return t + 2.6; },
      (t) => showFx(ctx, q('.m6-c2f'), t, 1),
      (t) => { ctx.valu.act(t + 0.5, 'nod', 1); return showCard(ctx, q('.m6-c2p'), t); },
    ]);
  },
};

// ---------- c03 · Importancia: un problema de conducta ----------
const c03 = {
  build(ctx, t, S) {
    const html = `<div class="card glass-dark cc m6-vg" style="left:96px;top:300px;width:760px;--cc:#FFB25B"><div class="m6-vgr">${ringSVG(68, '#FFB25B', '≈ 68 %')}<div><small>Vanguard · Estados Unidos, Reino Unido y Australia</small><h4>Invertir todo de una vez ganó alrededor de 2 de cada 3 veces</h4></div></div></div>` +
      ccard({ cls: 'm6-c3b', dark: 1, h: '¿Por qué?', ic: 'chart', p: 'Los mercados suben más veces de las que bajan: el dinero invertido de inmediato pasa <b>más tiempo trabajando</b>.', style: 'left:96px;top:590px;width:760px', cc: '#3fb6d6' }) +
      `<div class="card glass-dark cc m6-fix" style="left:96px;top:800px;width:760px;--cc:#E0892B"><span class="m6-fixk">${icon('alert', 24, 2)} Nota sobre el documento</span><p>Menciona un rango de <b>62 a 74 %</b>; en la fuente encontramos alrededor de <b>68 %</b>.</p></div>` +
      ccard({ cls: 'm6-c3c', dark: 1, h: 'Entonces, ¿para qué sirve?', ic: 'shield', p: 'Resuelve un problema de <b>conducta</b>: el miedo a entrar justo antes de una caída, que hace que mucha gente posponga su entrada para siempre.', chips: ['Por partes casi siempre gana a quedarse en efectivo'], style: 'left:900px;top:300px;width:760px', cc: '#7fe3d0' }) +
      ccard({ cls: 'm6-c3d', dark: 1, h: 'La disciplina que sí se ejecuta', ic: 'anchor', p: 'Como vimos con DALBAR: la estrategia perfecta en el papel no sirve si por ansiedad <b>nunca la ejecutas</b>.', style: 'left:900px;top:600px;width:760px', cc: '#FFD27A' });
    const { el, tt, q, qa } = scene(ctx, t, S, { sets: ['sea'], html, camFrom: { ...SEA_CAM.boat } });
    seaSet(ctx, t, { lamp: 1, gulls: 0, wave: 0.25 });
    cam(ctx, 'sea', t + 0.3, { ...SEA_CAM.boat, az: -12, dist: 26, el: 6, shift: 0 }, 3, 'inout');
    const v = q('.m6-vg');
    return beats(ctx, t, tt, [
      (t) => { ctx.show(v, t + 1.0, { y: 24 }); showRing(ctx, v.querySelector('svg'), t + 1.3); ctx.valu.act(t + 2, 'think', 1.2); return t + 2.6; },
      (t) => { showCard(ctx, q('.m6-c3b'), t); showCard(ctx, q('.m6-fix'), t + 0.6); return t + 1.6; },
      (t) => { ctx.valu.act(t + 0.5, 'point', 1); return showCard(ctx, q('.m6-c3c'), t); },
      (t) => { ctx.valu.act(t + 0.5, 'nod', 1); return showCard(ctx, q('.m6-c3d'), t); },
    ]);
  },
};

// ---------- c04 · Momentos de aplicación ----------
const MOM = [['wallet', 'Ingreso recurrente', 'Sueldo o negocio: el DCA no es una elección, es la consecuencia natural de tu flujo.', '#FFB25B'], ['gift', 'Una suma grande y poca tolerancia', 'Herencia o bono: dividir la entrada reduce el arrepentimiento, aun sabiendo que en promedio rinde un poco menos.', '#ff9f6b'], ['alert', 'Mucha incertidumbre', 'Cuando los resultados posibles de entrar de una vez son más dispersos de lo normal.', '#ff7a8a'], ['calendar', 'Híbrido: de 3 a 6 meses', 'Dividir la suma grande en pocas partes: un punto medio entre entrar pronto y entrar con calma.', '#7fe3d0']];
const c04 = {
  build(ctx, t, S) {
    const html = MOM.map(([ic, h, p, c], i) => tileHTML(ic, `<span class="m6-en">${i + 1}</span>${h}`, p, { dark: 1, cls: 'm6-mom', style: `left:${96 + (i % 2) * 560}px;top:${300 + Math.floor(i / 2) * 262}px;width:530px`, cc: c })).join('');
    const { el, tt, q, qa } = scene(ctx, t, S, { sets: ['carta'], html, camFrom: { ...CT_CAM.table } });
    cartaAt(ctx, t, 8);
    cam(ctx, 'carta', t + 0.3, { ...CT_CAM.table, az: -8, el: 44, dist: 15, tx: 6, tz: -1, shift: 380 }, 3, 'inout');
    const ts = qa('.m6-mom');
    return beats(ctx, t, tt, ts.map((c, i) => (t) => { ctx.valu.act(t + 0.5, i % 2 ? 'nod' : 'point', 1); return showCard(ctx, c, t + (i ? 0 : 1.0)); }));
  },
};

// ---------- c05 · Ejemplo: $2,000 al mes ----------
const c05 = {
  build(ctx, t, S) {
    const html = `<div class="card glass-dark cc m6-dca" style="left:96px;top:300px;width:900px;--cc:#FFB25B"><h4>$2,000 al mes en un fondo indexado</h4>
        <div class="m6-dt"><div class="m6-hr"><span>Mes</span><span>Precio</span><span>Unidades</span><span></span></div>${PR.map((p, i) => `<div class="m6-dr" data-i="${i}"><span>${i + 1}</span><span>$${p}</span><b>${UN[i].toFixed(UN[i] % 1 ? 2 : 0)}</b><span class="ub"><i style="width:${(UN[i] / 25) * 100}%"></i></span></div>`).join('')}
        <div class="m6-dr tot"><span>Total</span><span>$8,000</span><b>84.23</b><span></span></div></div></div>` +
      fx({ k: 'El costo promedio', dark: 1, cls: 'm6-c5f', style: 'left:1040px;top:300px;width:640px', rows: [`${frac('$8,000', '84.23 unidades')} ≈ <b class="hot">$94.97</b>`, `Precio promedio simple: ${frac('100 + 80 + 110 + 95', '4')} = $96.25`] }) +
      `<div class="card glass-dark cc m6-c5c" style="left:1040px;top:640px;width:640px;--cc:#7fe3d0"><div class="m6-cmp"><div><small>Costo promedio</small><b>$94.97</b><i style="--w:${(94.97 / 100) * 100}%"></i></div><div><small>Precio promedio</small><b>$96.25</b><i style="--w:${(96.25 / 100) * 100}%"></i></div></div><p>El mes 2, el más barato, compró más unidades.</p></div>`;
    const { el, tt, q, qa } = scene(ctx, t, S, { sets: ['carta'], html, camFrom: { ...CT_CAM.table } });
    cartaAt(ctx, t, 8);
    cam(ctx, 'carta', t + 0.3, { ...CT_CAM.book, dist: 9, el: 44, shift: 0 }, 3, 'inout');
    const d = q('.m6-dca'), rs = d.querySelectorAll('.m6-dr');
    return beats(ctx, t, tt, [
      (t) => { ctx.show(d, t + 1.0, { y: 24 }); ctx.show(d.querySelector('.m6-hr'), t + 1.2, { y: 8 }); ctx.M.set(rs, { autoAlpha: 0 }, t); return t + 2; },
      (t) => { [0, 1, 2, 3].forEach((i) => { ctx.show(rs[i], t + i * 0.45, { x: -14, y: 0, d: 0.4 }); grow(ctx, [rs[i].querySelector('.ub i')], t + 0.2 + i * 0.45, { d: 0.6 }); }); ctx.M.fromTo(rs[1], { backgroundColor: 'rgba(255,178,91,.35)' }, { backgroundColor: 'rgba(255,178,91,0)', duration: 1.4, immediateRender: false }, t + 2); ctx.valu.act(t + 2, 'point', 1); return t + 2.6; },
      (t) => { ctx.show(rs[4], t, { y: 10 }); return showFx(ctx, q('.m6-c5f'), t + 0.3, 1); },
      (t) => { showRow(ctx, q('.m6-c5f'), 1, t); const c = q('.m6-c5c'); ctx.show(c, t + 0.5, { y: 24 }); grow(ctx, c.querySelectorAll('.m6-cmp i'), t + 0.8, { st: 0.3 }); ctx.valu.act(t + 1.4, 'nod', 1); return t + 2; },
    ]);
  },
};

// ---------- c06 · Simulador · El promedio de costo ----------
const DW = 860, DH = 400, DP = { l: 70, r: 70, t: 30, b: 58 }, dsl = (DW - DP.l - DP.r) / 4;
const dX = (i) => DP.l + dsl * i + dsl / 2, dYp = (p) => DH - DP.b - ((p - 30) / 140) * (DH - DP.t - DP.b), dYu = (u) => DH - DP.b - (u / 70) * (DH - DP.t - DP.b);
const SIM_DCA = {
  state0: { p1: 100, p2: 80, p3: 110, p4: 95 },
  controls: [1, 2, 3, 4].map((m) => ({ k: 'p' + m, label: 'Precio mes ' + m, min: 40, max: 160, step: 1, fmt: (v) => '$' + Math.round(v), minL: '$40', maxL: '$160' })),
  buttons: [{ label: 'Ejemplo', ic: 'doc', st: { p1: 100, p2: 80, p3: 110, p4: 95 } }, { label: 'Desplome', ic: 'alert', st: { p2: 50 } }, { label: 'Sube y sube', ic: 'chart', st: { p1: 80, p2: 95, p3: 110, p4: 130 } }],
  steps: [null, { p2: 50 }, { p1: 100, p2: 100, p3: 100, p4: 100 }, { p1: 80, p2: 95, p3: 110, p4: 130 }],
  compute(st) {
    const P = [st.p1, st.p2, st.p3, st.p4], U = P.map((p) => 2000 / p), u = U.reduce((a, b) => a + b, 0), avg = P.reduce((a, b) => a + b, 0) / 4, m = avg;
    const sd = Math.sqrt(P.reduce((a, p) => a + (p - m) ** 2, 0) / 4);
    return { P, U, u, cost: 8000 / u, avg, lump: 8000 / P[0], sd };
  },
  render(box, v) {
    box.querySelector('.k1').textContent = '$' + v.cost.toFixed(2);
    box.querySelector('.k2').textContent = '$' + v.avg.toFixed(2);
    box.querySelector('.k3').textContent = v.u.toFixed(2);
    box.querySelector('.k4').textContent = v.lump.toFixed(2);
    box.querySelector('.m6-win').textContent = v.u > v.lump + 0.05 ? 'Gana el DCA en unidades' : v.lump > v.u + 0.05 ? 'Todo al inicio habría ganado' : 'Empate';
    const g = box.querySelector('svg.m6-dsim');
    v.U.forEach((u, i) => { const r = g.querySelector('.u' + i), y = dYu(u); r.setAttribute('y', y.toFixed(1)); r.setAttribute('height', Math.max(1, DH - DP.b - y).toFixed(1)); g.querySelector('.ut' + i).setAttribute('y', (y - 12).toFixed(1)); g.querySelector('.ut' + i).textContent = u.toFixed(1); });
    g.querySelector('.pl').setAttribute('d', v.P.map((p, i) => `${i ? 'L' : 'M'}${dX(i).toFixed(1)} ${dYp(p).toFixed(1)}`).join(' '));
    v.P.forEach((p, i) => { g.querySelector('.pd' + i).setAttribute('transform', `translate(${dX(i).toFixed(1)} ${dYp(p).toFixed(1)})`); g.querySelector('.pt' + i).textContent = '$' + Math.round(p); });
    g.querySelector('.ac').setAttribute('y1', dYp(v.cost).toFixed(1)); g.querySelector('.ac').setAttribute('y2', dYp(v.cost).toFixed(1));
    g.querySelector('.ap').setAttribute('y1', dYp(v.avg).toFixed(1)); g.querySelector('.ap').setAttribute('y2', dYp(v.avg).toFixed(1));
  },
};
const c06 = {
  build(ctx, t, S) {
    const custom = `<div class="card glass-dark m6-simk m6-dk" style="left:96px;top:300px;width:520px"><small>Costo promedio</small><b class="k1 t-display">$0</b>
        <dl class="m6-kv3"><dt>Precio promedio simple</dt><dd class="k2"></dd><dt>Unidades con DCA</dt><dd class="k3"></dd><dt>Unidades si invierte todo en el mes 1</dt><dd class="k4"></dd></dl><p class="m6-win"></p></div>
      <div class="card glass-dark m6-simg" style="left:680px;top:300px;width:${DW + 40}px"><svg class="m6-dsim" viewBox="0 0 ${DW} ${DH}" width="${DW}" height="${DH}">
        <line class="ax" x1="${DP.l}" x2="${DW - DP.r}" y1="${DH - DP.b}" y2="${DH - DP.b}"/>
        ${[0, 1, 2, 3].map((i) => `<rect class="u${i} ub" x="${(dX(i) - 46).toFixed(1)}" width="92" rx="10"/><text class="ut${i} utx" x="${dX(i).toFixed(1)}"></text><text class="xt" x="${dX(i).toFixed(1)}" y="${DH - DP.b + 34}">Mes ${i + 1}</text>`).join('')}
        <line class="ap" x1="${DP.l}" x2="${DW - DP.r}"/><line class="ac" x1="${DP.l}" x2="${DW - DP.r}"/><path class="pl"/>
        ${[0, 1, 2, 3].map((i) => `<g class="pd${i}"><circle r="11"/><text class="pt${i}" x="0" y="-20"></text></g>`).join('')}
        <g class="lg"><rect x="${DP.l}" y="4" width="18" height="18" rx="4" class="lgu"/><text x="${DP.l + 26}" y="20">unidades</text><line x1="${DP.l + 140}" x2="${DP.l + 170}" y1="13" y2="13" class="lgp"/><text x="${DP.l + 178}" y="20">precio</text><line x1="${DP.l + 270}" x2="${DP.l + 300}" y1="13" y2="13" class="lgc"/><text x="${DP.l + 308}" y="20">costo promedio</text><line x1="${DP.l + 480}" x2="${DP.l + 510}" y1="13" y2="13" class="lga"/><text x="${DP.l + 518}" y="20">precio promedio</text></g></svg></div>`;
    seaSet(ctx, t, { lamp: 1, gulls: 0, wave: 0.3 });
    const sea = ctx.sets.sea;
    const drive = (v) => { sea.S.wave = 0.1 + Math.min(1, v.sd / 30) * 0.8; };
    return simSlide(ctx, t, S, { ...SIM_DCA, drive, custom, ctrlNote: 'Aportación fija de $2,000 al mes · costo promedio = $8,000 ÷ unidades · el oleaje sigue la variación de precios' }, { sets: ['sea'], camFrom: { ...SEA_CAM.boat }, kick: partsKick(S), cls: 'm6', intro: (ctx, el, t) => { ctx.show([el.querySelector('.m6-dk'), el.querySelector('.m6-simg')], t + 0.9, { y: 24, st: 0.2 }); cam(ctx, 'sea', t + 0.3, { ...SEA_CAM.boat, az: -30, dist: 26, el: 8 }, 3, 'inout'); } });
  },
};

// =====================================================================  Capítulo 9 · Rebalanceo
// ---------- r02 · La deriva y el termostato ----------
const r02 = {
  build(ctx, t, S) {
    const html = ccard({ cls: 'm6-r2a', h: 'Ningún portafolio se queda quieto', ic: 'wave', p: 'Si las acciones suben más que los bonos, su peso <b>crece solo</b> y la cartera toma más riesgo sin que lo decidas. En la industria, <i>drift</i>; en el mar, <b>deriva</b>.', style: 'left:96px;top:300px;width:740px', cc: '#2E9E5B' }) +
      chainHTML([['chart', 'Vende', 'lo que creció de más'], ['coins', 'Compra', 'lo que quedó abajo'], ['target', 'Vuelve', 'a la mezcla original']], { cls: 'm6-r2c', style: 'left:96px;top:560px;width:740px' }) +
      `<div class="card glass cc m6-r2d" style="left:900px;top:300px;width:780px;--cc:#2C6FB7"><h4>60/40 sin rebalancear · Vanguard (2022)</h4><div class="m6-dd"><div>${donutSVG([{ v: 60, c: '#D7263D' }, { v: 40, c: '#3d86c6' }], { r: 82, w: 40, cls: 'd1' })}<b>60 / 40</b><small>fin de 1989</small></div><span class="m6-arr">${icon('arrow', 40, 2.4)}</span><div>${donutSVG([{ v: 80, c: '#D7263D' }, { v: 20, c: '#3d86c6' }], { r: 82, w: 40, cls: 'd2' })}<b>≈ 80 / 20</b><small>fin de 2021</small></div></div>
        <p class="m6-tn">El documento usa un caso 2020–2021 que termina en 72/28; no está en el artículo: lo tomamos como ilustración.</p></div>` +
      `<div class="card glass cc m6-thermo" style="left:900px;top:720px;width:780px;--cc:#E0892B"><span class="m6-th">${icon('thermo', 46, 1.8)}</span><div><h4>Es un termostato</h4><p>Devuelve la cartera a su nivel de riesgo, justo cuando un activo subió mucho y podría estar más caro y vulnerable.</p></div></div>`;
    const { el, tt, q, qa } = scene(ctx, t, S, { sets: ['sea'], html, camFrom: { ...SEA_CAM.high } });
    seaSet(ctx, t, { buoys: 1, chan: 1, wave: 0.22, bx: -10, bz: 0, byaw: 0, speed: 0.6 });
    cam(ctx, 'sea', t + 0.3, { ...SEA_CAM.high, el: 30, dist: 34, tx: 2, shift: 0 }, 3, 'inout');
    const sea = ctx.sets.sea.S, d = q('.m6-r2d');
    return beats(ctx, t, tt, [
      (t) => { ctx.M.to(sea, { bx: 8, bz: -7, byaw: 14, duration: 3.4, ease: 'inout' }, t + 0.8); ctx.M.to(sea, { l_bandR: 1, duration: 0.5 }, t + 2.4); return showCard(ctx, q('.m6-r2a'), t + 1.0); },
      (t) => { ctx.M.to(sea, { bx: 14, bz: 0, byaw: -8, duration: 2.4, ease: 'inout' }, t + 0.4); ctx.M.to(sea, { byaw: 0, duration: 0.8 }, t + 2.8); ctx.valu.act(t + 0.6, 'point', 1); return showChain(ctx, q('.m6-r2c'), t); },
      (t) => { ctx.show(d, t, { y: 24 }); showDonut(ctx, d.querySelector('.d1'), t + 0.3); showDonut(ctx, d.querySelector('.d2'), t + 1.1); ctx.show(d.querySelectorAll('.m6-dd b, .m6-dd small, .m6-dd .m6-arr'), t + 0.6, { y: 8, st: 0.15 }); ctx.show(d.querySelector('.m6-tn'), t + 1.8, { y: 8 }); ctx.valu.act(t + 1.6, 'think', 1.2); return t + 2.4; },
      (t) => { const c = q('.m6-thermo'); ctx.show(c, t, { y: 24 }); ctx.M.fromTo(c.querySelector('.m6-th'), { rotation: -14 }, { rotation: 0, duration: 0.9, ease: 'elastic.out(1,0.4)', immediateRender: false }, t + 0.3); ctx.valu.act(t + 0.6, 'nod', 1); return t + 1.4; },
    ]);
  },
};

// ---------- r03 · Simulador · La deriva ----------
const RS = [12, 18, -8, 22, 9, 15, -14, 20, 11, 16], RB = [5, 6, 4, 3, 6, 5, 7, 2, 5, 6];
function drift(rule, th, yrs) {
  let s = 60, b = 40, n = 0, maxd = 0; const pts = [[0, 60]];
  const Y = Math.floor(yrs), fr = yrs - Y;
  for (let y = 0; y < 10; y++) {
    if (y >= Y && !(y === Y && fr > 0)) break;
    const k = y === Y ? fr : 1;
    s *= 1 + (RS[y] / 100) * k; b *= 1 + (RB[y] / 100) * k;
    const w = (100 * s) / (s + b); pts.push([y + k, w]); maxd = Math.max(maxd, Math.abs(w - 60));
    if (k === 1 && (rule === 1 || (rule === 2 && Math.abs(w - 60) > th))) { const v = s + b; s = v * 0.6; b = v * 0.4; n++; pts.push([y + 1, 60]); }
  }
  return { pts, w: (100 * s) / (s + b), n, maxd, v: s + b };
}
const RW = 860, RH = 400, RP = { l: 70, r: 30, t: 30, b: 58 }, rX = (x) => RP.l + (x / 10) * (RW - RP.l - RP.r), rY = (w) => RH - RP.b - ((w - 45) / 30) * (RH - RP.t - RP.b);
const RULES = ['Sin rebalanceo', 'Anual', 'Por umbral'];
const SIM_RB = {
  state0: { rule: 0, th: 5, yrs: 0 },
  instant: ['rule'],
  controls: [{ k: 'th', label: 'Umbral', min: 1, max: 15, step: 1, fmt: (v) => '±' + Math.round(v) + ' pp', minL: '±1', maxL: '±15' }, { k: 'yrs', label: 'Años', min: 0, max: 10, step: 0.1, fmt: (v) => Math.floor(v) + ' años', minL: '0', maxL: '10' }],
  buttons: RULES.map((label, i) => ({ label, ic: ['wave', 'calendar', 'target'][i], st: { rule: i, yrs: 10 } })),
  steps: [null, { rule: 0, yrs: 10 }, { rule: 1 }, { rule: 2, th: 5 }],
  stepDur: 2.2,
  compute(st) { return { ...drift(st.rule, Math.round(st.th), st.yrs), rule: st.rule, th: Math.round(st.th) }; },
  render(box, v, st) {
    box.querySelector('.k1').textContent = pc(v.w);
    box.querySelector('.k2').textContent = v.n;
    box.querySelector('.k3').textContent = v.maxd.toFixed(1) + ' pp';
    box.querySelector('.k4').textContent = RULES[v.rule] + (v.rule === 2 ? ' · ±' + v.th + ' pp' : '');
    box.querySelectorAll('[data-ps]').forEach((b) => b.classList.toggle('on', +b.dataset.ps === v.rule));
    const g = box.querySelector('svg.m6-rsim');
    g.querySelector('.rln').setAttribute('d', v.pts.map(([x, w], i) => `${i ? 'L' : 'M'}${rX(x).toFixed(1)} ${rY(w).toFixed(1)}`).join(' '));
    const th = v.rule === 2 ? v.th : 5;
    g.querySelector('.band').setAttribute('y', rY(60 + th).toFixed(1)); g.querySelector('.band').setAttribute('height', (rY(60 - th) - rY(60 + th)).toFixed(1));
    const last = v.pts[v.pts.length - 1]; g.querySelector('.hdot').setAttribute('transform', `translate(${rX(last[0]).toFixed(1)} ${rY(last[1]).toFixed(1)})`);
  },
};
const r03 = {
  build(ctx, t, S) {
    const grid = [50, 60, 70].map((w) => `<line class="g" x1="${RP.l}" x2="${RW - RP.r}" y1="${rY(w)}" y2="${rY(w)}"/><text class="yt" x="${RP.l - 12}" y="${rY(w) + 7}">${w} %</text>`).join('') + [0, 2, 4, 6, 8, 10].map((x) => `<text class="xt" x="${rX(x)}" y="${RH - RP.b + 34}">${x}</text>`).join('');
    const custom = `<div class="card glass m6-simk m6-rbk" style="left:96px;top:300px;width:520px"><small>Peso final en acciones</small><b class="k1 t-display">60 %</b>
        <dl class="m6-kv3"><dt>Regla</dt><dd class="k4"></dd><dt>Rebalanceos</dt><dd class="k2"></dd><dt>Desviación máxima</dt><dd class="k3"></dd></dl><p class="m6-tn">Meta 60/40 · rendimientos ilustrativos de 10 años</p></div>
      <div class="card glass m6-simg" style="left:680px;top:300px;width:${RW + 40}px"><svg class="m6-rsim" viewBox="0 0 ${RW} ${RH}" width="${RW}" height="${RH}"><rect class="band" x="${RP.l}" width="${RW - RP.l - RP.r}"/>${grid}
        <line class="tg60" x1="${RP.l}" x2="${RW - RP.r}" y1="${rY(60)}" y2="${rY(60)}"/><text class="ax2" x="${RW - RP.r}" y="${RH - 6}" style="text-anchor:end">años →</text><text class="ax2" x="${RP.l}" y="20">peso en acciones ↑</text>
        <path class="rln"/><g class="hdot"><circle r="12"/></g></svg></div>`;
    seaSet(ctx, t, { buoys: 1, chan: 1, wave: 0.2, bx: -14, bz: 0, speed: 0.6, l_bandR: 1, l_bandG: 1 });
    const sea = ctx.sets.sea;
    const drive = (v, st) => { sea.S.bx = -14 + st.yrs * 3.4; sea.S.bz = -(v.w - 60) * 0.84; sea.S.byaw = Math.max(-25, Math.min(25, (v.w - 60) * 2)); };
    return simSlide(ctx, t, S, { ...SIM_RB, drive, custom, ctrlNote: 'El barco navega los 10 años: se sale del canal de boyas (meta ± 5 pp) cuando la mezcla se desvía' }, { pal: 'sky', sets: ['sea'], camFrom: { ...SEA_CAM.high }, kick: partsKick(S), cls: 'm6', beatDur: 2.4, intro: (ctx, el, t) => { ctx.show([el.querySelector('.m6-rbk'), el.querySelector('.m6-simg')], t + 0.9, { y: 24, st: 0.2 }); cam(ctx, 'sea', t + 0.3, { ...SEA_CAM.high, el: 34, dist: 38, tx: 4, tz: 0, shift: 0 }, 3, 'inout'); } });
  },
};

// ---------- r04 · Métodos de rebalanceo ----------
const MET = [['calendar', 'Por calendario', 'Fechas fijas: trimestral, semestral o anual, sin importar cuánto se movió.', '#2C6FB7'], ['target', 'Por umbral', 'Sólo cuando una clase se desvía más de un porcentaje fijo, por ejemplo 5 puntos.', '#E0892B'], ['layers', 'Híbrido', 'Revisa en fechas fijas, pero opera sólo si se pasó del umbral.', '#7C5CC4'], ['coins', 'Con flujos nuevos', 'Dirige las aportaciones (las del DCA) a lo que quedó abajo: sin vender y sin impuestos.', '#2E9E5B']];
const r04 = {
  build(ctx, t, S) {
    const html = MET.map(([ic, h, p, c], i) => tileHTML(ic, h, p, { cls: 'm6-met', style: `left:${96 + i * 394}px;top:330px;width:370px`, cc: c })).join('');
    const { el, tt, q, qa } = scene(ctx, t, S, { sets: ['sea'], html, camFrom: { ...SEA_CAM.wide } });
    seaSet(ctx, t, { buoys: 1, chan: 1, wave: 0.2, bx: 4, speed: 0.5, lhouse: 1 });
    cam(ctx, 'sea', t + 0.3, { ...SEA_CAM.wide, el: 8, dist: 40, ty: -1, shift: 0 }, 3, 'inout');
    const ts = qa('.m6-met');
    return beats(ctx, t, tt, ts.map((c, i) => (t) => { ctx.valu.act(t + 0.5, i % 2 ? 'nod' : 'point', 1); if (i === 3) ctx.M.to(ctx.sets.sea.S, { l_lh: 1, duration: 0.5 }, t + 0.6); return showCard(ctx, c, t + (i ? 0 : 1.0)); }));
  },
};

// ---------- r05 · Lo que dice la evidencia ----------
const STU = [['2010', 'Vanguard · datos de 1926 a 2009', 'No hay frecuencia ni umbral óptimos', 'Mensual, trimestral o anual: resultados ajustados por riesgo parecidos; los costos suben con la frecuencia.', '#2C6FB7'],
  ['2022', 'Vanguard · «Rational rebalancing»', 'Ni muy seguido ni muy espaciado', 'Para quien administra su dinero: revisar una o dos veces al año con un umbral de unos 5 puntos captura casi todo el beneficio.', '#16A085'],
  ['2008', 'Gobind Daryanani · Journal of Financial Planning', 'Rebalanceo oportunista', 'Revisar seguido, operar poco, con bandas de 20 % alrededor de cada peso: el beneficio puede más que duplicarse frente al anual.', '#E0892B'],
  ['2024', 'Vanguard · fondos con fecha objetivo', 'Disparo a 200 pb, regreso a 175 pb', 'Beneficio de 15 a 22 pb al año en acumulación y desviación máxima ≈ 2 %. Requiere vigilancia diaria.', '#7C5CC4']];
const r05 = {
  build(ctx, t, S) {
    const html = STU.map(([yr, who, h, p, c], i) => citeHTML({ cls: 'm6-stu', yr, who, h, p, style: `left:${96 + (i % 2) * 800}px;top:${300 + Math.floor(i / 2) * 290}px;width:770px`, cc: c })).join('');
    const { el, tt, q, qa } = scene(ctx, t, S, { paper: true, pal: 'chart', html, look: 'lupa' });
    const cs = qa('.m6-stu');
    return beats(ctx, t, tt, cs.map((c, i) => (t) => { ctx.show(c, t + (i ? 0 : 1.0), { y: 24 }); ctx.show(c.querySelector('.m6-yr'), t + (i ? 0.2 : 1.2), { s: 0.6, y: 0, ease: 'back.out(2)' }); ctx.valu.act(t + 0.6, i % 2 ? 'nod' : 'think', 1); return t + (i ? 1.2 : 2.2); }));
  },
};

// ---------- r06 · Costos y recomendación práctica ----------
const REC = [['Conservador', 'Con tanta renta fija la deriva es lenta: revisar cada <b>6 o 12 meses</b> suele bastar.', '#1695A8', 'anchor'], ['Moderado', 'Revisión <b>anual</b> con un umbral de referencia de unos <b>5 puntos</b> por clase.', '#E0892B', 'compass'], ['Agresivo', 'La deriva se acumula más rápido: revisar cada <b>6 meses</b> o usar el método híbrido.', '#D7263D', 'sail']];
const r06 = {
  build(ctx, t, S) {
    const html = `<div class="card glass cc m6-r6a" style="left:96px;top:300px;width:1564px;--cc:#2E9E5B"><div class="hd"><span class="ic">${icon('coins', 34, 1.8)}</span><h4>Vender cuesta: comisiones y, a veces, impuestos</h4></div>
        <div class="m6-r6x"><p>En México, vender acciones con ganancia en la bolsa paga <b>10 % de ISR</b> (art. 129 de la Ley del ISR).</p><span class="m6-first">${icon('arrow', 22, 2.2)} Primero, las aportaciones nuevas a lo que quedó abajo</span></div></div>` +
      REC.map(([k, p, c, ic], i) => `<div class="card glass cc m6-rec" style="left:${96 + i * 528}px;top:540px;width:500px;--cc:${c}"><span class="ic">${icon(ic, 34, 1.8)}</span><h4>${k}</h4><p>${p}</p></div>`).join('');
    const { el, tt, q, qa } = scene(ctx, t, S, { sets: ['carta'], pal: 'chart', html, camFrom: { ...CT_CAM.table } });
    cartaAt(ctx, t, 9);
    cam(ctx, 'carta', t + 0.3, { ...CT_CAM.table, az: 10, el: 40, dist: 17, tx: 5, tz: -2 }, 3, 'inout');
    const rs = qa('.m6-rec');
    return beats(ctx, t, tt, [
      (t) => { const c = q('.m6-r6a'); ctx.show(c, t + 1.0, { y: 24 }); ctx.show(c.querySelector('.m6-first'), t + 1.8, { x: -12, y: 0 }); ctx.valu.act(t + 1.6, 'point', 1); return t + 2.4; },
      ...rs.map((c, i) => (t) => { ctx.valu.act(t + 0.5, 'nod', 1); return showCard(ctx, c, t); }),
    ]);
  },
};

// =====================================================================  Cierre
// ---------- z01 · Un proceso sin atajos ----------
const z01 = {
  build(ctx, t, S) {
    const blk = (b, chs, ic) => `<div class="card glass-dark cc m6-zb" style="--cc:${CHAPTERS[chs[0]].color}"><span class="ic">${icon(ic, 34, 1.8)}</span><h4>${BLOCKS[b]}</h4><ul>${chs.map((c) => `<li>${flagSVG(CHAPTERS[c].flag, 30, 21)}<span>${CHAPTERS[c].title}</span></li>`).join('')}</ul></div>`;
    const html = `<div class="m6-zbs" style="left:96px;top:300px;width:1564px">${blk(1, [1, 2, 3, 4], 'target')}${blk(2, [5, 6, 7, 8], 'compass')}${blk(3, [9], 'anchor')}</div>` +
      `<div class="card glass-dark cc m6-zt" style="left:96px;top:780px;width:1300px;--cc:#FFD27A"><span class="ic">${icon('book', 34, 1.8)}</span><p>Ninguna decisión por intuición o por moda: todas desde un <b>método verificable</b>, respaldado por reguladores, universidades y gestoras con datos.</p></div>`;
    const { el, tt, q, qa } = scene(ctx, t, S, { sets: ['carta'], html, camFrom: { ...CT_CAM.overL }, pal: 'n7' });
    const C = ctx.sets.carta;
    ctx.M.set(C.S, { route: 1, pins: 10, lbl: 0, lbl0: 0, one: 10, oneA: 0, hot: 0, hotI: 10, token: 1, follow: 0, prog: 9, book: 1 }, t);
    cam(ctx, 'carta', t + 0.3, { ...CT_CAM.overL, shift: 0, el: 60, dist: 19 }, 3, 'inout');
    ctx.M.to(C.S, { prog: 10, duration: 3, ease: 'inout' }, t + 0.6);
    ctx.M.to(C.S, { hot: 1, oneA: 1, duration: 0.8 }, t + 3.4);
    const bs = qa('.m6-zb');
    return beats(ctx, t, tt, [
      (t) => { ctx.sfx(t + 3.4, 'chime'); ctx.valu.act(t + 3.6, 'wave', 1.6); return t + 4; },
      (t) => { ctx.M.to(C.S, { oneA: 0, lbl: 10, duration: 1.4 }, t); showCard(ctx, bs[0], t + 0.2); showCard(ctx, bs[1], t + 0.8); ctx.show(bs[0].querySelectorAll('li'), t + 0.5, { x: -10, y: 0, st: 0.12 }); ctx.show(bs[1].querySelectorAll('li'), t + 1.1, { x: -10, y: 0, st: 0.12 }); return t + 2.2; },
      (t) => { showCard(ctx, bs[2], t); ctx.show(bs[2].querySelectorAll('li'), t + 0.3, { x: -10, y: 0 }); ctx.valu.act(t + 0.6, 'point', 1); return t + 1.4; },
      (t) => { ctx.valu.act(t + 0.6, 'nod', 1); return showCard(ctx, q('.m6-zt'), t); },
    ]);
  },
};

// ---------- z02 · La bitácora del capitán ----------
const QS = [['¿Cada meta tiene monto, fecha y aportación?', 1], ['¿Tengo mi fondo de emergencia?', 1], ['¿Conozco mi perfil y lo revisé este año?', 2], ['¿Mi bitácora tiene costo base, valor y peso?', 3], ['¿Sé cuánto pago de comisiones?', 4], ['¿Mi mezcla de renta fija y variable va con mi perfil?', 7], ['¿Mi diversificación es real o sólo de nombre?', 6], ['¿Aporto con disciplina?', 8], ['¿Cuándo voy a rebalancear: fecha o umbral?', 9], ['Si contesto las diez: tengo un portafolio, no una colección', 0]];
const z02 = {
  build(ctx, t, S) {
    const html = `<div class="card glass-dark cc m6-log" style="left:96px;top:290px;width:1564px;--cc:#FFD27A"><div class="m6-lgh">${icon('book', 30, 1.8)}<b>La bitácora del capitán</b><small>diez preguntas para revisar tu portafolio</small></div>
      <ol class="m6-qs">${QS.map(([qq, c], i) => `<li data-i="${i}" class="${i === 9 ? 'fin' : ''}"><span class="m6-ck">${icon('check', 22, 3)}</span>${c ? flagSVG(CHAPTERS[c].flag, 28, 20) : ''}<span>${qq}</span></li>`).join('')}</ol></div>`;
    const { el, tt, q, qa } = scene(ctx, t, S, { sets: ['carta'], html, camFrom: { ...CT_CAM.book }, pal: 'n7' });
    ctx.M.set(ctx.sets.carta.S, { route: 1, pins: 10, lbl: 0, one: -1, oneA: 0, hot: 0, token: 1, follow: 0, prog: 10, book: 1 }, t);
    cam(ctx, 'carta', t + 0.3, { ...CT_CAM.book, shift: 0, dist: 8 }, 3, 'inout');
    const li = qa('.m6-qs li'), groups = [[0, 1], [2, 3, 4], [5, 6, 7], [8, 9]];
    return beats(ctx, t, tt, groups.map((g, k) => (t) => { const t0 = t + (k ? 0 : 1.0); if (!k) ctx.show(q('.m6-log'), t0, { y: 24 }); g.forEach((i, j) => { ctx.show(li[i], t0 + 0.3 + j * 0.35, { x: -16, y: 0, d: 0.45 }); ctx.M.fromTo(li[i].querySelector('.m6-ck'), { scale: 0 }, { scale: 1, duration: 0.4, ease: 'back.out(3)', immediateRender: false }, t0 + 0.6 + j * 0.35); }); ctx.sfx(t0 + 0.6, 'tick'); if (k === 3) ctx.valu.act(t0 + 1.2, 'wave', 1.4); return t0 + 0.9 + g.length * 0.35; }));
  },
};

// ---------- z03 · Referencias ----------
const z03 = {
  build(ctx, t, S) {
    const html = `<div class="card glass-dark cc refs m6-refs" data-hot><h5>${icon('doc', 22, 2)} Fuentes (APA) <small>documento del módulo + fuentes oficiales con las que se verificó cada cifra</small></h5><ol>${REFERENCES.map((r) => `<li>${r}</li>`).join('')}</ol></div>`;
    const { el, tt, q } = scene(ctx, t, S, { sets: [], html, pal: 'n7', kick: 'Referencias', look: 'lupa' });
    ctx.show(q('.refs'), t + 0.8, { y: 26 });
    return ctx.stop(Math.max(tt, t + 2.2));
  },
};

// ---------- z04 · Fin del Módulo 6 ----------
const z04 = {
  build(ctx, t) {
    const { M } = ctx;
    const el = ctx.scene('z04', 'cover fin m6fin');
    el.innerHTML = `<div class="scrim"></div><div class="brand">In<i>V</i>alue</div><h1 class="t-display">${ml(['Buen viento', 'y buena travesía'])}</h1>
      <div class="sub">${ml('Fin del Módulo 6 · Portafolio de inversión')}</div><div class="mod"><span class="chip">${icon('target', 22)} A dónde vamos</span><span class="chip">${icon('sail', 22)} Con qué barco</span><span class="chip">${icon('compass', 22)} Por qué ruta</span><span class="chip">${icon('anchor', 22)} Cómo corregir el rumbo</span></div>`;
    ctx.curtain(t, '#05030a', 0.4, 0.15, 0.8);
    ctx.palette(t + 0.2, PAL.n7, 1.0);
    ctx.themeAt(t + 0.3, 'dark'); ctx.nightAt(t + 0.3, true);
    ctx.fxTo(t + 0.3, { bokeh: 0.5, embers: 0.2 }, 1.4);
    ctx.enter(el, t + 0.3, 0.4);
    const s = ctx.sets.sea;
    seaSet(ctx, t + 0.3, { lamp: 1, beam: 1, gulls: 0, wave: 0.3, speed: 0.8, port: 1, portZ: 0, byaw: -20 });
    M.set(s.S, { nightHue: 7 }, t + 0.3); M.to(s.S, { night: 1, duration: 0.8 }, t + 0.3);
    useSets(ctx, t + 0.3, ['sea'], 0.8);
    cam(ctx, 'sea', t + 0.3, { ...SEA_CAM.stern, shift: 300 }, 0.01);
    cam(ctx, 'sea', t + 0.5, { ...SEA_CAM.cover, az: -40, dist: 30, el: 5, shift: 320 }, 5.0, 'inout');
    M.to(s.S, { bx: -6, bz: -8, duration: 6, ease: 'inout' }, t + 0.6);
    ctx.valu.unsay(t);
    M.fromTo(el.querySelector('.scrim'), { opacity: 0 }, { opacity: 1, duration: 1.4, ease: 'inout', immediateRender: false }, t + 0.6);
    ctx.show(el.querySelector('.brand'), t + 1.0, { y: -30 });
    const tt = ctx.reveal(el.querySelector('h1'), t + 1.2, { d: 1.2 });
    ctx.reveal(el.querySelector('.sub'), t + 1.8);
    ctx.show([...el.querySelectorAll('.mod .chip')], t + 2.2, { y: 16, st: 0.15 });
    ctx.valu.set(t, { skipper: 1, lupa: 0, point: 0, think: 0 }, 0.3);
    ctx.valu.to(t + 0.4, { x: 1680, y: 1010, h: 300, yaw: -18 }, 1.2);
    ctx.valu.act(t + 2.4, 'wave', 1.8);
    ctx.sfx(t + 2.4, 'chime');
    return ctx.stop(Math.max(tt, t + 4.6));
  },
};

export default { c02, c03, c04, c05, c06, r02, r03, r04, r05, r06, z01, z02, z03, z04 };
