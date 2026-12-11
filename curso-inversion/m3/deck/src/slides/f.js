// Dinámicas en vivo del M3 (guía del instructor): preguntas de campeón, asesor por un día y la radiografía financiera.
import { CHAMP, ASESOR } from '../content.js';
import { open, cam, setS, showCard, ccard } from './common.js';
import { dynCardHTML, dynQuestionHTML, dynButtons } from '../../../../shared/dinamicas.js';

// ---------- d01 · Preguntas de campeón ----------
const d01 = {
  build(ctx, t) {
    const tiles = CHAMP.map((c, i) => `<div class="ctile ${c.hard ? 'hard' : ''}"><b>$${c.value}</b><small>${c.hard ? 'Difícil' : 'Fácil'} ${c.hard ? i - 2 : i + 1}</small></div>`).join('');
    const intro = dynCardHTML({
      kick: 'Dinámica · Icebreaker', title: '¿Quién se acuerda de la clase pasada?', icon: 'trophy', style: 'left:96px;top:300px;width:1040px',
      meta: [['timer', '10 a 15 min'], ['users', 'Voluntarios o la ruleta'], ['coins', '3 × $10 · 3 × $20']],
      steps: ['Lanzo la pregunta: responde quien levante la mano primero (o quien elija la ruleta).', 'Confirmamos la respuesta en pantalla antes de pasar a la siguiente.', 'Cada acierto suma al marcador: fáciles $10, difíciles $20.'],
      buttons: [{ dyn: 'ruleta', label: 'Ruleta', value: 10, reason: 'Preguntas de campeón' }, { dyn: 'marcador', label: 'Marcador', cls: 'ghost' }, { dyn: 'timer', min: 15, label: '15 min', cls: 'ghost' }],
    });
    const qs = CHAMP.map((c) => dynQuestionHTML({ tag: c.tag, hard: c.hard, q: c.q, a: c.a, value: c.value, reason: `Preguntas de campeón · ${c.tag}`, style: 'left:96px;top:300px;width:1300px' })).join('');
    const { el, tt, qa } = open(ctx, t, { id: 'd01', title: 'Preguntas de campeón', kick: 'Dinámica · Repaso del Módulo 2', pal: 'navy', sets: [], html: `<div class="ctiles">${tiles}</div>${intro}${qs}`, curtain: '#04111b', fx: { dust: 1, sparks: 0.35 }, valuSet: { think: 0 } });
    const card = el.querySelector('.dyn-card'), tl = qa('.ctile'), Qs = qa('.dyn-q');
    showCard(ctx, card, t + 1.0);
    ctx.show(tl, t + 1.3, { y: -20, s: 0.8, st: 0.08, d: 0.6, ease: 'back.out(2)' });
    ctx.valu.act(t + 1.6, 'cheer', 1.2);
    t = ctx.stop(Math.max(tt, t + 2.6));
    CHAMP.forEach((c, i) => {
      if (i === 0) ctx.hide(card, t, 0.4); else ctx.hide(Qs[i - 1], t, 0.4);
      if (i > 0) ctx.M.to(tl[i - 1], { backgroundColor: 'rgba(255,255,255,.03)', color: 'rgba(255,255,255,.45)', scale: 1, boxShadow: '0 0 0 0 rgba(0,0,0,0)', duration: 0.4 }, t);
      ctx.M.to(tl[i], { backgroundColor: c.hard ? '#E8632F' : '#D9A441', color: c.hard ? '#ffffff' : '#2A1A02', scale: 1.1, boxShadow: `0 0 0 5px ${c.hard ? 'rgba(232,99,47,.35)' : 'rgba(217,164,65,.35)'}`, duration: 0.5, ease: 'back.out(2)' }, t + 0.1);
      ctx.show(Qs[i], t + 0.35, { y: 30, s: 0.97 });
      ctx.sfx(t + 0.3, c.hard ? 'thump' : 'pop');
      ctx.valu.set(t + 0.2, { think: 1, lookX: -0.6, lookY: 0.2, follow: 0 }, 0.5);
      if (c.hard && !CHAMP[i - 1].hard) ctx.valu.act(t + 0.6, 'shake', 1.0);
      t = ctx.stop(t + 1.6);
    });
    ctx.valu.set(t, { think: 0, follow: 1 }, 0.4);
    return t;
  },
};

