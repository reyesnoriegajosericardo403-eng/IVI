// Set «cinema»: la sala donde se proyecta «la película» de La Espiga (Estado de Resultados).
// Siempre es de noche (terciopelo, butacas, haz del proyector). Parámetros: curt (telón 0 cerrado · 1 abierto),
// screen (brillo de la pantalla), frame (cuadro que proyecta: 0 luz · 1 título · 2 reparto · 3 cascada · 4 fin · 5 créditos),
// beam (haz y polvo), clap (claqueta 0 abierta · 1 cerrada), clapOn, crowd (público), house (luces de sala)
import { THREE, makeSet, canvasTex, roundRectPath, roundedBox, std, phys, clamp, back, prng } from './kit.js';
import { FT, FS } from './props.js';
import { miniValu } from './valuModel.js';

export const CINE_CAM = {
  hall: { az: 0, el: 7, dist: 23, tx: 0, ty: 4.4, tz: -2.5, shift: 0 },
  screen: { az: 0, el: 1, dist: 16.5, tx: 0, ty: 5.2, tz: -9.9, shift: 0 },
  low: { az: -14, el: 4, dist: 15, tx: -0.5, ty: 3.6, tz: 1, shift: 0 },
  seats: { az: -28, el: 14, dist: 15, tx: 0.5, ty: 2.4, tz: 5, shift: 0 },
};

