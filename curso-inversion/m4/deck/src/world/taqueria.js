// Set «taqueria»: Taquería El Buen Sazón, de noche. Puesto con toldo, trompo que gira, comal con vapor,
// salsas, papel picado y foquitos. Parámetros: lights (foquitos), steam (vapor), crowd (clientes), cook (taquero trabaja)
import { THREE, makeSet, nightSpot, canvasTex, roundRectPath, roundedBox, std, phys, clamp, back, prng } from './kit.js';
import { FT, FS } from './props.js';
import { roleValu, miniValu } from './valuModel.js';

export const TQ_CAM = {
  front: { az: 0, el: 9, dist: 21, tx: 0, ty: 2.8, tz: 0, shift: 0 },
  side: { az: 28, el: 10, dist: 17, tx: 0.5, ty: 2.4, tz: 0, shift: 0 },
  left: { az: -24, el: 8, dist: 16, tx: -1.2, ty: 2.6, tz: 0, shift: 0 },
  close: { az: 10, el: 6, dist: 11, tx: -1.6, ty: 2.5, tz: 0.4, shift: 0 },
};

function trompo() {
  const g = new THREE.Group();
  const spit = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 3.2, 10), phys('#b9c2cc', { metalness: 0.9, roughness: 0.25 })); spit.position.y = 1.6; g.add(spit);
  const meatT = canvasTex(256, 256, (c, w) => { c.fillStyle = '#b8401c'; c.fillRect(0, 0, w, w); for (let i = 0; i < 40; i++) { c.fillStyle = i % 2 ? 'rgba(255,140,60,.45)' : 'rgba(110,30,10,.35)'; c.fillRect(0, i * 6.4, w, 3 + Math.random() * 3); } for (let i = 0; i < 300; i++) { c.fillStyle = `rgba(60,15,5,${Math.random() * 0.35})`; c.fillRect(Math.random() * w, Math.random() * w, 3, 3); } }, { repeat: true });
  const pts = [[0.05, 0], [0.62, 0.1], [0.78, 0.5], [0.8, 1.0], [0.72, 1.6], [0.56, 2.1], [0.3, 2.35], [0.05, 2.4]].map(([x, y]) => new THREE.Vector2(x, y));
  const meat = new THREE.Mesh(new THREE.LatheGeometry(pts, 36), new THREE.MeshStandardMaterial({ map: meatT, roughness: 0.55, emissive: '#5a1404', emissiveIntensity: 0.25 })); meat.position.y = 0.35; g.add(meat);
  const pine = new THREE.Group(); pine.position.y = 2.95; g.add(pine);
  const pb = new THREE.Mesh(new THREE.SphereGeometry(0.28, 18, 12), std('#f2c14e', { roughness: 0.6 })); pb.scale.y = 1.2; pine.add(pb);
  for (let i = 0; i < 6; i++) { const l = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.5, 6), std('#4f8a3a')); l.position.set(Math.cos(i) * 0.08, 0.42, Math.sin(i) * 0.08); l.rotation.set(Math.sin(i) * 0.4, 0, Math.cos(i) * 0.4); pine.add(l); }
  const heater = new THREE.Mesh(new THREE.BoxGeometry(0.2, 2.4, 1.2), new THREE.MeshStandardMaterial({ color: '#3a1006', emissive: '#ff5a1a', emissiveIntensity: 1.4 })); heater.position.set(-1.0, 1.55, 0); g.add(heater);
  g.userData.meat = meat;
  return g;
}
function taco(col = '#f0d9a0') {
  const g = new THREE.Group();
  const t = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.04, 24, 1, false, 0, Math.PI), std(col, { roughness: 0.8, side: THREE.DoubleSide })); t.rotation.z = Math.PI / 2; t.position.y = 0.04; g.add(t);
  const f = new THREE.Mesh(new THREE.CapsuleGeometry(0.09, 0.42, 4, 8), std('#b8401c')); f.rotation.z = Math.PI / 2; f.position.y = 0.12; g.add(f);
  const ci = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.05, 0.12), std('#5aa84a')); ci.position.y = 0.2; g.add(ci);
  return g;
}
function bowl(col) {
  const g = new THREE.Group();
  const b = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.2, 0.22, 24), std('#5a4a3e', { roughness: 0.9 })); b.position.y = 0.11; g.add(b);
  const s = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.27, 0.02, 24), std(col, { roughness: 0.3 })); s.position.y = 0.21; g.add(s);
  return g;
}
export function makeTaqueria() {
  const set = makeSet('taqueria', { fov: 30, shadow: 12, key: 1.5, keyColor: '#ffe2c4', keyPos: [4, 12, 9], hemi: 1.0, sky: '#fff3e6', ground: '#b89a80', rim: 1.0, fog: ['#f6ece2', 40, 90], S: { ...TQ_CAM.front, drift: 0.8 }, dragK: 0.3 });
  const S = set.S, sc = set.scene;
  Object.assign(S, { lights: 1, steam: 1, crowd: 1, cook: 1 });
  nightSpot(set, 0, 0.5, { r: 5.5, h: 13, k: 1 });
  const cob = canvasTex(512, 512, (c, w) => { c.fillStyle = '#8f8478'; c.fillRect(0, 0, w, w); const r = prng(3); for (let i = 0; i < 16; i++) for (let j = 0; j < 16; j++) { c.fillStyle = `hsl(28,${10 + r() * 10}%,${42 + r() * 14}%)`; roundRectPath(c, i * 32 + 2 + (j % 2) * 16, j * 32 + 2, 28, 28, 8); c.fill(); } }, { repeat: true });
  cob.repeat.set(16, 8);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(120, 60), new THREE.MeshStandardMaterial({ map: cob, roughness: 0.85 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; sc.add(floor);
  const adobe = canvasTex(512, 256, (c, w, h) => { c.fillStyle = '#e8a86a'; c.fillRect(0, 0, w, h); for (let i = 0; i < 500; i++) { c.fillStyle = `rgba(${Math.random() < 0.5 ? '255,230,200' : '150,80,40'},${Math.random() * 0.12})`; c.fillRect(Math.random() * w, Math.random() * h, 4, 4); } c.fillStyle = '#2E8B8B'; c.fillRect(0, h - 40, w, 40); }, { repeat: true });
  adobe.repeat.set(8, 1);
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(120, 14), new THREE.MeshStandardMaterial({ map: adobe, roughness: 0.95 })); wall.position.set(0, 7, -6); sc.add(wall);
  // letrero
  const signT = canvasTex(1024, 300, (c, W, H) => { c.fillStyle = '#7a2a10'; roundRectPath(c, 8, 8, W - 16, H - 16, 40); c.fill(); c.strokeStyle = '#FFD27A'; c.lineWidth = 12; roundRectPath(c, 24, 24, W - 48, H - 48, 28); c.stroke(); c.fillStyle = '#FFE2A6'; c.font = FT(124); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('El Buen Sazón', W / 2, H * 0.44); c.font = FS(40, 700); c.fillStyle = '#FFD27A'; c.fillText('taquería · desde el Año 1', W / 2, H * 0.78); });
  const signM = new THREE.MeshStandardMaterial({ map: signT, emissive: '#1c1c1c', emissiveMap: signT }); signM.userData.nightGlow = 0.9;
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(7, 2.05), signM); sign.position.set(0, 7.2, -5.9); sc.add(sign);
  // puesto
  const front = canvasTex(1024, 256, (c, W, H) => { const cols = ['#E0457E', '#F2C14E', '#2E9E7A', '#1A84C4', '#EE7F35']; for (let i = 0; i < 16; i++) { c.fillStyle = cols[i % 5]; c.fillRect(i * 64, 0, 64, H); } c.fillStyle = 'rgba(255,255,255,.85)'; c.font = FT(90); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('tacos · tacos · tacos', W / 2, H / 2 + 4); });
  const counter = new THREE.Mesh(new THREE.BoxGeometry(7, 1.3, 1.6), [std('#7a4a2a'), std('#7a4a2a'), std('#cfd6dc', { metalness: 0.5, roughness: 0.3 }), std('#7a4a2a'), new THREE.MeshStandardMaterial({ map: front, roughness: 0.7 }), std('#7a4a2a')]);
  counter.position.set(0, 0.65, 0.4); counter.castShadow = true; sc.add(counter);
  const awnT = canvasTex(512, 128, (c, W, H) => { for (let i = 0; i < 16; i++) { c.fillStyle = i % 2 ? '#fff6ea' : '#EE7F35'; c.fillRect(i * 32, 0, 32, H); } for (let i = 0; i < 16; i++) { c.fillStyle = i % 2 ? '#fff6ea' : '#EE7F35'; c.beginPath(); c.arc(i * 32 + 16, H - 4, 16, 0, Math.PI); c.fill(); } });
  const awning = new THREE.Mesh(new THREE.PlaneGeometry(8.4, 1.8), new THREE.MeshStandardMaterial({ map: awnT, side: THREE.DoubleSide, roughness: 0.8 })); awning.position.set(0, 4.9, 0.6); awning.rotation.x = -0.65; sc.add(awning);
  [-3.9, 3.9].forEach((x) => { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 4.6, 10), std('#5a3a22')); p.position.set(x, 2.3, 1.15); sc.add(p); const q = p.clone(); q.position.z = -0.9; q.scale.y = 1.15; q.position.y = 2.65; sc.add(q); });
  const tr = trompo(); tr.position.set(-2.0, 1.3, -0.3); sc.add(tr);
  const comal = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.0, 0.08, 40), phys('#2a2a2e', { metalness: 0.6, roughness: 0.4 })); comal.position.set(1.4, 1.36, 0.2); sc.add(comal);
  const r = prng(7);
  for (let i = 0; i < 5; i++) { const tt = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.02, 24), std('#f0d9a0', { roughness: 0.8 })); const a = i * 1.25; tt.position.set(1.4 + Math.cos(a) * 0.5, 1.42, 0.2 + Math.sin(a) * 0.5); sc.add(tt); }
  [['#c0392b', -0.4], ['#2E9E7A', 0.3], ['#EE7F35', 1.0]].forEach(([col, x]) => { const b = bowl(col); b.position.set(x + 2.6, 1.3, 0.9); sc.add(b); });
  [[-0.6, 0.95], [0.4, 1.0]].forEach(([x, z]) => { const pl = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.45, 0.06, 28), std('#f7f4ee')); pl.position.set(x, 1.33, z); sc.add(pl); for (let k = 0; k < 3; k++) { const t = taco(); t.position.set(x - 0.25 + k * 0.25, 1.36, z); t.rotation.y = 0.4; t.scale.setScalar(0.85); sc.add(t); } });
  // vapor
  const steamT = canvasTex(64, 64, (c, W) => { const g = c.createRadialGradient(W / 2, W / 2, 0, W / 2, W / 2, W / 2); g.addColorStop(0, 'rgba(255,255,255,.55)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, W, W); });
  const puffs = Array.from({ length: 14 }, (_, i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: steamT, transparent: true, depthWrite: false })); m.userData = { ph: i / 14, x: (r() - 0.5) * 1.2 }; sc.add(m); return m; });
  // taquero y clientes
  const taquero = roleValu('taquero', 2.7, 30); taquero.root.position.set(0, 0, -1.3); sc.add(taquero.root);
  const crowd = [];
  [[-2.6, 2.7, 0.25], [-0.6, 2.8, -0.1], [2.4, 2.7, -0.3]].forEach(([x, z, ry], i) => {
    const stool = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.34, 0.9, 20), std(['#E0457E', '#F2C14E', '#1A84C4'][i])); stool.position.set(x, 0.45, z); sc.add(stool);
    const v = miniValu({ seg: 24 }); v.root.scale.setScalar(2.2 / 4.82); v.root.position.set(x, 0.9, z); v.root.rotation.y = Math.PI + ry; sc.add(v.root); crowd.push(v);
  });
  // papel picado y foquitos
  const cols = ['#E0457E', '#F2C14E', '#2E9E7A', '#1A84C4', '#EE7F35', '#9b59b6'];
  const flags = [];
  for (let i = 0; i < 18; i++) { const x = -7 + i * 0.82, y = 6.2 - Math.sin((i / 17) * Math.PI) * 0.6; const f = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.7), new THREE.MeshStandardMaterial({ map: canvasTex(64, 72, (c, W, H) => { c.fillStyle = cols[i % 6]; c.fillRect(0, 0, W, H); c.fillStyle = 'rgba(0,0,0,0)'; c.globalCompositeOperation = 'destination-out'; for (let k = 0; k < 6; k++) { c.beginPath(); c.arc(10 + (k % 3) * 22, 18 + Math.floor(k / 3) * 26, 6, 0, 7); c.fill(); } c.beginPath(); c.moveTo(0, H); c.lineTo(W / 4, H - 10); c.lineTo(W / 2, H); c.lineTo((3 * W) / 4, H - 10); c.lineTo(W, H); c.fill(); }), transparent: true, side: THREE.DoubleSide, alphaTest: 0.1 })); f.position.set(x, y - 0.38, 2.2); sc.add(f); flags.push(f); }
  const bulbs = [];
  const bulbM = new THREE.MeshStandardMaterial({ color: '#fff3c4', emissive: '#ffb84d', emissiveIntensity: 0.6 }); bulbM.userData.nightGlow = 2.2; bulbM.userData.nightGlowColor = '#ffbf5a';
  for (let i = 0; i < 24; i++) { const t = i / 23, x = -8 + t * 16, y = 5.6 - Math.sin(t * Math.PI) * 0.9; const b = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8), bulbM); b.position.set(x, y, 3.0); sc.add(b); bulbs.push(b); }
  const haloT = canvasTex(64, 64, (c, W) => { const g = c.createRadialGradient(W / 2, W / 2, 0, W / 2, W / 2, W / 2); g.addColorStop(0, 'rgba(255,190,90,.9)'); g.addColorStop(1, 'rgba(255,190,90,0)'); c.fillStyle = g; c.fillRect(0, 0, W, W); });
  const halos = bulbs.map((b) => { const h = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.9), new THREE.MeshBasicMaterial({ map: haloT, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false })); h.position.copy(b.position); sc.add(h); return h; });
  set.update = (time) => {
    tr.userData.meat.rotation.y = time * 0.6;
    const ck = clamp(S.cook);
    taquero.armR.rotation.z = taquero.armR.userData.rest + (0.6 + Math.sin(time * 6) * 0.35) * ck;
    taquero.head.rotation.y = Math.sin(time * 0.8) * 0.2;
    const st = clamp(S.steam);
    puffs.forEach((p) => { const u = (time * 0.25 + p.userData.ph) % 1; p.visible = st > 0.01; p.position.set(1.4 + p.userData.x + Math.sin(time + p.userData.ph * 9) * 0.2, 1.5 + u * 2.4, 0.2); p.scale.setScalar(0.4 + u * 1.2); p.material.opacity = st * Math.sin(u * Math.PI) * 0.7; p.lookAt(set.camera.position); });
    const nl = clamp(S.night) * clamp(S.lights);
    halos.forEach((h, i) => { h.material.opacity = nl * (0.55 + Math.sin(time * 2 + i) * 0.1); h.lookAt(set.camera.position); });
    flags.forEach((f, i) => { f.rotation.x = Math.sin(time * 1.6 + i * 0.7) * 0.18; });
    const cw = clamp(S.crowd); crowd.forEach((v, i) => { v.root.visible = cw > 0.01; v.head.rotation.x = Math.sin(time * 1.1 + i * 2) * 0.08; v.armR.rotation.z = v.armR.userData.rest + Math.max(0, Math.sin(time * 1.5 + i * 2)) * 0.5; });
  };
  return set;
}
