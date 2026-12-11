import { LV } from '../world/lever.js';
// Bloque C: conceptos 5 a 10 (mercado/portafolio, rendimiento, liquidez/solvencia, precio/valor, apalancamiento, volatilidad).
import { ml, icon } from '../ui.js';
import { PAL, cam, setS, conceptKick, ccard, showCard, CORNER, valuAt } from './common.js';
import { open } from './b.js';
import { STALL_X } from '../world/market.js';

// ---------- s12 · Mercado vs. Portafolio ----------
const s12 = {
  build(ctx, t) {
    const K = ctx.sets.market;
    const CAM0 = { az: 0, el: 11, dist: 26, tx: 0, ty: 3.0, tz: 0, shift: 0, fov: 30 };
    const CAMW = { az: 0, el: 10, dist: 26, tx: 0, ty: 2.9, tz: 0, shift: 0, fov: 30 };
    const { el, tt, q } = open(ctx, t, {
      id: 's12', title: 'Mercado vs. Portafolio', kick: conceptKick(5), pal: 'white', sets: ['market'], curtain: '#ffffff',
      camFrom: { ...CAM0, dist: 36, ty: 4.4, stalls: 0, pick: 0, l_s0: 0, l_s1: 0, l_s2: 0, l_s3: 0, l_s4: 0 },
      html: `<div class="def" style="top:880px;width:1400px">${ml('<b>Mercado:</b> sistema organizado donde distintos instrumentos se negocian entre <b>compradores y vendedores</b>.')}</div>` +
        ccard({ h: 'Portafolio', ic: 'basket', cc: '#1A84C4', style: 'left:96px;top:300px;width:760px', p: 'La <b>canasta</b> con los instrumentos que decides mantener.', items: ['Cada instrumento se comporta diferente', 'Según tu <b>perfil</b>, elige los adecuados para ti'] }),
    });
    const card = el.querySelector('.card');
    cam(ctx, 'market', t + 0.3, CAM0, 2.6, 'inout');
    ctx.M.to(K.S, { stalls: 1, duration: 2.2, ease: 'none' }, t + 0.6);
    ctx.reveal(q('.def'), t + 1.8);
    ctx.sfx(t + 0.7, 'whoosh');
    t = ctx.stop(Math.max(tt, t + 3.0));
    // clic 1: qué vende cada puesto
    ctx.conceal(q('.def'), t);
    STALL_X.forEach((_, i) => setS(ctx, 'market', t + 0.2 + i * 0.25, { ['l_s' + i]: 1 }, 0.5));
    ctx.valu.set(t + 0.2, { lookX: -0.6, lookY: 0.2, follow: 0 }, 0.5);
    t = ctx.stop(t + 2.2);
    // clic 2: VALU recorre los puestos con su canasta
    STALL_X.forEach((_, i) => setS(ctx, 'market', t, { ['l_s' + i]: 0 }, 0.3));
    cam(ctx, 'market', t, CAMW, 1.4, 'inout');
    const pos = STALL_X.map((x) => valuAt(K, [x, 0, 2.9], 2.5, CAMW));
    const start = valuAt(K, [-13.5, 0, 2.9], 2.5, CAMW);
    ctx.valu.set(t, { basket: 1, carry: 1, fill: 0, lookX: 0, lookY: 0, follow: 1 }, 0.4);
    ctx.valu.to(t + 0.2, { x: start.x, y: start.y, h: start.h, yaw: 30 }, 1.0);
    let tt2 = t + 1.3;
    pos.forEach((p, i) => {
      ctx.valu.to(tt2, { x: p.x, y: p.y, h: p.h, yaw: 20 }, 0.85, 'inout');
      ctx.valu.set(tt2 + 0.85, { lookY: 0.35 }, 0.25);
      ctx.M.to(K.S, { pick: i + 1, duration: 0.9, ease: 'none' }, tt2 + 0.9);
      ctx.valu.set(tt2 + 1.6, { fill: i + 1, lookY: 0 }, 0.2);
      ctx.sfx(tt2 + 1.6, 'pop');
      tt2 += 1.85;
    });
    t = ctx.stop(tt2 + 0.2);
    // clic 3: la canasta es el portafolio
    cam(ctx, 'market', t, { ...CAMW, dist: 22, tx: -3, ty: 3.2, shift: 380 }, 1.6, 'inout');
    ctx.valu.to(t + 0.1, { x: 1500, y: 1010, h: 420, yaw: -18 }, 1.3);
    showCard(ctx, card, t + 0.9);
    ctx.valu.act(t + 1.6, 'cheer', 1.3);
    ctx.valu.say(t + 2.2, '¡Mi <em>portafolio</em>!', { side: 'left', dy: -10, w: 280 });
    return ctx.stop(t + 3.6);
  },
};

