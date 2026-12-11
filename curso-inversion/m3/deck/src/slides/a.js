// Bloque A: portada, la galería del riesgo y la deuda gubernamental.
import { ml, icon } from '../ui.js';
import { PAL, useSets, cam, setS, titleHTML, showTitle, ccard, showCard, CORNER, valuAt, open, coverScene, historyScene, balanceScene, Q, qk } from './common.js';
import { GX, GZ, levelHTML } from '../world/gallery.js';
import { NAMES, LEVELS, RISK } from '../world/props.js';

// ---------- s01 · Portada ----------
const s01 = {
  build(ctx, t) {
    const { M } = ctx;
    const el = ctx.scene('s01', 'cover');
    el.innerHTML = `<div class="scrim"></div><div class="brand">In<i>V</i>alue</div>
      <h1 class="t-display">${ml(['Instrumentos', 'de inversión'])}</h1><div class="sub">${ml('Tercera clase')}</div>
      <div class="mod"><span class="chip">${icon('flag', 22)} Módulo 3 · Inversión en bolsa</span></div>`;
    ctx.palette(t, PAL.night, 0.1);
    ctx.themeAt(t, 'dark');
    ctx.enter(el, t, 0.01);
    const st = ctx.sets.studio;
    const CAM0 = { az: -34, el: 9, dist: 5.2, tx: -2.3, ty: 1.2, tz: 1.5, shift: 0, fov: 30 };
    const CAM1 = { az: -16, el: 11, dist: 14.5, tx: 0.4, ty: 1.9, tz: 0.2, shift: 360, fov: 30 };
    cam(ctx, 'studio', t, CAM0, 0.01);
    useSets(ctx, t, ['studio'], 0.6);
    cam(ctx, 'studio', t + 0.2, CAM1, 3.2, 'inout');
    const scr = el.querySelector('.scrim'), brand = el.querySelector('.brand');
    M.fromTo(scr, { opacity: 0 }, { opacity: 1, duration: 1.6, ease: 'inout', immediateRender: false }, t + 1.2);
    ctx.show(brand, t + 1.6, { y: -30 });
    const tt = ctx.reveal(el.querySelector('h1'), t + 1.9, { d: 1.2 });
    ctx.reveal(el.querySelector('.sub'), t + 2.5);
    ctx.show(el.querySelector('.mod'), t + 2.8, { y: 16 });
    const seat = valuAt(st, st.spots.seat, 3.3, CAM1);
    ctx.valu.set(t, { x: seat.x, y: seat.y, h: seat.h, yaw: -14, on: 0, phones: 1, hoodie: 1, sit: 1, follow: 0, lookX: -0.7, lookY: -0.3 }, 0.01);
    ctx.valu.set(t + 2.6, { on: 1 }, 0.9, 'back.out(1.4)');
    ctx.valu.act(t + 3.2, 'nod', 1.2);
    ctx.sfx(t + 2.6, 'pop');
    t = ctx.stop(Math.max(tt, t + 4.0));
    ctx.valu.set(t + 0.1, { phones: 0, lookX: 0, lookY: 0, follow: 1, yaw: -22 }, 0.6);
    ctx.valu.act(t + 0.4, 'hop', 0.7);
    ctx.valu.act(t + 1.0, 'wave', 1.8);
    setS(ctx, 'studio', t + 0.6, { l_books: 1 }, 0.6);
    ctx.valu.say(t + 1.1, '¡Hola! Hoy recorremos la <em>galería del riesgo</em>.', { side: 'right', dy: 30, w: 400 });
    ctx.sfx(t + 0.2, 'boing');
    return ctx.stop(t + 3.2);
  },
};

