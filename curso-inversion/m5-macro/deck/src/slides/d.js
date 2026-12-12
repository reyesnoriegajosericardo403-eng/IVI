// Bloque D del M5 · Macro: capítulo 5 ★ «Curva de rendimientos» (modelo de la Fed de Nueva York), capítulo 6 ★
// «Indicadores líderes» (quién avisa primero, NBER) y capítulo 7 «Cierre» (tablero del analista, tres preguntas, fin).
import { ml, icon } from '../ui.js';
import { REFERENCES } from '../content.js';
import { PAL, useSets, cam, setS, ccard, showCard, open, chapterCover, lbOff } from './common.js';
import { CITY_CAM, CITY0 } from '../world/city.js';
import { pRec } from '../model.js';
import { simSlide } from './simslide.js';
import { gaugeSVG, setGauge } from './viz.js';
import { dynButtons } from '../../../../shared/dinamicas.js';

const f1 = (v) => Math.round(v * 10) / 10;
const cityBg = (ctx, t, c = CITY_CAM.right, extra = {}) => { setS(ctx, 'city', t, { ...CITY0, ...extra }, 0.6); cam(ctx, 'city', t + 0.2, c, 1.8); };

// ---------- curva: geometría compartida ----------
const TEN = [[0.25, '3 meses'], [2, '2 años'], [5, '5 años'], [10, '10 años'], [30, '30 años']];
function curveY(T, y3, y10) { if (T <= 10) return y3 + (y10 - y3) * Math.log(T / 0.25) / Math.log(40); return y10 + (y10 - y3) * 0.12; }
function curveSVG(o) {
  const W = o.w, H = o.h, P = { l: 84, r: 40, t: 34, b: 64 };
  const X = (T) => f1(P.l + Math.log(T / 0.25) / Math.log(120) * (W - P.l - P.r));
  const Y = (y) => f1(H - P.b - (y - o.y0) / (o.y1 - o.y0) * (H - P.t - P.b));
  const grid = o.yt.map((y) => `<line class="g" x1="${P.l}" x2="${W - P.r}" y1="${Y(y)}" y2="${Y(y)}"/><text class="yt" x="${P.l - 12}" y="${Y(y) + 7}">${y} %</text>`).join('');
  const xt = TEN.map(([T, n]) => `<text class="xt" x="${X(T)}" y="${H - P.b + 38}">${n}</text>`).join('');
  return { X, Y, P, svg: (inner) => `<svg class="lc curve ${o.cls || ''}" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">${grid}<line class="ax" x1="${P.l}" x2="${W - P.r}" y1="${H - P.b}" y2="${H - P.b}"/>${xt}${inner}</svg>` };
}
const curvePath = (G, y3, y10) => { const pts = []; for (let i = 0; i <= 60; i++) { const T = 0.25 * Math.pow(120, i / 60); pts.push([G.X(T), G.Y(curveY(T, y3, y10))]); } return pts.map(([x, y], i) => (i ? 'L' : 'M') + x + ' ' + y).join(' '); };

// ---------- o07 · Portada del capítulo 5 ----------
const o07 = {
  build(ctx, t) {
    const r = chapterCover(ctx, t, { id: 'o07', n: 5, kick: 'Capítulo 5 · complementario', title: ['Curva de', 'rendimientos'], sub: 'La alarma de recesión más vigilada. Sale del mercado de bonos, el más grande del mundo.', pal: 'lilac', sets: ['city'], camFrom: CITY_CAM.coverIn, chips: ['3 meses contra 10 años', 'Modelo de la Fed de Nueva York', 'Falsas alarmas'] });
    setS(ctx, 'city', r.t0, { ...CITY0, l_bank: 1 }, 0.4);
    cam(ctx, 'city', r.t0 + 0.4, CITY_CAM.cover, 3.6);
    t = ctx.stop(r.ready);
    lbOff(ctx, t);
    cam(ctx, 'city', t + 0.2, { ...CITY_CAM.bank, shift: 420 }, 2.0);
    ctx.valu.act(t + 0.5, 'nod', 1.0);
    return ctx.stop(t + 2.2);
  },
};

