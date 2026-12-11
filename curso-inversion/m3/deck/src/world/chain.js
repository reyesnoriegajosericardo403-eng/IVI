// Set «chain»: la blockchain. Bloques que se encadenan, una alteración que rompe la cadena, la red que valida sin banco.
// S.blocks · S.txn transacción · S.link eslabones · S.tamper alteración · S.net red · S.bank banco central (1 visible → 0) · S.u0..u2 usos · S.dim atenúa la cadena
import { THREE, makeSet, canvasTex, roundRectPath, std, phys, clamp, smooth, back, addLabel } from './kit.js';
import { block, coin, certificate, tower, coinStack, FT } from './props.js';

const N = 5, BX = (i) => (i - 2) * 3.0, BY = 2.6;

export function makeChain() {
  const set = makeSet('chain', { fov: 32, shadow: 10, key: 1.4, keyPos: [4, 13, 9], hemi: 0.6, sky: '#3d2f6b', ground: '#0e1024', rim: 1.6, S: { az: 0, el: 9, dist: 24, tx: 0, ty: 2.6, drift: 0.6 }, dragK: 0.35 });
  const S = set.S; Object.assign(S, { blocks: 0, txn: 0, link: 0, tamper: 0, net: 0, bank: 1, bankOn: 0, u0: 0, u1: 0, u2: 0, dim: 0 });
  const sc = set.scene;
  set.noNight = true;
  const gT = canvasTex(512, 512, (c, w, h) => { c.fillStyle = '#0d1026'; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(120,110,255,.22)'; c.lineWidth = 2; for (let i = 0; i <= 16; i++) { c.beginPath(); c.moveTo(i * 32, 0); c.lineTo(i * 32, h); c.stroke(); c.beginPath(); c.moveTo(0, i * 32); c.lineTo(w, i * 32); c.stroke(); } });
  gT.wrapS = gT.wrapT = THREE.RepeatWrapping; gT.repeat.set(8, 4);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(80, 40), new THREE.MeshStandardMaterial({ map: gT, roughness: 0.4, metalness: 0.3 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; sc.add(floor);
  // bloques
  const chainG = new THREE.Group(); sc.add(chainG);
  const blocks = [];
  for (let i = 0; i < N; i++) {
    const b = block({ s: 1.7, color: '#6f7dff', edge: '#c8ceff', core: '#F2A33A' }); b.position.set(BX(i), BY, 0); chainG.add(b); blocks.push(b);
    const hT = canvasTex(256, 64, (c, w, h) => { c.fillStyle = 'rgba(14,16,36,.85)'; roundRectPath(c, 0, 0, w, h, 14); c.fill(); c.fillStyle = '#c8ceff'; c.font = FT(30); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(`Bloque ${i + 1}`, w / 2, h / 2 + 2); });
    const tag = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.38), new THREE.MeshBasicMaterial({ map: hT, transparent: true, toneMapped: false })); tag.position.set(0, -1.25, 0.86); b.add(tag);
  }
  // eslabones entre bloques
  const linkM = std('#c8ceff', { metalness: 0.8, roughness: 0.25, emissive: '#6f7dff', emissiveIntensity: 0.3 });
  const links = [];
  for (let i = 0; i < N - 1; i++) {
    const g = new THREE.Group(); g.position.set((BX(i) + BX(i + 1)) / 2, BY, 0); chainG.add(g);
    const l1 = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.07, 10, 24), linkM); l1.scale.set(1.5, 1, 1); l1.position.x = -0.28; g.add(l1);
    const l2 = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.07, 10, 24), linkM); l2.scale.set(1.5, 1, 1); l2.rotation.x = Math.PI / 2; l2.position.x = 0.28; g.add(l2);
    g.userData = { l1, l2 }; links.push(g);
  }
  // transacciones
  const txs = [0, 1, 2].map((i) => { const c = coin('₿', { r: 0.3, th: 0.08, bg: '#F2A33A', ink: '#7a3d07', edge: '#d98a1e' }); c.rotation.x = Math.PI / 2; sc.add(c); return c; });
  // red de nodos
  const netG = new THREE.Group(); sc.add(netG);
  const NN = 9, nodes = [], lines = [];
  const lineM = new THREE.LineBasicMaterial({ color: '#8f9bff', transparent: true, opacity: 0.6 });
  for (let i = 0; i < NN; i++) {
    const a = Math.PI * (0.08 + (i / (NN - 1)) * 0.84), r = 9.4;
    const g = new THREE.Group(); g.position.set(-Math.cos(a) * r, 0, -Math.sin(a) * 3.2 - 1.2); netG.add(g);
    const scr = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.6, 0.06), std('#1b1f3a', { emissive: '#3FA9F5', emissiveIntensity: 0.4 })); scr.position.y = 1.0; g.add(scr);
    const st = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.6, 6), std('#9aa9b6')); st.position.y = 0.4; g.add(st);
    const bs = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.06, 16), std('#9aa9b6')); bs.position.y = 0.05; g.add(bs);
    const ok = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 10), std('#5BD38B', { emissive: '#5BD38B', emissiveIntensity: 1.2 })); ok.position.y = 1.55; g.add(ok);
    g.userData = { scr, ok }; nodes.push(g);
    const geo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(g.position.x, 1.0, g.position.z), new THREE.Vector3(BX(Math.min(4, Math.max(0, Math.round((g.position.x / 3) + 2)))), BY, 0)]);
    const ln = new THREE.Line(geo, lineM); netG.add(ln); lines.push(ln);
  }
  // banco (intermediario central) que se desvanece
  const bank = tower({ h: 4.2, w: 1.8, sign: 'BANCO', signBg: '#5d6f80', win: '#d6dde4', base: '#3b4f6a' }); bank.position.set(0, 0, -6.5); sc.add(bank);
  const xT = canvasTex(128, 128, (c, w, h) => { c.strokeStyle = '#E8492F'; c.lineWidth = 18; c.lineCap = 'round'; c.beginPath(); c.moveTo(24, 24); c.lineTo(104, 104); c.moveTo(104, 24); c.lineTo(24, 104); c.stroke(); });
  const xm = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 2.4), new THREE.MeshBasicMaterial({ map: xT, transparent: true, toneMapped: false, depthTest: false })); xm.position.set(0, 2.6, -5.4); sc.add(xm);
  // usos
  const useG = new THREE.Group(); sc.add(useG);
  const UX = [-5.4, 0, 5.4], uses = [];
  UX.forEach((x, i) => {
    const g = new THREE.Group(); g.position.set(x, 0, 3.4); useG.add(g); uses.push(g);
    const p = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.6, 0.22, 48), phys('#1b1f3a', { roughness: 0.3, clearcoat: 0.6 })); p.position.y = 0.11; g.add(p);
    const r = new THREE.Mesh(new THREE.TorusGeometry(1.52, 0.05, 8, 48), std(['#3FA9F5', '#F2A33A', '#8f9bff'][i], { emissive: ['#3FA9F5', '#F2A33A', '#8f9bff'][i], emissiveIntensity: 1.1 })); r.rotation.x = Math.PI / 2; r.position.y = 0.23; g.add(r);
  });
  // 0 · pagos globales: globo con monedas en órbita
  const glT = canvasTex(512, 256, (c, w, h) => { c.fillStyle = '#1c5a8a'; c.fillRect(0, 0, w, h); c.fillStyle = '#5BD38B'; [[60, 60, 90, 70], [180, 50, 70, 110], [300, 40, 120, 80], [330, 140, 60, 60], [90, 150, 60, 70], [420, 150, 50, 40]].forEach(([x, y, a, b]) => { c.beginPath(); c.ellipse(x, y, a / 2, b / 2, 0.3, 0, Math.PI * 2); c.fill(); }); c.strokeStyle = 'rgba(255,255,255,.25)'; c.lineWidth = 2; for (let i = 1; i < 6; i++) { c.beginPath(); c.moveTo(0, (i * h) / 6); c.lineTo(w, (i * h) / 6); c.stroke(); } });
  const globe = new THREE.Mesh(new THREE.SphereGeometry(0.95, 40, 28), new THREE.MeshStandardMaterial({ map: glT, roughness: 0.5 })); globe.position.y = 1.5; uses[0].add(globe);
  const orb = [0, 1, 2].map((k) => { const c = coin('₿', { r: 0.2, th: 0.06, bg: '#F2A33A', ink: '#7a3d07', edge: '#d98a1e' }); uses[0].add(c); return c; });
  // 1 · inversión / almacén de valor: monedas apiladas en una bóveda
  const st1 = coinStack(6, { sym: '₿' }); st1.scale.setScalar(1.3); st1.position.set(-0.3, 0.22, 0.2); uses[1].add(st1);
  const st2 = coinStack(4, { sym: '₿', seed: 3 }); st2.scale.setScalar(1.3); st2.position.set(0.45, 0.22, -0.2); uses[1].add(st2);
  const vault = new THREE.Mesh(new THREE.BoxGeometry(2.0, 1.8, 1.6), new THREE.MeshPhysicalMaterial({ color: '#c8ceff', transparent: true, opacity: 0.16, roughness: 0.05, depthWrite: false })); vault.position.y = 1.12; uses[1].add(vault);
  const vE = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(2.0, 1.8, 1.6)), new THREE.LineBasicMaterial({ color: '#F2A33A' })); vE.position.y = 1.12; uses[1].add(vE);
  // 2 · contratos inteligentes
  const sct = certificate({ kick: 'CONTRATO INTELIGENTE', title: 'si … entonces …', sub: 'se ejecuta solo en la blockchain', color: '#6f7dff', seal: '{ }' }); sct.scale.setScalar(1.3); sct.position.set(0, 1.5, 0); uses[2].add(sct);
  const gear = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.12, 8, 12), std('#8f9bff', { metalness: 0.7, roughness: 0.3, emissive: '#6f7dff', emissiveIntensity: 0.4 })); gear.position.set(0.95, 2.35, 0.3); uses[2].add(gear);

  addLabel(set, 'Blockchain<small>cada bloque se encadena con el anterior</small>', () => new THREE.Vector3(0, BY + 1.9, 0), 'l_chain', 'light solid');
  addLabel(set, 'Transacción', () => new THREE.Vector3(BX(4) + 1.8, BY + 1.6, 0.6), 'l_tx', 'light solid');
  addLabel(set, 'Cambiar uno<small>rompe toda la cadena</small>', () => new THREE.Vector3(BX(1), BY + 1.8, 0), 'l_tamper', 'light solid');
  addLabel(set, 'La red valida<small>muchas computadoras, sin banco central</small>', () => new THREE.Vector3(-6.6, 2.6, -2.0), 'l_net', 'light solid');
  addLabel(set, 'Sin intermediario central', () => new THREE.Vector3(0, 5.2, -6.5), 'l_bank', 'light solid');
  ['Pagos internacionales', 'Inversión y almacén de valor', 'Contratos inteligentes'].forEach((n, i) => addLabel(set, n, () => new THREE.Vector3(UX[i], 3.05, 3.4), 'l_u' + i, 'light solid'));

  const red = new THREE.Color('#E8492F'), blue = new THREE.Color('#6f7dff'), pale = new THREE.Color('#c8ceff'), tmpC = new THREE.Color();
  set.update = (time) => {
    const bl = clamp(S.blocks, 0, 1), tp = clamp(S.tamper), dim = clamp(S.dim);
    blocks.forEach((b, i) => {
      const v = clamp(bl * 1.8 - i * 0.2); b.visible = v > 0.001; b.scale.setScalar(Math.max(0.001, back(v)) * (1 - dim * 0.35));
      const bad = i >= 1 ? tp * (i === 1 ? 1 : 0.75) : 0;
      b.position.set(BX(i) * (1 - dim * 0.35), BY + (dim * 1.0) + Math.sin(time * 1.2 + i) * 0.06 + (i === 1 ? Math.sin(time * 30) * 0.04 * tp : 0), dim * -4.5);
      b.rotation.y = time * 0.25 + i * 0.4; b.rotation.x = 0.25;
      tmpC.copy(blue).lerp(red, bad); b.userData.body.material.color.copy(tmpC); b.userData.body.material.emissive.copy(tmpC); b.userData.edges.material.color.copy(bad > 0.5 ? red : pale);
    });
    const lk = clamp(S.link);
    links.forEach((g, i) => { const v = clamp(lk * 1.6 - i * 0.2); g.visible = v > 0.001 && bl > 0.5; g.scale.setScalar(Math.max(0.001, back(v)) * (1 - dim * 0.35)); g.position.set((BX(i) + BX(i + 1)) / 2 * (1 - dim * 0.35), BY + dim * 1.0, dim * -4.5); const brk = tp; g.userData.l1.position.x = -0.28 - brk * 0.5; g.userData.l2.position.x = 0.28 + brk * 0.5; g.rotation.z = brk * 0.4 * (i % 2 ? 1 : -1); linkM.color.copy(tp > 0.5 ? red : pale); });
    // transacciones que entran al último bloque
    const tx = clamp(S.txn);
    txs.forEach((c, i) => { const k = clamp(tx * 1.6 - i * 0.25); c.visible = k > 0.001 && k < 0.999; const s = smooth(0, 1, k); c.position.set(BX(4) + 4.2 - s * 4.2, BY + 2.2 - s * 2.2 + Math.sin(s * Math.PI) * 0.8, 1.2 - s * 1.2); c.rotation.z = k * 8; });
    // red
    const nt = clamp(S.net); netG.visible = nt > 0.001;
    nodes.forEach((g, i) => { const v = clamp(nt * 1.8 - i * 0.08); g.scale.setScalar(Math.max(0.001, back(v)) * 1.6); g.userData.ok.visible = nt > 0.8 && ((time * 1.5 + i * 0.37) % 1) < 0.7; g.userData.scr.material.emissiveIntensity = 0.3 + 0.4 * Math.max(0, Math.sin(time * 4 + i)); });
    lineM.opacity = 0.25 + 0.35 * Math.max(0, Math.sin(time * 3)) * nt; lines.forEach((l) => { l.visible = nt > 0.6; });
    const bk = clamp(S.bankOn), bf = clamp(S.bank); bank.visible = bk > 0.001 && bf > 0.02; bank.scale.setScalar(Math.max(0.001, back(bk)) * (0.4 + 0.6 * bf)); bank.position.y = -(1 - bf) * 2.5;
    xm.visible = bk > 0.5 && bf < 0.9; xm.material.opacity = clamp((0.9 - bf) * 3) * clamp(bf * 4 + 0.3);
    // usos
    [S.u0, S.u1, S.u2].forEach((v, i) => { const k = clamp(v); uses[i].visible = k > 0.001; uses[i].scale.setScalar(Math.max(0.001, back(k))); });
    globe.rotation.y = time * 0.5; orb.forEach((c, k) => { const a = time * 1.2 + (k * Math.PI * 2) / 3; c.position.set(Math.cos(a) * 1.35, 1.5 + Math.sin(a * 2) * 0.3, Math.sin(a) * 1.35); c.rotation.set(Math.PI / 2, 0, a); });
    gear.rotation.z = time * 1.5; sct.rotation.y = Math.sin(time * 0.7) * 0.25;
  };
  return set;
}
