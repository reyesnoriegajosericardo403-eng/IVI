// Bloque 1 · Diego: portada, Tonalli, misión y visión, valores.
import { ml, lt, icon } from '../ui.js';

const NAMES = ['Diego Arriaga Rodríguez', 'Daniel Herrera Hernández', 'Tania Mendoza Hurtado', 'José Ricardo Reyes Noriega', 'Natalia Ximena Romero Rivera'];
const OFF = 1500;

export const s01 = {
  id: 's01',
  mount(el) {
    el.innerHTML = `
    <div class="a on-dark" style="left:96px;top:240px;width:1200px">
      <h1 class="disp" style="font-size:104px">${ml(['De Michoacán', 'a San Petersburgo'])}</h1>
      <p class="lead soft" style="margin-top:40px;width:780px">${ml(['Plan de exportación de mermelada Tonalli:', 'cadena de suministro sustentable', 'y logística internacional'])}</p>
    </div>
    <div class="a on-dark team" style="left:96px;top:790px;width:1200px;display:grid;grid-template-columns:repeat(2,max-content);gap:12px 48px;white-space:nowrap">
      ${NAMES.map((n) => `<span class="nm" style="font-size:28px;font-weight:500">${n}</span>`).join('')}
    </div>`;
  },
  build(ctx, t0) {
    const { M, gsap } = ctx, el = this.el;
    gsap.set(el, { autoAlpha: 1 });
    const J = ctx.J;
    Object.assign(J.fresa, { x: 1235, y: OFF, h: 470, ry: -30, rz: -6 });
    Object.assign(J.mango, { x: 1510, y: OFF, h: 570, ry: -8, rz: 0 });
    Object.assign(J.guayaba, { x: 1780, y: OFF, h: 470, ry: 24, rz: 5 });
    ctx.on3d(ctx.jars, t0);
    gsap.set(el.querySelectorAll('.nm'), { autoAlpha: 0, y: 18 });
    M.to('#curtain', { autoAlpha: 0, duration: 1.6, ease: 'power2.out' }, t0);
    ctx.reveal(el.querySelector('h1'), t0 + 0.5, { dur: 1.3, stagger: 0.16 });
    ctx.reveal(el.querySelector('.lead'), t0 + 1.25, { stagger: 0.08 });
    // los frascos suben en cascada no uniforme: el central primero y más lejos
    ctx.jar('mango', { y: 540 }, t0 + 0.6, 1.9, 'out');
    ctx.jar('fresa', { y: 600 }, t0 + 0.85, 1.7, 'out');
    ctx.jar('guayaba', { y: 612 }, t0 + 0.98, 1.65, 'out');
    let t = t0 + 3.2; ctx.stop(t, 0, 0);
    t += 0.06;
    M.to(el.querySelectorAll('.nm'), { autoAlpha: 1, y: 0, duration: 0.7, ease: 'out', stagger: (i) => [0, 0.06, 0.1, 0.13, 0.15][i] }, t);
    t += 1.4; ctx.stop(t, 0, 1);
    return t;
  },
};

const FLAV = {
  fresa: { name: 'Fresa', c: 'var(--fresa)', l: ['Mermelada de fresa', 'Strawberry jam', 'Джем клубничный'], fact: 'Michoacán produce el 59 % de la fresa de México.' },
  mango: { name: 'Mango Ataulfo', c: 'var(--ambar)', l: ['Mermelada de mango Ataulfo', 'Ataulfo mango jam', 'Джем из манго'], fact: 'Del Soconusco, Chiapas. Pulpa congelada para producir todo el año.' },
  guayaba: { name: 'Guayaba', c: 'var(--guayaba)', l: ['Mermelada de guayaba', 'Guava jam', 'Джем из гуавы'], fact: 'De productores de Michoacán, con precio pactado por temporada.' },
};
const ORDER = ['fresa', 'mango', 'guayaba'];

