// Bloque 5 · Natalia: documentos y aduana, ruta marítima, costos, riesgos y dictamen.
import { ml, lt, icon } from '../ui.js';

const MX = ['Contrato y factura con CFDI de comercio exterior', 'Agente aduanal y ventanilla única (VUCTE)', 'Pedimento A1 y documentos electrónicos', 'Presentación en aduana y selección automatizada', 'Ingreso al recinto, carga a bordo y conocimiento de embarque', 'Seguro y envío de documentos al importador'];
const RU = ['Arribo y descarga en San Petersburgo', 'Declaración aduanera electrónica', 'Conformidad EAC y etiqueta en ruso', 'Pago de arancel e IVA', 'Revisión documental o física', 'Liberación y entrega al almacén'];

export const s14 = {
  id: 's14',
  mount(el) {
    const steps = (cls, items, start, color) => `<div class="a on-dark capbox ${cls}">${items.map((s, i) => `<div class="st"><b class="data" style="color:${color}">${start + i}</b><span>${s}</span></div>`).join('')}</div>`;
    el.innerHTML = `
    <div class="a" style="left:0;top:0;width:1920px;height:300px;background:linear-gradient(180deg,rgba(22,5,10,.86),rgba(22,5,10,0))"></div>
    <div class="a" style="left:0;top:380px;width:1400px;height:700px;background:radial-gradient(ellipse 1150px 620px at 0% 100%,rgba(22,5,10,.9) 0%,rgba(22,5,10,.7) 45%,rgba(22,5,10,0) 100%)"></div>
    <div class="a on-dark" style="left:96px;top:64px;width:1600px">
      <h2 class="disp" style="font-size:80px">${ml(['Once documentos, dos aduanas'])}</h2>
      <div style="position:relative;height:52px;margin-top:10px">
        ${['El expediente del embarque. Toca cada hoja para ver para qué sirve.', 'Exportación en Veracruz', 'Importación en San Petersburgo'].map((c, i) => `<p class="lead c${i}" style="position:absolute;left:0;top:0;font-size:34px">${ml([c])}</p>`).join('')}
      </div>
    </div>
    ${steps('mx', MX, 1, '#8FB36B')}
    ${steps('ru', RU, 7, '#E0546C')}
    <p class="a on-dark body soft foot" style="left:96px;bottom:60px;width:1100px;font-size:25px">${ml(['La exportación paga IVA 0 %. Con la documentación completa, la liberación en Rusia toma alrededor de un día hábil.'])}</p>
    ${lt('natalia')}`;
  },
  build(ctx, t0) {
    const { M, gsap, SS, CU } = ctx, el = this.el, s13 = ctx.scene('s13');
    const P = ctx.customs.POS || { DESK: { x: -8, z: 9 }, GMX: 14, PORT: 30, GRU: 70, WARE: 84 };
    const mx = el.querySelector('.mx'), ru = el.querySelector('.ru'), mxs = [...mx.querySelectorAll('.st')], rus = [...ru.querySelectorAll('.st')];
    gsap.set([mx, ru], { autoAlpha: 0 }); gsap.set([...mxs, ...rus], { opacity: 0.3 });
    // cámara: el sujeto queda a la derecha del texto
    const cam = (x, y, z, az, elv, dist, tt, dur = 2, off = 0.2) => { const a = (az * Math.PI) / 180, o = dist * off; M.to(CU, { tx: x - Math.cos(a) * o, ty: y, tz: z + Math.sin(a) * o, az, el: elv, dist, duration: dur, ease: 'inout' }, tt); };
    const light = (s, tt) => M.to(s, { opacity: 1, duration: 0.4 }, tt);
    // relevo: la cámara deja el muelle del CIF y baja sobre la mesa del expediente
    ctx.conceal(s13, t0); M.to(s13.querySelectorAll('.inc'), { autoAlpha: 0, duration: 0.4 }, t0);
    M.to(SS, { el: 60, dist: 160, duration: 1.2, ease: 'inout' }, t0);
    ctx.on3d(ctx.ship, t0 + 1.1, 0);
    Object.assign(CU, { tx: P.DESK.x - 0.7, ty: 0.95, tz: P.DESK.z + 0.1, az: 0, el: 84, dist: 7, docsUp: 0, docsIn: 0, lid: 0, docHot: 0, gateHot: 0, t1: -14, semMX: 0, stampMX: 0, barMX: 0, lift: 0, sail: 0, cold: 0, t2: 56, semRU: 0, stampRU: 0, pay: 0, barRU: 0, door: 0 });
    ctx.on3d(ctx.customs, t0 + 0.8);
    ctx.sceneOff(s13, t0 + 1.0); ctx.sceneOn(el, t0 + 0.6);
    M.to(CU, { el: 58, dist: 3.4, tx: P.DESK.x - 1.0, tz: P.DESK.z - 0.22, duration: 2.6, ease: 'inout' }, t0 + 0.8);
    M.to(CU, { docsUp: 1, duration: 2.6, ease: 'none' }, t0 + 1.2);
    ctx.reveal(el.querySelector('h2'), t0 + 1.0);
    ctx.reveal(el.querySelector('.c0'), t0 + 1.4);
    ctx.lowerThird(el, t0 + 2.0);
    M.to(CU, { docHot: 1, duration: 0.5 }, t0 + 3.6);
    let t = t0 + 4.2; ctx.stop(t, 13, 0);

    // ===== México: el expediente se cierra, el camión llega a la garita y sube al buque =====
    t += 0.06;
    ctx.conceal(el.querySelector('.c0'), t); ctx.hideLT(el, t); M.to(CU, { docHot: 0, duration: 0.3 }, t);
    M.to(CU, { docsIn: 11, duration: 3.0, ease: 'power1.inOut' }, t + 0.2);
    cam(P.DESK.x + 0.4, 0.95, P.DESK.z, 18, 50, 2.8, t + 0.2, 2.6, 0.1);
    M.to(CU, { lid: 1, duration: 0.6 }, t + 3.2);
    gsap.set(mx, { y: 20 }); M.to(mx, { autoAlpha: 1, y: 0, duration: 0.6 }, t + 3.4);
    ctx.reveal(el.querySelector('.c1'), t + 3.6);
    light(mxs[0], t + 3.6);
    // viaje a la garita: el camión entra
    cam(P.GMX - 1, 1.8, 0, 38, 14, 24, t + 3.8, 2.6);
    M.to(CU, { t1: 9.7, duration: 3.2, ease: 'power2.out' }, t + 3.8);
    light(mxs[1], t + 4.6); light(mxs[2], t + 5.4);
    // selección automatizada y sello del pedimento
    light(mxs[3], t + 7.0);
    M.to(CU, { semMX: 0.99, duration: 1.2, ease: 'none' }, t + 6.8); M.set(CU, { semMX: 1 }, t + 8.0);
    cam(P.GMX - 0.2, 1.6, -3.5, 14, 14, 4.4, t + 7.2, 1.4, 0.14);
    M.to(CU, { stampMX: 1, duration: 1.0, ease: 'none' }, t + 8.2);
    M.to(CU, { stampMX: 2, duration: 0.5 }, t + 9.6);
    // pluma arriba y carga a bordo
    cam(P.PORT - 4, 4, -2, 40, 18, 32, t + 9.6, 2.6);
    M.to(CU, { barMX: 1, duration: 0.8 }, t + 9.8);
    M.to(CU, { t1: 30.9, duration: 2.6, ease: 'power2.inOut' }, t + 10.2);
    light(mxs[4], t + 12.4);
    M.to(CU, { lift: 1, duration: 2.2, ease: 'none' }, t + 12.6);
    light(mxs[5], t + 14.4);
    M.set(CU, { gateHot: 1 }, t + 14.8);
    t += 15.4; ctx.stop(t, 13, 1);

    // ===== Rusia: el buque zarpa, la garita revisa, cobra y libera =====
    t += 0.06;
    M.set(CU, { gateHot: 0 }, t);
    M.to(mx, { autoAlpha: 0, duration: 0.4 }, t); ctx.conceal(el.querySelector('.c1'), t);
    M.to(CU, { sail: 1, duration: 3.4, ease: 'power1.in' }, t);
    M.to(CU, { cold: 1, duration: 2.4 }, t + 0.8);
    cam(P.PORT + 8, 6, -6, 60, 26, 44, t, 1.8);
    cam(P.GRU - 1, 1.8, 0, 36, 14, 24, t + 1.8, 2.2);
    gsap.set(ru, { y: 20 }); M.to(ru, { autoAlpha: 1, y: 0, duration: 0.6 }, t + 2.0);
    ctx.reveal(el.querySelector('.c2'), t + 2.1);
    M.to(CU, { t2: 65.7, duration: 2.4, ease: 'power2.out' }, t + 2.2);
    light(rus[0], t + 2.4); light(rus[1], t + 3.4);
    cam(P.GRU - 0.2, 1.6, -3.5, 14, 14, 4.4, t + 4.2, 1.4, 0.14);
    light(rus[2], t + 4.8); M.to(CU, { stampRU: 1, duration: 1.0, ease: 'none' }, t + 4.8); M.to(CU, { stampRU: 2, duration: 0.5 }, t + 6.0);
    cam(P.GRU - 0.2, 3.2, -3.9, 4, 8, 5.4, t + 5.8, 1.2, 0.16);
    light(rus[3], t + 6.6); M.to(CU, { pay: 1, duration: 1.4, ease: 'power1.out' }, t + 6.6);
    cam(P.GRU + 2, 1.8, 0, 34, 14, 24, t + 8.0, 1.4);
    light(rus[4], t + 8.2); M.to(CU, { semRU: 0.99, duration: 0.8, ease: 'none' }, t + 8.2); M.set(CU, { semRU: 1 }, t + 9.0);
    light(rus[5], t + 9.0); M.to(CU, { barRU: 1, duration: 0.8 }, t + 9.1);
    M.to(CU, { door: 1, duration: 1.0 }, t + 9.4);
    cam(P.WARE - 2, 2, 0, 30, 14, 26, t + 9.4, 2.4);
    M.to(CU, { t2: 86, duration: 2.4, ease: 'power2.inOut' }, t + 9.6);
    ctx.reveal(el.querySelector('.foot'), t + 10.6);
    M.set(CU, { gateHot: 2 }, t + 11.4);
    t += 12.2; ctx.stop(t, 13, 2);
    return t;
  },
};

