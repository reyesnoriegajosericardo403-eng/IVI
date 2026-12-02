// Matriz de riesgos en 3D: un tablero de 3 × 3 (probabilidad × impacto) cuya altura crece con la gravedad.
// Cada riesgo es un objeto que cae en su casilla; la mitigación lo cubre con un escudo dorado.
import * as THREE from 'three';
import { canvasTexture } from './world.js';

const sm = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const clamp01 = (x) => Math.max(0, Math.min(1, x));
const V = (x, y, z) => new THREE.Vector3(x, y, z);

// [probabilidad 0..2, impacto 0..2], según la matriz cualitativa del documento
export const RISKS = [
  { k: 'R1', pr: 2, im: 2, off: [-0.75, 0.55] }, { k: 'R2', pr: 2, im: 2, off: [0.75, -0.55] },
  { k: 'R3', pr: 1, im: 2, off: [0, 0] }, { k: 'R4', pr: 1, im: 1, off: [0, 0] },
  { k: 'R5', pr: 0, im: 1, off: [0, 0] }, { k: 'R6', pr: 1, im: 0, off: [0, 0] },
];
const TILE = 3.4, GAP = 0.3, STEP = TILE + GAP;
const SEV = [[0, 1, 2], [1, 2, 3], [2, 3, 4]]; // gravedad por [impacto][probabilidad]
const SEV_COL = ['#5E8A45', '#A98E3E', '#D8791B', '#B2122F', '#7E0C20'];
const SEV_H = [0.35, 0.6, 0.9, 1.25, 1.6];
const cellPos = (pr, im) => V((pr - 1) * STEP, 0, (1 - im) * STEP); // impacto alto al fondo