// ---------- o08 · ¿Qué es la curva? ----------
const o08 = {
  build(ctx, t) {
    const mini = (cls, y3, y10, title, col) => { const G = curveSVG({ w: 760, h: 380, y0: 2, y1: 6, yt: [2, 4, 6], cls: 'onlight' }); return `<div class="cmini glass ${cls}" style="--cc:${col}"><h5>${title}</h5>${G.svg(`<path class="ln-path" pathLength="1" d="${curvePath(G, y3, y10)}" stroke="${col}" stroke-width="8" fill="none"/>${TEN.map(([T]) => `<circle class="cd" cx="${G.X(T)}" cy="${G.Y(curveY(T, y3, y10))}" r="9" fill="${col}"/>`).join('')}`)}</div>`; };
    const html = `${mini('cn', 2.5, 4.5, 'Normal: más plazo, más tasa', '#2E9E7A')}${mini('ci', 4.75, 3.6, 'Invertida: el corto paga más que el largo', '#E8492F')}
      <div class="risks">${[['drop', 'Riesgo de inflación'], ['percent', 'Riesgo de tasa'], ['lock', 'Riesgo de liquidez']].map(([ic, n]) => `<span class="chip">${icon(ic, 22, 2)}${n}</span>`).join('')}</div>
      <div class="emodel glass"><h5>${icon('doc', 24, 2)} Estrella y Mishkin · Fed de Nueva York, 1996</h5><div class="ems"><span class="em"><b>10 años − 3 meses</b><small>la diferencia</small></span><i>${icon('arrow', 28, 2.2)}</i><span class="em"><b>Modelo probit</b><small>una fórmula sencilla</small></span><i>${icon('arrow', 28, 2.2)}</i><span class="em hot"><b>Probabilidad de recesión</b><small>en los próximos 12 meses</small></span></div></div>
      ${ccard({ cls: 'cwhy', style: 'left:1000px;top:770px;width:840px', cc: '#E8492F', ic: 'alert', h: '¿Por qué asusta?', p: 'El mercado espera que el banco central tenga que <b>bajar tasas</b> más adelante, normalmente porque viene una desaceleración.' })}`;
    const { el, tt, q } = open(ctx, t, { id: 'o08', title: '¿Qué es la curva de rendimientos?', kick: 'Curva · complementario', pal: 'lilac', sets: ['city'], html });
    cityBg(ctx, t, { ...CITY_CAM.wide, shift: 0, dist: 40 }, { act: 0.5 });
    const cn = q('.cn'), ci = q('.ci');
    ctx.show(cn, t + 0.9, { x: -30, y: 0 });
    ctx.M.fromTo(cn.querySelector('.ln-path'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.6, ease: 'inout', immediateRender: false }, t + 1.2);
    ctx.show([...cn.querySelectorAll('.cd')], t + 1.3, { s: 0.3, y: 0, st: 0.25, d: 0.4, ease: 'back.out(2)' });
    ctx.show([...q('.risks').children], t + 2.4, { y: 16, st: 0.15 });
    t = ctx.stop(Math.max(tt, t + 3.2));
    ctx.show(ci, t, { x: 30, y: 0 });
    ctx.M.fromTo(ci.querySelector('.ln-path'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.6, ease: 'inout', immediateRender: false }, t + 0.3);
    ctx.show([...ci.querySelectorAll('.cd')], t + 0.4, { s: 0.3, y: 0, st: 0.25, d: 0.4, ease: 'back.out(2)' });
    ctx.sfx(t + 1.6, 'boing');
    showCard(ctx, q('.cwhy'), t + 1.8);
    ctx.valu.set(t + 1.8, { brow: 1 }, 0.4); ctx.valu.set(t + 3.2, { brow: 0 }, 0.4);
    t = ctx.stop(t + 3.4);
    ctx.hide([q('.cwhy'), q('.risks')], t, 0.4);
    const em = q('.emodel');
    ctx.show(em, t + 0.3, { y: 30 });
    ctx.show([...em.querySelectorAll('.em')], t + 0.7, { x: -20, y: 0, st: 0.3, d: 0.5 });
    ctx.valu.act(t + 1.0, 'nod', 1.0);
    return ctx.stop(t + 2.4);
  },
};

