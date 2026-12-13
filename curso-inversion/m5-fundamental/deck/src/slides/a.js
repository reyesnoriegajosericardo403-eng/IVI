// Bloque A del M5 · Parte 2: apertura (portada, del clima a la empresa, selector de temas, ¿cuánto vale?) y capítulo 1
// «Entender el negocio» (precio vs. valor, Mr. Market, cascada de utilidades, canvas, foso y ROIC, dónde investigar).
import { ml, icon } from '../ui.js';
import { OPTS } from '../content.js';
import { PAL, useSets, cam, setS, ccard, showCard, open, chapterCover, lbOff, CHCOL } from './common.js';
import { BK_CAM } from '../world/bakery.js';
import { CS_CAM, SOURCES } from '../world/castle.js';
import { topics } from '../topics.js';
import { simSlide } from './simslide.js';
import { pct, money } from './sim.js';
import { lineChart, drawIn } from './viz.js';
import { E, BASE } from '../fin.js';
import { bakeryZero, castleZero, dossierHTML, quoteHTML, fallRows, fallHTML, setFall, showFall, faceSVG, setFace } from './parts.js';

const V0 = Math.round(BASE.total); // 893,817

// ---------- s01 · Portada ----------
const s01 = {
  build(ctx, t) {
    const { M } = ctx;
    const el = ctx.scene('s01', 'cover');
    el.innerHTML = `<div class="scrim"></div><div class="brand">In<i>V</i>alue</div>
      <h1 class="t-display">${ml(['Análisis', 'fundamental'])}</h1><div class="sub">${ml('Módulo 5 · Parte 2 de 3')}</div>
      <div class="mod"><span class="chip">${icon('search', 22)} La Espiga bajo la lupa</span><span class="chip">${icon('lever', 22)} Simuladores en vivo</span><span class="chip">${icon('shield', 22)} Foso, razones y DCF</span></div>`;
    ctx.palette(t, PAL.n3, 0.1);
    ctx.themeAt(t, 'dark'); ctx.nightAt(t, true);
    ctx.fxTo(t, { dust: 0.5, bokeh: 0.55 }, 0.1);
    ctx.enter(el, t, 0.01);
    const b = ctx.sets.bakery;
    M.set(b.S, { ...bakeryZero({ bake: 1, cust: 1 }), night: 1, nightHue: 3 }, t);
    cam(ctx, 'bakery', t, { az: 26, el: 6, dist: 12, tx: -6, ty: 2.2, tz: 0, shift: 0 }, 0.01);
    useSets(ctx, t, ['bakery'], 0.6);
    cam(ctx, 'bakery', t + 0.2, { ...BK_CAM.wide, az: -6, dist: 44, tx: 2, shift: 760 }, 3.6, 'inout');
    M.fromTo(el.querySelector('.scrim'), { opacity: 0 }, { opacity: 1, duration: 1.6, ease: 'inout', immediateRender: false }, t + 1.2);
    ctx.show(el.querySelector('.brand'), t + 1.6, { y: -30 });
    const tt = ctx.reveal(el.querySelector('h1'), t + 1.9, { d: 1.2 });
    ctx.reveal(el.querySelector('.sub'), t + 2.5);
    ctx.show([...el.querySelectorAll('.mod .chip')], t + 2.8, { y: 16, st: 0.15 });
    ctx.valu.set(t, { x: 1560, y: 1000, h: 330, yaw: -18, on: 0, tie: 0, phones: 0, hoodie: 0, lupa: 0, chef: 0, apron: 0, follow: 1, lookX: 0, lookY: 0, sit: 0 }, 0.01);
    ctx.valu.set(t + 2.6, { on: 1 }, 0.9, 'back.out(1.4)');
    ctx.valu.act(t + 3.2, 'nod', 1.2);
    ctx.sfx(t + 2.6, 'pop');
    t = ctx.stop(Math.max(tt, t + 4.0));
    ctx.valu.act(t + 0.2, 'spin', 0.9);
    ctx.valu.set(t + 0.7, { tie: 1 }, 0.6, 'back.out(1.6)');
    ctx.sfx(t + 0.7, 'boing');
    ctx.valu.set(t + 1.3, { lupa: 1 }, 0.6, 'back.out(1.6)');
    ctx.sfx(t + 1.3, 'pop');
    cam(ctx, 'bakery', t + 0.4, { ...BK_CAM.counter, az: -14, dist: 22, shift: 760 }, 2.4, 'inout');
    ctx.valu.act(t + 1.9, 'think', 1.6);
    ctx.valu.say(t + 2.0, '¡Corbata y lupa! Hoy abrimos el <em>expediente</em> de La Espiga para saber cuánto vale de verdad.', { side: 'top', w: 480, dx: -60 });
    return ctx.stop(t + 3.6);
  },
};