export function createRisks(world, labelLayer) {
  const scene = new THREE.Scene(); scene.environment = world.env;
  scene.fog = new THREE.Fog('#16050A', 30, 80);
  const cam = new THREE.PerspectiveCamera(32, 16 / 9, 0.1, 200);
  const std = (color, rough = 0.5, metal = 0, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal, ...extra });
  const add = (geo, mat, x, y, z, p = scene, sh = true) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); if (sh) { m.castShadow = true; m.receiveShadow = true; } p.add(m); return m; };
  const box = (w, h, d, mat, x, y, z, p, sh) => add(new THREE.BoxGeometry(w, h, d), mat, x, y, z, p, sh);
  const cyl = (rt, rb, h, mat, x, y, z, p, sh, seg = 24) => add(new THREE.CylinderGeometry(rt, rb, h, seg), mat, x, y, z, p, sh);

  scene.add(new THREE.HemisphereLight('#FFE6CC', '#2B0A12', 1.0));
  const key = new THREE.DirectionalLight('#FFE0B8', 2.4); key.position.set(-8, 18, 12); key.castShadow = true; key.shadow.mapSize.set(2048, 2048);
  Object.assign(key.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14, near: 1, far: 60 }); key.shadow.bias = -0.0006; scene.add(key);
  const rim = new THREE.DirectionalLight('#CFAE6B', 1.0); rim.position.set(12, 8, -14); scene.add(rim);

  // base de nogal y tablero
  const ground = add(new THREE.PlaneGeometry(120, 120), std('#1E070D', 0.9, 0, { envMapIntensity: 0.1 }), 0, -0.02, 0, scene, false); ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true;
  box(3 * STEP + 1.2, 0.3, 3 * STEP + 1.2, std('#3B1A12', 0.45), 0, 0.13, 0);
  box(3 * STEP + 1.3, 0.06, 3 * STEP + 1.3, std('#CFAE6B', 0.3, 1), 0, 0.3, 0, scene, false);
  const tiles = [];
  for (let im = 0; im < 3; im++) for (let pr = 0; pr < 3; pr++) {
    const sv = SEV[im][pr], p = cellPos(pr, im);
    const m = box(TILE, 1, TILE, std(SEV_COL[sv], 0.55, 0.05, { emissive: SEV_COL[sv], emissiveIntensity: 0.06 }), p.x, 0.33, p.z);
    m.geometry.translate(0, 0.5, 0);
    m.userData = { sv, pr, im, h: SEV_H[sv] };
    tiles.push(m);
  }
  const topOf = (pr, im) => 0.33 + SEV_H[SEV[im][pr]];

  // ---- los seis objetos de riesgo ----
  const MT = { dark: std('#1E1416', 0.6), ivory: std('#EDE3D1', 0.6), gold: std('#CFAE6B', 0.3, 1), fresa: std('#B2122F', 0.45), paper: std('#FBF5EC', 0.8), leaf: std('#5E8A45', 0.6), glass: std('#ffffff', 0.08, 0, { transparent: true, opacity: 0.35 }) };
  const pedestal = (g) => { cyl(0.95, 1.05, 0.22, MT.ivory, 0, 0.11, 0, g); cyl(1.06, 1.06, 0.05, MT.gold, 0, 0.02, 0, g, false); };
  const tokens = RISKS.map((r, i) => {
    const g = new THREE.Group(); scene.add(g); pedestal(g);
    const o = new THREE.Group(); o.position.y = 0.22; g.add(o);
    if (i === 0) { // R1: buque
      const hull = new THREE.Shape(); hull.moveTo(-0.9, 0); hull.lineTo(0.7, 0); hull.lineTo(1.0, 0.35); hull.lineTo(-1.0, 0.35); hull.closePath();
      const hg = new THREE.ExtrudeGeometry(hull, { depth: 0.6, bevelEnabled: false }); hg.translate(0, 0, -0.3);
      add(hg, MT.dark, 0, 0, 0, o); box(0.35, 0.55, 0.5, MT.ivory, -0.6, 0.62, 0, o);
      ['#B2122F', '#D8791B', '#CFAE6B'].forEach((c, j) => box(0.36, 0.3, 0.5, std(c, 0.6), -0.15 + j * 0.38, 0.5, 0, o));
    } else if (i === 1) { // R2: monedas con candado
      for (let j = 0; j < 5; j++) cyl(0.42, 0.42, 0.1, MT.gold, (j % 2) * 0.04, 0.06 + j * 0.11, 0, o, true, 28);
      box(0.5, 0.42, 0.18, MT.dark, 0.55, 0.32, 0.35, o);
      const sh = add(new THREE.TorusGeometry(0.16, 0.045, 10, 20, Math.PI), MT.gold, 0.55, 0.53, 0.35, o); sh.rotation.z = 0;
    } else if (i === 2) { // R3: reglamento con sello
      const s = box(0.95, 0.04, 1.25, MT.paper, 0, 0.5, 0, o); s.rotation.x = -0.9;
      const st = cyl(0.2, 0.2, 0.06, MT.fresa, 0.2, 0.55, 0.15, o); st.rotation.x = -0.9 + Math.PI / 2;
      box(0.7, 0.05, 0.08, std('#1A060B', 0.7), 0, 0.73, -0.25, o).rotation.x = -0.9;
    } else if (i === 3) { // R4: frasco con grieta
      const j = new THREE.Group(); j.position.y = 0.05; j.rotation.z = 0.35; o.add(j);
      cyl(0.36, 0.36, 0.8, std('#A50E27', 0.3), 0, 0.42, 0, j); cyl(0.37, 0.37, 0.3, MT.paper, 0, 0.42, 0, j); cyl(0.33, 0.33, 0.16, MT.gold, 0, 0.9, 0, j);
      const cr = box(0.03, 0.55, 0.02, std('#1A060B', 0.7), 0.18, 0.42, 0.36, j, false); cr.rotation.z = 0.4;
      for (let k = 0; k < 3; k++) { const sh = box(0.16, 0.03, 0.12, MT.glass, -0.3 + k * 0.32, 0.04, 0.55 - k * 0.2, o, false); sh.rotation.y = k; }
    } else if (i === 4) { // R5: fresa de temporada
      const f = new THREE.Mesh(new THREE.ConeGeometry(0.5, 0.95, 24), MT.fresa); f.rotation.x = Math.PI; f.position.y = 0.55; f.castShadow = true; o.add(f);
      for (let k = 0; k < 5; k++) { const l = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.45, 8), MT.leaf); l.position.set(Math.cos(k * 1.26) * 0.25, 1.06, Math.sin(k * 1.26) * 0.25); l.rotation.set(Math.sin(k * 1.26) * 1.1, 0, -Math.cos(k * 1.26) * 1.1); o.add(l); }
      const seeds = new THREE.InstancedMesh(new THREE.SphereGeometry(0.03, 6, 4), std('#F3D9A4', 0.5), 18); o.add(seeds);
      const m4 = new THREE.Matrix4(); for (let k = 0; k < 18; k++) { const a = k * 2.1, y = 0.25 + (k % 6) * 0.11, r = 0.12 + (y - 0.08) * 0.42; m4.makeTranslation(Math.cos(a) * r, y + 0.1, Math.sin(a) * r); seeds.setMatrixAt(k, m4); }
    } else { // R6: documentos con error
      for (let k = 0; k < 3; k++) { const s = box(0.9, 0.03, 1.15, MT.paper, -0.06 + k * 0.05, 0.05 + k * 0.04, 0.04 * k, o); s.rotation.y = (k - 1) * 0.12; }
      const x1 = box(0.85, 0.07, 0.1, MT.fresa, 0, 0.2, 0, o, false); x1.rotation.y = 0.8; const x2 = box(0.85, 0.07, 0.1, MT.fresa, 0, 0.2, 0, o, false); x2.rotation.y = -0.8;
    }
    // escudo de mitigación
    const shield = add(new THREE.SphereGeometry(1.25, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshPhysicalMaterial({ color: '#E2C487', transparent: true, opacity: 0.22, roughness: 0.15, metalness: 0.3, clearcoat: 1, depthWrite: false, side: THREE.DoubleSide, emissive: '#CFAE6B', emissiveIntensity: 0.15 }), 0, 0, 0, g, false);
    const ring = add(new THREE.TorusGeometry(1.25, 0.05, 8, 48), std('#CFAE6B', 0.3, 1, { emissive: '#CFAE6B', emissiveIntensity: 0.6 }), 0, 0.03, 0, g, false); ring.rotation.x = Math.PI / 2;
    const p = cellPos(r.pr, r.im).add(V(r.off[0], 0, r.off[1]));
    g.userData = { base: p, top: topOf(r.pr, r.im) };
    return { g, o, shield, ring };
  });

  // ---- etiquetas (HTML) ----
  const labels = [];
  const mk = (pos, html, cls) => { const el = document.createElement('div'); el.className = 'rlabel ' + (cls || ''); el.innerHTML = html; labelLayer.appendChild(el); const l = { el, pos }; labels.push(l); return l; };
  const tokLbl = RISKS.map((r) => mk(V(0, 0, 0), r.k, 'tok'));
  const axis = [
    mk(V(0, 0.4, 2.3 * STEP), 'Probabilidad', 'axis'),
    ...['baja', 'media', 'alta'].map((t, i) => mk(V((i - 1) * STEP, 0.4, 1.75 * STEP), t, 'tick')),
    mk(V(-2.35 * STEP, 0.4, -0.3), 'Impacto', 'axis'),
    ...['bajo', 'medio', 'alto'].map((t, i) => mk(V(-1.8 * STEP, 0.4, (1 - i) * STEP), t, 'tick')),
  ];

  const S = { tx: 0, ty: 0, tz: 0, az: 0, el: 60, dist: 34, shift: 0, board: 0, axis: 0, glow: -1 };
  RISKS.forEach((_, i) => { S['drop' + i] = 0; S['shield' + i] = 0; S['lbl' + i] = 0; });
  const P = { on: 0 };
  const view = { az: 0, el: 0 };
  function update(time, drag) {
    view.az += ((drag.active ? -drag.x * 0.12 : 0) - view.az) * 0.12; view.el += ((drag.active ? drag.y * 0.06 : 0) - view.el) * 0.12;
    // el tablero se levanta casilla por casilla según la gravedad
    tiles.forEach((t, i) => { const k = clamp01(S.board * 2.2 - t.userData.sv * 0.25); t.scale.y = Math.max(0.02, t.userData.h * sm(0, 1, k)); });
    tokens.forEach((tk, i) => {
      const d = S['drop' + i], { base, top } = tk.g.userData;
      tk.g.visible = d > 0.001;
      const fall = 1 - sm(0, 0.75, d), bounce = d > 0.75 ? Math.sin((d - 0.75) / 0.25 * Math.PI) * 0.35 * (1 - d) * 4 : 0;
      const tileTop = 0.33 + SEV_H[SEV[RISKS[i].im][RISKS[i].pr]] * sm(0, 1, clamp01(S.board * 2.2 - SEV[RISKS[i].im][RISKS[i].pr] * 0.25));
      tk.g.position.set(base.x, tileTop + fall * 9 + bounce, base.z);
      tk.o.rotation.y = time * 0.5 + i;
      const glow = Math.abs(S.glow - i) < 0.5 ? 1 : 0;
      tk.g.scale.setScalar(1 + glow * 0.12 + Math.sin(time * 3 + i) * 0.01 * glow);
      const sh = S['shield' + i];
      tk.shield.visible = sh > 0.001; tk.shield.scale.set(sm(0, 1, sh), sm(0, 1, sh) * 1.05, sm(0, 1, sh)); tk.shield.material.opacity = 0.2 + 0.08 * Math.sin(time * 2 + i);
      tk.ring.visible = sh > 0.001; tk.ring.scale.setScalar(0.6 + 0.4 * sm(0, 1, sh)); tk.ring.position.y = 0.03 + Math.max(0, Math.sin(time * 1.5 + i)) * 0.15 * sh;
      tokLbl[i].pos.set(base.x, tileTop + 2.2 + (sh > 0.01 ? 0.35 : 0), base.z);
    });
    // cámara
    const az = THREE.MathUtils.degToRad(S.az + view.az + Math.sin(time * 0.2) * 1.5), el = THREE.MathUtils.degToRad(Math.max(5, Math.min(86, S.el + view.el)));
    const T = V(S.tx, S.ty, S.tz);
    cam.position.set(T.x + S.dist * Math.cos(el) * Math.sin(az), T.y + S.dist * Math.sin(el), T.z + S.dist * Math.cos(el) * Math.cos(az));
    cam.lookAt(T); cam.setViewOffset(1920, 1080, -S.shift, 0, 1920, 1080); cam.updateMatrixWorld();
    labels.forEach((l) => {
      const i = tokLbl.indexOf(l);
      const on = i >= 0 ? S['lbl' + i] : S.axis;
      const p = l.pos.clone().project(cam), sx = (p.x * 0.5 + 0.5) * 1920, sy = (-p.y * 0.5 + 0.5) * 1080;
      const show = on > 0.01 && p.z < 1 && sx > 20 && sx < 1900 && sy > 200 && sy < 1060;
      l.el.style.opacity = show ? on : 0;
      if (show) l.el.style.transform = `translate(${sx.toFixed(1)}px, ${sy.toFixed(1)}px)`;
      if (i >= 0) l.el.classList.toggle('hot', Math.abs(S.glow - i) < 0.5);
    });
  }
  return { name: 'risks', scene, camera: cam, P, S, update };
}
