// Bloque B: Historia y datos (s06–s14).
import { ml, icon } from '../ui.js';
import { STUDY } from '../content.js';
import { PAL, divider, useSets, cam, setS, titleHTML, showTitle, timerHTML, wireTimer, fichaHTML, proj } from './common.js';
import { VOC_SPOTS } from '../world/vocoffice.js';
import { MILES } from '../world/avenue.js';

const terms = (id) => (STUDY[id] && (STUDY[id].terms || STUDY[id].qa)) || [];
// beats: bloques de texto que se turnan en el mismo lugar
function beat(ctx, el, sel, t, prevSel) {
  if (prevSel) ctx.hide(el.querySelector(prevSel), t, 0.35);
  const b = el.querySelector(sel);
  const ls = b.querySelectorAll('.ln');
  ctx.gsap.set(b, { autoAlpha: 0 });
  ctx.M.fromTo(b, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01, immediateRender: false }, t + 0.3);
  if (ls.length) return ctx.reveal(b, t + 0.3);
  return ctx.show(b, t + 0.3, { y: 20 });
}

const s06 = {
  build(ctx, t) {
    const d = divider(ctx, t, { id: 's06', n: 2, title: 'Historia y datos', pal: 'hist', sub: 'De dónde viene la palabra «bolsa» y cómo nacieron los mercados' });
    ctx.valu.to(t + 0.2, { x: 1700, y: 1010, h: 300, yaw: -25, point: 0, think: 0 }, 1.4);
    return ctx.stop(d.t + 0.3);
  },
};

const s07 = {
  build(ctx, t) {
    const { M } = ctx;
    const el = ctx.scene('s07', 'hist');
    el.innerHTML = `<div class="abs" style="left:0;right:0;top:120px;text-align:center"><span class="chip q-chip">${icon('chat', 22)} Pregunta para el grupo</span></div>
      <h2 class="bigq t-display" style="left:160px;width:1600px;top:196px">${ml(['¿Qué tiene que ver una', '«bolsa» con el dinero?'])}</h2>
      ${timerHTML(60, 'Participación')}
      <div class="abs pista" style="left:96px;top:868px;width:640px"><span class="chip solid">${icon('search', 22)} Pista</span><p class="body" style="margin-top:14px">Fíjate en el escudo: tiene dibujadas <b class="strong">tres bolsas de dinero</b>.</p></div>`;
    const tm = el.querySelector('.timer'); tm.style.left = '770px'; tm.style.top = '560px'; wireTimer(tm);
    ctx.palette(t, PAL.hist, 1.2);
    ctx.themeAt(t + 0.3, 'light');
    ctx.enter(el, t, 0.5);
    useSets(ctx, t, []);
    setS(ctx, 'props', t, { coin: 0, coinFlip: 0, stairs: 0, shield: 0, shieldSpin: 0 }, 0.01);
    cam(ctx, 'props', t, { az: 0, el: 6, dist: 13, ty: 3.0, tx: 0, shift: 0 }, 0.01);
    ctx.show(el.querySelector('.q-chip'), t + 0.3, { y: 14 });
    let tt = ctx.reveal(el.querySelector('.bigq'), t + 0.5, { d: 1.1 });
    ctx.show(tm, t + 1.3, { y: 20, s: 0.94 });
    ctx.valu.to(t + 0.1, { x: 1650, y: 1010, h: 380, yaw: -20 }, 1.2);
    ctx.valu.set(t + 1.2, { think: 1 }, 0.6);
    t = ctx.stop(Math.max(tt, t + 2.3));
    // clic 1: la pista — aparece el escudo
    useSets(ctx, t, ['props'], 0.5);
    setS(ctx, 'props', t + 0.1, { shield: 1 }, 1.0);
    setS(ctx, 'props', t + 0.1, { shieldSpin: 1 }, 1.8, 'inout');
    M.to(tm, { x: -674, y: 160, scale: 0.9, duration: 1.0, ease: 'inout' }, t);
    ctx.show(el.querySelector('.pista'), t + 1.0, { y: 20 });
    ctx.valu.set(t, { think: 0 }, 0.4);
    ctx.valu.set(t + 0.6, { point: 1, pointAng: 168, yaw: -30 }, 0.6);
    ctx.valu.act(t + 1.8, 'nod', 0.8);
    ctx.sfx(t + 0.2, 'whoosh');
    return ctx.stop(t + 2.6);
  },
};

const s08 = {
  build(ctx, t) {
    const { M } = ctx;
    const el = ctx.scene('s08', 'hist');
    el.innerHTML = `<div class="cardb frame" style="left:96px;top:140px;width:520px;height:800px"><div class="k1">Familia</div><div class="k2">VAN DER<br>BURSE</div><div class="k3">siglo XIII</div></div>
      <div class="why glass" style="left:700px;top:772px;width:540px"><b>Brujas, Bélgica</b>Una de las plazas comerciales más importantes de Europa: llegaban mercaderes venecianos, genoveses y florentinos.</div>
      <div class="why w2" style="left:96px;top:700px;width:620px"><b>Ter Beurse</b>No había un lugar oficial para hacer tratos: los comerciantes se reunían en la hospedería de los Van der Burse. Sobre la puerta, su escudo… con tres bolsas de dinero.</div>`;
    const card = el.querySelector('.cardb');
    ctx.valu.unsay(t);
    ctx.enter(el, t, 0.4);
    // relevo: el escudo vuela del centro a la tarjeta
    ctx.show(card, t + 0.1, { x: -60, y: 0 });
    cam(ctx, 'props', t, { dist: 17, ty: 3.35, shift: -604, el: 4 }, 1.4);
    useSets(ctx, t, ['props', 'globe'], 1.0);
    setS(ctx, 'props', t, { layer: 1 }, 0.01);
    cam(ctx, 'globe', t, { lon: 8, lat: 46, dist: 2.6, shift: 330, az: 0, el: 0, ty: 0 }, 0.01);
    setS(ctx, 'globe', t, { r1: 0, r2: 0, ship: 0 }, 0.01);
    ctx.show(card.querySelectorAll('div'), t + 0.6, { y: 20, st: 0.12 });
    ctx.valu.set(t, { point: 0 }, 0.3);
    ctx.valu.to(t + 0.2, { x: 1780, y: 1010, h: 260, yaw: -20 }, 1.2);
    t = ctx.stop(t + 2.2);
    // clic 1: Brujas
    cam(ctx, 'globe', t, { lon: 3.22, lat: 50.4, dist: 1.36, shift: 260 }, 2.2);
    setS(ctx, 'globe', t + 1.2, { pin_brujas: 1 }, 0.8);
    setS(ctx, 'globe', t + 1.5, { hl_brujas: 1 }, 1.0);
    setS(ctx, 'globe', t + 1.6, { l_brujas: 1 }, 0.5);
    ctx.show(el.querySelector('.why'), t + 1.5, { y: 20 });
    ctx.sfx(t + 1.2, 'pop');
    ctx.valu.set(t + 1.2, { point: 1, pointAng: 140 }, 0.5);
    t = ctx.stop(t + 2.6);
    // clic 2: zambullida a Ter Beurse
    ctx.valu.set(t, { point: 0 }, 0.3);
    setS(ctx, 'globe', t, { l_brujas: 0, hl_brujas: 0 }, 0.3);
    cam(ctx, 'globe', t, { dist: 1.06, lat: 51.21 }, 0.9, 'power2.in');
    ctx.hide(el.querySelector('.why'), t, 0.3);
    M.to(card, { x: -680, duration: 0.8, ease: 'inout' }, t);
    const sw = ctx.curtain(t + 0.6, '#ffffff', 0.3, 0.15, 0.8);
    useSets(ctx, sw, ['house'], 0.05);
    setS(ctx, 'props', sw, { layer: 0 }, 0.01);
    cam(ctx, 'house', sw, { az: -30, el: 8, dist: 22, ty: 4.6, tx: 0.5, shift: 330 }, 0.01);
    cam(ctx, 'house', sw, { az: -14, dist: 28 }, 2.4, 'out');
    setS(ctx, 'house', sw, { merchants: 0, enter: 0, shieldHi: 0, l_merch: 0 }, 0.01);
    setS(ctx, 'house', sw + 1.2, { shieldHi: 1, l_shield: 1 }, 0.8);
    ctx.show(el.querySelector('.w2'), sw + 0.8, { y: 20 });
    ctx.valu.to(sw, { x: 1800, y: 1010, h: 250, yaw: -25 }, 0.6);
    ctx.sfx(t + 0.6, 'whoosh');
    return ctx.stop(sw + 2.6);
  },
};

