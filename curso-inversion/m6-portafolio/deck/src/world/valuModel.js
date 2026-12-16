// VALU: modelo procedural fiel a la hoja de giro 360° de la marca (referencia del 2026-12-12).
// Medidas tomadas de la hoja (altura total = 1): cabeza de radio 0.198 con centro a 0.802; cuerpo de huevo con la
// punta angosta hacia arriba, lo más ancho (0.181) a 0.27 de altura; aletas planas a los lados, un poco abiertas.
// Unidades locales: la esfera de la cabeza mide radio 1 antes de escalarla (HEAD_S); pies en y = 0, mira hacia +z.
import { THREE } from './kit.js';

const K = 1 / 0.55, Z0 = 0.10; // escala y suelo del script de Blender original (los usan los accesorios)
const by = (z) => (z - Z0) * K;
export const HEAD_S = 1.12; // la cabeza crece 12 %: en la hoja mide casi el 40 % de la altura
export const HEAD_Y = 3.618 + HEAD_S; // centro de la cabeza: su base queda donde estaba (cuellos y corbatas no se mueven)
export const VALU_H = HEAD_Y + HEAD_S; // 5.858
export const VALU_COLORS = { teal: '#1E9DB6', blue: '#177DB4', royal: '#1556A3', deep: '#0C357C', light: '#36CBCA' };
const DEPTH = 0.96; // en la hoja el cuerpo es casi redondo visto desde arriba

// Perfil del cuerpo [radio, y] medido en la vista de frente de la hoja (×5.738), suavizado con Catmull-Rom
const PROFILE = [[0.25, 0], [0.43, 0.072], [0.5, 0.143], [0.655, 0.287], [0.835, 0.574], [0.952, 0.861], [1.016, 1.148],
  [1.039, 1.435], [1.033, 1.721], [1.01, 2.008], [0.955, 2.295], [0.892, 2.582], [0.822, 2.869], [0.72, 3.156],
  [0.585, 3.443], [0.47, 3.586], [0.3, 3.73], [0.03, 3.818]];
// M5 · Parte 3: VALU «huevo», un poco más gordito en el centro de la panza (pedido del autor, 2026-12-16)
export const EGG = 0; // M6: VALU definitivo (sin panza de huevo)
const egg = (y) => 1 + EGG * Math.exp(-(((y - 1.5) / 0.95) ** 2));
const cr = (p0, p1, p2, p3, t) => 0.5 * ((2 * p1) + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (-p0 + 3 * p1 - 3 * p2 + p3) * t * t * t);
const SAMPLES = (() => {
  const out = [];
  for (let i = 0; i < PROFILE.length - 1; i++) {
    const a = PROFILE[Math.max(i - 1, 0)], b = PROFILE[i], c = PROFILE[i + 1], d = PROFILE[Math.min(i + 2, PROFILE.length - 1)];
    for (let k = 0; k < 8; k++) { const t = k / 8, y = cr(a[1], b[1], c[1], d[1], t); out.push([Math.max(0.015, cr(a[0], b[0], c[0], d[0], t)) * egg(y), y]); }
  }
  out.push(PROFILE[PROFILE.length - 1]);
  return out; // [radio, y]
})();
export function bodyRadiusAt(y) {
  if (y <= SAMPLES[0][1]) return SAMPLES[0][0];
  for (let i = 1; i < SAMPLES.length; i++) {
    const [r1, y1] = SAMPLES[i - 1], [r2, y2] = SAMPLES[i];
    if (y <= y2) return r1 + (r2 - r1) * ((y - y1) / Math.max(1e-6, y2 - y1));
  }
  return 0;
}
// punto de la superficie del cuerpo a cierta altura y ángulo (0 = frente)
export function bodySurface(y, ang = 0, out = new THREE.Vector3(), lift = 0) {
  const r = bodyRadiusAt(y) + lift;
  return out.set(r * Math.sin(ang), y, DEPTH * r * Math.cos(ang));
}

// Degradados de la hoja (paleta: turquesa #1695A8 · azul #177DB4 · rey #1556A3 · marino #0C357C), por altura
const RAMP = {
  // ajustados franja por franja contra la hoja (render con las luces del escenario)
  head: [[0, '#04103A'], [0.3, '#0B2A6E'], [0.55, '#0F4584'], [0.78, '#1A6194'], [1, '#1C8BA6']],
  body: [[0, '#030A3E'], [0.3, '#122F78'], [0.55, '#0F4C86'], [0.72, '#1A6894'], [0.88, '#137596'], [1, '#147C9E']],
  arm: [[0, '#0A2F6C'], [0.5, '#0E5592'], [1, '#1683A8']],
};
const _ca = new THREE.Color(), _cb = new THREE.Color();
function ramp(stops, t, out) {
  t = Math.min(1, Math.max(0, t));
  for (let i = 1; i < stops.length; i++) {
    if (t <= stops[i][0]) { const k = (t - stops[i - 1][0]) / (stops[i][0] - stops[i - 1][0]); return out.copy(_ca.set(stops[i - 1][1])).lerp(_cb.set(stops[i][1]), k); }
  }
  return out.set(stops[stops.length - 1][1]);
}
function paint(geo, stops) {
  geo.computeVertexNormals(); geo.computeBoundingBox();
  const p = geo.attributes.position, bb = geo.boundingBox, h = bb.max.y - bb.min.y || 1;
  const col = new Float32Array(p.count * 3), c = new THREE.Color();
  for (let i = 0; i < p.count; i++) { ramp(stops, (p.getY(i) - bb.min.y) / h, c); col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b; }
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return geo;
}

// Textura «soft touch»: grano muy fino como mapa de normales (casi invisible, quita el brillo de plástico)
let GRAIN = null;
function grainTex() {
  if (GRAIN || typeof document === 'undefined') return GRAIN;
  const N = 256, cv = document.createElement('canvas'); cv.width = cv.height = N;
  const g = cv.getContext('2d'), img = g.createImageData(N, N), hgt = new Float32Array(N * N);
  let s = 12345; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < N * N; i++) hgt[i] = rnd();
  // suavizado ligero para que el grano sea redondo, no ruido de TV
  const sm = new Float32Array(N * N);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    let a = 0; for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) a += hgt[((y + dy + N) % N) * N + ((x + dx + N) % N)];
    sm[y * N + x] = a / 9;
  }
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const hx = sm[y * N + ((x + 1) % N)] - sm[y * N + ((x - 1 + N) % N)], hy = sm[((y + 1) % N) * N + x] - sm[((y - 1 + N) % N) * N + x];
    const nx = -hx * 2.2, ny = -hy * 2.2, nz = 1, l = Math.hypot(nx, ny, nz), o = (y * N + x) * 4;
    img.data[o] = (nx / l * 0.5 + 0.5) * 255; img.data[o + 1] = (ny / l * 0.5 + 0.5) * 255; img.data[o + 2] = (nz / l * 0.5 + 0.5) * 255; img.data[o + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  GRAIN = new THREE.CanvasTexture(cv); GRAIN.wrapS = GRAIN.wrapT = THREE.RepeatWrapping; GRAIN.repeat.set(7, 4);
  return GRAIN;
}
// Brillo de contorno turquesa (como la luz de estudio de la hoja): se suma a la emisión según el ángulo de visión
function addRim(mat, color = '#38c4e2', k = 0.32, pw = 2.4) {
  const u = (mat.userData.rimU = { value: new THREE.Color(color).multiplyScalar(k) });
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.uRim = u;
    sh.fragmentShader = 'uniform vec3 uRim;\n' + sh.fragmentShader.replace('#include <emissivemap_fragment>',
      `#include <emissivemap_fragment>
      { float fr = 1.0 - clamp(dot(normalize(normal), normalize(vViewPosition)), 0.0, 1.0); totalEmissiveRadiance += uRim * pow(fr, ${pw.toFixed(2)}); }`);
  };
  mat.customProgramCacheKey = () => 'valu-rim-' + color + k + pw;
  return mat;
}
export function valuSkin(o = {}) {
  const tex = grainTex();
  const m = new THREE.MeshPhysicalMaterial({
    vertexColors: true, roughness: 0.6, metalness: 0, envMapIntensity: 0.25,
    specularIntensity: 0.3, specularColor: new THREE.Color('#bfeaff'),
    sheen: 0.35, sheenRoughness: 0.5, sheenColor: new THREE.Color('#1d9cc4'),
    clearcoat: 0.06, clearcoatRoughness: 0.7,
    ...(tex ? { normalMap: tex, normalScale: new THREE.Vector2(0.1, 0.1) } : {}),
    ...o,
  });
  return addRim(m, '#2fbfe0', 0.12, 3);
}

