// Índice persistente para todas las presentaciones del curso: un botón fijo arriba a la derecha que abre un panel
// con los capítulos (izquierda) y las escenas del capítulo elegido (derecha). Clic en una escena = salto directo.
// Si el módulo tiene temas complementarios, el panel también los enciende y apaga (las escenas apagadas se saltan).
// No avanza la presentación: todo vive dentro de [data-hot].
const CSS = `
#stage > .nav-btn { inset: auto; left: 1588px; top: 66px; width: auto; height: 54px; }
#stage > .nav-pan { inset: 70px 80px 70px 80px; width: auto; height: auto; }
.nav-btn { position:absolute; left:1588px; top:66px; z-index:11; pointer-events:auto; display:flex; align-items:center; gap:10px;
  height:54px; padding:0 22px 0 16px; border-radius:27px; cursor:pointer; color:#EEF5FA; font:700 22px/1 var(--f-sans, sans-serif);
  background:linear-gradient(160deg, rgba(255,255,255,.16), rgba(255,255,255,.05)), rgba(6,22,36,.55); border:1px solid rgba(255,255,255,.22);
  box-shadow:0 18px 40px -16px rgba(0,0,0,.55), inset 0 1px 0 rgba(255,255,255,.28); backdrop-filter:blur(16px) saturate(1.5); -webkit-backdrop-filter:blur(16px) saturate(1.5);
  transition:transform .25s cubic-bezier(.34,1.56,.64,1), background .25s; }
.nav-btn:hover { transform:translateY(-2px) scale(1.03); background:linear-gradient(160deg, rgba(255,255,255,.24), rgba(255,255,255,.08)), rgba(6,22,36,.6); }
.nav-btn svg { width:26px; height:26px; }
.nav-btn .nb-n { font-size:17px; font-weight:600; opacity:.7; margin-left:2px; }
#stage[data-theme="light"] .nav-btn { color:#0A2B42; background:linear-gradient(160deg, rgba(255,255,255,.85), rgba(255,255,255,.55)); border-color:rgba(10,43,66,.14); }
.nav-pan { position:absolute; inset:70px 80px 70px 80px; z-index:14; pointer-events:auto; display:none; grid-template-columns:420px 1fr; grid-template-rows:auto 1fr; gap:0 34px;
  padding:40px 46px; border-radius:34px; color:#EEF5FA; background:rgba(3,14,23,.9); border:1px solid rgba(255,255,255,.14);
  box-shadow:0 50px 120px -30px rgba(0,0,0,.8), inset 0 1px 0 rgba(255,255,255,.12); backdrop-filter:blur(26px) saturate(1.4); -webkit-backdrop-filter:blur(26px) saturate(1.4); }
.nav-pan.on { display:grid; animation:navIn .38s cubic-bezier(.23,1,.32,1); }
@keyframes navIn { from { opacity:0; transform:translateY(18px) scale(.985); } to { opacity:1; transform:none; } }
.nav-hd { grid-column:1 / -1; display:flex; align-items:center; gap:20px; margin-bottom:26px; }
.nav-hd h2 { font:700 46px/1 var(--f-display, Comfortaa, sans-serif); margin:0; }
.nav-hd small { font:600 20px/1.2 var(--f-sans, sans-serif); color:rgba(238,245,250,.6); }
.nav-hd .nav-x { margin-left:auto; width:58px; height:58px; border-radius:50%; border:1px solid rgba(255,255,255,.2); background:rgba(255,255,255,.06); color:inherit; cursor:pointer; display:grid; place-items:center; }
.nav-hd .nav-x svg { width:26px; height:26px; }
.nav-home { display:flex; align-items:center; gap:10px; height:54px; padding:0 20px; border-radius:27px; border:1px solid rgba(255,255,255,.2); background:rgba(255,255,255,.06); color:inherit; font:700 20px/1 var(--f-sans, sans-serif); cursor:pointer; }
.nav-home svg { width:22px; height:22px; }
.nav-chs { display:flex; flex-direction:column; gap:8px; overflow:auto; min-height:0; padding-right:6px; }
.nav-ch { display:grid; grid-template-columns:44px 1fr auto; align-items:center; gap:14px; text-align:left; padding:13px 16px; border-radius:18px; border:1px solid transparent; background:none; color:inherit; cursor:pointer; font:600 22px/1.2 var(--f-sans, sans-serif); }
.nav-ch .cn { width:44px; height:44px; border-radius:14px; display:grid; place-items:center; font:700 22px/1 var(--f-display, Comfortaa, sans-serif); background:var(--cc); color:#fff; box-shadow:inset 0 1px 0 rgba(255,255,255,.3); }
.nav-ch em { font-style:normal; font-size:17px; color:rgba(238,245,250,.5); }
.nav-ch:hover { background:rgba(255,255,255,.06); }
.nav-ch.sel { background:rgba(255,255,255,.1); border-color:rgba(255,255,255,.18); }
.nav-ch.here .cn { outline:3px solid #FFD27A; outline-offset:3px; }
.nav-ch.off { opacity:.42; }
.nav-right { display:flex; flex-direction:column; min-height:0; gap:22px; }
.nav-sc { display:grid; grid-template-columns:repeat(3, 1fr); gap:12px; align-content:start; overflow:auto; min-height:0; padding-right:6px; }
.nav-s { position:relative; display:grid; grid-template-columns:52px 1fr; align-items:center; gap:12px; text-align:left; min-height:76px; padding:12px 16px; border-radius:18px; cursor:pointer;
  border:1px solid rgba(255,255,255,.1); background:rgba(255,255,255,.045); color:inherit; font:600 20px/1.22 var(--f-sans, sans-serif); transition:background .2s, transform .2s; }
.nav-s:hover { background:rgba(255,255,255,.1); transform:translateY(-2px); }
.nav-s .sn { font:700 20px/1 var(--f-display, Comfortaa, sans-serif); color:var(--cc); color:color-mix(in srgb, var(--cc) 50%, #fff); text-align:center; }
.nav-s .nav-tag { position:absolute; inset:auto; width:auto; height:auto; right:10px; top:-10px; display:flex; align-items:center; gap:6px; padding:4px 10px; border-radius:12px; font:700 14px/1 var(--f-sans, sans-serif); background:#1d3a52; color:#cfe6f7; }
.nav-s .nav-tag svg { width:15px; height:15px; }
.nav-s .nav-tag.t-sim { background:#2f2463; color:#d9ceff; } .nav-s .nav-tag.t-dom { background:#5a3a10; color:#ffd27a; } .nav-s .nav-tag.t-opt { background:#3a3a3a; color:#eee; }
.nav-s.here { border-color:#FFD27A; box-shadow:0 0 0 2px rgba(255,210,122,.35); }
.nav-s.off { border-style:dashed; }
.nav-s .nav-off { display:block; margin-top:4px; font:600 14px/1 var(--f-sans, sans-serif); color:#ffb199; }
.nav-s.off .nav-st { opacity:.55; }
.nav-tp { border-top:1px solid rgba(255,255,255,.12); padding-top:20px; }
.nav-tp h5 { margin:0 0 14px; font:700 20px/1 var(--f-sans, sans-serif); color:rgba(238,245,250,.7); display:flex; gap:14px; align-items:center; }
.nav-tp h5 button { font:600 16px/1 var(--f-sans, sans-serif); padding:8px 14px; border-radius:14px; border:1px solid rgba(255,255,255,.2); background:none; color:inherit; cursor:pointer; }
.nav-tps { display:flex; flex-wrap:wrap; gap:10px; }
.nav-t { display:flex; align-items:center; gap:10px; padding:10px 16px 10px 10px; border-radius:24px; border:1px solid rgba(255,255,255,.16); background:rgba(255,255,255,.05); color:inherit; cursor:pointer; font:600 18px/1 var(--f-sans, sans-serif); }
.nav-t i { width:40px; height:24px; border-radius:12px; background:rgba(255,255,255,.18); position:relative; transition:background .2s; flex:none; }
.nav-t i::after { content:''; position:absolute; left:3px; top:3px; width:18px; height:18px; border-radius:50%; background:#fff; transition:transform .25s cubic-bezier(.34,1.56,.64,1); }
.nav-t.on { border-color:rgba(95,211,154,.5); background:rgba(46,158,122,.16); }
.nav-t.on i { background:#2E9E7A; } .nav-t.on i::after { transform:translateX(16px); }
`;

