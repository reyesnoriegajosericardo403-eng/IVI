// Bloque C del M5 · Macro: capítulo 3 «Eventos que también afectan» (geopolítica, petróleo, regulación, recompras,
// flujos, 2022) y capítulo 4 «De la macro a la empresa» (cadena, GICS, dos preguntas, La Espiga, viento).
import { icon } from '../ui.js';
import { cam, setS, ccard, showCard, open, chapterCover, lbOff } from './common.js';
import { CITY_CAM, CITY0 } from '../world/city.js';
import { SECTORS, GRP } from '../sectors.js';
import { reactRate } from '../model.js';
import { citySim, simSlide } from './simslide.js';
import { gaugeSVG, setGauge } from './viz.js';
import { dominoSlide } from './domino.js';
import { pct, money } from './sim.js';

const dom = { build: dominoSlide };

// ---------- s23 · Portada del capítulo 3 ----------
const s23 = {
  build(ctx, t) {
    const r = chapterCover(ctx, t, { id: 's23', n: 3, title: ['Eventos que', 'también afectan'], sub: 'No siempre aparecen en el PIB ni en la inflación, pero mueven precios.', pal: 'dusk', sets: ['city'], camFrom: CITY_CAM.coverIn, chips: ['Geopolítica', 'Regulación', 'Recompras', 'Flujos'] });
    setS(ctx, 'city', r.t0, { ...CITY0 }, 0.4);
    cam(ctx, 'city', r.t0 + 0.4, CITY_CAM.cover, 3.6);
    t = ctx.stop(r.ready);
    lbOff(ctx, t);
    ctx.valu.act(t + 0.4, 'nod', 1.0);
    return ctx.stop(t + 1.6);
  },
};

// ---------- s24 · Geopolítica ----------
const s24 = {
  build(ctx, t) {
    const html = `${ccard({ cls: 'g1', style: 'left:96px;top:290px;width:760px', cc: '#E8632F', ic: 'globe', h: 'Primas de riesgo', p: 'Guerras, tensiones comerciales y sanciones llegan casi siempre por el <b>precio de la energía</b>, que se reparte por costos de producción y transporte.' })}
      <div class="oil73 glass"><h5>${icon('drop', 24, 2)} Embargo de la OPEP · 1973</h5><div class="ob"><div class="obar a"><i></i><span>antes</span></div><div class="obar b"><i></i><span>meses después</span><b>× 4</b></div></div><p>Guerra de Yom Kippur → una década de <b>estanflación</b>. En 2022, la invasión rusa a Ucrania provocó otro choque energético.</p></div>
      ${ccard({ cls: 'g3', style: 'left:96px;top:700px;width:760px', cc: '#3FA9F5', ic: 'flag', h: 'No todo es energía', p: 'Brexit, junio de 2016: la libra se desplomó. Estos choques suelen pegar primero al <b>mercado de divisas</b>.' })}`;
    const { el, tt, q } = open(ctx, t, { id: 's24', title: 'Geopolítica', kick: 'Eventos · geopolítica', pal: 'dusk', sets: ['city'], html });
    setS(ctx, 'city', t, { ...CITY0 }, 0.6);
    cam(ctx, 'city', t + 0.2, CITY_CAM.oil, 1.8);
    setS(ctx, 'city', t + 1.2, { l_oil: 1 }, 0.6);
    showCard(ctx, q('.g1'), t + 0.9);
    t = ctx.stop(Math.max(tt, t + 2.4));
    const o = q('.oil73');
    ctx.show(o, t, { y: 24 });
    ctx.M.fromTo(o.querySelector('.obar.a i'), { scaleY: 0 }, { scaleY: 1, transformOrigin: '50% 100%', duration: 0.6, immediateRender: false }, t + 0.4);
    ctx.M.fromTo(o.querySelector('.obar.b i'), { scaleY: 0 }, { scaleY: 1, transformOrigin: '50% 100%', duration: 1.2, ease: 'back.out(1.4)', immediateRender: false }, t + 0.9);
    setS(ctx, 'city', t + 0.9, { oil: 1 }, 0.6);
    ctx.sfx(t + 1.6, 'boing');
    t = ctx.stop(t + 2.6);
    showCard(ctx, q('.g3'), t);
    setS(ctx, 'city', t, { oil: 0.5 }, 0.8);
    return ctx.stop(t + 1.6);
  },
};

