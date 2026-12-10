// Bloque A: portada, mapa de la clase, capítulo 1 y los 10 conceptos.
import { ml, icon } from '../ui.js';
import { PAL, TABS, TAB, tabX, tabsHTML, divider, useSets, proj, cam, setS, titleHTML, showTitle, valuAt } from './common.js';

const s01 = {
  build(ctx, t) {
    const { M } = ctx;
    const el = ctx.scene('s01', 'cover');
    el.innerHTML = `<div class="scrim"></div><div class="brand">In<i>V</i>alue</div>
      <h1 class="t-display">${ml(['Plataforma', 'y conceptos', 'clave'])}</h1><div class="sub">${ml('Segunda clase')}</div>
      <div class="mod"><span class="chip">${icon('flag', 22)} Módulo 2 · Inversión en bolsa</span></div>`;
    ctx.palette(t, PAL.night, 0.1);
    ctx.themeAt(t, 'dark');
    ctx.enter(el, t, 0.01);
    const st = ctx.sets.studio;
    const CAM0 = { az: -34, el: 9, dist: 5.2, tx: -2.3, ty: 1.2, tz: 1.5, shift: 0, fov: 30 };
    const CAM1 = { az: -16, el: 11, dist: 14.5, tx: 0.4, ty: 1.9, tz: 0.2, shift: 360, fov: 30 };
    cam(ctx, 'studio', t, CAM0, 0.01);
    useSets(ctx, t, ['studio'], 0.6);
    // dolly: de la pantalla de la laptop al cuarto completo
    cam(ctx, 'studio', t + 0.2, CAM1, 3.2, 'inout');
    const scr = el.querySelector('.scrim'), brand = el.querySelector('.brand');
    M.fromTo(scr, { opacity: 0 }, { opacity: 1, duration: 1.6, ease: 'inout', immediateRender: false }, t + 1.2);
    ctx.show(brand, t + 1.6, { y: -30 });
    let tt = ctx.reveal(el.querySelector('h1'), t + 1.9, { d: 1.2 });
    ctx.reveal(el.querySelector('.sub'), t + 2.5);
    ctx.show(el.querySelector('.mod'), t + 2.8, { y: 16 });
    // VALU ya está en su puf, con audífonos y sudadera
    const seat = valuAt(st, st.spots.seat, 3.3, CAM1);
    ctx.valu.set(t, { x: seat.x, y: seat.y, h: seat.h, yaw: -14, on: 0, phones: 1, hoodie: 1, sit: 1, follow: 0, lookX: -0.7, lookY: -0.3 }, 0.01);
    ctx.valu.set(t + 2.6, { on: 1 }, 0.9, 'back.out(1.4)');
    ctx.valu.act(t + 3.2, 'nod', 1.2);
    ctx.sfx(t + 2.6, 'pop');
    t = ctx.stop(Math.max(tt, t + 4.0));
    // clic 1: VALU se quita los audífonos, voltea y saluda
    ctx.valu.set(t + 0.1, { phones: 0, lookX: 0, lookY: 0, follow: 1, yaw: -22 }, 0.6);
    ctx.valu.act(t + 0.4, 'hop', 0.7);
    ctx.valu.act(t + 1.0, 'wave', 1.8);
    setS(ctx, 'studio', t + 0.6, { l_books: 1 }, 0.6);
    ctx.valu.say(t + 1.1, '¡Hola de nuevo! Hoy armamos tu <em>caja de herramientas</em>.', { side: 'right', dy: 30, w: 400 });
    ctx.sfx(t + 0.2, 'boing');
    return ctx.stop(t + 3.2);
  },
};