// ---------- s02 · ¿Qué puedo comprar? (la galería) ----------
const OV = { az: 0, el: 11, dist: 37, tx: 0, ty: 2.9, tz: -3.5, shift: 0 };
const s02 = {
  build(ctx, t) {
    const G = ctx.sets.gallery;
    const zero = { hl: -1, snow: 0.6, ember: 0.6, spin: 0 }; for (let i = 0; i < 9; i++) { zero['p' + i] = 0; zero['l_n' + i] = 0; }
    const groups = [[0, 1, 2, 3], [4, 5, 6], [7, 8]];
    const chip = (i) => `<span class="gchip" style="--cc:${RISK[i]}">${levelHTML(LEVELS[i], 22)}<b>${NAMES[i]}</b></span>`;
    const { el, tt, qa } = open(ctx, t, {
      id: 's02', title: '¿Qué puedo comprar?', kick: 'La galería del riesgo', pal: 'gallery', sets: ['gallery'], curtain: '#ffffff',
      camFrom: { ...OV, dist: 62, el: 22, az: -6, ...zero },
      html: ccard({ cls: 'g0', style: 'left:96px;top:840px;width:1060px', p: 'Distintas formas de <b>invertir</b> y de <b>exponerte a un activo</b>: del hielo (calma) al fuego (más riesgo).' }) +
        ccard({ cls: 'g1', h: 'Del lado del hielo', ic: 'shield', cc: '#3FA9F5', style: 'left:96px;top:760px;width:1180px', html: `<div class="gchips">${groups[0].map(chip).join('')}</div><p class="gn">En fondos y ETF, el riesgo <b>depende de su contenido</b>.</p>` }) +
        ccard({ cls: 'g2', h: 'En medio se calienta', ic: 'chart', cc: '#F2A33A', style: 'left:96px;top:790px;width:1180px', html: `<div class="gchips">${groups[1].map(chip).join('')}</div>` }) +
        ccard({ cls: 'g3', h: 'Del lado del fuego', ic: 'bolt', cc: '#E8492F', style: 'left:96px;top:790px;width:1180px', html: `<div class="gchips">${groups[2].map(chip).join('')}</div>` }) +
        `<div class="card glass cc g4" style="left:96px;top:700px;width:1560px;--cc:#0A2B42"><div class="legend"><div class="lg">${levelHTML(2, 40)}<span><b>Cubos de hielo</b> = más calma</span></div><div class="lg">${levelHTML(5, 40)}<span><b>Flamas</b> = más riesgo</span></div></div>
          <p class="gn"><b>Riesgo orientativo:</b> cambia según el instrumento y el momento.</p><div class="vq"><span class="qh">En cada vitrina:</span>${Q.map((q) => `<span class="chip">${q}</span>`).join('')}</div></div>`,
    });
    const [g0, g1, g2, g3, g4] = ['.g0', '.g1', '.g2', '.g3', '.g4'].map((s) => el.querySelector(s));
    cam(ctx, 'gallery', t + 0.3, OV, 3.2, 'inout');
    for (let i = 0; i < 9; i++) { setS(ctx, 'gallery', t + 1.1 + i * 0.2, { ['p' + i]: 1 }, 0.9, 'none'); ctx.sfx(t + 1.1 + i * 0.2, i < 4 ? 'clink' : 'pop'); }
    showCard(ctx, g0, t + 2.6);
    t = ctx.stop(Math.max(tt, t + 3.8));
    const shots = [
      { az: 9, el: 9, dist: 24, tx: -11.2, ty: 2.6, tz: -3.0, shift: 0 },
      { az: 0, el: 9, dist: 20, tx: 4.6, ty: 2.6, tz: -1.2, shift: 0 },
      { az: -12, el: 9, dist: 17, tx: 16.0, ty: 2.6, tz: -5.0, shift: 0 },
    ];
    const cards = [g1, g2, g3];
    groups.forEach((gr, k) => {
      ctx.hide(k ? cards[k - 1] : g0, t, 0.4);
      if (k) setS(ctx, 'gallery', t, Object.fromEntries(groups[k - 1].map((i) => ['l_n' + i, 0])), 0.3);
      cam(ctx, 'gallery', t, shots[k], 2.0, 'inout');
      setS(ctx, 'gallery', t + 0.4, { snow: k === 0 ? 1.4 : 0.3, ember: k === 2 ? 1.4 : 0.3 }, 1.0);
      gr.forEach((i, j) => { setS(ctx, 'gallery', t + 1.0 + j * 0.25, { ['l_n' + i]: 1 }, 0.5); });
      ctx.M.to(G.S, { hl: gr[0], duration: 0.01 }, t + 0.9);
      ctx.M.to(G.S, { hl: gr[gr.length - 1], duration: (gr.length - 1) * 0.6 + 0.01, ease: 'none' }, t + 1.0);
      showCard(ctx, cards[k], t + 1.0);
      ctx.show([...cards[k].querySelectorAll('.gchip')], t + 1.2, { y: 14, st: 0.15, d: 0.5 });
      ctx.sfx(t + 0.1, 'whoosh');
      ctx.valu.set(t + 0.3, { lookX: [-0.6, 0, 0.5][k], lookY: 0.2, follow: 0, brow: k === 2 ? 0.6 : 0 }, 0.5);
      if (k === 2) ctx.valu.act(t + 1.6, 'shake', 1.0);
      t = ctx.stop(t + 3.6);
    });
    // clic 4: la leyenda del termómetro y las cinco preguntas
    ctx.hide(g3, t, 0.4);
    setS(ctx, 'gallery', t, { l_n7: 0, l_n8: 0, hl: -1, snow: 0.7, ember: 0.7 }, 0.4);
    cam(ctx, 'gallery', t, { ...OV, ty: 0.4, dist: 33, el: 12 }, 2.0, 'inout');
    showCard(ctx, g4, t + 1.0);
    ctx.show([...g4.querySelectorAll('.lg, .vq .chip')], t + 1.3, { y: 14, st: 0.12, d: 0.5 });
    ctx.valu.set(t + 0.3, { lookX: 0, lookY: 0, follow: 1, brow: 0 }, 0.5);
    ctx.valu.act(t + 2.4, 'nod', 1.0);
    return ctx.stop(t + 4.0);
  },
};