// ---------- o09 · Simulador de la curva y el modelo de la Fed de Nueva York ----------
const o09 = {
  build(ctx, t, S) {
    const G = curveSVG({ w: 1020, h: 470, y0: 1, y1: 7, yt: [1, 3, 5, 7] });
    const zones = [[0, 0.3, '#2E9E7A'], [0.3, 1, '#E8492F']];
    const custom = `<div class="ycurve glass-dark" data-hot><h5>${icon('chart', 24, 2)} Curva de bonos del gobierno <small class="cst">Normal</small></h5>${G.svg(`<path class="carea" d=""/><path class="cline" d=""/>${TEN.map((x, i) => `<g class="cpt" data-i="${i}"><circle r="11"/><text dy="-20"></text></g>`).join('')}<line class="spr" x1="0" x2="0" y1="0" y2="0"/><text class="sprt"></text>`)}</div>
      <div class="prec glass-dark" data-hot><h5>${icon('alert', 24, 2)} Probabilidad de recesión <small>en 12 meses</small></h5><div class="pg">${gaugeSVG({ w: 460, zones, ticks: [[0, '0 %'], [0.3, '30 %'], [1, '100 %']] })}<b class="pv">0 %</b></div>
        <div class="pf"><span>Diferencia 10 años − 3 meses</span><b class="pd">+2.00</b></div><p class="pfx">P = Φ(−0.5333 − 0.6330 × diferencia)</p><span class="pz"></span></div>`;
    const sim = {
      kind: 'custom', custom, state0: { y10: 4.5, y3: 2.5 }, stepDur: 2.2,
      controls: [{ k: 'y3', label: 'Letra a 3 meses', min: 0.5, max: 7, step: 0.05, unit: ' %', dec: 2 }, { k: 'y10', label: 'Bono a 10 años', min: 0.5, max: 7, step: 0.05, unit: ' %', dec: 2 }],
      buttons: [{ label: 'Normal', st: { y10: 4.5, y3: 2.5 } }, { label: 'Plana', st: { y10: 4, y3: 4 } }, { label: 'Invertida', st: { y10: 3.6, y3: 4.75 } }],
      steps: [{ y10: 4.5, y3: 2.5 }, { y10: 3.6, y3: 4.75 }, { y10: 4, y3: 4 }, null],
      compute: (st) => { const s = st.y10 - st.y3; return { s, p: pRec(s) }; },
      render: (box, v, st) => {
        const inv = v.s < -0.1, flat = Math.abs(v.s) <= 0.35;
        const col = inv ? '#ff6b6b' : flat ? '#F2A33A' : '#5fd39a';
        const d = curvePath(G, st.y3, st.y10), cl = box.querySelector('.cline');
        cl.setAttribute('d', d); cl.style.stroke = col;
        const a = box.querySelector('.carea'); a.setAttribute('d', `${d} L${G.X(30)} ${G.Y(1)} L${G.X(0.25)} ${G.Y(1)} Z`); a.style.fill = col;
        box.querySelectorAll('.cpt').forEach((g, i) => { const T = TEN[i][0], y = curveY(T, st.y3, st.y10); g.setAttribute('transform', `translate(${G.X(T)} ${G.Y(y)})`); g.querySelector('circle').style.fill = col; g.querySelector('text').textContent = y.toFixed(2) + ' %'; });
        const x = G.X(10) + 34, sp = box.querySelector('.spr'); sp.setAttribute('x1', x); sp.setAttribute('x2', x); sp.setAttribute('y1', G.Y(st.y3)); sp.setAttribute('y2', G.Y(st.y10));
        const tx = box.querySelector('.sprt'); tx.setAttribute('x', x + 14); tx.setAttribute('y', (G.Y(st.y3) + G.Y(st.y10)) / 2 + 8); tx.textContent = (v.s >= 0 ? '+' : '−') + Math.abs(v.s).toFixed(2);
        box.querySelector('.cst').textContent = inv ? 'Invertida' : flat ? 'Plana' : 'Normal';
        box.querySelector('.cst').style.color = col;
        setGauge(box.querySelector('.gauge'), v.p);
        box.querySelector('.pv').textContent = (v.p * 100).toFixed(1) + ' %';
        box.querySelector('.pd').textContent = (v.s >= 0 ? '+' : '−') + Math.abs(v.s).toFixed(2) + ' pts';
        const z = box.querySelector('.pz'); z.textContent = v.p >= 0.3 ? 'Por arriba del umbral de 30 %: alerta' : 'Por debajo del umbral de 30 %'; z.className = 'pz ' + (v.p >= 0.3 ? 'dn' : 'up');
      },
    };
    return simSlide(ctx, t, S, sim, { pal: 'lilac', kick: 'Curva · simulador', cls: 'curvesc', sets: ['city'], beatDur: 2.4,
      intro: (ctx, el) => { cityBg(ctx, t, { ...CITY_CAM.wide, shift: 0, dist: 44 }, { act: 0.4 }); ctx.show(el.querySelector('.ycurve'), t + 1.0, { x: -30, y: 0 }); ctx.show(el.querySelector('.prec'), t + 1.2, { x: 30, y: 0 }); },
      beat: (ctx, el, tb, i) => { if (i === 1) { ctx.sfx(tb + 1.6, 'boing'); ctx.valu.set(tb + 1.4, { brow: 1 }, 0.4); } else if (i === 2) ctx.valu.set(tb + 0.3, { brow: 0 }, 0.4); else ctx.valu.act(tb + 0.3, 'point', 1.0); } });
  },
};

// ---------- o10 · Historial y falsas alarmas ----------
const REC = [[1969.9, 1970.9], [1973.9, 1975.2], [1980.0, 1980.5], [1981.5, 1982.9], [1990.5, 1991.2], [2001.2, 2001.9], [2007.9, 2009.5], [2020.1, 2020.3]];
const INV = [[1966.6, 0], [1968.9, 1], [1973.4, 1], [1978.9, 1], [1981.0, 1], [1989.4, 1], [1998.7, 0], [2000.6, 1], [2006.7, 1], [2019.4, 1], [2022.9, 2]];
const o10 = {
  build(ctx, t) {
    const W = 1680, X = (y) => f1(40 + (y - 1964) / (2026 - 1964) * (W - 80));
    const svg = `<svg class="hist" viewBox="0 0 ${W} 300" width="${W}" height="300"><line class="ax" x1="40" x2="${W - 40}" y1="200" y2="200"/>
      ${REC.map(([a, b]) => `<rect class="rec" x="${X(a)}" y="70" width="${Math.max(10, X(b) - X(a))}" height="130"/>`).join('')}
      ${[1970, 1980, 1990, 2000, 2010, 2020].map((y) => `<text class="xt" x="${X(y)}" y="250">${y}</text>`).join('')}
      ${INV.map(([y, k]) => `<g class="inv k${k}" transform="translate(${X(y)} 200)"><line y1="0" y2="-150"/><circle cy="-150" r="13"/>${k === 0 ? '<text y="-176">falsa alarma</text>' : k === 2 ? '<text y="-176">¿?</text>' : ''}</g>`).join('')}</svg>`;
    const html = `<div class="histc glass-dark"><div class="hl2"><span class="r"><i></i>Recesión de EE. UU. (NBER)</span><span class="i"><i></i>Curva invertida (10 años − 3 meses)</span></div>${svg}<p class="hnote">Fechas aproximadas · ilustrativo</p></div>
      <div class="hrows">${[['2000', 'Recesión de 2001'], ['2006-2007', 'Recesión desde diciembre de 2007'], ['mayo de 2019', 'Recesión de 2020'], ['2022-2023', 'Sin recesión declarada (aún)']].map(([a, b]) => `<div class="hr glass-dark"><b>${a}</b><i>${icon('arrow', 22, 2.2)}</i><span>${b}</span></div>`).join('')}</div>
      ${ccard({ cls: 'hwarn', style: 'left:1160px;top:740px;width:680px', dark: true, cc: '#F2A33A', ic: 'hourglass', h: 'Señal de riesgo, no cronómetro', p: 'Falsas alarmas en 1966 y 1998, y un rezago de <b>6 a 24 meses</b>.' })}`;
    const { el, tt, q, qa } = open(ctx, t, { id: 'o10', title: 'Historial y falsas alarmas', kick: 'Curva · complementario', pal: 'n2', sets: [], html, curtain: '#07050c' });
    const hc = q('.histc');
    ctx.show(hc, t + 0.8, { y: 30 });
    ctx.M.fromTo([...hc.querySelectorAll('.rec')], { scaleY: 0 }, { scaleY: 1, transformOrigin: '50% 100%', duration: 0.5, stagger: 0.1, immediateRender: false }, t + 1.2);
    ctx.show([...hc.querySelectorAll('.inv.k1')], t + 2.0, { y: 30, st: 0.12, d: 0.4, ease: 'back.out(2)' });
    t = ctx.stop(Math.max(tt, t + 3.4));
    ctx.show(qa('.hr'), t, { x: -30, y: 0, st: 0.25 });
    ctx.show(hc.querySelector('.inv.k2'), t + 1.0, { y: 30, ease: 'back.out(2)' });
    t = ctx.stop(t + 2.2);
    ctx.show([...hc.querySelectorAll('.inv.k0')], t, { y: 30, st: 0.3, ease: 'back.out(2)' });
    ctx.sfx(t + 0.2, 'boing');
    showCard(ctx, q('.hwarn'), t + 0.6);
    return ctx.stop(t + 2.0);
  },
};

