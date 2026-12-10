// Set «duel»: plano partido. Izquierda: escritorio de trader con 3 monitores frenéticos (VALU estresado).
// Derecha: cena tranquila de dos VALU de traje con una laptop que sube lento y un calendario que pasa los meses.
import { THREE, makeSet, canvasTex, roundRectPath, roundedBox, std, phys, prng, clamp, back, addLabel } from './kit.js';
import { miniValu } from './valuModel.js';

const F = (w, s) => `${w} ${s}px "Open Sans"`;

function candleTex(seed, up = 0) {
  const tex = canvasTex(1024, 512, (c, w, h) => {
    c.fillStyle = '#07101e'; c.fillRect(0, 0, w, h);
    c.strokeStyle = 'rgba(120,160,220,.12)'; c.lineWidth = 2; for (let i = 1; i < 8; i++) { c.beginPath(); c.moveTo(0, i * 64); c.lineTo(w, i * 64); c.stroke(); }
    const r = prng(seed); let y = h * 0.5;
    for (let i = 0; i < 40; i++) {
      const x = 14 + i * 25.4, o = y, cl = Math.min(h - 60, Math.max(60, y + (r() - 0.5 - up) * 120)), hi = Math.min(o, cl) - r() * 40, lo = Math.max(o, cl) + r() * 40;
      const g = cl < o; c.strokeStyle = c.fillStyle = g ? '#2EE59D' : '#FF4D6A';
      c.lineWidth = 3; c.beginPath(); c.moveTo(x + 8, hi); c.lineTo(x + 8, lo); c.stroke();
      c.fillRect(x, Math.min(o, cl), 16, Math.max(4, Math.abs(cl - o)));
      y = cl;
    }
  }, { repeat: true });
  return tex;
}
function tickerTex() {
  return canvasTex(2048, 96, (c, w, h) => {
    c.fillStyle = '#05070c'; c.fillRect(0, 0, w, h);
    const items = [['ACC A', '+2.4%', 1], ['ETF B', '−1.8%', 0], ['FIBRA C', '+0.9%', 1], ['VALU', '−3.1%', 0], ['TACOS', '+5.6%', 1], ['ORO', '−0.7%', 0], ['MXN', '+0.3%', 1], ['CRIPTO', '−6.2%', 0]];
    let x = 20; c.textBaseline = 'middle';
    items.forEach(([n, v, up]) => { c.fillStyle = '#ffd36b'; c.font = F(800, 44); c.fillText(n, x, h / 2); x += c.measureText(n).width + 14; c.fillStyle = up ? '#2EE59D' : '#FF4D6A'; c.fillText((up ? '▲ ' : '▼ ') + v, x, h / 2); x += c.measureText('▲ ' + v).width + 60; });
  }, { repeat: true });
}
function monitor(tex) {
  const g = new THREE.Group();
  const frame = new THREE.Mesh(roundedBox(1.5, 0.95, 0.08, 0.04), phys('#11151c', { metalness: 0.4, roughness: 0.4 })); g.add(frame);
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 0.85), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })); scr.position.z = 0.045; g.add(scr);
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 0.5, 10), std('#22262e', { metalness: 0.6 })); neck.position.set(0, -0.62, -0.05); g.add(neck);
  const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.28, 0.04, 20), std('#22262e', { metalness: 0.6 })); foot.position.set(0, -0.86, -0.05); g.add(foot);
  g.userData.scr = scr;
  return g;
}
function cupStack() {
  const g = new THREE.Group(), m = phys('#f2f2ee', { roughness: 0.4 });
  [[0, 0], [0.22, 0.1], [-0.2, 0.18], [0.05, -0.2]].forEach(([x, z], i) => { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.07, 0.24, 14), m); c.position.set(x, 0.12, z); c.rotation.z = i === 3 ? 1.4 : 0; if (i === 3) c.position.y = 0.08; g.add(c); const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.03, 14), std('#3a2a20')); lid.position.copy(c.position); lid.position.y += i === 3 ? 0 : 0.13; if (i !== 3) g.add(lid); });
  return g;
}
function clockFace() {
  const g = new THREE.Group();
  const face = new THREE.Mesh(new THREE.CircleGeometry(0.55, 40), new THREE.MeshBasicMaterial({ map: canvasTex(256, 256, (c, w) => { c.fillStyle = '#fbfbf8'; c.beginPath(); c.arc(w / 2, w / 2, w / 2, 0, 7); c.fill(); c.fillStyle = '#1b2430'; for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; c.fillRect(w / 2 + Math.sin(a) * 104 - 3, w / 2 - Math.cos(a) * 104 - 10, 6, 20); } }) }));
  g.add(face);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.05, 8, 40), std('#1b1b1f', { metalness: 0.5 })); g.add(rim);
  const hm = new THREE.MeshBasicMaterial({ color: '#1b2430' });
  const hh = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.3, 0.02), hm); hh.geometry.translate(0, 0.14, 0); hh.position.z = 0.02; g.add(hh);
  const mh = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.45, 0.02), new THREE.MeshBasicMaterial({ color: '#D2463F' })); mh.geometry.translate(0, 0.2, 0); mh.position.z = 0.03; g.add(mh);
  g.userData = { hh, mh };
  return g;
}
function chair(color = '#2a2f3a') {
  const g = new THREE.Group(), m = phys(color, { roughness: 0.5 });
  const seat = new THREE.Mesh(roundedBox(0.8, 0.12, 0.8, 0.05), m); seat.position.y = 0.72; g.add(seat);
  const backr = new THREE.Mesh(roundedBox(0.8, 0.9, 0.1, 0.05), m); backr.position.set(0, 1.2, -0.36); g.add(backr);
  [[-0.32, -0.32], [0.32, -0.32], [-0.32, 0.32], [0.32, 0.32]].forEach(([x, z]) => { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.7, 8), std('#3b2b20')); l.position.set(x, 0.35, z); g.add(l); });
  return g;
}
function wineGlass() {
  const pts = [[0, 0], [0.14, 0], [0.14, 0.015], [0.02, 0.03], [0.02, 0.3], [0.13, 0.4], [0.15, 0.55], [0.13, 0.62]].map(([x, y]) => new THREE.Vector2(x, y));
  const g = new THREE.Mesh(new THREE.LatheGeometry(pts, 24), new THREE.MeshPhysicalMaterial({ color: '#ffffff', transmission: 0, transparent: true, opacity: 0.35, roughness: 0.05, clearcoat: 1, side: THREE.DoubleSide }));
  const wine = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.1, 0.12, 20), std('#7a1a2a', { roughness: 0.2 })); wine.position.y = 0.46; const grp = new THREE.Group(); grp.add(g, wine); return grp;
}

