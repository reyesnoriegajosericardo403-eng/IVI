// Dinámicas en vivo del M1 (guía del instructor): icebreaker, «¿dónde puedo invertir legalmente?»,
// apertura en vivo de la cuenta y el sistema de participaciones (que empieza en el Módulo 2).
// En el Módulo 1 no hay recompensa económica: las ruletas solo eligen a quién le toca.
import { icon } from '../ui.js';
import { PAL, useSets, cam, setS, titleHTML, showTitle } from './common.js';
import { dynCardHTML } from '../../../../shared/dinamicas.js';

// Ilustraciones simples para las fotos del grupo (sin marcas)
const PH = {
  cafe: '<path d="M14 26h26v14a10 10 0 01-10 10h-6a10 10 0 01-10-10z" fill="#fff"/><path d="M40 30h4a5 5 0 010 10h-4" fill="none" stroke="#fff" stroke-width="3"/><path d="M20 14c0 4 4 4 4 8M28 12c0 4 4 4 4 8" fill="none" stroke="rgba(255,255,255,.8)" stroke-width="3" stroke-linecap="round"/>',
  tenis: '<path d="M8 40c0-6 2-14 8-16l8 6 6-2 10 6c8 2 14 4 14 8v4H8z" fill="#fff"/><path d="M8 44h46" stroke="rgba(0,0,0,.25)" stroke-width="3"/><path d="M22 30l4 3M26 28l4 3" stroke="rgba(0,0,0,.3)" stroke-width="2.5" stroke-linecap="round"/>',
  pizza: '<path d="M10 16c14-6 30-6 44 0L32 54z" fill="#FFD27A"/><path d="M10 16c14-6 30-6 44 0" fill="none" stroke="#C8752E" stroke-width="5" stroke-linecap="round"/><circle cx="26" cy="24" r="4" fill="#C8452E"/><circle cx="38" cy="26" r="4" fill="#C8452E"/><circle cx="32" cy="38" r="3.5" fill="#C8452E"/>',
  boleto: '<path d="M8 20h48v8a5 5 0 000 10v8H8v-8a5 5 0 000-10z" fill="#fff"/><path d="M40 20v26" stroke="rgba(0,0,0,.25)" stroke-width="2.5" stroke-dasharray="3 3"/><path d="M16 29h16M16 36h12" stroke="rgba(0,0,0,.35)" stroke-width="3" stroke-linecap="round"/>',
  planta: '<path d="M22 40h20l-3 14H25z" fill="#fff"/><path d="M32 40V26" stroke="#fff" stroke-width="3"/><path d="M32 30c-8 0-12-6-12-12 8 0 12 6 12 12zM32 26c6-1 10-6 10-12-7 1-10 6-10 12z" fill="#fff"/>',
  control: '<path d="M14 26h36a8 8 0 018 8v6a6 6 0 01-11 3l-4-5H21l-4 5a6 6 0 01-11-3v-6a8 8 0 018-8z" fill="#fff"/><path d="M18 32v8M14 36h8" stroke="rgba(0,0,0,.35)" stroke-width="3" stroke-linecap="round"/><circle cx="44" cy="33" r="2.6" fill="rgba(0,0,0,.35)"/><circle cx="49" cy="38" r="2.6" fill="rgba(0,0,0,.35)"/>',
};
const PHOTOS = [
  ['cafe', 'Café de $95… diario', 'Alumna 3', '#8A5A3B', '#C98E5E'],
  ['tenis', 'Tenis de edición limitada', 'Alumno 7', '#1A84C4', '#3FA9F5'],
  ['pizza', 'Pizza a las 2 a. m.', 'Alumna 12', '#C8452E', '#F2A33A'],
  ['boleto', 'Concierto en primera fila', 'Alumno 5', '#5B4BC4', '#9B8CF0'],
  ['planta', 'Mi planta: no me arrepiento', 'Alumna 9', '#2E8B57', '#7CC59B'],
  ['control', 'Un videojuego que no abrí', 'Alumno 14', '#0A2B42', '#2275C4'],
];

