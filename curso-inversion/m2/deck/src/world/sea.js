// Set «sea»: volatilidad como el mar. storm = 1: olas grandes, nubes, lluvia y relámpagos; el barquito de VALU brinca.
// storm = 0: lago en calma con sol.
import { THREE, makeSet, canvasTex, roundedBox, std, phys, prng, clamp, lerp, smooth, addLabel } from './kit.js';
import { miniValu } from './valuModel.js';

function boat() {
  const g = new THREE.Group();
  const hull = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), phys('#ffffff', { roughness: 0.3, clearcoat: 0.8 })); hull.scale.set(1.9, 0.7, 0.9); g.add(hull);
  const deck = new THREE.Mesh(new THREE.CircleGeometry(1, 32), std('#b98a5a')); deck.rotation.x = -Math.PI / 2; deck.scale.set(1.85, 0.85, 1); deck.position.y = 0.01; g.add(deck);
  const stripe = new THREE.Mesh(new THREE.TorusGeometry(1, 0.05, 8, 48), std('#1A84C4')); stripe.rotation.x = Math.PI / 2; stripe.scale.set(1.88, 0.88, 1); stripe.position.y = -0.12; g.add(stripe);
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 3.2, 10), std('#6b4a33')); mast.position.set(0.3, 1.6, 0); g.add(mast);
  const s = new THREE.Shape(); s.moveTo(0, 0); s.lineTo(0, 2.6); s.lineTo(1.5, 0.2); s.closePath();
  const sail = new THREE.Mesh(new THREE.ShapeGeometry(s), new THREE.MeshStandardMaterial({ color: '#fbfbf7', side: THREE.DoubleSide, roughness: 0.8 })); sail.position.set(0.36, 0.45, 0); g.add(sail);
  const flag = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.3), new THREE.MeshBasicMaterial({ color: '#24C5CB', side: THREE.DoubleSide })); flag.position.set(0.56, 3.1, 0); g.add(flag);
  return g;
}

