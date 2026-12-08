// Set «pyramid»: la pirámide de la estafa, capa por capa, con el anzuelo arriba; al final se derrumba.
import { THREE, makeSet, std, phys, clamp, smooth, back, addLabel, prng } from './kit.js';

function frustum(r0, r1, h, color) {
  const geo = new THREE.CylinderGeometry(r1, r0, h, 4, 1); geo.rotateY(Math.PI / 4);
  const m = new THREE.Mesh(geo, phys(color, { roughness: 0.5, clearcoat: 0.25, envMapIntensity: 0.35, flatShading: true }));
  m.castShadow = m.receiveShadow = true; return m;
}
function cherries() {
  const g = new THREE.Group(), red = phys('#C21D3B', { roughness: 0.25, clearcoat: 1 }), stem = std('#3d6b2a');
  [[-0.28, 0], [0.28, 0.05]].forEach(([x, z]) => { const c = new THREE.Mesh(new THREE.SphereGeometry(0.36, 28, 20), red); c.position.set(x, 0.36, z); g.add(c); });
  const curve = new THREE.QuadraticBezierCurve3(new THREE.Vector3(-0.25, 0.68, 0), new THREE.Vector3(0.05, 1.5, 0), new THREE.Vector3(0.28, 0.72, 0.05));
  g.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 16, 0.03, 6), stem));
  const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.2, 12, 8), std('#5a9a3a')); leaf.scale.set(1.4, 0.25, 0.7); leaf.position.set(0.2, 1.3, 0); g.add(leaf);
  return g;
}

export function makePyramid() {
  const set = makeSet('pyramid', { fov: 30, shadow: 10, key: 1.5, keyPos: [-6, 10, 8], hemi: 0.35, sky: '#ffc2d4', ground: '#1a0a10', rim: 1.1, rimColor: '#ff6a95', S: { az: 18, el: 14, dist: 15, ty: 2.6, tx: 0, shift: 0, drift: 1 }, dragK: 0.6 });
  const S = set.S; Object.assign(S, { l1: 0, l2: 0, l3: 0, l4: 0, fall: 0 });
  const sc = set.scene;
  const floor = new THREE.Mesh(new THREE.CircleGeometry(30, 64), new THREE.ShadowMaterial({ opacity: 0.4 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; sc.add(floor);
  const L1 = frustum(4.2, 3.1, 1.5, '#5E0B1E'), L2 = frustum(3.0, 1.95, 1.5, '#8C1B3A'), L3 = frustum(1.85, 0.8, 1.5, '#B0185A'), cap = cherries();
  const layers = [L1, L2, L3]; layers.forEach((l, i) => { l.userData.y = 0.75 + i * 1.5; sc.add(l); });
  cap.userData.y = 4.5; sc.add(cap);
  // pedacitos que salen volando al derrumbarse
  const r = prng(21); const bits = [];
  for (let i = 0; i < 26; i++) { const b = new THREE.Mesh(new THREE.TetrahedronGeometry(0.15 + r() * 0.25), phys(['#5E0B1E', '#8C1B3A', '#B0185A'][i % 3], { flatShading: true })); b.userData.v = [r() * 2 - 1, r() * 0.8 + 0.4, r() * 2 - 1, r() * 6]; b.visible = false; sc.add(b); bits.push(b); }
  const front = (y) => () => new THREE.Vector3(0, y, 0);
  addLabel(set, 'Falta de transparencia', () => L1.localToWorld(new THREE.Vector3(0, 0, 2.4)), 'l_l1', 'flat');
  addLabel(set, 'Ganancias muy altas', () => L2.localToWorld(new THREE.Vector3(0, 0, 1.8)), 'l_l2', 'flat');
  addLabel(set, 'No están regulados', () => L3.localToWorld(new THREE.Vector3(0, 0, 1.1)), 'l_l3', 'flat');
  addLabel(set, 'El anzuelo', () => cap.localToWorld(new THREE.Vector3(0, 1.6, 0)), 'l_l4');

  const fallP = [[-1.6, -0.3, 0.9], [1.4, 0.4, -1.1], [0.6, 0.2, 1.6]];
  set.update = (time) => {
    const f = S.fall;
    [S.l1, S.l2, S.l3].forEach((v, i) => {
      const L = layers[i]; L.visible = v > 0.001;
      const drop = (1 - smooth(0, 1, v)) * 5;
      const k = smooth(0.1 + (2 - i) * 0.12, 0.55 + (2 - i) * 0.12, f);
      const bounce = Math.abs(Math.sin(k * Math.PI * 2.5)) * (1 - k) * 0.8;
      const [rz, rx, dx] = fallP[i];
      L.position.set(dx * k * 1.6, L.userData.y + drop - k * (L.userData.y - 0.75 + (i ? 0.2 : 0)) + bounce, -i * k * 0.3);
      L.rotation.set(rx * k, 0, rz * k * 0.5);
      L.scale.setScalar(Math.max(0.001, 0.92 + 0.08 * smooth(0, 1, v)));
    });
    cap.visible = S.l4 > 0.001;
    const kc = smooth(0, 0.35, f);
    cap.position.set(kc * 3.2, cap.userData.y + (1 - smooth(0, 1, S.l4)) * 4 - kc * 4.2 + Math.abs(Math.sin(kc * Math.PI * 3)) * (1 - kc) * 1.2 + (f < 0.01 ? Math.sin(time * 2) * 0.08 : 0), kc * 1.5);
    cap.rotation.set(0, time * 0.6 * (1 - kc), -kc * 2.2);
    bits.forEach((b) => { const [vx, vy, vz, sp] = b.userData.v; const k = smooth(0.15, 0.9, f); b.visible = f > 0.12 && f < 0.999; b.position.set(vx * k * 6, 2 + vy * Math.sin(k * Math.PI) * 4 - k * 1.8, vz * k * 6); b.rotation.set(k * sp, k * sp * 0.7, 0); });
  };
  return set;
}
