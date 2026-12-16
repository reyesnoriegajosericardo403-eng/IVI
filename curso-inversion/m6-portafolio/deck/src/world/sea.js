// Set «sea»: mar abierto con oleaje (amplitud = volatilidad), el velero de la travesía, faro con haz giratorio, puerto de
// destino con bandera, canal de boyas (la banda del rebalanceo), flotilla de regata, gaviotas, nubes y, de noche, luna,
// estrellas y su reflejo. Parámetros en S (todos 0..1 salvo que se diga):
//   wave · sail (escala de la vela 0.4..1.4) · heel (grados extra de escora) · bx, bz, byaw (posición y rumbo del velero)
//   speed (estela) · port (puerto visible) · portZ (distancia del puerto) · beam (faro) · buoys (canal) · fleet (regata)
//   trio (tres barcos de metas) · gulls · lamp (luz del camarote)
import { THREE, makeSet, canvasTex, roundedBox, std, phys, prng, clamp, lerp, radialTex, addLabel, D2R } from './kit.js';

const FT = (px) => `700 ${px}px "InValue Titulos", Comfortaa, sans-serif`;
const FS = (px, w = 700) => `${w} ${px}px "Open Sans", sans-serif`;

// ---------- oleaje: suma de senos con normales analíticas ----------
const WAVES = [
  { d: [1, 0.32], k: 0.16, w: 0.85, a: 0.55, p: 0.0 },
  { d: [0.55, 1], k: 0.26, w: 1.2, a: 0.32, p: 1.7 },
  { d: [-0.45, 1], k: 0.41, w: 1.55, a: 0.18, p: 3.1 },
  { d: [1, -0.7], k: 0.66, w: 2.1, a: 0.09, p: 0.6 },
  { d: [-1, -0.2], k: 1.1, w: 2.8, a: 0.04, p: 2.2 },
].map((W) => { const L = Math.hypot(...W.d); return { ...W, d: [W.d[0] / L, W.d[1] / L] }; });
export function waveH(x, z, t, A) {
  let h = 0;
  for (const W of WAVES) h += W.a * Math.sin(W.k * (W.d[0] * x + W.d[1] * z) + W.w * t + W.p);
  return h * A;
}
function waveN(x, z, t, A, out) {
  let dx = 0, dz = 0;
  for (const W of WAVES) { const c = W.a * W.k * Math.cos(W.k * (W.d[0] * x + W.d[1] * z) + W.w * t + W.p); dx += c * W.d[0]; dz += c * W.d[1]; }
  out.set(-dx * A, 1, -dz * A).normalize();
  return out;
}
const ampOf = (S) => 0.16 + clamp(S.wave) * 1.75;

