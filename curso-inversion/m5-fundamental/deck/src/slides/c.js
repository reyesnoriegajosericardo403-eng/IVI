// Bloque C del M5 · Parte 2: capítulo 4 ★ «Gobierno corporativo» (noche morada) y capítulo 5 «Valuación por DCF»
// (río del tiempo: pilas de flujos que se encogen a valor presente, CAPM, La Espiga paso a paso, DCF en vivo, escenarios).
import { icon } from '../ui.js';
import { cam, setS, ccard, showCard, open, chapterCover, lbOff } from './common.js';
import { BK_CAM } from '../world/bakery.js';
import { RV_CAM } from '../world/river.js';
import { simSlide } from './simslide.js';
import { money } from './sim.js';
import { E, BASE, PES, OPT, dcf, wacc, KD0, WE, WD, f0 } from '../fin.js';
import { bakeryZero, riverZero } from './parts.js';

const GREEN = '#2E9E7A', AMBER = '#F2A33A', RED = '#E8492F';
const M = (n) => '$' + f0(Math.round(n));

// ======================= Capítulo 4 · ★ Gobierno corporativo (noche morada) =======================
const o08 = {
  build(ctx, t) {
    const r = chapterCover(ctx, t, { id: 'o08', n: 4, title: ['Gobierno', 'corporativo'], sub: 'El mejor negocio puede destruir valor si quien lo dirige decide mal o actúa en su propio interés.', kick: 'Capítulo 4 · complementario', pal: 'bakery', sets: ['bakery'], camFrom: { ...BK_CAM.owners, az: 28, dist: 9, shift: 0, ...bakeryZero({ bake: 0.4 }) }, chips: ['Consejo', 'Directivos', 'Accionistas', 'Señales de alerta'], look: 'analyst' });
    cam(ctx, 'bakery', r.t0 + 0.4, { ...BK_CAM.finance, dist: 26, tx: 25, shift: 560 }, 3.6, 'inout');
    t = ctx.stop(r.ready);
    lbOff(ctx, t);
    setS(ctx, 'bakery', t + 0.3, { own: 1, r5: 1 }, 1.2);
    ctx.valu.act(t + 0.5, 'think', 1.4);
    return ctx.stop(t + 2.6);
  },
};

const PILLARS = [['users', 'Independencia del consejo'], ['key', 'Propiedad de los directivos'], ['coins', 'Compensación al largo plazo'], ['eye', 'Transparencia'], ['check', 'Derechos de los accionistas']];
const o09 = {
  build(ctx, t) {
    const html = ccard({ cls: 'gdef', ic: 'users', h: '¿Qué es?', p: 'El conjunto de reglas y prácticas con que se <b>dirige y controla</b> una empresa: la relación entre…', chips: ['la administración', 'el consejo', 'los accionistas', 'otras partes interesadas'], style: 'left:96px;top:250px;width:1120px' }) +
      `<div class="card glass oecd" style="left:96px;top:560px;width:1240px"><h5>${icon('globe', 22, 2)} Principios de la OCDE <small>la referencia mundial · en el currículo del CFA Institute</small></h5><div class="tl4">${[['1999', 'Se publican'], ['2004', 'Primera revisión'], ['2015', 'El G20 los adopta: Principios G20/OCDE'], ['2023', 'Actualización · capítulo de sostenibilidad']].map(([y, d]) => `<div class="tq"><b>${y}</b><small>${d}</small></div>`).join('')}</div></div>` +
      `<div class="pillars">${PILLARS.map(([ic, n], i) => `<div class="pl glass"><span class="pn">${i + 1}</span><span class="ic">${icon(ic, 30, 1.9)}</span><b>${n}</b></div>`).join('')}</div>` +
      ccard({ cls: 'gbf', ic: 'user', h: 'Warren Buffett insiste', p: 'La <b>calidad e integridad de la administración</b> son, junto con la calidad del negocio, los dos factores más importantes de una inversión de largo plazo.', style: 'left:96px;top:620px;width:1240px' });
    const { el, tt, q, qa } = open(ctx, t, { id: 'o09', title: '¿Qué es el gobierno corporativo?', kick: 'Gobierno corporativo · complementario', pal: 'bakery', sets: ['bakery'], html, camFrom: { ...BK_CAM.finance, dist: 26, tx: 25, shift: 600 }, look: 'analyst' });
    setS(ctx, 'bakery', t, bakeryZero({ bake: 0.4, own: 1 }), 0.5);
    showCard(ctx, q('.gdef'), t + 0.9);
    ctx.valu.act(t + 1.8, 'point', 1.2);
    t = ctx.stop(Math.max(tt, t + 2.6));
    const oe = q('.oecd');
    ctx.show(oe, t + 0.1, { y: 26 });
    ctx.show(qa('.tq'), t + 0.4, { x: -20, y: 0, st: 0.3, d: 0.5 });
    ctx.sfx(t + 0.4, 'tick');
    t = ctx.stop(t + 2.2);
    ctx.hide([q('.gdef'), oe], t, 0.4);
    ctx.show(qa('.pl'), t + 0.4, { y: 30, st: 0.16, s: 0.94 });
    ctx.valu.act(t + 1.2, 'nod', 1.0);
    t = ctx.stop(t + 2.2);
    showCard(ctx, q('.gbf'), t + 0.1);
    ctx.valu.act(t + 0.5, 'think', 1.4);
    return ctx.stop(t + 2.0);
  },
};