const s09 = {
  build(ctx, t) {
    const { M, gsap } = ctx;
    const el = ctx.scene('s09', 'hist');
    const W = ['BURSE ', 'BOURSE', 'BOLSA '];
    const slots = [...Array(6).keys()].map((i) => `<span class="slot"><span class="strip">${W.map((w) => `<span>${w[i] === ' ' ? '&nbsp;' : w[i]}</span>`).join('')}</span></span>`).join('');
    el.innerHTML = `<div class="lpanel" style="left:60px;top:70px;width:800px;height:900px"></div><div class="why b0" style="left:96px;top:120px;width:620px"><b>Ter Beurse</b>La casa era tan popular para hacer negocios que gente de toda Europa iba ahí a cerrar sus tratos.</div>
      <div class="morph" style="left:90px;top:130px">${slots}</div>
      <div class="morph-cap c0" style="left:100px;top:320px">Apellido <b>Van der Burse</b> + su escudo de bolsas</div>
      <div class="morph-cap c1" style="left:100px;top:320px">Los franceses lo dijeron <b>«Bourse»</b></div>
      <div class="morph-cap c2" style="left:100px;top:320px;width:700px">Y en español quedó <b>«Bolsa»</b>:<br>el sitio donde se hacen negocios</div>
      <div class="quote" style="left:96px;top:620px;width:760px">“Vamos a la bolsa”<small>Originalmente: «vamos a la casa de los Burse».</small></div>`;
    ctx.enter(el, t, 0.4);
    ctx.hide(document.querySelector('#sc-s08 .w2'), t, 0.3);
    setS(ctx, 'house', t, { l_shield: 0 }, 0.4);
    setS(ctx, 'house', t + 0.2, { merchants: 1, l_merch: 1 }, 1.6, 'inout');
    cam(ctx, 'house', t, { az: 6, el: 12, dist: 26, ty: 4.2, shift: 420 }, 2.4);
    ctx.show(el.querySelector('.b0'), t + 0.5, { y: 20 });
    const morph = el.querySelector('.morph'), strips = [...el.querySelectorAll('.strip')], caps = [0, 1, 2].map((i) => el.querySelector('.c' + i));
    gsap.set([morph, ...caps, el.querySelector('.quote')], { autoAlpha: 0 });
    const lp = el.querySelector('.lpanel'); gsap.set(lp, { autoAlpha: 0 });
    ctx.valu.act(t + 1.0, 'wave', 1.4);
    t = ctx.stop(t + 2.4);
    // clic 1: BURSE → BOURSE
    ctx.hide(el.querySelector('.b0'), t, 0.3);
    ctx.show(lp, t, { x: -40, y: 0 });
    setS(ctx, 'house', t, { l_merch: 0 }, 0.4);
    M.fromTo(morph, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.6, immediateRender: false }, t + 0.2);
    ctx.show(caps[0], t + 0.4, { y: 10 });
    M.to(strips, { y: -162, duration: 0.7, ease: 'back.inOut(1.4)', stagger: 0.07 }, t + 1.4);
    ctx.hide(caps[0], t + 1.4, 0.3);
    ctx.show(caps[1], t + 1.8, { y: 10 });
    ctx.sfx(t + 1.4, 'tick');
    t = ctx.stop(t + 2.6);
    // clic 2: → BOLSA
    M.to(strips, { y: -324, duration: 0.7, ease: 'back.inOut(1.4)', stagger: 0.07 }, t + 0.1);
    ctx.hide(caps[1], t + 0.1, 0.3);
    ctx.show(caps[2], t + 0.5, { y: 10 });
    M.to(morph, { color: '#0A2B42', duration: 0.6 }, t + 0.5);
    ctx.sfx(t + 0.1, 'tick');
    ctx.valu.act(t + 0.9, 'nod', 0.8);
    t = ctx.stop(t + 1.8);
    // clic 3: “Vamos a la bolsa” — los mercaderes entran a la casa
    ctx.show(el.querySelector('.quote'), t + 0.1, { y: 30 });
    setS(ctx, 'house', t + 0.3, { enter: 1 }, 3.2, 'none');
    cam(ctx, 'house', t, { az: -4, dist: 22, ty: 3.8 }, 3.2);
    ctx.valu.say(t + 0.8, '¡Vamos a la <em>bolsa</em>!', { side: 'left', w: 340 });
    ctx.valu.act(t + 0.8, 'cheer', 1.2);
    return ctx.stop(t + 3.0);
  },
};