// ---- Logo facial «ō»: tubos aplanados que siguen la superficie de la esfera ----
function onSphere(u, v, R = 1, out = new THREE.Vector3()) { const z = Math.sqrt(Math.max(0.0001, R * R - u * u - v * v)); return out.set(u, v, z).normalize(); }
function embossTube(path, r, flat, closed, lift = 0.016, tubSeg = 16) {
  const N = path.length, pos = [], nor = [], idx = [];
  for (let i = 0; i < N; i++) {
    const [u, v] = path[i];
    const prev = closed ? path[(i - 1 + N) % N] : path[Math.max(0, i - 1)], next = closed ? path[(i + 1) % N] : path[Math.min(N - 1, i + 1)];
    let tu = next[0] - prev[0], tv = next[1] - prev[1]; const tl = Math.hypot(tu, tv) || 1; tu /= tl; tv /= tl;
    const sn = onSphere(u, v), base = sn.clone().multiplyScalar(1 + lift);
    const side = new THREE.Vector3(tv, -tu, 0); side.sub(sn.clone().multiplyScalar(side.dot(sn))).normalize();
    for (let j = 0; j <= tubSeg; j++) {
      const a = (j / tubSeg) * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a);
      const off = side.clone().multiplyScalar(ca * r).add(sn.clone().multiplyScalar(Math.max(sa, -0.5) * r * flat));
      pos.push(base.x + off.x, base.y + off.y, base.z + off.z);
      const nn = side.clone().multiplyScalar(ca).add(sn.clone().multiplyScalar(sa * 1.6)).normalize(); nor.push(nn.x, nn.y, nn.z);
    }
  }
  const segs = closed ? N : N - 1;
  for (let i = 0; i < segs; i++) { const a = i * (tubSeg + 1), b = ((i + 1) % N) * (tubSeg + 1); for (let j = 0; j < tubSeg; j++) idx.push(a + j, b + j, a + j + 1, b + j, b + j + 1, a + j + 1); }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setIndex(idx);
  return g;
}
// Medido en la hoja (radios de la cabeza, vista de frente): barra centrada a +0.495, ancho total 0.99 y grosor 0.19;
// aro de 1.06 × 0.80 por fuera, centrado a −0.128, con trazo de 0.17 y esquinas de rectángulo redondeado.
const BAR_V = 0.495, BAR_R = 0.095, BAR_U = 0.496 - BAR_R;
const RING_V = -0.128, RING_R = 0.085, RING_A = 0.531 - RING_R, RING_B = 0.40 - RING_R;
function ringPath(n = 160, e = 3.1) {
  const pts = [];
  for (let k = 0; k < n; k++) { const a = (k / n) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a); pts.push([RING_A * Math.sign(c) * Math.pow(Math.abs(c), 2 / e), RING_V + RING_B * Math.sign(s) * Math.pow(Math.abs(s), 2 / e)]); }
  return pts;
}

// ---- Aletas: planas como en la hoja (vistas de frente son delgadas; de lado, un óvalo ancho) ----
export const ARM_RX = 0.21, ARM_RY = 1.05, ARM_RZ = 0.34;
// centro de reposo, distancia del pivote (hombro) al centro y apertura de la punta hacia afuera
const ARM_C = [1.28, 2.34, 0.03], ARM_L = 1.13, ARM_TILT = 13 * Math.PI / 180;

// ---- Geometrías (en caché por resolución) ----
const CACHE = {};
function geos(seg) {
  if (CACHE[seg]) return CACHE[seg];
  const lathe = [new THREE.Vector2(0.0001, SAMPLES[0][1]), ...SAMPLES.map(([r, y]) => new THREE.Vector2(r, y)), new THREE.Vector2(0.0001, SAMPLES[SAMPLES.length - 1][1])];
  const body = new THREE.LatheGeometry(lathe, seg); body.scale(1, 1, DEPTH); paint(body, RAMP.body);
  const head = new THREE.SphereGeometry(1, seg, Math.round(seg * 0.6)); paint(head, RAMP.head);
  // aleta: elipsoide plano, un poco más llena arriba (hombro) y con la punta redondeada
  const arm = new THREE.SphereGeometry(1, Math.round(seg * 0.6), Math.round(seg * 0.4));
  { const p = arm.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i), w = 1 + 0.08 * y; p.setXYZ(i, p.getX(i) * w, y, p.getZ(i) * w); } }
  arm.scale(ARM_RX, ARM_RY, ARM_RZ); paint(arm, RAMP.arm);
  const barPts = []; for (let i = 0; i <= 40; i++) barPts.push([-BAR_U + (2 * BAR_U * i) / 40, BAR_V]);
  const bar = embossTube(barPts, BAR_R, 0.5, false);
  const cap = new THREE.SphereGeometry(BAR_R, 16, 12);
  const ringC = onSphere(0, RING_V);
  const ring = embossTube(ringPath(), RING_R, 0.5, true); ring.translate(-ringC.x, -ringC.y, -ringC.z);
  return (CACHE[seg] = { body, head, arm, bar, cap, ring, ringC });
}

