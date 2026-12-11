// Set «bakery»: la panadería La Espiga, atendida por VALUs. Estaciones en fila (x):
// cocina (costo) · mostrador (ventas) · operación (camioneta, marketing, oficina) · banco y gobierno · dueños.
// Parámetros: r0..r5 (anillo de cada estación) · bake · cust · pay · cafe · iou · van · ads · adm · bank · gov · own
// · sup (proveedor con factura) · photo · flash · cctv · l_* (etiquetas)
import { THREE, makeSet, nightSpot, canvasTex, roundRectPath, roundedBox, std, phys, clamp, smooth, back, addLabel, radialTex, prng } from './kit.js';
import { FT, FS, coin, sack, govBuilding } from './props.js';
import { roleValu, miniValu } from './valuModel.js';

export const ST = { kitchen: -14, counter: -4, ops: 8, bank: 18, gov: 23, owners: 28.5 };
export const BK_CAM = {
  wide: { az: 0, el: 15, dist: 50, tx: 6, ty: 2.6, tz: 0, shift: 0 },
  front: { az: 0, el: 9, dist: 26, tx: -6, ty: 2.6, tz: 0, shift: 0 },
  kitchen: { az: -12, el: 10, dist: 14, tx: -14, ty: 2.1, tz: -0.6, shift: 0 },
  counter: { az: 8, el: 10, dist: 15, tx: -3.2, ty: 2.0, tz: 0, shift: 0 },
  ops: { az: 0, el: 10, dist: 19, tx: 8.2, ty: 2.0, tz: 0, shift: 0 },
  finance: { az: 0, el: 9, dist: 18, tx: 20.5, ty: 2.5, tz: 0, shift: 0 },
  owners: { az: -6, el: 9, dist: 12, tx: 28.5, ty: 1.9, tz: 0, shift: 0 },
};

// ---------- pan ----------
const conchaTex = {};
function conchaTop(col) {
  if (!conchaTex[col]) conchaTex[col] = canvasTex(256, 256, (c, w) => {
    c.fillStyle = col; c.fillRect(0, 0, w, w);
    c.strokeStyle = 'rgba(120,70,30,.28)'; c.lineWidth = 7;
    for (let k = -3; k <= 3; k++) { c.beginPath(); c.moveTo(w / 2, w * 0.12); c.quadraticCurveTo(w / 2 + k * 46, w / 2, w / 2 + k * 30, w * 0.96); c.stroke(); }
    for (let i = 0; i < 260; i++) { c.fillStyle = `rgba(255,255,255,${Math.random() * 0.25})`; c.fillRect(Math.random() * w, Math.random() * w, 3, 3); }
  });
  return conchaTex[col];
}
export function concha(col = '#f6e3c4', s = 1) {
  const g = new THREE.Group();
  const base = new THREE.Mesh(new THREE.SphereGeometry(0.3, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), std('#d99a4e', { roughness: 0.7 })); base.scale.y = 0.62; g.add(base);
  const top = new THREE.Mesh(new THREE.SphereGeometry(0.31, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2.6), new THREE.MeshStandardMaterial({ map: conchaTop(col), roughness: 0.8 })); top.scale.y = 0.66; top.position.y = 0.02; g.add(top);
  g.scale.setScalar(s); return g;
}
export function bolillo(s = 1) {
  const g = new THREE.Group();
  const b = new THREE.Mesh(new THREE.CapsuleGeometry(0.13, 0.32, 6, 14), std('#d69a55', { roughness: 0.6 })); b.rotation.z = Math.PI / 2; b.scale.set(1, 1, 0.8); b.position.y = 0.11; g.add(b);
  const r = new THREE.Mesh(new THREE.CapsuleGeometry(0.035, 0.34, 4, 8), std('#f0c98a', { roughness: 0.7 })); r.rotation.z = Math.PI / 2; r.position.y = 0.22; g.add(r);
  g.scale.setScalar(s); return g;
}
export function cuerno(s = 1) {
  const g = new THREE.Group();
  const c = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.09, 10, 20, Math.PI * 1.25), std('#d98f3e', { roughness: 0.55 })); c.rotation.x = Math.PI / 2; c.rotation.z = -Math.PI * 0.12; c.position.y = 0.09; g.add(c);
  g.scale.setScalar(s); return g;
}
export function cake(s = 1) {
  const g = new THREE.Group();
  const a = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.28, 32), std('#fbe9ef', { roughness: 0.6 })); a.position.y = 0.14; g.add(a);
  const b = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.22, 32), std('#f6c6d6', { roughness: 0.6 })); b.position.y = 0.39; g.add(b);
  const ch = new THREE.Mesh(new THREE.SphereGeometry(0.07, 12, 10), std('#D9434F', { roughness: 0.3 })); ch.position.y = 0.55; g.add(ch);
  g.scale.setScalar(s); return g;
}
function tray(items, w = 1.4, d = 0.8) {
  const g = new THREE.Group();
  const t = new THREE.Mesh(new THREE.BoxGeometry(w, 0.05, d), phys('#c9ced3', { metalness: 0.7, roughness: 0.35 })); g.add(t);
  items.forEach((it, i) => { const n = items.length, cols = Math.ceil(n / 2); it.position.set(-w / 2 + (w / (cols + 1)) * ((i % cols) + 1), 0.03, i < cols ? -d * 0.2 : d * 0.2); g.add(it); });
  return g;
}
const R = prng(11);
const breadMix = (n) => Array.from({ length: n }, (_, i) => [() => concha('#f6e3c4'), () => concha('#f4b6c8'), () => concha('#7a4a2a'), () => bolillo(), () => cuerno()][(i + Math.floor(R() * 3)) % 5]());

