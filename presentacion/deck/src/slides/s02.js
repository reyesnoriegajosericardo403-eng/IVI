import gsap from 'gsap';
import { palette } from '../bg.js';
import { JAR_S1 } from './s01.js';

const FLAV = {
  fresa: { name: 'Fresa', tag: 'Sabor 1 · Michoacán', color: 'var(--fresa)', es: 'Mermelada de fresa', en: 'Strawberry jam', ru: 'Джем клубничный', fact: 'Michoacán produce 59 % de la fresa de México.' },
  mango: { name: 'Mango Ataulfo', tag: 'Sabor 2 · Chiapas', color: 'var(--ambar)', es: 'Mermelada de mango Ataulfo', en: 'Ataulfo mango jam', ru: 'Джем из манго', fact: 'Del Soconusco, Chiapas, en pulpa congelada todo el año.' },
  guayaba: { name: 'Guayaba', tag: 'Sabor 3 · Michoacán', color: 'var(--guayaba)', es: 'Mermelada de guayaba', en: 'Guava jam', ru: 'Джем из гуявы', fact: 'Fruta de Michoacán, a precio justo por temporada.' },
};
const ORDER = ['fresa', 'mango', 'guayaba'];
export const FOCUS = { x: 560, y: 570, s: 1.5 };
const POOL = [{ x: 1180, y: 800, s: 0.58 }, { x: 1440, y: 800, s: 0.58 }];
const ROW = { fresa: { x: 560, y: 610, s: 1 }, mango: { x: 960, y: 610, s: 1 }, guayaba: { x: 1360, y: 610, s: 1 } };
const BOTTOM = { fresa: { x: 700, y: 880, s: 0.5 }, mango: { x: 960, y: 880, s: 0.5 }, guayaba: { x: 1220, y: 880, s: 0.5 } };