const s10 = {
  build(ctx, t) {
    const { M } = ctx;
    const el = ctx.scene('s10', 'hist');
    el.innerHTML = `<div class="abs" style="left:96px;top:84px;width:760px">
        <div class="t-display" style="font-size:150px;line-height:1;color:var(--brick)">${ml('VOC')}</div>
        <p class="small v-name" style="margin-top:12px;font-style:italic">Vereenigde Oostindische Compagnie</p>
        <p class="h3 t-display v-what" style="margin-top:14px;color:var(--ink)">${ml(['La Compañía Neerlandesa de las Indias', 'Orientales: le dio origen a la bolsa'])}</p>
        <span class="chip v-date" style="margin-top:22px">${icon('flag', 22)} 20 de marzo de 1602</span></div>
      <div class="abs rows r1" style="left:96px;top:596px;width:720px">
        <div class="row"><div class="ic">${icon('arrow', 34)}</div><div><h4>Ida: Europa → Asia</h4><p>En barco, por especias:</p><div class="spz">${[['Pimienta', '#2b2421'], ['Clavo', '#5a3020'], ['Nuez moscada', '#9a6a3c'], ['Canela', '#a0522d']].map(([n, c]) => `<span class="sp"><i style="background:${c}"></i>${n}</span>`).join('')}</div></div></div>
        <div class="row r2"><div class="ic">${icon('coins', 34)}</div><div><h4>Regreso: a vender muy caro</h4><p>Barco cargado de costales; en Ámsterdam, las especias valían como oro. La ganancia se repartía entre los que participaban en el viaje.</p></div></div></div>
      <div class="card prob glass" style="left:96px;top:520px;width:720px"><h4>El problema: todo costaba muchísimo</h4>
        <div class="ticket" style="position:relative;margin-top:16px">${['Puertos', 'Flotas', 'Guerras', 'Piratas', 'Expediciones', 'Colonización y masacres (Banda, 1621)'].map((x) => `<span class="chip pp">${x}</span>`).join('')}</div></div>
      <div class="card crew glass" style="left:96px;top:520px;width:720px"><h4>Y la tripulación quería su paga</h4><p>Sin dinero por adelantado, nadie se subía al barco.</p></div>
      <div class="abs liq" style="left:96px;top:880px;display:flex;align-items:center;gap:18px"><span class="body">Necesitaban dinero <b class="strong">antes de zarpar</b></span><span class="chip solid" style="background:var(--green);font-size:30px;padding:14px 26px">${icon('coins', 26)} LIQUIDEZ</span></div>
      ${fichaHTML('s10', 'Conceptos', terms('s10'))}`;
    ctx.enter(el, t, 0.5);
    ctx.hide(document.querySelector('#sc-s09 .quote'), t, 0.3);
    const sw = ctx.curtain(t, '#ffffff', 0.35, 0.1, 0.8);
    useSets(ctx, sw, ['globe'], 0.05);
    setS(ctx, 'globe', sw, { pin_brujas: 0, l_brujas: 0, hl_brujas: 0, pin_amsterdam: 1, hl_amsterdam: 0, l_ams2: 0, r1: 0, r2: 0, ship: 0, shipU: 0, shipR: 0, voc: 0, ports: 0, fleet: 0, war: 0, pirates: 0, sailors: 0, mood: 0, spices: 0, market: 0, cargo: 0, l_spices: 0, l_market: 0 }, 0.01);
    cam(ctx, 'globe', sw, { lon: -6, lat: 44, dist: 3.4, shift: 420, az: 0, el: 0, ty: 0 }, 0.01);
    cam(ctx, 'globe', sw, { lon: 4.9, lat: 51.4, dist: 1.6 }, 2.4, 'out');
    setS(ctx, 'globe', sw + 1.2, { l_ams2: 1, hl_amsterdam: 1 }, 0.6);
    let tt = ctx.reveal(el.querySelector('.t-display'), t + 0.4, { d: 1.1 });
    ctx.show(el.querySelector('.v-name'), t + 0.8, { y: 10 });
    ctx.reveal(el.querySelector('.v-what'), t + 1.0);
    ctx.show(el.querySelector('.v-date'), t + 1.6, { y: 14 });
    const r1 = el.querySelector('.r1'), rr = r1.querySelectorAll('.row'), prob = el.querySelector('.prob'), liq = el.querySelector('.liq'), crew = el.querySelector('.crew');
    const chips = [...prob.querySelectorAll('.pp')];
    ctx.gsap.set([...rr, prob, liq, crew], { autoAlpha: 0 });
    // VALU de capitán
    ctx.valu.to(t + 0.2, { x: 1800, y: 1012, h: 270, yaw: -25, captain: 1 }, 1.2);
    ctx.valu.act(t + 1.4, 'nod', 0.8);
    t = ctx.stop(Math.max(tt, t + 2.6));
    // clic 1: la ida (3 meses) y las islas de las especias
    const spz = [...el.querySelectorAll('.spz .sp')];
    ctx.gsap.set(spz, { autoAlpha: 0 });
    setS(ctx, 'globe', t, { l_ams2: 0, hl_amsterdam: 0, voc: 1 }, 0.4);
    cam(ctx, 'globe', t, { lon: 84, lat: 4, dist: 4.6 }, 2.6);
    setS(ctx, 'globe', t + 0.3, { r1: 1 }, 2.6, 'inout');
    setS(ctx, 'globe', t + 0.3, { ship: 1 }, 0.5);
    setS(ctx, 'globe', t + 0.3, { shipU: 1 }, 2.8, 'inout');
    setS(ctx, 'globe', t + 1.4, { l_ida: 1 }, 0.5);
    setS(ctx, 'globe', t + 2.6, { pin_banda: 1 }, 0.6);
    setS(ctx, 'globe', t + 3.0, { l_ida: 0 }, 0.4);
    cam(ctx, 'globe', t + 3.0, { lon: 128.6, lat: -3.6, dist: 2.15 }, 2.0, 'inout');
    setS(ctx, 'globe', t + 3.7, { spices: 1 }, 1.0);
    setS(ctx, 'globe', t + 4.2, { l_banda: 1 }, 0.6);
    setS(ctx, 'globe', t + 4.6, { l_spices: 1 }, 0.5);
    ctx.show(rr[0], t + 0.4, { x: -30, y: 0 });
    ctx.show(spz, t + 3.9, { y: 12, s: 0.85, st: 0.15, ease: 'back.out(2)' });
    ctx.sfx(t + 0.3, 'whoosh'); ctx.sfx(t + 2.7, 'pop'); ctx.sfx(t + 3.9, 'pop');
    t = ctx.stop(t + 5.6);
    // clic 2: cargan el barco, regresan y venden muy caro en Ámsterdam
    setS(ctx, 'globe', t, { l_spices: 0 }, 0.3);
    setS(ctx, 'globe', t + 0.1, { cargo: 1 }, 0.8);
    ctx.sfx(t + 0.3, 'pop');
    setS(ctx, 'globe', t + 1.0, { shipR: 1, shipU: 0 }, 0.01);
    setS(ctx, 'globe', t + 1.0, { l_banda: 0 }, 0.4);
    setS(ctx, 'globe', t + 1.1, { r2: 1 }, 2.6, 'inout');
    setS(ctx, 'globe', t + 1.1, { shipU: 1 }, 2.8, 'inout');
    cam(ctx, 'globe', t + 0.9, { lon: 76, lat: 10, dist: 4.6 }, 2.6);
    setS(ctx, 'globe', t + 2.2, { l_vuelta: 1 }, 0.5);
    setS(ctx, 'globe', t + 3.9, { l_vuelta: 0 }, 0.3);
    cam(ctx, 'globe', t + 3.9, { lon: 5.2, lat: 50.6, dist: 1.85 }, 1.8, 'inout');
    setS(ctx, 'globe', t + 4.5, { market: 1, spices: 0 }, 0.9);
    setS(ctx, 'globe', t + 4.7, { ship: 0, cargo: 0 }, 0.6); // el barco atraca: queda el puesto de especias
    setS(ctx, 'globe', t + 5.0, { l_market: 1 }, 0.5);
    ctx.show(rr[1], t + 0.4, { x: -30, y: 0 });
    ctx.valu.act(t + 4.8, 'cheer', 1.2);
    ctx.sfx(t + 5.0, 'clink');
    t = ctx.stop(t + 6.0);
    // clic 3: el problema — recorrido por puertos, flotas, guerras y piratas
    ctx.hide(r1, t, 0.4);
    setS(ctx, 'globe', t, { l_ida: 0, l_vuelta: 0, l_banda: 0, ship: 0, market: 0, l_market: 0, cargo: 0 }, 0.4);
    setS(ctx, 'globe', t, { voc: 1 }, 0.6);
    ctx.show(prob, t + 0.3, { y: 24 });
    ctx.show(prob.querySelector('h4'), t + 0.3, { y: 10 });
    cam(ctx, 'globe', t, { lon: 22, lat: -27, dist: 2.25, shift: 520 }, 1.6);
    setS(ctx, 'globe', t + 0.6, { ports: 1 }, 0.9);
    setS(ctx, 'globe', t + 1.0, { l_ports: 1 }, 0.4);
    ctx.show(chips[0], t + 0.8, { y: 14, s: 0.9 });
    cam(ctx, 'globe', t + 2.0, { lon: 52, lat: -14, dist: 2.6 }, 1.8);
    setS(ctx, 'globe', t + 2.0, { l_ports: 0 }, 0.3);
    setS(ctx, 'globe', t + 2.4, { fleet: 1, l_fleet: 1 }, 0.9);
    setS(ctx, 'globe', t + 2.9, { pirates: 1, l_pirates: 1 }, 0.9);
    ctx.show(chips[1], t + 2.6, { y: 14, s: 0.9 });
    ctx.show(chips[3], t + 3.1, { y: 14, s: 0.9 });
    cam(ctx, 'globe', t + 4.0, { lon: 84, lat: -4, dist: 2.3 }, 1.6);
    setS(ctx, 'globe', t + 4.0, { l_fleet: 0, l_pirates: 0 }, 0.3);
    setS(ctx, 'globe', t + 4.4, { war: 1, l_war: 1 }, 0.8);
    ctx.show(chips[2], t + 4.6, { y: 14, s: 0.9 });
    ctx.sfx(t + 4.8, 'thump');
    cam(ctx, 'globe', t + 6.0, { lon: 58, lat: -10, dist: 3.5 }, 1.8);
    setS(ctx, 'globe', t + 6.0, { l_war: 0 }, 0.3);
    ctx.show(chips.slice(4), t + 6.2, { y: 14, s: 0.9, st: 0.2 });
    ctx.valu.set(t + 0.3, { brow: -1 }, 0.5);
    ctx.valu.act(t + 4.6, 'shake', 1.0);
    t = ctx.stop(t + 7.0);
    // clic 4: los marineros sin paga → liquidez
    ctx.hide(prob, t, 0.4);
    cam(ctx, 'globe', t, { lon: 4.6, lat: 50.2, dist: 1.62, shift: 470 }, 2.0);
    setS(ctx, 'globe', t, { r1: 0, r2: 0, ship: 0 }, 0.8);
    setS(ctx, 'globe', t + 0.8, { sailors: 1 }, 1.0);
    setS(ctx, 'globe', t + 1.6, { l_angry: 1 }, 0.5);
    ctx.show(crew, t + 0.5, { y: 24 });
    ctx.show(liq, t + 2.2, { y: 20 });
    ctx.valu.act(t + 1.4, 'shake', 1.0);
    ctx.valu.set(t + 2.2, { brow: 0, point: 1, pointAng: 175 }, 0.5);
    ctx.sfx(t + 1.6, 'alarm'); ctx.sfx(t + 2.2, 'chime');
    return ctx.stop(t + 3.0);
  },
};