export const s15 = {
  id: 's15',
  mount(el) {
    el.innerHTML = `
    <div class="scrim-l" style="width:900px"></div>
    <div class="a on-dark" style="left:96px;top:96px;width:640px">
      <h2 class="disp" style="font-size:84px">${ml(['La ruta'])}</h2>
      <div class="rows" style="margin-top:40px">
        <div class="row q0">${icon('ship')}<div>${ml(['<b>Veracruz y el Atlántico</b>', '<span>Camión a Veracruz y buque</span>', '<span>hacia el norte de Europa.</span>'])}</div></div>
        <div class="row q1"><svg class="ic" viewBox="0 0 24 24" width="48" height="48"><rect x="3" y="3" width="18" height="18" fill="none" stroke="#CFAE6B" stroke-width="1.6"/><path d="M3 9l6-6M3 15L15 3M3 21L21 3M9 21l12-12M15 21l6-6" stroke="#B2122F" stroke-width="2"/></svg><div>${ml(['<b>Zonas que evitamos</b>', '<span>Mar Negro, en guerra; Mar Rojo</span>', '<span>y Golfo de Adén, con ataques a buques.</span>', '<span>Descartamos Novorossiysk.</span>'])}</div></div>
        <div class="row q2">${icon('arrows')}<div>${ml(['<b>Transbordo en Róterdam</b>', '<span>Un buque alimentador cruza los</span>', '<span>estrechos daneses y el Báltico.</span>'])}</div></div>
      </div>
      <div class="days" style="margin-top:40px"><b class="disp data" style="font-size:104px;color:var(--ambar-c)">35–45</b><span class="body" style="display:block">días puerta a puerta, estimados</span></div>
    </div>`;
  },
  build(ctx, t0) {
    const { M, gsap, G, GL } = ctx, el = this.el, s14 = ctx.scene('s14');
    const days = el.querySelector('.days'); gsap.set(days, { autoAlpha: 0 });
    ctx.conceal(s14, t0); M.to(s14.querySelectorAll('.capbox'), { autoAlpha: 0, duration: 0.3 }, t0);
    ctx.sceneOff(s14, t0 + 0.8); ctx.sceneOn(el, t0 + 0.5);
    ctx.palette(t0, 1.3, 'noche', 'oceano');
    M.to(ctx.CU, { dist: 60, el: 40, duration: 1.0, ease: 'inout' }, t0); ctx.on3d(ctx.customs, t0 + 0.9, 0);
    // el globo vuelve con la ruta en blanco para contarla con detalle
    M.set(G, { sea: 0, feeder: 0, alt: 0, conflict: 0, bigShip: 0, feederShip: 0, follow: 0, lon: -85, lat: 26, dist: 3.6, tilt: 0, shift: 330, mx: 0.6, mxLines: 0.4 }, t0 + 0.3);
    M.set(GL, { zamora: 0, spb: 0, veracruz: 1 }, t0 + 0.3);
    ctx.on3d(ctx.globe, t0 + 0.3);
    M.to(G, { lon: -90, lat: 24, dist: 2.2, tilt: 18, duration: 2.2, ease: 'inout' }, t0 + 0.3);
    ctx.reveal(el.querySelector('h2'), t0 + 0.8);
    ctx.reveal(el.querySelector('.q0'), t0 + 1.2, { stagger: 0.05 });
    M.to(G, { bigShip: 1, duration: 0.5 }, t0 + 1.6);
    M.to(G, { follow: 0.9, duration: 1.5, ease: 'inout' }, t0 + 1.8);
    M.to(G, { sea: 0.56, dist: 3.0, tilt: 10, duration: 3.6, ease: 'power1.inOut' }, t0 + 1.6);
    let t = t0 + 5.4; ctx.stop(t, 14, 0);
    // zonas de conflicto y ruta descartada
    t += 0.06;
    M.to(G, { follow: 0, lon: 27, lat: 37, dist: 2.75, tilt: 14, shift: 260, duration: 2.4, ease: 'inout' }, t);
    M.to(G, { conflict: 1, duration: 1.0 }, t + 1.2);
    M.to(GL, { marNegro: 1, ucrania: 1, marRojo: 1, duration: 0.6, stagger: 0.15 }, t + 1.6);
    M.to(G, { alt: 1, duration: 2.4, ease: 'power1.inOut' }, t + 1.0);
    M.to(GL, { bosforo: 1, duration: 0.5 }, t + 3.2);
    ctx.reveal(el.querySelector('.q1'), t + 0.3, { stagger: 0.05 });
    t += 3.9; ctx.stop(t, 14, 1);
    // llegada a Europa: transbordo en Róterdam y buque alimentador por el Báltico
    t += 0.06;
    M.to(GL, { marNegro: 0.5, ucrania: 0.5, marRojo: 0.5, bosforo: 0.5, duration: 0.6 }, t);
    M.to(G, { conflict: 0.45, alt: 0, duration: 0.8 }, t);
    M.to(G, { lon: -2, lat: 50, dist: 1.75, tilt: 26, shift: 330, duration: 2.0, ease: 'inout' }, t);
    M.to(G, { sea: 1, duration: 2.0, ease: 'power2.out' }, t + 0.2);
    M.to(GL, { rotterdam: 1, duration: 0.5 }, t + 2.0);
    M.to(G, { bigShip: 0, feederShip: 1, duration: 0.6 }, t + 2.4);
    M.to(G, { lon: 14, lat: 56.5, dist: 1.5, tilt: 30, duration: 3.0, ease: 'inout' }, t + 2.4);
    M.to(G, { feeder: 1, duration: 4.0, ease: 'power1.inOut' }, t + 2.6);
    M.to(GL, { skagen: 1, duration: 0.5 }, t + 3.4);
    M.to(GL, { baltico: 1, duration: 0.5 }, t + 4.6);
    M.to(G, { lon: 24, lat: 58.5, duration: 2.0, ease: 'inout' }, t + 5.0);
    M.to(GL, { finlandia: 1, spb: 1, duration: 0.5, stagger: 0.4 }, t + 5.6);
    ctx.reveal(el.querySelector('.q2'), t + 0.3, { stagger: 0.05 });
    t += 7.2; ctx.stop(t, 14, 2);
    // todo el viaje a la vista
    t += 0.06;
    M.to(GL, { skagen: 0, baltico: 0, finlandia: 0, marNegro: 0, ucrania: 0, marRojo: 0, bosforo: 0, duration: 0.4 }, t);
    M.to(G, { lon: -32, lat: 42, dist: 3.5, tilt: 4, conflict: 0.7, duration: 2.4, ease: 'inout' }, t);
    M.to(GL, { veracruz: 1, rotterdam: 1, duration: 0.3 }, t);
    gsap.set(days, { y: 20 }); M.to(days, { autoAlpha: 1, y: 0, duration: 0.8, ease: 'out' }, t + 0.6);
    t += 2.8; ctx.stop(t, 14, 3);
    return t;
  },
};