// ---------- o10 · Tarjeta de gobierno (simulador) ----------
const ownScore = (x) => (x < 10 ? 4 + 0.6 * x : x <= 30 ? 10 : Math.max(0, 10 - (x - 30) * 0.2));
const G_GOOD = { ind: 9, own: 15, comp: 8, tr: 9, der: 8, aud: 0, rel: 0, dual: 0, rot: 0 };
const G_BAD = { ind: 2, own: 65, comp: 3, tr: 3, der: 2, aud: 0, rel: 1, dual: 1, rot: 0 };
function radarSVG() {
  const R = 150, ang = (i) => -Math.PI / 2 + (i * 2 * Math.PI) / 5, pt = (i, k) => [(Math.cos(ang(i)) * R * k).toFixed(1), (Math.sin(ang(i)) * R * k).toFixed(1)];
  const ring = (k) => `<polygon class="rg" points="${[0, 1, 2, 3, 4].map((i) => pt(i, k).join(',')).join(' ')}"/>`;
  const lab = ['Independencia', 'Propiedad', 'Compensación', 'Transparencia', 'Derechos'];
  return `<svg class="radar" viewBox="-275 -205 550 400" width="484" height="352">${[0.25, 0.5, 0.75, 1].map(ring).join('')}${[0, 1, 2, 3, 4].map((i) => `<line class="ra" x1="0" y1="0" x2="${pt(i, 1)[0]}" y2="${pt(i, 1)[1]}"/><text class="rl" x="${(+pt(i, i === 1 || i === 4 ? 1.07 : 1.2)[0] + (i === 1 ? 6 : i === 4 ? -6 : 0)).toFixed(1)}" y="${+pt(i, i === 1 || i === 4 ? 1.07 : 1.2)[1] + 7}" style="text-anchor:${i === 1 ? 'start' : i === 4 ? 'end' : 'middle'}">${lab[i]}</text>`).join('')}<polygon class="rp" points="0,0 0,0 0,0 0,0 0,0"/></svg>`;
}
const o10 = {
  build(ctx, t, S) {
    const vis = `<div class="gov glass" data-hot>${radarSVG()}<div class="gv-r"><small>Calificación ilustrativa</small><b class="gv-s">0</b><span class="gv-z"></span>
        <div class="gv-m"><small>Margen de seguridad extra que exigiría</small><b class="gv-x">+0 puntos</b></div><p class="gv-f"></p></div></div>`;
    const sim = {
      kind: 'custom', custom: vis, state0: { ...G_GOOD }, ctrlCls: 'tgrow',
      controls: [{ k: 'ind', label: 'Independencia del consejo', min: 0, max: 10, step: 1, dec: 0, unit: '' }, { k: 'own', label: 'Propiedad de los directivos', min: 0, max: 80, step: 1, dec: 0, unit: ' %' }, { k: 'comp', label: 'Compensación al largo plazo', min: 0, max: 10, step: 1, dec: 0, unit: '' }, { k: 'tr', label: 'Transparencia', min: 0, max: 10, step: 1, dec: 0, unit: '' }, { k: 'der', label: 'Derechos de accionistas', min: 0, max: 10, step: 1, dec: 0, unit: '' }],
      toggles: [{ k: 'aud', label: 'Cambios de auditor' }, { k: 'rel', label: 'Partes relacionadas' }, { k: 'dual', label: 'Acciones de doble clase' }, { k: 'rot', label: 'Rotación de directivos' }],
      buttons: [{ label: 'Buenas prácticas', st: { ...G_GOOD } }, { label: 'Señales de alerta', st: { ...G_BAD } }],
      steps: [{ ...G_GOOD }, { own: 70 }, { ...G_BAD }],
      compute: (st) => {
        const sc = [st.ind, ownScore(st.own), st.comp, st.tr, st.der], flags = ['aud', 'rel', 'dual', 'rot'].filter((k) => st[k]).length;
        const s = Math.max(0, Math.min(100, sc.reduce((a, b) => a + b, 0) * 2 - 10 * flags));
        return { sc, flags, s, x: s >= 80 ? 0 : s >= 60 ? 5 : s >= 40 ? 10 : 15 };
      },
      render: (box, v) => {
        const R = 150, ang = (i) => -Math.PI / 2 + (i * 2 * Math.PI) / 5;
        box.querySelector('.rp').setAttribute('points', v.sc.map((k, i) => `${(Math.cos(ang(i)) * R * k / 10).toFixed(1)},${(Math.sin(ang(i)) * R * k / 10).toFixed(1)}`).join(' '));
        box.querySelector('.gv-s').textContent = Math.round(v.s);
        const z = v.s >= 80 ? ['Buen gobierno', 'up'] : v.s >= 60 ? ['Aceptable', 'mid'] : v.s >= 40 ? ['Débil', 'warn'] : ['Señales de alerta', 'dn'];
        const e = box.querySelector('.gv-z'); e.textContent = z[0]; e.className = 'gv-z ' + z[1];
        box.querySelector('.radar').setAttribute('class', 'radar ' + z[1]);
        box.querySelector('.gv-x').textContent = '+' + v.x + ' puntos';
        box.querySelector('.gv-f').textContent = v.flags ? `${v.flags} señal${v.flags > 1 ? 'es' : ''} de alerta: −${v.flags * 10}` : 'Sin señales de alerta';
      },
    };
    return simSlide(ctx, t, S, sim, { pal: 'bakery', cls: 'govsc', intro: (ctx, el) => ctx.show(el.querySelector('.gov'), t + 1.0, { y: 30 }),
      beat: (ctx, el, tb, i) => { ctx.valu.act(tb + 0.3, i === 2 ? 'shake' : 'think', 1.1); } });
  },
};

