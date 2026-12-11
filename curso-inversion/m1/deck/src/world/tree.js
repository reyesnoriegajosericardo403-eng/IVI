// Set «tree»: el sicomoro (buttonwood) de Wall Street, 24 corredores VALU, el barril con el acuerdo y los asientos.
import { THREE, makeSet, canvasTex, roundRectPath, std, phys, prng, clamp, smooth, addLabel, lerp } from './kit.js';
import { miniValu } from './valuModel.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

function sycamore(seed = 92) {
  const g = new THREE.Group(), r = prng(seed);
  const bark = canvasTex(256, 512, (c, w, h) => { c.fillStyle = '#c9c2ae'; c.fillRect(0, 0, w, h); for (let i = 0; i < 160; i++) { c.fillStyle = r() < 0.5 ? 'rgba(120,110,90,.35)' : 'rgba(235,230,215,.5)'; c.beginPath(); c.ellipse(r() * w, r() * h, 6 + r() * 22, 4 + r() * 14, r(), 0, 7); c.fill(); } }, { repeat: true });
  const barkM = std('#ffffff', { map: bark, roughness: 0.9 });
  const trunk = new THREE.Mesh(new THREE.LatheGeometry([[0.95, 0], [0.72, 0.4], [0.6, 1.5], [0.55, 3], [0.5, 4.2], [0.38, 5]].map(([x, y]) => new THREE.Vector2(x, y)), 20), barkM);
  g.add(trunk);
  const ends = [];
  const branch = (from, dir, len, rad, depth) => {
    const pts = [from.clone()];
    let p = from.clone(), d = dir.clone();
    for (let i = 0; i < 3; i++) { d.add(new THREE.Vector3((r() - 0.5) * 0.5, (r() - 0.3) * 0.3, (r() - 0.5) * 0.5)).normalize(); p = p.clone().addScaledVector(d, len / 3); pts.push(p); }
    const tube = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 12, rad, 8), barkM); g.add(tube);
    if (depth > 0) { const n = 2 + (r() < 0.4 ? 1 : 0); for (let k = 0; k < n; k++) branch(p, d.clone().add(new THREE.Vector3((r() - 0.5) * 1.4, 0.4, (r() - 0.5) * 1.4)).normalize(), len * 0.65, rad * 0.62, depth - 1); }
    else ends.push(p);
  };
  for (let k = 0; k < 5; k++) { const a = (k / 5) * Math.PI * 2 + r(); branch(new THREE.Vector3(0, 3.6 + r() * 1.2, 0), new THREE.Vector3(Math.cos(a), 0.9, Math.sin(a)).normalize(), 3.4, 0.3, 2); }
  // follaje instanciado
  const leafGeo = new THREE.IcosahedronGeometry(1, 1);
  const N = ends.length * 7;
  const leaves = new THREE.InstancedMesh(leafGeo, std('#ffffff', { roughness: 0.85, flatShading: true }), N); leaves.frustumCulled = false;
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), col = new THREE.Color(), pal = ['#5d7f3a', '#6f9646', '#4b6d32', '#83a552', '#3f5f2c'];
  const base = [];
  let i = 0;
  ends.forEach((e) => { for (let k = 0; k < 7; k++) { const s = 0.7 + r() * 0.8; const p = e.clone().add(new THREE.Vector3((r() - 0.5) * 2, (r() - 0.3) * 1.4, (r() - 0.5) * 2)); base.push({ p, s }); m.compose(p, q.setFromEuler(new THREE.Euler(r() * 3, r() * 3, 0)), new THREE.Vector3(s, s * 0.8, s)); leaves.setMatrixAt(i, m); col.set(pal[Math.floor(r() * pal.length)]); leaves.setColorAt(i, col); i++; } });
  g.add(leaves);
  g.userData = { leaves, base };
  return g;
}