// ---------- o11 · ¿Qué hago con la curva? ----------
const o11 = {
  build(ctx, t) {
    const html = `${ccard({ cls: 'a1', style: 'left:96px;top:290px;width:820px', cc: '#E8492F', ic: 'alert', h: 'Si se invierte', p: 'Revisa la <b>deuda</b> de las empresas de tu cartera y sube <b>poco a poco</b> los defensivos.' })}
      ${ccard({ cls: 'a2', style: 'left:96px;top:560px;width:820px', cc: '#2E9E7A', ic: 'check', h: 'Cuando se normaliza', p: 'Mantén la disciplina de largo plazo. No intentes adivinar el fondo.' })}
      <div class="world glass"><h5>${icon('globe', 24, 2)} El modelo también se usa en</h5><div class="chips">${['Eurozona', 'Reino Unido', 'Canadá', 'Japón', 'Emergentes'].map((c) => `<span class="chip">${c}</span>`).join('')}</div><p>Para México importa la curva de <b>Estados Unidos</b>: nuestros ciclos van de la mano.</p></div>`;
    const { el, tt, q } = open(ctx, t, { id: 'o11', title: '¿Qué hago con la curva?', kick: 'Curva · aplicación', pal: 'lilac', sets: ['city'], html, look: 'analyst' });
    cityBg(ctx, t, { ...CITY_CAM.towers, shift: 420 });
    showCard(ctx, q('.a1'), t + 0.9);
    showCard(ctx, q('.a2'), t + 1.4);
    t = ctx.stop(Math.max(tt, t + 2.6));
    const w = q('.world');
    ctx.show(w, t, { x: 30, y: 0 });
    ctx.show([...w.querySelectorAll('.chip')], t + 0.4, { y: 12, st: 0.12 });
    ctx.valu.act(t + 0.8, 'nod', 1.0);
    return ctx.stop(t + 2.0);
  },
};

// ---------- o12 · Portada del capítulo 6 ----------
const o12 = {
  build(ctx, t) {
    const r = chapterCover(ctx, t, { id: 'o12', n: 6, kick: 'Capítulo 6 · complementario', title: ['Indicadores líderes,', 'coincidentes y rezagados'], sub: 'Para anticipar el cambio de fase, en vez de sólo describirlo cuando ya es evidente.', sets: ['city'], camFrom: CITY_CAM.coverIn, chips: ['Antes', 'Durante', 'Después'] });
    setS(ctx, 'city', r.t0, { ...CITY0, act: 0.9 }, 0.4);
    cam(ctx, 'city', r.t0 + 0.4, CITY_CAM.cover, 3.6);
    t = ctx.stop(r.ready);
    lbOff(ctx, t);
    ctx.valu.act(t + 0.4, 'nod', 1.0);
    return ctx.stop(t + 1.8);
  },
};

// ---------- o13 · Antes, durante y después ----------
const o13 = {
  build(ctx, t) {
    const K = [['lead', 'Líderes', 'se mueven antes', '#3FA9F5', 'LEI'], ['co', 'Coincidentes', 'al mismo tiempo', '#D9A441', 'CEI'], ['lag', 'Rezagados', 'después', '#E8632F', 'LAG']];
    const html = `<div class="tline"><i class="tl-bar"></i>${K.map(([k, a, b, c, n], i) => `<div class="tk glass-dark ${k}" style="--cc:${c};left:${120 + i * 560}px"><span class="tkn">${n}</span><b class="t-display">${a}</b><small>${b}</small></div>`).join('')}</div>
      <div class="cb glass-dark"><b>The Conference Board</b> · fundado en 1916 · publica los tres índices cada mes desde 1995 (idea del NBER, años treinta)</div>
      <div class="cex">${ccard({ cls: 'e1', style: 'left:96px;top:760px;width:820px', dark: true, cc: '#D9A441', ic: 'users', h: 'Coincidente', p: 'Empleo, ingreso, ventas y producción industrial.' })}${ccard({ cls: 'e2', style: 'left:1020px;top:760px;width:820px', dark: true, cc: '#E8632F', ic: 'hourglass', h: 'Rezagado', p: 'Duración del desempleo e inventarios. La <b>tasa de desempleo</b> es un rezagado clásico.' })}</div>`;
    const { el, tt, q, qa } = open(ctx, t, { id: 'o13', title: 'Antes, durante y después', kick: 'Indicadores líderes', sets: ['city'], html });
    cityBg(ctx, t, { ...CITY_CAM.wide, shift: 0, dist: 42 });
    ctx.M.fromTo(q('.tl-bar'), { scaleX: 0 }, { scaleX: 1, transformOrigin: '0 50%', duration: 1.4, ease: 'inout', immediateRender: false }, t + 0.8);
    ctx.show(qa('.tk'), t + 1.0, { y: 30, st: 0.35, s: 0.92, ease: 'back.out(1.6)' });
    t = ctx.stop(Math.max(tt, t + 2.8));
    ctx.show(q('.cb'), t, { y: 20 });
    t = ctx.stop(t + 1.4);
    showCard(ctx, q('.e1'), t);
    showCard(ctx, q('.e2'), t + 0.4);
    return ctx.stop(t + 1.8);
  },
};