// ---------- s25 · Simulador del petróleo ----------
const s25 = {
  build(ctx, t, S) {
    const sim = citySim({
      state0: { oil: 75, react: 0 }, fin: 'gas',
      controls: [{ k: 'oil', label: 'Petróleo (dólares por barril)', min: 30, max: 150, step: 1, fmt: (v) => 'US$' + Math.round(v) }],
      toggles: [{ k: 'react', label: 'El banco central reacciona' }],
      buttons: [{ label: 'Choque: 130', st: { oil: 130 } }, { label: 'Normal: 75', st: { oil: 75 } }, { label: 'Desplome: 40', st: { oil: 40 } }],
      steps: [{ oil: 75, react: 0 }, { oil: 130 }, { react: 1 }, { oil: 40, react: 0 }],
      econ: (st) => { const pi = 4 + 0.025 * (st.oil - 75), g = 2 - 0.012 * (st.oil - 75), r = st.react ? reactRate(pi) : 7; return { oil: st.oil, pi, g, r, ge: g - 0.3 * (r - 7) }; },
      ctrlNote: 'Cada 10 dólares arriba de 75 suman 0.25 puntos de inflación y restan 0.12 de crecimiento.',
    });
    return simSlide(ctx, t, S, sim, { pal: 'dusk', oil: true });
  },
};

// ---------- s26 · Simulador de regulación ----------
const REG = [['Tecnología', 4], ['Financieras', 2], ['Salud', 8], ['Energía', 6]];
const s26 = {
  build(ctx, t, S) {
    const sim = citySim({
      state0: { sec: 4, hit: 0 }, fin: 'divers', instant: ['sec'],
      controls: [{ k: 'hit', label: 'Golpe regulatorio a las utilidades del sector', min: -60, max: 0, step: 1, minL: '−60 %', maxL: '0 %', fmt: (v) => pct(v, 0) }],
      buttons: REG.map(([n, i]) => ({ label: n, st: { sec: i } })),
      steps: [{ sec: 4, hit: 0 }, { sec: 4, hit: -45 }, { sec: 2, hit: -15 }],
      econ: (st) => ({ shock: { [SECTORS[st.sec].k]: st.hit / 100 } }),
      decorate: (e, st) => { e.focus = st.sec; },
      ctrlNote: 'Sólo cambia una regla: el PIB, la inflación y las tasas se quedan igual.',
    });
    sim.render = (box, v, st) => { box.querySelectorAll('[data-ps]').forEach((b, i) => b.classList.toggle('on', REG[i][1] === st.sec)); };
    return simSlide(ctx, t, S, sim, { pal: 'dusk' });
  },
};

