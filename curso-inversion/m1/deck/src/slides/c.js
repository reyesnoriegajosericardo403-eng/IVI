// Bloque C: Inicio de temas (s15–s20).
import { ml, icon } from '../ui.js';
import { STUDY } from '../content.js';
import { PAL, divider, useSets, proj, cam, setS, titleHTML, showTitle, pillHTML, showPill, fichaHTML } from './common.js';
import { STATION_ANG, RAD } from '../world/ipo.js';
import { dynQuestionHTML } from '../../../../shared/dinamicas.js';

const terms = (id) => (STUDY[id] && (STUDY[id].terms || STUDY[id].qa)) || [];

const s15 = {
  build(ctx, t) {
    const d = divider(ctx, t, { id: 's15', n: 3, title: 'Inicio de temas', pal: 'temas', sub: 'Cómo funciona la bolsa hoy' });
    ctx.valu.set(t, { point: 0, brow: 0 }, 0.3);
    ctx.valu.to(t + 0.2, { x: 1700, y: 1010, h: 300, yaw: -25 }, 1.4);
    ctx.valu.act(t + 2.2, 'hop', 0.8);
    return ctx.stop(d.t + 0.3);
  },
};

const s16 = {
  build(ctx, t) {
    const { M, gsap } = ctx;
    const el = ctx.scene('s16', 'light temas');
    const steps = ['Un puesto de tacos', 'Puebla y CDMX', 'Cadena nacional', '¿Crédito o bolsa?', 'Prepararse', 'Autorización', 'La IPO', 'Miles de socios', 'El círculo se cierra'];
    el.innerHTML = pillHTML('¿Cómo llega una empresa a la bolsa?', { style: 'left:96px;top:48px' }) + `
      <ol class="stepper s9 abs" style="left:96px;top:166px;list-style:none">${steps.map((s, i) => `<li data-i="${i}"><i>${i + 1}</i><span>${s}</span></li>`).join('')}</ol>
      <div class="opt no" style="left:1420px;top:180px"><h4><span class="mk" style="background:#B0185A">${icon('x', 24)}</span><s>Pedir un crédito</s></h4><p>Pagar intereses cada mes.</p></div>
      <div class="opt yes" style="left:1420px;top:350px"><h4><span class="mk" style="background:#2E8B57">${icon('check', 24)}</span>Salir a bolsa</h4><p>Consigue dinero <b>sin endeudarse</b>: en lugar de deuda, suma socios.</p></div>
      <div class="abs ipo-t" style="left:1330px;top:170px;width:520px;text-align:right"><div class="t-display" style="font-size:120px;line-height:1;color:#0A2B42">${ml('IPO')}</div>
        <p class="small" style="font-style:italic">Initial Public Offering · Oferta Pública Inicial</p>
        <div class="ticket" style="position:relative;justify-content:flex-end;margin-top:18px">${['Precio inicial · $20.00', 'Símbolo · VALU', 'Fecha · día D', 'Hora · 08:30'].map((x) => `<span class="chip">${x}</span>`).join('')}</div></div>
      <p class="small abs disc" style="left:1240px;top:980px;width:600px;text-align:right">VALU tacos es un ejemplo para aprender, no una empresa real.</p>
      <div class="card circ abs" style="left:1420px;top:150px;width:430px">
        <div class="kick">El círculo se cierra</div>
        <ol class="loop">${[['users', 'Los socios ponen dinero'], ['home', 'VALU abre más taquerías'], ['coins', 'Hay más ventas y ganancias'], ['spark', 'Cada socio es dueño de un pedacito de todas']].map(([ic, x]) => `<li><span class="mk">${icon(ic, 22)}</span>${x}</li>`).join('')}</ol>
      </div>
      ${fichaHTML('s16', 'Conceptos', terms('s16'), { y: 60 })}`;
    ctx.palette(t, PAL.temas, 1.2);
    ctx.themeAt(t + 0.3, 'light');
    ctx.enter(el, t, 0.5);
    useSets(ctx, t + 0.2, ['ipo'], 1.0);
    const base = { az: 0, el: 20, dist: 11.5, ty: 1.2, tz: RAD, shift: 300 };
    setS(ctx, 'ipo', t, { rot: -40, on0: 0, on1: 0, mx: 0, pins: 0, on3: 0, stampT: 0, on4: 0, on5: 0, confetti: 0, glow: 0, socios: 0, on6: 0, pins2: 0, l_country: 0, l_cnbv: 0, l_bmvlbl: 0, l_bank: 0, l_audit: 0, l_adv: 0 }, 0.01);
    cam(ctx, 'ipo', t, { ...base, el: 32, dist: 15 }, 0.01);
    cam(ctx, 'ipo', t + 0.2, base, 2.2, 'out');
    setS(ctx, 'ipo', t + 0.2, { rot: STATION_ANG[0] }, 2.2, 'out');
    setS(ctx, 'ipo', t + 1.0, { on0: 1 }, 0.9);
    const li = [...el.querySelectorAll('.stepper li')], opts = [...el.querySelectorAll('.opt')], ipoT = el.querySelector('.ipo-t'), disc = el.querySelector('.disc'), circ = el.querySelector('.circ');
    gsap.set([...li, ...opts, ipoT, disc, circ], { autoAlpha: 0 });
    const cur = (i, tt) => { ctx.show(li[i], tt, { x: -20, y: 0 }); M.fromTo(li[i].querySelector('i'), { backgroundColor: '#cfe1ee', color: '#23678F' }, { backgroundColor: '#1E9FB0', color: '#ffffff', duration: 0.4, immediateRender: false }, tt + 0.2); if (i > 0) { M.to(li[i - 1], { opacity: 0.55, duration: 0.4 }, tt); M.to(li[i - 1].querySelector('i'), { backgroundColor: '#23678F', duration: 0.4 }, tt); } };
    let tt = showPill(ctx, el, t + 0.3);
    cur(0, t + 1.0);
    ctx.valu.set(t, { point: 0, brow: 0 }, 0.3);
    ctx.valu.to(t + 0.2, { x: 330, y: 1010, h: 330, yaw: 20, chef: 1 }, 1.4);
    ctx.valu.say(t + 1.6, '¡Puse un puesto de <em>tacos</em>!', { side: 'right', dy: -40, w: 340 });
    t = ctx.stop(Math.max(tt, t + 2.8));
    // clic 1: Puebla y CDMX
    ctx.valu.unsay(t);
    setS(ctx, 'ipo', t, { rot: STATION_ANG[1] }, 1.6, 'inout');
    setS(ctx, 'ipo', t + 0.8, { on1: 1 }, 1.0);
    cur(1, t + 0.4);
    ctx.valu.act(t + 1.2, 'hop', 0.7);
    ctx.sfx(t, 'whoosh');
    t = ctx.stop(t + 2.2);
    // clic 2: cadena nacional
    setS(ctx, 'ipo', t, { rot: STATION_ANG[2] }, 1.6, 'inout');
    setS(ctx, 'ipo', t + 0.7, { mx: 1 }, 1.0);
    setS(ctx, 'ipo', t + 1.3, { pins: 1 }, 1.4, 'none');
    cur(2, t + 0.4);
    ctx.valu.act(t + 2.0, 'cheer', 1.2);
    ctx.sfx(t, 'whoosh'); ctx.sfx(t + 1.4, 'tick');
    t = ctx.stop(t + 3.0);
    // clic 3: ¿crédito o bolsa? → ¡Saldré a bolsa!
    cam(ctx, 'ipo', t, { el: 44, dist: 15.5, tz: 1.2, ty: 0.6 }, 1.8);
    setS(ctx, 'ipo', t + 0.6, { glow: 1 }, 0.8);
    cur(3, t + 0.3);
    ctx.valu.set(t, { think: 1 }, 0.5);
    ctx.show(opts[0], t + 0.6, { x: 30, y: 0 });
    ctx.show(opts[1], t + 1.1, { x: 30, y: 0 });
    ctx.valu.set(t + 1.6, { think: 0, chef: 0, tie: 1 }, 0.5);
    ctx.valu.act(t + 1.6, 'spin', 1.0);
    ctx.valu.say(t + 2.2, 'Voy a hacerme empresa pública: <em>¡saldré a bolsa!</em>', { side: 'right', dy: -40, w: 380 });
    ctx.sfx(t + 1.6, 'whoosh');
    t = ctx.stop(t + 3.4);
    // clic 4: prepararse (banco, auditoría, asesores)
    ctx.valu.unsay(t);
    ctx.hide(opts, t, 0.4);
    setS(ctx, 'ipo', t, { glow: 0 }, 0.6);
    cam(ctx, 'ipo', t, base, 1.6);
    setS(ctx, 'ipo', t, { rot: STATION_ANG[3] }, 1.6, 'inout');
    setS(ctx, 'ipo', t + 0.8, { on3: 1 }, 1.0);
    setS(ctx, 'ipo', t + 1.5, { l_bank: 1, l_audit: 1, l_adv: 1 }, 0.5);
    cur(4, t + 0.4);
    t = ctx.stop(t + 2.4);
    // clic 5: autorización CNBV + BMV
    setS(ctx, 'ipo', t, { l_bank: 0, l_audit: 0, l_adv: 0 }, 0.3);
    setS(ctx, 'ipo', t, { rot: STATION_ANG[4] }, 1.6, 'inout');
    setS(ctx, 'ipo', t + 0.8, { on4: 1 }, 0.9);
    setS(ctx, 'ipo', t + 1.3, { l_cnbv: 1, l_bmvlbl: 1 }, 0.5);
    setS(ctx, 'ipo', t + 1.6, { stampT: 1 }, 1.0, 'none');
    ctx.sfx(t + 2.1, 'thump');
    cur(5, t + 0.4);
    ctx.valu.act(t + 2.2, 'nod', 0.8);
    t = ctx.stop(t + 3.0);
    // clic 6: la IPO
    setS(ctx, 'ipo', t, { l_cnbv: 0, l_bmvlbl: 0 }, 0.3);
    setS(ctx, 'ipo', t, { rot: STATION_ANG[5] + 12 }, 1.6, 'inout');
    setS(ctx, 'ipo', t + 0.8, { on5: 1 }, 0.9);
    setS(ctx, 'ipo', t + 1.3, { confetti: 1 }, 3.0, 'none');
    cur(6, t + 0.4);
    M.fromTo(ipoT, { autoAlpha: 1 }, { autoAlpha: 1, duration: 0.01, immediateRender: false }, t + 0.6);
    cam(ctx, 'ipo', t, { shift: 170 }, 1.6);
    ctx.reveal(ipoT.querySelector('.t-display'), t + 0.6);
    ctx.show(ipoT.querySelector('p'), t + 0.9, { y: 10 });
    ctx.show([...ipoT.querySelectorAll('.chip')], t + 1.1, { y: 14, st: 0.12 });
    ctx.valu.act(t + 1.4, 'cheer', 1.2);
    ctx.sfx(t + 1.3, 'chime');
    t = ctx.stop(t + 2.8);
    // clic 7: miles de socios
    ctx.hide(ipoT, t, 0.4);
    cam(ctx, 'ipo', t, { el: 38, dist: 19, tz: 0.8, ty: 0.4, shift: 300 }, 2.2);
    setS(ctx, 'ipo', t + 0.2, { glow: 1 }, 0.6);
    setS(ctx, 'ipo', t + 0.4, { socios: 1 }, 2.4, 'power1.inOut');
    cur(7, t + 0.3);
    ctx.show(disc, t + 1.6, { y: 10 });
    ctx.valu.say(t + 1.0, 'Ahora VALU tacos es de <em>miles de socios</em>.', { side: 'right', dy: -40, w: 380 });
    t = ctx.stop(t + 3.0);
    // clic 8: el círculo se cierra → con el dinero de los socios, taquerías por todo el país
    ctx.valu.unsay(t);
    ctx.hide(disc, t, 0.3);
    setS(ctx, 'ipo', t, { socios: 0, glow: 0 }, 1.0);
    cam(ctx, 'ipo', t, { el: 36, dist: 12.6, ty: 0.7, tz: RAD, shift: 40 }, 1.8, 'inout');
    setS(ctx, 'ipo', t, { rot: STATION_ANG[6] }, 1.8, 'inout');
    setS(ctx, 'ipo', t + 0.9, { on6: 1 }, 0.9);
    setS(ctx, 'ipo', t + 1.4, { pins2: 1, l_country: 1 }, 2.6, 'none');
    cur(8, t + 0.4);
    ctx.sfx(t, 'whoosh'); [1.6, 2.2, 2.8, 3.4].forEach((k) => ctx.sfx(t + k, 'tick'));
    ctx.valu.act(t + 3.9, 'cheer', 1.2);
    // la cámara se abre: la cadena nacional junto al primer puesto de tacos
    cam(ctx, 'ipo', t + 4.3, { el: 30, dist: 16.5, ty: 0.9, tz: RAD - 0.4, shift: -40 }, 2.0, 'inout');
    setS(ctx, 'ipo', t + 4.3, { rot: STATION_ANG[6] + 24 }, 2.0, 'inout');
    ctx.show(circ, t + 4.4, { x: 30, y: 0 });
    ctx.show([...circ.querySelectorAll('.loop li')], t + 4.8, { y: 12, st: 0.18 });
    ctx.valu.say(t + 5.2, '¡Del primer puesto… a <em>todo el país</em>!', { side: 'right', dy: -40, w: 360 });
    ctx.sfx(t + 4.6, 'chime');
    return ctx.stop(t + 6.4);
  },
};