// ---------- o14 · Los diez del índice líder ----------
const LEI10 = [['clock', 'Horas semanales en manufactura'], ['users', 'Solicitudes iniciales de seguro de desempleo'], ['cart', 'Nuevos pedidos de bienes de consumo'], ['doc', 'Índice de nuevos pedidos (ISM)'], ['truck', 'Pedidos de bienes de capital'], ['home', 'Permisos de construcción de vivienda'], ['chart', 'Precio de las acciones (S&P 500)', 1], ['card', 'Índice líder de crédito'], ['percent', 'Diferencial de tasas (la curva)', 1], ['spark', 'Expectativas de los consumidores']];
const o14 = {
  build(ctx, t) {
    const html = `<div class="lei10">${LEI10.map(([ic, n, k], i) => `<div class="lc10 glass-dark ${k ? 'key' : ''}"><span class="li">${icon(ic, 32, 1.8)}</span><b>${n}</b><i class="ln">${i + 1}</i></div>`).join('')}</div>
      <div class="why glass-dark lq"><b>La bolsa y los bonos</b> no sólo reflejan la economía: la <b>anticipan</b>.</div>`;
    const { el, tt, q, qa } = open(ctx, t, { id: 'o14', title: 'Los diez del índice líder', kick: 'Indicadores líderes · LEI', sets: ['city'], html });
    cityBg(ctx, t, { ...CITY_CAM.wide, shift: 0, dist: 44 }, { act: 0.5 });
    const c = qa('.lc10');
    ctx.show(c, t + 0.9, { y: 24, s: 0.92, st: 0.09, d: 0.45, ease: 'back.out(1.6)' });
    t = ctx.stop(Math.max(tt, t + 2.6));
    ctx.dim(c.filter((x) => !x.classList.contains('key')), t, 0.3);
    c.filter((x) => x.classList.contains('key')).forEach((x, i) => { ctx.M.to(x, { scale: 1.08, duration: 0.5, ease: 'back.out(2)' }, t + 0.2 + i * 0.3); x.classList.add('glow'); });
    ctx.show(q('.lq'), t + 0.9, { y: 20 });
    ctx.valu.act(t + 0.8, 'point', 1.0);
    return ctx.stop(t + 2.2);
  },
};