// ---------- s13 · Rendimiento (gráfica interactiva: % o $, recta o curva) ----------
const fmt$ = (v) => '$' + Math.round(v).toLocaleString('es-MX');
const fmtP = (v) => (Math.abs(v - Math.round(v)) < 0.05 ? Math.round(v) : v.toFixed(1)) + ' %';
const s13 = {
  build(ctx, t) {
    const CAMR = { az: -4, el: 8, dist: 20.5, tx: 0, ty: 2.6, tz: 0, shift: 460 };
    const FORM = `<div class="formula"><span>Rendimiento</span><span class="op">=</span><span class="fr"><i>Ganancia neta</i><i>Inversión inicial</i></span><span class="op">×&nbsp;100</span></div>`;
    const seg = (name, opts) => `<div class="seg" data-k="${name}">${opts.map(([v, l]) => `<button data-v="${v}">${l}</button>`).join('')}</div>`;
    const { el, tt, q } = open(ctx, t, {
      id: 's13', title: 'Rendimiento', kick: conceptKick(6), pal: 'white', sets: ['charts'],
      camFrom: { ...CAMR, dist: 23, az: 8, bars: 0, b1: 0, b2: 0, gain: 0, pv: 0, candles: 0, l_b1: 0, l_b2: 0, l_gain: 0, l_val: 0, l_pre: 0, l_z1: 0, l_z2: 0, l_z3: 0, l_lp: 0, l_lv: 0, l_lt: 0 },
      html: `<div class="def" style="top:286px;width:700px">${ml(['Es el <b>beneficio</b> que genera una inversión,', 'expresado como <b>porcentaje</b> del capital', 'invertido en un periodo.'])}</div>` +
        `<div class="card glass cc rform" style="left:96px;top:440px;width:740px;--cc:#1A84C4">${FORM}<div class="live" data-live="f"></div></div>` +
        `<div class="card glass cc rtime" style="left:96px;top:690px;width:740px;--cc:#2E8B57"><div class="trow" data-row="s"><b class="tk s">Recta</b><span>interés simple</span><code></code></div><div class="trow" data-row="c"><b class="tk c">Curva</b><span>interés compuesto</span><code></code></div></div>` +
        `<div class="card glass rchart" style="left:880px;top:236px;width:860px;height:760px" data-hot>
          <div class="ctl">${seg('mode', [['pct', 'Tasa (%)'], ['mxn', 'Monto ($)']])}${seg('show', [['s', 'Recta'], ['c', 'Curva'], ['b', 'Ambas']])}</div>
          <svg class="rsvg" viewBox="0 0 860 520"></svg>
          <div class="ctl2">${seg('rate', [['0.05', '5 %'], ['0.1', '10 %'], ['0.15', '15 %']])}<label class="yrs">Años <input type="range" min="1" max="10" step="1" value="1"><b>1</b></label></div>
        </div>`,
    });
    const card = q('.rchart'), svg = card.querySelector('.rsvg'), cF = q('.rform'), cT = q('.rtime');
    const live = cF.querySelector('[data-live]'), rS = cT.querySelector('[data-row="s"] code'), rC = cT.querySelector('[data-row="c"] code');
    const ctl = card.querySelector('.ctl'), ctl2 = card.querySelector('.ctl2'), range = card.querySelector('input'), yrsB = card.querySelector('.yrs b');
    // P: lo que mueve la línea de tiempo · U: lo que elige el presentador con los botones
    const P = { seg1: 0, S: 0, C: 0, Y: 1, both: 0 };
    const U = { mode: 'pct', show: 'b', rate: 0.1, years: null, k: 1 };
    const W = 860, H = 520, X0 = 92, X1 = 830, Y0 = 452, Y1 = 34, CAP = 1000;
    const vS = (r, y) => CAP * (1 + r * y), vC = (r, y) => CAP * Math.pow(1 + r, y);
    function render() {
      const r = U.rate, yr = U.years ?? P.Y, pct = U.mode === 'pct';
      const maxV = vC(r, 10), raw = pct ? (maxV / CAP - 1) * 100 : maxV;
      const mag = Math.pow(10, Math.floor(Math.log10(raw / 5))), tick = [1, 2, 2.5, 5, 10].map((m) => m * mag).find((x) => raw / x <= 6);
      const top = Math.ceil(raw / tick) * tick, steps = Math.round(top / tick);
      const val = (v) => (pct ? (v / CAP - 1) * 100 : v);
      const lo = pct ? 0 : 0;
      const sx = (y) => X0 + (y / 10) * (X1 - X0), sy = (v) => Y0 - ((val(v) - lo) / (top - lo)) * (Y0 - Y1);
      let g = '';
      for (let i = 0; i <= steps; i++) { const vv = lo + ((top - lo) * i) / steps, y = Y0 - (i / steps) * (Y0 - Y1); g += `<line x1="${X0}" x2="${X1}" y1="${y}" y2="${y}" class="gl"/><text x="${X0 - 14}" y="${y + 7}" class="ax" text-anchor="end">${pct ? Math.round(vv) + ' %' : '$' + Math.round(vv).toLocaleString('es-MX')}</text>`; }
      for (let y = 0; y <= 10; y++) g += `<text x="${sx(y)}" y="${Y0 + 34}" class="ax" text-anchor="middle">${y}</text>`;
      g += `<text x="${X1}" y="${Y0 + 64}" class="ax b" text-anchor="end">años</text>`;
      g += `<line x1="${X0}" x2="${X1}" y1="${sy(CAP)}" y2="${sy(CAP)}" class="base"/>`;
      const showS = U.show !== 'c', showC = U.show !== 's';
      const path = (f, k) => { let d = ''; const n = 80, end = Math.max(0.0001, k * 10); for (let i = 0; i <= n; i++) { const y = (end * i) / n; d += (i ? 'L' : 'M') + sx(y).toFixed(1) + ',' + sy(f(r, y)).toFixed(1); } return d; };
      // primer año (antes de dibujar las líneas)
      if (P.seg1 > 0.001 && P.S < 0.999 && P.C < 0.999) {
        const k = Math.min(1, P.seg1);
        g += `<path d="M${sx(0)},${sy(CAP)} L${sx(k)},${sy(vS(r, k))}" class="ln s1"/>`;
        g += `<circle cx="${sx(k)}" cy="${sy(vS(r, k))}" r="11" class="dot s"/>`;
        if (k > 0.98) g += `<text x="${sx(1) + 18}" y="${sy(vS(r, 1)) - 16}" class="tag">${pct ? '+' + fmtP(r * 100) : fmt$(vS(r, 1))}</text>`;
      }
      if (showC && P.C > 0) g += `<path d="${path(vC, P.C)} L${sx(P.C * 10)},${Y0} L${sx(0)},${Y0}Z" class="area"/><path d="${path(vC, P.C)}" class="ln c"/>`;
      if (showS && P.S > 0) g += `<path d="${path(vS, P.S)}" class="ln s"/>`;
      g += `<circle cx="${sx(0)}" cy="${sy(CAP)}" r="9" class="dot o"/><text x="${sx(0) + 14}" y="${sy(CAP) + 34}" class="tag o">${pct ? '0 %' : '$1,000'}</text>`;
      const drawn = Math.max(P.S, P.C);
      if (drawn > 0.999) {
        const x = sx(yr);
        g += `<line x1="${x}" x2="${x}" y1="${Y1}" y2="${Y0}" class="yl"/>`;
        const pts = [];
        if (showS) pts.push(['s', vS(r, yr)]);
        if (showC) pts.push(['c', vC(r, yr)]);
        pts.forEach(([k, v]) => { g += `<circle cx="${x}" cy="${sy(v)}" r="12" class="dot ${k}"/>`; });
        pts.sort((a, b) => b[1] - a[1]).forEach(([k, v], i) => { const ty = sy(v) + (i ? 40 : -18), right = x > X1 - 190; g += `<text x="${right ? x - 18 : x + 18}" y="${ty}" class="tag ${k}" text-anchor="${right ? 'end' : 'start'}">${pct ? '+' + fmtP((v / CAP - 1) * 100) : fmt$(v)}</text>`; });
      }
      svg.innerHTML = g;
      // fórmula con números
      const y1 = P.S > 0.999 || P.C > 0.999 ? yr : 1, useC = U.show === 'c' && (P.C > 0.999), vf = useC ? vC(r, y1) : vS(r, y1);
      live.innerHTML = `(${fmt$(vf)} − ${fmt$(CAP)}) ÷ ${fmt$(CAP)} × 100 = <b>${fmtP((vf / CAP - 1) * 100)}</b>`;
      const ys = Math.round(y1), rr = (r * 100).toFixed(0);
      rS.innerHTML = `${fmt$(CAP)} × (1 + 0.${String(rr).padStart(2, '0')} × ${ys}) = <b>${fmt$(vS(r, ys))}</b> <i>${pct ? '+' + fmtP((vS(r, ys) / CAP - 1) * 100) : ''}</i>`;
      rC.innerHTML = `${fmt$(CAP)} × (1.${String(rr).padStart(2, '0')})<sup>${ys}</sup> = <b>${fmt$(vC(r, ys))}</b> <i>${pct ? '+' + fmtP((vC(r, ys) / CAP - 1) * 100) : ''}</i>`;
      cT.querySelector('[data-row="s"]').classList.toggle('off', U.show === 'c');
      cT.querySelector('[data-row="c"]').classList.toggle('off', U.show === 's');
      card.querySelectorAll('.seg').forEach((sg) => { const key = sg.dataset.k, cur = String(U[key]); sg.querySelectorAll('button').forEach((b) => b.classList.toggle('on', b.dataset.v === cur)); });
      const shownY = Math.round(yr); if (+range.value !== shownY) range.value = shownY; yrsB.textContent = shownY;
    }
    card.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      const key = b.closest('.seg').dataset.k;
      U[key] = key === 'rate' ? +b.dataset.v : b.dataset.v;
      b.blur(); render();
      ctx.gsap.fromTo(svg, { opacity: 0.35 }, { opacity: 1, duration: 0.35, ease: 'out' });
    });
    range.addEventListener('input', () => { U.years = +range.value; render(); });
    range.addEventListener('change', () => range.blur());
    const tw = (p, at, d, ease = 'inout') => ctx.M.to(P, { ...p, duration: d, ease, onUpdate: render }, at);
    ctx.gsap.set([ctl, ctl2, cF, cT], { autoAlpha: 0 });
    render();
    cam(ctx, 'charts', t + 0.3, CAMR, 2.4, 'inout');
    ctx.reveal(q('.def'), t + 1.0);
    ctx.show(card, t + 0.9, { y: 24, d: 0.9 });
    ctx.M.call(render, null, t + 1.0);
    t = ctx.stop(Math.max(tt, t + 2.6));
    // clic 1: fórmula + el primer año ($1,000 → $1,100 = 10 %)
    showCard(ctx, cF, t + 0.1);
    tw({ seg1: 1 }, t + 0.5, 1.4);
    ctx.sfx(t + 0.6, 'clink');
    ctx.valu.set(t + 0.2, { lookX: -0.5, lookY: 0.1, follow: 0 }, 0.5);
    ctx.valu.act(t + 1.9, 'nod', 0.9);
    t = ctx.stop(t + 2.6);
    // clic 2: tasa (%) o monto ($) — los botones
    ctx.show(ctl, t + 0.1, { y: -10 });
    ctx.M.fromTo(ctl, { scale: 1 }, { scale: 1.06, duration: 0.35, yoyo: true, repeat: 3, ease: 'inout' }, t + 0.6);
    ctx.valu.set(t + 0.1, { point: 1, pointAng: 10, lookX: 0.2 }, 0.5);
    ctx.valu.say(t + 0.8, 'Mismo resultado, <em>distinta lente</em>.', { side: 'left', dy: -40, w: 330 });
    t = ctx.stop(t + 2.4);
    // clic 3: recta (simple) y curva (compuesto)
    ctx.valu.unsay(t);
    ctx.valu.set(t, { point: 0 }, 0.4);
    showCard(ctx, cT, t + 0.2);
    tw({ seg1: 0 }, t, 0.3);
    tw({ S: 1 }, t + 0.3, 1.6);
    tw({ C: 1 }, t + 1.7, 2.0);
    ctx.sfx(t + 0.4, 'whoosh');
    ctx.sfx(t + 1.8, 'whoosh');
    cam(ctx, 'charts', t, { ...CAMR, az: -8, dist: 19.5 }, 3.4, 'inout');
    t = ctx.stop(t + 4.0);
    // clic 4: a 10 años, y los controles de tasa y años
    tw({ Y: 10 }, t + 0.2, 2.2, 'inout');
    ctx.show(ctl2, t + 0.3, { y: 10 });
    ctx.sfx(t + 2.3, 'chime');
    ctx.valu.act(t + 2.4, 'cheer', 1.2);
    return ctx.stop(t + 3.4);
  },
};

