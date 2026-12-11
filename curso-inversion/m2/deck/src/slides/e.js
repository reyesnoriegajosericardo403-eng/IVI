// Dinámicas en vivo del M2 (guía del instructor): reflexión del día, lectura activa con relevo,
// cuestionario de los conceptos, perfil de inversionista, exploración guiada de la plataforma y la
// práctica después de clase. Desde este módulo cada participación seleccionada vale $15 MXN (2 puntos).
import { icon } from '../ui.js';
import { PAL, useSets, titleHTML, showTitle, CORNER } from './common.js';
import { dynCardHTML, dicon } from '../../../../shared/dinamicas.js';

const PART = { value: 15, points: 2 };

// ---------- d01 · La reflexión del día (icebreaker) ----------
const IDEAS = [
  'Lo que hoy aprendes con calma, mañana lo decides con claridad.',
  'Equivocarse es parte de aprender; lo caro es no aprender del error.',
  'Las decisiones pequeñas, repetidas con constancia, construyen grandes resultados.',
  'Invertir empieza mucho antes del dinero: empieza con lo que sabes.',
];
const d01 = {
  build(ctx, t) {
    const { gsap } = ctx;
    const el = ctx.scene('d01', 'dyn-m2 refl-sc');
    el.innerHTML = titleHTML('La reflexión del día', { kick: 'Inicio de la sesión · Icebreaker' }) + `
      <figure class="refl" data-hot>
        <span class="qm" aria-hidden="true"></span>
        <blockquote class="rq" contenteditable="true" spellcheck="false">${IDEAS[0]}</blockquote>
        <figcaption class="rhint">${icon('sign', 22)} Da clic en la frase para escribir la tuya</figcaption>
      </figure>
      <aside class="refl-side" data-hot>
        <div class="rs-meta"><span>${icon('timer', 20)} 2 a 5 min</span><span>${icon('users', 20)} Todo el grupo</span><span>${icon('spark', 20)} Sin recompensa: es para crear ambiente</span></div>
        <h5>Otras ideas para hoy</h5>
        ${IDEAS.map((q, i) => `<button class="sug ${i === 0 ? 'on' : ''}" data-i="${i}">${q}</button>`).join('')}
        <button class="dyn-b ghost" data-dyn="timer" data-min="5">${icon('timer', 22)}<span>5 min</span></button>
      </aside>
      <div class="refl-bridge"><b>Y hoy:</b> aprender a hablar como inversionistas y conocer las plataformas que vamos a usar.</div>`;
    // cambiar de frase con un toque (no avanza la presentación)
    const rq = el.querySelector('.rq'), sug = [...el.querySelectorAll('.sug')];
    sug.forEach((b) => b.addEventListener('click', () => { rq.textContent = IDEAS[+b.dataset.i]; sug.forEach((x) => x.classList.toggle('on', x === b)); }));
    ctx.valu.unsay(t);
    ctx.palette(t, PAL.navy, 1.2);
    ctx.themeAt(t, 'dark');
    ctx.enter(el, t, 0.5);
    useSets(ctx, t, [], 0.6);
    let tt = showTitle(ctx, el, t + 0.3);
    const fig = el.querySelector('.refl'), qm = el.querySelector('.qm'), side = el.querySelector('.refl-side'), bridge = el.querySelector('.refl-bridge');
    gsap.set(bridge, { autoAlpha: 0 });
    ctx.M.fromTo(qm, { autoAlpha: 0, scaleY: 0 }, { autoAlpha: 1, scaleY: 1, duration: 0.9, ease: 'inout', immediateRender: false }, t + 0.6);
    ctx.show(rq, t + 0.9, { y: 30, d: 1.1 });
    ctx.M.fromTo(rq, { filter: 'blur(10px)' }, { filter: 'blur(0px)', duration: 1.1, ease: 'out', immediateRender: false }, t + 0.9);
    ctx.show(fig.querySelector('.rhint'), t + 1.8, { y: 10 });
    ctx.show(side, t + 1.2, { x: 40, y: 0 });
    ctx.show([...side.querySelectorAll('.sug')], t + 1.5, { x: 20, y: 0, st: 0.12 });
    ctx.valu.set(t, { point: 0, brow: 0, think: 0 }, 0.3);
    ctx.valu.to(t + 0.2, CORNER, 1.2);
    ctx.valu.act(t + 1.6, 'wave', 1.2);
    ctx.sfx(t + 0.6, 'whoosh');
    t = ctx.stop(Math.max(tt, t + 2.8));
    // clic 1: el puente con el tema del día
    ctx.show(bridge, t + 0.1, { y: 24 });
    ctx.valu.act(t + 0.4, 'nod', 0.8);
    ctx.sfx(t + 0.2, 'pop');
    return ctx.stop(t + 1.6);
  },
};

