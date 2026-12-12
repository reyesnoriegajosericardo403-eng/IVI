// Kit compartido de dinámicas en vivo para las presentaciones InValue (M1–M4).
// Sin dependencias (se empaqueta dentro de cada HTML y funciona sin red):
//   R → ruleta de alumnos · M → marcador de participaciones · T → temporizador
//   [data-dyn] en cualquier botón de una escena: ruleta, casos, timer, award, reveal, marcador.
// Ningún control avanza la presentación (la raíz lleva data-hot).

const MEM = {};
const LS = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : (MEM[k] ?? d); } catch (e) { return MEM[k] ?? d; } },
  set(k, v) { MEM[k] = v; try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* sin almacenamiento: queda en memoria */ } },
};
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const money = (v) => '$' + Math.round(v).toLocaleString('es-MX');

const I = {
  wheel: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="1.6"/><path d="M12 3.5v7M12 13.5v7M3.5 12h7M13.5 12h7M6 6l4.8 4.8M13.2 13.2L18 18M18 6l-4.8 4.8M10.8 13.2L6 18"/>',
  timer: '<circle cx="12" cy="13.5" r="7.5"/><path d="M12 9.5v4l2.5 2M9.5 2.5h5"/>',
  coins: '<ellipse cx="9" cy="7" rx="5.5" ry="2.5"/><path d="M3.5 7v4c0 1.4 2.5 2.5 5.5 2.5s5.5-1.1 5.5-2.5V7"/><path d="M9.5 15.4c.9 2 3.2 3.1 6 3.1 3 0 5.5-1.1 5.5-2.5v-4c0-1.2-1.9-2.2-4.4-2.4"/>',
  users: '<circle cx="9" cy="8.5" r="3.5"/><path d="M2.5 19.5c.8-3.4 3.4-5 6.5-5s5.7 1.6 6.5 5"/><path d="M15.5 5.2a3.5 3.5 0 010 6.6M18 14.8c1.9.6 3.1 2.2 3.5 4.7"/>',
  trophy: '<path d="M8 4h8v5a4 4 0 01-8 0z"/><path d="M8 6H4.5a3 3 0 003.6 4M16 6h3.5a3 3 0 01-3.6 4M12 13v4M8.5 20.5h7M10 17h4"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
  undo: '<path d="M9 7L4.5 11.5 9 16"/><path d="M5 11.5h9.5a5 5 0 010 10H11"/>',
  play: '<path d="M8 5.5v13l10.5-6.5z"/>',
  pause: '<path d="M8.5 5.5v13M15.5 5.5v13"/>',
  reset: '<path d="M4.5 12a7.5 7.5 0 102.2-5.3"/><path d="M4.5 4v4.5H9"/>',
  min: '<path d="M5 12h14"/>',
  chev: '<path d="M6 9.5l6 6 6-6"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  eye: '<path d="M2.5 12s3.5-6.5 9.5-6.5S21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>',
  spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5.5A1.5 1.5 0 0014.5 4h-9A1.5 1.5 0 004 5.5v9A1.5 1.5 0 005.5 16H8"/>',
};
export const dicon = (n, s = 26) => `<svg class="dyn-i" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n] || ''}</svg>`;

const WHEEL_COLORS = ['#1A84C4', '#D9A441', '#0E5E8C', '#2E8B57', '#3FA9F5', '#E8632F', '#1E9FB0', '#F2A33A', '#5B4BC4', '#C2416B'];

// ------------------------------------------------------------------ Tarjetas para escenas
// dynCardHTML({ kick, title, meta: [['timer','10 min'],['users','3 al azar'],['coins','$10 c/u']], steps: [], buttons: [{ dyn:'ruleta', label, ...data }], note })
export function dynCardHTML(o) {
  const meta = (o.meta || []).map(([ic, tx]) => `<span>${dicon(ic, 24)}${tx}</span>`).join('');
  const steps = (o.steps || []).length ? `<ol class="dyn-steps">${o.steps.map((s) => `<li>${s}</li>`).join('')}</ol>` : '';
  const note = o.note ? `<p class="dyn-note">${o.note}</p>` : '';
  return `<div class="dyn-card ${o.cls || ''}" style="${o.style || ''}">
    <div class="dyn-kick">${dicon(o.icon || 'spark', 24)}${o.kick || 'Dinámica'}</div>
    <h3 class="dyn-title">${o.title}</h3>
    ${meta ? `<div class="dyn-meta">${meta}</div>` : ''}${steps}${note}
    ${(o.buttons || []).length ? `<div class="dyn-btns">${dynButtons(o.buttons)}</div>` : ''}
  </div>`;
}
export function dynButtons(list) {
  return list.map((b) => {
    const data = Object.entries(b).filter(([k]) => !['label', 'icon', 'cls'].includes(k)).map(([k, v]) => `data-${k}="${esc(v)}"`).join(' ');
    const ic = b.icon || { ruleta: 'wheel', casos: 'wheel', timer: 'timer', award: 'coins', marcador: 'trophy', reveal: 'eye' }[b.dyn] || 'spark';
    return `<button class="dyn-b ${b.cls || ''}" ${data}>${dicon(ic, 26)}<span>${b.label}</span></button>`;
  }).join('');
}
// Pregunta con respuesta oculta: dynQuestionHTML({ tag:'Fácil · $10', q, a, value:10, reason })
export function dynQuestionHTML(o) {
  const btns = [{ dyn: 'reveal', label: 'Ver respuesta', cls: 'ghost' }];
  if (o.pick !== false) btns.push({ dyn: 'ruleta', label: '¿Quién responde?', value: o.value || 0, points: o.points ?? '', reason: o.reason || o.tag || 'Pregunta' });
  if (o.value) btns.push({ dyn: 'award', label: `+${money(o.value)} a…`, value: o.value, points: o.points ?? '', reason: o.reason || o.tag || 'Pregunta' });
  return `<div class="dyn-q ${o.cls || ''}" style="${o.style || ''}">
    ${o.tag ? `<div class="dyn-q-tag ${o.hard ? 'hard' : ''}">${o.tag}</div>` : ''}
    <div class="dyn-q-text">${o.q}</div>
    <div class="dyn-ans"><div>${o.a}</div></div>
    <div class="dyn-btns">${dynButtons(btns)}</div>
  </div>`;
}

