// Contenedor seco de 20 pies, tarimas europeas y cajas de 12 frascos, a escala (metros).
// Frasco → caja → tarima → 11 tarimas (7 + 4). Orbitable con arrastre.
import * as THREE from 'three';
import { canvasTexture } from './world.js';
import { C } from '../art.js';

const L = 6.058, W = 2.438, H = 2.591, IL = 5.898, IW = 2.352;
const BX = 0.30, BZ = 0.2667, BH = 0.13, PH = 0.144; // caja y tarima
export const FLAVOR_OF = ['fresa', 'fresa', 'fresa', 'fresa', 'mango', 'mango', 'mango', 'mango', 'guayaba', 'guayaba', 'guayaba'];
const TINT = { fresa: '#F3B7B9', mango: '#F7CD98', guayaba: '#EDBACB' };
const JAM = { fresa: '#C3132F', mango: '#E8841B', guayaba: '#C9566F' };

// posiciones de las 11 tarimas (fila A: 7 con el lado de 1.2 m a lo ancho; fila B: 4 giradas)
export const SLOTS = (() => {
  const s = [];
  for (let i = 0; i < 7; i++) s.push({ x: -IL / 2 + 0.4 + 0.02 + i * 0.805, z: -IW / 2 + 0.6 + 0.02, rot: Math.PI / 2 });
  for (let j = 0; j < 4; j++) s.push({ x: -IL / 2 + 0.6 + 0.02 + j * 1.205, z: IW / 2 - 0.4 - 0.02, rot: 0 });
  // orden de carga de adelante (pared frontal) hacia la puerta
  return s.map((p, i) => ({ ...p, i })).sort((a, b) => a.x - b.x).map((p, k) => ({ ...p, order: k }));
})();

function corrugated(len, height, pitch = 0.28, depth = 0.035, th = 0.005) {
  const sh = new THREE.Shape(); const n = Math.round(len / pitch), p = len / n, q = p / 4;
  const pts = [];
  for (let i = 0; i < n; i++) { const x = -len / 2 + i * p; pts.push([x, 0], [x + q, 0], [x + q * 1.4, depth], [x + q * 3, depth], [x + q * 3.4, 0]); }
  pts.push([len / 2, 0]);
  sh.moveTo(pts[0][0], pts[0][1]); pts.slice(1).forEach(([x, y]) => sh.lineTo(x, y));
  for (let i = pts.length - 1; i >= 0; i--) sh.lineTo(pts[i][0], pts[i][1] + th);
  const g = new THREE.ExtrudeGeometry(sh, { depth: height, bevelEnabled: false, curveSegments: 1 });
  g.rotateX(-Math.PI / 2); g.computeVertexNormals();
  return g;
}

function palletGeometry() {
  const parts = [];
  const add = (w, h, d, x, y, z) => { const b = new THREE.BoxGeometry(w, h, d); b.translate(x, y, z); parts.push(b); };
  [-0.3275, -0.165, 0, 0.165, 0.3275].forEach((z, i) => add(1.2, 0.022, i % 2 ? 0.1 : 0.145, 0, PH - 0.011, z));
  [-0.5275, 0, 0.5275].forEach((x) => add(0.145, 0.022, 0.8, x, PH - 0.033, 0));
  for (const x of [-0.5275, 0, 0.5275]) for (const z of [-0.3275, 0, 0.3275]) add(0.145, 0.078, 0.1, x, 0.061, z);
  [-0.3275, 0, 0.3275].forEach((z) => add(1.2, 0.022, 0.145, 0, 0.011, z));
  let pos = [], nor = [];
  for (const g of parts) { pos.push(...g.attributes.position.array); nor.push(...g.attributes.normal.array); }
  // reindexar a no indexado
  const merged = new THREE.BufferGeometry();
  const P = [], N = [];
  for (const g of parts) { const gi = g.toNonIndexed(); P.push(...gi.attributes.position.array); N.push(...gi.attributes.normal.array); }
  merged.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); merged.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3));
  return merged;
}

