// Set «pie»: la empresa como un pastel-edificio; cada rebanada es una acción.
// S.co empresa · S.info qué la compone · S.cut se parte · S.take tu rebanada · S.div dividendos · S.vote voto · S.other otro inversionista · S.trade compraventa
import { THREE, makeSet, canvasTex, roundRectPath, std, phys, gold, clamp, smooth, back, addLabel } from './kit.js';
import { miniValu } from './valuModel.js';
import { pieBuilding, coin, ticket, FT } from './props.js';

const bez = (a, c, b, t, out) => out.set(0, 0, 0).addScaledVector(a, (1 - t) * (1 - t)).addScaledVector(c, 2 * (1 - t) * t).addScaledVector(b, t * t);
const YOU = new THREE.Vector3(6.4, 0, 1.0), OTH = new THREE.Vector3(-6.4, 0, 1.0);

export function makePie() {
  const set = makeSet('pie', { fov: 32, shadow: 12, key: 1.8, keyPos: [4, 13, 9], hemi: 1.1, sky: '#ffffff', ground: '#c9d6e0', rim: 1.0, S: { az: 0, el: 10, dist: 24, tx: 0, ty: 2.4, drift: 0.6 }, dragK: 0.35 });
  const S = set.S; Object.assign(S, { co: 0, info: 0, cut: 0, take: 0, div: 0, vote: 0, other: 0, trade: 0 });
  const sc = set.scene;
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(80, 40), std('#f4f5f7', { roughness: 0.6 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; sc.add(floor);
  const plat = (x, z, r, col) => { const g = new THREE.Group(); const p = new THREE.Mesh(new THREE.CylinderGeometry(r, r + 0.1, 0.22, 64), phys('#ffffff', { roughness: 0.3, clearcoat: 0.6 })); p.position.y = 0.11; p.receiveShadow = true; g.add(p); const ring = new THREE.Mesh(new THREE.TorusGeometry(r + 0.02, 0.05, 8, 64), std(col, { emissive: col, emissiveIntensity: 0.8 })); ring.rotation.x = Math.PI / 2; ring.position.y = 0.23; g.add(ring); g.position.set(x, 0, z); sc.add(g); return g; };
  const pC = plat(0, 0, 3.1, '#F2A33A');
  const co = pieBuilding({ n: 8, r: 2.1, h: 2.6 }); co.position.set(0, 0.22, 0); sc.add(co);
  const slices = co.userData.slices, G = slices[0];
  // tú y el otro inversionista
  const pY = plat(YOU.x, YOU.z, 1.5, '#24C5CB'), pO = plat(OTH.x, OTH.z, 1.5, '#9aa9b6');
  const you = miniValu({ seg: 36 }); you.root.scale.setScalar(2.7 / 4.82); you.root.position.set(YOU.x + 0.3, 0.22, YOU.z - 0.2); you.root.rotation.y = -0.8; sc.add(you.root);
  const oth = miniValu({ seg: 36, outfit: 'suit' }); oth.root.scale.setScalar(2.7 / 4.82); oth.root.position.set(OTH.x - 0.3, 0.22, OTH.z - 0.2); oth.root.rotation.y = 0.8; sc.add(oth.root);
  // rebanada que se compra a otro inversionista
  const wedge = new THREE.Group(); sc.add(wedge);
  const wm = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.9, 1.0, 16, 1, false, 0, Math.PI / 4), [gold(), gold(), gold()]); wm.position.y = 0.5; wedge.add(wm);
  // urna de voto
  const box = new THREE.Group(); box.position.set(3.2, 0.22, 2.6); sc.add(box);
  const bx = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.0, 0.9), phys('#ffffff', { roughness: 0.3, clearcoat: 0.6 })); bx.position.y = 0.5; box.add(bx);
  const bT = canvasTex(256, 128, (c, w, h) => { c.fillStyle = '#7B5CC4'; roundRectPath(c, 0, 0, w, h, 18); c.fill(); c.fillStyle = '#fff'; c.font = FT(54); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('VOTO', w / 2, h / 2 + 3); });
  const bl = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.45), new THREE.MeshBasicMaterial({ map: bT, toneMapped: false })); bl.position.set(0, 0.5, 0.46); box.add(bl);
  const slot = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.04, 0.12), std('#0B2236')); slot.position.y = 1.01; box.add(slot);
  const ballot = ticket('VOTO', '#7B5CC4', { sub: 'según el tipo' }); ballot.scale.setScalar(0.7); sc.add(ballot);
  const divs = [0, 1, 2, 3].map(() => { const c = coin('$', { r: 0.28, th: 0.08, bg: '#5BD38B', ink: '#14532d', edge: '#2E8B57' }); c.rotation.x = Math.PI / 2; sc.add(c); return c; });
  const pay = coin('$', { r: 0.32, th: 0.09 }); pay.rotation.x = Math.PI / 2; sc.add(pay);

  // etiquetas
  addLabel(set, 'Empresa', () => new THREE.Vector3(0, 4.0, 0), 'l_co', 'light');
  addLabel(set, 'Negocio', () => new THREE.Vector3(-3.0, 2.6, 0.4), 'l_i0', 'light');
  addLabel(set, 'Activos y deudas', () => new THREE.Vector3(0, 0.25, 3.3), 'l_i1', 'light', { ay: 0 });
  addLabel(set, 'Resultados', () => new THREE.Vector3(3.0, 2.6, 0.4), 'l_i2', 'light');
  addLabel(set, '1 acción<small>una rebanada del capital social</small>', () => { const p = new THREE.Vector3(); G.getWorldPosition(p); return p.add(new THREE.Vector3(0.6, 3.0, 0.6)); }, 'l_one', 'light');
  addLabel(set, 'Derechos económicos<small>posibles dividendos · cambio de valor</small>', () => new THREE.Vector3(3.6, 4.6, 0.6), 'l_eco', 'light');
  addLabel(set, 'Derechos corporativos<small>voto, según el tipo de acción</small>', () => new THREE.Vector3(3.2, 0.2, 3.6), 'l_corp', 'light', { ay: 0 });
  addLabel(set, 'Tú', () => new THREE.Vector3(YOU.x + 0.3, 3.5, YOU.z), 'l_you', 'light');
  addLabel(set, 'Otro inversionista', () => new THREE.Vector3(OTH.x - 0.3, 3.5, OTH.z), 'l_oth', 'light');
  addLabel(set, 'La empresa no participa<small>le compras a otro inversionista</small>', () => new THREE.Vector3(0, 4.0, 0), 'l_no', 'light');

  const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3();
  set.update = (time) => {
    const cv = clamp(S.co); co.visible = cv > 0.001; co.scale.setScalar(Math.max(0.001, back(cv))); co.rotation.y = Math.sin(time * 0.25) * 0.06;
    const cut = smooth(0, 1, clamp(S.cut)), tk = smooth(0, 1, clamp(S.take));
    slices.forEach((s, i) => { s.position.copy(s.userData.dir).multiplyScalar(0.55 * cut); s.position.y = 0; });
    // la rebanada dorada viaja a ti
    if (tk > 0) {
      a.copy(G.userData.dir).multiplyScalar(0.55); b.set(YOU.x - 1.6, 0, YOU.z + 0.4); c.set((a.x + b.x) / 2, 3.2, (a.z + b.z) / 2 + 1);
      bez(a, c, b, tk, G.position); G.scale.setScalar(1 - 0.5 * tk);
    } else G.scale.setScalar(1);
    G.position.y += cut * 0.35 * (1 - tk) + Math.sin(time * 1.4) * 0.04 * cut;
    // dividendos
    divs.forEach((d, i) => { const on = S.div > 0.5; d.visible = on; if (!on) return; const k = (time * 0.5 + i / divs.length) % 1; a.set(0.8, 2.8, 0.6); b.set(YOU.x - 0.4, 1.6, YOU.z + 0.4); d.position.lerpVectors(a, b, k); d.position.y += Math.sin(k * Math.PI) * 1.8; d.rotation.z = k * 7; d.scale.setScalar(Math.min(1, Math.sin(k * Math.PI) * 4)); });
    // voto
    const vb = clamp(S.vote); box.visible = vb > 0.001; box.scale.setScalar(Math.max(0.001, back(Math.min(1, vb * 3))));
    const vk = smooth(0.3, 1, vb); ballot.visible = vb > 0.3 && vk < 0.99;
    bez(a.set(YOU.x - 0.6, 2.2, YOU.z + 0.6), c.set(4.8, 3.6, 2.4), b.set(3.2, 1.3, 2.6), vk, ballot.position); ballot.rotation.set(-0.2, -0.5 + vk * 2, vk * 1.4);
    you.armR.rotation.z = you.armR.userData.rest + (tk > 0.95 && vb < 0.3 ? 0.8 : vb > 0.3 && vk < 0.4 ? 1.1 : 0);
    // otro inversionista: le compras su rebanada
    const ov = clamp(S.other); [pO, oth.root].forEach((o) => { o.visible = ov > 0.001; }); oth.root.scale.setScalar((2.7 / 4.82) * Math.max(0.001, back(ov)));
    pO.scale.setScalar(Math.max(0.001, back(ov)));
    const tr = smooth(0, 1, clamp(S.trade)); wedge.visible = ov > 0.5;
    bez(a.set(OTH.x + 1.2, 1.4, OTH.z + 0.6), c.set(0, 6.2, 3.2), b.set(YOU.x - 1.2, 1.4, YOU.z + 1.4), tr, wedge.position); wedge.rotation.y = time * 0.6; wedge.scale.setScalar(0.62);
    pay.visible = tr > 0.001 && tr < 0.999; bez(b.set(YOU.x - 0.8, 1.8, YOU.z + 0.8), c.set(0, 5.0, 2.4), a.set(OTH.x + 0.8, 1.8, OTH.z + 0.8), tr, pay.position); pay.rotation.z = tr * 9;
    oth.armR.rotation.z = oth.armR.userData.rest + (ov > 0.9 && tr < 0.15 ? 1.0 : tr > 0.95 ? 0.8 : 0);
  };
  return set;
}