// ---------- d02 · Ahora leen ustedes (lectura activa con relevo) ----------
const RELAY = [[5, 'Mercado vs. Portafolio'], [6, 'Rendimiento'], [7, 'Liquidez y solvencia'], [8, 'Precio vs. Valor'], [9, 'Apalancamiento'], [10, 'Riesgo o volatilidad']];
const d02 = {
  build(ctx, t) {
    const { M, gsap } = ctx;
    const el = ctx.scene('d02', 'dyn-m2');
    const card = dynCardHTML({
      kick: 'Dinámica · Lectura activa con relevo', title: 'Desde el concepto 5, leen ustedes', icon: 'spark', style: 'left:96px;top:290px;width:900px',
      meta: [['timer', '20 a 30 min'], ['users', 'Todo el grupo · turnos al azar'], ['coins', '$15 por participación · 2 pts']],
      steps: ['La ruleta elige quién <b>lee en voz alta</b> el concepto.', 'Cuando el instructor diga «alto», explica <b>en tus palabras</b> qué entendiste.', 'La ruleta elige a quien <b>sigue</b>. Así hasta el concepto 10: sigue la lectura, te puede tocar.'],
      buttons: [{ dyn: 'ruleta', label: '¿Quién lee?', ...PART, reason: 'Lectura activa', cls: 'gold' }, { dyn: 'award', label: '+$15 a…', ...PART, reason: 'Lectura activa', cls: 'ghost' }, { dyn: 'marcador', label: 'Marcador', cls: 'ghost' }],
      note: 'La explicación es breve: no se evalúa cómo expones, sólo lo que entendiste. Hasta 12 participaciones con recompensa en la clase ($180).',
    });
    el.innerHTML = titleHTML('Ahora leen ustedes', { kick: 'Conceptos 5 a 10' }) + card + `
      <div class="relay-track"><div class="rt-line"></div>
        ${RELAY.map(([n, name], i) => `<div class="rt-n" data-i="${i}"><i>${n}</i><span>${name}</span></div>`).join('')}
        <div class="rt-mic" aria-hidden="true">${icon('chat', 30)}</div></div>
      <div class="relay-tip">${icon('arrow', 22)}<span>En cada concepto, arriba a la derecha: <b>¿Quién sigue?</b> y <b>+$15</b>.</span></div>`;
    ctx.valu.unsay(t);
    ctx.palette(t, PAL.night, 1.2);
    ctx.themeAt(t, 'dark');
    ctx.enter(el, t, 0.5);
    useSets(ctx, t, [], 0.6);
    let tt = showTitle(ctx, el, t + 0.3);
    const dc = el.querySelector('.dyn-card'), nodes = [...el.querySelectorAll('.rt-n')], mic = el.querySelector('.rt-mic'), line = el.querySelector('.rt-line'), tip = el.querySelector('.relay-tip');
    gsap.set([mic, tip], { autoAlpha: 0 });
    ctx.show(dc, t + 0.6, { y: 30 });
    M.fromTo(line, { scaleY: 0 }, { scaleY: 1, duration: 1.4, ease: 'inout', immediateRender: false }, t + 0.8);
    ctx.show(nodes, t + 0.9, { x: 30, y: 0, st: 0.14 });
    ctx.valu.set(t, { point: 0, think: 0 }, 0.3);
    ctx.valu.to(t + 0.2, CORNER, 1.2);
    ctx.valu.act(t + 1.4, 'hop', 0.8);
    ctx.sfx(t + 0.8, 'whoosh');
    t = ctx.stop(Math.max(tt, t + 2.8));
    // clic 1: el micrófono pasa de mano en mano (el relevo)
    const y0 = (i) => i * 104;
    M.fromTo(mic, { autoAlpha: 0, y: y0(0), scale: 0.4 }, { autoAlpha: 1, y: y0(0), scale: 1, duration: 0.5, ease: 'back.out(2)', immediateRender: false }, t + 0.1);
    RELAY.forEach((_, i) => {
      if (i) M.to(mic, { y: y0(i), duration: 0.42, ease: 'power2.inOut' }, t + 0.35 + i * 0.5);
      M.to(nodes[i].querySelector('i'), { backgroundColor: '#D9A441', color: '#2A1A02', duration: 0.3 }, t + 0.5 + i * 0.5);
      ctx.sfx(t + 0.5 + i * 0.5, 'tick');
    });
    ctx.show(tip, t + 3.4, { x: -20, y: 0 });
    ctx.valu.act(t + 3.2, 'cheer', 1.2);
    return ctx.stop(t + 4.4);
  },
};