// ---------- utilería ----------
function sign(text, w, h, o = {}) {
  const tex = canvasTex(1024, Math.round(1024 * h / w), (c, W, H) => {
    c.fillStyle = o.bg || '#3b2414'; roundRectPath(c, 6, 6, W - 12, H - 12, o.r ?? 28); c.fill();
    if (o.border !== false) { c.strokeStyle = o.border || '#D9A441'; c.lineWidth = 10; roundRectPath(c, 14, 14, W - 28, H - 28, (o.r ?? 28) - 8); c.stroke(); }
    c.fillStyle = o.ink || '#FFE2A6'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.font = FT(o.fs || Math.round(H * 0.42)); c.fillText(text, W / 2, H * (o.sub ? 0.4 : 0.52));
    if (o.sub) { c.font = FS(Math.round(H * 0.17), 700); c.fillStyle = o.subInk || 'rgba(255,226,166,.8)'; c.fillText(o.sub, W / 2, H * 0.76); }
  });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.6, emissive: '#1c1c1c', emissiveMap: tex }));
  m.material.userData.nightGlow = o.glow ?? 0.55; return m;
}
function paper(title, sub, col = '#fbf6e8', ink = '#3b2414', w = 0.9, h = 1.15) {
  const tex = canvasTex(256, 330, (c, W, H) => {
    c.fillStyle = col; c.fillRect(0, 0, W, H); c.fillStyle = ink; c.textAlign = 'center';
    c.font = FT(38); c.fillText(title, W / 2, 66); c.font = FS(22, 700); c.fillText(sub, W / 2, 104);
    c.fillStyle = 'rgba(60,40,20,.28)'; for (let i = 0; i < 7; i++) c.fillRect(30, 140 + i * 24, W - 60 - (i % 3) * 30, 7);
  });
  return new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.8, side: THREE.DoubleSide }));
}
function oven() {
  const g = new THREE.Group(), steel = phys('#c5ccd3', { metalness: 0.75, roughness: 0.3 }), dark = std('#3a3f45', { metalness: 0.5, roughness: 0.4 });
  const body = new THREE.Mesh(roundedBox(3.4, 2.6, 2.1, 0.14), steel); body.position.y = 1.5; body.castShadow = true; g.add(body);
  const legs = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.2, 1.9), dark); legs.position.y = 0.1; g.add(legs);
  const glow = new THREE.MeshStandardMaterial({ color: '#2a1408', emissive: '#ff8a2a', emissiveIntensity: 0.2, roughness: 0.3 });
  [0.95, 2.05].forEach((y) => { const d = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.8, 0.08), dark); d.position.set(0, y, 1.06); g.add(d); const w = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 0.5), glow); w.position.set(0, y, 1.105); g.add(w); const hnd = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.0, 10), steel); hnd.rotation.z = Math.PI / 2; hnd.position.set(0, y + 0.5, 1.2); g.add(hnd); });
  const ch = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.32, 3.2, 20), steel); ch.position.set(0.9, 4.2, -0.4); g.add(ch);
  const panel = new THREE.Mesh(new THREE.BoxGeometry(0.5, 2.2, 0.1), dark); panel.position.set(1.95, 1.6, 0.6); g.add(panel);
  [1.9, 1.5, 1.1].forEach((y) => { const k = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.08, 16), std('#D9A441', { metalness: 0.6 })); k.rotation.x = Math.PI / 2; k.position.set(1.95, y, 0.68); g.add(k); });
  g.userData.glow = glow;
  return g;
}
function table(w = 3, d = 1.4) {
  const g = new THREE.Group(), wood = std('#b98345', { roughness: 0.7 });
  const top = new THREE.Mesh(new THREE.BoxGeometry(w, 0.14, d), wood); top.position.y = 1.0; top.castShadow = true; g.add(top);
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => { const l = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.0, 0.12), wood); l.position.set(a * (w / 2 - 0.15), 0.5, b * (d / 2 - 0.15)); g.add(l); });
  return g;
}
function register() {
  const g = new THREE.Group(), body = phys('#D9434F', { roughness: 0.35, clearcoat: 0.6 }), brass = phys('#D9A441', { metalness: 0.9, roughness: 0.3 });
  const base = new THREE.Mesh(roundedBox(1.3, 0.55, 1.0, 0.06), body); base.position.y = 0.28; g.add(base);
  const drawer = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.22, 0.9), brass); drawer.position.set(0, 0.13, 0.05); g.add(drawer);
  const keys = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.28, 0.5), body); keys.position.set(0, 0.62, 0.12); keys.rotation.x = -0.45; g.add(keys);
  for (let i = 0; i < 12; i++) { const k = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.05, 10), std('#f5efe0')); k.position.set(-0.36 + (i % 4) * 0.24, 0.78 - Math.floor(i / 4) * 0.06, 0.2 + Math.floor(i / 4) * 0.12); k.rotation.x = -0.45; g.add(k); }
  const disp = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.36, 0.12), body); disp.position.set(0, 1.05, -0.25); g.add(disp);
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.24), new THREE.MeshBasicMaterial({ map: canvasTex(256, 90, (c, W, H) => { c.fillStyle = '#0d1f12'; c.fillRect(0, 0, W, H); c.fillStyle = '#7CFFB0'; c.font = '700 52px monospace'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('$ 35.00', W / 2, H / 2 + 2); }), toneMapped: false })); scr.position.set(0, 1.05, -0.185); g.add(scr);
  g.userData.drawer = drawer;
  return g;
}
function van() {
  const g = new THREE.Group(), white = phys('#f7f4ee', { roughness: 0.35, clearcoat: 0.8 }), glass = phys('#203447', { roughness: 0.1, metalness: 0.3 });
  const side = canvasTex(1024, 420, (c, W, H) => {
    c.fillStyle = '#f7f4ee'; c.fillRect(0, 0, W, H);
    c.fillStyle = '#D9A441'; c.fillRect(0, H - 70, W, 26);
    c.fillStyle = '#6b3d1e'; c.font = FT(120); c.textAlign = 'center'; c.fillText('La Espiga', W / 2, 190);
    c.font = FS(52, 700); c.fillStyle = '#b5701e'; c.fillText('pan a domicilio', W / 2, 270);
  });
  const box = new THREE.Mesh(roundedBox(3.4, 1.9, 1.9, 0.16), [white, white]); box.position.set(-0.5, 1.45, 0); box.castShadow = true; g.add(box);
  [-1, 1].forEach((sd) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(3.1, 1.28), new THREE.MeshStandardMaterial({ map: side, roughness: 0.5 })); p.position.set(-0.5, 1.45, sd * 0.97); if (sd < 0) p.rotation.y = Math.PI; g.add(p); });
  const cab = new THREE.Mesh(roundedBox(1.4, 1.45, 1.85, 0.2), white); cab.position.set(1.85, 1.22, 0); cab.castShadow = true; g.add(cab);
  const ws = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.6), glass); ws.position.set(2.56, 1.6, 0); ws.rotation.y = Math.PI / 2; g.add(ws);
  [-1, 1].forEach((sd) => { const w = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.55), glass); w.position.set(1.9, 1.6, sd * 0.935); if (sd < 0) w.rotation.y = Math.PI; g.add(w); });
  const lamp = new THREE.MeshStandardMaterial({ color: '#fff6d8', emissive: '#6b654f' }); lamp.userData.nightGlow = 1.4; lamp.userData.nightGlowColor = '#fff1c2';
  [-0.6, 0.6].forEach((z) => { const l = new THREE.Mesh(new THREE.CircleGeometry(0.14, 16), lamp); l.position.set(2.57, 0.95, z); l.rotation.y = Math.PI / 2; g.add(l); });
  const wheels = [];
  [[-1.5, 1], [-1.5, -1], [1.7, 1], [1.7, -1]].forEach(([x, z]) => { const w = new THREE.Group(); const t = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.3, 24), std('#1f2328', { roughness: 0.8 })); t.rotation.x = Math.PI / 2; w.add(t); const h = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.32, 16), phys('#c5ccd3', { metalness: 0.8, roughness: 0.3 })); h.rotation.x = Math.PI / 2; w.add(h); w.position.set(x, 0.42, z * 0.9); g.add(w); wheels.push(w); });
  g.userData.wheels = wheels;
  return g;
}
function bankBuilding() {
  const g = new THREE.Group(), stone = std('#e9e4da', { roughness: 0.7 }), roof = std('#2d4a63', { roughness: 0.6 });
  const base = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.4, 2.6), stone); base.position.y = 0.2; g.add(base);
  const body = new THREE.Mesh(new THREE.BoxGeometry(3.8, 2.6, 2.0), stone); body.position.set(0, 1.7, -0.2); body.castShadow = true; g.add(body);
  for (let i = 0; i < 4; i++) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, 2.6, 16), stone); c.position.set(-1.4 + i * 0.93, 1.7, 0.95); g.add(c); }
  const ped = new THREE.Mesh(new THREE.CylinderGeometry(2.5, 2.5, 0.9, 3, 1), roof); ped.rotation.z = Math.PI / 2; ped.rotation.y = Math.PI / 2; ped.scale.set(1, 1, 0.5); ped.position.set(0, 3.45, 0); g.add(ped);
  const s = sign('BANCO', 2.6, 0.5, { bg: '#2d4a63', ink: '#ffffff', border: '#D9A441', fs: 120, glow: 0.6 }); s.position.set(0, 3.0, 1.12); g.add(s);
  return g;
}
function safe() {
  const g = new THREE.Group(), m = phys('#3a4654', { metalness: 0.75, roughness: 0.35, clearcoat: 0.5 });
  const b = new THREE.Mesh(roundedBox(1.8, 1.9, 1.5, 0.12), m); b.position.y = 0.95; b.castShadow = true; g.add(b);
  const d = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.1, 32), phys('#D9A441', { metalness: 0.9, roughness: 0.25 })); d.rotation.x = Math.PI / 2; d.position.set(0, 1.05, 0.78); g.add(d);
  const s = sign('Dueños', 1.5, 0.38, { bg: '#2E8B57', ink: '#fff', border: '#bff0d4', fs: 110, glow: 0.6 }); s.position.set(0, 2.2, 0.2); g.add(s);
  return g;
}
function camera3() {
  const g = new THREE.Group(), blk = phys('#1d232b', { roughness: 0.35, clearcoat: 0.6 }), metal = phys('#9aa6b2', { metalness: 0.85, roughness: 0.3 });
  const body = new THREE.Mesh(roundedBox(1.1, 0.7, 0.6, 0.08), blk); body.position.y = 2.6; g.add(body);
  const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 0.5, 28), blk); lens.rotation.x = Math.PI / 2; lens.position.set(0, 2.58, 0.5); g.add(lens);
  const glass = new THREE.Mesh(new THREE.CircleGeometry(0.2, 28), phys('#2a4a6a', { roughness: 0.05, metalness: 0.4 })); glass.position.set(0, 2.58, 0.76); g.add(glass);
  const fl = new THREE.MeshStandardMaterial({ color: '#ffffff', emissive: '#ffffff', emissiveIntensity: 0 });
  const flash = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.25, 0.25), fl); flash.position.set(0, 3.12, 0.1); g.add(flash);
  [0, 2.1, 4.2].forEach((a) => { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 2.5, 8), metal); l.position.set(Math.sin(a) * 0.45, 1.2, Math.cos(a) * 0.45); l.rotation.set(Math.cos(a) * 0.18, 0, -Math.sin(a) * 0.18); g.add(l); });
  g.userData.flash = fl;
  return g;
}
function filmCam() {
  const g = new THREE.Group(), blk = phys('#22262c', { roughness: 0.35, clearcoat: 0.6 }), metal = phys('#9aa6b2', { metalness: 0.85, roughness: 0.3 });
  const body = new THREE.Mesh(roundedBox(0.9, 0.9, 1.5, 0.1), blk); body.position.y = 2.7; g.add(body);
  const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.3, 0.6, 24), blk); lens.rotation.x = Math.PI / 2; lens.position.set(0, 2.7, 1.0); g.add(lens);
  const reels = [-0.35, 0.45].map((z) => { const r = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.1, 28), std('#3a3f46', { metalness: 0.6 })); r.rotation.z = Math.PI / 2; r.position.set(0, 3.55, z); g.add(r); return r; });
  [0, 2.1, 4.2].forEach((a) => { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 2.5, 8), metal); l.position.set(Math.sin(a) * 0.45, 1.2, Math.cos(a) * 0.45); l.rotation.set(Math.cos(a) * 0.18, 0, -Math.sin(a) * 0.18); g.add(l); });
  g.userData.reels = reels;
  return g;
}
function cctv() {
  const g = new THREE.Group(), w = phys('#eef2f5', { roughness: 0.4, clearcoat: 0.6 });
  const arm = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.12, 0.7), w); arm.position.set(0, 0, 0.35); g.add(arm);
  const body = new THREE.Mesh(roundedBox(0.5, 0.42, 1.0, 0.1), w); body.position.set(0, -0.15, 0.85); body.rotation.x = 0.6; g.add(body);
  const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.17, 0.08, 20), phys('#1b2430', { roughness: 0.2, clearcoat: 1 })); lens.rotation.x = Math.PI / 2 + 0.6; lens.position.set(0, -0.44, 1.32); g.add(lens);
  const led = new THREE.MeshStandardMaterial({ color: '#ff3b3b', emissive: '#ff2020', emissiveIntensity: 0 });
  const l = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 8), led); l.position.set(0.16, -0.02, 1.25); g.add(l);
  g.userData.led = led;
  return g;
}
function heart() {
  const s = new THREE.Shape(); s.moveTo(0, -0.3); s.bezierCurveTo(-0.5, 0.05, -0.28, 0.42, 0, 0.18); s.bezierCurveTo(0.28, 0.42, 0.5, 0.05, 0, -0.3);
  return new THREE.Mesh(new THREE.ShapeGeometry(s, 16), new THREE.MeshBasicMaterial({ color: '#ff5a8a', transparent: true, side: THREE.DoubleSide, toneMapped: false }));
}
const arcPos = (a, b, h, t, out) => out.lerpVectors(a, b, t).setY(a.y + (b.y - a.y) * t + Math.sin(t * Math.PI) * h);

