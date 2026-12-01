// Bloque 2 · Daniel: el origen (globo con México por estados), producción en 12 etapas, inocuidad.
import { ml, lt, icon } from '../ui.js';
import { forms, seal } from '../art.js';
import { ICON } from '../stations.js';

export const s05 = {
  id: 's05',
  mount(el) {
    el.innerHTML = `
    <div class="scrim-l" style="width:1000px"></div>
    <div class="a on-dark" style="left:96px;top:110px;width:720px">
      <h2 class="disp" style="font-size:96px">${ml(['El origen'])}</h2>
      <p class="lead soft" style="margin-top:22px">${ml(['La planta está en Zamora, donde', 'se concentra la fresa de Michoacán.'])}</p>
      <div class="rows" style="margin-top:46px">
        <div class="row r1">${icon('leaf')}<div>${ml(['<b>Fresa y guayaba de Michoacán</b>', '<span>Cooperativas de Zamora y Los Reyes;</span>', '<span>trayectos cortos para fruta perecedera.</span>'])}</div></div>
        <div class="row r2">${icon('fridge')}<div>${ml(['<b>Mango Ataulfo del Soconusco</b>', '<span>Transporte refrigerado desde Chiapas;</span>', '<span>pulpa congelada para todo el año.</span>'])}</div></div>
        <div class="row r3">${icon('arrows')}<div>${ml(['<b>Alternativa de abasto</b>', '<span>Baja California y Guanajuato, los otros</span>', '<span>grandes productores de fresa del país.</span>'])}</div></div>
      </div>
      <p class="body soft r4" style="margin-top:34px;font-size:27px">${ml(['Al llegar: pesaje y número de lote, inspección,', 'cámara fría o almacén seco y rotación PEPS.'])}</p>
    </div>
    ${lt('daniel')}`;
  },
  build(ctx, t0) {
    const { M, gsap, G, GL } = ctx, el = this.el, s4 = ctx.scene('s04');
    // relevo: el hexágono «Tonalli» se encoge hasta volverse el punto de Zamora y el globo aparece debajo
    const hc = s4.querySelector('.hc');
    ctx.conceal(s4.querySelector('.q'), t0);
    M.to(s4.querySelectorAll('.hv'), { autoAlpha: 0, scale: 0.9, duration: 0.5, stagger: 0.03 }, t0);
    M.to(hc, { scale: 0.06, x: 600, y: 40, duration: 1.3, ease: 'inout' }, t0 + 0.2);
    M.to(hc, { autoAlpha: 0, duration: 0.3 }, t0 + 1.3);
    ctx.palette(t0, 1.4, 'crema', 'oceano');
    Object.assign(G, { lon: -70, lat: 25, dist: 4.2, tilt: 0, shift: 330, follow: 0 });
    ctx.on3d(ctx.globe, t0 + 0.3);
    M.to(G, { lon: -101, lat: 19.2, dist: 1.5, tilt: 30, duration: 3.0, ease: 'inout' }, t0 + 0.3);
    M.to(G, { mx: 1, mxLines: 1, duration: 1.2, ease: 'power2.out' }, t0 + 2.0);
    M.to(GL, { zamora: 1, duration: 0.6 }, t0 + 2.4);
    ctx.sceneOff(s4, t0 + 1.6); ctx.sceneOn(el, t0 + 1.2);
    const rows = el.querySelectorAll('.row');
    ctx.reveal(el.querySelector('h2'), t0 + 1.4);
    ctx.reveal(el.querySelector('.lead'), t0 + 1.7);
    ctx.lowerThird(el, t0 + 2.2);
    let t = t0 + 3.6; ctx.stop(t, 4, 0);
    // fresa y guayaba
    t += 0.06;
    M.to(G, { lon: -101.6, lat: 19.5, dist: 1.25, tilt: 34, duration: 1.8, ease: 'inout' }, t);
    M.to(G, { fresa: 1, duration: 1.6, ease: 'power1.inOut' }, t + 0.5);
    M.to(G, { guayaba: 1, duration: 1.9, ease: 'power1.inOut' }, t + 0.7);
    M.to(GL, { losReyes: 1, zitacuaro: 1, duration: 0.6, stagger: 0.2 }, t + 0.9);
    ctx.reveal(rows[0], t + 0.3, { stagger: 0.06 });
    t += 2.9; ctx.stop(t, 4, 1);
    // mango desde Chiapas
    t += 0.06;
    M.to(G, { lon: -97.2, lat: 18.0, dist: 1.6, tilt: 28, duration: 2.0, ease: 'inout' }, t);
    M.to(GL, { losReyes: 0, zitacuaro: 0, duration: 0.5 }, t);
    ctx.hideLT(el, t);
    M.to(G, { mango: 1, duration: 2.6, ease: 'power1.inOut' }, t + 0.5);
    M.to(GL, { soconusco: 1, duration: 0.6 }, t + 0.6);
    ctx.reveal(rows[1], t + 0.3, { stagger: 0.06 });
    t += 3.4; ctx.stop(t, 4, 2);
    // alternativas y recepción
    t += 0.06;
    M.to(G, { lon: -102.5, lat: 22.5, dist: 2.0, tilt: 24, duration: 2.0, ease: 'inout' }, t);
    M.to(G, { altGto: 1, altBc: 1, duration: 2.4, ease: 'power1.inOut', stagger: 0.3 }, t + 0.5);
    M.to(GL, { irapuato: 1, sanQuintin: 1, duration: 0.6, stagger: 0.3 }, t + 0.8);
    ctx.reveal(rows[2], t + 0.3, { stagger: 0.06 });
    ctx.reveal(el.querySelector('.r4'), t + 1.0, { stagger: 0.06 });
    t += 3.2; ctx.stop(t, 4, 3);
    return t;
  },
};