// ---------- velero ----------
function hullGeo(L = 6, B = 2.1, D = 0.95, F = 0.62) {
  const N = 40, M = 22, pos = [], col = [], idx = [];
  const white = new THREE.Color('#f7f5ef'), navy = new THREE.Color('#14325a'), red = new THREE.Color('#9c2f2f'), gold = new THREE.Color('#d9a441');
  const half = (u) => (u < 0.62 ? 0.86 + 0.14 * Math.sin((u / 0.62) * Math.PI / 2) : Math.cos(((u - 0.62) / 0.38) * Math.PI / 2) ** 0.9) * (B / 2) * (0.55 + 0.45 * Math.min(1, u * 6 + 0.2));
  const deep = (u) => D * (0.55 + 0.45 * Math.sin(Math.PI * Math.min(1, u * 1.08)));
  const sheer = (u) => F + 0.22 * (u - 0.4) ** 2 + (u > 0.85 ? (u - 0.85) * 0.9 : 0);
  for (let i = 0; i <= N; i++) {
    const u = i / N, x = -L / 2 + u * L, w = Math.max(0.004, half(u)), d = deep(u), f = sheer(u);
    for (let j = 0; j <= M; j++) {
      const th = -Math.PI / 2 + (Math.PI * j) / M, s = Math.sin(th), c = Math.cos(th);
      const z = w * Math.sign(s) * Math.abs(s) ** 0.62, y = f - (f + d) * Math.abs(c) ** 1.5;
      pos.push(x, y, z);
      const cc = y > 0.16 ? white : y > -0.02 ? (y > 0.1 ? gold : navy) : red;
      col.push(cc.r, cc.g, cc.b);
    }
  }
  for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) { const a = i * (M + 1) + j, b = a + M + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals();
  // cubierta
  const sh = new THREE.Shape();
  for (let i = 0; i <= N; i++) { const u = i / N; const p = [-L / 2 + u * L, half(u) * 0.97]; i ? sh.lineTo(...p) : sh.moveTo(...p); }
  for (let i = N; i >= 0; i--) { const u = i / N; sh.lineTo(-L / 2 + u * L, -half(u) * 0.97); }
  const deck = new THREE.ShapeGeometry(sh, 2); deck.rotateX(-Math.PI / 2);
  const dp = deck.attributes.position; for (let i = 0; i < dp.count; i++) { const u = (dp.getX(i) + L / 2) / L; dp.setY(i, sheer(u) - 0.03); }
  deck.computeVertexNormals();
  return { hull: g, deck, sheer, half };
}
function teak() {
  return canvasTex(512, 256, (c, w, h) => {
    c.fillStyle = '#b98652'; c.fillRect(0, 0, w, h); const r = prng(5);
    for (let y = 0; y < h; y += 16) { c.fillStyle = `rgba(${90 + r() * 40},${55 + r() * 20},${25 + r() * 10},.35)`; c.fillRect(0, y, w, 14); c.fillStyle = '#3a2513'; c.fillRect(0, y + 14, w, 2); }
  });
}
function sailTex(num, stripe) {
  return canvasTex(512, 768, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, w, 0); g.addColorStop(0, '#fffdf7'); g.addColorStop(1, '#efe8d8'); c.fillStyle = g; c.fillRect(0, 0, w, h);
    c.strokeStyle = 'rgba(120,100,70,.18)'; c.lineWidth = 2; for (let y = 40; y < h; y += 64) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y + 26); c.stroke(); }
    c.fillStyle = stripe; c.fillRect(0, h * 0.8, w, 22); c.fillStyle = '#C9A227'; c.fillRect(0, h * 0.8 + 26, w, 8);
    if (num) { c.fillStyle = stripe; c.font = FT(110); c.textAlign = 'center'; c.fillText(num, w * 0.32, h * 0.62); }
  });
}
function triSail(w, hgt, tex, belly = 0.35, seg = 14, flipU = false) {
  // triángulo con panza: puño de amura (0,0), puño de escota (w,0), puño de driza (0,h)
  const pos = [], uv = [], idx = [];
  for (let i = 0; i <= seg; i++) {
    const v = i / seg;
    for (let j = 0; j <= seg - i; j++) {
      const u = j / seg, x = u * w, y = v * hgt;
      const k = (seg - i) ? j / (seg - i) : 0, b = Math.sin(Math.PI * k) * (1 - v) * belly;
      pos.push(x, y, b); uv.push(flipU ? 1 - u : u, v);
    }
  }
  let a = 0;
  for (let i = 0; i < seg; i++) {
    const n = seg - i, b0 = a, b1 = a + n + 1;
    for (let j = 0; j < n; j++) { idx.push(b0 + j, b0 + j + 1, b1 + j); if (j < n - 1) idx.push(b0 + j + 1, b1 + j + 1, b1 + j); }
    a = b1;
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
  return new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: tex, side: THREE.DoubleSide, roughness: 0.82 }));
}
export function sailboat(o = {}) {
  const g = new THREE.Group(), L = o.L || 6;
  const { hull, deck, sheer, half } = hullGeo(L, o.B || 2.1);
  const hm = new THREE.Mesh(hull, new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.32, clearcoat: 0.7, clearcoatRoughness: 0.2 }));
  g.add(hm);
  const dm = new THREE.Mesh(deck, std('#ffffff', { map: o.simple ? null : teak(), color: o.simple ? '#c79a66' : '#ffffff', roughness: 0.7 })); g.add(dm);
  if (!o.simple) {
    // camarote con ojos de buey
    const cab = new THREE.Mesh(roundedBox(1.9, 0.5, 1.15, 0.14), std('#f4f1e8', { roughness: 0.5 })); cab.position.set(-0.35, sheer(0.44) + 0.22, 0); g.add(cab);
    const winM = new THREE.MeshStandardMaterial({ color: '#16324f', emissive: '#ffc874', emissiveIntensity: 0, roughness: 0.2 });
    [-0.85, -0.35, 0.15].forEach((x) => [-1, 1].forEach((sd) => { const p = new THREE.Mesh(new THREE.CircleGeometry(0.09, 16), winM); p.position.set(x, sheer(0.44) + 0.25, sd * 0.585); p.rotation.y = sd > 0 ? 0 : Math.PI; g.add(p); }));
    g.userData.win = winM;
    // barandilla
    const railM = std('#c9ced6', { metalness: 0.8, roughness: 0.3 });
    for (let i = 0; i < 7; i++) { const u = 0.12 + i * 0.12; [-1, 1].forEach((sd) => { const st = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.32, 6), railM); st.position.set(-L / 2 + u * L, sheer(u) + 0.16, sd * half(u) * 0.9); g.add(st); }); }
    // timón (rueda) en popa
    const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.03, 8, 24), std('#7a4a22', { roughness: 0.5 })); wheel.position.set(-L / 2 + 0.75, sheer(0.12) + 0.42, 0); wheel.rotation.y = Math.PI / 2; g.add(wheel);
  }
  // quilla y bulbo de lastre
  const keel = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.3, 0.1), std('#20262e')); keel.position.set(0.1, -1.4, 0); g.add(keel);
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.32, 18, 12), std('#2a2f36', { metalness: 0.5 })); bulb.scale.set(2.4, 0.8, 0.8); bulb.position.set(0, -2.05, 0); g.add(bulb);
  g.userData.bulb = bulb;
  // mástil, botavara y velas
  const mastH = o.mast || 8.2, mx = 0.45;
  const metal = std('#d7dbe0', { metalness: 0.85, roughness: 0.28 });
  const rig = new THREE.Group(); rig.position.set(mx, sheer(0.57), 0); g.add(rig);
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.085, mastH, 12), metal); mast.position.y = mastH / 2; rig.add(mast);
  const boom = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.9, 10), metal); boom.rotation.z = Math.PI / 2; boom.position.set(-1.45, 0.75, 0); rig.add(boom);
  const sails = new THREE.Group(); sails.position.y = 0.78; rig.add(sails);
  const main = triSail(2.8, mastH - 1.1, sailTex(o.num ?? 'M6', o.stripe || '#14325a'), 0.32, 14, true); main.scale.x = -1; main.position.x = -0.08; sails.add(main);
  const jibG = new THREE.Group(); jibG.position.set(0.12, -0.55, 0); rig.add(jibG);
  const jib = triSail(2.35, mastH - 1.9, sailTex('', o.stripe2 || '#1695A8'), 0.28); jibG.add(jib);
  // jarcia
  const wire = new THREE.LineBasicMaterial({ color: '#8b96a3', transparent: true, opacity: 0.8 });
  const line = (a, b) => { const gg = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(...a), new THREE.Vector3(...b)]); return new THREE.Line(gg, wire); };
  rig.add(line([0, mastH, 0], [L / 2 - mx - 0.15, sheer(0.97) - sheer(0.57) + 0.05, 0]), line([0, mastH, 0], [-L / 2 - mx + 0.2, sheer(0.02) - sheer(0.57) + 0.1, 0]));
  [-1, 1].forEach((sd) => rig.add(line([0, mastH * 0.82, 0], [0.1, 0.05, sd * 1.0])));
  // grímpola en el tope
  const pen = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.3, 8, 1), new THREE.MeshStandardMaterial({ color: o.pennant || '#D7263D', side: THREE.DoubleSide }));
  const pp = pen.geometry.attributes.position; for (let i = 0; i < pp.count; i++) { const x = pp.getX(i); pp.setY(i, pp.getY(i) * (0.5 + x / 0.9) * 1.6); }
  pen.position.set(-0.45, mastH + 0.05, 0); rig.add(pen);
  g.userData.pen = pen;
  g.userData.sails = sails; g.userData.jib = jibG; g.userData.rig = rig;
  g.traverse((m) => { if (m.isMesh) m.castShadow = true; });
  return g;
}