// ---------- d03 · ¿Qué tanto aprendimos? (cuestionario de los conceptos) ----------
const d03 = {
  build(ctx, t) {
    const { M, gsap } = ctx;
    const el = ctx.scene('d03', 'light dyn-m2');
    const card = dynCardHTML({
      kick: 'Evaluación · Cuestionario en vivo', title: 'Cuestionario de los conceptos', icon: 'check', style: 'left:96px;top:290px;width:880px',
      meta: [['timer', '10 a 15 min'], ['users', 'Todo el grupo'], ['trophy', 'Puntos a los primeros lugares (opcional)']],
      steps: ['Entra al cuestionario que comparte el instructor (por ejemplo, un Kahoot) con el <b>PIN</b> de la pantalla.', 'Responde rápido: cuentan los <b>aciertos</b> y la <b>rapidez</b>.', 'Al final repasamos las preguntas con <b>más errores</b> para reforzarlas.'],
      buttons: [{ dyn: 'timer', min: 15, label: '15 min', cls: 'gold' }, { dyn: 'award', label: 'Puntos a…', value: 0, points: 2, reason: 'Cuestionario', cls: 'ghost' }, { dyn: 'marcador', label: 'Marcador', cls: 'ghost' }],
    });
    const ans = [['A', 'Lo que vale una empresa'], ['B', 'Qué tan rápido conviertes algo en efectivo'], ['C', 'Lo que ganas al año'], ['D', 'Pedir prestado para invertir']];
    el.innerHTML = titleHTML('¿Qué tanto aprendimos?', { kick: 'Después de los 10 conceptos' }) + card + `
      <div class="pinbox" data-hot>PIN del juego <b contenteditable="true" spellcheck="false">000 000</b></div>
      <div class="quiz">
        <div class="qz-h"><span>Pregunta 7 de 10</span><i class="qz-t"></i></div>
        <div class="qz-q">¿Qué es la <b>liquidez</b>?</div>
        ${ans.map(([k, a], i) => `<div class="qz-a"><i>${k}</i><span>${a}</span>${i === 1 ? `<em>${icon('check', 24)}</em>` : ''}</div>`).join('')}
      </div>
      <div class="podium">${[[2, 'Alumno 4', 110], [1, 'Alumna 9', 150], [3, 'Alumna 2', 80]].map(([p, n, h]) => `<div class="pd p${p}"><span>${n}</span><div class="pb" style="height:${h}px"><b>${p}°</b></div></div>`).join('')}</div>`;
    ctx.valu.unsay(t);
    ctx.palette(t, PAL.white, 1.2);
    ctx.themeAt(t + 0.3, 'light');
    ctx.enter(el, t, 0.5);
    useSets(ctx, t, [], 0.6);
    let tt = showTitle(ctx, el, t + 0.3);
    const dc = el.querySelector('.dyn-card'), pin = el.querySelector('.pinbox'), qz = el.querySelector('.quiz'), as = [...el.querySelectorAll('.qz-a')], bar = el.querySelector('.qz-t'), pd = [...el.querySelectorAll('.pd')];
    gsap.set([...pd, as[1].querySelector('em')], { autoAlpha: 0 });
    ctx.show(dc, t + 0.6, { y: 30 });
    ctx.show(pin, t + 1.0, { y: -16 });
    ctx.show(qz, t + 0.9, { x: 40, y: 0 });
    ctx.show(as, t + 1.3, { x: 24, y: 0, st: 0.12 });
    M.fromTo(bar, { scaleX: 1 }, { scaleX: 0.25, duration: 2.2, ease: 'none', immediateRender: false }, t + 1.4);
    ctx.valu.set(t, { point: 0, think: 1 }, 0.4);
    ctx.valu.to(t + 0.2, CORNER, 1.2);
    ctx.sfx(t + 1.3, 'tick');
    t = ctx.stop(Math.max(tt, t + 2.8));
    // clic 1: respuesta correcta y podio
    ctx.valu.set(t, { think: 0 }, 0.3);
    as.forEach((a, i) => { if (i === 1) { M.to(a, { backgroundColor: '#2E8B57', color: '#ffffff', duration: 0.4 }, t + 0.1); ctx.show(a.querySelector('em'), t + 0.3, { y: 0, s: 0.4, ease: 'back.out(2.4)', d: 0.5 }); } else M.to(a, { opacity: 0.45, duration: 0.4 }, t + 0.1); });
    pd.forEach((p, i) => { ctx.M.fromTo(p.querySelector('.pb'), { scaleY: 0 }, { scaleY: 1, duration: 0.7, ease: 'back.out(1.6)', immediateRender: false }, t + 0.6 + [0.3, 0.6, 0][i]); ctx.show(p, t + 0.5 + [0.3, 0.6, 0][i], { y: 0, d: 0.3 }); });
    ctx.valu.act(t + 1.4, 'cheer', 1.2);
    ctx.sfx(t + 0.2, 'chime'); ctx.sfx(t + 1.2, 'clink');
    return ctx.stop(t + 2.6);
  },
};