// ---------- s27 · Recompras (simulador propio) ----------
const NI0 = 1000, SH0 = 100;
const s27 = {
  build(ctx, t, S) {
    const grid = `<div class="shares glass" data-hot><h5>${icon('grid', 24, 2)} 100 millones de acciones <small>cada cuadro = 1 millón</small></h5><div class="sgrid">${Array.from({ length: 100 }, (_, i) => `<i data-i="${i}"></i>`).join('')}</div><p class="scount"></p></div>`;
    const eps = `<div class="eps glass" data-hot><h5>${icon('coins', 24, 2)} Utilidad por acción (UPA)</h5>
        <div class="ep"><div class="e0"><small>Antes</small><b>$10.00</b><em>$1,000 millones ÷ 100 millones</em></div><i>${icon('arrow', 30, 2.2)}</i><div class="e1"><small>Ahora</small><b class="u1">$10.00</b><em class="u1s"></em></div></div>
        <div class="split"><span class="sg"></span><span class="sa"></span></div><div class="sl2"><span><i class="g"></i>Crecimiento genuino <b class="tg">0 %</b></span><span><i class="a"></i>Por tener menos acciones <b class="ta">0 %</b></span></div>
        <p class="pr">Precio a 15 veces utilidad: <b class="px">$150.00</b></p></div>
      <div class="recs glass"><h5>${icon('flag', 24, 2)} Récords (S&amp;P Dow Jones Indices)</h5><dl><dt>S&amp;P 500 · 2024</dt><dd>US$942,500 millones · +18.5 %</dd><dt>1.er trimestre 2025</dt><dd>US$293,500 millones · récord</dd><dt>Apple · 2024</dt><dd>US$104,200 millones (716,000 en la década)</dd><dt>Desde 2023</dt><dd>impuesto de 1 % a las recompras en EE. UU.</dd></dl></div>`;
    const sim = {
      kind: 'custom', custom: grid + eps, state0: { buy: 0, ni: 0 },
      controls: [{ k: 'buy', label: 'Acciones recompradas', min: 0, max: 20, step: 0.5, unit: ' %' }, { k: 'ni', label: 'Crecimiento de la utilidad neta', min: -10, max: 20, step: 0.5, fmt: (v) => pct(v, 1) }],
      buttons: [{ label: 'Recompra 10 %', st: { buy: 10 } }, { label: 'Utilidad +8 %', st: { ni: 8 } }],
      steps: [{ buy: 0, ni: 0 }, { buy: 10, ni: 0 }, { buy: 10, ni: 8 }, null],
      compute: (st) => { const sh = SH0 * (1 - st.buy / 100), ni = NI0 * (1 + st.ni / 100), e = ni / sh; return { sh, ni, e, g: (e / 10 - 1) * 100, gen: st.ni, art: (e / 10 - 1) * 100 - st.ni }; },
      render: (box, v, st) => {
        const gone = Math.round(st.buy);
        box.querySelectorAll('.sgrid i').forEach((c, i) => c.classList.toggle('gone', i >= 100 - gone));
        box.querySelector('.scount').textContent = `Quedan ${v.sh.toFixed(1)} millones de acciones`;
        box.querySelector('.u1').textContent = '$' + v.e.toFixed(2);
        box.querySelector('.u1s').textContent = `${money(v.ni)} millones ÷ ${v.sh.toFixed(1)} millones · ${pct(v.g, 1)}`;
        const tot = Math.max(0.1, Math.abs(v.gen) + Math.abs(v.art));
        box.querySelector('.sg').style.width = (Math.abs(v.gen) / tot * 100).toFixed(1) + '%';
        box.querySelector('.sa').style.width = (Math.abs(v.art) / tot * 100).toFixed(1) + '%';
        box.querySelector('.tg').textContent = pct(v.gen, 1); box.querySelector('.ta').textContent = pct(v.art, 1);
        box.querySelector('.px').textContent = '$' + (v.e * 15).toFixed(2);
      },
    };
    return simSlide(ctx, t, S, sim, { pal: 'dusk', cls: 'buyb', intro: (ctx, el) => { ctx.show(el.querySelector('.shares'), t + 1.0, { x: -30, y: 0 }); ctx.show(el.querySelector('.eps'), t + 1.2, { x: 30, y: 0 }); },
      beat: (ctx, el, tb, i) => { if (i === 3) ctx.show(el.querySelector('.recs'), tb + 0.2, { y: 24 }); else ctx.valu.act(tb + 0.3, 'nod', 1.0); } });
  },
};

// ---------- s28 · Flujos de fondos (simulador propio) ----------
const COS = [['Gigante A', 22], ['Gigante B', 18], ['Gigante C', 14], ['Grande D', 11], ['Grande E', 9], ['Mediana F', 7], ['Mediana G', 6], ['Chica H', 5], ['Chica I', 4], ['Chica J', 4]];
const s28 = {
  build(ctx, t, S) {
    const vis = `<div class="flows glass" data-hot><div class="fund"><span>${icon('basket', 40, 1.7)}</span><b>Fondo indexado</b><small class="fin">$20 mil millones al mes</small></div>
        <div class="pipes">${COS.map(([n, w], i) => `<div class="pp" style="--w:${w}"><i class="flow"></i><span class="pn">${n} <small>${w} %</small></span><span class="pb"><s></s></span><b class="pv">$0</b></div>`).join('')}</div></div>
      <div class="ici glass"><h5>${icon('chart', 24, 2)} ICI · 2026</h5><div class="ia"><span class="out">${icon('arrow', 26, 2.2)} Fondos activos: salidas</span><span class="in">${icon('arrow', 26, 2.2)} Fondos indexados: entradas</span></div><p>Las aportaciones al retiro (401(k), AFORES) son una demanda <b>estable</b> a lo largo del ciclo.</p></div>`;
    const sim = {
      kind: 'custom', custom: vis, state0: { flow: 20 },
      controls: [{ k: 'flow', label: 'Entrada de dinero al fondo (mil millones al mes)', min: 0, max: 100, step: 1, fmt: (v) => '$' + Math.round(v) }],
      buttons: [{ label: 'Poco: $10', st: { flow: 10 } }, { label: 'Mucho: $60', st: { flow: 60 } }],
      steps: [{ flow: 10 }, { flow: 60 }, null],
      compute: (st) => ({ flow: st.flow, rows: COS.map(([n, w]) => st.flow * w / 100) }),
      render: (box, v) => {
        box.querySelector('.fin').textContent = `$${Math.round(v.flow)} mil millones al mes`;
        box.querySelectorAll('.pp').forEach((p, i) => { const x = v.rows[i]; p.querySelector('.pb s').style.width = Math.min(100, x / 22 * 100).toFixed(1) + '%'; p.querySelector('.pv').textContent = '$' + x.toFixed(1); p.style.setProperty('--sp', (2.6 - Math.min(2.2, v.flow / 40)).toFixed(2) + 's'); p.classList.toggle('still', v.flow < 1); });
      },
    };
    return simSlide(ctx, t, S, sim, { pal: 'dusk', cls: 'flowsc', intro: (ctx, el) => { ctx.show(el.querySelector('.flows'), t + 1.0, { y: 30 }); },
      beat: (ctx, el, tb, i) => { if (i === 2) ctx.show(el.querySelector('.ici'), tb + 0.2, { y: 24 }); } });
  },
};

