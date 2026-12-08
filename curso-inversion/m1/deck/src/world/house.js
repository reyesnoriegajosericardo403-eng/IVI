// Set «house»: la hospedería Ter Beurse en Brujas, con el escudo de las tres bolsas y mercaderes VALU.
import { THREE, makeSet, canvasTex, roundRectPath, std, phys, prng, clamp, smooth, addLabel, D2R } from './kit.js';
import { buildShield } from './props.js';
import { miniValu } from './valuModel.js';

function facade(w, floors, color, trim, seed, withDoor = true) {
  const g = new THREE.Group(), r = prng(seed);
  const fh = 1.7, H = floors * fh + 0.6, D = 4.5;
  const wall = std(color, { roughness: 0.85 });
  const body = new THREE.Mesh(new THREE.BoxGeometry(w, H, D), wall); body.position.set(0, H / 2, -D / 2); g.add(body);
  const trimM = std(trim, { roughness: 0.7 });
  // gablete escalonado
  const steps = Math.max(3, Math.round(w / 0.9));
  for (let i = 0; i < steps; i++) {
    const sw = w * (1 - i / steps), b = new THREE.Mesh(new THREE.BoxGeometry(sw, 0.55, 0.5), wall);
    b.position.set(0, H + 0.275 + i * 0.55, -0.25); g.add(b);
    const cap = new THREE.Mesh(new THREE.BoxGeometry(sw + 0.08, 0.08, 0.58), trimM); cap.position.set(0, H + 0.55 + i * 0.55, -0.25); g.add(cap);
  }
  // techo a dos aguas detrás
  const rs = new THREE.Shape(); rs.moveTo(-w / 2, 0); rs.lineTo(w / 2, 0); rs.lineTo(0, steps * 0.5); rs.closePath();
  const roof = new THREE.Mesh(new THREE.ExtrudeGeometry(rs, { depth: D - 0.6, bevelEnabled: false }), std('#3d3a3c', { roughness: 0.9 }));
  roof.position.set(0, H, -D + 0.0); g.add(roof);
  // ventanas
  const glass = phys('#24323d', { roughness: 0.15, clearcoat: 1, envMapIntensity: 1.2 });
  const cols = Math.max(2, Math.round(w / 1.4));
  for (let f = withDoor ? 1 : 0; f < floors; f++) for (let c = 0; c < cols; c++) {
    const x = (c - (cols - 1) / 2) * (w / cols), y = 0.6 + f * fh + 0.85;
    const fr = new THREE.Mesh(new THREE.BoxGeometry(0.72, 1.05, 0.1), trimM); fr.position.set(x, y, 0.03); g.add(fr);
    const gl = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.9, 0.06), glass); gl.position.set(x, y, 0.07); g.add(gl);
    const mu = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.9, 0.04), trimM); mu.position.set(x, y, 0.11); g.add(mu);
    const mh = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.04, 0.04), trimM); mh.position.set(x, y + 0.1, 0.11); g.add(mh);
    if (r() < 0.25) { const sh = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.95, 0.05), std('#2f4a3a')); sh.position.set(x - 0.5, y, 0.06); g.add(sh); }
  }
  // cornisas
  for (let f = 1; f <= floors; f++) { const c = new THREE.Mesh(new THREE.BoxGeometry(w + 0.1, 0.1, 0.2), trimM); c.position.set(0, 0.6 + f * fh - 0.05, 0.05); g.add(c); }
  g.userData.H = H;
  return g;
}

