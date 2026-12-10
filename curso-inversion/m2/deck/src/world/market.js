// Set «market»: el mercado como una calle con 5 puestos (acciones, ETF, FIBRAS, bonos, commodities) con vendedores VALU,
// toldos de rayas y foquitos. Cada puesto tiene una pieza que VALU elige para su canasta (portafolio).
import { THREE, makeSet, canvasTex, roundRectPath, roundedBox, std, phys, gold, prng, clamp, back, smooth, addLabel } from './kit.js';
import { miniValu, wearHat } from './valuModel.js';

const F = (w, s) => `${w} ${s}px "Open Sans"`;
export const STALLS = [
  { name: 'ACCIONES', sub: 'participación en negocios', col: '#1A84C4' },
  { name: 'ETF', sub: 'un conjunto de activos', col: '#7B5CC4' },
  { name: 'FIBRAS', sub: 'inmuebles que generan rentas', col: '#E07B39' },
  { name: 'BONOS', sub: 'pagos de intereses', col: '#2E8B57' },
  { name: 'COMMODITIES', sub: 'recursos reales', col: '#B9832A' },
];
export const STALL_X = [-10, -5, 0, 5, 10];

function awningTex(col) { return canvasTex(512, 256, (c, w, h) => { for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? '#ffffff' : col; c.fillRect(i * 64, 0, 64, h); } c.fillStyle = 'rgba(0,0,0,.08)'; c.fillRect(0, h - 30, w, 30); for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? '#ffffff' : col; c.beginPath(); c.arc(i * 64 + 32, h - 30, 32, 0, Math.PI); c.fill(); } }); }
function signTex(s) { return canvasTex(640, 160, (c, w, h) => { c.fillStyle = '#fffaf0'; roundRectPath(c, 0, 0, w, h, 26); c.fill(); c.strokeStyle = s.col; c.lineWidth = 10; roundRectPath(c, 5, 5, w - 10, h - 10, 22); c.stroke(); c.fillStyle = s.col; c.font = `700 ${s.name.length > 8 ? 70 : 84}px "InValue Titulos", Comfortaa`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(s.name, w / 2, h / 2 + 4); }); }
function paperTex(t, col) { return canvasTex(256, 180, (c, w, h) => { c.fillStyle = '#fbf6ea'; c.fillRect(0, 0, w, h); c.strokeStyle = col; c.lineWidth = 8; c.strokeRect(8, 8, w - 16, h - 16); c.fillStyle = col; c.font = F(800, 36); c.textAlign = 'center'; c.fillText(t, w / 2, 70); c.fillStyle = '#c9b48a'; c.fillRect(50, 100, 156, 8); c.fillRect(70, 122, 116, 8); }); }