// ---------- s02 · Del clima a la empresa ----------
const PARTS = [['1', 'Análisis macroeconómico', 'El clima', 'Ciclo, PIB, inflación, tasas y eventos', 'globe', '#3FA9F5'], ['2', 'Análisis fundamental', 'La empresa', 'Negocio, razones, gobierno y valuación', 'search', '#D9A441'], ['3', 'Análisis técnico', 'El momento', 'Gráficas, tendencias y señales', 'candle', '#2E9E7A']];
const s02 = {
  build(ctx, t) {
    const html = `<div class="m5map">${PARTS.map(([n, a, b, c, ic, col], i) => `<div class="mp glass-dark ${i === 1 ? 'today' : ''} ${i === 0 ? 'done' : ''}" style="--cc:${col}"><span class="mpn">${n}</span><span class="mpi">${icon(ic, 46, 1.7)}</span><b>${a}</b><em>${b}</em><small>${c}</small>${i === 1 ? '<span class="mpt">Hoy</span>' : i === 0 ? `<span class="mpt ok">${icon('check', 18, 2.6)} Vista</span>` : ''}</div>`).join('')}</div>
      <div class="dirs">
        <div class="dir td glass-dark"><span class="dl">Top-down<small>Parte 1</small></span><span class="dc">${icon('globe', 30, 1.8)} Economía</span><i>${icon('arrow', 28, 2.2)}</i><span class="dc">${icon('grid', 30, 1.8)} Sector</span><i>${icon('arrow', 28, 2.2)}</i><span class="dc">${icon('bank', 30, 1.8)} Empresa</span></div>
        <div class="dir bu glass-dark"><span class="dl">Bottom-up<small>hoy</small></span><span class="dc hot">${icon('search', 30, 1.8)} Empresa</span><i>${icon('arrow', 28, 2.2)}</i><span class="dc">${icon('grid', 30, 1.8)} Sector</span><i>${icon('arrow', 28, 2.2)}</i><span class="dc">${icon('globe', 30, 1.8)} Economía</span></div>
      </div>` +
      ccard({ cls: 'bfw', dark: true, ic: 'user', h: 'El enfoque de Warren Buffett', p: 'Una empresa excepcional puede dar buenos resultados aun en un entorno mediocre, pero <b>ningún viento de cola rescata a un negocio deficiente</b>.', style: 'left:96px;top:700px;width:1240px' });
    const { el, tt, qa, q } = open(ctx, t, { id: 's02', title: 'Del clima a la empresa', kick: 'Módulo 5 · Análisis de inversiones', pal: 'navy', sets: [], html, curtain: '#04111b' });
    const mp = qa('.mp'), dirs = q('.dirs'), dr = qa('.dir');
    ctx.show(mp, t + 1.0, { y: 40, st: 0.18, s: 0.95 });
    ctx.M.to(mp[1], { scale: 1.04, duration: 0.6, ease: 'back.out(2)' }, t + 2.0);
    ctx.valu.act(t + 1.8, 'nod', 1.0);
    t = ctx.stop(Math.max(tt, t + 2.6));
    ctx.hide(mp, t, 0.4);
    ctx.M.set(dirs, { autoAlpha: 1 }, t + 0.3);
    ctx.show(dr[0], t + 0.4, { x: -40, y: 0 });
    ctx.show([...dr[0].querySelectorAll('.dc, i')], t + 0.6, { x: -16, y: 0, st: 0.12, d: 0.45 });
    ctx.dim(dr[0], t + 1.8, 0.5);
    ctx.show(dr[1], t + 1.9, { x: -40, y: 0 });
    ctx.show([...dr[1].querySelectorAll('.dc, i')], t + 2.1, { x: -16, y: 0, st: 0.12, d: 0.45 });
    ctx.sfx(t + 0.5, 'whoosh');
    ctx.valu.act(t + 2.4, 'point', 1.2);
    t = ctx.stop(t + 3.4);
    showCard(ctx, q('.bfw'), t + 0.1);
    ctx.valu.set(t + 0.3, { think: 1, follow: 0, lookX: -0.5 }, 0.5);
    ctx.valu.set(t + 1.8, { think: 0, follow: 1 }, 0.5);
    return ctx.stop(t + 2.2);
  },
};

// ---------- s03 · Selector de temas ----------
const CORE = ['Precio vs. valor y margen de seguridad', 'Modelo de negocio', 'El foso y el ROIC', 'Razones financieras', 'DuPont', 'DCF paso a paso', 'Sensibilidad y escenarios', 'Tesis y decisión'];
function pickerHTML() {
  return `<div class="picker" data-hot>
    <div class="pk-core glass-dark"><h5>${icon('check', 24, 2.2)} Temario de hoy</h5><ul>${CORE.map((c) => `<li>${c}</li>`).join('')}</ul></div>
    <div class="pk-opts"><h5>Temas complementarios <small>tócalos para prenderlos o apagarlos</small></h5>
      <div class="pk-grid">${OPTS.map((o) => `<button class="pk" data-opt="${o.k}" style="--cc:${CHCOL[o.ch]}"><span class="pki">${icon(o.ic, 34, 1.8)}</span><b>${o.name}</b><small>${o.sub}</small><i class="sw"></i></button>`).join('')}</div>
      <div class="pk-dyn"><span class="pkf">${icon('users', 20, 2)} Dinámica de participación: <b>por definir</b></span><span class="pkx">R ruleta · M marcador · T temporizador · $15 por participación</span></div>
      <div class="pk-acts"><button class="sp" data-all="1">${icon('check', 20, 2.2)}<span>Prender todos</span></button><button class="sp ghost" data-all="0">${icon('x', 20, 2.2)}<span>Sólo el temario</span></button><span class="pk-n"></span></div>
    </div></div>`;
}
export function wirePicker(root) {
  const P = root.querySelector('.picker'); if (!P) return;
  const sync = () => {
    P.querySelectorAll('[data-opt]').forEach((b) => b.classList.toggle('on', topics.isOn(b.dataset.opt)));
    const n = OPTS.filter((o) => topics.isOn(o.k)).length;
    P.querySelector('.pk-n').textContent = `${n} de ${OPTS.length} temas encendidos`;
  };
  P.addEventListener('click', (e) => {
    const b = e.target.closest('[data-opt]'); if (b) { topics.toggle(b.dataset.opt); return; }
    const a = e.target.closest('[data-all]'); if (a) topics.setMany(OPTS.map((o) => o.k), a.dataset.all === '1');
  });
  topics.on(sync); sync();
}
const s03 = {
  build(ctx, t) {
    const { el, tt } = open(ctx, t, { id: 's03', title: 'Hoy vemos…', kick: 'Selector de temas · también desde el botón Índice', pal: 'navy', sets: [], html: pickerHTML(), fx: { dust: 0.4, bokeh: 0.4 } });
    wirePicker(el);
    const P = el.querySelector('.picker');
    ctx.show(P.querySelector('.pk-core'), t + 0.9, { x: -30, y: 0 });
    ctx.show([...P.querySelectorAll('.pk-opts > h5, .pk, .pk-dyn, .pk-acts')], t + 1.1, { y: 24, st: 0.06, d: 0.5 });
    ctx.valu.act(t + 2.0, 'point', 1.2);
    return ctx.stop(Math.max(tt, t + 2.6));
  },
};