const s02 = {
  build(ctx, t) {
    const { M, gsap } = ctx;
    const el = ctx.scene('s02', 'light agenda');
    el.innerHTML = tabsHTML(-1) + `<div class="abs" style="left:96px;bottom:84px;width:900px"><p class="lead">${ml('Hoy recorremos tres paradas.')}</p></div>`;
    const tabs = [...el.querySelectorAll('.tab')];
    ctx.valu.unsay(t);
    ctx.curtain(t, '#ffffff', 0.4, 0.15, 0.7);
    ctx.palette(t + 0.3, PAL.paper, 0.6);
    ctx.themeAt(t + 0.4, 'light');
    useSets(ctx, t + 0.4, [], 0.3);
    ctx.enter(el, t + 0.4, 0.3);
    gsap.set(tabs, { height: TAB.short });
    M.fromTo(tabs, { y: -360 }, { y: 0, duration: 0.9, ease: 'out', stagger: (i) => 0.1 * i, immediateRender: false }, t + 0.9);
    ctx.reveal(el.querySelector('.lead'), t + 1.4);
    ctx.valu.set(t + 0.4, { x: 1760, y: 1020, h: 380, yaw: -20, sit: 0, hoodie: 1, phones: 0, follow: 1 }, 0.01);
    let tt = t + 2.2;
    const LABEL_Y = 520;
    for (let i = 0; i < 3; i++) {
      const tab = tabs[i];
      if (i > 0) { M.to(tabs[i - 1], { height: TAB.short, duration: 0.8, ease: 'inout' }, tt); M.to(tabs[i - 1].querySelectorAll('.ln'), { yPercent: 110, duration: 0.4, ease: 'inout' }, tt); }
      M.to(tab, { height: TAB.long, duration: 0.95, ease: 'inout' }, tt + 0.1);
      ctx.reveal(tab.querySelector('.tl'), tt + 0.55);
      ctx.sfx(tt + 0.1, 'tick');
      const ang = (Math.atan2(-(LABEL_Y - (1020 - 0.5 * 380)), tabX(i) + TAB.w / 2 - 1760) * 180) / Math.PI;
      ctx.valu.set(tt + 0.3, { point: 1, pointAng: ang }, 0.6);
      if (i === 0) ctx.valu.act(tt + 0.6, 'hop', 0.6);
      tt = ctx.stop(tt + 2.0) + 0.1;
    }
    ctx.valu.set(tt, { point: 0 }, 0.4);
    return tt - 0.1;
  },
};

const s03 = {
  build(ctx, t) {
    const d = divider(ctx, t, { id: 's03', n: 1, title: 'Conceptos\nclave', pal: 'navy', sub: 'El vocabulario de todo inversionista', emblem: 'bulb' });
    ctx.valu.set(t, { point: 0, hoodie: 0 }, 0.3);
    ctx.valu.to(t + 0.2, { x: 1760, y: 1010, h: 260, yaw: -25 }, 1.4);
    ctx.valu.set(t + 2.4, { lookX: -0.6, lookY: 0.4, follow: 0 }, 0.6);
    ctx.valu.act(t + 3.0, 'nod', 0.8);
    return ctx.stop(d.t + 0.3);
  },
};

export const CONCEPTS = [
  ['chart', 'Trading / Inversión'], ['hourglass', 'Ingresos pasivos / activos'], ['rails', 'Renta fija vs. variable'], ['user', 'Perfil de inversionista'], ['basket', 'Mercado y portafolio'],
  ['percent', 'Rendimiento'], ['drop', 'Liquidez / Solvencia'], ['tag', 'Precio / Valor'], ['lever', 'Apalancamiento'], ['zigzag', 'Riesgo o volatilidad'],
];

const s04 = {
  build(ctx, t) {
    const { M } = ctx;
    const el = ctx.scene('s04', '');
    el.innerHTML = titleHTML('10 conceptos clave para empezar', { kick: 'Tu vocabulario de inversionista' }) +
      `<div class="cgrid">${CONCEPTS.map(([ic, n], i) => `<div class="ctile glass-dark" data-i="${i}"><span class="cn">${i + 1}</span><span class="ci">${icon(ic, 56, 1.5)}</span><span class="ct">${n}</span></div>`).join('')}</div>`;
    ctx.valu.set(t, { lookX: 0, lookY: 0, follow: 1 }, 0.4);
    ctx.enter(el, t, 0.5);
    // el foco viaja a la esquina
    cam(ctx, 'emblem', t, { dist: 30, shift: 800, ty: -2.6 }, 1.6, 'inout');
    let tt = showTitle(ctx, el, t + 0.3);
    ctx.valu.to(t + 0.2, { x: 1810, y: 1040, h: 210, yaw: -20 }, 1.2);
    t = ctx.stop(Math.max(tt, t + 2.0));
    const tiles = [...el.querySelectorAll('.ctile')];
    ctx.show(tiles.slice(0, 5), t + 0.1, { y: 50, st: 0.13, s: 0.94 });
    ctx.sfx(t + 0.1, 'whoosh');
    ctx.valu.set(t + 0.3, { point: 1, pointAng: 160 }, 0.5);
    t = ctx.stop(t + 1.9);
    ctx.show(tiles.slice(5), t + 0.1, { y: 50, st: 0.13, s: 0.94 });
    ctx.sfx(t + 0.1, 'whoosh');
    ctx.valu.set(t + 0.1, { point: 0 }, 0.3);
    ctx.valu.act(t + 1.0, 'cheer', 1.2);
    ctx.valu.say(t + 1.2, '¡Vamos <em>uno por uno</em>!', { side: 'left', dy: 20, w: 300 });
    return ctx.stop(t + 2.6);
  },
};

export default { s01, s02, s03, s04 };