const s17 = {
  build(ctx, t) {
    const { gsap } = ctx;
    const B = ctx.sets.broker;
    const el = ctx.scene('s17', 'light temas');
    const cap = (html) => `<div class="card cap17" style="left:96px;top:872px;width:1500px;background:rgba(255,255,255,.97)"><p style="margin:0">${html}</p></div>`;
    el.innerHTML = pillHTML('y… ¿Dónde compro las acciones de<br>las empresas que están en la bolsa?', { cls: 'ghost', style: 'left:96px;top:48px' }) +
      cap('<b>Tú no puedes entrar directo a la bolsa.</b> Necesitas una <b>casa de bolsa</b>: un intermediario. En este curso usaremos <b>GBM</b>, regulada por la <b>CNBV</b> y la <b>SHCP</b>.') +
      cap('La casa de bolsa <b>lleva tu orden a la bolsa</b>. En México hay dos: la <b>BMV</b> y la <b>BIVA</b>.') +
      cap('Dentro de la BMV está el <b>SIC</b> (Sistema Internacional de Cotizaciones): compras acciones extranjeras <b>en pesos</b> y sin abrir cuenta en otro país.') + `
      <div class="abs sic-ch" style="left:880px;top:770px;display:flex;gap:10px;flex-wrap:wrap;width:780px;justify-content:flex-end">${['Apple', 'Amazon', 'Microsoft', '… en pesos, sin cuenta en otro país'].map((x) => `<span class="chip">${x}</span>`).join('')}</div>
      <div class="route" style="left:96px;top:930px">${['Tú', 'Casa de bolsa', 'Bolsa', 'Indeval', 'Tu portafolio'].map((x, i) => `${i ? `<span class="ar">${icon('arrow', 30)}</span>` : ''}<span class="st${i === 4 ? ' hl' : ''}">${x}</span>`).join('')}<span class="small" style="margin-left:18px">La casa de bolsa cobra una <b class="strong">comisión</b>.</span></div>
      ${fichaHTML('s17', 'Conceptos', terms('s17'))}`;
    ctx.valu.unsay(t);
    ctx.enter(el, t, 0.5);
    useSets(ctx, t + 0.1, ['broker'], 1.0);
    const CAMW = { az: 0, el: 13, dist: 33, tx: 1.0, ty: 4.6, tz: 0, shift: 0 };
    setS(ctx, 'broker', t, { nodes: 0, tower: 0, path: 0, assets: 0, pickA: 0, send: 0, route: 0, counter: 0, match: 0, sic: 0, indeval: 0, settle: 0, home: 0, l_c: 0, l_g: 0, l_m: 0, l_cnbv: 0, l_sic: 0, l_port: 0 }, 0.01);
    cam(ctx, 'broker', t, { ...CAMW, az: -12, dist: 40 }, 0.01);
    cam(ctx, 'broker', t + 0.1, CAMW, 2.6, 'inout');
    setS(ctx, 'broker', t + 0.6, { nodes: 1 }, 1.2);
    setS(ctx, 'broker', t + 1.6, { l_c: 1, l_m: 1 }, 0.6);
    let tt = showPill(ctx, el, t + 0.3);
    const caps = [...el.querySelectorAll('.cap17')], ch = [...el.querySelectorAll('.sic-ch .chip')], route = el.querySelector('.route');
    gsap.set([...caps, ...ch, route], { autoAlpha: 0 });
    ctx.valu.to(t + 0.1, { x: 1790, y: 1030, h: 250, yaw: -25, tie: 1, chef: 0 }, 1.4);
    ctx.valu.act(t + 1.8, 'wave', 1.2);
    ctx.sfx(t + 0.6, 'whoosh');
    t = ctx.stop(Math.max(tt, t + 3.0));
    // clic 1: entre tú y la bolsa se levanta la casa de bolsa (GBM)
    cam(ctx, 'broker', t, { az: -6, el: 9, dist: 22, tx: -2.2, ty: 4.4, shift: 0 }, 2.0, 'inout');
    setS(ctx, 'broker', t + 0.3, { tower: 1 }, 1.4, 'back.out(1.4)');
    setS(ctx, 'broker', t + 1.2, { path: 0.5 }, 1.0, 'inout');
    setS(ctx, 'broker', t + 1.4, { l_cnbv: 1 }, 0.5);
    ctx.show(caps[0], t + 0.8, { y: 24 });
    ctx.sfx(t + 0.3, 'boing');
    ctx.valu.act(t + 1.6, 'nod', 0.9);
    t = ctx.stop(t + 2.8);
    // clic 2: tu orden viaja a la bolsa (BMV · BIVA)
    ctx.hide(caps[0], t, 0.3);
    setS(ctx, 'broker', t, { l_cnbv: 0, l_c: 0 }, 0.3);
    setS(ctx, 'broker', t, { path: 1 }, 0.9, 'inout');
    setS(ctx, 'broker', t + 0.2, { send: 1 }, 1.4, 'inout');
    setS(ctx, 'broker', t + 1.6, { route: 1 }, 1.6, 'inout');
    cam(ctx, 'broker', t, { az: -4, el: 10, dist: 26, tx: 2.0, ty: 4.2, shift: 0 }, 1.6, 'inout');
    cam(ctx, 'broker', t + 1.6, { az: -8, el: 10, dist: 20, tx: 8.5, ty: 3.8, shift: -260 }, 1.8, 'inout');
    ctx.show(caps[1], t + 0.6, { y: 24 });
    ctx.sfx(t + 0.2, 'whoosh'); ctx.sfx(t + 1.6, 'whoosh');
    t = ctx.stop(t + 3.6);
    // clic 3: el SIC, dentro de la BMV
    ctx.hide(caps[1], t, 0.3);
    cam(ctx, 'broker', t, { az: -6, el: 7, dist: 22, tx: 8.5, ty: 5.2, shift: -260 }, 1.4, 'inout');
    setS(ctx, 'broker', t, { l_m: 0 }, 0.3);
    setS(ctx, 'broker', t + 0.3, { sic: 1 }, 1.2);
    setS(ctx, 'broker', t + 1.0, { l_sic: 1 }, 0.5);
    ctx.show(caps[2], t + 0.6, { y: 24 });
    ctx.show(ch, t + 1.0, { y: 14, st: 0.12 });
    ctx.valu.act(t + 1.2, 'cheer', 1.2);
    ctx.sfx(t + 0.3, 'chime');
    t = ctx.stop(t + 2.6);
    // clic 4: el recorrido completo — se cruza, Indeval resguarda y llega a tu portafolio
    ctx.hide([caps[2], ...ch], t, 0.3);
    setS(ctx, 'broker', t, { l_sic: 0, sic: 0 }, 0.5);
    setS(ctx, 'broker', t + 2.0, { l_m: 1, l_g: 1 }, 0.5);
    cam(ctx, 'broker', t, { az: -4, el: 11, dist: 22, tx: 8.0, ty: 3.6, shift: -200 }, 1.2, 'inout');
    setS(ctx, 'broker', t + 0.1, { counter: 1 }, 1.2, 'inout');
    setS(ctx, 'broker', t + 1.3, { match: 1 }, 0.8);
    ctx.sfx(t + 1.3, 'clink');
    cam(ctx, 'broker', t + 1.6, { az: 0, el: 19, dist: 30.5, tx: 0.2, ty: 3.0, shift: 0 }, 2.2, 'inout');
    setS(ctx, 'broker', t + 1.7, { indeval: 1 }, 1.0);
    setS(ctx, 'broker', t + 2.2, { settle: 1 }, 1.8, 'inout');
    setS(ctx, 'broker', t + 4.1, { home: 1 }, 1.6, 'inout');
    setS(ctx, 'broker', t + 5.6, { l_port: 1, l_c: 0 }, 0.5);
    ctx.sfx(t + 2.2, 'whoosh'); ctx.sfx(t + 5.7, 'chime');
    ctx.show(route, t + 2.0, { y: 20 });
    ctx.show([...route.children], t + 2.1, { x: -14, y: 0, st: 0.35 });
    ctx.valu.act(t + 5.8, 'cheer', 1.2);
    return ctx.stop(t + 6.6);
  },
};

