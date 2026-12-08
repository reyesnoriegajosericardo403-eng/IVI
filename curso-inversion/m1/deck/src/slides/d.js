// Bloque D: Apertura de cuenta en GBM y cierre (s21–s24).
import { ml, icon } from '../ui.js';
import { STUDY, REFERENCES } from '../content.js';
import { PAL, divider, useSets, proj, cam, setS, titleHTML, showTitle, pillHTML, showPill, fichaHTML } from './common.js';

const terms = (id) => (STUDY[id] && (STUDY[id].terms || STUDY[id].qa)) || [];

const s21 = {
  build(ctx, t) {
    const d = divider(ctx, t, { id: 's21', n: 4, title: 'Apertura de cuenta\nde GBM', fs: 88, pal: 'gbm', sub: 'Manos a la obra: tu cuenta, paso a paso' });
    ctx.valu.set(t, { point: 0, brow: 0, think: 0 }, 0.3);
    ctx.valu.to(t + 0.2, { x: 1720, y: 1010, h: 300, yaw: -25 }, 1.4);
    ctx.valu.act(t + 2.2, 'nod', 0.8);
    return ctx.stop(d.t + 0.3);
  },
};

const s22 = {
  build(ctx, t) {
    const { M, gsap } = ctx;
    const el = ctx.scene('s22', 'gbm');
    const cols = [
      ['01', 'Descarga la app', `<p>Descarga la app de GBM en tu tienda de aplicaciones.</p><p>O, si prefieres, abre en tu navegador la página de GBM.</p>`],
      ['02', 'Selecciona «Abrir tu cuenta»', `<ul><li>Accede con un correo electrónico y confírmalo.</li><li>Elige una contraseña segura.</li></ul>`],
      ['03', 'Completa los 3 campos', `<ul><li><b>1 · Datos personales</b>Nombre, sexo, número, CURP, fecha de nacimiento y RFC.</li><li><b>2 · Domicilio</b>Datos de tu domicilio.</li><li><b>3 · Confirmación</b>Se genera tu contrato y confirmas términos y condiciones.</li></ul>`],
    ];
    el.innerHTML = pillHTML('Abre tu cuenta de GBM', { cls: 'coal', style: 'left:760px;top:56px' }) + `
      <span class="chip abs online" style="left:1450px;top:74px">${icon('check', 22)} 100% en línea · 3 pasos</span>
      ${cols.map(([n, h, b], i) => `<div class="stepc" style="left:${760 + i * 380}px;top:200px"><div class="nn">${n}</div><h4>${h}</h4>${b}</div>`).join('')}
      <span class="chip abs ine" style="left:1520px;top:960px;background:#1E9FB0;color:#fff;border-color:transparent">${icon('id', 22)} Ten a la mano tu INE</span>
      ${fichaHTML('s22', 'Para repasar', terms('s22'))}`;
    ctx.valu.unsay(t);
    ctx.palette(t, PAL.gbm, 1.0);
    ctx.themeAt(t, 'dark');
    ctx.enter(el, t, 0.5);
    useSets(ctx, t + 0.1, ['phone'], 0.8);
    setS(ctx, 'phone', t, { phone: 0, screen: 0, tap: 0 }, 0.01);
    cam(ctx, 'phone', t, { az: -16, el: 6, dist: 20, ty: 0.1, shift: -560 }, 0.01);
    setS(ctx, 'phone', t + 0.4, { phone: 1 }, 1.2, 'out');
    let tt = showPill(ctx, el, t + 0.3);
    const cs = [...el.querySelectorAll('.stepc')];
    gsap.set([...cs, el.querySelector('.ine')], { autoAlpha: 0 });
    ctx.show(el.querySelector('.online'), t + 1.0, { y: 12 });
    ctx.valu.to(t + 0.2, { x: 660, y: 1010, h: 220, yaw: -30 }, 1.4);
    ctx.sfx(t + 0.5, 'whoosh');
    t = ctx.stop(Math.max(tt, t + 2.4));
    const step = (i, tt) => {
      ctx.show(cs[i], tt + 0.1, { y: 40 });
      M.to(cs[i], { backgroundColor: 'rgba(255,255,255,.1)', borderColor: 'rgba(255,255,255,.32)', duration: 0.4 }, tt + 0.1);
      if (i > 0) M.to(cs[i - 1], { opacity: 0.6, backgroundColor: 'rgba(255,255,255,.04)', borderColor: 'rgba(255,255,255,.12)', duration: 0.4 }, tt);
      if (i > 0) setS(ctx, 'phone', tt + 0.2, { screen: i }, 0.7, 'inout');
      M.fromTo(ctx.sets.phone.S, { tap: 0 }, { tap: 1, duration: 0.7, ease: 'none', immediateRender: false }, tt + (i > 0 ? 1.0 : 0.6));
      ctx.valu.set(tt + 0.3, { point: 1, pointAng: i === 0 ? 150 : 40 }, 0.5);
      ctx.sfx(tt + 0.3, 'tick');
    };
    step(0, t); t = ctx.stop(t + 1.8);
    step(1, t); t = ctx.stop(t + 2.0);
    step(2, t);
    ctx.show(el.querySelector('.ine'), t + 1.2, { y: 14 });
    ctx.valu.act(t + 1.4, 'nod', 0.8);
    return ctx.stop(t + 2.4);
  },
};