// ---------- s04 · ¿Cuánto vale y cuánto cuesta? ----------
const s04 = {
  build(ctx, t) {
    const html = `<div class="vq2"><div class="vqi glass"><span class="ic">${icon('coins', 34, 1.8)}</span><small>Precio</small><b class="t-display">¿Cuánto cuesta?</b><em>lo que pide la bolsa hoy</em></div><span class="vs">vs.</span>
        <div class="vqi glass val"><span class="ic">${icon('search', 34, 1.8)}</span><small>Valor</small><b class="t-display">¿Cuánto vale?</b><em>lo que de verdad recibes</em></div></div>
      ${dossierHTML({ style: 'left:96px;top:250px;width:780px' })}` +
      ccard({ cls: 'spiva', ic: 'alert', h: 'Ojo: no es fácil', p: 'El estudio SPIVA (S&amp;P Dow Jones Indices) muestra que la mayoría de los fondos activos <b>no le gana a un índice simple</b> en plazos largos. Lo verás en el Módulo 6.', chips: ['Disciplina', 'Método', 'Honestidad'], style: 'left:930px;top:640px;width:700px' });
    const { el, tt, q, qa } = open(ctx, t, { id: 's04', title: '¿Cuánto vale y cuánto cuesta?', kick: 'La pregunta de hoy', pal: 'bakery', sets: ['bakery'], html, camFrom: { ...BK_CAM.wide, shift: 0 }, look: 'analyst' });
    setS(ctx, 'bakery', t, bakeryZero({ bake: 1, cust: 1 }), 0.5);
    cam(ctx, 'bakery', t + 0.3, { ...BK_CAM.front, dist: 30, shift: 560 }, 2.6, 'inout');
    const vq = q('.vq2');
    ctx.show(vq, t + 0.9, { y: 30 });
    ctx.show(qa('.vqi'), t + 1.0, { y: 30, st: 0.3, s: 0.94 });
    ctx.valu.act(t + 2.0, 'think', 1.4);
    t = ctx.stop(Math.max(tt, t + 2.8));
    ctx.hide(vq, t, 0.4);
    const ds = q('.dossier');
    ctx.show(ds, t + 0.3, { x: -40, y: 0, s: 0.97 });
    ctx.show(qa('.dq'), t + 0.7, { x: -20, y: 0, st: 0.14, d: 0.5 });
    ctx.sfx(t + 0.4, 'whoosh');
    ctx.valu.act(t + 1.2, 'point', 1.2);
    ctx.valu.say(t + 1.6, 'Lo vamos a llenar <em>pregunta por pregunta</em> durante toda la clase.', { side: 'top', w: 420, dx: -80 });
    t = ctx.stop(t + 2.8);
    ctx.valu.unsay(t);
    showCard(ctx, q('.spiva'), t + 0.1);
    ctx.valu.act(t + 0.5, 'shake', 1.0);
    return ctx.stop(t + 1.8);
  },
};

// ======================= Capítulo 1 · Entender el negocio =======================
const s05 = {
  build(ctx, t) {
    const r = chapterCover(ctx, t, { id: 's05', n: 1, title: ['Entender', 'el negocio'], sub: 'Qué hace, cómo gana dinero, contra quién compite y qué la protege: antes de calcular una sola razón financiera.', pal: 'bakery', sets: ['bakery'], camFrom: { ...BK_CAM.counter, az: 32, dist: 11, shift: 0 }, chips: ['Precio vs. valor', 'Modelo de negocio', 'El foso'], look: 'analyst' });
    setS(ctx, 'bakery', r.t0, bakeryZero({ bake: 1, cust: 1 }), 0.4);
    cam(ctx, 'bakery', r.t0 + 0.4, { ...BK_CAM.wide, dist: 42, shift: 560 }, 3.6, 'inout');
    t = ctx.stop(r.ready);
    lbOff(ctx, t);
    cam(ctx, 'bakery', t + 0.2, { ...BK_CAM.front, dist: 28, shift: 560 }, 2.2, 'inout');
    ctx.valu.act(t + 0.4, 'nod', 1.0);
    ctx.valu.say(t + 0.8, 'Si no puedes explicar <em>cómo gana dinero</em>, todavía no sabes cuánto vale.', { side: 'top', w: 430, dx: -70 });
    return ctx.stop(t + 2.6);
  },
};