export const s02 = {
  id: 's02',
  mount(el) {
    el.innerHTML = `
    <div class="a on-light intro" style="left:96px;top:190px;width:760px">
      <h1 class="disp" style="font-size:168px">${ml(['Tonalli'])}</h1>
      <p class="lead" style="margin-top:26px">${ml(['Del náhuatl <i>tonalli</i>: el calor', 'del sol y del día.'])}</p>
      <p class="body soft" style="margin-top:30px">${ml(['Conservas sustentables de Zamora,', 'Michoacán. Compramos fruta a', 'cooperativas con precio pactado', 'por temporada.'])}</p>
      <p class="body" style="margin-top:34px;font-weight:600">${ml(['Tres sabores, frascos de 300 g', 'y 40 000 frascos por semana.'])}</p>
    </div>
    ${ORDER.map((k) => { const f = FLAV[k]; return `
    <div class="a on-light fl fl-${k}" style="left:96px;top:250px;width:760px">
      <h2 class="disp" style="font-size:${f.name.length > 8 ? 104 : 132}px;color:${f.c}">${ml([f.name])}</h2>
      <div class="lead" style="margin-top:30px;line-height:1.35">${ml([f.l[0], `<span class="soft">${f.l[1]}</span>`, `<span style="font-family:Jost">${f.l[2]}</span>`])}</div>
      <p class="body soft" style="margin-top:34px;width:640px">${ml([f.fact])}</p>
    </div>`; }).join('')}`;
  },
  build(ctx, t0) {
    const { M, gsap } = ctx, el = this.el, s1 = ctx.scene('s01');
    // relevo: el título se va, los frascos se acomodan en fila; el fondo amanece a crema
    ctx.conceal(s1, t0); ctx.hide(s1.querySelectorAll('.nm'), t0, { stagger: 0.03 });
    ctx.sceneOff(s1, t0 + 0.9); ctx.sceneOn(el, t0 + 0.4);
    ctx.palette(t0 + 0.1, 1.6, 'guinda', 'crema');
    ctx.jar('fresa', { x: 1090, y: 610, h: 470, ry: -14, rz: 0 }, t0 + 0.2, 1.6);
    ctx.jar('mango', { x: 1400, y: 580, h: 530, ry: 0 }, t0 + 0.12, 1.6);
    ctx.jar('guayaba', { x: 1710, y: 610, h: 470, ry: 14, rz: 0 }, t0 + 0.26, 1.6);
    const intro = el.querySelector('.intro');
    ctx.reveal(intro.querySelector('h1'), t0 + 0.7, { dur: 1.2 });
    ctx.reveal(intro.querySelectorAll('p'), t0 + 1.05, { stagger: 0.06 });
    let t = t0 + 3.0; ctx.stop(t, 1, 0);
    // tres clics: la cámara sigue a cada sabor
    ORDER.forEach((k, i) => {
      t += 0.06;
      const others = ORDER.filter((x) => x !== k);
      if (i === 0) ctx.conceal(intro, t); else ctx.conceal(el.querySelector('.fl-' + ORDER[i - 1]), t);
      ctx.jar(k, { x: 1330, y: 540, h: 860, ry: 0, rz: -3 }, t + 0.1, 1.5);
      others.forEach((o, j) => ctx.jar(o, { x: 1680 + j * 145, y: 870, h: 230, ry: 0, rz: 0 }, t + 0.05 + j * 0.05, 1.4));
      ctx.reveal(el.querySelector('.fl-' + k), t + 0.55, { stagger: 0.07 });
      t += 2.6; ctx.stop(t, 1, i + 1);
    });
    return t;
  },
};

