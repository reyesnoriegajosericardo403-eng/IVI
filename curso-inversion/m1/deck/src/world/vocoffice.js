// Set «voc»: oficina de la VOC en Ámsterdam (1602). Un comerciante (VALU, en el lienzo de VALU) entrega oro,
// se firma el contrato (título valor) con sello de lacre y la VOC le entrega su acción (título de propiedad).
import { THREE, makeSet, canvasTex, roundRectPath, roundedBox, std, phys, gold, prng, clamp, smooth, back, easeInOut, addLabel, D2R } from './kit.js';
import { miniValu } from './valuModel.js';

// Puntos clave en el mundo (la escena usa estos mismos para colocar a VALU)
export const VOC_SPOTS = { merchant: [-2.3, 0, 2.5], hand: [-1.6, 1.55, 2.55], desk: [1.3, 1.16, 0.3] };

function planks() {
  return canvasTex(1024, 1024, (c, w, h) => {
    const r = prng(9);
    for (let i = 0; i < 8; i++) {
      const y = (i * h) / 8, base = 92 + r() * 26;
      c.fillStyle = `rgb(${base + 40},${base + 8},${base - 30})`; c.fillRect(0, y, w, h / 8);
      for (let k = 0; k < 40; k++) { c.strokeStyle = `rgba(60,30,10,${0.05 + r() * 0.07})`; c.lineWidth = 1 + r() * 2; c.beginPath(); const yy = y + r() * (h / 8); c.moveTo(0, yy); c.bezierCurveTo(w * 0.3, yy + (r() - 0.5) * 8, w * 0.6, yy + (r() - 0.5) * 8, w, yy + (r() - 0.5) * 6); c.stroke(); }
      c.fillStyle = 'rgba(30,14,4,.55)'; c.fillRect(0, y, w, 3);
      const off = r() * w; c.fillRect(off, y, 3, h / 8);
    }
  }, { repeat: true });
}
function vocMonogram(c, x, y, s, col) {
  // monograma VOC: V grande con la O y la C enlazadas
  c.save(); c.translate(x, y); c.strokeStyle = col; c.lineCap = 'round'; c.lineJoin = 'round';
  c.lineWidth = s * 0.13; c.beginPath(); c.moveTo(-s * 0.5, -s * 0.42); c.lineTo(0, s * 0.45); c.lineTo(s * 0.5, -s * 0.42); c.stroke();
  c.lineWidth = s * 0.08; c.beginPath(); c.arc(-s * 0.2, -s * 0.18, s * 0.19, 0, 7); c.stroke();
  c.beginPath(); c.arc(s * 0.22, -s * 0.18, s * 0.19, 0.6, 5.7); c.stroke();
  c.restore();
}
function banner() {
  const t = canvasTex(512, 768, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#E07A22'); g.addColorStop(0.33, '#E07A22'); g.addColorStop(0.33, '#f7f1e3'); g.addColorStop(0.66, '#f7f1e3'); g.addColorStop(0.66, '#22468C'); g.addColorStop(1, '#22468C');
    c.fillStyle = g; c.fillRect(0, 0, w, h);
    c.fillStyle = 'rgba(255,255,255,.12)'; for (let x = 0; x < w; x += 6) c.fillRect(x, 0, 2, h);
    vocMonogram(c, w / 2, h / 2 + 10, 230, '#1b1b22');
    c.fillStyle = '#C9A44A'; c.fillRect(0, h - 26, w, 26);
  });
  const geo = new THREE.PlaneGeometry(1.6, 2.4, 12, 12); const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) * 4) * 0.05);
  geo.computeVertexNormals();
  return new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: t, roughness: 0.85, side: THREE.DoubleSide }));
}
function wallMap() {
  const t = canvasTex(1024, 640, (c, w, h) => {
    c.fillStyle = '#e9d9b6'; c.fillRect(0, 0, w, h);
    const r = prng(4); c.fillStyle = 'rgba(120,80,30,.08)'; for (let i = 0; i < 300; i++) c.fillRect(r() * w, r() * h, 2 + r() * 6, 2 + r() * 6);
    c.fillStyle = '#7c9a6a'; [[200, 220, 140, 120], [330, 330, 90, 200], [560, 230, 220, 130], [760, 380, 130, 90], [880, 460, 80, 50]].forEach(([x, y, a, b]) => { c.beginPath(); c.ellipse(x, y, a, b, 0.3, 0, 7); c.fill(); });
    c.strokeStyle = '#8E3F3F'; c.lineWidth = 5; c.setLineDash([16, 12]); c.beginPath(); c.moveTo(250, 160); c.bezierCurveTo(120, 420, 420, 610, 600, 470); c.bezierCurveTo(720, 380, 820, 470, 900, 470); c.stroke(); c.setLineDash([]);
    c.strokeStyle = '#3a2a1a'; c.lineWidth = 3; c.beginPath(); c.arc(120, 520, 60, 0, 7); c.stroke();
    for (let i = 0; i < 16; i++) { c.beginPath(); c.moveTo(120, 520); c.lineTo(120 + Math.cos(i * 0.39) * 60, 520 + Math.sin(i * 0.39) * 60); c.stroke(); }
    c.fillStyle = '#3a2a1a'; c.font = 'italic 600 40px Fraunces'; c.textAlign = 'center'; c.fillText('Indiae Orientalis', w / 2, 60);
    c.strokeStyle = '#5b3a1e'; c.lineWidth = 18; c.strokeRect(9, 9, w - 18, h - 18);
  });
  return new THREE.Mesh(new THREE.PlaneGeometry(2.6, 1.62), new THREE.MeshStandardMaterial({ map: t, roughness: 0.8 }));
}
// contrato con dos firmas que se dibujan (S.sign1, S.sign2) y título
function sigPath(seed, n = 70) {
  const r = prng(seed), pts = [];
  for (let i = 0; i <= n; i++) { const t = i / n; pts.push([t, Math.sin(t * 22 + r() * 0.4) * 0.28 * (1 - Math.abs(t - 0.4)) + Math.sin(t * 7) * 0.18 + (r() - 0.5) * 0.06]); }
  return pts;
}
const SIG1 = sigPath(3), SIG2 = sigPath(11);
function contractTex(get) {
  return canvasTex(768, 1024, (c, w, h, key) => {
    const [s1, s2] = get();
    c.fillStyle = '#f3e6c8'; c.fillRect(0, 0, w, h);
    const r = prng(2); c.fillStyle = 'rgba(140,100,40,.07)'; for (let i = 0; i < 260; i++) c.fillRect(r() * w, r() * h, 3 + r() * 8, 3 + r() * 8);
    c.strokeStyle = 'rgba(120,80,30,.5)'; c.lineWidth = 4; c.strokeRect(30, 30, w - 60, h - 60);
    c.fillStyle = '#3a1e14'; c.textAlign = 'center'; c.font = '700 52px Fraunces'; c.fillText('CONTRATO', w / 2, 120);
    c.font = 'italic 500 30px Fraunces'; c.fillText('Vereenigde Oostindische Compagnie · 1602', w / 2, 168);
    c.fillStyle = 'rgba(58,30,20,.55)';
    for (let i = 0; i < 11; i++) { const y = 240 + i * 42, len = i === 10 ? 0.5 : 0.92 - (i % 3) * 0.08; c.fillRect(80, y, (w - 160) * len, 6); }
    c.fillStyle = '#3a1e14'; c.font = '600 24px "Open Sans"'; c.textAlign = 'left';
    c.fillText('Inversionista', 80, 920); c.textAlign = 'right'; c.fillText('VOC', w - 80, 920);
    c.fillStyle = 'rgba(58,30,20,.6)'; c.fillRect(80, 880, 260, 3); c.fillRect(w - 340, 880, 260, 3);
    const draw = (P, x0, y0, W, k) => { if (k <= 0) return; c.strokeStyle = '#1d2a55'; c.lineWidth = 5; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); const n = Math.floor(P.length * k); for (let i = 0; i < n; i++) { const [u, v] = P[i]; const x = x0 + u * W, y = y0 + v * 60; i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); };
    draw(SIG1, 90, 850, 240, s1); draw(SIG2, w - 330, 850, 240, s2);
  }, { key: '0,0' });
}
function certTex() {
  return canvasTex(512, 680, (c, w, h) => {
    c.fillStyle = '#FBF4E4'; c.fillRect(0, 0, w, h);
    c.strokeStyle = '#C9A86A'; c.lineWidth = 8; c.strokeRect(16, 16, w - 32, h - 32); c.lineWidth = 2; c.strokeRect(30, 30, w - 60, h - 60);
    c.fillStyle = '#3A1E1B'; c.textAlign = 'center'; c.font = '700 64px Fraunces'; c.fillText('ACCIÓN', w / 2, 130);
    c.font = 'italic 500 24px Fraunces'; c.fillText('Vereenigde Oostindische', w / 2, 180); c.fillText('Compagnie', w / 2, 210);
    c.fillStyle = 'rgba(58,30,20,.5)'; for (let i = 0; i < 6; i++) c.fillRect(80, 280 + i * 40, w - 160 - (i % 2) * 60, 5);
    const g = c.createRadialGradient(w - 120, h - 130, 6, w - 120, h - 130, 58); g.addColorStop(0, '#d0544b'); g.addColorStop(1, '#7a1d18'); c.fillStyle = g; c.beginPath(); c.arc(w - 120, h - 130, 58, 0, 7); c.fill();
    vocMonogram(c, w - 120, h - 128, 62, 'rgba(255,220,200,.8)');
  });
}
function candle() {
  const g = new THREE.Group();
  const holder = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.26, 0.06, 24), gold()); g.add(holder);
  const wax = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.5, 16), std('#f5ecd6', { roughness: 0.6 })); wax.position.y = 0.28; g.add(wax);
  const flame = new THREE.Mesh(new THREE.SphereGeometry(0.05, 12, 10), new THREE.MeshBasicMaterial({ color: '#ffd27a', toneMapped: false })); flame.scale.set(0.8, 1.9, 0.8); flame.position.y = 0.6; g.add(flame);
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: canvasTex(128, 128, (c, w) => { const gr = c.createRadialGradient(w / 2, w / 2, 2, w / 2, w / 2, w / 2); gr.addColorStop(0, 'rgba(255,210,120,.9)'); gr.addColorStop(1, 'rgba(255,160,60,0)'); c.fillStyle = gr; c.fillRect(0, 0, w, w); }), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }));
  glow.scale.setScalar(0.9); glow.position.y = 0.62; g.add(glow);
  const light = new THREE.PointLight('#ffb764', 2.2, 7, 1.6); light.position.y = 0.75; g.add(light);
  g.userData = { flame, glow, light };
  return g;
}

