// Bloque 4 · José Ricardo: etiqueta y normas, aranceles, Incoterm CIF a bordo del buque.
import { ml, lt, icon } from '../ui.js';

const ELEMENTS = ['Denominación del producto', 'Ingredientes', 'Cantidad neta', 'Fecha de elaboración', 'Vida útil', 'Conservación', 'Fabricante y dirección', 'Importador en la UEEA', 'Información nutricional', 'Marca de circulación EAC'];

export const s11 = {
  id: 's11',
  mount(el) {
    el.innerHTML = `
    <div class="a on-light" style="left:96px;top:96px;width:1000px"><h2 class="disp" style="font-size:74px">${ml(['La etiqueta habla ruso'])}</h2></div>
    <div class="a on-light iso" style="left:96px;top:280px;width:720px">
      <p class="lead">${ml(['Voluntarias, nos dan credibilidad:'])}</p>
      <div class="rows" style="margin-top:26px">
        ${[['ISO 22000', 'Gestión de inocuidad alimentaria'], ['ISO 9001', 'Gestión de la calidad'], ['ISPM 15', 'Madera tratada en las tarimas'], ['GS1', 'Códigos de barras de caja y tarima']].map(([a, b]) => `<div class="row">${icon('check')}<div>${ml([`<b>${a}</b>`, `<span>${b}</span>`])}</div></div>`).join('')}
      </div>
    </div>
    <div class="a on-light trcu" style="left:96px;top:280px;width:720px">
      <p class="lead">${ml(['Obligatorio para entrar a la', 'Unión Económica Euroasiática:'])}</p>
      <p class="disp" style="font-size:72px;margin-top:22px;color:var(--fresa)">${ml(['TR CU 022/2011'])}</p>
      <p class="body soft" style="margin-top:16px">${ml(['Etiquetado de alimentos, en ruso,', 'impreso en origen.'])}</p>
    </div>
    <div class="a on-light ten" style="left:96px;top:270px;width:760px">
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:18px 34px">
        ${ELEMENTS.map((e, i) => `<div class="el" style="display:flex;gap:14px;align-items:baseline"><b class="data" style="flex:none;width:40px;height:40px;border-radius:50%;background:var(--fresa);color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:20px">${i + 1}</b><span style="font-size:28px;line-height:1.25">${e}</span></div>`).join('')}
      </div>
      <p class="body soft note" style="margin-top:34px">${ml(['Etiquetar en origen evita reetiquetar', 'en destino, con su costo y su riesgo.'])}</p>
    </div>
    ${lt('jose', 'on-light')}`;
  },
  build(ctx, t0) {
    const { M, gsap, J } = ctx, el = this.el, s10 = ctx.scene('s10');
    const els = [...el.querySelectorAll('.el')];
    gsap.set(els, { autoAlpha: 0, y: 12 });
    // relevo: el contenedor se aleja y un frasco sale de él hacia la cámara
    ctx.conceal(s10, t0); ctx.hint(t0, false);
    M.to(ctx.CS, { dist: 26, el: 10, duration: 1.2, ease: 'inout' }, t0);
    ctx.on3d(ctx.cont, t0 + 1.1, 0);
    ctx.sceneOff(s10, t0 + 0.8); ctx.sceneOn(el, t0 + 0.4);
    ctx.on3d(ctx.jars, t0 + 0.6);
    M.set(J.fresa, { x: 1350, y: 560, h: 30, ry: -120, rz: 0, rx: 0 }, t0 + 0.6);
    ctx.jar('fresa', { h: 820, ry: 0 }, t0 + 0.7, 1.6, 'out');
    ctx.reveal(el.querySelector('h2'), t0 + 0.8);
    ctx.reveal(el.querySelector('.iso'), t0 + 1.2, { stagger: 0.05 });
    ctx.lowerThird(el, t0 + 1.6);
    let t = t0 + 3.2; ctx.stop(t, 10, 0);
    // el frasco gira: atrás está la etiqueta en ruso
    t += 0.06; ctx.hideLT(el, t);
    ctx.conceal(el.querySelector('.iso'), t);
    ctx.jar('fresa', { ry: 180 }, t + 0.1, 1.8, 'inout');
    ctx.reveal(el.querySelector('.trcu'), t + 0.5, { stagger: 0.07 });
    t += 2.4; ctx.stop(t, 10, 1);
    // acercamiento a la etiqueta: diez elementos
    t += 0.06;
    ctx.conceal(el.querySelector('.trcu'), t);
    ctx.jar('fresa', { x: 1390, y: 380, h: 1300, ry: 180, rx: 0 }, t + 0.1, 1.6, 'inout');
    M.to(els, { autoAlpha: 1, y: 0, duration: 0.55, ease: 'out', stagger: 0.06 }, t + 0.5);
    ctx.reveal(el.querySelector('.note'), t + 1.2);
    t += 2.6; ctx.stop(t, 10, 2);
    return t;
  },
};

