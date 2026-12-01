import gsap from 'gsap';
import { palette } from '../bg.js';
import { seal } from '../art.js';

const SEALS = [
  { id: 'cof', top: 'AVISO SANITARIO', mid: 'COFEPRIS', bot: '', c: '#7E0C20', x: 1130, y: 280, r: -8 },
  { id: 'n251', top: 'HIGIENE ALIMENTARIA', mid: 'NOM-251', bot: 'SSA1-2009', c: '#B2122F', x: 1510, y: 300, r: 6 },
  { id: 'n130', top: 'ENVASE HERMÉTICO', mid: 'NOM-130', bot: 'SSA1-1995', c: '#4C7A34', x: 1130, y: 610, r: 5 },
  { id: 'haccp', top: 'CONTROL DE RIESGOS', mid: 'HACCP', bot: 'PUNTOS CRÍTICOS', c: '#D8791B', x: 1510, y: 630, r: -6 },
];

export const s07 = {
  id: 's07',
  mount(el) {
    el.innerHTML = `
    <div class="dark" style="position:absolute;left:90px;top:70px;width:1000px">
      <div class="kicker amb" style="font-size:26px"><span class="mask"><span>Capítulo 2 · Calidad e inocuidad</span></span></div>
      <h1 style="font-size:104px;margin-top:8px"><span class="mask"><span>Cada frasco,</span></span><span class="mask"><span class="amb">con sello</span></span></h1>
    </div>
    ${SEALS.map((s) => `<div class="sl" data-id="${s.id}" style="position:absolute;left:${s.x - 150}px;top:${s.y - 150}px;width:300px;height:300px;transform:scale(.93);visibility:hidden;opacity:0">${seal(s.id, s.top, s.mid, s.bot, s.c)}<div class="rip" style="position:absolute;left:0;top:0;width:300px;height:300px;border-radius:50%;border:6px solid var(--ambar-c);opacity:0"></div></div>`).join('')}
    <div id="s7law" class="dark" style="position:absolute;left:830px;top:96px;width:1000px;font-size:34px;line-height:1.3;opacity:.0"></div>
    <div id="s7ref" style="position:absolute;left:800px;top:820px;width:1030px;display:flex;flex-wrap:wrap;gap:16px;justify-content:flex-end">
      <span class="chip ambar r7" style="font-size:30px">Ley General de Salud</span>
      <span class="chip glass r7" style="font-size:30px">Codex CXS 296-2009</span>
      <span class="chip glass r7" style="font-size:30px">GOST 31712-2012 · Rusia</span>
    </div>
    <div class="lt dark" id="s7lt" style="left:90px;bottom:50px;opacity:0"><i></i><div><b>Daniel Herrera Hernández</b><small>Materia prima y producción</small></div></div>`;
  },
  build(ctx, t0) {
    const { M, jars, bg } = ctx;
    const el = this.el, q = (s) => el.querySelector(s), qa = (s) => [...el.querySelectorAll(s)];
    const jarFresa = jars.find((j) => j.dataset.k === 'fresa');
    const seals = qa('.sl'), refs = qa('.r7');
    gsap.set(refs, { autoAlpha: 0, y: 40 });
    // === relevo S6 → S7: la última estación (café) se expande y se vuelve el fondo ===
    const ficha = document.querySelector('#ficha');
    const s6 = document.querySelector('#sc-s06');
    M.set(ficha, { autoAlpha: 1 }, t0);
    M.fromTo(ficha, { x: 805, y: 250, width: 310, height: 400, borderRadius: 28, backgroundColor: '#7A5A4D' }, { x: 0, y: 0, width: 1920, height: 1080, borderRadius: 0, backgroundColor: '#3A1F1A', duration: 1.1, ease: 'expo.inOut', immediateRender: false }, t0 + 0.1);
    M.set(bg.mount.parentElement, { autoAlpha: 1 }, t0);
    ctx.sceneOff(s6, t0 + 1.2);
    palette(M, t0 + 0.6, 0.8, 'crema', 'noche', bg);
    ctx.sceneOn(el, t0 + 1.0);
    M.to(ficha, { autoAlpha: 0, duration: 0.7 }, t0 + 1.25);
    ctx.mask(qa('.kicker .mask'), t0 + 1.3, { dur: 0.9 });
    ctx.mask(qa('h1 .mask'), t0 + 1.45, { stagger: 0.18, dur: 1.1 });
    M.to(jarFresa, { x: 520, y: 690, scale: 1.12, rotation: -4, duration: 1.5, ease: 'back.out(1.4)' }, t0 + 1.3);
    M.set(jars, { zIndex: 3 }, t0 + 1.3);
    M.to(qa('#s7lt'), { opacity: 1, duration: 0.6 }, t0 + 2);
    const s0 = t0 + 3.4;
    ctx.stop(s0, { n: 7, step: 'Marco sanitario', speaker: 'Daniel Herrera', title: 'Marco sanitario', notes: 'Todo esto opera bajo la Ley General de Salud, aviso de funcionamiento ante COFEPRIS, la NOM-251 de higiene y la NOM-130 para envasados herméticos.' });

    // === sellos: se estampan encadenados ===
    const stamp = (i, t) => {
      const s = seals[i], rot = SEALS[i].r, rip = s.querySelector('.rip');
      gsap.set(s, { scale: 0.93 });
      M.fromTo(s, { scale: 2.8, rotation: -24, autoAlpha: 0 }, { scale: 1, rotation: rot, autoAlpha: 1, duration: 0.38, ease: 'power4.in', immediateRender: false }, t);
      M.fromTo(rip, { scale: 1, autoAlpha: 0.9 }, { scale: 1.9, autoAlpha: 0, duration: 0.8, ease: 'power2.out', immediateRender: false }, t + 0.36);
      M.to(el, { x: 8, y: 6, duration: 0.05, yoyo: true, repeat: 3 }, t + 0.36);
      M.to(el, { x: 0, y: 0, duration: 0.05 }, t + 0.6);
      M.to(jarFresa, { rotation: -4 + (i % 2 ? 2 : -2), duration: 0.2, yoyo: true, repeat: 1 }, t + 0.36);
    };
    let t = s0 + 0.1;
    stamp(0, t); stamp(1, t + 0.7);
    t += 2.4;
    ctx.stop(t, { n: 7, step: 'COFEPRIS · NOM-251', speaker: 'Daniel Herrera', title: 'Marco sanitario', notes: 'Higiene de alimentos NOM-251.' });
    stamp(2, t + 0.1); stamp(3, t + 0.8);
    t += 2.5;
    ctx.stop(t, { n: 7, step: 'NOM-130 · HACCP', speaker: 'Daniel Herrera', title: 'Marco sanitario', notes: 'NOM-130 para envasados herméticos y HACCP en cada etapa.' });
    M.to(refs, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.22, ease: 'back.out(1.8)' }, t + 0.1);
    M.to(jarFresa, { scale: 1.32, duration: 1.0, ease: 'sine.inOut', yoyo: true, repeat: 1 }, t + 0.2);
    t += 2.4;
    ctx.stop(t, { n: 7, step: 'Referencias', speaker: 'Daniel Herrera', title: 'Marco sanitario', notes: 'Y como referencia comercial validamos contra el Codex CXS 296 y la norma rusa GOST 31712. El producto sale de planta listo: ahora Tania explica cómo llega a manos del consumidor ruso.' });
    ctx.pad(t);
    return t;
  },
};