export function buildValu(o = {}) {
  const seg = o.seg || 64, G = geos(seg);
  const root = new THREE.Group(); root.name = 'valu';
  const mat = valuSkin();
  const white = new THREE.MeshPhysicalMaterial({ color: '#fbfdff', roughness: 0.42, clearcoat: 0.25, clearcoatRoughness: 0.35, sheen: 0.5, sheenColor: new THREE.Color('#ffffff'), emissive: '#ffffff', emissiveIntensity: 0.07, envMapIntensity: 0.55 });

  const bodyPivot = new THREE.Group(); root.add(bodyPivot);
  const body = new THREE.Mesh(G.body, mat); body.name = 'body'; bodyPivot.add(body);
  // En los sets 3D la luz es ~2.5× la del VALU vivo: bajamos el albedo de día para conservar el azul de la referencia
  // (de noche el set ya se oscurece solo, así que el factor vuelve a 1).
  if (!o.live) body.onBeforeRender = (r, scene) => {
    const ei = scene.environmentIntensity ?? 1, night = Math.min(1, Math.max(0, (1 - ei) / 0.7));
    mat.color.setScalar(0.6 + 0.4 * night);
  };

  // cabeza: pivote en la unión con el cuerpo (el cuello), para que gire y se incline con naturalidad
  const headPivot = new THREE.Group(); headPivot.position.y = 3.6; bodyPivot.add(headPivot);
  const head = new THREE.Group(); head.position.y = HEAD_Y - headPivot.position.y; head.scale.setScalar(HEAD_S); headPivot.add(head);
  head.add(new THREE.Mesh(G.head, mat));
  const brow = new THREE.Group(); brow.name = 'brow'; head.add(brow);
  brow.add(new THREE.Mesh(G.bar, white));
  [-BAR_U, BAR_U].forEach((u) => { const c = new THREE.Mesh(G.cap, white); const p = onSphere(u, BAR_V).multiplyScalar(1.016); c.position.copy(p); c.lookAt(p.clone().multiplyScalar(2)); c.scale.set(1, 1, 0.5); brow.add(c); });
  const eye = new THREE.Group(); eye.name = 'eye'; eye.position.copy(G.ringC); head.add(eye);
  eye.add(new THREE.Mesh(G.ring, white));

  // aletas
  const mkArm = (side) => {
    const piv = new THREE.Group();
    piv.position.set(side * (ARM_C[0] - ARM_L * Math.sin(ARM_TILT)), ARM_C[1] + ARM_L * Math.cos(ARM_TILT), ARM_C[2]);
    const m = new THREE.Mesh(G.arm, mat); m.position.y = -ARM_L; piv.add(m);
    piv.rotation.z = side * ARM_TILT; piv.userData.rest = side * ARM_TILT;
    bodyPivot.add(piv); return piv;
  };
  const armL = mkArm(-1), armR = mkArm(1);

  const parts = { root, bodyPivot, body, headPivot, head, brow, eye, armL, armR, mat, white };
  parts.acc = {};
  if (o.accessories !== false) buildAccessories(parts);
  if (o.hat) wearHat(parts, o.hat, o.hatColor);
  if (o.outfit) wearOutfit(parts, o.outfit, o);
  root.traverse((m) => { if (m.isMesh) m.castShadow = !!o.shadows; });
  return parts;
}

// ---- Accesorios ----
const C = (h) => new THREE.Color(h);
const cloth = (color, o = {}) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.85, sheen: 0.35, sheenColor: C('#ffe9e0'), sheenRoughness: 0.7, ...o });
const leather = (color = '#6b3f22') => new THREE.MeshPhysicalMaterial({ color, roughness: 0.55, clearcoat: 0.2 });
const metal = (color = '#D9A441') => new THREE.MeshPhysicalMaterial({ color, metalness: 1, roughness: 0.3 });