export const s02 = {
  id: 's02',
  mount(el) {
    el.innerHTML = `
    <h1 class="light" style="position:absolute;left:90px;top:80px;font-size:150px" id="s2title"><span class="mask"><span>Tonalli</span></span></h1>
    <div class="light" id="s2tag" style="position:absolute;left:96px;top:262px;font-size:42px;font-weight:600;width:900px;line-height:1.25">
      <span class="mask"><span>del náhuatl <i class="serif">tonalli</i>:</span></span>
      <span class="mask"><span>el calor del sol y del día</span></span></div>
    <div id="s2chips" style="position:absolute;left:0;top:912px;width:1920px;display:flex;justify-content:center;gap:22px">
      <span class="chip cream s2c">📍 Zamora, Michoacán</span><span class="chip cream s2c">🍓 3 sabores</span><span class="chip cream s2c">⚖️ 300 g</span><span class="chip cream s2c">🏭 40 000 frascos / semana</span>
    </div>
    ${ORDER.map((k) => { const f = FLAV[k]; return `
    <div class="fcard card" data-k="${k}" style="position:absolute;left:1040px;top:130px;width:790px;height:560px;padding:44px 52px;visibility:hidden;opacity:0">
      <div class="kicker" style="font-size:26px;color:${f.color}"><span class="mask"><span>${f.tag}</span></span></div>
      <h2 style="font-size:${f.name.length > 8 ? 84 : 112}px;color:${f.color};margin:10px 0 18px"><span class="mask"><span>${f.name}</span></span></h2>
      <div style="font-size:42px;font-weight:700;line-height:1.3;color:var(--cafe-o)">
        <span class="mask"><span>${f.es}</span></span>
        <span class="mask"><span style="font-weight:500;color:var(--cafe)">${f.en}</span></span>
        <span class="mask"><span style="font-family:InterCyr,Inter,sans-serif;font-weight:600">${f.ru}</span></span>
      </div>
      <div style="margin-top:22px;font-size:32px;line-height:1.3;color:var(--cafe)"><span class="mask"><span>${f.fact}</span></span></div>
    </div>`; }).join('')}
    <div id="s2q" class="card" style="position:absolute;left:120px;top:100px;width:1680px;height:560px;background:var(--papel);visibility:hidden;opacity:0;padding:56px 80px">
      <div class="kicker" style="color:var(--ambar);font-size:28px"><span class="mask"><span>La pregunta que guía el proyecto</span></span></div>
      <h2 class="serif" style="font-size:66px;color:var(--guinda);margin-top:18px;font-weight:700;line-height:1.16">
        <span class="mask"><span>¿Qué debe cumplir y cómo debe</span></span>
        <span class="mask"><span>organizarse Tonalli para exportar</span></span>
        <span class="mask"><span>mermelada a Rusia de forma <em style="color:var(--ambar)">legal,</em></span></span>
        <span class="mask"><span><em style="color:var(--ambar)">rentable</em> y <em style="color:var(--ambar)">socialmente responsable</em>?</span></span>
      </h2>
    </div>`;
  },
  build(ctx, t0) {
    const { M, jars, floaters, bg } = ctx;
    const el = this.el, q = (s) => el.querySelector(s), qa = (s) => [...el.querySelectorAll(s)];
    const jarOf = (k) => jars.find((j) => j.dataset.k === k);
    const chips = qa('.s2c'), cards = qa('.fcard'), qcard = q('#s2q');
    gsap.set(chips, { autoAlpha: 0, y: 50, scale: 0.85 });
    // === relevo S1 → S2 ===
    const s1 = document.querySelector('#sc-s01');
    ctx.unmask([...s1.querySelectorAll('.mask')], t0 + 0.2, { stagger: 0.04, dur: 0.55 });
    M.to(s1.querySelectorAll('.n1, #s1line'), { autoAlpha: 0, y: -30, duration: 0.5, stagger: 0.05 }, t0 + 0.1);
    ctx.sceneOff(s1, t0 + 1.1);
    ctx.sceneOn(el, t0 + 0.9);
    palette(M, t0 + 0.3, 1.5, 'guinda', 'crema', bg);
    ORDER.forEach((k, i) => {
      M.to(jarOf(k), { x: ROW[k].x, y: ROW[k].y, scale: ROW[k].s, rotation: 0, duration: 1.5, ease: 'power3.inOut' }, t0 + 0.4 + i * 0.1);
    });
    M.set(jars, { zIndex: 3 }, t0 + 0.9);
    ctx.mask([q('#s2title .mask')], t0 + 1.4, { dur: 1.2 });
    ctx.mask(qa('#s2tag .mask'), t0 + 1.7, { stagger: 0.14 });
    M.to(chips, { autoAlpha: 1, y: 0, scale: 1, duration: 0.7, ease: 'back.out(1.7)', stagger: 0.14 }, t0 + 2.2);
    const s0 = t0 + 3.5;
    ctx.stop(s0, { n: 2, step: 'Qué es Tonalli', speaker: 'Diego Arriaga', title: 'Qué es Tonalli', notes: 'Tonalli, del náhuatl tonalli: el calor del sol. Es una empresa de Zamora, Michoacán, que compra fruta a cooperativas con precio pactado y la convierte en mermelada de fresa, mango Ataulfo y guayaba, en frasco de 300 gramos.' });

    // === clics 1-3: la cámara sigue a cada sabor ===
    let t = s0 + 0.1;
    ORDER.forEach((fk, ci) => {
      const others = ORDER.filter((k) => k !== fk);
      if (ci === 0) {
        M.to(q('#s2title'), { y: -60, autoAlpha: 0, duration: 0.7 }, t);
        M.to(q('#s2tag'), { y: -40, autoAlpha: 0, duration: 0.6 }, t);
        M.to(chips, { y: 60, autoAlpha: 0, duration: 0.5, stagger: 0.05 }, t);
      }
      M.to(jarOf(fk), { x: FOCUS.x, y: FOCUS.y, scale: FOCUS.s, rotation: -4, duration: 1.4, ease: 'power3.inOut' }, t);
      others.forEach((k, j) => M.to(jarOf(k), { x: POOL[j].x, y: POOL[j].y, scale: POOL[j].s, rotation: 0, duration: 1.3, ease: 'power3.inOut' }, t + j * 0.08));
      if (ci > 0) {
        const prev = cards[ci - 1];
        M.to(prev, { autoAlpha: 0, x: 60, duration: 0.5 }, t);
        ctx.unmask(prev.querySelectorAll('.mask'), t, { dur: 0.4, stagger: 0.03 });
      }
      const card = cards[ci];
      gsap.set(card, { x: 80 });
      M.to(card, { autoAlpha: 1, x: 0, duration: 0.7 }, t + 0.7);
      ctx.mask(card.querySelectorAll('.mask'), t + 0.8, { stagger: 0.11, dur: 0.95 });
      t += 2.9;
      ctx.stop(t, { n: 2, step: `Sabor ${ci + 1} · ${FLAV[fk].name}`, speaker: 'Diego Arriaga', title: 'Qué es Tonalli', notes: FLAV[fk].fact });
    });
    // === clic 4: la pregunta de investigación ===
    const lastCard = cards[2];
    M.to(lastCard, { autoAlpha: 0, y: -40, duration: 0.5 }, t);
    ORDER.forEach((k, i) => M.to(jarOf(k), { x: BOTTOM[k].x, y: BOTTOM[k].y, scale: BOTTOM[k].s, rotation: 0, duration: 1.3, ease: 'power3.inOut' }, t + i * 0.08));
    gsap.set(qcard, { scale: 0.7, y: 120 });
    M.to(qcard, { autoAlpha: 1, scale: 1, y: 0, duration: 0.9, ease: 'back.out(1.3)' }, t + 0.5);
    ctx.mask(qa('#s2q .mask'), t + 0.9, { stagger: 0.2, dur: 1.1 });
    t += 4.4;
    ctx.stop(t, { n: 2, step: 'La pregunta', speaker: 'Diego Arriaga', title: 'Qué es Tonalli', notes: 'La pregunta de investigación: ¿qué debe cumplir y cómo debe organizarse Tonalli para exportar mermelada a Rusia de forma legal, rentable y socialmente responsable?' });
    ctx.pad(t);
    return t;
  },
};