const s11 = {
  build(ctx, t) {
    const { M } = ctx;
    const el = ctx.scene('s11', 'hist');
    el.innerHTML = titleHTML('La idea genial: acciones', { kick: 'VOC · 1602' }) + `
      <div class="abs bt b0 glass" style="left:96px;top:300px;width:660px;padding:28px 34px;border-radius:26px"><p class="lead">${ml(['Pedirle dinero a cualquier ciudadano.', 'Un comerciante de la época', 'le entrega su oro a la VOC…'])}</p></div>
      <div class="abs bt b0b glass" style="left:96px;top:300px;width:660px;padding:28px 34px;border-radius:26px"><p class="lead">${ml(['…firman un contrato que deja', 'el trato por escrito:'])}</p>
        <p class="h3 t-display" style="margin-top:22px;color:var(--brick)">${ml('Títulos valor')}</p></div>
      <div class="abs bt b1 glass" style="left:96px;top:300px;width:660px;padding:28px 34px;border-radius:26px"><p class="lead">${ml(['…y la VOC le entrega un título:', 'un papel que dice que una parte', 'de la compañía le pertenece.'])}</p>
        <p class="h3 t-display" style="margin-top:26px;color:var(--brick)">${ml(['Acción = un pedazo', 'de la empresa'])}</p></div>
      <div class="abs bt b2 glass" style="left:96px;top:300px;width:660px;padding:28px 34px;border-radius:26px"><span class="chip">${icon('flag', 22)} Agosto de 1602 · primera oferta pública</span>
        <div class="stat" style="position:relative;margin-top:36px"><div class="v num" id="voc-inv">0</div><div class="k">inversionistas</div></div>
        <div class="stat" style="position:relative;margin-top:30px"><div class="v num"><span id="voc-fl">0</span> M</div><div class="k">millones de florines</div></div></div>
      <div class="abs bt b4 glass" style="left:96px;top:300px;width:720px;padding:30px 34px;border-radius:26px"><p class="lead" style="color:#0B2236">${ml(['Con ese dinero la VOC pagó barcos,', 'puertos y tripulaciones', 'antes de zarpar.'])}</p>
        <p class="h3 t-display" style="margin-top:20px;color:#0B4F8A">${ml('Ahora sí: todos con su paga')}</p></div>
      <div class="abs bt b3" style="left:96px;top:300px;width:700px"><div class="rows">
        <div class="row"><div class="ic">${icon('coins', 34)}</div><div><h4>1 · Dividendos</h4><p>Si el viaje salía bien, la ganancia se repartía entre los socios según cuántos pedazos tenía cada uno.</p></div></div>
        <div class="row r2b"><div class="ic">${icon('spark', 34)}</div><div><h4>2 · Plusvalía</h4><p>La empresa pasa de valer 100 a 500 millones: tu pedazo es el mismo porcentaje… pero vale mucho más.</p></div></div></div></div>
      <div class="cert" style="left:1300px;top:150px"><h5>ACCIÓN</h5><p style="text-align:center;font-style:italic;margin-top:6px">Vereenigde Oostindische Compagnie</p>
        <p style="margin-top:16px" contenteditable="true" spellcheck="false">Acción con valor de 20 libras</p><p style="margin-top:6px">a nombre de:</p><div class="sig" contenteditable="true" spellcheck="false">Jose Ricardo Reyes N.</div><div class="seal"></div></div>
      ${fichaHTML('s11', 'Conceptos', terms('s11'))}`;
    ctx.enter(el, t, 0.5);
    ctx.hide(document.querySelector('#sc-s10 .liq'), t, 0.3);
    ctx.hide(document.querySelector('#sc-s10 .crew'), t, 0.3);
    const voc = ctx.sets.voc;
    const CAM0 = { az: -14, el: 8, dist: 12.2, tx: 0.2, ty: 1.75, tz: 0.4, shift: 330, fov: 34 };
    const CAM1 = { az: -4, el: 46, dist: 3.7, tx: 1.25, ty: 1.2, tz: 0.4, shift: 330, fov: 34 };
    const CAM2 = { az: -20, el: 10, dist: 11, tx: 0.0, ty: 1.85, tz: 0.4, shift: 330, fov: 34 };
    const at = (cm) => { const f = proj(voc, VOC_SPOTS.merchant, cm), hd = proj(voc, [VOC_SPOTS.merchant[0], 2.75, VOC_SPOTS.merchant[2]], cm); return { x: f.x, y: f.y, h: Math.round(f.y - hd.y) }; };
    const sw = ctx.curtain(t, '#ffffff', 0.35, 0.12, 0.9);
    useSets(ctx, sw, ['voc'], 0.05);
    setS(ctx, 'voc', sw, { gold: 0, sign1: 0, sign2: 0, stamp: 0, cert: 0, certFly: 0, nod: 0, l_gold: 0, l_contract: 0, l_cert: 0 }, 0.01);
    cam(ctx, 'voc', sw, { ...CAM0, dist: 13.5, az: -26 }, 0.01);
    cam(ctx, 'voc', sw, CAM0, 3.0, 'out');
    let tt = showTitle(ctx, el, t + 0.6);
    const bts = [...el.querySelectorAll('.bt')], cert = el.querySelector('.cert');
    ctx.gsap.set([...bts, cert], { autoAlpha: 0 });
    ctx.M.fromTo(bts[0], { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01, immediateRender: false }, t + 1.0);
    ctx.reveal(bts[0], t + 1.0);
    // VALU comerciante entra por la izquierda y entrega su oro
    const m0 = at(CAM0);
    ctx.valu.set(t, { captain: 0, point: 0, brow: 0 }, 0.4);
    ctx.valu.to(sw, { x: -200, y: m0.y, h: m0.h, yaw: 60 }, 0.01);
    ctx.valu.set(sw, { merchant: 1 }, 0.01);
    ctx.valu.to(sw + 0.3, { x: m0.x, yaw: 35 }, 1.8, 'power2.out');
    ctx.valu.set(sw + 2.1, { point: 1, pointAng: 20 }, 0.5);
    setS(ctx, 'voc', sw + 2.2, { gold: 1 }, 1.8, 'none');
    setS(ctx, 'voc', sw + 3.4, { l_gold: 1 }, 0.5);
    setS(ctx, 'voc', sw + 3.6, { nod: 1 }, 1.0, 'none');
    ctx.valu.set(sw + 3.8, { point: 0 }, 0.5);
    ctx.sfx(sw + 2.8, 'clink'); ctx.sfx(sw + 3.3, 'clink'); ctx.sfx(sw + 3.8, 'clink');
    t = ctx.stop(Math.max(tt, sw + 4.2));
    // clic 1: el contrato (títulos valor)
    beat(ctx, el, '.b0b', t, '.b0');
    setS(ctx, 'voc', t, { l_gold: 0 }, 0.3);
    cam(ctx, 'voc', t, CAM1, 2.0);
    ctx.valu.to(t, { x: 300, y: 1680, h: 920, yaw: 40 }, 1.6);
    setS(ctx, 'voc', t + 1.4, { sign1: 1 }, 1.4, 'none');
    setS(ctx, 'voc', t + 3.0, { sign2: 1 }, 1.3, 'none');
    setS(ctx, 'voc', t + 4.4, { stamp: 1 }, 1.1, 'none');
    setS(ctx, 'voc', t + 4.9, { l_contract: 1 }, 0.5);
    ctx.valu.act(t + 3.0, 'nod', 0.8);
    ctx.sfx(t + 4.95, 'thump');
    t = ctx.stop(t + 5.8);
    // clic 2: la acción (título de propiedad) vuela al comerciante
    beat(ctx, el, '.b1', t, '.b0b');
    setS(ctx, 'voc', t, { l_contract: 0 }, 0.3);
    const m2 = at(CAM2);
    cam(ctx, 'voc', t, CAM2, 1.8);
    ctx.valu.to(t + 0.2, { x: m2.x, y: m2.y, h: m2.h, yaw: 30 }, 1.6);
    setS(ctx, 'voc', t + 0.6, { cert: 1 }, 1.0, 'inout');
    setS(ctx, 'voc', t + 1.4, { l_cert: 1 }, 0.4);
    setS(ctx, 'voc', t + 2.0, { certFly: 1 }, 1.2, 'inout');
    setS(ctx, 'voc', t + 2.0, { l_cert: 0 }, 0.3);
    ctx.valu.act(t + 3.1, 'cheer', 1.2);
    M.fromTo(cert, { autoAlpha: 0, x: -760, y: 420, rotation: -14, scale: 0.3 }, { autoAlpha: 1, x: 0, y: 0, rotation: 3, scale: 1, duration: 1.2, ease: 'back.out(1.3)', immediateRender: false }, t + 3.3);
    setS(ctx, 'voc', t + 3.3, { cert: 0 }, 0.3);
    ctx.sfx(t + 2.0, 'whoosh'); ctx.sfx(t + 3.3, 'chime');
    t = ctx.stop(t + 4.6);
    // clic 3: 1,143 inversionistas · 6.4 M florines
    beat(ctx, el, '.b2', t, '.b1');
    M.to(cert, { x: 120, y: -40, scale: 0.7, autoAlpha: 0, duration: 0.8, ease: 'inout' }, t);
    useSets(ctx, t, ['props'], 0.9);
    setS(ctx, 'props', t, { shield: 0, shieldSpin: 0, coin: 0, chest: 0, bars: 0, lid: 0, dots: 0, dotsOn: 0, pie: 0, pieOut: 0, pieGrow: 0, l_pie: 0, l_slice: 0, layer: 0 }, 0.01);
    cam(ctx, 'props', t, { az: 0, el: 6, dist: 22, ty: 0.2, tx: 0, shift: 330 }, 0.01);
    setS(ctx, 'props', t + 0.4, { dotsOn: 1 }, 0.4);
    setS(ctx, 'props', t + 0.5, { dots: 1 }, 2.4, 'power2.inOut');
    ctx.count(el.querySelector('#voc-inv'), t + 0.5, 0, 1143, 2.4);
    ctx.count(el.querySelector('#voc-fl'), t + 0.7, 0, 6.4, 2.2, 1);
    ctx.valu.to(t, { x: 1800, y: 1012, h: 290, yaw: -20 }, 1.2);
    ctx.sfx(t + 0.5, 'tick'); ctx.sfx(t + 2.9, 'chime');
    t = ctx.stop(t + 3.3);
    // clic 4: la misma escena del viaje… ahora todos con su paga
    beat(ctx, el, '.b4', t, '.b2');
    useSets(ctx, t, ['globe'], 0.9);
    setS(ctx, 'globe', t, { voc: 1, ports: 1, fleet: 1, war: 0, pirates: 0, sailors: 1, mood: 1, l_angry: 0, l_happy: 0, l_ports: 0, l_fleet: 0, l_war: 0, l_pirates: 0, r1: 0, r2: 0, ship: 0, pin_banda: 0, pin_amsterdam: 1, hl_amsterdam: 0 }, 0.01);
    cam(ctx, 'globe', t, { lon: 4.6, lat: 50.2, dist: 1.62, shift: 470, az: 0, el: 0, ty: 0 }, 0.01);
    setS(ctx, 'globe', t + 0.9, { l_happy: 1 }, 0.5);
    cam(ctx, 'globe', t + 0.9, { lon: 3.2, lat: 49.6, dist: 1.5 }, 5.0, 'none');
    ctx.valu.act(t + 0.8, 'cheer', 1.3);
    ctx.sfx(t + 0.9, 'chime'); ctx.sfx(t + 1.2, 'clink');
    t = ctx.stop(t + 4.2);
    // clic 5: dividendos
    beat(ctx, el, '.b3', t, '.b4');
    const r2b = el.querySelector('.r2b');
    ctx.gsap.set(r2b, { autoAlpha: 0 });
    useSets(ctx, t, ['props'], 0.9);
    setS(ctx, 'props', t, { dotsOn: 0, dots: 0 }, 0.01);
    cam(ctx, 'props', t, { az: -10, el: 28, dist: 13, ty: 0.6, shift: 380 }, 0.01);
    cam(ctx, 'props', t + 0.1, { az: -18, el: 22, dist: 12.5 }, 2.4);
    setS(ctx, 'props', t + 0.6, { pie: 1 }, 0.9);
    setS(ctx, 'props', t + 1.3, { pieOut: 1 }, 0.9, 'back.out(2)');
    setS(ctx, 'props', t + 1.4, { l_slice: 1 }, 0.5);
    ctx.sfx(t + 1.3, 'pop');
    t = ctx.stop(t + 2.6);
    // clic 6: plusvalía (100 M → 500 M)
    ctx.show(r2b, t + 0.1, { x: -30, y: 0 });
    setS(ctx, 'props', t + 0.2, { l_pie: 1 }, 0.5);
    cam(ctx, 'props', t + 0.2, { dist: 20, ty: 1.0, el: 24, shift: 300 }, 2.0);
    setS(ctx, 'props', t + 0.6, { pieGrow: 1 }, 2.2, 'inout');
    ctx.valu.act(t + 2.2, 'cheer', 1.2);
    ctx.sfx(t + 2.6, 'chime');
    return ctx.stop(t + 3.2);
  },
};