export function makeDuel() {
  const set = makeSet('duel', { fov: 30, shadow: 12, key: 1.6, keyPos: [3, 10, 8], hemi: 0.6, sky: '#dfe8ff', ground: '#2a2230', rim: 1.2, S: { az: 0, el: 10, dist: 21, tx: 0, ty: 1.8, tz: 0, drift: 0.7 }, dragK: 0.4 });
  const S = set.S; Object.assign(S, { frenzy: 1, cal: 0, calm: 1, trade: 1, split: 1 });
  const sc = set.scene;
  // pisos
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(9.5, 9), std('#161c2a', { roughness: 0.4, metalness: 0.2 })); fl.rotation.x = -Math.PI / 2; fl.position.set(-4.75, 0, 0.5); fl.receiveShadow = true; sc.add(fl);
  const wood = canvasTex(512, 512, (c, w, h) => { const r = prng(5); for (let i = 0; i < 8; i++) { const b = 150 + r() * 25; c.fillStyle = `rgb(${b + 30},${b - 15},${b - 60})`; c.fillRect(i * 64, 0, 64, h); c.fillStyle = 'rgba(60,30,10,.4)'; c.fillRect(i * 64, 0, 2, h); } }, { repeat: true }); wood.repeat.set(2, 2);
  const fr = new THREE.Mesh(new THREE.PlaneGeometry(9.5, 9), std('#ffffff', { map: wood, roughness: 0.6 })); fr.rotation.x = -Math.PI / 2; fr.position.set(4.75, 0, 0.5); fr.receiveShadow = true; sc.add(fr);
  const wl = new THREE.Mesh(new THREE.PlaneGeometry(9.5, 7), std('#1c2436', { roughness: 0.9 })); wl.position.set(-4.75, 3.5, -4); sc.add(wl);
  const wr = new THREE.Mesh(new THREE.PlaneGeometry(9.5, 7), std('#efe2cf', { roughness: 0.95 })); wr.position.set(4.75, 3.5, -4); sc.add(wr);
  // divisor luminoso
  const div = new THREE.Mesh(new THREE.PlaneGeometry(0.06, 7), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.8 })); div.position.set(0, 3.5, -3.98); sc.add(div);
  const divF = new THREE.Mesh(new THREE.PlaneGeometry(0.06, 9), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.6 })); divF.rotation.x = -Math.PI / 2; divF.position.set(0, 0.01, 0.5); sc.add(divF);

  // ---- Trading ----
  const T = new THREE.Group(); sc.add(T);
  const desk = new THREE.Group(); desk.position.set(-4.6, 0, -1.4); T.add(desk);
  const dm = phys('#2b3240', { roughness: 0.35 });
  const top = new THREE.Mesh(roundedBox(4.6, 0.1, 1.5, 0.04), dm); top.position.y = 1.0; desk.add(top);
  [[-2.1, -0.6], [2.1, -0.6], [-2.1, 0.6], [2.1, 0.6]].forEach(([x, z]) => { const l = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1, 0.08), std('#151922', { metalness: 0.5 })); l.position.set(x, 0.5, z); desk.add(l); });
  const texs = [candleTex(3, 0.04), candleTex(8, -0.05), candleTex(13, 0)];
  const mons = [];
  [[-1.55, 0.35], [0, 0], [1.55, -0.35]].forEach(([x, ry], i) => { const m = monitor(texs[i]); m.position.set(x, 1.94, -0.2); m.rotation.y = ry; desk.add(m); mons.push(m); });
  const upper = [];
  [[-0.78, 0.2], [0.78, -0.2]].forEach(([x, ry], i) => { const m = monitor(candleTex(21 + i, i ? 0.05 : -0.04)); m.position.set(x, 2.95, -0.35); m.rotation.y = ry; m.rotation.x = 0.1; m.children[2].visible = m.children[3].visible = false; desk.add(m); upper.push(m); });
  const cups = cupStack(); cups.position.set(1.7, 1.05, 0.45); desk.add(cups);
  const papers = []; const pr = prng(31);
  for (let i = 0; i < 14; i++) { const p = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.56), std('#f4f1ea', { side: THREE.DoubleSide })); p.userData = { x: -7 + pr() * 5.5, z: -1 + pr() * 3, s: 0.4 + pr() * 0.8, ph: pr() * 10 }; T.add(p); papers.push(p); }
  const tick = tickerTex(); tick.repeat.set(1.6, 1);
  const tape = new THREE.Mesh(new THREE.PlaneGeometry(8.6, 0.42), new THREE.MeshBasicMaterial({ map: tick, toneMapped: false })); tape.position.set(-4.75, 5.2, -3.95); T.add(tape);
  const clk = clockFace(); clk.position.set(-8.0, 3.6, -3.95); T.add(clk);
  const ch1 = chair('#1f2430'); ch1.position.set(-4.4, 0, 0.6); ch1.rotation.y = Math.PI; T.add(ch1);
  const trader = miniValu({ outfit: 'trader', seg: 36 }); trader.root.scale.setScalar(2.05 / 4.82); trader.root.position.set(-2.0, 0, 0.6); trader.root.rotation.y = -0.85; T.add(trader.root);
  const lr = new THREE.PointLight('#ff4d6a', 0, 7, 2); lr.position.set(-4.6, 2.2, 0.4); T.add(lr);
  const lg = new THREE.PointLight('#2ee59d', 0, 7, 2); lg.position.set(-3.6, 2.2, 0.4); T.add(lg);

  // ---- Inversión ----
  const I = new THREE.Group(); sc.add(I);
  const table = new THREE.Group(); table.position.set(4.6, 0, -0.6); I.add(table);
  const cloth = std('#fbfaf6', { roughness: 0.85 });
  const tt = new THREE.Mesh(new THREE.CylinderGeometry(1.45, 1.45, 0.08, 48), cloth); tt.position.y = 1.0; table.add(tt);
  const skirt = new THREE.Mesh(new THREE.CylinderGeometry(1.45, 1.6, 0.9, 48, 1, true), cloth); skirt.position.y = 0.55; table.add(skirt);
  [-1, 1].forEach((sd) => { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.03, 28), phys('#ffffff', { roughness: 0.2 })); p.position.set(sd * 0.85, 1.06, 0.1); table.add(p); const food = new THREE.Mesh(new THREE.SphereGeometry(0.18, 16, 10), std(sd > 0 ? '#c46a3a' : '#7aa84a')); food.scale.y = 0.5; food.position.set(sd * 0.85, 1.1, 0.1); table.add(food); const wg = wineGlass(); wg.position.set(sd * 0.75, 1.04, -0.42); table.add(wg); });
  const candle = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.4, 12), std('#fff6e0')); candle.position.set(0, 1.24, -0.55); table.add(candle);
  const flame = new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 8), new THREE.MeshBasicMaterial({ color: '#ffcc66' })); flame.scale.y = 1.8; flame.position.set(0, 1.5, -0.55); table.add(flame);
  const fl2 = new THREE.PointLight('#ffb35a', 3, 5, 2); fl2.position.set(4.6, 1.7, -1.1); I.add(fl2);
  // laptop con gráfica lenta
  const lapTex = canvasTex(640, 400, (c, w, h, k) => {
    c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#0A2B42'; c.font = F(800, 30); c.fillText('Mi portafolio', 24, 46);
    c.strokeStyle = '#e3eaf0'; c.lineWidth = 2; for (let i = 1; i < 6; i++) { c.beginPath(); c.moveTo(0, 60 + i * 56); c.lineTo(w, 60 + i * 56); c.stroke(); }
    c.strokeStyle = '#2E8B57'; c.lineWidth = 8; c.lineJoin = 'round'; c.beginPath();
    for (let i = 0; i <= 30; i++) { const x = 20 + i * 20, y = 360 - i * 8.5 - Math.sin(i * 0.9) * 10; i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke();
    c.fillStyle = '#2E8B57'; c.font = F(800, 34); c.fillText('+ años', 470, 120);
  });
  const lap = new THREE.Group(); lap.position.set(0, 1.05, 0.55); lap.rotation.y = Math.PI; table.add(lap);
  const lb = new THREE.Mesh(roundedBox(1.0, 0.05, 0.7, 0.02), std('#cfd5dc', { metalness: 0.7, roughness: 0.35 })); lap.add(lb);
  const lid = new THREE.Group(); lid.position.set(0, 0.02, -0.34); lap.add(lid);
  const lm = new THREE.Mesh(roundedBox(1.0, 0.66, 0.03, 0.015), std('#cfd5dc', { metalness: 0.7 })); lm.position.y = 0.33; lid.add(lm);
  const ls = new THREE.Mesh(new THREE.PlaneGeometry(0.92, 0.58), new THREE.MeshBasicMaterial({ map: lapTex, toneMapped: false })); ls.position.set(0, 0.33, -0.02); ls.rotation.y = Math.PI; lid.add(ls);
  lid.rotation.x = 0.25;
  const inv1 = miniValu({ outfit: 'suit', seg: 36 }), inv2 = miniValu({ outfit: 'suit', seg: 36, suitColor: '#3a2f45' });
  [[inv1, 3.15, 1.2], [inv2, 6.05, -1.2]].forEach(([v, x, ry]) => { v.root.scale.setScalar(2.0 / 4.82); v.root.position.set(x, 0.05, -0.55); v.root.rotation.y = ry; I.add(v.root); });
  [[3.0, Math.PI / 2], [6.2, -Math.PI / 2]].forEach(([x, ry]) => { const c = chair('#6b4a33'); c.position.set(x, 0, -0.6); c.rotation.y = ry + Math.PI; c.scale.setScalar(0.9); I.add(c); });
  // lámpara colgante
  const pend = new THREE.Mesh(new THREE.ConeGeometry(0.6, 0.5, 32, 1, true), new THREE.MeshStandardMaterial({ color: '#1f2a24', side: THREE.DoubleSide, roughness: 0.5 })); pend.position.set(4.6, 4.0, -0.6); I.add(pend);
  const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 3, 6), std('#111')); cord.position.set(4.6, 5.7, -0.6); I.add(cord);
  const pl = new THREE.PointLight('#ffd49a', 14, 9, 1.8); pl.position.set(4.6, 3.6, -0.6); pl.castShadow = true; pl.shadow.mapSize.set(1024, 1024); I.add(pl);
  // calendario de pared
  const PAGES = ['Lunes', '2 meses', '8 meses', 'Años'];
  const calTex = canvasTex(360, 420, (c, w, h, k) => {
    k = k ?? 0; c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#8E3F3F'; c.fillRect(0, 0, w, 100); c.fillStyle = '#fff'; c.font = F(800, 40); c.textAlign = 'center'; c.fillText('Calendario', w / 2, 64);
    c.fillStyle = '#0A2B42'; c.font = `700 ${PAGES[k].length > 6 ? 76 : 92}px "InValue Titulos", Comfortaa`; c.fillText(PAGES[k], w / 2, 280);
    c.fillStyle = '#7d8a96'; c.font = F(600, 26); c.fillText('mantener', w / 2, 360); c.textAlign = 'left';
  }, { key: 0 });
  const cal = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.75), new THREE.MeshBasicMaterial({ map: calTex })); cal.position.set(7.3, 3.6, -3.95); I.add(cal);
  const page = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.32), new THREE.MeshBasicMaterial({ color: '#ffffff', side: THREE.DoubleSide, transparent: true })); page.geometry.translate(0, -0.66, 0); page.position.set(7.3, 3.06 + 0.66 - 0.21, -3.9); I.add(page);
  // planta
  const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.3, 0.6, 20), phys('#d9cbb5')); pot.position.set(8.3, 0.3, -3.2); I.add(pot);
  for (let i = 0; i < 9; i++) { const l = new THREE.Mesh(new THREE.SphereGeometry(0.35, 10, 8), std('#3f8f58')); l.scale.set(0.5, 1.4, 0.2); l.position.set(8.3 + Math.cos(i) * 0.25, 1.1 + (i % 3) * 0.25, -3.2 + Math.sin(i) * 0.25); l.rotation.set(Math.sin(i) * 0.6, i, Math.cos(i) * 0.6); I.add(l); }

  sc.traverse((m) => { if (m.isMesh && ![fl, fr, wl, wr, div, divF].includes(m)) m.castShadow = true; });

  addLabel(set, 'Trading<small>corto plazo · alta frecuencia</small>', () => new THREE.Vector3(-4.6, 4.4, -1.4), 'l_trade', 'light');
  addLabel(set, 'Inversión<small>largo plazo · baja frecuencia</small>', () => new THREE.Vector3(4.6, 4.7, -0.6), 'l_inv', 'light');
  set.spots = { trade: [-4.6, 0, 1.2], inv: [4.6, 0, 1.6] };

  let lastCal = -1, flip = 0, prevT = 0;
  set.update = (time) => {
    const dt = Math.min(0.1, Math.max(0, time - prevT)); prevT = time;
    const f = S.frenzy;
    texs.forEach((tx, i) => { tx.offset.x += dt * (0.22 + i * 0.07) * f; });
    upper.forEach((m, i) => { m.userData.scr.material.map.offset.x += dt * 0.3 * f; });
    tick.offset.x += dt * 0.12 * (0.4 + f);
    clk.userData.mh.rotation.z = -time * (0.4 + 9 * f); clk.userData.hh.rotation.z = -time * (0.04 + 0.8 * f);
    const flash = Math.max(0, Math.sin(time * 7.3)) * f, flash2 = Math.max(0, Math.sin(time * 5.1 + 2)) * f;
    lr.intensity = 8 * flash * S.trade; lg.intensity = 6 * flash2 * S.trade;
    papers.forEach((p) => { const u = p.userData, ph = ((time * 0.22 * u.s + u.ph) % 1); p.visible = f > 0.05; p.position.set(u.x + Math.sin(time * 1.7 + u.ph) * 0.4, 5.2 - ph * 5.2, u.z); p.rotation.set(time * 2 * u.s + u.ph, time * 1.3 + u.ph, time * u.s); p.material.opacity = 1; });
    // trader: aletas agitadas y cabeza
    const A = trader;
    A.armL.rotation.z = -2.1 - Math.sin(time * 12) * 0.4 * f; A.armR.rotation.z = 2.1 + Math.sin(time * 12 + 1) * 0.4 * f;
    A.headPivot.rotation.y = Math.sin(time * 3.1) * 0.45 * f; A.headPivot.rotation.x = 0.1;
    A.brow.rotation.z = 0.2; A.brow.position.y = -0.04;
    A.root.position.y = Math.abs(Math.sin(time * 8)) * 0.05 * f;
    // inversionistas tranquilos
    inv1.headPivot.rotation.x = Math.sin(time * 1.1) * 0.06; inv2.headPivot.rotation.x = Math.sin(time * 1.1 + 1) * 0.06;
    inv1.armR.rotation.z = inv1.armR.userData.rest + Math.max(0, Math.sin(time * 0.7)) * 0.9; inv2.armL.rotation.z = inv2.armL.userData.rest - Math.max(0, Math.sin(time * 0.7 + 2)) * 0.6;
    flame.scale.set(1 + Math.sin(time * 13) * 0.1, 1.8 + Math.sin(time * 9) * 0.2, 1);
    fl2.intensity = 3 * (0.9 + Math.sin(time * 11) * 0.1) * S.calm;
    // calendario: pasa la hoja al cambiar
    const k = Math.round(clamp(S.cal, 0, 3));
    if (k !== lastCal) { if (lastCal >= 0) flip = 1; lastCal = k; calTex.userData.job.redraw(k); }
    flip = Math.max(0, flip - dt * 1.8); page.visible = flip > 0.01; page.rotation.x = -(1 - flip) * Math.PI * 0.95; page.material.opacity = flip;
  };
  return set;
}