// ---------- s06 · Precio vs. valor ----------
function mrMarketChart() {
  const v = V0 / 1000, pts = [];
  for (let i = 0; i <= 96; i++) { const x = i / 4; pts.push([x, v * (1 + 0.3 * Math.sin(x * 0.66) + 0.05 * Math.sin(x * 3.3))]); }
  let hi = pts[0], lo = pts[0];
  pts.forEach((p) => { if (p[0] < 12 && p[1] > hi[1]) hi = p; if (p[0] > 3 && p[0] < 12 && p[1] < lo[1]) lo = p; });
  return lineChart({ w: 1240, h: 430, x0: 0, x1: 24, y0: 500, y1: 1300, cls: 'onlight', pad: { l: 110, r: 210 },
    series: [{ pts: [[0, v], [24, v]], col: '#2E9E7A', w: 6, label: 'Valor', ly: v + 70 }, { pts, col: '#E8632F', w: 5, label: 'Precio', lx: 24, ly: pts[pts.length - 1][1] - 80 }],
    xt: [[0, 'Hoy'], [6, '6 meses'], [12, '1 año'], [18, '18 meses'], [24, '2 años']], yt: [[600, '600 mil'], [900, '900 mil'], [1200, '1.2 M']],
    dots: [{ x: hi[0], y: hi[1], col: '#E8632F', label: 'Eufórico: pide de más', dy: -20 }, { x: lo[0], y: lo[1], col: '#1A84C4', label: 'Deprimido: remata', dy: 40 }] });
}
const s06 = {
  build(ctx, t) {
    const html = `<div class="pv2"><div class="pvc glass price"><span class="ic">${icon('coins', 34, 1.8)}</span><h4 class="t-display">Precio</h4><p>Lo que se paga en la bolsa <b>en este instante</b>, movido por la oferta y la demanda de corto plazo.</p><div class="tick"><small>en la pantalla</small><b class="pxv">$70.00</b></div></div>
        <div class="pvc glass value"><span class="ic">${icon('bread', 34, 1.8)}</span><h4 class="t-display">Valor</h4><p>Lo que realmente recibes: <b>los flujos de dinero</b> que la empresa generará en el futuro.</p><div class="tick steady"><small>cambia despacio</small><b>el negocio</b></div></div></div>
      ${quoteHTML('El precio es lo que pagas; el valor es lo que obtienes.', 'Benjamin Graham, citado por Warren Buffett en su carta a los accionistas de 2008', { style: 'left:96px;top:620px;width:1180px' })}
      <div class="card glass mmchart" style="left:96px;top:250px;width:1300px"><h5>${icon('user', 22, 2)} Mr. Market <small>un socio de humor cambiante · trazo ilustrativo</small></h5>${mrMarketChart()}</div>
      <div class="card glass msf" style="left:96px;top:770px;width:1300px"><h4 class="t-display">Margen de seguridad</h4><div class="fx">( <b>Valor intrínseco</b> − <b>Precio</b> ) ÷ <b>Valor intrínseco</b></div><div class="fx2">Ejemplo: si vale $100 y pagas $80 → (100 − 80) ÷ 100 = <b class="msv">20 %</b> de colchón para equivocarte</div></div>`;
    const { el, tt, q, qa } = open(ctx, t, { id: 's06', title: 'Precio vs. valor', kick: 'Entender el negocio · Graham y Buffett', pal: 'gold', sets: [], html, look: 'analyst' });
    const cards = qa('.pvc'), px = q('.pxv');
    ctx.show(cards, t + 0.9, { y: 30, st: 0.3, s: 0.95 });
    ctx.count(px, t + 1.6, 70, 92.4, 0.7, 2, '$');
    ctx.count(px, t + 2.4, 92.4, 63.1, 0.7, 2, '$');
    ctx.count(px, t + 3.2, 63.1, 81.7, 0.7, 2, '$');
    ctx.valu.act(t + 2.2, 'point', 1.2);
    t = ctx.stop(Math.max(tt, t + 4.0));
    const qu = q('.quote');
    ctx.show(qu, t + 0.1, { y: 26, s: 0.97 });
    ctx.sfx(t + 0.2, 'chime');
    ctx.valu.act(t + 0.6, 'nod', 1.0);
    t = ctx.stop(t + 1.8);
    ctx.hide([...cards, qu], t, 0.4);
    const ch = q('.mmchart');
    ctx.show(ch, t + 0.4, { y: 30 });
    drawIn(ctx, ch.querySelector('svg'), t + 0.8, { d: 2.2, st: 0.5 });
    ctx.show([...ch.querySelectorAll('.dot')], t + 2.8, { y: 10, st: 0.4, s: 0.6 });
    ctx.valu.act(t + 1.4, 'think', 1.6);
    t = ctx.stop(t + 4.4);
    const ms = q('.msf');
    ctx.show(ms, t + 0.1, { y: 26 });
    ctx.count(q('.msv'), t + 0.8, 0, 20, 1.0, 0, '', ' %');
    ctx.valu.act(t + 0.6, 'nod', 1.0);
    return ctx.stop(t + 2.0);
  },
};

// ---------- s07 · Mr. Market y el margen de seguridad (simulador) ----------
const s07 = {
  build(ctx, t, S) {
    const vis = `<div class="mmk glass" data-hot>
        <div class="mm-l">${faceSVG(170)}<b class="mm-mood">Tranquilo</b><small>Mr. Market</small></div>
        <div class="mm-r"><div class="mm-tape"><div class="tp-bar"><i class="tp-ok"></i></div>
            <span class="tp-mk val"><i></i><em>Valor DCF<br><b>${money(V0)}</b></em></span><span class="tp-mk lim"><i></i><em>Precio máximo<br>con margen</em></span><span class="tp-mk px"><i></i><em>Precio de<br>Mr. Market</em></span></div>
          <div class="mm-kpis"><div><small>Precio que pide</small><b class="mm-p">$0</b></div><div><small>Margen de seguridad</small><b class="mm-m">0 %</b></div><div><small>Precio máximo</small><b class="mm-x">$0</b></div></div>
          <div class="mm-v"><span class="vb"></span></div></div></div>`;
    const sim = {
      kind: 'custom', custom: vis, state0: { an: -21.68, req: 20 },
      controls: [{ k: 'an', label: 'Ánimo de Mr. Market (precio contra valor)', min: -60, max: 60, step: 1, fmt: (v) => pct(v, 1) }, { k: 'req', label: 'Margen de seguridad exigido', min: 0, max: 50, step: 1, unit: ' %', dec: 0 }],
      buttons: [{ label: 'Eufórico +30 %', st: { an: 30 } }, { label: 'Deprimido −45 %', st: { an: -45 } }],
      steps: [{ an: -21.68, req: 20 }, { an: 30 }, { an: -45 }],
      compute: (st) => { const P = V0 * (1 + st.an / 100), ms = -st.an, lim = V0 * (1 - st.req / 100); return { P, ms, lim, req: st.req }; },
      render: (box, v, st) => {
        const X = (x) => Math.max(0, Math.min(100, (x / (1.6 * V0)) * 100)).toFixed(2) + '%';
        box.querySelector('.tp-mk.val').style.left = X(V0); box.querySelector('.tp-mk.lim').style.left = X(v.lim); box.querySelector('.tp-mk.px').style.left = X(v.P);
        box.querySelector('.tp-ok').style.width = X(v.lim);
        box.querySelector('.mm-p').textContent = money(v.P); box.querySelector('.mm-x').textContent = money(v.lim);
        const m = box.querySelector('.mm-m'); m.textContent = pct(v.ms, 1); m.className = 'mm-m ' + (v.ms >= v.req ? 'up' : v.ms >= 0 ? 'warn' : 'dn');
        const f = box.querySelector('.mmface'); setFace(f, st.an / 45);
        box.querySelector('.mm-mood').textContent = st.an > 12 ? 'Eufórico' : st.an < -12 ? 'Deprimido' : 'Tranquilo';
        const z = v.ms >= v.req ? ['Hay margen de seguridad: comprar es razonable', 'up'] : v.ms >= 0 ? ['Abajo del valor, pero sin el margen exigido', 'warn'] : ['Pagarías más de lo que vale', 'dn'];
        const vb = box.querySelector('.vb'); vb.textContent = z[0]; vb.className = 'vb ' + z[1];
      },
    };
    return simSlide(ctx, t, S, sim, { pal: 'gold', cls: 'mmsc', intro: (ctx, el) => ctx.show(el.querySelector('.mmk'), t + 1.0, { y: 30 }),
      beat: (ctx, el, tb, i) => { ctx.valu.act(tb + 0.3, i === 1 ? 'shake' : 'cheer', 1.1); } });
  },
};