export function makeHouse() {
  const set = makeSet('house', { fov: 32, shadow: 14, key: 2.6, keyPos: [-8, 12, 10], hemi: 0.95, sky: '#fff3e2', ground: '#6e5a48', S: { az: -18, el: 10, dist: 19, ty: 4, tx: 0.5, drift: 1 }, dragK: 0.5 });
  const S = set.S; Object.assign(S, { enter: 0, merchants: 0, shieldHi: 0, plaque: 0 });
  const sc = set.scene;
  sc.fog = new THREE.Fog('#efe2cf', 30, 70);
  // empedrado
  const cob = canvasTex(1024, 1024, (c, w, h) => {
    c.fillStyle = '#9c8f80'; c.fillRect(0, 0, w, h); const r = prng(3);
    for (let y = 0; y < h; y += 34) for (let x = (y / 34) % 2 ? 0 : 20; x < w; x += 42) { const l = 150 + r() * 50; c.fillStyle = `rgb(${l},${l - 10},${l - 22})`; roundRectPath(c, x + 2, y + 2, 36 + r() * 4, 28, 9); c.fill(); }
  }, { repeat: true });
  cob.repeat.set(8, 8);
  const ground = new THREE.Mesh(new THREE.CircleGeometry(40, 64), std('#ffffff', { map: cob, roughness: 0.95, envMapIntensity: 0.12 }));
  ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; sc.add(ground);

  const main = facade(6.4, 3, '#a4513d', '#e3d3b4', 11, true); sc.add(main);
  const left = facade(4.2, 3, '#c79a5c', '#efe4cc', 12, false); left.position.set(-5.5, 0, -0.4); sc.add(left);
  const right = facade(4.4, 2, '#d9c7a6', '#8E3F3F', 13, false); right.position.set(5.6, 0, -0.3); sc.add(right);
  const far = facade(5, 4, '#7f5a48', '#e3d3b4', 14, false); far.position.set(-10.5, 0, -2.5); far.rotation.y = 0.25; sc.add(far);
  const far2 = facade(4.6, 3, '#b8794f', '#efe4cc', 15, false); far2.position.set(10.6, 0, -2.2); far2.rotation.y = -0.25; sc.add(far2);
  // puerta en arco
  const ds = new THREE.Shape(); ds.moveTo(-0.75, 0); ds.lineTo(0.75, 0); ds.lineTo(0.75, 1.6); ds.absarc(0, 1.6, 0.75, 0, Math.PI, false); ds.closePath();
  const door = new THREE.Mesh(new THREE.ExtrudeGeometry(ds, { depth: 0.1, bevelEnabled: false }), std('#4a2a18', { roughness: 0.6 })); door.position.set(0, 0, 0.02); sc.add(door);
  const arch = new THREE.Mesh(new THREE.TorusGeometry(0.85, 0.09, 8, 32, Math.PI), std('#e3d3b4')); arch.position.set(0, 1.6, 0.08); sc.add(arch);
  // escudo y placa
  const shield = buildShield(); shield.scale.setScalar(0.62); shield.position.set(0, 3.75, 0.25); sc.add(shield);
  const plq = canvasTex(640, 120, (c, w, h) => { c.fillStyle = '#2b1a12'; roundRectPath(c, 0, 0, w, h, 18); c.fill(); c.fillStyle = '#E8C98A'; c.font = '600 64px Fraunces'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('Ter Beurse', w / 2, h / 2 + 4); });
  const plaque = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 0.45), new THREE.MeshStandardMaterial({ map: plq, roughness: 0.5 })); plaque.position.set(0, 2.72, 0.12); sc.add(plaque);

  // mesa y mercaderes
  const table = new THREE.Group(); table.position.set(0.3, 0, 3.4); sc.add(table);
  const top = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.1, 0.12, 40), std('#6b3d22', { roughness: 0.6 })); top.position.y = 1.15; table.add(top);
  const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.25, 1.1, 12), std('#4a2a18')); leg.position.y = 0.55; table.add(leg);
  const paper = new THREE.Mesh(new THREE.PlaneGeometry(0.55, 0.4), std('#f3ead6')); paper.rotation.set(-Math.PI / 2, 0, 0.3); paper.position.set(-0.2, 1.22, 0.1); table.add(paper);
  for (let i = 0; i < 5; i++) { const cn = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.035, 20), phys('#D9A441', { metalness: 1, roughness: 0.3 })); cn.position.set(0.35, 1.23 + i * 0.036, -0.1); table.add(cn); }
  const hats = [['beret', '#8E3F3F'], ['beret', '#2E6B4F'], ['beret', '#5B3FB8'], ['tricorn', '#1b1b22'], ['beret', '#C8952F'], ['beret', '#1F4D73']];
  const spots = [[-1.9, 3.0, 0.9], [-1.3, 4.6, 0.5], [0.3, 5.2, 0], [1.8, 4.5, -0.5], [2.2, 3.0, -0.9], [-2.6, 1.9, 1.2]];
  const merchants = hats.map(([k, c], i) => { const P = miniValu({ hat: k, hatColor: c, shadows: true }); P.root.scale.setScalar(0.42); const [x, z, ry] = spots[i]; P.root.position.set(x, 0, z); P.root.rotation.y = ry + Math.PI * (z > 3.6 ? 1 : 0) * 0 + Math.atan2(0.3 - x, 3.4 - z); P.home = new THREE.Vector3(x, 0, z); P.seed = i; sc.add(P.root); return P; });
  sc.traverse((m) => { if (m.isMesh && m !== ground) { m.castShadow = true; m.receiveShadow = true; } });

  addLabel(set, 'Escudo: tres bolsas de dinero', () => shield.localToWorld(new THREE.Vector3(0, 1.6, 0)), 'l_shield', 'light');
  addLabel(set, 'Mercaderes de Venecia, Génova y Florencia', () => new THREE.Vector3(0.3, 2.6, 3.4), 'l_merch', 'light');

  const doorPos = new THREE.Vector3(0, 0, 0.6);
  set.update = (time) => {
    shield.rotation.y = Math.sin(time * 0.7) * 0.06 * S.shieldHi;
    shield.scale.setScalar(0.62 * (1 + S.shieldHi * 0.08 * (0.5 + 0.5 * Math.sin(time * 3))));
    merchants.forEach((P, i) => {
      const v = clamp(S.merchants * 1.6 - i * 0.12);
      const e = smooth(i * 0.08, i * 0.08 + 0.55, S.enter);
      P.root.visible = v > 0.01 && e < 0.98;
      const pos = P.home.clone().lerp(doorPos, e);
      const walk = e > 0.001 && e < 0.98 ? Math.abs(Math.sin(time * 10 + i)) * 0.12 : 0;
      P.root.position.set(pos.x, walk + Math.sin(time * 2 + i) * 0.02 + (1 - v) * 0.6, pos.z);
      P.root.scale.setScalar(0.42 * Math.max(0.001, v) * (1 - e * 0.3));
      if (e > 0.001) P.root.rotation.y = Math.atan2(doorPos.x - P.home.x, doorPos.z - P.home.z);
      else P.root.rotation.y = Math.atan2(0.3 - P.home.x, 3.4 - P.home.z) + Math.sin(time * 0.8 + i) * 0.15;
      P.armR.rotation.z = 0.2 + (i % 2 ? Math.max(0, Math.sin(time * 2.5 + i)) * 0.9 : 0);
      P.headPivot.rotation.y = Math.sin(time * 0.9 + i * 1.7) * 0.35;
    });
  };
  set.parts = { shield, plaque, door };
  return set;
}