const s12 = {
  build(ctx, t) {
    const el = ctx.scene('s12', 'hist');
    const items = [
      ['1531', 'Bolsa de Amberes', 'El primer edificio construido para un mercado financiero.'],
      ['1602', 'Bolsa de Ámsterdam', 'La primera bolsa de VALORES del mundo: liquidez para los títulos de la VOC.'],
      ['1771', 'Bolsa de Viena', 'Creada para regular fondos públicos y estatales. <em>1818: primera acción · Beethoven compró ocho.</em>'],
      ['1790', 'Bolsa de Filadelfia', 'La pionera en el continente americano, dos años antes que Nueva York.'],
    ];
    el.innerHTML = `<div class="abs" style="left:96px;top:84px;width:820px"><h2 class="h1 t-display">${ml('Primera bolsa')}</h2>
        <p class="lead p-lead" style="margin-top:22px;width:900px">${ml(['Por la gran demanda y la necesidad de controlar', 'la compraventa de estos títulos, se creó', 'la primera institución que regulara', 'toda esta actividad.'])}</p></div>
      <div class="lpanel tlp glass" style="left:1236px;top:110px;width:630px;height:900px"></div>
      ${items.map(([y, n, p], i) => `<div class="tl-item" style="left:${1286 - (i % 2) * 10}px;top:${128 + i * 222}px"><div class="y">${y}</div><div class="n">${n}</div><p>${p}</p></div>`).join('')}
      ${fichaHTML('s12', 'Para repasar', terms('s12'))}`;
    ctx.enter(el, t, 0.5);
    useSets(ctx, t, ['globe'], 1.0);
    setS(ctx, 'globe', t, { pin_amsterdam: 0, l_ams2: 0, pin_banda: 0, r1: 0, r2: 0, ship: 0, l_ida: 0, l_vuelta: 0, l_banda: 0, voc: 0, ports: 0, fleet: 0, war: 0, pirates: 0, sailors: 0, mood: 0, l_happy: 0, l_angry: 0, hl_amsterdam: 0, hl_amberes: 0, hl_viena: 0, hl_filadelfia: 0, pin_amberes: 0, pin_viena: 0, pin_filadelfia: 0, l_amberes: 0, l_amsterdam: 0, l_viena: 0, l_filadelfia: 0 }, 0.01);
    cam(ctx, 'globe', t, { lon: 10, lat: 44, dist: 6.2, shift: -60, ty: 0.9, az: 0, el: 0 }, 0.01);
    cam(ctx, 'globe', t + 0.3, { shift: -180, dist: 5.4, ty: 0.72 }, 1.6);
    ctx.show(el.querySelector('.tlp'), t + 0.6, { x: 40, y: 0 });
    let tt = ctx.reveal(el.querySelector('h2'), t + 0.4, { d: 1.1 });
    ctx.reveal(el.querySelector('.p-lead'), t + 0.9);
    const tl = [...el.querySelectorAll('.tl-item')];
    ctx.gsap.set(tl, { autoAlpha: 0 });
    ctx.valu.set(t, { point: 0, captain: 0, brow: 0, merchant: 0 }, 0.4);
    ctx.valu.to(t + 0.2, { x: 1130, y: 1010, h: 230, yaw: -10 }, 1.2);
    t = ctx.stop(Math.max(tt, t + 2.4));
    // la cámara viaja y se acerca a cada ciudad; el país se resalta con discreción
    const stops = [
      { k: 'amberes', g: { lon: 4.4, lat: 51.0, dist: 1.5, ty: 0, shift: -300 } },
      { k: 'amsterdam', g: { lon: 4.9, lat: 52.2, dist: 1.42, ty: 0, shift: -300 } },
      { k: 'viena', g: { lon: 15.6, lat: 48.0, dist: 1.5, ty: 0, shift: -300 } },
      { k: 'filadelfia', g: { lon: -75.2, lat: 39.8, dist: 1.5, ty: 0, shift: -300 }, hop: { lon: -36, lat: 47, dist: 3.4 } },
    ];
    stops.forEach((s, i) => {
      if (i === 0) ctx.conceal(el.querySelector('.p-lead'), t);
      const prev = stops[i - 1];
      if (prev) setS(ctx, 'globe', t, { ['hl_' + prev.k]: 0, ['l_' + prev.k]: 0 }, 0.5);
      let ta = t;
      if (s.hop) { cam(ctx, 'globe', t, s.hop, 1.3, 'power2.in'); ta = t + 1.3; cam(ctx, 'globe', ta, s.g, 1.6, 'power3.out'); }
      else cam(ctx, 'globe', t, s.g, i === 0 ? 2.2 : 1.8);
      const tp = ta + (s.hop ? 1.0 : 1.0);
      setS(ctx, 'globe', tp, { ['pin_' + s.k]: 1 }, 0.8);
      setS(ctx, 'globe', tp + 0.2, { ['hl_' + s.k]: 1 }, 0.9);
      setS(ctx, 'globe', tp + 0.4, { ['l_' + s.k]: 1 }, 0.5);
      ctx.show(tl[i], t + 0.3, { x: 40, y: 0 });
      if (i > 0) ctx.dim(tl[i - 1], t + 0.3, 0.55);
      ctx.sfx(tp, 'pop');
      if (i === 3) ctx.valu.act(tp + 0.4, 'wave', 1.4);
      else ctx.valu.act(tp + 0.2, 'nod', 0.7);
      t = ctx.stop(tp + 1.4);
    });
    // al salir: vista general con las cuatro bolsas
    return t;
  },
};