// ---------- o15 · Quién avisa primero (simulador propio) ----------
const LW = 1180, LH = 480, LP = { l: 60, r: 30, t: 40, b: 60 };
const LX = (m) => f1(LP.l + m / 36 * (LW - LP.l - LP.r)), LY = (v) => f1(LH - LP.b - (v - 88) / (112 - 88) * (LH - LP.t - LP.b)), UY = (u) => f1(LH - LP.b - (u - 3) / 6 * (LH - LP.t - LP.b));
const lvl = (m, pk, tr, up = 0.3, dn = 1.1, rc = 0.6) => (m <= pk ? 100 + up * m : m <= tr ? 100 + up * pk - dn * (m - pk) : 100 + up * pk - dn * (tr - pk) + rc * (m - tr));
const unemp = (m) => (m <= 19 ? 4 - 0.01 * m : m <= 31 ? 3.81 + 0.36 * (m - 19) : 3.81 + 0.36 * 12 - 0.16 * (m - 31));
const leiAt = (m, lead) => lvl(m, 18 - lead, 26 - lead + 2) + Math.sin(m * 1.3) * 0.35;
const o15 = {
  build(ctx, t, S) {
    const custom = `<div class="leisim glass-dark" data-hot><div class="lleg"><span class="a"><i></i>Índice líder (LEI)</span><span class="b"><i></i>Índice coincidente (CEI)</span><span class="c"><i></i>Desempleo · rezagado (sube = peor)</span></div>
        <svg class="lc leis" viewBox="0 0 ${LW} ${LH}" width="${LW}" height="${LH}"><defs><clipPath id="lei-clip"><rect class="clipr" x="0" y="0" width="0" height="${LH}"/></clipPath></defs>
          <g class="band"><rect x="${LX(18)}" y="${LP.t}" width="${LX(26) - LX(18)}" height="${LH - LP.t - LP.b}" fill="rgba(255,90,120,.16)"/><text class="bl" x="${(LX(18) + LX(26)) / 2}" y="${LP.t + 30}">Recesión</text></g>
          <line class="ax" x1="${LP.l}" x2="${LW - LP.r}" y1="${LH - LP.b}" y2="${LH - LP.b}"/>${[0, 6, 12, 18, 24, 30, 36].map((m) => `<text class="xt" x="${LX(m)}" y="${LH - LP.b + 38}">mes ${m}</text>`).join('')}
          <g clip-path="url(#lei-clip)"><path class="lpa" d=""/><path class="lpb" d=""/><path class="lpc" d=""/></g>
          <g class="lmk"><line class="lm" y1="${LP.t}" y2="${LH - LP.b}"/><text class="lmt" y="${LP.t + 64}">el LEI avisa</text></g>
          <line class="play" y1="${LP.t - 10}" y2="${LH - LP.b}"/><circle class="pa" r="9"/><circle class="pb" r="9"/><circle class="pc" r="9"/></svg>
        <div class="lread"><span class="lr1"></span><span class="lr2"></span></div></div>`;
    const sim = {
      kind: 'custom', custom, state0: { lead: 7, t: 4 }, stepDur: 3.4,
      controls: [{ k: 'lead', label: 'Adelanto del LEI', min: 4, max: 10, step: 1, fmt: (v) => Math.round(v) + ' meses' }, { k: 't', label: 'Línea de tiempo', min: 0, max: 36, step: 0.5, fmt: (v) => 'mes ' + Math.round(v) }],
      buttons: [{ label: 'Reproducir', st: { t: 36 }, ic: 'play' }, { label: 'Al inicio', st: { t: 0 } }],
      steps: [{ lead: 7, t: 4 }, { t: 15.5 }, { t: 36 }, null],
      compute: (st) => {
        const lead = Math.round(st.lead), m = st.t;
        let run = 0; for (let k = Math.floor(m); k >= 1 && leiAt(k, lead) < leiAt(k - 1, lead) - 0.2; k--) run++;
        return { lead, m, run };
      },
      render: (box, v) => {
        const path = (fn, Y) => Array.from({ length: 73 }, (_, i) => { const m = i / 2; return (i ? 'L' : 'M') + LX(m) + ' ' + Y(fn(m)); }).join(' ');
        box.querySelector('.lpa').setAttribute('d', path((m) => leiAt(m, v.lead), LY));
        box.querySelector('.lpb').setAttribute('d', path((m) => lvl(m, 18, 26), LY));
        box.querySelector('.lpc').setAttribute('d', path(unemp, UY));
        const x = LX(v.m);
        box.querySelector('.clipr').setAttribute('width', x);
        const pl = box.querySelector('.play'); pl.setAttribute('x1', x); pl.setAttribute('x2', x);
        [['.pa', LY(leiAt(v.m, v.lead))], ['.pb', LY(lvl(v.m, 18, 26))], ['.pc', UY(unemp(v.m))]].forEach(([s, y]) => { const c = box.querySelector(s); c.setAttribute('cx', x); c.setAttribute('cy', y); });
        const pk = 18 - v.lead, mk = box.querySelector('.lmk');
        mk.querySelector('.lm').setAttribute('x1', LX(pk)); mk.querySelector('.lm').setAttribute('x2', LX(pk));
        const mt = mk.querySelector('.lmt'); mt.setAttribute('x', LX(pk) - 12); mt.textContent = `el LEI avisa: ${v.lead} meses antes`;
        mk.style.opacity = v.m > pk + 1 ? 1 : 0;
        const r1 = box.querySelector('.lr1'), r2 = box.querySelector('.lr2');
        r1.textContent = v.run ? `LEI: ${v.run} ${v.run === 1 ? 'mes' : 'meses'} seguidos a la baja` : 'LEI: sin caídas seguidas';
        r1.className = 'lr1 ' + (v.run >= 3 ? 'dn' : '');
        r2.textContent = v.m >= 18 && v.m <= 26 ? 'Estamos en recesión: el coincidente cae' : v.m > 26 ? 'La economía se recupera, pero el desempleo sigue alto' : v.run >= 3 ? 'Alerta: desaceleración probable en 6 a 12 meses' : 'Todo parece normal';
        r2.className = 'lr2 ' + (v.run >= 3 || (v.m >= 18 && v.m <= 26) ? 'dn' : v.m > 26 ? 'warn' : 'up');
      },
    };
    return simSlide(ctx, t, S, sim, { kick: 'Indicadores líderes · simulador', cls: 'leisc', sets: ['city'], beatDur: 3.6,
      intro: (ctx, el) => { cityBg(ctx, t, { ...CITY_CAM.wide, shift: 0, dist: 44 }, { act: 0.5 }); ctx.show(el.querySelector('.leisim'), t + 1.0, { y: 30 }); } });
  },
};