// ---------- s29 · 2022: todo junto ----------
const s29 = {
  build(ctx, t, S) {
    const sim = citySim({
      state0: { oil: 75, pi: 4, r: 7 }, fin: 'salary',
      controls: [{ k: 'oil', label: 'Petróleo', min: 30, max: 150, step: 1, fmt: (v) => 'US$' + Math.round(v) }, { k: 'pi', label: 'Inflación', min: 0, max: 12, step: 0.1, unit: ' %' }, { k: 'r', label: 'Tasa de referencia', min: 2, max: 14, step: 0.25, unit: ' %', dec: 2 }],
      buttons: [{ label: '2022 completo', st: { oil: 120, pi: 9, r: 11.5 } }],
      steps: [{ oil: 75, pi: 4, r: 7 }, { oil: 120 }, { pi: 9 }, { r: 11.5 }],
      econ: (st) => { const g = 2 - 0.012 * (st.oil - 75) - 0.08 * (st.pi - 4); return { oil: st.oil, pi: st.pi, r: st.r, g, ge: g - 0.3 * (st.r - 7) }; },
    });
    return simSlide(ctx, t, S, sim, { pal: 'dusk', oil: true, beat: (ctx, el, tb, i) => { if (i === 3) { ctx.show(el.querySelector('.bwrap .hl'), tb + 0.8, { y: 0, s: 0.96 }); ctx.show(el.querySelector('.swrap .hl'), tb + 0.8, { y: 0, s: 0.96 }); ctx.valu.set(tb + 0.6, { brow: 1 }, 0.4); } } });
  },
};

// ---------- s30 · Portada del capítulo 4 ----------
const s30 = {
  build(ctx, t) {
    const r = chapterCover(ctx, t, { id: 's30', n: 4, title: ['De la macro', 'a la empresa'], sub: '¿El entorno fortalece o debilita la tesis de inversión de esta empresa?', sets: ['city'], camFrom: CITY_CAM.coverIn, chips: ['Cadena de transmisión', 'Cíclicos y defensivos', 'Dos preguntas', 'La Espiga'] });
    setS(ctx, 'city', r.t0, { ...CITY0, act: 0.8 }, 0.4);
    cam(ctx, 'city', r.t0 + 0.4, CITY_CAM.cover, 3.6);
    t = ctx.stop(r.ready);
    lbOff(ctx, t);
    ctx.valu.set(t + 0.2, { lupa: 1 }, 0.5, 'back.out(1.6)');
    ctx.valu.act(t + 0.6, 'nod', 1.0);
    return ctx.stop(t + 1.8);
  },
};

