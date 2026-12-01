// Bloque 5 · Natalia: documentos y aduana, ruta marítima, costos, riesgos y dictamen.
import { ml, lt, icon } from '../ui.js';

const DOCS = [
  ['Contrato de compraventa', 'Tonalli e importador'], ['Factura comercial y CFDI', 'Tonalli'], ['Lista de empaque', 'Tonalli'], ['Carta de instrucciones', 'Tonalli'],
  ['Pedimento de exportación A1', 'Agente aduanal'], ['Conocimiento de embarque', 'Naviera'], ['Póliza de seguro', 'Aseguradora'], ['Certificado de origen', 'Si se solicita'],
  ['Certificado de libre venta', 'COFEPRIS, si se solicita'], ['Declaración de conformidad EAC', 'Importador'], ['Declaración de importación', 'Importador o agente ruso'],
];
const MX = ['Contrato y factura con CFDI de comercio exterior', 'Agente aduanal y ventanilla única (VUCTE)', 'Pedimento A1 y documentos electrónicos', 'Presentación en aduana y selección automatizada', 'Ingreso al recinto, carga a bordo y conocimiento de embarque', 'Seguro y envío de documentos al importador'];
const RU = ['Arribo y descarga en San Petersburgo', 'Declaración aduanera electrónica', 'Conformidad EAC y etiqueta en ruso', 'Pago de arancel e IVA', 'Revisión documental o física', 'Liberación y entrega al almacén'];