// ---------- s14 · Liquidez y solvencia ----------
const s14 = {
  build(ctx, t) {
    const L = ctx.sets.liquidity;
    const CAMR = { az: 0, el: 30, dist: 20.5, tx: -0.9, ty: 1.9, tz: 0, shift: 0 };
    const { el, tt, q } = open(ctx, t, {
      id: 's14', title: 'Liquidez y solvencia', kick: conceptKick(7), pal: 'white', sets: ['liquidity'],
      camFrom: { ...CAMR, az: -14, dist: 29, ty: 2.6, stands: 0, liq: 0, spec: 0, solv: 0, tilt: 0, race: 0, run: 0, l_spread: 0, l_i0: 0, l_i1: 0, l_i2: 0, l_i3: 0, l_mas: 0, l_menos: 0, l_act: 0, l_deb: 0, l_n0: 0, l_n1: 0, l_n2: 0, l_n3: 0, l_v0: 0, l_v1: 0, l_v2: 0, l_v3: 0 },
      html: `<div class="def" style="top:268px;width:1100px">${ml(['<b>Liquidez:</b> qué tan <b>rápido</b> conviertes algo en <b>efectivo</b> sin <b>perder</b> su valor.', 'La pregunta clave: si hoy necesito el dinero, <b>¿cuánto tardo y cuánto pierdo?</b>'])}</div>` +
        ccard({ h: '¿Por qué unos llegan antes?', ic: 'drop', cc: '#2E8B57', style: 'left:96px;top:716px;width:1560px', html: '<div class="cmp"><div><h4>Alta liquidez</h4><p>Muchos compradores y vendedores, precios <b>pegados</b> ($100.00 / $100.05): vendes <b>rápido y completo</b>.</p></div><div><h4>Baja liquidez</h4><p>Pocos compradores, precios <b>lejanos</b> ($95 / $105): para vender rápido hay que <b>bajar el precio</b>.</p></div></div>', src: 'La liquidez depende del activo y del momento: en una crisis, hasta lo líquido se vuelve lento.' }) +
        ccard({ h: 'Solvencia', ic: 'bank', cc: '#0A2B42', style: 'left:96px;top:300px;width:720px', p: 'No mide la rapidez: mide si <b>todo lo que tienes</b> alcanza para pagar <b>todo lo que debes</b>.', items: ['Tienes $800,000 · debes $500,000 → <b>solvente</b>', 'Si debieras más de lo que tienes → <b>insolvente</b>'], src: 'Banxico y la CNBV vigilan que los bancos mantengan niveles mínimos de solvencia y liquidez.' }),
    });
    const [cW, cV] = [...el.querySelectorAll('.card')];
    cam(ctx, 'liquidity', t + 0.3, CAMR, 2.6, 'inout');
    setS(ctx, 'liquidity', t + 0.6, { race: 1 }, 1.2);
    ['l_n0', 'l_n1', 'l_n2', 'l_n3'].forEach((k, i) => setS(ctx, 'liquidity', t + 1.3 + i * 0.15, { [k]: 1 }, 0.4));
    ctx.reveal(q('.def'), t + 1.2);
    ctx.sfx(t + 0.7, 'whoosh');
    t = ctx.stop(Math.max(tt, t + 2.8));
    // clic 1: ¡arrancan! efectivo al instante, la acción en minutos
    ctx.M.to(L.S, { run: 0.24, duration: 1.6, ease: 'none' }, t + 0.2);
    setS(ctx, 'liquidity', t + 0.35, { l_v0: 1 }, 0.4);
    setS(ctx, 'liquidity', t + 1.8, { l_v1: 1 }, 0.4);
    ctx.sfx(t + 0.3, 'clink'); ctx.sfx(t + 1.7, 'clink');
    cam(ctx, 'liquidity', t, { ...CAMR, az: -3, dist: 19.8 }, 2.0, 'inout');
    ctx.valu.set(t + 0.2, { lookX: -0.4, lookY: 0.2, follow: 0 }, 0.4);
    ctx.valu.act(t + 1.9, 'nod', 0.9);
    t = ctx.stop(t + 2.6);
    // clic 2: el oro tarda días y la casa meses (y llegan con menos)
    ctx.M.to(L.S, { run: 1, duration: 3.6, ease: 'none' }, t + 0.2);
    setS(ctx, 'liquidity', t + 2.3, { l_v2: 1 }, 0.4);
    setS(ctx, 'liquidity', t + 3.8, { l_v3: 1 }, 0.4);
    ctx.sfx(t + 2.2, 'clink'); ctx.sfx(t + 3.7, 'thump');
    cam(ctx, 'liquidity', t, { ...CAMR, az: 1, dist: 22.6, tx: -0.9, shift: -60 }, 3.6, 'inout');
    ctx.valu.set(t + 2.8, { brow: 0.7 }, 0.4);
    ctx.valu.act(t + 3.9, 'shake', 1.0);
    t = ctx.stop(t + 4.6);
    // clic 3: por qué — compradores, vendedores y precios
    ctx.conceal(q('.def'), t);
    ctx.valu.set(t, { brow: 0 }, 0.4);
    cam(ctx, 'liquidity', t, { ...CAMR, az: 0, el: 40, dist: 28, tx: -0.4, ty: -1.15, shift: -40 }, 1.6, 'inout');
    showCard(ctx, cW, t + 0.4);
    t = ctx.stop(t + 2.6);
    // clic 4: solvencia — la balanza de lo que tienes contra lo que debes
    ctx.hide(cW, t, 0.3);
    setS(ctx, 'liquidity', t, { race: 0, l_n0: 0, l_n1: 0, l_n2: 0, l_n3: 0, l_v0: 0, l_v1: 0, l_v2: 0, l_v3: 0 }, 0.6, 'inout');
    cam(ctx, 'liquidity', t + 0.2, { az: 0, el: 8, dist: 19, tx: 0, ty: 2.6, tz: 0, shift: 380 }, 1.8, 'inout');
    setS(ctx, 'liquidity', t + 0.7, { solv: 1 }, 1.0);
    setS(ctx, 'liquidity', t + 1.5, { tilt: 1 }, 1.6, 'elastic.out(1,0.5)');
    setS(ctx, 'liquidity', t + 1.7, { l_act: 1, l_deb: 1 }, 0.5);
    showCard(ctx, cV, t + 0.9);
    ctx.sfx(t + 1.5, 'thump');
    ctx.valu.act(t + 2.6, 'nod', 0.9);
    return ctx.stop(t + 3.6);
  },
};