// ---------- s31 · Cadena de transmisión ----------
const CHAIN = [['globe', 'Variable macro', 'tasas, inflación, PIB'], ['percent', 'Costo de capital y demanda', 'cuánto cuesta el dinero y cuánto se vende'], ['coins', 'Utilidades', 'lo que gana la empresa'], ['search', 'Valor intrínseco', 'lo que vale por sus flujos'], ['chart', 'Precio de mercado', 'lo que ves en la bolsa']];
const s31 = {
  build(ctx, t) {
    const html = `<div class="tchain">${CHAIN.map(([ic, a, b], i) => `<div class="tc glass-dark"><span class="tci">${icon(ic, 38, 1.8)}</span><b>${a}</b><small>${b}</small><i class="tn">${i + 1}</i></div>${i < CHAIN.length - 1 ? `<i class="ta">${icon('arrow', 30, 2.4)}</i>` : ''}`).join('')}<i class="pulse"></i></div>
      <div class="why glass-dark tq"><b>Pregunta del capítulo:</b> ¿el entorno macroeconómico fortalece o debilita la tesis de esta empresa?</div>
      <div class="textra">${['Ciclo propio de la industria', 'De dónde vienen sus ventas', 'Exposición al tipo de cambio'].map((c) => `<span class="chip">${icon('search', 22, 2)}${c}</span>`).join('')}</div>`;
    const { el, tt, q, qa } = open(ctx, t, { id: 's31', title: 'La cadena de transmisión', kick: 'De la macro a la empresa', sets: ['city'], html, look: 'analyst' });
    setS(ctx, 'city', t, { ...CITY0, lt: 1 }, 0.6);
    cam(ctx, 'city', t + 0.2, { ...CITY_CAM.wide, dist: 36, ty: 3.2, shift: 0 }, 1.8);
    ctx.show(q('.tq'), t + 1.0, { y: 20 });
    t = ctx.stop(Math.max(tt, t + 2.2));
    const tc = qa('.tc'), ta = qa('.ta'), pulse = q('.pulse');
    ctx.hide(q('.tq'), t, 0.3);
    tc.forEach((c, i) => { ctx.show(c, t + 0.3 + i * 0.45, { y: 30, s: 0.92, d: 0.5, ease: 'back.out(1.6)' }); if (ta[i]) ctx.show(ta[i], t + 0.55 + i * 0.45, { x: -14, y: 0, d: 0.35 }); ctx.sfx(t + 0.3 + i * 0.45, 'tick'); });
    ctx.M.fromTo(pulse, { autoAlpha: 0, x: 0 }, { autoAlpha: 1, duration: 0.3, immediateRender: false }, t + 2.8);
    ctx.M.fromTo(pulse, { x: 0 }, { x: 1560, duration: 2.2, ease: 'inout', immediateRender: false }, t + 2.8);
    ctx.M.to(pulse, { autoAlpha: 0, duration: 0.3 }, t + 5.0);
    t = ctx.stop(t + 5.2);
    ctx.show([...q('.textra').children], t, { y: 20, st: 0.15 });
    ctx.valu.act(t + 0.6, 'nod', 1.0);
    return ctx.stop(t + 1.8);
  },
};

// ---------- s32 · Cíclicos, defensivos y sensibles ----------
const s32 = {
  build(ctx, t) {
    const card = (g, txt) => { const G = GRP[g]; return `<div class="gcard glass-dark" data-g="${g}" style="--cc:${G.col}"><b class="t-display">${G.name}</b><p>${txt}</p><div class="chips">${SECTORS.filter((s) => s.grp === g).map((s) => `<span class="chip" style="--sc:${s.col}"><i></i>${s.name}</span>`).join('')}</div></div>`; };
    const html = `<div class="gstack">${card('c', 'Su demanda depende del ingreso y la confianza: crecen y caen fuerte con el ciclo.')}${card('d', 'Cubren necesidades que no se posponen: demanda estable en cualquier fase.')}${card('s', 'Algo de ciclo, con matices propios, como el precio de las materias primas.')}</div>
      <div class="why glass-dark gwarn"><b>Ojo:</b> dentro de un sector defensivo puede haber empresas muy cíclicas, y al revés. Primero la categoría; después el negocio.</div>`;
    const { el, tt, q, qa } = open(ctx, t, { id: 's32', title: 'Cíclicos, defensivos y sensibles', kick: 'De la macro a la empresa · GICS', sets: ['city'], html, look: 'analyst' });
    setS(ctx, 'city', t, { ...CITY0, lt: 1 }, 0.6);
    cam(ctx, 'city', t + 0.2, { ...CITY_CAM.towers, shift: 380 }, 1.8);
    const hi = (g) => Object.fromEntries(SECTORS.map((s, i) => ['h' + i, s.grp === g ? 1.45 : 0.7]));
    const gc = qa('.gcard');
    ['c', 'd', 's'].forEach((g, k) => {
      if (k) ctx.dim(gc.slice(0, k), t, 0.45);
      ctx.show(gc[k], t + (k ? 0.2 : 1.0), { x: -30, y: 0 });
      ctx.show([...gc[k].querySelectorAll('.chip')], t + (k ? 0.6 : 1.4), { y: 12, st: 0.1, d: 0.4 });
      setS(ctx, 'city', t + (k ? 0.2 : 1.0), hi(g), 1.2, 'inout');
      if (k === 2) ctx.show(q('.gwarn'), t + 1.4, { y: 20 });
      t = ctx.stop(k ? t + 2.2 : Math.max(tt, t + 2.6));
    });
    return t;
  },
};

