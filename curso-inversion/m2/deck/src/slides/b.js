// Bloque B: conceptos 1 a 4 (trading/inversión, ingresos, renta fija/variable, perfiles).
import { ml, icon } from '../ui.js';
import { PAL, useSets, cam, setS, titleHTML, showTitle, conceptKick, ccard, showCard, CORNER } from './common.js';

// Arranque común de una escena de concepto: fondo, título, set y VALU en su esquina.
function open(ctx, t, o) {
  const el = ctx.scene(o.id, (o.dark ? '' : 'light ') + 'cz');
  const top = PAL[o.pal][0], rgb = [1, 3, 5].map((i) => parseInt(top.slice(i, i + 2), 16)).join(',');
  el.innerHTML = `<div class="topscrim" style="background:linear-gradient(180deg,rgba(${rgb},.92) 0%,rgba(${rgb},.75) 45%,rgba(${rgb},0) 100%)"></div>` + titleHTML(o.title, { kick: o.kick }) + (o.html || '');
  ctx.valu.unsay(t);
  if (o.curtain) ctx.curtain(t, o.curtain, 0.35, 0.15, 0.7);
  ctx.palette(t + 0.2, PAL[o.pal], 1.0);
  ctx.themeAt(t + 0.3, o.dark ? 'dark' : 'light');
  if (o.camFrom) cam(ctx, o.sets[0], t, o.camFrom, 0.01);
  useSets(ctx, t + 0.3, o.sets, 0.8);
  ctx.enter(el, t + 0.3, 0.4);
  const v = { ...CORNER, ...(o.valu || {}) };
  ctx.valu.set(t, { on: 1, point: 0, think: 0, hold: 0, carry: 0, hoodie: 0, phones: 0, sit: 0, hardhat: 0, jacket: 0, shieldH: 0, coinH: 0, arrowH: 0, basket: 0, fill: 0, brow: 0, lupa: 0, lookX: 0, lookY: 0, follow: 1, ...(o.valuSet || {}) }, 0.3);
  ctx.valu.to(t + 0.2, { x: v.x, y: v.y, h: v.h, yaw: v.yaw ?? -20 }, 1.2);
  const tt = showTitle(ctx, el, t + 0.7);
  return { el, tt, q: (s) => el.querySelector(s), qa: (s) => [...el.querySelectorAll(s)] };
}

