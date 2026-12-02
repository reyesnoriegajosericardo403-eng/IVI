// Bloque 3 · Tania: la cadena en el globo, canales de distribución, empaque y contenedor 3D.
import { ml, lt, icon } from '../ui.js';

const LINKS = [
  ['Productores y cooperativas', 'Fresa, guayaba y mango'], ['Planta Tonalli, Zamora', 'Recepción y proceso'], ['Transporte terrestre', 'Zamora a Veracruz'],
  ['Puerto de Veracruz', 'Despacho y carga'], ['Tránsito marítimo', 'Atlántico y mar Báltico'], ['Puerto de San Petersburgo', 'Importación y aduana'], ['Importador y distribución', 'Retail, HoReCa y en línea'],
];
const LC = ['#4C7A34', '#B2122F', '#7A5A4D', '#D8791B', '#CFAE6B', '#5C0F22', '#4C7A34'];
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
      <span class="dot data" style="flex:none;width:56px;height:56px;border-radius:50%;border:2px solid rgba(251,245,236,.5);display:flex;align-items:center;justify-content:center;font-size:26px">${i + 1}</span>
      <span><b style="display:block;font-family:Bodoni;font-weight:700;font-size:34px;line-height:1.1">${l[0]}</b><span style="display:block;font-size:24px;opacity:.78;margin-top:2px">${l[1]}</span></span>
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
      M.to(rows[i].querySelector('.dot'), { backgroundColor: LC[i], borderColor: 'rgba(251,245,236,0)', duration: 0.5 }, t);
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

const DISC = [['1 contenedor por pedido', 0], ['2 o 3 contenedores por trimestre', 3], ['4 o más por trimestre', 5], ['Primer pedido de un canal nuevo', 2]];
const CAPS = ['Un solo importador recibe el contenedor.', 'Tres caminos selectivos hasta la mesa rusa.', 'Más canales, más tensiones: así las prevenimos.', 'Descuentos que premian el volumen.'];

