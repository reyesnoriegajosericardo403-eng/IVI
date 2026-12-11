// Set «loaf»: el pan de las ventas. Cada rebanada mide lo que pesa en las ventas del Año 2 (análisis vertical):
// costo 57.5 % · gastos de operación 23.3 % · intereses 2.1 % · impuestos 5.1 % · utilidad neta 12.0 %.
// Parámetros: c0..c3 (la rebanada se va con quien se la lleva) · w0..w4 (aparecen los VALUs que la reciben)
// · kx, kd, kv (cuchillo: posición, bajada, visible) · glow (la rebanada que queda brilla) · l_s0..l_s4 · l_ub, l_uo, l_uai, l_un
import { THREE, makeSet, nightSpot, canvasTex, roundedBox, std, phys, clamp, smooth, back, addLabel } from './kit.js';
import { roleValu } from './valuModel.js';

export const LOAF_PCT = [57.5, 23.3, 2.1, 5.1, 12.0];
export const LOAF_LEN = 12;
const X0 = -LOAF_LEN / 2, A = 1.7, B = 1.25, Y0 = 0.3;
export const LOAF_X = (() => { const out = []; let x = X0; LOAF_PCT.forEach((p) => { const l = (LOAF_LEN * p) / 100; out.push({ a: x, b: x + l, c: x + l / 2, l }); x += l; }); return out; })();
export const LOAF_CAM = {
  front: { az: 0, el: 16, dist: 19, tx: 0, ty: 1.2, tz: 0, shift: 0 },
  wide: { az: 0, el: 22, dist: 25, tx: 0.3, ty: 1.4, tz: -2.4, shift: 0 },
  side: { az: -24, el: 14, dist: 18, tx: 0.5, ty: 1.2, tz: -1, shift: 0 },
};

function crustTex() {
  return canvasTex(512, 512, (c, w) => {
    const g = c.createLinearGradient(0, 0, 0, w); g.addColorStop(0, '#b8692a'); g.addColorStop(0.5, '#cf8a43'); g.addColorStop(1, '#b8692a');
    c.fillStyle = g; c.fillRect(0, 0, w, w);
    for (let i = 0; i < 1400; i++) { c.fillStyle = `rgba(${Math.random() < 0.5 ? '255,240,210' : '120,60,20'},${Math.random() * 0.22})`; const s = 1 + Math.random() * 3; c.fillRect(Math.random() * w, Math.random() * w, s, s); }
    for (let i = 0; i < 60; i++) { c.fillStyle = 'rgba(255,250,240,.35)'; c.beginPath(); c.arc(Math.random() * w, Math.random() * w, 2 + Math.random() * 5, 0, 7); c.fill(); }
  }, { repeat: true });
}
function crumbTex() {
  return canvasTex(512, 512, (c, w) => {
    c.fillStyle = '#f6e6c6'; c.fillRect(0, 0, w, w);
    for (let i = 0; i < 260; i++) { const x = Math.random() * w, y = Math.random() * w, r = 2 + Math.random() * 9; c.fillStyle = `rgba(196,150,90,${0.18 + Math.random() * 0.25})`; c.beginPath(); c.ellipse(x, y, r * 1.4, r, Math.random() * 3, 0, 7); c.fill(); c.fillStyle = 'rgba(255,255,255,.35)'; c.beginPath(); c.ellipse(x - 1, y - 1, r * 0.8, r * 0.5, 0, 0, 7); c.fill(); }
  }, { repeat: true });
}
function loafShape() {
  const s = new THREE.Shape(); s.moveTo(-A, 0);
  for (let i = 1; i <= 40; i++) { const a = Math.PI - (i / 40) * Math.PI; s.lineTo(Math.cos(a) * A, Math.sin(a) * B); }
  return s;
}
function knife() {
  const g = new THREE.Group();
  const bladeT = canvasTex(512, 128, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#9aa6b2'); gr.addColorStop(0.5, '#eef3f7'); gr.addColorStop(1, '#c3ccd5'); c.fillStyle = gr; c.fillRect(0, 0, w, h); c.fillStyle = 'rgba(255,255,255,.6)'; c.fillRect(0, h * 0.82, w, 6); });
  const bs = new THREE.Shape(); bs.moveTo(0, 0); bs.lineTo(4.4, 0); bs.quadraticCurveTo(4.8, 0.2, 4.6, 1.0); bs.lineTo(0, 1.0); bs.lineTo(0, 0);
  const blade = new THREE.Mesh(new THREE.ExtrudeGeometry(bs, { depth: 0.05, bevelEnabled: false }), new THREE.MeshPhysicalMaterial({ map: bladeT, metalness: 0.9, roughness: 0.18, clearcoat: 1 }));
  blade.position.set(-2.2, 0, -0.025); g.add(blade);
  const handle = new THREE.Mesh(roundedBox(1.6, 0.5, 0.32, 0.12), std('#5a3520', { roughness: 0.5 })); handle.position.set(-3.0, 0.6, 0); g.add(handle);
  [-3.4, -2.6].forEach((x) => { const r = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.36, 10), phys('#D9A441', { metalness: 0.9 })); r.rotation.x = Math.PI / 2; r.position.set(x, 0.6, 0); g.add(r); });
  g.rotation.y = Math.PI / 2; // la hoja corre a lo ancho del pan (z)
  return g;
}