// ---------- o11 · Señales de alerta y el caso Enron ----------
const FLAGS = [['swap', 'Cambios de auditor', 'frecuentes o sin explicación'], ['link', 'Partes relacionadas', 'operaciones sin justificación clara'], ['key', 'Acciones de doble clase', 'control desproporcionado de los fundadores'], ['user', 'Rotación alta', 'de directores de finanzas o consejeros']];
const o11 = {
  build(ctx, t) {
    const html = `<div class="flags4">${FLAGS.map(([ic, h, s]) => `<div class="fl glass"><span class="ic">${icon(ic, 30, 1.9)}</span><b>${h}</b><small>${s}</small></div>`).join('')}</div>
      <div class="card glass enron" style="left:96px;top:250px;width:1460px"><h5>${icon('alert', 22, 2)} El caso Enron</h5><div class="en4">${[['Utilidades crecientes', 'vista como una de las empresas más innovadoras de Estados Unidos', 'ok'], ['Lo que ocultaba', 'deuda y pérdidas en entidades fuera de balance, con la aparente complicidad de su auditor', 'warn'], ['Diciembre de 2001', 'quiebra: se esfuman sus acciones y los fondos de retiro de miles de empleados', 'dn'], ['2002', 'respuesta: la Ley Sarbanes-Oxley', 'law']].map(([h, s, c]) => `<div class="eq ${c}"><b>${h}</b><small>${s}</small></div>`).join('<i class="ea">' + icon('arrow', 26, 2.2) + '</i>')}</div></div>` +
      `<div class="why glass enl" style="left:96px;top:640px;max-width:1240px"><b>La lección:</b> si los números son consistentemente difíciles de entender, o la administración se resiste a explicarlos, eso ya es una señal de alerta.</div>`;
    const { el, tt, q, qa } = open(ctx, t, { id: 'o11', title: 'Señales de alerta y el caso Enron', kick: 'Gobierno corporativo · complementario', pal: 'bakery', sets: [], html, look: 'analyst' });
    ctx.show(qa('.fl'), t + 0.9, { y: 30, st: 0.18, s: 0.95 });
    ctx.valu.act(t + 1.8, 'point', 1.2);
    t = ctx.stop(Math.max(tt, t + 2.6));
    ctx.hide(qa('.fl'), t, 0.4);
    const en = q('.enron'), eq = qa('.eq'), ea = qa('.ea');
    ctx.show(en, t + 0.4, { y: 26 });
    ctx.M.set([...eq, ...ea], { autoAlpha: 0 }, t);
    ctx.show([eq[0], ea[0], eq[1]], t + 0.7, { x: -20, y: 0, st: 0.4 });
    ctx.valu.act(t + 1.6, 'think', 1.4);
    t = ctx.stop(t + 2.6);
    ctx.show([ea[1], eq[2], ea[2], eq[3]], t + 0.1, { x: -20, y: 0, st: 0.35 });
    ctx.sfx(t + 0.5, 'crash');
    ctx.valu.act(t + 0.6, 'shake', 1.0);
    t = ctx.stop(t + 2.2);
    ctx.show(q('.enl'), t + 0.1, { y: 20 });
    ctx.valu.act(t + 0.5, 'nod', 1.0);
    return ctx.stop(t + 1.8);
  },
};

const o12 = {
  build(ctx, t) {
    const pos = [[96, 250], [960, 250], [96, 560], [960, 560]];
    const cards = [
      { ic: 'check', h: 'Voto por delegación (proxy voting)', p: 'Según la OCDE, los inversionistas institucionales deben <b>ejercer sus votos</b>: elección de consejeros, compensación y grandes operaciones.' },
      { ic: 'mega', h: 'El inversionista activista', p: 'Compra una posición importante para <b>presionar cambios</b> en la administración, la estrategia o el uso del capital: cartas públicas y campañas de voto.' },
      { ic: 'globe', h: '2023 · sostenibilidad y resiliencia', p: 'Nuevo capítulo: riesgos ambientales, sociales y de largo plazo que <b>no aparecen</b> en los estados financieros históricos.' },
      { ic: 'flag', h: 'En México', p: 'Código de Principios y Mejores Prácticas del <b>Consejo Coordinador Empresarial</b> (desde 1999): «cumple o explica»; la CNBV pide revelar su adopción en el Reporte Anual.' },
    ];
    const html = cards.map((c, i) => ccard({ cls: 'vt', ...c, style: `left:${pos[i][0]}px;top:${pos[i][1]}px;width:800px` })).join('');
    const { el, tt, qa } = open(ctx, t, { id: 'o12', title: 'El inversionista también vota', kick: 'Gobierno corporativo · complementario', pal: 'bakery', sets: [], html, look: 'analyst' });
    const cs = qa('.vt');
    showCard(ctx, cs[0], t + 0.9);
    ctx.valu.act(t + 1.8, 'point', 1.2);
    t = ctx.stop(Math.max(tt, t + 2.6));
    for (let i = 1; i < 4; i++) {
      showCard(ctx, cs[i], t + 0.1);
      ctx.valu.act(t + 0.5, i === 3 ? 'cheer' : 'nod', 1.0);
      t = ctx.stop(t + 1.8);
    }
    return t;
  },
};

// ======================= Capítulo 5 · Valuación por DCF (río del tiempo) =======================
const s21 = {
  build(ctx, t) {
    const r = chapterCover(ctx, t, { id: 's21', n: 5, title: ['Valuación', 'por DCF'], sub: 'Una empresa vale hoy lo que valen hoy todos los flujos de dinero que generará en el futuro.', pal: 'ice', sets: ['river'], camFrom: { ...RV_CAM.coverIn, ...riverZero({ arch: 1, l_today: 0 }) }, chips: ['Flujos', 'Descontar', 'Valor terminal'], look: 'analyst' });
    cam(ctx, 'river', r.t0 + 0.4, RV_CAM.cover, 3.6, 'inout');
    setS(ctx, 'river', r.t0 + 1.4, { show: 1 }, 2.4, 'inout');
    t = ctx.stop(r.ready);
    lbOff(ctx, t);
    setS(ctx, 'river', t + 0.2, { tv: 1 }, 1.4, 'out');
    setS(ctx, 'river', t + 0.6, { disc: 1 }, 2.6, 'inout');
    ctx.sfx(t + 0.6, 'whoosh');
    ctx.valu.act(t + 0.8, 'nod', 1.0);
    ctx.valu.say(t + 1.2, 'Suena difícil, pero cabe en <em>una frase</em>.', { side: 'top', w: 340, dx: -50 });
    return ctx.stop(t + 3.6);
  },
};

