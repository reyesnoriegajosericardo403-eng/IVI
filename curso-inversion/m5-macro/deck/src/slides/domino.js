// Dinámica «Efecto dominó»: ficha de situación + tablero de fichas editables que se derriban en cadena.
// Todo es interactivo fuera de la línea de tiempo (data-hot): escribir en una ficha no avanza ni dispara atajos.
import { icon } from '../ui.js';
import { DOMINO, DOM_NODES } from '../content.js';
import { dynButtons } from '../../../../shared/dinamicas.js';
import { open, showCard } from './common.js';
import { sfx } from '../sfx.js';

export const DOM_VALUE = 15;
export const DOM_IDS = ['d02', 'd03', 'd04', 'd05', 'd06', 'd07', 'd08'];

function tileHTML(n, i, extra) {
  return `<div class="dt ${extra ? 'xtra' : ''}" data-i="${i}" style="--nc:${n.col}"><button class="dt-h" data-fall title="Derribar ficha">${icon(n.ic, 26, 2)}<span>${n.name}</span><i class="pip"></i></button>
    <div class="dt-b" contenteditable="true" spellcheck="false" data-ph="Escribe lo que dice el equipo…"></div></div>`;
}
export function boardHTML(id) {
  const D = DOMINO[id];
  return `<div class="dboard" id="db-${id}" data-hot>
    <div class="dsit"><small>Situación</small><b>${D.q}</b><p>${D.sit}</p></div>
    <svg class="dlinks" viewBox="0 0 1700 520" width="1700" height="520" aria-hidden="true"></svg>
    <div class="dtiles">${DOM_NODES.map((n, i) => tileHTML(n, i)).join('')}</div>
    <div class="dxtra"></div>
    <div class="dtools">${dynButtons([{ dyn: 'ruleta', label: '¿Qué equipo?', value: DOM_VALUE, reason: 'Efecto dominó', cls: 'gold' }, { dyn: 'award', label: `+$${DOM_VALUE} al equipo…`, value: DOM_VALUE, reason: 'Efecto dominó', cls: 'ghost' }, { dyn: 'timer', min: 5, label: '5 min', cls: 'ghost' }])}
      <button class="dyn-b ghost" data-add>${icon('spark', 24, 2)}<span>Ficha extra</span></button>
      <button class="dyn-b ghost" data-chain>${icon('eye', 24, 2)}<span>Cadena de VALU</span></button>
      <button class="dyn-b ghost" data-clear>${icon('swap', 22, 2)}<span>Limpiar</span></button></div>
  </div>`;
}
// conecta el tablero: derribar fichas, ficha extra, cadena de VALU y limpiar
export function wireBoard(root, id) {
  const B = root.querySelector('#db-' + id); if (!B) return;
  const D = DOMINO[id], links = B.querySelector('.dlinks'), xtra = B.querySelector('.dxtra');
  const tiles = () => [...B.querySelectorAll('.dt')];
  const fallen = () => tiles().filter((t) => t.classList.contains('down'));
  function drawLinks() {
    const r0 = B.getBoundingClientRect(), sc = r0.width / B.offsetWidth || 1;
    const sit = B.querySelector('.dsit').getBoundingClientRect();
    const pts = [[(sit.right - r0.left) / sc, (sit.top + sit.height / 2 - r0.top) / sc]];
    fallen().forEach((t) => { const r = t.getBoundingClientRect(); pts.push([(r.left - r0.left) / sc + 8, (r.top + 40 - r0.top) / sc]); });
    links.innerHTML = pts.slice(1).map((p, i) => { const a = pts[i]; const mx = (a[0] + p[0]) / 2; return `<path d="M${a[0].toFixed(0)} ${a[1].toFixed(0)} C${mx.toFixed(0)} ${a[1].toFixed(0)} ${mx.toFixed(0)} ${p[1].toFixed(0)} ${p[0].toFixed(0)} ${p[1].toFixed(0)}"/><circle cx="${p[0].toFixed(0)}" cy="${p[1].toFixed(0)}" r="9"/>`; }).join('');
  }
  function fall(t, on) {
    t.classList.toggle('down', on);
    if (on) { t.classList.remove('hit'); void t.offsetWidth; t.classList.add('hit'); sfx('tick'); }
    requestAnimationFrame(drawLinks);
  }
  B.addEventListener('click', (e) => {
    const h = e.target.closest('[data-fall]');
    if (h) { const t = h.closest('.dt'); fall(t, !t.classList.contains('down')); return; }
    if (e.target.closest('[data-add]')) {
      const n = xtra.children.length; if (n >= 4) return;
      xtra.insertAdjacentHTML('beforeend', tileHTML({ name: `Ficha extra ${n + 1}`, ic: 'spark', col: '#D9A441' }, 4 + n, true));
      const t = xtra.lastElementChild; t.querySelector('.dt-h span').setAttribute('contenteditable', 'true');
      sfx('pop'); requestAnimationFrame(drawLinks); return;
    }
    if (e.target.closest('[data-chain]')) {
      tiles().slice(0, 4).forEach((t, i) => setTimeout(() => { const b = t.querySelector('.dt-b'); if (!b.textContent.trim()) { b.textContent = D.chain[i]; b.classList.add('valu'); } fall(t, true); }, 380 * i));
      return;
    }
    if (e.target.closest('[data-clear]')) { xtra.innerHTML = ''; tiles().forEach((t) => { t.classList.remove('down', 'hit'); const b = t.querySelector('.dt-b'); b.textContent = ''; b.classList.remove('valu'); }); drawLinks(); }
  });
  B.addEventListener('keydown', (e) => e.stopPropagation());
  addEventListener('resize', () => requestAnimationFrame(drawLinks));
}

