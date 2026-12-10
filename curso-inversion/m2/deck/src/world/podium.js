// Set «podium»: los tres perfiles de inversionista. Tres podios con tres VALU: escudo verde (conservador),
// moneda de oro (moderado) y flecha roja (agresivo); detrás, su plazo y un medidor de riesgo.
import { THREE, makeSet, canvasTex, roundRectPath, roundedBox, std, phys, clamp, back, addLabel } from './kit.js';
import { miniValu, heldShield, heldCoin, heldArrow } from './valuModel.js';

const PROF = [
  { name: 'Conservador', col: '#2EAE6A', plazo: '−1 año', risk: 0.17, item: heldShield },
  { name: 'Moderado', col: '#D9A441', plazo: '1 a 3 años', risk: 0.5, item: heldCoin },
  { name: 'Agresivo', col: '#D2463F', plazo: '+10 años', risk: 0.85, item: heldArrow },
];
export const PODIUM_X = [-5.2, 0, 5.2];

function gauge(k) {
  const g = new THREE.Group();
  const cols = ['#2EAE6A', '#D9A441', '#D2463F'];
  cols.forEach((c, i) => { const r = new THREE.Mesh(new THREE.RingGeometry(0.62, 0.95, 32, 1, Math.PI - (i + 1) * (Math.PI / 3), Math.PI / 3), new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide })); g.add(r); });
  const back = new THREE.Mesh(new THREE.CircleGeometry(1.05, 40, 0, Math.PI), new THREE.MeshBasicMaterial({ color: '#ffffff' })); back.position.z = -0.01; g.add(back);
  const needle = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.9, 0.02), new THREE.MeshBasicMaterial({ color: '#0B2236' })); needle.geometry.translate(0, 0.45, 0); needle.position.z = 0.02; g.add(needle);
  const hub = new THREE.Mesh(new THREE.CircleGeometry(0.1, 20), new THREE.MeshBasicMaterial({ color: '#0B2236' })); hub.position.z = 0.03; g.add(hub);
  g.userData = { needle, k };
  return g;
}

export function makePodium() {
  const set = makeSet('podium', { fov: 30, shadow: 12, key: 2.4, keyPos: [4, 12, 9], hemi: 1.05, sky: '#ffffff', ground: '#6a7a8a', rim: 1.2, S: { az: 0, el: 10, dist: 21, tx: 0, ty: 2.2, drift: 0.8 }, dragK: 0.45 });
  const S = set.S; Object.assign(S, { p0: 0, p1: 0, p2: 0, hi: -1, gauges: 0 });
  const sc = set.scene;
  const floor = new THREE.Mesh(new THREE.CircleGeometry(30, 64), new THREE.ShadowMaterial({ opacity: 0.18 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; sc.add(floor);
  const groups = [], vals = [], gauges = [], spots = [];
  PROF.forEach((p, i) => {
    const g = new THREE.Group(); g.position.x = PODIUM_X[i]; sc.add(g); groups.push(g);
    const base = new THREE.Mesh(new THREE.CylinderGeometry(1.7, 1.85, 0.9, 48), phys('#ffffff', { roughness: 0.35, clearcoat: 0.6 })); base.position.y = 0.45; g.add(base);
    const ring = new THREE.Mesh(new THREE.CylinderGeometry(1.86, 1.86, 0.16, 48), phys(p.col, { roughness: 0.3, clearcoat: 0.8 })); ring.position.y = 0.78; g.add(ring);
    const plate = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 0.5), new THREE.MeshBasicMaterial({ map: canvasTex(480, 100, (c, w, h) => { c.fillStyle = p.col; roundRectPath(c, 0, 0, w, h, 24); c.fill(); c.fillStyle = '#fff'; c.font = '700 58px "InValue Titulos", Comfortaa'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(p.name, w / 2, h / 2 + 3); }), transparent: true })); plate.position.set(0, 0.38, 1.86); g.add(plate);
    const v = miniValu({ seg: 40 }); v.root.scale.setScalar(2.6 / 4.82); v.root.position.y = 0.9; v.root.rotation.y = -0.15 * (i - 1); g.add(v.root);
    const it = p.item(); v.armR.add(it); it.position.set(0.25, -2.1, 0.7); if (i === 1) it.rotation.set(0.3, 0, 0); if (i === 2) it.rotation.set(0, -0.2, 0.6);
    v.armR.rotation.z = 1.0; v.armR.rotation.x = -0.75;
    if (i === 2) { v.brow.rotation.z = 0.22; v.brow.position.y = -0.05; }
    vals.push(v);
    // plazo: banderín detrás
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 3.6, 10), std('#0A2B42')); pole.position.set(1.35, 2.7, -1.0); g.add(pole);
    const flag = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 0.75, 12, 1), new THREE.MeshBasicMaterial({ map: canvasTex(380, 150, (c, w, h) => { c.fillStyle = '#0A2B42'; roundRectPath(c, 0, 0, w, h, 18); c.fill(); c.fillStyle = 'rgba(255,255,255,.7)'; c.font = '600 30px "Open Sans"'; c.fillText('Plazo', 22, 44); c.fillStyle = '#fff'; c.font = '700 56px "InValue Titulos", Comfortaa'; c.fillText(p.plazo, 22, 112); }), side: THREE.DoubleSide })); flag.geometry.translate(0.95, 0, 0); flag.position.set(1.35, 4.1, -1.0); g.add(flag); g.userData.flag = flag;
    const ga = gauge(p.risk); ga.position.set(-1.0, 3.9, -1.2); ga.scale.setScalar(0.85); g.add(ga); gauges.push(ga);
    spots.push([PODIUM_X[i], 0.9, 0]);
  });
  sc.traverse((m) => { if (m.isMesh && m !== floor) m.castShadow = true; });
  addLabel(set, 'Riesgo', () => new THREE.Vector3(PODIUM_X[0] - 1.0, 3.55, -1.2), 'l_r0', 'light', { ay: 0, dy: 6 });
  addLabel(set, 'Riesgo', () => new THREE.Vector3(PODIUM_X[1] - 1.0, 3.55, -1.2), 'l_r1', 'light', { ay: 0, dy: 6 });
  addLabel(set, 'Riesgo', () => new THREE.Vector3(PODIUM_X[2] - 1.0, 3.55, -1.2), 'l_r2', 'light', { ay: 0, dy: 6 });
  set.spots = spots;
  set.update = (time) => {
    const on = [S.p0, S.p1, S.p2];
    groups.forEach((g, i) => {
      const k = clamp(on[i]); g.visible = k > 0.001; g.scale.setScalar(Math.max(0.001, back(k)));
      g.position.y = (Math.round(S.hi) === i ? 0.15 : 0) * (S.hi >= 0 ? 1 : 0);
      const v = vals[i];
      v.root.position.y = 0.9 + Math.abs(Math.sin(time * (1.2 + i * 0.6))) * 0.06 * (i + 1);
      v.headPivot.rotation.y = Math.sin(time * 0.7 + i) * 0.2;
      v.armL.rotation.z = v.armL.userData.rest - (i === 2 ? 0.5 + Math.sin(time * 5) * 0.15 : 0.05);
      g.userData.flag.rotation.y = Math.sin(time * 2 + i) * 0.08;
      const ga = gauges[i]; const gk = clamp(S.gauges); ga.userData.needle.rotation.z = Math.PI / 2 - (ga.userData.k * gk) * Math.PI + Math.sin(time * 3 + i) * 0.03 * gk;
    });
  };
  return set;
}