function goods(i) {
  const g = new THREE.Group(), pick = new THREE.Group();
  if (i === 0) { // certificados + edificio
    for (let k = 0; k < 4; k++) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.04, 0.65), [std('#fbf6ea'), std('#fbf6ea'), new THREE.MeshStandardMaterial({ map: paperTex('ACCIÓN', '#1A84C4') }), std('#fbf6ea'), std('#fbf6ea'), std('#fbf6ea')]); p.position.set(-0.7, 0.03 + k * 0.045, 0); p.rotation.y = k * 0.08; g.add(p); }
    const b = new THREE.Mesh(roundedBox(0.5, 1.1, 0.5, 0.03), phys('#cfe3f2', { roughness: 0.2, clearcoat: 0.8 })); b.position.set(0.7, 0.55, -0.1); g.add(b);
    const pc = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.05, 0.65), [std('#fbf6ea'), std('#fbf6ea'), new THREE.MeshStandardMaterial({ map: paperTex('ACCIÓN', '#1A84C4') }), std('#fbf6ea'), std('#fbf6ea'), std('#fbf6ea')]); pick.add(pc);
  } else if (i === 1) { // caja con 500 cubitos
    const crate = new THREE.Mesh(roundedBox(1.3, 0.45, 0.8, 0.04), std('#b58a5a', { roughness: 0.8 })); crate.position.y = 0.22; g.add(crate);
    const cols = ['#1A84C4', '#2E8B57', '#D9A441', '#D2463F', '#7B5CC4', '#24C5CB'], r = prng(9);
    const inst = new THREE.InstancedMesh(new THREE.BoxGeometry(0.11, 0.11, 0.11), std('#ffffff', { roughness: 0.5 }), 60); const m = new THREE.Matrix4(), col = new THREE.Color();
    for (let k = 0; k < 60; k++) { m.makeTranslation(-0.55 + (k % 10) * 0.12, 0.5 + r() * 0.06, -0.3 + Math.floor(k / 10) * 0.12); inst.setMatrixAt(k, m); inst.setColorAt(k, col.set(cols[k % 6])); }
    g.add(inst);
    const mini = new THREE.Mesh(roundedBox(0.6, 0.32, 0.42, 0.03), std('#b58a5a')); pick.add(mini);
    for (let k = 0; k < 9; k++) { const c = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, 0.1), std(cols[k % 6])); c.position.set(-0.17 + (k % 3) * 0.17, 0.2, -0.12 + Math.floor(k / 3) * 0.12); pick.add(c); }
  } else if (i === 2) { // edificios
    [[-0.6, 0.9, '#f1e3d3'], [0, 1.4, '#e5eef5'], [0.6, 0.7, '#f6efe6']].forEach(([x, h, c]) => { const b = new THREE.Mesh(roundedBox(0.5, h, 0.5, 0.03), phys(c)); b.position.set(x, h / 2, 0); g.add(b); const wt = new THREE.Mesh(new THREE.PlaneGeometry(0.36, h * 0.8), new THREE.MeshBasicMaterial({ map: canvasTex(64, 128, (cc, w, hh) => { cc.fillStyle = 'rgba(0,0,0,0)'; cc.clearRect(0, 0, w, hh); cc.fillStyle = '#3a6b8c'; for (let y = 6; y < hh; y += 18) for (let xx = 6; xx < w; xx += 20) cc.fillRect(xx, y, 12, 10); }), transparent: true })); wt.position.set(x, h / 2, 0.256); g.add(wt); });
    const pb = new THREE.Mesh(roundedBox(0.4, 0.7, 0.4, 0.03), phys('#e5eef5')); pb.position.y = 0.35; pick.add(pb); const rf = new THREE.Mesh(new THREE.ConeGeometry(0.34, 0.3, 4), phys('#E07B39')); rf.position.y = 0.85; rf.rotation.y = Math.PI / 4; pick.add(rf);
  } else if (i === 3) { // pergaminos con listón
    for (let k = 0; k < 5; k++) { const s = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.9, 16), std('#f1e6cf')); s.rotation.z = Math.PI / 2; s.position.set(-0.4 + (k % 3) * 0.05, 0.1 + Math.floor(k / 2) * 0.18, -0.25 + k * 0.12); g.add(s); const rb = new THREE.Mesh(new THREE.TorusGeometry(0.105, 0.025, 6, 16), std('#2E8B57')); rb.rotation.y = Math.PI / 2; rb.position.copy(s.position); g.add(rb); }
    const cp = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.02, 0.4), std('#e8f3ea')); cp.position.set(0.6, 0.02, 0.1); g.add(cp);
    const ps = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.9, 16), std('#f1e6cf')); ps.rotation.z = Math.PI / 2; pick.add(ps); const pr2 = new THREE.Mesh(new THREE.TorusGeometry(0.125, 0.03, 6, 16), std('#2E8B57')); pr2.rotation.y = Math.PI / 2; pick.add(pr2);
  } else { // oro, barril, costal
    for (let k = 0; k < 5; k++) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.14, 0.22), gold()); b.position.set(-0.75 + (k % 3) * 0.44, 0.07 + Math.floor(k / 3) * 0.15, 0.1); g.add(b); }
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.85, 20), phys('#1d1d22', { roughness: 0.4 })); bar.position.set(0.45, 0.43, -0.1); g.add(bar);
    [0.2, 0.65].forEach((y) => { const r = new THREE.Mesh(new THREE.TorusGeometry(0.305, 0.025, 6, 24), std('#555')); r.rotation.x = Math.PI / 2; r.position.set(0.45, y, -0.1); g.add(r); });
    const sack = new THREE.Mesh(new THREE.SphereGeometry(0.32, 16, 12), std('#c8a96a', { roughness: 0.95 })); sack.scale.set(1, 1.3, 0.9); sack.position.set(1.0, 0.4, 0.1); g.add(sack);
    const pg = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.17, 0.26), gold()); pick.add(pg);
  }
  return { g, pick };
}
function stall(s, i) {
  const g = new THREE.Group();
  const wood = std('#8a5a33', { roughness: 0.7 });
  const counter = new THREE.Mesh(roundedBox(3.4, 1.1, 1.3, 0.05), phys('#f6efe2', { roughness: 0.6 })); counter.position.y = 0.55; g.add(counter);
  const front = new THREE.Mesh(new THREE.PlaneGeometry(3.3, 0.5), new THREE.MeshBasicMaterial({ color: s.col })); front.position.set(0, 0.75, 0.656); g.add(front);
  [[-1.6, -0.6], [1.6, -0.6], [-1.6, 0.6], [1.6, 0.6]].forEach(([x, z]) => { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 3.2, 8), wood); p.position.set(x, 1.6, z); g.add(p); });
  const aw = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.0, 3.6, 24, 1, true, -Math.PI / 2, Math.PI), new THREE.MeshStandardMaterial({ map: awningTex(s.col), side: THREE.DoubleSide, roughness: 0.8 }));
  aw.rotation.z = Math.PI / 2; aw.rotation.y = 0; aw.scale.set(1, 1, 0.75); aw.position.set(0, 3.15, 0.1); g.add(aw);
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(3.0, 0.75), new THREE.MeshBasicMaterial({ map: signTex(s) })); sign.position.set(0, 4.45, 0.2); g.add(sign);
  const { g: gd, pick } = goods(i); gd.position.set(0, 1.12, 0.1); g.add(gd);
  pick.position.set(0, 1.5, 0.45); g.add(pick);
  const seller = miniValu({ seg: 30 }); seller.root.scale.setScalar(2.1 / 4.82); seller.root.position.set(0.9, 0, -0.95); g.add(seller.root);
  wearHat(seller.inner ? { head: seller.head, bodyPivot: seller.bodyPivot } : seller, 'beret', s.col);
  return { g, pick, seller };
}