function wheatIcon(c, x, y, s, col) {
  c.save(); c.translate(x, y); c.strokeStyle = col; c.fillStyle = col; c.lineWidth = 5 * s;
  c.beginPath(); c.moveTo(0, 60 * s); c.lineTo(0, -60 * s); c.stroke();
  for (let i = 0; i < 5; i++) { [-1, 1].forEach((d) => { c.save(); c.translate(0, -48 * s + i * 22 * s); c.rotate(d * 0.55); c.beginPath(); c.ellipse(d * 12 * s, 0, 13 * s, 6 * s, 0, 0, 7); c.fill(); c.restore(); }); }
  c.restore();
}
function drawFrame(c, W, H, f) {
  const g = c.createRadialGradient(W / 2, H / 2, 40, W / 2, H / 2, W * 0.7); g.addColorStop(0, '#fff8ec'); g.addColorStop(1, '#e8dccb');
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.textAlign = 'center'; c.textBaseline = 'middle';
  if (f === 1) {
    c.fillStyle = '#1b0c06'; c.fillRect(0, 0, W, H);
    const v = c.createRadialGradient(W / 2, H / 2, 10, W / 2, H / 2, W * 0.6); v.addColorStop(0, 'rgba(217,164,65,.28)'); v.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = v; c.fillRect(0, 0, W, H);
    wheatIcon(c, W / 2, H * 0.27, 1.1, '#D9A441');
    c.fillStyle = '#FFE2A6'; c.font = FT(150); c.fillText('La Espiga', W / 2, H * 0.58);
    c.fillStyle = 'rgba(255,226,166,.75)'; c.font = FS(40, 600); c.fillText('una película en dos años · Año 1 y Año 2', W / 2, H * 0.78);
  } else if (f === 2) {
    c.fillStyle = '#10060a'; c.fillRect(0, 0, W, H);
    c.fillStyle = '#FFE2A6'; c.font = FT(120); c.fillText('El reparto', W / 2, H * 0.4);
    c.fillStyle = 'rgba(255,226,166,.7)'; c.font = FS(38, 600); c.fillText('seis palabras clave · cada una en su escena', W / 2, H * 0.62);
  } else if (f === 3) {
    c.fillStyle = '#12070b'; c.fillRect(0, 0, W, H);
    const rows = [['Ventas', 1, '#E0457E'], ['− costo', 0.425, '#D9A441'], ['− gastos de operación', 0.192, '#1A84C4'], ['− banco', 0.171, '#2d7fc4'], ['− gobierno', 0.12, '#a8324a']];
    rows.forEach(([t, w, col], i) => { const y = 90 + i * 104; c.fillStyle = col; roundRectPath(c, 420, y, (W - 520) * w, 70, 16); c.fill(); c.fillStyle = '#fff'; c.font = FS(36, 800); c.textAlign = 'right'; c.fillText(t, 395, y + 36); });
    c.textAlign = 'left'; c.fillStyle = '#7CFFB0'; c.font = FT(46); c.fillText('= utilidad neta', 420 + (W - 520) * 0.12 + 24, 90 + 4 * 104 + 38);
  } else if (f === 4) {
    c.fillStyle = '#0b0507'; c.fillRect(0, 0, W, H);
    c.fillStyle = '#FFE2A6'; c.font = FT(200); c.fillText('FIN', W / 2, H * 0.5);
  } else if (f === 5) {
    c.fillStyle = '#0b0507'; c.fillRect(0, 0, W, H);
    c.fillStyle = '#FFE2A6'; c.font = FT(96); c.fillText('Créditos', W / 2, H * 0.34);
    c.fillStyle = 'rgba(255,226,166,.75)'; c.font = FS(36, 600); c.fillText('el reparto completo · en una línea cada uno', W / 2, H * 0.56);
    wheatIcon(c, W / 2, H * 0.8, 0.6, '#D9A441');
  }
}
function beamMat() {
  return new THREE.ShaderMaterial({
    uniforms: { col: { value: new THREE.Color('#fff1d6') }, op: { value: 0 } },
    vertexShader: 'varying float vY; varying vec3 vN; varying vec3 vV; void main(){ vY = uv.y; vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }',
    fragmentShader: 'uniform vec3 col; uniform float op; varying float vY; varying vec3 vN; varying vec3 vV; void main(){ float e = pow(abs(dot(vN, vV)), 1.5); float a = op * e * (0.25 + 0.75 * vY); gl_FragColor = vec4(col * a, a); }',
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
  });
}
function curtain(w, h, flip) {
  const geo = new THREE.PlaneGeometry(w, h, 80, 1), p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i); p.setZ(i, Math.sin((x + w / 2) * 3.1) * 0.22 + Math.sin((x + w / 2) * 7.3) * 0.05); }
  geo.computeVertexNormals();
  const tex = canvasTex(256, 512, (c, W, H) => { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#5a0a16'); g.addColorStop(0.15, '#8e1526'); g.addColorStop(1, '#6a0d1b'); c.fillStyle = g; c.fillRect(0, 0, W, H); c.fillStyle = '#D9A441'; c.fillRect(0, H - 18, W, 8); });
  const m = new THREE.Mesh(geo, new THREE.MeshPhysicalMaterial({ map: tex, roughness: 0.75, sheen: 1, sheenColor: new THREE.Color('#ff7a8a'), sheenRoughness: 0.5, side: THREE.DoubleSide }));
  m.position.x = flip ? -w / 2 : w / 2;
  const g = new THREE.Group(); g.add(m); return g;
}
function seat(col) {
  const g = new THREE.Group(), m = phys(col, { roughness: 0.7, sheen: 0.6, sheenColor: new THREE.Color('#ff8a9a') });
  const b = new THREE.Mesh(roundedBox(0.95, 1.05, 0.2, 0.08), m); b.position.set(0, 0.95, 0.32); b.rotation.x = 0.12; g.add(b);
  const s = new THREE.Mesh(roundedBox(0.95, 0.2, 0.8, 0.08), m); s.position.set(0, 0.48, 0); g.add(s);
  [-0.52, 0.52].forEach((x) => { const a = new THREE.Mesh(roundedBox(0.1, 0.6, 0.85, 0.04), std('#2a1016')); a.position.set(x, 0.42, 0.05); g.add(a); });
  return g;
}
function clapper() {
  const g = new THREE.Group();
  const slate = canvasTex(512, 340, (c, W, H) => {
    c.fillStyle = '#16181c'; c.fillRect(0, 0, W, H); c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 4;
    [[20, 20, W - 40, 90], [20, 120, (W - 40) / 2, 90], [20 + (W - 40) / 2, 120, (W - 40) / 2, 90], [20, 220, W - 40, 100]].forEach(([x, y, w, h]) => c.strokeRect(x, y, w, h));
    c.fillStyle = '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.font = FT(54); c.fillText('LA ESPIGA', W / 2, 66); c.font = FS(30, 800); c.fillText('ESCENA 1', 20 + (W - 40) / 4, 166); c.fillText('TOMA 1', 20 + (3 * (W - 40)) / 4, 166);
    c.font = FS(28, 700); c.fillText('Estado de Resultados · Año 2', W / 2, 270);
  });
  const stripes = canvasTex(512, 64, (c, W, H) => { c.fillStyle = '#f5f5f5'; c.fillRect(0, 0, W, H); c.fillStyle = '#16181c'; for (let i = -1; i < 10; i++) { c.beginPath(); c.moveTo(i * 64, H); c.lineTo(i * 64 + 32, 0); c.lineTo(i * 64 + 64, 0); c.lineTo(i * 64 + 32, H); c.fill(); } });
  const board = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.6, 0.08), [std('#16181c'), std('#16181c'), std('#16181c'), std('#16181c'), new THREE.MeshStandardMaterial({ map: slate, roughness: 0.6 }), std('#16181c')]); g.add(board);
  const base = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.26, 0.1), [std('#16181c'), std('#16181c'), std('#16181c'), std('#16181c'), new THREE.MeshStandardMaterial({ map: stripes }), std('#16181c')]); base.position.y = 0.93; g.add(base);
  const hinge = new THREE.Group(); hinge.position.set(-1.2, 1.08, 0); g.add(hinge);
  const stick = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.26, 0.1), [std('#16181c'), std('#16181c'), std('#16181c'), std('#16181c'), new THREE.MeshStandardMaterial({ map: stripes }), std('#16181c')]); stick.position.set(1.2, 0.13, 0); hinge.add(stick);
  g.userData.hinge = hinge;
  return g;
}
function popcorn() {
  const g = new THREE.Group();
  const t = canvasTex(256, 128, (c, W, H) => { for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? '#ffffff' : '#D9434F'; c.fillRect(i * 32, 0, 32, H); } });
  const b = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.22, 0.7, 24, 1, true), new THREE.MeshStandardMaterial({ map: t, side: THREE.DoubleSide })); b.position.y = 0.35; g.add(b);
  const r = prng(5), pm = std('#fff3c8', { roughness: 0.8 });
  for (let i = 0; i < 22; i++) { const k = new THREE.Mesh(new THREE.IcosahedronGeometry(0.07 + r() * 0.04, 0), pm); const a = r() * 6.28, rr = r() * 0.26; k.position.set(Math.cos(a) * rr, 0.68 + r() * 0.16, Math.sin(a) * rr); g.add(k); }
  return g;
}