const s22 = {
  build(ctx, t) {
    const html = ccard({ cls: 'dam', ic: 'search', h: 'Valor intrínseco', p: 'Aswath Damodaran (NYU Stern): todo activo tiene un valor intrínseco que se estima con sus <b>fundamentales</b>, no con lo que otros están dispuestos a pagar hoy.', style: 'left:96px;top:250px;width:720px' }) +
      ccard({ cls: 'pw', ic: 'clock', h: 'Un peso de mañana vale menos', p: 'Estas pilas son el dinero que La Espiga generará en los próximos cinco años. Hay que <b>traerlo al presente</b>.', style: 'left:96px;top:250px;width:720px' }) +
      ccard({ cls: 'disc', ic: 'percent', h: 'Descontar = encoger', p: 'Cada pila se encoge según <b>qué tan lejos</b> está y <b>qué tan riesgosa</b> es. La tasa es el costo de capital, el WACC.', html: '<div class="vpf">Valor presente = <b>flujo</b> ÷ (1 + <b>WACC</b>)<sup>años</sup></div>', style: 'left:96px;top:250px;width:720px' }) +
      ccard({ cls: 'tvc', ic: 'spark', h: 'Después del año cinco…', p: 'La empresa sigue viva: esa pila gigante es el <b>valor terminal</b>. Aun encogida, suele ser la mayor parte del valor.', style: 'left:96px;top:560px;width:720px' });
    const { el, tt, q } = open(ctx, t, { id: 's22', title: 'Un peso de mañana vale menos', kick: 'Valuación por DCF · la idea', pal: 'ice', sets: ['river'], html, camFrom: { ...RV_CAM.right, ...riverZero({ arch: 1 }) }, look: 'analyst' });
    setS(ctx, 'river', t, riverZero({ arch: 1 }), 0.5);
    cam(ctx, 'river', t + 0.3, { ...RV_CAM.right, shift: 520 }, 2.2, 'inout');
    showCard(ctx, q('.dam'), t + 0.9);
    ctx.valu.act(t + 1.8, 'point', 1.2);
    t = ctx.stop(Math.max(tt, t + 2.6));
    ctx.hide(q('.dam'), t, 0.4);
    showCard(ctx, q('.pw'), t + 0.4);
    setS(ctx, 'river', t + 0.3, { show: 1, l_y: 1 }, 2.2, 'inout');
    ctx.sfx(t + 0.5, 'clink');
    t = ctx.stop(t + 2.8);
    ctx.hide(q('.pw'), t, 0.4);
    showCard(ctx, q('.disc'), t + 0.4);
    cam(ctx, 'river', t + 0.2, { ...RV_CAM.right, dist: 51, shift: 660 }, 1.8, 'inout');
    setS(ctx, 'river', t + 0.9, { l_today: 1 }, 0.5);
    setS(ctx, 'river', t + 0.8, { disc: 1 }, 3.2, 'inout');
    ctx.sfx(t + 0.8, 'whoosh');
    ctx.valu.act(t + 1.4, 'think', 1.6);
    t = ctx.stop(t + 4.2);
    cam(ctx, 'river', t, { ...RV_CAM.wide, shift: 520 }, 1.8, 'inout');
    setS(ctx, 'river', t, { l_today: 0 }, 0.4);
    setS(ctx, 'river', t + 0.4, { tv: 1, l_tv: 1 }, 1.6, 'out');
    showCard(ctx, q('.tvc'), t + 0.8);
    ctx.sfx(t + 0.5, 'thump');
    ctx.valu.act(t + 1.2, 'cheer', 1.1);
    return ctx.stop(t + 2.6);
  },
};

const s23 = {
  build(ctx, t) {
    const html = ccard({ cls: 'why1', ic: 'bank', h: 'El método preferido', items: ['En las escuelas de finanzas y en la banca de inversión', '<b>No depende</b> de que el mercado esté bien valuado', 'Puede mostrar que una industria entera está cara o barata'], style: 'left:96px;top:250px;width:760px' }) +
      ccard({ cls: 'why2', ic: 'doc', h: 'Obliga a escribir los supuestos', p: 'Crecimiento, márgenes y riesgo quedan <b>a la vista</b>, en vez de esconderse dentro de un múltiplo.', style: 'left:96px;top:540px;width:760px' }) +
      `<div class="card glass ins5" style="left:96px;top:250px;width:760px"><h5>${icon('grid', 22, 2)} Los cinco insumos</h5>${[['clock', 'Flujos de caja libre históricos'], ['chart', 'Proyección de 5 a 10 años'], ['percent', 'WACC: el costo de capital'], ['spark', 'Crecimiento perpetuo g'], ['users', 'Número de acciones → valor por acción']].map(([ic, n], i) => `<div class="in"><span class="nn">${i + 1}</span><span class="ic">${icon(ic, 24, 2)}</span><b>${n}</b></div>`).join('')}</div>`;
    const { el, tt, q, qa } = open(ctx, t, { id: 's23', title: '¿Por qué se usa y qué necesita?', kick: 'Valuación por DCF', pal: 'ice', sets: ['river'], html, camFrom: { ...RV_CAM.wide, shift: 560, ...riverZero({ arch: 1, show: 1, disc: 1, tv: 1 }) }, look: 'analyst' });
    setS(ctx, 'river', t, riverZero({ arch: 1, show: 1, disc: 1, tv: 1 }), 0.5);
    cam(ctx, 'river', t + 0.3, { ...RV_CAM.wide, dist: 46, shift: 600 }, 2.2, 'inout');
    showCard(ctx, q('.why1'), t + 0.9);
    ctx.valu.act(t + 1.8, 'point', 1.2);
    t = ctx.stop(Math.max(tt, t + 2.6));
    showCard(ctx, q('.why2'), t + 0.1);
    t = ctx.stop(t + 1.6);
    ctx.hide([q('.why1'), q('.why2')], t, 0.4);
    const ins = q('.ins5');
    ctx.show(ins, t + 0.4, { x: -30, y: 0 });
    ctx.show(qa('.ins5 .in'), t + 0.7, { x: -20, y: 0, st: 0.2, d: 0.5 });
    ctx.valu.act(t + 1.4, 'nod', 1.0);
    return ctx.stop(t + 2.6);
  },
};

const STEPS6 = [['Flujo de caja libre histórico', 'flujo de operación − inversiones de capital (CapEx)'], ['Proyectarlo', 'con un crecimiento justificado por el negocio y por la macro'], ['Calcular el WACC', 'promedio ponderado del costo de la deuda y del capital'], ['Descontar cada flujo', 'a valor presente con el WACC'], ['Valor terminal', 'modelo de crecimiento perpetuo de Gordon, también descontado'], ['Sumar todo', 'el valor estimado de la empresa']];
const s24 = {
  build(ctx, t) {
    const html = `<ol class="steps6">${STEPS6.map(([h, s], i) => `<li class="st6 glass"><span class="sn">${i + 1}</span><div><b>${h}</b><small>${s}</small></div>${i === 4 ? '<em class="gor">VT = FCF<sub>5</sub> × (1 + g) ÷ (WACC − g)</em>' : ''}</li>`).join('')}</ol>`;
    const { el, tt, qa } = open(ctx, t, { id: 's24', title: 'El DCF en seis pasos', kick: 'Valuación por DCF · procedimiento', pal: 'ice', sets: [], html, look: 'analyst' });
    const li = qa('.st6');
    ctx.show(li.slice(0, 2), t + 0.9, { x: -30, y: 0, st: 0.35 });
    ctx.valu.act(t + 1.6, 'point', 1.2);
    t = ctx.stop(Math.max(tt, t + 2.4));
    ctx.show(li.slice(2, 4), t + 0.1, { x: -30, y: 0, st: 0.35 });
    ctx.sfx(t + 0.2, 'tick');
    t = ctx.stop(t + 1.6);
    ctx.show(li.slice(4, 6), t + 0.1, { x: -30, y: 0, st: 0.35 });
    ctx.sfx(t + 0.2, 'tick');
    ctx.valu.act(t + 0.9, 'nod', 1.0);
    return ctx.stop(t + 1.8);
  },
};

