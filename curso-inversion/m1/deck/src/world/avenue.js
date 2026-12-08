// Set «avenue»: de la calle de Plateros (1894) al Centro Bursátil de Paseo de la Reforma (1990-2008). La cámara recorre la avenida.
import { THREE, makeSet, canvasTex, roundRectPath, std, phys, prng, clamp, smooth, addLabel, lerp, D2R } from './kit.js';

export const MILES = [0.05, 0.27, 0.49, 0.71, 0.9];

export function makeAvenue() {
  const set = makeSet('avenue', { fov: 40, shadow: 40, key: 2.4, keyPos: [-20, 30, 10], hemi: 1.05, sky: '#fff6ea', ground: '#6a6a66', S: { el: 12, dist: 12, drift: 0.4 }, dragK: 0.4 });
  const S = set.S; Object.assign(S, { s: 0.01, modern: 0, dome: 0 });
  const sc = set.scene; const fog = new THREE.Fog('#efe2cf', 25, 95); sc.fog = fog;
  const curve = new THREE.CatmullRomCurve3([[0, 0, 60], [5, 0, 40], [-4, 0, 20], [4, 0, 0], [-3, 0, -20], [3, 0, -40], [0, 0, -62]].map((p) => new THREE.Vector3(...p)));
  set.curve = curve;
  // calzada
  const roadT = canvasTex(256, 4096, (c, w, h) => {
    const r = prng(4);
    for (let y = 0; y < h; y += 16) {
      const s = 1 - y / h; // 0 cerca de la parte de abajo del canvas = inicio
      if (s < 0.34) { for (let x = 0; x < w; x += 22) { const l = 140 + r() * 40; c.fillStyle = `rgb(${l},${l - 12},${l - 26})`; roundRectPath(c, x + 1 + ((y / 16) % 2) * 10, y + 1, 19, 13, 5); c.fill(); } }
      else { const l = 70 + (s < 0.42 ? (0.42 - s) * 600 : 0); c.fillStyle = `rgb(${l},${l},${l + 4})`; c.fillRect(0, y, w, 16); if (s > 0.42 && (y / 16) % 6 < 3) { c.fillStyle = '#e9e3d2'; c.fillRect(w / 2 - 4, y, 8, 16); } }
    }
    c.fillStyle = 'rgba(230,220,200,.9)'; c.fillRect(0, 0, 10, h); c.fillRect(w - 10, 0, 10, h);
  });
  const N = 300, W = 3.6, pos = [], uv = [], idx = [];
  for (let i = 0; i <= N; i++) {
    const s = i / N, p = curve.getPointAt(s), t = curve.getTangentAt(s), n = new THREE.Vector3(-t.z, 0, t.x).normalize();
    pos.push(p.x + n.x * W, 0.02, p.z + n.z * W, p.x - n.x * W, 0.02, p.z - n.z * W); uv.push(0, s, 1, s);
    if (i < N) { const a = i * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
  }
  const rg = new THREE.BufferGeometry(); rg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); rg.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); rg.setIndex(idx); rg.computeVertexNormals();
  const road = new THREE.Mesh(rg, std('#ffffff', { map: roadT, roughness: 0.9, envMapIntensity: 0.1, side: THREE.DoubleSide })); road.receiveShadow = true; sc.add(road);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(220, 220), std('#cdbfa6', { roughness: 1, envMapIntensity: 0.1 })); ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; sc.add(ground);

  // edificios
  const winOld = canvasTex(256, 256, (c, w, h) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h); c.fillStyle = 'rgba(40,30,25,.55)'; for (let y = 0; y < 3; y++) for (let x = 0; x < 3; x++) { roundRectPath(c, 22 + x * 80, 28 + y * 78, 50, 52, 10); c.fill(); } c.fillStyle = 'rgba(255,255,255,.6)'; c.fillRect(0, 0, w, 14); });
  const winNew = canvasTex(256, 512, (c, w, h) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h); for (let y = 0; y < 24; y++) for (let x = 0; x < 6; x++) { c.fillStyle = `rgba(20,60,100,${0.45 + ((x * 7 + y * 3) % 5) * 0.08})`; c.fillRect(10 + x * 41, 8 + y * 21, 34, 15); } });
  const old = [], mid = [], tall = [], r = prng(1894);
  for (let side = -1; side <= 1; side += 2) for (let i = 0; i < 44; i++) {
    const s = 0.01 + (i / 44) * 0.95 + r() * 0.01; if (s > 0.92 && side > 0) continue;
    const p = curve.getPointAt(s), t = curve.getTangentAt(s), n = new THREE.Vector3(-t.z, 0, t.x).normalize();
    const off = 6 + r() * 1.5, w = 3.2 + r() * 1.6, d = 3.5 + r() * 2;
    const ang = Math.atan2(t.x, t.z);
    let h, col, list;
    if (s < 0.33) { h = 3.2 + r() * 2.5; col = ['#c98e5e', '#d9b98a', '#b8684c', '#e2cfa8', '#a8794e'][Math.floor(r() * 5)]; list = old; }
    else if (s < 0.62) { h = 7 + r() * 7; col = ['#d8d2c4', '#b9b4a8', '#c7b79a', '#9fa7ad'][Math.floor(r() * 4)]; list = mid; }
    else { h = 14 + r() * 22; col = ['#8fb4cf', '#6f97b8', '#a9c6d9', '#5d7f9c'][Math.floor(r() * 4)]; list = tall; }
    list.push({ x: p.x + n.x * off * side, z: p.z + n.z * off * side, w, d, h, ang, col, s });
  }
  const inst = (list, map) => {
    const m = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), std('#ffffff', { map, roughness: 0.6, envMapIntensity: 0.5 }), list.length);
    const M4 = new THREE.Matrix4(), q = new THREE.Quaternion(), c = new THREE.Color();
    list.forEach((b, i) => { M4.compose(new THREE.Vector3(b.x, b.h / 2, b.z), q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), b.ang), new THREE.Vector3(b.w, b.h, b.d)); m.setMatrixAt(i, M4); m.setColorAt(i, c.set(b.col)); });
    m.castShadow = m.receiveShadow = true; m.frustumCulled = false; sc.add(m); return m;
  };
  inst(old, winOld); inst(mid, winOld); inst(tall, winNew);

  // hitos
  const plaque = std('#3b2f28', { roughness: 0.6 });
  MILES.forEach((s, i) => {
    const p = curve.getPointAt(s), t = curve.getTangentAt(s), n = new THREE.Vector3(-t.z, 0, t.x).normalize();
    const g = new THREE.Group(); g.position.set(p.x + n.x * 4.3, 0, p.z + n.z * 4.3);
    const ped = new THREE.Mesh(new THREE.BoxGeometry(0.9, 2.4, 0.9), std(i < 2 ? '#d6c6a8' : '#e9eef2', { roughness: 0.7 })); ped.position.y = 1.2; g.add(ped);
    const cap = new THREE.Mesh(new THREE.ConeGeometry(0.62, 0.6, 4), std('#D9A441', { metalness: 0.8, roughness: 0.35 })); cap.rotation.y = Math.PI / 4; cap.position.y = 2.7; g.add(cap);
    const pl = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.5, 0.06), plaque); pl.position.set(0, 1.6, 0.47); g.add(pl);
    g.rotation.y = Math.atan2(t.x, t.z) + Math.PI;
    sc.add(g); set['mile' + i] = g;
  });
  // Centro Bursátil: torre + domo de cristal
  const end = curve.getPointAt(0.985), te = curve.getTangentAt(0.97), ne = new THREE.Vector3(-te.z, 0, te.x).normalize();
  const bmv = new THREE.Group(); bmv.position.set(end.x + ne.x * 9, 0, end.z + ne.z * 9 - 4); sc.add(bmv);
  const tower = new THREE.Mesh(new THREE.BoxGeometry(5, 30, 5), phys('#7aa6c6', { map: winNew, roughness: 0.15, metalness: 0.4, clearcoat: 1, envMapIntensity: 1 })); tower.position.y = 15; bmv.add(tower);
  const slope = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 3.6, 4, 4, 1), phys('#9cc0d8', { metalness: 0.5, roughness: 0.2 })); slope.rotation.y = Math.PI / 4; slope.position.y = 32; bmv.add(slope);
  const dome = new THREE.Group(); dome.position.set(-8, 0, 4); bmv.add(dome);
  dome.add(new THREE.Mesh(new THREE.SphereGeometry(5, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshPhysicalMaterial({ color: '#bfe3f7', transparent: true, opacity: 0.32, roughness: 0.05, metalness: 0.2, clearcoat: 1, depthWrite: false })));
  dome.add(new THREE.LineSegments(new THREE.WireframeGeometry(new THREE.SphereGeometry(5.02, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2)), new THREE.LineBasicMaterial({ color: '#4c7590', transparent: true, opacity: 0.6 })));
  const ring = new THREE.Mesh(new THREE.CylinderGeometry(5.3, 5.5, 0.8, 48), std('#e9eef2')); ring.position.y = 0.4; dome.add(ring);
  bmv.traverse((m) => { if (m.isMesh) m.castShadow = true; });

  const labels = ['1894 · Plateros No. 9', '1933 · Ley Reglamentaria', '1975 · Nace la BMV', '1990 · Reforma 255', '2005-2008 · Siefores e IPO'];
  labels.forEach((txt, i) => addLabel(set, txt, () => set['mile' + i].localToWorld(new THREE.Vector3(0, 3.4, 0)), 'l_m' + i, 'light'));
  addLabel(set, 'Centro Bursátil · BMV', () => bmv.localToWorld(new THREE.Vector3(-8, 6.5, 4)), 'l_bmv', 'light');

  const warm = new THREE.Color('#efe2cf'), cool = new THREE.Color('#dcebf4'), tmp = new THREE.Color();
  const T = new THREE.Vector3(), C = new THREE.Vector3();
  set.update = () => {
    const s = clamp(S.s, 0, 0.93);
    T.copy(curve.getPointAt(Math.min(1, s + 0.075))); T.y = 2.6;
    C.copy(curve.getPointAt(Math.max(0, s - 0.015))); C.y = 4.6;
    const t = curve.getTangentAt(s); const n = new THREE.Vector3(-t.z, 0, t.x).normalize(); C.addScaledVector(n, 1.8);
    const d = C.clone().sub(T);
    S.tx = T.x; S.ty = T.y; S.tz = T.z; S.dist = d.length(); S.az = Math.atan2(d.x, d.z) / D2R; S.el = Math.asin(d.y / S.dist) / D2R;
    fog.color.copy(tmp.copy(warm).lerp(cool, S.modern));
  };
  return set;
}
