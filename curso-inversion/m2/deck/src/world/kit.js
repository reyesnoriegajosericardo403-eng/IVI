// Kit 3D compartido: PRNG, texturas de canvas, materiales, sets con cámara orbital, etiquetas y desvanecido.
import * as THREE from 'three';
export { THREE };

export function prng(seed = 1) {
  let a = seed >>> 0;
  return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, k) => a + (b - a) * k;
export const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
export const D2R = Math.PI / 180;
export const easeOut = (t) => 1 - Math.pow(1 - clamp(t), 3);
export const easeInOut = (t) => { t = clamp(t); return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
export const back = (t) => { t = clamp(t); const c = 1.9; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };

// Texturas de canvas con redibujado (para cuando cargan las fuentes)
const TEX = [];
export function canvasTex(w, h, draw, opts = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d');
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  if (opts.repeat) { tex.wrapS = tex.wrapT = THREE.RepeatWrapping; }
  const job = { c, g, tex, draw, key: null };
  job.redraw = (key) => { if (key !== undefined && key === job.key) return; job.key = key; g.clearRect(0, 0, w, h); draw(g, w, h, key); tex.needsUpdate = true; };
  job.redraw(opts.key);
  TEX.push(job);
  tex.userData.job = job;
  return tex;
}
export function redrawTextures() { TEX.forEach((j) => { const k = j.key; j.key = Symbol('force'); j.redraw(k); }); }

export function radialTex(inner = 'rgba(0,0,0,.55)', outer = 'rgba(0,0,0,0)', size = 256) {
  return canvasTex(size, size, (g, w) => { const gr = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); gr.addColorStop(0, inner); gr.addColorStop(1, outer); g.fillStyle = gr; g.fillRect(0, 0, w, w); });
}

export function roundRectPath(g, x, y, w, h, r) {
  g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
}
export function roundedRectShape(w, h, r) {
  const s = new THREE.Shape(), x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
  return s;
}
export function roundedBox(w, h, d, r = 0.1, seg = 4) {
  const iw = Math.max(0.002, w - 2 * r), ih = Math.max(0.002, h - 2 * r);
  const rc = Math.max(0.0005, Math.min(r * 0.6, iw / 2 - 0.0005, ih / 2 - 0.0005));
  const geo = new THREE.ExtrudeGeometry(roundedRectShape(iw, ih, rc), { depth: Math.max(0.001, d - 2 * r), bevelEnabled: true, bevelThickness: r, bevelSize: r, bevelSegments: seg, curveSegments: seg });
  geo.translate(0, 0, -(d - 2 * r) / 2);
  return geo;
}

export const std = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.6, metalness: 0, ...o });
export const phys = (color, o = {}) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.4, metalness: 0, ...o });
export const gold = () => new THREE.MeshPhysicalMaterial({ color: '#D9A441', metalness: 1, roughness: 0.3, clearcoat: 0.4, envMapIntensity: 1.1 });

export function shadowBlob(w = 2, d = 2, alpha = 0.4) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshBasicMaterial({ map: radialTex(`rgba(0,0,0,${alpha})`), transparent: true, depthWrite: false }));
  m.rotation.x = -Math.PI / 2; m.renderOrder = -1;
  return m;
}

// ---- Set: escena + cámara orbital + etiquetas + desvanecido ----
export function makeSet(name, o = {}) {
  const scene = new THREE.Scene();
  if (o.fog) scene.fog = new THREE.Fog(o.fog[0], o.fog[1], o.fog[2]);
  const camera = new THREE.PerspectiveCamera(o.fov || 32, 16 / 9, o.near || 0.05, o.far || 400);
  const hemi = new THREE.HemisphereLight(o.sky || '#fff6ea', o.ground || '#3a4a5c', o.hemi ?? 1.1);
  const key = new THREE.DirectionalLight(o.keyColor || '#fff1dc', o.key ?? 2.4);
  key.position.set(...(o.keyPos || [6, 10, 7]));
  if (o.shadow) {
    key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -0.0004; key.shadow.normalBias = 0.02;
    const sc = key.shadow.camera, e = o.shadow; sc.left = -e; sc.right = e; sc.top = e; sc.bottom = -e; sc.near = 0.5; sc.far = 60;
  }
  const rim = new THREE.DirectionalLight(o.rimColor || '#cfe9ff', o.rim ?? 1.1);
  rim.position.set(-7, 5, -8);
  scene.add(hemi, key, key.target, rim);
  const S = { fade: 1, layer: 0, az: 0, el: 12, dist: 10, tx: 0, ty: 0, tz: 0, shift: 0, fov: o.fov || 32, drift: 1, ...(o.S || {}) };
  const set = { name, scene, camera, key, hemi, rim, S, P: { on: 0 }, labels: [], dragK: o.dragK ?? 0.35, dragMode: o.dragMode || 'spring', _yaw: 0, _pitch: 0, mats: null, _fade: -1, update: null, layer: null };
  return set;
}