function chefHat() {
  const g = new THREE.Group(), w = cloth('#fbfbf7', { roughness: 0.75 });
  const band = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.66, 0.42, 40, 1, true), w); band.position.y = 0.21; g.add(band);
  [[0, 0.72, 0, 0.5], [0.34, 0.62, 0.12, 0.36], [-0.34, 0.62, 0.12, 0.36], [0.2, 0.66, -0.3, 0.36], [-0.2, 0.66, -0.3, 0.36], [0, 0.6, 0.34, 0.34]]
    .forEach(([x, y, z, r]) => { const s = new THREE.Mesh(new THREE.SphereGeometry(r, 28, 20), w); s.position.set(x, y, z); g.add(s); });
  g.position.y = 0.72; g.rotation.z = -0.12; g.rotation.x = -0.08;
  return g;
}
function tricorn(color = '#1b1b22', trim = '#D9A441') {
  const g = new THREE.Group(), m = cloth(color, { roughness: 0.7 });
  const crown = new THREE.Mesh(new THREE.SphereGeometry(0.66, 36, 18, 0, Math.PI * 2, 0, Math.PI / 2), m); crown.scale.y = 0.75; g.add(crown);
  const s = new THREE.Shape(); const n = 3, R0 = 1.18, rr = 0.34;
  for (let i = 0; i < n; i++) {
    const a = Math.PI / 2 + (i * 2 * Math.PI) / n, a2 = a + (2 * Math.PI) / n;
    const p = [Math.cos(a) * R0, Math.sin(a) * R0], q = [Math.cos(a2) * R0, Math.sin(a2) * R0];
    if (i === 0) s.moveTo(p[0] * (1 - rr) + q[0] * rr, p[1] * (1 - rr) + q[1] * rr);
    s.lineTo(q[0] * (1 - rr) + p[0] * rr, q[1] * (1 - rr) + p[1] * rr);
    const r2 = [Math.cos(a2 + (2 * Math.PI) / n) * R0, Math.sin(a2 + (2 * Math.PI) / n) * R0];
    s.quadraticCurveTo(q[0], q[1], q[0] * (1 - rr) + r2[0] * rr, q[1] * (1 - rr) + r2[1] * rr);
  }
  const bg = new THREE.ExtrudeGeometry(s, { depth: 0.05, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 2, curveSegments: 16 });
  bg.rotateX(-Math.PI / 2);
  const p = bg.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), d = Math.hypot(x, z); p.setY(i, p.getY(i) + Math.max(0, d - 0.55) ** 2 * 1.05); }
  bg.computeVertexNormals();
  g.add(new THREE.Mesh(bg, m));
  if (trim) { const t = new THREE.Mesh(new THREE.TorusGeometry(0.67, 0.035, 8, 48), metal(trim)); t.rotation.x = Math.PI / 2; t.position.y = 0.04; g.add(t); }
  g.position.y = 0.66; g.rotation.x = -0.1;
  return g;
}
function feather(color = '#f3ead8') {
  const s = new THREE.Shape(); s.moveTo(0, 0); s.quadraticCurveTo(0.2, 0.5, 0.07, 1.25); s.quadraticCurveTo(-0.14, 0.6, 0, 0);
  const geo = new THREE.ExtrudeGeometry(s, { depth: 0.01, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.012, bevelSegments: 2, curveSegments: 14 });
  const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i); p.setZ(i, p.getZ(i) - y * y * 0.35); p.setX(i, p.getX(i) - y * y * 0.18); }
  geo.computeVertexNormals();
  const f = new THREE.Mesh(geo, cloth(color, { side: THREE.DoubleSide, roughness: 0.9 }));
  const quill = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.02, 1.2, 6), cloth('#cdbb98')); quill.position.y = 0.6; quill.rotation.x = -0.3;
  const g = new THREE.Group(); g.add(f, quill); return g;
}
function beret(color = '#7A1F2B', withFeather = false) {
  const g = new THREE.Group(), m = cloth(color);
  const b = new THREE.Mesh(new THREE.SphereGeometry(0.92, 36, 18), m); b.scale.set(1, 0.34, 1); g.add(b);
  const band = new THREE.Mesh(new THREE.TorusGeometry(0.7, 0.07, 10, 40), cloth('#4a1018')); band.rotation.x = Math.PI / 2; band.position.y = -0.12; g.add(band);
  const st = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.07, 0.16, 10), m); st.position.y = 0.32; g.add(st);
  if (withFeather) { const f = feather(); f.position.set(-0.62, 0.1, -0.1); f.rotation.set(-0.35, 0.2, 0.75); f.scale.setScalar(1.35); g.add(f); }
  g.position.set(0.16, 0.7, -0.05); g.rotation.z = -0.3; g.rotation.x = -0.08;
  return g;
}
function topHat() {
  const g = new THREE.Group(), m = cloth('#16161b', { roughness: 0.55 });
  const c = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.52, 0.9, 32), m); c.position.y = 0.45; g.add(c);
  g.add(new THREE.Mesh(new THREE.CylinderGeometry(0.86, 0.86, 0.05, 40), m));
  const band = new THREE.Mesh(new THREE.CylinderGeometry(0.525, 0.53, 0.14, 32), cloth('#8E3F3F')); band.position.y = 0.12; g.add(band);
  g.position.y = 0.78; g.rotation.z = 0.1;
  return g;
}
// sombrero de ala ancha neerlandés (funcionario de la VOC)
function dutchHat() {
  const g = new THREE.Group(), m = cloth('#17161a', { roughness: 0.6 });
  const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.6, 0.8, 32), m); crown.position.y = 0.4; g.add(crown);
  const brim = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 1.25, 0.05, 48), m); g.add(brim);
  const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.2, 0.05), metal('#C9A44A')); buckle.position.set(0, 0.12, 0.58); g.add(buckle);
  const band = new THREE.Mesh(new THREE.CylinderGeometry(0.585, 0.6, 0.16, 32), cloth('#2a2622')); band.position.y = 0.09; g.add(band);
  g.position.y = 0.74; g.rotation.x = -0.12;
  return g;
}
// gorro de marinero (lana)
// M6: gorra de capitán (skipper): corona blanca, banda azul marino, visera negra brillante, cordón y ancla de latón
function skipperCap() {
  const g = new THREE.Group();
  const white = cloth('#f7f5ef', { roughness: 0.7 }), navy = cloth('#14253f', { roughness: 0.8 });
  const visorM = new THREE.MeshPhysicalMaterial({ color: '#0d0f14', roughness: 0.18, clearcoat: 1, clearcoatRoughness: 0.08 });
  const band = new THREE.Mesh(new THREE.CylinderGeometry(0.98, 1.0, 0.34, 48, 1, true), navy); band.position.y = 0.12; g.add(band);
  const bandIn = new THREE.Mesh(new THREE.CylinderGeometry(0.97, 0.99, 0.34, 48, 1, true), navy); bandIn.material = navy.clone(); bandIn.material.side = THREE.BackSide; bandIn.position.y = 0.12; g.add(bandIn);
  // corona: disco ancho, ligeramente abombado y caído hacia atrás
  const crownG = new THREE.CylinderGeometry(1.16, 1.0, 0.36, 56, 3);
  const cp = crownG.attributes.position;
  for (let i = 0; i < cp.count; i++) { const x = cp.getX(i), y = cp.getY(i), z = cp.getZ(i), d = Math.hypot(x, z); if (y > 0.1) cp.setY(i, y + 0.12 * (1 - (d / 1.16) ** 2)); }
  crownG.computeVertexNormals();
  const crown = new THREE.Mesh(crownG, white); crown.position.y = 0.46; g.add(crown);
  const top = new THREE.Mesh(new THREE.CircleGeometry(1.16, 56), white); top.rotation.x = -Math.PI / 2; top.position.y = 0.65; top.scale.set(1, 1, 1); g.add(top);
  const piping = new THREE.Mesh(new THREE.TorusGeometry(1.16, 0.03, 8, 64), white); piping.rotation.x = Math.PI / 2; piping.position.y = 0.64; g.add(piping);
  // visera al frente (+z)
  // media luna: borde interior pegado a la banda (r = 1) y borde exterior que sobresale 0.42 al centro y se afila a los lados
  const vs = new THREE.Shape(); vs.absarc(0, 0, 1.0, Math.PI * 0.08, Math.PI * 0.92, false); vs.absarc(0, 0.434, 0.986, Math.PI + 0.189, -0.189, true); vs.closePath();
  const vg = new THREE.ExtrudeGeometry(vs, { depth: 0.04, bevelEnabled: true, bevelThickness: 0.015, bevelSize: 0.015, bevelSegments: 2, curveSegments: 24 });
  vg.rotateX(Math.PI / 2);
  const visor = new THREE.Mesh(vg, visorM); visor.position.set(0, -0.03, 0.02); visor.rotation.x = 0.32; g.add(visor);
  // cordón dorado y botones
  const cord = new THREE.Mesh(new THREE.TorusGeometry(1.0, 0.028, 8, 48, Math.PI * 0.62), metal('#D9A441')); cord.rotation.set(Math.PI / 2, 0, Math.PI * 0.19); cord.position.y = 0.04; g.add(cord);
  [-1, 1].forEach((sd) => { const b = new THREE.Mesh(new THREE.SphereGeometry(0.06, 12, 10), metal('#D9A441')); b.position.set(sd * 0.8, 0.05, 0.6); g.add(b); });
  // ancla bordada al frente
  const anc = new THREE.Group(); anc.position.set(0, 0.2, 1.0); anc.rotation.x = -0.05; g.add(anc);
  const am = metal('#E3B54F');
  const shank = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.3, 8), am); anc.add(shank);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.018, 6, 16), am); ring.position.y = 0.19; anc.add(ring);
  const stock = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.18, 8), am); stock.rotation.z = Math.PI / 2; stock.position.y = 0.1; anc.add(stock);
  const arms = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.022, 6, 20, Math.PI), am); arms.rotation.z = Math.PI; arms.position.y = -0.06; anc.add(arms);
  const laurel = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.014, 6, 24, Math.PI * 1.3), am); laurel.rotation.z = -Math.PI * 1.15; laurel.position.y = 0.04; anc.add(laurel);
  g.position.y = 0.52; g.rotation.x = -0.14; g.scale.setScalar(0.92);
  return g;
}
function sailorCap(color = '#B33A2E') {
  const g = new THREE.Group(), m = cloth(color, { roughness: 0.95 });
  const c = new THREE.Mesh(new THREE.SphereGeometry(0.82, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2), m); c.scale.y = 0.9; g.add(c);
  const roll = new THREE.Mesh(new THREE.TorusGeometry(0.83, 0.13, 10, 36), cloth('#f1e6d2')); roll.rotation.x = Math.PI / 2; g.add(roll);
  const pom = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 10), cloth('#f1e6d2')); pom.position.y = 0.78; g.add(pom);
  g.position.y = 0.42; g.rotation.z = 0.15;
  return g;
}
export function tie() {
  const g = new THREE.Group();
  const m = new THREE.MeshPhysicalMaterial({ color: '#A8393A', roughness: 0.45, clearcoat: 0.3 });
  const s = new THREE.Shape(); s.moveTo(-0.11, 0); s.lineTo(0.11, 0); s.lineTo(0.22, -0.95); s.lineTo(0, -1.2); s.lineTo(-0.22, -0.95); s.closePath();
  const geo = new THREE.ExtrudeGeometry(s, { depth: 0.03, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 2 });
  const top = 3.38, p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) { const y = top + p.getY(i), r = bodyRadiusAt(y), x = p.getX(i); p.setZ(i, DEPTH * Math.sqrt(Math.max(0, r * r - x * x)) + 0.03 + p.getZ(i)); p.setY(i, y); }
  geo.computeVertexNormals();
  g.add(new THREE.Mesh(geo, m));
  const knot = new THREE.Mesh(new THREE.SphereGeometry(0.14, 16, 12), m); knot.scale.set(1.1, 0.9, 0.7); knot.position.copy(bodySurface(top + 0.02, 0, new THREE.Vector3(), 0.05)); g.add(knot);
  const collarM = cloth('#f7f7f4', { roughness: 0.6 });
  [-1, 1].forEach((sd) => { const c = new THREE.Mesh(new THREE.ConeGeometry(0.17, 0.36, 3), collarM); c.position.copy(bodySurface(top + 0.1, sd * 0.3, new THREE.Vector3(), 0.02)); c.rotation.set(0.3, 0, sd * 2.4); c.scale.z = 0.35; g.add(c); });
  return g;
}
// golilla blanca plisada (cuello de gorguera)
function ruff() {
  const geo = new THREE.TorusGeometry(0.62, 0.2, 14, 72); const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), a = Math.atan2(y, x), w = 1 + 0.18 * Math.sin(a * 22); p.setX(i, x * w); p.setY(i, y * w); }
  geo.computeVertexNormals();
  const m = new THREE.Mesh(geo, cloth('#fbf8ef', { roughness: 0.7 })); m.rotation.x = Math.PI / 2; m.scale.set(1, 1, 0.55); m.position.y = by(2.17);
  return m;
}
function neckerchief(color = '#C8452E') {
  const s = new THREE.Shape(); s.moveTo(-0.42, 0); s.lineTo(0.42, 0); s.lineTo(0, -0.55); s.closePath();
  const geo = new THREE.ExtrudeGeometry(s, { depth: 0.02, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.03, bevelSegments: 2 });
  const top = 3.5, p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) { const y = top + p.getY(i), r = bodyRadiusAt(y), x = p.getX(i); p.setZ(i, DEPTH * Math.sqrt(Math.max(0, r * r - x * x)) + 0.03 + p.getZ(i)); p.setY(i, y); }
  geo.computeVertexNormals();
  const g = new THREE.Group(); g.add(new THREE.Mesh(geo, cloth(color)));
  const band = new THREE.Mesh(new THREE.TorusGeometry(1, 0.06, 8, 48), cloth(color)); band.rotation.x = Math.PI / 2; band.scale.set(bodyRadiusAt(top) + 0.03, (bodyRadiusAt(top) + 0.03) * DEPTH, 1); band.position.y = top; g.add(band);
  return g;
}
export function magnifier() {
  const g = new THREE.Group(), gm = metal('#D9A441');
  g.add(new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.075, 14, 48), gm));
  g.add(new THREE.Mesh(new THREE.CircleGeometry(0.47, 40), new THREE.MeshPhysicalMaterial({ color: '#cfefff', transparent: true, opacity: 0.25, roughness: 0.05, clearcoat: 1, depthWrite: false })));
  const h = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 0.8, 16), leather('#5b3320')); h.position.y = -0.92; g.add(h);
  const nk = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.14, 16), gm); nk.position.y = -0.55; g.add(nk);
  return g;
}
// Capa del comerciante: cae por la espalda, por detrás de las aletas
function cape(color = '#6E1F2A') {
  const pos = [], idx = [], rows = 26, cols = 40, a0 = Math.PI * 0.52, a1 = Math.PI * 1.48;
  const yTop = 3.72, yBot = 0.55;
  for (let i = 0; i <= rows; i++) {
    const t = i / rows, y = yTop + (yBot - yTop) * t;
    for (let j = 0; j <= cols; j++) {
      const a = a0 + (a1 - a0) * (j / cols);
      const r = Math.max(bodyRadiusAt(y), 0.6) + 0.16 + Math.pow(t, 0.8) * 0.42 + 0.06 * Math.sin(j * 1.3) * t;
      pos.push(r * Math.sin(a), y, DEPTH * r * Math.cos(a) - 0.05);
      if (i < rows && j < cols) { const k = i * (cols + 1) + j; idx.push(k, k + cols + 1, k + 1, k + 1, k + cols + 1, k + cols + 2); }
    }
  }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setIndex(idx); geo.computeVertexNormals();
  const g = new THREE.Group();
  g.add(new THREE.Mesh(geo, cloth(color, { side: THREE.DoubleSide })));
  const cR = bodyRadiusAt(3.58) + 0.1;
  const collar = new THREE.Mesh(new THREE.TorusGeometry(1, 0.11, 10, 48), cloth('#4a1018')); collar.rotation.x = Math.PI / 2; collar.scale.set(cR, cR * DEPTH, 1); collar.position.y = 3.58; g.add(collar);
  const clasp = new THREE.Mesh(new THREE.SphereGeometry(0.1, 12, 10), metal()); clasp.position.copy(bodySurface(3.55, 0, new THREE.Vector3(), 0.08)); g.add(clasp);
  return g;
}
// cinturón con hebilla + bolsa al costado (comerciante)
function beltBag() {
  const g = new THREE.Group(), y = 1.95, r = bodyRadiusAt(y) + 0.035;
  const belt = new THREE.Mesh(new THREE.TorusGeometry(1, 0.085, 8, 64), leather('#3e2414')); belt.rotation.x = Math.PI / 2; belt.scale.set(r, r * DEPTH, 1.6); belt.position.y = y; g.add(belt);
  const bk = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.045, 8, 4), metal()); bk.rotation.z = Math.PI / 4; bk.position.copy(bodySurface(y, 0, new THREE.Vector3(), 0.1)); g.add(bk);
  const bag = new THREE.Group(); bag.position.copy(bodySurface(1.55, 0.95, new THREE.Vector3(), 0.22)); bag.rotation.y = 0.95; g.add(bag);
  const pts = [[0, -0.32], [0.3, -0.3], [0.38, -0.05], [0.34, 0.25], [0.12, 0.33], [0, 0.34]].map(([x, yy]) => new THREE.Vector2(x, yy));
  const sack = new THREE.Mesh(new THREE.LatheGeometry(pts, 20), leather('#7a4a26')); sack.scale.set(1, 1, 0.6); bag.add(sack);
  const flap = new THREE.Mesh(new THREE.SphereGeometry(0.36, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2.4), leather('#5e3519')); flap.scale.set(1, 0.4, 0.62); flap.position.y = 0.26; bag.add(flap);
  // pergamino enrollado
  const scroll = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.7, 14), cloth('#efe2c4')); scroll.position.set(0.15, 0.45, -0.05); scroll.rotation.z = 0.5; bag.add(scroll);
  // correa cruzada
  const strapPts = []; for (let i = 0; i <= 24; i++) { const t = i / 24, yy = 3.45 + (1.75 - 3.45) * t, a = -0.55 + 1.5 * t; strapPts.push(bodySurface(yy, a, new THREE.Vector3(), 0.04)); }
  g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(strapPts), 40, 0.05, 6), leather('#3e2414')));
  return g;
}