// ---------- d04 · Descubre tu perfil de inversionista ----------
const d04 = {
  build(ctx, t) {
    const { M, gsap } = ctx;
    const el = ctx.scene('d04', 'dyn-m2');
    const card = dynCardHTML({
      kick: 'Actividad individual', title: 'Descubre tu perfil de inversionista', icon: 'users', style: 'left:96px;top:290px;width:880px',
      meta: [['timer', '10 min'], ['users', 'Individual, todos a la vez'], ['spark', 'Sin recompensa']],
      steps: ['Abre el <b>enlace del cuestionario</b> que comparte el instructor.', 'Contesta con <b>honestidad</b>: no hay respuestas buenas ni malas.', '<b>Guarda tu resultado</b> (una captura de pantalla): lo usaremos más adelante.'],
      buttons: [{ dyn: 'timer', min: 10, label: '10 min', cls: 'gold' }],
      note: 'Hoy no analizamos a fondo el resultado; lo retomamos más adelante en el curso.',
    });
    const R = 230, arc = (a0, a1) => { const p = (a) => [300 + R * Math.cos(Math.PI - a), 280 - R * Math.sin(Math.PI - a)]; const [x0, y0] = p(a0), [x1, y1] = p(a1); return `M${x0.toFixed(1)} ${y0.toFixed(1)} A${R} ${R} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`; };
    const third = Math.PI / 3;
    el.innerHTML = titleHTML('Tu perfil de inversionista', { kick: 'Después del cuestionario' }) + card + `
      <div class="gauge"><svg viewBox="0 0 600 330" width="600" height="330">
        <path d="${arc(0.04, third - 0.03)}" stroke="#2E8B57" stroke-width="46" fill="none" stroke-linecap="round"/>
        <path d="${arc(third + 0.03, 2 * third - 0.03)}" stroke="#D9A441" stroke-width="46" fill="none" stroke-linecap="round"/>
        <path d="${arc(2 * third + 0.03, Math.PI - 0.04)}" stroke="#E0457E" stroke-width="46" fill="none" stroke-linecap="round"/>
        <g class="needle"><path d="M300 280 L292 276 L300 80 L308 276 Z" fill="#fff"/><circle cx="300" cy="280" r="22" fill="#fff"/><circle cx="300" cy="280" r="9" fill="#0A2B42"/></g>
      </svg>
        <div class="g-l"><span style="left:6px;top:300px;color:#7CE0A8">Conservador</span><span style="left:238px;top:-14px;color:#FFD27A">Moderado</span><span style="left:478px;top:300px;color:#FF9AB8">Agresivo</span></div>
        <div class="g-saved">${icon('check', 22)} Resultado guardado</div></div>`;
    ctx.valu.unsay(t);
    ctx.palette(t, PAL.navy, 1.2);
    ctx.themeAt(t + 0.3, 'dark');
    ctx.enter(el, t, 0.5);
    useSets(ctx, t, [], 0.6);
    let tt = showTitle(ctx, el, t + 0.3);
    const dc = el.querySelector('.dyn-card'), g = el.querySelector('.gauge'), nd = el.querySelector('.needle'), sv = el.querySelector('.g-saved');
    gsap.set(sv, { autoAlpha: 0 });
    gsap.set(nd, { svgOrigin: '300 280', rotation: -84 });
    ctx.show(dc, t + 0.6, { y: 30 });
    ctx.show(g, t + 0.8, { y: 40, s: 0.94 });
    // la aguja «busca» el perfil
    M.fromTo(nd, { rotation: -84 }, { rotation: 70, duration: 1.2, ease: 'power2.inOut', immediateRender: false }, t + 1.2);
    M.to(nd, { rotation: -40, duration: 0.9, ease: 'power2.inOut' }, t + 2.4);
    M.to(nd, { rotation: 8, duration: 0.8, ease: 'back.out(2)' }, t + 3.3);
    ctx.valu.set(t, { point: 0, think: 1 }, 0.4);
    ctx.valu.to(t + 0.2, CORNER, 1.2);
    ctx.sfx(t + 1.2, 'whoosh');
    t = ctx.stop(Math.max(tt, t + 4.2));
    // clic 1: guardado
    ctx.valu.set(t, { think: 0 }, 0.3);
    ctx.show(sv, t + 0.1, { y: 16, s: 0.9, ease: 'back.out(2)' });
    ctx.valu.act(t + 0.4, 'nod', 0.8);
    ctx.sfx(t + 0.2, 'chime');
    return ctx.stop(t + 1.6);
  },
};

