// Set «desk»: escritorio del investigador. Dos monitores con portales de noticias (solo el nombre en texto, sin logotipos),
// periódicos, taza, lupa y un círculo rojo dibujado a mano alrededor del portal que más usaremos.
import { THREE, makeSet, canvasTex, roundRectPath, roundedBox, std, phys, prng, clamp, back, smooth, addLabel } from './kit.js';
import { magnifier } from './valuModel.js';

const F = (w, s) => `${w} ${s}px "Open Sans"`;
const NAMES = ['Yahoo Finance', 'Investing.com'];
// Colores característicos de cada portal (solo colores y nombre en texto; sin logotipos).
// Yahoo Finance: morado (#6001D2 / #7D2EFF). Investing.com: negro con amarillo ámbar (#F7B500).
const THEME = [
  { bar: '#6001D2', bar2: '#7D2EFF', name: '#ffffff', tab: 'rgba(255,255,255,.78)', strip: '#F1E9FF', stripTx: '#3b0a86', line: '#7D2EFF', card: '#F5F0FF', cardTx: '#5b3a91', head: '#1d0a3d', pill: '#7D2EFF', pillTx: '#fff', body: '#ffffff', dim: '#ddd0f5' },
  { bar: '#111111', bar2: '#F7B500', name: '#ffffff', tab: 'rgba(255,255,255,.72)', strip: '#1e1e1e', stripTx: '#f2f2f2', line: '#E0A200', card: '#f6f6f6', cardTx: '#5f5f5f', head: '#111111', pill: '#F7B500', pillTx: '#111', body: '#ffffff', dim: '#dedede' },
];
function screenTex(i) {
  const T = THEME[i];
  return canvasTex(768, 456, (c, w, h, k) => {
    k = k ?? 0;
    c.fillStyle = '#0b1220'; c.fillRect(0, 0, w, h);
    if (!k) { const g = c.createLinearGradient(0, 0, w, h); g.addColorStop(0, 'rgba(255,255,255,.10)'); g.addColorStop(0.5, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); return; }
    c.fillStyle = T.body; c.fillRect(0, 0, w, h);
    // barra superior con el color de la marca
    if (i === 0) { const g = c.createLinearGradient(0, 0, w, 0); g.addColorStop(0, T.bar); g.addColorStop(1, T.bar2); c.fillStyle = g; } else c.fillStyle = T.bar;
    c.fillRect(0, 0, w, 70);
    if (i === 1) { c.fillStyle = T.bar2; c.fillRect(0, 66, w, 4); }
    c.fillStyle = T.name; c.font = F(800, 34); c.fillText(NAMES[i], 26, 47);
    c.fillStyle = T.tab; c.font = F(600, 18); ['Noticias', 'Mercados', 'Datos'].forEach((t, j) => c.fillText(t, w - 300 + j * 96, 44));
    c.fillStyle = T.pill; roundRectPath(c, w - 300 - 8, 52, 92, 6, 3); c.fill();
    // cinta de cotizaciones
    c.fillStyle = T.strip; c.fillRect(0, 70, w, 40); c.font = F(700, 17);
    [['IPC', '+0.8%'], ['S&P 500', '+0.4%'], ['USD/MXN', '−0.2%'], ['Oro', '+1.1%']].forEach(([a, b], j) => { c.fillStyle = T.stripTx; c.fillText(a, 22 + j * 190, 96); c.fillStyle = b[0] === '+' ? (i ? '#3fd07a' : '#1f8a52') : (i ? '#ff6b5e' : '#c0392b'); c.fillText(b, 22 + j * 190 + c.measureText(a).width + 10, 96); });
    // titulares
    c.fillStyle = T.head; c.font = F(800, 26); c.fillText(i ? 'Lo que mueve hoy al mercado' : 'Resultados trimestrales: lo que debes saber', 26, 156);
    c.fillStyle = T.dim; for (let r = 0; r < 4; r++) { roundRectPath(c, 26, 180 + r * 30, 420 - (r % 2) * 90, 14, 7); c.fill(); }
    // mini gráfica
    c.strokeStyle = '#e6e6ee'; c.lineWidth = 2; roundRectPath(c, 480, 140, 262, 150, 14); c.stroke();
    c.strokeStyle = T.line; c.lineWidth = 5; c.beginPath(); const r = prng(3 + i); let y = 250;
    for (let x = 0; x <= 230; x += 10) { y = Math.max(160, Math.min(280, y - 4 + (r() - 0.5) * 26)); x ? c.lineTo(496 + x, y) : c.moveTo(496, y); } c.stroke();
    // tarjetas de datos
    for (let j = 0; j < 3; j++) { c.fillStyle = T.card; roundRectPath(c, 26 + j * 245, 320, 225, 110, 16); c.fill(); c.fillStyle = T.cardTx; c.font = F(700, 17); c.fillText(['Precio', 'Indicador', 'Empresa'][j], 44 + j * 245, 352); c.fillStyle = T.head; c.font = F(800, 30); c.fillText(['$100.05', '4.1 %', 'Datos'][j], 44 + j * 245, 396); }
    // botón de acento
    c.fillStyle = T.pill; roundRectPath(c, 608, 300, 134, 34, 17); c.fill(); c.fillStyle = T.pillTx; c.font = F(800, 16); c.fillText('Ver más', 642, 323);
  }, { key: 0 });
}
function monitor(i) {
  const g = new THREE.Group();
  const body = new THREE.Mesh(roundedBox(3.5, 2.15, 0.14, 0.08), phys('#1c232c', { roughness: 0.35, clearcoat: 0.6 })); body.position.y = 1.4; g.add(body);
  const tex = screenTex(i);
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(3.3, 1.96), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })); scr.position.set(0, 1.4, 0.1); g.add(scr);
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 0.5, 12), std('#9aa3ad', { metalness: 0.8, roughness: 0.3 })); neck.position.y = 0.25; g.add(neck);
  const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.6, 0.06, 32), std('#9aa3ad', { metalness: 0.8, roughness: 0.3 })); foot.position.y = 0.03; g.add(foot);
  const glow = new THREE.PointLight('#cfe6ff', 0, 5, 2); glow.position.set(0, 1.4, 1.2); g.add(glow);
  g.userData = { tex, glow, shown: -1 };
  return g;
}
function newspaper(title, rot) {
  const t = canvasTex(320, 420, (c, w, h) => { c.fillStyle = '#f4f1ea'; c.fillRect(0, 0, w, h); c.fillStyle = '#1b1b1b'; c.font = '700 40px Georgia, serif'; c.fillText(title, 18, 52); c.fillRect(18, 66, w - 36, 3); c.font = F(800, 22); c.fillText('Mercados al día', 18, 104); c.fillStyle = '#9a9a9a'; for (let r = 0; r < 10; r++) c.fillRect(18 + (r % 2) * 150, 124 + Math.floor(r / 2) * 56, 130, 40); });
  const m = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.03, 1.85), [std('#e6e1d6'), std('#e6e1d6'), new THREE.MeshStandardMaterial({ map: t, roughness: 0.9 }), std('#e6e1d6'), std('#e6e1d6'), std('#e6e1d6')]);
  m.rotation.y = rot; return m;
}