export function makeMarket() {
  const set = makeSet('market', { fov: 30, shadow: 16, key: 2.0, keyColor: '#ffe6c4', keyPos: [6, 12, 10], hemi: 1.0, sky: '#fff6ea', ground: '#6a5a4a', rim: 1.0, fog: ['#f6ecdf', 40, 90], S: { az: 0, el: 14, dist: 30, tx: 0, ty: 2.4, drift: 0.7 }, dragK: 0.35 });
  const S = set.S; Object.assign(S, { stalls: 0, pick: 0, lights: 1 });
  const sc = set.scene;
  const cob = canvasTex(512, 512, (c, w, h) => { c.fillStyle = '#cdbda5'; c.fillRect(0, 0, w, h); const r = prng(2); for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { const b = 180 + r() * 40; c.fillStyle = `rgb(${b},${b - 12},${b - 30})`; roundRectPath(c, x * 32 + (y % 2) * 16 + 2, y * 32 + 2, 28, 28, 8); c.fill(); } }, { repeat: true }); cob.repeat.set(10, 3);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(36, 11), std('#ffffff', { map: cob, roughness: 0.9 })); ground.rotation.x = -Math.PI / 2; ground.position.z = 0.5; ground.receiveShadow = true; sc.add(ground);
  const list = STALLS.map((s, i) => { const st = stall(s, i); st.g.position.set(STALL_X[i], 0, -1.6); st.g.rotation.y = 0; sc.add(st.g); return st; });
  // foquitos colgantes
  const bulbs = [];
  for (let i = 0; i < 4; i++) {
    const a = new THREE.Vector3(STALL_X[i] + 1.6, 3.55, -1.0), b = new THREE.Vector3(STALL_X[i + 1] - 1.6, 3.55, -1.0);
    const mid = a.clone().lerp(b, 0.5); mid.y -= 0.5;
    const curve = new THREE.QuadraticBezierCurve3(a, mid, b);
    sc.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 16, 0.012, 4), std('#333')));
    for (let k = 1; k < 6; k++) { const p = curve.getPoint(k / 6); const bl = new THREE.Mesh(new THREE.SphereGeometry(0.07, 10, 8), new THREE.MeshBasicMaterial({ color: '#ffd98a' })); bl.position.copy(p); bl.position.y -= 0.08; sc.add(bl); bulbs.push(bl); }
  }
  sc.traverse((m) => { if (m.isMesh && m !== ground) m.castShadow = true; });
  STALLS.forEach((s, i) => addLabel(set, `${s.name.charAt(0) + s.name.slice(1).toLowerCase()}<small>${s.sub}</small>`, () => new THREE.Vector3(STALL_X[i], 0.2, -0.6), 'l_s' + i, 'light', { ay: 0, dy: 12 }));
  set.spots = { stall: STALL_X.map((x) => [x, 0, 1.6]) };
  set.update = (time) => {
    list.forEach((st, i) => {
      const k = clamp(S.stalls * 5 - i); st.g.visible = k > 0.01; st.g.scale.setScalar(Math.max(0.001, back(k)));
      const p = S.pick - i; // 0..1 = elegida (salta y gira), >1 = ya se fue a la canasta
      st.pick.visible = p < 1;
      st.pick.position.y = 1.5 + (p > 0 && p < 1 ? Math.sin(p * Math.PI) * 1.2 : 0) + Math.sin(time * 2 + i) * 0.04;
      st.pick.rotation.y = time * 0.8 + (p > 0 && p < 1 ? p * Math.PI * 4 : 0);
      st.pick.scale.setScalar(p > 0.7 && p < 1 ? Math.max(0.001, (1 - p) / 0.3) : 1);
      st.seller.headPivot.rotation.y = Math.sin(time * 0.8 + i * 1.7) * 0.4;
      st.seller.armR.rotation.z = st.seller.armR.userData.rest + Math.max(0, Math.sin(time * 1.3 + i * 2)) * 1.6;
    });
    bulbs.forEach((b, i) => { b.material.color.setScalar(1).multiplyScalar(0.75 + Math.sin(time * 3 + i) * 0.25); b.material.color.r = 1; });
  };
  return set;
}