// cascada de costos por contenedor (USD)
const WF = [
  ['Planta', 31680, 0, '#B2122F', 's'], ['Traslado', 2100, 31680, '#D8791B', 's'], ['Despacho', 450, 33780, '#D8791B', 's'],
  ['Flete', 5000, 34230, '#CFAE6B', 's'], ['Seguro', 173, 39230, '#CFAE6B', 's'], ['Valor CIF', 39403, 0, '#5C0F22', 't'],
  ['Arancel', 4466, 39403, '#7A5A4D', 'b'], ['IVA', 9651, 43869, '#A88270', 'b'], ['Total', 53520, 0, '#1A060B', 't'],
];
const CH_X = 770, CH_W = 1070, CH_Y0 = 900, CH_H = 600, SC = CH_H / 56000;
const f = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

export const s16 = {
  id: 's16',
  mount(el) {
    const slot = CH_W / WF.length;
    el.innerHTML = `
    <div class="a on-light" style="left:96px;top:96px;width:640px">
      <h2 class="disp" style="font-size:84px">${ml(['Lo que cuesta', 'un contenedor'])}</h2>
      <div class="k k0" style="margin-top:46px"><b class="disp data" style="font-size:72px;color:var(--fresa)">31 680</b><span class="body" style="display:block">dólares en planta: 15 840 frascos a 2 dólares.</span></div>
      <div class="k k1" style="margin-top:30px"><b class="disp data" style="font-size:72px;color:var(--guinda)">39 403</b><span class="body" style="display:block">valor CIF: unos 2.49 dólares por frasco.</span></div>
      <div class="k k2" style="margin-top:30px"><b class="disp data" style="font-size:72px;color:var(--cafe-o)">53 520</b><span class="body" style="display:block">costo de importación; 9 651 son IVA acreditable.</span></div>
    </div>
    <div class="a chart on-light" style="left:0;top:0;width:1920px;height:1080px">
      <i class="a" style="left:${CH_X}px;top:${CH_Y0}px;width:${CH_W}px;height:2px;background:rgba(58,31,26,.4)"></i>
      ${WF.map(([lab, v, base, c, kind], i) => `
        <div class="a wf wf${i}" style="left:${CH_X + i * slot + 12}px;top:${CH_Y0 - (base + v) * SC}px;width:${slot - 24}px;height:${Math.max(3, v * SC)}px;background:${c};border-radius:4px;transform-origin:50% 100%"></div>
        <b class="a wv wv${i} data" style="left:${CH_X + i * slot}px;top:${CH_Y0 - (base + v) * SC - 40}px;width:${slot}px;text-align:center;font-size:${kind === 't' ? 26 : 22}px;color:var(--cafe-o)">${f(v)}</b>
        <span class="a wl wl${i}" style="left:${CH_X + i * slot}px;top:${CH_Y0 + 14}px;width:${slot}px;text-align:center;font-size:24px;line-height:1.2;font-weight:${kind === 't' ? 700 : 500};color:var(--cafe-o)">${lab}</span>`).join('')}
    </div>
    <p class="a on-light soft note" style="left:${CH_X}px;top:1000px;font-size:22px">Estimaciones de planeación por contenedor de 20 pies, en dólares; no son cotizaciones.</p>`;
  },
  build(ctx, t0) {
    const { M, gsap, G } = ctx, el = this.el, s15 = ctx.scene('s15');
    const bars = WF.map((_, i) => el.querySelector('.wf' + i)), vals = WF.map((_, i) => el.querySelector('.wv' + i)), labs = WF.map((_, i) => el.querySelector('.wl' + i));
    const ks = [0, 1, 2].map((i) => el.querySelector('.k' + i));
    gsap.set(bars, { scaleY: 0 }); gsap.set([...vals, ...labs, ...ks, el.querySelector('.note')], { autoAlpha: 0 });
    ctx.conceal(s15, t0); M.to(s15.querySelector('.days'), { autoAlpha: 0, duration: 0.3 }, t0);
    M.to(G, { dist: 4.2, duration: 1.2, ease: 'inout' }, t0);
    ctx.on3d(ctx.globe, t0 + 1.2, 0);
    M.to('#lbl-globe', { autoAlpha: 0, duration: 0.4 }, t0);
    M.set('#lbl-globe', { autoAlpha: 1 }, t0 + 1.3);
    ctx.sceneOff(s15, t0 + 0.8); ctx.sceneOn(el, t0 + 0.5);
    ctx.palette(t0, 1.3, 'oceano', 'crema');
    const grow = (i, tt) => { M.to(bars[i], { scaleY: 1, duration: 0.7, ease: 'out' }, tt); M.to([vals[i], labs[i]], { autoAlpha: 1, duration: 0.4 }, tt + 0.3); };
    ctx.reveal(el.querySelector('h2'), t0 + 0.8);
    M.to(labs, { autoAlpha: 0.55, duration: 0.6, stagger: 0.04 }, t0 + 1.0);
    grow(0, t0 + 1.4); M.to(ks[0], { autoAlpha: 1, duration: 0.6 }, t0 + 1.6);
    M.to(el.querySelector('.note'), { autoAlpha: 0.8, duration: 0.6 }, t0 + 1.8);
    let t = t0 + 3.0; ctx.stop(t, 15, 0);
    t += 0.06;
    [1, 2, 3, 4].forEach((i, j) => grow(i, t + j * 0.35));
    grow(5, t + 1.7); M.to(ks[1], { autoAlpha: 1, duration: 0.6 }, t + 1.9);
    t += 2.8; ctx.stop(t, 15, 1);
    t += 0.06;
    grow(6, t); grow(7, t + 0.4); grow(8, t + 1.0); M.to(ks[2], { autoAlpha: 1, duration: 0.6 }, t + 1.2);
    t += 2.4; ctx.stop(t, 15, 2);
    return t;
  },
};