export const s03 = {
  id: 's03',
  mount(el) {
    el.innerHTML = `
    <svg class="a sun" viewBox="-100 -100 200 200" width="1100" height="1100" style="left:1080px;top:-330px;opacity:.13">
      ${Array.from({ length: 36 }, (_, i) => `<line x1="0" y1="-38" x2="0" y2="${i % 2 ? -78 : -96}" stroke="#CFAE6B" stroke-width="${i % 2 ? 1.2 : 2.2}" stroke-linecap="round" transform="rotate(${i * 10})"/>`).join('')}
      <circle r="30" fill="none" stroke="#CFAE6B" stroke-width="2.4"/>
    </svg>
    <div class="a on-dark mis" style="left:96px;top:120px;width:780px">
      <h2 class="disp" style="font-size:84px">${ml(['Misión'])}</h2>
      <p class="lead" style="margin-top:28px;font-size:38px">${ml(['Transformar fruta mexicana en', 'mermeladas de calidad, con procesos', 'limpios y trazables, para llevar sabor', 'y valor justo a los productores y a las', 'familias que nos eligen, en México', 'y en el mundo.'])}</p>
    </div>
    <div class="a on-dark vis" style="left:1010px;top:120px;width:820px">
      <h2 class="disp" style="font-size:84px">${ml(['Visión 2031'])}</h2>
      <p class="lead" style="margin-top:28px;font-size:38px">${ml(['Ser una conservera mexicana', 'reconocida por su comercio justo y su', 'cumplimiento internacional, presente', 'en al menos tres mercados de', 'exportación y con trazabilidad', 'de la parcela al anaquel.'])}</p>
    </div>
    <div class="a on-dark phi" style="left:96px;top:735px;width:1730px">
      <div class="hair" style="margin-bottom:34px"></div>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:56px">
        ${[['leaf', 'La calidad empieza', 'en el campo'], ['people', 'La eficiencia no', 'sacrifica a nadie'], ['law', 'Cumplir es una', 'ventaja competitiva']].map(([ic, a, b]) => `
        <div class="ph" style="display:flex;gap:20px;align-items:flex-start"><span style="color:var(--ambar-c);flex:none;margin-top:4px">${icon(ic, 50)}</span><p class="disp it" style="font-weight:600;font-size:40px;line-height:1.12">${ml([a, b])}</p></div>`).join('')}
      </div>
    </div>`;
  },
  build(ctx, t0) {
    const { M, gsap } = ctx, el = this.el, s2 = ctx.scene('s02');
    ctx.conceal(s2.querySelector('.fl-guayaba'), t0);
    ctx.sceneOff(s2, t0 + 0.7); ctx.sceneOn(el, t0 + 0.3);
    ctx.palette(t0, 1.5, 'crema', 'noche');
    // los frascos salen flotando hacia arriba, como si el sol los levantara
    ctx.jar('guayaba', { y: -420, ry: 40 }, t0, 1.3, 'inout');
    ctx.jar('fresa', { y: -420, x: 1500 }, t0 + 0.08, 1.3, 'inout');
    ctx.jar('mango', { y: -420, x: 1700 }, t0 + 0.14, 1.3, 'inout');
    ctx.on3d(ctx.jars, t0 + 1.5, 0);
    const sun = el.querySelector('.sun');
    gsap.set(sun, { rotation: -20, scale: 0.9, autoAlpha: 0 });
    M.to(sun, { rotation: 40, scale: 1, autoAlpha: 0.13, duration: 14, ease: 'none' }, t0 + 0.4);
    gsap.set(el.querySelector('.hair'), { scaleX: 0, transformOrigin: '0 50%' });
    ctx.reveal(el.querySelector('.mis'), t0 + 0.6, { stagger: 0.06 });
    let t = t0 + 2.8; ctx.stop(t, 2, 0);
    t += 0.06;
    M.to(el.querySelector('.mis'), { opacity: 0.5, duration: 0.6 }, t);
    ctx.reveal(el.querySelector('.vis'), t + 0.1, { stagger: 0.06 });
    t += 2.4; ctx.stop(t, 2, 1);
    t += 0.06;
    M.to(el.querySelector('.vis'), { opacity: 0.5, duration: 0.6 }, t);
    M.to(el.querySelector('.hair'), { scaleX: 1, duration: 1.0, ease: 'out' }, t);
    ctx.reveal(el.querySelectorAll('.ph'), t + 0.2, { stagger: 0.12 });
    t += 2.2; ctx.stop(t, 2, 2);
    return t;
  },
};

const HEX = [
  { k: 'Comercio justo', c: '#4C7A34', d: 'Precio pactado por temporada y pago puntual a cooperativas.' },
  { k: 'Calidad e inocuidad', c: '#B2122F', d: 'Buenas prácticas y análisis de riesgos en cada lote.' },
  { k: 'Transparencia', c: '#7A5A4D', d: 'Trazabilidad por lote y comunicación abierta.' },
  { k: 'Sustentabilidad', c: '#D8791B', d: 'Agua y energía eficientes, vidrio reciclable.' },
  { k: 'Respeto e igualdad', c: '#B84A66', d: 'Empleo digno, seguridad laboral y equidad de género.' },
  { k: 'Legalidad', c: '#5C0F22', d: 'Cumplimiento en México y en cada destino.' },
];
const HW = 300, HH = HW * 1.1547, CX = 540, CY = 560;
const HPOS = [[0.5, -0.75], [1, 0], [0.5, 0.75], [-0.5, 0.75], [-1, 0], [-0.5, -0.75]];