// ---------- o13 · CAPM y WACC (simulador) ----------
const C0 = { rf: 8, beta: 0.65, prem: 5, kd: KD0 };
const o13 = {
  build(ctx, t, S) {
    const vis = `<div class="capm glass" data-hot>
        <div class="cp-row ke"><i class="hlr"></i><span class="cl">Costo del capital (CAPM)</span><span class="cf">Ke = <b class="c-rf">8</b> % + <b class="c-b">0.65</b> × <b class="c-p">5</b> %</span><b class="cv c-ke">11.25 %</b></div>
        <div class="cp-row kd"><i class="hlr"></i><span class="cl">Costo de la deuda después de impuestos</span><span class="cf"><b class="c-kd">9.80</b> % × (1 − 0.30)</span><b class="cv c-kdt">6.86 %</b></div>
        <div class="cp-row wc"><i class="hlr"></i><span class="cl">WACC</span><span class="cf">${Math.round(WE * 100)} % × Ke + ${Math.round(WD * 100)} % × Kd</span><b class="cv c-w">9.98 %</b></div>
        <div class="cp-bar"><i class="be"></i><i class="bd"></i><span>${Math.round(WE * 100)} % capital · ${Math.round(WD * 100)} % deuda (valores contables)</span></div>
        <div class="cp-val"><small>Valor de La Espiga con ese WACC</small><b class="c-v">$893,817</b><span class="c-n">WACC redondeado a una décima: 10.0 % · crecimiento 6 % · g 3 %</span></div></div>`;
    const sim = {
      kind: 'custom', custom: vis, state0: { ...C0 },
      controls: [{ k: 'rf', label: 'Tasa libre de riesgo', min: 4, max: 12, step: 0.25, unit: ' %', dec: 2 }, { k: 'beta', label: 'Beta', min: 0.3, max: 2, step: 0.05, unit: '', dec: 2 }, { k: 'prem', label: 'Prima de riesgo de mercado', min: 3, max: 8, step: 0.25, unit: ' %', dec: 2 }, { k: 'kd', label: 'Costo de la deuda', min: 5, max: 15, step: 0.1, unit: ' %', dec: 2 }],
      buttons: [{ label: 'Beta 1.2', st: { beta: 1.2 } }],
      steps: [{ ...C0 }, null, null, { beta: 1.2 }],
      ctrlNote: 'Insumos ilustrativos que reproducen el 10 % del documento; en la práctica se usan pesos de mercado y la beta del sector.',
      compute: (st) => { const c = wacc(st.rf, st.beta, st.prem, st.kd), wr = Math.round(c.w * 10) / 10; return { ...c, wr, v: dcf(6, wr, 3).total }; },
      render: (box, v, st) => {
        box.querySelector('.c-rf').textContent = st.rf.toFixed(2).replace(/\.?0+$/, ''); box.querySelector('.c-b').textContent = st.beta.toFixed(2); box.querySelector('.c-p').textContent = st.prem.toFixed(2).replace(/\.?0+$/, '');
        box.querySelector('.c-ke').textContent = v.ke.toFixed(2) + ' %'; box.querySelector('.c-kd').textContent = st.kd.toFixed(2); box.querySelector('.c-kdt').textContent = v.kdt.toFixed(2) + ' %';
        box.querySelector('.c-w').textContent = v.w.toFixed(2) + ' %';
        box.querySelector('.c-v').textContent = M(v.v);
        box.querySelector('.c-n').textContent = `WACC redondeado a una décima: ${v.wr.toFixed(1)} % · crecimiento 6 % · g 3 %`;
        box.querySelector('.cp-val').className = 'cp-val ' + (v.v < BASE.total * 0.95 ? 'dn' : v.v > BASE.total * 1.05 ? 'up' : '');
      },
    };
    return simSlide(ctx, t, S, sim, { pal: 'ice', cls: 'capmsc', intro: (ctx, el) => ctx.show(el.querySelector('.capm'), t + 1.0, { y: 30 }),
      beat: (ctx, el, tb, i) => {
        const h = [...el.querySelectorAll('.hlr')];
        if (i === 1) { ctx.show([h[0], h[1]], tb + 0.2, { y: 0, s: 0.97, d: 0.4 }); }
        if (i === 2) { ctx.hide([h[0], h[1]], tb, 0.3); ctx.show(h[2], tb + 0.2, { y: 0, s: 0.97, d: 0.4 }); }
        if (i === 3) { ctx.hide(h[2], tb, 0.3); ctx.show(h[0], tb + 0.2, { y: 0, s: 0.97, d: 0.4 }); }
        ctx.valu.act(tb + 0.3, i === 3 ? 'shake' : 'nod', 1.0);
      } });
  },
};

