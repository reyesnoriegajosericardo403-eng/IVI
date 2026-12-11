// Set «fibra»: del inmueble al certificado.
// Modo ciudad (S.mode 0): S.fid fideicomiso · S.wall separación · S.bld inmuebles · S.rent rentas · S.cbfi certificado → tú
//   S.pay distribuciones · S.you tú visible · S.px cambio de precio (−1..1) · S.hotel · S.h0..h3 focos (nave, oficinas, locales, hotel)
// Modo división (S.mode 1): S.whole inmueble completo · S.solo tú solo · S.split se divide · S.share certificados a muchos · S.trust fideicomiso
import { THREE, makeSet, nightSpot, canvasTex, roundRectPath, std, phys, clamp, smooth, back, addLabel } from './kit.js';
import { miniValu } from './valuModel.js';
import { tower, warehouse, shops, certificate, coin, FT, FS } from './props.js';

const bez = (a, c, b, t, out) => out.set(0, 0, 0).addScaledVector(a, (1 - t) * (1 - t)).addScaledVector(c, 2 * (1 - t) * t).addScaledVector(b, t * t);
const FID = new THREE.Vector3(1.2, 0, 0), YOU = new THREE.Vector3(6.6, 0, 0.6);
// inmuebles: nave, oficinas, locales, hotel
const BX = [[-8.2, 0.4], [-5.6, -1.6], [-5.4, 1.6], [-2.9, -0.6]];

