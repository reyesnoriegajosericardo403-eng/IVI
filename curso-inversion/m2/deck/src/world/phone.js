// Set «phone»: un celular grande con una app de inversión genérica (sin la marca ni el diseño de ninguna app real).
// La pantalla cambia según el tema (S.topic 0..6): inicio, seguridad, cuenta bancaria, comisiones, horarios, servicios, formas de comprar.
import { THREE, makeSet, canvasTex, roundRectPath, roundedRectShape, std, phys, clamp, back } from './kit.js';

// placa con esquinas redondas y UV normalizadas
function roundPlane(w, h, r) { const g = new THREE.ShapeGeometry(roundedRectShape(w, h, r), 12); const p = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) + w / 2) / w, (p.getY(i) + h / 2) / h); return g; }

const F = (w, s) => `${w} ${s}px "Open Sans"`;
const T = (s) => `700 ${s}px "InValue Titulos", Comfortaa`;
const INK = '#0B2236', SUB = '#5c7385', BG = '#f4f7fa';

function pill(c, x, y, w, h, fill, text, col = '#fff', size = 26) { c.fillStyle = fill; roundRectPath(c, x, y, w, h, h / 2); c.fill(); c.fillStyle = col; c.font = F(800, size); c.textAlign = 'center'; c.fillText(text, x + w / 2, y + h / 2 + size * 0.36); c.textAlign = 'left'; }
function box(c, x, y, w, h, fill = '#fff') { c.fillStyle = fill; roundRectPath(c, x, y, w, h, 26); c.fill(); }