// ---- producción: 12 estaciones ----
const PH = { 1: ['#4C7A34', 'recepción y preparación'], 2: ['#D8791B', 'formulación'], 3: ['#B2122F', 'cocción y envasado'], 4: ['#B84A66', 'cierre y control'], 5: ['#7A5A4D', 'empaque'] };
const ST = [
  ['Recepción y pesaje', 'Inspección y lote', 1], ['Selección y lavado', 'Agua potable', 1], ['Desinfección', 'Control de residuos', 1], ['Corte o despulpado', 'Fresa en corte; mango y guayaba en pulpa', 1],
  ['Formulación', 'Fruta, azúcar, pectina y ácido cítrico', 2], ['Cocción', 'Hasta unos 65 °Brix', 3], ['Llenado en caliente', '300 g netos', 3], ['Cierre e inversión', 'Vacío y tapa estéril', 3],
  ['Enfriamiento', 'Gradual, sin choque térmico', 4], ['Control de calidad', '°Brix, pH, vacío y sellado', 4], ['Etiquetado y encartonado', 'Etiqueta en ruso, 12 por caja', 5], ['Paletizado y almacén', 'Tarima NOM-144, rotación PEPS', 5],
];
const X0 = 300, DX = 360, DISC = 190, DY = 380, BELT = 856, TRAV = 170;
const sx = (i) => X0 + i * DX; // centro de la estación i (en la cinta)
const camFor = (i) => Math.max(0, sx(i) - 960);