const RLIST = [
  ['R1', 'Sin naviera confiable o se pierde el transbordo', 'Varios agentes de carga, reserva anticipada y ruta alterna.'],
  ['R2', 'No poder cobrar ni asegurar por restricciones financieras', 'Revisión legal y bancaria, anticipo parcial y embarque piloto.'],
  ['R3', 'Cambios en reglamentos o aranceles', 'Monitoreo con el importador y cláusula de ajuste.'],
  ['R4', 'Rotura de frascos en tránsito', 'Separadores, un solo nivel de tarimas y seguro amplio.'],
  ['R5', 'Estacionalidad de la fruta', 'Pulpa congelada y contratos de abasto por temporada.'],
  ['R6', 'Errores de documentación', 'Lista de verificación y revisión del agente aduanal.'],
];
const KPIS = [
  { icon: 'clock', from: 0, to: 90, fmt: (v) => `≥ ${Math.round(v)} %`, l: 'Entregas a tiempo y completas' },
  { icon: 'ship', from: 45, to: 28, fmt: (v) => `≤ ${Math.round(v)} días`, l: 'Del pedido a la salida' },
  { icon: 'shield', from: 6, to: 1, fmt: (v) => `≤ ${Math.round(v)} %`, l: 'Frascos dañados por embarque' },
  { icon: 'doc', from: 4, to: 0, fmt: (v) => `${Math.round(v)}`, l: 'Rechazos documentales' },
  { icon: 'hand', from: 0, to: 100, fmt: (v) => `${Math.round(v)} %`, l: 'Pagos a productores a tiempo' },
];