const s13 = {
  build(ctx, t) {
    const { M } = ctx;
    const el = ctx.scene('s13', 'hist');
    const it = [
      ['Crisis de 1792', 'Especulación desmedida con bonos y acciones del Banco de los EE. UU.; William Duer pidió prestado para acaparar el mercado y en marzo vino el crac.'],
      ['Acuerdo de Buttonwood', '17 de mayo de 1792: 24 corredores firman un pacto frente al 68 de Wall Street, bajo un sicomoro.'],
      ['Las dos reglas', '① Comerciar solo entre ellos (fuera intermediarios sin licencia). ② Comisión mínima fija de 0.25 %.'],
      ['El «asiento»', '1793: Tontine Coffee House. 1817: bolsa formal; se pujaba a viva voz desde asientos fijos. Tener asiento = ser miembro.'],
    ];
    el.innerHTML = `<div class="ribbon" style="left:96px;top:60px"><span class="mask"><span class="ln">Mercados globales: el pánico, el sicomoro y el pacto</span></span></div>
      <div class="scroll" style="left:1290px;top:170px;width:560px;height:840px"><h3>La narrativa del acuerdo</h3>
        ${it.map(([h, p], i) => `<div class="it"><div class="nn">${i + 1}</div><div><h4>${h}</h4><p>${p}</p></div></div>`).join('')}</div>
      <div class="abs trio" style="left:96px;top:180px;display:flex;gap:12px">${['Un pánico', 'Un árbol', 'Un pacto'].map((x) => `<span class="chip">${x}</span>`).join('')}</div>
      ${fichaHTML('s13', 'Conceptos', terms('s13'))}`;
    ctx.palette(t, PAL.hist, 1.0);
    ctx.enter(el, t, 0.5);
    const sw = ctx.curtain(t, '#ffffff', 0.35, 0.1, 0.9);
    useSets(ctx, sw, ['tree'], 0.05);
    setS(ctx, 'tree', sw, { brokers: 0, mood: 0, chairs: 0, sit: 0, doc: 0, l_tree: 0, l_doc: 0, l_brokers: 0 }, 0.01);
    // plano de calle a ras del empedrado, entre faroles y carretas → la grúa sube y revela el sicomoro
    cam(ctx, 'tree', sw, { az: 64, el: 2.5, dist: 26, ty: 2.0, tx: -9, tz: -6, fov: 32, shift: -300 }, 0.01);
    cam(ctx, 'tree', sw + 0.2, { az: 16, el: 13, dist: 31, ty: 4.2, tx: 0.6, tz: 0 }, 3.4, 'inout');
    const rib = el.querySelector('.ribbon'), scroll = el.querySelector('.scroll'), its = [...el.querySelectorAll('.scroll .it')];
    M.fromTo(rib, { clipPath: 'inset(0 50% 0 50%)' }, { clipPath: 'inset(0 0% 0 0%)', duration: 1.0, ease: 'inout', immediateRender: false }, t + 0.5);
    let tt = ctx.reveal(rib, t + 0.9);
    ctx.show(scroll, t + 0.9, { x: 60, y: 0 });
    ctx.gsap.set(its, { autoAlpha: 0 });
    ctx.show([...el.querySelectorAll('.trio .chip')], t + 1.4, { y: 14, st: 0.15 });
    ctx.valu.to(t + 0.2, { x: 1170, y: 1010, h: 250, yaw: -20, point: 0 }, 1.2);
    t = ctx.stop(Math.max(tt, t + 2.6));
    // clic 1: el pánico de 1792
    ctx.hide(el.querySelector('.trio'), t, 0.3);
    setS(ctx, 'tree', t, { mood: 1 }, 1.4, 'inout');
    // dolly-zoom: la cámara se acerca mientras el lente se abre (vértigo del crac); vuelan los papeles
    cam(ctx, 'tree', t, { az: 2, el: 8, dist: 20, ty: 4.6, fov: 40 }, 1.5, 'inout');
    ctx.palette(t, ['#5b2a22', '#8a3a2a', '#2e1512', '#6b2f24'], 1.2);
    ctx.show(its[0], t + 0.3, { x: 30, y: 0 });
    ctx.valu.set(t + 0.4, { brow: -1 }, 0.5);
    ctx.valu.act(t + 0.5, 'shake', 1.1);
    ctx.sfx(t + 0.3, 'alarm');
    t = ctx.stop(t + 2.2);
    // clic 2: sicomoro y 24 firmas
    setS(ctx, 'tree', t, { mood: 0 }, 1.2, 'inout');
    cam(ctx, 'tree', t, { az: 18, el: 18, dist: 31, ty: 3.6, fov: 32 }, 2.0);
    cam(ctx, 'tree', t + 2.0, { dist: 28, tx: 1.0 }, 1.6, 'inout');
    ctx.palette(t, PAL.hist, 1.2);
    setS(ctx, 'tree', t + 0.2, { l_tree: 1 }, 0.5);
    setS(ctx, 'tree', t + 0.3, { brokers: 1, l_brokers: 1 }, 2.2, 'none');
    setS(ctx, 'tree', t + 1.4, { doc: 1, l_doc: 1 }, 0.6);
    M.to(its[0], { opacity: 0.45, duration: 0.5 }, t);
    ctx.show(its[1], t + 0.3, { x: 30, y: 0 });
    ctx.valu.set(t + 0.2, { brow: 0 }, 0.4);
    ctx.valu.act(t + 2.0, 'nod', 0.8);
    ctx.sfx(t + 1.4, 'chime');
    t = ctx.stop(t + 2.8);
    // clic 3: las dos reglas
    setS(ctx, 'tree', t, { l_tree: 0, l_doc: 0 }, 0.4);
    M.to(its[1], { opacity: 0.45, duration: 0.5 }, t);
    ctx.show(its[2], t + 0.2, { x: 30, y: 0 });
    // primer plano del acuerdo sobre el barril
    cam(ctx, 'tree', t, { az: 4, el: 26, dist: 13.5, ty: 1.0, tx: 1.4, tz: 2.2 }, 1.8);
    ctx.valu.set(t + 0.3, { point: 1, pointAng: 10 }, 0.5);
    t = ctx.stop(t + 1.8);
    // clic 4: el asiento
    M.to(its[2], { opacity: 0.45, duration: 0.5 }, t);
    ctx.show(its[3], t + 0.2, { x: 30, y: 0 });
    ctx.valu.set(t, { point: 0 }, 0.3);
    setS(ctx, 'tree', t + 0.2, { l_brokers: 0 }, 0.3);
    setS(ctx, 'tree', t + 0.3, { chairs: 1 }, 1.2, 'none');
    setS(ctx, 'tree', t + 1.2, { sit: 1 }, 0.8, 'inout');
    cam(ctx, 'tree', t, { az: 34, el: 20, dist: 29, ty: 3.6, tx: 0.6, tz: 0 }, 2.2);
    ctx.sfx(t + 1.2, 'thump');
    return ctx.stop(t + 2.6);
  },
};

