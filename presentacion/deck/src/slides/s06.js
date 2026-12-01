import gsap from 'gsap';
import { palette } from '../bg.js';
import { forms, C } from '../art.js';

const PH = {
  1: { c: '#4C7A34', name: 'Recepción y preparación', short: 'Recepción' },
  2: { c: '#D8791B', name: 'Formulación', short: 'Formulación' },
  3: { c: '#B2122F', name: 'Cocción y envasado', short: 'Cocción' },
  4: { c: '#B84A66', name: 'Cierre y control', short: 'Control' },
  5: { c: '#7A5A4D', name: 'Empaque', short: 'Empaque' },
};
const ST = [
  { n: 'Recepción y pesaje', d: 'Inspección y lote', ph: 1 },
  { n: 'Selección y lavado', d: 'Agua potable', ph: 1 },
  { n: 'Desinfección y enjuague', d: 'Control de residuos', ph: 1 },
  { n: 'Corte o despulpado', d: 'Fresa en corte; mango y guayaba en pulpa', ph: 1 },
  { n: 'Formulación', d: 'Fruta, azúcar, pectina y ácido cítrico', ph: 2 },
  { n: 'Cocción', d: 'Hasta ≈ 65 °Brix', ph: 3 },
  { n: 'Llenado en caliente', d: '300 g netos', ph: 3 },
  { n: 'Cierre e inversión', d: 'Vacío y tapa estéril', ph: 3 },
  { n: 'Enfriamiento', d: 'Sin choque térmico', ph: 4 },
  { n: 'Control de calidad', d: '°Brix · pH · vacío', ph: 4 },
  { n: 'Etiquetado y encartonado', d: 'Etiqueta en ruso · 12 por caja', ph: 5 },
  { n: 'Paletizado y almacén', d: 'Tarima NOM-144 · PEPS', ph: 5 },
];
const X0 = 330, DX = 380, CARD_W = 310, CARD_Y = 250, CARD_H = 400, BELT_Y = 850, TRAV_Y = 745;
const sx = (i) => X0 + i * DX;
const camFor = (i) => Math.max(0, sx(i) + CARD_W / 2 - 960);