// ---------- d01 · Foto: mi gasto más culposo ----------
const d01 = {
  build(ctx, t) {
    const { M, gsap } = ctx;
    const el = ctx.scene('d01', 'dyn-m1');
    const card = dynCardHTML({
      kick: 'Dinámica · Icebreaker', title: 'Foto: mi gasto más culposo', icon: 'spark', style: 'left:96px;top:300px;width:930px',
      meta: [['timer', '10 a 15 min'], ['users', '3 al azar (hasta 5)'], ['spark', 'Sin recompensa en el M1']],
      steps: ['Sube al grupo de WhatsApp del curso la foto de un gasto <b>gracioso, impulsivo o del que te arrepientas</b> (o uno del que no).', 'La ruleta elige a <b>tres</b>: cada quien cuenta su historia en un minuto.', '¿Por qué lo compraste? ¿Te arrepientes? Sin juicios: a todos nos ha pasado.'],
      buttons: [{ dyn: 'ruleta', label: '¿Quién cuenta?', value: 0, reason: 'Mi gasto más culposo', cls: 'gold' }, { dyn: 'timer', min: 15, label: '15 min', cls: 'ghost' }, { dyn: 'timer', min: 1, label: '1 min por historia', cls: 'ghost' }],
    });
    const tiles = PHOTOS.map(([k, cap, who, c1, c2], i) => `<div class="ph" data-i="${i}"><div class="pimg" style="background:linear-gradient(150deg,${c1},${c2})"><svg viewBox="0 0 64 64" width="96" height="96">${PH[k]}</svg><span class="pick">${i < 3 ? i + 1 : ''}</span></div><b>${cap}</b><small>${who}</small></div>`).join('');
    el.innerHTML = titleHTML('Rompamos el hielo', { kick: 'Inicio de la sesión' }) + card + `
      <div class="phone-m"><div class="ph-hd"><i>${icon('users', 22)}</i><div>Grupo del curso<small>InValue · 24 participantes</small></div></div>
        <div class="ph-grid">${tiles}</div></div>
      <div class="why moral pinmsg" style="left:1080px;top:770px;width:620px"><div class="pm">${icon('flag', 18)} Mensaje fijado</div><b>Cada foto es una decisión de dinero.</b> De eso trata el curso: decidir mejor qué hacer con lo que ganamos.</div>`;
    ctx.valu.unsay(t);
    ctx.palette(t, PAL.navy, 1.0);
    ctx.themeAt(t, 'dark');
    ctx.enter(el, t, 0.5);
    useSets(ctx, t, [], 0.6);
    let tt = showTitle(ctx, el, t + 0.3);
    const dc = el.querySelector('.dyn-card'), phone = el.querySelector('.phone-m'), ph = [...el.querySelectorAll('.ph')], picks = [...el.querySelectorAll('.pick')], moral = el.querySelector('.moral');
    gsap.set([...ph, moral], { autoAlpha: 0 });
    gsap.set(picks, { autoAlpha: 0, scale: 0.3 });
    ctx.show(dc, t + 0.7, { y: 30 });
    ctx.show(phone, t + 1.0, { y: 60, r: 3 });
    ctx.valu.set(t, { point: 0, brow: 0, think: 0 }, 0.3);
    ctx.valu.to(t + 0.2, { x: 1790, y: 1012, h: 300, yaw: -25 }, 1.3);
    ctx.valu.act(t + 1.6, 'wave', 1.2);
    ctx.sfx(t + 0.8, 'whoosh');
    t = ctx.stop(Math.max(tt, t + 2.6));
    // clic 1: llegan las fotos al grupo
    ph.forEach((p, i) => { ctx.show(p, t + 0.2 + i * 0.28, { y: 24, s: 0.85, d: 0.5, ease: 'back.out(2)' }); ctx.sfx(t + 0.25 + i * 0.28, 'pop'); });
    ctx.valu.act(t + 0.6, 'hop', 0.7);
    ctx.valu.set(t + 1.6, { point: 1, pointAng: 160 }, 0.5);
    t = ctx.stop(t + 2.4);
    // clic 2: la ruleta elige a tres · la moraleja
    M.to(ph.slice(3), { opacity: 0.4, duration: 0.4 }, t);
    M.to(ph.slice(0, 3), { scale: 1.04, duration: 0.4, ease: 'back.out(2)' }, t + 0.1);
    M.to(picks.slice(0, 3), { autoAlpha: 1, scale: 1, duration: 0.45, ease: 'back.out(2.4)', stagger: 0.22 }, t + 0.2);
    ctx.show(moral, t + 1.0, { y: 40, s: 0.94, ease: 'back.out(1.6)' });
    ctx.valu.set(t, { point: 0 }, 0.3);
    ctx.valu.act(t + 0.5, 'cheer', 1.2);
    ctx.sfx(t + 0.3, 'chime');
    return ctx.stop(t + 2.4);
  },
};