// ------------------------------------------------------------------ Estilos
const STYLE = `

/* ---- cuadrito de participaciones ---- */
.dyn-dock { position:absolute; left:1400px; top:176px; width:480px; pointer-events:auto; color:#EEF5FA; border-radius:26px;
  background: linear-gradient(160deg, rgba(14,42,64,.86), rgba(5,18,30,.9)); border:1px solid rgba(255,255,255,.16);
  backdrop-filter: blur(14px) saturate(160%); -webkit-backdrop-filter: blur(14px) saturate(160%);
  box-shadow: 0 22px 60px -20px rgba(0,0,0,.6), inset 0 1px 0 rgba(255,255,255,.16); transition: box-shadow .2s; }
.dyn-dock.dragging { box-shadow: 0 34px 80px -18px rgba(0,0,0,.7), inset 0 1px 0 rgba(255,255,255,.2); cursor:grabbing; }
.dyn-dock.bump { animation: dkbump .5s cubic-bezier(.34,1.56,.64,1); }
@keyframes dkbump { 40% { transform: scale(1.05); } }
.dk-h { display:flex; align-items:center; gap:10px; padding:12px 12px 12px 18px; cursor:grab; touch-action:none; user-select:none; -webkit-user-select:none; color:#FFD27A; }
.dk-t { font: 700 20px/1 var(--f-display, Comfortaa, sans-serif); letter-spacing:.02em; color:#EEF5FA; white-space:nowrap; }
.dk-sum { margin-left:auto; display:flex; align-items:baseline; gap:5px; font: 600 16px/1 var(--f-sans, sans-serif); color:rgba(238,245,250,.6); white-space:nowrap; }
.dk-sum b { font: 700 21px/1 var(--f-sans, sans-serif); color:#fff; margin-left:6px; }
.dk-sum b:first-child { margin-left:0; }
.dk-tg { width:40px; height:40px; border-radius:12px; border:1px solid rgba(255,255,255,.18); background:rgba(255,255,255,.07); color:#fff; display:grid; place-items:center; flex:none; }
.dk-tg svg { transition: transform .3s cubic-bezier(.23,1,.32,1); }
.dyn-dock.open .dk-tg svg { transform: rotate(180deg); }
.dk-body { display:none; padding:0 18px 18px; }
.dyn-dock.open .dk-body { display:block; }
.dk-bar { height:10px; border-radius:6px; background:rgba(255,255,255,.1); overflow:hidden; margin-top:2px; }
.dk-bar i { display:block; height:100%; width:0; background: linear-gradient(90deg, #E8B65A, #FFD27A); transition: width .5s; }
.dk-bar.over i { background: linear-gradient(90deg, #E8632F, #F2A33A); }
.dk-bud { font: 600 15px/1.3 var(--f-sans, sans-serif); color:rgba(238,245,250,.55); margin:6px 0 8px; }
.dk-list { list-style:none; margin:0; padding:0; max-height:300px; overflow:auto; }
.dk-list li { display:grid; grid-template-columns: 28px 1fr auto; grid-template-rows:auto auto; column-gap:10px; align-items:center; padding:9px 4px; border-top:1px solid rgba(255,255,255,.08); }
.dk-list li i { grid-row: span 2; font: 700 18px/1 var(--f-display, Comfortaa, sans-serif); font-style:normal; color:#FFD27A; text-align:center; }
.dk-list li b { font: 700 20px/1.15 var(--f-sans, sans-serif); }
.dk-list li em { grid-column:2; font: 600 15px/1.2 var(--f-sans, sans-serif); font-style:normal; color:rgba(238,245,250,.62); }
.dk-list li button { grid-column:3; grid-row:1 / span 2; width:42px; height:42px; border-radius:12px; border:1px solid rgba(232,182,90,.5); background:rgba(232,182,90,.14); color:#FFD27A; font: 700 26px/1 var(--f-sans, sans-serif); }
.dk-list li.flash { animation: dkflash 1.2s; }
@keyframes dkflash { 0% { background: rgba(255,210,122,.32); } 100% { background: transparent; } }
.dk-list .dk-empty { display:block; font: 600 16px/1.35 var(--f-sans, sans-serif); color:rgba(238,245,250,.6); }
.dk-new { margin-top:12px; padding-top:12px; border-top:1px solid rgba(255,255,255,.14); display:grid; gap:10px; }
.dk-lbl { font: 700 17px/1 var(--f-display, Comfortaa, sans-serif); color:#FFD27A; letter-spacing:.02em; }
.dk-new input { width:100%; height:48px; border-radius:14px; border:1px solid rgba(255,255,255,.2); background:rgba(255,255,255,.08); color:#fff; padding:0 14px; font: 600 19px/1 var(--f-sans, sans-serif) !important; }
.dk-new input::placeholder { color:rgba(238,245,250,.45); }
.dk-new input.err { border-color:#E8632F; animation: dkshake .4s; }
@keyframes dkshake { 25% { transform: translateX(-6px); } 75% { transform: translateX(6px); } }
.dk-row { display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
.dk-seg { display:flex; border-radius:14px; overflow:hidden; border:1px solid rgba(255,255,255,.2); }
.dk-seg button { height:44px; padding:0 14px; border:0; background:rgba(255,255,255,.06); color:#EEF5FA; font: 700 18px/1 var(--f-sans, sans-serif) !important; }
.dk-seg button.on { background: linear-gradient(180deg, #E8B65A, #C98F2E); color:#2A1A02; }
.dk-pts { display:flex; align-items:center; gap:8px; font: 600 17px/1 var(--f-sans, sans-serif); color:rgba(238,245,250,.7); }
.dk-pts input { width:74px; height:44px; text-align:center; padding:0 6px; }
.dk-new .dyn-b.small { min-height:44px; padding:6px 14px; font-size:18px !important; }
.dk-course { margin-top:10px; font: 600 14px/1.35 var(--f-sans, sans-serif); color:rgba(238,245,250,.6); }
.dk-course:empty { display:none; }
.dk-course b { color:#fff; }
#dyn { position:absolute; inset:0; z-index:14; pointer-events:none; font-family: var(--f-sans, 'Open Sans', system-ui, sans-serif); }
#dyn * { box-sizing:border-box; }
#dyn button { font:inherit; cursor:pointer; }
#dyn textarea, #dyn select, #dyn input { user-select:text; -webkit-user-select:text; touch-action:auto; font:inherit; }
.dyn-i { flex:none; }
.dyn-modal { position:absolute; inset:0; display:flex; align-items:center; justify-content:center; pointer-events:auto;
  background: radial-gradient(ellipse at 50% 40%, rgba(4,20,34,.55), rgba(2,8,14,.82)); backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px);
  opacity:0; transition: opacity .35s cubic-bezier(.23,1,.32,1); }
.dyn-modal.on { opacity:1; }
.dyn-panel { position:relative; width:1640px; height:900px; border-radius:40px; padding:44px 52px; color:#EEF5FA;
  background: linear-gradient(160deg, rgba(14,42,64,.92), rgba(5,18,30,.94)); border:1px solid rgba(255,255,255,.14);
  box-shadow: 0 40px 120px rgba(0,0,0,.55), inset 0 1px 0 rgba(255,255,255,.18); transform: translateY(26px) scale(.97);
  transition: transform .5s cubic-bezier(.23,1,.32,1); overflow:hidden; }
.dyn-modal.on .dyn-panel { transform:none; }
.dyn-panel h2 { font: 700 48px/1.05 var(--f-display, Comfortaa, sans-serif); letter-spacing:.02em; -webkit-text-stroke:.035em currentColor; paint-order:stroke fill; display:flex; align-items:center; gap:16px; }
.dyn-panel h2 small { font: 600 24px/1 var(--f-sans, sans-serif); -webkit-text-stroke:0; color:rgba(238,245,250,.62); margin-left:6px; letter-spacing:0; }
.dyn-x { position:absolute; right:34px; top:30px; width:64px; height:64px; border-radius:50%; border:1px solid rgba(255,255,255,.2); background:rgba(255,255,255,.06); color:#fff; display:grid; place-items:center; }
.dyn-x:hover { background:rgba(255,255,255,.14); }
.dyn-b { display:inline-flex; align-items:center; gap:12px; min-height:64px; padding:12px 26px; border-radius:20px; border:1px solid rgba(255,255,255,.22);
  background: linear-gradient(180deg, #2A9BE0, #1A84C4); color:#fff; font-weight:700 !important; font-size:25px !important; letter-spacing:.01em;
  box-shadow: 0 10px 26px rgba(26,132,196,.35), inset 0 1px 0 rgba(255,255,255,.35); pointer-events:auto; transition: transform .15s, filter .15s; }
.dyn-b:hover { filter:brightness(1.08); } .dyn-b:active { transform:scale(.97); }
.dyn-b.gold { background: linear-gradient(180deg, #E8B65A, #C98F2E); box-shadow:0 10px 26px rgba(217,164,65,.35), inset 0 1px 0 rgba(255,255,255,.4); color:#2A1A02; }
.dyn-b.green { background: linear-gradient(180deg, #38A86A, #24804D); box-shadow:0 10px 26px rgba(46,139,87,.35), inset 0 1px 0 rgba(255,255,255,.3); }
.dyn-b.ghost { background: rgba(255,255,255,.08); box-shadow:none; }
.dyn-b.small { min-height:50px; padding:8px 18px; font-size:21px !important; border-radius:16px; }
.dyn-b[disabled] { opacity:.4; pointer-events:none; }
/* ---- ruleta ---- */
.dyn-wheelwrap { position:absolute; left:52px; top:128px; width:740px; height:740px; }
.dyn-wheelwrap canvas { width:740px; height:740px; display:block; filter: drop-shadow(0 26px 40px rgba(0,0,0,.45)); cursor:pointer; }
.dyn-pointer { position:absolute; left:50%; top:-14px; width:64px; height:78px; margin-left:-32px; transform-origin:50% 22%; transition: transform .08s; filter: drop-shadow(0 6px 10px rgba(0,0,0,.45)); }
.dyn-side { position:absolute; left:850px; right:52px; top:128px; bottom:44px; display:flex; flex-direction:column; gap:22px; }
.dyn-row { display:flex; gap:14px; align-items:center; flex-wrap:wrap; }
.dyn-select { height:58px; border-radius:16px; padding:0 16px; background:rgba(255,255,255,.08); color:#fff; border:1px solid rgba(255,255,255,.22); font-size:23px !important; max-width:360px; }
.dyn-select option { color:#0B2236; }
.dyn-chk { display:flex; align-items:center; gap:10px; font-size:23px; color:rgba(238,245,250,.85); pointer-events:auto; cursor:pointer; }
.dyn-chk input { width:26px; height:26px; accent-color:#3FA9F5; }
.dyn-left { font-size:23px; color:rgba(238,245,250,.7); }
.dyn-result { touch-action:pan-y; flex:1; min-height:0; border-radius:30px; background:rgba(255,255,255,.06); border:1px solid rgba(255,255,255,.12); padding:28px 32px; display:flex; flex-direction:column; gap:18px; overflow:auto; position:relative; }
.dyn-result > :first-child { margin-top:auto; } .dyn-result > :last-child { margin-bottom:auto; }
/* ruleta de casos: rueda más chica y tarjeta más ancha */
.dyn-panel.cases .dyn-wheelwrap { top:170px; width:600px; height:600px; }
.dyn-panel.cases .dyn-wheelwrap canvas { width:600px !important; height:600px !important; }
.dyn-panel.cases .dyn-side { left:704px; }
.dyn-result .dyn-wait { font-size:28px; color:rgba(238,245,250,.66); text-align:center; line-height:1.4; }
.dyn-name { font: 700 92px/1.02 var(--f-display, Comfortaa, sans-serif); letter-spacing:.01em; -webkit-text-stroke:.03em currentColor; paint-order:stroke fill; color:#FFD27A; text-shadow:0 8px 40px rgba(217,164,65,.45); text-align:center; word-break:break-word; }
.dyn-name.sm { font-size:64px; }
.dyn-picked { display:flex; flex-wrap:wrap; gap:10px; }
.dyn-picked span { padding:8px 16px; border-radius:999px; background:rgba(217,164,65,.16); border:1px solid rgba(217,164,65,.4); font-size:21px; color:#FFE2A6; }
.dyn-edit { display:none; flex-direction:column; gap:12px; flex:1; min-height:0; }
.dyn-side.editing .dyn-edit { display:flex; } .dyn-side.editing .dyn-result, .dyn-side.editing .dyn-hideedit { display:none; }
.dyn-edit textarea { flex:1; min-height:0; border-radius:22px; padding:20px 24px; background:rgba(255,255,255,.95); color:#0B2236; border:0; font-size:26px !important; line-height:1.4; resize:none; }
.dyn-edit p { font-size:21px; color:rgba(238,245,250,.7); line-height:1.35; }
.dyn-case { text-align:left; display:flex; flex-direction:column; gap:14px; }
.dyn-case h4 { font: 700 46px/1.08 var(--f-display, Comfortaa, sans-serif); -webkit-text-stroke:.03em currentColor; paint-order:stroke fill; color:#FFD27A; }
.dyn-case .who { font-size:24px; color:rgba(238,245,250,.72); }
.dyn-case p { font-size:26px; line-height:1.42; color:#EEF5FA; }
.dyn-case dl { display:grid; grid-template-columns: 210px 1fr; gap:8px 18px; font-size:24px; line-height:1.35; }
.dyn-case dt { color:#8FD3FF; font-weight:700; } .dyn-case dd { color:#EEF5FA; }
.dyn-case .hint { display:none; margin-top:6px; padding:18px 22px; border-radius:20px; background:rgba(46,139,87,.16); border:1px solid rgba(76,194,128,.4); font-size:24px; line-height:1.4; }
.dyn-case.show .hint { display:block; }
.dyn-fx { display:flex; flex-wrap:wrap; gap:12px; }
.dyn-fx span { display:inline-flex; align-items:center; gap:8px; padding:10px 16px; border-radius:16px; font-size:23px; font-weight:700; background:rgba(255,255,255,.08); border:1px solid rgba(255,255,255,.16); }
.dyn-fx .up { color:#7FE3A6; } .dyn-fx .dn { color:#FF9A8A; } .dyn-fx .eq { color:#BFD6E6; }
.dyn-confetti { position:absolute; inset:0; pointer-events:none; }
/* ---- marcador ---- */
.dyn-score-top { display:flex; align-items:flex-end; gap:30px; margin:26px 0 20px; }
.dyn-total { font: 700 64px/1 var(--f-display, Comfortaa, sans-serif); -webkit-text-stroke:.03em currentColor; paint-order:stroke fill; color:#FFD27A; }
.dyn-total small { font: 600 26px/1 var(--f-sans, sans-serif); -webkit-text-stroke:0; color:rgba(238,245,250,.7); margin-left:10px; }
.dyn-bar { flex:1; height:22px; border-radius:999px; background:rgba(255,255,255,.1); overflow:hidden; margin-bottom:12px; }
.dyn-bar i { display:block; height:100%; width:0; border-radius:999px; background:linear-gradient(90deg,#D9A441,#FFD27A); transition: width .5s cubic-bezier(.23,1,.32,1); }
.dyn-bar.over i { background:linear-gradient(90deg,#E8632F,#FF9A6A); }
.dyn-seg { display:inline-flex; border-radius:18px; overflow:hidden; border:1px solid rgba(255,255,255,.22); }
.dyn-seg button { min-height:56px; padding:0 22px; background:rgba(255,255,255,.06); color:#fff; border:0; border-right:1px solid rgba(255,255,255,.14); font-size:23px !important; font-weight:700 !important; }
.dyn-seg button:last-child { border-right:0; } .dyn-seg button.on { background:#D9A441; color:#2A1A02; }
.dyn-grid { touch-action:pan-y; position:absolute; left:52px; right:520px; top:300px; bottom:44px; overflow:auto; display:grid; grid-template-columns: repeat(auto-fill, minmax(250px,1fr)); gap:14px; align-content:start; padding-right:8px; }
.dyn-chip { position:relative; min-height:96px; border-radius:22px; padding:14px 18px; text-align:left; background:rgba(255,255,255,.07); border:1px solid rgba(255,255,255,.14); color:#fff; display:flex; flex-direction:column; justify-content:center; gap:4px; transition: background .2s, transform .12s; }
.dyn-chip:hover { background:rgba(255,255,255,.13); } .dyn-chip:active { transform:scale(.97); }
.dyn-chip b { font-size:25px; line-height:1.15; } .dyn-chip em { font-style:normal; font-size:21px; color:#FFD27A; }
.dyn-chip.has { border-color:rgba(217,164,65,.55); background:rgba(217,164,65,.12); }
.dyn-chip.last { box-shadow:0 0 0 3px #3FA9F5; }
.dyn-chip.flash { animation: dynflash .7s; }
@keyframes dynflash { 0% { background:rgba(255,210,122,.6); } 100% { background:rgba(217,164,65,.12); } }
.dyn-log { position:absolute; right:52px; width:440px; top:300px; bottom:44px; display:flex; flex-direction:column; gap:12px; }
.dyn-log h4 { font-size:22px; letter-spacing:.08em; text-transform:uppercase; color:rgba(238,245,250,.6); }
.dyn-log ul { touch-action:pan-y; list-style:none; flex:1; min-height:0; overflow:auto; display:flex; flex-direction:column; gap:8px; }
.dyn-log li { font-size:21px; line-height:1.3; padding:10px 14px; border-radius:14px; background:rgba(255,255,255,.05); }
.dyn-log li b { color:#FFD27A; }
.dyn-confirm { color:#FF9A8A; }
/* ---- temporizador ---- */
.dyn-timer { position:absolute; right:40px; top:110px; width:440px; border-radius:30px; padding:22px 26px 24px; color:#EEF5FA; pointer-events:auto;
  background: linear-gradient(160deg, rgba(14,42,64,.94), rgba(5,18,30,.95)); border:1px solid rgba(255,255,255,.16); box-shadow:0 24px 70px rgba(0,0,0,.45);
  opacity:0; transform:translateY(-14px); transition: opacity .3s, transform .4s cubic-bezier(.23,1,.32,1); }
.dyn-timer.on { opacity:1; transform:none; }
.dyn-timer .tt { display:flex; align-items:center; justify-content:space-between; font-size:21px; letter-spacing:.08em; text-transform:uppercase; color:rgba(238,245,250,.64); cursor:grab; touch-action:none; }
.dyn-timer.dragging { transition:none; } .dyn-timer.dragging .tt { cursor:grabbing; }
.dyn-timer .tt div { display:flex; gap:8px; }
.dyn-timer .tt button { width:44px; height:44px; border-radius:50%; border:1px solid rgba(255,255,255,.2); background:rgba(255,255,255,.06); color:#fff; display:grid; place-items:center; }
.dyn-clock { font: 700 112px/1.05 var(--f-display, Comfortaa, sans-serif); letter-spacing:.02em; text-align:center; margin:8px 0 14px; font-variant-numeric: tabular-nums; -webkit-text-stroke:.03em currentColor; paint-order:stroke fill; }
.dyn-timer.warn .dyn-clock { color:#FFB255; animation: dynpulse 1s infinite; }
.dyn-timer.done .dyn-clock { color:#FF7A6A; }
.dyn-timer.done { animation: dynalarm .5s 6; }
@keyframes dynpulse { 50% { opacity:.55; } }
@keyframes dynalarm { 50% { box-shadow:0 0 0 10px rgba(255,122,106,.55), 0 24px 70px rgba(0,0,0,.45); } }
.dyn-presets { display:flex; gap:8px; flex-wrap:wrap; justify-content:center; margin-bottom:14px; }
.dyn-presets button { min-width:62px; height:50px; border-radius:14px; border:1px solid rgba(255,255,255,.2); background:rgba(255,255,255,.07); color:#fff; font-size:21px !important; font-weight:700 !important; }
.dyn-presets button.on { background:#3FA9F5; color:#04111b; }
.dyn-tbtns { display:flex; gap:12px; justify-content:center; }
.dyn-timer.mini { width:auto; padding:10px 14px 10px 22px; border-radius:999px; display:flex; align-items:center; gap:12px; }
.dyn-timer.mini .dyn-presets, .dyn-timer.mini .dyn-tbtns, .dyn-timer.mini .tt span { display:none; }
.dyn-timer.mini .dyn-clock { font-size:44px; margin:0; } .dyn-timer.mini .tt { order:2; }
/* ---- tarjeta de dinámica (en escenas) ---- */
.dyn-card { position:absolute; width:880px; padding:40px 46px 42px; border-radius:34px; color:#EEF5FA; pointer-events:auto;
  background: linear-gradient(160deg, rgba(14,42,64,.78), rgba(5,18,30,.84)); border:1px solid rgba(255,255,255,.18);
  backdrop-filter: blur(16px) saturate(160%); -webkit-backdrop-filter: blur(16px) saturate(160%); box-shadow: 0 30px 80px rgba(0,0,0,.35), inset 0 1px 0 rgba(255,255,255,.2); }
.dyn-kick { display:flex; align-items:center; gap:10px; font: 700 22px/1 var(--f-sans, sans-serif); letter-spacing:.14em; text-transform:uppercase; color:#FFD27A; }
.dyn-title { margin:16px 0 18px; font: 700 52px/1.08 var(--f-display, Comfortaa, sans-serif); letter-spacing:.02em; -webkit-text-stroke:.035em currentColor; paint-order:stroke fill; }
.dyn-meta { display:flex; flex-wrap:wrap; gap:12px; margin-bottom:22px; }
.dyn-meta span { display:inline-flex; align-items:center; gap:10px; padding:10px 18px; border-radius:999px; font-size:23px; font-weight:600; background:rgba(255,255,255,.09); border:1px solid rgba(255,255,255,.16); }
.dyn-steps { margin:0 0 6px 0; padding-left:0; list-style:none; counter-reset: ds; display:flex; flex-direction:column; gap:12px; }
.dyn-steps li { counter-increment: ds; position:relative; padding-left:56px; font-size:26px; line-height:1.38; }
.dyn-steps li::before { content: counter(ds); position:absolute; left:0; top:-2px; width:40px; height:40px; border-radius:50%; display:grid; place-items:center; font: 700 22px/1 var(--f-sans, sans-serif); background:#D9A441; color:#2A1A02; }
.dyn-note { margin-top:14px; font-size:22px; line-height:1.4; color:rgba(238,245,250,.72); }
.dyn-btns { display:flex; flex-wrap:wrap; gap:14px; margin-top:24px; }
.scene.light .dyn-card { color:#0B2236; background: linear-gradient(160deg, rgba(255,255,255,.80), rgba(240,247,252,.72)); border-color: rgba(255,255,255,.9); box-shadow: 0 30px 80px rgba(10,43,66,.18), inset 0 1px 0 #fff; }
.scene.light .dyn-kick { color:#B07A12; }
.scene.light .dyn-meta span { background:rgba(10,43,66,.06); border-color:rgba(10,43,66,.12); }
.scene.light .dyn-note { color:#3D5466; }
.scene.light .dyn-b.ghost { background:rgba(10,43,66,.08); color:#0B2236; border-color:rgba(10,43,66,.16); }
/* ---- pregunta con respuesta ---- */
.dyn-q { position:absolute; width:1180px; padding:38px 46px 40px; border-radius:34px; color:#EEF5FA; pointer-events:auto;
  background: linear-gradient(160deg, rgba(14,42,64,.8), rgba(5,18,30,.86)); border:1px solid rgba(255,255,255,.18);
  backdrop-filter: blur(16px) saturate(160%); -webkit-backdrop-filter: blur(16px) saturate(160%); box-shadow: 0 30px 80px rgba(0,0,0,.35), inset 0 1px 0 rgba(255,255,255,.2); }
.dyn-q-tag { display:inline-block; padding:8px 18px; border-radius:999px; font: 700 21px/1 var(--f-sans, sans-serif); letter-spacing:.1em; text-transform:uppercase; background:#D9A441; color:#2A1A02; }
.dyn-q-tag.hard { background:#E8632F; color:#fff; }
.dyn-q-text { margin-top:18px; font: 700 44px/1.2 var(--f-display, Comfortaa, sans-serif); -webkit-text-stroke:.025em currentColor; paint-order:stroke fill; }
.dyn-ans { display:grid; grid-template-rows:0fr; transition: grid-template-rows .5s cubic-bezier(.23,1,.32,1), opacity .4s; opacity:0; }
.dyn-ans > div { overflow:hidden; font-size:28px; line-height:1.42; }
.dyn-q.on .dyn-ans { grid-template-rows:1fr; opacity:1; }
.dyn-q.on .dyn-ans > div { margin-top:20px; padding:18px 24px; border-radius:20px; background:rgba(46,139,87,.18); border:1px solid rgba(76,194,128,.45); }
.scene.light .dyn-q { color:#0B2236; background: linear-gradient(160deg, rgba(255,255,255,.82), rgba(240,247,252,.74)); border-color:#fff; box-shadow: 0 30px 80px rgba(10,43,66,.18), inset 0 1px 0 #fff; }
.scene.light .dyn-q.on .dyn-ans > div { background:rgba(46,139,87,.1); border-color:rgba(46,139,87,.35); }
/* ---- botones flotantes (relevo) ---- */
.dyn-chips { position:absolute; left:96px; bottom:58px; display:flex; gap:12px; pointer-events:auto; }
.dyn-chips .dyn-b { min-height:56px; font-size:22px !important; padding:8px 20px; }
`;