export const s12 = {
  id: 's12',
  mount(el) {
    el.innerHTML = `
    <div class="a on-dark" style="left:96px;top:96px;width:1500px"><h2 class="disp" style="font-size:84px">${ml(['Lo que cuesta entrar'])}</h2></div>
    <div class="a on-dark nums" style="left:96px;top:330px;width:1730px;display:grid;grid-template-columns:1fr 1fr 1fr;gap:40px">
      ${[['10 %', 'Arancel a la mermelada de fresa'], ['12 %', 'Arancel a mango y guayaba'], ['22 %', 'IVA sobre valor más arancel']].map(([n, l], i) => `<div class="nb"><b class="disp data" style="display:block;font-size:128px;color:${['#FBF5EC', '#CFAE6B', '#FBF5EC'][i]}">${n}</b><span class="body" style="display:block;margin-top:8px">${l}</span></div>`).join('')}
    </div>
    <p class="a on-dark body soft pref" style="left:96px;top:600px;width:1100px">${ml(['Sin preferencia arancelaria: no hay acuerdo vigente entre México y la Unión.'])}</p>
    <div class="a on-dark eac" style="left:96px;top:690px;width:780px">
      <div style="display:flex;gap:28px;align-items:center">
        <svg class="ic" viewBox="0 0 180 70" width="180" height="70" style="flex:none"><rect x="2" y="2" width="176" height="66" fill="none" stroke="#FBF5EC" stroke-width="4"/><text x="90" y="52" text-anchor="middle" font-family=Jost font-weight="800" font-size="50" fill="#FBF5EC" letter-spacing="4">EAC</text></svg>
        <p class="body">${ml(['Conformidad EAC tramitada por el', 'importador, solicitante registrado.'])}</p>
      </div>
      <p class="body soft" style="margin-top:18px">${ml(['El embargo alimentario ruso de 2014', 'no incluye a México.'])}</p>
    </div>
    <div class="a on-dark reto" style="left:1000px;top:690px;width:830px">
      <p class="lead" style="font-size:36px">${ml(['El reto real es el entorno, no la norma:'])}</p>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px 30px;margin-top:20px;font-size:26px">
        ${[['ship', 'Pocas navieras'], ['check', 'Embarque piloto'], ['arrows', 'Transbordo obligado'], ['check', 'Importador verificado'], ['bank', 'Bancos y seguros'], ['check', 'Pago protegido']].map(([ic, txt], i) => `<span class="rt" style="display:flex;gap:12px;align-items:center;color:${i % 2 ? '#CFAE6B' : '#FBF5EC'}">${icon(ic, 36)}${txt}</span>`).join('')}
      </div>
    </div>`;
  },
  build(ctx, t0) {
    const { M, gsap, J } = ctx, el = this.el, s11 = ctx.scene('s11');
    const nbs = [...el.querySelectorAll('.nb')], rts = [...el.querySelectorAll('.rt')];
    gsap.set(nbs, { autoAlpha: 0, y: 30 }); gsap.set(rts, { autoAlpha: 0, x: -12 });
    ctx.conceal(s11, t0); M.to(s11.querySelectorAll('.el'), { autoAlpha: 0, duration: 0.3 }, t0);
    ctx.sceneOff(s11, t0 + 0.8); ctx.sceneOn(el, t0 + 0.4);
    ctx.palette(t0, 1.3, 'crema', 'guinda');
    // los tres frascos se colocan junto a su arancel
    M.set(J.mango, { x: 2300, y: 405, h: 170, ry: 0, rz: 0, rx: 0 }, t0);
    M.set(J.guayaba, { x: 2400, y: 405, h: 170, ry: 0, rz: 0, rx: 0 }, t0);
    ctx.jar('fresa', { x: 575, y: 405, h: 160, ry: 360 + 20, rx: 0 }, t0 + 0.1, 1.6, 'inout');
    ctx.jar('mango', { x: 1105, y: 405, h: 160 }, t0 + 0.4, 1.4, 'inout');
    ctx.jar('guayaba', { x: 1200, y: 405, h: 160 }, t0 + 0.5, 1.4, 'inout');
    ctx.reveal(el.querySelector('h2'), t0 + 0.6);
    M.to(nbs, { autoAlpha: 1, y: 0, duration: 0.9, ease: 'out', stagger: (i) => [0, 0.09, 0.15][i] }, t0 + 1.0);
    ctx.reveal(el.querySelector('.pref'), t0 + 1.6);
    let t = t0 + 3.0; ctx.stop(t, 11, 0);
    t += 0.06;
    ctx.reveal(el.querySelector('.eac'), t, { stagger: 0.06 });
    t += 2.0; ctx.stop(t, 11, 1);
    t += 0.06;
    M.to(el.querySelector('.eac'), { opacity: 0.55, duration: 0.5 }, t);
    ctx.reveal(el.querySelector('.reto'), t, { stagger: 0.06 });
    M.to(rts.filter((_, i) => i % 2 === 0), { autoAlpha: 1, x: 0, duration: 0.5, stagger: 0.08 }, t + 0.4);
    M.to(rts.filter((_, i) => i % 2 === 1), { autoAlpha: 1, x: 0, duration: 0.5, stagger: 0.08 }, t + 1.2);
    t += 2.4; ctx.stop(t, 11, 2);
    return t;
  },
};