export function makeFibra() {
  const set = makeSet('fibra', { fov: 32, shadow: 14, key: 1.8, keyPos: [4, 13, 9], hemi: 1.1, sky: '#ffffff', ground: '#c9d6e0', rim: 1.0, S: { az: 0, el: 10, dist: 26, tx: 0, ty: 2.4, drift: 0.6 }, dragK: 0.35 });
  const S = set.S; Object.assign(S, { mode: 0, fid: 0, wall: 0, bld: 0, rent: 0, cbfi: 0, pay: 0, you: 1, px: 0, hotel: 0, h0: 0, h1: 0, h2: 0, h3: 0, whole: 0, solo: 0, split: 0, share: 0, trust: 0 });
  const sc = set.scene;
  nightSpot(set, -5.6, 0, { r: 4.6, h: 12, k: 0.75 }); nightSpot(set, 1.2, 0, { r: 2.8, h: 11 }); nightSpot(set, 6.6, 0.6, { r: 2.2, h: 9, k: 0.8 });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(90, 44), std('#f3f5f2', { roughness: 0.6 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; sc.add(floor);

  // ---------- modo ciudad ----------
  const city = new THREE.Group(); sc.add(city);
  const lot = new THREE.Mesh(new THREE.BoxGeometry(9.4, 0.16, 6.4), std('#e7ecef', { roughness: 0.7 })); lot.position.set(-5.6, 0.08, 0); lot.receiveShadow = true; city.add(lot);
  const blds = [];
  const mk = (o, i) => { const g = new THREE.Group(); g.position.set(BX[i][0], 0.16, BX[i][1]); g.add(o); city.add(g);
    const r = new THREE.Mesh(new THREE.TorusGeometry(1.35, 0.06, 8, 48), std('#C9A227', { emissive: '#F2C744', emissiveIntensity: 1.2, transparent: true })); r.rotation.x = Math.PI / 2; r.position.y = 0.05; g.add(r);
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.4, 7, 32, 1, true), new THREE.MeshBasicMaterial({ color: '#FFE7A0', transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide })); beam.position.y = 3.5; g.add(beam);
    g.userData = { r, beam }; blds.push(g); return g; };
  const nave = warehouse({ w: 2.6, d: 1.7, color: '#d6dde4' }); nave.scale.setScalar(1.05); mk(nave, 0);
  const ofi = new THREE.Group(); const o1 = tower({ h: 3.8, w: 1.2, sign: 'OFICINAS', signBg: '#1A84C4' }); ofi.add(o1); const o2 = tower({ h: 2.6, w: 0.9, base: '#3b4f6a' }); o2.position.set(1.0, 0, -0.3); ofi.add(o2); mk(ofi, 1);
  const loc = shops(); loc.scale.setScalar(1.45); mk(loc, 2);
  const hot = tower({ h: 3.2, w: 1.1, sign: 'HOTEL', signBg: '#8E3F3F', win: '#ffe7a6', base: '#6a3a2c' }); mk(hot, 3);
  // fideicomiso
  const fid = new THREE.Group(); fid.position.copy(FID); city.add(fid);
  const fp = new THREE.Mesh(new THREE.CylinderGeometry(1.9, 2.0, 0.24, 64), phys('#ffffff', { roughness: 0.3, clearcoat: 0.6 })); fp.position.y = 0.12; fp.receiveShadow = true; fid.add(fp);
  const fr = new THREE.Mesh(new THREE.TorusGeometry(1.92, 0.05, 8, 64), std('#C9A227', { emissive: '#C9A227', emissiveIntensity: 0.9 })); fr.rotation.x = Math.PI / 2; fr.position.y = 0.25; fid.add(fr);
  const vault = new THREE.Mesh(new THREE.BoxGeometry(2.2, 2.2, 2.0), new THREE.MeshPhysicalMaterial({ color: '#fff6dc', transparent: true, opacity: 0.32, roughness: 0.05, clearcoat: 1, depthWrite: false })); vault.position.y = 1.36; fid.add(vault);
  const vE = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(2.2, 2.2, 2.0)), new THREE.LineBasicMaterial({ color: '#C9A227' })); vE.position.y = 1.36; fid.add(vE);
  const roof = new THREE.Mesh(new THREE.ConeGeometry(1.75, 0.8, 4), std('#C9A227', { metalness: 0.4, roughness: 0.35 })); roof.rotation.y = Math.PI / 4; roof.position.y = 2.86; fid.add(roof);
  const signT = canvasTex(512, 96, (c, w, h) => { c.fillStyle = '#0B2236'; roundRectPath(c, 0, 0, w, h, 20); c.fill(); c.fillStyle = '#F2C744'; c.font = FT(50); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('FIDEICOMISO', w / 2, h / 2 + 3); });
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 0.42), new THREE.MeshBasicMaterial({ map: signT, toneMapped: false })); sign.position.set(0, 2.15, 1.02); fid.add(sign);
  const pot = new THREE.Group(); pot.position.y = 0.4; fid.add(pot);
  for (let i = 0; i < 7; i++) { const c = coin('$', { r: 0.26, th: 0.08 }); c.rotation.x = Math.PI / 2; c.position.set((i % 3 - 1) * 0.5, Math.floor(i / 3) * 0.1, ((i * 7) % 3 - 1) * 0.35); pot.add(c); }
  // separación operación | tu participación
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(0.01, 1), new THREE.MeshBasicMaterial({ color: '#C9A227', transparent: true, opacity: 0 })); city.add(wall);
  const wallG = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 4.6), new THREE.MeshBasicMaterial({ color: '#FFE7A0', transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false })); wallG.rotation.y = Math.PI / 2; wallG.position.set(3.9, 2.3, 0); city.add(wallG);
  const wallE = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.PlaneGeometry(6.4, 4.6)), new THREE.LineBasicMaterial({ color: '#C9A227', transparent: true, opacity: 0 })); wallE.rotation.y = Math.PI / 2; wallE.position.copy(wallG.position); city.add(wallE);
  // tú
  const yp = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.7, 0.22, 64), phys('#ffffff', { roughness: 0.3, clearcoat: 0.6 })); yp.position.set(YOU.x, 0.11, YOU.z); city.add(yp);
  const yr = new THREE.Mesh(new THREE.TorusGeometry(1.62, 0.05, 8, 64), std('#24C5CB', { emissive: '#24C5CB', emissiveIntensity: 0.9 })); yr.rotation.x = Math.PI / 2; yr.position.set(YOU.x, 0.23, YOU.z); city.add(yr);
  const you = miniValu({ seg: 36 }); you.root.scale.setScalar(2.7 / 4.82); you.root.position.set(YOU.x + 0.3, 0.22, YOU.z - 0.2); you.root.rotation.y = -0.7; city.add(you.root);
  const cb = certificate({ kick: 'CBFI', title: 'Certificado FIBRA', color: '#C9A227', seal: 'F', sub: 'Participación en el fideicomiso' }); city.add(cb);
  const rents = [0, 1, 2, 3, 4, 5].map(() => { const c = coin('$', { r: 0.24, th: 0.07 }); c.rotation.x = Math.PI / 2; city.add(c); return c; });
  const dists = [0, 1, 2, 3].map(() => { const c = coin('$', { r: 0.28, th: 0.08, bg: '#5BD38B', ink: '#14532d', edge: '#2E8B57' }); c.rotation.x = Math.PI / 2; city.add(c); return c; });

  // ---------- modo división ----------
  const div = new THREE.Group(); sc.add(div);
  const dp = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 2.7, 0.22, 64), phys('#ffffff', { roughness: 0.3, clearcoat: 0.6 })); dp.position.set(-1.2, 0.11, 0); div.add(dp);
  const NS = 6, slabs = [];
  const winT = canvasTex(256, 64, (c, w, h) => { c.fillStyle = '#24476a'; c.fillRect(0, 0, w, h); for (let i = 0; i < 8; i++) { c.fillStyle = i % 3 ? '#bfe6ff' : '#ffe7a6'; c.fillRect(10 + i * 31, 16, 20, 32); } });
  for (let i = 0; i < NS; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.66, 2.4), [std('#ffffff', { map: winT }), std('#ffffff', { map: winT }), std('#dfe6ec'), std('#dfe6ec'), std('#ffffff', { map: winT }), std('#ffffff', { map: winT })]); m.castShadow = true; div.add(m); slabs.push(m); }
  const crown = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.3, 1.4), std('#dfe6ec')); div.add(crown);
  const tag = (() => { const t = canvasTex(256, 128, (c, w, h) => { c.fillStyle = '#E0457E'; roundRectPath(c, 0, 0, w, h, 24); c.fill(); c.fillStyle = '#fff'; c.font = FT(64); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('$$$$', w / 2, h / 2 + 4); }); const m = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.75), new THREE.MeshBasicMaterial({ map: t, transparent: true, toneMapped: false, side: THREE.DoubleSide })); m.position.set(0.4, 5.3, 1.3); div.add(m); return m; })();
  const solo = miniValu({ seg: 36 }); solo.root.scale.setScalar(2.6 / 4.82); solo.root.position.set(2.4, 0.0, 1.4); solo.root.rotation.y = -0.9; div.add(solo.root);
  const trust = new THREE.Mesh(new THREE.BoxGeometry(3.4, 5.8, 3.2), new THREE.MeshPhysicalMaterial({ color: '#fff6dc', transparent: true, opacity: 0, roughness: 0.05, depthWrite: false })); trust.position.set(-1.2, 3.0, 0); div.add(trust);
  const trustE = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(3.4, 5.8, 3.2)), new THREE.LineBasicMaterial({ color: '#C9A227', transparent: true, opacity: 0 })); trustE.position.copy(trust.position); div.add(trustE);
  const CR = [[2.8, -0.2], [4.0, 0.8], [5.2, -0.6], [4.4, -2.0], [6.4, 0.4], [3.2, -2.4]];
  const crowd = CR.map(([x, z], i) => { const v = miniValu({ seg: 24 }); v.root.scale.setScalar(1.7 / 4.82); v.root.position.set(x, 0, z); v.root.rotation.y = -0.9 - i * 0.05; div.add(v.root); return v; });
  const shares = CR.map(() => { const c = certificate({ kick: 'CBFI', title: '1 parte', color: '#C9A227', seal: 'F', sub: 'del fideicomiso' }); c.scale.setScalar(0.55); div.add(c); return c; });

  // etiquetas (ciudad)
  addLabel(set, 'Fideicomiso<small>separa la operación de tu participación</small>', () => new THREE.Vector3(FID.x, 3.9, FID.z), 'l_fid', 'light');
  addLabel(set, 'Naves industriales', () => new THREE.Vector3(BX[0][0], 2.1, BX[0][1]), 'l_b0', 'light');
  addLabel(set, 'Oficinas', () => new THREE.Vector3(BX[1][0], 4.6, BX[1][1]), 'l_b1', 'light');
  addLabel(set, 'Locales comerciales', () => new THREE.Vector3(BX[2][0], 0.2, BX[2][1] + 1.2), 'l_b2', 'light', { ay: 0 });
  addLabel(set, 'Hotel', () => new THREE.Vector3(BX[3][0], 4.0, BX[3][1]), 'l_b3', 'light');
  addLabel(set, 'Rentas<small>arrienda · opera · mantiene · financia</small>', () => new THREE.Vector3(-1.4, 3.0, 1.0), 'l_rent', 'light');
  addLabel(set, 'Tú', () => new THREE.Vector3(YOU.x + 0.3, 3.4, YOU.z), 'l_you', 'light');
  addLabel(set, 'CBFI<small>certificado que se negocia en bolsa</small>', () => cb.position.clone().add(new THREE.Vector3(0, 1.0, 0)), 'l_cbfi', 'light');
  addLabel(set, 'Distribuciones<small>al menos 95 % del resultado fiscal</small>', () => new THREE.Vector3(4.0, 4.4, 0.6), 'l_dist', 'light');
  const lPx = addLabel(set, '', () => new THREE.Vector3(YOU.x + 1.9, 1.2, YOU.z + 1.4), 'l_px', 'light big', { ay: 0 });
  // etiquetas (división)
  addLabel(set, 'Inmueble completo<small>necesitas capital para todo</small>', () => new THREE.Vector3(-4.6, 3.4, 0), 'l_whole', 'light');
  addLabel(set, 'Tú te encargas<small>arrendamiento y mantenimiento</small>', () => new THREE.Vector3(2.4, 2.4, 1.4), 'l_solo', 'light');
  addLabel(set, 'Muchos inversionistas<small>cada uno con certificados</small>', () => new THREE.Vector3(4.6, 2.6, -1.0), 'l_crowd', 'light');
  addLabel(set, 'Fideicomiso<small>administración concentrada</small>', () => new THREE.Vector3(-3.4, 5.2, 0), 'l_trust', 'light');

  const tmp = new THREE.Vector3(), a = new THREE.Vector3(), b = new THREE.Vector3();
  let lastPx = '';
  set.update = (time) => {
    const dv = S.mode > 0.5; city.visible = !dv; div.visible = dv;
    if (dv) {
      const wh = clamp(S.whole), sp = smooth(0, 1, clamp(S.split));
      slabs.forEach((m, i) => { const v = clamp(wh * 2.2 - i * 0.2); m.visible = v > 0.001; m.scale.setScalar(Math.max(0.001, back(v))); m.position.set(-1.2 + Math.sin(i * 2.1) * 0.5 * sp, 0.55 + i * (0.66 + 0.32 * sp), Math.cos(i * 1.7) * 0.3 * sp); m.rotation.y = sp * (i % 2 ? 0.25 : -0.25) + Math.sin(time * 0.6 + i) * 0.04 * sp; });
      crown.visible = wh > 0.9; crown.position.set(-1.2, 0.55 + NS * (0.66 + 0.32 * sp) - 0.18, 0);
      tag.visible = wh > 0.6 && sp < 0.5; tag.scale.setScalar(Math.max(0.001, 1 - sp * 2)); tag.rotation.y = Math.sin(time * 0.8) * 0.2;
      const so = clamp(S.solo); solo.root.visible = so > 0.001 && sp < 0.6; solo.root.scale.setScalar((2.6 / 4.82) * Math.max(0.001, back(so) * (1 - sp)));
      solo.armR.rotation.z = solo.armR.userData.rest + 0.9 + Math.sin(time * 3) * 0.15;
      const tr = clamp(S.trust); trust.material.opacity = 0.18 * tr; trustE.material.opacity = 0.9 * tr; trust.visible = trustE.visible = tr > 0.01;
      const sh = clamp(S.share);
      crowd.forEach((v, i) => { const k = clamp(sh * 2 - i * 0.12); v.root.visible = k > 0.001; v.root.scale.setScalar((1.7 / 4.82) * Math.max(0.001, back(k))); v.armR.rotation.z = v.armR.userData.rest + (clamp(sh * 1.4 - i * 0.08) > 0.95 ? 0.9 : 0); });
      shares.forEach((c, i) => { const k = clamp(sh * 1.4 - i * 0.08); c.visible = k > 0.001; a.copy(slabs[i].position); b.set(CR[i][0] - 0.3, 1.5, CR[i][1] + 0.3); bez(a, tmp.set((a.x + b.x) / 2, 5.4, (a.z + b.z) / 2), b, smooth(0, 1, k), c.position); c.rotation.set(-0.15, 0.4 + (1 - k) * 4, 0.05); });
      return;
    }
    // ciudad
    const fi = clamp(S.fid); fid.visible = fi > 0.001; fid.scale.setScalar(Math.max(0.001, back(fi)));
    pot.visible = S.rent > 0.3; pot.rotation.y = time * 0.3;
    const wl = clamp(S.wall); wallG.material.opacity = 0.16 * wl; wallE.material.opacity = 0.9 * wl; wallG.visible = wallE.visible = wl > 0.01;
    const hl = [S.h0, S.h1, S.h2, S.h3];
    blds.forEach((g, i) => { const v = clamp(S.bld * 1.6 - i * 0.2) * (i === 3 ? clamp(S.hotel) : 1); g.visible = v > 0.001; g.scale.setScalar(Math.max(0.001, back(v)) * (1 + 0.08 * clamp(hl[i]))); const h = clamp(hl[i]); g.userData.r.visible = h > 0.01; g.userData.r.material.opacity = h; g.userData.beam.material.opacity = 0.24 * h; g.userData.beam.visible = h > 0.01; });
    // rentas: de los inmuebles al fideicomiso
    rents.forEach((c, i) => { const on = S.rent > 0.5; c.visible = on; if (!on) return; const k = (time * 0.42 + i / rents.length) % 1, src = BX[i % 3]; a.set(src[0] + 0.6, 1.4, src[1]); b.set(FID.x - 0.4, 1.6, FID.z + 0.2); c.position.lerpVectors(a, b, k); c.position.y += Math.sin(k * Math.PI) * 1.6; c.rotation.z = k * 7; c.scale.setScalar(Math.min(1, Math.sin(k * Math.PI) * 4)); });
    // CBFI: del fideicomiso a ti
    const ck = clamp(S.cbfi); cb.visible = ck > 0.001;
    bez(a.set(FID.x + 0.6, 2.2, FID.z + 1.0), tmp.set(4.0, 5.0, 1.6), b.set(YOU.x - 0.9, 2.2, YOU.z + 1.0), smooth(0, 1, ck), cb.position);
    cb.rotation.set(-0.15, -0.3 + (1 - ck) * 3, Math.sin(time * 1.3) * 0.05); cb.position.y += Math.sin(time * 1.5) * 0.05 * ck; cb.scale.setScalar(1.05 * Math.min(1, ck * 6));
    you.armR.rotation.z = you.armR.userData.rest + (ck > 0.95 ? 0.8 : 0);
    const yv = clamp(S.you); you.root.visible = yp.visible = yr.visible = yv > 0.01;
    // distribuciones: del fideicomiso a ti
    dists.forEach((c, i) => { const on = S.pay > 0.5; c.visible = on; if (!on) return; const k = (time * 0.5 + i / dists.length) % 1; a.set(FID.x + 0.8, 1.8, FID.z + 0.6); b.set(YOU.x - 0.4, 1.4, YOU.z + 0.6); c.position.lerpVectors(a, b, k); c.position.y += Math.sin(k * Math.PI) * 1.8; c.rotation.z = k * 7; c.scale.setScalar(Math.min(1, Math.sin(k * Math.PI) * 4)); });
    if (S.l_px > 0.01) { const p = S.px * 8; const s = `Precio del certificado<b class="${p >= 0 ? 'up' : 'dn'}">${p >= 0 ? '▲ +' : '▼ '}${p.toFixed(1)} %</b>`; if (s !== lastPx) { lPx.innerHTML = s; lastPx = s; } }
  };
  return set;
}