export const s04 = {
  id: 's04',
  mount(el) {
    const hex = (x, y, c, txt, cls) => `<div class="a hx ${cls}" style="left:${x - HW / 2}px;top:${y - HH / 2}px;width:${HW}px;height:${HH}px;background:${c};clip-path:polygon(50% 0,100% 25%,100% 75%,50% 100%,0 75%,0 25%);display:flex;align-items:center;justify-content:center;text-align:center;padding:0 34px"><b class="disp" style="color:#FBF5EC;font-weight:700;font-size:${txt.length > 14 ? 34 : 40}px;line-height:1.05">${txt}</b></div>`;
    el.innerHTML = `
    <div class="a comb" style="left:0;top:0;width:1100px;height:1080px">
      ${hex(CX, CY, '#1A060B', 'Tonalli', 'hc')}
      ${HEX.map((h, i) => hex(CX + HPOS[i][0] * (HW + 12), CY + HPOS[i][1] * (HH + 14), h.c, h.k, 'hv hv' + i)).join('')}
    </div>
    <div class="a on-light" style="left:1100px;top:130px;width:740px">
      <h2 class="disp" style="font-size:70px">${ml(['Una red de personas'])}</h2>
      <div class="rows vals" style="margin-top:34px;gap:16px">
        ${HEX.map((h, i) => `<div class="v v${i}" style="display:grid;grid-template-columns:22px 1fr;gap:18px;align-items:baseline"><i style="width:16px;height:16px;border-radius:50%;background:${h.c};display:block"></i><div><b style="font-family:Bodoni;font-weight:700;font-size:34px;color:${h.c}">${h.k}</b><span class="body soft" style="display:block;font-size:25px;line-height:1.32">${h.d}</span></div></div>`).join('')}
      </div>
    </div>
    <div class="a on-light q" style="left:860px;top:250px;width:960px">
      <p class="disp it" style="font-weight:600;font-size:66px;line-height:1.14;color:var(--guinda)">${ml(['¿Qué debe cumplir Tonalli,', 'y cómo debe organizar su', 'cadena, para exportar a Rusia', 'de forma legal, rentable', 'y responsable?'])}</p>
    </div>`;
  },
  build(ctx, t0) {
    const { M, gsap } = ctx, el = this.el, s3 = ctx.scene('s03');
    ctx.conceal(s3, t0); M.to(s3.querySelector('.sun'), { autoAlpha: 0, duration: 0.6 }, t0);
    ctx.sceneOff(s3, t0 + 0.8); ctx.sceneOn(el, t0 + 0.3);
    ctx.palette(t0, 1.4, 'noche', 'crema');
    const hc = el.querySelector('.hc'), hv = [...el.querySelectorAll('.hv')], vals = [...el.querySelectorAll('.v')];
    gsap.set(hc, { scale: 0.9, autoAlpha: 0, rotation: -30 });
    gsap.set(hv, { scale: 0.9, autoAlpha: 0, x: (i) => -HPOS[i][0] * 90, y: (i) => -HPOS[i][1] * 90 });
    gsap.set(vals, { autoAlpha: 0, x: -20 });
    M.to(hc, { scale: 1, autoAlpha: 1, rotation: 0, duration: 1.1, ease: 'out' }, t0 + 0.5);
    ctx.reveal(el.querySelector('h2'), t0 + 0.7);
    let t = t0 + 2.4; ctx.stop(t, 3, 0);
    [[0, 1, 2], [3, 4, 5]].forEach((grp, gi) => {
      t += 0.06;
      grp.forEach((i, j) => {
        M.to(hv[i], { scale: 1, autoAlpha: 1, x: 0, y: 0, duration: 0.85, ease: 'out' }, t + [0, 0.07, 0.12][j]);
        M.to(vals[i], { autoAlpha: 1, x: 0, duration: 0.7, ease: 'out' }, t + 0.25 + [0, 0.07, 0.12][j]);
      });
      t += 2.0; ctx.stop(t, 3, gi + 1);
    });
    // la pregunta guía: el panal se repliega y la pregunta toma la pantalla
    t += 0.06;
    ctx.hide(vals, t, { stagger: 0.02 }); ctx.conceal(el.querySelector('h2'), t);
    M.to(el.querySelector('.comb'), { scale: 0.62, x: -170, y: 0, duration: 1.3, ease: 'inout', transformOrigin: `${CX}px ${CY}px` }, t + 0.1);
    ctx.reveal(el.querySelector('.q'), t + 0.6, { stagger: 0.1, dur: 1.2 });
    t += 3.0; ctx.stop(t, 3, 3);
    return t;
  },
};