export function camRig(set, time, drag) {
  const S = set.S, cam = set.camera;
  if (drag) {
    if (drag.active && drag.set === set.name) { set._yaw = -drag.x * set.dragK; set._pitch = clamp(drag.y * 0.12, -0.35, 0.5); }
    else if (set.dragMode === 'spring') { set._yaw *= 0.92; set._pitch *= 0.92; }
  }
  const drift = Math.sin(time * 0.2) * 1 * D2R * S.drift;
  const az = S.az * D2R + set._yaw + drift, el = clamp(S.el * D2R + set._pitch, -0.2, 1.52);
  cam.position.set(S.tx + S.dist * Math.cos(el) * Math.sin(az), S.ty + S.dist * Math.sin(el), S.tz + S.dist * Math.cos(el) * Math.cos(az));
  cam.lookAt(S.tx, S.ty, S.tz);
  if (cam.fov !== S.fov) { cam.fov = S.fov; cam.updateProjectionMatrix(); }
  if (S.shift) cam.setViewOffset(1920, 1080, -S.shift, 0, 1920, 1080); else if (cam.view) cam.clearViewOffset();
}

// Desvanecido de un set completo (material.opacity)
export function applyFade(set) {
  const f = clamp(set.S.fade);
  if (Math.abs(f - set._fade) < 0.002) return;
  set._fade = f;
  if (!set.mats) {
    set.mats = [];
    const seen = new Set();
    set.scene.traverse((o) => { const ms = o.material ? (Array.isArray(o.material) ? o.material : [o.material]) : []; ms.forEach((m) => { if (!seen.has(m)) { seen.add(m); set.mats.push({ m, o: m.opacity, t: m.transparent, d: m.depthWrite }); } }); });
  }
  for (const r of set.mats) {
    if (f >= 0.999) { r.m.opacity = r.o; r.m.transparent = r.t; r.m.depthWrite = r.d; }
    else { r.m.opacity = r.o * f; r.m.transparent = true; }
    r.m.needsUpdate = true;
  }
}

// Etiquetas HTML proyectadas: {el, pos: Vector3|() => Vector3, p: 'l_x'}
const _v = new THREE.Vector3();
export function addLabel(set, html, pos, param, cls = '', o = {}) {
  const el = document.createElement('div');
  el.className = 'lbl ' + cls; el.innerHTML = html;
  set.S[param] = set.S[param] ?? 0;
  set.labels.push({ el, pos, p: param, dx: o.dx || 0, dy: o.dy || 0, ax: o.ax ?? -50, ay: o.ay ?? -100 });
  return el;
}
export function updateLabels(set) {
  if (!set.layer) return;
  for (const L of set.labels) {
    const op = clamp(set.S[L.p] ?? 0) * clamp(set.S.fade);
    if (op < 0.01) { if (L.el.style.opacity !== '0') L.el.style.opacity = '0'; continue; }
    const p = typeof L.pos === 'function' ? L.pos() : L.pos;
    if (p.isObject3D) p.getWorldPosition(_v); else _v.copy(p);
    _v.project(set.camera);
    const x = (_v.x * 0.5 + 0.5) * 1920, y = (-_v.y * 0.5 + 0.5) * 1080;
    const vis = _v.z < 1 && x > 20 && x < 1900 && y > 60 && y < 1050;
    L.el.style.opacity = vis ? op.toFixed(3) : '0';
    L.el.style.transform = `translate(${(x + L.dx).toFixed(1)}px,${(y + L.dy).toFixed(1)}px) translate(${L.ax}%,${L.ay}%) translateY(${((1 - op) * 10).toFixed(1)}px)`;
  }
}