// banda inferior del Incoterm: cinco puntos, costos y riesgo
const NODES = ['Planta Zamora', 'Terminal Veracruz', 'A bordo', 'Puerto San Petersburgo', 'Almacén del comprador'];
const NX = [520, 820, 1110, 1440, 1700];
const SELL = '#B2122F', BUY = '#CFAE6B';

export const s13 = {
  id: 's13',
  mount(el) {
    el.innerHTML = `
    <div class="a" style="left:0;top:0;width:1920px;height:320px;background:linear-gradient(180deg,rgba(22,5,10,.82),rgba(22,5,10,0))"></div>
    <div class="a" style="left:0;top:700px;width:1920px;height:380px;background:linear-gradient(0deg,rgba(22,5,10,.92) 40%,rgba(22,5,10,0))"></div>
    <div class="a on-dark" style="left:96px;top:70px;width:1500px">
      <h2 class="disp" style="font-size:80px">${ml(['Vendemos en CIF, San Petersburgo'])}</h2>
      <div class="cap" style="position:relative;height:56px;margin-top:14px">
        ${['Tonalli ya pagó el transporte interno y el despacho.', 'Al subir al buque, el riesgo pasa al comprador.', 'Tonalli paga el flete y un seguro de 110 % del valor.', 'El comprador paga descarga, arancel, IVA y entrega.'].map((c, i) => `<p class="lead c${i}" style="position:absolute;left:0;top:0;font-size:38px">${ml([c])}</p>`).join('')}
      </div>
    </div>
    <div class="a on-dark inc" style="left:0;top:722px;width:1920px;height:310px">
      <div class="a" style="left:96px;top:0;width:1728px;height:300px;border-radius:20px;background:rgba(22,5,10,.9);border:1px solid rgba(207,174,107,.28)"></div>
      <div class="a" style="left:130px;top:22px;display:flex;gap:22px;font-size:22px;font-weight:500;align-items:center"><span><i style="display:inline-block;width:16px;height:16px;border-radius:4px;background:${SELL};margin-right:8px;vertical-align:-1px"></i>Tonalli</span><span><i style="display:inline-block;width:16px;height:16px;border-radius:4px;background:${BUY};margin-right:8px;vertical-align:-1px"></i>Comprador</span></div>
      <div class="a" style="left:${NX[0]}px;top:84px;width:${NX[4] - NX[0]}px;height:2px;background:rgba(251,245,236,.3)"></div>
      ${NODES.map((n, i) => `<div class="a nd nd${i}" style="left:${NX[i] - 118}px;top:10px;width:236px;text-align:center"><span style="display:flex;align-items:flex-end;justify-content:center;font-size:23px;font-weight:${i === 2 ? 600 : 500};height:58px;line-height:1.15;${i === 2 ? 'color:var(--dorado)' : ''}">${n}</span><i style="display:block;margin:6px auto 0;width:${i === 2 ? 22 : 14}px;height:${i === 2 ? 22 : 14}px;border-radius:50%;background:${i === 2 ? BUY : '#FBF5EC'}"></i></div>`).join('')}
      <span class="a serif" style="left:130px;top:112px;font-size:27px;font-style:italic;font-weight:600;color:var(--dorado)">¿Quién paga?</span>
      <span class="a serif" style="left:130px;top:172px;font-size:27px;font-style:italic;font-weight:600;color:var(--dorado)">¿De quién es el riesgo?</span>
      ${[['cs', NX[0], NX[1], SELL, 'Transporte y despacho'], ['cs2', NX[1], NX[3], SELL, 'Flete marítimo y seguro'], ['cb', NX[3], NX[4], BUY, 'Arancel e IVA'], ['rs', NX[0], NX[2], SELL, 'Riesgo de Tonalli'], ['rb', NX[2], NX[4], BUY, 'Riesgo del comprador']].map(([c, x0, x1, col, txt]) => `<div class="a bar ${c}" style="left:${x0 + 2}px;top:${c[0] === 'c' ? 106 : 166}px;height:42px;width:${x1 - x0 - 4}px;border-radius:8px;background:${col};color:${col === BUY ? '#1A060B' : '#FBF5EC'}"><span style="padding-left:16px;font-size:23px;font-weight:600;line-height:42px;white-space:nowrap">${txt}</span></div>`).join('')}
      <div class="a flash" style="left:${NX[2] - 2}px;top:84px;width:4px;height:134px;background:${BUY};box-shadow:0 0 22px ${BUY}"></div>
      <div class="a mk1" style="left:${NX[2] - 2}px;top:156px;width:4px;height:74px;background:${BUY}"></div>
      <div class="a mk2" style="left:${NX[3] - 2}px;top:96px;width:4px;height:62px;background:#FBF5EC"></div>
      <span class="a mk1t serif" style="left:${NX[2] - 200}px;top:232px;width:400px;text-align:center;font-size:25px;font-style:italic;font-weight:600;color:var(--dorado)">Aquí cambia el riesgo</span>
      <span class="a mk2t serif" style="left:${NX[3] - 190}px;top:232px;width:380px;text-align:center;font-size:25px;font-style:italic;font-weight:600;color:#FBF5EC">Aquí cambia quién paga</span>
      <p class="a rec" style="left:130px;top:262px;width:1660px;font-size:22px;opacity:.85">En CIF, pagar el flete no es cargar el riesgo. Para vidrio en contenedor conviene evaluar CIP y un seguro de todo riesgo (ICC A).</p>
    </div>`;
  },
  build(ctx, t0) {
    const { M, gsap, SS } = ctx, el = this.el, s12 = ctx.scene('s12');
    const bar = (c) => el.querySelector('.' + c);
    gsap.set(['cs', 'cs2', 'cb', 'rs', 'rb'].map(bar), { clipPath: 'inset(0% 100% 0% 0%)' });
    gsap.set([bar('flash'), bar('rec'), bar('mk1'), bar('mk1t'), bar('mk2'), bar('mk2t')], { autoAlpha: 0 });
    Object.assign(SS, { lift: 0, sail: 0, unload: 0, sky: 0, glow: 0, follow: 0, fx: 0, fy: 6, fz: -8, az: 24, el: 12, dist: 110, lVer: 0, lSpb: 0, lTon: 0 });
    // relevo: los frascos suben al cielo y la cámara baja al muelle de Veracruz al atardecer
    ctx.conceal(s12, t0); M.to(s12.querySelectorAll('.nb,.rt'), { autoAlpha: 0, duration: 0.3 }, t0);
    ['fresa', 'mango', 'guayaba'].forEach((k, i) => ctx.jar(k, { y: -400 }, t0 + i * 0.06, 1.1, 'inout'));
    ctx.on3d(ctx.jars, t0 + 1.3, 0);
    ctx.on3d(ctx.ship, t0 + 0.3);
    M.to(SS, { dist: 62, el: 14, az: 30, duration: 3.0, ease: 'inout' }, t0 + 0.3);
    ctx.sceneOff(s12, t0 + 0.8); ctx.sceneOn(el, t0 + 0.6);
    ctx.palette(t0, 1.2, 'guinda', 'noche');
    M.to(SS, { lVer: 1, lTon: 1, duration: 0.5 }, t0 + 2.0);
    ctx.reveal(el.querySelector('h2'), t0 + 1.0);
    ctx.reveal(el.querySelector('.c0'), t0 + 1.5);
    M.to(bar('cs'), { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.9, ease: 'out' }, t0 + 1.8);
    M.to(bar('rs'), { clipPath: 'inset(0% 45% 0% 0%)', duration: 0.9, ease: 'out' }, t0 + 1.9);
    let t = t0 + 3.4; ctx.stop(t, 12, 0);
    // la grúa sube el contenedor; al cruzar la borda, el riesgo cambia de dueño
    t += 0.06;
    ctx.conceal(el.querySelector('.c0'), t);
    M.to(SS, { az: 64, el: 20, dist: 48, fy: 12, fz: -6, duration: 2.0, ease: 'inout' }, t);
    M.to(SS, { lift: 1, duration: 4.4, ease: 'none' }, t + 0.3);
    M.to(SS, { lVer: 0, duration: 0.4 }, t + 0.5);
    M.to(bar('rs'), { clipPath: 'inset(0% 0% 0% 0%)', duration: 3.0, ease: 'none' }, t + 0.3);
    const onBoard = t + 0.3 + 4.4 * 0.66;
    M.to(SS, { glow: 1, duration: 0.3 }, onBoard);
    M.to(bar('flash'), { autoAlpha: 1, duration: 0.15, yoyo: true, repeat: 3 }, onBoard);
    M.to([bar('mk1'), bar('mk1t')], { autoAlpha: 1, duration: 0.5 }, onBoard + 0.5);
    M.to(bar('rb'), { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.9, ease: 'out' }, onBoard + 0.1);
    ctx.reveal(el.querySelector('.c1'), onBoard);
    t += 5.2; ctx.stop(t, 12, 1);
    // zarpa: Tonalli paga flete y seguro
    t += 0.06;
    ctx.conceal(el.querySelector('.c1'), t);
    M.to(SS, { glow: 0, lTon: 0, duration: 0.4 }, t);
    M.to(SS, { follow: 1, az: 100, el: 10, dist: 85, fx: 10, fy: 6, fz: 0, duration: 2.0, ease: 'inout' }, t);
    M.to(SS, { sail: 0.8, duration: 4.6, ease: 'power1.in' }, t + 0.4);
    M.to(bar('cs2'), { clipPath: 'inset(0% 0% 0% 0%)', duration: 3.6, ease: 'none' }, t + 0.6);
    ctx.reveal(el.querySelector('.c2'), t + 0.6);
    t += 5.2; ctx.stop(t, 12, 2);
    // llega a San Petersburgo: paga el comprador
    t += 0.06;
    ctx.conceal(el.querySelector('.c2'), t);
    M.to(SS, { sail: 1, duration: 2.0, ease: 'power2.out' }, t);
    M.to(SS, { sky: 1, duration: 2.4 }, t);
    M.to(SS, { follow: 1, az: 40, el: 16, dist: 55, fx: 6, fy: 10, fz: -6, duration: 2.2, ease: 'inout' }, t);
    M.to(SS, { lSpb: 1, duration: 0.4 }, t + 1.6);
    M.to(SS, { unload: 1, duration: 3.6, ease: 'none' }, t + 2.0);
    M.to(bar('cb'), { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.2, ease: 'out' }, t + 2.4);
    ctx.reveal(el.querySelector('.c3'), t + 1.8);
    M.to([bar('mk2'), bar('mk2t')], { autoAlpha: 1, duration: 0.5 }, t + 2.4);
    M.to(bar('rec'), { autoAlpha: 0.85, duration: 0.6 }, t + 3.2);
    t += 5.8; ctx.stop(t, 12, 3);
    return t;
  },
};
