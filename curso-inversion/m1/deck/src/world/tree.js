// Set «tree»: el sicomoro (buttonwood) de Wall Street, 24 corredores VALU, el barril con el acuerdo y los asientos.
import { THREE, makeSet, canvasTex, roundRectPath, std, phys, prng, clamp, smooth, addLabel, lerp } from './kit.js';
import { miniValu } from './valuModel.js';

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

export function makeTree() {
  const set = makeSet('tree', { fov: 32, shadow: 16, key: 2.6, keyPos: [-9, 14, 8], hemi: 1.0, sky: '#fff4e0', ground: '#5d5040', S: { az: 14, el: 9, dist: 21, ty: 4.2, tx: 1.2, drift: 1 }, dragK: 0.5 });
  const S = set.S; Object.assign(S, { brokers: 0, mood: 0, chairs: 0, sit: 0, doc: 0 });
  const sc = set.scene; sc.fog = new THREE.Fog('#efe3cf', 34, 80);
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
  // edificios de fondo (estilo 1792)
  const r = prng(5);
  for (let i = 0; i < 9; i++) { const w = 3 + r() * 2, hh = 4 + r() * 3; const b = new THREE.Mesh(new THREE.BoxGeometry(w, hh, 3), std(['#a85d45', '#c9a46e', '#8a4b3b', '#d6c3a0'][i % 4], { roughness: 0.9 })); b.position.set(-16 + i * 4.2, hh / 2, -12 - r() * 3); sc.add(b); }
  // corredores y sillas
  const chairGeo = new THREE.BoxGeometry(0.9, 0.12, 0.9), backGeo = new THREE.BoxGeometry(0.9, 1.1, 0.1), legGeo = new THREE.BoxGeometry(0.08, 0.7, 0.08);
  const wood = std('#5a3420', { roughness: 0.7 });
  const brokers = [], chairs = [];
  for (let i = 0; i < 24; i++) {
    const row = i < 12 ? 0 : 1, k = row ? i - 12 : i;
    const a = lerp(-1.25, 1.25, k / 11), R = row ? 9.2 : 7.2;
    const x = 1 + Math.sin(a) * R, z = 2.2 + Math.cos(a) * R * 0.75 - 1.5;
    const P = miniValu({ hat: i % 5 === 0 ? 'top' : 'tricorn', hatColor: '#1a1a20', shadows: true });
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