const SCREENS = [
  (c, w) => { // inicio
    c.fillStyle = INK; c.font = T(44); c.fillText('Mi portafolio', 40, 190);
    c.fillStyle = SUB; c.font = F(600, 24); c.fillText('Valor total', 40, 240); c.fillStyle = INK; c.font = T(64); c.fillText('$10,000', 40, 310);
    box(c, 40, 350, w - 80, 230); c.strokeStyle = '#1A84C4'; c.lineWidth = 6; c.beginPath(); [0, 30, 12, 48, 36, 70, 60, 92].forEach((v, i) => { const x = 70 + i * 56, y = 540 - v * 1.8; i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.stroke();
    ['Seguridad', 'Cuenta bancaria', 'Comisiones', 'Horarios', 'Servicios', 'Comprar'].forEach((t, i) => { box(c, 40 + (i % 2) * 240, 610 + Math.floor(i / 2) * 120, 220, 100); c.fillStyle = INK; c.font = F(700, 23); c.fillText(t, 62 + (i % 2) * 240, 668 + Math.floor(i / 2) * 120); });
  },
  (c, w) => { // seguridad
    c.fillStyle = INK; c.font = T(46); c.fillText('Seguridad', 40, 190);
    c.fillStyle = '#1A84C4'; roundRectPath(c, w / 2 - 80, 250, 160, 130, 26); c.fill(); c.strokeStyle = '#1A84C4'; c.lineWidth = 18; c.beginPath(); c.arc(w / 2, 250, 56, Math.PI, 0); c.stroke(); c.fillStyle = '#fff'; c.beginPath(); c.arc(w / 2, 305, 16, 0, Math.PI * 2); c.fill(); c.fillRect(w / 2 - 6, 305, 12, 40);
    c.fillStyle = INK; c.font = F(800, 30); c.textAlign = 'center'; c.fillText('Verificación en dos pasos', w / 2, 450); c.fillStyle = SUB; c.font = F(600, 22); c.fillText('Escribe el código que te enviamos', w / 2, 490); c.textAlign = 'left';
    for (let i = 0; i < 6; i++) { box(c, 46 + i * 76, 530, 62, 84, '#fff'); c.fillStyle = INK; c.font = T(44); c.fillText('•', 66 + i * 76, 588); }
    pill(c, 40, 660, w - 80, 80, '#1f8a52', 'Activada ✓');
    box(c, 40, 780, w - 80, 170, '#fff4e5'); c.fillStyle = '#9a5b00'; c.font = F(800, 24); c.fillText('Tu inversión no la protege', 66, 836); c.fillText('el IPAB: el riesgo de mercado', 66, 872); c.fillText('es tuyo.', 66, 908);
  },
  (c, w) => { // cuenta bancaria
    c.fillStyle = INK; c.font = T(46); c.fillText('Cuenta bancaria', 40, 190);
    c.fillStyle = SUB; c.font = F(700, 24); c.fillText('CLABE interbancaria · 18 dígitos', 40, 260);
    box(c, 40, 280, w - 80, 100); c.fillStyle = INK; c.font = F(800, 34); c.fillText('012 345 67890123456 7', 64, 344);
    c.fillStyle = SUB; c.font = F(700, 24); c.fillText('Titular', 40, 440); box(c, 40, 460, w - 80, 90); c.fillStyle = INK; c.font = F(800, 30); c.fillText('A tu nombre ✓', 64, 517);
    box(c, 40, 600, w - 80, 150, '#e9f3fb'); c.fillStyle = '#0B4F8A'; c.font = F(800, 26); c.fillText('Transferencias por SPEI', 66, 660); c.fillStyle = SUB; c.font = F(600, 22); c.fillText('Sistema de pagos del Banco de México', 66, 700);
    pill(c, 40, 800, w - 80, 80, '#0A2B42', 'Enlazar cuenta');
  },
  (c, w) => { // comisiones
    c.fillStyle = INK; c.font = T(46); c.fillText('Comisiones', 40, 190);
    ['Por operación', 'Por manejo de cuenta', 'Por retiro'].forEach((t, i) => { box(c, 40, 230 + i * 100, w - 80, 84); c.fillStyle = INK; c.font = F(700, 26); c.fillText(t, 64, 282 + i * 100); c.fillStyle = '#c0392b'; c.font = F(800, 26); c.fillText('− $', w - 110, 282 + i * 100); });
    c.fillStyle = SUB; c.font = F(700, 24); c.fillText('Rendimiento', 40, 590);
    const bars = [['Bruto', 300, '#9fb4c6'], ['Neto', 240, '#1f8a52']]; bars.forEach(([t, v, col], i) => { c.fillStyle = col; roundRectPath(c, 90 + i * 200, 900 - v, 130, v, 18); c.fill(); c.fillStyle = INK; c.font = F(800, 26); c.fillText(t, 112 + i * 200, 940); });
  },
  (c, w) => { // horarios
    c.fillStyle = INK; c.font = T(46); c.fillText('Horarios', 40, 190);
    const cx = w / 2, cy = 420, R = 170; c.fillStyle = '#fff'; c.beginPath(); c.arc(cx, cy, R, 0, Math.PI * 2); c.fill();
    const ang = (hh) => -Math.PI / 2 + (hh / 12) * Math.PI * 2; c.strokeStyle = '#2EAE6A'; c.lineWidth = 26; c.beginPath(); c.arc(cx, cy, R - 24, ang(9.5), ang(16)); c.stroke();
    c.fillStyle = INK; for (let i = 1; i <= 12; i++) { const a = ang(i); c.font = F(700, 22); c.textAlign = 'center'; c.fillText(String(i), cx + Math.cos(a) * (R - 60), cy + Math.sin(a) * (R - 60) + 8); } c.textAlign = 'left';
    c.strokeStyle = INK; c.lineWidth = 8; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.cos(ang(9.5)) * 90, cy + Math.sin(ang(9.5)) * 90); c.stroke(); c.lineWidth = 5; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.cos(ang(6)) * 130, cy + Math.sin(ang(6)) * 130); c.stroke();
    box(c, 40, 640, w - 80, 120, '#e8f7ef'); c.fillStyle = '#1f8a52'; c.font = T(46); c.fillText('9:30 – 16:00', 66, 712); c.fillStyle = SUB; c.font = F(700, 22); c.fillText('hora de Nueva York', 66, 744);
    c.fillStyle = SUB; c.font = F(600, 24); c.fillText('Fuera de horario no hay', 40, 830); c.fillText('negociación activa.', 40, 866);
  },
  (c, w) => { // servicios
    c.fillStyle = INK; c.font = T(46); c.fillText('Servicios', 40, 190);
    [['Fondos de', 'inversión', '#1A84C4'], ['Asesoría', '', '#7B5CC4'], ['Acciones', 'extranjeras · SIC', '#E07B39'], ['Herramientas', 'de análisis', '#2E8B57']].forEach(([a, b, col], i) => { const x = 40 + (i % 2) * 240, y = 240 + Math.floor(i / 2) * 290; box(c, x, y, 220, 260); c.fillStyle = col; roundRectPath(c, x + 24, y + 24, 76, 76, 20); c.fill(); c.fillStyle = INK; c.font = F(800, 24); c.fillText(a, x + 24, y + 170); c.fillStyle = SUB; c.font = F(600, 20); c.fillText(b, x + 24, y + 204); });
    pill(c, 40, 850, w - 80, 80, '#0A2B42', 'Comprar y vender, y más');
  },
  (c, w) => { // formas de comprar
    c.fillStyle = INK; c.font = T(46); c.fillText('Comprar', 40, 190);
    c.fillStyle = SUB; c.font = F(700, 24); c.fillText('Tipo de orden', 40, 260);
    box(c, 40, 280, w - 80, 84, '#e6edf3'); pill(c, 48, 288, 140, 68, '#0A2B42', 'Mercado', '#fff', 22); c.fillStyle = INK; c.font = F(800, 22); c.fillText('Limitada', 222, 330); c.fillText('Programada', 342, 330);
    [['A mercado', 'Al precio de ese momento'], ['Limitada', 'Tú pones el precio máximo'], ['Programada', 'Cada periodo, con disciplina']].forEach(([a, b], i) => { box(c, 40, 400 + i * 130, w - 80, 110); c.fillStyle = INK; c.font = F(800, 28); c.fillText(a, 64, 446 + i * 130); c.fillStyle = SUB; c.font = F(600, 22); c.fillText(b, 64, 482 + i * 130); });
    pill(c, 40, 830, w - 80, 84, '#1f8a52', 'Comprar');
  },
];