export const s17 = {
  id: 's17',
  mount(el) {
    el.innerHTML = `
    <div class="a" style="left:0;top:0;width:1920px;height:300px;background:linear-gradient(180deg,rgba(22,5,10,.86),rgba(22,5,10,0))"></div>
    <div class="a scrimL" style="left:0;top:0;width:1150px;height:1080px;background:linear-gradient(90deg,rgba(22,5,10,.92) 0%,rgba(22,5,10,.78) 50%,rgba(22,5,10,0) 100%)"></div>
    <div class="a scrimB" style="left:0;top:380px;width:1920px;height:700px;background:linear-gradient(0deg,rgba(22,5,10,.95) 45%,rgba(22,5,10,0))"></div>
    <div class="a on-dark" style="left:96px;top:64px;width:1600px">
      <h2 class="disp" style="font-size:80px">${ml(['Riesgos que medimos'])}</h2>
      <div style="position:relative;height:52px;margin-top:10px">${['Seis riesgos, según su probabilidad y su impacto.', 'Cada riesgo tiene su plan.', 'Cinco indicadores para saber si funciona.'].map((c, i) => `<p class="lead c${i}" style="position:absolute;left:0;top:0;font-size:34px">${ml([c])}</p>`).join('')}</div>
    </div>
    <div class="a on-dark rl" style="left:96px;top:292px;width:740px;display:flex;flex-direction:column;gap:14px">
      ${RLIST.map(([k, n, m], i) => `<div class="rr" style="display:grid;grid-template-columns:62px 1fr;gap:12px;align-items:baseline">
        <b class="data" style="font-size:28px;color:${i < 2 ? '#FF9DAA' : '#E2C487'}">${k}</b>
        <div><span class="n" style="display:block;font-size:26px;line-height:1.28">${n}</span><span class="m" style="display:block;font-size:23px;line-height:1.3;color:#E2C487;margin-top:3px">${icon('shield', 22)} ${m}</span></div></div>`).join('')}
    </div>
    <div class="a on-dark kpis" style="left:96px;top:560px;width:1728px;display:grid;grid-template-columns:repeat(5,1fr);gap:28px">
      ${KPIS.map((k, i) => `<div class="kc" style="border-top:2px solid rgba(207,174,107,.5);padding-top:20px">
        <span style="color:var(--dorado)">${icon(k.icon, 40)}</span>
        <span style="display:block;font-size:23px;opacity:.75;margin-top:12px">Meta</span>
        <b class="disp data kv" style="display:block;font-size:66px;color:var(--dorado);white-space:nowrap">${k.fmt(k.from)}</b>
        <span style="display:block;font-size:25px;line-height:1.3;margin-top:8px">${k.l}</span>
        <i class="kb" style="display:block;height:4px;margin-top:18px;border-radius:2px;background:var(--dorado);transform-origin:0 50%"></i></div>`).join('')}
    </div>`;
  },
  build(ctx, t0) {
    const { M, gsap, RS } = ctx, el = this.el, s16 = ctx.scene('s16');
    const rows = [...el.querySelectorAll('.rr')], ms = [...el.querySelectorAll('.rr .m')], kcs = [...el.querySelectorAll('.kc')], kvs = [...el.querySelectorAll('.kv')], kbs = [...el.querySelectorAll('.kb')];
    const caps = [0, 1, 2].map((i) => el.querySelector('.c' + i));
    gsap.set(rows, { autoAlpha: 0, x: -16 }); gsap.set(ms, { autoAlpha: 0, height: 0 }); gsap.set(kcs, { autoAlpha: 0, y: 24 }); gsap.set(kbs, { scaleX: 0 });
    gsap.set(el.querySelector('.scrimB'), { autoAlpha: 0 });
    const cam = (o, tt, d = 2) => M.to(RS, { ...o, duration: d, ease: 'inout' }, tt);
    // relevo: la gráfica de costos se apaga y el tablero de riesgos se levanta en la oscuridad
    ctx.conceal(s16, t0); M.to(s16.querySelector('.chart'), { autoAlpha: 0, duration: 0.5 }, t0); M.to(s16.querySelectorAll('.k,.note'), { autoAlpha: 0, duration: 0.3 }, t0);
    ctx.sceneOff(s16, t0 + 0.7); ctx.sceneOn(el, t0 + 0.4);
    ctx.palette(t0, 1.2, 'crema', 'noche');
    Object.assign(RS, { tx: 0, ty: 0, tz: 0, az: -8, el: 84, dist: 46, shift: 420, board: 0, axis: 0, glow: -1 });
    Object.keys(RS).forEach((k) => { if (/^(drop|shield|lbl)\d$/.test(k)) RS[k] = 0; });
    ctx.on3d(ctx.risks, t0 + 0.4);
    cam({ tx: 0, ty: 1.8, tz: 0.6, az: -24, el: 42, dist: 33 }, t0 + 0.5, 3.0);
    M.to(RS, { board: 1, duration: 2.0, ease: 'power1.out' }, t0 + 0.8);
    M.to(RS, { axis: 1, duration: 0.6 }, t0 + 2.2);
    ctx.reveal(el.querySelector('h2'), t0 + 0.7); ctx.reveal(caps[0], t0 + 1.0);
    // cada riesgo cae en su casilla; los más graves primero
    [0, 1, 2, 3, 4, 5].forEach((i, j) => {
      const tt = t0 + 2.4 + j * 0.62;
      M.to(RS, { ['drop' + i]: 1, duration: 0.9, ease: 'none' }, tt);
      M.to(RS, { ['lbl' + i]: 1, duration: 0.3 }, tt + 0.7);
      M.set(RS, { glow: i }, tt + 0.5);
      M.to(rows[i], { autoAlpha: 1, x: 0, duration: 0.5, ease: 'out' }, tt + 0.5);
    });
    M.set(RS, { glow: -1 }, t0 + 6.6);
    M.to(rows.slice(2), { opacity: 0.62, duration: 0.5 }, t0 + 6.6);
    let t = t0 + 7.2; ctx.stop(t, 16, 0);
    // mitigación: un escudo por riesgo, con su plan
    t += 0.06;
    ctx.conceal(caps[0], t); ctx.reveal(caps[1], t + 0.3);
    M.to(rows, { opacity: 1, duration: 0.4 }, t);
    cam({ tx: 0.5, ty: 1.8, tz: 0.4, az: 14, el: 38, dist: 33 }, t, 5.2);
    [0, 1, 2, 3, 4, 5].forEach((i, j) => {
      const tt = t + 0.4 + j * 0.75;
      M.set(RS, { glow: i }, tt);
      M.to(RS, { ['shield' + i]: 1, duration: 0.8, ease: 'back.out(1.5)' }, tt);
      M.to(ms[i], { autoAlpha: 1, height: 'auto', duration: 0.5, ease: 'out' }, tt + 0.1);
    });
    M.set(RS, { glow: -1 }, t + 5.2);
    t += 5.8; ctx.stop(t, 16, 1);
    // indicadores: la cámara sube y el tablero queda como fondo del tablero de control
    t += 0.06;
    ctx.conceal(caps[1], t); ctx.reveal(caps[2], t + 0.3);
    M.to(el.querySelector('.rl'), { autoAlpha: 0, x: -20, duration: 0.5 }, t);
    M.to(RS, { axis: 0, duration: 0.4 }, t); RISKS_LBL(M, RS, t);
    M.to(el.querySelector('.scrimL'), { autoAlpha: 0.4, duration: 0.6 }, t);
    M.to(el.querySelector('.scrimB'), { autoAlpha: 1, duration: 0.8 }, t + 0.3);
    cam({ tx: 0, ty: -8, tz: 0, az: -10, el: 56, dist: 66, shift: 560 }, t, 2.0);
    kcs.forEach((c, i) => {
      const tt = t + 0.7 + i * 0.12, k = KPIS[i], o = { v: k.from };
      M.to(c, { autoAlpha: 1, y: 0, duration: 0.7, ease: 'out' }, tt);
      M.fromTo(o, { v: k.from }, { v: k.to, duration: 1.4, ease: 'power2.out', immediateRender: false, onUpdate: () => (kvs[i].textContent = k.fmt(o.v)) }, tt + 0.2);
      M.to(kbs[i], { scaleX: 1, duration: 1.4, ease: 'power2.out' }, tt + 0.2);
    });
    t += 3.0; ctx.stop(t, 16, 2);
    return t;
  },
};
const RISKS_LBL = (M, RS, t) => M.to(RS, { lbl0: 0, lbl1: 0, lbl2: 0, lbl3: 0, lbl4: 0, lbl5: 0, duration: 0.4 }, t);