export const s06 = {
  id: 's06',
  mount(el) {
    const W = sx(11) + 600;
    el.innerHTML = `
    <div class="a on-light head" style="left:96px;top:56px;width:1500px">
      <h2 class="disp" style="font-size:80px">${ml(['De la fruta al frasco'])}</h2>
      <p class="body phase" style="margin-top:10px;font-weight:600;height:44px;position:relative">${[1, 2, 3, 4, 5].map((k) => `<span class="mask pz pz${k}" style="position:absolute;left:0;top:0"><span class="ln" style="color:${PH[k][0]}">Fase ${k} de 5: ${PH[k][1]}</span></span>`).join('')}</p>
    </div>
    <div class="a cam" style="left:0;top:0;width:${W}px;height:1080px">
      ${ST.map((s, i) => `<div class="a seg" style="left:${sx(i) - DX / 2}px;top:${BELT}px;width:${DX}px;height:30px;background:${PH[s[2]][0]};${i === 0 ? 'border-radius:15px 0 0 15px;' : ''}${i === 11 ? 'border-radius:0 15px 15px 0;' : ''}"></div>`).join('')}
      <div class="a" style="left:0;top:${BELT + 11}px;width:${W}px;height:8px;opacity:.35;background:repeating-linear-gradient(90deg,#FFF7EC 0 26px,transparent 26px 58px)"></div>
      ${ST.map((s, i) => `
      <div class="a st on-light" data-i="${i}" style="left:${sx(i) - 160}px;top:${DY - DISC / 2 - 46}px;width:320px;text-align:center">
        <span class="data" style="font-size:24px;color:${PH[s[2]][0]}">${String(i + 1).padStart(2, '0')}</span>
        <div class="disc" style="margin:8px auto 0;width:${DISC}px;height:${DISC}px;border-radius:50%;background:${PH[s[2]][0]};display:flex;align-items:center;justify-content:center;box-shadow:0 18px 30px -18px rgba(58,31,26,.6)">${ICON[i].replace('<svg ', '<svg style="width:170px;height:92px;display:block" ')}</div>
        <b style="display:block;font-family:Alegreya;font-weight:700;font-size:32px;line-height:1.08;margin-top:18px;color:var(--cafe-o)">${s[0]}</b>
        <span style="display:block;font-size:24px;line-height:1.3;margin-top:8px;color:#6A4A3E;padding:0 8px">${s[1]}</span>
      </div>`).join('')}
      <div class="a trav" style="left:0;top:${BELT - TRAV + 8}px;width:${TRAV}px;height:${TRAV}px">
        ${['crate', 'pulp', 'pot', 'jar', 'box', 'pallet'].map((k) => `<div class="a f f-${k}" style="left:0;top:0;width:${TRAV}px;height:${TRAV}px">${forms[k]}</div>`).join('')}
        <div class="a ring" style="left:35px;top:35px;width:100px;height:100px;border-radius:50%;border:6px solid var(--ambar-c);opacity:0"></div>
      </div>
      <div class="notes"></div>
    </div>`;
  },
  build(ctx, t0) {
    const { M, gsap, G } = ctx, el = this.el, s5 = ctx.scene('s05');
    const cam = el.querySelector('.cam'), trav = el.querySelector('.trav'), ring = el.querySelector('.ring');
    const sts = [...el.querySelectorAll('.st')], segs = [...el.querySelectorAll('.seg')];
    const form = (k) => el.querySelector('.f-' + k);
    gsap.set(el.querySelectorAll('.f'), { autoAlpha: 0, scale: 0.9 }); gsap.set(form('crate'), { autoAlpha: 1, scale: 1 });
    gsap.set(trav, { x: sx(0) - TRAV / 2 - 500, autoAlpha: 0 });
    gsap.set(sts, { autoAlpha: 0, y: 30 }); gsap.set(segs, { scaleX: 0, transformOrigin: '0 50%' });
    // relevo: el globo se aleja; la línea de Michoacán se vuelve la cinta de producción
    ctx.conceal(s5, t0);
    M.to(ctx.G, { dist: 3.2, tilt: 0, duration: 1.3, ease: 'inout' }, t0);
    ctx.on3d(ctx.globe, t0 + 1.2, 0);
    ctx.palette(t0 + 0.2, 1.2, 'oceano', 'crema');
    ctx.sceneOff(s5, t0 + 1.0); ctx.sceneOn(el, t0 + 0.6);
    M.to(segs, { scaleX: 1, duration: 0.5, ease: 'none', stagger: 0.07 }, t0 + 0.7);
    M.to(sts.slice(0, 4), { autoAlpha: 1, y: 0, duration: 0.8, ease: 'out', stagger: (i) => [0, 0.07, 0.12, 0.16][i] }, t0 + 1.0);
    M.to(sts.slice(4), { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.04 }, t0 + 1.4);
    ctx.reveal(el.querySelector('.head h2'), t0 + 0.9);
    M.to(trav, { autoAlpha: 1, x: sx(0) - TRAV / 2, duration: 1.4, ease: 'out' }, t0 + 1.5);
    let t = t0 + 3.2; ctx.stop(t, 5, 0);

    const swap = (a, b, tt) => {
      M.to(form(a), { scale: 0.9, autoAlpha: 0, filter: 'blur(6px)', duration: 0.3, ease: 'power2.out' }, tt);
      M.fromTo(form(b), { scale: 0.9, autoAlpha: 0, filter: 'blur(6px)' }, { scale: 1, autoAlpha: 1, filter: 'blur(0px)', duration: 0.55, ease: 'back.out(1.8)', immediateRender: false }, tt + 0.18);
      M.fromTo(ring, { scale: 0.9, autoAlpha: 0.9 }, { scale: 2.4, autoAlpha: 0, duration: 0.7, ease: 'out', immediateRender: false }, tt + 0.15);
    };
    const act = (i, tt) => {
      const c = sts[i], q = (s) => [...c.querySelectorAll(s)], disc = c.querySelector('.disc');
      M.to(disc, { scale: 1.08, duration: 0.22, yoyo: true, repeat: 1, ease: 'power2.out' }, tt);
      switch (i) {
        case 0: M.to(q('.b'), { rotation: 70, duration: 0.5, ease: 'back.out(3)' }, tt).to(q('.b'), { rotation: 50, duration: 0.4 }, tt + 0.5); break;
        case 1: M.fromTo(q('.a'), { y: 20, autoAlpha: 0 }, { y: -26, autoAlpha: 0.9, duration: 0.8, stagger: 0.1, ease: 'sine.out', immediateRender: false }, tt); break;
        case 2: M.fromTo(q('.d'), { y: -34, autoAlpha: 0 }, { y: 28, autoAlpha: 1, duration: 0.55, stagger: 0.12, immediateRender: false }, tt).fromTo(q('.b'), { scale: 0.9, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.5, ease: 'back.out(3)', transformOrigin: '50% 50%', immediateRender: false }, tt + 0.5); break;
        case 3: M.to(q('.b'), { rotation: 28, y: 36, duration: 0.35, yoyo: true, repeat: 1 }, tt).to(q('.a'), { scaleX: 1.35, scaleY: 0.6, duration: 0.3 }, tt + 0.35); break;
        case 4: M.fromTo(q('.a'), { y: -30, autoAlpha: 0 }, { y: 80, autoAlpha: 1, duration: 0.6, stagger: 0.12, ease: 'power2.in', immediateRender: false }, tt); break;
        case 5: M.fromTo(q('.a'), { y: 6, scale: 0.9 }, { y: -14, scale: 1.3, duration: 0.55, stagger: 0.14, yoyo: true, repeat: 1, transformOrigin: '50% 50%', immediateRender: false }, tt).fromTo(q('.b'), { autoAlpha: 0, y: 14 }, { autoAlpha: 0.7, y: -8, duration: 0.7, stagger: 0.12, immediateRender: false }, tt + 0.1); break;
        case 6: M.to(q('.a'), { attr: { y: 40 }, duration: 0.95, ease: 'power1.inOut' }, tt); break;
        case 7: M.to(q('.a'), { y: 28, duration: 0.45, ease: 'bounce.out' }, tt).to(q('.b'), { autoAlpha: 0.9, scale: 1.25, transformOrigin: '50% 50%', duration: 0.45 }, tt + 0.35); break;
        case 8: M.to(q('.a'), { rotation: 180, duration: 0.9, ease: 'inout', transformOrigin: '50% 50%' }, tt); break;
        case 9: M.to(q('.a'), { x: 24, duration: 0.4, yoyo: true, repeat: 1 }, tt).to(q('.b'), { autoAlpha: 1, duration: 0.4 }, tt + 0.5); break;
        case 10: M.fromTo(q('.a'), { x: 70, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 0.5, immediateRender: false }, tt).to(q('.b'), { autoAlpha: 1, y: -6, duration: 0.5, ease: 'back.out(2)' }, tt + 0.5); break;
        case 11: M.fromTo(q('.a'), { y: -90, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.5, stagger: 0.08, ease: 'bounce.out', immediateRender: false }, tt); break;
      }
    };
    // anotaciones a mano alzada sobre la estación
    const note = (txt, i, tt) => {
      const d = document.createElement('div');
      d.className = 'a';
      d.style.cssText = `left:${sx(i) + 40}px;top:${BELT - 250}px;font-family:Alegreya;font-style:italic;font-weight:700;font-size:34px;color:var(--fresa);white-space:nowrap;opacity:0;visibility:hidden`;
      d.innerHTML = `<svg width="60" height="40" viewBox="0 0 60 40" style="position:absolute;left:-58px;top:22px"><path d="M56 6 C 30 4, 14 14, 6 34" fill="none" stroke="#B2122F" stroke-width="2.5" stroke-linecap="round"/><path d="M2 26 L6 35 L14 29" fill="none" stroke="#B2122F" stroke-width="2.5" stroke-linecap="round"/></svg>${txt}`;
      el.querySelector('.notes').appendChild(d);
      M.fromTo(d, { autoAlpha: 0, y: 10, rotation: -2 }, { autoAlpha: 1, y: 0, rotation: -2, duration: 0.6, ease: 'out', immediateRender: false }, tt);
      M.to(d, { autoAlpha: 0, duration: 0.4 }, tt + 2.6);
    };
    const phases = [[0, 3], [4, 4], [5, 7], [8, 9], [10, 11]];
    const swaps = { 3: ['crate', 'pulp'], 5: ['pulp', 'pot'], 6: ['pot', 'jar'], 10: ['jar', 'box'], 11: ['box', 'pallet'] };
    const pz = [...el.querySelectorAll('.pz')];
    phases.forEach(([a, b], pi) => {
      t += 0.06;
      if (pi > 0) ctx.conceal(pz[pi - 1], t, { dur: 0.3 });
      ctx.reveal(pz[pi], t + 0.15, { blur: 3 });
      for (let i = a; i <= b; i++) {
        if (i > 0) {
          M.to(trav, { x: sx(i) - TRAV / 2, duration: 0.9, ease: 'inout' }, t);
          M.to(cam, { x: -camFor(i), duration: 1.0, ease: 'inout' }, t);
          t += 0.85;
        }
        act(i, t);
        if (swaps[i]) swap(swaps[i][0], swaps[i][1], t + 0.3);
        if (i === 4) note('≥ 45 % de fruta en fresa', 4, t + 0.5);
        if (i === 5) note('≈ 65 °Brix', 5, t + 0.3);
        if (i === 10) note('12 frascos por caja', 10, t + 0.4);
        t += 1.0;
      }
      t += 0.4; ctx.stop(t, 5, pi + 1);
    });
    this.discX = sx(11) - camFor(11); this.discY = DY;
    return t;
  },
};