const s23 = {
  build(ctx, t) {
    const el = ctx.scene('s23', 'light');
    const names = ['Conceptos clave', 'Todas las herramientas', 'Diferentes tipos de activos financieros'];
    const CAM = { az: 0, el: 12, dist: 16, ty: 1.6, tx: 0, shift: 0 };
    const xs = [-4.2, 0, 4.2].map((x) => proj(ctx.sets.props, [x, 0, 1.3], CAM));
    el.innerHTML = titleHTML('¿Qué veremos la siguiente clase?', { kick: 'Clase 2' }) +
      names.map((n, i) => `<div class="nxt" style="left:${Math.round(xs[i].x - 220)}px;top:${Math.round(xs[i].y + 40)}px">${ml(n.length > 24 ? ['Diferentes tipos de', 'activos financieros'] : n)}</div>`).join('');
    ctx.valu.set(t, { point: 0 }, 0.3);
    ctx.palette(t, PAL.paper, 1.2);
    ctx.themeAt(t + 0.3, 'light');
    ctx.enter(el, t, 0.5);
    useSets(ctx, t + 0.1, ['props'], 0.8);
    setS(ctx, 'props', t, { badge: 0, shield: 0, coin: 0, stairs: 0, chest: 0, pie: 0, dotsOn: 0, trio: 0, t1: 0, t2: 0, t3: 0 }, 0.01);
    cam(ctx, 'props', t, CAM, 0.01);
    setS(ctx, 'props', t + 0.5, { trio: 1 }, 1.4, 'inout');
    let tt = showTitle(ctx, el, t + 0.3);
    ctx.valu.to(t + 0.2, { x: 1800, y: 1010, h: 230, yaw: -25 }, 1.2);
    ctx.valu.act(t + 1.4, 'wave', 1.2);
    t = ctx.stop(Math.max(tt, t + 2.2));
    const nx = [...el.querySelectorAll('.nxt')];
    ['t1', 't2', 't3'].forEach((k, i) => {
      setS(ctx, 'props', t + 0.1, { [k]: 1 }, 0.9);
      ctx.reveal(nx[i], t + 0.3);
      ctx.sfx(t + 0.1, 'pop');
      t = ctx.stop(t + 1.6);
    });
    return t;
  },
};

const s24 = {
  build(ctx, t) {
    const { M, gsap } = ctx;
    const el = ctx.scene('s24', 'light');
    el.innerHTML = titleHTML('Referencias', { size: 'h3' }) + `<ul class="refs" style="left:96px;top:230px;width:1728px">${REFERENCES.map((r) => `<li>${r}</li>`).join('')}</ul>
      <div class="fin t-display" style="left:0;right:0;top:200px;text-align:center;color:#fff">${ml('Fin')}</div>
      <p class="abs fin-sub h3 t-display" style="left:0;right:0;top:450px;text-align:center;color:rgba(255,255,255,.86)">${ml('de la primera clase')}</p>
      <div class="abs fin-brand" style="left:0;right:0;top:560px;text-align:center"><span class="chip" style="font-size:26px"><span>In<b style="color:var(--teal)">V</b>alue · Inversión en bolsa · Módulo 1</span></span></div>`;
    ctx.enter(el, t, 0.5);
    useSets(ctx, t, [], 0.8);
    let tt = showTitle(ctx, el, t + 0.3);
    const refs = [...el.querySelectorAll('.refs li')], fin = el.querySelector('.fin'), sub = el.querySelector('.fin-sub'), br = el.querySelector('.fin-brand');
    ctx.show(refs, t + 0.6, { y: 14, st: 0.035 });
    gsap.set([br], { autoAlpha: 0 });
    ctx.valu.to(t + 0.1, { x: 1900, y: 1500, h: 230 }, 1.0);
    t = ctx.stop(Math.max(tt, t + 2.0));
    // clic 1: Fin
    ctx.hide([el.querySelector('.title-bar'), el.querySelector('.refs')], t, 0.4);
    ctx.palette(t + 0.2, PAL.navy, 1.4);
    ctx.themeAt(t + 0.4, 'dark');
    ctx.reveal(fin, t + 0.6, { d: 1.2 });
    ctx.reveal(sub, t + 1.0);
    ctx.show(br, t + 1.4, { y: 14 });
    ctx.valu.set(t, { x: 960, y: 1300, h: 380, yaw: 0, point: 0, tie: 0, lupa: 0, chef: 0, captain: 0 }, 0.01);
    M.to(ctx.V, { y: 1030, duration: 0.9, ease: 'back.out(1.6)' }, t + 0.8);
    ctx.valuCur.y = 1030;
    ctx.valu.act(t + 1.6, 'wave', 1.8);
    ctx.valu.say(t + 1.8, '¡Nos vemos en la siguiente clase!', { side: 'right', dy: 40, w: 360 });
    ctx.valu.act(t + 3.4, 'spin', 1.2);
    ctx.sfx(t + 1.0, 'chime');
    return ctx.stop(t + 4.6);
  },
};

export default { s21, s22, s23, s24 };
