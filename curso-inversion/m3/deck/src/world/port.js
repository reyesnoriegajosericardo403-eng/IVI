// Set «port»: una importación desde México. Empresa (MX) → casa de cambio (MXN→USD) → proveedor; el barco zarpa.
// S.mx empresa · S.need debe pagar en dólares · S.conv conversión · S.hedge tipo de cambio cubierto · S.pay paga · S.sail zarpa
import { THREE, makeSet, canvasTex, roundRectPath, std, phys, clamp, smooth, back, addLabel } from './kit.js';
import { miniValu } from './valuModel.js';
import { warehouse, tower, coin, FT, FS } from './props.js';

const MX = new THREE.Vector3(-6.6, 0, 1.2), EX = new THREE.Vector3(6.6, 0, 1.2), BOOTH = new THREE.Vector3(0, 0, 0.6);

function ship() {
  const g = new THREE.Group();
  const hs = new THREE.Shape(); hs.moveTo(-2.2, 0.5); hs.lineTo(2.4, 0.5); hs.lineTo(1.9, -0.35); hs.lineTo(-1.9, -0.35); hs.closePath();
  const hull = new THREE.Mesh(new THREE.ExtrudeGeometry(hs, { depth: 1.3, bevelEnabled: false }), std('#1A4C7A', { roughness: 0.5 })); hull.position.z = -0.65; g.add(hull);
  const deck = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.08, 1.3), std('#e9eef2')); deck.position.y = 0.52; g.add(deck);
  const cab = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.9, 1.0), std('#ffffff')); cab.position.set(-1.6, 1.0, 0); g.add(cab);
  const fun = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 0.6, 16), std('#E8632F')); fun.position.set(-1.6, 1.7, 0); g.add(fun);
  const cols = ['#E8632F', '#2F8FD8', '#2E8B57', '#C9A227', '#7B5CC4', '#E0457E'];
  const boxes = cols.map((c, i) => { const b = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.45, 0.55), std(c, { roughness: 0.6 })); b.position.set(-0.5 + (i % 3) * 0.92, 0.79 + Math.floor(i / 3) * 0.47, (i % 2 ? 0.28 : -0.28)); g.add(b); return b; });
  g.userData.boxes = boxes;
  return g;
}

