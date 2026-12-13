// Set «studio»: el rincón de estudio de VALU de noche (portada). Puf, laptop, libros, taza humeante, lámpara, ventana con ciudad.
import { THREE, makeSet, canvasTex, roundRectPath, roundedBox, std, phys, prng, clamp, smooth, addLabel } from './kit.js';

const F = (w, s, f = '"Open Sans"') => `${w} ${s}px ${f}`;

function planks() {
  return canvasTex(1024, 1024, (c, w, h) => {
    const r = prng(4);
    for (let i = 0; i < 8; i++) {
      const x = i * 128, base = 120 + r() * 30;
      c.fillStyle = `rgb(${base + 40},${base - 10},${base - 50})`; c.fillRect(x, 0, 128, h);
      for (let k = 0; k < 40; k++) { c.strokeStyle = `rgba(60,30,10,${0.05 + r() * 0.08})`; c.lineWidth = 1 + r() * 2; c.beginPath(); const xx = x + r() * 128; c.moveTo(xx, 0); c.bezierCurveTo(xx + 8, h * 0.3, xx - 8, h * 0.6, xx + 4, h); c.stroke(); }
      c.fillStyle = 'rgba(40,20,8,.55)'; c.fillRect(x, 0, 3, h);
      const cut = r() * h; c.fillRect(x, cut, 128, 3);
    }
  }, { repeat: true });
}
function cityWindow() {
  return canvasTex(1024, 640, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#0a1730'); g.addColorStop(0.6, '#1b2d55'); g.addColorStop(1, '#3a3560'); c.fillStyle = g; c.fillRect(0, 0, w, h);
    const r = prng(11);
    for (let i = 0; i < 90; i++) { c.fillStyle = `rgba(255,255,255,${0.3 + r() * 0.6})`; c.fillRect(r() * w, r() * h * 0.45, 2, 2); }
    c.fillStyle = '#f3e7c4'; c.beginPath(); c.arc(820, 120, 46, 0, 7); c.fill();
    c.fillStyle = '#1b2d55'; c.beginPath(); c.arc(842, 108, 42, 0, 7); c.fill();
    for (let i = 0; i < 26; i++) {
      const bw = 40 + r() * 70, bh = 120 + r() * 300, x = i * 42 - 20 + r() * 10, y = h - bh;
      c.fillStyle = `rgb(${14 + r() * 12},${22 + r() * 14},${44 + r() * 20})`; c.fillRect(x, y, bw, bh);
      for (let yy = y + 10; yy < h - 8; yy += 16) for (let xx = x + 6; xx < x + bw - 8; xx += 12) if (r() < 0.38) { c.fillStyle = r() < 0.7 ? 'rgba(255,214,130,.9)' : 'rgba(150,210,255,.8)'; c.fillRect(xx, yy, 6, 8); }
    }
  });
}
function spine(title, col) {
  return canvasTex(512, 96, (c, w, h) => {
    c.fillStyle = col; c.fillRect(0, 0, w, h);
    c.fillStyle = 'rgba(255,255,255,.18)'; c.fillRect(0, 8, w, 6); c.fillRect(0, h - 14, w, 6);
    c.fillStyle = '#fff'; c.font = F(800, 50); c.textBaseline = 'middle'; c.fillText(title, 26, h / 2 + 3);
  });
}
function book(title, col, w = 2.4, d = 1.7, t = 0.34) {
  const g = new THREE.Group();
  const cover = phys(col, { roughness: 0.55, clearcoat: 0.3 });
  const pages = std('#f4efe2', { roughness: 0.9 });
  const b = new THREE.Mesh(roundedBox(w, t, d, 0.03), cover); g.add(b);
  const pg = new THREE.Mesh(new THREE.BoxGeometry(w - 0.08, t - 0.08, d - 0.04), pages); pg.position.x = 0.05; g.add(pg);
  const sp = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.98, t * 0.92), new THREE.MeshBasicMaterial({ map: spine(title, col) })); sp.position.z = d / 2 + 0.012; g.add(sp);
  return g;
}
function laptop() {
  const g = new THREE.Group();
  const al = std('#cfd5dc', { metalness: 0.7, roughness: 0.35 });
  g.add(new THREE.Mesh(roundedBox(2.6, 0.1, 1.7, 0.04), al));
  const kb = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 0.8), std('#2a2f36')); kb.rotation.x = -Math.PI / 2; kb.position.set(0, 0.056, -0.1); g.add(kb);
  const scr = new THREE.Group(); scr.position.set(0, 0.05, -0.84); g.add(scr);
  const lid = new THREE.Mesh(roundedBox(2.6, 1.7, 0.07, 0.035), al); lid.position.y = 0.85; scr.add(lid);
  const tex = canvasTex(640, 400, (c, w, h) => {
    c.fillStyle = '#0d2236'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#16324f'; c.fillRect(0, 0, w, 46); c.fillStyle = '#fff'; c.font = F(800, 26); c.fillText('InValue · Clase 4', 20, 32);
    c.strokeStyle = 'rgba(255,255,255,.08)'; for (let i = 1; i < 6; i++) { c.beginPath(); c.moveTo(0, 46 + i * 58); c.lineTo(w, 46 + i * 58); c.stroke(); }
    c.strokeStyle = '#24C5CB'; c.lineWidth = 9; c.lineJoin = 'round'; c.beginPath(); [[30, 330], [120, 290], [200, 305], [300, 220], [390, 240], [480, 150], [610, 110]].forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke();
    c.fillStyle = 'rgba(217,164,65,.85)'; [0, 1, 2, 3].forEach((i) => c.fillRect(420 + i * 46, 360 - i * 26, 32, i * 26 + 20));
  });
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.5), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })); screen.position.set(0, 0.85, 0.04); scr.add(screen);
  scr.rotation.x = -0.25;
  g.userData.screen = screen;
  return g;
}
function beanbag() {
  const geo = new THREE.SphereGeometry(1.8, 64, 40), p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    let ny = y < 0 ? y * 0.52 : y * 0.62;
    const dent = Math.exp(-((x * x + (z + 0.3) * (z + 0.3)) / 1.1)) * 0.55 * smooth(0, 1.6, y);
    ny -= dent;
    const back = z < 0 ? 1 + Math.max(0, y) * 0.22 : 1;
    p.setXYZ(i, x * (1 + Math.max(0, -y) * 0.08), ny * back, z * (1 + Math.max(0, -y) * 0.08));
  }
  geo.computeVertexNormals();
  const m = new THREE.Mesh(geo, new THREE.MeshPhysicalMaterial({ color: '#2B6CB0', roughness: 0.78, sheen: 0.6, sheenColor: new THREE.Color('#9fd3ff'), sheenRoughness: 0.5 }));
  m.position.y = 0.94;
  return m;
}
function plant() {
  const g = new THREE.Group();
  const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.32, 0.7, 28), phys('#e9e3d8', { roughness: 0.5 })); pot.position.y = 0.35; g.add(pot);
  const leafM = std('#2f8f5b', { roughness: 0.6, side: THREE.DoubleSide });
  const r = prng(3);
  for (let i = 0; i < 11; i++) {
    const s = new THREE.Shape(); s.moveTo(0, 0); s.quadraticCurveTo(0.22, 0.6, 0, 1.3); s.quadraticCurveTo(-0.22, 0.6, 0, 0);
    const l = new THREE.Mesh(new THREE.ShapeGeometry(s, 8), leafM);
    l.position.y = 0.66; l.rotation.set(-0.3 - r() * 0.6, (i / 11) * Math.PI * 2, 0); l.scale.setScalar(0.8 + r() * 0.5); g.add(l);
  }
  return g;
}
function mug() {
  const g = new THREE.Group(), m = phys('#ffffff', { roughness: 0.25, clearcoat: 0.6 });
  const b = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.24, 0.5, 28, 1, true), m); b.position.y = 0.25; g.add(b);
  const bot = new THREE.Mesh(new THREE.CircleGeometry(0.24, 24), m); bot.rotation.x = -Math.PI / 2; bot.position.y = 0.01; g.add(bot);
  const cof = new THREE.Mesh(new THREE.CircleGeometry(0.245, 24), std('#4a2a17')); cof.rotation.x = -Math.PI / 2; cof.position.y = 0.42; g.add(cof);
  const h = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.035, 8, 20), m); h.position.set(0.3, 0.27, 0); g.add(h);
  const logo = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.22), new THREE.MeshBasicMaterial({ color: '#1A84C4' })); logo.position.set(0, 0.26, 0.255); g.add(logo);
  return g;
}

