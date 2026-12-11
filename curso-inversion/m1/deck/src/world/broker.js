// Set «broker» (portado del Módulo 2 y adaptado al Módulo 1): el camino de una orden.
// Izquierda: tú (laptop + VALU comprador). Centro: la torre de la casa de bolsa (GBM). Derecha: la bolsa (BMV · BIVA)
// con el SIC encima. Atrás: Indeval, que liquida y resguarda. Un boleto «COMPRAR» viaja tú → casa de bolsa → bolsa;
// se cruza con un «VENDER»; la acción viaja a Indeval y de ahí aparece en tu portafolio.
import { THREE, makeSet, canvasTex, roundRectPath, roundedBox, std, phys, gold, prng, clamp, back, smooth, lerp, addLabel } from './kit.js';
import { miniValu } from './valuModel.js';

const F = (w, s) => `${w} ${s}px "Open Sans"`;
const XC = -8.5, XG = 0, XM = 8.5, XV = -4.2, ZV = -4.8;

function cardTex(title, sub, col) {
  return canvasTex(300, 200, (c, w, h, k) => { c.fillStyle = '#ffffff'; roundRectPath(c, 0, 0, w, h, 24); c.fill(); c.fillStyle = col; roundRectPath(c, 0, 0, w, 64, 24); c.fill(); c.fillRect(0, 40, w, 24); c.fillStyle = '#fff'; c.font = F(800, 30); c.fillText(title, 20, 44); c.fillStyle = '#0B2236'; c.font = F(800, 40); c.fillText(sub, 20, 126); c.strokeStyle = col; c.lineWidth = 4; c.beginPath(); c.moveTo(20, 176); for (let x = 0; x < 260; x += 20) c.lineTo(20 + x, 176 - Math.abs(Math.sin(x * 0.04)) * 18 - x * 0.06); c.stroke(); if (k) { c.strokeStyle = '#1f8a52'; c.lineWidth = 10; roundRectPath(c, 5, 5, w - 10, h - 10, 22); c.stroke(); } }, { key: 0 });
}
function ticket(text, col) {
  const g = new THREE.Group();
  const t = canvasTex(320, 140, (c, w, h) => { c.fillStyle = col; roundRectPath(c, 0, 0, w, h, 26); c.fill(); c.fillStyle = 'rgba(255,255,255,.25)'; for (let i = 0; i < 8; i++) c.fillRect(250, 14 + i * 15, 50, 6); c.fillStyle = '#fff'; c.font = F(800, 48); c.fillText(text, 24, 88); });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 0.83), new THREE.MeshBasicMaterial({ map: t, transparent: true, side: THREE.DoubleSide, toneMapped: false })); g.add(m);
  const glow = new THREE.PointLight(col, 3, 4, 2); g.add(glow);
  return g;
}
function laptop() {
  const g = new THREE.Group();
  const base = new THREE.Mesh(roundedBox(2.2, 0.1, 1.5, 0.04), phys('#c9d1d9', { metalness: 0.7, roughness: 0.3 })); base.position.y = 0.05; g.add(base);
  const lid = new THREE.Group(); lid.position.set(0, 0.1, -0.72); lid.rotation.x = -0.25; g.add(lid);
  const lb = new THREE.Mesh(roundedBox(2.2, 1.45, 0.06, 0.04), phys('#c9d1d9', { metalness: 0.7, roughness: 0.3 })); lb.position.y = 0.72; lid.add(lb);
  const st = canvasTex(440, 280, (c, w, h, k) => {
    c.fillStyle = '#0d1b2b'; c.fillRect(0, 0, w, h);
    if (k) { c.fillStyle = '#fff'; c.font = F(800, 30); c.fillText('Tu portafolio', 24, 48); c.fillStyle = 'rgba(255,255,255,.12)'; roundRectPath(c, 24, 78, 392, 92, 18); c.fill(); c.fillStyle = '#9fd2ef'; c.font = F(800, 28); c.fillText('Acción A', 44, 116); c.fillStyle = 'rgba(255,255,255,.7)'; c.font = F(600, 20); c.fillText('1 título · resguardado', 44, 150); c.fillStyle = '#7CF2B6'; c.font = F(800, 40); c.fillText('✓', 360, 134); c.fillStyle = 'rgba(255,255,255,.55)'; c.font = F(600, 18); c.fillText('Comisión de la casa de bolsa incluida', 24, 222); return; }
    c.fillStyle = '#fff'; c.font = F(800, 30); c.fillText('Mi cuenta', 24, 48); c.fillStyle = 'rgba(255,255,255,.6)'; c.font = F(600, 20); c.fillText('Saldo disponible', 24, 92); c.fillStyle = '#7CF2B6'; c.font = `700 52px "InValue Titulos", Comfortaa`; c.fillText('$10,000', 24, 150); c.fillStyle = '#1f8a52'; roundRectPath(c, 24, 190, 180, 56, 18); c.fill(); c.fillStyle = '#fff'; c.font = F(800, 26); c.fillText('Comprar', 56, 228);
  }, { key: 0 });
  const s = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 1.27), new THREE.MeshBasicMaterial({ map: st, toneMapped: false })); s.position.set(0, 0.72, 0.06); lid.add(s);
  g.userData.tex = st;
  return g;
}
function tower() {
  const g = new THREE.Group();
  const winT = canvasTex(256, 512, (c, w, h) => { c.fillStyle = '#21384e'; c.fillRect(0, 0, w, h); for (let y = 0; y < 24; y++) for (let x = 0; x < 6; x++) { c.fillStyle = (x * 7 + y * 3) % 5 === 0 ? '#ffe7a8' : 'rgba(160,205,240,.55)'; c.fillRect(10 + x * 41, 8 + y * 21, 32, 14); } });
  const glass = new THREE.MeshPhysicalMaterial({ map: winT, roughness: 0.15, metalness: 0.3, clearcoat: 1, emissive: '#0c1a28', emissiveIntensity: 0.3 });
  const pod = new THREE.Mesh(roundedBox(4.6, 1.1, 3.4, 0.1), phys('#e8e3d9', { roughness: 0.5 })); pod.position.y = 0.55; g.add(pod);
  const body = new THREE.Mesh(new THREE.BoxGeometry(2.6, 6.4, 2.2), glass); body.position.y = 4.3; g.add(body);
  const top = new THREE.Mesh(new THREE.BoxGeometry(2.0, 1.0, 1.8), phys('#21384e', { roughness: 0.2, clearcoat: 1 })); top.position.y = 8.0; g.add(top);
  const crown = new THREE.Mesh(roundedBox(2.8, 0.22, 2.4, 0.06), phys('#3A3833')); crown.position.y = 7.5; g.add(crown);
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.06, 1.4, 8), std('#c9d1d9', { metalness: 0.8 })); mast.position.y = 9.2; g.add(mast);
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 0.8), new THREE.MeshBasicMaterial({ map: canvasTex(480, 160, (c, w, h) => { c.fillStyle = '#3A3833'; roundRectPath(c, 0, 0, w, h, 26); c.fill(); c.fillStyle = '#fff'; c.font = `700 74px "InValue Titulos", Comfortaa`; c.textAlign = 'center'; c.fillText('GBM', w / 2, 82); c.font = F(700, 26); c.fillStyle = 'rgba(255,255,255,.75)'; c.fillText('casa de bolsa', w / 2, 132); }), toneMapped: false })); sign.position.set(0, 1.62, 1.72); g.add(sign);
  const door = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 0.8), new THREE.MeshBasicMaterial({ color: '#9fd2ef' })); door.position.set(0, 0.42, 1.71); g.add(door);
  const beacon = new THREE.PointLight('#9fe3ff', 0, 10, 2); beacon.position.set(0, 3.2, 2.6); g.add(beacon); g.userData.beacon = beacon;
  return g;
}
function board() {
  const g = new THREE.Group();
  const ped = new THREE.Mesh(roundedBox(4.8, 0.5, 2.4, 0.08), phys('#0A2B42')); ped.position.y = 0.25; g.add(ped);
  const t = canvasTex(640, 420, (c, w, h, k) => {
    c.fillStyle = '#0b1622'; roundRectPath(c, 0, 0, w, h, 30); c.fill();
    c.fillStyle = '#fff'; c.font = `700 52px "InValue Titulos", Comfortaa`; c.fillText('BMV · BIVA', 30, 66); c.font = F(700, 22); c.fillStyle = 'rgba(255,255,255,.6)'; c.fillText('las dos bolsas de México', 34, 100);
    c.font = F(800, 24); c.fillStyle = '#7CF2B6'; c.fillText('COMPRA', 40, 150); c.fillStyle = '#FF9AA8'; c.fillText('VENTA', 350, 150);
    const r = prng(9); for (let i = 0; i < 6; i++) { c.font = F(700, 26); c.fillStyle = '#d6f8e6'; c.fillText(`$${(100 - i * 0.05).toFixed(2)}`, 40, 196 + i * 36); c.fillStyle = '#ffe1e6'; c.fillText(`$${(100.05 + i * 0.05).toFixed(2)}`, 350, 196 + i * 36); c.fillStyle = 'rgba(255,255,255,.4)'; c.fillText(String(100 + Math.floor(r() * 900)), 190, 196 + i * 36); c.fillText(String(100 + Math.floor(r() * 900)), 500, 196 + i * 36); }
    if (k) { c.fillStyle = 'rgba(46,174,106,.9)'; roundRectPath(c, 120, 300, 400, 90, 24); c.fill(); c.fillStyle = '#fff'; c.font = F(800, 38); c.fillText('✓ Operación', 200, 358); }
  }, { key: 0 });
  const s = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 2.9), new THREE.MeshBasicMaterial({ map: t, toneMapped: false })); s.position.set(0, 2.1, 0.04); g.add(s);
  const bk = new THREE.Mesh(roundedBox(4.6, 3.1, 0.12, 0.08), phys("#1c232c")); bk.position.set(0, 2.1, -0.14); g.add(bk);
  [-1.6, 1.6].forEach((x) => { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.8, 8), std('#9aa3ad', { metalness: 0.8 })); p.position.set(x, 0.6, -0.1); g.add(p); });
  g.userData.tex = t;
  return g;
}