// ---------- d02 · ¿Dónde puedo invertir legalmente? ----------
const d02 = {
  build(ctx, t) {
    const { M, gsap } = ctx;
    const el = ctx.scene('d02', 'light temas dyn-m1');
    const card = dynCardHTML({
      kick: 'Dinámica · En vivo', title: '¿Dónde puedo invertir legalmente?', icon: 'eye', style: 'left:96px;top:300px;width:900px',
      meta: [['timer', '10 a 15 min'], ['users', 'Todo el grupo'], ['eye', 'Pantalla compartida']],
      steps: ['Busca <b>«CNBV casas de bolsa autorizadas»</b> y entra al sitio oficial (página de gobierno).', 'Abre el listado oficial y elige <b>«Casas de bolsa»</b>; la SHCP y la CNBV publican quién está autorizado.', 'Busca el nombre: <b>si no aparece, no inviertas ahí</b>. Guarda el enlace.'],
      buttons: [{ dyn: 'timer', min: 10, label: '10 min', cls: 'ghost' }],
      note: 'Es una demostración guiada y breve, no una investigación.',
    });
    el.innerHTML = titleHTML('Verifícalo en la fuente oficial', { kick: 'Inicio de temas · antes de invertir' }) + card + `
      <div class="srch"><div class="sbar">${icon('search', 30)}<span class="q"><span class="qt">CNBV casas de bolsa autorizadas</span><i class="caret"></i></span></div>
        <div class="slist"><div class="shd">${icon('shield', 26)} Listado oficial de entidades autorizadas · Casas de bolsa</div>
          <div class="srow ok"><b>GBM</b><span>${icon('check', 24)} Autorizada</span></div>
          <div class="srow ok dim"><b>Otras casas de bolsa del listado</b><span>${icon('check', 24)} Autorizadas</span></div>
          <div class="srow no"><b>«Plataforma» que te escribió por WhatsApp</b><span>${icon('x', 24)} No aparece</span></div></div>
        <div class="sverdict">Si no aparece, <b>no le confíes tu dinero</b>.</div></div>`;
    ctx.valu.unsay(t);
    ctx.enter(el, t, 0.5);
    useSets(ctx, t, [], 0.6);
    let tt = showTitle(ctx, el, t + 0.3);
    const dc = el.querySelector('.dyn-card'), srch = el.querySelector('.srch'), qt = el.querySelector('.qt'), list = el.querySelector('.slist'), rows = [...el.querySelectorAll('.srow')], ver = el.querySelector('.sverdict');
    gsap.set([list, ...rows, ver], { autoAlpha: 0 });
    ctx.show(dc, t + 0.6, { y: 30 });
    ctx.show(srch, t + 0.8, { x: 40, y: 0 });
    M.fromTo(qt, { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 1.6, ease: 'steps(31)', immediateRender: false }, t + 1.2);
    ctx.valu.set(t, { think: 0, point: 0 }, 0.3);
    ctx.valu.to(t + 0.2, { x: 1810, y: 1012, h: 250, yaw: -25, lupa: 1 }, 1.3);
    ctx.sfx(t + 1.2, 'tick');
    t = ctx.stop(Math.max(tt, t + 3.0));
    // clic 1: el listado y el veredicto
    ctx.show(list, t + 0.1, { y: 24 });
    ctx.show(rows, t + 0.4, { x: 24, y: 0, st: 0.3 });
    M.fromTo(rows[2], { boxShadow: '0 0 0 0 rgba(224,50,46,0)' }, { boxShadow: '0 0 0 6px rgba(224,50,46,.22)', duration: 0.5, yoyo: true, repeat: 1, immediateRender: false }, t + 1.4);
    ctx.show(ver, t + 1.6, { y: 16 });
    ctx.valu.act(t + 1.5, 'shake', 1.0);
    ctx.valu.set(t + 2.5, { lupa: 0 }, 0.4);
    ctx.sfx(t + 1.4, 'alarm');
    return ctx.stop(t + 3.0);
  },
};

// ---------- d03 · Apertura en vivo de una cuenta ----------
const d03 = {
  build(ctx, t) {
    const { M, gsap } = ctx;
    const el = ctx.scene('d03', 'gbm dyn-m1');
    const card = dynCardHTML({
      kick: 'Dinámica · Demostración en vivo', title: 'Abrimos una cuenta, paso a paso', icon: 'play', style: 'left:860px;top:250px;width:890px',
      meta: [['timer', '15 a 20 min'], ['users', 'Todo el grupo'], ['eye', 'Pantalla compartida · cuenta de prueba']],
      steps: ['<b>Identidad:</b> ten a la mano tu INE; la app valida que seas tú.', '<b>Seguridad:</b> correo confirmado y una contraseña segura que no compartes con nadie.', '<b>Datos bancarios:</b> la cuenta a la que vas a depositar y retirar tu dinero.'],
      buttons: [{ dyn: 'timer', min: 20, label: '20 min', cls: 'ghost' }],
      note: 'No necesitas abrir tu cuenta hoy: solo observa los pasos y qué información vas a necesitar.',
    });
    el.innerHTML = card + `<div class="live-b"><i></i>EN VIVO</div>`;
    ctx.valu.unsay(t);
    ctx.palette(t, PAL.gbm, 0.8);
    ctx.themeAt(t, 'dark');
    ctx.enter(el, t, 0.5);
    useSets(ctx, t, ['phone'], 0.6);
    cam(ctx, 'phone', t, { az: -10, el: 6, dist: 19, ty: 0.1, shift: -520 }, 1.6);
    setS(ctx, 'phone', t, { phone: 1, screen: 2 }, 0.8);
    const dc = el.querySelector('.dyn-card'), li = [...el.querySelectorAll('.dyn-steps li')], live = el.querySelector('.live-b');
    gsap.set(li, { autoAlpha: 0 });
    ctx.show(dc, t + 0.5, { x: 40, y: 0 });
    ctx.show(live, t + 0.9, { y: -16 });
    ctx.valu.set(t, { point: 0, think: 0 }, 0.3);
    ctx.valu.to(t + 0.2, { x: 1800, y: 1012, h: 240, yaw: -25 }, 1.2);
    ctx.sfx(t + 0.6, 'whoosh');
    t = ctx.stop(t + 2.4);
    // clic 1: en qué fijarse
    li.forEach((x, i) => {
      ctx.show(x, t + 0.2 + i * 0.5, { x: -20, y: 0 });
      M.fromTo(ctx.sets.phone.S, { tap: 0 }, { tap: 1, duration: 0.6, ease: 'none', immediateRender: false }, t + 0.3 + i * 0.5);
      ctx.sfx(t + 0.3 + i * 0.5, 'tick');
    });
    ctx.valu.act(t + 1.6, 'nod', 0.8);
    return ctx.stop(t + 2.6);
  },
};