export function makePort() {
  const set = makeSet('port', { fov: 32, shadow: 14, key: 1.8, keyPos: [4, 13, 9], hemi: 1.1, sky: '#ffffff', ground: '#c9d6e0', rim: 1.0, S: { az: 0, el: 11, dist: 26, tx: 0, ty: 2.2, drift: 0.6 }, dragK: 0.35 });
  const S = set.S; Object.assign(S, { mx: 0, need: 0, conv: 0, hedge: 0, pay: 0, sail: 0 });
  const sc = set.scene;
  const land = new THREE.Mesh(new THREE.BoxGeometry(40, 0.4, 9), std('#eef1f3', { roughness: 0.7 })); land.position.set(0, -0.2, 2.5); land.receiveShadow = true; sc.add(land);
  const seaT = canvasTex(512, 256, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#9fd6ff'); g.addColorStop(1, '#3FA9F5'); c.fillStyle = g; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 3; for (let i = 0; i < 40; i++) { const x = (i * 97) % w, y = (i * 53) % h; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 14, y - 6, x + 28, y); c.stroke(); } });
  seaT.wrapS = seaT.wrapT = THREE.RepeatWrapping; seaT.repeat.set(4, 2);
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(60, 26), new THREE.MeshStandardMaterial({ map: seaT, roughness: 0.25, metalness: 0.1 })); sea.rotation.x = -Math.PI / 2; sea.position.set(0, -0.12, -15); sc.add(sea);
  const dock = new THREE.Mesh(new THREE.BoxGeometry(40, 0.1, 0.5), std('#c9a46a')); dock.position.set(0, 0.02, -1.75); sc.add(dock);
  // México
  const plat = (p, col) => { const g = new THREE.Group(); const m = new THREE.Mesh(new THREE.CylinderGeometry(2.3, 2.4, 0.22, 64), phys('#ffffff', { roughness: 0.3, clearcoat: 0.6 })); m.position.y = 0.11; g.add(m); const r = new THREE.Mesh(new THREE.TorusGeometry(2.32, 0.05, 8, 64), std(col, { emissive: col, emissiveIntensity: 0.8 })); r.rotation.x = Math.PI / 2; r.position.y = 0.23; g.add(r); g.position.copy(p); sc.add(g); return g; };
  const flagMX = canvasTex(96, 64, (c, w, h) => { ['#006847', '#ffffff', '#CE1126'].forEach((col, i) => { c.fillStyle = col; c.fillRect((i * w) / 3, 0, w / 3 + 1, h); }); c.fillStyle = '#8a5a2a'; c.beginPath(); c.arc(w / 2, h / 2, 7, 0, Math.PI * 2); c.fill(); });
  const flag = (tex, p) => { const g = new THREE.Group(); const pl = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 2.2, 6), std('#9aa9b6')); pl.position.y = 1.1; g.add(pl); const f = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.6), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false, side: THREE.DoubleSide })); f.position.set(0.47, 1.9, 0); g.add(f); g.position.copy(p); sc.add(g); return g; };
  const gMX = new THREE.Group(); sc.add(gMX);
  const pMX = plat(MX, '#2E8B57'); gMX.add(pMX);
  const whMX = warehouse({ w: 2.6, d: 1.6, color: '#e3e9ee' }); whMX.scale.setScalar(1.1); whMX.position.set(MX.x - 0.6, 0.22, MX.z - 1.0); gMX.add(whMX);
  const fMX = flag(flagMX, new THREE.Vector3(MX.x - 2.6, 0, MX.z - 0.4)); gMX.add(fMX);
  const imp = miniValu({ seg: 36, outfit: 'suit' }); imp.root.scale.setScalar(2.5 / 4.82); imp.root.position.set(MX.x + 0.9, 0.22, MX.z + 0.4); imp.root.rotation.y = 0.7; gMX.add(imp.root);
  // casa de cambio
  const gB = new THREE.Group(); gB.position.copy(BOOTH); sc.add(gB);
  const pB = plat(new THREE.Vector3(), '#E8632F'); gB.add(pB);
  const booth = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.5, 1.4), phys('#ffffff', { roughness: 0.3, clearcoat: 0.6 })); booth.position.y = 0.97; gB.add(booth);
  const roof = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.16, 1.8), std('#E8632F')); roof.position.y = 1.8; gB.add(roof);
  const bT = canvasTex(512, 160, (c, w, h) => { c.fillStyle = '#0B2236'; roundRectPath(c, 0, 0, w, h, 22); c.fill(); c.fillStyle = '#F2C744'; c.font = FT(52); c.textAlign = 'center'; c.fillText('MXN → USD', w / 2, 70); c.fillStyle = 'rgba(255,255,255,.8)'; c.font = FS(30, 700); c.fillText('casa de cambio · banco', w / 2, 122); });
  const bs = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 0.75), new THREE.MeshBasicMaterial({ map: bT, toneMapped: false })); bs.position.set(0, 2.35, 0.2); gB.add(bs);
  const lockT = canvasTex(128, 128, (c) => { c.fillStyle = '#2E8B57'; roundRectPath(c, 18, 52, 92, 66, 14); c.fill(); c.strokeStyle = '#2E8B57'; c.lineWidth = 14; c.beginPath(); c.arc(64, 52, 28, Math.PI, 0); c.stroke(); c.fillStyle = '#fff'; c.beginPath(); c.arc(64, 84, 10, 0, Math.PI * 2); c.fill(); });
  const lock = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.9), new THREE.MeshBasicMaterial({ map: lockT, transparent: true, toneMapped: false })); lock.position.set(1.6, 2.9, 0.4); gB.add(lock);
  // proveedor
  const gEX = new THREE.Group(); sc.add(gEX);
  const pEX = plat(EX, '#2F8FD8'); gEX.add(pEX);
  const twEX = tower({ h: 2.6, w: 1.6, sign: 'PROVEEDOR', signBg: '#2F8FD8' }); twEX.position.set(EX.x + 0.6, 0.22, EX.z - 1.0); gEX.add(twEX);
  const sup = miniValu({ seg: 36, outfit: 'worker' }); sup.root.scale.setScalar(2.5 / 4.82); sup.root.position.set(EX.x - 0.9, 0.22, EX.z + 0.4); sup.root.rotation.y = -0.7; gEX.add(sup.root);
  const sh = ship(); sh.scale.setScalar(1.15); sc.add(sh);
  const peso = [0, 1, 2, 3].map(() => { const c = coin('$', { r: 0.3, th: 0.09, bg: '#C9A227', ink: '#5a3c0a', edge: '#a8801a' }); c.rotation.x = Math.PI / 2; sc.add(c); return c; });
  const dol = [0, 1, 2, 3].map(() => { const c = coin('$', { r: 0.3, th: 0.09, bg: '#5BD38B', ink: '#14532d', edge: '#2E8B57' }); c.rotation.x = Math.PI / 2; sc.add(c); return c; });

  addLabel(set, 'Empresa en México<small>importa mercancía</small>', () => new THREE.Vector3(MX.x, 4.2, MX.z - 0.4), 'l_mx', 'light');
  addLabel(set, 'Debe pagar en dólares', () => new THREE.Vector3(MX.x + 0.9, 3.0, MX.z + 0.4), 'l_need', 'light');
  addLabel(set, 'Pesos → dólares', () => new THREE.Vector3(-3.2, 3.4, 1.2), 'l_conv', 'light');
  const lFx = addLabel(set, '', () => new THREE.Vector3(0, 4.1, 0.6), 'l_fx', 'light big');
  addLabel(set, 'Proveedor<small>en el extranjero</small>', () => new THREE.Vector3(EX.x, 4.2, EX.z - 0.4), 'l_ex', 'light');
  addLabel(set, 'La mercancía zarpa', () => sh.position.clone().add(new THREE.Vector3(0, 3.0, 0)), 'l_ship', 'light');

  const a = new THREE.Vector3(), b = new THREE.Vector3();
  let lastF = '';
  set.update = (time) => {
    const mx = clamp(S.mx); [gMX, gB, gEX].forEach((g, i) => { const v = clamp(mx * 1.6 - i * 0.3); g.visible = v > 0.001; g.scale.setScalar(Math.max(0.001, back(v))); });
    gB.position.copy(BOOTH);
    seaT.offset.x = time * 0.01;
    const cv = S.conv > 0.5;
    peso.forEach((c, i) => { c.visible = cv; if (!cv) return; const k = (time * 0.45 + i / peso.length) % 1; a.set(MX.x + 1.4, 1.6, MX.z + 0.6); b.set(BOOTH.x - 0.9, 1.4, BOOTH.z + 0.8); c.position.lerpVectors(a, b, k); c.position.y += Math.sin(k * Math.PI) * 1.6; c.rotation.z = k * 7; c.scale.setScalar(Math.min(1, Math.sin(k * Math.PI) * 4)); });
    const pv = clamp(S.pay);
    dol.forEach((c, i) => { const on = cv && pv < 0.05 ? true : pv > 0.05 && pv < 1; const k = pv > 0.05 ? clamp(pv * 1.6 - i * 0.2) : (time * 0.45 + i / dol.length + 0.5) % 1; c.visible = cv && (pv < 0.05 || (k > 0.001 && k < 0.999)); if (!c.visible) return;
      if (pv > 0.05) { a.set(BOOTH.x + 0.9, 1.4, BOOTH.z + 0.8); b.set(EX.x - 1.2, 1.6, EX.z + 0.6); } else { a.set(BOOTH.x + 0.4, 1.0, BOOTH.z + 0.9); b.set(BOOTH.x + 1.6, 1.2, BOOTH.z + 1.2); }
      c.position.lerpVectors(a, b, k); c.position.y += Math.sin(k * Math.PI) * (pv > 0.05 ? 1.8 : 0.6); c.rotation.z = k * 7; c.scale.setScalar(Math.min(1, Math.sin(k * Math.PI) * 4)); });
    const hg = clamp(S.hedge); lock.visible = hg > 0.001; lock.scale.setScalar(Math.max(0.001, back(hg)));
    if (S.l_fx > 0.01) { const r = hg > 0.5 ? null : 18 + Math.sin(time * 1.7) * 0.6 + Math.sin(time * 4.1) * 0.25; const s = hg > 0.5 ? 'Tipo de cambio cubierto<b class="up">fijo</b>' : `USD/MXN<b>${r.toFixed(2)}</b>`; if (s !== lastF) { lFx.innerHTML = s; lastF = s; } }
    // barco: del proveedor hacia México
    const sl = smooth(0, 1, clamp(S.sail));
    sh.visible = mx > 0.5; sh.position.set(EX.x + 1.0 - sl * 14, 0.05 + Math.sin(time * 1.2) * 0.05, -3.4 - sl * 1.2); sh.rotation.set(Math.sin(time * 0.9) * 0.02, Math.PI, Math.sin(time * 1.1) * 0.03);
    sup.armR.rotation.z = sup.armR.userData.rest + (pv > 0.95 && sl < 0.6 ? 1.0 : 0); imp.armR.rotation.z = imp.armR.userData.rest + (S.conv > 0.5 && pv < 0.05 ? 0.7 : 0);
  };
  return set;
}