function barrel() {
  const g = new THREE.Group();
  const pts = [[0.55, 0], [0.66, 0.35], [0.7, 0.6], [0.66, 0.85], [0.55, 1.2]].map(([x, y]) => new THREE.Vector2(x, y));
  g.add(new THREE.Mesh(new THREE.LatheGeometry(pts, 32), std('#8a5a33', { roughness: 0.75 })));
  [0.15, 0.6, 1.05].forEach((y) => { const t = new THREE.Mesh(new THREE.TorusGeometry(y === 0.6 ? 0.705 : 0.63, 0.025, 6, 40), std('#3a3a3a', { metalness: 0.7, roughness: 0.4 })); t.rotation.x = Math.PI / 2; t.position.y = y; g.add(t); });
  const lid = new THREE.Mesh(new THREE.CircleGeometry(0.55, 32), std('#7a4c2a')); lid.rotation.x = -Math.PI / 2; lid.position.y = 1.2; g.add(lid);
  const doc = canvasTex(400, 520, (c, w, h) => {
    c.fillStyle = '#f4ead4'; c.fillRect(0, 0, w, h); c.fillStyle = '#3a2a1e'; c.font = 'italic 600 34px Fraunces'; c.textAlign = 'center'; c.fillText('Buttonwood', w / 2, 70); c.font = '500 22px Fraunces'; c.fillText('17 de mayo de 1792', w / 2, 108);
    c.strokeStyle = 'rgba(58,42,30,.5)'; c.lineWidth = 2; for (let y = 150; y < 420; y += 26) { c.beginPath(); c.moveTo(40, y); c.lineTo(w - 40 - (y % 3) * 20, y); c.stroke(); }
    c.font = 'italic 500 26px Fraunces'; c.fillText('24 firmas', w / 2, 470);
  });
  const paper = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.8), std('#ffffff', { map: doc, roughness: 0.8 })); paper.rotation.set(-Math.PI / 2, 0, 0.25); paper.position.y = 1.215; g.add(paper);
  const quill = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.7, 6), std('#f5f2ea')); quill.position.set(0.3, 1.32, 0.15); quill.rotation.set(0.3, 0, 1.2); g.add(quill);
  return g;
}