// ---------- d04 · Así funcionan las participaciones (desde el Módulo 2) ----------
const d04 = {
  build(ctx, t) {
    const { gsap } = ctx;
    const el = ctx.scene('d04', 'light dyn-m1');
    const card = dynCardHTML({
      kick: 'Cierre de la sesión', title: 'Desde la clase 2, participar vale', icon: 'trophy', style: 'left:96px;top:300px;width:930px',
      meta: [['coins', '$15 de referencia'], ['trophy', 'Puntos + recompensa'], ['timer', '5 min']],
      steps: ['A partir de la <b>segunda clase</b>, las participaciones seleccionadas dan <b>puntos y dinero</b>.', 'Valor de referencia: <b>$15 MXN</b> por participación, salvo que esa clase indique otro monto.', 'El <b>marcador</b> lleva la cuenta de cada quien, clase por clase.'],
      buttons: [{ dyn: 'marcador', label: 'Ver el marcador', cls: 'gold' }, { dyn: 'ruleta', label: 'Probar la ruleta', value: 0, reason: 'Prueba', cls: 'ghost' }],
      note: 'En este primer módulo no se otorgan recompensas: hoy solo conocemos cómo funciona.',
    });
    const rows = [['Alumna 3', 45, 6], ['Alumno 7', 30, 4], ['Alumna 12', 15, 2]];
    el.innerHTML = titleHTML('Así funcionan las participaciones', { kick: 'Para la siguiente clase' }) + card + `
      <div class="coin15"><div class="cface"><small>por participación</small><b>$15</b><small>MXN</small></div></div>
      <div class="mini-score"><div class="msh">${icon('users', 22)} Marcador · ejemplo</div>${rows.map(([n, p, s]) => `<div class="msr"><span>${n}</span><b>$${p}</b><small>${s} pts</small></div>`).join('')}</div>`;
    ctx.valu.unsay(t);
    ctx.themeAt(t, 'light');
    ctx.enter(el, t, 0.5);
    useSets(ctx, t, [], 0.6);
    let tt = showTitle(ctx, el, t + 0.3);
    const dc = el.querySelector('.dyn-card'), coin = el.querySelector('.coin15'), ms = el.querySelector('.mini-score'), msr = [...el.querySelectorAll('.msr')];
    gsap.set([ms, ...msr], { autoAlpha: 0 });
    ctx.show(dc, t + 0.6, { y: 30 });
    ctx.M.fromTo(coin, { autoAlpha: 0, scale: 0.3, rotationY: -160 }, { autoAlpha: 1, scale: 1, rotationY: 0, duration: 1.2, ease: 'back.out(1.6)', immediateRender: false }, t + 0.9);
    ctx.valu.set(t, { point: 0 }, 0.3);
    ctx.valu.to(t + 0.2, { x: 1800, y: 1012, h: 250, yaw: -25 }, 1.2);
    ctx.sfx(t + 1.2, 'clink');
    t = ctx.stop(Math.max(tt, t + 2.6));
    // clic 1: el marcador
    ctx.show(ms, t + 0.1, { y: 24 });
    ctx.show(msr, t + 0.4, { x: 20, y: 0, st: 0.22 });
    ctx.valu.act(t + 0.8, 'cheer', 1.2);
    ctx.sfx(t + 0.5, 'chime');
    return ctx.stop(t + 2.4);
  },
};

export default { d01, d02, d03, d04 };
