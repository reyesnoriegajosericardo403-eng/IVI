import gsap from 'gsap';
import { palette } from '../bg.js';

const NAMES = ['Diego Arriaga Rodríguez', 'Daniel Herrera Hernández', 'Tania Mendoza Hurtado', 'José Ricardo Reyes Noriega', 'Natalia Ximena Romero Rivera'];
export const JAR_S1 = { fresa: { x: 1215, y: 650, r: -10, s: 0.78 }, mango: { x: 1500, y: 600, r: 0, s: 1.05 }, guayaba: { x: 1785, y: 650, r: 10, s: 0.78 } };

export const s01 = {
  id: 's01',
  mount(el) {
    el.innerHTML = `
    <div class="kicker amb" style="position:absolute;left:90px;top:128px"><span class="mask"><span>Tonalli · Conservas sustentables</span></span></div>
    <h1 class="dark" style="position:absolute;left:90px;top:210px;font-size:112px;width:1060px">
      <span class="mask" id="t1a"><span>De Michoacán</span></span>
      <span class="mask" id="t1b"><span class="amb">a San Petersburgo</span></span>
    </h1>
    <div id="s1sub" class="dark" style="position:absolute;left:90px;top:580px;width:960px;font-size:42px;line-height:1.3;font-weight:500">
      <span class="mask"><span>Plan de exportación de mermelada a Rusia:</span></span>
      <span class="mask"><span>cadena de suministro sustentable</span></span>
      <span class="mask"><span>y logística internacional</span></span>
    </div>
    <div id="s1line" style="position:absolute;left:90px;top:792px;width:260px;height:8px;border-radius:4px;background:var(--ambar-c);transform-origin:0 50%"></div>
    <div id="s1names" style="position:absolute;left:90px;top:826px;width:1000px;display:flex;flex-wrap:wrap;gap:12px 12px">
      ${NAMES.map((n) => `<span class="chip glass n1" style="font-size:27px;padding:12px 24px">${n}</span>`).join('')}
    </div>
    <div class="lt dark" id="s1lt" style="display:none"></div>`;
  },
  build(ctx, t0) {
    const { M, jars, floaters, bg } = ctx;
    const el = this.el, q = (s) => el.querySelector(s);
    const kick = q('.kicker .mask'), tA = q('#t1a'), tB = q('#t1b'), sub = q('#s1sub'), line = q('#s1line');
    const chips = el.querySelectorAll('.n1');
    // estado inicial
    gsap.set(el, { autoAlpha: 1 });
    gsap.set(jars, { xPercent: -50, yPercent: -50, transformOrigin: '50% 60%' });
    jars.forEach((j) => { const p = JAR_S1[j.dataset.k]; gsap.set(j, { x: p.x, y: 1500, rotation: p.r * 2, scale: p.s, autoAlpha: 1, zIndex: j.dataset.k === 'mango' ? 3 : 2 }); });
    gsap.set(line, { scaleX: 0 }); gsap.set(chips, { autoAlpha: 0, y: 40, scale: .8 });
    // — entrada (0 → 3.6) —
    M.to('#curtain', { autoAlpha: 0, duration: 1.4, ease: 'power2.out' }, t0);
    ctx.mask([kick], t0 + 0.5, { dur: 1 });
    ctx.mask([tA, tB], t0 + 0.7, { stagger: 0.22, dur: 1.2 });
    ctx.mask(sub.querySelectorAll('.mask'), t0 + 1.5, { stagger: 0.14 });
    jars.forEach((j, i) => {
      const order = ['fresa', 'guayaba', 'mango'].indexOf(j.dataset.k);
      const p = JAR_S1[j.dataset.k];
      M.to(j, { y: p.y, rotation: p.r, duration: 1.5, ease: 'back.out(1.5)' }, t0 + 0.55 + order * 0.2);
    });
    M.to(floaters, { autoAlpha: 0.6, duration: 1.6, stagger: 0.07 }, t0 + 1.2);
    // — clic 1: aparecen los cinco nombres encadenados —
    ctx.stop(t0 + 3.4, { n: 1, step: 'Portada', speaker: 'Diego Arriaga', title: 'Portada', notes: 'Buenas tardes. Somos el equipo de Tonalli y hoy les contamos cómo una mermelada de Michoacán puede llegar a San Petersburgo. Soy Diego Arriaga; me acompañan Daniel, Tania, José Ricardo y Natalia.' });
    const c = t0 + 3.5;
    M.to(line, { scaleX: 1, duration: 0.9, ease: 'expo.out' }, c);
    M.to(chips, { autoAlpha: 1, y: 0, scale: 1, duration: 0.7, ease: 'back.out(1.8)', stagger: 0.28 }, c + 0.2);
    M.to(jars, { y: '-=18', duration: 0.5, yoyo: true, repeat: 1, ease: 'sine.inOut', stagger: 0.1 }, c + 0.3);
    const end = c + 2.4;
    ctx.stop(end, { n: 1, step: 'Equipo', speaker: 'Diego Arriaga', title: 'Portada', notes: 'Presentación del equipo.' });
    ctx.pad(end);
    return end;
  },
};