// ---------- s15 · Precio vs. Valor ----------
const s15 = {
  build(ctx, t) {
    const Y = ctx.sets.layers;
    const CAMW = { az: 0, el: 10, dist: 21, tx: 0, ty: 2.6, tz: 0, shift: 0 };
    const { el, tt, q } = open(ctx, t, {
      id: 's15', title: 'Precio vs. Valor', kick: conceptKick(8), pal: 'white', sets: ['layers'], curtain: '#ffffff',
      camFrom: { ...CAMW, dist: 26, pre: 0, val: 0, jitter: 1, caps: 0 },
      valu: valuAt(Y, [0, 0, 1.6], 2.4, CAMW),
      html: `<div class="def" style="top:300px;width:900px">${ml('Parecen lo mismo… pero <b>no lo son</b>.')}</div>` +
        ccard({ h: 'Precio', ic: 'tag', cc: '#1A84C4', style: 'left:96px;top:300px;width:720px', p: 'La cifra que se paga <b>al instante</b> por un activo. Es un <b>acuerdo del mercado</b>: cambia con las órdenes, la oferta y la demanda, y las noticias.' }) +
        ccard({ h: 'Valor', ic: 'coins', cc: '#C8902E', style: 'left:1104px;top:300px;width:720px', p: 'Lo que <b>recibes</b>: el beneficio económico futuro que puedes estimar. Se calcula con los <b>flujos de caja descontados</b>.' }) +
        `<div class="card glass cc" style="left:96px;top:330px;width:780px;--cc:#C8902E"><div class="bq">«El precio es lo que pagas; el valor es lo que obtienes».<small>Warren Buffett, carta a los accionistas de Berkshire Hathaway, 2008</small></div><p style="margin-top:22px">Distinguirlos es clave para identificar <b>activos baratos</b> y oportunidades.</p></div>`,
    });
    const [cP, cV, cQ] = [...el.querySelectorAll('.card')];
    cam(ctx, 'layers', t + 0.3, CAMW, 2.4, 'inout');
    setS(ctx, 'layers', t + 0.8, { caps: 1 }, 1.0);
    ctx.sfx(t + 0.9, 'pop');
    ctx.reveal(q('.def'), t + 1.2);
    ctx.valu.set(t + 1.4, { think: 1 }, 0.6);
    t = ctx.stop(Math.max(tt, t + 2.6));
    // clic 1: la torre del precio (nerviosa)
    ctx.conceal(q('.def'), t);
    ctx.valu.set(t, { think: 0 }, 0.4);
    ctx.valu.to(t + 0.1, CORNER, 1.0);
    cam(ctx, 'layers', t, { az: -8, el: 10, dist: 15, tx: -3.4, ty: 3.0, shift: 400 }, 1.6, 'inout');
    ctx.M.to(Y.S, { pre: 4.6, duration: 2.6, ease: 'none' }, t + 0.6);
    showCard(ctx, cP, t + 0.8);
    ctx.sfx(t + 0.6, 'pop');
    t = ctx.stop(t + 3.8);
    // clic 2: la torre del valor (firme)
    ctx.hide(cP, t, 0.3);
    cam(ctx, 'layers', t, { az: 8, el: 10, dist: 15, tx: 3.4, ty: 3.0, shift: -400 }, 1.8, 'inout');
    ctx.M.to(Y.S, { val: 4.6, duration: 2.6, ease: 'none' }, t + 0.8);
    showCard(ctx, cV, t + 1.0);
    ctx.valu.set(t + 0.2, { lookX: -0.5, follow: 0 }, 0.4);
    t = ctx.stop(t + 4.0);
    // clic 3: Buffett
    ctx.hide(cV, t, 0.3);
    cam(ctx, 'layers', t, { az: -6, el: 10, dist: 26.5, tx: 0, ty: 3.0, shift: 400 }, 1.8, 'inout');
    showCard(ctx, cQ, t + 0.8);
    ctx.valu.set(t + 0.2, { lookX: 0, follow: 1 }, 0.4);
    ctx.valu.act(t + 1.8, 'nod', 1.0);
    return ctx.stop(t + 3.4);
  },
};

