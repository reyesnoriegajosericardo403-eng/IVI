// Set «rails»: renta fija vs variable. Atrás, un tren sobre una vía recta que sube parejo con estaciones de plazo (CETES);
// al frente, una montaña rusa que sube y baja con un VALU a bordo.
import { THREE, makeSet, canvasTex, roundRectPath, roundedBox, std, phys, gold, clamp, back, smooth, addLabel } from './kit.js';
import { miniValu } from './valuModel.js';

const F = (w, s) => `${w} ${s}px "Open Sans"`;

function signTex(top, bottom, col) {
  return canvasTex(256, 160, (c, w, h) => { c.fillStyle = '#ffffff'; roundRectPath(c, 4, 4, w - 8, h - 8, 22); c.fill(); c.fillStyle = col; roundRectPath(c, 4, 4, w - 8, 62, 22); c.fill(); c.fillRect(4, 40, w - 8, 26); c.fillStyle = '#fff'; c.font = F(800, 38); c.textAlign = 'center'; c.fillText(top, w / 2, 50); c.fillStyle = '#0B2236'; c.font = F(800, 44); c.fillText(bottom, w / 2, 126); });
}
function train() {
  const g = new THREE.Group();
  const green = phys('#2E8B57', { roughness: 0.35, clearcoat: 0.6 }), dark = phys('#1b2a24', { roughness: 0.4 }), brass = gold();
  const loco = new THREE.Group(); g.add(loco);
  const body = new THREE.Mesh(roundedBox(1.5, 0.8, 0.9, 0.08), green); body.position.set(0.2, 0.75, 0); loco.add(body);
  const boiler = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 1.2, 24), green); boiler.rotation.z = Math.PI / 2; boiler.position.set(1.1, 0.75, 0); loco.add(boiler);
  const cab = new THREE.Mesh(roundedBox(0.7, 0.7, 0.95, 0.06), dark); cab.position.set(-0.3, 1.45, 0); loco.add(cab);
  const chim = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.18, 0.5, 16), dark); chim.position.set(1.4, 1.25, 0); loco.add(chim);
  const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.12, 12, 10), new THREE.MeshBasicMaterial({ color: '#fff2b0' })); lamp.position.set(1.72, 0.85, 0); loco.add(lamp);
  [-0.4, 0.4, 1.1].forEach((x) => [-0.42, 0.42].forEach((z) => { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.08, 18), brass); w.rotation.x = Math.PI / 2; w.position.set(x, 0.3, z); loco.add(w); }));
  const car = new THREE.Group(); car.position.x = -1.9; g.add(car);
  const cb = new THREE.Mesh(roundedBox(1.6, 0.6, 0.9, 0.06), phys('#f4efe6')); cb.position.y = 0.7; car.add(cb);
  const lbl = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 0.42), new THREE.MeshBasicMaterial({ map: canvasTex(320, 104, (c, w, h) => { c.fillStyle = '#2E8B57'; roundRectPath(c, 0, 0, w, h, 18); c.fill(); c.fillStyle = '#fff'; c.font = F(800, 64); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('CETES', w / 2, h / 2 + 3); }) })); lbl.position.set(0, 0.72, 0.46); car.add(lbl);
  [-0.5, 0.5].forEach((x) => [-0.42, 0.42].forEach((z) => { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.08, 16), brass); w.rotation.x = Math.PI / 2; w.position.set(x, 0.3, z); car.add(w); }));
  const coins = new THREE.Group(); car.add(coins);
  for (let i = 0; i < 5; i++) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.05, 18), gold()); c.position.set(-0.4 + i * 0.2, 1.05 + (i % 2) * 0.05, 0); coins.add(c); }
  g.userData.smoke = [];
  return g;
}
function cart() {
  const g = new THREE.Group();
  const red = phys('#D2463F', { roughness: 0.3, clearcoat: 0.8 });
  const b = new THREE.Mesh(roundedBox(1.3, 0.5, 0.9, 0.12), red); b.position.y = 0.45; g.add(b);
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.45, 20, 14, 0, Math.PI), red); nose.rotation.y = Math.PI / 2; nose.scale.set(0.6, 0.55, 1); nose.position.set(0.65, 0.45, 0); g.add(nose);
  const bar = new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.05, 8, 24, Math.PI), std('#e9eef3', { metalness: 0.8 })); bar.rotation.y = Math.PI / 2; bar.position.set(0.25, 0.7, 0); g.add(bar);
  [-0.45, 0.45].forEach((x) => [-0.38, 0.38].forEach((z) => { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.08, 14), std('#333')); w.rotation.x = Math.PI / 2; w.position.set(x, 0.12, z); g.add(w); }));
  return g;
}