// ---------- s08 · ¿Cómo gana dinero La Espiga? ----------
const s08 = {
  build(ctx, t) {
    const html = ccard({ cls: 'bmdef', ic: 'bread', h: 'Modelo de negocio', p: 'La lógica de cómo una empresa <b>crea, entrega y captura valor</b>: qué vende, a quién, por qué canales, con qué costos y con qué márgenes.', chips: ['¿De dónde sale cada peso de utilidad?'], style: 'left:96px;top:260px;width:680px' }) +
      fallHTML(fallRows(E.sales, E.cogs, E.opex), [0, 1250000], { h: 'La cascada de La Espiga · Año 2', cls: 'card glass', style: 'left:96px;top:250px;width:900px' }) +
      `<div class="cents card glass" style="left:96px;top:730px;width:900px"><h5>De cada peso vendido</h5><div class="cbar"><i class="c1" style="width:57.5%">57.5¢ costo</i><i class="c2" style="width:23.3%">23.3¢ gastos</i><i class="c3" style="width:19.2%">19.2¢</i></div><p>Le quedan <b>unos 19 centavos</b> de utilidad de operación.</p></div>`;
    const { el, tt, q, qa } = open(ctx, t, { id: 's08', title: '¿Cómo gana dinero La Espiga?', kick: 'Entender el negocio · el modelo', pal: 'bakery', sets: ['bakery'], html, camFrom: { ...BK_CAM.wide, shift: 520 }, look: 'analyst' });
    setS(ctx, 'bakery', t, bakeryZero({ bake: 1, cust: 1 }), 0.5);
    cam(ctx, 'bakery', t + 0.3, { ...BK_CAM.wide, dist: 44, shift: 560 }, 2.2, 'inout');
    showCard(ctx, q('.bmdef'), t + 0.9);
    ctx.valu.act(t + 1.8, 'point', 1.2);
    t = ctx.stop(Math.max(tt, t + 2.6));
    ctx.hide(q('.bmdef'), t, 0.4);
    cam(ctx, 'bakery', t, { ...BK_CAM.kitchen, shift: 300 }, 1.4, 'inout');
    setS(ctx, 'bakery', t + 0.8, { r1: 1, l_rb: 1, bake: 1 }, 0.5);
    cam(ctx, 'bakery', t + 2.0, { ...BK_CAM.counter, shift: 300 }, 1.4, 'inout');
    setS(ctx, 'bakery', t + 2.2, { r1: 0, l_rb: 0 }, 0.4);
    setS(ctx, 'bakery', t + 2.8, { r0: 1, l_rs: 1, pay: 1 }, 0.8);
    cam(ctx, 'bakery', t + 4.0, { ...BK_CAM.ops, shift: 300 }, 1.4, 'inout');
    setS(ctx, 'bakery', t + 4.2, { r0: 0, l_rs: 0 }, 0.4);
    setS(ctx, 'bakery', t + 4.8, { r2: 1, l_rd: 1, cafe: 1 }, 0.5);
    setS(ctx, 'bakery', t + 5.0, { van: 1 }, 2.4, 'none');
    ctx.sfx(t + 0.8, 'pop'); ctx.sfx(t + 2.8, 'clink'); ctx.sfx(t + 4.8, 'pop');
    ctx.valu.act(t + 3.0, 'nod', 1.0);
    t = ctx.stop(t + 7.5);
    setS(ctx, 'bakery', t, { r2: 0, l_rd: 0 }, 0.4);
    cam(ctx, 'bakery', t, { ...BK_CAM.wide, dist: 46, shift: 760 }, 1.6, 'inout');
    const fall = q('.fall');
    ctx.show(fall, t + 0.3, { y: 30 });
    showFall(ctx, fall, t + 0.7);
    ctx.valu.act(t + 2.6, 'point', 1.2);
    t = ctx.stop(t + 3.6);
    const ce = q('.cents');
    ctx.show(ce, t + 0.1, { y: 26 });
    ctx.M.fromTo([...ce.querySelectorAll('.cbar i')], { scaleX: 0 }, { scaleX: 1, duration: 0.8, ease: 'out', stagger: 0.3, immediateRender: false }, t + 0.4);
    ctx.M.to(fall.querySelector('.fr.res'), { scale: 1.03, duration: 0.5, ease: 'back.out(2)' }, t + 1.4);
    ctx.valu.act(t + 1.4, 'cheer', 1.1);
    return ctx.stop(t + 2.4);
  },
};