function buildAccessories(P) {
  const hatSlot = new THREE.Group(); P.head.add(hatSlot);
  const mk = (name, obj, parent) => { obj.userData.base = obj.scale.clone(); obj.visible = false; parent.add(obj); P.acc[name] = obj; };
  mk('chef', chefHat(), hatSlot);
  mk('captain', tricorn('#15151c', '#D9A441'), hatSlot);
  mk('skipper', skipperCap(), hatSlot);
  mk('merchant', beret('#7A1F2B', true), hatSlot);
  mk('tie', tie(), P.bodyPivot);
  mk('cape', cape(), P.bodyPivot);
  mk('bag', beltBag(), P.bodyPivot);
  const lupa = magnifier(); lupa.position.set(0.05, -2.0, 0.4); lupa.rotation.set(0, 0, -0.2); mk('lupa', lupa, P.armR);
  // M2: vestuario y objetos por tema
  mk('phones', headphones(), P.head);
  mk('hardhat', hardHat(), hatSlot);
  mk('hoodie', hoodie(), P.bodyPivot);
  mk('hoodieL', sleeve('#173A5E'), P.armL); mk('hoodieR', sleeve('#173A5E'), P.armR);
  mk('jacket', jacket(), P.bodyPivot);
  mk('jacketL', sleeve('#1E2B45'), P.armL); mk('jacketR', sleeve('#1E2B45'), P.armR);
  const sh = heldShield(); sh.position.set(0.15, -1.95, 0.55); sh.rotation.set(0.1, -0.35, -0.15); mk('shieldH', sh, P.armR);
  const cn = heldCoin(); cn.position.set(0.1, -2.15, 0.5); cn.rotation.set(0.2, -0.4, -0.1); mk('coinH', cn, P.armR);
  const ar = heldArrow(); ar.position.set(0.2, -2.0, 0.5); ar.rotation.set(0, -0.3, 0.1); mk('arrowH', ar, P.armR);
  const st = pointerStick(); st.position.set(0.05, -2.1, 0.3); mk('stick', st, P.armR);
  const bk = basket(); bk.position.set(-0.05, -2.25, 0.25); mk('basket', bk, P.armL);
  // M4: mandil de panadero
  mk('apron', apron('#fbfaf6', '#D9A441'), P.bodyPivot);
}