const s18 = {
  build(ctx, t) {
    const { gsap } = ctx;
    const el = ctx.scene('s18', 'light temas');
    const rows = [
      ['search', 'Opiniones', 'Consulta reseñas y experiencias de otros usuarios.'],
      ['globe', 'Página oficial', 'Que tenga sitio web y datos de contacto reales.'],
      ['shield', 'Regulada', 'Registrada en la CNBV o la autoridad de su país.'],
      ['eye', 'Transparente', 'Explica claramente comisiones y riesgos.'],
    ];
    el.innerHTML = titleHTML(['¿Cómo sé que una casa', 'de bolsa es segura?'], { kick: 'Cuatro revisiones' }) + `
      <div class="rows abs" style="left:96px;top:380px;width:640px">${rows.map(([ic, h, p]) => `<div class="row"><div class="ic">${icon(ic, 34)}</div><div><h4>${h}</h4><p>${p}</p></div></div>`).join('')}</div>
      <div class="bpanel" style="left:1300px;top:440px;width:540px"><h4>Verifícalo tú mismo</h4><ol>
        <li>Busca en internet: «CNBV casas de bolsa autorizadas».</li><li>Da clic en Portafolio de Información (página de gobierno).</li><li>Selecciona «Casa de bolsa» y descarga la información del último periodo.</li></ol></div>
      <div class="url" style="left:1370px;top:935px;width:480px">portafolioinfo.cnbv.gob.mx/PUBLICACIONES/<br>Boletines/Paginas/CB.aspx</div>
      ${fichaHTML('s18', 'Conceptos', terms('s18'))}`;
    ctx.valu.unsay(t);
    ctx.enter(el, t, 0.5);
    useSets(ctx, t + 0.1, ['props'], 0.8);
    setS(ctx, 'props', t, { shield: 0, chest: 0, bars: 0, lid: 0, dots: 0, dotsOn: 0, pie: 0, pieOut: 0, pieGrow: 0, l_pie: 0, l_slice: 0, coin: 0, stairs: 0, badge: 0, trio: 0 }, 0.01);
    cam(ctx, 'props', t, { az: 0, el: 6, dist: 21.5, ty: 0.15, tx: 0, shift: 330 }, 0.01);
    let tt = showTitle(ctx, el, t + 0.3);
    setS(ctx, 'props', t + 0.9, { badge: 1 }, 1.0);
    const rs = [...el.querySelectorAll('.rows .row')], panel = el.querySelector('.bpanel'), url = el.querySelector('.url');
    gsap.set([...rs, panel, url], { autoAlpha: 0 });
    ctx.valu.to(t + 0.1, { x: 1110, y: 1010, h: 380, yaw: -25, tie: 0, lupa: 1 }, 1.4);
    ctx.valu.set(t + 1.4, { think: 1 }, 0.5);
    ctx.sfx(t + 0.9, 'pop');
    t = ctx.stop(Math.max(tt, t + 2.4));
    // clic 1: opiniones + página oficial
    ctx.valu.set(t, { think: 0 }, 0.4);
    ctx.show(rs.slice(0, 2), t + 0.2, { x: -30, y: 0, st: 0.25 });
    ctx.valu.set(t + 0.3, { point: 1, pointAng: 170 }, 0.5);
    t = ctx.stop(t + 1.8);
    // clic 2: regulada + transparente
    ctx.show(rs.slice(2), t + 0.2, { x: -30, y: 0, st: 0.25 });
    ctx.valu.act(t + 0.8, 'nod', 0.8);
    t = ctx.stop(t + 1.8);
    // clic 3: verificar en la CNBV
    ctx.valu.set(t, { point: 0 }, 0.3);
    ctx.show(panel, t + 0.2, { x: 40, y: 0 });
    ctx.show([...panel.querySelectorAll('li')], t + 0.6, { y: 14, st: 0.22 });
    ctx.show(url, t + 1.4, { y: 10 });
    ctx.valu.set(t + 0.4, { point: 1, pointAng: 20 }, 0.5);
    ctx.sfx(t + 0.3, 'tick');
    return ctx.stop(t + 2.4);
  },
};