export function makeCinema() {
  const set = makeSet('cinema', { fov: 30, shadow: 0, key: 1.0, keyColor: '#cfdcff', keyPos: [0, 9, -14], hemi: 0.45, sky: '#7a5a72', ground: '#1a0810', rim: 0.9, rimColor: '#ff9a7a', fog: ['#12060c', 34, 80], S: { ...CINE_CAM.hall, drift: 0.7 }, dragK: 0.25 });
  set.noNight = true;
  const S = set.S, sc = set.scene;
  Object.assign(S, { curt: 0, screen: 0.4, frame: 0, beam: 0, clap: 0, clapOn: 0, crowd: 1, house: 1 });
  const carpetT = canvasTex(512, 512, (c, w) => { c.fillStyle = '#3a0e18'; c.fillRect(0, 0, w, w); c.strokeStyle = 'rgba(217,164,65,.16)'; c.lineWidth = 3; for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { c.beginPath(); c.arc(i * 64 + 32, j * 64 + 32, 18, 0, 7); c.stroke(); } }, { repeat: true });
  carpetT.repeat.set(10, 10);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(40, 60), new THREE.MeshStandardMaterial({ map: carpetT, roughness: 0.95 })); floor.rotation.x = -Math.PI / 2; floor.position.z = 8; sc.add(floor);
  const velvet = std('#4a0f1d', { roughness: 0.85 });
  const back = new THREE.Mesh(new THREE.PlaneGeometry(40, 22), std('#2a0a12', { roughness: 0.9 })); back.position.set(0, 9, -10.6); sc.add(back);
  [-1, 1].forEach((sd) => {
    const w = new THREE.Mesh(new THREE.PlaneGeometry(40, 18), velvet); w.position.set(sd * 12, 8, 8); w.rotation.y = -sd * Math.PI / 2; sc.add(w);
    for (let i = 0; i < 4; i++) {
      const sconce = new THREE.Mesh(new THREE.SphereGeometry(0.4, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: '#ffd9a0', emissive: '#ffb35a', emissiveIntensity: 1.2 })); sconce.rotation.x = Math.PI; sconce.position.set(sd * 11.9, 5.5, -4 + i * 6); sc.add(sconce);
      const halo = new THREE.Mesh(new THREE.PlaneGeometry(3, 3), new THREE.MeshBasicMaterial({ map: canvasTex(128, 128, (c, W) => { const g = c.createRadialGradient(W / 2, W / 2, 2, W / 2, W / 2, W / 2); g.addColorStop(0, 'rgba(255,190,110,.55)'); g.addColorStop(1, 'rgba(255,190,110,0)'); c.fillStyle = g; c.fillRect(0, 0, W, W); }), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false })); halo.position.set(sd * 11.85, 5.8, -4 + i * 6); halo.rotation.y = -sd * Math.PI / 2; sc.add(halo);
      sconce.userData.halo = halo;
    }
    const ex = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 0.5), new THREE.MeshBasicMaterial({ map: canvasTex(256, 90, (c, W, H) => { c.fillStyle = '#0d5a2c'; c.fillRect(0, 0, W, H); c.fillStyle = '#d8ffe6'; c.font = FS(54, 800); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('SALIDA', W / 2, H / 2 + 2); }), toneMapped: false })); ex.position.set(sd * 11.9, 3.4, -8.5); ex.rotation.y = -sd * Math.PI / 2; sc.add(ex);
  });
  // escenario, marco dorado y pantalla
  const stage = new THREE.Mesh(roundedBox(20, 1.0, 3.2, 0.1), std('#2a0d14', { roughness: 0.6 })); stage.position.set(0, 0.5, -9.2); sc.add(stage);
  const gold = phys('#C9922E', { metalness: 0.85, roughness: 0.35 });
  const frameTop = new THREE.Mesh(roundedBox(18.6, 0.55, 0.5, 0.18), gold); frameTop.position.set(0, 9.0, -10.1); sc.add(frameTop);
  [-1, 1].forEach((sd) => { const col = new THREE.Mesh(roundedBox(0.55, 8.2, 0.5, 0.18), gold); col.position.set(sd * 9.0, 5.0, -10.1); sc.add(col); });
  const scrTex = canvasTex(1600, 680, (c, W, H, key) => drawFrame(c, W, H, key || 0), { key: 0 });
  const scrMat = new THREE.MeshBasicMaterial({ map: scrTex, toneMapped: false });
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(15.6, 6.63), scrMat); screen.position.set(0, 5.2, -10.2); sc.add(screen);
  const spill = new THREE.Mesh(new THREE.PlaneGeometry(26, 14), new THREE.MeshBasicMaterial({ map: canvasTex(256, 128, (c, W, H) => { const g = c.createRadialGradient(W / 2, H / 2, 10, W / 2, H / 2, W / 2); g.addColorStop(0, 'rgba(255,240,220,.35)'); g.addColorStop(1, 'rgba(255,240,220,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H); }), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false })); spill.position.set(0, 5.2, -10.45); sc.add(spill);
  // telón
  const cl = curtain(9.6, 8.6, false), cr = curtain(9.6, 8.6, true);
  cl.position.set(-9.3, 5.05, -9.6); cr.position.set(9.3, 5.05, -9.6); sc.add(cl, cr);
  const valance = curtain(19.6, 1.4, false); valance.position.set(-9.8, 9.0, -9.5); sc.add(valance);
  // butacas con público
  const r = prng(9), crowd = [];
  for (let row = 0; row < 6; row++) {
    const z = -2.2 + row * 2.0, y = row * 0.38;
    if (row > 0) { const riser = new THREE.Mesh(new THREE.BoxGeometry(22, y, 2.0), std('#2a0a12', { roughness: 0.9 })); riser.position.set(0, y / 2, z); sc.add(riser); }
    for (let k = 0; k < 12; k++) {
      const x = -6.6 + k * 1.1 + (k >= 6 ? 1.0 : 0);
      const st = seat(row % 2 ? '#8e1526' : '#7a1020'); st.position.set(x, y, z); sc.add(st);
      if (r() < 0.42) { const v = miniValu({ seg: 18 }); v.root.scale.setScalar(2.05 / 4.82); v.root.position.set(x, y + 0.12, z - 0.05); v.root.rotation.y = Math.PI + (r() - 0.5) * 0.3; sc.add(v.root); crowd.push({ v, ph: r() * 6, base: y + 0.12 }); }
    }
  }
  const pop = popcorn(); pop.position.set(-0.5, 0.9, 1.9); sc.add(pop);
  // proyector y haz de luz
  const projector = new THREE.Group(); projector.position.set(0, 7.6, 15.5); sc.add(projector);
  const pb = new THREE.Mesh(roundedBox(1.4, 0.9, 1.8, 0.12), phys('#23262c', { metalness: 0.5, roughness: 0.4 })); projector.add(pb);
  const lensM = new THREE.MeshStandardMaterial({ color: '#fff3d6', emissive: '#fff0cc', emissiveIntensity: 0 });
  const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.3, 0.4, 24), lensM); lens.rotation.x = Math.PI / 2; lens.position.z = -1.05; projector.add(lens);
  const reels = [-0.5, 0.6].map((z) => { const rl = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.1, 32), std('#3a3f46', { metalness: 0.6 })); rl.rotation.z = Math.PI / 2; rl.position.set(0, 1.05, z); projector.add(rl); return rl; });
  const from = new THREE.Vector3(0, 7.6, 14.4), to = new THREE.Vector3(0, 5.2, -10.1), len = from.distanceTo(to);
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(4.6, 0.22, len, 40, 1, true), beamMat()); beam.position.copy(from).add(to).multiplyScalar(0.5);
  beam.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), to.clone().sub(from).normalize()); beam.renderOrder = 6; sc.add(beam);
  // polvo dentro del haz
  const N = 260, pos = new Float32Array(N * 3), seed = [];
  for (let i = 0; i < N; i++) { const t = r(), a = r() * 6.28, rr = Math.sqrt(r()); seed.push([t, a, rr, r()]); }
  const dustGeo = new THREE.BufferGeometry(); dustGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const dustMat = new THREE.PointsMaterial({ size: 0.09, map: canvasTex(64, 64, (c, W) => { const g = c.createRadialGradient(W / 2, W / 2, 0, W / 2, W / 2, W / 2); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, W, W); }), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0, color: '#ffe9c4' });
  const dust = new THREE.Points(dustGeo, dustMat); sc.add(dust);
  // claqueta
  const clap = clapper(); clap.position.set(-5.4, 3.6, 7.5); clap.rotation.y = 0.25; sc.add(clap);

  let cur = -1;
  const _p = new THREE.Vector3();
  set.update = (time) => {
    const f = Math.round(S.frame); if (f !== cur) { cur = f; scrTex.userData.job.redraw(f); }
    const sb = clamp(S.screen); scrMat.color.setScalar(0.12 + sb * 0.88); spill.material.opacity = sb;
    const cu = clamp(S.curt); cl.scale.x = cr.scale.x = 1 - cu * 0.78; cl.position.x = -9.3 - cu * 0.6; cr.position.x = 9.3 + cu * 0.6;
    const bm = clamp(S.beam); beam.material.uniforms.op.value = bm * (0.42 + Math.sin(time * 23) * 0.02); lensM.emissiveIntensity = bm * 3; beam.visible = bm > 0.01;
    reels.forEach((rl, i) => { rl.rotation.x = time * (i ? 2.2 : 1.6) * bm; });
    dustMat.opacity = bm * 0.85; dust.visible = bm > 0.01;
    if (dust.visible) for (let i = 0; i < N; i++) { const [t0, a, rr, sp] = seed[i]; const t = (t0 + time * 0.006 * (0.5 + sp)) % 1; const rad = 0.22 + (4.6 - 0.22) * (1 - t) * rr * 0.9; _p.lerpVectors(from, to, t); pos[i * 3] = _p.x + Math.cos(a + time * 0.1 * sp) * rad; pos[i * 3 + 1] = _p.y + Math.sin(a + time * 0.1 * sp) * rad * 0.8; pos[i * 3 + 2] = _p.z; }
    if (dust.visible) dustGeo.attributes.position.needsUpdate = true;
    const co = clamp(S.clapOn); clap.visible = co > 0.01; if (clap.visible) { clap.scale.setScalar(Math.max(0.001, back(co))); clap.userData.hinge.rotation.z = (1 - clamp(S.clap)) * 0.55; }
    const cw = clamp(S.crowd); crowd.forEach(({ v, ph, base }) => { v.root.visible = cw > 0.01; v.root.position.y = base + Math.max(0, Math.sin(time * 1.3 + ph)) * 0.03; v.head.rotation.z = Math.sin(time * 0.7 + ph) * 0.06; });
    const hs = clamp(S.house); set.hemi.intensity = 0.18 + hs * 0.35; set.rim.intensity = 0.4 + hs * 0.6; set.key.intensity = 0.5 + sb * 0.9;
  };
  return set;
}