const s14 = {
  build(ctx, t) {
    const { M } = ctx;
    const el = ctx.scene('s14', 'hist');
    const cards = [
      ['1894 – 1895', 'Manuel Algara y Camilo Arriaga fundan la Bolsa Nacional en Plateros No. 9 (hoy Madero). En 1895 se fusiona con la Bolsa de México de Francisco A. Llerena.'],
      ['1933', 'Ley Reglamentaria de Bolsas: la bolsa queda supervisada por la Comisión Nacional de Valores.'],
      ['1975', 'La Ley del Mercado de Valores une a las bolsas de Monterrey y Guadalajara: nace la Bolsa Mexicana de Valores.'],
      ['1990', 'Centro Bursátil en Paseo de la Reforma 255: las pantallas electrónicas sustituyen los gritos de viva voz.'],
      ['2005 – 2008', 'Las Siefores (ahorro para el retiro) entran al mercado. En 2008 la BMV sale a bolsa: su IPO la compran más de <b class="num" id="bmv-n">13,700</b> inversionistas locales.'],
    ];
    el.innerHTML = `<div class="lpanel" style="left:60px;top:44px;width:1030px;height:246px"></div><div class="abs" style="left:96px;top:70px;width:1000px"><h2 class="h3 t-display" style="font-size:56px">${ml(['La Bolsa Mexicana:', 'de la calle Plateros a Paseo de la Reforma'])}</h2></div>
      ${cards.map(([y, p], i) => `<div class="card mx${i}" style="left:96px;top:auto;bottom:90px;width:660px"><div class="yr">${y}</div><p>${p}</p></div>`).join('')}`;
    ctx.enter(el, t, 0.5);
    const sw = ctx.curtain(t, '#ffffff', 0.35, 0.1, 0.9);
    useSets(ctx, sw, ['avenue'], 0.05);
    const L = { l_m0: 0, l_m1: 0, l_m2: 0, l_m3: 0, l_m4: 0, l_bmv: 0 };
    setS(ctx, 'avenue', sw, { s: 0, modern: 0, dome: 0, fov: 40, shift: -140, ...L }, 0.01);
    const at = (i) => Math.max(0, MILES[i] - 0.055);
    setS(ctx, 'avenue', sw, { s: at(0) }, 2.0, 'inout');
    setS(ctx, 'avenue', sw + 1.4, { l_m0: 1 }, 0.5);
    let tt = ctx.reveal(el.querySelector('h2'), t + 0.4);
    const cs = [...el.querySelectorAll('.card')];
    ctx.gsap.set(cs, { autoAlpha: 0 });
    ctx.show(cs[0], t + 1.3, { y: 30 });
    ctx.valu.set(t, { point: 0, brow: 0 }, 0.3);
    ctx.valu.to(t + 0.2, { x: 1790, y: 1010, h: 250, yaw: -30 }, 1.2);
    t = ctx.stop(Math.max(tt, t + 2.6));
    for (let i = 1; i < 5; i++) {
      setS(ctx, 'avenue', t, { ['l_m' + (i - 1)]: 0 }, 0.3);
      setS(ctx, 'avenue', t + 0.1, { s: at(i) }, 2.4, 'inout');
      if (i >= 2) setS(ctx, 'avenue', t + 0.1, { modern: [0, 0, 0.35, 0.75, 1][i] }, 2.2, 'inout');
      if (i === 3) ctx.palette(t + 0.3, PAL.modern, 2.0);
      setS(ctx, 'avenue', t + 1.9, { ['l_m' + i]: 1 }, 0.5);
      ctx.hide(cs[i - 1], t, 0.35);
      ctx.show(cs[i], t + 1.2, { y: 30 });
      ctx.valu.act(t + 0.1, 'bounce', 2.0);
      ctx.sfx(t + 0.1, 'whoosh');
      if (i === 4) {
        setS(ctx, 'avenue', t + 0.9, { dome: 1, fov: 57, shift: 240 }, 2.6, 'inout');
        setS(ctx, 'avenue', t + 2.6, { l_bmv: 1, l_m4: 0 }, 0.6);
        ctx.count(el.querySelector('#bmv-n'), t + 1.4, 0, 13700, 1.6);
        ctx.valu.act(t + 2.8, 'cheer', 1.2);
        t = ctx.stop(t + 3.8);
      } else t = ctx.stop(t + 2.7);
    }
    return t;
  },
};

export default { s06, s07, s08, s09, s10, s11, s12, s13, s14 };