export function makeRails() {
  const set = makeSet('rails', { fov: 30, shadow: 16, key: 2.4, keyPos: [5, 14, 9], hemi: 1.05, sky: '#ffffff', ground: '#6a7a8a', rim: 1.0, fog: ['#eaf2f7', 40, 80], S: { az: -8, el: 14, dist: 27, tx: 0, ty: 3, drift: 0.7 }, dragK: 0.4 });
  const S = set.S; Object.assign(S, { fija: 0, variable: 0, ride: 0, go: 0, signs: 0 });
  const sc = set.scene;
  const floor = new THREE.Mesh(new THREE.CircleGeometry(40, 64), new THREE.ShadowMaterial({ opacity: 0.16 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; sc.add(floor);
  // estación «Hoy»
  const st = new THREE.Group(); st.position.set(-10.2, 0, -0.3); sc.add(st);
  const plat = new THREE.Mesh(roundedBox(2.6, 0.9, 6, 0.08), std('#d7dde3')); plat.position.y = 0.45; st.add(plat);
  const roof = new THREE.Mesh(roundedBox(3.0, 0.16, 6.4, 0.06), phys('#0A2B42')); roof.position.y = 3.3; st.add(roof);
  [[-1.1, -2.8], [1.1, -2.8], [-1.1, 2.8], [1.1, 2.8]].forEach(([x, z]) => { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 2.4, 10), std('#0A2B42')); p.position.set(x, 2.1, z); st.add(p); });
  const hoy = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 0.7), new THREE.MeshBasicMaterial({ map: canvasTex(320, 100, (c, w, h) => { c.fillStyle = '#fff'; roundRectPath(c, 0, 0, w, h, 20); c.fill(); c.fillStyle = '#0A2B42'; c.font = '700 64px "InValue Titulos", Comfortaa'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('Hoy', w / 2, h / 2 + 4); }) })); hoy.position.set(0, 3.75, 0); st.add(hoy);

  // ---- Renta fija: vía recta ascendente ----
  const FJ = new THREE.Group(); sc.add(FJ);
  const A = new THREE.Vector3(-9, 1.0, -2.4), B = new THREE.Vector3(11, 4.6, -2.4), dir = B.clone().sub(A), len = dir.length(); dir.normalize();
  const ang = Math.atan2(B.y - A.y, B.x - A.x);
  const track = new THREE.Group(); track.position.copy(A); track.rotation.z = ang; FJ.add(track);
  const railM = std('#8a939c', { metalness: 0.8, roughness: 0.3 }), sleeperM = std('#6b4a33');
  [-0.42, 0.42].forEach((z) => { const r = new THREE.Mesh(new THREE.BoxGeometry(len, 0.08, 0.08), railM); r.geometry.translate(len / 2, 0, 0); r.position.set(0, 0.1, z); track.add(r); });
  for (let x = 0.3; x < len; x += 0.6) { const s = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.06, 1.2), sleeperM); s.position.set(x, 0.03, 0); track.add(s); }
  const pillarsF = [];
  for (let x = 1; x < len; x += 2.2) { const p = A.clone().addScaledVector(dir, x); const pl = new THREE.Mesh(new THREE.BoxGeometry(0.3, p.y, 0.3), std('#c7cdd3')); pl.position.set(p.x, p.y / 2 - 0.02, p.z); FJ.add(pl); pillarsF.push([pl, x / len]); }
  const PLAZOS = [['28 días', 0.22], ['91 días', 0.45], ['182 días', 0.68], ['364 días', 0.9]];
  const signs = PLAZOS.map(([d, u]) => { const p = A.clone().addScaledVector(dir, len * u); const g = new THREE.Group(); g.position.set(p.x, p.y, p.z - 1.0); const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.6, 8), std('#0A2B42')); pole.position.y = 0.8; g.add(pole); const b = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 0.88), new THREE.MeshBasicMaterial({ map: signTex(d, '$ fijo', '#2E8B57') })); b.position.y = 1.9; g.add(b); FJ.add(g); return [g, u]; });
  const tr = train(); FJ.add(tr);

  // ---- Renta variable: montaña rusa ----
  const VR = new THREE.Group(); sc.add(VR);
  const P = [[-9, 1.0], [-7, 1.6], [-5.5, 5.2], [-4, 1.4], [-2.4, 6.4], [-0.6, 0.9], [1.2, 5.6], [2.8, 2.2], [4.2, 7.2], [5.8, 1.6], [7.4, 4.8], [9, 2.4], [11, 6.2]];
  const curve = new THREE.CatmullRomCurve3(P.map(([x, y]) => new THREE.Vector3(x, 1 + (y - 1) * 0.72, 1.6)), false, 'catmullrom', 0.35);
  const rails2 = [-0.36, 0.36].map((dz) => { const c2 = new THREE.CatmullRomCurve3(P.map(([x, y]) => new THREE.Vector3(x, y, 1.6 + dz)), false, 'catmullrom', 0.35); const m = new THREE.Mesh(new THREE.TubeGeometry(c2, 400, 0.07, 8), phys('#D2463F', { roughness: 0.3, metalness: 0.3 })); VR.add(m); return m; });
  const spine = new THREE.Mesh(new THREE.TubeGeometry(curve, 400, 0.11, 8), std('#9aa3ad', { metalness: 0.6 })); spine.position.y = -0.2; VR.add(spine);
  const pillarsV = [];
  for (let i = 0; i <= 60; i++) { const u = i / 60, p = curve.getPointAt(u); const pl = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, p.y, 6), std('#c7cdd3')); pl.position.set(p.x, p.y / 2 - 0.2, p.z); VR.add(pl); pillarsV.push([pl, u]); }
  const ct = cart(); VR.add(ct);
  const rider = miniValu({ seg: 32 }); rider.root.scale.setScalar(1.25 / 4.82); rider.root.position.set(-0.15, 0.45, 0); rider.root.rotation.y = Math.PI / 2; ct.add(rider.root);
  sc.traverse((m) => { if (m.isMesh && m !== floor) m.castShadow = true; });

  addLabel(set, 'Renta fija<small>sabes el monto y el día</small>', () => B.clone().add(new THREE.Vector3(-1.5, 2.6, 0)), 'l_fija', 'light');
  addLabel(set, 'Renta variable<small>depende del mercado</small>', () => new THREE.Vector3(4.2, 6.6, 1.6), 'l_var', 'light');

  const tmp = new THREE.Vector3(), tan = new THREE.Vector3();
  set.update = (time) => {
    const f = clamp(S.fija), v = clamp(S.variable);
    FJ.visible = f > 0.001; VR.visible = v > 0.001;
    track.scale.x = Math.max(0.001, smooth(0, 1, f));
    pillarsF.forEach(([p, u]) => { p.visible = u < f; });
    signs.forEach(([g, u]) => { const k = clamp((S.signs * 1.2 - u) * 4); g.visible = k > 0.01 && u < f; g.scale.setScalar(Math.max(0.001, back(k))); });
    // tren: avance parejo
    const ut = S.go > 0 ? ((time * 0.045) % 1) : 0.02;
    const pos = A.clone().addScaledVector(dir, len * ut * f);
    tr.position.set(pos.x, pos.y, pos.z); tr.rotation.z = ang; tr.visible = f > 0.95;
    // montaña rusa: se construye y el carrito corre
    const nIdx = rails2[0].geometry.index.count; rails2.forEach((m) => m.geometry.setDrawRange(0, Math.floor(nIdx * v / 6) * 6)); spine.geometry.setDrawRange(0, Math.floor(spine.geometry.index.count * v / 6) * 6);
    pillarsV.forEach(([p, u]) => { p.visible = u < v; });
    const uc = S.ride > 0 ? ((time * 0.06) % 1) : 0.02;
    curve.getPointAt(uc, tmp); curve.getTangentAt(uc, tan);
    ct.position.copy(tmp); ct.position.y += 0.05; ct.rotation.set(0, 0, Math.atan2(tan.y, tan.x)); ct.visible = v > 0.95;
    const rush = Math.abs(tan.y);
    rider.armL.rotation.z = -2.6 - Math.sin(time * 9) * 0.2; rider.armR.rotation.z = 2.6 + Math.sin(time * 9 + 1) * 0.2;
    rider.eye.scale.set(1 + rush * 0.2, 1 + rush * 0.3, 1); rider.brow.position.y = rush * 0.15;
  };
  return set;
}
