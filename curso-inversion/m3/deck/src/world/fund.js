// Set «fund»: el fondo de inversión como una gran pecera. Inversionistas aportan, la administradora arma la cartera,
// regresan participaciones. S.pour · S.fill · S.mix · S.admin · S.part · S.fee
import { THREE, makeSet, nightSpot, std, phys, clamp, smooth, back, addLabel } from './kit.js';
import { miniValu, magnifier } from './valuModel.js';
import { fishbowl, coin, certificate, tower, coinStack, ticket } from './props.js';

const INV = [[-7.4, 0, 1.2], [-6.0, 0, 3.0], [-4.2, 0, 4.2], [-8.4, 0, -0.8]];
const TOP = new THREE.Vector3(0, 4.6, 0);
const arc = (a, b, h, t, out) => out.lerpVectors(a, b, t).setY(a.y + (b.y - a.y) * t + Math.sin(t * Math.PI) * h);

export function makeFund() {
  const set = makeSet('fund', { fov: 32, shadow: 12, key: 1.8, keyPos: [4, 13, 9], hemi: 1.1, sky: '#ffffff', ground: '#c9d6e0', rim: 1.0, S: { az: 0, el: 9, dist: 24, tx: -1.5, ty: 2.6, drift: 0.6 }, dragK: 0.35 });
  const S = set.S; Object.assign(S, { pour: 0, fill: 0, mix: 0, admin: 0, part: 0, fee: 0, inv: 1 });
  const sc = set.scene;
  nightSpot(set, 0, 0, { r: 3.4, h: 11 }); nightSpot(set, -6.4, 1.8, { r: 3.2, h: 10, k: 0.8 }); nightSpot(set, 5.3, 0.4, { r: 2.6, h: 10, k: 0.8 });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(80, 40), std('#f1f6f8', { roughness: 0.6 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; sc.add(floor);
  const ped = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.8, 0.5, 48), phys('#ffffff', { roughness: 0.3, clearcoat: 0.6 })); ped.position.y = 0.25; ped.castShadow = true; sc.add(ped);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.62, 0.05, 8, 48), std('#1E9FB0', { emissive: '#1E9FB0', emissiveIntensity: 0.9 })); ring.rotation.x = Math.PI / 2; ring.position.y = 0.5; sc.add(ring);
  const bowl = fishbowl({ r: 2.1 }); bowl.position.y = 0.5; sc.add(bowl);
  const { water, inside } = bowl.userData;
  // cartera dentro de la pecera
  const cart = new THREE.Group(); cart.position.y = 2.4; sc.add(cart);
  const c1 = certificate({ kick: 'BONO', title: 'Bono', sub: 'renta fija', seal: '%' }); c1.scale.setScalar(0.62); cart.add(c1);
  const c2 = tower({ h: 1.3, w: 0.5 }); cart.add(c2);
  const c3 = coinStack(4); c3.scale.setScalar(0.9); cart.add(c3);
  const cItems = [c1, c2, c3];
  // inversionistas
  const invs = INV.map((p, i) => { const v = miniValu({ seg: 30 }); v.root.scale.setScalar(2.3 / 4.82); v.root.position.set(...p); v.root.rotation.y = 0.9 - i * 0.12; sc.add(v.root); return v; });
  const coins = INV.map(() => { const c = coin('$', { r: 0.34, th: 0.1 }); c.rotation.x = Math.PI / 2; sc.add(c); return c; });
  const tix = INV.map(() => { const t = ticket('1 parte', '#1E9FB0', { sub: 'del fondo' }); t.scale.setScalar(0.62); sc.add(t); return t; });
  // administradora
  const adm = miniValu({ seg: 30, outfit: 'suit' }); adm.root.scale.setScalar(2.4 / 4.82); adm.root.position.set(5.0, 0, 1.0); adm.root.rotation.y = -0.8; sc.add(adm.root);
  const lp = magnifier(); lp.scale.setScalar(0.55); lp.position.set(4.1, 2.0, 1.6); lp.rotation.set(0.2, -0.6, 0.9); sc.add(lp);
  const desk = new THREE.Group(); sc.add(desk);
  const top = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.12, 1.2), std('#c9a46a')); top.position.set(5.6, 1.2, -0.4); desk.add(top);
  [-0.9, 0.9].forEach((x) => { const l = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.2, 0.1), std('#8a6a3e')); l.position.set(5.6 + x, 0.6, -0.4); desk.add(l); });
  const fee = coin('$', { r: 0.28, th: 0.08 }); fee.rotation.x = Math.PI / 2; sc.add(fee);
  addLabel(set, 'Inversionistas<small>aportan su dinero</small>', () => new THREE.Vector3(-6.4, 3.7, 2.0), 'l_inv', 'light');
  addLabel(set, 'Fondo<small>capital reunido</small>', () => new THREE.Vector3(2.9, 4.3, 0), 'l_fund', 'light');
  addLabel(set, 'Cartera<small>bonos · acciones · deuda</small>', () => new THREE.Vector3(0, 3.3, 2.2), 'l_cart', 'light', { ay: 0 });
  addLabel(set, 'Administradora<small>analiza, invierte y da seguimiento</small>', () => new THREE.Vector3(5.2, 3.9, 0.6), 'l_adm', 'light');
  addLabel(set, 'Participaciones<small>tu parte del fondo</small>', () => new THREE.Vector3(-5.4, 1.0, 4.4), 'l_part', 'light', { ay: 0 });
  addLabel(set, 'Comisión', () => new THREE.Vector3(4.0, 3.0, 0.2), 'l_fee', 'light');
  const tmp = new THREE.Vector3(), from = new THREE.Vector3();
  set.update = (time) => {
    // aportaciones
    coins.forEach((c, i) => { const v = clamp(S.pour * 1.6 - i * 0.2); c.visible = v > 0.001 && v < 0.999; from.set(INV[i][0] + 0.6, 2.2, INV[i][2]); arc(from, TOP, 2.2, smooth(0, 1, v), c.position); c.rotation.z = v * 8; });
    invs.forEach((v, i) => { const k = clamp(S.pour * 1.6 - i * 0.2); v.armR.rotation.z = v.armR.userData.rest + (k > 0.02 && k < 0.5 ? 1.1 : 0); v.root.visible = S.inv > 0.01; });
    const f = clamp(S.fill); water.scale.set(1, Math.max(0.02, 0.3 + f * 0.7), 1); water.material.opacity = 0.18 + f * 0.3;
    inside.children.forEach((c, i) => { c.visible = f > i / 9; });
    // cartera
    const m = clamp(S.mix); cart.visible = m > 0.001;
    cItems.forEach((o, i) => { const a = time * 0.5 + (i * Math.PI * 2) / 3; o.position.set(Math.cos(a) * 0.95 * m, Math.sin(time * 1.3 + i) * 0.15, Math.sin(a) * 0.95 * m); o.rotation.y = -a; o.scale.setScalar((i === 0 ? 0.62 : i === 1 ? 1 : 0.9) * Math.max(0.001, back(m))); });
    // administradora
    const ad = clamp(S.admin); adm.root.visible = ad > 0.001; adm.root.scale.setScalar((2.4 / 4.82) * Math.max(0.001, back(ad))); lp.visible = ad > 0.5; desk.visible = ad > 0.001;
    lp.rotation.z = 0.9 + Math.sin(time * 1.5) * 0.2;
    // participaciones de regreso
    tix.forEach((t, i) => { const v = clamp(S.part * 1.6 - i * 0.2); t.visible = v > 0.001; from.set(INV[i][0] + 0.4, 2.0, INV[i][2] + 0.4); arc(TOP, from, 2.0, smooth(0, 1, v), t.position); t.rotation.set(0, 0.6 + (1 - v) * 4, Math.sin(time + i) * 0.1); });
    // comisión
    const fe = clamp(S.fee); fee.visible = fe > 0.001 && fe < 0.999; tmp.set(4.6, 2.2, 0.8); arc(TOP, tmp, 1.2, smooth(0, 1, fe), fee.position); fee.rotation.z = fe * 6;
  };
  return set;
}