// ---------- s09 · La cascada en vivo (simulador) ----------
const DOM9 = [-400000, 1900000];
const s09 = {
  build(ctx, t, S) {
    const vis = fallHTML(fallRows(E.sales, E.cogs, E.opex), DOM9, { h: 'La cascada en vivo', cls: 'glass fallsim', style: '' }).replace('<div class="fall', '<div data-hot class="fall') +
      `<div class="fall-k glass"><div><small>Margen de operación</small><b class="fk-m">19.2 %</b></div><div><small>Contra el caso base ($230,000)</small><b class="fk-d">$0</b></div></div>`;
    const sim = {
      kind: 'custom', custom: vis, state0: { v: 0, p: 0, h: 0 },
      controls: [{ k: 'v', label: 'Pan vendido (volumen)', min: -30, max: 30, step: 1, fmt: (v) => pct(v, 0) }, { k: 'p', label: 'Precio del pan', min: -20, max: 20, step: 1, fmt: (v) => pct(v, 0) }, { k: 'h', label: 'Harina e insumos', min: -20, max: 60, step: 1, fmt: (v) => pct(v, 0) }],
      buttons: [{ label: 'Insumos +40 %', st: { h: 40 } }, { label: 'Precio +8 %', st: { p: 8 } }],
      steps: [{ v: 0, p: 0, h: 0 }, { h: 40 }, { p: 8 }, { v: -10 }],
      ctrlNote: 'Supuesto: la harina y los insumos son 60 % del costo de ventas; los gastos de operación no cambian.',
      compute: (st) => { const Sx = E.sales * (1 + st.v / 100) * (1 + st.p / 100), C = E.cogs * (1 + st.v / 100) * (1 + 0.6 * st.h / 100); return { S: Sx, C, O: E.opex, op: Sx - C - E.opex }; },
      render: (box, v) => {
        setFall(box.querySelector('.fall'), fallRows(v.S, v.C, v.O), DOM9);
        const m = box.querySelector('.fk-m'); m.textContent = ((v.op / v.S) * 100).toFixed(1) + ' %'; m.className = 'fk-m ' + (v.op < 0 ? 'dn' : v.op < 150000 ? 'warn' : 'up');
        const d = v.op - E.ebit, dd = box.querySelector('.fk-d'); dd.textContent = (d < -0.5 ? '−' : d > 0.5 ? '+' : '') + money(Math.abs(d)); dd.className = 'fk-d ' + (d < -0.5 ? 'dn' : d > 0.5 ? 'up' : '');
      },
    };
    return simSlide(ctx, t, S, sim, { pal: 'bakery', sets: ['bakery'], camFrom: { ...BK_CAM.kitchen, shift: 640 }, cls: 'fallsc',
      intro: (ctx, el) => { setS(ctx, 'bakery', t, bakeryZero({ bake: 1, cust: 1, l_cost: 1 }), 0.5); cam(ctx, 'bakery', t + 0.3, { ...BK_CAM.kitchen, dist: 17, shift: 640 }, 2.0); ctx.show(el.querySelector('.fallsim'), t + 1.0, { y: 30 }); ctx.show(el.querySelector('.fall-k'), t + 1.3, { y: 20 }); },
      beat: (ctx, el, tb, i) => { if (i === 2) { setS(ctx, 'bakery', tb, { l_cost: 0, l_sales: 1 }, 0.4); cam(ctx, 'bakery', tb, { ...BK_CAM.counter, dist: 18, shift: 640 }, 1.4); } if (i === 3) setS(ctx, 'bakery', tb, { cust: 0.6 }, 0.8); ctx.valu.act(tb + 0.3, i === 1 ? 'shake' : 'nod', 1.0); } });
  },
};

// ---------- o01 · Business Model Canvas ----------
const CANVAS = [['kp', 'Socios clave', 'users', ''], ['ka', 'Actividades clave', 'bolt', ''], ['kr', 'Recursos clave', 'key', ''], ['vp', 'Propuesta de valor', 'spark', 'Pan artesanal fresco con recetas propias'], ['cr', 'Relación con clientes', 'chat', ''], ['ch', 'Canales', 'truck', 'Venta en el local y pedidos por teléfono'], ['cs', 'Segmentos de clientes', 'user', 'Familias de la colonia y pedidos corporativos'], ['co', 'Estructura de costos', 'coins', 'Harina, renta y sueldos'], ['rs', 'Fuentes de ingresos', 'wallet', 'Menudeo en el mostrador y contratos con cafeterías']];
const o01 = {
  build(ctx, t) {
    const html = `<div class="canvas9">${CANVAS.map(([k, h, ic, a]) => `<div class="cv ${k} ${a ? 'fill' : 'empty'}"><span class="cvh">${icon(ic, 22, 2)} ${h}</span>${a ? `<p class="cva">${a}</p>` : '<span class="cvq">?</span>'}</div>`).join('')}</div>
      <div class="cvnote glass"><b>Ingresos y costos</b> del canvas son las mismas partidas del <b>Estado de Resultados</b> del Módulo 4.</div>`;
    const { el, tt, q, qa } = open(ctx, t, { id: 'o01', title: 'El Business Model Canvas', kick: 'Complementario · Osterwalder (2010)', pal: 'sand', sets: [], html, look: 'analyst' });
    const cv = qa('.cv');
    ctx.show(cv, t + 0.9, { y: 20, s: 0.96, st: 0.08, d: 0.5 });
    ctx.valu.act(t + 1.8, 'point', 1.2);
    t = ctx.stop(Math.max(tt, t + 2.4));
    const fills = qa('.cv.fill .cva');
    ctx.show(fills, t + 0.2, { y: 14, st: 0.35, d: 0.5 });
    ctx.M.to(qa('.cv.fill'), { '--fl': 1, duration: 0.6, stagger: 0.35 }, t + 0.2);
    ctx.sfx(t + 0.3, 'tick');
    t = ctx.stop(t + 2.4);
    ctx.show(qa('.cv.empty .cvq'), t + 0.1, { y: 0, s: 0.4, st: 0.15, d: 0.5, ease: 'back.out(2)' });
    ctx.M.to(qa('.cv.empty'), { '--pulse': 1, duration: 0.5, stagger: 0.15 }, t + 0.1);
    ctx.show(q('.cvnote'), t + 1.0, { y: 20 });
    ctx.valu.act(t + 0.5, 'think', 1.4);
    return ctx.stop(t + 2.2);
  },
};