// Accesorio con escala animable 0..1 (con rebote)
export function setAcc(P, name, v) {
  const o = P.acc[name]; if (!o) return;
  const on = v > 0.001; o.visible = on;
  if (on) { const k = v < 1 ? 1 + Math.sin(v * Math.PI) * 0.18 * (1 - v) : 1; o.scale.copy(o.userData.base).multiplyScalar(Math.max(0.001, v) * k); }
}

export function wearHat(P, kind, color) {
  let o;
  if (kind === 'beret') o = beret(color || '#8E3F3F', false);
  else if (kind === 'merchant') o = beret(color || '#7A1F2B', true);
  else if (kind === 'tricorn') o = tricorn(color || '#1b1b22', null);
  else if (kind === 'captain') o = tricorn('#15151c', '#D9A441');
  else if (kind === 'skipper') o = skipperCap();
  else if (kind === 'top') o = topHat();
  else if (kind === 'chef') o = chefHat();
  else if (kind === 'dutch') o = dutchHat();
  else if (kind === 'sailor') o = sailorCap(color);
  if (o) P.head.add(o);
  if (kind === 'tie') P.bodyPivot.add(tie());
  return o;
}
export function wearOutfit(P, kind, o = {}) {
  if (kind === 'worker') { P.head.add(hardHat()); }
  if (kind === 'suit') { P.bodyPivot.add(jacket(o.suitColor), tie()); P.armL.add(sleeve(o.suitColor || '#1E2B45')); P.armR.add(sleeve(o.suitColor || '#1E2B45')); }
  if (kind === 'trader') { P.head.add(headphones()); P.bodyPivot.add(tie()); }
  if (kind === 'hoodie') { P.head.add(headphones()); P.bodyPivot.add(hoodie()); P.armL.add(sleeve('#173A5E')); P.armR.add(sleeve('#173A5E')); }
  if (kind === 'clerk') { wearHat(P, 'dutch'); P.bodyPivot.add(ruff()); }
  if (kind === 'sailor') { wearHat(P, 'sailor', o.capColor); P.bodyPivot.add(neckerchief(o.scarf || '#f1e6d2')); }
  if (kind === 'merchant') { wearHat(P, 'merchant'); P.bodyPivot.add(cape(o.capeColor), beltBag()); }
}

// Mini VALU para multitudes: misma forma, menos polígonos; escala interna para conservar la talla anterior (4.82)
export function miniValu(opts = {}) {
  const P = buildValu({ seg: opts.seg || 30, accessories: false, hat: opts.hat, hatColor: opts.hatColor, outfit: opts.outfit, capColor: opts.capColor, scarf: opts.scarf, shadows: opts.shadows });
  const outer = new THREE.Group(); outer.add(P.root); P.root.scale.setScalar(4.82 / VALU_H); P.inner = P.root; P.root = outer;
  return P;
}

