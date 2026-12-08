// VALU: modelo procedural fiel a la hoja de giro 360°.
// Unidades: radio de la cabeza = 1. Pies en y = 0. Altura total ≈ 4.82. Mira hacia +z.
import { THREE, roundedRectShape } from './kit.js';

export const VALU_H = 4.82;
export const VALU_COLORS = { teal: '#1E9FB0', blue: '#1A84C4', royal: '#1B5DB0', deep: '#133F8A', light: '#3CC3DC' };

const C = (h) => new THREE.Color(h);
const HEAD_Y = 3.82;

// Perfil del cuerpo (huevo con base plana)
const PROFILE = [[0, 0], [0.5, 0], [0.74, 0.06], [0.93, 0.3], [1.02, 0.72], [1.01, 1.2], [0.93, 1.72], [0.79, 2.2], [0.6, 2.62], [0.36, 2.9], [0.001, 3.0]];
export function bodyRadiusAt(y) {
  for (let i = 1; i < PROFILE.length; i++) {
    const [r1, y1] = PROFILE[i - 1], [r2, y2] = PROFILE[i];
    if (y <= y2) { const k = (y - y1) / Math.max(1e-6, y2 - y1); return r1 + (r2 - r1) * k; }
  }
  return 0;
}

// Degradado por vértice: luz arriba-izquierda, profundo abajo-derecha
function paint(geo, light, mid, dark, bias = 0) {
  geo.computeVertexNormals();
  const n = geo.attributes.normal, p = geo.attributes.position, col = new Float32Array(p.count * 3);
  geo.computeBoundingBox();
  const bb = geo.boundingBox, hgt = bb.max.y - bb.min.y || 1;
  const L = C(light), M = C(mid), D = C(dark), out = new THREE.Color();
  for (let i = 0; i < p.count; i++) {
    const ny = n.getY(i), nx = n.getX(i), yy = (p.getY(i) - bb.min.y) / hgt;
    let g = 0.5 + 0.38 * ny - 0.22 * nx + 0.35 * (yy - 0.5) + bias;
    g = Math.min(1, Math.max(0, g));
    if (g < 0.5) out.copy(D).lerp(M, g / 0.5); else out.copy(M).lerp(L, (g - 0.5) / 0.5);
    col[i * 3] = out.r; col[i * 3 + 1] = out.g; col[i * 3 + 2] = out.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return geo;
}

// Punto sobre la esfera de la cabeza (radio R) a partir de coordenadas del plano del rostro (u,v)
function onSphere(u, v, R, out = new THREE.Vector3()) {
  const z = Math.sqrt(Math.max(0.0001, R * R - u * u - v * v));
  return out.set(u, v, z).normalize();
}

// Tubo redondeado que sigue un camino 2D sobre la cara (relieve)
function embossTube(path, R, r, flat, closed, tubSeg = 14) {
  const N = path.length, pos = [], nor = [], idx = [];
  const rows = closed ? N : N;
  for (let i = 0; i < rows; i++) {
    const [u, v] = path[i];
    const [u0, v0] = path[(i - 1 + N) % N], [u1, v1] = path[(i + 1) % N];
    let tu = (closed || (i > 0 && i < N - 1)) ? u1 - u0 : (i === 0 ? path[1][0] - u : u - path[N - 2][0]);
    let tv = (closed || (i > 0 && i < N - 1)) ? v1 - v0 : (i === 0 ? path[1][1] - v : v - path[N - 2][1]);
    const tl = Math.hypot(tu, tv) || 1; tu /= tl; tv /= tl;
    const sn = onSphere(u, v, R); // normal de la superficie
    const base = sn.clone().multiplyScalar(R);
    // normal en el plano (perpendicular al camino) proyectada a la superficie
    const side = new THREE.Vector3(tv, -tu, 0); side.sub(sn.clone().multiplyScalar(side.dot(sn))).normalize();
    for (let j = 0; j <= tubSeg; j++) {
      const a = (j / tubSeg) * Math.PI * 2;
      const ca = Math.cos(a), sa = Math.sin(a);
      const off = side.clone().multiplyScalar(ca * r).add(sn.clone().multiplyScalar(Math.max(sa, -0.35) * r * flat));
      pos.push(base.x + off.x, base.y + off.y, base.z + off.z);
      const nn = side.clone().multiplyScalar(ca).add(sn.clone().multiplyScalar(sa)).normalize();
      nor.push(nn.x, nn.y, nn.z);
    }
  }
  const segs = closed ? N : N - 1;
  for (let i = 0; i < segs; i++) {
    const a = i * (tubSeg + 1), b = ((i + 1) % rows) * (tubSeg + 1);
    for (let j = 0; j < tubSeg; j++) { idx.push(a + j, b + j, a + j + 1, b + j, b + j + 1, a + j + 1); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setIndex(idx);
  return g;
}

function stadiumPath(w, h, n = 72, cy = 0) {
  const r = h / 2, L = w - h, pts = [];
  const per = 2 * L + 2 * Math.PI * r;
  for (let i = 0; i < n; i++) {
    let s = (i / n) * per, u, v;
    if (s < L) { u = -L / 2 + s; v = -r; }
    else if ((s -= L) < Math.PI * r) { const a = -Math.PI / 2 + s / r; u = L / 2 + Math.cos(a) * r; v = Math.sin(a) * r; }
    else if ((s -= Math.PI * r) < L) { u = L / 2 - s; v = r; }
    else { s -= L; const a = Math.PI / 2 + s / r; u = -L / 2 + Math.cos(a) * r; v = Math.sin(a) * r; }
    pts.push([u, v + cy]);
  }
  return pts;
}

export function buildValu(o = {}) {
  const seg = o.seg || 56;
  const root = new THREE.Group(); root.name = 'valu';
  const mat = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.42, metalness: 0, clearcoat: 0.5, clearcoatRoughness: 0.3, envMapIntensity: 0.45 });
  const white = new THREE.MeshPhysicalMaterial({ color: '#ffffff', roughness: 0.28, clearcoat: 0.6, clearcoatRoughness: 0.2, emissive: '#ffffff', emissiveIntensity: 0.12, envMapIntensity: 0.6 });

  // Cuerpo
  const lathePts = PROFILE.map(([r, y]) => new THREE.Vector2(r, y));
  const curve = new THREE.SplineCurve(lathePts);
  const bodyGeo = paint(new THREE.LatheGeometry(curve.getPoints(48), seg), '#1f8fd0', '#1a5fb5', '#123a88', -0.04);
  const body = new THREE.Mesh(bodyGeo, mat); body.name = 'body';
  const bodyPivot = new THREE.Group(); bodyPivot.add(body);
  root.add(bodyPivot);

  // Cabeza
  const headPivot = new THREE.Group(); headPivot.position.y = 3.0; bodyPivot.add(headPivot);
  const head = new THREE.Group(); head.position.y = HEAD_Y - 3.0; headPivot.add(head);
  const headGeo = paint(new THREE.SphereGeometry(1, seg, Math.round(seg * 0.75)), '#2fb6d6', '#1a7cc6', '#154c9f', 0.0);
  const headMesh = new THREE.Mesh(headGeo, mat); head.add(headMesh);

  // Rostro «ō»: barra (ceja) + anillo (ojo)
  const R = 1.0;
  const brow = new THREE.Group(); brow.name = 'brow'; head.add(brow);
  const barPath = []; for (let i = 0; i <= 24; i++) barPath.push([-0.39 + (0.78 * i) / 24, 0.42]);
  const barGeo = embossTube(barPath, R, 0.095, 0.62, false);
  const bar = new THREE.Mesh(barGeo, white); brow.add(bar);
  const capGeo = new THREE.SphereGeometry(0.095, 16, 12);
  [-0.39, 0.39].forEach((u) => { const c = new THREE.Mesh(capGeo, white); const p = onSphere(u, 0.42, R).multiplyScalar(R); c.position.copy(p); c.lookAt(p.clone().multiplyScalar(2)); c.scale.set(1, 1, 0.62); brow.add(c); });
  const browC = onSphere(0, 0.42, R);
  brow.userData.center = browC.clone();
  const eye = new THREE.Group(); eye.name = 'eye';
  const eyeC = onSphere(0, -0.14, R).multiplyScalar(R);
  eye.position.copy(eyeC); head.add(eye);
  const ringGeo = embossTube(stadiumPath(0.95, 0.49, 84, -0.14), R, 0.085, 0.62, true);
  ringGeo.translate(-eyeC.x, -eyeC.y, -eyeC.z);
  const ring = new THREE.Mesh(ringGeo, white); eye.add(ring);

  // Brazos (aletas)
  const armGeo = paint(new THREE.SphereGeometry(1, 36, 24), '#28b0cf', '#1a86c6', '#175aab', 0.04);
  armGeo.scale(0.34, 0.95, 0.4);
  armGeo.translate(0, -0.86, 0);
  const mkArm = (side) => {
    const piv = new THREE.Group(); piv.position.set(side * 0.86, 2.34, 0.06);
    const m = new THREE.Mesh(armGeo, mat); piv.add(m);
    piv.rotation.z = side * 0.2; piv.userData.rest = side * 0.2;
    bodyPivot.add(piv); return piv;
  };
  const armL = mkArm(-1), armR = mkArm(1);

  const parts = { root, bodyPivot, body, headPivot, head, brow, eye, armL, armR, mat, white };
  parts.acc = {};
  if (o.accessories !== false) buildAccessories(parts);
  if (o.hat) wearHat(parts, o.hat, o.hatColor);
  root.traverse((m) => { if (m.isMesh) { m.castShadow = !!o.shadows; } });
  return parts;
}

// ---- Accesorios ----
function chefHat() {
  const g = new THREE.Group(), w = new THREE.MeshPhysicalMaterial({ color: '#fbfbf7', roughness: 0.75, sheen: 0.5, sheenColor: C('#ffffff') });
  const band = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.66, 0.42, 40, 1, true), w); band.position.y = 0.21; g.add(band);
  const puffs = [[0, 0.72, 0, 0.5], [0.34, 0.62, 0.12, 0.36], [-0.34, 0.62, 0.12, 0.36], [0.2, 0.66, -0.3, 0.36], [-0.2, 0.66, -0.3, 0.36], [0, 0.6, 0.34, 0.34]];
  puffs.forEach(([x, y, z, r]) => { const s = new THREE.Mesh(new THREE.SphereGeometry(r, 28, 20), w); s.position.set(x, y, z); g.add(s); });
  g.position.y = 0.72; g.rotation.z = -0.12; g.rotation.x = -0.08;
  return g;
}
function tricorn(color = '#1b1b22', trim = '#D9A441') {
  const g = new THREE.Group();
  const m = new THREE.MeshStandardMaterial({ color, roughness: 0.8 });
  const crown = new THREE.Mesh(new THREE.SphereGeometry(0.66, 36, 18, 0, Math.PI * 2, 0, Math.PI / 2), m); crown.scale.y = 0.75; g.add(crown);
  // ala triangular redondeada, curvada hacia arriba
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
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), d = Math.hypot(x, z); p.setY(i, p.getY(i) + Math.max(0, d - 0.55) * Math.max(0, d - 0.55) * 1.05); }
  bg.computeVertexNormals();
  const brim = new THREE.Mesh(bg, m); g.add(brim);
  if (trim) { const t = new THREE.Mesh(new THREE.TorusGeometry(0.67, 0.035, 8, 48), new THREE.MeshStandardMaterial({ color: trim, metalness: 0.9, roughness: 0.35 })); t.rotation.x = Math.PI / 2; t.position.y = 0.04; g.add(t); }
  g.position.y = 0.66; g.rotation.y = 0; g.rotation.x = -0.1;
  return g;
}
function beret(color) {
  const g = new THREE.Group(), m = new THREE.MeshStandardMaterial({ color, roughness: 0.85 });
  const b = new THREE.Mesh(new THREE.SphereGeometry(0.86, 32, 16), m); b.scale.set(1, 0.36, 1); g.add(b);
  const st = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.07, 0.16, 10), m); st.position.y = 0.32; g.add(st);
  g.position.set(0.12, 0.8, -0.05); g.rotation.z = -0.25;
  return g;
}
function topHat() {
  const g = new THREE.Group(), m = new THREE.MeshStandardMaterial({ color: '#16161b', roughness: 0.55 });
  const c = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.52, 0.9, 32), m); c.position.y = 0.45; g.add(c);
  const b = new THREE.Mesh(new THREE.CylinderGeometry(0.86, 0.86, 0.05, 40), m); g.add(b);
  const band = new THREE.Mesh(new THREE.CylinderGeometry(0.525, 0.53, 0.14, 32), new THREE.MeshStandardMaterial({ color: '#8E3F3F' })); band.position.y = 0.12; g.add(band);
  g.position.y = 0.78; g.rotation.z = 0.1;
  return g;
}
function tie() {
  const g = new THREE.Group();
  const m = new THREE.MeshPhysicalMaterial({ color: '#A8393A', roughness: 0.45, clearcoat: 0.3 });
  const collarM = new THREE.MeshStandardMaterial({ color: '#f7f7f4', roughness: 0.6 });
  const s = new THREE.Shape(); s.moveTo(-0.1, 0); s.lineTo(0.1, 0); s.lineTo(0.2, -0.86); s.lineTo(0, -1.08); s.lineTo(-0.2, -0.86); s.closePath();
  const geo = new THREE.ExtrudeGeometry(s, { depth: 0.03, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 2 });
  // doblar sobre el cuerpo
  const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) { const y = 2.55 + p.getY(i); const r = bodyRadiusAt(y); p.setZ(i, r * Math.cos(Math.asin(Math.min(0.99, p.getX(i) / r))) + 0.02 + p.getZ(i)); p.setY(i, y); }
  geo.computeVertexNormals();
  g.add(new THREE.Mesh(geo, m));
  const knot = new THREE.Mesh(new THREE.SphereGeometry(0.13, 16, 12), m); knot.scale.set(1.1, 0.9, 0.7); knot.position.set(0, 2.57, bodyRadiusAt(2.57) + 0.06); g.add(knot);
  [-1, 1].forEach((sd) => { const c = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.34, 3), collarM); c.position.set(sd * 0.17, 2.66, bodyRadiusAt(2.66) + 0.02); c.rotation.set(0.3, 0, sd * 2.4); c.scale.z = 0.35; g.add(c); });
  return g;
}
function magnifier() {
  const g = new THREE.Group();
  const gm = new THREE.MeshPhysicalMaterial({ color: '#D9A441', metalness: 1, roughness: 0.3 });
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.075, 14, 48), gm); g.add(ring);
  const glass = new THREE.Mesh(new THREE.CircleGeometry(0.47, 40), new THREE.MeshPhysicalMaterial({ color: '#cfefff', transparent: true, opacity: 0.25, roughness: 0.05, clearcoat: 1, depthWrite: false }));
  g.add(glass);
  const h = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 0.8, 16), new THREE.MeshStandardMaterial({ color: '#5b3320', roughness: 0.6 }));
  h.position.y = -0.92; g.add(h);
  const nk = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.14, 16), gm); nk.position.y = -0.55; g.add(nk);
  return g;
}

