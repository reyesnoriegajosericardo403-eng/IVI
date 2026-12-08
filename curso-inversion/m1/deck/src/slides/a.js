// Bloque A: portada, mapa de la clase, Introducción (curso y participaciones).
import { ml, icon, valuMark } from '../ui.js';
import { PAL, THEME, TABS, TAB, tabX, tabsHTML, divider, useSets, proj, cam, setS, titleHTML, showTitle } from './common.js';

const s01 = {
  build(ctx, t) {
    const { M, gsap } = ctx;
    const el = ctx.scene('s01', 'cover');
    el.innerHTML = `<div class="wedge"></div><div class="brand">In <i>V</i>alue</div>
      <h1 class="t-display">${ml(['Inversión en', 'bolsa'])}</h1><div class="sub">${ml('Primera clase')}</div>
      <div class="mod"><span class="chip">${icon('flag', 22)} Módulo 1 · Introducción al mercado de valores</span></div>`;
    ctx.palette(t, PAL.navy, 0.1);
    ctx.themeAt(t, 'dark');
    ctx.enter(el, t, 0.01);
    const wedge = el.querySelector('.wedge'), brand = el.querySelector('.brand');
    M.fromTo(wedge, { clipPath: 'polygon(1920px 0, 1920px 0, 1920px 1080px, 1920px 1080px)' }, { clipPath: 'polygon(1210px 0, 1920px 0, 1920px 1080px, 1450px 1080px)', duration: 1.4, ease: 'inout', immediateRender: false }, t + 0.1);
    ctx.show(brand, t + 0.3, { y: -30 });
    let tt = ctx.reveal(el.querySelector('h1'), t + 0.6, { d: 1.2 });
    ctx.reveal(el.querySelector('.sub'), t + 1.1);
    ctx.show(el.querySelector('.mod'), t + 1.5, { y: 16 });
    // VALU cae del cielo y aterriza
    ctx.valu.set(t, { x: 1600, y: -200, h: 720, yaw: -12, on: 1, follow: 1 }, 0.01);
    M.to(ctx.V, { y: 1000, duration: 0.9, ease: 'bounce.out' }, t + 0.9);
    ctx.valuCur.y = 1000;
    ctx.valu.act(t + 1.75, 'nod', 0.8);
    ctx.sfx(t + 1.3, 'thump');
    t = ctx.stop(Math.max(tt, t + 2.8));
    // clic 1: saludo
    ctx.valu.act(t + 0.1, 'wave', 1.8);
    ctx.valu.say(t + 0.3, '¡Hola! Soy <em>VALU</em>. Te acompaño en todo el curso.', { side: 'left', dy: 320 });
    ctx.valu.act(t + 2.0, 'spin', 1.2);
    return ctx.stop(t + 3.3);
  },
};

const s02 = {
  build(ctx, t) {
    const { M, gsap } = ctx;
    const el = ctx.scene('s02', 'light agenda');
    el.innerHTML = tabsHTML(-1) + `<div class="abs" style="left:96px;bottom:84px;width:900px"><p class="lead">${ml('Hoy recorremos cuatro paradas.')}</p></div>`;
    const tabs = [...el.querySelectorAll('.tab')];
    ctx.valu.unsay(t);
    ctx.palette(t, PAL.paper, 1.2);
    ctx.themeAt(t + 0.4, 'light');
    // relevo: la cuña blanca de la portada crece y se vuelve el fondo
    const prevWedge = document.querySelector('#sc-s01 .wedge');
    M.to(prevWedge, { clipPath: 'polygon(0px 0, 1920px 0, 1920px 1080px, 0px 1080px)', duration: 0.9, ease: 'inout' }, t);
    ctx.enter(el, t + 0.5, 0.5);
    gsap.set(tabs, { height: TAB.short });
    M.fromTo(tabs, { y: -360 }, { y: 0, duration: 0.9, ease: 'out', stagger: (i) => 0.09 * i, immediateRender: false }, t + 0.9);
    ctx.reveal(el.querySelector('.lead'), t + 1.4);
    ctx.valu.to(t + 0.4, { x: 1380, y: 1020, h: 400, yaw: -20 }, 1.4);
    const LABEL_Y = 520;
    const angTo = (i, vx) => (Math.atan2(-(LABEL_Y - (1020 - 0.5 * 400)), tabX(i) + TAB.w / 2 - vx) * 180) / Math.PI;
    let tt = t + 2.2;
    for (let i = 0; i < 4; i++) {
      const tab = tabs[i];
      if (i > 0) { M.to(tabs[i - 1], { height: TAB.short, duration: 0.8, ease: 'inout' }, tt); M.to(tabs[i - 1].querySelectorAll('.ln'), { yPercent: 110, duration: 0.4, ease: 'inout' }, tt); }
      M.to(tab, { height: TAB.long, duration: 0.95, ease: 'inout' }, tt + 0.1);
      ctx.reveal(tab.querySelector('.tl'), tt + 0.55);
      ctx.sfx(tt + 0.1, 'tick');
      // VALU se mueve para no tapar y señala la pestaña activa
      const vx = i <= 1 ? 1380 : 560;
      if (i === 2) { ctx.hide(el.querySelector('.lead'), tt, 0.4); ctx.valu.set(tt, { point: 0 }, 0.3); ctx.valu.to(tt + 0.2, { x: vx, yaw: 20 }, 1.3); }
      ctx.valu.set(tt + (i === 2 ? 1.4 : 0.3), { point: 1, pointAng: angTo(i, vx) }, 0.6);
      if (i === 0) ctx.valu.act(tt + 0.6, 'hop', 0.6);
      tt = ctx.stop(tt + 2.0) + 0.1;
    }
    ctx.valu.set(tt, { point: 0 }, 0.4);
    return tt - 0.1;
  },
};