// ---------- s16 · Precio por debajo / por encima del valor ----------
const MDAYS = [
  { k: 'up', dia: 'Lunes', mood: 'Eufórico', pr: 140, vd: 'Véndele' },
  { k: 'down', dia: 'Martes', mood: 'Asustado', pr: 70, vd: 'Cómprale' },
  { k: 'eq', dia: 'Miércoles', mood: 'Tranquilo', pr: 100, vd: 'Ignóralo' },
];
const mface = (k) => {
  const m = k === 'up' ? 'M13 26 Q22 35 31 26' : k === 'down' ? 'M13 31 Q22 23 31 31' : 'M14 28 L30 28';
  const b = k === 'down' ? '<path d="M11 14 L18 10.5 M33 14 L26 10.5"/>' : '';
  return `<svg class="mface" viewBox="0 0 44 44" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><circle cx="22" cy="22" r="19"/><circle cx="15.5" cy="18" r="1.6" fill="currentColor"/><circle cx="28.5" cy="18" r="1.6" fill="currentColor"/>${b}<path d="${m}"/></svg>`;
};
const s16 = {
  build(ctx, t) {
    const CAMP = { az: 0, el: 4, dist: 20.5, tx: 0, ty: 4.4, tz: 0, shift: 0 };
    const { el, tt } = open(ctx, t, {
      id: 's16', title: 'Precio por debajo o por encima del valor', kick: conceptKick(8), pal: 'white', sets: ['charts'],
      camFrom: { ...CAMP, dist: 24, bars: 0, pv: 0, vdraw: 0, pdraw: 0, zones: 0, candles: 0, l_val: 0, l_pre: 0, l_z1: 0, l_z2: 0, l_z3: 0, l_b1: 0, l_b2: 0, l_gain: 0, l_lp: 0, l_lv: 0, l_lt: 0 },
      html: ccard({ h: '«Mr. Market»', ic: 'users', cc: '#0A2B42', style: 'left:1030px;top:196px;width:690px', p: 'Benjamin Graham: un socio que cada día te ofrece precios según su <b>estado de ánimo</b>, no según el valor real del negocio.', src: 'Más adelante en el curso veremos cómo calcular el valor intrínseco.' }) +
        ccard({ h: 'Ejemplo: la tiendita de $100', ic: 'basket', cc: '#2E8B57', cls: 'mmx', style: 'left:1030px;top:520px;width:690px', html:
          `<p class="mmx-hd">Tu tiendita vale <b>$100</b> y ese valor no cambia. Cada día Mr. Market toca tu puerta…</p>` +
          `<div class="mdays">${MDAYS.map((d) => `<div class="mday ${d.k}"><span class="dn">${d.dia}</span>${mface(d.k)}<span class="mood">${d.mood}</span><span class="pr">$${d.pr}</span><span class="vd">${d.vd}</span></div>`).join('')}</div>` +
          `<p class="mmx-ft">Él pone el <b>precio</b>; tú decides si te conviene. <b>No estás obligado</b> a hacerle caso.</p>` }),
    });
    const [card, ex] = [...el.querySelectorAll('.card')];
    cam(ctx, 'charts', t + 0.3, CAMP, 2.2, 'inout');
    setS(ctx, 'charts', t + 0.5, { pv: 1 }, 0.9);
    setS(ctx, 'charts', t + 1.2, { vdraw: 1 }, 2.0, 'inout');
    setS(ctx, 'charts', t + 2.8, { l_val: 1 }, 0.5);
    t = ctx.stop(Math.max(tt, t + 3.4));
    // clic 1: el precio
    setS(ctx, 'charts', t + 0.1, { pdraw: 1 }, 2.6, 'inout');
    setS(ctx, 'charts', t + 1.4, { l_pre: 1 }, 0.5);
    ctx.sfx(t + 0.1, 'whoosh');
    t = ctx.stop(t + 3.0);
    // clic 2: zonas
    setS(ctx, 'charts', t, { l_pre: 0 }, 0.3);
    setS(ctx, 'charts', t + 0.2, { zones: 1 }, 1.0);
    setS(ctx, 'charts', t + 0.6, { l_z1: 1 }, 0.5);
    setS(ctx, 'charts', t + 1.0, { l_z2: 1 }, 0.5);
    setS(ctx, 'charts', t + 1.4, { l_z3: 1 }, 0.5);
    ctx.valu.act(t + 1.2, 'nod', 0.9);
    t = ctx.stop(t + 2.6);
    // clic 3: Mr. Market
    setS(ctx, 'charts', t, { l_z1: 0, l_z2: 0, l_z3: 0, l_val: 0 }, 0.3);
    cam(ctx, 'charts', t, { dist: 29, ty: 4.2, shift: -420 }, 1.6, 'inout');
    showCard(ctx, card, t + 0.8);
    ctx.valu.set(t + 0.3, { think: 1 }, 0.5);
    ctx.valu.set(t + 2.4, { think: 0 }, 0.5);
    t = ctx.stop(t + 3.0);
    // clic 4: el ejemplo — tres días, tres ánimos, tres precios para lo mismo
    ctx.show(ex, t, { y: 30, s: 0.97, d: 0.7 });
    ctx.show(ex.querySelector('.mmx-hd'), t + 0.3, { y: 10, d: 0.5 });
    const days = [...ex.querySelectorAll('.mday')];
    days.forEach((d, i) => {
      const at = t + 0.9 + i * 1.25;
      ctx.show(d, at, { y: 26, s: 0.9, d: 0.55, ease: 'back.out(1.6)' });
      ctx.count(d.querySelector('.pr'), at + 0.15, 100, MDAYS[i].pr, 0.7, 0, '$');
      ctx.M.fromTo(d.querySelector('.vd'), { autoAlpha: 0, scale: 1.7, rotate: -8 }, { autoAlpha: 1, scale: 1, rotate: -3, duration: 0.45, ease: 'back.out(2)' }, at + 0.75);
      ctx.sfx(at, 'pop'); ctx.sfx(at + 0.75, 'thump');
    });
    ctx.valu.act(t + 1.75, 'nod', 0.9);
    ctx.valu.act(t + 3.0, 'nod', 0.9);
    ctx.valu.act(t + 4.25, 'shake', 0.9);
    ctx.show(ex.querySelector('.mmx-ft'), t + 4.6, { y: 10, d: 0.5 });
    return ctx.stop(t + 5.4);
  },
};