// ---------- d05 · Exploración guiada de la plataforma ----------
const d05 = {
  build(ctx, t) {
    const { gsap } = ctx;
    const el = ctx.scene('d05', 'light dyn-m2');
    const card = dynCardHTML({
      kick: 'Demostración guiada en vivo', title: 'Exploramos la plataforma', icon: 'play', style: 'left:96px;top:290px;width:900px',
      meta: [['timer', '15 a 20 min'], ['users', 'Todo el grupo'], ['eye', 'Pantalla compartida']],
      steps: ['La <b>interfaz</b>: dónde está cada cosa.', 'Las <b>comisiones</b>: dónde se consultan.', 'Las <b>funciones principales</b>: depositar, comprar, vender y retirar.', 'La <b>seguridad</b>: contraseña, verificación en dos pasos y datos de contacto.', 'El <b>token</b>: cómo se vincula y cómo se usa.'],
      buttons: [{ dyn: 'timer', min: 20, label: '20 min', cls: 'gold' }],
    });
    el.innerHTML = titleHTML('Exploramos la plataforma', { kick: 'Uso de plataforma GBM · en vivo' }) + card + `
      <div class="token"><div class="tk-h">${icon('lock', 24)} Token de seguridad</div>
        <div class="tk-code" aria-live="off">482 915</div>
        <div class="tk-ring"><svg viewBox="0 0 64 64" width="64" height="64"><circle cx="32" cy="32" r="26" fill="none" stroke="currentColor" stroke-opacity=".15" stroke-width="6"/><circle class="tk-arc" cx="32" cy="32" r="26" fill="none" stroke="#1E9FB0" stroke-width="6" stroke-linecap="round" stroke-dasharray="163.4" transform="rotate(-90 32 32)"/></svg><span>Cambia cada 30 s</span></div>
        <div class="tk-ok">${icon('check', 22)} Token vinculado</div></div>
      <div class="why tk-warn"><b>Tu token es tu llave</b>Nunca lo compartas, ni tu contraseña: nadie de la casa de bolsa te los va a pedir.</div>`;
    // código de ejemplo que cambia solo (ilustrativo)
    const code = el.querySelector('.tk-code');
    if (!d05._iv) d05._iv = setInterval(() => { const c = document.querySelector('#sc-d05 .tk-code'); if (c) { const n = String(Math.floor(Math.random() * 1e6)).padStart(6, '0'); c.textContent = n.slice(0, 3) + ' ' + n.slice(3); } }, 30000);
    ctx.valu.unsay(t);
    ctx.palette(t, PAL.white, 1.2);
    ctx.themeAt(t + 0.3, 'light');
    ctx.enter(el, t, 0.5);
    useSets(ctx, t, [], 0.6);
    let tt = showTitle(ctx, el, t + 0.3);
    const dc = el.querySelector('.dyn-card'), tk = el.querySelector('.token'), ok = el.querySelector('.tk-ok'), warn = el.querySelector('.tk-warn');
    gsap.set([ok, warn], { autoAlpha: 0 });
    ctx.show(dc, t + 0.6, { y: 30 });
    ctx.show(tk, t + 0.9, { x: 40, y: 0, r: 2 });
    ctx.M.fromTo(code, { letterSpacing: '0.6em', autoAlpha: 0 }, { letterSpacing: '0.12em', autoAlpha: 1, duration: 1.0, ease: 'out', immediateRender: false }, t + 1.3);
    ctx.valu.set(t, { point: 0, think: 0 }, 0.3);
    ctx.valu.to(t + 0.2, CORNER, 1.2);
    ctx.valu.act(t + 1.6, 'nod', 0.8);
    ctx.sfx(t + 1.3, 'tick');
    t = ctx.stop(Math.max(tt, t + 2.8));
    // clic 1: vinculado + la advertencia de seguridad
    ctx.show(ok, t + 0.1, { y: 12, s: 0.9, ease: 'back.out(2)' });
    ctx.show(warn, t + 0.5, { y: 20 });
    ctx.valu.set(t + 0.4, { point: 1, pointAng: 150 }, 0.5);
    ctx.valu.set(t + 1.8, { point: 0 }, 0.4);
    ctx.sfx(t + 0.2, 'chime');
    return ctx.stop(t + 2.2);
  },
};

