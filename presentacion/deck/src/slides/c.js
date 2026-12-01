// Bloque 3 · Tania: la cadena en el globo, canales de distribución, empaque y contenedor 3D.
import { ml, lt, icon } from '../ui.js';

const LINKS = [
  ['Productores y cooperativas', 'Fresa, guayaba y mango'], ['Planta Tonalli, Zamora', 'Recepción y proceso'], ['Transporte terrestre', 'Zamora a Veracruz'],
  ['Puerto de Veracruz', 'Despacho y carga'], ['Tránsito marítimo', 'Atlántico y mar Báltico'], ['Puerto de San Petersburgo', 'Importación y aduana'], ['Importador y distribución', 'Retail, HoReCa y en línea'],
];
const LC = ['#4C7A34', '#B2122F', '#7A5A4D', '#D8791B', '#D6A430', '#7E0C20', '#4C7A34'];
const R0 = 330, RH = 84;

export const s08 = {
  id: 's08',
  mount(el) {
    el.innerHTML = `
    <div class="scrim-l" style="width:1050px"></div>
    <div class="a on-dark" style="left:96px;top:96px;width:760px">
      <h2 class="disp" style="font-size:84px">${ml(['Siete eslabones'])}</h2>
      <p class="lead soft" style="margin-top:14px;font-size:34px">${ml(['de la parcela al consumidor ruso'])}</p>
    </div>
    ${LINKS.map((l, i) => `
    <div class="a on-dark lk" style="left:96px;top:${R0 + i * RH}px;width:720px;display:flex;gap:22px;align-items:center;opacity:.3">
      <span class="dot data" style="flex:none;width:56px;height:56px;border-radius:50%;border:2px solid rgba(255,247,236,.5);display:flex;align-items:center;justify-content:center;font-size:26px">${i + 1}</span>
      <span><b style="display:block;font-family:Alegreya;font-weight:700;font-size:34px;line-height:1.1">${l[0]}</b><span style="display:block;font-size:24px;opacity:.78;margin-top:2px">${l[1]}</span></span>
    </div>`).join('')}
    <p class="a on-dark flow body soft" style="left:96px;top:930px;width:900px;font-size:26px">${ml(['El producto viaja en un sentido; el pedido, la factura, el conocimiento', 'de embarque y el pago viajan en el sentido contrario.'])}</p>
    ${lt('tania')}`;
  },
  build(ctx, t0) {
    const { M, gsap, G, GL } = ctx, el = this.el, s7 = ctx.scene('s07');
    const rows = [...el.querySelectorAll('.lk')];
    gsap.set(rows, { x: -30 });
    const light = (i, t) => {
      M.to(rows[i], { opacity: 1, x: 0, duration: 0.6, ease: 'out' }, t);
      M.to(rows[i].querySelector('.dot'), { backgroundColor: LC[i], borderColor: 'rgba(255,247,236,0)', duration: 0.5 }, t);
    };
    // relevo: el frasco se hace pequeño y entra como el eslabón 1; el globo vuelve
    ctx.conceal(s7, t0); M.to(s7.querySelectorAll('.sl'), { autoAlpha: 0, scale: 0.9, duration: 0.4, stagger: 0.04 }, t0);
    ctx.jar('fresa', { x: 124, y: R0 + 28, h: 60, ry: 0 }, t0 + 0.3, 1.2, 'inout');
    ctx.on3d(ctx.jars, t0 + 1.55, 0);
    ctx.sceneOff(s7, t0 + 0.9); ctx.sceneOn(el, t0 + 0.5);
    ctx.palette(t0, 1.4, 'noche', 'oceano');
    Object.assign(G, {});
    M.set(G, { lon: -95, lat: 25, dist: 3.4, tilt: 0, shift: 380, follow: 0, altGto: 0, altBc: 0 }, t0 + 0.6);
    M.set(GL, { losReyes: 0, zitacuaro: 0, irapuato: 0, sanQuintin: 0, soconusco: 0 }, t0 + 0.6);
    ctx.on3d(ctx.globe, t0 + 0.6);
    M.to(G, { lon: -100, lat: 20.5, dist: 1.9, tilt: 22, duration: 2.4, ease: 'inout' }, t0 + 0.6);
    ctx.reveal(el.querySelector('h2'), t0 + 0.8); ctx.reveal(el.querySelector('.lead'), t0 + 1.0);
    M.to(rows, { opacity: 0.3, duration: 0.5, stagger: 0.04 }, t0 + 1.0);
    light(0, t0 + 1.5);
    ctx.lowerThird(el, t0 + 1.8);
    let t = t0 + 3.4; ctx.stop(t, 7, 0);
    // por tierra
    t += 0.06; ctx.hideLT(el, t);
    light(1, t); light(2, t + 0.9);
    M.to(G, { land: 1, duration: 2.6, ease: 'power1.inOut' }, t + 0.6);
    M.to(G, { lon: -98, lat: 19.6, dist: 1.6, tilt: 30, duration: 2.6, ease: 'inout' }, t + 0.4);
    M.to(GL, { veracruz: 1, duration: 0.5 }, t + 3.0); light(3, t + 3.0);
    ctx.reveal(el.querySelector('.flow'), t + 1.2, { stagger: 0.06 });
    t += 4.0; ctx.stop(t, 7, 1);
    // por mar: vista general del cruce (el detalle llega con Natalia)
    t += 0.06; light(4, t);
    M.to(G, { bigShip: 1, duration: 0.6, ease: 'out' }, t + 0.3);
    M.to(G, { follow: 0.85, dist: 3.2, tilt: 8, duration: 1.8, ease: 'inout' }, t + 0.2);
    M.to(G, { sea: 1, duration: 5.2, ease: 'power1.inOut' }, t + 0.6);
    M.to(G, { bigShip: 0, feederShip: 1, duration: 0.5 }, t + 5.8);
    M.to(G, { feeder: 1, duration: 2.4, ease: 'power1.inOut' }, t + 5.8);
    M.to(G, { dist: 2.6, tilt: 18, duration: 2.0, ease: 'inout' }, t + 6.0);
    M.to(GL, { spb: 1, duration: 0.5 }, t + 8.0); light(5, t + 8.0); light(6, t + 8.6);
    t += 9.6; ctx.stop(t, 7, 2);
    return t;
  },
};