// ---- Wall Street en 1792: casas de ladrillo de estilo federal, calle empedrada, faroles y carretas ----
const brickTex = (seed = 3, base = '#9b4a35') => canvasTex(512, 512, (c, w, h) => {
  const r = prng(seed); c.fillStyle = '#d8ccbb'; c.fillRect(0, 0, w, h);
  const bh = 22, bw = 64;
  for (let y = 0, row = 0; y < h; y += bh, row++) for (let x = -(row % 2) * bw / 2; x < w; x += bw) {
    const k = 0.85 + r() * 0.3; const col = new THREE.Color(base).multiplyScalar(k);
    c.fillStyle = '#' + col.getHexString(); c.fillRect(x + 2, y + 2, bw - 4, bh - 4);
  }
}, { repeat: true });
const cobbleTex = () => canvasTex(512, 512, (c, w, h) => {
  const r = prng(41); c.fillStyle = '#6f6458'; c.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += 26) for (let x = (y / 26) % 2 * 16; x < w; x += 32) {
    const g = 120 + r() * 50; c.fillStyle = `rgb(${g + 18},${g + 10},${g - 6})`;
    c.beginPath(); c.ellipse(x + 15, y + 12, 13 + r() * 3, 10 + r() * 2, r() * 0.4, 0, 7); c.fill();
    c.fillStyle = 'rgba(255,255,255,.12)'; c.beginPath(); c.ellipse(x + 11, y + 8, 6, 3, 0, 0, 7); c.fill();
  }
}, { repeat: true });
// materiales compartidos (las casas se fusionan por material: pocas llamadas de dibujo en el iPad)
let HM = null;
const houseMats = () => HM || (HM = {
  brick: ['#9b4a35', '#a8583e', '#8a3f30', '#b0644a'].map((c, i) => std('#ffffff', { map: brickTex(10 + i, c), roughness: 0.92 })),
  white: std('#f4f1ea', { roughness: 0.6 }), glass: std('#22303c', { roughness: 0.2, metalness: 0.3, emissive: '#ffcf7a', emissiveIntensity: 0 }),
  door: std('#2f4a3a', { roughness: 0.6 }), step: std('#bdb6aa'), slate: std('#3d4048', { roughness: 0.8 }),
});
const uvScale = (geo, su, sv) => { const uv = geo.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * su, uv.getY(i) * sv); return geo; };
function mergeByMaterial(root) {
  root.updateMatrixWorld(true);
  const inv = new THREE.Matrix4().copy(root.matrixWorld).invert(), buckets = new Map();
  root.traverse((m) => {
    if (!m.isMesh) return;
    const g = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone();
    for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(k)) g.deleteAttribute(k);
    if (!g.attributes.uv) g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
    if (!g.attributes.normal) g.computeVertexNormals();
    g.clearGroups(); g.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv, m.matrixWorld));
    if (!buckets.has(m.material.uuid)) buckets.set(m.material.uuid, { mat: m.material, geos: [] });
    buckets.get(m.material.uuid).geos.push(g);
  });
  const out = new THREE.Group();
  for (const { mat, geos } of buckets.values()) out.add(new THREE.Mesh(mergeGeometries(geos, false), mat));
  return out;
}
function federalHouse(w, floors, seed, o = {}) {
  const g = new THREE.Group(), fh = 1.55, h = floors * fh + 0.5, d = 4, MT = houseMats();
  const brickM = MT.brick[seed % 4];
  const body = new THREE.Mesh(uvScale(new THREE.BoxGeometry(w, h, d), w / 3, h / 3), brickM); body.position.y = h / 2; g.add(body);
  const white = MT.white, glass = MT.glass;
  const bays = Math.max(2, Math.round(w / 1.25));
  for (let f = 0; f < floors; f++) for (let b = 0; b < bays; b++) {
    const x = -w / 2 + (b + 0.5) * (w / bays), y = 0.55 + f * fh + 0.75;
    if (f === 0 && b === (o.door ?? 0)) {
      const dr = new THREE.Mesh(new THREE.BoxGeometry(0.8, 1.45, 0.06), MT.door); dr.position.set(x, 0.78, d / 2 + 0.03); g.add(dr);
      const fan = new THREE.Mesh(new THREE.CircleGeometry(0.42, 16, 0, Math.PI), glass); fan.position.set(x, 1.52, d / 2 + 0.035); g.add(fan);
      const arch = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.06, 6, 16, Math.PI), white); arch.position.set(x, 1.52, d / 2 + 0.05); g.add(arch);
      [0, 1].forEach((k) => { const st = new THREE.Mesh(new THREE.BoxGeometry(1.3 - k * 0.25, 0.16, 0.5 - k * 0.2), MT.step); st.position.set(x, 0.08 + k * 0.16, d / 2 + 0.28 - k * 0.1); g.add(st); });
      continue;
    }
    const fr = new THREE.Mesh(new THREE.BoxGeometry(0.78, 1.08, 0.06), white); fr.position.set(x, y, d / 2 + 0.03); g.add(fr);
    const gl = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.92), glass); gl.position.set(x, y, d / 2 + 0.065); g.add(gl);
    const mu = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.035, 0.02), white); mu.position.set(x, y, d / 2 + 0.075); g.add(mu);
    const mv = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.92, 0.02), white); mv.position.set(x, y, d / 2 + 0.075); g.add(mv);
    const li = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.12, 0.12), white); li.position.set(x, y + 0.62, d / 2 + 0.05); g.add(li);
    const sl = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.07, 0.16), white); sl.position.set(x, y - 0.58, d / 2 + 0.07); g.add(sl);
  }
  const corn = new THREE.Mesh(new THREE.BoxGeometry(w + 0.2, 0.22, d + 0.2), white); corn.position.y = h; g.add(corn);
  // techo a dos aguas de pizarra, buhardillas y chimeneas
  const rs = new THREE.Shape(); rs.moveTo(-d / 2 - 0.15, 0); rs.lineTo(d / 2 + 0.15, 0); rs.lineTo(0, 1.6); rs.closePath();
  const roof = new THREE.Mesh(new THREE.ExtrudeGeometry(rs, { depth: w + 0.1, bevelEnabled: false }), MT.slate);
  roof.rotation.y = Math.PI / 2; roof.position.set(-w / 2 - 0.05, h + 0.1, 0); g.add(roof);
  for (let k = 0; k < Math.max(1, Math.floor(bays / 2)); k++) {
    const x = -w / 2 + ((k + 0.5) * w) / Math.max(1, Math.floor(bays / 2));
    const dm = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.75, 0.8), white); dm.position.set(x, h + 0.75, d / 4 + 0.15); g.add(dm);
    const dg = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.5), glass); dg.position.set(x, h + 0.75, d / 4 + 0.56); g.add(dg);
    const dsh = new THREE.Shape(); dsh.moveTo(-0.5, 0); dsh.lineTo(0.5, 0); dsh.lineTo(0, 0.45); dsh.closePath();
    const dr = new THREE.Mesh(new THREE.ExtrudeGeometry(dsh, { depth: 0.95, bevelEnabled: false }), MT.slate); dr.position.set(x, h + 1.12, d / 4 - 0.33); g.add(dr);
  }
  [-1, 1].forEach((sd) => { const ch = new THREE.Mesh(uvScale(new THREE.BoxGeometry(0.55, 1.5, 0.8), 0.2, 0.5), brickM); ch.position.set(sd * (w / 2 - 0.35), h + 1.3, -0.2); g.add(ch); });
  return g;
}
const LAMP_GLOW = std('#ffd58a', { emissive: '#ffbf5a', emissiveIntensity: 0.9, roughness: 0.3 });
function lantern() {
  const g = new THREE.Group(), iron = std('#1f2226', { roughness: 0.5, metalness: 0.4 });
  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.11, 3.2, 10), iron); post.position.y = 1.6; g.add(post);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.24, 0.3, 10), iron); base.position.y = 0.15; g.add(base);
  const glow = LAMP_GLOW;
  const box = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.18, 0.55, 4, 1), glow); box.rotation.y = Math.PI / 4; box.position.y = 3.5; g.add(box);
  const cap = new THREE.Mesh(new THREE.ConeGeometry(0.34, 0.3, 4), iron); cap.rotation.y = Math.PI / 4; cap.position.y = 3.93; g.add(cap);
  const fin = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 6), iron); fin.position.y = 4.12; g.add(fin);
  g.userData.glow = glow;
  return g;
}
function keg(r = 0.32) {
  const g = new THREE.Group();
  const pts = [[r * 0.85, 0], [r, r * 0.6], [r * 1.05, r * 1.1], [r, r * 1.6], [r * 0.85, r * 2.2]].map(([x, y]) => new THREE.Vector2(x, y));
  g.add(new THREE.Mesh(new THREE.LatheGeometry(pts, 18), std('#8a5a33', { roughness: 0.75 })));
  [r * 0.35, r * 1.85].forEach((y) => { const t = new THREE.Mesh(new THREE.TorusGeometry(r * 0.95, r * 0.06, 6, 24), std('#3a3a3a', { metalness: 0.6, roughness: 0.4 })); t.rotation.x = Math.PI / 2; t.position.y = y; g.add(t); });
  return g;
}
function cart() {
  const g = new THREE.Group(), wood = std('#6b4226', { roughness: 0.8 }), dark = std('#3b2416', { roughness: 0.8 });
  const bed = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.16, 1.4), wood); bed.position.y = 1.0; g.add(bed);
  [-0.68, 0.68].forEach((z) => { const sd = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.38, 0.08), wood); sd.position.set(0, 1.25, z); g.add(sd); });
  [-0.78, 0.78].forEach((z) => {
    const wh = new THREE.Group(); wh.position.set(-0.2, 0.62, z); g.add(wh);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.58, 0.06, 8, 28), dark); wh.add(rim);
    for (let k = 0; k < 6; k++) { const sp = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.1, 0.05), dark); sp.rotation.z = (k * Math.PI) / 6; wh.add(sp); }
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.2, 10), dark); hub.rotation.x = Math.PI / 2; wh.add(hub);
  });
  [-0.45, 0.45].forEach((z) => { const sh = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 2.4, 6), wood); sh.rotation.z = Math.PI / 2 - 0.12; sh.position.set(2.3, 0.86, z); g.add(sh); });
  [[-0.7, -0.25], [-0.05, 0.3], [0.6, -0.2]].forEach(([x, z]) => { const k = keg(0.3); k.position.set(x, 1.08, z); g.add(k); });
  const crate = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.5, 0.6), std('#a8773f', { roughness: 0.85 })); crate.position.set(0.85, 1.33, 0.32); g.add(crate);
  return g;
}