const s03 = {
  build(ctx, t) {
    const d = divider(ctx, t, { id: 's03', n: 1, title: 'Introducción', pal: 'navy', sub: 'De qué trata el curso y cómo participar' });
    ctx.valu.to(t + 0.2, { x: 1650, y: 1010, h: 300, yaw: -25 }, 1.4);
    ctx.valu.act(t + 2.2, 'nod', 0.8);
    return ctx.stop(d.t + 0.3);
  },
};


const MODS = ['Introducción al mercado de valores', 'Plataforma y conceptos fundamentales', 'Instrumentos de inversión', 'Finanzas para inversores', 'Análisis de inversiones', 'Portafolio de inversión', 'Uso de IA para invertir'];
const MCOL = ['#1E9FB0', '#1A84C4', '#1B6CB8', '#1B5DB0', '#174C9A', '#133F8A', '#0F2F6E'];

const s04 = {
  build(ctx, t) {
    const { M } = ctx;
    const el = ctx.scene('s04', 'light');
    el.innerHTML = titleHTML(['¿Qué vamos a aprender', 'a lo largo del curso?'], { kick: 'Pregunta clave' }) +
      `<div class="mods" style="left:96px;top:356px;width:720px">${MODS.map((m, i) => `<div class="m" data-i="${i}"><i style="background:${MCOL[i]}">M${i + 1}</i><span>${m}</span></div>`).join('')}</div>`;
    ctx.palette(t, PAL.paper, 1.2);
    ctx.themeAt(t + 0.3, 'light');
    ctx.enter(el, t, 0.5);
    const CAM = { az: -24, el: 17, dist: 21, ty: 1.5, tx: 0, shift: 480, fov: 30 };
    cam(ctx, 'props', t, CAM, 0.01);
    useSets(ctx, t + 0.2, ['props'], 0.6);
    let tt = showTitle(ctx, el, t + 0.4);
    ctx.valu.to(t + 0.2, { x: 850, y: 1010, h: 290, yaw: 10 }, 1.4);
    ctx.valu.set(t + 1.4, { think: 1 }, 0.6);
    t = ctx.stop(Math.max(tt, t + 2.2));
    // clic 1: escalera de siete módulos
    const rows = [...el.querySelectorAll('.mods .m')];
    setS(ctx, 'props', t + 0.1, { stairs: 1 }, 2.2, 'inout');
    ctx.show(rows, t + 0.2, { x: -30, y: 0, st: 0.12 });
    setS(ctx, 'props', t + 2.0, { l_m7: 1 }, 0.6);
    ctx.valu.set(t + 0.1, { think: 0 }, 0.4);
    ctx.valu.set(t + 0.8, { point: 1, pointAng: 30, yaw: 25 }, 0.6);
    ctx.sfx(t + 0.3, 'whoosh');
    t = ctx.stop(t + 2.9);
    // clic 2: hoy estamos en M1 — VALU salta al primer escalón
    const m1 = proj(ctx.sets.props, [-4.5, 0.5, 0], CAM);
    setS(ctx, 'props', t + 0.1, { stairHi: 0 }, 0.01);
    M.to(rows.slice(1), { opacity: 0.38, duration: 0.6, ease: 'inout' }, t + 0.1);
    M.to(rows[0], { scale: 1.08, transformOrigin: '0% 50%', duration: 0.6, ease: 'out' }, t + 0.1);
    rows[0].classList.add('now');
    ctx.valu.set(t, { point: 0 }, 0.3);
    ctx.valu.to(t + 0.2, { x: m1.x, y: m1.y + 4, h: 190, yaw: -15 }, 0.95, 'power2.inOut');
    ctx.valu.act(t + 0.2, 'hop', 0.95);
    ctx.sfx(t + 1.05, 'boing');
    ctx.valu.act(t + 1.3, 'cheer', 1.2);
    ctx.valu.say(t + 1.5, '¡Hoy empezamos <em>aquí</em>!', { side: 'top', w: 330 });
    return ctx.stop(t + 2.6);
  },
};