// ---------- Escena de un dominó (2 paradas): situación + 5 minutos → tablero ----------
export function dominoSlide(ctx, t, S) {
  const D = DOMINO[S.id];
  const intro = `<div class="dsitcard glass-dark card cc" style="left:96px;top:300px;width:1040px;--cc:#E8632F">
      <div class="dnum"><b class="dom-n">Participación</b><span>Efecto dominó · equipos de dos</span></div>
      <h3 class="t-display">${D.q}</h3><p>${D.sit}</p>
      <div class="dreq">${DOM_NODES.map((n) => `<span class="chip" style="--nc:${n.col}">${icon(n.ic, 22, 2)}${n.name}</span>`).join('')}<span class="chip ghost">+ fichas extra</span></div>
      <div class="dyn-btns">${dynButtons([{ dyn: 'ruleta', label: '¿Qué equipo?', value: DOM_VALUE, reason: 'Efecto dominó', cls: 'gold' }, { dyn: 'timer', min: 5, label: '5 minutos', cls: 'ghost' }])}</div></div>
    <div class="dfall" aria-hidden="true">${Array.from({ length: 7 }, (_, i) => `<i style="--k:${i}"></i>`).join('')}</div>`;
  const { el, tt } = open(ctx, t, { id: S.id, title: S.title, kick: 'Dinámica · Efecto dominó', html: intro + boardHTML(S.id), look: 'casual', pal: 'navy', curtain: '#04111b', fx: { dust: 0.9, bokeh: 0.5 } });
  wireBoard(el, S.id);
  const card = el.querySelector('.dsitcard'), board = el.querySelector('.dboard'), fallEl = el.querySelector('.dfall');
  showCard(ctx, card, t + 0.9);
  ctx.show([...card.querySelectorAll('.dreq .chip')], t + 1.5, { y: 14, st: 0.1, d: 0.5 });
  ctx.show(fallEl, t + 1.2, { y: 0, d: 0.4 });
  ctx.M.fromTo([...fallEl.children], { rotation: 0 }, { rotation: 74, duration: 0.42, ease: 'power2.in', stagger: 0.16, immediateRender: false }, t + 1.9);
  [0, 1, 2, 3, 4, 5, 6].forEach((i) => ctx.sfx(t + 2.2 + i * 0.16, 'tick'));
  ctx.valu.act(t + 2.4, 'cheer', 1.2);
  t = ctx.stop(Math.max(tt, t + 3.4));
  ctx.hide([card, fallEl], t, 0.4);
  ctx.show(board, t + 0.35, { y: 24, d: 0.7 });
  ctx.show([...board.querySelectorAll('.dt')], t + 0.7, { y: 40, r: -8, st: 0.12, d: 0.6, ease: 'back.out(1.6)' });
  ctx.valu.set(t + 0.3, { think: 1, lookX: -0.5, follow: 0 }, 0.5);
  ctx.valu.set(t + 1.8, { think: 0, follow: 1 }, 0.5);
  return ctx.stop(t + 2.2);
}
