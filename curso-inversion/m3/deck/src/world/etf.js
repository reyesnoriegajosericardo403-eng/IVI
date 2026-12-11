// Set «etf»: una cartera (A·B·C) que se negocia en bolsa como una acción.
// Modo flujo (S.mode 0): S.port cartera · S.tk1 ticket→cartera · S.link enlaces · S.mkt bolsa · S.tk2 ticket→vendedor · S.trade · S.clock · S.nav
// Modo cápsulas (S.mode 1): cuatro ETF con distinta carga · S.k0..k3
import { THREE, makeSet, canvasTex, roundRectPath, std, phys, clamp, smooth, back, addLabel } from './kit.js';
import { miniValu, basket } from './valuModel.js';
import { ticket, coin, tower, certificate, ingot, barrel, wheat, FT, FS } from './props.js';

const P0 = new THREE.Vector3(0.2, 3.6, 1.4), PB = new THREE.Vector3(-5.6, 4.9, 0.4), PS = new THREE.Vector3(0.9, 2.3, 1.2), PY = new THREE.Vector3(4.5, 2.3, 1.2);
const bez = (a, c, b, t, out) => out.set(0, 0, 0).addScaledVector(a, (1 - t) * (1 - t)).addScaledVector(c, 2 * (1 - t) * t).addScaledVector(b, t * t);

function stockCube(L, col) {
  const tex = canvasTex(128, 128, (c, w, h) => { c.fillStyle = col; roundRectPath(c, 0, 0, w, h, 22); c.fill(); c.fillStyle = 'rgba(255,255,255,.2)'; c.fillRect(0, 0, w, h * 0.45); c.fillStyle = '#fff'; c.font = FT(80); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(L, w / 2, h / 2 + 4); });
  return new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.72, 0.72), std('#ffffff', { map: tex, roughness: 0.35 }));
}

