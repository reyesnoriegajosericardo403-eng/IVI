// Set «museum»: el museo de la historia. Pedestales en fila con una pieza encima y una placa con el año.
// Cada historia (S.story) tiene su propia fila de pedestales; S.q0..q5 los encienden; S.hl destaca uno.
import { THREE, makeSet, canvasTex, roundRectPath, std, phys, gold, prng, clamp, back, addLabel } from './kit.js';
import { FT, FS, govBuilding, certificate, coinStack, coin, warehouse, etfBasket, ticket, sack, ingot, fxCoins, block, cryptoEmblem, tower } from './props.js';

export const STORIES = {
  gub: { col: '#3FA9F5', items: [['1694', 'Inglaterra', 'gov'], ['1790', 'Estados Unidos', 'scroll'], ['1978', 'México', 'cert']] },
  corp: { col: '#2F8FD8', items: [['Siglo XX', 'Grandes proyectos', 'factory'], ['Bonos', 'Muchos inversionistas', 'coins'], ['A · BBB · C', 'Calificadoras', 'grades']] },
  idx: { col: '#1E9FB0', items: [['¿?', 'La pregunta', 'question'], ['Índice', 'La propuesta', 'chart'], ['1976', 'Vanguard 500', 'basket']] },
  spy: { col: '#2E9E7A', items: [['1987', 'El reto', 'chartdown'], ['S&P 500', 'La cartera', 'tower'], ['1993', 'Nace SPY', 'ticket']] },
  voc: { col: '#F2A33A', items: [['Especias', 'Oportunidad y necesidad', 'sack'], ['1602', 'Nace la VOC', 'ship'], ['Acciones', 'Negociables', 'cert2']] },
  fx: { col: '#E8632F', items: [['1944', 'Bretton Woods', 'gold'], ['1971', 'Fin del dólar-oro', 'broken'], ['1973', 'Tipos flotantes', 'fx'], ['Hoy', 'Mercado global', 'globe']] },
  cripto: { col: '#E8492F', items: [['1980–2000', 'Dinero digital', 'chip'], ['2008', 'Documento de Bitcoin', 'scroll'], ['2009–2013', 'Red y blockchain', 'chain'], ['2014–2019', 'Altcoins y DeFi', 'coins'], ['2020+', 'Activos digitales', 'crypto']] },
};
export const STORY_KEYS = Object.keys(STORIES);
export const MX = (i, n) => (i - (n - 1) / 2) * 4.8;