function boxTextures() {
  const side = canvasTexture(512, 256, (g, w, h) => {
    g.fillStyle = '#C9A06A'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(120,80,40,${0.04 + (i % 5) * 0.01})`; g.fillRect((i * 37) % w, 0, 2, h); }
    g.fillStyle = '#5C0F22'; g.font = '700 64px BodoniTitle, serif'; g.textAlign = 'center'; g.fillText('TONALLI', w / 2, 120);
    g.font = '600 34px Jost, sans-serif'; g.fillText('12 × 300 g', w / 2, 176);
    g.strokeStyle = '#5C0F22'; g.lineWidth = 3; g.strokeRect(10, 10, w - 20, h - 20);
  });
  const top = canvasTexture(256, 256, (g, w, h) => {
    g.fillStyle = '#C9A06A'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#B48A55'; g.fillRect(0, h / 2 - 14, w, 28); // cinta
  });
  return { side, top };
}

function miniJar(flavor) {
  const g = new THREE.Group();
  const jam = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.034, 0.085, 20), new THREE.MeshStandardMaterial({ color: JAM[flavor], roughness: 0.35 }));
  jam.position.y = 0.0435;
  const lbl = new THREE.Mesh(new THREE.CylinderGeometry(0.0346, 0.0346, 0.04, 20, 1, true), new THREE.MeshStandardMaterial({ color: '#FBF5EC', roughness: 0.9 }));
  lbl.position.y = 0.042;
  const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.031, 0.031, 0.02, 20), new THREE.MeshStandardMaterial({ color: '#D9A83A', metalness: 1, roughness: 0.3 }));
  lid.position.y = 0.096;
  g.add(jam, lbl, lid);
  return g;
}

export function createContainer(world, labelLayer) {
  const scene = new THREE.Scene(); scene.environment = world.env;
  const cam = new THREE.PerspectiveCamera(34, 16 / 9, 0.02, 200);
  scene.add(new THREE.HemisphereLight('#FFF1DC', '#1A060B', 1.0));
  const sun = new THREE.DirectionalLight('#FFE6C4', 2.4); sun.position.set(-6, 9, 7);
  sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6, near: 1, far: 30 }); sun.shadow.bias = -0.0008;
  scene.add(sun);
  const rim = new THREE.DirectionalLight('#FFD08A', 1.2); rim.position.set(7, 4, -6); scene.add(rim);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.ShadowMaterial({ opacity: 0.35 }));
  ground.rotation.x = -Math.PI / 2; ground.position.y = -0.13; ground.receiveShadow = true; scene.add(ground);

  // ---- contenedor ----
  const box = new THREE.Group(); scene.add(box);
  const steel = new THREE.MeshStandardMaterial({ color: '#A3162C', roughness: 0.55, metalness: 0.35, side: THREE.DoubleSide, transparent: true });
  const frameM = new THREE.MeshStandardMaterial({ color: '#5E0A18', roughness: 0.5, metalness: 0.45, transparent: true });
  const floorM = new THREE.MeshStandardMaterial({ color: '#8A6448', roughness: 0.9 });
  const side1 = new THREE.Mesh(corrugated(L - 0.2, H - 0.2), steel); side1.position.set(0, 0, -W / 2 + 0.02); side1.rotation.y = 0;
  const side2 = new THREE.Mesh(corrugated(L - 0.2, H - 0.2), steel); side2.position.set(0, 0, W / 2 - 0.02); side2.rotation.y = Math.PI;
  const front = new THREE.Mesh(corrugated(W - 0.2, H - 0.2), steel); front.position.set(-L / 2 + 0.02, 0, 0); front.rotation.y = Math.PI / 2;
  const roof = new THREE.Mesh(new THREE.BoxGeometry(L, 0.04, W), steel); roof.position.y = H - 0.1;
  const floor = new THREE.Mesh(new THREE.BoxGeometry(L, 0.1, W), floorM); floor.position.y = -0.05; floor.receiveShadow = true;
  [side1, side2, front].forEach((m) => { m.position.y = -0.05; m.castShadow = true; });
  box.add(side1, side2, front, roof, floor);
  const frame = new THREE.Group(); box.add(frame);
  const fb = (w, h, d, x, y, z) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), frameM); m.position.set(x, y, z); m.castShadow = true; frame.add(m); };
  for (const x of [-L / 2 + 0.08, L / 2 - 0.08]) for (const z of [-W / 2 + 0.08, W / 2 - 0.08]) fb(0.16, H, 0.16, x, H / 2 - 0.1, z);
  for (const y of [-0.06, H - 0.12]) for (const z of [-W / 2 + 0.05, W / 2 - 0.05]) fb(L, 0.14, 0.1, 0, y, z);
  // puertas (bisagra en los bordes exteriores)
  const doors = [];
  for (const sgn of [-1, 1]) {
    const pivot = new THREE.Group(); pivot.position.set(L / 2 - 0.02, 0, sgn * (W / 2 - 0.08)); box.add(pivot);
    const leaf = new THREE.Mesh(corrugated(W / 2 - 0.1, H - 0.25, 0.2, 0.025), steel);
    leaf.rotation.y = Math.PI / 2; leaf.position.set(0.0, -0.03, -sgn * (W / 4 - 0.03)); leaf.castShadow = true; pivot.add(leaf);
    for (const dz of [0.18, 0.42]) {
      const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, H - 0.3, 10), frameM); bar.position.set(0.05, H / 2 - 0.15, -sgn * dz); pivot.add(bar);
    }
    doors.push({ pivot, sgn });
  }
  // logotipo
  const logo = canvasTexture(1024, 256, (g, w, h) => {
    g.clearRect(0, 0, w, h); g.fillStyle = '#FBF5EC'; g.textAlign = 'left';
    g.font = '700 150px BodoniTitle, serif'; g.fillText('TONALLI', 20, 150);
    g.font = '500 44px Jost, sans-serif'; g.fillText('Conservas sustentables, Zamora, Michoacán', 26, 220);
  });
  const logoM = new THREE.MeshBasicMaterial({ map: logo, transparent: true, depthWrite: false });
  for (const sgn of [-1, 1]) {
    const lg = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 0.85), logoM); lg.position.set(-0.4, H * 0.55, sgn * (W / 2 + 0.03)); if (sgn < 0) lg.rotation.y = Math.PI; box.add(lg);
  }
  // precinto
  const seal = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.16, 12), new THREE.MeshStandardMaterial({ color: C.ambarClaro, emissive: C.ambarClaro, emissiveIntensity: 0.6 }));
  seal.rotation.x = Math.PI / 2; seal.position.set(L / 2 + 0.07, 1.1, 0); box.add(seal);

  // ---- tarimas y cajas ----
  const palGeo = palletGeometry();
  const filmM = new THREE.MeshPhysicalMaterial({ color: '#ffffff', roughness: 0.12, transparent: true, opacity: 0, depthWrite: false, clearcoat: 1, envMapIntensity: 1.5, side: THREE.DoubleSide });
  const cornerM = new THREE.MeshStandardMaterial({ color: '#8E6A42', roughness: 0.9 });
  const strapM = new THREE.MeshStandardMaterial({ color: '#F2EEE6', roughness: 0.5 });
  const wood = new THREE.MeshStandardMaterial({ color: '#C08F5E', roughness: 0.85 });
  const { side: sideTex, top: topTex } = boxTextures();
  const boxMats = [sideTex, sideTex, topTex, topTex, sideTex, sideTex].map((m) => new THREE.MeshStandardMaterial({ map: m, roughness: 0.92 }));
  const boxGeo = new THREE.BoxGeometry(BX * 0.985, BH * 0.985, BZ * 0.985);
  const pallets = [];
  const m4 = new THREE.Matrix4();
  for (let p = 0; p < 11; p++) {
    const grp = new THREE.Group(); scene.add(grp);
    const pm = new THREE.Mesh(palGeo, wood); pm.castShadow = pm.receiveShadow = true; grp.add(pm);
    const im = new THREE.InstancedMesh(boxGeo, boxMats, 120); im.castShadow = true; im.receiveShadow = true;
    const tint = new THREE.Color(TINT[FLAVOR_OF[p]]);
    let k = 0;
    for (let layer = 0; layer < 10; layer++) for (let a = 0; a < 4; a++) for (let b = 0; b < 3; b++) {
      m4.makeTranslation(-0.45 + a * BX, PH + BH / 2 + layer * BH, -0.2667 + b * BZ);
      im.setMatrixAt(k, m4); im.setColorAt(k, tint); k++;
    }
    im.count = 120; grp.add(im);
    // unitización: película estirable, esquineros, flejes y etiqueta de tarima
    const prot = new THREE.Group(); grp.add(prot);
    const TOP = PH + 10 * BH;
    const film = new THREE.Mesh(new THREE.BoxGeometry(1.215, 1, 0.815), filmM); film.position.y = PH; film.geometry.translate(0, 0.5, 0); prot.add(film);
    const corners = new THREE.Group(); prot.add(corners);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      const a = new THREE.Mesh(new THREE.BoxGeometry(0.06, 10 * BH, 0.012), cornerM); a.position.set(sx * (0.6 - 0.024), PH + 5 * BH, sz * 0.41); corners.add(a);
      const b = new THREE.Mesh(new THREE.BoxGeometry(0.012, 10 * BH, 0.06), cornerM); b.position.set(sx * 0.61, PH + 5 * BH, sz * (0.4 - 0.024)); corners.add(b);
    }
    const straps = new THREE.Group(); prot.add(straps);
    for (const sx of [-0.3, 0.3]) {
      const top = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.006, 0.84), strapM); top.position.set(sx, TOP + 0.004, 0); straps.add(top);
      for (const sz of [-0.421, 0.421]) { const side = new THREE.Mesh(new THREE.BoxGeometry(0.03, TOP + 0.01, 0.006), strapM); side.position.set(sx, (TOP + 0.01) / 2, sz); straps.add(side); }
    }
    const tagTex = canvasTexture(512, 360, (g, w, h) => {
      g.fillStyle = '#FBF5EC'; g.fillRect(0, 0, w, h); g.fillStyle = '#5C0F22'; g.fillRect(0, 0, w, 70);
      g.fillStyle = '#FBF5EC'; g.font = '700 48px BodoniTitle, serif'; g.fillText(`T${p + 1} · ${FLAVOR_OF[p][0].toUpperCase() + FLAVOR_OF[p].slice(1)}`, 24, 52);
      g.fillStyle = '#1A060B'; g.font = '500 34px Jost, sans-serif'; g.fillText('Lote TZ-0412', 24, 128); g.fillText('Destino: San Petersburgo', 24, 178); g.fillText('Санкт-Петербург', 24, 228);
      for (let i = 0; i < 60; i++) g.fillRect(24 + i * 7.6, 262, (i * 7) % 3 + 1.5, 70);
    });
    const tag = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.21), new THREE.MeshBasicMaterial({ map: tagTex })); tag.position.set(0, PH + 6 * BH, 0.43); prot.add(tag);
    pallets.push({ grp, im, pm, slot: SLOTS.find((s) => s.i === p), film, corners, straps, tag });
  }

  // ---- calzado de la carga y desecantes ----
  const bagM = new THREE.MeshStandardMaterial({ color: '#E3D3B2', roughness: 0.75 });
  const bags = [];
  const pillow = (() => { const g = new THREE.BoxGeometry(1, 1, 1, 10, 10, 2); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); const k = (1 - 3.2 * x * x) * (1 - 3.2 * y * y); p.setZ(i, z * Math.max(0.18, k) * 1.0); p.setX(i, x * (1 - 0.06 * Math.abs(z))); } g.computeVertexNormals(); return g; })();
  const bag = (len, h, th, x, y, z, ry = 0) => { const m = new THREE.Mesh(pillow, bagM); m.position.set(x, y, z); m.rotation.y = ry; m.userData.s = [len, h, th]; m.castShadow = true; scene.add(m); bags.push(m); return m; };
  // hueco largo entre las dos filas de tarimas (z ≈ 0.04 … 0.36)
  for (const x of [-2.3, -1.15, 0.0, 1.15]) bag(1.05, 1.25, 0.3, x, 0.72, 0.2);
  // hueco entre la última tarima y la puerta, fila A
  bag(1.1, 1.25, 0.24, 2.83, 0.72, -0.56, Math.PI / 2);
  const timber = new THREE.MeshStandardMaterial({ color: '#B88957', roughness: 0.85 });
  const brace = new THREE.Group(); scene.add(brace);
  for (const y of [0.35, 1.1]) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, IW - 0.04), timber); b.position.set(L / 2 - 0.2, y, 0); b.castShadow = true; brace.add(b); }
  for (const y of [0.35, 1.1]) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.1, 0.1), timber); b.position.set(2.37, y, 0.76); b.castShadow = true; brace.add(b); }
  const dryM = new THREE.MeshStandardMaterial({ color: '#F4F1EA', roughness: 0.8 }), dryL = new THREE.MeshStandardMaterial({ color: '#5C0F22', roughness: 0.7 });
  const dry = new THREE.Group(); scene.add(dry);
  for (let i = 0; i < 6; i++) for (const sz of [-1, 1]) {
    const g = new THREE.Group(); g.position.set(-2.5 + i * 1.0, H - 0.4, sz * (IW / 2 - 0.05)); dry.add(g);
    const b = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.62, 0.04), dryM); b.position.y = -0.36; g.add(b);
    const l = new THREE.Mesh(new THREE.BoxGeometry(0.145, 0.08, 0.042), dryL); l.position.y = -0.2; g.add(l);
    const c = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.06, 6), timber); c.position.y = -0.03; g.add(c);
  }

  // ---- caja abierta con 12 frascos (primer acercamiento) ----
  const open = new THREE.Group(); scene.add(open);
  const kraft = new THREE.MeshStandardMaterial({ color: '#C9A06A', roughness: 0.9, side: THREE.DoubleSide });
  const ob = (w, h, d, x, y, z) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), kraft); m.position.set(x, y, z); m.castShadow = true; open.add(m); return m; };
  ob(BX, 0.004, BZ, 0, 0.002, 0); ob(BX, BH, 0.004, 0, BH / 2, -BZ / 2); ob(BX, BH, 0.004, 0, BH / 2, BZ / 2); ob(0.004, BH, BZ, -BX / 2, BH / 2, 0); ob(0.004, BH, BZ, BX / 2, BH / 2, 0);
  const sepM = new THREE.MeshStandardMaterial({ color: '#B38B57', roughness: 0.95, side: THREE.DoubleSide });
  const seps = new THREE.Group(); open.add(seps);
  for (let a = 1; a < 4; a++) { const s = new THREE.Mesh(new THREE.PlaneGeometry(BZ * 0.96, BH * 0.9), sepM); s.rotation.y = Math.PI / 2; s.position.set(-BX / 2 + a * BX / 4, BH * 0.45, 0); seps.add(s); }
  for (let b = 1; b < 3; b++) { const s = new THREE.Mesh(new THREE.PlaneGeometry(BX * 0.96, BH * 0.9), sepM); s.position.set(0, BH * 0.45, -BZ / 2 + b * BZ / 3); seps.add(s); }
  const flaps = [];
  for (const [w, d, x, z, ax, sg] of [[BX, BZ / 2, 0, -BZ / 2, 'x', 1], [BX, BZ / 2, 0, BZ / 2, 'x', -1], [BX / 2, BZ, -BX / 2, 0, 'z', -1], [BX / 2, BZ, BX / 2, 0, 'z', 1]]) {
    const piv = new THREE.Group(); piv.position.set(x, BH, z); open.add(piv);
    const f = new THREE.Mesh(new THREE.BoxGeometry(ax === 'x' ? w : w, 0.004, ax === 'x' ? d : d), kraft);
    f.position.set(ax === 'z' ? -sg * w / 2 * -1 : 0, 0, ax === 'x' ? sg * d / 2 * -1 : 0);
    if (ax === 'x') f.position.set(0, 0, sg > 0 ? d / 2 : -d / 2); else f.position.set(sg > 0 ? -w / 2 : w / 2, 0, 0);
    piv.add(f); flaps.push({ piv, ax, sg });
  }
  const minis = [];
  for (let a = 0; a < 4; a++) for (let b = 0; b < 3; b++) {
    const j = miniJar('fresa'); j.position.set(-BX / 2 + BX / 8 + a * BX / 4, 0.004, -BZ / 2 + BZ / 6 + b * BZ / 3); j.traverse((o) => (o.castShadow = true)); open.add(j); minis.push(j);
  }

  // ---- cotas y etiquetas ----
  const dimM = new THREE.LineBasicMaterial({ color: '#FBF5EC', transparent: true, opacity: 0 });
  const dimLines = new THREE.Group(); scene.add(dimLines);
  const seg = (a, b) => { const g = new THREE.BufferGeometry().setFromPoints([a, b]); dimLines.add(new THREE.Line(g, dimM)); };
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  seg(V(-L / 2, H + 0.25, W / 2 + 0.3), V(L / 2, H + 0.25, W / 2 + 0.3));
  seg(V(L / 2 + 0.3, H + 0.25, -W / 2), V(L / 2 + 0.3, H + 0.25, W / 2));
  seg(V(-L / 2 - 0.3, 0, W / 2 + 0.3), V(-L / 2 - 0.3, H, W / 2 + 0.3));
  const labels = {};
  const addLabel = (key, pos, html, cls = '') => { const el = document.createElement('div'); el.className = 'clabel ' + cls; el.innerHTML = html; labelLayer.appendChild(el); labels[key] = { el, pos }; };
  addLabel('dimL', V(0, H + 0.25, W / 2 + 0.3), '5.90 m interior', 'dim');
  addLabel('dimW', V(L / 2 + 0.3, H + 0.25, 0), '2.35 m', 'dim');
  addLabel('dimH', V(-L / 2 - 0.3, H / 2, W / 2 + 0.3), '2.39 m', 'dim');
  addLabel('box12', V(0, BH + 0.05, 0), '12 frascos', 'big');
  addLabel('pal', V(0, PH + 10 * BH + 0.12, 0), '120 cajas en 10 capas', 'big');
  addLabel('pFilm', V(1.29, 1.55, 1.2), 'Película estirable', 'pr');
  addLabel('pCorner', V(1.88, 0.9, 1.16), 'Esquineros', 'pr');
  addLabel('pStrap', V(1.59, 1.65, 0.76), 'Flejes', 'pr');
  addLabel('pTag', V(1.29, 1.0, 1.25), 'Etiqueta de tarima: lote y destino', 'pr');
  addLabel('pBags', V(-0.6, 1.45, 0.2), 'Bolsas de aire', 'pr');
  addLabel('pBrace', V(2.75, 1.3, 0.1), 'Travesaño de madera', 'pr');
  addLabel('pDry', V(-1.5, H - 0.45, -1.1), 'Desecantes contra la condensación', 'pr');
  pallets.forEach((p, i) => addLabel('t' + i, V(p.slot.x, PH + 10 * BH + 0.15, p.slot.z), `T${i + 1}`, 'tag ' + FLAVOR_OF[i]));

  // ---- parámetros ----
  const S = {
    az: 35, el: 22, dist: 1.1, tx: 0, ty: 0.06, tz: 0, shift: 0,
    walls: 1, roof: 1, door: 0, containerOn: 0, sealOn: 0,
    openOn: 1, jarsIn: 0, flaps: 0, openY: 0,
    demo: 0, stack: 0, load: 0, dims: 0, tags: 0, lblBox: 0, lblPal: 0,
    film: 0, corner: 0, strap: 0, ptag: 0, bags: 0, brace: 0, dry: 0, lFilm: 0, lCorner: 0, lStrap: 0, lTag: 0, lBags: 0, lBrace: 0, lDry: 0,
  };
  const LB = { dimL: 'dims', dimW: 'dims', dimH: 'dims', box12: 'lblBox', pal: 'lblPal', pFilm: 'lFilm', pCorner: 'lCorner', pStrap: 'lStrap', pTag: 'lTag', pBags: 'lBags', pBrace: 'lBrace', pDry: 'lDry' };
  const P = { on: 0 };
  const DEMO = { x: 0, z: 0, rot: Math.PI / 2 };
  const DOOR_OUT = { x: L / 2 + 2.2, z: 0 };
  const view = { az: 0, el: 0 };
  function update(time, drag) {
    view.az = -drag.x * 0.25; view.el = Math.max(-20, Math.min(40, drag.y * 0.15));
    // contenedor
    box.visible = S.containerOn > 0.01;
    const wo = S.walls;
    steel.opacity = wo; steel.depthWrite = wo > 0.95; frameM.opacity = Math.max(wo, 0.35); frameM.depthWrite = wo > 0.95;
    logoM.opacity = wo;
    roof.visible = S.roof > 0.02; roof.material = steel;
    doors.forEach((d) => (d.pivot.rotation.y = d.sgn * THREE.MathUtils.degToRad(S.door * 100)));
    seal.visible = S.sealOn > 0.5;
    // caja abierta
    open.visible = S.openOn > 0.01; open.position.set(0, S.openY, 0);
    minis.forEach((j, i) => { const t = Math.max(0, Math.min(1, S.jarsIn * 12 - i)); j.visible = t > 0; j.position.y = 0.004 + (1 - t) * (1 - t) * 0.35; });
    flaps.forEach((f) => { const a = THREE.MathUtils.degToRad(-110 + S.flaps * 110); if (f.ax === 'x') f.piv.rotation.x = f.sg * a; else f.piv.rotation.z = f.sg * a; });
    seps.visible = S.flaps < 0.98;
    // tarimas
    pallets.forEach((p, i) => {
      const sl = p.slot;
      let x, z, rot, vis = true, y = 0;
      if (i === 0 && S.load < 1) {
        // tarima de demostración: se arma sola y luego entra al contenedor
        const t = Math.max(0, Math.min(1, S.demo));
        x = DEMO.x + (sl.x - DEMO.x) * t; z = DEMO.z + (sl.z - DEMO.z) * t; rot = sl.rot; vis = S.stack > 0.01 || S.load > 0;
        y = Math.sin(t * Math.PI) * 0.15;
      } else {
        const t = Math.max(0, Math.min(1, S.load * 11 - sl.order));
        vis = t > 0;
        const e = 1 - Math.pow(1 - t, 3);
        x = DOOR_OUT.x + (sl.x - DOOR_OUT.x) * e; z = DOOR_OUT.z + (sl.z - DOOR_OUT.z) * Math.min(1, e * 1.4); rot = sl.rot; y = (1 - e) * 0.06;
        if (i === 0) { x = sl.x; z = sl.z; vis = true; y = 0; }
      }
      p.grp.visible = vis; p.grp.position.set(x, y, z); p.grp.rotation.y = rot;
      // la protección se aplica en cascada, tarima por tarima
      const k = (v) => Math.max(0, Math.min(1, v * 1.6 - (10 - i) * 0.055));
      const f = k(S.film), c = k(S.corner), st = k(S.strap);
      p.film.visible = f > 0.001; p.film.scale.y = Math.max(0.001, f * 10 * BH + 0.01); filmM.opacity = 0.26;
      p.corners.visible = c > 0.001; p.corners.scale.y = Math.max(0.001, c); p.corners.position.y = (1 - c) * (PH + 5 * BH) * 0;
      p.straps.visible = st > 0.001; p.straps.scale.set(1, Math.max(0.001, st), 1);
      p.tag.visible = S.ptag > 0.01; p.tag.scale.setScalar(Math.max(0.001, k(S.ptag)));
      const n = i === 0 ? Math.min(120, Math.ceil(S.stack)) : 120;
      p.im.count = n;
    });
    // calzado y desecantes
    bags.forEach((b, j) => { const t = Math.max(0, Math.min(1, S.bags * 1.5 - j * 0.1)); b.visible = t > 0.001; const [l, h, th] = b.userData.s; b.scale.set(l, h * (0.5 + 0.5 * t), th * Math.max(0.08, t * t * (3 - 2 * t)) * (1 + Math.sin(time * 2 + j) * 0.015)); });
    brace.visible = S.brace > 0.001; brace.children.forEach((b, j) => { const t = Math.max(0, Math.min(1, S.brace * 2 - j * 0.25)); b.position.y = [0.35, 1.1, 0.35, 1.1][j] + (1 - t) * 1.4; b.visible = t > 0.001; });
    dry.visible = S.dry > 0.001; dry.children.forEach((g, j) => { const t = Math.max(0, Math.min(1, S.dry * 2 - (j % 6) * 0.12)); g.scale.setScalar(Math.max(0.001, t)); g.rotation.z = Math.sin(time * 1.6 + j) * 0.05; });
    // cámara orbital
    const az = THREE.MathUtils.degToRad(S.az + view.az + Math.sin(time * 0.25) * 1.2), el = THREE.MathUtils.degToRad(Math.max(2, Math.min(88, S.el + view.el)));
    const T = new THREE.Vector3(S.tx, S.ty, S.tz);
    cam.position.set(T.x + S.dist * Math.cos(el) * Math.sin(az), T.y + S.dist * Math.sin(el), T.z + S.dist * Math.cos(el) * Math.cos(az));
    cam.lookAt(T); cam.setViewOffset(1920, 1080, -S.shift, 0, 1920, 1080); cam.updateMatrixWorld();
    dimM.opacity = S.dims;
    for (const [k, lb] of Object.entries(labels)) {
      const on = k.startsWith('t') && k !== 'tags' ? S.tags : S[LB[k]] ?? 0;
      const v = lb.pos.clone().project(cam);
      const show = on > 0.01 && v.z < 1;
      lb.el.style.opacity = show ? on : 0;
      if (show) lb.el.style.transform = `translate(${((v.x * 0.5 + 0.5) * 1920).toFixed(1)}px, ${((-v.y * 0.5 + 0.5) * 1080).toFixed(1)}px)`;
    }
  }
  return { name: 'container', scene, camera: cam, P, S, update, setShadows: (on) => { sun.castShadow = on; } };
}
