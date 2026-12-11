// Set «liquidity»: dos puestos frente a frente, COMPRAS y VENTAS. Alta liquidez: muchas órdenes, filas de VALU y precios
// pegados (puente corto). Baja liquidez: pocas órdenes y precios lejanos (puente largo). Además: espectro de liquidez
// (efectivo → casa) y balanza de solvencia (activos vs deudas).
import { THREE, makeSet, canvasTex, roundRectPath, roundedBox, std, phys, gold, prng, clamp, back, smooth, lerp, addLabel } from './kit.js';
import { miniValu } from './valuModel.js';

const F = (w, s) => `${w} ${s}px "Open Sans"`;
function board(title, col) {
  return canvasTex(512, 256, (c, w, h, k) => { k = k ?? 0; c.fillStyle = '#0d1b2b'; roundRectPath(c, 0, 0, w, h, 28); c.fill(); c.fillStyle = col; roundRectPath(c, 0, 0, w, 76, 28); c.fill(); c.fillRect(0, 40, w, 36); c.fillStyle = '#fff'; c.font = F(800, 46); c.textAlign = 'center'; c.fillText(title, w / 2, 56); c.fillStyle = col === '#2E8B57' ? '#7CF2B6' : '#FF9AA8'; c.font = `700 92px "InValue Titulos", Comfortaa`; c.fillText(title === 'COMPRAS' ? (k ? '$95.00' : '$100.00') : (k ? '$105.00' : '$100.05'), w / 2, 190); }, { key: 0 });
}
function stand(title, col, side) {
  const g = new THREE.Group();
  const counter = new THREE.Mesh(roundedBox(2.6, 1.2, 1.6, 0.06), phys('#f6f7f9', { roughness: 0.4 })); counter.position.y = 0.6; g.add(counter);
  const stripe = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.0), new THREE.MeshBasicMaterial({ color: col })); stripe.position.set(side * 1.31, 0.65, 0); stripe.rotation.y = side * Math.PI / 2; g.add(stripe);
  const tex = board(title, col);
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.2, 10), std('#2a3340')); pole.position.set(-side * 0.6, 2.2, 0); g.add(pole);
  const b = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.2), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })); b.position.set(-side * 0.6, 3.55, 0.05); g.add(b);
  g.userData.tex = tex;
  return g;
}
function ticket() { return new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.24), new THREE.MeshStandardMaterial({ color: '#fffbe8', side: THREE.DoubleSide, roughness: 0.8 })); }
function cash() { const g = new THREE.Group(); for (let i = 0; i < 5; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.06, 0.55), std('#7fbf8a')); b.position.y = 0.03 + i * 0.065; b.rotation.y = i * 0.05; g.add(b); } const band = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.36, 0.57), std('#f1e6cf')); band.position.y = 0.17; g.add(band); return g; }
function cert() { const g = new THREE.Group(); const m = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.65, 0.04), std('#fbf6ea')); m.position.y = 0.45; m.rotation.x = -0.25; g.add(m); const s = new THREE.Mesh(new THREE.CircleGeometry(0.1, 16), std('#c9473f')); s.position.set(0.3, 0.3, 0.06); s.rotation.x = -0.25; g.add(s); return g; }
function goldBar() { const g = new THREE.Group(); for (let i = 0; i < 3; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.2, 0.3), gold()); b.position.set(i === 2 ? 0 : (i - 0.5) * 0.62, 0.1 + (i === 2 ? 0.2 : 0), 0); g.add(b); } return g; }
function home() { const g = new THREE.Group(); const b = new THREE.Mesh(roundedBox(1.2, 0.9, 1.0, 0.04), phys('#f4efe6')); b.position.y = 0.45; g.add(b); const r = new THREE.Mesh(new THREE.ConeGeometry(1.0, 0.6, 4), phys('#8E3F3F')); r.position.y = 1.2; r.rotation.y = Math.PI / 4; g.add(r); const s = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.36), new THREE.MeshBasicMaterial({ map: canvasTex(256, 112, (c, w, h) => { c.fillStyle = '#D2463F'; c.fillRect(0, 0, w, h); c.fillStyle = '#fff'; c.font = F(800, 44); c.textAlign = 'center'; c.fillText('SE VENDE', w / 2, 72); }) })); s.position.set(0, 0.5, 0.51); g.add(s); return g; }