export const s09 = {
  id: 's09',
  mount(el) {
    el.innerHTML = `
    <div class="a" style="left:0;top:0;width:1920px;height:300px;background:linear-gradient(180deg,rgba(22,5,10,.86),rgba(22,5,10,0))"></div>
    <div class="a" style="left:0;top:0;width:1100px;height:1080px;background:linear-gradient(90deg,rgba(22,5,10,.9) 0%,rgba(22,5,10,.75) 45%,rgba(22,5,10,0) 100%)"></div>
    <div class="a on-dark" style="left:96px;top:64px;width:1500px">
      <h2 class="disp" style="font-size:80px">${ml(['Un importador, tres caminos'])}</h2>
      <div style="position:relative;height:52px;margin-top:10px">${CAPS.map((c, i) => `<p class="lead c${i}" style="position:absolute;left:0;top:0;font-size:34px">${ml([c])}</p>`).join('')}</div>
    </div>
    <div class="a on-dark k0" style="left:96px;top:300px;width:640px">
      <h3 class="disp" style="font-size:50px">${ml(['¿Por qué un importador?'])}</h3>
      <p class="body" style="margin-top:16px">${ml(['Solo un residente de la Unión puede', 'declarar la mercancía y tramitar la EAC.'])}</p>
      <p class="body soft" style="margin-top:12px">${ml(['Uno solo evita que dos distribuidores', 'compitan por el mismo cliente.'])}</p>
    </div>
    <div class="a on-dark k1" style="left:96px;top:300px;width:640px">
      <div class="rows" style="gap:22px">
        ${[['#B2122F', 'Retail moderno', 'Volumen y anaquel: cadenas como X5 Group, el mayor minorista de alimentos.'], ['#D86A86', 'Gourmet y HoReCa', 'Margen y relato de comercio justo, vía distribuidor especializado.'], ['#CFAE6B', 'Comercio electrónico', 'Cobertura nacional; el importador es el vendedor registrado.']].map(([c, a, b]) => `<div class="chn" style="display:grid;grid-template-columns:30px 1fr;gap:14px;align-items:baseline"><i style="width:18px;height:18px;border-radius:50%;background:${c};display:block"></i><div><b style="display:block;font-family:BodoniTitle,Bodoni,serif;font-weight:700;font-size:34px;color:${c === '#B2122F' ? '#F08A9C' : c === '#D86A86' ? '#F2A9BB' : '#E2C487'}">${a}</b><span style="display:block;font-size:25px;line-height:1.35;margin-top:4px">${b}</span></div></div>`).join('')}
        <div class="chn" style="display:grid;grid-template-columns:30px 1fr;gap:14px;align-items:baseline;margin-top:6px"><i style="width:18px;height:18px;border-radius:50%;background:#FBF5EC;display:block"></i><div><b style="display:block;font-family:BodoniTitle,Bodoni,serif;font-weight:700;font-size:34px">Consumidor final ruso</b><span style="display:block;font-size:25px;line-height:1.35;margin-top:4px">En tienda, en un café o desde su teléfono.</span></div></div>
      </div>
    </div>
    <div class="a on-dark conf" style="left:96px;top:330px;width:700px">
      <div class="rows" style="gap:16px">
        ${[['Vertical', 'retrasos, calidad o pagos', 'contrato con Incoterm, plazos y arbitraje'], ['Horizontal', 'dos distribuidores, un mismo cliente', 'territorios definidos e importador exclusivo'], ['Entre canales', 'precio en línea por debajo de tienda', 'precio mínimo sugerido por canal']].map(([a, b, c]) => `
        <div class="cr" style="display:grid;grid-template-columns:1fr;gap:4px"><b style="font-family:Bodoni;font-weight:700;font-size:32px;color:var(--ambar-c)">${a}</b><span style="font-size:25px;line-height:1.35">${b}. <span style="opacity:.8">Prevención: ${c}.</span></span></div>`).join('')}
      </div>
    </div>
    <div class="a on-dark disc" style="left:96px;top:330px;width:720px">
      <div style="display:flex;flex-direction:column;gap:16px">
        ${DISC.map(([a, v], i) => `<div class="db" style="display:grid;grid-template-columns:1fr 330px;gap:16px;align-items:center"><span style="font-size:26px">${a}</span><div style="position:relative;height:36px"><i class="bar" style="position:absolute;left:0;top:6px;height:24px;width:${Math.max(6, v * 44)}px;border-radius:4px;background:${i === 3 ? '#E2C487' : '#CFAE6B'};transform-origin:0 50%"></i><b class="data" style="position:absolute;left:${Math.max(6, v * 44) + 14}px;top:0;font-size:30px;white-space:nowrap">${v} %</b></div></div>`).join('')}
      </div>
    </div>`;
  },
  build(ctx, t0) {
    const { M, gsap, G, GL, CH } = ctx, el = this.el, s8 = ctx.scene('s08');
    const caps = [0, 1, 2, 3].map((i) => el.querySelector('.c' + i));
    gsap.set(el.querySelectorAll('.cr, .db'), { autoAlpha: 0, x: -16 }); gsap.set(el.querySelectorAll('.bar'), { scaleX: 0 });
    const chn = [...el.querySelectorAll('.chn')]; gsap.set(chn, { autoAlpha: 0, x: -16 });
    const on = (keys, tt, v = 1, d = 0.5) => M.to(CH, { ...Object.fromEntries(keys.map((k) => ['l_' + k, v])), duration: d }, tt);
    const cam = (o, tt, d = 2) => M.to(CH, { ...o, duration: d, ease: 'inout' }, tt);
    // relevo: la cámara del globo se zambulle en San Petersburgo y aterriza en la maqueta del puerto
    M.to(s8.querySelectorAll('.lk'), { autoAlpha: 0, x: -40, duration: 0.5, stagger: 0.03 }, t0);
    ctx.conceal(s8, t0);
    M.to(GL, { spb: 0, finlandia: 0, baltico: 0, skagen: 0, rotterdam: 0, duration: 0.4 }, t0);
    M.to(G, { follow: 0, lon: 30.2, lat: 59.93, dist: 1.035, tilt: 62, shift: 0, duration: 1.5, ease: 'power3.in' }, t0 + 0.1);
    M.to('#curtain', { autoAlpha: 1, duration: 0.3, ease: 'power2.in' }, t0 + 1.25);
    ctx.on3d(ctx.globe, t0 + 1.55, 0);
    Object.assign(CH, { shift: 300, tx: -16, ty: 0, tz: 0, az: -8, el: 80, dist: 90, lift: 0, truck: 0, door: 0, retail: 0, horeca: 0, online: 0, home: 0, rival: 0, clash: 0, terr: 0, price: 0, fix: 0, stack: 0 });
    Object.keys(CH).forEach((k) => { if (k.startsWith('l_')) CH[k] = 0; });
    ctx.on3d(ctx.channels, t0 + 1.55);
    ctx.palette(t0 + 1.3, 0.4, 'oceano', 'noche');
    ctx.sceneOff(s8, t0 + 1.5); ctx.sceneOn(el, t0 + 1.5);
    M.to('#curtain', { autoAlpha: 0, duration: 0.7, ease: 'power2.out' }, t0 + 1.6);
    cam({ tx: -13, ty: 2.5, tz: 0, az: -14, el: 30, dist: 36 }, t0 + 1.6, 2.6);
    ctx.reveal(el.querySelector('h2'), t0 + 2.0); ctx.reveal(caps[0], t0 + 2.3);
    on(['port'], t0 + 2.6);
    // la grúa baja el contenedor al camión y el camión entra al almacén del importador
    M.to(CH, { lift: 1, duration: 2.4, ease: 'none' }, t0 + 2.4);
    on(['port'], t0 + 4.6, 0, 0.3);
    cam({ tx: -3, ty: 1.5, tz: 0, az: -22, el: 28, dist: 34 }, t0 + 4.6, 2.8);
    M.to(CH, { truck: 0.62, duration: 2.0, ease: 'power2.inOut' }, t0 + 4.9);
    M.to(CH, { door: 1, duration: 0.8 }, t0 + 6.3);
    M.to(CH, { truck: 1, duration: 1.2, ease: 'power1.in' }, t0 + 6.9);
    M.to(CH, { door: 0, duration: 0.8 }, t0 + 8.1);
    ctx.reveal(el.querySelector('.k0'), t0 + 6.6, { stagger: 0.06 });
    let t = t0 + 8.6; ctx.stop(t, 8, 0);
    // tres caminos: el producto sale del almacén por rutas selectivas y llega a la mesa
    t += 0.06;
    ctx.conceal(caps[0], t); ctx.reveal(caps[1], t + 0.3);
    ctx.conceal(el.querySelector('.k0'), t);
    cam({ tx: 15, ty: 0, tz: 0.5, az: 0, el: 54, dist: 66 }, t, 2.4);
    ['retail', 'horeca', 'online'].forEach((k, i) => {
      M.to(CH, { [k]: 1, duration: 1.6, ease: 'power1.inOut' }, t + 1.0 + i * 0.9);
      M.to(chn[i], { autoAlpha: 1, x: 0, duration: 0.6, ease: 'out' }, t + 1.3 + i * 0.9);
    });
    M.to(CH, { home: 1, duration: 1.6, ease: 'power1.inOut' }, t + 4.4);
    cam({ tx: 17, ty: 0, tz: 0.5, az: 0, el: 50, dist: 66 }, t + 4.2, 2.2);
    M.to(chn[3], { autoAlpha: 1, x: 0, duration: 0.6, ease: 'out' }, t + 5.2); on(['home'], t + 5.6);
    t += 6.8; ctx.stop(t, 8, 1);
    // conflictos: rival, territorio exclusivo y precio mínimo
    t += 0.06;
    ctx.conceal(caps[1], t); ctx.reveal(caps[2], t + 0.3);
    on(['home'], t, 0, 0.4); M.to(chn, { autoAlpha: 0, duration: 0.3 }, t);
    cam({ tx: 10, ty: 0, tz: -3, az: -8, el: 50, dist: 58 }, t, 2.0);
    M.to(el.querySelectorAll('.cr'), { autoAlpha: 1, x: 0, duration: 0.5, ease: 'out', stagger: 0.08 }, t + 0.4);
    on(['vert'], t + 0.8); on(['vert'], t + 3.6, 0, 0.3);
    M.to(CH, { rival: 1, duration: 2.2, ease: 'power1.inOut' }, t + 1.0); on(['rival'], t + 1.4);
    M.to(CH, { clash: 1, duration: 0.4 }, t + 3.1); on(['clash'], t + 3.2);
    M.to(CH, { terr: 1, duration: 1.0, ease: 'power2.out' }, t + 4.4); on(['rival', 'clash'], t + 4.4, 0, 0.4); on(['terr'], t + 4.8);
    on(['pStore', 'pOnline'], t + 5.6);
    on(['pOnline'], t + 7.0, 0, 0.3); on(['pFix'], t + 7.1);
    t += 8.4; ctx.stop(t, 8, 2);
    // descuentos: pilas de contenedores en el muelle
    t += 0.06;
    ctx.conceal(caps[2], t); ctx.reveal(caps[3], t + 0.3);
    on(['terr', 'pStore', 'pFix'], t, 0, 0.4); M.to(CH, { terr: 0, duration: 0.6 }, t);
    M.to(el.querySelectorAll('.cr'), { autoAlpha: 0, duration: 0.3 }, t);
    cam({ tx: -10, ty: 4.5, tz: -9, az: 128, el: 20, dist: 50 }, t, 2.2);
    M.to(CH, { stack: 1, duration: 2.4, ease: 'none' }, t + 1.0);
    on(['d0'], t + 1.6); on(['d1'], t + 2.4); on(['d2'], t + 3.2);
    M.to(el.querySelectorAll('.db'), { autoAlpha: 1, x: 0, duration: 0.5, ease: 'out', stagger: 0.07 }, t + 0.6);
    M.to(el.querySelectorAll('.bar'), { scaleX: 1, duration: 0.9, ease: 'out', stagger: 0.1 }, t + 0.8);
    t += 4.4; ctx.stop(t, 8, 3);
    return t;
  },
};