// ---------- d06 · Para practicar en casa ----------
const d06 = {
  build(ctx, t) {
    const { gsap } = ctx;
    const el = ctx.scene('d06', 'dyn-m2');
    const vids = [['Cómo comprar', '6:40'], ['Cómo vender', '5:10'], ['Dónde ver tu operación', '3:25']];
    el.innerHTML = titleHTML('Para practicar en casa', { kick: 'Recursos después de la clase' }) + `
      <div class="hw">
        <div class="hw-c"><div class="hw-h">${icon('clock', 26)} Grupos entre semana</div><p>Revisa los videos de compra y venta y haz <b>la operación que indique el instructor</b>.</p></div>
        <div class="hw-c"><div class="hw-h">${icon('flag', 26)} Grupos de fin de semana</div><p>Revisa el material durante la semana y haz <b>la compra indicada</b> con el activo del ejercicio: <span class="hw-asset" contenteditable="true" spellcheck="false">IVVPESO</span>.</p></div>
      </div>
      <div class="vids">${vids.map(([n, d], i) => `<div class="vd"><div class="vthumb v${i}"><span class="play">${dicon('play', 44)}</span><em>${d}</em></div><b>${n}</b><small>Video del curso · GBM</small></div>`).join('')}</div>
      <div class="why hw-note"><b>Ejercicio práctico de aprendizaje</b>Nunca es una recomendación personalizada de inversión.</div>`;
    ctx.valu.unsay(t);
    ctx.palette(t, PAL.navy, 1.2);
    ctx.themeAt(t + 0.3, 'dark');
    ctx.enter(el, t, 0.5);
    useSets(ctx, t, [], 0.6);
    let tt = showTitle(ctx, el, t + 0.3);
    const cs = [...el.querySelectorAll('.hw-c')], vd = [...el.querySelectorAll('.vd')], note = el.querySelector('.hw-note');
    gsap.set(note, { autoAlpha: 0 });
    ctx.show(cs, t + 0.6, { y: 30, st: 0.2 });
    ctx.show(vd, t + 1.0, { y: 40, s: 0.92, st: 0.16 });
    ctx.valu.set(t, { point: 0, think: 0 }, 0.3);
    ctx.valu.to(t + 0.2, CORNER, 1.2);
    ctx.valu.act(t + 1.4, 'wave', 1.2);
    ctx.sfx(t + 1.0, 'pop');
    t = ctx.stop(Math.max(tt, t + 2.6));
    // clic 1: la aclaración
    ctx.show(note, t + 0.1, { y: 20 });
    ctx.valu.act(t + 0.3, 'nod', 0.8);
    return ctx.stop(t + 1.4);
  },
};

export default { d01, d02, d03, d04, d05, d06 };