// ---------- s05 · Trading vs. Inversión ----------
const s05 = {
  build(ctx, t) {
    const D = ctx.sets.duel;
    const { el, tt, q } = open(ctx, t, {
      id: 's05', title: 'Trading vs. Inversión', kick: conceptKick(1), pal: 'trade', dark: true, sets: ['duel'], curtain: '#05080f',
      camFrom: { az: 0, el: 9, dist: 26, tx: 0, ty: 3.8, shift: 0, frenzy: 1, cal: 0, calm: 1, trade: 1, l_trade: 0, l_inv: 0 },
      html: ccard({ h: 'Trading', ic: 'zigzag', cc: '#D2463F', style: 'left:1150px;top:250px;width:680px', items: ['<b>Corto plazo:</b> menos de un año, a veces días', '<b>Análisis técnico:</b> se apoya en gráficas', '<b>Alta frecuencia</b> de operaciones', 'Busca activos <b>volátiles</b> para aprovechar subidas y bajadas'] }) +
        ccard({ dark: true, h: 'Inversión', ic: 'chart', cc: '#2E8B57', style: 'left:96px;top:250px;width:680px', items: ['<b>Largo plazo:</b> más de un año', '<b>Análisis fundamental</b> y macroeconómico', '<b>Baja frecuencia:</b> compras y mantienes', 'Activos de <b>alta calidad</b> que crecen durante años'] }) +
        ccard({ dark: true, h: '¿Por qué importa?', ic: 'percent', cc: '#1A84C4', style: 'left:96px;top:700px;width:1100px', p: 'Cada operación cuesta: <b>comisiones</b> y <b>diferencia de compra-venta</b>. Operar mucho erosiona el rendimiento; mantener con baja rotación evita esos costos y aprovecha el <b>interés compuesto</b>.', src: 'Fuente: Vanguard, investigación sobre costos y comportamiento del inversionista.' }),
    });
    const [cT, cI, cW] = [...el.querySelectorAll('.card')];
    cam(ctx, 'duel', t + 0.3, { az: 0, el: 10, dist: 23, ty: 3.4 }, 3.0, 'inout');
    setS(ctx, 'duel', t + 1.8, { l_trade: 1, l_inv: 1 }, 0.6);
    ctx.sfx(t + 0.6, 'whoosh');
    t = ctx.stop(Math.max(tt, t + 3.0));
    // clic 1: el cuarto de trading
    setS(ctx, 'duel', t, { l_trade: 0, l_inv: 0 }, 0.3);
    cam(ctx, 'duel', t, { az: -16, el: 8, dist: 12.5, tx: -4.6, ty: 2.8, shift: -400 }, 1.6, 'inout');
    showCard(ctx, cT, t + 1.0);
    ctx.valu.set(t + 0.3, { lookX: -0.8, lookY: 0.1, follow: 0, brow: 0.6 }, 0.5);
    ctx.valu.act(t + 1.2, 'shake', 1.0);
    ctx.sfx(t + 0.2, 'whoosh');
    t = ctx.stop(t + 3.2);
    // clic 2: la mesa de la inversión; el calendario avanza
    ctx.hide(cT, t, 0.4);
    cam(ctx, 'duel', t, { az: 16, el: 8, dist: 12.5, tx: 4.6, ty: 2.8, shift: 400 }, 2.0, 'inout');
    showCard(ctx, cI, t + 1.2);
    ctx.valu.set(t + 0.3, { lookX: 0.4, lookY: 0.1, brow: 0 }, 0.5);
    [1, 2, 3].forEach((k, i) => ctx.M.to(D.S, { cal: k, duration: 0.3, ease: 'none' }, t + 2.2 + i * 1.1));
    ctx.valu.act(t + 2.4, 'nod', 1.0);
    t = ctx.stop(t + 5.6);
    // clic 3: por qué importa
    ctx.hide(cI, t, 0.4);
    cam(ctx, 'duel', t, { az: 0, el: 12, dist: 25, tx: 0, ty: 0.4, shift: 320 }, 1.8, 'inout');
    setS(ctx, 'duel', t + 1.2, { l_trade: 1, l_inv: 1, frenzy: 0.6 }, 0.6);
    showCard(ctx, cW, t + 1.0);
    ctx.valu.set(t + 0.3, { lookX: 0, lookY: 0, follow: 1 }, 0.5);
    ctx.valu.say(t + 2.6, 'Para empezar, la evidencia dice: <em>largo plazo</em>.', { side: 'left', dy: -40, w: 380 });
    return ctx.stop(t + 4.0);
  },
};

