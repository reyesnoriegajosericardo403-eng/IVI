// Set «balance»: la balanza de «qué me da / qué arriesgo». Pesas verdes a la izquierda, rojas a la derecha;
// el emblema del instrumento corona el fiel. S.wl / S.wr: pesas que caen (0..4) · S.tilt (-1..1) · S.item: emblema 0..8.
// Variante Forex (S.fx = 1): un euro a la izquierda y dólares a la derecha (S.usd 0..1).
import { THREE, makeSet, nightSpot, canvasTex, std, phys, gold, clamp, back, smooth, addLabel } from './kit.js';
import { emblem, coin, RISK } from './props.js';

const PY = 4.2, ARM = 3.3, DROP = 1.9;
export function makeBalance() {
  const set = makeSet('balance', { fov: 32, shadow: 10, key: 1.8, keyPos: [5, 12, 9], hemi: 1.1, sky: '#ffffff', ground: '#c9d6e0', rim: 1.0, S: { az: 0, el: 8, dist: 19, tx: 0, ty: 2.8, drift: 0.6 }, dragK: 0.4 });
  const S = set.S; Object.assign(S, { wl: 0, wr: 0, tilt: 0, item: 0, emb: 1, fx: 0, eur: 0, usd: 0, glowL: 0, glowR: 0 });
  const sc = set.scene;
  nightSpot(set, 0, 0, { r: 4.6, h: 12 });
  const floor = new THREE.Mesh(new THREE.CircleGeometry(30, 64), std('#f4f7fa', { roughness: 0.5 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; sc.add(floor);
  const stage = new THREE.Mesh(new THREE.CylinderGeometry(4.6, 4.8, 0.25, 64), phys('#ffffff', { roughness: 0.3, clearcoat: 0.6 })); stage.position.y = 0.12; stage.receiveShadow = true; stage.castShadow = true; sc.add(stage);
  const brass = phys('#D9A441', { metalness: 0.95, roughness: 0.28, clearcoat: 0.5 });
  const steel = phys('#dfe6ec', { metalness: 0.8, roughness: 0.25 });
  const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 1.1, 0.3, 40), brass); foot.position.y = 0.4; sc.add(foot);
  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.18, PY - 0.4, 20), brass); post.position.y = 0.4 + (PY - 0.4) / 2; post.castShadow = true; sc.add(post);
  const beamG = new THREE.Group(); beamG.position.y = PY; sc.add(beamG);
  const beam = new THREE.Mesh(new THREE.BoxGeometry(ARM * 2 + 0.4, 0.16, 0.22), brass); beam.castShadow = true; beamG.add(beam);
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.34, 24), steel); hub.rotation.x = Math.PI / 2; beamG.add(hub);
  const needle = new THREE.Mesh(new THREE.ConeGeometry(0.08, 1.0, 10), steel); needle.position.y = -0.6; needle.rotation.z = Math.PI; beamG.add(needle);
  const mkPan = (col) => {
    const g = new THREE.Group();
    const pan = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 0.95, 0.22, 48, 1, true), brass); pan.material.side = THREE.DoubleSide; g.add(pan);
    const bot = new THREE.Mesh(new THREE.CircleGeometry(0.95, 48), brass); bot.rotation.x = -Math.PI / 2; bot.position.y = -0.11; g.add(bot);
    const glow = new THREE.Mesh(new THREE.TorusGeometry(1.25, 0.05, 8, 48), std(col, { emissive: col, emissiveIntensity: 0.9 })); glow.rotation.x = Math.PI / 2; glow.position.y = 0.11; g.add(glow);
    for (let k = 0; k < 3; k++) { const a = (k / 3) * Math.PI * 2 + 0.5; const s = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, DROP, 6), steel); s.position.set(Math.cos(a) * 0.55, DROP / 2, Math.sin(a) * 0.55); s.rotation.set(Math.sin(a) * 0.29, 0, -Math.cos(a) * 0.29); g.add(s); }
    const ws = [];
    const pos = [[-0.38, 0, 0.25], [0.38, 0, 0.25], [0, 0, -0.32], [0, 0.44, 0.0]];
    for (let k = 0; k < 4; k++) { const w = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.42, 0.56), phys(col, { roughness: 0.3, clearcoat: 0.7 })); w.castShadow = true; w.userData.p = pos[k]; g.add(w); ws.push(w); }
    g.userData = { ws, glow };
    return g;
  };
  const panL = mkPan('#2E8B57'), panR = mkPan('#E0457E'); sc.add(panL, panR);
  // emblemas (uno por instrumento)
  const embs = RISK.map((_, i) => { const e = emblem(i); e.scale.setScalar(0.85); e.position.y = PY + 0.45; e.visible = false; sc.add(e); return e; });
  // variante Forex
  const eur = coin('€', { r: 0.72, th: 0.16, bg: '#2F8FD8', ink: '#123d6b', edge: '#2F8FD8' }); eur.rotation.x = Math.PI / 2; panL.add(eur);
  const usd = coin('$', { r: 0.72, th: 0.16, bg: '#2E8B57', ink: '#14432a', edge: '#2E8B57' }); usd.rotation.x = Math.PI / 2; usd.position.x = -0.12; panR.add(usd);
  const cents = coin('¢', { r: 0.3, th: 0.1, bg: '#2E8B57', ink: '#14432a', edge: '#2E8B57' }); cents.rotation.x = Math.PI / 2; cents.position.set(0.72, 0.3, 0.1); panR.add(cents);
  const endL = new THREE.Vector3(), endR = new THREE.Vector3();
  addLabel(set, 'Moneda base<small>EUR · euro</small>', () => panL.position.clone().add(new THREE.Vector3(0, 1.55, 0)), 'l_base', 'light');
  addLabel(set, 'Moneda cotizada<small>USD · dólar</small>', () => panR.position.clone().add(new THREE.Vector3(0, 1.55, 0)), 'l_quote', 'light');
  addLabel(set, '<b>EUR/USD = 1.08</b><small>1 euro cuesta 1.08 dólares</small>', () => new THREE.Vector3(0, PY + 1.6, 0), 'l_price', 'light');
  set.update = (time) => {
    const ang = clamp(S.tilt, -1, 1) * 0.2 + Math.sin(time * 1.1) * 0.006;
    beamG.rotation.z = -ang;
    endL.set(-ARM * Math.cos(ang), PY + ARM * Math.sin(ang), 0); endR.set(ARM * Math.cos(ang), PY - ARM * Math.sin(ang), 0);
    panL.position.set(endL.x, endL.y - DROP, 0); panR.position.set(endR.x, endR.y - DROP, 0);
    const fx = clamp(S.fx) > 0.5;
    [[panL, S.wl], [panR, S.wr]].forEach(([pan, w]) => pan.userData.ws.forEach((m, k) => {
      const v = clamp(w - k); m.visible = !fx && v > 0.001;
      const [x, y, z] = m.userData.p; const fall = 1 - smooth(0, 1, v);
      m.position.set(x, 0.32 + y + fall * 3.2, z); m.rotation.y = fall * 1.5 + k; m.scale.setScalar(0.6 + 0.4 * clamp(v * 3));
    }));
    panL.userData.glow.material.emissiveIntensity = 0.5 + clamp(S.glowL) * 1.5; panR.userData.glow.material.emissiveIntensity = 0.5 + clamp(S.glowR) * 1.5;
    const it = Math.round(S.item); embs.forEach((e, i) => { e.visible = !fx && i === it && S.emb > 0.01; e.rotation.y = time * 0.45; e.scale.setScalar(0.85 * Math.max(0.001, back(clamp(S.emb)))); });
    const ve = clamp(S.eur), vu = clamp(S.usd);
    eur.visible = fx && ve > 0.001; eur.position.set(0, 0.85 + (1 - smooth(0, 1, ve)) * 3, 0); eur.rotation.z = time * 0.6;
    usd.visible = fx && vu > 0.001; usd.position.y = 0.85 + (1 - smooth(0, 1, vu)) * 3; usd.rotation.z = -time * 0.6;
    cents.visible = fx && vu > 0.6; cents.scale.setScalar(Math.max(0.001, smooth(0.6, 1, vu)));
  };
  return set;
}