// ---------- s17 · Apalancamiento ----------
const s17 = {
  build(ctx, t) {
    const V = ctx.sets.lever;
    const CAMZ = { az: 0, el: 3, dist: 10.5, tx: LV.HX + 1.3, ty: LV.Y0 + 0.1, tz: 0, shift: -300 };
    const CAMW = { az: 0, el: 5, dist: 31, tx: 0.95, ty: LV.Y0 + 0.5, tz: 0, shift: -240 };
    const CS = 'left:1384px;top:250px;width:470px';
    const { el, tt } = open(ctx, t, {
      id: 's17', title: 'Apalancamiento', kick: conceptKick(9), pal: 'white', sets: ['lever'], curtain: '#ffffff',
      camFrom: { ...CAMW, dist: 34, show: 0, ext: 0, tilt: 0, crash: 0, lvl: 0, l_gp10: 0, l_gp5: 0, l_gm5: 0, l_gm10: 0, l_gz: 0, l_zero: 0, l_t10: 0, l_tm10: 0, l_mup: 0, l_mdn: 0, l_cap: 0, l_you: 0, l_loan: 0, l_jup: 0, l_jdn: 0 },
      html: ccard({ h: 'Apalancamiento', ic: 'lever', cc: '#0A2B42', style: CS, p: 'Usar <b>dinero prestado</b> (deuda o margen) para tener una posición <b>más grande</b> que tu propio capital.', src: 'Aquí, el largo de la tabla es el dinero que mueves.' }) +
        ccard({ h: 'Solo tu dinero', ic: 'coins', cc: '#C8902E', cls: 'lev', style: CS, p: 'Tu tabla mide <b>$1,000</b>. El mercado la inclina:', kv: [['Sube 10 %', '<span class="up">+$100 → +10 %</span>'], ['Baja 10 %', '<span class="dn">−$100 → −10 %</span>']], src: 'La punta solo llega a ±10 %: hasta ahí alcanza tu tabla.' }) +
        ccard({ h: 'La tabla se alarga', ic: 'lever', cc: '#4E7FB8', cls: 'lev', style: CS, kv: [['Tú', '<span style="color:#9a6a16">$1,000</span>'], ['Prestado', '<span style="color:#2f5f96">$9,000</span>'], ['Posición', '$10,000 · 10×']], src: 'La parte azul no es tuya: es dinero prestado que debes devolver.' }) +
        ccard({ h: 'Mercado +10 %', ic: 'chart', cc: '#1f8a52', cls: 'lev', style: CS, p: 'La misma inclinación, pero la tabla es <b>10 veces más larga</b>: la punta sube 10 veces más.', html: '<div class="lev-big up">+$1,000<small>= +100 % de tu dinero</small></div>' }) +
        ccard({ h: 'Mercado −10 %', ic: 'alert', cc: '#c0392b', cls: 'lev', style: CS, p: 'La caída también se multiplica por 10.', html: '<div class="lev-big dn">−$1,000<small>= −100 %: pierdes todo y además debes intereses</small></div>' }) +
        ccard({ h: 'Alto riesgo', ic: 'alert', cc: '#c0392b', cls: 'lev', style: CS, p: 'La <b>CONDUSEF</b> advierte sobre endeudarse para invertir y la <b>CNBV</b> regula las operaciones con margen.', src: 'Para quien empieza: herramienta de alto riesgo.' }),
    });
    const [c0, c1, c2, c3, c4, c5] = [...el.querySelectorAll('.card')];
    cam(ctx, 'lever', t + 0.2, CAMW, 1.0, 'inout');
    setS(ctx, 'lever', t + 0.3, { show: 1 }, 1.0);
    cam(ctx, 'lever', t + 1.3, CAMZ, 2.6, 'inout');
    setS(ctx, 'lever', t + 3.2, { l_cap: 1 }, 0.5);
    showCard(ctx, c0, t + 1.6);
    ctx.sfx(t + 1.3, 'whoosh');
    t = ctx.stop(Math.max(tt, t + 4.0));
    // clic 1: solo tu dinero — el mercado sube y baja 10 %: la punta llega a ±10 %
    ctx.hide(c0, t, 0.3);
    showCard(ctx, c1, t + 0.3);
    setS(ctx, 'lever', t, { l_zero: 1, l_t10: 1, l_tm10: 1, lvl: 1 }, 0.5);
    setS(ctx, 'lever', t + 0.4, { l_mup: 1 }, 0.4);
    setS(ctx, 'lever', t + 0.5, { tilt: 1 }, 1.4, 'inout');
    ctx.sfx(t + 1.8, 'clink'); ctx.valu.act(t + 1.9, 'nod', 0.9);
    setS(ctx, 'lever', t + 2.8, { l_mup: 0 }, 0.3);
    setS(ctx, 'lever', t + 3.0, { l_mdn: 1 }, 0.4);
    setS(ctx, 'lever', t + 3.0, { tilt: -1 }, 2.0, 'inout');
    ctx.sfx(t + 4.9, 'thump');
    setS(ctx, 'lever', t + 5.6, { l_mdn: 0 }, 0.3);
    setS(ctx, 'lever', t + 5.6, { tilt: 0 }, 1.1, 'inout');
    t = ctx.stop(t + 6.8);
    // clic 2: nueva escena — la tabla se alarga 10× con la parte prestada (otro color)
    ctx.hide(c1, t, 0.3);
    setS(ctx, 'lever', t, { l_cap: 0, l_zero: 0, l_t10: 0, l_tm10: 0 }, 0.4);
    cam(ctx, 'lever', t + 0.1, CAMW, 2.6, 'inout');
    setS(ctx, 'lever', t + 0.9, { ext: 1 }, 2.0, 'power2.inOut');
    ctx.sfx(t + 0.9, 'whoosh');
    setS(ctx, 'lever', t + 1.8, { l_gp10: 1, l_gp5: 1, l_gz: 1, l_gm5: 1, l_gm10: 1 }, 0.6);
    setS(ctx, 'lever', t + 2.6, { l_you: 1, l_loan: 1 }, 0.5);
    showCard(ctx, c2, t + 2.0);
    ctx.valu.set(t + 1.2, { brow: 0.5 }, 0.4);
    t = ctx.stop(t + 3.8);
    // clic 3: el mercado sube 10 % — misma inclinación, la punta llega a +100 %
    ctx.hide(c2, t, 0.3);
    setS(ctx, 'lever', t, { l_you: 0, l_loan: 0 }, 0.3);
    setS(ctx, 'lever', t + 0.3, { tilt: 1 }, 1.8, 'inout');
    setS(ctx, 'lever', t + 2.0, { l_jup: 1 }, 0.4);
    showCard(ctx, c3, t + 1.0);
    ctx.valu.set(t + 0.2, { brow: 0 }, 0.3);
    ctx.valu.act(t + 2.1, 'cheer', 1.2);
    ctx.sfx(t + 2.1, 'chime');
    t = ctx.stop(t + 3.6);
    // clic 4: el mercado baja 10 % — la punta cae a −100 %
    ctx.hide(c3, t, 0.3);
    setS(ctx, 'lever', t, { l_jup: 0 }, 0.3);
    setS(ctx, 'lever', t + 0.3, { tilt: -1 }, 2.2, 'inout');
    setS(ctx, 'lever', t + 2.5, { crash: 1, l_jdn: 1 }, 0.1);
    showCard(ctx, c4, t + 1.2);
    ctx.valu.set(t + 2.4, { brow: 0.9 }, 0.3);
    ctx.valu.act(t + 2.6, 'shake', 1.0);
    ctx.sfx(t + 2.5, 'crash');
    t = ctx.stop(t + 3.8);
    // clic 5: advertencia
    ctx.hide(c4, t, 0.3);
    setS(ctx, 'lever', t, { crash: 0, l_jdn: 0 }, 0.2);
    setS(ctx, 'lever', t + 0.2, { tilt: 0 }, 1.4, 'inout');
    setS(ctx, 'lever', t + 1.2, { lvl: 0 }, 0.4);
    showCard(ctx, c5, t + 0.8);
    ctx.valu.set(t + 0.3, { brow: 0 }, 0.4);
    ctx.valu.act(t + 1.4, 'nod', 0.9);
    return ctx.stop(t + 2.8);
  },
};