// ---------- d02 · Asesor por un día ----------
const PROF = [['Conservador', '#3FA9F5', [0, 1, 2]], ['Moderado', '#C9A227', [3, 4, 5]], ['Mayor tolerancia', '#E8492F', [6, 7, 8]]];
const OV = { az: 0, el: 12, dist: 44, tx: 0, ty: 2.4, tz: -3.5, shift: 0 };
const d02 = {
  build(ctx, t) {
    const zero = { hl: -1, snow: 0.6, ember: 0.6, spin: 0 }; for (let i = 0; i < 9; i++) { zero['p' + i] = 1; zero['l_n' + i] = 0; }
    const intro = dynCardHTML({
      kick: 'Dinámica principal · Asesor por un día', title: 'Ustedes son los asesores', icon: 'users', style: 'left:96px;top:280px;width:900px',
      meta: [['users', 'En parejas'], ['timer', '2 min + 5 min'], ['coins', '$15 por presentador · máx. $90']],
      steps: ['<b>2 min:</b> lean la tarjeta y descubran el perfil de la persona.', '<b>5 min:</b> elijan 2 o 3 instrumentos que <b>sí</b> y 2 o 3 que <b>no</b>, con sus razones.', '<b>5 a 7 min por equipo:</b> presentan los equipos que elija la ruleta (uno por perfil).'],
      buttons: [{ dyn: 'timer', min: 2, label: '2 min' }, { dyn: 'timer', min: 5, label: '5 min', cls: 'ghost' }],
    });
    const cols = PROF.map(([n, c, ids]) => `<div class="pcol" style="--cc:${c}"><h5>${n}</h5>${ids.map((k) => `<div class="pchip"><b>${ASESOR[k].name}</b><small>${ASESOR[k].who}</small></div>`).join('')}</div>`).join('');
    const spin = `<div class="dyn-card asesor-go" style="left:96px;top:280px;width:900px"><div class="dyn-kick">Paso 1 · la ruleta reparte</div><h3 class="dyn-title">Un caso para cada pareja</h3><p class="dyn-note" style="font-size:26px;color:inherit">Giren la ruleta: cada caso sale una sola vez. Lean edad, objetivo, plazo y cómo reacciona si su inversión baja.</p><div class="dyn-btns">${dynButtons([{ dyn: 'casos', set: 'asesor', label: 'Ruleta de casos', cls: 'gold' }, { dyn: 'timer', min: 2, label: '2 min', cls: 'ghost' }, { dyn: 'timer', min: 5, label: '5 min', cls: 'ghost' }])}</div></div>`;
    const pres = `<div class="dyn-card asesor-pr" style="left:96px;top:280px;width:900px"><div class="dyn-kick">Paso 2 · presentan</div><h3 class="dyn-title">¿Qué perfil es y qué le recomiendan?</h3><ol class="dyn-steps"><li>Quién es la persona y qué perfil identificaron.</li><li>Los instrumentos que <b>sí</b> y los que <b>no</b>, con sus razones.</li></ol><div class="dyn-btns">${dynButtons([{ dyn: 'ruleta', label: '¿Qué equipo presenta?', value: 15, reason: 'Asesor por un día', cls: 'gold' }, { dyn: 'timer', min: 7, label: '7 min', cls: 'ghost' }, { dyn: 'marcador', label: 'Marcador', cls: 'ghost' }])}</div></div>`;
    const moral = ccard({ h: 'Ningún instrumento es bueno o malo por sí mismo', ic: 'scale', cc: '#2E8B57', cls: 'amoral', style: 'left:1040px;top:830px;width:784px', p: 'Depende de la persona: su objetivo, su plazo, cuánto necesita el dinero y cuánto aguanta ver una baja.' });
    const { el, tt, qa } = open(ctx, t, {
      id: 'd02', title: 'Asesor por un día', kick: 'Dinámica · Del instrumento a la persona', pal: 'gallery', sets: ['gallery'], curtain: '#ffffff',
      html: `${intro}<div class="pcols">${cols}</div>${spin}${pres}${moral}`, camFrom: { ...OV, dist: 52, el: 16, ...zero },
    });
    const [ci, cs, cp] = [el.querySelector('.dyn-card'), el.querySelector('.asesor-go'), el.querySelector('.asesor-pr')], pc = qa('.pcol'), chips = qa('.pchip'), mo = el.querySelector('.amoral');
    cam(ctx, 'gallery', t + 0.3, { ...OV, shift: -380, dist: 40 }, 3.0, 'inout');
    showCard(ctx, ci, t + 1.0);
    ctx.show(pc, t + 1.4, { y: 30, st: 0.15 });
    ctx.show(chips, t + 1.7, { y: 14, st: 0.06, d: 0.5 });
    t = ctx.stop(Math.max(tt, t + 3.0));
    ctx.hide(ci, t, 0.4);
    showCard(ctx, cs, t + 0.4);
    ctx.M.fromTo(chips, { scale: 1 }, { scale: 1.06, duration: 0.25, yoyo: true, repeat: 1, stagger: 0.05, immediateRender: false }, t + 0.6);
    ctx.sfx(t + 0.5, 'chime');
    ctx.valu.act(t + 0.8, 'wave', 1.2);
    t = ctx.stop(t + 2.0);
    ctx.hide(cs, t, 0.4);
    showCard(ctx, cp, t + 0.4);
    showCard(ctx, mo, t + 1.0);
    setS(ctx, 'gallery', t + 0.5, { spin: 1 }, 1.6);
    ctx.valu.act(t + 1.2, 'nod', 1.0);
    return ctx.stop(t + 2.4);
  },
};

