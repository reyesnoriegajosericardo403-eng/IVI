// Bloque 2 · Daniel: el origen (globo con México por estados), producción en 12 etapas, inocuidad.
import { ml, lt, icon } from '../ui.js';
import { seal } from '../art.js';
import { STATIONS } from '../world/plant.js';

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

// ---- producción: planta 3D con once máquinas ----
const PHASES = [
  { name: 'recepción y preparación', c: '#8FB36B', m: [0, 1, 2] },
  { name: 'formulación', c: '#E9A23B', m: [3] },
  { name: 'cocción y envasado', c: '#E0546C', m: [4, 5, 6] },
  { name: 'cierre y control', c: '#D88AA0', m: [7, 8] },
  { name: 'empaque', c: '#CFAE6B', m: [9, 10] },
];
const CAP = [
  'Cada entrega recibe su número de lote.', 'Inmersión, aspersión y agua potable.', 'Fresa en corte; mango y guayaba en pulpa.',
  'Mínimo 45 % de fruta en fresa; 40 % en mango y guayaba.', 'Marmita de vapor hasta cerca de 65 °Brix.', '300 g netos por frasco, llenado en caliente.',
  'Cierre al vacío; el frasco se voltea para esterilizar la tapa.', 'De 85 °C a cerca de 40 °C, sin choque térmico.', '°Brix, pH, vacío y sellado: el lote se libera.',
  'Etiqueta en ruso y 12 frascos por caja.', '120 cajas por tarima, emplayada para el viaje.',
];
// encuadre de cada máquina: [azimut, elevación, distancia, altura del objetivo]
const CAMS = [[30, 22, 5.4, 1.0], [24, 20, 7.6, 1.3], [32, 18, 6.2, 1.5], [26, 18, 7.4, 2.0], [30, 16, 7.0, 1.7], [34, 14, 5.6, 1.5], [26, 16, 6.2, 1.2], [24, 18, 6.8, 1.3], [32, 16, 6.0, 1.4], [28, 16, 7.0, 1.1], [36, 20, 7.4, 1.2]];