// ===== M2 · vestuario nuevo =====
// Audífonos: diadema sobre la cabeza y dos copas a los lados (coordenadas de la cabeza: radio 1)
export function headphones(color = '#1b2433', accent = '#24C5CB') {
  const g = new THREE.Group(), m = new THREE.MeshPhysicalMaterial({ color, roughness: 0.35, clearcoat: 0.6 }), pad = cloth('#2a3344', { roughness: 0.9 });
  const band = new THREE.Mesh(new THREE.TorusGeometry(1.1, 0.09, 12, 48, Math.PI), m); band.position.y = 0.05; g.add(band);
  [-1, 1].forEach((sd) => {
    const cup = new THREE.Group(); cup.position.set(sd * 1.05, 0.02, 0); cup.rotation.z = sd * Math.PI / 2; g.add(cup);
    const shell = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.46, 0.26, 32), m); cup.add(shell);
    const cushion = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.1, 10, 28), pad); cushion.rotation.x = Math.PI / 2; cushion.position.y = -0.14; cup.add(cushion);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.035, 8, 32), new THREE.MeshPhysicalMaterial({ color: accent, emissive: accent, emissiveIntensity: 0.35, roughness: 0.3 })); ring.rotation.x = Math.PI / 2; ring.position.y = 0.14; cup.add(ring);
  });
  return g;
}
// Casco de obra amarillo
export function hardHat() {
  const g = new THREE.Group(), m = new THREE.MeshPhysicalMaterial({ color: '#F4C02E', roughness: 0.35, clearcoat: 0.7 });
  const dome = new THREE.Mesh(new THREE.SphereGeometry(1.06, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2), m); dome.scale.y = 0.82; g.add(dome);
  const brim = new THREE.Mesh(new THREE.CylinderGeometry(1.18, 1.22, 0.07, 48), m); brim.scale.z = 1.12; brim.position.z = 0.1; g.add(brim);
  const ridge = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.16, 1.9), m); ridge.position.y = 0.82; g.add(ridge);
  const band = new THREE.Mesh(new THREE.TorusGeometry(1.03, 0.05, 8, 48), new THREE.MeshPhysicalMaterial({ color: '#E0A21A', roughness: 0.5 })); band.rotation.x = Math.PI / 2; band.position.y = 0.08; g.add(band);
  g.position.y = 0.36; g.rotation.x = -0.12;
  return g;
}
// Prenda que envuelve el cuerpo entre y0 y y1; gap(y) = medio ancho angular de la abertura frontal
function shell(y0, y1, lift, gap, color, o = {}) {
  const pos = [], uv = [], idx = [], rows = 30, cols = 56;
  for (let i = 0; i <= rows; i++) {
    const t = i / rows, y = y0 + (y1 - y0) * t, g0 = gap(y), r = bodyRadiusAt(y) + lift + (o.flare ? o.flare(y) : 0);
    for (let j = 0; j <= cols; j++) {
      const a = g0 + (Math.PI * 2 - 2 * g0) * (j / cols);
      pos.push(r * Math.sin(a), y, DEPTH * r * Math.cos(a)); uv.push(j / cols, t);
      if (i < rows && j < cols) { const k = i * (cols + 1) + j; idx.push(k, k + 1, k + cols + 1, k + 1, k + cols + 2, k + cols + 1); }
    }
  }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(idx); geo.computeVertexNormals();
  return new THREE.Mesh(geo, o.mat || cloth(color, { side: THREE.DoubleSide }));
}
// Sudadera con capucha y logo «V»
export function hoodie(color = '#173A5E') {
  const g = new THREE.Group();
  g.add(shell(1.05, 3.72, 0.05, () => 0, color));
  const hemR = bodyRadiusAt(1.1) + 0.06;
  const hem = new THREE.Mesh(new THREE.TorusGeometry(1, 0.09, 8, 56), cloth('#12304e')); hem.rotation.x = Math.PI / 2; hem.scale.set(hemR, hemR * DEPTH, 1); hem.position.y = 1.08; g.add(hem);
  // capucha caída detrás del cuello
  const hood = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.24, 14, 40, Math.PI * 1.2), cloth('#1d4670', { side: THREE.DoubleSide })); hood.rotation.set(Math.PI / 2 + 0.35, 0, Math.PI * 0.9); hood.position.set(0, 3.72, -0.42); hood.scale.set(1.25, 1, 0.8); g.add(hood);
  // cordones
  [-0.22, 0.22].forEach((x) => { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.7, 8), cloth('#e9eef3')); c.position.copy(bodySurface(3.3, x * 0.9, new THREE.Vector3(), 0.1)); g.add(c); const tip = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 6), cloth('#e9eef3')); tip.position.copy(c.position); tip.position.y -= 0.38; g.add(tip); });
  // bolsa canguro
  const pk = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 12, -0.55, 1.1, 1.25, 0.62), cloth('#1d4670', { side: THREE.DoubleSide })); const r = bodyRadiusAt(1.7) + 0.09; pk.scale.set(r, 1.9, r * DEPTH); pk.position.y = 1.62; pk.rotation.y = 0; g.add(pk);
  // logo V en el pecho
  const tex = canvasLogo();
  const geo = new THREE.PlaneGeometry(0.9, 0.9, 12, 12), p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = 2.75 + p.getY(i), rr = bodyRadiusAt(y) + 0.065; p.setZ(i, DEPTH * Math.sqrt(Math.max(0, rr * rr - x * x))); p.setY(i, y); }
  geo.computeVertexNormals();
  g.add(new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false })));
  return g;
}
function canvasLogo() {
  const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d');
  x.strokeStyle = '#ffffff'; x.lineWidth = 34; x.lineCap = 'round'; x.lineJoin = 'round';
  x.beginPath(); x.moveTo(52, 60); x.lineTo(128, 200); x.lineTo(204, 60); x.stroke();
  x.strokeStyle = '#24C5CB'; x.lineWidth = 14; x.beginPath(); x.moveTo(98, 52); x.lineTo(158, 52); x.stroke();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
// Manga: copia un poco más grande del brazo, del color de la prenda
export function sleeve(color) {
  const geo = new THREE.SphereGeometry(1, 28, 18, 0, Math.PI * 2, 0, Math.PI * 0.62); geo.scale(ARM_RX * 1.14, ARM_RY * 1.04, ARM_RZ * 1.12);
  const m = new THREE.Mesh(geo, cloth(color, { side: THREE.DoubleSide })); m.position.y = -ARM_L;
  const g = new THREE.Group(); g.add(m); return g;
}
// Saco abierto en V (con camisa blanca y corbata)
export function jacket(color = '#1E2B45') {
  const g = new THREE.Group();
  const gap = (y) => (y > 2.15 ? 0.12 + (y - 2.15) * 0.42 : 0.04);
  g.add(shell(1.15, 3.66, 0.07, gap, color, { flare: (y) => (y < 1.5 ? (1.5 - y) * 0.12 : 0) }));
  g.add(shell(2.1, 3.7, 0.025, () => 0, '#f6f7f9'));
  const lap = cloth('#16203a');
  [-1, 1].forEach((sd) => { const pts = []; for (let i = 0; i <= 16; i++) { const t = i / 16, y = 3.62 - t * 1.45; pts.push(bodySurface(y, sd * (gap(y) + 0.05), new THREE.Vector3(), 0.1)); } g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, 0.06, 6), lap)); });
  [1.95, 1.6].forEach((y) => { const b = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 8), metal('#C9A44A')); b.position.copy(bodySurface(y, 0, new THREE.Vector3(), 0.12)); g.add(b); });
  g.add(tie());
  return g;
}
export function heldShield() {
  const s = new THREE.Shape(); s.moveTo(0, 0.62); s.quadraticCurveTo(0.42, 0.62, 0.52, 0.5); s.quadraticCurveTo(0.5, -0.25, 0, -0.62); s.quadraticCurveTo(-0.5, -0.25, -0.52, 0.5); s.quadraticCurveTo(-0.42, 0.62, 0, 0.62);
  const geo = new THREE.ExtrudeGeometry(s, { depth: 0.1, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.05, bevelSegments: 4, curveSegments: 20 });
  const g = new THREE.Group(); g.add(new THREE.Mesh(geo, new THREE.MeshPhysicalMaterial({ color: '#2EAE6A', roughness: 0.3, clearcoat: 0.8 })));
  const ck = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(-0.2, 0.02, 0.17), new THREE.Vector3(-0.04, -0.15, 0.17), new THREE.Vector3(0.24, 0.2, 0.17)]), 16, 0.055, 8), cloth('#ffffff', { roughness: 0.4 })); g.add(ck);
  g.scale.setScalar(1.25); return g;
}
export function heldCoin() {
  const g = new THREE.Group(), gm = metal('#E3B04B');
  const c = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.14, 40), gm); c.rotation.x = Math.PI / 2; g.add(c);
  const r = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.035, 8, 40), metal('#C8902E')); r.position.z = 0.075; g.add(r);
  const tx = document.createElement('canvas'); tx.width = tx.height = 128; const x = tx.getContext('2d'); x.fillStyle = '#9a6a16'; x.font = '800 96px "Open Sans", sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('$', 64, 70);
  const t = new THREE.CanvasTexture(tx); t.colorSpace = THREE.SRGBColorSpace;
  const f = new THREE.Mesh(new THREE.CircleGeometry(0.42, 32), new THREE.MeshBasicMaterial({ map: t, transparent: true })); f.position.z = 0.072; g.add(f);
  return g;
}
export function heldArrow() {
  const s = new THREE.Shape(); s.moveTo(-0.14, -0.7); s.lineTo(0.14, -0.7); s.lineTo(0.14, 0.2); s.lineTo(0.36, 0.2); s.lineTo(0, 0.75); s.lineTo(-0.36, 0.2); s.lineTo(-0.14, 0.2); s.closePath();
  const geo = new THREE.ExtrudeGeometry(s, { depth: 0.12, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.04, bevelSegments: 3 });
  const m = new THREE.Mesh(geo, new THREE.MeshPhysicalMaterial({ color: '#D2463F', roughness: 0.3, clearcoat: 0.8 })); m.rotation.z = -0.5;
  const g = new THREE.Group(); g.add(m); g.scale.setScalar(1.3); return g;
}
function pointerStick() {
  const g = new THREE.Group();
  const s = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.05, 2.6, 10), leather('#8E3F3F')); s.rotation.x = Math.PI / 2; s.position.z = 1.2; g.add(s);
  const tip = new THREE.Mesh(new THREE.SphereGeometry(0.07, 10, 8), cloth('#ffffff')); tip.position.z = 2.5; g.add(tip);
  return g;
}
export function basket() {
  const g = new THREE.Group();
  const c = document.createElement('canvas'); c.width = 256; c.height = 128; const x = c.getContext('2d');
  x.fillStyle = '#b98345'; x.fillRect(0, 0, 256, 128);
  for (let i = 0; i < 16; i++) for (let j = 0; j < 8; j++) { x.fillStyle = (i + j) % 2 ? '#a06c33' : '#cf9a5a'; x.fillRect(i * 16, j * 16, 16, 16); x.strokeStyle = 'rgba(80,45,15,.45)'; x.strokeRect(i * 16, j * 16, 16, 16); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping; t.repeat.set(3, 1);
  const pts = [[0.001, -0.5], [0.55, -0.5], [0.66, -0.3], [0.74, 0.12], [0.76, 0.18]].map(([a, b]) => new THREE.Vector2(a, b));
  const body = new THREE.Mesh(new THREE.LatheGeometry(pts, 32), new THREE.MeshStandardMaterial({ map: t, roughness: 0.85, side: THREE.DoubleSide })); g.add(body);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.76, 0.06, 8, 40), new THREE.MeshStandardMaterial({ color: '#8a5a26', roughness: 0.8 })); rim.rotation.x = Math.PI / 2; rim.position.y = 0.18; g.add(rim);
  const h = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.05, 8, 32, Math.PI), new THREE.MeshStandardMaterial({ color: '#8a5a26', roughness: 0.8 })); h.position.y = 0.18; g.add(h);
  // contenido (se llena con el slide): fichas de colores
  const fill = new THREE.Group(); fill.name = 'fill'; g.add(fill);
  const cols = ['#1A84C4', '#2EAE6A', '#D9A441', '#8E3F3F', '#7B5CC4'];
  cols.forEach((cc, i) => { const b = new THREE.Mesh(roundedBoxSmall(), new THREE.MeshPhysicalMaterial({ color: cc, roughness: 0.4, clearcoat: 0.5 })); b.position.set(-0.36 + i * 0.18, 0.12 + (i % 2) * 0.1, (i % 2 ? -0.15 : 0.12)); b.rotation.set(0.3 * i, 0.5 * i, 0.2); b.userData.i = i; fill.add(b); });
  g.position.y = -0.55; g.scale.setScalar(1.15);
  const holder = new THREE.Group(); holder.add(g); holder.userData.fill = fill; return holder;
}
function roundedBoxSmall() { return new THREE.BoxGeometry(0.26, 0.34, 0.06); }