// ---------- d03 · Mi radiografía financiera (tarea) ----------
const d03 = {
  build(ctx, t) {
    const sheet = (cls, h, rows, foot) => `<div class="xray ${cls}"><i class="scan"></i><h5>${h}</h5>${rows.map(([a, b]) => `<div class="xr"><span>${a}</span><em>${b}</em></div>`).join('')}<div class="xf">${foot}</div></div>`;
    const html = sheet('xa', '1 · Mi presupuesto semanal', [['Lo que me entra', 'sueldo, mesada, ventas'], ['Transporte', '$ ____'], ['Comida', '$ ____'], ['Salidas y antojos', '$ ____'], ['Suscripciones', '$ ____']], 'Me queda: <b>entra − gasto</b>') +
      sheet('xb', '2 · Mi balance personal', [['Lo que tengo', 'efectivo, cuenta, compu, celular…'], ['Lo que debo', 'familia, amigos, tarjeta, préstamos'], ['Mi patrimonio', 'tengo − debo']], 'En el Módulo 4 lo leemos <b>como si fueras una empresa</b>') +
      `<div class="xnote">Tarea · no es contabilidad pesada: es mirarte por dentro</div>`;
    const { el, tt, qa } = open(ctx, t, { id: 'd03', title: 'Tarea: mi radiografía financiera', kick: 'Para la siguiente clase', pal: 'ice', sets: [], html, curtain: '#ffffff', valuSet: { lupa: 1 } });
    const [a, b] = qa('.xray'), note = el.querySelector('.xnote');
    ctx.show(note, t + 1.2, { y: 14 });
    ctx.show(a, t + 1.0, { y: 40, s: 0.96 });
    ctx.show([...a.querySelectorAll('.xr, .xf')], t + 1.4, { x: -14, y: 0, st: 0.1, d: 0.5 });
    ctx.M.fromTo(a.querySelector('.scan'), { top: '0%' }, { top: '100%', duration: 2.2, ease: 'inout', immediateRender: false }, t + 1.3);
    ctx.valu.set(t + 0.8, { lookX: -0.6, lookY: 0.1, follow: 0 }, 0.6);
    t = ctx.stop(Math.max(tt, t + 3.2));
    ctx.show(b, t + 0.2, { y: 40, s: 0.96 });
    ctx.show([...b.querySelectorAll('.xr, .xf')], t + 0.6, { x: -14, y: 0, st: 0.12, d: 0.5 });
    ctx.M.fromTo(b.querySelector('.scan'), { top: '0%' }, { top: '100%', duration: 2.2, ease: 'inout', immediateRender: false }, t + 0.5);
    ctx.sfx(t + 0.4, 'chime');
    ctx.valu.act(t + 1.4, 'nod', 1.0);
    return ctx.stop(t + 3.0);
  },
};

export default { d01, d02, d03 };