// ---------- s33 · Las dos preguntas (simulador propio) ----------
const CO = [{ k: 'A', name: 'Marca Fuerte', tags: ['Poder de fijación de precios alto', 'Poca deuda'], col: '#2E9E7A', pp: 0.9, vc: 550, fc: 200, debt: 300, spr: 2 }, { k: 'B', name: 'Precio Bajo', tags: ['Compite por precio', 'Mucha deuda'], col: '#E8632F', pp: 0.2, vc: 730, fc: 150, debt: 500, spr: 5 }];
function coCalc(c, pi, r) { const d = (pi - 4) / 100; const sales = 1000 * (1 + c.pp * d), ebit = sales - c.vc * (1 + d) - c.fc * (1 + d), int = c.debt * (r + c.spr) / 100; return { sales, ebit, m: ebit / sales * 100, int, cov: ebit / int }; }
const s33 = {
  build(ctx, t, S) {
    const zones = [[0, 1.5 / 12, '#E8492F'], [1.5 / 12, 3 / 12, '#F2A33A'], [3 / 12, 5 / 12, '#D9A441'], [5 / 12, 1, '#2E9E7A']];
    const cards = CO.map((c) => `<div class="co glass-dark" data-k="${c.k}" style="--cc:${c.col}"><h4 class="t-display">${c.name}</h4><div class="chips">${c.tags.map((x) => `<span class="chip">${x}</span>`).join('')}</div>
        <div class="cm"><small>Margen de operación</small><div class="mb"><s></s></div><b class="mv">0 %</b></div>
        <div class="cg"><small>Cobertura de intereses</small>${gaugeSVG({ w: 300, zones, ticks: [[0, '0×'], [0.25, '3×'], [5 / 12, '5×'], [1, '12×']] })}<b class="gv">0×</b></div>
        <p class="cn"></p></div>`).join('');
    const sim = {
      kind: 'custom', custom: `<div class="cos">${cards}</div>`, state0: { pi: 4, r: 7 },
      controls: [{ k: 'pi', label: 'Inflación de costos', min: 0, max: 14, step: 0.1, unit: ' %' }, { k: 'r', label: 'Tasa de referencia', min: 2, max: 15, step: 0.25, unit: ' %', dec: 2 }],
      buttons: [{ label: 'Inflación 9 %', st: { pi: 9 } }, { label: 'Tasa 11 %', st: { r: 11 } }],
      steps: [{ pi: 4, r: 7 }, { pi: 9, r: 7 }, { pi: 9, r: 11 }, null],
      compute: (st) => ({ c: CO.map((c) => coCalc(c, st.pi, st.r)) }),
      render: (box, v) => {
        box.querySelectorAll('.co').forEach((el, i) => {
          const x = v.c[i];
          el.querySelector('.mb s').style.width = Math.max(0, Math.min(100, x.m / 30 * 100)).toFixed(1) + '%';
          el.querySelector('.mv').textContent = x.m.toFixed(1) + ' %';
          setGauge(el.querySelector('.gauge'), Math.max(0, x.cov) / 12);
          el.querySelector('.gv').textContent = x.cov.toFixed(1) + '×';
          el.querySelector('.cn').textContent = `Utilidad de operación ${money(x.ebit)} · intereses ${money(x.int)}`;
          el.classList.toggle('danger', x.cov < 1.5);
        });
      },
    };
    return simSlide(ctx, t, S, sim, { cls: 'twoq', intro: (ctx, el) => { ctx.show([...el.querySelectorAll('.co')], t + 1.0, { y: 30, st: 0.2 }); } });
  },
};