// ---------- s25 · La Espiga paso a paso ----------
const s25 = {
  build(ctx, t) {
    const B = BASE;
    const rows = B.fcf.map((f, i) => `<div class="dr y"><span>Año ${i + 1}</span><b class="nv" data-v="${f}">0</b><span>÷ ${(1.1 ** (i + 1)).toFixed(4)}</span><b class="nv pv" data-v="${B.pv[i]}">0</b></div>`).join('');
    const html = `<div class="card glass fcf0" style="left:96px;top:250px;width:900px"><h5>${icon('cctv', 22, 2)} Del Estado de Flujo de Efectivo · Año 2</h5>
        <div class="fq"><span>Flujo de operación<b class="nv" data-v="158500">0</b></span><i>−</i><span>CapEx (horno y equipo)<b class="nv" data-v="105000">0</b></span><i class="q2">=</i><span class="q2 hot">Flujo de caja libre<b class="nv" data-v="53500">0</b></span></div>
        <div class="chips q2"><span class="chip">Crece 6 % al año · 5 años</span><span class="chip">WACC 10 %</span><span class="chip">g = 3 % (crecimiento nominal de largo plazo de México)</span></div></div>
      <div class="card glass dcft" style="left:96px;top:250px;width:900px"><div class="dr h"><span></span><span>Flujo de caja libre</span><span>factor</span><span>Valor presente</span></div>${rows}
        <div class="dr sum"><span>Suma de los cinco</span><span></span><span></span><b class="nv" data-v="${B.sum}">0</b></div>
        <div class="dr tv"><span>Valor terminal</span><b class="nv" data-v="${B.tv}">0</b><span>÷ 1.6105</span><b class="nv pv" data-v="${B.pvtv}">0</b></div>
        <p class="tvf">71,595 × 1.03 ÷ (0.10 − 0.03) = 1,053,470</p>
        <div class="dr tot"><span>Valor estimado</span><span></span><span></span><b class="nv" data-v="${B.total}">0</b></div></div>
      <div class="card glass tvsh" style="left:96px;top:760px;width:900px"><div class="shb"><i class="a" style="width:${(100 - B.share * 100).toFixed(1)}%">flujos 27 %</i><i class="b" style="width:${(B.share * 100).toFixed(1)}%">valor terminal 73 %</i></div><p>El documento redondea a <b>893,900</b>. Muy arriba del valor en libros (623,500). Valor terminal típico: 60 a 80 % del total.</p></div>`;
    const { el, tt, q, qa } = open(ctx, t, { id: 's25', title: 'La Espiga paso a paso', kick: 'Valuación por DCF · el ejemplo', pal: 'ice', sets: ['river'], html, camFrom: { ...RV_CAM.wide, shift: 620, ...riverZero({ arch: 1 }) }, look: 'analyst' });
    setS(ctx, 'river', t, riverZero({ arch: 1 }), 0.5);
    cam(ctx, 'river', t + 0.3, { ...RV_CAM.wide, dist: 48, shift: 640 }, 2.2, 'inout');
    const c0 = q('.fcf0'), cnt = (els, tt0) => els.forEach((n, k) => ctx.count(n, tt0 + k * 0.12, 0, +n.dataset.v, 0.9, 0));
    ctx.show(c0, t + 0.9, { y: 26 });
    ctx.M.set(qa('.fcf0 .q2'), { autoAlpha: 0 }, t);
    const sp = qa('.fcf0 .fq > span:not(.q2), .fcf0 .fq > i:not(.q2)');
    ctx.show(sp, t + 1.2, { x: -16, y: 0, st: 0.25, d: 0.5 });
    cnt([...c0.querySelectorAll('.fq > span:not(.q2) .nv')], t + 1.3);
    ctx.valu.act(t + 2.0, 'point', 1.2);
    t = ctx.stop(Math.max(tt, t + 2.8));
    ctx.show(qa('.fcf0 .q2'), t + 0.1, { x: -16, y: 0, st: 0.25, d: 0.5 });
    cnt([c0.querySelector('.hot .nv')], t + 0.3);
    ctx.sfx(t + 0.3, 'tick');
    t = ctx.stop(t + 2.0);
    ctx.hide(c0, t, 0.4);
    const tb = q('.dcft'), ys = qa('.dcft .dr.y');
    ctx.show(tb, t + 0.3, { y: 20 });
    ctx.M.set(qa('.dcft .dr:not(.h), .dcft .tvf'), { autoAlpha: 0 }, t);
    ctx.show(q('.dcft .dr.h'), t + 0.3, { y: 0 });
    ys.forEach((r, k) => { ctx.show(r, t + 0.6 + k * 0.32, { x: -20, y: 0, d: 0.45 }); cnt([...r.querySelectorAll('.nv')], t + 0.7 + k * 0.32); });
    setS(ctx, 'river', t + 0.5, { show: 1, l_y: 1 }, 1.8, 'inout');
    setS(ctx, 'river', t + 2.4, { disc: 1 }, 2.4, 'inout');
    const su = q('.dcft .dr.sum'); ctx.show(su, t + 2.6, { x: -20, y: 0 }); cnt([su.querySelector('.nv')], t + 2.7);
    t = ctx.stop(t + 5.0);
    const tv = q('.dcft .dr.tv');
    ctx.show(tv, t + 0.1, { x: -20, y: 0 }); cnt([...tv.querySelectorAll('.nv')], t + 0.2);
    ctx.show(q('.dcft .tvf'), t + 0.6, { y: 8 });
    setS(ctx, 'river', t + 0.2, { tv: 1, l_tv: 1 }, 1.6, 'out');
    ctx.sfx(t + 0.3, 'thump');
    t = ctx.stop(t + 2.2);
    const to = q('.dcft .dr.tot');
    ctx.show(to, t + 0.1, { x: -20, y: 0, s: 1.02 }); cnt([to.querySelector('.nv')], t + 0.2);
    const sh = q('.tvsh');
    ctx.show(sh, t + 0.8, { y: 20 });
    ctx.M.fromTo([...sh.querySelectorAll('.shb i')], { scaleX: 0 }, { scaleX: 1, duration: 0.8, stagger: 0.3, ease: 'out', immediateRender: false }, t + 1.0);
    ctx.sfx(t + 0.3, 'chime');
    ctx.valu.act(t + 1.0, 'cheer', 1.1);
    return ctx.stop(t + 2.6);
  },
};