export function makeEtf() {
  const set = makeSet('etf', { fov: 32, shadow: 12, key: 1.8, keyPos: [4, 13, 9], hemi: 1.1, sky: '#ffffff', ground: '#c9d6e0', rim: 1.0, S: { az: 0, el: 9, dist: 24, tx: 0, ty: 2.6, drift: 0.6 }, dragK: 0.35 });
  const S = set.S; Object.assign(S, { mode: 0, port: 0, tk1: 0, link: 0, mkt: 0, tk2: 0, trade: 0, clock: 0, nav: 0, k0: 0, k1: 0, k2: 0, k3: 0, caps: 0 });
  const sc = set.scene;
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(80, 40), std('#f2f6f9', { roughness: 0.6 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; sc.add(floor);
  const plat = (x, z, r, col) => { const g = new THREE.Group(); const p = new THREE.Mesh(new THREE.CylinderGeometry(r, r + 0.1, 0.22, 64), phys('#ffffff', { roughness: 0.3, clearcoat: 0.6 })); p.position.y = 0.11; p.receiveShadow = true; g.add(p); const ring = new THREE.Mesh(new THREE.TorusGeometry(r + 0.02, 0.05, 8, 64), std(col, { emissive: col, emissiveIntensity: 0.8 })); ring.rotation.x = Math.PI / 2; ring.position.y = 0.23; g.add(ring); g.position.set(x, 0, z); sc.add(g); return g; };

  // ---------- modo flujo ----------
  const flow = new THREE.Group(); sc.add(flow);
  const pB = plat(-5.6, 0, 2.2, '#2E9E7A'); flow.add(pB);
  const bk = basket(); bk.scale.setScalar(2.1); bk.position.set(-5.6, 0.22 + 0.76 * 2.1, 0); flow.add(bk);
  const cubes = [['A', '#1A84C4'], ['B', '#7B5CC4'], ['C', '#2E9E7A']].map(([L, c], i) => { const m = stockCube(L, c); flow.add(m); m.userData.home = new THREE.Vector3(-6.3 + i * 0.7, 2.75 + (i % 2) * 0.25, 0.1); return m; });
  const linkMat = new THREE.LineBasicMaterial({ color: '#2E9E7A', transparent: true, opacity: 0 });
  const links = cubes.map(() => { const g = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]); const l = new THREE.Line(g, linkMat); flow.add(l); return l; });
  const tk = ticket('ETF', '#2E9E7A', { sub: '1 participación' }); tk.scale.setScalar(1.35); flow.add(tk);
  // bolsa
  const pS = plat(2.7, 0, 2.9, '#1A84C4'); flow.add(pS);
  const brdT = canvasTex(512, 256, (c, w, h) => {
    c.fillStyle = '#0B2236'; roundRectPath(c, 0, 0, w, h, 28); c.fill();
    c.fillStyle = '#24C5CB'; c.font = FT(56); c.textAlign = 'center'; c.fillText('BOLSA', w / 2, 74);
    c.font = FS(26, 700); c.fillStyle = 'rgba(255,255,255,.75)'; c.fillText('se negocia como una acción', w / 2, 116);
    [['ETF', '▲ 0.4 %', '#5BD38B'], ['A', '▲ 1.1 %', '#5BD38B'], ['B', '▼ 0.6 %', '#FF7A9A']].forEach(([n, v, col], i) => { const y = 160 + i * 34; c.fillStyle = '#fff'; c.font = FS(26, 800); c.textAlign = 'left'; c.fillText(n, 70, y); c.fillStyle = col; c.textAlign = 'right'; c.fillText(v, w - 70, y); });
  });
  const board = new THREE.Group(); board.position.set(2.7, 0.22, -1.6); flow.add(board);
  const bm = new THREE.Mesh(new THREE.BoxGeometry(3.4, 1.8, 0.14), std('#1b2a3a')); bm.position.y = 2.6; board.add(bm);
  const bf = new THREE.Mesh(new THREE.PlaneGeometry(3.3, 1.65), new THREE.MeshBasicMaterial({ map: brdT, toneMapped: false })); bf.position.set(0, 2.6, 0.08); board.add(bf);
  [-1.2, 1.2].forEach((x) => { const l = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.7, 0.12), std('#9aa9b6')); l.position.set(x, 0.85, 0); board.add(l); });
  // reloj (horario bursátil)
  const clk = new THREE.Group(); clk.position.set(2.7, 4.35, -1.5); flow.add(clk);
  const clkT = canvasTex(256, 256, (c, w, h) => { c.fillStyle = '#ffffff'; c.beginPath(); c.arc(w / 2, h / 2, 120, 0, Math.PI * 2); c.fill(); c.strokeStyle = '#1A84C4'; c.lineWidth = 12; c.stroke(); c.fillStyle = 'rgba(46,158,122,.22)'; c.beginPath(); c.moveTo(w / 2, h / 2); c.arc(w / 2, h / 2, 104, -Math.PI / 2 - 0.9, -Math.PI / 2 + 2.1); c.closePath(); c.fill(); for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; c.fillStyle = '#0B2236'; c.fillRect(w / 2 + Math.cos(a) * 92 - 4, h / 2 + Math.sin(a) * 92 - 4, 8, 8); } });
  const cf = new THREE.Mesh(new THREE.CircleGeometry(0.62, 48), new THREE.MeshBasicMaterial({ map: clkT, toneMapped: false })); clk.add(cf);
  const cr = new THREE.Mesh(new THREE.TorusGeometry(0.63, 0.05, 8, 48), std('#1A84C4')); clk.add(cr);
  const hand = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.46, 0.03), std('#0B2236')); hand.geometry.translate(0, 0.21, 0); hand.position.z = 0.03; clk.add(hand);
  const hand2 = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.32, 0.03), std('#E0457E')); hand2.geometry.translate(0, 0.14, 0); hand2.position.z = 0.04; clk.add(hand2);
  // comprador y vendedor
  const seller = miniValu({ seg: 30, outfit: 'suit' }); seller.root.scale.setScalar(2.4 / 4.82); seller.root.position.set(0.7, 0.22, 0.4); seller.root.rotation.y = 0.75; flow.add(seller.root);
  const buyer = miniValu({ seg: 30 }); buyer.root.scale.setScalar(2.4 / 4.82); buyer.root.position.set(4.7, 0.22, 0.4); buyer.root.rotation.y = -0.75; flow.add(buyer.root);
  const pay = coin('$', { r: 0.34, th: 0.1 }); pay.rotation.x = Math.PI / 2; flow.add(pay);

  // ---------- modo cápsulas ----------
  const caps = new THREE.Group(); sc.add(caps);
  const CX = [-5.4, -1.8, 1.8, 5.4], CC = ['#1A84C4', '#F2A33A', '#2F8FD8', '#C9A227'];
  const cargo = [];
  CX.forEach((x, i) => {
    const g = new THREE.Group(); g.position.set(x, 0, 0); caps.add(g);
    const p = new THREE.Mesh(new THREE.CylinderGeometry(1.35, 1.45, 0.26, 64), phys('#ffffff', { roughness: 0.3, clearcoat: 0.6 })); p.position.y = 0.13; p.receiveShadow = true; g.add(p);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.37, 0.05, 8, 64), std(CC[i], { emissive: CC[i], emissiveIntensity: 0.9 })); ring.rotation.x = Math.PI / 2; ring.position.y = 0.27; g.add(ring);
    const gl = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.15, 2.7, 48, 1, true), new THREE.MeshPhysicalMaterial({ color: '#e6f6ff', transparent: true, opacity: 0.2, roughness: 0.03, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false })); gl.position.y = 1.62; g.add(gl);
    const lid = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.2, 0.2, 48), phys('#dfe7ee', { metalness: 0.5, roughness: 0.25 })); lid.position.y = 3.05; g.add(lid);
    const t = ticket('ETF', '#0B2236', { sub: 'mismo formato' }); t.scale.setScalar(0.85); t.position.set(0, 3.55, 0.2); t.rotation.x = -0.1; g.add(t);
    const k = new THREE.Group(); k.position.y = 0.3; g.add(k); cargo.push(k);
    if (i === 0) [[-0.55, 1.5, -0.2], [0.05, 2.1, -0.35], [0.6, 1.2, 0.1], [-0.2, 0.9, 0.5], [0.5, 1.7, -0.5]].forEach(([a, h, b], j) => { const tw = tower({ h, w: 0.42, base: ['#24476a', '#2b5a87', '#1d3b5a'][j % 3] }); tw.position.set(a, 0, b); k.add(tw); });
    if (i === 1) [[-0.5, -0.3], [0.2, -0.45], [0.55, 0.3], [-0.2, 0.4]].forEach(([a, b]) => { const tw = tower({ h: 1.5, w: 0.44, win: '#ffe1b0', base: '#9a5a12' }); tw.position.set(a, 0, b); k.add(tw); });
    if (i === 2) [0, 1, 2].forEach((j) => { const c = certificate({ kick: 'BONO', title: ['Gobierno', 'Empresa', 'Empresa'][j], color: '#2F8FD8', seal: '%' }); c.scale.setScalar(0.9); c.position.set(0, 0.6 + j * 0.62, 0.1 - j * 0.08); c.rotation.set(-0.15, 0.25 - j * 0.25, 0.08 * (j - 1)); k.add(c); });
    if (i === 3) { const b = barrel(); b.scale.setScalar(0.95); b.position.set(0.45, 0, -0.25); k.add(b); const a = ingot(); a.position.set(-0.45, 0.02, 0.35); k.add(a); const a2 = ingot(); a2.position.set(-0.4, 0.32, 0.35); a2.rotation.y = 0.4; k.add(a2); const w = wheat(); w.position.set(-0.5, 0, -0.45); k.add(w); }
  });

  // etiquetas
  addLabel(set, 'Cartera del fondo<small>acciones A · B · C</small>', () => new THREE.Vector3(-5.6, 0.25, 2.4), 'l_port', 'light', { ay: 0 });
  addLabel(set, '1 participación<small>exposición a toda la cartera</small>', () => tk.position.clone().add(new THREE.Vector3(0.85, 0, 0)), 'l_tk', 'light', { ax: 0, ay: -50 });
  addLabel(set, 'Vendedor', () => new THREE.Vector3(0.7, 3.3, 0.4), 'l_sell', 'light');
  addLabel(set, 'Comprador', () => new THREE.Vector3(4.7, 3.3, 0.4), 'l_buy', 'light');
  addLabel(set, 'Horario bursátil', () => new THREE.Vector3(3.6, 4.35, -1.5), 'l_clock', 'light', { ax: 0, dx: 20 });
  const lNav = addLabel(set, '', () => new THREE.Vector3(-5.6, 5.9, 0), 'l_nav', 'light big');
  const lPx = addLabel(set, '', () => new THREE.Vector3(2.7, 5.5, -1.5), 'l_px', 'light big');
  const capN = [['SPY · VOO', 'S&P 500'], ['Sectorial', 'una misma industria'], ['De bonos', 'renta fija'], ['Materias primas', 'físico o contratos']];
  capN.forEach(([a, b], i) => addLabel(set, `${a}<small>${b}</small>`, () => new THREE.Vector3(CX[i], 0.2, 1.6), 'l_c' + i, 'light', { ay: 0 }));

  const tmp = new THREE.Vector3(), q = new THREE.Vector3();
  let lastN = '', lastP = '';
  set.update = (time) => {
    const capsOn = S.mode > 0.5; flow.visible = !capsOn; caps.visible = capsOn;
    // cápsulas
    if (capsOn) {
      [S.k0, S.k1, S.k2, S.k3].forEach((v, i) => { const k = clamp(v); cargo[i].visible = k > 0.001; cargo[i].scale.setScalar(Math.max(0.001, back(k))); cargo[i].rotation.y = Math.sin(time * 0.4 + i) * 0.25; });
      return;
    }
    // cartera
    const po = clamp(S.port); bk.visible = po > 0.001; bk.scale.setScalar(2.1 * Math.max(0.001, back(po)));
    cubes.forEach((m, i) => { const v = clamp(S.port * 1.8 - 0.3 - i * 0.25); m.visible = v > 0.001; m.position.copy(m.userData.home); m.position.y += (1 - smooth(0, 1, v)) * 3.2 + Math.sin(time * 1.3 + i) * 0.05; m.rotation.set(0.2, time * 0.3 + i, 0.1); m.scale.setScalar(Math.max(0.001, Math.min(1, v * 3))); });
    // ticket: centro → sobre la cartera → vendedor → comprador
    const t1 = smooth(0, 1, clamp(S.tk1)), t2 = smooth(0, 1, clamp(S.tk2)), tr = smooth(0, 1, clamp(S.trade));
    tmp.copy(P0).lerp(PB, t1);
    if (t2 > 0) { bez(PB, new THREE.Vector3(-2.4, 5.4, 1.4), PS, t2, q); tmp.lerp(q, Math.min(1, t2 * 4)); tmp.copy(q); }
    if (tr > 0) { bez(PS, new THREE.Vector3(2.7, 3.6, 1.8), PY, tr, tmp); }
    tmp.y += Math.sin(time * 1.6) * 0.06;
    tk.position.copy(tmp); tk.rotation.set(-0.1, Math.sin(time * 0.7) * 0.25 + (t2 > 0 && t2 < 1 ? t2 * 6.28 : 0), Math.sin(time * 1.1) * 0.05);
    // enlaces ticket ↔ acciones
    linkMat.opacity = 0.8 * clamp(S.link);
    links.forEach((l, i) => { const p = l.geometry.attributes.position; p.setXYZ(0, tk.position.x, tk.position.y - 0.3, tk.position.z); p.setXYZ(1, cubes[i].position.x, cubes[i].position.y, cubes[i].position.z); p.needsUpdate = true; l.visible = S.link > 0.01; });
    // bolsa
    const mk = clamp(S.mkt); [pS, board].forEach((o) => { o.visible = mk > 0.001; o.scale.setScalar(Math.max(0.001, back(mk))); });
    [seller, buyer].forEach((v, i) => { v.root.visible = mk > 0.001; v.root.scale.setScalar((2.4 / 4.82) * Math.max(0.001, back(clamp(S.mkt * 1.4 - i * 0.3)))); });
    pay.visible = tr > 0.001 && tr < 0.999; bez(PY, new THREE.Vector3(2.7, 1.6, 2.4), PS, tr, pay.position); pay.rotation.z = tr * 9;
    seller.armR.rotation.z = seller.armR.userData.rest + (t2 > 0.9 && tr < 0.2 ? 1.0 : 0);
    buyer.armR.rotation.z = buyer.armR.userData.rest + (tr > 0.85 ? 1.0 : tr > 0.02 && tr < 0.4 ? 0.7 : 0);
    const ck = clamp(S.clock); clk.visible = ck > 0.001; clk.scale.setScalar(Math.max(0.001, back(ck))); hand.rotation.z = -time * 1.2; hand2.rotation.z = -time * 0.1;
    // valor de la cartera vs precio en bolsa
    if (S.nav > 0.01) {
      const nav = 100 + Math.sin(time * 0.6) * 0.35, px = nav + 0.06 + Math.sin(time * 1.7) * 0.09;
      const n = `Valor de la cartera<b>$${nav.toFixed(2)}</b>`, p = `Precio en bolsa<b>$${px.toFixed(2)}</b>`;
      if (n !== lastN) { lNav.innerHTML = n; lastN = n; } if (p !== lastP) { lPx.innerHTML = p; lastP = p; }
    }
  };
  return set;
}