// ---------- s03 · portada: deuda gubernamental ----------
const s03 = { build: (ctx, t) => coverScene(ctx, t, 's03', 0) };

// ---------- s04 · Prestas al gobierno ----------
const CAMD = { az: 0, el: 9, dist: 21, tx: 0.3, ty: 2.4, tz: 0, shift: 0 };
const s04 = {
  build(ctx, t) {
    const D0 = { who: 0, give: 0, cert: 0, cal: 0, calOn: 0, back: 0, coupon: 0, income: 0, path: 0, l_you: 0, l_gov: 0, l_corp: 0, l_cap: 0, l_cert: 0, l_back: 0, l_inc: 0, l_pay: 0 };
    const { el, tt, qa } = open(ctx, t, {
      id: 's04', title: 'Prestas al gobierno', kick: `${Q[0]} · ${Q[1]}`, pal: 'ice', sets: ['deal'], curtain: '#ffffff',
      camFrom: { ...CAMD, dist: 30, az: -14, ...D0 },
      html: ccard({ cls: 'd0', h: 'Deuda gubernamental', ic: 'bank', cc: '#3FA9F5', style: 'left:96px;top:800px;width:1100px', p: 'Prestas al gobierno y recibes un <b>compromiso de pago</b>.' }) +
        ccard({ cls: 'd1', h: '1 · Hoy: entregas tu dinero', ic: 'coins', cc: '#24C5CB', style: 'left:96px;top:790px;width:1180px', p: 'El gobierno lo usa para <b>financiar necesidades públicas</b>; tú recibes un <b>título de deuda</b> que te da derecho de cobro.' }) +
        ccard({ cls: 'd2', h: '2 · Al vencimiento: recibes tu dinero', ic: 'timer', cc: '#2E8B57', style: 'left:96px;top:790px;width:1180px', p: 'El gobierno te devuelve tu <b>capital + rendimiento</b>.' }) +
        ccard({ cls: 'd3', h: '¿Cuándo te pagan?', ic: 'info', cc: '#3FA9F5', style: 'left:96px;top:770px;width:1260px', p: 'El rendimiento puede pagarse <b>periódicamente</b> (cupones) o <b>al vencimiento</b>.', src: 'En México los coloca el Banco de México en subastas semanales, por cuenta del Gobierno Federal.' }),
    });
    const [d0, d1, d2, d3] = qa('.card.cc');
    cam(ctx, 'deal', t + 0.3, CAMD, 2.8, 'inout');
    setS(ctx, 'deal', t + 1.4, { l_you: 1 }, 0.5);
    setS(ctx, 'deal', t + 1.8, { l_gov: 1 }, 0.5);
    showCard(ctx, d0, t + 1.6);
    t = ctx.stop(Math.max(tt, t + 3.2));
    // clic 1: hoy entregas tu dinero y recibes el título
    ctx.hide(d0, t, 0.4);
    cam(ctx, 'deal', t, { ...CAMD, az: -6, dist: 21, ty: 3.4 }, 1.6, 'inout');
    setS(ctx, 'deal', t + 0.2, { path: 1 }, 1.2, 'inout');
    setS(ctx, 'deal', t + 0.6, { l_cap: 1 }, 0.4);
    ctx.M.to(ctx.sets.deal.S, { give: 1, duration: 2.2, ease: 'inout' }, t + 0.6);
    setS(ctx, 'deal', t + 2.6, { l_cap: 0 }, 0.3);
    ctx.sfx(t + 0.7, 'clink'); ctx.sfx(t + 2.7, 'thump');
    ctx.M.to(ctx.sets.deal.S, { cert: 1, duration: 1.8, ease: 'inout' }, t + 2.9);
    setS(ctx, 'deal', t + 4.4, { l_cert: 1 }, 0.5);
    ctx.sfx(t + 4.6, 'pop');
    showCard(ctx, d1, t + 1.2);
    ctx.valu.set(t + 0.3, { lookX: -0.3, lookY: 0.3, follow: 0 }, 0.5);
    t = ctx.stop(t + 5.4);
    // clic 2: pasa el tiempo y llega el vencimiento
    ctx.hide(d1, t, 0.4);
    setS(ctx, 'deal', t, { l_cert: 0 }, 0.3);
    cam(ctx, 'deal', t, { ...CAMD, az: 4, dist: 22, ty: 3.2 }, 1.6, 'inout');
    setS(ctx, 'deal', t + 0.3, { calOn: 1 }, 0.7, 'back.out(1.6)');
    [1, 2, 3, 4].forEach((k, i) => { ctx.M.to(ctx.sets.deal.S, { cal: k, duration: 0.05 }, t + 1.0 + i * 0.55); ctx.sfx(t + 1.0 + i * 0.55, 'tick'); });
    ctx.M.to(ctx.sets.deal.S, { back: 1, duration: 2.2, ease: 'inout' }, t + 3.4);
    setS(ctx, 'deal', t + 4.6, { l_back: 1 }, 0.5);
    ctx.sfx(t + 5.4, 'chime');
    showCard(ctx, d2, t + 3.4);
    ctx.valu.act(t + 5.6, 'cheer', 1.2);
    t = ctx.stop(t + 6.6);
    // clic 3: periódicamente o al vencimiento
    ctx.hide(d2, t, 0.4);
    setS(ctx, 'deal', t, { l_back: 0, calOn: 0 }, 0.4);
    ctx.M.to(ctx.sets.deal.S, { coupon: 1, duration: 3.0, ease: 'none' }, t + 0.6);
    [0, 1, 2].forEach((i) => ctx.sfx(t + 0.9 + i, 'clink'));
    showCard(ctx, d3, t + 0.8);
    ctx.valu.set(t + 0.3, { lookX: 0, lookY: 0, follow: 1 }, 0.5);
    return ctx.stop(t + 4.2);
  },
};