// ---------- o16 · Las recesiones del NBER ----------
const NBER = [['1981-82', 16], ['1990-91', 8], ['2001', 8], ['2007-09 · Gran Recesión', 18], ['2020 · COVID', 2]];
const o16 = {
  build(ctx, t) {
    const html = `<div class="nber glass-dark"><h5>${icon('hourglass', 24, 2)} Duración (meses) · NBER</h5>${NBER.map(([n, m]) => `<div class="nb"><span>${n}</span><i style="--w:${(m / 18 * 100).toFixed(1)}%"><b>${m}</b></i></div>`).join('')}</div>
      ${ccard({ cls: 'n1', style: 'left:1180px;top:300px;width:660px', dark: true, cc: '#3FA9F5', ic: 'check', h: 'Avisaron antes', p: 'Según el documento, a todas las precedió una <b>curva invertida</b> y una <b>caída del LEI</b>.' })}
      ${ccard({ cls: 'n2', style: 'left:1180px;top:600px;width:660px', dark: true, cc: '#F2A33A', ic: 'scale', h: 'Ninguno es infalible', p: 'Se <b>combinan</b> y se usan para ajustar poco a poco, nunca para apostar todo.' })}`;
    const { el, tt, q } = open(ctx, t, { id: 'o16', title: 'Las recesiones del NBER', kick: 'Indicadores líderes · historial', sets: ['city'], html });
    cityBg(ctx, t, { ...CITY_CAM.left, shift: -420 }, { act: 0.4 });
    const nb = q('.nber');
    ctx.show(nb, t + 0.9, { x: -30, y: 0 });
    ctx.M.fromTo([...nb.querySelectorAll('.nb i')], { scaleX: 0 }, { scaleX: 1, transformOrigin: '0 50%', duration: 0.8, stagger: 0.25, ease: 'out', immediateRender: false }, t + 1.2);
    t = ctx.stop(Math.max(tt, t + 2.8));
    showCard(ctx, q('.n1'), t);
    showCard(ctx, q('.n2'), t + 0.6);
    ctx.valu.act(t + 1.0, 'nod', 1.0);
    return ctx.stop(t + 2.2);
  },
};

// ---------- s36 · El tablero del analista ----------
const BOARD = [
  ['Ciclo económico', '¿En qué fase estamos? PIB, empleo, utilidades', 'NBER · INEGI', 'Dos trimestres de PIB a la baja y desempleo al alza'],
  ['Indicadores', 'PIB, inflación, tasas, desempleo', 'INEGI · Banxico · BEA · BLS · Fed', 'Inflación lejos de la meta; tasa real muy alta o negativa'],
  ['Eventos', 'Geopolítica, petróleo, regulación, recompras, flujos', 'Noticias · OPEP · reguladores · S&P DJI · ICI', 'Choque de energía o una regla nueva en tu sector'],
  ['Macro → empresa', 'Sector, poder de fijación de precios, deuda', 'Reportes de la empresa (BMV, 10-K)', 'Cobertura de intereses menor a 3 veces'],
  ['Curva de rendimientos', 'Diferencia 10 años − 3 meses', 'Fed de Nueva York · Tesoro', 'Diferencia negativa: curva invertida', 1],
  ['Indicadores líderes', 'LEI, CEI y rezagados', 'The Conference Board', 'El LEI cae varios meses seguidos', 1],
];
const s36 = {
  build(ctx, t) {
    const html = `<div class="mtab glass-dark"><div class="mh"><span>Parte</span><span>Qué revisar</span><span>Dónde consultarlo</span><span class="al">Señal de alerta</span></div>
      ${BOARD.map(([a, b, c, d, o]) => `<div class="mr"><b>${a}${o ? ' <i class="star">★</i>' : ''}</b><span>${b}</span><span>${c}</span><span class="al">${d}</span></div>`).join('')}</div>
      <div class="mfreq"><span class="chip">${icon('clock', 22, 2)} Cada semana o cada mes</span><span class="chip">${icon('x', 22, 2)} Nunca una pieza aislada</span></div>`;
    const { el, tt, q, qa } = open(ctx, t, { id: 's36', title: 'El tablero del analista', kick: 'Cierre · tabla maestra', pal: 'navy', sets: [], html, curtain: '#04111b', look: 'analyst' });
    const mt = q('.mtab');
    ctx.show(mt, t + 0.8, { y: 30 });
    ctx.show(qa('.mr'), t + 1.1, { x: -24, y: 0, st: 0.16, d: 0.45 });
    t = ctx.stop(Math.max(tt, t + 2.8));
    ctx.M.to(qa('.mtab .al'), { color: '#ffb199', duration: 0.5, stagger: 0.06 }, t);
    mt.classList.add('alerts');
    ctx.show([...q('.mfreq').children], t + 0.6, { y: 16, st: 0.2 });
    ctx.valu.act(t + 0.8, 'nod', 1.0);
    return ctx.stop(t + 2.2);
  },
};

// ---------- s37 · Tres preguntas ----------
const Q3 = [['zigzag', '¿En qué fase del ciclo probablemente estamos?', '#3FA9F5'], ['chart', '¿Qué dicen los indicadores y el mercado sobre hacia dónde va la economía?', '#D9A441'], ['alert', '¿Qué podría cambiar el panorama sin avisar: geopolítica, regulación o flujos?', '#E8632F']];
const s37 = {
  build(ctx, t) {
    const html = `<div class="q3">${Q3.map(([ic, txt, col], i) => `<div class="q3c glass-dark" style="--cc:${col}"><span class="q3n t-display">${i + 1}</span><p>${txt}</p></div>`).join('')}</div>
      <div class="why glass-dark q3f">La macro no elimina la incertidumbre, pero te deja decidir <b>con los ojos abiertos</b>.</div>`;
    const { el, tt, q, qa } = open(ctx, t, { id: 's37', title: 'Tres preguntas para cualquier momento', kick: 'Cierre · conclusión', pal: 'navy', sets: ['city'], html });
    cityBg(ctx, t, { ...CITY_CAM.cover, shift: 0, dist: 40 }, { lt: 0 });
    const c = qa('.q3c');
    ctx.show(c[0], t + 0.9, { y: 40, s: 0.92, ease: 'back.out(1.6)' });
    t = ctx.stop(Math.max(tt, t + 2.0));
    ctx.dim(c[0], t, 0.55); ctx.show(c[1], t + 0.1, { y: 40, s: 0.92, ease: 'back.out(1.6)' });
    t = ctx.stop(t + 1.4);
    ctx.dim(c[1], t, 0.55); ctx.show(c[2], t + 0.1, { y: 40, s: 0.92, ease: 'back.out(1.6)' });
    ctx.show(q('.q3f'), t + 1.0, { y: 20 });
    ctx.valu.act(t + 1.2, 'cheer', 1.0);
    return ctx.stop(t + 2.4);
  },
};