export const s10 = {
  id: 's10',
  mount(el) {
    const block = (cls, title, lines) => `<div class="a on-light ${cls}" style="left:96px;top:300px;width:600px"><h3 class="disp" style="font-size:54px">${ml([title])}</h3><p class="body" style="margin-top:20px">${ml(lines)}</p></div>`;
    el.innerHTML = `
    <div class="a on-light" style="left:96px;top:84px;width:1200px"><h2 class="disp" style="font-size:80px">${ml(['Empaque y contenedor'])}</h2></div>
    ${block('k0', 'Frasco y caja', ['El frasco de vidrio es el envase', 'primario. La caja de doce, con', 'separadores, es el secundario:', 'el vidrio nunca choca.'])}
    ${block('k1', 'La tarima', ['Tarima de 1 200 × 800 mm, de', 'madera tratada con marca', 'NOM-144. Diez capas, 120 cajas,', '1 440 frascos.'])}
    ${block('k2', 'El contenedor', ['Contenedor seco de 20 pies:', 'once tarimas, 15 840 frascos,', 'unos 4 750 kg de producto.', 'No necesita refrigeración.'])}
    ${block('k3', 'Vista desde arriba', ['Siete tarimas en una fila y cuatro', 'giradas en la otra, en un solo', 'nivel para proteger el vidrio.'])}
    ${block('k5', 'Así viaja protegida', ['Película estirable, esquineros y flejes', 'en cada tarima, con su etiqueta de', 'lote y destino. Bolsas de aire y', 'travesaño: la carga no se mueve.', 'Desecantes contra la condensación.'])}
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
    const ks = [0, 1, 2, 3, 4, 5].map((i) => el.querySelector('.k' + i));
    const cnt = el.querySelector('.cnt'), big = el.querySelector('.big'), legend = el.querySelector('.legend');
    gsap.set([big, legend], { autoAlpha: 0 });
    Object.assign(CS, { az: 28, el: 40, dist: 1.05, tx: 0, ty: 0.05, tz: 0, shift: 320, walls: 0.15, roof: 0, door: 1, containerOn: 0, sealOn: 0, openOn: 1, jarsIn: 0, flaps: 0, demo: 0, stack: 0, load: 0, dims: 0, tags: 0, lblBox: 0, lblPal: 0, film: 0, corner: 0, strap: 0, ptag: 0, bags: 0, brace: 0, dry: 0, lFilm: 0, lCorner: 0, lStrap: 0, lTag: 0, lBags: 0, lBrace: 0, lDry: 0 });
    // relevo: un frasco 3D cae y se vuelve el primero de la caja
    ctx.conceal(s9, t0); M.to(s9.querySelectorAll('.db, .conf-scrim'), { autoAlpha: 0, duration: 0.4, stagger: 0.02 }, t0);
    Object.keys(ctx.CH).forEach((k) => { if (k.startsWith('l_')) M.to(ctx.CH, { [k]: 0, duration: 0.3 }, t0); });
    M.to(ctx.CH, { dist: 70, el: 70, duration: 1.0, ease: 'inout' }, t0); ctx.on3d(ctx.channels, t0 + 0.95, 0);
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
    // protección de la carga: unitización de cada tarima y calzado dentro del contenedor
    t += 0.06; ctx.conceal(ks[3], t); ctx.reveal(ks[5], t + 0.4, { stagger: 0.05 }); M.to(legend, { autoAlpha: 0, duration: 0.3 }, t);
    M.to(CS, { tags: 0, dims: 0, duration: 0.4 }, t);
    M.to(CS, { az: 58, el: 22, dist: 4.6, tx: 1.3, ty: 0.8, tz: 0.7, walls: 0.07, duration: 2.0, ease: 'inout' }, t);
    M.to(CS, { film: 1, duration: 1.6, ease: 'power1.inOut' }, t + 0.8); M.to(CS, { lFilm: 1, duration: 0.4 }, t + 1.5);
    M.to(CS, { corner: 1, duration: 1.0, ease: 'power2.out' }, t + 1.7); M.to(CS, { lCorner: 1, duration: 0.4 }, t + 2.1);
    M.to(CS, { strap: 1, duration: 0.9, ease: 'power2.out' }, t + 2.5); M.to(CS, { lStrap: 1, duration: 0.4 }, t + 2.8);
    M.to(CS, { ptag: 1, duration: 0.6, ease: 'back.out(1.6)' }, t + 3.1); M.to(CS, { lTag: 1, duration: 0.4 }, t + 3.3);
    M.to(CS, { lFilm: 0, lCorner: 0, lStrap: 0, lTag: 0, duration: 0.4 }, t + 4.3);
    M.to(CS, { az: 44, el: 52, dist: 10.5, tx: 0.3, ty: 0.6, tz: 0, walls: 0.07, duration: 2.0, ease: 'inout' }, t + 4.2);
    M.to(CS, { bags: 1, duration: 1.5, ease: 'power1.out' }, t + 5.0); M.to(CS, { lBags: 1, duration: 0.4 }, t + 5.6);
    M.to(CS, { brace: 1, duration: 0.9, ease: 'power2.out' }, t + 5.9); M.to(CS, { lBrace: 1, duration: 0.4 }, t + 6.3);
    M.to(CS, { dry: 1, duration: 0.9, ease: 'power2.out' }, t + 6.6); M.to(CS, { lDry: 1, duration: 0.4 }, t + 7.0);
    t += 8.0; ctx.stop(t, 9, 4);
    // exterior cerrado
    t += 0.06; ctx.conceal(ks[5], t); ctx.reveal(ks[4], t + 0.4, { stagger: 0.05 });
    M.to(CS, { lBags: 0, lBrace: 0, lDry: 0, duration: 0.4 }, t);
    M.to(CS, { az: 128, el: 16, dist: 11, tx: 0.6, ty: 1.0, tz: 0, duration: 2.2, ease: 'inout' }, t);
    M.to(CS, { walls: 1, roof: 1, duration: 0.8 }, t + 0.4);
    M.to(CS, { door: 0, duration: 1.4, ease: 'inout' }, t + 1.2);
    M.to(CS, { sealOn: 1, duration: 0.01 }, t + 2.6);
    t += 3.2; ctx.stop(t, 9, 5);
    return t;
  },
};