const CH = [
  ['Retail moderno', 'Cadenas como X5 Group, el mayor minorista de alimentos de Rusia', '#B2122F'],
  ['Gourmet y HoReCa', 'Tiendas especializadas, hoteles, restaurantes y cafeterías', '#B84A66'],
  ['Comercio electrónico', 'E-grocery, con el importador como vendedor registrado', '#D6A430'],
];
const DISC = [['1 contenedor por pedido', 0], ['2 o 3 contenedores por trimestre', 3], ['4 o más por trimestre', 5], ['Primer pedido de un canal nuevo', 2]];

export const s09 = {
  id: 's09',
  mount(el) {
    el.innerHTML = `
    <style>.flowln{stroke-dasharray:10 16;animation:flow 1.2s linear infinite}@keyframes flow{to{stroke-dashoffset:-26}}</style>
    <div class="a on-dark" style="left:96px;top:84px;width:1700px">
      <h2 class="disp" style="font-size:84px">${ml(['Un importador, tres caminos'])}</h2>
    </div>
    <div class="a dia" style="left:0;top:0;width:1920px;height:1080px;transform-origin:960px 250px">
      <svg class="a" width="1920" height="1080" style="left:0;top:0" fill="none" stroke-linecap="round">
        ${[330, 510, 690].map((y, i) => `<g class="ln${i}"><path class="base" d="M560 510 C 660 510 660 ${y} 760 ${y}" stroke="rgba(255,247,236,.22)" stroke-width="3"/><path class="flowln" d="M560 510 C 660 510 660 ${y} 760 ${y}" stroke="#F2A33A" stroke-width="3"/>
          <path class="base" d="M1300 ${y} C 1400 ${y} 1400 510 1500 510" stroke="rgba(255,247,236,.22)" stroke-width="3"/><path class="flowln" d="M1300 ${y} C 1400 ${y} 1400 510 1500 510" stroke="#F2A33A" stroke-width="3"/></g>`).join('')}
      </svg>
      <div class="a imp" style="left:96px;top:390px;width:464px;height:240px;border-radius:24px;background:#D8791B;padding:30px 34px;color:#FFF7EC">
        <b class="disp" style="display:block;font-size:48px;font-weight:800">Importador exclusivo</b>
        <span style="display:block;font-size:26px;margin-top:12px;line-height:1.35">Único consignatario. Tramita la conformidad EAC y la aduana.</span>
      </div>
      ${CH.map(([a, b, c], i) => `
      <div class="a ch" style="left:760px;top:${[330, 510, 690][i] - 76}px;width:540px;height:152px;border-radius:18px;border:2px solid rgba(255,247,236,.35);padding:20px 28px;background:rgba(42,20,17,.55)">
        <b style="display:flex;gap:14px;align-items:center;font-family:Alegreya;font-weight:700;font-size:40px;color:#FFF7EC"><i style="width:16px;height:16px;border-radius:50%;background:${c};flex:none"></i>${a}</b>
        <span style="display:block;font-size:24px;line-height:1.3;margin-top:6px;color:rgba(255,247,236,.8)">${b}</span>
      </div>`).join('')}
      <div class="a con" style="left:1500px;top:410px;width:324px;height:200px;border-radius:24px;background:#4C7A34;padding:26px 30px;color:#FFF7EC;display:flex;align-items:flex-end">
        <b class="disp" style="font-size:42px;line-height:1.05">Consumidor final ruso</b>
      </div>
    </div>
    <div class="a on-dark conf" style="left:96px;top:700px;width:860px">
      <h3 class="disp" style="font-size:44px">${ml(['Conflictos y cómo los prevenimos'])}</h3>
      <div class="rows" style="margin-top:22px;gap:16px">
        ${[['Vertical', 'retrasos, calidad o pagos', 'contrato con Incoterm, plazos y arbitraje'], ['Horizontal', 'dos distribuidores, un mismo cliente', 'territorios definidos e importador exclusivo'], ['Entre canales', 'precio en línea por debajo de tienda', 'precio mínimo sugerido por canal']].map(([a, b, c]) => `
        <div class="cr" style="display:grid;grid-template-columns:200px 1fr;gap:18px"><b style="font-family:Alegreya;font-weight:700;font-size:32px;color:var(--ambar-c)">${a}</b><span style="font-size:25px;line-height:1.35">${b}. <span style="opacity:.8">Prevención: ${c}.</span></span></div>`).join('')}
      </div>
    </div>
    <div class="a on-dark disc" style="left:1060px;top:700px;width:764px">
      <h3 class="disp" style="font-size:44px">${ml(['Descuentos por volumen'])}</h3>
      <div style="margin-top:22px;display:flex;flex-direction:column;gap:16px">
        ${DISC.map(([a, v], i) => `<div class="db" style="display:grid;grid-template-columns:1fr 330px;gap:16px;align-items:center"><span style="font-size:25px">${a}</span><div style="position:relative;height:36px"><i class="bar" style="position:absolute;left:0;top:6px;height:24px;width:${Math.max(6, v * 44)}px;border-radius:4px;background:${i === 3 ? '#D6A430' : '#F2A33A'};transform-origin:0 50%"></i><b class="data" style="position:absolute;left:${Math.max(6, v * 44) + 14}px;top:0;font-size:30px;white-space:nowrap">${v} %</b></div></div>`).join('')}
      </div>
    </div>`;
  },
  build(ctx, t0) {
    const { M, gsap } = ctx, el = this.el, s8 = ctx.scene('s08');
    const imp = el.querySelector('.imp'), chs = [...el.querySelectorAll('.ch')], con = el.querySelector('.con');
    const lns = [0, 1, 2].map((i) => el.querySelector('.ln' + i));
    gsap.set([imp, ...chs, con], { autoAlpha: 0 }); gsap.set(lns, { autoAlpha: 0 });
    gsap.set(el.querySelectorAll('.cr, .db'), { autoAlpha: 0, x: -16 }); gsap.set(el.querySelectorAll('.bar'), { scaleX: 0 });
    // relevo: el eslabón 7 (importador) se convierte en la ficha del importador; el globo se apaga
    const r7 = s8.querySelectorAll('.lk')[6];
    M.to(s8.querySelectorAll('.lk'), { autoAlpha: 0, x: -40, duration: 0.5, stagger: 0.03 }, t0);
    ctx.conceal(s8, t0);
    M.to(ctx.G, { dist: 3.6, tilt: 0, duration: 1.4, ease: 'inout' }, t0);
    ctx.on3d(ctx.globe, t0 + 1.3, 0);
    ctx.palette(t0, 1.3, 'oceano', 'noche');
    ctx.sceneOff(s8, t0 + 0.8); ctx.sceneOn(el, t0 + 0.4);
    gsap.set(imp, { scale: 0.92, x: 0, y: 0 });
    M.to(imp, { autoAlpha: 1, scale: 1, duration: 0.9, ease: 'out' }, t0 + 0.6);
    ctx.reveal(el.querySelector('h2'), t0 + 0.7);
    let t = t0 + 2.4; ctx.stop(t, 8, 0);
    // tres caminos
    t += 0.06;
    chs.forEach((c, i) => {
      M.to(lns[i], { autoAlpha: 1, duration: 0.5 }, t + [0, 0.08, 0.14][i]);
      gsap.set(c, { x: -40, scale: 0.96 });
      M.to(c, { autoAlpha: 1, x: 0, scale: 1, duration: 0.8, ease: 'out' }, t + 0.15 + [0, 0.08, 0.14][i]);
    });
    gsap.set(con, { scale: 0.94 }); M.to(con, { autoAlpha: 1, scale: 1, duration: 0.8, ease: 'out' }, t + 0.7);
    t += 2.2; ctx.stop(t, 8, 1);
    // conflictos
    t += 0.06;
    M.to(el.querySelector('.dia'), { scale: 0.74, y: -60, duration: 1.1, ease: 'inout' }, t);
    ctx.reveal(el.querySelector('.conf h3'), t + 0.5);
    M.to(el.querySelectorAll('.cr'), { autoAlpha: 1, x: 0, duration: 0.6, ease: 'out', stagger: (i) => [0, 0.07, 0.12][i] }, t + 0.7);
    t += 2.2; ctx.stop(t, 8, 2);
    // descuentos
    t += 0.06;
    ctx.reveal(el.querySelector('.disc h3'), t);
    M.to(el.querySelectorAll('.db'), { autoAlpha: 1, x: 0, duration: 0.5, ease: 'out', stagger: 0.07 }, t + 0.2);
    M.to(el.querySelectorAll('.bar'), { scaleX: 1, duration: 0.9, ease: 'out', stagger: 0.1 }, t + 0.4);
    t += 2.0; ctx.stop(t, 8, 3);
    return t;
  },
};

