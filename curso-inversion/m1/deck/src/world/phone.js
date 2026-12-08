// Set «phone»: un celular con pantallas dibujadas en canvas (tienda → abrir cuenta → datos).
import { THREE, makeSet, canvasTex, roundRectPath, roundedBox, phys, std, clamp, back, smooth } from './kit.js';

const F = (w, s) => `${w} ${s}px "Open Sans"`;
function field(c, x, y, w, label, value, ok) {
  c.fillStyle = '#7d8a96'; c.font = F(600, 24); c.fillText(label, x, y);
  c.fillStyle = '#f2f5f8'; roundRectPath(c, x, y + 14, w, 70, 16); c.fill();
  c.strokeStyle = ok ? '#2E8B57' : '#d3dbe2'; c.lineWidth = 3; c.stroke();
  c.fillStyle = '#1b2430'; c.font = F(600, 28); c.fillText(value, x + 22, y + 60);
  if (ok) { c.fillStyle = '#2E8B57'; c.beginPath(); c.arc(x + w - 36, y + 49, 16, 0, 7); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 5; c.beginPath(); c.moveTo(x + w - 44, y + 49); c.lineTo(x + w - 38, y + 56); c.lineTo(x + w - 27, y + 42); c.stroke(); }
}
function button(c, x, y, w, txt, col = '#111') { c.fillStyle = col; roundRectPath(c, x, y, w, 84, 42); c.fill(); c.fillStyle = '#fff'; c.font = F(700, 32); c.textAlign = 'center'; c.fillText(txt, x + w / 2, y + 54); c.textAlign = 'left'; }
function gbmIcon(c, x, y, s) { c.fillStyle = '#111'; roundRectPath(c, x, y, s, s, s * 0.24); c.fill(); c.fillStyle = '#fff'; c.font = F(800, s * 0.32); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('GBM', x + s / 2, y + s / 2 + 3); c.textAlign = 'left'; c.textBaseline = 'alphabetic'; }

function drawScreen(c, W, H, st) {
  c.fillStyle = '#ffffff'; c.fillRect(0, 0, W, H);
  // barra de estado
  c.fillStyle = '#1b2430'; c.font = F(700, 26); c.fillText('9:41', 40, 58);
  c.fillRect(W - 110, 38, 52, 24); c.fillRect(W - 54, 44, 6, 12);
  const x = 44, w = W - 88;
  if (st === 0) {
    c.fillStyle = '#1b2430'; c.font = F(800, 46); c.fillText('Tienda', x, 150);
    c.fillStyle = '#eef2f5'; roundRectPath(c, x, 186, w, 72, 36); c.fill();
    c.fillStyle = '#7d8a96'; c.font = F(600, 30); c.fillText('Buscar:  GBM', x + 26, 233);
    gbmIcon(c, x, 310, 170);
    c.fillStyle = '#1b2430'; c.font = F(800, 38); c.fillText('GBM', x + 196, 370);
    c.fillStyle = '#7d8a96'; c.font = F(600, 26); c.fillText('Inversiones · Finanzas', x + 196, 412);
    c.fillStyle = '#1A84C4'; roundRectPath(c, x + 196, 432, 170, 56, 28); c.fill(); c.fillStyle = '#fff'; c.font = F(800, 26); c.fillText('OBTENER', x + 222, 470);
    c.fillStyle = '#e9eef2'; for (let i = 0; i < 3; i++) { roundRectPath(c, x + i * 166, 560, 150, 300, 22); c.fill(); }
    c.fillStyle = '#c7d3dc'; for (let i = 0; i < 3; i++) { c.fillRect(x + 20 + i * 166, 600, 110, 14); c.fillRect(x + 20 + i * 166, 630, 80, 14); roundRectPath(c, x + 20 + i * 166, 690, 110, 120, 14); c.fill(); }
    c.fillStyle = '#7d8a96'; c.font = F(600, 26); c.fillText('o entra desde tu navegador', x, 940);
    c.fillStyle = '#eef2f5'; roundRectPath(c, x, 966, w, 70, 20); c.fill(); c.fillStyle = '#1b2430'; c.font = F(600, 28); c.fillText('gbm.com', x + 24, 1012);
  } else if (st === 1) {
    gbmIcon(c, W / 2 - 60, 110, 120);
    c.fillStyle = '#1b2430'; c.font = F(800, 46); c.textAlign = 'center'; c.fillText('Abre tu cuenta', W / 2, 300); c.textAlign = 'left';
    c.fillStyle = '#7d8a96'; c.font = F(600, 26); c.fillText('100% en línea', W / 2 - 84, 342);
    field(c, x, 400, w, 'Correo electrónico', 'tu@correo.com', true);
    field(c, x, 530, w, 'Confirma tu correo', 'Código: 4 8 1 9', true);
    field(c, x, 660, w, 'Contraseña segura', '••••••••••', true);
    c.fillStyle = '#2E8B57'; c.font = F(700, 24); c.fillText('✓ 8+ caracteres  ✓ número  ✓ símbolo', x, 790);
    button(c, x, 860, w, 'Abrir tu cuenta');
  } else {
    c.fillStyle = '#1b2430'; c.font = F(800, 40); c.fillText('Completa tu información', x, 150);
    const tabs = ['Datos', 'Domicilio', 'Confirmación'];
    tabs.forEach((t, i) => { const tx = x + i * (w / 3); c.fillStyle = i === 0 ? '#1E9FB0' : '#d3dbe2'; roundRectPath(c, tx, 180, w / 3 - 10, 10, 5); c.fill(); c.fillStyle = i === 0 ? '#1b2430' : '#7d8a96'; c.font = F(700, 22); c.fillText(t, tx, 226); });
    field(c, x, 270, w, 'Nombre completo', 'Ana Pérez López', true);
    field(c, x, 390, w / 2 - 10, 'Sexo', 'Mujer', true); field(c, x + w / 2 + 10, 390, w / 2 - 10, 'Número', '55 1234 5678', true);
    field(c, x, 510, w, 'CURP', 'PELA000101MDFRPN09', true);
    field(c, x, 630, w / 2 - 10, 'Nacimiento', '01/01/2000', true); field(c, x + w / 2 + 10, 630, w / 2 - 10, 'RFC', 'PELA000101', true);
    c.fillStyle = '#eaf6f8'; roundRectPath(c, x, 780, w, 130, 22); c.fill();
    c.fillStyle = '#1E9FB0'; roundRectPath(c, x + 24, 806, 110, 78, 10); c.fill(); c.fillStyle = '#fff'; c.font = F(800, 26); c.fillText('INE', x + 52, 856);
    c.fillStyle = '#1b2430'; c.font = F(700, 26); c.fillText('Valida tu identidad', x + 156, 838); c.fillStyle = '#5a6b78'; c.font = F(600, 22); c.fillText('Ten a la mano tu INE', x + 156, 872);
    button(c, x, 950, w, 'Continuar', '#1E9FB0');
  }
}