export function createNavegador(o) {
  // o: { stage, icon(name,size,stroke), chapters:[{name,color}], slides:[{id,title,ch,opt}], firstStop(i), current() → índice de escena,
  //      go(stopIdx), sfx?, topics?: { list, isOn, toggle, setMany, on, slideOn }, tag?(S) → { cls, ic, label }, chNames? }
  if (!document.getElementById('nav-css')) { const st = document.createElement('style'); st.id = 'nav-css'; st.textContent = CSS; document.head.appendChild(st); }
  const I = o.icon || (() => '');
  const T = o.topics;
  const on = (i) => (T ? T.slideOn(i) : true);
  const btn = document.createElement('button');
  btn.className = 'nav-btn'; btn.setAttribute('data-hot', ''); btn.setAttribute('aria-label', 'Índice de escenas');
  btn.innerHTML = `${I('grid', 26, 2)}<span>Índice</span><span class="nb-n"></span>`;
  const pan = document.createElement('div');
  pan.className = 'nav-pan'; pan.setAttribute('data-hot', ''); pan.setAttribute('role', 'dialog'); pan.setAttribute('aria-label', 'Índice');
  o.stage.appendChild(btn); o.stage.appendChild(pan);
  let sel = 0;
  const chs = o.chapters.map((c, k) => ({ ...c, k, list: o.slides.map((S, i) => [S, i]).filter(([S]) => S.ch === k) })).filter((c) => c.list.length);
  function render() {
    const cur = o.current(), curCh = (o.slides[cur] || {}).ch;
    const C = chs.find((c) => c.k === sel) || chs[0];
    const head = `<div class="nav-hd"><h2>Índice</h2><small>Escena ${cur + 1} de ${o.slides.length} · clic en cualquier escena para ir directo</small>
      <button class="nav-home" data-nav-go="0">${I('home', 22, 2)}<span>Ir al inicio</span></button><button class="nav-x" data-nav-x aria-label="Cerrar">${I('x', 26, 2)}</button></div>`;
    const left = `<div class="nav-chs">${chs.map((c) => { const n = c.list.filter(([, i]) => on(i)).length; return `<button class="nav-ch ${c.k === sel ? 'sel' : ''} ${c.k === curCh ? 'here' : ''} ${n ? '' : 'off'}" data-nav-ch="${c.k}" style="--cc:${c.color}"><span class="cn">${c.k}</span><span>${c.name}</span><em>${n}</em></button>`; }).join('')}</div>`;
    const cards = C.list.map(([S, i]) => {
      const tg = o.tag ? o.tag(S) : null;
      return `<button class="nav-s ${i === cur ? 'here' : ''} ${on(i) ? '' : 'off'}" data-nav-s="${i}" style="--cc:${C.color}"><span class="sn">${i + 1}</span><span class="nav-st">${S.title.replace(/^Capítulo \d+ · /, '')}${on(i) ? '' : '<small class="nav-off">Apagado · clic para encenderlo</small>'}</span>${tg ? `<span class="nav-tag t-${tg.cls || 'x'}">${tg.ic ? I(tg.ic, 15, 2.2) : ''}${tg.label}</span>` : ''}</button>`;
    }).join('');
    const tps = T ? `<div class="nav-tp"><h5>Temas complementarios <button data-nav-all="1">Todos</button><button data-nav-all="0">Ninguno</button></h5><div class="nav-tps">${T.list.map((x) => `<button class="nav-t ${T.isOn(x.k) ? 'on' : ''}" data-nav-t="${x.k}"><i></i>${x.ic ? I(x.ic, 20, 2) : ''}<span>${x.name}</span></button>`).join('')}</div></div>` : '';
    pan.innerHTML = head + left + `<div class="nav-right"><div class="nav-sc">${cards}</div>${tps}</div>`;
    btn.querySelector('.nb-n').textContent = `${cur + 1}/${o.slides.length}`;
  }
  function open() { sel = (o.slides[o.current()] || {}).ch ?? 0; if (!chs.some((c) => c.k === sel)) sel = chs[0].k; render(); pan.classList.add('on'); if (o.sfx) o.sfx('tick'); }
  function close() { pan.classList.remove('on'); }
  const api = { open, close, toggle: () => (pan.classList.contains('on') ? close() : open()), get isOpen() { return pan.classList.contains('on'); }, refresh: () => { btn.querySelector('.nb-n').textContent = `${o.current() + 1}/${o.slides.length}`; if (pan.classList.contains('on')) render(); } };
  btn.addEventListener('click', (e) => { e.stopPropagation(); api.toggle(); });
  pan.addEventListener('click', (e) => {
    e.stopPropagation();
    const x = e.target.closest('[data-nav-x]'); if (x) { close(); return; }
    const c = e.target.closest('[data-nav-ch]'); if (c) { sel = +c.dataset.navCh; render(); if (o.sfx) o.sfx('tick'); return; }
    const s = e.target.closest('[data-nav-s]');
    if (s) {
      const i = +s.dataset.navS, S = o.slides[i];
      if (T && S.opt && !T.isOn(S.opt)) T.toggle(S.opt);
      close(); o.go(o.firstStop(i)); return;
    }
    const g = e.target.closest('[data-nav-go]'); if (g) { close(); o.go(0); return; }
    const t = e.target.closest('[data-nav-t]'); if (t && T) { T.toggle(t.dataset.navT); render(); return; }
    const a = e.target.closest('[data-nav-all]'); if (a && T) { T.setMany(T.list.filter((x) => !/^dom_/.test(x.k)).map((x) => x.k), a.dataset.navAll === '1'); render(); }
  });
  ['pointerdown', 'pointerup'].forEach((ev) => { btn.addEventListener(ev, (e) => e.stopPropagation()); pan.addEventListener(ev, (e) => e.stopPropagation()); });
  if (T && T.on) T.on(() => api.refresh());
  render();
  return api;
}