export function makeSea() {
  const set = makeSet('sea', { fov: 32, shadow: 0, key: 2.0, keyPos: [6, 10, 6], hemi: 1.0, sky: '#ffffff', ground: '#2a3a48', rim: 1.0, fog: ['#9fb0bf', 30, 70], S: { az: -12, el: 9, dist: 16, tx: 0, ty: 1.4, drift: 0.8 }, dragK: 0.4 });
  const S = set.S; Object.assign(S, { storm: 1, show: 1 });
  const sc = set.scene;
  const W = 70, SEG = 110;
  const geo = new THREE.PlaneGeometry(W, W, SEG, SEG); geo.rotateX(-Math.PI / 2);
  const base = geo.attributes.position.array.slice();
  const water = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: '#2a6f8f', roughness: 0.35, metalness: 0.1, flatShading: true }));
  sc.add(water);
  const b = boat(); sc.add(b);
  const sailor = miniValu({ seg: 30 }); sailor.root.scale.setScalar(1.25 / 4.82); sailor.root.position.set(-0.6, 0.02, 0); sailor.root.rotation.y = 0.5; b.add(sailor.root);
  // nubes
  const clouds = new THREE.Group(); sc.add(clouds); const r = prng(4);
  const cm = new THREE.MeshStandardMaterial({ color: '#4a5662', roughness: 1, transparent: true, opacity: 0.95 });
  for (let i = 0; i < 16; i++) { const c = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 12), cm); c.scale.set(2.5 + r() * 2.5, 0.9 + r() * 0.8, 1.6 + r() * 1.4); c.position.set(-16 + r() * 32, 7.5 + r() * 1.5, -10 + r() * 6); clouds.add(c); }
  // lluvia
  const RN = 900, rp = new Float32Array(RN * 6);
  for (let i = 0; i < RN; i++) { const x = -16 + r() * 32, y = r() * 10, z = -8 + r() * 14; rp.set([x, y, z, x - 0.08, y - 0.5, z], i * 6); }
  const rg = new THREE.BufferGeometry(); rg.setAttribute('position', new THREE.BufferAttribute(rp, 3));
  const rain = new THREE.LineSegments(rg, new THREE.LineBasicMaterial({ color: '#cfe3f2', transparent: true, opacity: 0.55 })); sc.add(rain);
  const flash = new THREE.PointLight('#dfe9ff', 0, 60, 1.2); flash.position.set(4, 9, -4); sc.add(flash);
  const bolt = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[4, 8, -6], [3.4, 6, -6], [4.2, 4.6, -6], [3.2, 2.6, -6], [3.8, 0.2, -6]].map((p) => new THREE.Vector3(...p))), 20, 0.06, 6), new THREE.MeshBasicMaterial({ color: '#f4f8ff' })); sc.add(bolt);
  // sol
  const sun = new THREE.Mesh(new THREE.SphereGeometry(1.4, 32, 20), new THREE.MeshBasicMaterial({ color: '#ffd76a' })); sun.position.set(-9, 8.5, -14); sc.add(sun);
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: canvasTex(256, 256, (c, w) => { const g = c.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); g.addColorStop(0, 'rgba(255,220,120,.7)'); g.addColorStop(1, 'rgba(255,220,120,0)'); c.fillStyle = g; c.fillRect(0, 0, w, w); }), transparent: true, depthWrite: false })); halo.scale.setScalar(9); halo.position.copy(sun.position); sc.add(halo);
  const calmC = new THREE.Color('#5fb8d0'), stormC = new THREE.Color('#2b4a5c');
  const wave = (x, z, t, A) => A * (Math.sin(x * 0.45 + t * 1.6) * 0.6 + Math.sin(z * 0.6 - t * 1.2) * 0.45 + Math.sin((x + z) * 0.9 + t * 2.4) * 0.25) + 0.08 * Math.sin(x * 1.3 + t * 0.9);
  set.update = (time) => {
    const st = clamp(S.storm), A = lerp(0.12, 1.25, smooth(0, 1, st));
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = base[i * 3], z = base[i * 3 + 2]; p.setY(i, wave(x, z, time, A)); }
    p.needsUpdate = true; geo.computeVertexNormals();
    water.material.color.copy(calmC).lerp(stormC, st);
    const by = wave(0, 0, time, A), bx = wave(0.8, 0, time, A) - wave(-0.8, 0, time, A), bz = wave(0, 0.8, time, A) - wave(0, -0.8, time, A);
    b.position.set(0, by + 0.25, 0); b.rotation.set(bz * 0.5, 0.6, -bx * 0.45);
    sailor.armL.rotation.z = -0.3 - st * (2.0 + Math.sin(time * 9) * 0.4); sailor.armR.rotation.z = 0.3 + st * (2.0 + Math.sin(time * 9 + 1) * 0.4);
    sailor.eye.scale.set(1 + st * 0.15, 1 + st * 0.25, 1); sailor.brow.position.y = st * 0.14;
    clouds.visible = st > 0.02; cm.opacity = 0.95 * st; clouds.position.x = Math.sin(time * 0.1) * 1.5;
    rain.visible = st > 0.3; rain.material.opacity = 0.55 * st;
    const rpp = rg.attributes.position.array; for (let i = 0; i < RN; i++) { let y = rpp[i * 6 + 1] - 0.35; if (y < 0) y += 10; rpp[i * 6 + 1] = y; rpp[i * 6 + 4] = y - 0.5; } rg.attributes.position.needsUpdate = true;
    const fl = st > 0.6 && (Math.sin(time * 1.7) > 0.985 || Math.sin(time * 2.9 + 1) > 0.992) ? 1 : 0;
    flash.intensity = fl * 60 * st; bolt.visible = fl > 0;
    sun.visible = halo.visible = st < 0.7; sun.material.opacity = 1 - st; halo.material.opacity = 1 - st;
    set.key.intensity = lerp(2.4, 0.9, st); set.hemi.intensity = lerp(1.2, 0.6, st);
    if (sc.fog) sc.fog.color.set(st > 0.5 ? '#3a4a58' : '#cfe8f3');
  };
  return set;
}