export function makePhone() {
  const set = makeSet('phone', { fov: 30, shadow: 0, key: 2.2, keyPos: [4, 8, 10], hemi: 1.0, sky: '#ffffff', ground: '#3a3833', rim: 1.6, rimColor: '#ffe9c8', S: { az: 0, el: 4, dist: 13, tx: 0, ty: 0, drift: 0.6 }, dragK: 0.5, dragMode: 'spring' });
  const S = set.S; Object.assign(S, { show: 0, topic: 0, swing: 0 });
  const sc = set.scene;
  const G = new THREE.Group(); sc.add(G);
  const bg = new THREE.ExtrudeGeometry(roundedRectShape(3.22, 6.62, 0.46), { depth: 0.26, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.04, bevelSegments: 3, curveSegments: 12 }); bg.translate(0, 0, -0.13);
  const body = new THREE.Mesh(bg, phys('#1d1f24', { roughness: 0.25, metalness: 0.6, clearcoat: 1 })); G.add(body);
  const bezel = new THREE.Mesh(roundPlane(3.16, 6.56, 0.44), new THREE.MeshBasicMaterial({ color: '#000' })); bezel.position.z = 0.175; G.add(bezel);
  const tex = canvasTex(540, 1100, (c, w, h, k) => {
    k = k ?? 0; c.fillStyle = BG; c.fillRect(0, 0, w, h);
    c.fillStyle = INK; c.font = F(800, 22); c.fillText('9:41', 40, 50); c.fillRect(w - 90, 34, 44, 20);
    c.fillStyle = '#000'; roundRectPath(c, w / 2 - 80, 22, 160, 40, 20); c.fill();
    c.fillStyle = SUB; c.font = F(700, 22); c.fillText(k ? '‹  Inicio' : 'Tu app de inversión', 40, 112);
    SCREENS[k](c, w, h);
    c.fillStyle = 'rgba(11,34,54,.25)'; roundRectPath(c, w / 2 - 90, h - 26, 180, 8, 4); c.fill();
  }, { key: 0 });
  const screen = new THREE.Mesh(roundPlane(3.0, 6.1, 0.36), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })); screen.position.z = 0.18; G.add(screen);
  const btn = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.7, 0.12), std('#2a2d33', { metalness: 0.6 })); btn.position.set(1.68, 1.2, 0); G.add(btn);
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: canvasTex(256, 256, (c, w) => { const g = c.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); g.addColorStop(0, 'rgba(255,236,200,.55)'); g.addColorStop(1, 'rgba(255,236,200,0)'); c.fillStyle = g; c.fillRect(0, 0, w, w); }), transparent: true, depthWrite: false })); halo.scale.setScalar(11); halo.position.z = -1.5; G.add(halo);
  let shown = 0;
  set.update = (time) => {
    const s = clamp(S.show); G.visible = s > 0.01; G.scale.setScalar(Math.max(0.001, back(s)));
    G.position.y = Math.sin(time * 0.9) * 0.08; G.rotation.y = -0.28 + Math.sin(time * 0.5) * 0.05 + S.swing; G.rotation.x = 0.04 + Math.sin(time * 0.7) * 0.02;
    const k = Math.round(clamp(S.topic, 0, 6)); if (k !== shown) { shown = k; tex.userData.job.redraw(k); }
  };
  return set;
}