// ---------- faro ----------
function lighthouse() {
  const g = new THREE.Group();
  const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(3.4, 1), std('#5d6670', { roughness: 0.95, flatShading: true })); rock.scale.set(1.3, 0.55, 1.1); rock.position.y = 0.3; g.add(rock);
  const grass = new THREE.Mesh(new THREE.DodecahedronGeometry(2.4, 1), std('#5f8f58', { roughness: 0.95, flatShading: true })); grass.scale.set(1.2, 0.35, 1); grass.position.y = 1.4; g.add(grass);
  const stripes = canvasTex(64, 512, (c, w, h) => { for (let i = 0; i < 6; i++) { c.fillStyle = i % 2 ? '#C8333A' : '#fbfaf5'; c.fillRect(0, (i * h) / 6, w, h / 6 + 1); } });
  const tower = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.95, 6.2, 28), std('#ffffff', { map: stripes, roughness: 0.6 })); tower.position.y = 4.7; g.add(tower);
  const gal = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.0, 0.16, 28), std('#2a2f36', { metalness: 0.6 })); gal.position.y = 7.85; g.add(gal);
  const lantM = new THREE.MeshStandardMaterial({ color: '#fff4c8', emissive: '#ffd36b', emissiveIntensity: 0.6, transparent: true, opacity: 0.92, roughness: 0.1 });
  const lant = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.9, 20), lantM); lant.position.y = 8.4; g.add(lant);
  const roof = new THREE.Mesh(new THREE.ConeGeometry(0.75, 0.75, 20), std('#C8333A', { roughness: 0.5 })); roof.position.y = 9.2; g.add(roof);
  const house = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.1, 1.3), std('#f3efe6')); house.position.set(1.7, 2.0, 0.6); g.add(house);
  const hr = new THREE.Mesh(new THREE.ConeGeometry(1.25, 0.8, 4), std('#8b3b34')); hr.rotation.y = Math.PI / 4; hr.position.set(1.7, 2.95, 0.6); g.add(hr);
  g.userData.lant = lantM;
  return g;
}
function beamMat() {
  return new THREE.ShaderMaterial({
    uniforms: { op: { value: 0 } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: 'uniform float op; varying vec2 vUv; void main(){ float a = op * pow(vUv.y, 1.6); gl_FragColor = vec4(vec3(1.0, 0.92, 0.7) * a, a); }',
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
  });
}
// ---------- puerto de destino ----------
function harbor() {
  const g = new THREE.Group(), r = prng(21);
  const land = new THREE.Mesh(new THREE.CylinderGeometry(7, 8.5, 1.4, 9), std('#d9c9a0', { roughness: 0.95, flatShading: true })); land.position.y = 0.2; g.add(land);
  const hill = new THREE.Mesh(new THREE.DodecahedronGeometry(4.2, 1), std('#6f9a5e', { roughness: 0.95, flatShading: true })); hill.scale.set(1.4, 0.55, 1); hill.position.set(-1.5, 1.2, -3); g.add(hill);
  const cols = ['#f4e3c1', '#f2b8a2', '#a9d3e8', '#f6f1e7', '#f5d27a', '#cfe3c4', '#e7b7c8'];
  for (let i = 0; i < 9; i++) {
    const hgt = 0.9 + r() * 0.9, hb = new THREE.Mesh(new THREE.BoxGeometry(1.1, hgt, 1.1), std(cols[i % cols.length], { roughness: 0.8 }));
    const x = -4.5 + i * 1.15, z = 1.2 + (r() - 0.5) * 1.4 - (i % 2) * 0.9; hb.position.set(x, 0.9 + hgt / 2, z); g.add(hb);
    const roof = new THREE.Mesh(new THREE.ConeGeometry(0.85, 0.6, 4), std('#a4483d', { roughness: 0.7 })); roof.rotation.y = Math.PI / 4; roof.position.set(x, 0.9 + hgt + 0.3, z); g.add(roof);
  }
  const pier = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.2, 6), std('#8a6440')); pier.position.set(3.2, 0.55, 5.5); g.add(pier);
  for (let i = 0; i < 5; i++) [-1, 1].forEach((sd) => { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 1.4, 6), std('#5a3f28')); p.position.set(3.2 + sd * 0.55, 0.1, 3 + i * 1.2); g.add(p); });
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 4.2, 8), std('#e8e8e8', { metalness: 0.5 })); pole.position.set(0.5, 3.0, 2.6); g.add(pole);
  const flagT = canvasTex(256, 160, (c, w, h) => { c.fillStyle = '#1695A8'; c.fillRect(0, 0, w, h); c.fillStyle = '#fff'; c.font = FT(70); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('META', w / 2, h / 2 + 4); });
  const flag = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 1.1, 10, 1), new THREE.MeshStandardMaterial({ map: flagT, side: THREE.DoubleSide })); flag.position.set(1.42, 4.5, 2.6); g.add(flag);
  g.userData.flag = flag;
  return g;
}
function buoy(col) {
  const g = new THREE.Group(), m = std(col, { roughness: 0.45 });
  const b = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.42, 0.9, 16), m); b.position.y = 0.3; g.add(b);
  const top = new THREE.Mesh(col === '#C8333A' ? new THREE.CylinderGeometry(0.22, 0.22, 0.55, 12) : new THREE.ConeGeometry(0.3, 0.6, 12), m); top.position.y = 1.0; g.add(top);
  const band = new THREE.Mesh(new THREE.CylinderGeometry(0.43, 0.43, 0.14, 16), std('#ffffff', { roughness: 0.5 })); band.position.y = 0.1; g.add(band);
  const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 8), new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 1.2 })); lamp.position.y = 1.4; g.add(lamp);
  return g;
}
function gull() {
  const g = new THREE.Group(), m = new THREE.MeshBasicMaterial({ color: '#3a4652', side: THREE.DoubleSide });
  const wing = (sd) => { const s = new THREE.Shape(); s.moveTo(0, 0); s.quadraticCurveTo(sd * 0.35, 0.18, sd * 0.8, 0.02); s.quadraticCurveTo(sd * 0.4, 0.06, 0, -0.06); const w = new THREE.Mesh(new THREE.ShapeGeometry(s, 6), m); return w; };
  const L = new THREE.Group(), R = new THREE.Group(); L.add(wing(-1)); R.add(wing(1)); g.add(L, R); g.userData.w = [L, R];
  g.rotation.x = -Math.PI / 2.4;
  return g;
}

