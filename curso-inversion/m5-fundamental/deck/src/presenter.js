// Ventana del presentador (tecla P en la presentación): notas, siguiente paso, cronómetro y control remoto.
import { SLIDES, CHAPTERS } from './content.js';

export function presenterMode() {
  document.body.innerHTML = '';
  document.body.style.cssText = 'margin:0;background:#04111b;color:#eaf2f7;font-family:"Open Sans",system-ui,sans-serif;overflow:auto;touch-action:auto;user-select:text';
  const flat = [];
  SLIDES.forEach((S, i) => S.steps.forEach((txt, j) => flat.push({ i, j, S, txt })));
  const root = document.createElement('div');
  root.style.cssText = 'padding:28px 34px;display:grid;grid-template-columns:1.4fr 1fr;gap:28px;min-height:100vh;box-sizing:border-box';
  root.innerHTML = `
    <section><div id="pm-head" style="font:700 18px/1.3 'Open Sans';color:#1E9FB0;letter-spacing:.02em"></div>
      <div id="pm-now" style="font:400 30px/1.45 'Open Sans';margin-top:14px"></div>
      <div style="display:flex;gap:12px;margin-top:28px">
        <button id="pm-prev" style="${btn()}">← Atrás</button><button id="pm-next" style="${btn(1)}">Avanzar →</button></div></section>
    <section><div style="font:700 16px/1 'Open Sans';opacity:.6">TIEMPO DE CLASE</div><div id="pm-clock" style="font:700 64px/1.1 Comfortaa,'Open Sans';margin:8px 0 18px"></div>
      <div style="font:700 16px/1 'Open Sans';opacity:.6">SIGUIENTE</div><div id="pm-next-t" style="font:400 22px/1.45 'Open Sans';opacity:.85;margin-top:10px"></div>
      <div id="pm-bar" style="margin-top:24px;height:8px;border-radius:4px;background:rgba(255,255,255,.12);overflow:hidden"><i style="display:block;height:100%;width:0;background:#1E9FB0"></i></div></section>`;
  document.body.appendChild(root);
  function btn(p) { return `font:700 20px 'Open Sans';padding:16px 26px;border-radius:14px;border:1px solid rgba(255,255,255,.2);background:${p ? '#1E9FB0' : 'transparent'};color:#fff;cursor:pointer`; }
  const ch = new BroadcastChannel('invalue-m5-fundamental');
  const $ = (s) => document.querySelector(s);
  let idx = 0, total = flat.length;
  function show() {
    const f = flat[idx], n = flat[idx + 1];
    $('#pm-head').textContent = `${CHAPTERS[f.S.ch].name} · ${f.i + 1}/${SLIDES.length} · ${f.S.title} · paso ${f.j + 1}/${f.S.steps.length}`;
    $('#pm-now').textContent = f.txt;
    $('#pm-next-t').textContent = n ? `${n.S.title} — ${n.txt}` : 'Fin';
    $('#pm-bar i').style.width = ((idx + 1) / total) * 100 + '%';
  }
  ch.onmessage = (e) => { if (e.data.type === 'state') { idx = e.data.idx; total = e.data.total; show(); } };
  $('#pm-prev').onclick = () => ch.postMessage({ type: 'prev' });
  $('#pm-next').onclick = () => ch.postMessage({ type: 'next' });
  addEventListener('keydown', (e) => { if (['ArrowRight', ' ', 'PageDown'].includes(e.key)) ch.postMessage({ type: 'next' }); if (['ArrowLeft', 'PageUp'].includes(e.key)) ch.postMessage({ type: 'prev' }); });
  const t0 = Date.now();
  setInterval(() => { const s = Math.floor((Date.now() - t0) / 1000); $('#pm-clock').textContent = `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; }, 500);
  show(); ch.postMessage({ type: 'hello' });
}