// ---------- s06 · Ingresos activos vs. pasivos ----------
const s06 = {
  build(ctx, t) {
    const H = ctx.sets.hourglass;
    const { el, tt } = open(ctx, t, {
      id: 's06', title: 'Ingresos activos vs. pasivos', kick: conceptKick(2), pal: 'white', sets: ['hourglass'], curtain: '#ffffff',
      camFrom: { az: 0, el: 12, dist: 24, tx: 0, ty: 2.0, shift: 0, sand: 0, flow: 0, build: 0, work: 1, passive: 0, sleep: 0, src: 0, hg: 0, left: 1, right: 1, l_act: 0, l_pas: 0, l_s0: 0, l_s1: 0, l_s2: 0, l_s3: 0 },
      html: ccard({ h: 'Ingreso activo', ic: 'user', cc: '#C8902E', style: 'left:1150px;top:250px;width:680px', p: 'Necesita tu <b>participación directa y continua</b>.', items: ['Dar clases', 'Trabajar en una fábrica', 'Tu salario'], src: 'Si dejas de trabajar, deja de llegar.' }) +
        ccard({ h: 'Ingreso pasivo', ic: 'hourglass', cc: '#2E8B57', style: 'left:96px;top:250px;width:680px', p: 'Se sigue generando con <b>poca o nula participación</b> una vez establecido.', items: ['Rentas', 'Dividendos', 'Intereses de deuda (CETES)', 'Venta de plantillas y cursos grabados'] }) +
        ccard({ h: 'El objetivo de fondo', ic: 'flag', cc: '#1A84C4', style: 'left:470px;top:760px;width:980px', p: 'Ingresos que <b>no dependan</b> de cambiar más horas por más dinero.' }),
    });
    const [cA, cP, cO] = [...el.querySelectorAll('.card')];
    setS(ctx, 'hourglass', t + 0.6, { hg: 1 }, 1.0);
    setS(ctx, 'hourglass', t + 1.4, { flow: 1 }, 0.2);
    ctx.M.to(H.S, { sand: 0.25, duration: 3, ease: 'none' }, t + 1.4);
    cam(ctx, 'hourglass', t + 0.3, { dist: 22, ty: 2.4 }, 2.6, 'inout');
    t = ctx.stop(Math.max(tt, t + 3.0));
    // clic 1: ingreso activo
    cam(ctx, 'hourglass', t, { az: -14, el: 10, dist: 13.5, tx: -6.4, ty: 2.8, shift: -400 }, 1.6, 'inout');
    setS(ctx, 'hourglass', t + 0.8, { l_act: 1 }, 0.5);
    ctx.M.to(H.S, { build: 0.75, duration: 4.5, ease: 'none' }, t + 0.6);
    ctx.M.to(H.S, { sand: 0.45, duration: 4.5, ease: 'none' }, t + 0.6);
    showCard(ctx, cA, t + 1.0);
    ctx.valu.set(t + 0.2, { hardhat: 1, lookX: -0.7, follow: 0 }, 0.5);
    ctx.sfx(t + 0.2, 'whoosh');
    t = ctx.stop(t + 3.4);
    // clic 2: ingreso pasivo
    ctx.hide(cA, t, 0.4);
    setS(ctx, 'hourglass', t, { l_act: 0 }, 0.3);
    cam(ctx, 'hourglass', t, { az: 14, el: 10, dist: 13.5, tx: 6.4, ty: 2.8, shift: 400 }, 1.8, 'inout');
    ctx.valu.set(t + 0.2, { hardhat: 0, jacket: 1, lookX: 0.5 }, 0.5);
    setS(ctx, 'hourglass', t + 0.9, { l_pas: 1 }, 0.5);
    for (let i = 0; i < 4; i++) { ctx.M.to(H.S, { src: i + 1, duration: 0.7, ease: 'out' }, t + 1.4 + i * 0.6); setS(ctx, 'hourglass', t + 1.7 + i * 0.6, { ['l_s' + i]: 1 }, 0.4); }
    setS(ctx, 'hourglass', t + 3.4, { passive: 1 }, 0.8);
    showCard(ctx, cP, t + 1.2);
    ctx.sfx(t + 1.4, 'pop');
    t = ctx.stop(t + 4.6);
    // clic 3: el obrero se detiene; VALU descansa y el dinero sigue llegando
    ctx.hide(cP, t, 0.4);
    setS(ctx, 'hourglass', t, { l_s0: 0, l_s1: 0, l_s2: 0, l_s3: 0 }, 0.3);
    setS(ctx, 'hourglass', t, { l_pas: 0 }, 0.3);
    cam(ctx, 'hourglass', t, { az: 0, el: 13, dist: 24, tx: 0, ty: 1.2, shift: 0 }, 1.8, 'inout');
    setS(ctx, 'hourglass', t + 1.0, { work: 0 }, 0.8);
    setS(ctx, 'hourglass', t + 1.6, { sleep: 1 }, 1.2);
    showCard(ctx, cO, t + 1.8);
    ctx.valu.set(t + 0.4, { jacket: 0, lookX: 0, follow: 1 }, 0.5);
    ctx.valu.act(t + 2.4, 'nod', 1.0);
    return ctx.stop(t + 3.8);
  },
};