const s19 = {
  build(ctx, t) {
    const { M, gsap } = ctx;
    const el = ctx.scene('s19', 'scam');
    const tree = `<svg viewBox="0 0 300 220" width="300" height="220"><g stroke="rgba(255,255,255,.55)" stroke-width="3" fill="none"><path d="M150 40 L80 110 M150 40 L220 110 M80 110 L45 180 M80 110 L115 180 M220 110 L185 180 M220 110 L255 180"/></g>
      ${[[150, 40], [80, 110], [220, 110], [45, 180], [115, 180], [185, 180], [255, 180]].map(([x, y]) => `<g class="nd"><circle cx="${x}" cy="${y}" r="22" fill="#1a0a10" stroke="#fff" stroke-width="3"/><text x="${x}" y="${y + 8}" fill="#fff" font-size="24" font-weight="700" text-anchor="middle" font-family="Open Sans">$</text></g>`).join('')}</svg>`;
    el.innerHTML = pillHTML('¿Cómo identifico una estafa?', { cls: 'white', style: 'left:96px;top:48px' }) + `
      <p class="note n1" style="left:96px;top:760px;width:470px"><b>Falta de transparencia.</b> Te invitan a participar en un modelo de negocio confuso o que no se entiende.</p>
      <p class="note n2" style="left:1380px;top:640px;width:460px"><b>Ganancias muy altas.</b> Se presentan con ganancias «garantizadas».</p>
      <p class="note n3" style="left:96px;top:440px;width:470px"><b>No están regulados.</b> No aparecen en registros oficiales (como la CNBV) ni tienen permisos claros.</p>
      <div class="note n4" style="left:1380px;top:170px;width:460px"><b>El anzuelo:</b> reclutar o atraer dinero nuevo. Te presionan a invitar gente (piramidal) o pagan a los primeros con el dinero de los nuevos (Ponzi).<div style="margin-top:14px">${tree}</div></div>
      ${dynQuestionHTML({ tag: 'Pregunta al grupo', cls: 'q19', style: 'left:1360px;top:170px;width:480px', q: '¿Cuánto es una ganancia <em>alta</em>?<div class="qchips"><span>¿10 % al año?</span><span>¿30 % al año?</span><span>¿10 % al mes?</span></div>', a: 'Depende… <b>¿alta comparada con qué?</b> Con lo que paga lo más seguro: <b>CETES</b>, alrededor de <b>6 % al año</b>. Un 10 % <b>al mes</b> ya son <b>más de 120 % al año</b>.', value: 0, reason: 'Pregunta · estafas' })}
      <div class="cetes abs" style="left:96px;top:170px;width:540px">
        <div class="ck">¿Alta comparada con qué?</div>
        <div class="cbar ok"><span class="lb">CETES · lo más seguro en México</span><div class="trk"><i style="width:6%"></i></div><b><span class="ed" contenteditable="true" spellcheck="false">6.2</span> % al año</b></div>
        <div class="cbar no"><span class="lb">«Te prometo 10 % al mes»</span><div class="trk"><i style="width:100%"></i></div><b>más de 120 % al año</b></div>
        <p>Si te prometen <b>mucho más que CETES</b>… y además «garantizado»: <b>sospecha</b>.</p>
      </div>
      <div class="why fall" style="left:560px;top:880px;width:800px;max-width:800px;text-align:center"><b>Por eso se caen</b>En cuanto deja de entrar dinero nuevo, la pirámide se derrumba y los últimos en entrar lo pierden todo.</div>
      ${fichaHTML('s19', 'Conceptos', terms('s19'), { y: 60 })}`;
    ctx.valu.unsay(t);
    ctx.palette(t, PAL.scam, 1.4);
    ctx.themeAt(t + 0.4, 'dark');
    ctx.enter(el, t, 0.5);
    useSets(ctx, t + 0.2, ['pyramid'], 1.0);
    setS(ctx, 'pyramid', t, { l1: 0, l2: 0, l3: 0, l4: 0, fall: 0, l_l1: 0, l_l2: 0, l_l3: 0, l_l4: 0 }, 0.01);
    cam(ctx, 'pyramid', t, { az: 40, el: 22, dist: 24, ty: 2.5, shift: 0 }, 0.01);
    cam(ctx, 'pyramid', t + 0.2, { az: 18, el: 16, dist: 20 }, 2.4, 'out');
    let tt = showPill(ctx, el, t + 0.4);
    const ns = [1, 2, 3, 4].map((i) => el.querySelector('.n' + i)), fall = el.querySelector('.fall'), nodes = [...el.querySelectorAll('.nd')];
    const q19 = el.querySelector('.q19'), cet = el.querySelector('.cetes');
    gsap.set([...ns, fall, q19, cet], { autoAlpha: 0 });
    ctx.valu.set(t, { lupa: 0, think: 0, point: 0 }, 0.4);
    ctx.valu.to(t + 0.2, { x: 1790, y: 1010, h: 260, yaw: -25, brow: 1 }, 1.3);
    t = ctx.stop(Math.max(tt, t + 2.4));
    const lay = (i, tt) => {
      setS(ctx, 'pyramid', tt, { ['l' + (i + 1)]: 1 }, 1.0, 'power3.out');
      setS(ctx, 'pyramid', tt + 0.7, { ['l_l' + (i + 1)]: 1 }, 0.5);
      ctx.show(ns[i], tt + 0.5, { x: i % 2 ? 30 : -30, y: 0 });
      ctx.sfx(tt + 0.6, i === 3 ? 'chime' : 'thump');
    };
    lay(0, t); t = ctx.stop(t + 1.8);
    // pregunta al grupo antes de la segunda capa: ¿cuánto es una ganancia alta?
    cam(ctx, 'pyramid', t, { az: 8, el: 19 }, 1.8);
    ctx.show(q19, t + 0.2, { x: 40, y: 0 });
    ctx.show([...q19.querySelectorAll('.qchips span')], t + 0.8, { y: 14, st: 0.22 });
    ctx.valu.set(t + 0.2, { think: 1, brow: 0 }, 0.5);
    ctx.sfx(t + 0.2, 'pop');
    t = ctx.stop(t + 1.8);
    // capa 2: ganancias muy altas… ¿comparadas con qué? CETES
    ctx.hide(q19, t, 0.4);
    ctx.valu.set(t, { think: 0, brow: 1 }, 0.4);
    cam(ctx, 'pyramid', t, { az: 18, el: 16, dist: 20 }, 1.6);
    lay(1, t);
    ctx.show(cet, t + 0.9, { x: -30, y: 0 });
    M.fromTo(cet.querySelectorAll('.trk i'), { scaleX: 0 }, { scaleX: 1, duration: 1.1, ease: 'power3.out', stagger: 0.45, immediateRender: false }, t + 1.3);
    ctx.show(cet.querySelector('p'), t + 2.4, { y: 12 });
    t = ctx.stop(t + 3.0);
    ctx.hide(cet, t, 0.4);
    lay(2, t); t = ctx.stop(t + 1.8);
    lay(3, t);
    cam(ctx, 'pyramid', t, { dist: 22, ty: 2.9 }, 1.4); // que «El anzuelo» no choque con el título
    M.fromTo(nodes, { scale: 0, transformOrigin: '50% 50%' }, { scale: 1, duration: 0.5, ease: 'back.out(2)', stagger: 0.12, immediateRender: false }, t + 1.0);
    ctx.valu.set(t + 0.5, { brow: -1 }, 0.5);
    t = ctx.stop(t + 2.4);
    // clic 5: se derrumba
    setS(ctx, 'pyramid', t, { l_l1: 0, l_l2: 0, l_l3: 0, l_l4: 0 }, 0.3);
    setS(ctx, 'pyramid', t + 0.2, { fall: 1 }, 2.2, 'power2.in');
    cam(ctx, 'pyramid', t, { dist: 22, el: 20 }, 2.4);
    ctx.sfx(t + 0.9, 'crash');
    ctx.dim(ns, t + 0.3, 0.35);
    ctx.show(fall, t + 1.6, { y: 20 });
    ctx.valu.act(t + 0.9, 'shake', 1.2);
    return ctx.stop(t + 3.0);
  },
};