export function makeVoc() {
  const set = makeSet('voc', { fov: 34, shadow: 9, key: 2.6, keyColor: '#ffe0b0', keyPos: [-7, 7, 5], hemi: 0.95, sky: '#fff3e0', ground: '#7a5a3a', rim: 1.0, rimColor: '#9cc8ff', S: { az: -18, el: 7, dist: 10.5, ty: 1.6, tx: 0, drift: 0.5 }, dragK: 0.25 });
  const S = set.S;
  Object.assign(S, { gold: 0, sign1: 0, sign2: 0, stamp: 0, cert: 0, certFly: 0, nod: 0, glow: 0 });
  const sc = set.scene; sc.fog = new THREE.Fog('#f3efe9', 15, 38);
  // piso y paredes
  const pl = planks(); pl.repeat.set(3, 3);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), std('#ffffff', { map: pl, roughness: 0.7 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; sc.add(floor);
  const wallM = std('#e8dcc4', { roughness: 0.95 });
  const back = new THREE.Mesh(new THREE.PlaneGeometry(30, 12), wallM); back.position.set(0, 6, -4); back.receiveShadow = true; sc.add(back);
  const side = new THREE.Mesh(new THREE.PlaneGeometry(20, 12), wallM); side.position.set(-7.5, 6, 4); side.rotation.y = Math.PI / 2; sc.add(side);
  const wain = new THREE.Mesh(new THREE.BoxGeometry(30, 1.4, 0.12), std('#5b3a20', { roughness: 0.7 })); wain.position.set(0, 0.7, -3.94); sc.add(wain);
  for (let i = -7; i <= 7; i++) { const pn = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.9, 0.06), std('#6b4428', { roughness: 0.6 })); pn.position.set(i * 2, 0.72, -3.85); sc.add(pn); }
  const beam = new THREE.Mesh(new THREE.BoxGeometry(30, 0.4, 0.5), std('#4a2e18')); beam.position.set(0, 5.4, -3.8); sc.add(beam);
  // ventana con luz
  const win = new THREE.Group(); win.position.set(-3.6, 3.0, -3.95); sc.add(win);
  const frameM = std('#4a2e18', { roughness: 0.6 });
  const glassM = new THREE.MeshBasicMaterial({ color: '#fff1d2', toneMapped: false });
  const gl = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 2.9), glassM); win.add(gl);
  [[0, 1.5, 2.4, 0.14], [0, -1.5, 2.4, 0.14], [0, 0, 0.1, 2.9], [-1.15, 0, 0.12, 3.1], [1.15, 0, 0.12, 3.1], [0, 0.5, 2.2, 0.06], [0, -0.5, 2.2, 0.06]].forEach(([x, y, w, h]) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.14), frameM); b.position.set(x, y, 0.05); win.add(b); });
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 2.6, 7, 4, 1, true), new THREE.MeshBasicMaterial({ color: '#ffe2a8', transparent: true, opacity: 0.08, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, toneMapped: false }));
  shaft.position.set(-2.6, 2.0, -1.2); shaft.rotation.set(0.55, 0.785, -0.35); sc.add(shaft);
  // estandarte VOC y mapa
  const bn = banner(); bn.position.set(1.4, 3.4, -3.85); sc.add(bn);
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.9, 8), gold()); rod.rotation.z = Math.PI / 2; rod.position.set(1.4, 4.62, -3.8); sc.add(rod);
  const mp = wallMap(); mp.position.set(4.6, 3.2, -3.9); sc.add(mp);
  // estantería con libros de cuentas
  const shelf = new THREE.Group(); shelf.position.set(6.2, 0, -3.2); sc.add(shelf);
  const wood = std('#5b3a20', { roughness: 0.65 });
  [0.9, 1.9, 2.9, 3.9].forEach((y) => { const b = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.1, 0.8), wood); b.position.y = y; shelf.add(b); });
  [-1.2, 1.2].forEach((x) => { const s = new THREE.Mesh(new THREE.BoxGeometry(0.1, 4.2, 0.8), wood); s.position.set(x, 2.1, 0); shelf.add(s); });
  const rb = prng(12), bookCols = ['#7a2a24', '#2f4a3a', '#6b4a2a', '#26364f', '#8a6a3a'];
  [0.95, 1.95, 2.95].forEach((y) => { let x = -1.05; while (x < 1.0) { const w = 0.12 + rb() * 0.1, h = 0.55 + rb() * 0.3; const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.6), std(bookCols[Math.floor(rb() * 5)], { roughness: 0.7 })); b.position.set(x + w / 2, y + 0.05 + h / 2, 0); b.rotation.z = rb() < 0.15 ? 0.15 : 0; shelf.add(b); x += w + 0.02; } });
  // escritorio
  const desk = new THREE.Group(); desk.position.set(1.3, 0, 0.3); sc.add(desk);
  const top = new THREE.Mesh(roundedBox(3.6, 0.14, 1.8, 0.05), std('#6b3d22', { roughness: 0.5 })); top.position.y = 1.09; desk.add(top);
  const baize = new THREE.Mesh(new THREE.PlaneGeometry(3.1, 1.4), std('#2f5a3e', { roughness: 0.95 })); baize.rotation.x = -Math.PI / 2; baize.position.y = 1.165; desk.add(baize);
  const front = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.9, 0.08), std('#5b3420', { roughness: 0.6 })); front.position.set(0, 0.6, 0.82); desk.add(front);
  [-1.2, 0, 1.2].forEach((x) => { const pn = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.6, 0.04), std('#6b4428')); pn.position.set(x, 0.6, 0.87); desk.add(pn); const k = new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 8), gold()); k.position.set(x, 0.6, 0.91); desk.add(k); });
  [[-1.7, -0.8], [1.7, -0.8], [-1.7, 0.8], [1.7, 0.8]].forEach(([x, z]) => { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 1.04, 10), wood); l.position.set(x, 0.52, z); desk.add(l); });
  // libro mayor, tintero, pluma, vela, monedas
  const ledger = new THREE.Group(); ledger.position.set(1.0, 1.18, -0.45); ledger.rotation.y = -0.12; desk.add(ledger);
  const pagesT = canvasTex(512, 320, (c, w, h) => { c.fillStyle = '#f3e6c8'; c.fillRect(0, 0, w, h); c.fillStyle = 'rgba(58,30,20,.5)'; for (let s = 0; s < 2; s++) for (let i = 0; i < 9; i++) c.fillRect(30 + s * 256, 40 + i * 28, 190 - (i % 3) * 30, 4); c.fillStyle = 'rgba(0,0,0,.15)'; c.fillRect(w / 2 - 2, 0, 4, h); });
  const pages = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.08, 0.78), [std('#e9dcc0'), std('#e9dcc0'), new THREE.MeshStandardMaterial({ map: pagesT, roughness: 0.8 }), std('#e9dcc0'), std('#e9dcc0'), std('#e9dcc0')]); ledger.add(pages);
  const cover = new THREE.Mesh(new THREE.BoxGeometry(1.28, 0.04, 0.84), std('#5a2018', { roughness: 0.6 })); cover.position.y = -0.05; ledger.add(cover);
  const ink = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.16, 16), phys('#111a2a', { roughness: 0.1, clearcoat: 1 })); ink.position.set(-0.9, 1.25, -0.45); desk.add(ink);
  const quill = new THREE.Group(); desk.add(quill);
  const qs = new THREE.Shape(); qs.moveTo(0, 0); qs.quadraticCurveTo(0.12, 0.45, 0.04, 0.95); qs.quadraticCurveTo(-0.1, 0.45, 0, 0);
  const qgeo = new THREE.ExtrudeGeometry(qs, { depth: 0.008, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.008, bevelSegments: 1 });
  const qf = new THREE.Mesh(qgeo, std('#f6f1e4', { roughness: 0.9, side: THREE.DoubleSide })); qf.position.y = 0.08; quill.add(qf);
  const nib = new THREE.Mesh(new THREE.ConeGeometry(0.018, 0.12, 6), std('#2a2a2a')); nib.rotation.x = Math.PI; nib.position.y = 0.03; quill.add(nib);
  const cnd = candle(); cnd.position.set(-1.35, 1.17, -0.55); desk.add(cnd);
  const coinsG = new THREE.Group(); coinsG.position.set(-1.3, 1.17, 0.38); desk.add(coinsG);
  for (let i = 0; i < 6; i++) { const cn = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.035, 20), gold()); cn.position.set((i % 2) * 0.04, 0.02 + i * 0.036, 0); coinsG.add(cn); }
  // contrato + sello + certificado
  let sig = [0, 0];
  const ctex = contractTex(() => sig);
  const contract = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 1.2), new THREE.MeshStandardMaterial({ map: ctex, roughness: 0.85 }));
  contract.rotation.x = -Math.PI / 2; contract.rotation.z = 0.08; contract.position.set(-0.15, 1.172, 0.12); desk.add(contract);
  const seal = new THREE.Group(); seal.position.set(0.18, 1.18, 0.52); desk.add(seal);
  const wax = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.13, 0.03, 24), phys('#9e1f1a', { roughness: 0.35, clearcoat: 0.6 })); seal.add(wax);
  const stamp = new THREE.Group(); desk.add(stamp);
  const sBase = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.08, 20), gold()); stamp.add(sBase);
  const sHandle = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.06, 0.38, 12), std('#3b2416', { roughness: 0.5 })); sHandle.position.y = 0.22; stamp.add(sHandle);
  const sKnob = new THREE.Mesh(new THREE.SphereGeometry(0.08, 12, 10), std('#3b2416')); sKnob.position.y = 0.44; stamp.add(sKnob);
  const cert = new THREE.Mesh(new THREE.PlaneGeometry(0.75, 1.0), new THREE.MeshStandardMaterial({ map: certTex(), roughness: 0.8, side: THREE.DoubleSide })); sc.add(cert);
  // lingotes
  const barGeo = new THREE.CylinderGeometry(0.17, 0.25, 0.16, 4, 1); barGeo.rotateY(Math.PI / 4); barGeo.scale(1.5, 1, 0.68);
  const bars = [0, 1, 2].map(() => { const b = new THREE.Mesh(barGeo, gold()); b.castShadow = true; sc.add(b); return b; });
  const stackAt = [[0.98, 1.25, 0.48], [1.42, 1.25, 0.48], [1.2, 1.41, 0.48]].map((p) => new THREE.Vector3(p[0] + desk.position.x, p[1], p[2] + desk.position.z));
  const from = new THREE.Vector3(...VOC_SPOTS.hand);
  // funcionario VOC (VALU con sombrero de ala ancha y golilla)
  const clerk = miniValu({ outfit: 'clerk', shadows: true, seg: 40 });
  clerk.root.scale.setScalar(0.52); clerk.root.position.set(1.7, 0, -1.05); clerk.root.rotation.y = -0.35; sc.add(clerk.root);
  const chair = new THREE.Group(); chair.position.set(1.7, 0, -1.6); sc.add(chair);
  const cb = new THREE.Mesh(roundedBox(1.2, 1.8, 0.16, 0.06), std('#4a2a18', { roughness: 0.5 })); cb.position.y = 1.6; chair.add(cb);
  const cbT = new THREE.Mesh(new THREE.BoxGeometry(1.0, 1.2, 0.04), std('#7a2a24', { roughness: 0.9 })); cbT.position.set(0, 1.6, 0.09); chair.add(cbT);
  sc.traverse((m) => { if (m.isMesh && m !== floor && m !== back && m !== side && !Array.isArray(m.material) && m.material.blending !== THREE.AdditiveBlending && !m.material.isMeshBasicMaterial) { m.castShadow = true; m.receiveShadow = true; } });
  shaft.castShadow = false; gl.castShadow = false;

  // etiquetas
  addLabel(set, 'Oro del comerciante', () => bars[2].position.clone().add(new THREE.Vector3(0.1, 0.42, 0.3)), 'l_gold', 'light');
  addLabel(set, 'Títulos valor<small>el contrato que deja el trato por escrito</small>', () => desk.localToWorld(new THREE.Vector3(-0.1, 1.18, 0.78)), 'l_contract', 'light', { ay: 0, dy: 18 });
  addLabel(set, 'Título de propiedad<small>la acción</small>', () => cert.position.clone().add(new THREE.Vector3(0, 0.75, 0)), 'l_cert', 'light');

  const tmp = new THREE.Vector3(), mid = new THREE.Vector3();
  const sig1End = new THREE.Vector3(), quillHome = new THREE.Vector3(-0.75, 1.28, -0.35);
  set.update = (time) => {
    // vela
    const fl = 1 + Math.sin(time * 17) * 0.05 + Math.sin(time * 7.3) * 0.06;
    cnd.userData.flame.scale.set(0.8, 1.9 * fl, 0.8); cnd.userData.light.intensity = 2.2 * fl; cnd.userData.glow.material.opacity = 0.75 + 0.2 * Math.sin(time * 11);
    // oro: vuela del comerciante al escritorio, uno tras otro
    bars.forEach((b, i) => {
      const k = easeInOut(clamp(S.gold * 1.5 - i * 0.25));
      b.visible = S.gold > 0.001;
      mid.copy(from).lerp(stackAt[i], 0.5); mid.y += 1.4;
      // curva cuadrática
      tmp.copy(from).multiplyScalar((1 - k) * (1 - k)).addScaledVector(mid, 2 * (1 - k) * k).addScaledVector(stackAt[i], k * k);
      b.position.copy(tmp); b.rotation.set(0, (1 - k) * 2.5 + 0.08 * i, (1 - k) * 1.2);
      b.scale.setScalar(k < 0.02 ? Math.max(0.001, k * 50) : 1);
    });
    // firmas
    const key = `${S.sign1.toFixed(2)},${S.sign2.toFixed(2)}`;
    if (key !== ctex.userData.job.key) { sig = [S.sign1, S.sign2]; ctex.userData.job.redraw(key); }
    // pluma: va a la firma activa
    const active = S.sign1 > 0 && S.sign1 < 1 ? [SIG1, S.sign1, 90] : S.sign2 > 0 && S.sign2 < 1 ? [SIG2, S.sign2, 438] : null;
    if (active) {
      const [P, k, x0] = active; const [u, v] = P[Math.min(P.length - 1, Math.floor(P.length * k))];
      tmp.set(((x0 + u * 240) / 768 - 0.5) * 0.9, (0.5 - (850 + v * 60) / 1024) * 1.2, 0);
      contract.localToWorld(tmp); desk.worldToLocal(tmp);
      quill.position.copy(tmp); quill.position.y += 0.01; quill.rotation.set(-0.45, 0, -0.35 + Math.sin(time * 30) * 0.03);
    } else { quill.position.copy(quillHome); quill.rotation.set(-0.2, 0.3, -0.5); }
    // sello: baja, golpea y deja el lacre
    const st = S.stamp, down = st < 0.5 ? smooth(0, 0.5, st) : 1 - smooth(0.6, 1, st);
    stamp.visible = st > 0.001 && st < 0.999;
    stamp.position.set(0.18, 1.2 + (1 - down) * 0.6, 0.52);
    wax.visible = st > 0.45; wax.scale.set(1, 1, 1);
    // certificado: se levanta del escritorio y vuela al comerciante
    cert.visible = S.cert > 0.001;
    const c0 = desk.localToWorld(tmp.set(0.85, 1.19, 0.2)).clone(), c1 = desk.localToWorld(new THREE.Vector3(0.6, 2.4, 0.6)), c2 = new THREE.Vector3(VOC_SPOTS.hand[0] + 0.6, 2.2, VOC_SPOTS.hand[2]);
    const up = easeInOut(clamp(S.cert)), fly = easeInOut(clamp(S.certFly));
    const pA = c0.clone().lerp(c1, up), p = pA.lerp(c2, fly);
    cert.position.copy(p); cert.position.y += Math.sin(time * 2) * 0.03 * up;
    cert.rotation.set(-Math.PI / 2 * (1 - up), (0.5 - fly * 0.9) * up, Math.sin(time * 1.5) * 0.05 * up);
    cert.scale.setScalar(Math.max(0.001, 0.6 + up * 0.4 - fly * 0.25));
    // funcionario
    clerk.headPivot.rotation.x = Math.sin(clamp(S.nod) * Math.PI * 4) * 0.15 * (S.nod < 1 ? 1 : 0);
    clerk.headPivot.rotation.y = -0.2 + Math.sin(time * 0.7) * 0.15;
    const writing = (S.sign2 > 0 && S.sign2 < 1) ? 1 : 0, stamping = st > 0.001 && st < 0.999 ? down : 0;
    clerk.armR.rotation.z = 0.157 + 0.9 * writing + Math.sin(time * 18) * 0.08 * writing + 1.1 * stamping + 1.3 * up * (1 - fly) * (S.cert < 1 ? 1 : 0.4);
    clerk.armL.rotation.z = -0.157 - Math.max(0, Math.sin(time * 2.2)) * 0.12;
    clerk.inner.position.y = Math.sin(time * 2.1) * 0.02;
  };
  set.parts = { desk, contract, cert, clerk, bars };
  return set;
}