export function makeBakery() {
  const set = makeSet('bakery', { fov: 30, shadow: 22, key: 1.7, keyColor: '#fff1dc', keyPos: [6, 16, 12], hemi: 1.05, sky: '#fffaf2', ground: '#c9b8a2', rim: 0.9, fog: ['#f7f1e8', 46, 110], S: { ...BK_CAM.wide, drift: 0.7 }, dragK: 0.3 });
  const S = set.S;
  Object.assign(S, { bake: 0, cust: 0, pay: 0, cafe: 0, iou: 0, van: 0, ads: 0, adm: 0, bank: 0, gov: 0, own: 0, sup: 0, photo: 0, flash: 0, cctv: 0, film: 0, work: 1 });
  for (let i = 0; i < 6; i++) S['r' + i] = 0;
  const sc = set.scene;
  [ST.kitchen, ST.counter, ST.ops, (ST.bank + ST.gov) / 2, ST.owners].forEach((x, i) => nightSpot(set, x, 0, { r: i === 3 ? 4.6 : 3.6, h: 12, k: 0.9 }));
  // piso de duela y muro de fondo
  const floorTex = canvasTex(1024, 512, (c, W, H) => { c.fillStyle = '#e9dccb'; c.fillRect(0, 0, W, H); for (let i = 0; i < 16; i++) { c.fillStyle = i % 2 ? 'rgba(160,120,80,.10)' : 'rgba(255,255,255,.12)'; c.fillRect(0, i * 32, W, 30); } for (let i = 0; i < 40; i++) { c.fillStyle = 'rgba(120,80,40,.12)'; c.fillRect(Math.random() * W, Math.floor(Math.random() * 16) * 32, 2, 30); } }, { repeat: true });
  floorTex.repeat.set(8, 4);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(120, 50), new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.7 })); floor.rotation.x = -Math.PI / 2; floor.position.x = 6; floor.receiveShadow = true; sc.add(floor);
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(120, 16), std('#f6eee2', { roughness: 0.9 })); wall.position.set(6, 8, -6.2); wall.receiveShadow = true; sc.add(wall);
  const wainscot = new THREE.Mesh(new THREE.BoxGeometry(120, 1.4, 0.1), std('#c99a62', { roughness: 0.7 })); wainscot.position.set(6, 0.7, -6.1); sc.add(wainscot);
  // ventanas con luz cálida (brillan de noche)
  const winM = new THREE.MeshStandardMaterial({ color: '#cfe3ef', roughness: 0.2, emissive: '#0c0a06' }); winM.userData.nightGlow = 1.2; winM.userData.nightGlowColor = '#ffcf7a';
  [-19, -9, 2, 13, 26].forEach((x) => { const f = new THREE.Mesh(new THREE.BoxGeometry(3.4, 2.6, 0.1), std('#8a5a32')); f.position.set(x, 4.4, -6.12); sc.add(f); const gl = new THREE.Mesh(new THREE.PlaneGeometry(3.0, 2.2), winM); gl.position.set(x, 4.4, -6.05); sc.add(gl); const bar = new THREE.Mesh(new THREE.BoxGeometry(0.08, 2.2, 0.06), std('#8a5a32')); bar.position.set(x, 4.4, -6.0); sc.add(bar); });
  // letrero principal y toldo
  const big = sign('La Espiga', 7.2, 1.7, { bg: '#5a3218', ink: '#FFE2A6', sub: 'panadería artesanal · desde el Año 1', fs: 150, glow: 0.9 }); big.position.set(-6, 7.6, -6.0); sc.add(big);
  const awn = canvasTex(512, 128, (c, W, H) => { for (let i = 0; i < 16; i++) { c.fillStyle = i % 2 ? '#fbf3e4' : '#D9434F'; c.fillRect(i * 32, 0, 32, H); } c.fillStyle = 'rgba(0,0,0,.12)'; c.fillRect(0, H - 14, W, 14); });
  const awning = new THREE.Mesh(new THREE.PlaneGeometry(16, 1.6), new THREE.MeshStandardMaterial({ map: awn, side: THREE.DoubleSide, roughness: 0.8 })); awning.position.set(-8, 6.3, -5.5); awning.rotation.x = 0.7; sc.add(awning);

  // ===== cocina (costo de ventas) =====
  const K = new THREE.Group(); K.position.x = ST.kitchen; sc.add(K);
  const ov = oven(); ov.position.set(-2.4, 0, -3.6); K.add(ov);
  const tb = table(3.2, 1.5); tb.position.set(1.4, 0, -1.6); K.add(tb);
  const dough = []; for (let i = 0; i < 4; i++) { const d = new THREE.Mesh(new THREE.SphereGeometry(0.24, 18, 12), std('#f3dfb8', { roughness: 0.8 })); d.scale.y = 0.7; d.position.set(0.4 + i * 0.5, 1.2, -1.4 + (i % 2) * 0.3); K.add(d); dough.push(d); }
  const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 1.3, 12), std('#c99a62')); pin.rotation.z = Math.PI / 2; pin.position.set(2.4, 1.15, -1.9); K.add(pin);
  const bowl = new THREE.Mesh(new THREE.SphereGeometry(0.36, 20, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), std('#e8eef2', { side: THREE.DoubleSide })); bowl.position.set(2.6, 1.45, -1.2); K.add(bowl);
  for (let i = 0; i < 3; i++) { const e = new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 10), std('#fbf3e6')); e.scale.y = 1.3; e.position.set(2.5 + i * 0.12, 1.32, -1.25 + (i % 2) * 0.1); K.add(e); }
  const butter = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.18, 0.26), std('#f7dc6f', { roughness: 0.5 })); butter.position.set(0.2, 1.17, -2.05); K.add(butter);
  const sacks = []; [[-0.9, 0.6], [-0.2, 1.0], [-0.6, 1.6]].forEach(([x, z], i) => { const s = sack('HARINA', '#e8dcc2'); s.scale.setScalar(1.15); s.position.set(-4.6 + x, i === 2 ? 1.15 : 0, z - 1.6); s.rotation.y = 0.3 * i; K.add(s); sacks.push(s); });
  const fresh = tray(breadMix(6)); fresh.position.set(-2.4, 0.1, -1.9); fresh.scale.setScalar(1.2); K.add(fresh);
  const baker = roleValu('baker', 2.7, 34); baker.root.position.set(1.4, 0, -0.1); baker.root.rotation.y = -0.15; K.add(baker.root);
  const sup = roleValu('supplier', 2.5, 28); sup.root.position.set(-5.3, 0, 1.4); sup.root.rotation.y = 0.6; K.add(sup.root);
  const supSack = sack('HARINA', '#e8dcc2'); supSack.scale.setScalar(0.8); supSack.position.set(-4.3, 0, 1.8); K.add(supSack);
  const invoice = paper('FACTURA', 'proveedor de harina', '#fff8e6'); invoice.scale.setScalar(0.85); invoice.position.set(-4.7, 2.6, 2.2); K.add(invoice);

  // ===== mostrador (ventas) =====
  const C = new THREE.Group(); C.position.x = ST.counter; sc.add(C);
  const front = canvasTex(1024, 256, (c, W, H) => { c.fillStyle = '#b98345'; c.fillRect(0, 0, W, H); for (let i = 0; i < 6; i++) { c.strokeStyle = 'rgba(90,50,20,.35)'; c.lineWidth = 6; roundRectPath(c, 20 + i * 168, 30, 148, H - 60, 14); c.stroke(); } });
  const counter = new THREE.Mesh(new THREE.BoxGeometry(6.4, 1.2, 1.4), [std('#a8763e'), std('#a8763e'), std('#f3efe8', { roughness: 0.3 }), std('#a8763e'), new THREE.MeshStandardMaterial({ map: front, roughness: 0.7 }), std('#a8763e')]); counter.position.set(0, 0.6, -1.3); counter.castShadow = true; C.add(counter);
  const glassCase = new THREE.Mesh(roundedBox(5.4, 1.1, 1.05, 0.05), new THREE.MeshPhysicalMaterial({ color: '#ffffff', transparent: true, opacity: 0.18, roughness: 0.05, transmission: 0, clearcoat: 1, depthWrite: false })); glassCase.position.set(-0.4, 1.78, -1.3); C.add(glassCase);
  const shelfIn = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.04, 0.95), std('#f3efe8')); shelfIn.position.set(-0.4, 1.75, -1.3); C.add(shelfIn);
  breadMix(10).forEach((b, i) => { b.position.set(-2.8 + (i % 5) * 1.1, i < 5 ? 1.24 : 1.79, -1.3 + (i < 5 ? 0.1 : -0.1)); C.add(b); });
  const reg = register(); reg.position.set(2.5, 1.2, -1.3); reg.rotation.y = -0.25; C.add(reg);
  // anaquel de la pared: inventarios
  const shelf = new THREE.Group(); shelf.position.set(-0.4, 0, -5.4); C.add(shelf);
  [1.6, 2.7, 3.8].forEach((y, k) => { const s = new THREE.Mesh(new THREE.BoxGeometry(6.6, 0.12, 0.8), std('#a8763e')); s.position.y = y; shelf.add(s); breadMix(7).forEach((b, i) => { b.position.set(-2.9 + i * 0.95, y + 0.06, 0.05); b.scale.multiplyScalar(1.1); shelf.add(b); }); });
  const sellers = [roleValu('seller', 2.5, 30), roleValu('seller', 2.5, 30)]; sellers[0].root.position.set(-1.8, 0, -3.0); sellers[1].root.position.set(1.4, 0, -3.0); sellers.forEach((v) => C.add(v.root));
  // clientes en fila
  const cust = [0, 1, 2].map((i) => { const v = miniValu({ seg: 26 }); v.root.scale.setScalar(2.3 / 4.82); v.root.rotation.y = Math.PI; C.add(v.root); return v; });
  const custCoins = [0, 1, 2].map(() => { const c = coin('$', { r: 0.22, th: 0.06 }); c.rotation.x = Math.PI / 2; C.add(c); c.visible = false; return c; });
  const cafe = roleValu('cafe', 2.5, 30); cafe.root.position.set(5.6, 0, 1.6); cafe.root.rotation.y = -0.7; C.add(cafe.root);
  const box = new THREE.Mesh(roundedBox(1.3, 0.8, 0.9, 0.05), std('#f2e2c8', { roughness: 0.8 })); box.position.set(4.6, 0.4, 2.3); C.add(box);
  const boxLbl = sign('200 conchas', 1.2, 0.32, { bg: '#fbf3e4', ink: '#7a4a2a', border: '#D9A441', fs: 100, glow: 0.2 }); boxLbl.position.set(4.6, 0.45, 2.76); C.add(boxLbl);
  const iou = paper('PAGARÉ', 'paga en 30 días', '#fff2d0'); iou.scale.setScalar(0.9); iou.position.set(5.3, 2.7, 2.2); C.add(iou);

  // ===== operación =====
  const O = new THREE.Group(); O.position.x = ST.ops; sc.add(O);
  const vn = van(); vn.position.set(-3.6, 0, 1.2); O.add(vn);
  const driver = roleValu('driver', 2.4, 28); driver.root.position.set(-5.9, 0, 2.6); driver.root.rotation.y = 0.5; O.add(driver.root);
  const pkg = new THREE.Mesh(roundedBox(0.7, 0.5, 0.5, 0.04), std('#e2c49a')); pkg.position.set(-5.4, 1.1, 3.0); O.add(pkg);
  const board = new THREE.Group(); board.position.set(1.6, 0, -2.6); O.add(board);
  const poster = sign('¡Pan calientito!', 3.4, 2.0, { bg: '#E0457E', ink: '#ffffff', border: '#ffd2e2', sub: 'La Espiga · 2 × 1 los martes', fs: 120, glow: 0.8 }); poster.position.y = 2.9; board.add(poster);
  [-1.3, 1.3].forEach((x) => { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.0, 8), std('#6b4a33')); p.position.set(x, 1.0, -0.1); board.add(p); });
  const mkt = roleValu('marketing', 2.4, 28); mkt.root.position.set(0.3, 0, -0.4); mkt.root.rotation.y = 0.35; O.add(mkt.root);
  const mega = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.7, 20, 1, true), std('#ffffff', { side: THREE.DoubleSide })); mega.position.set(0.95, 1.9, 0.1); mega.rotation.z = -1.1; O.add(mega);
  const phone = new THREE.Mesh(roundedBox(0.7, 1.25, 0.08, 0.06), phys('#1d232b', { roughness: 0.3 })); phone.position.set(3.2, 2.2, -1.4); phone.rotation.y = -0.3; O.add(phone);
  const hearts = Array.from({ length: 6 }, () => { const h = heart(); h.scale.setScalar(0.6); O.add(h); return h; });
  const desk = table(2.6, 1.3); desk.position.set(5.6, 0, -0.9); O.add(desk);
  for (let i = 0; i < 5; i++) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.04, 1.0), std('#fbfbf7')); p.position.set(5.0, 1.1 + i * 0.045, -0.9); p.rotation.y = (i % 2) * 0.1; O.add(p); }
  const calc = new THREE.Mesh(roundedBox(0.45, 0.06, 0.6, 0.02), std('#2a3440')); calc.position.set(6.1, 1.1, -0.7); O.add(calc);
  const admin = roleValu('admin', 2.4, 28); admin.root.position.set(5.6, 0, -2.3); O.add(admin.root);
  const rent = paper('RENTA', 'del local', '#e8f3fb', '#16324f', 0.8, 1.0); rent.position.set(4.6, 3.2, -0.6); O.add(rent);
  const bulbM = new THREE.MeshStandardMaterial({ color: '#fff3c4', emissive: '#ffd34d', emissiveIntensity: 0.3 });
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.34, 20, 14), bulbM); bulb.position.set(6.6, 3.3, -0.6); O.add(bulb);

  // ===== banco y gobierno =====
  const bank = bankBuilding(); bank.position.set(ST.bank, 0, -3.0); sc.add(bank);
  const banker = roleValu('banker', 2.5, 30); banker.root.position.set(ST.bank, 0, 0.8); sc.add(banker.root);
  const gov = govBuilding(); gov.scale.setScalar(1.7); gov.position.set(ST.gov, 0, -3.0); sc.add(gov);
  const govV = roleValu('gov', 2.5, 30); govV.root.position.set(ST.gov, 0, 0.8); sc.add(govV.root);
  const taxSign = sign('Impuestos 30 %', 2.2, 0.48, { bg: '#5a2230', ink: '#fff', border: '#f2b8c4', fs: 96, glow: 0.6 }); taxSign.position.set(ST.gov, 4.9, -1.8); sc.add(taxSign);
  const intSign = sign('Intereses', 2.0, 0.48, { bg: '#2d4a63', ink: '#fff', border: '#bfe0f5', fs: 104, glow: 0.6 }); intSign.position.set(ST.bank, 4.9, -1.8); sc.add(intSign);
  // ===== dueños =====
  const sf = safe(); sf.position.set(ST.owners, 0, -1.6); sc.add(sf);
  const owners = [roleValu('owner', 2.5, 30), roleValu('owner', 2.5, 30)]; owners[0].root.position.set(ST.owners - 2.0, 0, 0.6); owners[0].root.rotation.y = 0.4; owners[1].root.position.set(ST.owners + 2.0, 0, 0.6); owners[1].root.rotation.y = -0.4; owners.forEach((v) => sc.add(v.root));

  // ===== cámaras (foto y seguridad) =====
  const cam = camera3(); cam.position.set(-6, 0, 9); cam.rotation.y = Math.PI; sc.add(cam);
  const cc = cctv(); cc.position.set(ST.counter + 3.6, 5.2, -6.0); cc.rotation.y = -0.23; cc.scale.setScalar(1.7); sc.add(cc);
  // cono de visión: la cámara de seguridad vigila la caja
  cc.updateMatrixWorld(true);
  const lensW = cc.localToWorld(new THREE.Vector3(0, -0.44, 1.36)), regW = new THREE.Vector3(ST.counter + 2.5, 1.75, -1.3);
  const coneLen = lensW.distanceTo(regW), coneGeo = new THREE.ConeGeometry(1.15, coneLen, 40, 1, true); coneGeo.translate(0, -coneLen / 2, 0);
  const coneMat = new THREE.MeshBasicMaterial({ color: '#20B486', transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide, toneMapped: false });
  const ccCone = new THREE.Mesh(coneGeo, coneMat); ccCone.position.copy(lensW); ccCone.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), regW.clone().sub(lensW).normalize()); ccCone.visible = false; ccCone.userData.noNight = true; sc.add(ccCone);
  const ccSpot = new THREE.Mesh(new THREE.RingGeometry(0.75, 1.05, 48), new THREE.MeshBasicMaterial({ color: '#20B486', transparent: true, opacity: 0, depthWrite: false, toneMapped: false })); ccSpot.rotation.x = -Math.PI / 2; ccSpot.position.set(regW.x, 1.83, regW.z); ccSpot.visible = false; ccSpot.userData.noNight = true; sc.add(ccSpot);
  const film = filmCam(); film.position.set(-15, 0, 9); film.rotation.y = Math.PI + 0.25; sc.add(film);

  // monedas que viajan (pagos)
  const flyers = Array.from({ length: 10 }, () => { const c = coin('$', { r: 0.26, th: 0.07 }); c.visible = false; sc.add(c); return c; });
  // anillos de estación
  const ringXs = [ST.counter, ST.kitchen, ST.ops, ST.bank, ST.gov, ST.owners];
  const ringCols = ['#E0457E', '#D9A441', '#1A84C4', '#2d7fc4', '#a8324a', '#2E8B57'];
  const rings = ringXs.map((x, i) => { const m = new THREE.Mesh(new THREE.RingGeometry(i >= 3 ? 2.2 : 3.4, i >= 3 ? 2.35 : 3.55, 64), new THREE.MeshBasicMaterial({ color: ringCols[i], transparent: true, opacity: 0, depthWrite: false, toneMapped: false })); m.rotation.x = -Math.PI / 2; m.position.set(x, 0.03, i >= 3 ? 0.8 : 0.4); m.userData.noNight = true; sc.add(m); return m; });

  // etiquetas
  const L = (html, pos, p, cls = 'light') => addLabel(set, html, pos, p, cls);
  L('<b>Ventas</b><small>clientes que pagan</small>', new THREE.Vector3(ST.counter - 1.0, 3.1, 0.2), 'l_sales');
  L('<b>Costo de ventas</b><small>harina, huevo, mantequilla y horno</small>', new THREE.Vector3(ST.kitchen + 1.2, 3.9, -0.6), 'l_cost');
  L('<b>Cuenta por cobrar</b><small>la cafetería paga en 30 días</small>', new THREE.Vector3(ST.counter + 5.3, 3.6, 2.2), 'l_cxc');
  L('<b>Transporte</b><small>gasolina y mantenimiento</small>', new THREE.Vector3(ST.ops - 3.6, 3.4, 1.2), 'l_trans');
  L('<b>Marketing</b><small>carteles y redes</small>', new THREE.Vector3(ST.ops + 1.6, 3.8, -2.6), 'l_mkt');
  L('<b>Administración</b><small>renta, luz y sueldos de oficina</small>', new THREE.Vector3(ST.ops + 5.6, 4.2, -0.9), 'l_adm');
  L('<b>Intereses</b><small>el banco cobra por el préstamo del horno</small>', new THREE.Vector3(ST.bank, 3.6, 0.6), 'l_int');
  L('<b>Impuestos</b><small>el gobierno cobra 30 % de la utilidad</small>', new THREE.Vector3(ST.gov, 3.6, 0.6), 'l_tax');
  L('<b>Utilidad neta</b><small>lo que queda para los dueños</small>', new THREE.Vector3(ST.owners + 3.2, 2.6, 0), 'l_net');
  L('<b>Efectivo</b><small>la caja</small>', new THREE.Vector3(ST.counter + 2.5, 2.9, -1.3), 'l_cash');
  L('<b>Inventarios</b><small>harina y pan en anaquel</small>', new THREE.Vector3(ST.counter - 0.4, 3.9, -5.4), 'l_inv');
  L('<b>Propiedad, planta y equipo</b><small>horno, camioneta y local</small>', new THREE.Vector3(ST.kitchen + 0.5, 4.2, -3.6), 'l_ppe');
  L('<b>Cuenta por pagar</b><small>factura del proveedor</small>', new THREE.Vector3(ST.kitchen - 4.7, 3.8, 2.2), 'l_cxp');
  L('<b>Deuda con el banco</b><small>préstamo del horno</small>', new THREE.Vector3(ST.bank, 3.6, 0.6), 'l_debt');
  L('<b>Capital contable</b><small>lo que pusieron los socios + utilidades retenidas</small>', new THREE.Vector3(ST.owners + 3.2, 2.6, 0), 'l_cap');
  L('<b>Camioneta</b><small>también es activo</small>', new THREE.Vector3(ST.ops - 3.6, 3.4, 1.2), 'l_van');
  L('<b>Depreciación</b><small>el horno y la camioneta se desgastan un poco cada año</small>', new THREE.Vector3(ST.kitchen + 0.5, 4.2, -3.6), 'l_dep');
  L('<b>Hornean</b><small>la cocina</small>', new THREE.Vector3(ST.kitchen + 1.4, 3.5, -0.1), 'l_rb');
  L('<b>Venden</b><small>el mostrador</small>', new THREE.Vector3(ST.counter - 0.2, 3.3, -3.0), 'l_rs');
  L('<b>Reparte</b><small>la camioneta</small>', new THREE.Vector3(ST.ops - 5.9, 3.2, 2.6), 'l_rd');
  L('<b>Marketing</b><small>carteles y redes</small>', new THREE.Vector3(ST.ops + 0.3, 3.2, -0.4), 'l_rm');
  L('<b>Lleva las cuentas</b><small>la oficina</small>', new THREE.Vector3(ST.ops + 5.6, 3.2, -2.3), 'l_ra');

  const _a = new THREE.Vector3(), _b = new THREE.Vector3(), _p = new THREE.Vector3();
  const REG = new THREE.Vector3(ST.counter + 2.5, 2.2, -1.3);
  set.update = (time) => {
    const bake = clamp(S.bake), work = clamp(S.work);
    // horno y cocina
    ov.userData.glow.emissiveIntensity = 0.25 + bake * (1.6 + Math.sin(time * 3.1) * 0.25);
    baker.armR.rotation.z = baker.armR.userData.rest + Math.max(0, Math.sin(time * 4.2)) * 0.5 * work;
    baker.armL.rotation.z = baker.armL.userData.rest - Math.max(0, Math.sin(time * 4.2 + 1.6)) * 0.5 * work;
    dough.forEach((d, i) => { d.scale.y = 0.7 + Math.sin(time * 4.2 + i) * 0.06 * work; });
    // proveedor con factura
    const sp = clamp(S.sup); sup.root.visible = supSack.visible = invoice.visible = sp > 0.01;
    if (sp > 0.01) { sup.root.scale.setScalar((2.5 / 4.82) * back(sp)); invoice.scale.setScalar(0.85 * back(sp)); invoice.position.y = 2.6 + Math.sin(time * 1.6) * 0.06; sup.armR.rotation.z = sup.armR.userData.rest + 1.1 * sp; }
    // vendedores saludan
    sellers.forEach((v, i) => { v.armR.rotation.z = v.armR.userData.rest + (Math.sin(time * 2 + i * 2) > 0.6 ? 0.9 : 0) * work; v.root.rotation.y = Math.sin(time * 0.5 + i) * 0.15; });
    // clientes: entran en fila (S.cust) y pagan (S.pay)
    const cu = clamp(S.cust), pay = clamp(S.pay);
    cust.forEach((v, i) => {
      const k = clamp(cu * 1.6 - i * 0.3); v.root.visible = k > 0.001;
      const z = 6.5 - k * (4.6 - i * 1.25), x = 1.2 + i * 0.25;
      v.root.position.set(x, Math.abs(Math.sin(time * 6 + i)) * 0.06 * (k > 0 && k < 1 ? 1 : 0), z);
      v.armR.rotation.z = v.armR.userData.rest + (pay > 0.05 && i === 0 ? 1.1 : 0);
      const c = custCoins[i], pk = clamp(pay * 3 - i);
      c.visible = pk > 0.01 && pk < 0.99;
      if (c.visible) { _a.set(x, 2.0, z - 0.4); _b.set(2.5, 2.2, -1.3); arcPos(_a, _b, 1.2, pk, c.position); c.rotation.y = time * 8; }
    });
    reg.userData.drawer.position.z = 0.05 + Math.min(1, pay * 3) * (1 - smooth(0.9, 1, pay)) * 0.45;
    // cafetería y pagaré
    const cf = clamp(S.cafe); cafe.root.visible = box.visible = boxLbl.visible = cf > 0.01;
    if (cf > 0.01) { cafe.root.scale.setScalar((2.5 / 4.82) * back(cf)); box.scale.setScalar(back(cf)); boxLbl.scale.setScalar(back(cf)); }
    const io = clamp(S.iou); iou.visible = io > 0.01; if (iou.visible) { iou.scale.setScalar(0.9 * back(io)); iou.rotation.y = Math.sin(time * 1.2) * 0.18; iou.position.y = 2.7 + Math.sin(time * 1.7) * 0.07; }
    // camioneta: sale a repartir y regresa
    const vv = clamp(S.van), go = Math.sin(vv * Math.PI);
    vn.position.x = -3.6 + go * 5.5; vn.userData.wheels.forEach((w) => { w.rotation.z = -vv * 26; });
    driver.root.visible = pkg.visible = vv < 0.08 || vv > 0.92;
    // marketing: corazones que suben
    const ad = clamp(S.ads);
    hearts.forEach((h, i) => { const ph = (time * 0.45 + i / hearts.length) % 1; h.visible = ad > 0.02; h.position.set(3.2 + Math.sin(ph * 6 + i) * 0.5, 2.6 + ph * 2.4, -1.3); h.material.opacity = ad * Math.sin(ph * Math.PI); h.lookAt(set.camera.position); });
    mkt.armR.rotation.z = mkt.armR.userData.rest + ad * 1.3; mega.visible = ad > 0.02; mega.scale.setScalar(Math.max(0.001, back(ad)));
    // oficina
    const am = clamp(S.adm); rent.visible = am > 0.01; bulb.visible = am > 0.01;
    if (am > 0.01) { rent.scale.setScalar(back(am)); rent.position.y = 3.2 + Math.sin(time * 1.5) * 0.08; bulb.scale.setScalar(back(am)); bulbM.emissiveIntensity = 0.6 + Math.sin(time * 5) * 0.2; }
    admin.armR.rotation.z = admin.armR.userData.rest + Math.max(0, Math.sin(time * 3.5)) * 0.3 * work;
    // monedas que viajan: banco, gobierno y dueños
    const legs = [[S.bank, ST.bank, 0], [S.gov, ST.gov, 3], [S.own, ST.owners, 6]];
    flyers.forEach((c) => (c.visible = false));
    legs.forEach(([v, x, off]) => {
      const k = clamp(v);
      for (let j = 0; j < 3; j++) { const c = flyers[off + j], p = clamp(k * 1.8 - j * 0.3); if (p <= 0.01 || p >= 0.99) continue; c.visible = true; _a.copy(REG); _b.set(x, 2.4, -0.6); arcPos(_a, _b, 5, p, c.position); c.rotation.set(time * 6, time * 4, 0); }
    });
    banker.armR.rotation.z = banker.armR.userData.rest + clamp(S.bank * 3) * 1.0;
    govV.armR.rotation.z = govV.armR.userData.rest + clamp(S.gov * 3) * 1.0;
    owners.forEach((v, i) => { const o = clamp(S.own); v.armR.rotation.z = v.armR.userData.rest + o * (1.2 + Math.sin(time * 6 + i) * 0.2); v.armL.rotation.z = v.armL.userData.rest - o * (1.2 + Math.sin(time * 6 + i + 1) * 0.2); v.root.position.y = o > 0.9 ? Math.abs(Math.sin(time * 5 + i)) * 0.2 : 0; });
    // cámara de fotos y flash · cámara de seguridad
    const ph = clamp(S.photo); cam.visible = ph > 0.01; if (cam.visible) cam.scale.setScalar(back(ph));
    cam.userData.flash.emissiveIntensity = clamp(S.flash) * 6;
    const cv = clamp(S.cctv); cc.visible = cv > 0.01; cc.userData.led.emissiveIntensity = cv * (Math.sin(time * 6) > 0 ? 3 : 0.4);
    ccCone.visible = ccSpot.visible = cv > 0.01; coneMat.opacity = cv * (0.16 + Math.sin(time * 2.4) * 0.04); ccSpot.material.opacity = cv * (0.55 + Math.sin(time * 4) * 0.2); ccSpot.scale.setScalar(1 + ((time * 0.6) % 1) * 0.25);
    const fm = clamp(S.film); film.visible = fm > 0.01; if (film.visible) { film.scale.setScalar(back(fm)); film.userData.reels.forEach((r, i) => { r.rotation.x = time * (i ? 2.4 : 1.8); }); }
    // anillos de estación
    rings.forEach((r, i) => { r.material.opacity = clamp(S['r' + i]) * (0.55 + Math.sin(time * 3) * 0.15); });
  };
  return set;
}