// ---------- s26 · El DCF en vivo (simulador) ----------
const D0 = { g: 6, w: 10, gp: 3 };
const s26 = {
  build(ctx, t, S) {
    const vis = `<div class="dcfl glass" data-hot><small>Valor estimado de La Espiga</small><b class="dl-v">$893,817</b><span class="dl-d"></span>
        <div class="dl-k"><div><small>Suma de flujos (VP)</small><b class="dl-s">$0</b></div><div><small>Valor terminal (VP)</small><b class="dl-t">$0</b></div><div><small>Peso del valor terminal</small><b class="dl-p">0 %</b></div></div>
        <div class="dl-y">${[1, 2, 3, 4, 5].map((i) => `<span>Año ${i}<b class="dy${i}">$0</b></span>`).join('')}</div><p class="dl-w">El WACC debe ser mayor que g: si no, la fórmula de Gordon deja de tener sentido.</p></div>`;
    const sim = {
      kind: 'custom', custom: vis, state0: { ...D0 },
      controls: [{ k: 'g', label: 'Crecimiento del flujo (5 años)', min: 0, max: 12, step: 0.5, unit: ' %', dec: 1 }, { k: 'w', label: 'WACC', min: 6, max: 14, step: 0.1, unit: ' %', dec: 1 }, { k: 'gp', label: 'Crecimiento perpetuo g', min: 0, max: 5, step: 0.1, unit: ' %', dec: 1 }],
      buttons: [{ label: 'Pesimista (2 %)', st: { g: 2, w: 10, gp: 3 } }, { label: 'Base (6 %)', st: { ...D0 } }, { label: 'Optimista (10 %)', st: { g: 10, w: 10, gp: 3 } }],
      steps: [{ ...D0 }, { w: 12 }, { w: 10, gp: 4 }, { ...D0 }],
      compute: (st) => dcf(st.g, st.w, st.gp),
      render: (box, v) => {
        const ok = v.ok;
        box.querySelector('.dl-v').textContent = ok ? M(v.total) : '—';
        const d = ok ? (v.total / BASE.total - 1) * 100 : 0, dd = box.querySelector('.dl-d');
        dd.textContent = ok ? (Math.abs(d) < 0.05 ? 'caso base' : (d > 0 ? '+' : '−') + Math.abs(d).toFixed(1) + ' % contra el caso base') : 'sin valor';
        dd.className = 'dl-d ' + (!ok ? 'dn' : d > 0.05 ? 'up' : d < -0.05 ? 'dn' : '');
        box.querySelector('.dl-s').textContent = M(v.sum); box.querySelector('.dl-t').textContent = ok ? M(v.pvtv) : '—'; box.querySelector('.dl-p').textContent = ok ? (v.share * 100).toFixed(0) + ' %' : '—';
        v.pv.forEach((p, i) => (box.querySelector('.dy' + (i + 1)).textContent = M(p)));
        box.classList.toggle('bad', !ok);
      },
      drive: (v) => { const r = ctx.sets.river; if (!r || !r.drive) return; r.drive.on = 1; r.drive.f = [...v.fcf, v.ok ? v.tv : 0]; r.drive.p = [...v.pv, v.ok ? v.pvtv : 0]; },
      release: () => { const r = ctx.sets.river; if (r && r.drive) r.drive.on = 0; },
    };
    return simSlide(ctx, t, S, sim, { pal: 'ice', sets: ['river'], camFrom: { ...RV_CAM.sim, shift: 520, ...riverZero({ arch: 1, show: 1, tv: 1, disc: 1 }) }, cls: 'dcfsc',
      intro: (ctx, el) => { setS(ctx, 'river', t, riverZero({ arch: 1, show: 1, tv: 1, disc: 1, l_y: 1, l_tv: 1 }), 0.5); cam(ctx, 'river', t + 0.3, { ...RV_CAM.sim, shift: 540 }, 2.0); ctx.show(el.querySelector('.dcfl'), t + 1.0, { y: 30 }); },
      beat: (ctx, el, tb, i) => { ctx.valu.act(tb + 0.3, i === 1 ? 'shake' : i === 2 ? 'cheer' : 'nod', 1.1); } });
  },
};

// ---------- s27 · Sensibilidad y escenarios ----------
const WS = [8, 9, 10, 11, 12], GS = [2, 3, 4];
const s27 = {
  build(ctx, t) {
    const all = GS.flatMap((g) => WS.map((w) => dcf(6, w, g).total)), lo = Math.min(...all), hi = Math.max(...all);
    const heat = (v) => { const k = (v - lo) / (hi - lo); return `hsl(${Math.round(8 + k * 140)} 62% ${Math.round(46 + 6 * (1 - Math.abs(k - 0.5) * 2))}%)`; };
    const tbl = `<div class="card glass sens" style="left:96px;top:250px;width:1000px"><h5>${icon('grid', 22, 2)} Sensibilidad · valor de La Espiga <small>miles de pesos · crecimiento 6 %</small></h5>
        <table><tr><th>g \\ WACC</th>${WS.map((w) => `<th>${w} %</th>`).join('')}</tr>${GS.map((g) => `<tr><th>${g} %</th>${WS.map((w) => { const v = dcf(6, w, g).total; return `<td class="${g === 3 && w === 10 ? 'base' : ''}" style="--hc:${heat(v)}">${f0(Math.round(v / 1000))}</td>`; }).join('')}</tr>`).join('')}</table>
        <p>De unos <b>642,000</b> a unos <b>1,520,000</b>: pequeños cambios, grandes diferencias.</p></div>`;
    const sc = [['Pesimista', 'La rivalidad erosiona los márgenes', 2, PES.total, 'dn'], ['Base', 'El supuesto del documento', 6, BASE.total, 'mid'], ['Optimista', 'La marca permite abrir sucursales', 10, OPT.total, 'up']];
    const html = tbl + `<div class="scen">${sc.map(([n, d, g, v, c]) => `<div class="sn glass ${c}"><small>${n}</small><b class="t-display">${g} %</b><em>${d}</em><strong class="snv" data-v="${Math.round(v)}">—</strong></div>`).join('')}</div>` +
      `<div class="why glass sdoc" style="left:96px;top:650px;max-width:1300px"><b>Ojo con el documento:</b> anota cerca de 650,000 y de 1,180,000. Con sus mismos supuestos (WACC 10 %, g 3 %, cinco años) salen 754,169 y 1,054,714; aquí usamos las calculadas.</div>` +
      `<div class="card glass rng" style="left:96px;top:800px;width:1300px"><div class="rb"><i style="left:${((PES.total - 600000) / 600000) * 100}%;width:${((OPT.total - PES.total) / 600000) * 100}%"></i><span class="m" style="left:${((BASE.total - 600000) / 600000) * 100}%"></span></div><div class="rt"><span>600 mil</span><b>Un rango, no un número: de 754,169 a 1,054,714</b><span>1.2 M</span></div><p>Comprar sólo cuando <b>incluso el escenario pesimista</b> deje un margen razonable.</p></div>`;
    const { el, tt, q, qa } = open(ctx, t, { id: 's27', title: 'Sensibilidad y escenarios', kick: 'Valuación por DCF · gráfico 7', pal: 'ice', sets: [], html, look: 'analyst' });
    const tb = q('.sens');
    ctx.show(tb, t + 0.9, { y: 26 });
    ctx.show(qa('.sens td'), t + 1.2, { s: 0.6, y: 0, st: 0.04, d: 0.4 });
    ctx.valu.act(t + 2.0, 'think', 1.4);
    t = ctx.stop(Math.max(tt, t + 2.8));
    const sn = qa('.sn');
    ctx.show(sn, t + 0.2, { y: 30, st: 0.25, s: 0.95 });
    t = ctx.stop(t + 2.0);
    sn.forEach((c, i) => { const v = c.querySelector('.snv'); ctx.count(v, t + 0.2 + i * 0.3, 0, +v.dataset.v, 1.0, 0, '$'); });
    ctx.show(q('.sdoc'), t + 1.2, { y: 20 });
    ctx.sfx(t + 0.3, 'tick');
    t = ctx.stop(t + 2.6);
    const rg = q('.rng');
    ctx.show(rg, t + 0.1, { y: 20 });
    ctx.M.fromTo(rg.querySelector('.rb i'), { scaleX: 0 }, { scaleX: 1, duration: 1.0, ease: 'out', immediateRender: false }, t + 0.4);
    ctx.valu.act(t + 0.8, 'nod', 1.0);
    return ctx.stop(t + 2.2);
  },
};

