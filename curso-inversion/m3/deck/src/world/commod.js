// Set «commod»: materias primas.
// Modo 0 (lógica): S.items · S.sacks · S.std estándar · S.swap intercambio · S.sup oferta · S.dem demanda · S.price
// Modo 1 (cosecha → contrato): S.farm · S.unc incertidumbre · S.deal contrato · S.lock precio pactado
// Modo 2 (familias): S.f0 metales · S.f1 energéticos · S.f2 agrícolas
import { THREE, makeSet, nightSpot, canvasTex, roundRectPath, std, phys, clamp, smooth, back, addLabel } from './kit.js';
import { miniValu } from './valuModel.js';
import { ingot, barrel, wheat, sack, corn, coin, certificate, tower, FT, FS } from './props.js';

const bez = (a, c, b, t, out) => out.set(0, 0, 0).addScaledVector(a, (1 - t) * (1 - t)).addScaledVector(c, 2 * (1 - t) * t).addScaledVector(b, t * t);

function strawHat() {
  const g = new THREE.Group(), m = std('#E3C27A', { roughness: 0.85 });
  const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.86, 0.62, 32), m); crown.position.y = 0.98; g.add(crown);
  const brim = new THREE.Mesh(new THREE.CylinderGeometry(1.62, 1.66, 0.06, 40), m); brim.position.y = 0.7; g.add(brim);
  const band = new THREE.Mesh(new THREE.CylinderGeometry(0.87, 0.87, 0.16, 32), std('#8E3F3F')); band.position.y = 0.78; g.add(band);
  g.rotation.x = -0.1; return g;
}
function tank() {
  const g = new THREE.Group();
  const b = new THREE.Mesh(new THREE.CapsuleGeometry(0.42, 0.9, 8, 24), phys('#dfe7ee', { metalness: 0.6, roughness: 0.3 })); b.rotation.z = Math.PI / 2; b.position.y = 0.55; g.add(b);
  const f = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.42, 16), std('#3FA9F5', { emissive: '#3FA9F5', emissiveIntensity: 1.2 })); f.position.set(0, 1.25, 0); g.add(f);
  [-0.45, 0.45].forEach((x) => { const l = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.3, 0.6), std('#9aa9b6')); l.position.set(x, 0.15, 0); g.add(l); });
  return g;
}