function holo(text, col, w = 1.8, h = 1.0) {
  const t = canvasTex(512, 288, (c, W, H) => { c.fillStyle = col; c.font = FT(text.length > 4 ? 92 : 190); c.textAlign = 'center'; c.textBaseline = 'middle'; c.shadowColor = col; c.shadowBlur = 24; c.fillText(text, W / 2, H / 2 + 8); });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, toneMapped: false, side: THREE.DoubleSide }));
  m.position.y = 0.75; const g = new THREE.Group(); g.add(m); return g;
}
function art(kind, col) {
  const g = new THREE.Group();
  if (kind === 'gov') { const b = govBuilding(); b.scale.setScalar(0.62); g.add(b); }
  if (kind === 'scroll') {
    const p = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 1.4, 20), std('#f3e6c6')); p.rotation.z = Math.PI / 2; p.position.y = 0.35; g.add(p);
    const sheet = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 0.9), new THREE.MeshStandardMaterial({ map: canvasTex(256, 180, (c, w, h) => { c.fillStyle = '#fbf3de'; c.fillRect(0, 0, w, h); c.fillStyle = 'rgba(60,40,20,.35)'; for (let i = 0; i < 8; i++) c.fillRect(24, 26 + i * 18, w - 48 - (i % 3) * 30, 6); }), side: THREE.DoubleSide })); sheet.position.set(0, 0.75, 0.12); sheet.rotation.x = -0.35; g.add(sheet);
  }
  if (kind === 'cert' || kind === 'cert2') { const c = certificate(kind === 'cert' ? { title: 'CETES', kick: 'GOBIERNO FEDERAL', sub: 'Valor nominal $10', seal: '$' } : { kick: 'ACCIÓN', title: 'Compañía VOC', sub: 'Participación negociable', color: '#B5701E', seal: 'VOC' }); c.position.y = 0.72; c.rotation.x = -0.12; g.add(c); }
  if (kind === 'factory') { const w = warehouse({ w: 1.8, d: 1.0 }); w.scale.setScalar(0.8); g.add(w); const ch = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.13, 1.4, 12), std('#8E3F3F')); ch.position.set(0.55, 0.7, -0.2); g.add(ch); }
  if (kind === 'coins') { const s = coinStack(5); s.position.x = -0.35; g.add(s); const s2 = coinStack(3, { seed: 7 }); s2.position.set(0.4, 0, 0.1); g.add(s2); }
  if (kind === 'grades') { ['A', 'BBB', 'C'].forEach((t, i) => { const b = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.62 + (2 - i) * 0.25, 0.4), std(['#2E8B57', '#C9A227', '#E8492F'][i])); b.position.set(-0.68 + i * 0.68, (0.62 + (2 - i) * 0.25) / 2, 0); g.add(b); const lt = holo(t, '#ffffff', 0.62, 0.36); lt.position.set(-0.68 + i * 0.68, (0.62 + (2 - i) * 0.25) - 0.75 + 0.02, 0.21); lt.children[0].position.y = 0; lt.position.y = (0.62 + (2 - i) * 0.25) * 0.6; g.add(lt); }); }
  if (kind === 'question') g.add(holo('?', col, 1.4, 1.4));
  if (kind === 'chart' || kind === 'chartdown') { const up = kind === 'chart'; [0.5, 0.8, 1.15, up ? 1.5 : 0.35].forEach((h, i) => { const b = new THREE.Mesh(new THREE.BoxGeometry(0.32, h, 0.32), std(up || i < 3 ? col : '#E8492F', { roughness: 0.4 })); b.position.set(-0.6 + i * 0.4, h / 2, 0); g.add(b); }); }
  if (kind === 'basket') { const b = etfBasket(); b.scale.setScalar(0.8); g.add(b); }
  if (kind === 'tower') { [[-0.5, 1.4], [0, 1.9], [0.5, 1.2]].forEach(([x, h]) => { const t = tower({ h, w: 0.42 }); t.position.x = x; g.add(t); }); }
  if (kind === 'ticket') { const t = ticket('SPY', '#2E9E7A', { sub: 'primer ETF' }); t.scale.setScalar(1.3); t.position.y = 0.8; g.add(t); }
  if (kind === 'sack') { const s = sack('ESPECIAS', '#c98a4a'); s.scale.setScalar(0.9); g.add(s); }
  if (kind === 'ship') {
    const hull = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), std('#7a4a2a', { roughness: 0.6 })); hull.scale.set(1.0, 0.42, 0.42); hull.rotation.x = Math.PI; hull.position.y = 0.45; g.add(hull);
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.5, 8), std('#5a3a22')); mast.position.y = 1.15; g.add(mast);
    [0.95, 1.4].forEach((y, i) => { const s = new THREE.Mesh(new THREE.PlaneGeometry(0.9 - i * 0.25, 0.42), std('#fbf6ea', { side: THREE.DoubleSide })); s.position.set(0, y, 0.02); g.add(s); });
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.18), new THREE.MeshBasicMaterial({ color: '#E86A1A', side: THREE.DoubleSide })); fl.position.set(0.15, 1.85, 0); g.add(fl);
  }
  if (kind === 'gold') { const a = ingot(); a.position.x = -0.35; g.add(a); const b = ingot(); b.position.x = 0.35; g.add(b); const c = ingot(); c.position.y = 0.3; g.add(c); const d = coin('$', { r: 0.34, bg: '#2E8B57', ink: '#14432a', edge: '#2E8B57' }); d.rotation.x = Math.PI / 2; d.position.set(0, 0.95, 0.1); g.add(d); }
  if (kind === 'broken') {
    const a = ingot(); a.position.set(-0.5, 0, 0); g.add(a);
    const d = coin('$', { r: 0.34, bg: '#2E8B57', ink: '#14432a', edge: '#2E8B57' }); d.rotation.x = Math.PI / 2; d.position.set(0.55, 0.45, 0); g.add(d);
    [-0.15, 0.2].forEach((x, i) => { const l = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.04, 8, 24), std('#9aa9b6', { metalness: 0.8 })); l.position.set(x, 0.42 + i * 0.12, 0); l.rotation.set(0, i ? 1.2 : 0, i ? 0.6 : -0.3); g.add(l); });
  }
  if (kind === 'fx') { const f = fxCoins(); g.add(f); }
  if (kind === 'globe') {
    const s = new THREE.Mesh(new THREE.SphereGeometry(0.7, 32, 20), phys('#3FA9F5', { roughness: 0.3, clearcoat: 0.6 })); s.position.y = 0.85; g.add(s);
    const w = new THREE.LineSegments(new THREE.WireframeGeometry(new THREE.SphereGeometry(0.72, 12, 8)), new THREE.LineBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.5 })); w.position.y = 0.85; g.add(w);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.025, 8, 48), gold()); ring.position.y = 0.85; ring.rotation.x = 1.2; g.add(ring);
  }
  if (kind === 'chip') {
    const b = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.08, 0.8), std('#2a3a4a', { metalness: 0.4 })); b.position.y = 0.05; g.add(b);
    const scr = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.8, 0.05), std('#2a3a4a', { metalness: 0.4 })); scr.position.set(0, 0.5, -0.38); scr.rotation.x = -0.2; g.add(scr);
    const f = new THREE.Mesh(new THREE.PlaneGeometry(1.08, 0.68), new THREE.MeshBasicMaterial({ map: canvasTex(256, 160, (c, w, h) => { c.fillStyle = '#0b2a1a'; c.fillRect(0, 0, w, h); c.fillStyle = '#5BE38F'; c.font = '700 22px monospace'; ['> e-cash', '> b-money', '> pago 0101', '> firma ✓'].forEach((s, i) => c.fillText(s, 16, 34 + i * 32)); }), toneMapped: false })); f.position.set(0, 0.5, -0.35); f.rotation.x = -0.2; g.add(f);
  }
  if (kind === 'chain') { for (let i = 0; i < 3; i++) { const b = block({ s: 0.5 }); b.position.set(-0.62 + i * 0.62, 0.5 + (i % 2) * 0.1, 0); g.add(b); } }
  if (kind === 'crypto') { const c = cryptoEmblem(); c.scale.setScalar(0.85); g.add(c); }
  return g;
}
function plaque(year, sub, col) {
  const t = canvasTex(512, 260, (c, w, h) => {
    c.fillStyle = 'rgba(255,255,255,.95)'; roundRectPath(c, 6, 6, w - 12, h - 12, 30); c.fill();
    c.strokeStyle = col; c.lineWidth = 8; roundRectPath(c, 6, 6, w - 12, h - 12, 30); c.stroke();
    c.fillStyle = col; c.font = FT(year.length > 6 ? 70 : 104); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(year, w / 2, 108);
    c.fillStyle = '#23384a'; c.font = FS(sub.length > 18 ? 34 : 40, 700); c.fillText(sub, w / 2, 200);
  });
  return new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.22), new THREE.MeshBasicMaterial({ map: t, transparent: true, toneMapped: false }));
}