// ---------- s07 · Renta fija vs. variable ----------
const s07 = {
  build(ctx, t) {
    const R = ctx.sets.rails;
    const { el, tt } = open(ctx, t, {
      id: 's07', title: 'Renta fija vs. Renta variable', kick: conceptKick(3), pal: 'white', sets: ['rails'],
      camFrom: { az: -8, el: 14, dist: 30, tx: 0, ty: 2.4, shift: 0, fija: 0, variable: 0, ride: 0, go: 0, signs: 0, l_fija: 0, l_var: 0 },
      html: ccard({ h: 'Renta fija', ic: 'rails', cc: '#2E8B57', style: 'left:96px;top:610px;width:880px', p: 'Sabes <b>cuánto</b> vas a recibir y <b>qué día</b>.', items: ['<b>CETES:</b> deuda del Gobierno Federal; los coloca el Banco de México', '<b>Renta corporativa:</b> GBMF2, GBMDIV2, GBMF3', '<b>Renta gubernamental:</b> GBMGUBL'] }) +
        ccard({ h: 'Renta variable', ic: 'zigzag', cc: '#D2463F', style: 'left:96px;top:250px;width:640px', p: 'No sabes el monto: <b>depende del mercado</b>.', items: ['<b>Acciones:</b> fracciones de empresas', '<b>Commodities:</b> materias primas', '<b>ETF:</b> como 500 empresas en una', '<b>Criptomonedas:</b> basadas en blockchain'] }) +
        `<div class="card glass cc" style="left:300px;top:770px;width:1320px;--cc:#1A84C4"><div class="cmp"><div><h4>${icon('rails', 30)} Fija</h4><p>Estable y <b>predecible</b>.</p></div><div><h4>${icon('zigzag', 30)} Variable</h4><p>Puede subir o bajar de forma importante: participas de las <b>ganancias y de las pérdidas</b>.</p></div></div></div>`,
    });
    const [cF, cV, cC] = [...el.querySelectorAll('.card')];
    cam(ctx, 'rails', t + 0.3, { dist: 28, ty: 4.6 }, 3.0, 'inout');
    setS(ctx, 'rails', t + 0.8, { fija: 1 }, 1.8, 'inout');
    setS(ctx, 'rails', t + 1.2, { variable: 1 }, 2.2, 'inout');
    t = ctx.stop(Math.max(tt, t + 3.4));
    // clic 1: la vía recta (renta fija)
    setS(ctx, 'rails', t, { variable: 0 }, 1.0, 'inout');
    cam(ctx, 'rails', t, { az: -2, el: 20, dist: 21, tx: 3, ty: 3.0, tz: -2.4, shift: 0 }, 1.6, 'inout');
    setS(ctx, 'rails', t + 0.6, { signs: 1 }, 1.4, 'none');
    setS(ctx, 'rails', t + 2.1, { go: 1, l_fija: 1 }, 0.4);
    showCard(ctx, cF, t + 1.4);
    ctx.valu.set(t + 0.3, { lookX: -0.5, lookY: 0.3, follow: 0 }, 0.5);
    ctx.sfx(t + 0.3, 'whoosh');
    t = ctx.stop(t + 3.6);
    // clic 2: la montaña rusa (renta variable)
    ctx.hide(cF, t, 0.4);
    setS(ctx, 'rails', t, { l_fija: 0 }, 0.3);
    cam(ctx, 'rails', t, { az: 10, el: 8, dist: 22, tx: 2.5, ty: 4.2, tz: 1.6, shift: 380 }, 1.8, 'inout');
    setS(ctx, 'rails', t + 0.2, { variable: 1 }, 1.8, 'inout');
    setS(ctx, 'rails', t + 2.0, { ride: 1, l_var: 1 }, 0.4);
    showCard(ctx, cV, t + 1.2);
    ctx.valu.set(t + 0.3, { lookX: -0.3, lookY: 0.2 }, 0.5);
    ctx.valu.act(t + 1.6, 'hop', 0.8);
    ctx.sfx(t + 1.4, 'boing');
    t = ctx.stop(t + 4.2);
    // clic 3: resumen
    ctx.hide(cV, t, 0.4);
    cam(ctx, 'rails', t, { az: -6, el: 12, dist: 32, tx: 1, ty: 3.2, tz: 0, shift: 0 }, 1.8, 'inout');
    setS(ctx, 'rails', t + 1.0, { l_fija: 1, l_var: 1 }, 0.5);
    showCard(ctx, cC, t + 1.2);
    ctx.valu.set(t + 0.3, { lookX: 0, lookY: 0, follow: 1 }, 0.5);
    return ctx.stop(t + 3.2);
  },
};