const SEALS = [
  { id: 'cof', top: 'AVISO SANITARIO', mid: 'COFEPRIS', bot: '', c: '#7E0C20', x: 1370, y: 330, r: -8 },
  { id: 'n251', top: 'HIGIENE ALIMENTARIA', mid: 'NOM-251', bot: 'SSA1-2009', c: '#B2122F', x: 1690, y: 360, r: 6 },
  { id: 'n130', top: 'ENVASE HERMÉTICO', mid: 'NOM-130', bot: 'SSA1-1995', c: '#4C7A34', x: 1370, y: 700, r: 5 },
  { id: 'haccp', top: 'CONTROL DE RIESGOS', mid: 'HACCP', bot: 'PUNTOS CRÍTICOS', c: '#D8791B', x: 1690, y: 720, r: -6 },
];

export const s07 = {
  id: 's07',
  mount(el) {
    el.innerHTML = `
    <div class="a on-dark" style="left:96px;top:110px;width:640px">
      <h2 class="disp" style="font-size:88px">${ml(['Inocuidad', 'en cada lote'])}</h2>
      <div class="rows" style="margin-top:50px">
        <div class="row l1">${icon('law')}<div>${ml(['<b>Ley General de Salud</b>', '<span>Aviso de funcionamiento</span>', '<span>ante COFEPRIS.</span>'])}</div></div>
        <div class="row l2">${icon('shield')}<div>${ml(['<b>NOM-251 y NOM-130</b>', '<span>Higiene en el proceso y alimentos</span>', '<span>en envase hermético.</span>'])}</div></div>
        <div class="row l3">${icon('check')}<div>${ml(['<b>Referencia para Rusia</b>', '<span>Codex CXS 296-2009</span>', '<span>y GOST 31712-2012.</span>'])}</div></div>
      </div>
    </div>
    ${SEALS.map((s) => `<div class="a sl" style="left:${s.x - 140}px;top:${s.y - 140}px;width:280px;height:280px">${seal(s.id, s.top, s.mid, s.bot, s.c).replace('<svg ', '<svg width="280" height="280" ')}<div class="a rip" style="left:0;top:0;width:280px;height:280px;border-radius:50%;border:5px solid var(--ambar-c);opacity:0"></div></div>`).join('')}`;
  },
  build(ctx, t0) {
    const { M, gsap } = ctx, el = this.el, s6 = ctx.scene('s06'), mod6 = this;
    const seals = [...el.querySelectorAll('.sl')], rows = el.querySelectorAll('.row');
    gsap.set(seals, { autoAlpha: 0 });
    // relevo: el disco de la última estación crece hasta cubrir la pantalla y se vuelve la noche
    const fx = document.querySelector('#fx');
    const ficha = document.createElement('div'); ficha.className = 'a';
    ficha.style.cssText = 'left:0;top:0;width:190px;height:190px;border-radius:50%;background:#7A5A4D;visibility:hidden;opacity:0';
    fx.appendChild(ficha);
    const cx = 960, cy = 380;
    M.set(ficha, { autoAlpha: 1, x: cx - 95, y: cy - 95, scale: 1 }, t0);
    M.to(ficha, { scale: 24, backgroundColor: '#2A1411', duration: 1.2, ease: 'inout' }, t0 + 0.1);
    ctx.sceneOff(s6, t0 + 0.8);
    ctx.palette(t0 + 0.3, 0.9, 'crema', 'noche');
    ctx.sceneOn(el, t0 + 1.0);
    M.to(ficha, { autoAlpha: 0, duration: 0.8 }, t0 + 1.2);
    // el frasco de fresa reaparece en 3D, ya con su etiqueta en ruso
    ctx.on3d(ctx.jars, t0 + 1.0);
    M.set(ctx.J.fresa, { x: 880, y: 1500, h: 660, ry: -200, rz: 0, rx: 0 }, t0 + 1.0);
    ctx.jar('fresa', { y: 560, ry: -10 }, t0 + 1.1, 2.0, 'out');
    const stamp = (i, tt) => {
      const s = seals[i], rip = s.querySelector('.rip');
      M.fromTo(s, { scale: 1.9, rotation: -22, autoAlpha: 0 }, { scale: 1, rotation: SEALS[i].r, autoAlpha: 1, duration: 0.34, ease: 'power4.in', immediateRender: false }, tt);
      M.fromTo(rip, { scale: 1, autoAlpha: 0.9 }, { scale: 1.7, autoAlpha: 0, duration: 0.8, ease: 'out', immediateRender: false }, tt + 0.33);
      M.to(el, { x: 7, y: 5, duration: 0.05, yoyo: true, repeat: 3 }, tt + 0.33);
      M.to(el, { x: 0, y: 0, duration: 0.05 }, tt + 0.55);
    };
    ctx.reveal(el.querySelector('h2'), t0 + 1.3, { stagger: 0.12 });
    ctx.reveal(rows[0], t0 + 1.9, { stagger: 0.06 }); stamp(0, t0 + 2.5);
    let t = t0 + 3.6; ctx.stop(t, 6, 0);
    t += 0.06;
    ctx.reveal(rows[1], t, { stagger: 0.06 }); stamp(1, t + 0.45); stamp(2, t + 1.05);
    ctx.jar('fresa', { ry: 22 }, t + 0.2, 1.8);
    t += 2.3; ctx.stop(t, 6, 1);
    t += 0.06;
    ctx.reveal(rows[2], t, { stagger: 0.06 }); stamp(3, t + 0.5);
    ctx.jar('fresa', { ry: -12 }, t + 0.2, 1.8);
    t += 2.2; ctx.stop(t, 6, 2);
    return t;
  },
};