// ---------- s10 · El foso: ventajas competitivas ----------
const EXAMPLES = ['grandes plataformas digitales', 'software empresarial', 'marcas globales de bebidas y artículos deportivos', 'minoristas de descuento', 'ductos y aeropuertos'];
const s10 = {
  build(ctx, t) {
    const html = ccard({ cls: 'mdef', ic: 'shield', h: 'El foso económico (moat)', p: 'Como el foso de un castillo medieval: las <b>barreras que defienden la rentabilidad</b> de una empresa frente a la competencia.', style: 'left:96px;top:260px;width:660px' }) +
      `<div class="card glass srcs" style="left:96px;top:250px;width:760px"><h5>${icon('flag', 22, 2)} Las cinco fuentes <small>según Morningstar</small></h5>${SOURCES.map(([n, s, c], i) => `<div class="sr" style="--sc:${c}"><span class="sn">${i + 1}</span><div><b>${n}</b><small>${s}</small><em class="ex">Ej.: ${EXAMPLES[i]}</em></div></div>`).join('')}</div>` +
      ccard({ cls: 'mesp', ic: 'bread', h: '¿Y La Espiga?', items: ['<b>Costos de transición moderados</b>: la lealtad de sus clientes', '<b>Activos intangibles</b>: su marca local y sus recetas'], chips: ['Un foso angosto, pero foso'], style: 'left:96px;top:260px;width:680px' });
    const { el, tt, q, qa } = open(ctx, t, { id: 's10', title: 'El foso: ventajas competitivas', kick: 'Entender el negocio · moat', pal: 'mint', sets: ['castle'], html, camFrom: castleZero({ ...CS_CAM.coverIn, moat: 0.6 }), look: 'analyst' });
    setS(ctx, 'castle', t, castleZero({ moat: 0.6 }), 0.4);
    cam(ctx, 'castle', t + 0.3, { ...CS_CAM.right, dist: 36, ty: 2.8, shift: 400 }, 2.8, 'inout');
    setS(ctx, 'castle', t + 1.6, { l_castle: 1, l_moat: 1 }, 0.6);
    setS(ctx, 'castle', t + 1.8, { atk: 0.55 }, 2.4, 'inout');
    showCard(ctx, q('.mdef'), t + 1.0);
    ctx.valu.act(t + 2.2, 'point', 1.2);
    t = ctx.stop(Math.max(tt, t + 4.3));
    ctx.hide(q('.mdef'), t, 0.4);
    setS(ctx, 'castle', t, { l_castle: 0, l_moat: 0 }, 0.4);
    cam(ctx, 'castle', t + 0.2, { ...CS_CAM.right, el: 32, dist: 53, ty: 2.4, shift: 460 }, 1.6, 'inout');
    const sc = q('.srcs'), rows = qa('.sr');
    ctx.show(sc, t + 0.3, { x: -30, y: 0 });
    rows.forEach((r, i) => { ctx.show(r, t + 0.6 + i * 0.35, { x: -20, y: 0, d: 0.5 }); setS(ctx, 'castle', t + 0.6 + i * 0.35, { ['src' + i]: 1, ['l_m' + i]: 1 }, 0.6); ctx.sfx(t + 0.6 + i * 0.35, 'tick'); });
    setS(ctx, 'castle', t + 1.0, { moat: 0.85 }, 2.0, 'inout');
    t = ctx.stop(t + 3.0);
    ctx.show(qa('.sr .ex'), t + 0.1, { x: -12, y: 0, st: 0.3, d: 0.5 });
    ctx.valu.act(t + 0.6, 'nod', 1.0);
    t = ctx.stop(t + 2.2);
    ctx.hide(sc, t, 0.4);
    setS(ctx, 'castle', t + 0.2, { src0: 0, src3: 0, src4: 0, l_m0: 0, l_m3: 0, l_m4: 0, moat: 0.35, l_castle: 0 }, 1.2, 'inout');
    showCard(ctx, q('.mesp'), t + 0.6);
    ctx.valu.act(t + 1.2, 'cheer', 1.1);
    return ctx.stop(t + 2.4);
  },
};