export const s14 = {
  id: 's14',
  mount(el) {
    const col = (cls, title, color, items, start) => `<div class="a on-light ${cls}" style="left:${cls === 'mx' ? 96 : 1000}px;top:250px;width:820px">
      <h3 class="disp" style="font-size:52px;color:${color}">${ml([title])}</h3>
      <div style="margin-top:24px;position:relative">
        <i class="line" style="position:absolute;left:21px;top:20px;bottom:20px;width:3px;background:${color};opacity:.35;transform-origin:50% 0"></i>
        ${items.map((s, i) => `<div class="st" style="display:flex;gap:22px;align-items:center;margin-bottom:22px;position:relative"><b class="data" style="flex:none;width:44px;height:44px;border-radius:50%;background:${color};color:#fff;display:flex;align-items:center;justify-content:center;font-size:21px">${start + i}</b><span style="font-size:28px;line-height:1.25">${s}</span></div>`).join('')}
      </div></div>`;
    el.innerHTML = `
    <div class="a on-light" style="left:96px;top:96px;width:1500px"><h2 class="disp" style="font-size:84px">${ml(['Once documentos, dos aduanas'])}</h2></div>
    <div class="a docs" style="left:0;top:0;width:1920px;height:1080px">
      ${DOCS.map(([a, b], i) => `<div class="a doc" style="left:${150 + (i % 4) * 420}px;top:${250 + Math.floor(i / 4) * 212}px;width:380px;height:176px;background:#FFFDF8;border:1px solid rgba(58,31,26,.14);box-shadow:0 22px 34px -24px rgba(58,31,26,.55);padding:22px 26px;clip-path:polygon(0 0,calc(100% - 34px) 0,100% 34px,100% 100%,0 100%)">
        <span style="color:var(--fresa)">${icon('doc', 34)}</span>
        <b style="display:block;font-family:Alegreya;font-weight:700;font-size:29px;line-height:1.1;color:var(--cafe-o);margin-top:8px">${a}</b>
        <span style="display:block;font-size:22px;color:#6A4A3E;margin-top:6px">${b}</span></div>`).join('')}
    </div>
    ${col('mx', 'Exportación en México', '#4C7A34', MX, 1)}
    ${col('ru', 'Importación en Rusia', '#7E0C20', RU, 7)}
    <p class="a on-light body soft foot" style="left:96px;top:960px;width:1700px;font-size:26px">${ml(['La exportación paga IVA 0 %. Con la documentación completa, la liberación en Rusia toma alrededor de un día hábil.'])}</p>
    ${lt('natalia', 'on-light')}`;
  },
  build(ctx, t0) {
    const { M, gsap, SS } = ctx, el = this.el, s13 = ctx.scene('s13');
    const docs = [...el.querySelectorAll('.doc')];
    const mx = el.querySelector('.mx'), ru = el.querySelector('.ru');
    gsap.set(docs, { autoAlpha: 0, y: 60, rotation: (i) => [-4, 3, -2, 5, -3, 2, -5, 4, -1, 3, -4][i] });
    gsap.set([...mx.querySelectorAll('.st'), ...ru.querySelectorAll('.st')], { autoAlpha: 0, x: -14 });
    gsap.set(el.querySelectorAll('.line'), { scaleY: 0 });
    // relevo: la cámara se aleja del muelle; los documentos del embarque caen sobre la mesa
    ctx.conceal(s13, t0); M.to(s13.querySelectorAll('.inc .bar, .inc .nd'), { autoAlpha: 0, duration: 0.4, stagger: 0.02 }, t0);
    M.to(SS, { el: 60, dist: 160, duration: 1.4, ease: 'inout' }, t0);
    ctx.on3d(ctx.ship, t0 + 1.2, 0);
    ctx.sceneOff(s13, t0 + 0.9); ctx.sceneOn(el, t0 + 0.6);
    ctx.palette(t0 + 0.2, 1.2, 'noche', 'crema');
    ctx.reveal(el.querySelector('h2'), t0 + 0.9);
    M.to(docs, { autoAlpha: 1, y: 0, rotation: (i) => [-1.5, 1, -0.5, 1.5, -1, 0.5, -1.5, 1, -0.5, 1, -1][i], duration: 0.8, ease: 'out', stagger: (i) => 0.06 * i * (1 - i * 0.03) }, t0 + 1.1);
    ctx.lowerThird(el, t0 + 1.8);
    let t = t0 + 3.4; ctx.stop(t, 13, 0);
    // México: los documentos se apilan y aparece el procedimiento
    t += 0.06; ctx.hideLT(el, t);
    M.to(docs, { x: (i) => 1500 - (150 + (i % 4) * 420) + i * 6, y: (i) => -(250 + Math.floor(i / 4) * 212) + 40 + i * 5, scale: 0.42, rotation: (i) => (i % 2 ? 4 : -4), duration: 1.1, ease: 'inout', stagger: 0.025 }, t);
    M.to(el.querySelector('.docs'), { autoAlpha: 0, duration: 0.5 }, t + 1.0);
    ctx.reveal(mx.querySelector('h3'), t + 0.6);
    M.to(mx.querySelector('.line'), { scaleY: 1, duration: 1.4, ease: 'inout' }, t + 0.7);
    M.to(mx.querySelectorAll('.st'), { autoAlpha: 1, x: 0, duration: 0.5, ease: 'out', stagger: 0.09 }, t + 0.8);
    t += 2.4; ctx.stop(t, 13, 1);
    // Rusia
    t += 0.06;
    M.to(mx, { opacity: 0.55, duration: 0.5 }, t);
    ctx.reveal(ru.querySelector('h3'), t + 0.1);
    M.to(ru.querySelector('.line'), { scaleY: 1, duration: 1.4, ease: 'inout' }, t + 0.2);
    M.to(ru.querySelectorAll('.st'), { autoAlpha: 1, x: 0, duration: 0.5, ease: 'out', stagger: 0.09 }, t + 0.3);
    ctx.reveal(el.querySelector('.foot'), t + 1.0);
    t += 2.2; ctx.stop(t, 13, 2);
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
        <div class="row q1"><svg class="ic" viewBox="0 0 24 24" width="48" height="48"><rect x="3" y="3" width="18" height="18" fill="none" stroke="#F2A33A" stroke-width="1.6"/><path d="M3 9l6-6M3 15L15 3M3 21L21 3M9 21l12-12M15 21l6-6" stroke="#B2122F" stroke-width="2"/></svg><div>${ml(['<b>Zonas que evitamos</b>', '<span>Mar Negro, en guerra; Mar Rojo</span>', '<span>y Golfo de Adén, con ataques a buques.</span>', '<span>Descartamos Novorossiysk.</span>'])}</div></div>
        <div class="row q2">${icon('arrows')}<div>${ml(['<b>Transbordo en Róterdam</b>', '<span>Un buque alimentador cruza los</span>', '<span>estrechos daneses y el Báltico.</span>'])}</div></div>
      </div>
      <div class="days" style="margin-top:40px"><b class="disp data" style="font-size:104px;color:var(--ambar-c)">35–45</b><span class="body" style="display:block">días puerta a puerta, estimados</span></div>
    </div>`;
  },
  build(ctx, t0) {
    const { M, gsap, G, GL } = ctx, el = this.el, s14 = ctx.scene('s14');
    const days = el.querySelector('.days'); gsap.set(days, { autoAlpha: 0 });
    ctx.conceal(s14, t0); M.to(s14.querySelectorAll('.st'), { autoAlpha: 0, duration: 0.3 }, t0);
    ctx.sceneOff(s14, t0 + 0.8); ctx.sceneOn(el, t0 + 0.5);
    ctx.palette(t0, 1.3, 'crema', 'oceano');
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
  ['Flete', 5000, 34230, '#D6A430', 's'], ['Seguro', 173, 39230, '#D6A430', 's'], ['Valor CIF', 39403, 0, '#7E0C20', 't'],
  ['Arancel', 4466, 39403, '#7A5A4D', 'b'], ['IVA', 9651, 43869, '#A88270', 'b'], ['Total', 53520, 0, '#3A1F1A', 't'],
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

const RISKS = [
  ['R1', 'Sin naviera confiable o se pierde el transbordo', 2, 2], ['R2', 'No poder cobrar ni asegurar por restricciones financieras', 2, 2],
  ['R3', 'Cambios en reglamentos o aranceles', 1, 2], ['R4', 'Rotura de frascos en tránsito', 1, 1], ['R5', 'Estacionalidad de la fruta', 0, 1], ['R6', 'Errores de documentación', 1, 0],
];
const KPI = [['≥ 90 %', 'Entregas a tiempo y completas'], ['≤ 28 días', 'Ciclo del pedido a la salida'], ['≤ 1 %', 'Frascos dañados por embarque'], ['0', 'Rechazos documentales'], ['100 %', 'Pagos a productores a tiempo']];
const CELL = 190, MX0 = 150, MY0 = 300;
const TONE = [['#4C7A34', '#9C8A3A', '#D8791B'], ['#9C8A3A', '#D8791B', '#B2122F'], ['#D8791B', '#B2122F', '#7E0C20']];

export const s17 = {
  id: 's17',
  mount(el) {
    el.innerHTML = `
    <div class="a on-dark" style="left:96px;top:96px;width:1700px"><h2 class="disp" style="font-size:84px">${ml(['Riesgos que medimos'])}</h2></div>
    <div class="a mat" style="left:0;top:0;width:900px;height:1080px">
      ${[0, 1, 2].map((imp) => [0, 1, 2].map((pr) => `<div class="a cell" style="left:${MX0 + pr * (CELL + 8)}px;top:${MY0 + (2 - imp) * (CELL + 8)}px;width:${CELL}px;height:${CELL}px;border-radius:10px;background:${TONE[imp][pr]};opacity:.32"></div>`).join('')).join('')}
      <span class="a" style="left:${MX0}px;top:${MY0 + 3 * (CELL + 8) + 6}px;width:${3 * CELL + 16}px;text-align:center;font-size:23px;opacity:.8">Probabilidad: baja, media, alta</span>
      <span class="a" style="left:${MX0 - 110}px;top:${MY0 + 1.5 * (CELL + 8)}px;font-size:23px;opacity:.8;transform:rotate(-90deg);transform-origin:50% 50%;white-space:nowrap">Impacto</span>
      ${RISKS.map(([k, , pr, imp], i) => `<b class="a rk data" style="left:${MX0 + pr * (CELL + 8) + (i % 2 ? 104 : 24)}px;top:${MY0 + (2 - imp) * (CELL + 8) + (i % 2 ? 104 : 24)}px;width:64px;height:64px;border-radius:50%;background:#FFF7EC;color:#3A1F1A;display:flex;align-items:center;justify-content:center;font-size:24px">${k}</b>`).join('')}
    </div>
    <div class="a on-dark list" style="left:960px;top:300px;width:860px">
      ${RISKS.map(([k, d], i) => `<div class="ri" style="display:grid;grid-template-columns:70px 1fr;gap:12px;margin-bottom:20px;${i < 2 ? '' : 'opacity:.7'}"><b class="data" style="font-size:28px;color:${i < 2 ? '#F2A33A' : '#FFF7EC'}">${k}</b><span style="font-size:27px;line-height:1.3">${d}</span></div>`).join('')}
      <p class="body soft" style="margin-top:14px;font-size:26px">Mitigación: varias cotizaciones, revisión legal y bancaria, anticipo parcial y un embarque piloto.</p>
    </div>
    <div class="a on-dark kpi" style="left:960px;top:290px;width:860px">
      ${KPI.map(([n, d]) => `<div class="kp" style="display:grid;grid-template-columns:260px 1fr;gap:20px;align-items:baseline;margin-bottom:26px"><b class="disp data" style="font-size:66px;color:var(--ambar-c)">${n}</b><span style="font-size:28px;line-height:1.25">${d}</span></div>`).join('')}
    </div>`;
  },
  build(ctx, t0) {
    const { M, gsap } = ctx, el = this.el, s16 = ctx.scene('s16');
    const cells = [...el.querySelectorAll('.cell')], rks = [...el.querySelectorAll('.rk')], ris = [...el.querySelectorAll('.ri')], kps = [...el.querySelectorAll('.kp')];
    gsap.set(cells, { scale: 0.9, autoAlpha: 0 }); gsap.set(rks, { autoAlpha: 0, y: -40, scale: 0.9 }); gsap.set([...ris, el.querySelector('.list p')], { autoAlpha: 0, x: -12 }); gsap.set(kps, { autoAlpha: 0, y: 16 });
    ctx.conceal(s16, t0); M.to(s16.querySelector('.chart'), { autoAlpha: 0, duration: 0.5 }, t0); M.to(s16.querySelectorAll('.k,.note'), { autoAlpha: 0, duration: 0.3 }, t0);
    ctx.sceneOff(s16, t0 + 0.7); ctx.sceneOn(el, t0 + 0.4);
    ctx.palette(t0, 1.2, 'crema', 'noche');
    ctx.reveal(el.querySelector('h2'), t0 + 0.6);
    M.to(cells, { autoAlpha: 0.32, scale: 1, duration: 0.6, ease: 'out', stagger: 0.03 }, t0 + 0.8);
    M.to(rks, { autoAlpha: 1, y: 0, scale: 1, duration: 0.7, ease: 'back.out(1.6)', stagger: (i) => [0, 0.08, 0.2, 0.28, 0.34, 0.4][i] }, t0 + 1.3);
    M.to(cells.filter((_, i) => i === 8), { autoAlpha: 0.85, duration: 0.5, yoyo: true, repeat: 3 }, t0 + 2.2);
    M.to(ris, { autoAlpha: (i) => (i < 2 ? 1 : 0.7), x: 0, duration: 0.5, ease: 'out', stagger: 0.07 }, t0 + 1.4);
    M.to(el.querySelector('.list p'), { autoAlpha: 1, x: 0, duration: 0.5 }, t0 + 2.0);
    let t = t0 + 3.2; ctx.stop(t, 16, 0);
    t += 0.06;
    M.to([...ris, el.querySelector('.list p')], { autoAlpha: 0, x: 12, duration: 0.3, stagger: 0.02 }, t);
    M.to(kps, { autoAlpha: 1, y: 0, duration: 0.6, ease: 'out', stagger: (i) => [0, 0.07, 0.12, 0.16, 0.19][i] }, t + 0.4);
    t += 2.0; ctx.stop(t, 16, 1);
    return t;
  },
};

const CONDS = [['Importador verificado', 'que tramite la conformidad EAC'], ['Servicio marítimo y pago confiables', 'naviera con transbordo y banco que acepte la operación'], ['Opinión legal favorable', 'sobre sanciones, antes de firmar']];
const TEAM = ['Diego Arriaga Rodríguez', 'Daniel Herrera Hernández', 'Tania Mendoza Hurtado', 'José Ricardo Reyes Noriega', 'Natalia Ximena Romero Rivera'];

export const s18 = {
  id: 's18',
  mount(el) {
    el.innerHTML = `
    <div class="a on-dark top" style="left:96px;top:96px;width:1000px">
      <h2 class="disp" style="font-size:100px">${ml(['Viable', 'con condiciones'])}</h2>
      <div style="margin-top:46px;display:flex;flex-direction:column;gap:26px">
        ${CONDS.map(([a, b], i) => `<div class="cd" style="display:grid;grid-template-columns:64px 1fr;gap:20px;align-items:center"><span class="lk" style="position:relative;width:56px;height:56px;color:rgba(255,247,236,.65)"><span class="a l0" style="left:0;top:0">${icon('lock', 56)}</span><span class="a l1" style="left:0;top:0;opacity:0;color:#F2A33A">${icon('unlock', 56)}</span></span><div><b style="display:block;font-family:Alegreya;font-weight:700;font-size:38px;line-height:1.1">${a}</b><span style="display:block;font-size:26px;opacity:.8;margin-top:4px">${b}</span></div></div>`).join('')}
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
    ctx.conceal(s17, t0); M.to(s17.querySelectorAll('.cell,.rk,.kp'), { autoAlpha: 0, duration: 0.4, stagger: 0.01 }, t0);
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
