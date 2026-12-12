// VALU habla: al darle clic a VALU (y sólo entonces) aparece un globo con un dato curioso, una pista o un poco de
// plática de la escena. Si le dan muchos clics seguidos se ríe (cosquillas) o se marea; si se quedó dormido, despierta.
// Sin dependencias: se empaqueta dentro de cada HTML y funciona sin red. El globo no avanza la presentación (data-hot).
//
// tips: { [idDeEscena]: [[tipo, texto], ...], _: [[tipo, texto], ...] (generales del módulo) }
// tipos: dato · pista · platica · reto · sabias

const KINDS = {
  dato: { label: 'Dato curioso', c: '#FFD27A', i: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1.1 2h5c.1-.8.5-1.5 1.1-2A6 6 0 0 0 12 3z"/>' },
  pista: { label: 'Pista', c: '#7EE0C3', i: '<circle cx="11" cy="11" r="6.5"/><path d="M20.5 20.5l-4.6-4.6"/>' },
  platica: { label: 'VALU dice', c: '#9CD6FF', i: '<path d="M4 5h16v11H9l-5 4z"/>' },
  reto: { label: 'Reto rápido', c: '#FF9FB6', i: '<path d="M9.2 9a3 3 0 1 1 4.2 2.8c-.9.4-1.4 1.1-1.4 2.1V15M12 18.6v.1"/><circle cx="12" cy="12" r="9.5"/>' },
  sabias: { label: '¿Sabías que…?', c: '#C9B8FF', i: '<path d="M12 3l2.5 5.6 6 .6-4.5 4 1.3 6-5.3-3.1-5.3 3.1 1.3-6-4.5-4 6-.6z"/>' },
};

// Personalidad de VALU (valen en cualquier escena)
const GENERAL = [
  ['platica', '¡Hola! Soy VALU. Mi forma es redonda porque el interés compuesto también hace bolita… y crece. 😄'],
  ['platica', 'Mi cara es el logo de InValue: la barrita es mi ceja y el aro es mi ojo. Sí, parpadeo con todo el logo.'],
  ['dato', 'La regla del 72: divide 72 entre la tasa anual y sabrás en cuántos años se duplica tu dinero. Al 8 % ≈ 9 años.'],
  ['platica', 'Invertir no es adivinar el futuro: es tener un plan, ser constante y no espantarse con cada noticia.'],
  ['pista', 'Si algo promete ganancias muy altas, rápidas y «seguras»… es momento de desconfiar, no de emocionarse.'],
  ['dato', 'Diversificar es no poner todos los huevos en la misma canasta. A mí no me gustan los huevos, pero la idea es buena.'],
  ['platica', 'Mi consejo favorito: aprende primero, invierte después. El conocimiento también da intereses.'],
  ['sabias', 'Los mercados suben y bajan todos los días; lo que importa para el inversionista de largo plazo es la tendencia de años.'],
  ['platica', '¿Preguntas? ¡Háganlas! No existen preguntas tontas, sólo dinero que nadie quiso preguntar a dónde se iba.'],
  ['reto', 'Si inviertes $1,000 al 10 % anual con interés compuesto, ¿cuánto tienes en 2 años? (Respuesta: $1,210.)'],
];
const TICKLE = ['¡Jajaja! ¡Me haces cosquillas! 🤭', '¡Ya, ya! Soy de peluche por dentro… o eso dicen.', '¡Oye! Un clic a la vez, que no soy botón de elevador.', 'Jiji… está bien, está bien, sigo poniendo atención.'];
const DIZZY = ['Todo me da vueltas… 😵‍💫 ¿quién movió la bolsa?', 'Uy… creo que vi una vela verde y una roja al mismo tiempo.', 'Mareado como acción en día de noticias. Dame un segundo…'];
const WAKE = ['¡Ay! ¡Me quedé dormido! ¿Ya llegamos a la parte de las ganancias? 😅', '¡Estoy despierto! Sólo estaba… meditando sobre el largo plazo.', 'Zzz… ¿eh? ¡Ah! Sí, sí, el interés compuesto, claro.'];

const CSS = `
#vtalk { position:absolute; inset:0; z-index:13; pointer-events:none; }
.vt { position:absolute; width:520px; padding:22px 28px 18px; border-radius:30px; pointer-events:auto; cursor:pointer;
  color:#0B2236; background:linear-gradient(160deg, rgba(255,255,255,.97), rgba(238,247,255,.95));
  box-shadow: 0 28px 60px -24px rgba(4,20,40,.55), 0 0 0 1px rgba(255,255,255,.7) inset, 0 0 0 1px rgba(11,34,54,.08);
  font: 600 28px/1.32 var(--f-sans, 'Open Sans', system-ui, sans-serif); opacity:0; transform: scale(.86);
  transition: opacity .28s cubic-bezier(.23,1,.32,1), transform .45s cubic-bezier(.34,1.56,.64,1); }
.vt.on { opacity:1; transform:none; }
.vt::after { content:''; position:absolute; width:28px; height:28px; background:#f3f9ff; transform:rotate(45deg); border-radius:5px;
  box-shadow: 3px 3px 0 0 rgba(11,34,54,.05); }
.vt.tail-r::after { right:-11px; top:var(--ty, 50%); margin-top:-14px; }
.vt.tail-l::after { left:-11px; top:var(--ty, 50%); margin-top:-14px; }
.vt.tail-b::after { bottom:-11px; left:var(--tx, 50%); margin-left:-14px; }
.vt-k { display:inline-flex; align-items:center; gap:10px; padding:7px 16px 7px 10px; margin-bottom:12px; border-radius:99px;
  font: 700 21px/1 var(--f-display, Comfortaa, sans-serif); letter-spacing:.02em; color:#0B2236; background:var(--vc, #FFD27A); }
.vt-k svg { width:24px; height:24px; fill:none; stroke:currentColor; stroke-width:2; stroke-linecap:round; stroke-linejoin:round; }
.vt p { margin:0; }
.vt-f { display:flex; justify-content:space-between; align-items:center; margin-top:14px; font: 600 18px/1 var(--f-sans, sans-serif); color:rgba(11,34,54,.5); }
.vt-f b { font-weight:700; color:rgba(11,34,54,.6); }
[data-theme="dark"] .vt { color:#EEF6FC; background:linear-gradient(160deg, rgba(18,44,70,.96), rgba(8,24,40,.95));
  box-shadow: 0 28px 60px -20px rgba(0,0,0,.7), 0 0 0 1px rgba(255,255,255,.12) inset; }
[data-theme="dark"] .vt::after { background:#10283f; box-shadow:none; }
[data-theme="dark"] .vt-f, [data-theme="dark"] .vt-f b { color:rgba(238,246,252,.55); }
#say.vt-hush { opacity:0 !important; transition: opacity .2s; }
@media (prefers-reduced-motion: reduce) { .vt { transition: opacity .2s; transform:none; } }
`;

export function createValuTalk(o = {}) {
  const stage = o.stage || document.body, valu = o.valu, sfx = o.sfx || (() => {}), tips = o.tips || {};
  const getId = o.slideId || (() => '');
  if (!valu) return { click() {}, hide() {}, onSlide() {} };
  const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
  const layer = document.createElement('div'); layer.id = 'vtalk'; stage.appendChild(layer);
  const say = stage.querySelector('#say');
  let el = null, hideT = 0, raf = 0, cur = null;
  const seen = {}; // índice por escena
  let gIdx = Math.floor(Math.random() * GENERAL.length);
  const clicks = [];

  function pick(id) {
    const list = [...(tips[id] || [])], mod = tips._ || [];
    const i = (seen[id] = (seen[id] ?? -1) + 1);
    // primero los de la escena, luego uno del módulo, luego la personalidad de VALU; y vuelta a empezar
    const pool = [...list, ...(mod.length ? [mod[(i + id.length) % mod.length]] : []), GENERAL[(gIdx++) % GENERAL.length]];
    const item = pool[i % pool.length];
    return { kind: item[0], text: item[1], n: (i % pool.length) + 1, of: pool.length };
  }

  function place() {
    if (!el) return;
    const hd = valu.head();
    if (!hd.on) { hide(); return; }
    const w = el.offsetWidth, h = el.offsetHeight, gap = 34;
    let x, y, side;
    if (hd.x > 1240) side = 'left'; else if (hd.x < 680) side = 'right'; else side = 'top';
    if (side === 'top' && hd.y - hd.r - h - gap < 20) side = hd.x > 960 ? 'left' : 'right';
    if (side === 'left') { x = hd.x - hd.r - gap - w; y = hd.y - h / 2; }
    else if (side === 'right') { x = hd.x + hd.r + gap; y = hd.y - h / 2; }
    else { x = hd.x - w / 2; y = hd.y - hd.r - gap - h; }
    const cx = Math.max(20, Math.min(1900 - w, x)), cy = Math.max(20, Math.min(1060 - h, y));
    el.style.left = cx + 'px'; el.style.top = cy + 'px';
    el.classList.toggle('tail-r', side === 'left'); el.classList.toggle('tail-l', side === 'right'); el.classList.toggle('tail-b', side === 'top');
    if (side === 'top') el.style.setProperty('--tx', Math.max(30, Math.min(w - 30, hd.x - cx)) + 'px');
    else el.style.setProperty('--ty', Math.max(30, Math.min(h - 30, hd.y - cy)) + 'px');
    el.style.transformOrigin = side === 'left' ? '100% 50%' : side === 'right' ? '0% 50%' : '50% 100%';
  }
  function loop() { place(); raf = requestAnimationFrame(loop); }

  function show(kind, text, foot) {
    const K = KINDS[kind] || KINDS.platica;
    if (!el) {
      el = document.createElement('div'); el.className = 'vt'; el.setAttribute('data-hot', ''); el.setAttribute('role', 'status');
      el.addEventListener('click', (e) => { e.stopPropagation(); hide(); });
      layer.appendChild(el);
    }
    el.style.setProperty('--vc', K.c);
    el.innerHTML = `<div class="vt-k"><svg viewBox="0 0 24 24" aria-hidden="true">${K.i}</svg>${K.label}</div><p>${text}</p>${foot ? `<div class="vt-f">${foot}</div>` : ''}`;
    el.classList.remove('on'); void el.offsetWidth; place(); el.classList.add('on');
    if (say) say.classList.add('vt-hush');
    cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
    clearTimeout(hideT); hideT = setTimeout(hide, Math.min(16000, 6500 + text.length * 45));
    valu.talk(Math.min(4.5, 1.2 + text.length / 40));
    sfx('pop');
  }
  function hide() {
    clearTimeout(hideT); cancelAnimationFrame(raf); raf = 0;
    if (say) say.classList.remove('vt-hush');
    if (!el) return;
    const e = el; el = null; cur = null;
    e.classList.remove('on'); setTimeout(() => e.remove(), 350);
  }

  return {
    // clic en VALU
    click() {
      const now = performance.now();
      if (valu.asleep && valu.asleep()) { valu.react('hop'); valu.express('surprise', 1.4); show('platica', WAKE[Math.floor(Math.random() * WAKE.length)]); return; }
      clicks.push(now); while (clicks.length && now - clicks[0] > 4000) clicks.shift();
      const in2 = clicks.filter((t) => now - t < 2000).length;
      if (clicks.length >= 7) { clicks.length = 0; valu.react('dizzy'); sfx('boing'); show('platica', DIZZY[Math.floor(Math.random() * DIZZY.length)]); return; }
      if (in2 >= 4) { valu.react('giggle'); valu.express('happy', 1.5); sfx('boing'); show('platica', TICKLE[Math.floor(Math.random() * TICKLE.length)]); return; }
      const id = getId();
      const t = pick(id);
      cur = id;
      const r = ['hop', 'wave', 'nod', 'squish', 'spin', 'hop', 'nod', 'flip'][Math.floor(Math.random() * 8)];
      valu.react(r); valu.express(t.kind === 'reto' ? 'surprise' : 'happy', 1.4);
      sfx(r === 'flip' || r === 'spin' ? 'whoosh' : 'boing');
      show(t.kind, t.text, `<span>Dale clic a VALU para otro</span><b>${t.n}/${t.of}</b>`);
    },
    hide,
    onSlide() { hide(); },
    visible: () => !!el,
  };
}