// ------------------------------------------------------------------ Kit
export function createDinamicas(o = {}) {
  const stage = o.stage || document.body;
  const MOD = o.module || 'M';
  const sfx = o.sfx || (() => {});
  const st = document.createElement('style'); st.textContent = STYLE; document.head.appendChild(st);
  const root = document.createElement('div'); root.id = 'dyn'; root.setAttribute('data-hot', ''); stage.appendChild(root);

  // ---------- Grupos y alumnos ----------
  const GK = 'invalue.dyn.grupos';
  const defaultNames = () => Array.from({ length: 20 }, (_, i) => `Alumno ${i + 1}`);
  let G = LS.get(GK, null);
  if (!G || !G.groups || !Object.keys(G.groups).length) G = { current: 'Mi grupo', groups: { 'Mi grupo': defaultNames() } };
  const saveG = () => LS.set(GK, G);
  const names = () => (G.groups[G.current] || []).slice();
  const removed = {}; // por grupo, durante la sesión
  const rem = () => (removed[G.current] = removed[G.current] || new Set());
  let lastPicked = null;

  // ---------- Marcador ----------
  const SK = () => `invalue.dyn.marcador.${MOD}.${G.current}`;
  const score = () => LS.get(SK(), { log: [] });
  function award(name, pesos, pts, reason) {
    const s = score();
    s.log.push({ name, pesos: +pesos || 0, pts: pts === '' || pts == null ? null : +pts, reason: reason || '', t: Date.now() });
    LS.set(SK(), s);
    sfx('clink'); toast(`+${money(pesos)} para ${name}`);
    if (score.panel) renderScore();
    renderDock(name);
  }
  function totals() {
    const rows = {}; let pesos = 0, pts = 0;
    for (const e of score().log) {
      const r = (rows[e.name] = rows[e.name] || { n: 0, pesos: 0, pts: 0 });
      r.n++; r.pesos += e.pesos; r.pts += e.pts || 0; pesos += e.pesos; pts += e.pts || 0;
    }
    return { rows, pesos, pts };
  }

  // ---------- utilidades de UI ----------
  let modal = null;
  function toast(msg) {
    let tt = root.querySelector('.dyn-toast');
    if (!tt) { tt = document.createElement('div'); tt.className = 'dyn-toast'; Object.assign(tt.style, { position: 'absolute', left: '50%', top: '40px', transform: 'translateX(-50%)', padding: '16px 28px', borderRadius: '18px', background: 'rgba(4,17,27,.92)', color: '#FFD27A', font: '700 26px/1 var(--f-sans, sans-serif)', opacity: 0, transition: 'opacity .3s', zIndex: 5, pointerEvents: 'none', border: '1px solid rgba(217,164,65,.45)' }); root.appendChild(tt); }
    tt.textContent = msg; tt.style.opacity = 1; clearTimeout(toast._t); toast._t = setTimeout(() => (tt.style.opacity = 0), 1700);
  }
  function openModal(html, onClose) {
    closeModal(true);
    const m = document.createElement('div'); m.className = 'dyn-modal';
    m.innerHTML = `<div class="dyn-panel">${html}<button class="dyn-x" data-close aria-label="Cerrar">${dicon('x', 30)}</button></div>`;
    root.appendChild(m); requestAnimationFrame(() => m.classList.add('on'));
    m.addEventListener('pointerdown', (e) => { if (e.target === m) closeModal(); });
    m.querySelector('[data-close]').addEventListener('click', () => closeModal());
    modal = { el: m, onClose };
    sfx('whoosh');
    return m;
  }
  function closeModal(instant) {
    if (!modal) return;
    const m = modal; modal = null; score.panel = null;
    if (m.onClose) m.onClose();
    if (instant) { m.el.remove(); return; }
    m.el.classList.remove('on'); setTimeout(() => m.el.remove(), 380);
  }

  // ---------- Ruleta (alumnos o casos) ----------
  // opts: { mode:'alumnos'|'casos', title, items:[{label, html}], value, points, reason, n }
  const SETS = {};
  function ruleta(opts = {}) {
    const isCases = opts.mode === 'casos';
    const set = isCases ? SETS[opts.set] : null;
    const caseRemoved = isCases ? (SETS[opts.set]._rem = SETS[opts.set]._rem || new Set()) : null;
    const pool = () => isCases ? set.items.filter((it) => !caseRemoved.has(it.label)) : names().filter((n) => !rem().has(n));
    const val = +opts.value || 0, pts = opts.points ?? (val === 15 ? 2 : '');
    const title = opts.title || (isCases ? (set && set.title) || 'Ruleta de casos' : 'Ruleta de alumnos');
    const m = openModal(`
      <h2>${dicon('wheel', 46)}${esc(title)}${opts.n ? `<small>· elige ${esc(opts.n)}</small>` : ''}${val ? `<small>· ${money(val)}${pts !== '' ? ` = ${pts} pts` : ''} por participación</small>` : ''}</h2>
      <div class="dyn-wheelwrap"><canvas width="1480" height="1480"></canvas>
        <svg class="dyn-pointer" viewBox="0 0 64 78"><path d="M32 76 L6 18 A28 28 0 1 1 58 18 Z" fill="#FFD27A" stroke="#7A5310" stroke-width="3"/><circle cx="32" cy="22" r="9" fill="#7A5310"/></svg>
        <canvas class="dyn-confetti" width="1480" height="1480" style="position:absolute;inset:0;width:740px;height:740px"></canvas></div>
      <div class="dyn-side">
        <div class="dyn-row dyn-hideedit">
          ${isCases ? '' : `<select class="dyn-select" data-k="group"></select><button class="dyn-b ghost small" data-k="edit">${dicon('edit', 22)}<span>Editar lista</span></button>`}
          <button class="dyn-b ghost small" data-k="restore">${dicon('reset', 22)}<span>Restaurar</span></button>
        </div>
        <div class="dyn-row dyn-hideedit">
          <label class="dyn-chk"><input type="checkbox" data-k="remove" ${opts.keep ? '' : 'checked'}> Quitar al elegido</label>
          <span class="dyn-left" data-k="left"></span>
        </div>
        <div class="dyn-result" data-k="result"></div>
        <div class="dyn-edit">
          <p>Un nombre por renglón. Se guarda en este navegador. Para otro grupo, escribe su nombre arriba y pega su lista.</p>
          <input class="dyn-select" data-k="gname" style="max-width:none" placeholder="Nombre del grupo (ej. Sábado)">
          <textarea data-k="list" spellcheck="false"></textarea>
          <div class="dyn-row"><button class="dyn-b green" data-k="save">${dicon('check', 26)}<span>Guardar lista</span></button><button class="dyn-b ghost" data-k="cancel">Cancelar</button></div>
        </div>
        <div class="dyn-row dyn-hideedit"><button class="dyn-b gold" data-k="spin" style="flex:1;justify-content:center;min-height:84px;font-size:32px !important">${dicon('wheel', 34)}<span>Girar</span></button></div>
      </div>`, () => { cancelAnimationFrame(anim); });
    const q = (k) => m.querySelector(`[data-k="${k}"]`);
    if (isCases) m.querySelector('.dyn-panel').classList.add('cases');
    const cv = m.querySelector('.dyn-wheelwrap canvas'), g = cv.getContext('2d');
    const cf = m.querySelector('.dyn-confetti'), gc = cf.getContext('2d');
    const ptr = m.querySelector('.dyn-pointer');
    const side = m.querySelector('.dyn-side');
    let items = pool(), ang = -Math.PI / 2 - Math.PI / Math.max(1, items.length), spinning = false, anim = 0, hi = -1, picked = [];

    function fillGroups() {
      const s = q('group'); if (!s) return;
      s.innerHTML = Object.keys(G.groups).map((k) => `<option ${k === G.current ? 'selected' : ''}>${esc(k)}</option>`).join('');
    }
    function setLeft() { q('left').textContent = `Quedan ${items.length} de ${isCases ? set.items.length : names().length}`; }
    function waitMsg() {
      q('result').innerHTML = `<div class="dyn-wait">${items.length ? (isCases ? 'Gira la ruleta para elegir un caso.' : 'Gira la ruleta (o presiona Espacio).') : 'Ya no quedan nombres. Presiona «Restaurar».'}</div>${picked.length ? `<div class="dyn-picked">${picked.map((p) => `<span>${esc(p)}</span>`).join('')}</div>` : ''}`;
    }
    const segA = () => (2 * Math.PI) / Math.max(1, items.length);
    function draw() {
      const W = 1480, R = 660, cx = W / 2, cy = W / 2, n = items.length;
      g.clearRect(0, 0, W, W);
      // aro exterior con focos
      g.save(); g.translate(cx, cy);
      const rim = g.createRadialGradient(0, 0, R, 0, 0, R + 60); rim.addColorStop(0, '#0B2236'); rim.addColorStop(1, '#13466B');
      g.beginPath(); g.arc(0, 0, R + 56, 0, Math.PI * 2); g.fillStyle = rim; g.fill();
      g.lineWidth = 6; g.strokeStyle = 'rgba(255,210,122,.65)'; g.stroke();
      const bulbs = 28, now = performance.now() / 1000;
      for (let b = 0; b < bulbs; b++) {
        const a = (b / bulbs) * Math.PI * 2, on = spinning ? (Math.floor(now * 8) + b) % 2 === 0 : (b % 2 === 0);
        g.beginPath(); g.arc(Math.cos(a) * (R + 30), Math.sin(a) * (R + 30), 11, 0, Math.PI * 2);
        g.fillStyle = on ? '#FFE7A8' : 'rgba(255,231,168,.25)'; g.shadowColor = on ? '#FFD27A' : 'transparent'; g.shadowBlur = on ? 24 : 0; g.fill();
      }
      g.shadowBlur = 0;
      if (!n) { g.beginPath(); g.arc(0, 0, R, 0, Math.PI * 2); g.fillStyle = '#16384F'; g.fill(); g.restore(); return; }
      g.rotate(ang);
      const s = segA();
      for (let i = 0; i < n; i++) {
        let col = WHEEL_COLORS[i % WHEEL_COLORS.length];
        if (i === n - 1 && n > 1 && n % WHEEL_COLORS.length === 1) col = WHEEL_COLORS[2];
        g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, R, i * s, (i + 1) * s); g.closePath();
        const gr = g.createRadialGradient(0, 0, R * 0.15, 0, 0, R); gr.addColorStop(0, shade(col, 0.25)); gr.addColorStop(1, col);
        g.fillStyle = gr; g.globalAlpha = hi >= 0 && hi !== i ? 0.35 : 1; g.fill(); g.globalAlpha = 1;
        g.lineWidth = 3; g.strokeStyle = 'rgba(255,255,255,.55)'; g.stroke();
        // texto
        g.save(); g.rotate((i + 0.5) * s); g.textAlign = 'right'; g.textBaseline = 'middle';
        const fs = Math.max(22, Math.min(52, (R * s) * 0.62, 900 / Math.max(6, n)));
        g.font = `700 ${fs}px "InValue Titulos", Comfortaa, "Open Sans", sans-serif`;
        g.fillStyle = col === '#D9A441' || col === '#F2A33A' ? '#2A1A02' : '#fff';
        let label = items[i].label || items[i];
        const maxW = R - 140;
        while (g.measureText(label).width > maxW && label.length > 3) label = label.slice(0, -2) + '…';
        g.fillText(label, R - 34, 2); g.restore();
      }
      g.restore();
      // centro
      g.save(); g.translate(cx, cy);
      const hub = g.createRadialGradient(-20, -24, 10, 0, 0, 120); hub.addColorStop(0, '#FFFFFF'); hub.addColorStop(0.45, '#BFE6FF'); hub.addColorStop(1, '#1A84C4');
      g.beginPath(); g.arc(0, 0, 112, 0, Math.PI * 2); g.fillStyle = hub; g.shadowColor = 'rgba(0,0,0,.35)'; g.shadowBlur = 30; g.fill(); g.shadowBlur = 0;
      g.lineWidth = 8; g.strokeStyle = '#FFD27A'; g.stroke();
      g.fillStyle = '#0B2236'; g.font = '700 46px "InValue Titulos", Comfortaa, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('¡Va!', 0, 4);
      g.restore();
    }
    function shade(hex, k) { const n = parseInt(hex.slice(1), 16); const r = (n >> 16) & 255, gg = (n >> 8) & 255, b = n & 255; const f = (c) => Math.round(c + (255 - c) * k); return `rgb(${f(r)},${f(gg)},${f(b)})`; }
    const idxAt = (a) => { const s = segA(); let x = (-Math.PI / 2 - a) % (Math.PI * 2); if (x < 0) x += Math.PI * 2; return Math.floor(x / s) % items.length; };

    function spin() {
      if (spinning) return;
      items = pool(); hi = -1; setLeft();
      if (!items.length) { waitMsg(); draw(); return; }
      if (items.length === 1) { finish(0); return; }
      spinning = true; q('spin').disabled = true;
      q('result').innerHTML = `<div class="dyn-wait">Girando…</div>`;
      const s = segA(), k = Math.floor(Math.random() * items.length), jit = (Math.random() - 0.5) * 0.7;
      const want = -Math.PI / 2 - (k + 0.5 + jit) * s;
      let delta = (want - ang) % (Math.PI * 2); if (delta < 0) delta += Math.PI * 2;
      const a0 = ang, a1 = ang + delta + Math.PI * 2 * (5 + Math.floor(Math.random() * 3)), T = 5200 + Math.random() * 900, t0 = performance.now();
      let lastI = idxAt(ang);
      sfx('whoosh');
      const step = (now) => {
        const t = Math.min(1, (now - t0) / T), e = 1 - Math.pow(1 - t, 4);
        ang = a0 + (a1 - a0) * e;
        const ci = idxAt(ang);
        if (ci !== lastI) { lastI = ci; sfx('tick'); ptr.style.transform = 'rotate(-14deg)'; setTimeout(() => (ptr.style.transform = ''), 70); }
        draw();
        if (t < 1) anim = requestAnimationFrame(step); else { spinning = false; q('spin').disabled = false; finish(idxAt(ang)); }
      };
      anim = requestAnimationFrame(step);
    }
    function finish(i) {
      hi = i; draw(); confetti();
      const it = items[i], label = it.label || it;
      sfx('chime');
      if (isCases) {
        q('result').innerHTML = it.html || `<div class="dyn-name sm">${esc(label)}</div>`;
        const sh = q('result').querySelector('[data-k="showhint"]');
        if (sh) sh.addEventListener('click', () => { const cs = q('result').querySelector('.dyn-case'); cs.classList.add('show'); sh.remove(); sfx('pop'); const hn = cs.querySelector('.hint'); if (hn) requestAnimationFrame(() => hn.scrollIntoView({ block: 'nearest', behavior: 'smooth' })); });
        if (q('remove').checked) caseRemoved.add(label);
      } else {
        lastPicked = label; picked.push(label);
        q('result').innerHTML = `<div class="dyn-name ${label.length > 14 ? 'sm' : ''}">${esc(label)}</div>
          <div class="dyn-row" style="justify-content:center">${val ? `<button class="dyn-b gold" data-k="give">${dicon('coins', 28)}<span>+${money(val)}${pts !== '' ? ` · ${pts} pts` : ''} a ${esc(label)}</span></button>` : ''}</div>
          <div class="dyn-picked">${picked.map((p) => `<span>${esc(p)}</span>`).join('')}</div>`;
        const gv = q('give');
        if (gv) gv.addEventListener('click', () => { award(label, val, pts, opts.reason || title); gv.disabled = true; gv.querySelector('span').textContent = `Listo: +${money(val)} a ${label}`; });
        if (q('remove').checked) rem().add(label);
      }
      items = pool(); setLeft();
      if (q('remove').checked) { hi = -1; setTimeout(() => { if (modal && modal.el === m && !spinning) draw(); }, 2600); }
    }
    function confetti() {
      const P = Array.from({ length: 140 }, () => ({ x: 740, y: 740, vx: (Math.random() - 0.5) * 34, vy: (Math.random() - 0.9) * 34, r: 6 + Math.random() * 10, c: WHEEL_COLORS[Math.floor(Math.random() * WHEEL_COLORS.length)], a: Math.random() * 6, va: (Math.random() - 0.5) * 0.4 }));
      const t0 = performance.now();
      const step = (now) => {
        const t = (now - t0) / 1000; gc.clearRect(0, 0, 1480, 1480);
        for (const p of P) { p.x += p.vx; p.y += p.vy; p.vy += 1.1; p.vx *= 0.985; p.a += p.va; gc.save(); gc.translate(p.x, p.y); gc.rotate(p.a); gc.globalAlpha = Math.max(0, 1 - t / 2.2); gc.fillStyle = p.c; gc.fillRect(-p.r, -p.r * 0.45, p.r * 2, p.r * 0.9); gc.restore(); }
        if (t < 2.3) requestAnimationFrame(step); else gc.clearRect(0, 0, 1480, 1480);
      };
      requestAnimationFrame(step);
    }

    // eventos
    q('spin').addEventListener('click', spin);
    cv.addEventListener('click', spin);
    q('restore').addEventListener('click', () => { if (isCases) caseRemoved.clear(); else rem().clear(); picked = []; items = pool(); hi = -1; setLeft(); waitMsg(); draw(); sfx('pop'); });
    if (!isCases) {
      q('group').addEventListener('change', (e) => { G.current = e.target.value; saveG(); items = pool(); picked = []; hi = -1; setLeft(); waitMsg(); draw(); });
      q('edit').addEventListener('click', () => { side.classList.add('editing'); q('gname').value = G.current; q('list').value = names().join('\n'); q('list').focus(); });
      q('cancel').addEventListener('click', () => side.classList.remove('editing'));
      q('save').addEventListener('click', () => {
        const nm = (q('gname').value || '').trim() || G.current;
        const list = q('list').value.split(/\n+/).map((s) => s.trim()).filter(Boolean);
        if (!list.length) { toast('La lista está vacía'); return; }
        G.groups[nm] = [...new Set(list)]; G.current = nm; saveG();
        side.classList.remove('editing'); fillGroups(); rem().clear(); picked = []; items = pool(); hi = -1; setLeft(); waitMsg(); draw(); toast(`Lista guardada · ${list.length} nombres`);
      });
    }
    fillGroups(); setLeft(); waitMsg(); draw();
    m._spin = spin;
    return m;
  }

  // ---------- Selector rápido de alumno para premiar ----------
  function awardPicker(o) {
    const val = +o.value || 15, pts = o.points ?? (val === 15 ? 2 : '');
    const list = names();
    const m = openModal(`<h2>${dicon('coins', 46)}¿Quién participó?<small>· +${money(val)}${pts !== '' ? ` · ${pts} pts` : ''}${o.reason ? ` · ${esc(o.reason)}` : ''}</small></h2>
      ${lastPicked ? `<div class="dyn-row" style="margin-top:24px"><button class="dyn-b gold" data-name="${esc(lastPicked)}">${dicon('wheel', 26)}<span>Último de la ruleta: ${esc(lastPicked)}</span></button></div>` : ''}
      <div class="dyn-grid" style="top:${lastPicked ? 230 : 150}px;right:52px">${list.map((n) => `<button class="dyn-chip" data-name="${esc(n)}"><b>${esc(n)}</b></button>`).join('')}</div>`);
    m.addEventListener('click', (e) => { const b = e.target.closest('[data-name]'); if (!b) return; award(b.dataset.name, val, pts, o.reason || ''); closeModal(); });
  }

  // ---------- Marcador ----------
  let curVal = +(o.value || 15);
  function renderScore() {
    const m = score.panel; if (!m) return;
    const T = totals(), budget = +o.budget || 0, list = names();
    const extra = Object.keys(T.rows).filter((n) => !list.includes(n));
    m.querySelector('[data-k="total"]').innerHTML = `${money(T.pesos)}<small>${budget ? `de ${money(budget)} · ` : ''}${T.pts ? `${T.pts} pts · ` : ''}${score().log.length} participaciones</small>`;
    const bar = m.querySelector('.dyn-bar'); bar.classList.toggle('over', budget && T.pesos > budget);
    bar.firstElementChild.style.width = budget ? Math.min(100, (T.pesos / budget) * 100) + '%' : '0%';
    m.querySelector('.dyn-grid').innerHTML = [...list, ...extra].map((n) => { const r = T.rows[n]; return `<button class="dyn-chip ${r ? 'has' : ''} ${n === lastPicked ? 'last' : ''}" data-name="${esc(n)}"><b>${esc(n)}</b><em>${r ? `${money(r.pesos)} · ${r.n} part.${r.pts ? ` · ${r.pts} pts` : ''}` : '—'}</em></button>`; }).join('');
    const log = score().log.slice(-40).reverse();
    m.querySelector('.dyn-log ul').innerHTML = log.length ? log.map((e) => `<li><b>${esc(e.name)}</b> +${money(e.pesos)}${e.pts ? ` · ${e.pts} pts` : ''}${e.reason ? `<br><span style="opacity:.7">${esc(e.reason)}</span>` : ''}</li>`).join('') : '<li style="opacity:.6">Aún no hay participaciones.</li>';
    m.querySelectorAll('.dyn-seg button').forEach((b) => b.classList.toggle('on', +b.dataset.v === curVal));
  }
  function marcador() {
    const m = openModal(`<h2>${dicon('trophy', 46)}Marcador de participaciones<small>· ${esc(MOD)}</small></h2>
      <div class="dyn-score-top"><div class="dyn-total" data-k="total"></div><div class="dyn-bar"><i></i></div></div>
      <div class="dyn-row"><span class="dyn-left">Toca un nombre para sumar:</span>
        <div class="dyn-seg">${[10, 15, 20].map((v) => `<button data-v="${v}">${money(v)}${v === 15 ? ' · 2 pts' : ''}</button>`).join('')}</div>
        <select class="dyn-select" data-k="group">${Object.keys(G.groups).map((k) => `<option ${k === G.current ? 'selected' : ''}>${esc(k)}</option>`).join('')}</select></div>
      <div class="dyn-grid"></div>
      <div class="dyn-log"><h4>Historial</h4><ul></ul>
        <div class="dyn-row"><button class="dyn-b ghost small" data-k="undo">${dicon('undo', 22)}<span>Deshacer</span></button><button class="dyn-b ghost small" data-k="copy">${dicon('copy', 22)}<span>Copiar resumen</span></button><button class="dyn-b ghost small" data-k="reset">${dicon('reset', 22)}<span>Reiniciar</span></button></div></div>`);
    score.panel = m;
    m.querySelector('.dyn-seg').addEventListener('click', (e) => { const b = e.target.closest('[data-v]'); if (b) { curVal = +b.dataset.v; renderScore(); } });
    m.querySelector('.dyn-grid').addEventListener('click', (e) => { const b = e.target.closest('[data-name]'); if (!b) return; award(b.dataset.name, curVal, curVal === 15 ? 2 : '', 'Participación'); const nb = m.querySelector(`.dyn-grid [data-name="${window.CSS && CSS.escape ? CSS.escape(b.dataset.name) : b.dataset.name}"]`); if (nb) nb.classList.add('flash'); });
    m.querySelector('[data-k="group"]').addEventListener('change', (e) => { G.current = e.target.value; saveG(); renderScore(); renderDock(); });
    m.querySelector('[data-k="undo"]').addEventListener('click', () => { const s = score(); const e = s.log.pop(); LS.set(SK(), s); if (e) toast(`Se quitó: ${e.name} ${money(e.pesos)}`); renderScore(); renderDock(); });
    m.querySelector('[data-k="copy"]').addEventListener('click', () => {
      const T = totals(); const txt = `InValue · ${MOD} · ${G.current}\n` + Object.entries(T.rows).sort((a, b) => b[1].pesos - a[1].pesos).map(([n, r]) => `${n}: ${r.n} participaciones, ${money(r.pesos)}${r.pts ? `, ${r.pts} pts` : ''}`).join('\n') + `\nTotal: ${money(T.pesos)}`;
      const done = () => toast('Resumen copiado');
      try { navigator.clipboard.writeText(txt).then(done, () => fallback(txt)); } catch (er) { fallback(txt); }
    });
    const rs = m.querySelector('[data-k="reset"]');
    rs.addEventListener('click', () => {
      if (!rs._armed) { rs._armed = true; rs.querySelector('span').textContent = '¿Seguro? Toca otra vez'; rs.classList.add('dyn-confirm'); setTimeout(() => { rs._armed = false; rs.querySelector('span').textContent = 'Reiniciar'; rs.classList.remove('dyn-confirm'); }, 3000); return; }
      LS.set(SK(), { log: [] }); renderScore(); renderDock(); toast('Marcador en ceros');
    });
    renderScore();
  }
  function fallback(txt) {
    const m = openModal(`<h2>${dicon('copy', 46)}Resumen</h2><div class="dyn-edit" style="display:flex;position:absolute;inset:130px 52px 44px"><textarea readonly>${esc(txt)}</textarea><p>Selecciona el texto y cópialo.</p></div>`);
    const ta = m.querySelector('textarea'); ta.focus(); ta.select();
  }


  // ---------- Cuadrito de participaciones (desde el M2): desplegable, movible y para anotar extras ----------
  const DK = 'invalue.dyn.dock';
  let dk = null;
  function courseTotals() {
    // acumulado del curso en este navegador: suma los marcadores de todos los módulos para el grupo actual
    let n = 0, pesos = 0, pts = 0, mods = 0;
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (!key || !key.startsWith('invalue.dyn.marcador.') || !key.endsWith('.' + G.current)) continue;
        const lg = (JSON.parse(localStorage.getItem(key)) || {}).log || []; if (!lg.length) continue;
        mods++; for (const e of lg) { n++; pesos += e.pesos || 0; pts += e.pts || 0; }
      }
    } catch (e) { /* sin almacenamiento */ }
    return { n, pesos, pts, mods };
  }
  function renderDock(flashName) {
    if (!dk) return;
    const T = totals(), log = score().log, budget = +o.budget || 0;
    dk.querySelector('.dk-sum').innerHTML = `<b>${log.length}</b><span>part.</span><b>${T.pts}</b><span>pts</span><b>${money(T.pesos)}</b>`;
    const rows = Object.entries(T.rows).sort((a, b) => (b[1].pts - a[1].pts) || (b[1].pesos - a[1].pesos) || (b[1].n - a[1].n));
    dk.querySelector('.dk-list').innerHTML = rows.length ? rows.map(([n, r], i) => `<li class="${n === flashName ? 'flash' : ''}"><i>${i + 1}</i><b>${esc(n)}</b><em>${r.n} part. · ${r.pts} pts · ${money(r.pesos)}</em><button data-plus="${esc(n)}" title="Otra participación para ${esc(n)}">+</button></li>`).join('') : '<li class="dk-empty">Aún no hay participaciones. Anota la primera abajo o con la ruleta (R).</li>';
    const bar = dk.querySelector('.dk-bar');
    bar.style.display = budget ? '' : 'none';
    if (budget) { bar.firstElementChild.style.width = Math.min(100, (T.pesos / budget) * 100) + '%'; bar.classList.toggle('over', T.pesos > budget); bar.title = `${money(T.pesos)} de ${money(budget)}`; }
    dk.querySelector('.dk-bud').textContent = budget ? `${money(T.pesos)} de ${money(budget)} de la clase` : '';
    const C = courseTotals();
    dk.querySelector('.dk-course').innerHTML = C.mods > 1 ? `Acumulado del curso (en este navegador): <b>${C.n} part. · ${C.pts} pts · ${money(C.pesos)}</b>` : '';
    dk.querySelector('#dk-names').innerHTML = names().map((n) => `<option value="${esc(n)}">`).join('');
    if (flashName) { dk.classList.remove('bump'); void dk.offsetWidth; dk.classList.add('bump'); }
  }
  function placeDock(x, y) {
    const W = stage.offsetWidth || 1920, H = stage.offsetHeight || 1080;
    x = Math.max(8, Math.min(W - dk.offsetWidth - 8, x)); y = Math.max(8, Math.min(H - dk.offsetHeight - 8, y));
    dk.style.left = x + 'px'; dk.style.top = y + 'px';
  }
  function makeDock() {
    if (dk) return dk;
    const saved = LS.get(DK, {});
    dk = document.createElement('div'); dk.className = 'dyn-dock' + (saved.open ? ' open' : '');
    const v0 = +(o.value || 15);
    dk.innerHTML = `<div class="dk-h" title="Arrastra para moverlo">${dicon('trophy', 26)}<span class="dk-t">Participaciones</span><span class="dk-sum"></span><button class="dk-tg" data-k="toggle" title="Abrir o cerrar" aria-label="Abrir o cerrar el cuadro de participaciones">${dicon('chev', 24)}</button></div>
      <div class="dk-body">
        <div class="dk-bar"><i></i></div><div class="dk-bud"></div>
        <ul class="dk-list"></ul>
        <form class="dk-new" autocomplete="off">
          <div class="dk-lbl">Nueva participación</div>
          <input class="dk-name" list="dk-names" placeholder="Nombre del alumno" aria-label="Nombre del alumno"><datalist id="dk-names"></datalist>
          <div class="dk-row"><div class="dk-seg">${[10, 15, 20].map((v) => `<button type="button" data-v="${v}" class="${v === v0 ? 'on' : ''}">${money(v)}</button>`).join('')}</div>
            <label class="dk-pts"><input type="number" min="0" max="20" value="${v0 === 15 ? 2 : 1}" aria-label="Puntos"> pts</label></div>
          <input class="dk-why" placeholder="Motivo (opcional): participación extra" aria-label="Motivo">
          <div class="dk-row"><button type="submit" class="dyn-b gold small">${dicon('check', 22)}<span>Anotar</span></button><button type="button" class="dyn-b ghost small" data-k="undo">${dicon('undo', 20)}<span>Deshacer</span></button><button type="button" class="dyn-b ghost small" data-k="board">${dicon('trophy', 20)}<span>Marcador</span></button></div>
        </form>
        <div class="dk-course"></div>
      </div>`;
    root.appendChild(dk);
    let val = v0;
    const ptsIn = dk.querySelector('.dk-pts input');
    dk.querySelector('.dk-seg').addEventListener('click', (e) => { const b = e.target.closest('[data-v]'); if (!b) return; val = +b.dataset.v; dk.querySelectorAll('.dk-seg button').forEach((x) => x.classList.toggle('on', x === b)); ptsIn.value = val === 15 ? 2 : val === 20 ? 3 : 1; });
    dk.querySelector('.dk-new').addEventListener('submit', (e) => {
      e.preventDefault();
      const inp = dk.querySelector('.dk-name'), name = inp.value.trim();
      if (!name) { inp.focus(); inp.classList.add('err'); setTimeout(() => inp.classList.remove('err'), 700); return; }
      if (!names().includes(name)) { G.groups[G.current] = [...names(), name]; saveG(); }
      award(name, val, +ptsIn.value || 0, dk.querySelector('.dk-why').value.trim() || 'Participación extra');
      inp.value = ''; dk.querySelector('.dk-why').value = ''; inp.blur();
    });
    dk.querySelector('.dk-list').addEventListener('click', (e) => { const b = e.target.closest('[data-plus]'); if (b) award(b.dataset.plus, val, +ptsIn.value || 0, 'Participación'); });
    dk.querySelector('[data-k="undo"]').addEventListener('click', () => { const s = score(); const e = s.log.pop(); LS.set(SK(), s); if (e) toast(`Se quitó: ${e.name} ${money(e.pesos)}`); if (score.panel) renderScore(); renderDock(); });
    dk.querySelector('[data-k="board"]').addEventListener('click', () => marcador());
    const toggle = () => { dk.classList.toggle('open'); const r = LS.get(DK, {}); r.open = dk.classList.contains('open'); LS.set(DK, r); requestAnimationFrame(() => placeDock(dk.offsetLeft, dk.offsetTop)); };
    dk.querySelector('[data-k="toggle"]').addEventListener('click', toggle);
    // arrastrar por la barra (coordenadas del escenario); un toque sin arrastrar abre o cierra
    const bar = dk.querySelector('.dk-h');
    bar.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button')) return;
      e.preventDefault(); e.stopPropagation();
      const r = stage.getBoundingClientRect(), k = r.width / (stage.offsetWidth || 1920) || 1;
      const er = dk.getBoundingClientRect(), ox = (e.clientX - er.left) / k, oy = (e.clientY - er.top) / k;
      let moved = false; const x0 = e.clientX, y0 = e.clientY;
      bar.setPointerCapture(e.pointerId);
      const mv = (ev) => { if (!moved && Math.hypot(ev.clientX - x0, ev.clientY - y0) > 6) { moved = true; dk.classList.add('dragging'); } if (moved) placeDock((ev.clientX - r.left) / k - ox, (ev.clientY - r.top) / k - oy); };
      const up = () => { dk.classList.remove('dragging'); bar.removeEventListener('pointermove', mv); bar.removeEventListener('pointerup', up); bar.removeEventListener('pointercancel', up); if (moved) { const s2 = LS.get(DK, {}); s2.x = dk.offsetLeft; s2.y = dk.offsetTop; LS.set(DK, s2); } else toggle(); };
      bar.addEventListener('pointermove', mv); bar.addEventListener('pointerup', up); bar.addEventListener('pointercancel', up);
    });
    renderDock();
    requestAnimationFrame(() => placeDock(saved.x ?? ((stage.offsetWidth || 1920) - dk.offsetWidth - 20), saved.y ?? 176));
    return dk;
  }

  // ---------- Temporizador ----------
  let tm = null;
  function timer(min) {
    if (!tm) {
      const el = document.createElement('div'); el.className = 'dyn-timer';
      el.innerHTML = `<div class="tt"><span>${dicon('timer', 22)} Temporizador</span><div><button data-k="mini" title="Minimizar">${dicon('min', 22)}</button><button data-k="close" title="Cerrar">${dicon('x', 22)}</button></div></div>
        <div class="dyn-clock">00:00</div>
        <div class="dyn-presets">${[1, 2, 5, 7, 10, 15, 20].map((v) => `<button data-v="${v}">${v}′</button>`).join('')}</div>
        <div class="dyn-tbtns"><button class="dyn-b green" data-k="go">${dicon('play', 26)}<span>Iniciar</span></button><button class="dyn-b ghost" data-k="rst">${dicon('reset', 26)}</button></div>`;
      root.appendChild(el);
      tm = { el, total: 0, left: 0, run: false, end: 0, iv: 0 };
      const q = (k) => el.querySelector(`[data-k="${k}"]`);
      const show = () => {
        const s = Math.max(0, Math.ceil(tm.left / 1000)); el.querySelector('.dyn-clock').textContent = `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
        el.classList.toggle('warn', tm.run && s <= 10 && s > 0);
        q('go').innerHTML = tm.run ? `${dicon('pause', 26)}<span>Pausa</span>` : `${dicon('play', 26)}<span>${tm.left > 0 && tm.left < tm.total ? 'Seguir' : 'Iniciar'}</span>`;
        el.querySelectorAll('.dyn-presets button').forEach((b) => b.classList.toggle('on', +b.dataset.v * 60000 === tm.total));
      };
      tm.show = show;
      tm.set = (m) => { tm.total = tm.left = m * 60000; tm.run = false; el.classList.remove('done'); show(); };
      const tick = () => {
        if (!tm.run) return;
        tm.left = tm.end - performance.now();
        if (tm.left <= 0) { tm.left = 0; tm.run = false; el.classList.add('done'); el.classList.remove('mini'); sfx('alarm'); setTimeout(() => sfx('chime'), 350); toast('¡Tiempo!'); }
        show();
      };
      tm.iv = setInterval(tick, 200);
      q('go').addEventListener('click', () => { if (tm.run) { tm.run = false; } else { if (tm.left <= 0) tm.left = tm.total || 300000; if (!tm.total) tm.total = tm.left; tm.end = performance.now() + tm.left; tm.run = true; el.classList.remove('done'); sfx('pop'); } show(); });
      q('rst').addEventListener('click', () => { tm.run = false; tm.left = tm.total; el.classList.remove('done'); show(); });
      q('mini').addEventListener('click', () => el.classList.toggle('mini'));
      // arrastrar por la barra superior (coordenadas del escenario de 1920 × 1080)
      const bar = el.querySelector('.tt');
      bar.addEventListener('pointerdown', (e) => {
        if (e.target.closest('button')) return;
        e.preventDefault(); e.stopPropagation();
        const r = stage.getBoundingClientRect(), k = r.width / (stage.offsetWidth || 1920) || 1;
        const er = el.getBoundingClientRect(), ox = (e.clientX - er.left) / k, oy = (e.clientY - er.top) / k;
        el.classList.add('dragging'); bar.setPointerCapture(e.pointerId);
        const mv = (ev) => { const x = (ev.clientX - r.left) / k - ox, y = (ev.clientY - r.top) / k - oy; el.style.left = Math.max(0, Math.min((stage.offsetWidth || 1920) - el.offsetWidth, x)) + 'px'; el.style.top = Math.max(0, Math.min((stage.offsetHeight || 1080) - el.offsetHeight, y)) + 'px'; el.style.right = 'auto'; };
        const up = () => { el.classList.remove('dragging'); bar.removeEventListener('pointermove', mv); bar.removeEventListener('pointerup', up); bar.removeEventListener('pointercancel', up); };
        bar.addEventListener('pointermove', mv); bar.addEventListener('pointerup', up); bar.addEventListener('pointercancel', up);
      });
      q('close').addEventListener('click', () => { tm.run = false; el.classList.remove('on'); });
      el.querySelector('.dyn-presets').addEventListener('click', (e) => { const b = e.target.closest('[data-v]'); if (b) tm.set(+b.dataset.v); });
      el.querySelector('.dyn-clock').addEventListener('click', () => el.classList.remove('mini'));
      tm.set(5);
    }
    if (min) { tm.set(+min); tm.el.classList.add('on'); tm.el.classList.remove('mini'); return; }
    tm.el.classList.toggle('on');
  }

  // ---------- Clics en botones de escena ----------
  stage.addEventListener('click', (e) => {
    const b = e.target.closest('[data-dyn]'); if (!b || !stage.contains(b)) return;
    e.stopPropagation();
    const d = b.dataset;
    if (d.dyn === 'ruleta') ruleta({ title: d.title, value: d.value, points: d.points, reason: d.reason, n: d.n, keep: d.keep === '1' });
    else if (d.dyn === 'casos') ruleta({ mode: 'casos', set: d.set, title: d.title, keep: d.keep === '1' });
    else if (d.dyn === 'timer') timer(d.min || 5);
    else if (d.dyn === 'award') awardPicker({ value: d.value, points: d.points, reason: d.reason });
    else if (d.dyn === 'marcador') marcador();
    else if (d.dyn === 'reveal') { const qn = b.closest('.dyn-q'); if (qn) { qn.classList.toggle('on'); b.querySelector('span').textContent = qn.classList.contains('on') ? 'Ocultar respuesta' : 'Ver respuesta'; sfx('pop'); } }
  }, true);

  if (o.dock) makeDock();

  // ---------- API ----------
  const api = {
    root, award, ruleta, marcador, timer, toast,
    dock: () => makeDock(),
    register(name, title, items) { SETS[name] = { title, items }; },
    isOpen: () => !!modal,
    // Devuelve true si la tecla la usa el kit (el motor no debe navegar).
    key(e) {
      const tg = e.target;
      // Escribiendo en un campo: las teclas R/M/T no abren nada (dentro del kit se atienden aquí; fuera, las atiende la presentación)
      if (tg && tg.closest && (tg.isContentEditable || /^(TEXTAREA|INPUT|SELECT)$/.test(tg.tagName))) { if (!tg.closest('#dyn')) return false; if (e.key === 'Escape') tg.blur(); return true; }
      if (modal) {
        if (e.key === 'Escape') closeModal();
        else if ((e.key === ' ' || e.key === 'Enter') && modal.el._spin) { e.preventDefault(); modal.el._spin(); }
        return true;
      }
      const k = e.key;
      if (e.metaKey || e.ctrlKey || e.altKey) return false;
      if (k === 'r' || k === 'R') { ruleta({ value: o.value ?? 15, reason: 'Participación' }); return true; }
      if (k === 'm' || k === 'M') { marcador(); return true; }
      if (k === 't' || k === 'T') { timer(); return true; }
      return false;
    },
    // Al cambiar de lámina: las respuestas vuelven a ocultarse.
    onSlide() { document.querySelectorAll('.dyn-q.on').forEach((qn) => { qn.classList.remove('on'); const s = qn.querySelector('[data-dyn="reveal"] span'); if (s) s.textContent = 'Ver respuesta'; }); },
    helpHTML: '<dt>R</dt><dd>Ruleta de alumnos (Espacio gira)</dd><dt>M</dt><dd>Marcador de participaciones</dd><dt>T</dt><dd>Temporizador</dd>',
  };
  return api;
}