// ---------- s08 · Perfil de inversionista ----------
const s08 = {
  build(ctx, t) {
    const { el, tt, q } = open(ctx, t, {
      id: 's08', title: '¿Qué tipo de inversionista eres?', kick: conceptKick(4), pal: 'navy', dark: true, sets: ['podium'], curtain: '#041a2b',
      camFrom: { az: 0, el: 10, dist: 26, tx: 0, ty: 2.2, shift: 0, p0: 0, p1: 0, p2: 0, hi: -1, gauges: 0, l_r0: 0, l_r1: 0, l_r2: 0 },
      valu: { x: 1540, y: 980, h: 400, yaw: -14 },
      html: ccard({ dark: true, h: 'Perfil de inversionista', ic: 'user', cc: '#1A84C4', style: 'left:96px;top:300px;width:900px', p: 'Según la <b>CONDUSEF</b>, describe tres cosas de ti:', chips: ['Tolerancia al riesgo', 'Horizonte de tiempo', 'Experiencia'], src: 'CMF Chile: «Conocer tu perfil es el primer paso antes de invertir».' }) +
        `<div class="def abs" style="left:96px;top:870px;width:1300px;color:rgba(255,255,255,.85)">${ml('Tres grandes perfiles: <b style="color:#fff">conservador</b>, <b style="color:#fff">moderado</b> y <b style="color:#fff">agresivo</b>.')}</div>`,
    });
    const card = el.querySelector('.card'), def = q('.def');
    ctx.valu.set(t + 1.4, { think: 1 }, 0.6);
    ctx.valu.say(t + 2.0, '¿Y yo… qué tipo soy?', { side: 'left', w: 320 });
    t = ctx.stop(Math.max(tt, t + 3.0));
    // clic 1: definición
    ctx.valu.unsay(t);
    ctx.valu.set(t, { think: 0 }, 0.4);
    showCard(ctx, card, t + 0.2);
    ctx.valu.act(t + 0.8, 'nod', 1.0);
    t = ctx.stop(t + 2.4);
    // clic 2: aparecen los tres podios
    ctx.hide(card, t, 0.4);
    ctx.valu.to(t, CORNER, 1.0);
    cam(ctx, 'podium', t, { az: 0, el: 9, dist: 21, ty: 2.6 }, 1.6, 'inout');
    ['p0', 'p1', 'p2'].forEach((p, i) => { setS(ctx, 'podium', t + 0.6 + i * 0.35, { [p]: 1 }, 0.8); ctx.sfx(t + 0.6 + i * 0.35, 'pop'); });
    setS(ctx, 'podium', t + 1.8, { gauges: 1, l_r0: 1, l_r1: 1, l_r2: 1 }, 1.2, 'inout');
    ctx.reveal(def, t + 1.6);
    ctx.valu.act(t + 2.2, 'cheer', 1.2);
    return ctx.stop(t + 3.6);
  },
};