const CONDS = [['Importador verificado', 'que tramite la conformidad EAC'], ['Servicio marítimo y pago confiables', 'naviera con transbordo y banco que acepte la operación'], ['Opinión legal favorable', 'sobre sanciones, antes de firmar']];
const TEAM = ['Diego Arriaga Rodríguez', 'Daniel Herrera Hernández', 'Tania Mendoza Hurtado', 'José Ricardo Reyes Noriega', 'Natalia Ximena Romero Rivera'];

export const s18 = {
  id: 's18',
  mount(el) {
    el.innerHTML = `
    <div class="a on-dark top" style="left:96px;top:96px;width:1000px">
      <h2 class="disp" style="font-size:100px">${ml(['Viable', 'con condiciones'])}</h2>
      <div style="margin-top:46px;display:flex;flex-direction:column;gap:26px">
        ${CONDS.map(([a, b], i) => `<div class="cd" style="display:grid;grid-template-columns:64px 1fr;gap:20px;align-items:center"><span class="lk" style="position:relative;width:56px;height:56px;color:rgba(251,245,236,.65)"><span class="a l0" style="left:0;top:0">${icon('lock', 56)}</span><span class="a l1" style="left:0;top:0;opacity:0;color:#CFAE6B">${icon('unlock', 56)}</span></span><div><b style="display:block;font-family:Bodoni;font-weight:700;font-size:38px;line-height:1.1">${a}</b><span style="display:block;font-size:26px;opacity:.8;margin-top:4px">${b}</span></div></div>`).join('')}
      </div>
      <p class="lead soft rule" style="margin-top:34px;font-size:34px">${ml(['Si falta una, no se embarca.'])}</p>
    </div>
    <div class="a on-dark end" style="left:96px;top:250px;width:1100px">
      <p class="disp" style="font-size:96px">${ml(['Empezamos con', 'un contenedor piloto.'])}</p>
      <p class="lead" style="margin-top:40px;font-size:46px">${ml(['Gracias.'])}</p>
      <div class="names" style="margin-top:56px;display:grid;grid-template-columns:repeat(2,max-content);gap:12px 56px;font-size:27px;font-weight:500;opacity:.85">${TEAM.map((n) => `<span class="nm">${n}</span>`).join('')}</div>
    </div>`;
  },
  build(ctx, t0) {
    const { M, gsap, J } = ctx, el = this.el, s17 = ctx.scene('s17');
    const cds = [...el.querySelectorAll('.cd')], nms = [...el.querySelectorAll('.nm')];
    gsap.set(cds, { autoAlpha: 0, x: -14 }); gsap.set(nms, { autoAlpha: 0, y: 12 });
    ctx.conceal(s17, t0); M.to(s17.querySelectorAll('.kc'), { autoAlpha: 0, y: 20, duration: 0.4, stagger: 0.04 }, t0);
    M.to(ctx.RS, { dist: 70, el: 80, duration: 1.0, ease: 'inout' }, t0); ctx.on3d(ctx.risks, t0 + 0.9, 0);
    ctx.sceneOff(s17, t0 + 0.7); ctx.sceneOn(el, t0 + 0.4);
    ctx.palette(t0, 1.4, 'noche', 'guinda');
    // los tres frascos vuelven a escena: el viaje terminó en una mesa rusa
    ctx.on3d(ctx.jars, t0 + 0.2);
    M.set(J.fresa, { x: 1230, y: 1500, h: 430, ry: -30, rz: -6, rx: 0 }, t0 + 0.2);
    M.set(J.mango, { x: 1480, y: 1500, h: 500, ry: -8, rz: 0, rx: 0 }, t0 + 0.2);
    M.set(J.guayaba, { x: 1720, y: 1500, h: 430, ry: 22, rz: 5, rx: 0 }, t0 + 0.2);
    ctx.jar('mango', { y: 560 }, t0 + 0.4, 1.8, 'out'); ctx.jar('fresa', { y: 620 }, t0 + 0.55, 1.7, 'out'); ctx.jar('guayaba', { y: 630 }, t0 + 0.65, 1.7, 'out');
    ctx.reveal(el.querySelector('.top h2'), t0 + 0.6, { stagger: 0.12 });
    const open = (i, tt) => {
      M.to(cds[i], { autoAlpha: 1, x: 0, duration: 0.6, ease: 'out' }, tt);
      M.to(cds[i].querySelector('.l0'), { autoAlpha: 0, duration: 0.3 }, tt + 0.7);
      M.to(cds[i].querySelector('.l1'), { autoAlpha: 1, duration: 0.3 }, tt + 0.7);
      M.to(cds[i].querySelector('.lk'), { y: -6, duration: 0.18, yoyo: true, repeat: 1 }, tt + 0.7);
    };
    open(0, t0 + 1.4);
    let t = t0 + 3.0; ctx.stop(t, 17, 0);
    t += 0.06; open(1, t); t += 1.6; ctx.stop(t, 17, 1);
    t += 0.06; open(2, t); ctx.reveal(el.querySelector('.rule'), t + 0.8); t += 2.0; ctx.stop(t, 17, 2);
    // cierre
    t += 0.06;
    ctx.conceal(el.querySelector('.top'), t); M.to(cds, { autoAlpha: 0, duration: 0.3 }, t);
    ctx.reveal(el.querySelector('.end p.disp'), t + 0.5, { stagger: 0.14, dur: 1.2 });
    ctx.reveal(el.querySelector('.end p.lead'), t + 1.3);
    M.to(nms, { autoAlpha: 1, y: 0, duration: 0.6, ease: 'out', stagger: (i) => [0, 0.06, 0.1, 0.13, 0.15][i] }, t + 1.6);
    ctx.jar('mango', { y: 520, ry: 20 }, t + 0.3, 2.4, 'inout'); ctx.jar('fresa', { ry: -10 }, t + 0.3, 2.4, 'inout'); ctx.jar('guayaba', { ry: 40 }, t + 0.3, 2.4, 'inout');
    t += 3.2; ctx.stop(t, 17, 3);
    return t;
  },
};