export function makeDesk() {
  const set = makeSet('desk', { fov: 30, shadow: 10, key: 2.2, keyColor: '#fff3e0', keyPos: [3, 10, 8], hemi: 0.95, sky: '#ffffff', ground: '#5a4a44', rim: 1.1, S: { az: 0, el: 12, dist: 14, tx: 0, ty: 2.2, drift: 0.7 }, dragK: 0.4 });
  const S = set.S; Object.assign(S, { m0: 0, m1: 0, ring: 0, focus: -1 });
  const sc = set.scene;
  const floor = new THREE.Mesh(new THREE.CircleGeometry(24, 64), new THREE.ShadowMaterial({ opacity: 0.18 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; sc.add(floor);
  const wood = phys('#a8744a', { roughness: 0.45, clearcoat: 0.4 });
  const top = new THREE.Mesh(roundedBox(9.5, 0.16, 3.4, 0.06), wood); top.position.y = 1.5; sc.add(top);
  [[-4.4, -1.4], [4.4, -1.4], [-4.4, 1.4], [4.4, 1.4]].forEach(([x, z]) => { const l = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.42, 0.14), std('#3a3833')); l.position.set(x, 0.71, z); sc.add(l); });
  const mons = [monitor(0), monitor(1)];
  mons[0].position.set(-2.3, 1.58, -0.6); mons[0].rotation.y = 0.14;
  mons[1].position.set(2.3, 1.58, -0.6); mons[1].rotation.y = -0.14;
  mons.forEach((m) => sc.add(m));
  // periódicos, lupa, taza, teclado, planta
  const np1 = newspaper('El Financiero', 0.25); np1.position.set(-3.4, 1.6, 1.0); sc.add(np1);
  const np2 = newspaper('Diario', -0.12); np2.position.set(-3.2, 1.635, 1.05); sc.add(np2);
  const lupa = magnifier(); lupa.rotation.x = -Math.PI / 2; lupa.rotation.z = 0.6; lupa.position.set(-3.0, 1.7, 1.05); lupa.scale.setScalar(0.9); sc.add(lupa);
  const kb = new THREE.Mesh(roundedBox(2.6, 0.08, 0.8, 0.04), phys('#e9edf1')); kb.position.set(0.2, 1.62, 0.9); sc.add(kb);
  const mug = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.2, 0.5, 24), phys('#0A2B42')); mug.position.set(3.6, 1.83, 0.9); sc.add(mug);
  const hdl = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.04, 8, 20), phys('#0A2B42')); hdl.position.set(3.85, 1.85, 0.9); sc.add(hdl);
  const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.24, 0.5, 20), phys('#e9e4da')); pot.position.set(4.2, 1.83, -1.0); sc.add(pot);
  for (let i = 0; i < 7; i++) { const lf = new THREE.Mesh(new THREE.SphereGeometry(0.28, 12, 8), std('#3f8f5a')); lf.scale.set(0.5, 1.4, 0.3); lf.position.set(4.2 + Math.sin(i * 0.9) * 0.2, 2.35 + (i % 3) * 0.12, -1.0 + Math.cos(i * 0.9) * 0.2); lf.rotation.set(Math.sin(i) * 0.5, i, Math.cos(i) * 0.5); sc.add(lf); }
  // círculo rojo dibujado a mano
  const pts = []; for (let i = 0; i <= 80; i++) { const a = -0.4 + (i / 80) * Math.PI * 2.15; pts.push(new THREE.Vector3(Math.cos(a) * 2.25 * (1 + 0.03 * Math.sin(i)), Math.sin(a) * 1.5, 0)); }
  const ring = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 160, 0.07, 8), new THREE.MeshBasicMaterial({ color: '#E2342D' }));
  ring.position.set(2.3, 3.0, -0.35); ring.rotation.y = -0.14; ring.renderOrder = 3; sc.add(ring);
  sc.traverse((m) => { if (m.isMesh && m !== floor && m !== ring) m.castShadow = true; });
  top.receiveShadow = true;
  addLabel(set, `<b style="color:#6001D2">${NAMES[0]}</b>`, () => new THREE.Vector3(-2.3, 0.85, 0.6), 'l_m0', 'light', { ay: 0 });
  addLabel(set, `<b style="color:#111">${NAMES[1]}</b><small>el que más usaremos</small>`, () => new THREE.Vector3(2.3, 0.85, 0.6), 'l_m1', 'light', { ay: 0 });
  set.spots = { left: [-2.3, 1.5, -0.6], right: [2.3, 1.5, -0.6] };
  set.update = (time) => {
    [S.m0, S.m1].forEach((v, i) => { const m = mons[i], k = v > 0.5 ? 1 : 0; if (k !== m.userData.shown) { m.userData.shown = k; m.userData.tex.userData.job.redraw(k); } m.userData.glow.intensity = 3 * clamp(v); m.scale.setScalar(1 + (Math.round(S.focus) === i ? 0.04 : 0)); });
    const n = ring.geometry.index.count; ring.geometry.setDrawRange(0, Math.floor((n * clamp(S.ring)) / 3) * 3); ring.visible = S.ring > 0.01;
    mug.rotation.y = time * 0.2;
  };
  return set;
}