function vault() {
  const g = new THREE.Group();
  const base = new THREE.Mesh(roundedBox(3.6, 2.8, 2.4, 0.12), phys('#cfd6de', { roughness: 0.55 })); base.position.y = 1.4; g.add(base);
  const roof = new THREE.Mesh(roundedBox(4.0, 0.3, 2.8, 0.08), phys('#0A2B42', { roughness: 0.4 })); roof.position.y = 2.95; g.add(roof);
  const door = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.95, 0.16, 48), std('#c9a24a', { metalness: 0.85, roughness: 0.28 })); door.rotation.x = Math.PI / 2; door.position.set(0, 1.35, 1.26); g.add(door);
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.2, 24), std('#7f6a2e', { metalness: 0.8, roughness: 0.3 })); hub.rotation.x = Math.PI / 2; hub.position.set(0, 1.35, 1.38); g.add(hub);
  const wheel = new THREE.Group(); wheel.position.set(0, 1.35, 1.44); g.add(wheel);
  for (let i = 0; i < 3; i++) { const sp = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.08, 0.08), std('#e8d6a0', { metalness: 0.8, roughness: 0.3 })); sp.rotation.z = (i * Math.PI) / 3; wheel.add(sp); }
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 0.62), new THREE.MeshBasicMaterial({ map: canvasTex(520, 124, (c, w, h) => { c.fillStyle = '#0A2B42'; roundRectPath(c, 0, 0, w, h, 24); c.fill(); c.fillStyle = '#fff'; c.font = `700 56px "InValue Titulos", Comfortaa`; c.textAlign = 'center'; c.fillText('Indeval', w / 2, 66); c.font = F(700, 22); c.fillStyle = 'rgba(255,255,255,.75)'; c.fillText('liquida y resguarda', w / 2, 104); }), toneMapped: false })); sign.position.set(0, 3.55, 1.1); g.add(sign);
  g.userData.wheel = wheel;
  return g;
}