// ===== M4 · panadería =====
// Mandil: panel que solo cubre el frente (de -w(y) a +w(y) radianes), con peto, tirante al cuello y lazo en la cintura
export function apron(color = '#fbfaf6', trim = '#D9434F') {
  const g = new THREE.Group(), m = cloth(color, { side: THREE.DoubleSide, roughness: 0.85 });
  const pos = [], uv = [], idx = [], rows = 26, cols = 24, y0 = 0.95, y1 = 3.25;
  const half = (y) => (y > 2.35 ? 0.62 - (y - 2.35) * 0.18 : 0.95);
  for (let i = 0; i <= rows; i++) {
    const t = i / rows, y = y0 + (y1 - y0) * t, w = half(y), r = bodyRadiusAt(y) + 0.07 + (y < 1.6 ? (1.6 - y) * 0.06 : 0);
    for (let j = 0; j <= cols; j++) {
      const a = -w + 2 * w * (j / cols);
      pos.push(r * Math.sin(a), y, DEPTH * r * Math.cos(a)); uv.push(j / cols, t);
      if (i < rows && j < cols) { const k = i * (cols + 1) + j; idx.push(k, k + 1, k + cols + 1, k + 1, k + cols + 2, k + cols + 1); }
    }
  }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(idx); geo.computeVertexNormals();
  g.add(new THREE.Mesh(geo, m));
  // bolsillo y ribete
  const pk = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.42), cloth(trim, { side: THREE.DoubleSide })); pk.position.copy(bodySurface(1.75, 0, new THREE.Vector3(), 0.11)); pk.rotation.x = -0.1; g.add(pk);
  const waist = new THREE.Mesh(new THREE.TorusGeometry(1, 0.05, 8, 56), cloth(trim)); const wr = bodyRadiusAt(2.3) + 0.08; waist.rotation.x = Math.PI / 2; waist.scale.set(wr, wr * DEPTH, 1); waist.position.y = 2.3; g.add(waist);
  const neck = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.045, 8, 40, Math.PI), cloth(color)); neck.position.set(0, 3.25, 0.05); neck.rotation.x = -0.35; g.add(neck);
  return g;
}
// Gorra de repartidor (visera al frente)
export function cap(color = '#1A84C4') {
  const g = new THREE.Group(), m = cloth(color, { roughness: 0.8 });
  const c = new THREE.Mesh(new THREE.SphereGeometry(1.02, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), m); c.scale.y = 0.72; g.add(c);
  const v = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.06, 32, 1, false, -Math.PI / 2, Math.PI), m); v.scale.set(1, 1, 1.25); v.position.set(0, 0.02, 0.95); v.rotation.x = 0.12; g.add(v);
  const b = new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 8), cloth('#ffffff')); b.position.y = 0.73; g.add(b);
  g.position.y = 0.34; g.rotation.x = -0.1;
  return g;
}
// Vestuario de los VALUs de La Espiga
export function wearRole(P, role) {
  if (role === 'baker') { wearHat(P, 'chef'); P.bodyPivot.add(apron('#fbfaf6', '#D9A441')); }
  if (role === 'seller') { P.bodyPivot.add(apron('#F6D9E2', '#D9434F')); }
  if (role === 'driver') { P.head.add(cap('#1A84C4')); }
  if (role === 'marketing') { P.head.add(cap('#E0457E')); }
  if (role === 'admin') { P.bodyPivot.add(tie()); }
  if (role === 'banker') { wearOutfit(P, 'suit', { suitColor: '#1E2B45' }); }
  if (role === 'gov') { wearOutfit(P, 'suit', { suitColor: '#5a2230' }); }
  if (role === 'owner') { wearHat(P, 'top'); }
  if (role === 'cafe') { P.head.add(cap('#7a4a2a')); }
  if (role === 'supplier') { wearOutfit(P, 'worker'); }
  if (role === 'taquero') { P.head.add(cap('#EE7F35')); P.bodyPivot.add(apron('#fbfaf6', '#EE7F35')); }
}
export function roleValu(role, h = 2.6, seg = 30) {
  const P = miniValu({ seg });
  wearRole(P, role);
  P.root.scale.setScalar(h / 4.82);
  return P;
}