const s20 = {
  build(ctx, t) {
    const { M, gsap } = ctx;
    const el = ctx.scene('s20', 'light');
    const posts = [
      { u: '@coach_ejemplo', n: 'Instagram', c: '#E0457E', txt: 'esto es increíble. Acabo de invertir $300 en Bitcoin y recibí <mark>una ganancia de $10,000</mark> en mi cuenta. Estoy tan feliz. Si están interesados, envíen un mensaje al entrenador.' },
      { u: '@fortuna_express', n: 'Historia', c: '#F2A93B', txt: 'Wow, gran saludo. No puedo creer que la minería de Bitcoin sea real. Invertí $200 y <mark>obtuve $2,000 en 3 horas</mark>. Dios los bendiga.' },
      { u: '@CryptoMaestro', n: 'Comentario', c: '#1A84C4', txt: '¡Gané $5,000 USD <mark>en solo 2 semanas</mark> gracias al asesor! <mark>No necesitas experiencia</mark>, él hace todo por ti. <mark>Escríbele por WhatsApp</mark> y multiplica tu dinero <mark>sin riesgo</mark>. <mark>100% garantizado</mark>.' },
    ];
    const flags = ['Ganancias enormes en muy poco tiempo', '«Sin riesgo»', '«100% garantizado»', '«No necesitas experiencia»', '«Escríbele por WhatsApp»'];
    el.innerHTML = pillHTML('También se ve así', { cls: 'crimson', style: 'left:96px;top:48px' }) + `
      <p class="body abs sub" style="left:720px;top:66px;width:1100px">Comentarios en Instagram, X, YouTube, Facebook… <span class="small">(nombres inventados; el patrón es real)</span></p>
      ${posts.map((p, i) => `<div class="post" style="left:${96 + i * 584}px;top:${190 + (i % 2) * 40}px"><div class="hd"><i style="background:${p.c}"></i><div>${p.u}<small>hace 2 h</small></div><span class="net">${p.n}</span></div>${p.txt}</div>`).join('')}
      <div class="abs flags" style="left:96px;top:640px;width:1500px;display:flex;flex-wrap:wrap;gap:14px">${flags.map((f) => `<span class="flag" style="position:relative">${icon('alert', 22)} ${f}</span>`).join('')}</div>
      <div class="rule-card" style="left:96px;top:790px"><b>Regla de oro de VALU</b><p>Ninguna casa de bolsa o banco regulado opera así. Si te prometen ganancia garantizada, es estafa.</p></div>`;
    ctx.valu.unsay(t);
    ctx.palette(t, PAL.paper, 1.4);
    ctx.themeAt(t + 0.4, 'light');
    ctx.enter(el, t, 0.5);
    useSets(ctx, t, [], 0.8);
    let tt = showPill(ctx, el, t + 0.4);
    ctx.show(el.querySelector('.sub'), t + 0.9, { y: 10 });
    const ps = [...el.querySelectorAll('.post')], marks = [...el.querySelectorAll('mark')], fl = [...el.querySelectorAll('.flag')], rule = el.querySelector('.rule-card');
    ctx.show(ps, t + 0.8, { y: 50, r: -2, st: 0.18 });
    gsap.set([...fl, rule], { autoAlpha: 0 });
    ctx.valu.to(t + 0.2, { x: 1720, y: 1010, h: 320, yaw: -25, brow: 0 }, 1.3);
    ctx.valu.set(t + 1.6, { think: 1 }, 0.5);
    t = ctx.stop(Math.max(tt, t + 2.4));
    // clic 1: señales rojas
    M.fromTo(marks, { backgroundColor: 'rgba(224,69,126,0)', boxShadow: 'inset 0 -3px 0 rgba(224,69,126,0)' }, { backgroundColor: 'rgba(224,69,126,.2)', boxShadow: 'inset 0 -3px 0 rgba(224,69,126,1)', duration: 0.5, stagger: 0.12, immediateRender: false }, t + 0.1);
    ctx.show(fl, t + 0.5, { y: 14, s: 0.9, st: 0.12 });
    ctx.valu.set(t, { think: 0, brow: 1 }, 0.4);
    ctx.sfx(t + 0.3, 'alarm');
    t = ctx.stop(t + 2.0);
    // clic 2: regla de oro
    ctx.show(rule, t + 0.2, { y: 30 });
    ctx.valu.act(t + 0.3, 'shake', 1.0);
    ctx.valu.set(t + 1.3, { brow: 0 }, 0.4);
    ctx.valu.set(t + 1.4, { point: 1, pointAng: 185 }, 0.5);
    ctx.sfx(t + 0.2, 'chime');
    return ctx.stop(t + 2.4);
  },
};

export default { s15, s16, s17, s18, s19, s20 };