// ---------- s05 · Historia ----------
const s05 = {
  build: (ctx, t) => historyScene(ctx, t, {
    id: 's05', title: 'Historia de la deuda gubernamental', kick: Q[2], story: 'gub',
    intro: { h: 'Pedir prestado: una idea antigua', p: 'Los gobiernos llevan siglos financiándose con deuda. Tres momentos lo explican.' },
    cards: [
      { h: '1694 · Inglaterra: financiar al Estado', p: 'Para la guerra contra Francia, la Corona recibe <b>£1.2 millones</b> de un grupo de suscriptores, que fundan el <b>Banco de Inglaterra</b>.' },
      { h: '1790 · Estados Unidos: organizar la deuda', p: '<b>Alexander Hamilton</b>, primer secretario del Tesoro, reorganiza y consolida la deuda pública.' },
      { h: '1978 · México: desarrollar el mercado', p: 'Nacen los <b>CETES</b>, colocados mediante subasta.' },
    ],
    close: '<b>Una misma lógica:</b> obtener recursos hoy y comprometer pagos futuros.',
  }),
};

// ---------- s06 · Qué te ofrece y qué debes evaluar ----------
const s06 = {
  build: (ctx, t) => balanceScene(ctx, t, {
    id: 's06', title: 'Qué te ofrece y qué evaluar', kick: Q[3], item: 0, pal: 'ice',
    center: 'Gobierno de México · rendimiento <b>generalmente moderado</b>',
    L: { h: 'A favor', items: ['Riesgo de crédito <b>relativamente bajo</b>', 'Acceso con <b>montos pequeños</b>', '<b>Diversidad de plazos</b>'] },
    R: { h: 'A vigilar', items: ['<b>Inflación:</b> menor poder de compra', '<b>Tasas al alza:</b> baja el precio de los bonos a tasa fija', '<b>Riesgo soberano:</b> capacidad de pago del gobierno'] },
    seq: [{ L: [0, 1, 2] }, { R: [0, 1, 2] }, { note: 1 }],
    note: '<b>Compara plazo, rendimiento y riesgos</b> antes de elegir. Los intereses pagan ISR: lo que cuenta es tu <b>rendimiento neto</b>.',
  }),
};