// ---------- s38 · Lo que sigue + fuentes ----------
const s38 = {
  build(ctx, t) {
    const html = `<div class="nextp">${[['2', 'Análisis fundamental', 'La empresa', 'Estados financieros, razones y valuación: ¿la acción está cara o barata?', 'search', '#D9A441'], ['3', 'Análisis técnico', 'El momento', 'Gráficas, tendencias y señales: ¿cuándo comprar o vender?', 'candle', '#2E9E7A']].map(([n, a, b, c, ic, col]) => `<div class="np glass-dark" style="--cc:${col}"><span class="npn">Parte ${n}</span><span class="npi">${icon(ic, 46, 1.7)}</span><b class="t-display">${a}</b><em>${b}</em><small>${c}</small></div>`).join('')}</div>
      <div class="card glass cc refs m5refs" style="left:96px;top:270px;width:1728px;--cc:#0A2B42"><h5>Fuentes (APA)</h5><ol>${REFERENCES.map((r) => `<li>${r}</li>`).join('')}</ol></div>`;
    const { el, tt, q, qa } = open(ctx, t, { id: 's38', title: 'Lo que sigue', kick: 'Cierre · Módulo 5', pal: 'navy', sets: [], html, curtain: '#04111b' });
    ctx.show(qa('.np'), t + 0.9, { y: 40, st: 0.25, s: 0.94 });
    ctx.valu.act(t + 1.6, 'point', 1.0);
    t = ctx.stop(Math.max(tt, t + 2.4));
    ctx.hide(qa('.np'), t, 0.4);
    const r = q('.refs');
    showCard(ctx, r, t + 0.3);
    ctx.show([...r.querySelectorAll('li')], t + 0.5, { y: 10, st: 0.04, d: 0.35 });
    return ctx.stop(t + 2.0);
  },
};

// ---------- s39 · Fin ----------
const s39 = {
  build(ctx, t) {
    const { M } = ctx;
    const el = ctx.scene('s39', 'cover finale');
    el.innerHTML = `<div class="scrim"></div><div class="brand">In<i>V</i>alue</div><h1 class="t-display">${ml(['FIN'])}</h1><div class="sub">${ml('Ningún indicador es perfecto; combinarlos con disciplina, sí funciona')}</div>
      <div class="mod">${[['zigzag', 'Ciclo'], ['percent', 'Indicadores'], ['globe', 'Eventos'], ['bank', 'Empresa']].map(([ic, a]) => `<span class="chip">${icon(ic, 22)} ${a}</span>`).join('')}</div>
      <div class="next card glass-dark cc" style="--cc:#1A84C4"><div class="hd"><span class="ic">${icon('search', 34, 1.8)}</span><h4>Siguiente · Módulo 5, Parte 2</h4></div><p>Bajamos del clima a la empresa: <b>análisis fundamental</b>. ¡Nos vemos!</p>${dynButtons([{ dyn: 'marcador', label: 'Ver el marcador de hoy', cls: 'ghost' }])}</div>`;
    ctx.palette(t, PAL.n2, 0.8);
    ctx.themeAt(t, 'dark');
    ctx.nightAt(t, true);
    ctx.fxTo(t, { dust: 0.5, bokeh: 0.6 }, 1.0);
    ctx.curtain(t, '#04111b', 0.35, 0.15, 0.7);
    ctx.enter(el, t + 0.3, 0.4);
    const c = ctx.sets.city;
    M.set(c.S, { ...CITY0, night: 1, nightHue: 2, act: 0.95, ind: 0.85, lt: 0 }, t + 0.3);
    cam(ctx, 'city', t + 0.3, CITY_CAM.coverIn, 0.01);
    useSets(ctx, t + 0.3, ['city'], 0.8);
    cam(ctx, 'city', t + 0.4, CITY_CAM.cover, 3.4, 'inout');
    M.fromTo(el.querySelector('.scrim'), { opacity: 0 }, { opacity: 1, duration: 1.2, immediateRender: false }, t + 0.6);
    ctx.show(el.querySelector('.brand'), t + 1.0, { y: -30 });
    const tt = ctx.reveal(el.querySelector('h1'), t + 1.2, { d: 1.2 });
    ctx.reveal(el.querySelector('.sub'), t + 1.8);
    ctx.show([...el.querySelectorAll('.mod .chip')], t + 2.2, { y: 16, st: 0.15 });
    ctx.show(el.querySelector('.next'), t + 2.8, { y: 30 });
    ctx.valu.set(t, { x: 1560, y: 1000, h: 330, yaw: -18, on: 1, tie: 1, lupa: 0, hoodie: 0, phones: 0, chef: 0, apron: 0, follow: 1, sit: 0, brow: 0 }, 0.6);
    ctx.valu.act(t + 2.4, 'wave', 1.8);
    ctx.valu.say(t + 3.0, '¡Gracias! Nos vemos en el <em>análisis fundamental</em>.', { side: 'left', w: 420 });
    return ctx.stop(Math.max(tt, t + 4.0));
  },
};

export default { o07, o08, o09, o10, o11, o12, o13, o14, o15, o16, s36, s37, s38, s39 };
