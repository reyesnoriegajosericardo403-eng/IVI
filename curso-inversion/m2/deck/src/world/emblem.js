// Set «emblem»: emblemas 3D de las portadas de capítulo. Foco con llave (conceptos), caja de herramientas (¿qué vamos a usar?),
// celular con la app (uso de plataforma). Flotan a la derecha de la tarjeta del capítulo.
import { THREE, makeSet, canvasTex, roundRectPath, roundedBox, std, phys, gold, clamp, back } from './kit.js';
import { magnifier } from './valuModel.js';

function bulbKey() {
  const g = new THREE.Group();
  const pts = [[0.0, 1.9], [0.45, 1.86], [0.78, 1.62], [0.9, 1.25], [0.8, 0.85], [0.55, 0.55], [0.42, 0.25], [0.4, 0.0]].map(([x, y]) => new THREE.Vector2(x, y)).reverse();
  const glass = new THREE.Mesh(new THREE.LatheGeometry(pts, 64), new THREE.MeshPhysicalMaterial({ color: '#fff3c8', emissive: '#F2C35B', emissiveIntensity: 0.6, transparent: true, opacity: 0.72, roughness: 0.08, clearcoat: 1, side: THREE.DoubleSide }));
  g.add(glass);
  for (let i = 0; i < 4; i++) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.06, 10, 32), std('#59606b', { metalness: 0.8, roughness: 0.35 })); r.rotation.x = Math.PI / 2; r.position.y = -0.08 - i * 0.13; g.add(r); }
  const tip = new THREE.Mesh(new THREE.SphereGeometry(0.18, 16, 12), std('#3a3f47', { metalness: 0.8 })); tip.position.y = -0.62; g.add(tip);
  // llave dentro del foco
  const key = new THREE.Group(), kg = gold();
  key.add(new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.06, 12, 32), kg));
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.8, 12), kg); shaft.position.y = -0.58; key.add(shaft);
  [[0.1, -0.86], [0.08, -0.7]].forEach(([x, y]) => { const t = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.08, 0.06), kg); t.position.set(x, y, 0); key.add(t); });
  key.position.y = 1.45; g.add(key); g.userData.key = key;
  const glow = new THREE.PointLight('#ffd27a', 6, 6, 2); glow.position.y = 1.2; g.add(glow); g.userData.glow = glow;
  return g;
}
function toolbox() {
  const g = new THREE.Group();
  const red = phys('#8E3F3F', { roughness: 0.35, clearcoat: 0.7 }), dark = phys('#5e2626', { roughness: 0.4 }), steel = std('#c9d1d9', { metalness: 0.9, roughness: 0.3 });
  const box = new THREE.Mesh(roundedBox(2.6, 1.2, 1.3, 0.1), red); box.position.y = 0.6; g.add(box);
  const lidL = new THREE.Mesh(roundedBox(1.32, 0.16, 1.34, 0.06), dark); lidL.position.set(-0.66, 1.24, 0); g.add(lidL);
  const lidR = lidL.clone(); lidR.position.x = 0.66; g.add(lidR);
  const handle = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.06, 10, 28, Math.PI), steel); handle.position.y = 1.32; g.add(handle);
  // herramientas asomando: periódico, gráfica, celular
  const paper = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.1, 0.04), std('#f4f1ea')); paper.position.set(-0.75, 1.6, 0.2); paper.rotation.set(-0.2, 0.2, 0.25); g.add(paper);
  const chartT = canvasTex(256, 256, (c, w, h) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h); c.strokeStyle = '#1A84C4'; c.lineWidth = 14; c.lineJoin = 'round'; c.beginPath(); [[20, 210], [80, 150], [130, 175], [236, 50]].forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke(); });
  const chart = new THREE.Mesh(roundedBox(1.0, 0.9, 0.06, 0.03), new THREE.MeshStandardMaterial({ color: '#fff' })); chart.position.set(0.1, 1.75, -0.1); chart.rotation.set(-0.1, -0.15, -0.08); g.add(chart);
  const cf = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.8), new THREE.MeshBasicMaterial({ map: chartT })); cf.position.z = 0.035; chart.add(cf);
  const ph = new THREE.Mesh(roundedBox(0.55, 1.0, 0.07, 0.05), phys('#1c1c1f', { metalness: 0.4 })); ph.position.set(0.85, 1.55, 0.25); ph.rotation.set(-0.15, -0.3, -0.25); g.add(ph);
  const lp = magnifier(); lp.position.set(-1.25, 1.8, 0.5); lp.rotation.set(0, 0.3, 0.6); lp.scale.setScalar(0.7); g.add(lp);
  return g;
}
function phoneIcon() {
  const g = new THREE.Group();
  const body = new THREE.Mesh(roundedBox(1.6, 3.2, 0.18, 0.09), phys('#1c1c1f', { metalness: 0.5, roughness: 0.3, clearcoat: 0.8 })); g.add(body);
  const tex = canvasTex(320, 640, (c, w, h) => {
    c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#C9A86A'; roundRectPath(c, w / 2 - 70, 120, 140, 140, 34); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); c.moveTo(w / 2 - 38, 222); c.lineTo(w / 2 - 8, 180); c.lineTo(w / 2 + 12, 198); c.lineTo(w / 2 + 40, 152); c.stroke(); c.fillStyle = '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = '#1b2430'; c.font = '700 30px "Open Sans"'; c.fillText('Tu portafolio', w / 2, 320);
    c.strokeStyle = '#1E9FB0'; c.lineWidth = 8; c.beginPath(); [[40, 470], [110, 430], [170, 445], [280, 360]].forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke();
    c.fillStyle = '#111'; roundRectPath(c, 40, 540, w - 80, 60, 30); c.fill(); c.fillStyle = '#fff'; c.font = '700 26px "Open Sans"'; c.fillText('Invertir', w / 2, 572);
  });
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(1.46, 2.92), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })); scr.position.z = 0.096; g.add(scr);
  return g;
}

export function makeEmblem() {
  const set = makeSet('emblem', { fov: 28, key: 2.2, keyPos: [4, 6, 8], hemi: 0.9, rim: 1.6, S: { az: 0, el: 6, dist: 12, tx: 0, ty: 0.8, shift: 520, drift: 1 }, dragK: 0.6 });
  const S = set.S; Object.assign(S, { bulb: 0, box: 0, phone: 0, spin: 0 });
  const items = [bulbKey(), toolbox(), phoneIcon()];
  items[1].position.y = -0.6; items[2].position.y = 0.8;
  items.forEach((o) => set.scene.add(o));
  set.update = (time) => {
    const v = [S.bulb, S.box, S.phone];
    items.forEach((o, i) => {
      o.visible = v[i] > 0.001;
      const k = back(clamp(v[i]));
      o.scale.setScalar(Math.max(0.001, k));
      o.rotation.y = Math.sin(time * 0.6 + i) * 0.35 + S.spin * Math.PI * 2 + (1 - clamp(v[i])) * 1.5;
      o.position.y = [0, -0.6, 0.8][i] + Math.sin(time * 1.1 + i) * 0.12;
    });
    items[0].userData.key.rotation.y = time * 0.9;
    items[0].userData.glow.intensity = 6 * clamp(S.bulb) * (0.85 + Math.sin(time * 2.3) * 0.15);
  };
  return set;
}