export function makeLiquidity() {
  const set = makeSet('liquidity', { fov: 30, shadow: 12, key: 2.4, keyPos: [4, 11, 9], hemi: 1.05, sky: '#ffffff', ground: '#6a7a8a', rim: 1.1, S: { az: 0, el: 14, dist: 19, tx: 0, ty: 1.8, drift: 0.7 }, dragK: 0.4 });
  const S = set.S; Object.assign(S, { stands: 0, liq: 0, spec: 0, solv: 0, tilt: 0, race: 0, run: 0 });
  const sc = set.scene;
  const floor = new THREE.Mesh(new THREE.CircleGeometry(30, 64), new THREE.ShadowMaterial({ opacity: 0.16 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; sc.add(floor);
  const ST = new THREE.Group(); sc.add(ST);
  const buy = stand('COMPRAS', '#2E8B57', 1), sell = stand('VENTAS', '#D2463F', -1); ST.add(buy, sell);
  const bridge = new THREE.Mesh(new THREE.BoxGeometry(1, 0.12, 0.9), new THREE.MeshPhysicalMaterial({ color: '#D9A441', roughness: 0.3, metalness: 0.4 })); bridge.position.y = 1.15; ST.add(bridge);
  const tks = []; const r = prng(5);
  for (let i = 0; i < 36; i++) { const t = ticket(); t.userData = { side: i % 2 ? 1 : -1, ph: r() * 10, x: r(), y: r(), z: r() }; ST.add(t); tks.push(t); }
  const qB = [], qS = [];
  for (let i = 0; i < 4; i++) { const a = miniValu({ seg: 28 }); a.root.scale.setScalar(1.7 / 4.82); ST.add(a.root); qB.push(a); const b = miniValu({ seg: 28 }); b.root.scale.setScalar(1.7 / 4.82); ST.add(b.root); qS.push(b); }
  // espectro
  const SP = new THREE.Group(); sc.add(SP);
  const track = new THREE.Mesh(new THREE.BoxGeometry(13, 0.12, 0.9), new THREE.MeshBasicMaterial({ map: canvasTex(1024, 64, (c, w, h) => { const g = c.createLinearGradient(0, 0, w, 0); g.addColorStop(0, '#2EAE6A'); g.addColorStop(0.5, '#D9A441'); g.addColorStop(1, '#D2463F'); c.fillStyle = g; c.fillRect(0, 0, w, h); }) })); track.position.y = 0.06; SP.add(track);
  const items = [cash(), cert(), goldBar(), home()]; items.forEach((o, i) => { o.position.set(-5.2 + i * 3.45, 0.12, 0); SP.add(o); });
  // balanza de solvencia
  const BL = new THREE.Group(); sc.add(BL);
  const brass = gold();
  const base = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.2, 0.3, 32), std('#3a3833')); base.position.y = 0.15; BL.add(base);
  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, 4, 16), brass); post.position.y = 2.2; BL.add(post);
  const beam = new THREE.Group(); beam.position.y = 4.2; BL.add(beam);
  beam.add(new THREE.Mesh(new THREE.BoxGeometry(7, 0.16, 0.22), brass));
  const pans = [-1, 1].map((sd) => { const p = new THREE.Group(); p.position.x = sd * 3.3; beam.add(p); const ch = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.8, 6), std('#888')); ch.position.y = -0.9; p.add(ch); const pan = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 0.9, 0.2, 32), brass); pan.position.y = -1.8; p.add(pan); return p; });
  const left = new THREE.Group(); left.position.y = -1.7; pans[0].add(left);
  const lh = home(); lh.scale.setScalar(0.6); lh.position.set(-0.4, 0, 0); left.add(lh); const lc = goldBar(); lc.position.set(0.45, 0, 0.2); lc.scale.setScalar(0.8); left.add(lc);
  const right = new THREE.Group(); right.position.y = -1.7; pans[1].add(right);
  for (let i = 0; i < 2; i++) { const b = new THREE.Mesh(roundedBox(0.55, 0.45, 0.55, 0.04), phys('#D2463F')); b.position.set(-0.2 + i * 0.45, 0.23 + i * 0.1, 0); right.add(b); }

  // carrera de liquidez: ¿cuánto tardas en volverlo efectivo y cuánto pierdes?
  const RC = new THREE.Group(); sc.add(RC);
  const LZ = [-2.7, -0.9, 0.9, 2.7], XS = -6.6, XF = 5.4;
  const laneTex = canvasTex(1024, 128, (c, w, h) => { c.fillStyle = '#f4f8fb'; c.fillRect(0, 0, w, h); c.fillStyle = 'rgba(11,34,54,.08)'; for (let x = 0; x < w; x += 64) c.fillRect(x, h / 2 - 3, 34, 6); });
  const LC = ['#dff3e6', '#dcecf8', '#f8eccf', '#f8dede'];
  LZ.forEach((z, i) => { const l = new THREE.Mesh(new THREE.BoxGeometry(14.2, 0.08, 1.5), new THREE.MeshStandardMaterial({ map: laneTex, color: LC[i], roughness: 0.8 })); l.position.set(-0.6, 0.04, z); l.receiveShadow = true; RC.add(l); });
  const chk = canvasTex(64, 512, (c, w, h) => { for (let y = 0; y < h; y += 32) for (let x = 0; x < w; x += 32) { c.fillStyle = ((x + y) / 32) % 2 ? '#0B2236' : '#ffffff'; c.fillRect(x, y, 32, 32); } });
  const fin = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.1, 7.4), new THREE.MeshStandardMaterial({ map: chk })); fin.position.set(XF + 0.9, 0.06, 0); RC.add(fin);
  // la meta: letrero «$ EFECTIVO» de frente a la cámara, detrás de la línea de llegada
  const booth = new THREE.Group(); booth.position.set(XF + 0.9, 0, -4.3); RC.add(booth);
  [-2.0, 2.0].forEach((x) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 3.0, 14), std('#c9d3db')); m.position.set(x, 1.5, 0); booth.add(m); });
  const sign = new THREE.Mesh(roundedBox(5.0, 1.3, 0.18, 0.1), std('#1d6b43')); sign.position.set(0, 3.3, 0); booth.add(sign);
  const signTx = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 1.0), new THREE.MeshBasicMaterial({ transparent: true, map: canvasTex(1024, 224, (c, w, h) => { c.clearRect(0, 0, w, h); c.fillStyle = '#fff'; c.font = '800 118px "Open Sans"'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('$ EFECTIVO', w / 2, h / 2 + 8); }) }));
  signTx.position.set(0, 3.3, 0.24); booth.add(signTx);
  const runners = [cash(), cert(), goldBar(), home()];
  const DUR = [0.02, 0.22, 0.6, 1.0], VAL = [100, 100, 97, 90];
  runners.forEach((o, i) => { o.position.set(XS, 0.1, LZ[i]); o.scale.setScalar([1.35, 1.5, 1.4, 0.9][i]); RC.add(o); });
  const piles = VAL.map((v, i) => { const g = new THREE.Group(); g.position.set(XF + 1.25, 0.1, LZ[i]); RC.add(g); const n = Math.round(v / 10); for (let k = 0; k < n; k++) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.07, 24), gold()); c.position.y = 0.04 + k * 0.075; g.add(c); } return g; });
  sc.traverse((m) => { if (m.isMesh && m !== floor) m.castShadow = true; });

  addLabel(set, 'Diferencia de precio', () => bridge.position.clone().add(new THREE.Vector3(0, -0.2, 0.6)), 'l_spread', 'light', { ay: 0, dy: 10 });
  ['Efectivo<small>más líquido</small>', 'Acciones', 'Oro', 'Casa<small>menos líquido</small>'].forEach((n, i) => addLabel(set, n, () => new THREE.Vector3(-5.2 + i * 3.45, -0.2, 0.7), 'l_i' + i, 'light', { ay: 0, dy: 10 }));
  addLabel(set, '<b style="color:#1f8a52">Más líquido</b>', () => new THREE.Vector3(-6.2, 2.1, 0), 'l_mas', 'light');
  addLabel(set, '<b style="color:#c0392b">Menos líquido</b>', () => new THREE.Vector3(6.2, 2.3, 0), 'l_menos', 'light');
  addLabel(set, 'Lo que tienes<small>casa, ahorro, inversiones · $800,000</small>', () => pans[0].localToWorld(new THREE.Vector3(0, -2.3, 1.2)), 'l_act', 'light', { ay: 0 });
  addLabel(set, 'Lo que debes<small>hipoteca, tarjetas · $500,000</small>', () => pans[1].localToWorld(new THREE.Vector3(0, -2.3, 1.2)), 'l_deb', 'light', { ay: 0 });
  ['Efectivo', 'Acción<small>empresa grande</small>', 'Oro', 'Casa'].forEach((n, i) => addLabel(set, n, () => new THREE.Vector3(XS - 1.5, 0.2, LZ[i]), 'l_n' + i, 'light', { ax: -100, ay: -50 }));
  ['$100<small>al instante</small>', '$100<small>en minutos</small>', '$97<small>en días</small>', '$90<small>en meses · si urge</small>'].forEach((n, i) => addLabel(set, n, () => new THREE.Vector3(XF + 1.7, 0.9, LZ[i]), 'l_v' + i, 'light', { ax: 0, ay: -50 }));


  let shownK = -1;
  set.update = (time) => {
    const q = clamp(S.liq), gap = lerp(0.9, 4.4, smooth(0, 1, q));
    ST.visible = S.stands > 0.001; ST.scale.setScalar(Math.max(0.001, back(clamp(S.stands))));
    buy.position.x = -gap - 1.3; sell.position.x = gap + 1.3;
    bridge.scale.x = gap * 2; bridge.material.color.set(q > 0.5 ? '#D2463F' : '#2EAE6A');
    const k = q > 0.5 ? 1 : 0; if (k !== shownK) { shownK = k; buy.userData.tex.userData.job.redraw(k); sell.userData.tex.userData.job.redraw(k); }
    const nT = Math.round(lerp(36, 4, q));
    tks.forEach((t, i) => { const u = t.userData; t.visible = i < nT; const sx = u.side < 0 ? buy.position.x : sell.position.x; t.position.set(sx + (u.x - 0.5) * 2.2, 1.6 + ((time * 0.4 + u.y) % 1) * 2.4, (u.z - 0.5) * 1.4 + 1.0); t.rotation.set(time + u.ph, time * 1.3 + u.ph, 0.3); });
    const nQ = q > 0.5 ? 1 : 4;
    [qB, qS].forEach((L, s) => L.forEach((v, i) => { v.root.visible = i < nQ; const sx = s === 0 ? buy.position.x - 2.0 - i * 1.0 : sell.position.x + 2.0 + i * 1.0; v.root.position.set(sx, 0, 0.6 + Math.sin(i) * 0.3); v.root.rotation.y = s === 0 ? 1.2 : -1.2; v.root.position.y = Math.abs(Math.sin(time * 3 + i)) * 0.05; v.armR.rotation.z = v.armR.userData.rest + (i === 0 ? 1.4 + Math.sin(time * 4) * 0.2 : 0); }));

    RC.visible = S.race > 0.001; RC.scale.setScalar(Math.max(0.001, back(clamp(S.race))));
    runners.forEach((o, i) => { const k = smooth(0, 1, clamp(S.run / DUR[i])); o.position.x = lerp(XS, XF, k); o.position.y = 0.1 + (k > 0 && k < 1 ? Math.abs(Math.sin(time * (i === 3 ? 3 : 9) + i)) * (i === 3 ? 0.08 : 0.25) : 0); o.visible = k < 0.999; const pk = smooth(0.92, 1, k); piles[i].scale.setScalar(Math.max(0.001, pk)); piles[i].visible = pk > 0.001; });
    SP.visible = S.spec > 0.001; SP.scale.setScalar(Math.max(0.001, back(clamp(S.spec))));
    items.forEach((o, i) => { o.rotation.y = Math.sin(time * 0.8 + i) * 0.25; });
    BL.visible = S.solv > 0.001; BL.scale.setScalar(Math.max(0.001, back(clamp(S.solv))));
    beam.rotation.z = (S.tilt * 0.16) + Math.sin(time * 1.3) * 0.01; pans.forEach((p) => { p.rotation.z = -beam.rotation.z; });
  };
  return set;
}