function buildAccessories(P) {
  const hatSlot = new THREE.Group(); hatSlot.position.y = 0; P.head.add(hatSlot);
  const mk = (name, obj, parent) => { obj.userData.base = obj.scale.clone(); obj.visible = false; parent.add(obj); P.acc[name] = obj; };
  mk('chef', chefHat(), hatSlot);
  mk('captain', tricorn('#15151c', '#D9A441'), hatSlot);
  mk('tie', tie(), P.bodyPivot);
  const lupa = magnifier(); lupa.position.set(0.05, -1.55, 0.35); lupa.rotation.set(0, 0, -0.2); mk('lupa', lupa, P.armR);
}

// Accesorio con escala animable 0..1 (con rebote)
export function setAcc(P, name, v) {
  const o = P.acc[name]; if (!o) return;
  const on = v > 0.001; o.visible = on;
  if (on) { const k = v < 1 ? 1 + Math.sin(v * Math.PI) * 0.18 * (1 - v) : 1; const s = Math.max(0.001, v) * k; o.scale.copy(o.userData.base).multiplyScalar(s); }
}

export function wearHat(P, kind, color) {
  let o;
  if (kind === 'beret') o = beret(color || '#8E3F3F');
  else if (kind === 'tricorn') o = tricorn(color || '#1b1b22', null);
  else if (kind === 'captain') o = tricorn('#15151c', '#D9A441');
  else if (kind === 'top') o = topHat();
  else if (kind === 'chef') o = chefHat();
  if (o) P.head.add(o);
  if (kind === 'tie') P.bodyPivot.add(tie());
  return o;
}

// Mini VALU para multitudes (menos polígonos, sin accesorios por defecto)
export function miniValu(opts = {}) {
  const P = buildValu({ seg: 28, accessories: false, hat: opts.hat, hatColor: opts.hatColor, shadows: opts.shadows });
  return P;
}