// ---------- s18 · Riesgo o volatilidad ----------
const spark = (pts, col, labels) => `<svg class="spark" viewBox="0 0 640 230" width="600" height="216"><g font-family="Open Sans" font-weight="700" font-size="22" fill="currentColor" opacity=".7">${labels.map(([y, t]) => `<text x="0" y="${y + 7}">${t}</text><line x1="64" x2="636" y1="${y}" y2="${y}" stroke="currentColor" stroke-opacity=".25" stroke-dasharray="6 8"/>`).join('')}</g>
  <polyline points="${pts}" fill="none" stroke="${col}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/></svg>`;
const s18 = {
  build(ctx, t) {
    const W = ctx.sets.sea;
    const CAMS = { az: -14, el: 9, dist: 15, tx: 0, ty: 1.6, tz: 0, shift: 400 };
    const zig = '64,170 110,120 150,150 190,40 230,175 270,60 310,150 350,30 390,190 430,80 470,140 510,45 550,170 600,90 636,120';
    const calm = '64,140 160,132 260,124 360,116 460,108 560,100 636,94';
    const { el, tt } = open(ctx, t, {
      id: 's18', title: 'Riesgo o volatilidad', kick: conceptKick(10), pal: 'storm', dark: true, sets: ['sea'], curtain: '#060a10',
      camFrom: { ...CAMS, dist: 19, storm: 0.85 },
      html: ccard({ dark: true, h: '¿Qué es?', ic: 'zigzag', cc: '#1A84C4', style: 'left:96px;top:300px;width:720px', p: 'La <b>magnitud</b> y la <b>frecuencia</b> con la que cambia el precio de un activo. Representa su <b>nivel de riesgo</b>.' }) +
        ccard({ dark: true, h: 'Mayor volatilidad', ic: 'bolt', cc: '#D2463F', style: 'left:96px;top:300px;width:720px', p: 'Mayor <b>incertidumbre</b>: el precio brinca de 100 a 140 y vuelve a caer.', html: spark(zig, '#ff7a7a', [[40, '140'], [170, '100']]) }) +
        ccard({ h: 'Menor volatilidad', ic: 'chart', cc: '#2E8B57', style: 'left:96px;top:300px;width:720px', p: 'El precio es más <b>predecible y estable</b>.', html: spark(calm, '#1f8a52', [[40, '140'], [170, '100']]) }) +
        ccard({ h: 'VIX · el «índice del miedo»', ic: 'alert', cc: '#0A2B42', style: 'left:96px;top:300px;width:720px', p: 'De la bolsa de Chicago (Cboe). Calcula cuánto se espera que se mueva el mercado (S&amp;P 500) en los <b>próximos 30 días</b>.', items: ['Mide el tamaño del movimiento esperado', '<b>No</b> dice si va a subir o a bajar'] }),
    });
    const [c0, c1, c2, c3] = [...el.querySelectorAll('.card')];
    const sc2 = document.createElement('div'); sc2.className = 'topscrim'; sc2.style.background = 'linear-gradient(180deg,rgba(233,246,251,.94) 0%,rgba(233,246,251,.78) 45%,rgba(233,246,251,0) 100%)'; sc2.style.opacity = 0;
    el.querySelector('.topscrim').after(sc2);
    cam(ctx, 'sea', t + 0.3, CAMS, 2.6, 'inout');
    showCard(ctx, c0, t + 1.2);
    t = ctx.stop(Math.max(tt, t + 2.6));
    // clic 1: tormenta
    ctx.hide(c0, t, 0.3);
    setS(ctx, 'sea', t, { storm: 1 }, 1.6, 'inout');
    cam(ctx, 'sea', t, { dist: 13, el: 7 }, 1.6, 'inout');
    showCard(ctx, c1, t + 0.5);
    ctx.M.to(c1.querySelector('polyline'), { attr: { 'stroke-dashoffset': 0 }, duration: 1.8, ease: 'inout' }, t + 1.0);
    ctx.valu.set(t + 0.6, { brow: 0.9 }, 0.3);
    ctx.valu.act(t + 0.8, 'shake', 1.0);
    ctx.sfx(t + 0.4, 'thump');
    t = ctx.stop(t + 3.0);
    // clic 2: lago en calma
    ctx.hide(c1, t, 0.3);
    ctx.palette(t, PAL.calm, 1.6);
    ctx.themeAt(t + 0.8, 'light');
    ctx.M.to(sc2, { opacity: 1, duration: 1.4, ease: 'inout' }, t + 0.2);
    ctx.M.to(el, { '--ink': '#0B2236', '--ink-2': '#3D5466', duration: 1.4, ease: 'inout' }, t + 0.2);
    setS(ctx, 'sea', t, { storm: 0 }, 2.0, 'inout');
    cam(ctx, 'sea', t, { dist: 16, el: 10 }, 2.0, 'inout');
    showCard(ctx, c2, t + 0.9);
    ctx.M.to(c2.querySelector('polyline'), { attr: { 'stroke-dashoffset': 0 }, duration: 1.6, ease: 'inout' }, t + 1.4);
    ctx.valu.set(t + 0.6, { brow: 0 }, 0.4);
    ctx.valu.act(t + 1.6, 'nod', 0.9);
    t = ctx.stop(t + 3.2);
    // clic 3: VIX
    ctx.hide(c2, t, 0.3);
    showCard(ctx, c3, t + 0.4);
    ctx.valu.say(t + 1.6, 'Mide el tamaño de las olas, <em>no su dirección</em>.', { side: 'left', dy: -40, w: 360 });
    return ctx.stop(t + 3.0);
  },
};

export default { s12, s13, s14, s15, s16, s17, s18 };