export const s10 = {
  id: 's10',
  mount(el) {
    const block = (cls, title, lines) => `<div class="a on-light ${cls}" style="left:96px;top:300px;width:600px"><h3 class="disp" style="font-size:54px">${ml([title])}</h3><p class="body" style="margin-top:20px">${ml(lines)}</p></div>`;
    el.innerHTML = `
    <div class="a on-light" style="left:96px;top:84px;width:900px"><h2 class="disp" style="font-size:84px">${ml(['Empaque y contenedor'])}</h2></div>
    ${block('k0', 'Frasco y caja', ['El frasco de vidrio es el envase', 'primario. La caja de doce, con', 'separadores, es el secundario:', 'el vidrio nunca choca.'])}
    ${block('k1', 'La tarima', ['Tarima de 1 200 × 800 mm, de', 'madera tratada con marca', 'NOM-144. Diez capas, 120 cajas,', '1 440 frascos.'])}
    ${block('k2', 'El contenedor', ['Contenedor seco de 20 pies:', 'once tarimas, 15 840 frascos,', 'unos 4 750 kg de producto.', 'No necesita refrigeración.'])}
    ${block('k3', 'Vista desde arriba', ['Siete tarimas en una fila y cuatro', 'giradas en la otra, en un solo', 'nivel para proteger el vidrio.'])}
    ${block('k4', 'Listo para zarpar', ['Puertas cerradas y precinto', 'numerado. Carga calzada', 'para el viaje.'])}
    <div class="a on-light legend" style="left:96px;top:620px;display:flex;flex-direction:column;gap:12px;font-size:26px;font-weight:500">
      <span><i style="display:inline-block;width:18px;height:18px;border-radius:4px;background:#B2122F;margin-right:12px"></i>Fresa: T1 a T4</span>
      <span><i style="display:inline-block;width:18px;height:18px;border-radius:4px;background:#D8791B;margin-right:12px"></i>Mango: T5 a T8</span>
      <span><i style="display:inline-block;width:18px;height:18px;border-radius:4px;background:#B84A66;margin-right:12px"></i>Guayaba: T9 a T11</span>
    </div>
    <div class="a on-light big" style="left:96px;top:660px">
      <b class="disp data cnt" style="font-size:110px;color:var(--fresa)">0</b>
      <span class="body" style="display:block;margin-top:-6px">frascos en el contenedor</span>
    </div>`;
  },
  build(ctx, t0) {
    const { M, gsap, CS } = ctx, el = this.el, s9 = ctx.scene('s09');
    const ks = [0, 1, 2, 3, 4].map((i) => el.querySelector('.k' + i));
    const cnt = el.querySelector('.cnt'), big = el.querySelector('.big'), legend = el.querySelector('.legend');
    gsap.set([big, legend], { autoAlpha: 0 });
    Object.assign(CS, { az: 28, el: 40, dist: 1.05, tx: 0, ty: 0.05, tz: 0, shift: 320, walls: 0.15, roof: 0, door: 1, containerOn: 0, sealOn: 0, openOn: 1, jarsIn: 0, flaps: 0, demo: 0, stack: 0, load: 0, dims: 0, tags: 0, lblBox: 0, lblPal: 0 });
    // relevo: un frasco 3D cae y se vuelve el primero de la caja
    ctx.conceal(s9, t0); M.to(s9.querySelectorAll('.imp,.ch,.con,.cr,.db,.dia svg'), { autoAlpha: 0, duration: 0.4, stagger: 0.02 }, t0);
    ctx.sceneOff(s9, t0 + 0.7); ctx.sceneOn(el, t0 + 0.4);
    ctx.palette(t0, 1.3, 'noche', 'crema');
    ctx.on3d(ctx.jars, t0 + 0.2);
    M.set(ctx.J.fresa, { x: 1240, y: -300, h: 520, ry: 0, rz: 0 }, t0 + 0.2);
    ctx.jar('fresa', { y: 520 }, t0 + 0.25, 1.0, 'out');
    ctx.jar('fresa', { y: 600, h: 90 }, t0 + 1.25, 0.6, 'inout');
    ctx.on3d(ctx.jars, t0 + 1.8, 0);
    ctx.on3d(ctx.cont, t0 + 1.0);
    M.to(CS, { jarsIn: 1, duration: 1.6, ease: 'power1.in' }, t0 + 1.4);
    M.to(CS, { lblBox: 1, duration: 0.4 }, t0 + 3.0);
    ctx.reveal(el.querySelector('h2'), t0 + 0.6); ctx.reveal(ks[0], t0 + 1.2, { stagger: 0.05 });
    ctx.hint(t0 + 2.4, true);
    let t = t0 + 3.6; ctx.stop(t, 9, 0);
    // tarima
    t += 0.06; ctx.conceal(ks[0], t); ctx.reveal(ks[1], t + 0.4, { stagger: 0.05 });
    M.to(CS, { lblBox: 0, duration: 0.3 }, t);
    M.to(CS, { flaps: 1, duration: 0.7, ease: 'inout' }, t);
    M.to(CS, { openOn: 0, duration: 0.01 }, t + 0.9);
    M.to(CS, { stack: 120, duration: 2.6, ease: 'power1.in' }, t + 0.8);
    M.to(CS, { az: 38, el: 22, dist: 4.4, ty: 0.75, duration: 2.4, ease: 'inout' }, t + 0.4);
    M.to(CS, { lblPal: 1, duration: 0.4 }, t + 3.2);
    t += 3.8; ctx.stop(t, 9, 1);
    // contenedor: la tarima entra y le siguen las otras diez
    t += 0.06; ctx.conceal(ks[1], t); ctx.reveal(ks[2], t + 0.4, { stagger: 0.05 });
    M.to(CS, { lblPal: 0, duration: 0.3 }, t);
    M.to(CS, { containerOn: 1, duration: 0.01 }, t + 0.2);
    M.to(CS, { az: 34, el: 26, dist: 11.5, tx: 0.4, ty: 1.0, duration: 2.2, ease: 'inout' }, t);
    M.to(CS, { demo: 1, duration: 1.4, ease: 'inout' }, t + 0.8);
    M.to(CS, { load: 1, duration: 4.0, ease: 'none' }, t + 2.0);
    gsap.set(big, { y: 20 }); M.to(big, { autoAlpha: 1, y: 0, duration: 0.6 }, t + 1.8);
    const c = { v: 1 }; cnt.textContent = '1 440';
    M.fromTo(c, { v: 1 }, { v: 11, duration: 4.0, ease: 'none', immediateRender: false, onUpdate: () => (cnt.textContent = String(Math.round(c.v) * 1440).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')) }, t + 2.0);
    t += 6.4; ctx.stop(t, 9, 2);
    // vista desde arriba
    t += 0.06; ctx.conceal(ks[2], t); ctx.reveal(ks[3], t + 0.4, { stagger: 0.05 }); M.to(big, { autoAlpha: 0, duration: 0.3 }, t);
    M.to(CS, { az: 0, el: 86, dist: 9.5, tx: 0.2, ty: 0.6, walls: 0.22, duration: 2.0, ease: 'inout' }, t);
    M.to(CS, { tags: 1, dims: 1, duration: 0.6 }, t + 1.5);
    gsap.set(legend, { y: 16 }); M.to(legend, { autoAlpha: 1, y: 0, duration: 0.6 }, t + 1.2);
    t += 2.8; ctx.stop(t, 9, 3);
    // exterior cerrado
    t += 0.06; ctx.conceal(ks[3], t); ctx.reveal(ks[4], t + 0.4, { stagger: 0.05 }); M.to(legend, { autoAlpha: 0, duration: 0.3 }, t);
    M.to(CS, { tags: 0, dims: 0, duration: 0.4 }, t);
    M.to(CS, { az: 128, el: 16, dist: 11, tx: 0.6, ty: 1.0, duration: 2.2, ease: 'inout' }, t);
    M.to(CS, { walls: 1, roof: 1, duration: 0.8 }, t + 0.4);
    M.to(CS, { door: 0, duration: 1.4, ease: 'inout' }, t + 1.2);
    M.to(CS, { sealOn: 1, duration: 0.01 }, t + 2.6);
    t += 3.2; ctx.stop(t, 9, 4);
    return t;
  },
};