// ---------- s09–s11 · Los tres perfiles ----------
const PROF = [
  { id: 's09', title: 'Perfil conservador', motto: 'Su escudo: <b>la protección</b>.', cc: '#2E8B57', acc: 'shieldH', ic: 'shield',
    kv: [['Plazo', 'Corto: menos de un año'], ['Objetivo', 'Proteger su patrimonio'], ['Riesgo', 'Baja tolerancia'], ['Experiencia', 'Normalmente poca']],
    chips: ['Bonos corporativos', 'CETES', 'Fondos de deuda gubernamental'] },
  { id: 's10', title: 'Perfil moderado', motto: 'Busca <b>el punto medio</b>.', cc: '#C8902E', acc: 'coinH', ic: 'scale',
    kv: [['Plazo', 'Mediano: de 1 a 3 años'], ['Objetivo', 'Balance entre seguridad y crecimiento'], ['Riesgo', 'Tolerancia media'], ['Experiencia', 'Conocimiento intermedio']],
    chips: ['ETF temáticos', 'FIBRAS', 'Deuda corporativa', 'Acciones big cap / mega cap'] },
  { id: 's11', title: 'Perfil agresivo', motto: 'Va por todo, <b>flecha hacia arriba</b>.', cc: '#D2463F', acc: 'arrowH', ic: 'chart',
    kv: [['Plazo', 'Largo: más de 10 años'], ['Objetivo', 'Maximizar ganancias'], ['Riesgo', 'Acepta más riesgo por más rendimiento'], ['Experiencia', 'Amplia, a veces como profesión']],
    chips: ['Acciones de alto crecimiento', 'Instrumentos de mayor volatilidad'], note: 'Ningún perfil es mejor que otro: lo importante es que el tuyo <b>coincida con tus metas</b>.' },
];
function profile(i) {
  const P = PROF[i];
  return {
    build(ctx, t) {
      const X = [-5.2, 0, 5.2][i];
      const { el, tt, q } = open(ctx, t, {
        id: P.id, title: P.title, kick: `${conceptKick(4)} · Perfil ${i + 1} de 3`, pal: 'navy', dark: true, sets: ['podium'],
        html: `<div class="def abs" style="top:330px;width:820px;color:rgba(255,255,255,.86)">${ml(P.motto)}</div>` +
          ccard({ dark: true, h: 'Así invierte', ic: P.ic, cc: P.cc, style: 'left:96px;top:420px;width:820px', kv: P.kv }) +
          ccard({ dark: true, h: 'Instrumentos típicos', ic: 'basket', cc: P.cc, style: 'left:96px;top:420px;width:820px', chips: P.chips, p: P.note || '' }),
      });
      const [cK, cI] = [...el.querySelectorAll('.card')];
      // la cámara se acerca a su podio; los demás se atenúan
      setS(ctx, 'podium', t, { p0: i === 0 ? 1 : 0, p1: i === 1 ? 1 : 0, p2: i === 2 ? 1 : 0, gauges: 1, l_r0: 0, l_r1: 0, l_r2: 0 }, 0.7, 'inout');
      setS(ctx, 'podium', t + 0.4, { hi: i }, 0.01);
      cam(ctx, 'podium', t + 0.2, { az: -8 + i * 2, el: 8, dist: 12, tx: X, ty: 2.6, shift: 430 }, 2.0, 'inout');
      setS(ctx, 'podium', t + 1.6, { ['l_r' + i]: 1 }, 0.5);
      ctx.reveal(q('.def'), t + 1.2);
      ctx.valu.set(t + 0.2, { on: 0 }, 0.5);
      ctx.sfx(t + 0.3, 'whoosh');
      t = ctx.stop(Math.max(tt, t + 2.6));
      showCard(ctx, cK, t + 0.1);
      t = ctx.stop(t + 2.0);
      ctx.hide(cK, t, 0.4);
      showCard(ctx, cI, t + 0.4);
      return ctx.stop(t + 2.8);
    },
  };
}

export { open };
export default { s05, s06, s07, s08, s09: profile(0), s10: profile(1), s11: profile(2) };