// iconos animables por estación: devuelven svg; partes con clases a/b/c
const ICON = [
  /* 1 báscula */ `<svg viewBox="0 0 300 160"><rect x="60" y="120" width="180" height="20" rx="8" fill="#fff" opacity=".9"/><path d="M95 120 L120 70 H180 L205 120Z" fill="#fff" opacity=".5"/><g class="a"><circle cx="150" cy="60" r="38" fill="#FEF6EB"/><line x1="150" y1="60" x2="150" y2="30" stroke="${C.fresa}" stroke-width="6" stroke-linecap="round" class="b" style="transform-origin:150px 60px"/><circle cx="150" cy="60" r="6" fill="${C.fresa}"/></g></svg>`,
  /* 2 lavado */ `<svg viewBox="0 0 300 160"><path d="M50 70 H250 C250 125 230 145 200 145 H100 C70 145 50 125 50 70Z" fill="#fff" opacity=".35"/>${[90,130,170,210].map((x,i)=>`<circle class="a" cx="${x}" cy="${100-i%2*18}" r="${12+i%2*5}" fill="#fff" opacity=".85"/>`).join('')}<g transform="translate(120 20) scale(.6)">${`<circle cx="50" cy="50" r="38" fill="${C.fresa}"/>`}</g></svg>`,
  /* 3 gotas */ `<svg viewBox="0 0 300 160"><g class="a">${[70,130,190].map((x)=>`<path class="d" d="M${x} 30 C${x-22} 70 ${x-16} 96 ${x} 96 C${x+16} 96 ${x+22} 70 ${x} 30Z" fill="#fff" opacity=".9"/>`).join('')}</g><g class="b" transform="translate(212 78)"><circle r="34" fill="#FEF6EB"/><path d="M-16 2 L-4 14 L18 -12" stroke="${C.hoja}" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g></svg>`,
  /* 4 despulpado */ `<svg viewBox="0 0 300 160"><g class="a" style="transform-origin:110px 80px"><circle cx="110" cy="80" r="46" fill="${C.fresa}"/></g><g class="b" style="transform-origin:200px 40px"><rect x="170" y="30" width="110" height="14" rx="7" fill="#fff"/><rect x="150" y="26" width="40" height="22" rx="6" fill="${C.cafe}"/></g><circle class="c" cx="110" cy="130" r="10" fill="#fff" opacity=".8"/></svg>`,
  /* 5 formulación */ `<svg viewBox="0 0 300 160"><path d="M60 80 H240 C240 130 215 150 180 150 H120 C85 150 60 130 60 80Z" fill="#fff" opacity=".4"/>${[100,140,180,215].map((x,i)=>`<rect class="a" x="${x-10}" y="${10+i%2*8}" width="22" height="22" rx="4" fill="#fff" transform="rotate(${i*18} ${x} 30)"/>`).join('')}<circle class="b" cx="250" cy="40" r="22" fill="${C.dorado}"/></svg>`,
  /* 6 cocción */ `<svg viewBox="0 0 300 160"><path d="M60 80 H240 V120 C240 144 222 154 200 154 H100 C78 154 60 144 60 120Z" fill="#fff" opacity=".35"/><ellipse cx="150" cy="80" rx="90" ry="16" fill="${C.fresa}" opacity=".9"/>${[105,150,195].map((x,i)=>`<circle class="a" cx="${x}" cy="76" r="${8+i*2}" fill="#fff" opacity=".85"/>`).join('')}${[110,150,190].map((x)=>`<path class="b" d="M${x} 52 q-8 -12 0 -22 q8 -10 0 -20" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".6"/>`).join('')}</svg>`,
  /* 7 llenado */ `<svg viewBox="0 0 300 160"><defs><clipPath id="cj"><rect x="105" y="40" width="90" height="108" rx="26"/></clipPath></defs><rect x="105" y="40" width="90" height="108" rx="26" fill="#fff" opacity=".3"/><g clip-path="url(#cj)"><rect class="a" x="105" y="148" width="90" height="108" fill="${C.fresa}"/></g><rect x="118" y="26" width="64" height="16" rx="5" fill="${C.dorado}" opacity=".0"/><path class="b" d="M60 10 H110 L140 40" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round" opacity=".8"/></svg>`,
  /* 8 cierre */ `<svg viewBox="0 0 300 160"><rect x="105" y="62" width="90" height="86" rx="24" fill="#fff" opacity=".3"/><rect class="a" x="112" y="20" width="76" height="30" rx="8" fill="${C.dorado}"/><circle class="b" cx="150" cy="105" r="48" fill="none" stroke="#fff" stroke-width="5" opacity="0"/></svg>`,
  /* 9 enfriamiento */ `<svg viewBox="0 0 300 160"><g class="a" style="transform-origin:150px 80px"><g stroke="#fff" stroke-width="8" stroke-linecap="round"><path d="M150 20V140M98 50L202 110M98 110L202 50"/></g><circle cx="150" cy="80" r="12" fill="#fff"/></g></svg>`,
  /* 10 control */ `<svg viewBox="0 0 300 160"><g class="a" style="transform-origin:150px 80px"><circle cx="135" cy="70" r="42" fill="#fff" opacity=".25" stroke="#fff" stroke-width="9"/><path d="M165 102 L205 140" stroke="#fff" stroke-width="12" stroke-linecap="round"/></g><path class="b" d="M115 70 L132 88 L162 54" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="0"/></svg>`,
  /* 11 etiqueta */ `<svg viewBox="0 0 300 160"><rect x="105" y="30" width="90" height="118" rx="26" fill="#fff" opacity=".3"/><rect class="a" x="112" y="70" width="76" height="46" rx="5" fill="#FEF6EB"/><g class="b" transform="translate(220 40)" opacity="0"><rect width="64" height="64" rx="8" fill="#C9A06A"/><text x="32" y="44" text-anchor="middle" font-family="Fraunces" font-weight="800" font-size="26" fill="${C.guinda}">12×</text></g></svg>`,
  /* 12 paletizado */ `<svg viewBox="0 0 300 160"><rect x="50" y="138" width="200" height="12" rx="3" fill="#fff" opacity=".6"/>${[0,1,2].map((c)=>[0,1].map((r)=>`<rect class="a" x="${64+c*58}" y="${90-r*46}" width="52" height="42" rx="4" fill="#fff" opacity="${r?.55:.8}"/>`).join('')).join('')}</svg>`,
];

