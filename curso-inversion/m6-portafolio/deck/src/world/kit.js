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
  const S = { fade: 1, layer: 0, az: 0, el: 12, dist: 10, tx: 0, ty: 0, tz: 0, shift: 0, fov: o.fov || 32, drift: 1, night: 0, nightHue: 0, ...(o.S || {}) };
  const set = { name, scene, camera, key, hemi, rim, S, P: { on: 0 }, labels: [], dragK: o.dragK ?? 0.35, dragMode: o.dragMode || 'spring', _yaw: 0, _pitch: 0, mats: null, _fade: -1, update: null, layer: null };
  return set;
}

export function camRig(set, time, drag) {
  const S = set.S, cam = set.camera;
  if (drag) {
    if (drag.active && drag.set === set.name) { set._yaw = -drag.x * set.dragK; set._pitch = clamp(drag.y * 0.12, -0.35, 0.5); }
    else if (set.dragMode === 'spring') { set._yaw *= 0.92; set._pitch *= 0.92; }
  }
  // cámara que respira: vaivén lateral + empuje lento de ida y vuelta + leve flote vertical
  const drift = Math.sin(time * 0.2) * 1 * D2R * S.drift;
  const breath = 1 + Math.sin(time * 0.13 + 1.3) * 0.022 * S.drift, bob = Math.sin(time * 0.31) * 0.035 * S.drift;
  const az = S.az * D2R + set._yaw + drift, el = clamp(S.el * D2R + set._pitch, -0.2, 1.52), dist = S.dist * breath;
  // M6: la cámara sigue un punto del set (el barquito de la carta) en la proporción S.follow
  const fp = S.follow && set.followPos ? set.followPos() : null, k = S.follow || 0;
  const tx = S.tx + (fp ? fp.x * k : 0), ty = S.ty + (fp ? fp.y * k : 0), tz = S.tz + (fp ? fp.z * k : 0);
  cam.position.set(tx + dist * Math.cos(el) * Math.sin(az), ty + bob + dist * Math.sin(el), tz + dist * Math.cos(el) * Math.cos(az));
  cam.lookAt(tx, ty + bob * 0.6, tz);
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

// ---- Modo noche (capítulos oscuros): piso y muros oscuros y brillantes, niebla oscura, contraluz de color ----
// S.night 0..1 · S.nightHue: 0 hielo · 1 turquesa · 2 ciudad · 3 ámbar · 4 morado
export const NIGHTS = [
  { floor: '#081321', wall: '#0a1626', fog: '#06132a', sky: '#3d65a3', ground: '#030a14', key: '#d2e4ff', rim: '#7fd0ff', acc: '#8fd8ff' },
  { floor: '#061a1c', wall: '#06191b', fog: '#04161a', sky: '#2f7f7c', ground: '#020b0c', key: '#dcfff7', rim: '#3fe0c5', acc: '#5ff0d6' },
  { floor: '#0f0c21', wall: '#0f0c22', fog: '#0c0a1f', sky: '#5d4c95', ground: '#05040d', key: '#ffdcae', rim: '#ffc86b', acc: '#ffcf7a' },
  { floor: '#170d06', wall: '#170e07', fog: '#140b05', sky: '#8a5c2e', ground: '#080402', key: '#ffd6a0', rim: '#ffb255', acc: '#ffbe6a' },
  { floor: '#0f0c20', wall: '#100c22', fog: '#0e1025', sky: '#5e4aa8', ground: '#05060e', key: '#ddd0ff', rim: '#b48cff', acc: '#c4a2ff' },
  // M4: 5 sala de cine (terciopelo) · 6 cámara de seguridad (verde) · 7 taquería (noche cálida)
  { floor: '#16080e', wall: '#1a0911', fog: '#12060c', sky: '#7a3b5a', ground: '#08030a', key: '#ffdcc4', rim: '#ff7a9a', acc: '#ffc2a0' },
  { floor: '#05130e', wall: '#061610', fog: '#04120d', sky: '#2e7f62', ground: '#020a07', key: '#d8ffee', rim: '#38e0a0', acc: '#7af5c8' },
  { floor: '#180b05', wall: '#1b0d06', fog: '#150a04', sky: '#8a4a20', ground: '#0a0402', key: '#ffd2a0', rim: '#ff9a4a', acc: '#ffc27a' },
];
const _nc = new THREE.Color();
function coneMat() {
  return new THREE.ShaderMaterial({
    uniforms: { col: { value: new THREE.Color('#ffffff') }, op: { value: 0 } },
    vertexShader: 'varying float vY; varying vec3 vN; varying vec3 vV; void main(){ vY = uv.y; vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }',
    fragmentShader: 'uniform vec3 col; uniform float op; varying float vY; varying vec3 vN; varying vec3 vV; void main(){ float e = pow(abs(dot(vN, vV)), 1.7); float a = op * e * (0.18 + 0.82 * vY * vY) * smoothstep(0.0, 0.12, vY); gl_FragColor = vec4(col * a, a); }',
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
  });
}
// Cono de luz desde arriba + charco de luz en el piso (solo de noche)
export function nightSpot(set, x, z, o = {}) {
  const h = o.h || 10, r = o.r || 2.6, g = new THREE.Group();
  const cone = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.16, r, h, 40, 1, true), coneMat());
  cone.position.y = h / 2; cone.renderOrder = 6; g.add(cone);
  const pool = new THREE.Mesh(new THREE.PlaneGeometry(r * 3.4, r * 3.4), new THREE.MeshBasicMaterial({ map: radialTex('rgba(255,255,255,.95)', 'rgba(255,255,255,0)'), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 }));
  pool.rotation.x = -Math.PI / 2; pool.position.y = 0.03; pool.renderOrder = 5; g.add(pool);
  g.position.set(x, o.y || 0, z); g.visible = false;
  set.scene.add(g);
  const sp = { g, cone, pool, k: o.k ?? 1, m: 1, col: o.col || null };
  (set.nightSpots = set.nightSpots || []).push(sp);
  return sp;
}
function initNight(set) {
  const D = { hemi: set.hemi.intensity, sky: set.hemi.color.clone(), ground: set.hemi.groundColor.clone(), key: set.key.intensity, keyC: set.key.color.clone(), rim: set.rim.intensity, rimC: set.rim.color.clone(), fog: set.scene.fog ? set.scene.fog.color.clone() : null, surf: [], glow: [] };
  const seen = new Set();
  set.scene.updateMatrixWorld(true);
  set.scene.traverse((o) => {
    if (!o.isMesh || !o.material || Array.isArray(o.material)) return;
    const m = o.material; if (seen.has(m)) return;
    if (m.userData && m.userData.nightGlow) {
      seen.add(m);
      if (m.map && !m.emissiveMap) { m.emissiveMap = m.map; m.needsUpdate = true; }
      D.glow.push({ m, k: m.userData.nightGlow, c: new THREE.Color(m.userData.nightGlowColor || '#ffffff'), e0: m.emissive.clone() });
      return;
    }
    if (o.userData.noNight || m.isShaderMaterial || m.blending === THREE.AdditiveBlending || (m.transparent && m.opacity < 0.95)) return;
    if (!o.geometry.boundingSphere) o.geometry.computeBoundingSphere();
    const sc = o.getWorldScale(new THREE.Vector3()), r = o.geometry.boundingSphere.radius * Math.max(sc.x, sc.y, sc.z);
    if (r < 12 && !o.userData.nightSurface) return;
    seen.add(m);
    const wall = o.userData.nightWall ?? (o.geometry.type === 'PlaneGeometry' && Math.abs(o.rotation.x) < 0.2);
    D.surf.push({ m, c: m.color.clone(), wall, basic: !m.isMeshStandardMaterial, r: m.roughness, mt: m.metalness });
  });
  set._day = D;
}
export function applyNight(set) {
  const S = set.S, n = set.noNight ? 0 : clamp(S.night || 0), hue = Math.max(0, Math.min(NIGHTS.length - 1, Math.round(S.nightHue || 0))), f = clamp(S.fade);
  const P = NIGHTS[hue];
  if (set.nightSpots) for (const sp of set.nightSpots) {
    const op = clamp(S.night || 0) * f * sp.k * sp.m;
    sp.g.visible = op > 0.003;
    if (sp.g.visible) { sp.cone.material.uniforms.op.value = op * 0.8; sp.pool.material.opacity = op * 0.72; sp.cone.material.uniforms.col.value.set(sp.col || P.acc); sp.pool.material.color.set(sp.col || P.acc); }
  }
  if (n === set._night && hue === set._hue) return;
  if (!set._day) initNight(set);
  set._night = n; set._hue = hue;
  const D = set._day;
  set.hemi.intensity = D.hemi * (1 - 0.62 * n); set.hemi.color.copy(D.sky).lerp(_nc.set(P.sky), n); set.hemi.groundColor.copy(D.ground).lerp(_nc.set(P.ground), n);
  set.key.intensity = D.key * (1 - 0.36 * n); set.key.color.copy(D.keyC).lerp(_nc.set(P.key), n);
  set.rim.intensity = D.rim + 1.3 * n; set.rim.color.copy(D.rimC).lerp(_nc.set(P.rim), n);
  set.scene.environmentIntensity = 1 - 0.7 * n;
  if (D.fog) set.scene.fog.color.copy(D.fog).lerp(_nc.set(P.fog), n);
  for (const s of D.surf) {
    s.m.color.copy(s.c).lerp(_nc.set(s.wall ? P.wall : P.floor), n);
    if (!s.basic) { s.m.roughness = s.r + (0.42 - s.r) * n; s.m.metalness = s.mt + (0.12 - s.mt) * n; }
  }
  for (const g of D.glow) g.m.emissive.copy(g.e0).lerp(_nc.copy(g.c).multiplyScalar(g.k), n);
}