export function makePhone() {
  const set = makeSet('phone', { fov: 26, shadow: 8, key: 2.2, keyPos: [5, 8, 9], hemi: 1.0, sky: '#ffffff', ground: '#3a3833', rim: 1.4, S: { az: -16, el: 6, dist: 14, ty: 0.2, shift: -430, drift: 0.6 }, dragK: 0.7 });
  const S = set.S; Object.assign(S, { phone: 0, screen: 0, tap: 0, float: 1 });
  const sc = set.scene;
  const g = new THREE.Group(); sc.add(g);
  const body = new THREE.Mesh(roundedBox(3.1, 6.3, 0.32, 0.16, 5), phys('#1c1c1f', { metalness: 0.5, roughness: 0.3, clearcoat: 0.8 })); g.add(body);
  const bezel = new THREE.Mesh(roundedBox(3.0, 6.2, 0.02, 0.01, 2), std('#050505')); bezel.position.z = 0.165; g.add(bezel);
  const tex = canvasTex(600, 1240, (c, w, h, k) => drawScreen(c, w, h, k ?? 0), { key: 0 });
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(2.84, 5.86), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })); scr.position.z = 0.178; g.add(scr);
  const isl = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.45, 4, 12), std('#000')); isl.rotation.z = Math.PI / 2; isl.position.set(0, 2.72, 0.19); g.add(isl);
  const btn = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.7, 0.12), phys('#2a2a2e', { metalness: 0.6 })); btn.position.set(1.58, 1.4, 0); g.add(btn);
  // dedo (anillo de toque)
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.18, 0.26, 40), new THREE.MeshBasicMaterial({ color: '#1E9FB0', transparent: true, opacity: 0, depthWrite: false })); ring.position.set(0, -2.05, 0.2); g.add(ring);
  const sh = new THREE.Mesh(new THREE.CircleGeometry(30, 48), new THREE.ShadowMaterial({ opacity: 0.25 })); sh.rotation.x = -Math.PI / 2; sh.position.y = -3.6; sh.receiveShadow = true; sc.add(sh);
  body.castShadow = true;
  let shown = 0;
  set.update = (time) => {
    g.visible = S.phone > 0.001;
    const k = back(clamp(S.phone));
    g.scale.setScalar(Math.max(0.001, 0.6 + 0.4 * k));
    g.position.y = (1 - smooth(0, 1, S.phone)) * -4 + Math.sin(time * 1.1) * 0.08 * S.float;
    g.rotation.set(-0.06 + Math.sin(time * 0.7) * 0.03, 0.32 + Math.sin(time * 0.5) * 0.06, 0.05);
    const st = Math.round(S.screen);
    if (st !== shown) { shown = st; tex.userData.job.redraw(st); }
    const f = S.screen - Math.floor(S.screen); // 0..1 entre pantallas → pequeño “deslizar”
    scr.material.color.setScalar(1 - Math.sin(f * Math.PI) * 0.35);
    const tp = clamp(S.tap); ring.material.opacity = Math.sin(tp * Math.PI) * 0.9; ring.scale.setScalar(0.6 + tp * 1.4);
    ring.position.y = st === 0 ? 1.42 : -2.05; ring.position.x = st === 0 ? 0.0 : 0;
  };
  return set;
}