export const s06 = {
  id: 's06',
  mount(el) {
    el.innerHTML = `
    <div class="a" style="left:0;top:0;width:1920px;height:300px;background:linear-gradient(180deg,rgba(22,5,10,.85),rgba(22,5,10,0))"></div>
    <div class="a" style="left:0;top:480px;width:1400px;height:600px;background:radial-gradient(ellipse 1150px 620px at 0% 100%,rgba(22,5,10,.9) 0%,rgba(22,5,10,.7) 45%,rgba(22,5,10,0) 100%)"></div>
    <div class="a on-dark head" style="left:96px;top:64px;width:1500px">
      <h2 class="disp" style="font-size:84px">${ml(['De la fruta al frasco'])}</h2>
      <p class="lead intro" style="margin-top:10px;font-size:34px">${ml(['Doce etapas, cinco fases y un punto de control en cada una.'])}</p>
      <div class="phase" style="position:relative;height:50px;margin-top:4px">${PHASES.map((p, k) => `<p class="mask pz pz${k}" style="position:absolute;left:0;top:0;font-size:32px;font-weight:500"><span class="ln" style="color:${p.c}">Fase ${k + 1} de 5: ${p.name}</span></p>`).join('')}</div>
    </div>
    ${CAP.map((c, i) => `<div class="a on-dark cap cap${i}" style="left:96px;top:800px;width:900px">
      <p class="disp" style="font-size:56px;font-weight:600">${ml([`<span class="data" style="font-family:Jost;font-size:30px;color:var(--dorado);vertical-align:12px;margin-right:16px">${String(i + 1).padStart(2, '0')}</span>${STATIONS[i].name}`])}</p>
      <p class="body soft" style="margin-top:8px">${ml([c])}</p></div>`).join('')}
    <p class="a on-dark soft tip" style="right:96px;bottom:74px;font-size:24px;text-align:right">Toca la <i class="serif" style="font-style:italic;color:var(--dorado)">i</i> de cada máquina para ver su punto de control</p>`;
  },
  build(ctx, t0) {
    const { M, gsap, PS } = ctx, el = this.el, s5 = ctx.scene('s05');
    const caps = CAP.map((_, i) => el.querySelector('.cap' + i)), pz = [...el.querySelectorAll('.pz')];
    gsap.set(el.querySelector('.tip'), { autoAlpha: 0 });
    // relevo: el globo se aleja y la cámara baja sobre la nave de producción
    ctx.conceal(s5, t0);
    M.to(ctx.G, { dist: 3.4, tilt: 0, duration: 1.2, ease: 'inout' }, t0);
    ctx.on3d(ctx.globe, t0 + 1.1, 0);
    ctx.palette(t0 + 0.2, 1.2, 'oceano', 'noche');
    Object.assign(PS, { tx: 34, ty: 2, tz: 0, az: -40, el: 40, dist: 52, hi: -1, hiK: 0, labels: 0, weigh: 0, dose: 0, brix: 0, cool: 0, qc: 0, pal: 0, wrap: 0 });
    ctx.on3d(ctx.plant, t0 + 0.6);
    M.to(PS, { tx: 22, ty: 0.6, tz: 2, az: -58, el: 17, dist: 21, duration: 2.6, ease: 'inout' }, t0 + 0.6);
    ctx.sceneOff(s5, t0 + 1.0); ctx.sceneOn(el, t0 + 0.6);
    ctx.reveal(el.querySelector('h2'), t0 + 1.0);
    ctx.reveal(el.querySelector('.intro'), t0 + 1.3);
    M.to(PS, { labels: 1, duration: 0.6 }, t0 + 2.6);
    M.to(el.querySelector('.tip'), { autoAlpha: 0.85, duration: 0.6 }, t0 + 2.8);
    let t = t0 + 3.4; ctx.stop(t, 5, 0);
    // la cámara recorre cada máquina; cada clic es una fase
    const camTo = (i, tt, dur = 1.3) => {
      const [az, elv, dist, ty] = CAMS[i], a = (az * Math.PI) / 180, off = dist * 0.2;
      M.to(PS, { tx: STATIONS[i].x - Math.cos(a) * off, tz: Math.sin(a) * off, ty, az, el: elv, dist, duration: dur, ease: 'inout' }, tt);
    };
    let prevCap = null;
    PHASES.forEach((ph, k) => {
      t += 0.06;
      if (k === 0) { ctx.conceal(el.querySelector('.intro'), t); M.to(el.querySelector('.tip'), { autoAlpha: 0, duration: 0.3 }, t); }
      if (k > 0) ctx.conceal(pz[k - 1], t, { dur: 0.3 });
      ctx.reveal(pz[k], t + 0.15, { blur: 3 });
      ph.m.forEach((i, j) => {
        if (prevCap) ctx.conceal(prevCap, t, { dur: 0.35 });
        camTo(i, t);
        M.to(PS, { hi: i, duration: 0.01 }, t + 0.6); M.fromTo(PS, { hiK: 0 }, { hiK: 1, duration: 0.6, immediateRender: false }, t + 0.6);
        ctx.reveal(caps[i], t + 0.8, { stagger: 0.08 });
        let dwell = 1.9;
        if (i === 0) { M.fromTo(PS, { weigh: 0 }, { weigh: 1, duration: 2.4, ease: 'none', immediateRender: false }, t + 0.9); dwell = 2.6; }
        if (i === 3) { M.fromTo(PS, { dose: 0 }, { dose: 3, duration: 3.0, ease: 'none', immediateRender: false }, t + 0.9); dwell = 3.1; }
        if (i === 4) { M.fromTo(PS, { brix: 0 }, { brix: 1, duration: 2.4, ease: 'power1.inOut', immediateRender: false }, t + 0.9); dwell = 2.6; }
        if (i === 7) { M.fromTo(PS, { cool: 0 }, { cool: 1, duration: 2.0, ease: 'power1.out', immediateRender: false }, t + 0.9); dwell = 2.2; }
        if (i === 8) { M.fromTo(PS, { qc: 0 }, { qc: 1, duration: 2.0, ease: 'none', immediateRender: false }, t + 0.9); dwell = 2.3; }
        if (i === 10) { M.fromTo(PS, { pal: 0 }, { pal: 1, duration: 2.4, ease: 'none', immediateRender: false }, t + 0.9); M.fromTo(PS, { wrap: 0 }, { wrap: 1, duration: 2.0, ease: 'power1.inOut', immediateRender: false }, t + 3.2); dwell = 4.4; }
        prevCap = caps[i];
        t += 0.9 + dwell;
      });
      ctx.stop(t, 5, k + 1);
    });
    return t;
  },
};

const SEALS = [
  { id: 'cof', top: 'AVISO SANITARIO', mid: 'COFEPRIS', bot: '', c: '#5C0F22', x: 1370, y: 330, r: -8 },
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
    // relevo: la cámara entra en la tarima emplayada y un iris dorado cierra la planta
    const fx = document.querySelector('#fx');
    const ficha = document.createElement('div'); ficha.className = 'a';
    ficha.style.cssText = 'left:0;top:0;width:190px;height:190px;border-radius:50%;background:#CFAE6B;visibility:hidden;opacity:0';
    fx.appendChild(ficha);
    const cx = 1180, cy = 560;
    ctx.conceal(s6, t0); M.to(ctx.PS, { labels: 0, hiK: 0, duration: 0.3 }, t0);
    M.to(ctx.PS, { dist: 2.6, el: 12, ty: 1.0, duration: 1.0, ease: 'inout' }, t0);
    M.set(ficha, { autoAlpha: 1, x: cx - 95, y: cy - 95, scale: 0.9 }, t0 + 0.5);
    M.to(ficha, { scale: 24, backgroundColor: '#16050A', duration: 1.1, ease: 'inout' }, t0 + 0.5);
    ctx.on3d(ctx.plant, t0 + 1.2, 0);
    ctx.sceneOff(s6, t0 + 0.8);
    ctx.palette(t0 + 0.3, 0.9, 'noche', 'noche');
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