export function makeMuseum() {
  const set = makeSet('museum', { fov: 32, shadow: 16, key: 1.5, keyColor: '#fff4e2', keyPos: [3, 14, 10], hemi: 1.0, sky: '#fffaf2', ground: '#b9a58f', rim: 0.8, fog: ['#f6f1ea', 30, 70], S: { az: 0, el: 9, dist: 22, tx: 0, ty: 2.6, tz: 0, drift: 0.6 }, dragK: 0.3 });
  const S = set.S; Object.assign(S, { story: 0, hl: -1 });
  for (let i = 0; i < 6; i++) S['q' + i] = 0;
  const sc = set.scene;
  // piso de madera clara y muro cálido
  const wood = canvasTex(512, 512, (c, w, h) => { c.fillStyle = '#d9c2a0'; c.fillRect(0, 0, w, h); const r = prng(2); for (let i = 0; i < 16; i++) { c.fillStyle = `hsl(32,${30 + r() * 12}%,${66 + r() * 8}%)`; c.fillRect(0, i * 32, w, 31); c.fillStyle = 'rgba(80,50,20,.12)'; c.fillRect(r() * w, i * 32, 2, 32); } }, { repeat: true });
  wood.repeat.set(6, 3);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(80, 40), std('#ffffff', { map: wood, roughness: 0.4 })); floor.rotation.x = -Math.PI / 2; floor.position.z = -6; floor.receiveShadow = true; sc.add(floor);
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(80, 18), std('#f3ece2', { roughness: 0.9 })); wall.position.set(0, 9, -7); wall.receiveShadow = true; sc.add(wall);
  const stripe = new THREE.Mesh(new THREE.PlaneGeometry(80, 0.18), std('#c9b79c')); stripe.position.set(0, 1.0, -6.98); sc.add(stripe);
  const rows = {};
  for (const k of STORY_KEYS) {
    const st = STORIES[k], n = st.items.length, row = new THREE.Group(); row.visible = false; sc.add(row);
    const peds = st.items.map(([y, s, kind], i) => {
      const p = new THREE.Group(); p.position.set(MX(i, n), 0, 0); row.add(p);
      const base = new THREE.Mesh(new THREE.BoxGeometry(1.9, 1.3, 1.9), phys('#fbfaf7', { roughness: 0.35, clearcoat: 0.4 })); base.position.y = 0.65; base.castShadow = true; base.receiveShadow = true; p.add(base);
      const band = new THREE.Mesh(new THREE.BoxGeometry(1.92, 0.1, 1.92), std(st.col, { emissive: st.col, emissiveIntensity: 0.35 })); band.position.y = 1.26; p.add(band);
      const a = art(kind, st.col); a.position.y = 1.32; a.scale.setScalar(1.3); p.add(a);
      const pl = plaque(y, s, st.col); pl.scale.setScalar(0.74); pl.position.set(0, 0.62, 0.96); p.add(pl);
      const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 1.5, 7, 32, 1, true), new THREE.MeshBasicMaterial({ color: '#fff1d0', transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })); beam.position.y = 4.6; p.add(beam);
      p.userData = { a, pl, beam };
      return p;
    });
    // flechas del recorrido entre pedestales
    for (let i = 0; i < n - 1; i++) { const ar = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.42, 3), std(st.col, { emissive: st.col, emissiveIntensity: 0.4 })); ar.rotation.z = -Math.PI / 2; ar.position.set((MX(i, n) + MX(i + 1, n)) / 2, 0.08, 1.4); ar.scale.set(1, 1, 0.3); row.add(ar); peds[i].userData.arrow = ar; }
    rows[k] = { row, peds, n };
  }
  set.rows = rows;
  set.update = (time) => {
    const key = STORY_KEYS[Math.round(S.story)] || 'gub';
    for (const k of STORY_KEYS) rows[k].row.visible = k === key;
    const R = rows[key];
    R.peds.forEach((p, i) => {
      const v = clamp(S['q' + i]), k = back(v), hl = Math.max(0, 1 - Math.abs(S.hl - i));
      p.visible = v > 0.002;
      p.scale.setScalar(Math.max(0.001, 0.3 + 0.7 * k));
      p.position.y = (1 - clamp(v * 1.4)) * -1.2;
      p.userData.a.rotation.y = Math.sin(time * 0.6 + i) * 0.35;
      p.userData.a.position.y = 1.32 + hl * 0.12 + Math.sin(time * 1.3 + i) * 0.04;
      p.userData.pl.material.opacity = clamp(v * 1.5 - 0.5);
      p.userData.beam.material.opacity = (0.03 + hl * 0.08) * (1 + 2.6 * clamp(S.night));
      if (p.userData.arrow) p.userData.arrow.visible = clamp(S['q' + (i + 1)]) > 0.3;
    });
  };
  return set;
}