// ---------- s07 · Ejemplos: CETES, Bonos M, UDIBONOS ----------
const TR = { x0: 50, x1: 1090, y: 112 };
function track(kind) {
  const { x0, x1, y } = TR;
  let ev = '';
  if (kind === 'cetes') ev = `<div class="ev pay" style="left:${x0}px"><i>$9.92</i><span>Hoy · compras con descuento</span></div><div class="ev get" style="left:${x1}px"><i>$10</i><span>Vencimiento · valor nominal</span></div>
      <div class="tag" style="left:${x0}px"><b class="tv">$9.92</b></div><div class="gain" style="left:${(x0 + x1) / 2}px">+$0.08 = tu rendimiento</div>`;
  if (kind === 'bonos') ev = [1, 2, 3, 4, 5].map((k) => `<div class="ev cup" style="left:${x0 + (k * (x1 - x0)) / 6}px"><i>%</i></div>`).join('') + `<div class="ev get" style="left:${x1}px"><i>${icon('coins', 34)}</i><span>Vencimiento · capital</span></div><div class="lab" style="left:${x0 + (x1 - x0) / 6}px">cada 182 días</div>`;
  if (kind === 'udi') ev = [1, 2, 3, 4, 5].map((k) => `<div class="ev cup u" style="left:${x0 + (k * (x1 - x0)) / 6}px;top:${y - k * 11}px"><i>%</i></div>`).join('') + `<div class="ev get big" style="left:${x1}px;top:${y - 66}px"><i>${icon('coins', 40)}</i><span>Vencimiento · capital ajustado</span></div><div class="lab udi" style="left:${x0 + 40}px">UDI: sube con la inflación</div>`;
  const path = kind === 'udi' ? `<path class="ln2" d="M${x0} ${y} C ${x0 + 300} ${y - 10}, ${x1 - 400} ${y - 40}, ${x1} ${y - 66}" />` : `<path class="ln2" d="M${x0} ${y} L ${x1} ${y}" />`;
  return `<svg class="rtrack" viewBox="0 0 1150 190" width="1150" height="190"><path class="base" d="M${x0} ${y} L ${x1} ${y}"/>${path}${kind === 'cetes' ? '' : `<text x="${x0}" y="${y + 50}" text-anchor="middle">Hoy</text>`}</svg>${ev}`;
}
const s07 = {
  build(ctx, t) {
    const rows = [
      ['cetes', 'CETES', 'A descuento · 28 a 364 días', '#3FA9F5'],
      ['bonos', 'Bonos M', 'Tasa fija · 3 a 30 años', '#2F8FD8'],
      ['udi', 'UDIBONOS', 'Protección contra la inflación', '#2E8B57'],
    ];
    const { el, tt, qa } = open(ctx, t, {
      id: 's07', title: '¿Cómo recibes el rendimiento?', kick: `${Q[4]} · Deuda gubernamental`, pal: 'ice', sets: [], curtain: '#ffffff',
      html: rows.map(([k, h, p, c], i) => `<div class="rrow r-${k}" style="top:${272 + i * 206}px;--cc:${c}"><div class="rname"><h4 class="t-display">${h}</h4><p>${p}</p></div><div class="rbody">${track(k)}</div></div>`).join('') +
        `<div class="card glass cc tnote" style="left:96px;top:906px;width:1240px;--cc:#3FA9F5"><p>En Estados Unidos: <b>Treasury Bills, Notes y Bonds</b>, del Departamento del Tesoro.</p></div>`,
    });
    const R = qa('.rrow'), note = el.querySelector('.tnote');
    ctx.show(R.map((r) => r.querySelector('.rname')), t + 1.2, { x: -30, y: 0, st: 0.3 });
    [0, 1, 2].forEach((i) => ctx.sfx(t + 1.2 + i * 0.3, 'tick'));
    t = ctx.stop(Math.max(tt, t + 2.6));
    R.forEach((r, i) => {
      const ln = r.querySelector('.ln2'), evs = [...r.querySelectorAll('.ev')];
      ctx.M.to(R.filter((x) => x !== r), { opacity: 0.45, duration: 0.4 }, t); ctx.M.to(r, { opacity: 1, duration: 0.4 }, t);
      ctx.show(r.querySelector('.rtrack'), t + 0.3, { y: 0, d: 0.5 });
      const L = 1300;
      ln.style.strokeDasharray = L; ctx.M.fromTo(ln, { strokeDashoffset: L }, { strokeDashoffset: 0, duration: 2.6, ease: 'inout', immediateRender: false }, t + 0.6);
      if (i === 0) {
        const tag = r.querySelector('.tag'), tv = r.querySelector('.tv');
        ctx.show(evs[0], t + 0.5, { y: 0, s: 0.4, ease: 'back.out(2)' }); ctx.sfx(t + 0.5, 'pop');
        ctx.show(tag, t + 0.7, { y: -10, d: 0.4 });
        ctx.M.fromTo(tag, { x: 0 }, { x: TR.x1 - TR.x0, duration: 2.6, ease: 'inout', immediateRender: false }, t + 0.8);
        ctx.count(tv, t + 0.8, 9.92, 10, 2.6, 2, '$');
        ctx.show(evs[1], t + 3.3, { y: 0, s: 0.4, ease: 'back.out(2)' }); ctx.sfx(t + 3.3, 'chime');
        ctx.show(r.querySelector('.gain'), t + 3.7, { y: 14 });
      } else {
        const cups = evs.filter((e) => e.classList.contains('cup')), fin = evs.find((e) => e.classList.contains('get'));
        cups.forEach((c, k) => { ctx.show(c, t + 1.0 + k * 0.42, { y: 0, s: 0.3, d: 0.4, ease: 'back.out(2.4)' }); ctx.sfx(t + 1.0 + k * 0.42, 'clink'); });
        ctx.show(fin, t + 3.3, { y: 0, s: 0.4, ease: 'back.out(2)' }); ctx.sfx(t + 3.3, 'chime');
        ctx.show(r.querySelector('.lab'), t + 1.2, { y: 10 });
      }
      ctx.valu.set(t + 0.2, { lookX: -0.5, lookY: [0.4, 0.1, -0.2][i], follow: 0 }, 0.5);
      t = ctx.stop(t + 4.4);
    });
    ctx.M.to(R, { opacity: 1, duration: 0.4 }, t);
    showCard(ctx, note, t);
    ctx.valu.set(t + 0.2, { lookX: 0, lookY: 0, follow: 1 }, 0.5);
    ctx.valu.act(t + 0.8, 'nod', 1.0);
    return ctx.stop(t + 2.0);
  },
};

export default { s01, s02, s03, s04, s05, s06, s07 };