export const SEA_CAM = {
  cover: { az: -32, el: 6, dist: 27, tx: 1.5, ty: 3.2, tz: 0, fov: 34, shift: 0 },
  coverIn: { az: -48, el: 4, dist: 40, tx: 4, ty: 3.5, tz: -2, fov: 34, shift: 0 },
  boat: { az: -38, el: 9, dist: 20, tx: 0, ty: 2.8, tz: 0, fov: 34, shift: 0 },
  side: { az: -88, el: 6, dist: 22, tx: 0, ty: 3.2, tz: 0, fov: 34, shift: 0 },
  wide: { az: -14, el: 10, dist: 44, tx: -2, ty: 2.4, tz: -10, fov: 34, shift: 0 },
  port: { az: -6, el: 8, dist: 34, tx: -6, ty: 3, tz: -14, fov: 34, shift: 0 },
  high: { az: -20, el: 32, dist: 36, tx: 0, ty: 0, tz: -2, fov: 34, shift: 0 },
  stern: { az: 105, el: 10, dist: 20, tx: 2, ty: 3.4, tz: 0, fov: 36, shift: 0 },
};

export function makeSea() {
  const set = makeSet('sea', { fov: 34, shadow: 16, key: 2.2, keyPos: [14, 18, 10], hemi: 1.0, sky: '#eaf6ff', ground: '#2a5f7c', rim: 1.0, fog: ['#dcecf5', 40, 125], S: { ...SEA_CAM.boat, drift: 0.9 }, dragK: 0.4 });
  const S = set.S;
  Object.assign(S, { wave: 0.25, sail: 1, heel: 0, bx: 0, bz: 0, byaw: 0, speed: 0.4, port: 0, portZ: 0, beam: 1, buoys: 0, fleet: 0, trio: 0, gulls: 1, lamp: 0, boat: 1, lhouse: 1, chan: 0 });
  const sc = set.scene;
  // agua
  const NX = 140, size = 300;
  const geo = new THREE.PlaneGeometry(size, size, NX, NX); geo.rotateX(-Math.PI / 2);
  const cols = new Float32Array(geo.attributes.position.count * 3); geo.setAttribute('color', new THREE.BufferAttribute(cols, 3));
  const water = new THREE.Mesh(geo, new THREE.MeshPhysicalMaterial({ color: '#ffffff', vertexColors: true, roughness: 0.16, metalness: 0.02, clearcoat: 0.8, clearcoatRoughness: 0.12, envMapIntensity: 0.9 }));
  water.receiveShadow = true; water.userData.noNight = true; sc.add(water);
  // paletas del agua: día y noche (el agua no usa el modo noche genérico: se oscurece aquí, sin volverse negra)
  const DAY = ['#145e8c', '#1f86ac', '#8fd3e6', '#f2fbff'].map((c) => new THREE.Color(c)), NGT = ['#061a30', '#0d3356', '#2c5f8c', '#9cc2e6'].map((c) => new THREE.Color(c));
  const deepC = new THREE.Color(), midC = new THREE.Color(), crestC = new THREE.Color(), foamC = new THREE.Color();
  const base = Float32Array.from(geo.attributes.position.array), nrm = new THREE.Vector3(), tc = new THREE.Color();
  // velero
  const boatG = new THREE.Group(); sc.add(boatG);
  const boat = sailboat(); boatG.add(boat);
  const wakeTex = canvasTex(256, 512, (c, w, h) => { for (let i = 0; i < 260; i++) { const r = prng(i + 3); const y = r() * h, sp = (y / h) * w * 0.42; c.fillStyle = `rgba(255,255,255,${0.15 + r() * 0.35 * (1 - y / h)})`; c.beginPath(); c.ellipse(w / 2 + (r() - 0.5) * sp * 2, y, 3 + r() * 8, 2 + r() * 4, 0, 0, 7); c.fill(); } });
  const wake = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 16), new THREE.MeshBasicMaterial({ map: wakeTex, transparent: true, depthWrite: false, opacity: 0 }));
  wake.rotation.x = -Math.PI / 2; wake.rotation.z = Math.PI / 2; wake.position.set(-10.5, 0.05, 0); wake.userData.noNight = true; boatG.add(wake);
  const light = new THREE.PointLight('#ffc46b', 0, 6, 2); light.position.set(-0.3, 1.2, 0); boatG.add(light);
  // faro
  const lh = lighthouse(); lh.position.set(22, -0.4, -26); lh.rotation.y = -0.4; sc.add(lh);
  const beamG = new THREE.Group(); beamG.position.set(22, 8.4, -26); sc.add(beamG);
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 5.5, 46, 24, 1, true), beamMat()); beam.rotation.z = Math.PI / 2; beam.position.x = 23; beamG.add(beam);
  const lhGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: radialTex('rgba(255,230,160,.95)', 'rgba(255,220,140,0)'), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 })); lhGlow.scale.setScalar(6); lhGlow.position.set(22, 8.4, -26); sc.add(lhGlow);
  // puerto de destino
  const port = harbor(); port.position.set(-26, -0.6, -40); port.rotation.y = 0.5; sc.add(port);
  // islas lejanas
  const isl = new THREE.Group(); sc.add(isl);
  [[-70, -95, 9, '#7fa7a0'], [40, -110, 13, '#8eb2ad'], [85, -70, 7, '#9bbcb6'], [-110, -40, 10, '#9bbcb6']].forEach(([x, z, s, c]) => { const m = new THREE.Mesh(new THREE.DodecahedronGeometry(s, 1), std(c, { roughness: 1, flatShading: true })); m.scale.set(1.6, 0.42, 1); m.position.set(x, -1, z); isl.add(m); });
  // canal de boyas (banda del rebalanceo): rojas a babor (izquierda), verdes a estribor
  const buoys = []; const chan = new THREE.Group(); sc.add(chan);
  for (let i = 0; i < 6; i++) [-1, 1].forEach((sd) => { const b = buoy(sd < 0 ? '#C8333A' : '#2E9E5B'); b.userData.x = -14 + i * 7; b.userData.z = sd * 4.2; chan.add(b); buoys.push(b); });
  const laneM = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0, depthWrite: false });
  const lane = new THREE.Mesh(new THREE.PlaneGeometry(40, 0.12), laneM); lane.rotation.x = -Math.PI / 2; lane.position.set(3.5, 0.6, 0); lane.userData.noNight = true; sc.add(lane);
  // flotilla de regata
  const fleet = []; const fr = prng(77); const fcols = ['#D7263D', '#1E4FA0', '#F4C430', '#16A085', '#7C5CC4', '#E0892B', '#2C6FB7', '#C9A227'];
  for (let i = 0; i < 8; i++) { const b = sailboat({ simple: true, num: '', stripe: fcols[i], stripe2: fcols[(i + 3) % 8], pennant: fcols[i], L: 4.5, mast: 6.4 }); b.scale.setScalar(0.85); b.userData.home = [-30 + i * 6.5 + fr() * 2, -14 - fr() * 16]; b.userData.ph = fr() * 6; b.visible = false; sc.add(b); fleet.push(b); }
  // tres barcos de metas (emergencia · enganche · retiro): vela chica → grande
  const trio = [0.55, 0.85, 1.2].map((k, i) => { const b = sailboat({ simple: true, num: ['1', '2', '3'][i], stripe: ['#1695A8', '#E0892B', '#14325a'][i], pennant: ['#1695A8', '#E0892B', '#14325a'][i], L: 5, mast: 7 }); b.userData.sails.scale.set(k, k, 1); b.userData.jib.scale.set(k, k, 1); b.userData.bulb.scale.set(2.4 * (1.6 - k * 0.6), 0.8, 0.8); b.userData.home = [-5 + i * 7.5, -4 - i * 3]; b.visible = false; sc.add(b); return b; });
  // gaviotas
  const gulls = []; for (let i = 0; i < 6; i++) { const gg = gull(); gg.userData.ph = i * 1.3; gg.userData.r = 8 + i * 2.2; gg.userData.h = 9 + (i % 3) * 1.6; gg.scale.setScalar(1.3); sc.add(gg); gulls.push(gg); }
  // nubes (día)
  const cloudT = canvasTex(256, 128, (c, w, h) => { for (let i = 0; i < 9; i++) { const r = prng(i + 40); const x = 40 + r() * 176, y = 50 + r() * 40, rr = 24 + r() * 30; const g = c.createRadialGradient(x, y, 0, x, y, rr); g.addColorStop(0, 'rgba(255,255,255,.95)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); } });
  const clouds = []; [[-40, 22, -90, 34], [25, 26, -100, 40], [70, 18, -80, 28], [-90, 20, -70, 30]].forEach(([x, y, z, s]) => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: cloudT, transparent: true, depthWrite: false, fog: false, opacity: 0.85 })); sp.scale.set(s, s / 2, 1); sp.position.set(x, y, z); sc.add(sp); clouds.push(sp); });
  // noche: estrellas, luna y su reflejo
  const sg = new THREE.BufferGeometry(), sn = 500, sp = new Float32Array(sn * 3), sr = prng(9);
  for (let i = 0; i < sn; i++) { const a = sr() * Math.PI * 2, e = 0.06 + sr() * 1.2, R = 150; sp[i * 3] = R * Math.cos(e) * Math.sin(a); sp[i * 3 + 1] = R * Math.sin(e); sp[i * 3 + 2] = R * Math.cos(e) * Math.cos(a); }
  sg.setAttribute('position', new THREE.BufferAttribute(sp, 3));
  const stars = new THREE.Points(sg, new THREE.PointsMaterial({ color: '#ffffff', size: 0.9, transparent: true, opacity: 0, depthWrite: false, fog: false })); stars.userData.noNight = true; sc.add(stars);
  const moonT = canvasTex(256, 256, (c, w) => { const g = c.createRadialGradient(w / 2, w / 2, w * 0.16, w / 2, w / 2, w / 2); g.addColorStop(0, 'rgba(255,248,225,1)'); g.addColorStop(0.24, 'rgba(255,244,214,1)'); g.addColorStop(0.27, 'rgba(255,236,190,.35)'); g.addColorStop(1, 'rgba(255,230,180,0)'); c.fillStyle = g; c.fillRect(0, 0, w, w); c.fillStyle = 'rgba(210,200,170,.35)'; [[110, 112, 9], [140, 130, 6], [122, 146, 5]].forEach(([x, y, r]) => { c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }); });
  const moon = new THREE.Sprite(new THREE.SpriteMaterial({ map: moonT, transparent: true, depthWrite: false, fog: false, opacity: 0 })); moon.scale.setScalar(26); moon.position.set(-38, 34, -120); sc.add(moon);
  const glitT = canvasTex(64, 512, (c, w, h) => { const r = prng(12); for (let i = 0; i < 380; i++) { const y = r() * h, x = w / 2 + (r() - 0.5) * w * (0.25 + 0.75 * y / h); c.fillStyle = `rgba(255,240,200,${0.2 + r() * 0.6})`; c.fillRect(x, y, 2 + r() * 5, 1.5); } });
  const glit = new THREE.Mesh(new THREE.PlaneGeometry(9, 110), new THREE.MeshBasicMaterial({ map: glitT, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0, fog: false })); glit.rotation.x = -Math.PI / 2; glit.position.set(-16, 0.25, -60); glit.rotation.z = -0.28; glit.userData.noNight = true; sc.add(glit);

  // etiquetas
  addLabel(set, '<b>Destino</b><small>la meta</small>', () => new THREE.Vector3(port.position.x + 1.2, 6.2, port.position.z + 2.6), 'l_port', 'light pin');
  addLabel(set, '<b>Faro</b><small>la regla que guía</small>', () => new THREE.Vector3(20.2, 2.4, -24.6), 'l_lh', 'light pin');
  addLabel(set, '<b>+5 pp</b><small>límite superior</small>', () => new THREE.Vector3(buoys[6].position.x, 2.4, buoys[6].position.z), 'l_bandR', 'light pin');
  addLabel(set, '<b>−5 pp</b><small>límite inferior</small>', () => new THREE.Vector3(buoys[7].position.x, 2.4, buoys[7].position.z), 'l_bandG', 'light pin');
  addLabel(set, 'Ruta (meta)', () => new THREE.Vector3(18, 1.4, 0), 'l_lane', 'light pin');
  const trioL = ['Emergencia', 'Enganche', 'Retiro'].map((n, i) => addLabel(set, `<b>${n}</b>`, () => new THREE.Vector3(trio[i].position.x, 7.6 + i * 0.4, trio[i].position.z), 'l_trio' + i, 'light pin'));
  set.spots = { boat: [0, 3.5, 0], port: [-26, 4, -40] };
  set.boat = boatG;

  const q = new THREE.Quaternion(), e = new THREE.Euler();
  set.update = (time) => {
    const A = ampOf(S), N = S.night || 0, F = clamp(S.fade);
    deepC.copy(DAY[0]).lerp(NGT[0], N); midC.copy(DAY[1]).lerp(NGT[1], N); crestC.copy(DAY[2]).lerp(NGT[2], N); foamC.copy(DAY[3]).lerp(NGT[3], N);
    // agua
    const p = geo.attributes.position, n = geo.attributes.normal;
    const cx = Math.round(S.tx / 4) * 4, cz = Math.round(S.tz / 4) * 4;
    for (let i = 0; i < p.count; i++) {
      const x = base[i * 3] + cx, z = base[i * 3 + 2] + cz, h = waveH(x, z, time, A);
      p.setXYZ(i, x, h, z);
      waveN(x, z, time, A, nrm); n.setXYZ(i, nrm.x, nrm.y, nrm.z);
      const k = clamp((h / (A * 1.1) + 1) / 2);
      tc.copy(deepC).lerp(midC, k); if (k > 0.6) tc.lerp(crestC, (k - 0.6) * 1.6);
      if (S.wave > 0.45 && k > 0.86) tc.lerp(foamC, (k - 0.86) * 7 * (S.wave - 0.45));
      cols[i * 3] = tc.r; cols[i * 3 + 1] = tc.g; cols[i * 3 + 2] = tc.b;
    }
    p.needsUpdate = true; n.needsUpdate = true; geo.attributes.color.needsUpdate = true;
    // velero: flota y se mece con la ola
    const bx = S.bx, bz = S.bz, yaw = S.byaw * D2R;
    const h0 = waveH(bx, bz, time, A); waveN(bx, bz, time, A, nrm);
    boatG.position.set(bx, h0 * 0.85 - 0.05, bz);
    const fwd = new THREE.Vector3(Math.cos(yaw), 0, -Math.sin(yaw));
    const pitch = -Math.asin(clamp(nrm.dot(fwd), -0.4, 0.4)) * 0.9;
    const side = new THREE.Vector3(Math.sin(yaw), 0, Math.cos(yaw));
    const roll = Math.asin(clamp(nrm.dot(side), -0.5, 0.5)) * 1.1 + S.heel * D2R + Math.sin(time * 0.9) * 0.02;
    e.set(roll, yaw, pitch, 'YXZ'); boatG.quaternion.setFromEuler(e);
    boatG.visible = S.boat > 0.01; boatG.scale.setScalar(Math.max(0.001, S.boat));
    const sl = Math.max(0.05, S.sail); boat.userData.sails.scale.set(sl, sl, 1); boat.userData.jib.scale.set(sl, sl * 0.98, 1);
    boat.userData.bulb.scale.set(2.4 * (1.7 - Math.min(1.4, sl) * 0.6), 0.8, 0.8);
    boat.userData.pen.rotation.y = Math.sin(time * 3) * 0.25;
    wake.material.opacity = clamp(S.speed) * 0.7 * F;
    boat.userData.win.emissiveIntensity = (0.2 + 1.6 * N) * S.lamp;
    light.intensity = 4 * N * S.lamp;
    // faro
    beamG.rotation.y = time * 0.55;
    beam.material.uniforms.op.value = 0.42 * N * S.beam * F;
    lhGlow.material.opacity = (0.25 + 0.75 * N) * S.beam * F * S.lhouse;
    lh.userData.lant.emissiveIntensity = 0.5 + 2.2 * N * S.beam;
    lh.visible = S.lhouse > 0.01;
    // puerto
    port.visible = S.port > 0.01;
    port.position.set(-26, -0.6 + (1 - clamp(S.port)) * -6, -40 - S.portZ);
    const fl = port.userData.flag.geometry.attributes.position; for (let i = 0; i < fl.count; i++) { const x = fl.getX(i); fl.setZ(i, Math.sin(x * 3 + time * 4) * 0.12 * (x + 0.9)); } fl.needsUpdate = true;
    // boyas
    chan.visible = S.buoys > 0.01;
    for (const b of buoys) { const x = b.userData.x, z = b.userData.z; const hh = waveH(x, z, time, A); b.position.set(x, hh * 0.9 - 0.3 - (1 - clamp(S.buoys)) * 2.5, z); b.rotation.z = Math.sin(time * 1.3 + x) * 0.08 * (1 + A); }
    laneM.opacity = 0.55 * clamp(S.chan) * F;
    // flotilla
    fleet.forEach((b, i) => {
      b.visible = S.fleet > 0.01; if (!b.visible) return;
      const [hx, hz] = b.userData.home, zig = i % 2 ? Math.sin(time * 0.5 + b.userData.ph) * 2.6 : 0;
      const x = hx + ((time * 0.7 + i * 3) % 18) * 0.15, z = hz + zig;
      b.position.set(x, waveH(x, z, time, A) * 0.8 - 0.05 - (1 - clamp(S.fleet)) * 4, z);
      b.rotation.set(Math.sin(time + i) * 0.06 + 0.12, (i % 2 ? Math.cos(time * 0.5 + b.userData.ph) * 0.4 : 0), 0, 'YXZ');
    });
    trio.forEach((b, i) => {
      b.visible = S.trio > 0.01; if (!b.visible) return;
      const [hx, hz] = b.userData.home;
      b.position.set(hx, waveH(hx, hz, time, A) * 0.8 - 0.05 - (1 - clamp(S.trio)) * 5, hz);
      b.rotation.set(Math.sin(time * 0.8 + i) * 0.05 + 0.08 * (i + 1) * 0.6, -0.5, Math.sin(time * 0.6 + i) * 0.04, 'YXZ');
    });
    // gaviotas
    gulls.forEach((g, i) => {
      g.visible = S.gulls > 0.01 && N < 0.6; const a = time * 0.25 + g.userData.ph, r = g.userData.r;
      g.position.set(Math.cos(a) * r + 4, g.userData.h + Math.sin(time * 0.7 + i) * 0.6, Math.sin(a) * r * 0.6 - 8);
      g.rotation.z = -a; const f = Math.sin(time * 6 + i) * 0.45; g.userData.w[0].rotation.y = f; g.userData.w[1].rotation.y = -f;
    });
    clouds.forEach((c, i) => { c.material.opacity = 0.8 * (1 - N) * F; c.position.x += 0.004 * (i % 2 ? 1 : -1); });
    stars.material.opacity = N * F * 0.9; moon.material.opacity = N * F; glit.material.opacity = N * F * 0.75;
  };
  return set;
}