const s28 = {
  build(ctx, t) {
    const html = ccard({ cls: 'cmp', ic: 'scale', h: 'Valor DCF contra precio de mercado', items: ['Valor <b>claramente mayor</b> que el precio → podría estar subvaluada', 'Valor <b>menor</b> que el precio → podría estar sobrevaluada', 'Y nunca sin <b>margen de seguridad</b>'], style: 'left:96px;top:250px;width:860px' }) +
      `<div class="x3">${[['chart', 'Los múltiplos', '¿qué pagan por empresas parecidas?'], ['shield', 'El negocio y su foso', '¿los supuestos son creíbles?'], ['globe', 'La macro de la Parte 1', '¿WACC y g coherentes con las tasas de hoy?']].map(([ic, h, s]) => `<div class="xc glass"><span class="ic">${icon(ic, 28, 1.9)}</span><b>${h}</b><small>${s}</small></div>`).join('')}</div>` +
      `<div class="card glass evq" style="left:96px;top:250px;width:860px"><h5>${icon('info', 22, 2)} Detalle técnico</h5><div class="evb"><span class="e1">Valor de la empresa<b>$893,817</b></span><i>−</i><span class="e2">Deuda neta<b>$96,500</b></span><i>=</i><span class="e3">Valor de las acciones<b>≈ $797,300</b></span></div><p>Al descontar con el WACC se obtiene el valor de <b>toda la empresa</b>. El documento lo simplifica; aquí respetamos su ejemplo.</p></div>`;
    const { el, tt, q, qa } = open(ctx, t, { id: 's28', title: '¿Cómo interpretarlo y usarlo?', kick: 'Valuación por DCF · una segunda opinión', pal: 'ice', sets: ['river'], html, camFrom: { ...RV_CAM.wide, shift: 620, ...riverZero({ arch: 1, show: 1, disc: 1, tv: 1 }) }, look: 'analyst' });
    setS(ctx, 'river', t, riverZero({ arch: 1, show: 1, disc: 1, tv: 1 }), 0.5);
    cam(ctx, 'river', t + 0.3, { ...RV_CAM.wide, dist: 48, shift: 640 }, 2.2, 'inout');
    showCard(ctx, q('.cmp'), t + 0.9);
    ctx.valu.act(t + 1.8, 'point', 1.2);
    t = ctx.stop(Math.max(tt, t + 2.6));
    ctx.show(qa('.xc'), t + 0.1, { y: 30, st: 0.25, s: 0.95 });
    ctx.valu.act(t + 0.8, 'nod', 1.0);
    t = ctx.stop(t + 2.0);
    ctx.hide(q('.cmp'), t, 0.4);
    const ev = q('.evq');
    ctx.show(ev, t + 0.4, { y: 26 });
    ctx.show([...ev.querySelectorAll('.evb > *')], t + 0.7, { x: -16, y: 0, st: 0.2, d: 0.45 });
    ctx.valu.act(t + 1.4, 'think', 1.4);
    return ctx.stop(t + 2.6);
  },
};

const o14 = {
  build(ctx, t) {
    const html = ccard({ cls: 'fv', ic: 'search', h: 'No siempre se parte de cero', items: ['Muchas plataformas publican un <b>valor razonable (fair value)</b> con sus propios modelos', 'Los reportes de analistas de las casas de bolsa suelen anexar su DCF'], style: 'left:96px;top:250px;width:860px' }) +
      `<div class="card glass chk3" style="left:96px;top:540px;width:860px"><h5>${icon('check', 22, 2)} Al leer un reporte, revisa</h5>${[['Sus supuestos', 'que diga su WACC y su g'], ['Un horizonte razonable', '5 años para negocios maduros, hasta 10 para negocios en crecimiento'], ['Los riesgos', 'que reconozca lo que podría invalidarlo']].map(([h, s], i) => `<div class="ck"><span class="nn">${i + 1}</span><div><b>${h}</b><small>${s}</small></div></div>`).join('')}</div>`;
    const { el, tt, q, qa } = open(ctx, t, { id: 'o14', title: '¿Dónde encontrar valuaciones?', kick: 'Complementario · valuaciones publicadas', pal: 'ice', sets: ['river'], html, camFrom: { ...RV_CAM.wide, shift: 620, ...riverZero({ arch: 1, show: 1, disc: 1, tv: 1 }) }, look: 'analyst' });
    setS(ctx, 'river', t, riverZero({ arch: 1, show: 1, disc: 1, tv: 1 }), 0.5);
    showCard(ctx, q('.fv'), t + 0.9);
    ctx.valu.act(t + 1.8, 'point', 1.2);
    t = ctx.stop(Math.max(tt, t + 2.6));
    ctx.show(q('.chk3'), t + 0.1, { y: 26 });
    ctx.show(qa('.chk3 .ck'), t + 0.4, { x: -16, y: 0, st: 0.25, d: 0.45 });
    ctx.valu.act(t + 1.0, 'nod', 1.0);
    return ctx.stop(t + 2.2);
  },
};

export default { o08, o09, o10, o11, o12, s21, s22, s23, s24, o13, s25, s26, s27, s28, o14 };