export function makeBroker() {
  const set = makeSet('broker', { fov: 30, shadow: 16, key: 2.3, keyPos: [4, 14, 10], hemi: 1.0, sky: '#ffffff', ground: '#5a4a44', rim: 1.2, S: { az: 0, el: 12, dist: 30, tx: 0, ty: 3, drift: 0.7 }, dragK: 0.4 });
  const S = set.S; Object.assign(S, { nodes: 0, path: 0, assets: 0, pickA: 0, send: 0, route: 0, counter: 0, match: 0, tower: 1, sic: 0, indeval: 0, settle: 0, home: 0 });
  const sc = set.scene;
  const floor = new THREE.Mesh(new THREE.CircleGeometry(40, 64), new THREE.ShadowMaterial({ opacity: 0.16 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; sc.add(floor);
  // cuenta
  const CU = new THREE.Group(); CU.position.x = XC; sc.add(CU);
  const desk = new THREE.Mesh(roundedBox(3.2, 0.14, 2.0, 0.05), phys('#f4efe6')); desk.position.y = 1.2; CU.add(desk);
  const dl = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.2, 1.2, 16), std('#3a3833')); dl.position.y = 0.6; CU.add(dl);
  const lap = laptop(); lap.position.set(0.3, 1.27, 0.1); lap.rotation.y = 0.35; CU.add(lap);
  const buyer = miniValu({ seg: 30 }); buyer.root.scale.setScalar(2.1 / 4.82); buyer.root.position.set(-1.9, 0, 0.6); buyer.root.rotation.y = 0.9; CU.add(buyer.root);
  const cards = [['Acción A', 'Empresa', '#1A84C4'], ['ETF B', 'Canasta', '#7B5CC4'], ['FIBRA C', 'Inmuebles', '#E07B39']].map(([a, b, col], i) => { const tx = cardTex(a, b, col); const m = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.0), new THREE.MeshBasicMaterial({ map: tx, transparent: true, side: THREE.DoubleSide, toneMapped: false })); m.position.set(-1.6 + i * 1.6, 3.4, 0.4); m.userData.tex = tx; CU.add(m); return m; });
  // bróker
  const TW = tower(); TW.position.x = XG; sc.add(TW);
  // mercado
  const MK = board(); MK.position.x = XM; sc.add(MK);
  const seller = miniValu({ seg: 30 }); seller.root.scale.setScalar(2.1 / 4.82); seller.root.position.set(XM + 3.0, 0, 0.9); seller.root.rotation.y = -0.9; sc.add(seller.root);
  // SIC: acciones extranjeras que se compran en pesos dentro de la BMV
  const sics = [['SIC', 'Apple', '#24324a'], ['SIC', 'Amazon', '#24324a'], ['SIC', 'Microsoft', '#24324a']].map(([a, b, col], i) => { const tx = cardTex(a, b, col); const m = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 1.33), new THREE.MeshBasicMaterial({ map: tx, transparent: true, side: THREE.DoubleSide, toneMapped: false })); m.position.set(XM - 2.3 + i * 2.3, 5.6, 0.3); sc.add(m); return m; });
  // Indeval (atrás, entre tú y la casa de bolsa)
  const VA = vault(); VA.position.set(XV, 0, ZV); VA.rotation.y = 0.25; sc.add(VA);
  // caminos (arcos luminosos)
  const mkPath = (a, b, h) => new THREE.QuadraticBezierCurve3(a, new THREE.Vector3((a.x + b.x) / 2, Math.max(a.y, b.y) + h, (a.z + b.z) / 2), b);
  const p1 = mkPath(new THREE.Vector3(XC + 0.6, 2.4, 0.6), new THREE.Vector3(XG - 1.4, 3.4, 1.2), 2.4);
  const p2 = mkPath(new THREE.Vector3(XG + 1.4, 3.4, 1.2), new THREE.Vector3(XM - 0.6, 3.0, 0.4), 2.4);
  const p3 = mkPath(new THREE.Vector3(XM + 3.0, 2.2, 0.9), new THREE.Vector3(XM + 0.6, 3.0, 0.4), 1.2);
  const tubeM = new THREE.MeshBasicMaterial({ color: '#24C5CB', transparent: true, opacity: 0.85 });
  const tubes = [p1, p2].map((p) => { const m = new THREE.Mesh(new THREE.TubeGeometry(p, 80, 0.05, 8), tubeM); sc.add(m); return m; });
  const buy = ticket('COMPRAR', '#1f8a52'), sell = ticket('VENDER', '#c0392b'); sc.add(buy, sell);
  const p4 = mkPath(new THREE.Vector3(XM, 3.2, 0.8), new THREE.Vector3(XV + 0.4, 2.0, ZV + 1.6), 3.4);
  const p5 = mkPath(new THREE.Vector3(XV - 0.4, 2.0, ZV + 1.6), new THREE.Vector3(XC + 0.4, 2.3, 0.6), 1.8);
  const tubeB = new THREE.MeshBasicMaterial({ color: '#D9A441', transparent: true, opacity: 0.85 });
  const tubes2 = [p4, p5].map((p) => { const m = new THREE.Mesh(new THREE.TubeGeometry(p, 80, 0.045, 8), tubeB); sc.add(m); return m; });
  const share = ticket('ACCIÓN', '#1A84C4'); sc.add(share);
  const flash = new THREE.Mesh(new THREE.RingGeometry(0.6, 0.8, 48), new THREE.MeshBasicMaterial({ color: '#7CF2B6', transparent: true, side: THREE.DoubleSide, depthWrite: false })); flash.position.set(XM, 3.0, 0.6); sc.add(flash);
  sc.traverse((m) => { if (m.isMesh && m !== floor && !m.material.transparent) m.castShadow = true; });

  addLabel(set, 'Tú<small>tu cuenta en la casa de bolsa</small>', () => new THREE.Vector3(XC, 4.7, 0.4), 'l_c', 'light');
  addLabel(set, 'GBM<small>casa de bolsa · intermediario</small>', () => new THREE.Vector3(XG + 2.4, 1.3, 1.8), 'l_g', 'light', { ax: 0, ay: -50 });
  addLabel(set, 'BMV · BIVA<small>las dos bolsas de México</small>', () => new THREE.Vector3(XM, 4.6, 0), 'l_m', 'light');
  addLabel(set, 'Regulada por la CNBV<small>y la SHCP</small>', () => new THREE.Vector3(XG + 1.4, 3.4, 1.2), 'l_cnbv', 'light', { ax: 0, ay: -50, dx: 16 });
  addLabel(set, 'SIC<small>acciones extranjeras, en pesos</small>', () => new THREE.Vector3(XM, 6.6, 0.3), 'l_sic', 'light');
  addLabel(set, 'Tu portafolio', () => new THREE.Vector3(XC + 0.3, 3.3, 0.4), 'l_port', 'light');
  set.spots = { c: [XC, 0, 2.2], g: [XG, 0, 3.0], m: [XM, 0, 2.2], v: [XV, 0, ZV + 2] };

  const v = new THREE.Vector3(); let shownPick = -1, shownMatch = -1, shownHome = -1;
  set.update = (time) => {
    const n = clamp(S.nodes);
    [CU, MK, seller.root].forEach((g) => { g.visible = n > 0.01; g.scale.setScalar(Math.max(0.001, back(n)) * (g === seller.root ? 2.1 / 4.82 : 1)); });
    TW.visible = S.tower > 0.01; TW.scale.setScalar(Math.max(0.001, back(clamp(S.tower))));
    tubes.forEach((m, i) => { const k = clamp(S.path * 2 - i); const c = m.geometry.index.count; m.geometry.setDrawRange(0, Math.floor((c * k) / 3) * 3); m.visible = k > 0.01; });
    cards.forEach((m, i) => { const k = clamp(S.assets * 3 - i); m.visible = k > 0.01 && S.send < 0.05; m.scale.setScalar(Math.max(0.001, back(k)) * (i === 0 ? 1 + 0.18 * clamp(S.pickA) : 1 - 0.25 * clamp(S.pickA))); m.position.y = 3.4 + Math.sin(time * 1.6 + i) * 0.08 + (i === 0 ? 0.3 * clamp(S.pickA) : 0); m.rotation.y = Math.sin(time * 0.8 + i) * 0.15; });
    const pk = S.pickA > 0.5 ? 1 : 0; if (pk !== shownPick) { shownPick = pk; cards[0].userData.tex.userData.job.redraw(pk); }
    // boleto de compra
    const s1 = clamp(S.send), s2 = clamp(S.route), mt = clamp(S.match);
    buy.visible = s1 > 0.01 && mt < 0.6;
    if (s2 > 0) p2.getPoint(smooth(0, 1, s2), v); else p1.getPoint(smooth(0, 1, s1), v);
    buy.position.copy(v); buy.position.y += Math.sin(time * 3) * 0.06; buy.rotation.y = Math.sin(time * 1.4) * 0.3;
    const cn = clamp(S.counter); sell.visible = cn > 0.01 && mt < 0.6; p3.getPoint(smooth(0, 1, cn), v); sell.position.copy(v); sell.position.y += 0.9 + Math.sin(time * 3 + 1) * 0.06; sell.rotation.y = -0.4 + Math.sin(time * 1.2) * 0.2;
    if (mt > 0) { buy.position.lerp(new THREE.Vector3(XM, 3.0, 0.8), mt); sell.position.lerp(new THREE.Vector3(XM, 3.0, 0.8), mt); }
    flash.visible = mt > 0.3; flash.scale.setScalar(1 + mt * 3); flash.material.opacity = Math.max(0, 1 - mt) * 1.2;
    const mk = mt > 0.5 ? 1 : 0; if (mk !== shownMatch) { shownMatch = mk; MK.userData.tex.userData.job.redraw(mk); }
    TW.userData.beacon.intensity = (s1 > 0.9 && s2 < 0.95 ? 8 : 1.5) * (0.8 + Math.sin(time * 6) * 0.2);
    // VALUs
    buyer.armR.rotation.z = buyer.armR.userData.rest + (S.assets > 0.5 && S.send < 0.5 ? 1.5 + Math.sin(time * 2) * 0.1 : 0.2);
    buyer.headPivot.rotation.x = -0.15; buyer.headPivot.rotation.y = Math.sin(time * 0.7) * 0.2;
    seller.armL.rotation.z = seller.armL.userData.rest - (cn > 0.1 ? 1.4 : 0.1);
    [buyer, seller].forEach((p, i) => { p.root.position.y = mt > 0.6 && S.settle < 0.05 ? Math.abs(Math.sin(time * 6 + i)) * 0.25 : 0; });
    // SIC
    sics.forEach((m, i) => { const k = clamp(S.sic * 3 - i); m.visible = k > 0.01; m.scale.setScalar(Math.max(0.001, back(k))); m.position.y = 5.6 + Math.sin(time * 1.5 + i) * 0.08; m.rotation.y = Math.sin(time * 0.7 + i) * 0.15; });
    // Indeval y regreso a tu portafolio
    const iv = clamp(S.indeval); VA.visible = iv > 0.01; VA.scale.setScalar(Math.max(0.001, back(iv)));
    const st = clamp(S.settle), hm = clamp(S.home);
    tubes2.forEach((m, i) => { const k = i ? hm : st; const c = m.geometry.index.count; m.geometry.setDrawRange(0, Math.floor((c * clamp(k * 1.4)) / 3) * 3); m.visible = k > 0.01; });
    share.visible = st > 0.01 && hm < 0.98;
    if (hm > 0) p5.getPoint(smooth(0, 1, hm), v); else p4.getPoint(smooth(0, 1, st), v);
    share.position.copy(v); share.position.y += 0.6 + Math.sin(time * 3) * 0.06; share.rotation.y = Math.sin(time * 1.3) * 0.3;
    VA.userData.wheel.rotation.z = st > 0.85 && hm < 0.2 ? time * 2.2 : VA.userData.wheel.rotation.z;
    const ph = hm > 0.97 ? 1 : 0; if (ph !== shownHome) { shownHome = ph; lap.userData.tex.userData.job.redraw(ph); }
    if (hm > 0.97) buyer.root.position.y = Math.abs(Math.sin(time * 5)) * 0.2;
  };
  return set;
}