export function makeCommod() {
  const set = makeSet('commod', { fov: 32, shadow: 12, key: 1.8, keyPos: [4, 13, 9], hemi: 1.1, sky: '#ffffff', ground: '#c9d6e0', rim: 1.0, S: { az: 0, el: 10, dist: 24, tx: 0, ty: 2.4, drift: 0.6 }, dragK: 0.35 });
  const S = set.S; Object.assign(S, { mode: 0, items: 0, sacks: 0, std: 0, swap: 0, sup: 0, dem: 0, price: 0, farm: 0, unc: 0, deal: 0, lock: 0, f0: 0, f1: 0, f2: 0 });
  const sc = set.scene;
  nightSpot(set, 0, 0, { r: 3.4, h: 11 }); nightSpot(set, -6.4, 0.2, { r: 2.6, h: 10, k: 0.75 }); nightSpot(set, 6.4, 0.2, { r: 2.6, h: 10, k: 0.75 });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(80, 40), std('#f5f3ef', { roughness: 0.6 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; sc.add(floor);
  const plat = (par, x, z, r, col) => { const g = new THREE.Group(); const p = new THREE.Mesh(new THREE.CylinderGeometry(r, r + 0.1, 0.22, 64), phys('#ffffff', { roughness: 0.3, clearcoat: 0.6 })); p.position.y = 0.11; p.receiveShadow = true; g.add(p); const ring = new THREE.Mesh(new THREE.TorusGeometry(r + 0.02, 0.05, 8, 64), std(col, { emissive: col, emissiveIntensity: 0.8 })); ring.rotation.x = Math.PI / 2; ring.position.y = 0.23; g.add(ring); g.position.set(x, 0, z); par.add(g); return g; };

  // ---------- modo 0: lógica ----------
  const m0 = new THREE.Group(); sc.add(m0);
  plat(m0, 0, 0, 2.6, '#EE7F35');
  const items = new THREE.Group(); items.position.y = 0.22; m0.add(items);
  const ig = ingot(); ig.position.set(-1.3, 0, 0.3); items.add(ig); const ig2 = ingot(); ig2.position.set(-1.25, 0.3, 0.3); ig2.rotation.y = 0.3; items.add(ig2);
  const br = barrel(); br.position.set(0, 0, -0.5); items.add(br);
  const wh = wheat(); wh.position.set(1.2, 0, -0.2); items.add(wh);
  const cn = corn(); cn.position.set(0.8, 0, 0.8); cn.rotation.z = 1.2; items.add(cn);
  const cu = ingot('#b87333'); cu.position.set(-0.2, 0, 1.0); cu.rotation.y = 0.6; items.add(cu);
  const pA = plat(m0, -5.6, 0.6, 1.5, '#5BA4D9'), pB = plat(m0, 5.6, 0.6, 1.5, '#E0457E');
  const sA = sack('TRIGO', '#dcbf86'), sB = sack('TRIGO', '#c9a46a'); [sA, sB].forEach((s) => { s.scale.setScalar(1.5); m0.add(s); });
  const flagT = (cols, horiz) => canvasTex(96, 64, (c, w, h) => { if (horiz) { cols.forEach((cc, i) => { c.fillStyle = cc; c.fillRect(0, (i * h) / cols.length, w, h / cols.length + 1); }); } else { cols.forEach((cc, i) => { c.fillStyle = cc; c.fillRect((i * w) / cols.length, 0, w / cols.length + 1, h); }); } });
  const flag = (tex) => { const g = new THREE.Group(); const p = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 1.0, 6), std('#9aa9b6')); p.position.y = 0.5; g.add(p); const f = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.33), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false, side: THREE.DoubleSide })); f.position.set(0.26, 0.82, 0); g.add(f); return g; };
  const fA = flag(flagT(['#74ACDF', '#ffffff', '#74ACDF'], true)); fA.position.set(-6.6, 0.22, 0.2); m0.add(fA);
  const usT = canvasTex(96, 64, (c, w, h) => { for (let i = 0; i < 7; i++) { c.fillStyle = i % 2 ? '#ffffff' : '#B22234'; c.fillRect(0, (i * h) / 7, w, h / 7 + 1); } c.fillStyle = '#3C3B6E'; c.fillRect(0, 0, w * 0.42, h * 0.55); });
  const fB = flag(usT); fB.position.set(6.6, 0.22, 0.2); m0.add(fB);
  const stdT = canvasTex(256, 256, (c, w, h) => { c.fillStyle = '#2E8B57'; c.beginPath(); for (let i = 0; i < 32; i++) { const a = (i / 32) * Math.PI * 2, r = i % 2 ? 116 : 126; c.lineTo(w / 2 + Math.cos(a) * r, h / 2 + Math.sin(a) * r); } c.closePath(); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 6; c.beginPath(); c.arc(w / 2, h / 2, 96, 0, Math.PI * 2); c.stroke(); c.fillStyle = '#fff'; c.font = FS(30, 800); c.textAlign = 'center'; c.fillText('MISMO', w / 2, 112); c.fillText('ESTÁNDAR', w / 2, 146); c.font = FT(46); c.fillText('✓', w / 2, 196); });
  const stamp = new THREE.Mesh(new THREE.CircleGeometry(0.9, 48), new THREE.MeshBasicMaterial({ map: stdT, transparent: true, toneMapped: false, side: THREE.DoubleSide })); stamp.position.set(0, 4.6, 0.6); m0.add(stamp);
  // oferta (montón de sacos) vs. demanda (gente)
  const supG = new THREE.Group(); supG.position.set(-4.4, 0, -3.2); m0.add(supG);
  [[0, 0, 0], [0.9, 0, 0.1], [-0.9, 0, 0.2], [0.45, 1.0, 0.05], [-0.45, 1.0, 0.1], [0, 1.9, 0.1]].forEach(([x, y, z]) => { const s = sack('', '#d4b27a'); s.scale.setScalar(0.9); s.position.set(x, y, z); supG.add(s); });
  const demG = new THREE.Group(); demG.position.set(4.4, 0, -3.2); m0.add(demG);
  const dems = [[0, 0], [1.0, 0.3], [-1.0, 0.3], [0.5, -0.8], [-0.5, -0.8]].map(([x, z], i) => { const v = miniValu({ seg: 24 }); v.root.scale.setScalar(1.6 / 4.82); v.root.position.set(x, 0, z); v.root.rotation.y = -0.4; demG.add(v.root); return v; });
  const pcol = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1, 0.9), phys('#EE7F35', { roughness: 0.25, clearcoat: 0.8, transparent: true, opacity: 0.92 })); pcol.position.set(0, 0, -3.4); m0.add(pcol);

  // ---------- modo 1: de la cosecha al contrato ----------
  const m1 = new THREE.Group(); sc.add(m1);
  plat(m1, -5.0, 0.6, 1.6, '#c9a227'); plat(m1, 5.0, 0.6, 1.6, '#EE7F35');
  const farmer = miniValu({ seg: 36 }); farmer.head.add(strawHat()); farmer.root.scale.setScalar(2.7 / 4.82); farmer.root.position.set(-5.0, 0.22, 0.6); farmer.root.rotation.y = 0.7; m1.add(farmer.root);
  const chef = miniValu({ seg: 36, hat: 'chef' }); chef.root.scale.setScalar(2.7 / 4.82); chef.root.position.set(5.0, 0.22, 0.6); chef.root.rotation.y = -0.7; m1.add(chef.root);
  const field = new THREE.Group(); field.position.set(-8.2, 0, -1.6); m1.add(field);
  const soil = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.14, 3.0), std('#b58a5a', { roughness: 0.95 })); soil.position.y = 0.07; field.add(soil);
  for (let i = 0; i < 12; i++) { const w = wheat(5); w.scale.setScalar(0.8); w.position.set(-1.6 + (i % 4) * 1.05, 0.14, -1.0 + Math.floor(i / 4) * 1.0); field.add(w); }
  const mill = tower({ h: 2.6, w: 1.5, sign: 'MOLINO', signBg: '#EE7F35', win: '#ffe7a6', base: '#8a5a2a' }); mill.position.set(8.2, 0, -1.6); m1.add(mill);
  const ct = certificate({ kick: 'CONTRATO', title: 'Trigo · 100 t', sub: 'precio · cantidad · calidad · fecha', color: '#EE7F35', seal: '✓' }); ct.scale.setScalar(1.6); ct.position.set(0, 2.8, 1.2); m1.add(ct);
  const lockT = canvasTex(128, 128, (c, w, h) => { c.fillStyle = '#2E8B57'; roundRectPath(c, 18, 52, 92, 66, 14); c.fill(); c.strokeStyle = '#2E8B57'; c.lineWidth = 14; c.beginPath(); c.arc(64, 52, 28, Math.PI, 0); c.stroke(); c.fillStyle = '#fff'; c.beginPath(); c.arc(64, 84, 10, 0, Math.PI * 2); c.fill(); });
  const lock = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.8), new THREE.MeshBasicMaterial({ map: lockT, transparent: true, toneMapped: false })); lock.position.set(1.5, 3.9, 1.4); m1.add(lock);

  // ---------- modo 2: familias ----------
  const m2 = new THREE.Group(); sc.add(m2);
  const FX = [-6.2, 0, 6.2], FC = ['#D9A441', '#1f2a36', '#7fae4a'], fams = [];
  FX.forEach((x, i) => { const p = plat(m2, x, 0, 2.5, ['#D9A441', '#E8632F', '#2E8B57'][i]); const k = new THREE.Group(); k.position.set(x, 0.22, 0); m2.add(k); fams.push(k); });
  { const k = fams[0]; const g1 = ingot(); g1.position.set(-0.8, 0, 0.2); k.add(g1); const g2 = ingot(); g2.position.set(-0.75, 0.3, 0.2); g2.rotation.y = 0.3; k.add(g2); const s1 = ingot('#c9ced4'); s1.position.set(0.5, 0, 0.6); k.add(s1); const s2 = ingot('#c9ced4'); s2.position.set(0.55, 0.3, 0.6); s2.rotation.y = -0.3; k.add(s2); const c1 = ingot('#b87333'); c1.position.set(0.2, 0, -0.7); k.add(c1); }
  { const k = fams[1]; const b1 = barrel(); b1.position.set(-0.8, 0, 0); k.add(b1); const b2 = barrel('#1A4C7A'); b2.position.set(0.15, 0, -0.6); k.add(b2); const t = tank(); t.position.set(0.7, 0, 0.6); k.add(t); }
  { const k = fams[2]; const w = wheat(); w.position.set(-0.9, 0, -0.3); k.add(w); const c1 = corn(); c1.position.set(-0.2, 0, 0.7); c1.rotation.z = 1.2; k.add(c1); const cf = sack('CAFÉ', '#8a5a3a'); cf.position.set(0.35, 0, -0.5); k.add(cf); const az = sack('AZÚCAR', '#f1ece2'); az.position.set(1.0, 0, 0.5); az.scale.setScalar(0.85); k.add(az); }

  // etiquetas
  addLabel(set, 'Materias primas<small>bienes básicos estandarizados</small>', () => new THREE.Vector3(0, 0.25, 2.8), 'l_items', 'light', { ay: 0 });
  addLabel(set, 'Trigo · Argentina', () => new THREE.Vector3(-5.6, 0.25, 2.2), 'l_sa', 'light', { ay: 0 });
  addLabel(set, 'Trigo · EE. UU.', () => new THREE.Vector3(5.6, 0.25, 2.2), 'l_sb', 'light', { ay: 0 });
  addLabel(set, 'Oferta<small>cosechas · extracción · existencias</small>', () => new THREE.Vector3(-4.4, 3.6, -3.2), 'l_sup', 'light');
  addLabel(set, 'Demanda<small>consumo · industria · inversión</small>', () => new THREE.Vector3(4.4, 2.6, -3.2), 'l_dem', 'light');
  const lPr = addLabel(set, '', () => new THREE.Vector3(0, pcol.scale.y + 0.4, -3.4), 'l_price', 'light big');
  addLabel(set, 'Productor<small>¿a qué precio venderé mi cosecha?</small>', () => new THREE.Vector3(-5.0, 3.7, 0.6), 'l_q1', 'light');
  addLabel(set, 'Comprador<small>¿cuánto pagaré por mi materia prima?</small>', () => new THREE.Vector3(5.0, 3.7, 0.6), 'l_q2', 'light');
  const lTk = addLabel(set, '', () => new THREE.Vector3(0, 5.0, 1.0), 'l_tick', 'light big');
  addLabel(set, 'Se pacta hoy<small>precio · cantidad · calidad · fecha</small>', () => new THREE.Vector3(0, 1.4, 1.6), 'l_deal', 'light', { ay: 0 });
  ['Metales', 'Energéticos', 'Agrícolas'].forEach((n, i) => addLabel(set, n, () => new THREE.Vector3(FX[i], 0.25, 2.8), 'l_f' + i, 'light', { ay: 0 }));

  const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3();
  let lastP = '', lastT = '';
  set.update = (time) => {
    const md = Math.round(S.mode); m0.visible = md === 0; m1.visible = md === 1; m2.visible = md === 2;
    if (md === 0) {
      const iv = clamp(S.items); items.visible = iv > 0.001; items.scale.setScalar(Math.max(0.001, back(iv))); items.rotation.y = Math.sin(time * 0.3) * 0.15;
      const sk = clamp(S.sacks); [pA, pB, fA, fB].forEach((o) => { o.visible = sk > 0.001; }); [pA, pB].forEach((o) => o.scale.setScalar(Math.max(0.001, back(sk))));
      const sw = smooth(0, 1, clamp(S.swap));
      a.set(-5.6, 0.22, 0.6); b.set(5.6, 0.22, 0.6);
      bez(a, c.set(0, 5.4, 2.6), b, sw, sA.position); bez(b, c.set(0, 3.8, -1.6), a, sw, sB.position);
      [sA, sB].forEach((s) => { s.visible = sk > 0.001; s.scale.setScalar(1.5 * Math.max(0.001, back(sk))); s.rotation.y = sw * 6.28; });
      const st = clamp(S.std); stamp.visible = st > 0.001; stamp.scale.setScalar(Math.max(0.001, back(st))); stamp.rotation.y = Math.sin(time * 0.9) * 0.3;
      const su = clamp(S.sup, 0, 2), de = clamp(S.dem, 0, 2), pv = clamp(S.price);
      supG.visible = pv > 0.001; demG.visible = pv > 0.001; pcol.visible = pv > 0.001;
      supG.children.forEach((s, i) => { const show = i < 3 ? clamp(pv * 2 - i * 0.12) : clamp(su * 3 - (i - 3) * 0.7); s.visible = show > 0.001; s.scale.setScalar(0.9 * Math.max(0.001, back(Math.min(1, show)))); });
      dems.forEach((v, i) => { const show = i < 2 ? pv : clamp(de * 3 - (i - 2) * 0.7); v.root.visible = show > 0.001; v.root.scale.setScalar((1.6 / 4.82) * Math.max(0.001, back(Math.min(1, show)))); v.armR.rotation.z = v.armR.userData.rest + (de > 0.3 ? 0.9 + Math.sin(time * 3 + i) * 0.2 : 0); });
      const price = 100 * (1 + 0.35 * de) / (1 + 0.35 * su);
      pcol.scale.set(1, Math.max(0.001, pv * price / 30), 1); pcol.position.y = pcol.scale.y / 2;
      if (S.l_price > 0.01) { const s = `Precio<b>$${price.toFixed(0)}</b>`; if (s !== lastP) { lPr.innerHTML = s; lastP = s; } }
    } else if (md === 1) {
      const fv = clamp(S.farm); field.visible = mill.visible = fv > 0.001; field.scale.setScalar(Math.max(0.001, back(fv))); mill.scale.setScalar(Math.max(0.001, back(fv)));
      const dl = clamp(S.deal); ct.visible = dl > 0.001; ct.scale.setScalar(1.6 * Math.max(0.001, back(dl))); ct.rotation.set(-0.15, Math.sin(time * 0.7) * 0.2 + (1 - dl) * 3, 0); ct.position.y = 2.8 + Math.sin(time * 1.3) * 0.06;
      const lk = clamp(S.lock); lock.visible = lk > 0.001; lock.scale.setScalar(Math.max(0.001, back(lk)));
      farmer.armR.rotation.z = farmer.armR.userData.rest + (dl > 0.9 ? 1.0 : 0); chef.armR.rotation.z = chef.armR.userData.rest + (dl > 0.9 ? 1.0 : 0);
      if (S.l_tick > 0.01) {
        const pr = lk > 0.5 ? 100 : 100 + Math.sin(time * 1.9) * 14 + Math.sin(time * 4.3) * 6;
        const s = lk > 0.5 ? `Precio pactado<b class="up">$100</b>` : `Precio del trigo<b>$${pr.toFixed(0)}</b>`; if (s !== lastT) { lTk.innerHTML = s; lastT = s; }
      }
    } else {
      [S.f0, S.f1, S.f2].forEach((v, i) => { const k = clamp(v); fams[i].visible = k > 0.001; fams[i].scale.setScalar(1.55 * Math.max(0.001, back(k))); fams[i].rotation.y = Math.sin(time * 0.35 + i) * 0.2; });
    }
  };
  return set;
}