export function makeLoaf() {
  const set = makeSet('loaf', { fov: 30, shadow: 14, key: 1.8, keyColor: '#fff1dc', keyPos: [4, 14, 10], hemi: 1.0, sky: '#fffaf2', ground: '#c9b8a2', rim: 1.0, fog: ['#f7f1e8', 40, 90], S: { ...LOAF_CAM.front, drift: 0.8 }, dragK: 0.35 });
  const S = set.S, sc = set.scene;
  Object.assign(S, { kx: LOAF_X[0].b, kd: 0, kv: 0, glow: 0 });
  for (let i = 0; i < 5; i++) { S['c' + i] = 0; S['w' + i] = 0; }
  nightSpot(set, 0, 0, { r: 6.5, h: 14, k: 1 });
  nightSpot(set, 0.5, -6.5, { r: 5, h: 14, k: 0.6 });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(120, 60), std('#efe4d4', { roughness: 0.85 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; sc.add(floor);
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(120, 24), std('#f6eee2', { roughness: 0.9 })); wall.position.set(0, 10, -12); sc.add(wall);
  const board = new THREE.Mesh(roundedBox(14.2, 0.3, 4.8, 0.1), std('#b98345', { roughness: 0.65 })); board.position.y = 0.15; board.castShadow = board.receiveShadow = true; sc.add(board);
  const backTable = new THREE.Mesh(roundedBox(16, 0.2, 2.2, 0.08), std('#a8763e', { roughness: 0.7 })); backTable.position.set(0.6, 0.7, -5.4); sc.add(backTable);
  [[-7.2, -4.6], [8.4, -4.6], [-7.2, -6.2], [8.4, -6.2]].forEach(([x, z]) => { const l = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.7, 0.16), std('#7a5230')); l.position.set(x, 0.35, z); sc.add(l); });

  const crust = new THREE.MeshStandardMaterial({ map: crustTex(), roughness: 0.62 }); crust.map.repeat.set(0.45, 0.45);
  const crumb = new THREE.MeshStandardMaterial({ map: crumbTex(), roughness: 0.9 }); crumb.map.repeat.set(0.35, 0.35);
  const glowMat = (m) => { const k = m.clone(); k.emissive = new THREE.Color('#ffcf7a'); k.emissiveIntensity = 0; return k; };
  const shape = loafShape();
  const segs = LOAF_X.map((x, i) => {
    const holder = new THREE.Group(); sc.add(holder);
    const inner = new THREE.Group(); inner.position.x = -x.l / 2; holder.add(inner); // pivote al centro de la rebanada
    const mats = [glowMat(crumb), glowMat(crust)];
    const m = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth: x.l, bevelEnabled: false, curveSegments: 24 }), mats);
    m.rotation.y = Math.PI / 2; m.castShadow = true; inner.add(m);
    // cortes decorativos de la corteza
    const n = Math.max(0, Math.floor(x.l / 1.2));
    for (let k = 0; k < n; k++) { const sl = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 8), std('#e9c48c', { roughness: 0.8 })); sl.scale.set(0.09, 0.05, 0.62); sl.position.set(0.6 + k * 1.2, B - 0.03, 0); sl.rotation.y = 0.55; inner.add(sl); }
    // puntas redondeadas en los extremos del pan
    if (i === 0 || i === LOAF_X.length - 1) { const cap = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 16, 0, Math.PI, 0, Math.PI / 2), mats[1]); cap.scale.set(A, B, 0.7); cap.rotation.y = i === 0 ? -Math.PI / 2 : Math.PI / 2; cap.position.x = i === 0 ? 0 : x.l; cap.castShadow = true; inner.add(cap); }
    holder.userData = { x, mats };
    return holder;
  });
  const kn = knife(); sc.add(kn);
  // quién se lleva cada rebanada (de pie detrás de la mesa)
  const who = [
    [['baker', -4.3], ['supplier', -0.9]],
    [['driver', 0.5], ['marketing', 1.75], ['admin', 3.0]],
    [['banker', 4.4]],
    [['gov', 5.75]],
    [['owner', 7.0], ['owner', 8.2]],
  ].map((list) => list.map(([role, x]) => { const v = roleValu(role, 2.3, 26); v.root.position.set(x, 0, -6.6); sc.add(v.root); v.root.visible = false; return v; }));
  // a dónde vuela cada rebanada (la cargan sus VALUs, a escala 0.5)
  const DEST = [[-2.6, -5.4], [1.75, -5.4], [4.4, -5.4], [5.75, -5.4]];
  const L = (html, pos, p, o) => addLabel(set, html, pos, p, 'light', o);
  const NM = [['Costo de ventas', 'proveedores y horno'], ['Gastos de operación', 'reparto, marketing y oficina'], ['Intereses', 'el banco'], ['Impuestos', 'el gobierno'], ['Utilidad neta', 'para los dueños']];
  const _w = new THREE.Vector3();
  const H_ON = [0, 0, 1.8, 0.9, 0], _up = new THREE.Vector3();
  segs.forEach((s, i) => L(`<b>${LOAF_PCT[i].toFixed(1)} %</b><small>${NM[i][0]} · ${NM[i][1]}</small>`, () => s.getWorldPosition(_w).add(_up.set(0, i < 4 && S['c' + i] > 0.5 ? 2.0 + (i === 2 ? 1.0 : 0) : 2.0 + H_ON[i], 0)), 'l_s' + i));
  const remPos = (k) => () => { const a = LOAF_X[k].a, b = X0 + LOAF_LEN; return _w.set((a + b) / 2, B + Y0 + 1.1, 0.4); };
  L('<b>Utilidad bruta · 42.5 %</b><small>lo que queda después del costo</small>', remPos(1), 'l_ub');
  L('<b>Utilidad de operación · 19.2 %</b><small>EBIT: lo que deja el negocio</small>', remPos(2), 'l_uo');
  L('<b>Utilidad antes de impuestos · 17.1 %</b><small>después del banco</small>', remPos(3), 'l_uai');
  L('<b>Utilidad neta · 12 %</b><small>la última rebanada: para los dueños</small>', remPos(4), 'l_un');
  L('<b>Ventas · 100 %</b><small>el pan completo</small>', new THREE.Vector3(0, B + Y0 + 1.2, 0.4), 'l_all');

  const _a = new THREE.Vector3(), _b = new THREE.Vector3();
  set.update = (time) => {
    segs.forEach((s, i) => {
      const x = s.userData.x, c = i < 4 ? clamp(S['c' + i]) : 0;
      // separación inicial (el corte) y vuelo hacia quien la recibe
      const sep = smooth(0, 0.2, c) * 0.35, fly = smooth(0.15, 1, c);
      _a.set(x.c - sep, Y0, 0);
      if (i < 4) { _b.set(DEST[i][0], 1.0, DEST[i][1]); s.position.lerpVectors(_a, _b, fly); s.position.y += Math.sin(fly * Math.PI) * 2.2; s.scale.setScalar(1 - fly * 0.5); s.rotation.z = Math.sin(fly * Math.PI) * 0.25; }
      else s.position.copy(_a);
      const gl = i === 4 ? clamp(S.glow) : 0; s.userData.mats.forEach((m) => { m.emissiveIntensity = gl * (0.35 + Math.sin(time * 3) * 0.1); });
    });
    // cuchillo
    kn.visible = S.kv > 0.01;
    if (kn.visible) { const d = clamp(S.kd); kn.position.set(S.kx, Y0 + 0.1 + (1 - d) * (B + 1.6) + (1 - clamp(S.kv)) * 3, 0.6); kn.rotation.z = Math.sin(time * 7) * 0.02 * (d > 0 && d < 1 ? 1 : 0); }
    // VALUs que reciben su rebanada
    who.forEach((list, i) => list.forEach((v, j) => {
      const w = clamp(S['w' + i]); v.root.visible = w > 0.01; if (!v.root.visible) return;
      v.root.scale.setScalar((2.3 / 4.82) * Math.max(0.001, back(w)));
      const got = i < 4 ? clamp(S['c' + i]) > 0.95 : w > 0.95;
      v.armR.rotation.z = v.armR.userData.rest + (got ? 0.9 + Math.sin(time * 4 + j) * 0.12 : 0.2);
      v.armL.rotation.z = v.armL.userData.rest - (got ? 0.9 + Math.sin(time * 4 + j + 1) * 0.12 : 0.2);
      v.root.position.y = i === 4 && w > 0.95 ? Math.abs(Math.sin(time * 5 + j)) * 0.18 : 0;
    }));
  };
  return set;
}