export function makeStudio() {
  const set = makeSet('studio', { fov: 30, shadow: 9, key: 1.1, keyColor: '#ffd9a8', keyPos: [-5, 9, 6], hemi: 0.45, sky: '#9fb8ff', ground: '#2a1a10', rim: 1.4, rimColor: '#7fb8ff', fog: ['#0b1626', 26, 60], S: { az: -18, el: 12, dist: 15, tx: 0.6, ty: 1.6, tz: 0, drift: 0.8 }, dragK: 0.45 });
  const S = set.S; Object.assign(S, { room: 1, lamp: 1, steam: 1, glow: 1 });
  const sc = set.scene;
  // piso y pared
  const wood = planks(); wood.repeat.set(3, 3);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(24, 24), std('#ffffff', { map: wood, roughness: 0.55 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; sc.add(floor);
  const wallM = std('#2a3550', { roughness: 0.9 });
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(24, 12), wallM); wall.position.set(0, 6, -5); wall.receiveShadow = true; sc.add(wall);
  const wall2 = new THREE.Mesh(new THREE.PlaneGeometry(14, 12), wallM); wall2.position.set(-7, 6, 2); wall2.rotation.y = Math.PI / 2; wall2.receiveShadow = true; sc.add(wall2);
  // ventana
  const win = new THREE.Group(); win.position.set(1.8, 4.6, -4.95); sc.add(win);
  const glassTex = cityWindow();
  win.add(new THREE.Mesh(new THREE.PlaneGeometry(6.4, 4), new THREE.MeshBasicMaterial({ map: glassTex, toneMapped: false })));
  const frM = std('#e8e2d6', { roughness: 0.5 });
  [[0, 2.05, 6.7, 0.16], [0, -2.05, 6.7, 0.16], [-3.27, 0, 0.16, 4.2], [3.27, 0, 0.16, 4.2], [0, 0, 0.1, 4], [0, 0.4, 6.4, 0.08]].forEach(([x, y, w, h]) => { const f = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.18), frM); f.position.set(x, y, 0.05); win.add(f); });
  const sill = new THREE.Mesh(new THREE.BoxGeometry(7, 0.14, 0.6), frM); sill.position.set(0, -2.15, 0.25); win.add(sill);
  const moon = new THREE.PointLight('#9fc4ff', 6, 14, 2); moon.position.set(1.8, 4.5, -3.5); sc.add(moon);
  // estante con libros y planta
  const shelf = new THREE.Group(); shelf.position.set(-5.2, 0, -4.4); sc.add(shelf);
  const shM = std('#7a5235', { roughness: 0.7 });
  [0.9, 2.3, 3.7].forEach((y) => { const b = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.12, 1), shM); b.position.y = y; shelf.add(b); });
  [-1.3, 1.3].forEach((x) => { const s = new THREE.Mesh(new THREE.BoxGeometry(0.12, 4, 1), shM); s.position.set(x, 2, 0); shelf.add(s); });
  const rr = prng(8), bcol = ['#8E3F3F', '#1A84C4', '#D9A441', '#2E8B57', '#0A2B42', '#7B5CC4'];
  [0.96, 2.36].forEach((y) => { let x = -1.15; while (x < 1.0) { const w = 0.14 + rr() * 0.1, h = 0.8 + rr() * 0.45; const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.7), phys(bcol[Math.floor(rr() * bcol.length)], { roughness: 0.6 })); b.position.set(x + w / 2, y + h / 2, 0); b.rotation.z = rr() < 0.12 ? 0.18 : 0; shelf.add(b); x += w + 0.02; } });
  const p2 = plant(); p2.position.set(0.2, 3.76, 0); p2.scale.setScalar(0.8); shelf.add(p2);
  // alfombra redonda
  const rug = new THREE.Mesh(new THREE.CircleGeometry(4.2, 64), new THREE.MeshStandardMaterial({ map: canvasTex(512, 512, (c, w) => { const g = c.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); g.addColorStop(0, '#2c8fa1'); g.addColorStop(0.55, '#1f6f86'); g.addColorStop(0.6, '#e8f1f4'); g.addColorStop(0.66, '#1f6f86'); g.addColorStop(0.92, '#174f66'); g.addColorStop(0.95, '#e8f1f4'); g.addColorStop(1, '#174f66'); c.fillStyle = g; c.fillRect(0, 0, w, w); }), roughness: 0.95 }));
  rug.rotation.x = -Math.PI / 2; rug.position.set(0.4, 0.012, 0.6); rug.receiveShadow = true; sc.add(rug);
  // puf
  const bag = beanbag(); sc.add(bag);
  // libros apilados y laptop
  const stack = new THREE.Group(); stack.position.set(2.7, 0, 1.2); stack.rotation.y = -0.35; sc.add(stack);
  [['Economía', '#0A2B42'], ['Finanzas', '#8E3F3F'], ['Inversiones', '#1A84C4']].forEach(([t, c], i) => { const b = book(t, c); b.position.y = 0.17 + i * 0.36; b.rotation.y = (i - 1) * 0.12; stack.add(b); });
  const lap = laptop(); lap.position.set(-2.4, 0, 1.6); lap.rotation.y = 0.55; sc.add(lap);
  const glow = new THREE.PointLight('#5fd0ff', 4, 6, 2); glow.position.set(-2.1, 1.2, 1.4); sc.add(glow);
  const cup = mug(); cup.position.set(2.9, 1.08, 1.25); sc.add(cup);
  const pl = plant(); pl.position.set(5.2, 0, -3.6); pl.scale.setScalar(1.6); sc.add(pl);
  // lámpara de pie
  const lampG = new THREE.Group(); lampG.position.set(4.4, 0, -2.2); sc.add(lampG);
  const lm = std('#1b1b1f', { metalness: 0.6, roughness: 0.4 });
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 5.2, 10), lm); pole.position.y = 2.6; lampG.add(pole);
  const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.55, 0.08, 24), lm); foot.position.y = 0.04; lampG.add(foot);
  const shade = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.9, 0.9, 32, 1, true), new THREE.MeshStandardMaterial({ color: '#f6e3c0', emissive: '#ffcf8a', emissiveIntensity: 0.9, side: THREE.DoubleSide, roughness: 0.8 })); shade.position.y = 5.3; lampG.add(shade);
  const bulbL = new THREE.PointLight('#ffc27a', 26, 16, 1.6); bulbL.position.set(4.4, 4.9, -2.2); bulbL.castShadow = true; bulbL.shadow.mapSize.set(1024, 1024); bulbL.shadow.bias = -0.002; sc.add(bulbL);
  // vapor de la taza
  const steamTex = canvasTex(128, 128, (c, w) => { const g = c.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); g.addColorStop(0, 'rgba(255,255,255,.5)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, w, w); });
  const puffs = [];
  for (let i = 0; i < 8; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: steamTex, transparent: true, depthWrite: false, opacity: 0 })); sc.add(s); puffs.push(s); }
  // polvo en la luz
  const dustG = new THREE.BufferGeometry(), dn = 140, dp = new Float32Array(dn * 3), dr = prng(19);
  for (let i = 0; i < dn; i++) { dp[i * 3] = -4 + dr() * 10; dp[i * 3 + 1] = dr() * 6; dp[i * 3 + 2] = -4 + dr() * 7; }
  dustG.setAttribute('position', new THREE.BufferAttribute(dp, 3));
  const dust = new THREE.Points(dustG, new THREE.PointsMaterial({ color: '#ffe2b0', size: 0.04, transparent: true, opacity: 0.5, depthWrite: false })); sc.add(dust);

  sc.traverse((m) => { if (m.isMesh && m !== floor && m !== wall && m !== wall2 && m !== rug) m.castShadow = true; });
  floor.receiveShadow = true;

  addLabel(set, 'Inversiones · Finanzas · Economía', () => new THREE.Vector3(2.7, 1.45, 1.2), 'l_books', 'light');
  set.spots = { seat: [0, 1.55, 0.05], laptop: [-2.4, 1.2, 1.6], books: [2.7, 1.2, 1.2] };

  set.update = (time) => {
    bulbL.intensity = 26 * S.lamp; shade.material.emissiveIntensity = 0.9 * S.lamp;
    glow.intensity = 4 * S.glow * (0.9 + Math.sin(time * 3) * 0.05);
    puffs.forEach((s, i) => { const ph = (time * 0.35 + i / puffs.length) % 1; s.position.set(2.9 + Math.sin(ph * 6 + i) * 0.08, 1.55 + ph * 1.4, 1.25); s.scale.setScalar(0.25 + ph * 0.5); s.material.opacity = Math.sin(ph * Math.PI) * 0.45 * S.steam * clamp(S.fade); });
    const a = dust.geometry.attributes.position; for (let i = 0; i < dn; i++) { let y = a.getY(i) + 0.0015 + Math.sin(time + i) * 0.0008; if (y > 6) y = 0; a.setY(i, y); } a.needsUpdate = true;
  };
  return set;
}
