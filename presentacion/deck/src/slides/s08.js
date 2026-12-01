import gsap from 'gsap';
import { palette } from '../bg.js';

const LINKS = [
  { n: 'Productores y cooperativas', s: 'Fresa · guayaba · mango' },
  { n: 'Planta Tonalli, Zamora', s: 'Recepción y proceso' },
  { n: 'Transporte terrestre', s: 'Zamora → Veracruz' },
  { n: 'Puerto de Veracruz', s: 'Despacho y carga' },
  { n: 'Tránsito marítimo', s: 'Veracruz → San Petersburgo' },
  { n: 'Puerto de San Petersburgo', s: 'Importación y aduana' },
  { n: 'Importador y distribución', s: 'Retail · HoReCa · online' },
];
const COLORS = ['#4C7A34', '#B2122F', '#7A5A4D', '#D8791B', '#B84A66', '#7E0C20', '#4C7A34'];
const ROW0 = 300, ROWH = 82;

export const s08 = {
  id: 's08',
  mount(el) {
    el.innerHTML = `
    <div style="position:absolute;left:0;top:0;width:900px;height:1080px;background:linear-gradient(90deg,rgba(30,14,12,.94) 0%,rgba(30,14,12,.82) 55%,rgba(30,14,12,0) 100%)"></div>
    <div class="dark" style="position:absolute;left:70px;top:60px;width:760px">
      <div class="kicker amb" style="font-size:26px"><span class="mask"><span>Capítulo 3 · Distribución</span></span></div>
      <h1 style="font-size:80px;margin-top:8px"><span class="mask"><span>De la parcela al</span></span><span class="mask"><span class="amb">consumidor ruso</span></span></h1>
    </div>
    <div id="s8rail">
    ${LINKS.map((l, i) => `
      <div class="lk" data-i="${i}" style="position:absolute;left:70px;top:${ROW0 + i * ROWH}px;width:640px;height:76px;display:flex;align-items:center;gap:22px;opacity:.28">
        <span class="dot" style="flex:none;width:64px;height:64px;border-radius:50%;background:rgba(255,247,236,.18);border:3px solid rgba(255,247,236,.5);display:flex;align-items:center;justify-content:center;font-family:Fraunces,serif;font-weight:800;font-size:36px;color:#fff">${i + 1}</span>
        <span style="line-height:1.05"><b style="display:block;font-size:35px;font-weight:700">${l.n}</b><small style="font-size:26px;opacity:.75;font-weight:500">${l.s}</small></span>
      </div>`).join('')}
    </div>
    <div id="s8days" class="chip ambar" style="position:absolute;right:90px;bottom:100px;font-size:40px;padding:16px 34px;opacity:0;visibility:hidden"><span style="font-size:34px">⏱</span> <span id="s8daysTxt">0 días</span></div>
    <div id="s8note" class="dark" style="position:absolute;right:90px;top:70px;font-size:34px;font-weight:700;text-align:right;opacity:0;visibility:hidden;line-height:1.25"></div>
    <div id="s8ch" style="position:absolute;left:0;top:0;width:1920px;height:1080px;visibility:hidden;opacity:0">
      <div class="dark" style="position:absolute;left:0;top:60px;width:1920px;text-align:center">
        <div class="kicker amb" style="font-size:26px"><span class="mask"><span>Canal indirecto largo · distribución selectiva</span></span></div>
        <h2 style="font-size:84px;margin-top:6px"><span class="mask"><span>Un importador, <span class="amb">tres caminos</span></span></span></h2>
      </div>
      <svg id="s8lines" width="1920" height="1080" style="position:absolute;left:0;top:0" fill="none" stroke-width="7" stroke-linecap="round">
        ${[350, 580, 810].map((y, i) => `<path class="ln" d="M540 580 C 640 580 640 ${y} 740 ${y}" stroke="#F2A33A"/><path class="ln2" d="M1280 ${y} C 1380 ${y} 1380 580 1480 580" stroke="#F2A33A"/>`).join('')}
      </svg>
      <div class="cd imp card" style="position:absolute;left:120px;top:430px;width:420px;height:300px;background:#D8791B;color:#fff;padding:30px 34px">
        <div class="kicker" style="font-size:22px;opacity:.9">Único consignatario</div>
        <b class="serif" style="display:block;font-size:50px;line-height:1.05;margin-top:12px">Importador exclusivo</b>
        <span style="font-size:30px;display:block;margin-top:10px;font-weight:500">San Petersburgo y Moscú</span>
      </div>
      ${[
        ['Retail moderno', 'Cadenas como X5 Group, el mayor minorista', '#B2122F', 350],
        ['Gourmet y HoReCa', 'Hoteles, restaurantes y cafeterías', '#B84A66', 580],
        ['E-commerce', 'E-grocery, con el importador como vendedor', '#7A5A4D', 810],
      ].map(([a, b, c, y]) => `
      <div class="cd ch card" style="position:absolute;left:740px;top:${y - 105}px;width:540px;height:210px;background:#FEF6EB;border-left:14px solid ${c};padding:22px 30px">
        <b class="serif" style="display:block;font-size:46px;color:${c};line-height:1.05">${a}</b>
        <span style="font-size:30px;display:block;margin-top:10px;color:var(--cafe-o);line-height:1.25;font-weight:600">${b}</span>
      </div>`).join('')}
      <div class="cd con card" style="position:absolute;left:1480px;top:430px;width:340px;height:300px;background:#4C7A34;color:#fff;padding:30px 30px;text-align:center">
        <div style="font-size:84px;line-height:1">🥣</div>
        <b class="serif" style="display:block;font-size:42px;line-height:1.05;margin-top:12px">Consumidor final ruso</b>
      </div>
    </div>
    <div class="lt dark" id="s8lt" style="left:70px;bottom:50px;opacity:0"><i></i><div><b>Tania Mendoza Hurtado</b><small>Distribución y empaque</small></div></div>`;
  },
  build(ctx, t0) {
    const { M, jars, globe, bg } = ctx;
    const el = this.el, q = (s) => el.querySelector(s), qa = (s) => [...el.querySelectorAll(s)];
    const G = globe.G, canvas = globe.canvas;
    const rows = qa('.lk'), jarFresa = jars.find((j) => j.dataset.k === 'fresa');
    const s7 = document.querySelector('#sc-s07');
    Object.assign(G, { dist: 6, follow: 1, shift: 360, a: 0, b: 0, lonBias: 0 });
    gsap.set(canvas, { autoAlpha: 0 });
    gsap.set(q('#s8ch'), { autoAlpha: 0 });
    gsap.set(rows, { x: -50 });
    const light = (i, t) => {
      M.to(rows[i], { opacity: 1, x: 0, duration: 0.6, ease: 'back.out(1.6)' }, t);
      M.to(rows[i].querySelector('.dot'), { backgroundColor: COLORS[i], borderColor: '#FFF7EC', scale: 1.12, duration: 0.5, ease: 'back.out(3)' }, t);
      M.to(rows[i].querySelector('.dot'), { scale: 1, duration: 0.4 }, t + 0.5);
    };

    // === relevo S7 → S8: el frasco se hace el eslabón 1; el sello se abre y deja ver el globo ===
    palette(M, t0 + 0.2, 1.6, 'noche', 'oceano', bg);
    M.to(s7.querySelectorAll('.sl, .r7'), { autoAlpha: 0, scale: 0.4, duration: 0.6, stagger: 0.05, ease: 'back.in(2)' }, t0);
    ctx.unmask([...s7.querySelectorAll('.mask')], t0 + 0.1, { stagger: 0.04, dur: 0.5 });
    M.to(jarFresa, { x: 106, y: ROW0 + 40, scale: 0.16, rotation: 0, duration: 1.1, ease: 'expo.inOut' }, t0 + 0.4);
    ctx.sceneOff(s7, t0 + 1.0);
    ctx.sceneOn(el, t0 + 0.9);
    M.to(jarFresa, { autoAlpha: 0, duration: 0.25 }, t0 + 1.45);
    ctx.mask(qa('.kicker .mask'), t0 + 1.0, { dur: 0.8 });
    ctx.mask(qa('h1 .mask'), t0 + 1.1, { stagger: 0.16, dur: 1.0 });
    M.to(canvas, { autoAlpha: 1, duration: 1.2 }, t0 + 0.9);
    M.to(G, { dist: 2.7, duration: 2.8, ease: 'expo.out' }, t0 + 0.9);
    M.to(G, { nodeZamora: 1, duration: 0.6 }, t0 + 2.0);
    light(0, t0 + 1.5);
    M.to(qa('#s8lt'), { opacity: 1, duration: 0.6 }, t0 + 2.2);
    const s0 = t0 + 3.8;
    ctx.stop(s0, { n: 8, step: 'Eslabón 1 · Productores', speaker: 'Tania Mendoza', title: 'Cadena de suministro', notes: 'La cadena va de la parcela al consumidor ruso en siete eslabones: productores, planta, camión a Veracruz, puerto, buque, San Petersburgo y el importador.' });

    // === clic 1: eslabones 1 → 4 (por tierra, la cámara sigue la ruta) ===
    let t = s0 + 0.1;
    light(1, t);
    M.to(G, { a: 1, duration: 3.0, ease: 'power1.inOut' }, t + 0.5);
    M.to(G, { dist: 2.35, duration: 3.0, ease: 'power1.inOut' }, t + 0.5);
    light(2, t + 1.3);
    M.to(G, { nodeVeracruz: 1, duration: 0.5 }, t + 3.4);
    light(3, t + 3.4);
    t += 4.6;
    ctx.stop(t, { n: 8, step: 'Eslabones 1–4 · Por tierra', speaker: 'Tania Mendoza', title: 'Cadena de suministro', notes: 'La planta está en Zamora; el camión lleva el producto a Veracruz, donde se despacha y se carga.' });

    // === clic 2: eslabones 5 → 7 (por mar; el barco cruza el Atlántico) ===
    M.to(qa('#s8days'), { autoAlpha: 1, y: 0, duration: 0.6 }, t + 0.2);
    light(4, t + 0.5);
    M.to(G, { shipOn: 1, duration: 0.5, ease: 'back.out(2)' }, t + 0.5);
    M.to(G, { dist: 3.3, duration: 1.8, ease: 'power2.inOut' }, t + 0.5);
    M.to(G, { b: 1, duration: 7.6, ease: 'power1.inOut', onUpdate: () => { q('#s8daysTxt').textContent = G.b >= 0.995 ? '35–45 días puerta a puerta' : `Día ${Math.round(G.b * 40)}`; } }, t + 1.0);
    M.to(G, { dist: 2.6, duration: 2.4, ease: 'power2.inOut' }, t + 6.4);
    M.to(G, { nodeSpb: 1, duration: 0.6 }, t + 8.0);
    light(5, t + 8.0);
    light(6, t + 8.8);
    M.to(qa('#s8days'), { backgroundColor: '#4C7A34', duration: 0.4 }, t + 8.6);
    t += 9.8;
    ctx.stop(t, { n: 8, step: 'Eslabones 5–7 · Por mar', speaker: 'Tania Mendoza', title: 'Cadena de suministro', notes: 'La UEEA exige un importador residente que presente la documentación, así que Tonalli no puede vender directo.' });

    // === clic 3: el eslabón 7 (importador) se transforma en el canal de distribución ===
    const ch = q('#s8ch'), imp = ch.querySelector('.imp'), chs = [...ch.querySelectorAll('.ch')], con = ch.querySelector('.con');
    const l1 = [...ch.querySelectorAll('.ln')], l2 = [...ch.querySelectorAll('.ln2')];
    [...l1, ...l2].forEach((p) => { const L = p.getTotalLength(); gsap.set(p, { strokeDasharray: L, strokeDashoffset: L }); });
    gsap.set(imp, { scale: 0.2, x: -90, y: 190 }); gsap.set(chs, { scale: 0.6, x: -160, rotationX: 70, autoAlpha: 0, transformPerspective: 900 }); gsap.set(con, { scale: 0.6, autoAlpha: 0 });
    M.to(rows, { x: -700, autoAlpha: 0, duration: 0.7, stagger: 0.05, ease: 'power3.in' }, t);
    ctx.unmask(qa('h1 .mask'), t, { dur: 0.5 }); ctx.unmask(qa('.kicker .mask'), t, { dur: 0.5 });
    M.to(canvas, { opacity: 0.2, scale: 1.06, duration: 1.2 }, t);
    M.to('#glabels', { autoAlpha: 0, duration: 0.5 }, t);
    M.to(qa('#s8days'), { autoAlpha: 0, duration: 0.4 }, t);
    M.set(ch, { autoAlpha: 1 }, t + 0.6);
    M.to(imp, { scale: 1, x: 0, y: 0, duration: 1.0, ease: 'back.out(1.5)' }, t + 0.7);
    ctx.mask(ch.querySelectorAll('.mask'), t + 0.9, { stagger: 0.15, dur: 1.0 });
    chs.forEach((c, i) => {
      M.to(l1[i], { strokeDashoffset: 0, duration: 0.8, ease: 'power2.inOut' }, t + 1.3 + i * 0.3);
      M.to(c, { autoAlpha: 1, scale: 1, x: 0, rotationX: 0, duration: 0.8, ease: 'back.out(1.4)' }, t + 1.7 + i * 0.3);
      M.to(l2[i], { strokeDashoffset: 0, duration: 0.7, ease: 'power2.inOut' }, t + 2.5 + i * 0.2);
    });
    M.to(con, { autoAlpha: 1, scale: 1, duration: 0.8, ease: 'back.out(1.6)' }, t + 3.1);
    t += 5.0;
    ctx.stop(t, { n: 8, step: 'Canal de distribución', speaker: 'Tania Mendoza', title: 'Cadena de suministro', notes: 'Canal indirecto largo y multicanal con distribución selectiva: retail moderno como X5 Group, tiendas gourmet y HoReCa, y comercio electrónico siempre con el importador como vendedor registrado.' });
    ctx.pad(t);
    return t;
  },
};