const s05 = {
  build(ctx, t) {
    const { M } = ctx;
    const el = ctx.scene('s05', 'light');
    const cls = ['2ª clase', '3ª clase', '4ª clase', '5ª clase', '6ª clase'];
    const hs = [[3, 5, 4], [5, 7, 6], [4, 8, 6], [6, 9, 7], [7, 10, 9]];
    el.innerHTML = titleHTML('Participaciones por dinero', { kick: 'Dinámica del curso' }) +
      `<p class="lead abs" style="left:96px;top:296px;width:700px">${ml(['Participas en clase y ganas dinero:', '«VALU por pesos».'])}</p>
      <div class="chip solid abs c-start" style="left:96px;top:470px">${icon('flag', 22)} Comienzan en la 2ª clase</div>
      ${cls.map((c, i) => `<div class="coins-col" style="left:${96 + i * 314}px;top:560px"><div class="cn">${c}</div><div class="amt">$10 a $30</div>
        <div class="stk">${hs[i].map((h) => `<i style="height:${h * 10}%"></i>`).join('')}</div><div class="ed" contenteditable="true" spellcheck="false">[Agregar notas]</div></div>`).join('')}
      <div class="neg" style="left:820px;top:292px"><h4>${icon('alert', 26)} También hay participaciones negativas</h4><p>Si la respuesta no aporta o rompe las reglas, se resta. Como en la bolsa: hay ganancias… y pérdidas.</p></div>`;
    ctx.valu.unsay(t);
    ctx.enter(el, t, 0.5);
    const CAM = { az: 0, el: 8, dist: 19, ty: 0.5, tx: 0, shift: 640 };
    setS(ctx, 'props', t, { l_m7: 0, stairHi: -1 }, 0.3);
    setS(ctx, 'props', t + 0.1, { stairs: 0 }, 0.9, 'inout');
    cam(ctx, 'props', t + 0.2, CAM, 1.4);
    setS(ctx, 'props', t + 0.9, { coin: 1 }, 1.0);
    ctx.sfx(t + 0.9, 'clink');
    let tt = showTitle(ctx, el, t + 0.4);
    ctx.reveal(el.querySelector('.lead'), t + 0.9);
    ctx.valu.to(t + 0.1, { x: 1790, y: 1010, h: 300, yaw: -20 }, 1.5);
    ctx.valu.act(t + 1.7, 'cheer', 1.2);
    t = ctx.stop(Math.max(tt, t + 2.6));
    // clic 1: empiezan en la segunda clase
    const cols = [...el.querySelectorAll('.coins-col')];
    ctx.show(el.querySelector('.c-start'), t + 0.1, { y: 14, s: 0.9 });
    ctx.gsap.set(cols.map((c) => c.querySelector('.amt')), { autoAlpha: 0 });
    ctx.gsap.set(cols.map((c) => c.querySelectorAll('.stk i')), { scaleY: 0, transformOrigin: '50% 100%' });
    ctx.show(cols, t + 0.3, { y: 60, st: 0.09 });
    ctx.valu.set(t + 0.4, { point: 1, pointAng: 165 }, 0.6);
    ctx.sfx(t + 0.3, 'whoosh');
    t = ctx.stop(t + 1.8);
    // clic 2: montos de 10 a 30 pesos
    ctx.valu.set(t, { point: 0 }, 0.3);
    cols.forEach((c, i) => {
      ctx.show(c.querySelector('.amt'), t + 0.15 + i * 0.08, { y: 10 });
      M.fromTo(c.querySelectorAll('.stk i'), { scaleY: 0 }, { scaleY: 1, duration: 0.8, ease: 'back.out(1.6)', stagger: 0.07, immediateRender: false }, t + 0.2 + i * 0.08);
    });
    ctx.sfx(t + 0.3, 'clink'); ctx.sfx(t + 0.6, 'clink');
    t = ctx.stop(t + 1.8);
    // clic 3: participaciones negativas — la moneda gira a −$
    setS(ctx, 'props', t + 0.1, { coinFlip: 1 }, 1.1, 'inout');
    ctx.show(el.querySelector('.neg'), t + 0.4, { y: 20, s: 0.96 });
    ctx.valu.act(t + 0.5, 'shake', 1.0);
    ctx.valu.set(t + 0.5, { brow: 1 }, 0.4);
    ctx.valu.set(t + 1.8, { brow: 0 }, 0.6);
    ctx.sfx(t + 0.2, 'thump');
    return ctx.stop(t + 2.2);
  },
};

export default { s01, s02, s03, s04, s05 };