// ---------- s11 · El foso y el ROIC (simulador) ----------
const LAM = [1.2, 0.6, 0.3, 0.15, 0.07, 0.03], MOAT = [0.05, 0.22, 0.35, 0.55, 0.75, 1.0];
const ESP = { s0: 0, s1: 1, s2: 1, s3: 0, s4: 0 };
const roicAt = (n, y) => 10 + 8.33 * Math.exp(-LAM[n] * y);
function roicChart(n) {
  const pts = Array.from({ length: 41 }, (_, i) => [i / 4, roicAt(n, i / 4)]);
  return lineChart({ w: 1100, h: 400, x0: 0, x1: 10, y0: 8, y1: 20, cls: 'onlight', pad: { l: 84, r: 210 },
    series: [{ pts: [[0, 10], [10, 10]], col: '#E8632F', w: 4, dash: '12 10', label: 'Costo de capital 10 %', ly: 9.4 }, { pts, col: '#20B486', w: 7, label: 'ROIC', lx: 10, ly: pts[40][1] + 0.6 }],
    xt: [[0, 'Hoy'], [2, 'Año 2'], [4, 'Año 4'], [6, 'Año 6'], [8, 'Año 8'], [10, 'Año 10']], yt: [[10, '10 %'], [14, '14 %'], [18, '18 %']],
    dots: [{ x: 0, y: 18.33, col: '#20B486', label: '18.3 % hoy', dx: 18, dy: -8 }],
    extra: ({ X, Y }) => `<path class="xs" d="M${X(0)} ${Y(10)} ${pts.map(([x, y]) => `L${X(x)} ${Y(y)}`).join(' ')} L${X(10)} ${Y(10)} Z"/><text class="xst" x="${X(2.4)}" y="${Y(10) - 18}">rentabilidad extra: crea valor</text>` });
}
const s11 = {
  build(ctx, t, S) {
    const vis = `<div class="roicp glass" data-hot><h5>${icon('chart', 22, 2)} ROIC de La Espiga contra su costo de capital <small>modelo ilustrativo</small></h5><div class="rc-svg"></div>
      <div class="rc-k"><div><small>Fuentes de foso</small><b class="rk-n">2 de 5</b></div><div><small>ROIC en el año 5</small><b class="rk-5">0 %</b></div><div><small>ROIC en el año 10</small><b class="rk-10">0 %</b></div><div><small>Años arriba de 12 %</small><b class="rk-y">0</b></div></div></div>`;
    let lastN = -1;
    const sim = {
      kind: 'custom', custom: vis, state0: { ...ESP }, ctrlCls: 'tgrow',
      toggles: SOURCES.map(([n], i) => ({ k: 's' + i, label: n })),
      buttons: [{ label: 'Sin foso', st: { s0: 0, s1: 0, s2: 0, s3: 0, s4: 0 } }, { label: 'La Espiga', st: { ...ESP } }, { label: 'Foso ancho', st: { s0: 1, s1: 1, s2: 1, s3: 1, s4: 1 } }],
      steps: [{ ...ESP }, { s0: 0, s1: 0, s2: 0, s3: 0, s4: 0 }, { ...ESP }, { s0: 1, s1: 1, s2: 1, s3: 1, s4: 1 }],
      compute: (st) => { const n = [0, 1, 2, 3, 4].filter((i) => st['s' + i]).length; return { n, r5: roicAt(n, 5), r10: roicAt(n, 10), yrs: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].filter((y) => roicAt(n, y) > 12).length }; },
      render: (box, v) => {
        if (v.n !== lastN) { box.querySelector('.rc-svg').innerHTML = roicChart(v.n); lastN = v.n; }
        box.querySelector('.rk-n').textContent = `${v.n} de 5`;
        box.querySelector('.rk-5').textContent = v.r5.toFixed(1) + ' %'; box.querySelector('.rk-10').textContent = v.r10.toFixed(1) + ' %';
        const y = box.querySelector('.rk-y'); y.textContent = String(v.yrs); y.className = 'rk-y ' + (v.yrs >= 8 ? 'up' : v.yrs >= 3 ? 'warn' : 'dn');
      },
      drive: (v, st) => { const c = ctx.sets.castle; if (!c || !c.drive) return; c.drive.on = 1; c.drive.moat = MOAT[v.n]; c.drive.src = [0, 1, 2, 3, 4].map((i) => (st['s' + i] ? 1 : 0)); },
      release: () => { const c = ctx.sets.castle; if (c && c.drive) c.drive.on = 0; },
    };
    return simSlide(ctx, t, S, sim, { pal: 'mint', sets: ['castle'], camFrom: castleZero({ ...CS_CAM.sim, src1: 1, src2: 1 }), cls: 'roicsc',
      intro: (ctx, el) => { setS(ctx, 'castle', t, castleZero({ src1: 1, src2: 1, moat: 0.35 }), 0.4); setS(ctx, 'castle', t + 0.6, { atk: 1 }, 2.4, 'inout'); cam(ctx, 'castle', t + 0.3, CS_CAM.sim, 2.4, 'inout'); ctx.show(el.querySelector('.roicp'), t + 1.0, { y: 30 }); },
      beat: (ctx, el, tb, i) => { ctx.valu.act(tb + 0.3, i === 1 ? 'shake' : i === 3 ? 'cheer' : 'nod', 1.1); } });
  },
};

// ---------- o02 · Dónde investigar un negocio ----------
const o02 = {
  build(ctx, t) {
    const doc = (h, rows) => `<div class="mdoc"><b>${h}</b>${rows.map((r) => `<i class="${r[1] || ''}">${r[0]}</i>`).join('')}</div>`;
    const html = `<div class="srcs3">` +
      ccard({ cls: 'sc3', ic: 'doc', h: 'Estados Unidos · 10-K', p: 'Reporte anual que las empresas presentan ante la <b>SEC</b>. Gratis en su sistema <b>EDGAR</b>.', html: doc('Form 10-K', [['Item 1 · Business', 'hot'], ['Item 1A · Risk Factors', 'hot'], ['Item 7 · MD&amp;A'], ['Item 8 · Financial Statements']]) }) +
      ccard({ cls: 'sc3', ic: 'bank', h: 'México · Reporte Anual', p: 'La <b>CNBV</b> lo exige a las empresas de la <b>BMV</b> y la <b>BIVA</b>, con contenido comparable.', html: doc('Reporte Anual', [['La emisora · descripción del negocio', 'hot'], ['Factores de riesgo', 'hot'], ['Información financiera'], ['Administración']]) }) +
      ccard({ cls: 'sc3 rec', ic: 'check', h: 'Antes de escribir una tesis', items: ['Lee la <b>descripción del negocio</b>', 'Lee los <b>factores de riesgo</b> del reporte más reciente', 'Los redacta la administración, que <b>responde legalmente</b> por su exactitud'] }) + `</div>`;
    const { el, tt, qa } = open(ctx, t, { id: 'o02', title: 'Dónde investigar un negocio', kick: 'Complementario · fuentes gratuitas', pal: 'ice', sets: [], html, look: 'analyst' });
    const cs = qa('.sc3');
    showCard(ctx, cs[0], t + 0.9);
    ctx.show([...cs[0].querySelectorAll('.mdoc i')], t + 1.4, { x: -10, y: 0, st: 0.12, d: 0.4 });
    ctx.valu.act(t + 1.8, 'point', 1.2);
    t = ctx.stop(Math.max(tt, t + 2.6));
    showCard(ctx, cs[1], t + 0.1);
    ctx.show([...cs[1].querySelectorAll('.mdoc i')], t + 0.6, { x: -10, y: 0, st: 0.12, d: 0.4 });
    t = ctx.stop(t + 1.8);
    showCard(ctx, cs[2], t + 0.1);
    ctx.M.to(qa('.mdoc i.hot'), { '--hl': 1, duration: 0.5, stagger: 0.15 }, t + 0.6);
    ctx.valu.act(t + 0.8, 'nod', 1.0);
    return ctx.stop(t + 2.2);
  },
};

export default { s01, s02, s03, s04, s05, s06, s07, s08, s09, o01, s10, s11, o02 };