// ---------- s34 · La Espiga frente al alza de tasas (simulador propio) ----------
const DEBT = 255000, KD0 = 25000 / DEBT * 100;
const s34 = {
  build(ctx, t, S) {
    const zones = [[0, 1.5 / 12, '#E8492F'], [1.5 / 12, 3 / 12, '#F2A33A'], [3 / 12, 5 / 12, '#D9A441'], [5 / 12, 1, '#2E9E7A']];
    const vis = `<div class="espiga glass-dark"><div class="eh"><span>${icon('bread', 40, 1.7)}</span><div><b class="t-display">Panadería La Espiga</b><small>Año 2 · Módulo 4</small></div></div>
        <div class="et"><div><small>Utilidad de operación</small><b class="eb">$230,000</b></div><i>÷</i><div><small>Intereses</small><b class="ei">$25,000</b></div><i>=</i><div class="ec"><small>Cobertura</small><b class="ecv">9.2×</b></div></div>
        <div class="eg">${gaugeSVG({ w: 520, zones, ticks: [[0, '0×'], [1.5 / 12, '1.5×'], [0.25, '3×'], [5 / 12, '5×'], [1, '12×']] })}<span class="ez"></span></div>
        <p class="enote">Deuda de $255,000; el costo de la deuda sigue a las tasas del mercado.</p></div>`;
    const sim = {
      kind: 'custom', custom: vis, state0: { kd: KD0, ebit: 230000 },
      controls: [{ k: 'kd', label: 'Costo de la deuda', min: 4, max: 30, step: 0.01, unit: ' %', dec: 1 }, { k: 'ebit', label: 'Utilidad de operación', min: 120000, max: 320000, step: 1000, fmt: (v) => money(v) }],
      buttons: [{ label: 'Tasas de antes', st: { kd: KD0, ebit: 230000 } }, { label: 'Intereses × 2', st: { kd: KD0 * 2 } }],
      steps: [{ kd: KD0, ebit: 230000 }, { kd: KD0 * 2, ebit: 230000 }, null],
      compute: (st) => { const int = DEBT * st.kd / 100; return { int, cov: st.ebit / int, ebit: st.ebit }; },
      render: (box, v) => {
        box.querySelector('.eb').textContent = money(v.ebit); box.querySelector('.ei').textContent = money(v.int);
        box.querySelector('.ecv').textContent = v.cov.toFixed(1) + '×';
        setGauge(box.querySelector('.gauge'), v.cov / 12);
        const z = v.cov >= 5 ? ['Holgada', 'up'] : v.cov >= 3 ? ['Justa', ''] : v.cov >= 1.5 ? ['Vigilancia', 'warn'] : ['Peligro', 'dn'];
        const ez = box.querySelector('.ez'); ez.textContent = z[0]; ez.className = 'ez ' + z[1];
      },
    };
    return simSlide(ctx, t, S, sim, { cls: 'espsc', intro: (ctx, el) => { ctx.show(el.querySelector('.espiga'), t + 1.0, { y: 30 }); } });
  },
};

// ---------- s35 · ¿Viento de cola o de frente? ----------
const s35 = {
  build(ctx, t) {
    const html = `<div class="winds"><div class="wd up glass-dark"><span>${icon('arrow', 60, 2)}</span><b class="t-display">Viento de cola</b><small>el entorno empuja a favor</small></div><div class="wd dn glass-dark"><span>${icon('arrow', 60, 2)}</span><b class="t-display">Viento de frente</b><small>el entorno frena</small></div></div>
      <div class="why glass-dark wq"><b>En una sola oración</b> y con datos: fase del ciclo, indicadores y eventos. Esa oración conecta esta clase con el <b>análisis fundamental</b>.</div>`;
    const { el, tt, q, qa } = open(ctx, t, { id: 's35', title: '¿Viento de cola o de frente?', kick: 'De la macro a la empresa · síntesis', sets: ['city'], html, look: 'analyst' });
    setS(ctx, 'city', t, { ...CITY0, lt: 1, act: 0.9 }, 0.6);
    cam(ctx, 'city', t + 0.2, CITY_CAM.cover, 2.0);
    ctx.show(qa('.wd'), t + 0.9, { y: 30, st: 0.3, s: 0.94 });
    t = ctx.stop(Math.max(tt, t + 2.4));
    ctx.show(q('.wq'), t, { y: 20 });
    ctx.valu.act(t + 0.5, 'nod', 1.0);
    return ctx.stop(t + 1.8);
  },
};

export default { s23, s24, d08: dom, s25, s26, s27, s28, s29, s30, s31, s32, s33, s34, s35 };