export function makeTree() {
  const set = makeSet('tree', { fov: 32, shadow: 16, key: 2.6, keyPos: [-9, 14, 8], hemi: 1.0, sky: '#fff4e0', ground: '#5d5040', S: { az: 14, el: 9, dist: 21, ty: 4.2, tx: 1.2, drift: 1 }, dragK: 0.5 });
  const S = set.S; Object.assign(S, { brokers: 0, mood: 0, chairs: 0, sit: 0, doc: 0 });
  const sc = set.scene; sc.fog = new THREE.Fog('#f5f3ef', 34, 80);
  const groundT = canvasTex(1024, 1024, (c, w, h) => { c.fillStyle = '#b9a98c'; c.fillRect(0, 0, w, h); const r = prng(8); for (let i = 0; i < 900; i++) { c.fillStyle = `rgba(${90 + r() * 40},${80 + r() * 30},${60},${0.15 + r() * 0.2})`; c.fillRect(r() * w, r() * h, 3 + r() * 10, 2 + r() * 6); } }, { repeat: true });
  groundT.repeat.set(6, 6);
  const ground = new THREE.Mesh(new THREE.CircleGeometry(45, 64), std('#ffffff', { map: groundT, roughness: 1, envMapIntensity: 0.1 })); ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; sc.add(ground);
  const tree = sycamore(); tree.position.set(-2.2, 0, -2); sc.add(tree);
  const bar = barrel(); bar.position.set(1.4, 0, 2.2); bar.scale.setScalar(1.1); sc.add(bar);
  // letrero
  const sign = canvasTex(512, 160, (c, w, h) => { c.fillStyle = '#1d2a33'; roundRectPath(c, 0, 0, w, h, 20); c.fill(); c.fillStyle = '#f4ead4'; c.font = '600 60px Fraunces'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('68 Wall St.', w / 2, h / 2 + 4); });
  const post = new THREE.Group(); post.position.set(6.2, 0, 1); sc.add(post);
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 3.2, 10), std('#2b2b2b')); pole.position.y = 1.6; post.add(pole);
  const sg = new THREE.Mesh(new THREE.PlaneGeometry(2, 0.62), std('#ffffff', { map: sign })); sg.position.set(0, 2.8, 0.1); sg.rotation.y = -0.3; post.add(sg);
  // Wall Street en 1792: calle empedrada, banqueta, casas federales de ladrillo, faroles y carretas
  const ct = cobbleTex(); ct.repeat.set(16, 1.6);
  const street = new THREE.Mesh(new THREE.PlaneGeometry(72, 6.2), std('#ffffff', { map: ct, roughness: 0.95, envMapIntensity: 0.15 })); street.rotation.x = -Math.PI / 2; street.position.set(0, 0.02, -7.6); street.receiveShadow = true; sc.add(street);
  const walkT = brickTex(17, '#8a5a48'); walkT.repeat.set(20, 0.5);
  const walk = new THREE.Mesh(new THREE.PlaneGeometry(72, 1.3), std('#ffffff', { map: walkT, roughness: 0.95 })); walk.rotation.x = -Math.PI / 2; walk.position.set(0, 0.03, -11.15); walk.receiveShadow = true; sc.add(walk);
  const curb = new THREE.Mesh(new THREE.BoxGeometry(72, 0.12, 0.18), std('#a9a197')); curb.position.set(0, 0.06, -4.45); sc.add(curb);
  const r = prng(5), props = new THREE.Group();
  let hx = -27;
  for (let i = 0; i < 11; i++) {
    const w = 4.2 + r() * 1.6, fl = 2 + (r() < 0.55 ? 1 : 0) + (i === 6 ? 1 : 0);
    const hs = federalHouse(w, fl, i, { door: i % 3 === 1 ? 1 : 0 }); hs.position.set(hx + w / 2, 0, -13.85); props.add(hs);
    hx += w + 0.05;
  }
  [-13.5, -5.5, 6.4, 14.5].forEach((x) => { const L = lantern(); L.position.set(x, 0, -4.15); props.add(L); });
  [[-9.4, -7.1, 0.12], [12.6, -8.3, Math.PI - 0.2]].forEach(([x, z, ry]) => { const c = cart(); c.position.set(x, 0, z); c.rotation.y = ry; props.add(c); });
  sc.add(mergeByMaterial(props));
  // papeles del pánico: bonos y pagarés que vuelan por la calle
  const NP = 46, papers = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.42, 0.56), std('#f4ead4', { side: THREE.DoubleSide, roughness: 0.8 }), NP); papers.frustumCulled = false; sc.add(papers);
  const pr = prng(31), pSeed = []; for (let i = 0; i < NP; i++) pSeed.push([pr() * 34 - 17, pr() * 10 - 9, pr() * 6.28, 0.6 + pr() * 1.2, pr()]);
  // corredores y sillas
  const chairGeo = new THREE.BoxGeometry(0.9, 0.12, 0.9), backGeo = new THREE.BoxGeometry(0.9, 1.1, 0.1), legGeo = new THREE.BoxGeometry(0.08, 0.7, 0.08);
  const wood = std('#5a3420', { roughness: 0.7 });
  const brokers = [], chairs = [];
  for (let i = 0; i < 24; i++) {
    const row = i < 12 ? 0 : 1, k = row ? i - 12 : i;
    const a = lerp(-1.25, 1.25, k / 11), R = row ? 9.2 : 7.2;
    const x = 1 + Math.sin(a) * R, z = 2.2 + Math.cos(a) * R * 0.75 - 1.5;
    const P = miniValu({ hat: i % 5 === 0 ? 'top' : 'tricorn', hatColor: '#1a1a20', outfit: 'colonial', capeColor: ['#23324a', '#5b3a24', '#2f4a3a', '#5a1f2a', '#1d1d22', '#6b5a3a'][i % 6], shadows: true });
    P.root.scale.setScalar(0.4); P.root.position.set(x, 0, z); P.home = new THREE.Vector3(x, 0, z); P.face = Math.atan2(1.4 - x, 2.2 - z);
    sc.add(P.root); brokers.push(P);
    const ch = new THREE.Group(); ch.position.set(x, 0, z); ch.rotation.y = P.face;
    const seat = new THREE.Mesh(chairGeo, wood); seat.position.y = 0.7; ch.add(seat);
    const bk = new THREE.Mesh(backGeo, wood); bk.position.set(0, 1.25, -0.42); ch.add(bk);
    [[-0.38, -0.38], [0.38, -0.38], [-0.38, 0.38], [0.38, 0.38]].forEach(([lx, lz]) => { const l = new THREE.Mesh(legGeo, wood); l.position.set(lx, 0.35, lz); ch.add(l); });
    ch.visible = false; sc.add(ch); chairs.push(ch);
  }
  sc.traverse((m) => { if (m.isMesh && m !== ground) { m.castShadow = true; m.receiveShadow = true; } });
  addLabel(set, 'Sicomoro (buttonwood)', () => new THREE.Vector3(-2.2, 9.6, -2), 'l_tree', 'light');
  addLabel(set, 'El acuerdo: 24 firmas', () => bar.localToWorld(new THREE.Vector3(0, 1.6, 0)), 'l_doc', 'light');
  addLabel(set, '<span class="num" id="broker-n">0</span> corredores', () => new THREE.Vector3(1, 3.4, 7.5), 'l_brokers', 'light');

  const keyC = new THREE.Color('#fff1dc'), crisisC = new THREE.Color('#ff7a52'), tmpC = new THREE.Color();
  const lv = tree.userData.leaves, lb = tree.userData.base, mm = new THREE.Matrix4(), qq = new THREE.Quaternion(), ss = new THREE.Vector3(), pp = new THREE.Vector3();
  set.update = (time) => {
    set.key.color.copy(tmpC.copy(keyC).lerp(crisisC, S.mood)); set.key.intensity = 2.6 - S.mood * 1.1; set.hemi.intensity = 1.0 - S.mood * 0.45;
    LAMP_GLOW.emissiveIntensity = 0.7 + S.mood * (0.5 + 0.5 * Math.sin(time * 13));
    houseMats().glass.emissiveIntensity = S.mood * (0.25 + 0.2 * Math.sin(time * 3));
    papers.visible = S.mood > 0.02;
    if (papers.visible) {
      for (let i = 0; i < NP; i++) {
        const [x0, z0, ph, sp, hgt] = pSeed[i], k = (time * 0.18 * sp + hgt) % 1;
        pp.set(x0 + k * 14 - 7 + Math.sin(time * 1.7 + ph) * 0.8, 0.25 + Math.abs(Math.sin(k * Math.PI)) * (1.5 + hgt * 3.5), z0 + Math.cos(time * 1.3 + ph) * 0.8);
        qq.setFromEuler(new THREE.Euler(time * 2.3 * sp + ph, time * 1.7 + ph, time * 0.9));
        ss.setScalar(S.mood); mm.compose(pp, qq, ss); papers.setMatrixAt(i, mm);
      }
      papers.instanceMatrix.needsUpdate = true;
    }
    // viento en las hojas
    for (let i = 0; i < lb.length; i++) { const b = lb[i]; pp.copy(b.p); pp.x += Math.sin(time * 1.2 + i) * 0.05; ss.setScalar(b.s); ss.y *= 0.8; mm.compose(pp, qq.setFromAxisAngle(pp.clone().normalize(), i), ss); lv.setMatrixAt(i, mm); }
    lv.instanceMatrix.needsUpdate = true;
    const nb = Math.round(S.brokers * 24);
    const lbl = document.getElementById('broker-n'); if (lbl && lbl.textContent !== String(nb)) lbl.textContent = nb;
    brokers.forEach((P, i) => {
      const v = clamp(S.brokers * 24 - i);
      P.root.visible = v > 0.01;
      const sit = S.sit;
      P.root.position.set(P.home.x, (1 - v) * 1.2 + sit * 0.78 + Math.sin(time * 2 + i) * 0.015 * (1 - sit), P.home.z);
      P.root.scale.setScalar(0.4 * Math.max(0.001, v));
      P.root.rotation.y = P.face + Math.sin(time * 0.7 + i) * 0.12 * (1 - sit);
      P.armR.rotation.z = 0.2 + (sit > 0.5 && i % 3 === 0 ? Math.max(0, Math.sin(time * 3 + i)) * 2.2 : 0);
    });
    chairs.forEach((ch, i) => { const v = clamp(S.chairs * 24 - i); ch.visible = v > 0.01; ch.scale.setScalar(Math.max(0.001, v)); });
  };
  set.parts = { tree, bar };
  return set;
}