export const s06 = {
  id: 's06',
  mount(el) {
    el.innerHTML = `
    <div id="s6head" class="light" style="position:absolute;left:90px;top:44px;width:1400px">
      <div class="kicker" style="font-size:26px;color:var(--ambar)"><span class="mask"><span>Capítulo 2 · De la fruta al frasco</span></span></div>
      <h2 style="font-size:76px;margin-top:4px"><span class="mask"><span>12 etapas, 5 fases</span></span></h2>
    </div>
    <div id="s6cam" style="position:absolute;left:0;top:0;width:${sx(12) + 500}px;height:1080px">
      <div id="s6belt" style="position:absolute;left:0;top:${BELT_Y}px;width:100%;height:34px;background:linear-gradient(#5a3b30,#3a1f1a);border-radius:17px;box-shadow:0 14px 30px rgba(40,6,10,.35)"></div>
      <div id="s6dash" style="position:absolute;left:0;top:${BELT_Y + 12}px;width:100%;height:8px;opacity:.55;background:repeating-linear-gradient(90deg,#FFF7EC 0 28px,transparent 28px 60px)"></div>
      ${ST.map((s, i) => `
      <div class="st card" data-i="${i}" style="position:absolute;left:${sx(i)}px;top:${CARD_Y}px;width:${CARD_W}px;height:${CARD_H}px;overflow:hidden;opacity:0;visibility:hidden">
        <div style="background:${PH[s.ph].c};color:#fff;height:150px;padding:20px 22px;position:relative">
          <span class="num" style="position:absolute;right:16px;bottom:10px;font-family:Fraunces,serif;font-weight:800;font-size:52px;opacity:.4">${String(i + 1).padStart(2, '0')}</span>
          <b style="display:block;font-family:Fraunces,serif;font-size:37px;line-height:1.05;width:270px;padding-top:6px">${s.n}</b>
        </div>
        <div class="ico" style="background:${PH[s.ph].c};height:140px;margin-top:0">${ICON[i].replace('<svg ', '<svg style="width:100%;height:140px;display:block" ')}</div>
        <div style="padding:12px 22px;font-size:28px;line-height:1.25;color:var(--cafe-o);font-weight:600">${s.d}</div>
      </div>`).join('')}
      <div id="trav" style="position:absolute;left:0;top:0;width:200px;height:200px">
        ${['crate', 'pulp', 'pot', 'jar', 'box', 'pallet'].map((k) => `<div class="f f-${k}" style="position:absolute;inset:0">${forms[k]}</div>`).join('')}
        <div id="ring" style="position:absolute;left:50px;top:50px;width:100px;height:100px;border-radius:50%;border:8px solid var(--ambar-c);opacity:0"></div>
      </div>
      <div id="s6stickers"></div>
    </div>
    <div id="s6pills" style="position:absolute;left:640px;top:956px;width:1230px;display:flex;justify-content:flex-end;gap:12px">
      ${Object.entries(PH).map(([k, p]) => `<span class="chip pill" data-k="${k}" style="background:${p.c};color:#fff;opacity:.3;font-size:26px;padding:10px 20px">${k} · ${p.short}</span>`).join('')}
    </div>
    <div class="lt light" id="s6lt"><i></i><div><span class="mask"><span><b>Daniel Herrera Hernández</b></span></span><span class="mask"><span><small>Materia prima y producción</small></span></span></div></div>`;
  },
  build(ctx, t0) {
    const { M, jars, floaters, bg } = ctx;
    const el = this.el, q = (s) => el.querySelector(s), qa = (s) => [...el.querySelectorAll(s)];
    const cards = qa('.st'), trav = q('#trav'), cam = q('#s6cam'), ring = q('#ring');
    const form = (k) => q('.f-' + k);
    const pills = qa('.pill');
    gsap.set(cam, { x: 0 });
    gsap.set(qa('.f'), { autoAlpha: 0, scale: 0.3, transformOrigin: '50% 80%' });
    gsap.set(trav, { x: sx(0) + CARD_W / 2 - 100 - 560, y: TRAV_Y - 100, autoAlpha: 0 });
    gsap.set(form('crate'), { autoAlpha: 1, scale: 1 });
    gsap.set(pills, { autoAlpha: 0, y: 40 });
    gsap.set(qa('#s6lt i'), { scaleY: 0 });

    // === relevo S2 → S6: la ficha de la pregunta se convierte en la primera estación ===
    const fx = document.querySelector('#fx');
    fx.innerHTML = '<div id="ficha" style="position:absolute;left:0;top:0;border-radius:28px;background:#FEF6EB;visibility:hidden;opacity:0"></div>';
    const ficha = fx.querySelector('#ficha');
    const s2 = document.querySelector('#sc-s02');
    M.set(ficha, { autoAlpha: 1 }, t0);
    M.to(s2.querySelectorAll('.mask > span'), { yPercent: -110, duration: 0.5, ease: 'power3.in', stagger: 0.02 }, t0);
    M.fromTo(ficha, { x: 120, y: 100, width: 1680, height: 560, borderRadius: 28, backgroundColor: '#FEF6EB' }, { x: sx(0), y: CARD_Y, width: CARD_W, height: CARD_H, borderRadius: 28, backgroundColor: PH[1].c, duration: 1.2, ease: 'expo.inOut', immediateRender: false }, t0 + 0.55);
    M.to(jars, { y: 1400, duration: 0.9, ease: 'power3.in', stagger: 0.07 }, t0 + 0.2);
    M.to(floaters, { autoAlpha: 0, duration: 0.8 }, t0 + 0.2);
    ctx.sceneOff(s2, t0 + 0.9);
    palette(M, t0 + 0.5, 1.4, 'crema', 'crema', bg);
    ctx.sceneOn(el, t0 + 1.0);
    M.set(cards[0], { autoAlpha: 1 }, t0 + 1.75);
    M.set(ficha, { autoAlpha: 0 }, t0 + 1.76);
    ctx.mask([q('#s6head .kicker .mask')], t0 + 1.3, { dur: 0.9 });
    ctx.mask([q('#s6head h2 .mask')], t0 + 1.45, { dur: 1.1 });
    M.to(qa('#s6lt i'), { scaleY: 1, duration: 0.5 }, t0 + 1.8);
    ctx.mask(qa('#s6lt .mask'), t0 + 1.9, { stagger: 0.1 });
    // aparecen las demás estaciones en cascada (encadenadas)
    cards.slice(1).forEach((c, i) => { gsap.set(c, { y: 160, scale: 0.85, autoAlpha: 0 }); M.to(c, { autoAlpha: 1, y: 0, scale: 1, duration: 0.7, ease: 'back.out(1.5)' }, t0 + 1.7 + i * 0.09); });
    M.to(pills, { autoAlpha: 0.32, y: 0, duration: 0.5, stagger: 0.08 }, t0 + 2.2);
    // llega el viajero (cajón de fresas) y se detiene en la estación 1
    M.to(trav, { autoAlpha: 1, x: sx(0) + CARD_W / 2 - 100, duration: 1.2, ease: 'power2.out' }, t0 + 2.4);
    const s0 = t0 + 3.8;
    ctx.stop(s0, { n: 6, step: 'Panorama', speaker: 'Daniel Herrera', title: 'Producción', notes: 'Producir una mermelada son doce etapas en cinco fases: recepción y preparación, formulación, cocción y envasado, cierre y control, y empaque.' });

    // === utilidades ===
    const swap = (from, to, t) => {
      M.to(form(from), { scale: 0.2, rotation: -25, autoAlpha: 0, duration: 0.25, ease: 'power2.in' }, t);
      M.fromTo(form(to), { scale: 0.2, rotation: 25, autoAlpha: 0 }, { scale: 1, rotation: 0, autoAlpha: 1, duration: 0.55, ease: 'back.out(2.2)', immediateRender: false }, t + 0.2);
      M.fromTo(ring, { scale: 0.3, autoAlpha: 0.9 }, { scale: 2.8, autoAlpha: 0, duration: 0.7, ease: 'power2.out', immediateRender: false }, t + 0.15);
    };
    const act = (i, t) => {
      const c = cards[i], a = (s) => [...c.querySelectorAll(s)];
      M.to(c, { y: -22, duration: 0.25, yoyo: true, repeat: 1, ease: 'power2.out' }, t);
      switch (i) {
        case 0: M.to(a('.b'), { rotation: 70, duration: 0.5, ease: 'back.out(3)' }, t).to(a('.b'), { rotation: 50, duration: 0.4 }, t + 0.5); break;
        case 1: M.fromTo(a('.a'), { y: 20, autoAlpha: 0 }, { y: -26, autoAlpha: 0.9, duration: 0.8, stagger: 0.1, ease: 'sine.out', immediateRender: false }, t); break;
        case 2: M.fromTo(a('.d'), { y: -34, autoAlpha: 0 }, { y: 28, autoAlpha: 1, duration: 0.55, stagger: 0.12, immediateRender: false }, t).fromTo(a('.b'), { scale: 0 }, { scale: 1, duration: 0.5, ease: 'back.out(3)', transformOrigin: '50% 50%', immediateRender: false }, t + 0.5); break;
        case 3: M.to(a('.b'), { rotation: 28, y: 36, duration: 0.35, yoyo: true, repeat: 1 }, t).to(a('.a'), { scaleX: 1.35, scaleY: 0.6, duration: 0.3 }, t + 0.35).fromTo(a('.c'), { scale: 0 }, { scale: 2.6, autoAlpha: 0, duration: 0.5, immediateRender: false }, t + 0.5); break;
        case 4: M.fromTo(a('.a'), { y: -30, autoAlpha: 0 }, { y: 80, autoAlpha: 1, duration: 0.6, stagger: 0.12, ease: 'power2.in', immediateRender: false }, t).fromTo(a('.b'), { scale: 0.2 }, { scale: 1, duration: 0.5, ease: 'back.out(3)', transformOrigin: '50% 50%', immediateRender: false }, t + 0.3); break;
        case 5: M.fromTo(a('.a'), { y: 6, scale: 0.4 }, { y: -14, scale: 1.3, duration: 0.55, stagger: 0.14, yoyo: true, repeat: 1, transformOrigin: '50% 50%', immediateRender: false }, t).fromTo(a('.b'), { autoAlpha: 0, y: 14 }, { autoAlpha: 0.7, y: -8, duration: 0.7, stagger: 0.12, immediateRender: false }, t + 0.1); break;
        case 6: M.to(a('.a'), { y: -108, duration: 0.95, ease: 'power1.inOut' }, t); break;
        case 7: M.to(a('.a'), { y: 28, duration: 0.45, ease: 'bounce.out' }, t).to(a('.b'), { autoAlpha: 0.9, scale: 1.25, transformOrigin: '50% 50%', duration: 0.45 }, t + 0.35); break;
        case 8: M.to(a('.a'), { rotation: 180, duration: 0.9, ease: 'power2.inOut', transformOrigin: '50% 50%' }, t); break;
        case 9: M.to(a('.a'), { x: 24, duration: 0.4, yoyo: true, repeat: 1 }, t).to(a('.b'), { autoAlpha: 1, scale: 1.15, transformOrigin: '50% 50%', duration: 0.4, ease: 'back.out(3)' }, t + 0.5); break;
        case 10: M.fromTo(a('.a'), { x: 70, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 0.5, immediateRender: false }, t).to(a('.b'), { autoAlpha: 1, y: -6, duration: 0.5, ease: 'back.out(2)' }, t + 0.5); break;
        case 11: M.fromTo(a('.a'), { y: -90, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.5, stagger: 0.08, ease: 'bounce.out', immediateRender: false }, t); break;
      }
    };
    const pill = (k, t) => M.to(pills, { autoAlpha: (i) => (i + 1 === k ? 1 : i + 1 < k ? 0.7 : 0.32), scale: (i) => (i + 1 === k ? 1.08 : 1), duration: 0.5 }, t);
    const sticker = (txt, i, t, color = 'var(--ambar-c)') => {
      const id = 'stk' + Math.random().toString(36).slice(2, 6);
      const d = document.createElement('div');
      d.className = 'chip'; d.id = id;
      d.style.cssText = `position:absolute;left:${sx(i) - 20}px;top:${CARD_Y - 84}px;background:${color};color:#fff;font-size:30px;padding:12px 26px;border-radius:18px;box-shadow:0 12px 24px rgba(40,6,10,.3);opacity:0;visibility:hidden`;
      d.textContent = txt; q('#s6stickers').appendChild(d);
      M.fromTo(d, { autoAlpha: 0, y: 30, scale: 0.6, rotation: -6 }, { autoAlpha: 1, y: 0, scale: 1, rotation: -3, duration: 0.6, ease: 'back.out(2.4)', immediateRender: false }, t);
      M.to(d, { autoAlpha: 0, y: -24, duration: 0.45, ease: 'power2.in' }, t + 2.6);
    };

    // === 5 clics = 5 fases; el viajero recorre las estaciones y la cámara lo sigue ===
    const phases = [[0, 3], [4, 4], [5, 7], [8, 9], [10, 11]];
    let t = s0 + 0.1, cur = 0;
    const swaps = { 3: ['crate', 'pulp'], 5: ['pulp', 'pot'], 6: ['pot', 'jar'], 10: ['jar', 'box'], 11: ['box', 'pallet'] };
    phases.forEach(([a, b], pi) => {
      pill(pi + 1, t);
      for (let i = a; i <= b; i++) {
        if (i > 0) {
          M.to(trav, { x: sx(i) + CARD_W / 2 - 100, duration: 0.85, ease: 'power2.inOut' }, t);
          M.to(cam, { x: -camFor(i), duration: 1.0, ease: 'power2.inOut' }, t);
          t += 0.9;
        }
        act(i, t);
        if (swaps[i]) swap(swaps[i][0], swaps[i][1], t + 0.35);
        if (i === 3) sticker('≥ 45 % fruta en fresa', 4, t + 0.6, '#B2122F');
        if (i === 4) sticker('40 % en mango y guayaba', 5, t + 0.9, '#D8791B');
        if (i === 5) sticker('≈ 65 °Brix', 6, t + 0.2, '#B2122F');
        if (i === 10) sticker('12 frascos por caja', 11, t + 0.4, '#7A5A4D');
        t += 1.05; cur = i;
      }
      t += 0.45;
      ctx.stop(t, { n: 6, step: `Fase ${pi + 1} · ${PH[pi + 1].name}`, speaker: 'Daniel Herrera', title: 'Producción', notes: ['Verde, recepción y preparación: pesaje, selección, lavado, desinfección y despulpado.', 'Naranja, formulación: fruta, azúcar, pectina y ácido cítrico, con al menos 45 % de fruta en la fresa y 40 % en mango y guayaba.', 'Rojo, cocción hasta unos 65 grados Brix, llenado en caliente y cierre al vacío.', 'Rosa, enfriamiento y control de calidad: Brix, pH, vacío y sellado.', 'Café, empaque: etiqueta en ruso, cajas de doce frascos y tarimas. Cada etapa tiene puntos de control dentro de un sistema HACCP.'][pi] });
    });
    ctx.pad(t);
    return t;
  },
};
