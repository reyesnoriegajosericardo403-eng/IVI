// Utilería 3D del M3: emblemas de los nueve instrumentos y piezas que se reutilizan en varias escenas.
// Todas miden ≈ 2 unidades de alto con el origen en la base.
import { THREE, canvasTex, roundRectPath, roundedBox, std, phys, gold, prng } from './kit.js';
import { basket } from './valuModel.js';

export const FT = (px) => `700 ${px}px "InValue Titulos", Comfortaa, sans-serif`;
export const FS = (px, w = 700) => `${w} ${px}px "Open Sans", sans-serif`;
export const RISK = ['#3FA9F5', '#2F8FD8', '#1E9FB0', '#2E9E7A', '#C9A227', '#F2A33A', '#EE7F35', '#E8632F', '#E8492F'];

// ---------- monedas ----------
const coinTexCache = {};
function coinFace(sym, bg = '#E7B851', ink = '#8a5a12') {
  const k = sym + bg + ink;
  if (!coinTexCache[k]) coinTexCache[k] = canvasTex(256, 256, (c, w) => {
    const g = c.createRadialGradient(w * 0.4, w * 0.35, 10, w / 2, w / 2, w / 2); g.addColorStop(0, '#fff1c2'); g.addColorStop(0.55, bg); g.addColorStop(1, ink);
    c.fillStyle = g; c.beginPath(); c.arc(w / 2, w / 2, w / 2, 0, Math.PI * 2); c.fill();
    c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 8; c.beginPath(); c.arc(w / 2, w / 2, w / 2 - 22, 0, Math.PI * 2); c.stroke();
    c.fillStyle = ink; c.font = FT(sym.length > 1 ? 92 : 150); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(sym, w / 2, w / 2 + 8);
  });
  const tx = coinTexCache[k]; tx.center.set(0.5, 0.5); tx.rotation = Math.PI / 2;
  return tx;
}
export function coin(sym = '$', o = {}) {
  const r = o.r || 0.5, th = o.th || 0.12;
  const edge = new THREE.MeshPhysicalMaterial({ color: o.edge || '#C9922E', metalness: 0.9, roughness: 0.32, clearcoat: 0.4 });
  const face = new THREE.MeshPhysicalMaterial({ map: coinFace(sym, o.bg, o.ink), metalness: 0.55, roughness: 0.35, clearcoat: 0.5 });
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, th, 40), [edge, face, face]);
  return m;
}
export function coinStack(n = 4, o = {}) {
  const g = new THREE.Group(); const r = prng(o.seed || 3);
  for (let i = 0; i < n; i++) { const c = coin(o.sym || '$', { r: o.r || 0.42, th: 0.11 }); c.position.set((r() - 0.5) * 0.06, 0.06 + i * 0.115, (r() - 0.5) * 0.06); c.rotation.y = r() * 6; g.add(c); }
  return g;
}

// ---------- certificado / título ----------
export function certificate(o = {}) {
  const w = o.w || 1.7, h = o.h || 1.15, col = o.color || '#1A6FB0';
  const tex = canvasTex(512, 348, (c, W, H) => {
    c.fillStyle = '#fffaf0'; c.fillRect(0, 0, W, H);
    c.strokeStyle = col; c.lineWidth = 10; c.strokeRect(14, 14, W - 28, H - 28); c.lineWidth = 3; c.strokeRect(30, 30, W - 60, H - 60);
    c.fillStyle = col; c.font = FS(26, 800); c.textAlign = 'center'; c.fillText(o.kick || 'TÍTULO DE DEUDA', W / 2, 78);
    c.fillStyle = '#1b2430'; c.font = FT(40); c.fillText(o.title || 'Gobierno de México', W / 2, 132);
    c.fillStyle = '#5a6b7a'; c.font = FS(22, 600); c.fillText(o.sub || 'Derecho de cobro · capital + intereses', W / 2, 172);
    for (let i = 0; i < 3; i++) { c.fillStyle = 'rgba(27,36,48,.18)'; c.fillRect(70, 205 + i * 22, 250 - i * 40, 8); }
    const sx = W - 112, sy = H - 96;
    const g = c.createRadialGradient(sx - 12, sy - 12, 4, sx, sy, 58); g.addColorStop(0, '#ffe7a6'); g.addColorStop(1, '#C9922E');
    c.fillStyle = g; c.beginPath(); for (let i = 0; i < 24; i++) { const a = (i / 24) * Math.PI * 2, rr = i % 2 ? 52 : 60; c.lineTo(sx + Math.cos(a) * rr, sy + Math.sin(a) * rr); } c.closePath(); c.fill();
    c.fillStyle = '#7a4d0c'; c.font = FT(30); c.fillText(o.seal || '★', sx, sy + 11);
  });
  const g = new THREE.Group();
  const paper = new THREE.Mesh(roundedBox(w, h, 0.03, 0.012, 2), [std('#f3ead6'), std('#f3ead6'), std('#f3ead6')]);
  g.add(paper);
  const face = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.98, h * 0.98), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.7 })); face.position.z = 0.017; g.add(face);
  const back = face.clone(); back.rotation.y = Math.PI; back.position.z = -0.017; g.add(back);
  return g;
}

// ---------- edificios ----------
export function govBuilding(o = {}) {
  const g = new THREE.Group(), stone = std('#e6ecf1', { roughness: 0.5 }), shade = std('#aebdca', { roughness: 0.6 });
  [[2.6, 0.12, 1.5, 0.06], [2.4, 0.12, 1.35, 0.18]].forEach(([w, h, d, y]) => { const s = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), shade); s.position.y = y; g.add(s); });
  const body = new THREE.Mesh(new THREE.BoxGeometry(2.0, 1.2, 0.9), stone); body.position.set(0, 0.84, -0.18); g.add(body);
  for (let i = 0; i < 6; i++) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.08, 1.2, 14), stone); c.position.set(-1.0 + i * 0.4, 0.84, 0.45); g.add(c); }
  const arch = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.14, 1.3), shade); arch.position.y = 1.5; g.add(arch);
  const ped = new THREE.Shape(); ped.moveTo(-1.25, 0); ped.lineTo(1.25, 0); ped.lineTo(0, 0.5); ped.closePath();
  const pm = new THREE.Mesh(new THREE.ExtrudeGeometry(ped, { depth: 1.2, bevelEnabled: false }), stone); pm.position.set(0, 1.57, -0.6); g.add(pm);
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.9, 8), std('#8a96a3', { metalness: 0.6 })); pole.position.set(0, 2.5, 0); g.add(pole);
  const flagT = canvasTex(96, 64, (c, w, h) => { ['#1b7a3a', '#ffffff', '#c1272d'].forEach((cc, i) => { c.fillStyle = cc; c.fillRect((i * w) / 3, 0, w / 3 + 1, h); }); c.fillStyle = '#8a5a12'; c.beginPath(); c.arc(w / 2, h / 2, 7, 0, 7); c.fill(); });
  const flag = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.33), new THREE.MeshStandardMaterial({ map: flagT, side: THREE.DoubleSide })); flag.position.set(0.26, 2.78, 0); g.add(flag); g.userData.flag = flag;
  return g;
}
const winTex = (col = '#9fd8ff', rows = 10, cols = 5, base = '#2c4a66') => canvasTex(128, 256, (c, w, h) => {
  c.fillStyle = base; c.fillRect(0, 0, w, h); const r = prng(rows * 7 + cols);
  for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) { c.fillStyle = r() < 0.7 ? col : 'rgba(255,255,255,.25)'; c.fillRect(8 + j * (w - 16) / cols, 8 + i * (h - 16) / rows, (w - 16) / cols - 6, (h - 16) / rows - 7); }
});
export function tower(o = {}) {
  const g = new THREE.Group(), h = o.h || 2.4, w = o.w || 0.9;
  const t = winTex(o.win || '#bfe6ff', o.rows || 12, 4, o.base || '#24476a'); t.wrapS = THREE.RepeatWrapping;
  const m = std('#ffffff', { map: t, roughness: 0.35, metalness: 0.2 }); m.userData.nightGlow = 0.95;
  const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, w), [m, m, std('#dfe6ec'), std('#dfe6ec'), m, m]); b.position.y = h / 2; g.add(b);
  const top = new THREE.Mesh(new THREE.BoxGeometry(w * 0.6, 0.25, w * 0.6), std('#dfe6ec')); top.position.y = h + 0.12; g.add(top);
  if (o.sign) { const st = canvasTex(256, 64, (c, W, H) => { c.fillStyle = o.signBg || '#0A2B42'; roundRectPath(c, 0, 0, W, H, 14); c.fill(); c.fillStyle = '#fff'; c.font = FT(34); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(o.sign, W / 2, H / 2 + 2); }); const s = new THREE.Mesh(new THREE.PlaneGeometry(w * 1.05, w * 0.26), new THREE.MeshBasicMaterial({ map: st, toneMapped: false })); s.position.set(0, h * 0.86, w / 2 + 0.01); g.add(s); }
  return g;
}
export function warehouse(o = {}) {
  const g = new THREE.Group(), w = o.w || 2.4, d = o.d || 1.4;
  const wall = std(o.color || '#d9e1e8', { roughness: 0.6 });
  const b = new THREE.Mesh(new THREE.BoxGeometry(w, 0.8, d), wall); b.position.y = 0.4; g.add(b);
  for (let i = 0; i < 3; i++) { const s = new THREE.Shape(); s.moveTo(0, 0); s.lineTo(w / 3, 0); s.lineTo(w / 3, 0.38); s.closePath(); const r = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }), std('#9aa9b6', { metalness: 0.4, roughness: 0.4 })); r.position.set(-w / 2 + (i * w) / 3, 0.8, -d / 2); g.add(r); }
  const door = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.55), std('#5d6f80', { metalness: 0.5 })); door.position.set(-w * 0.2, 0.28, d / 2 + 0.01); g.add(door);
  const door2 = door.clone(); door2.position.x = w * 0.2; g.add(door2);
  return g;
}
export function shops(o = {}) {
  const g = new THREE.Group(); const cols = ['#E0457E', '#1A84C4', '#F2A33A'];
  for (let i = 0; i < 3; i++) {
    const s = new THREE.Group(); s.position.x = (i - 1) * 0.82;
    const b = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.9, 0.9), std('#f4f1ea')); b.position.y = 0.45; s.add(b);
    const win = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.42), phys('#bfe6ff', { roughness: 0.1, metalness: 0.2 })); win.material.userData.nightGlow = 1.1; win.material.userData.nightGlowColor = '#ffe2a0'; win.position.set(0, 0.36, 0.451); s.add(win);
    const aw = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.78, 3, 1, false, 0, Math.PI), std(cols[i])); aw.rotation.z = Math.PI / 2; aw.rotation.y = Math.PI / 2; aw.position.set(0, 0.72, 0.46); s.add(aw);
    g.add(s);
  }
  return g;
}

// ---------- pastel-edificio (acciones) ----------
export function pieBuilding(o = {}) {
  const g = new THREE.Group(), n = o.n || 8, R = o.r || 1.2, H = o.h || 1.3;
  const t = winTex('#ffe7a6', 4, 6, '#3d5a78'); t.wrapS = THREE.RepeatWrapping; t.repeat.set(4, 1);
  const slices = [];
  for (let i = 0; i < n; i++) {
    const isG = i === 0, a0 = (i / n) * Math.PI * 2, da = (Math.PI * 2) / n;
    const side = isG ? gold() : std('#ffffff', { map: t, roughness: 0.4 }), cap = isG ? gold() : std('#dfe7ee');
    const s = new THREE.Mesh(new THREE.CylinderGeometry(R, R, H, 24, 1, false, a0 + 0.01, da - 0.02), [side, cap, cap]);
    s.position.y = H / 2; const p = new THREE.Group(); p.add(s); p.userData.dir = new THREE.Vector3(Math.sin(a0 + da / 2), 0, Math.cos(a0 + da / 2));
    // tapas internas
    [a0 + 0.01, a0 + da - 0.01].forEach((a) => { const q = new THREE.Mesh(new THREE.PlaneGeometry(R, H), isG ? gold() : std('#c9d4de', { side: THREE.DoubleSide })); q.material.side = THREE.DoubleSide; q.position.set(Math.sin(a) * R / 2, H / 2, Math.cos(a) * R / 2); q.rotation.y = a - Math.PI / 2; p.add(q); });
    g.add(p); slices.push(p);
  }
  const roof = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.4, 16), std('#dfe7ee')); roof.position.y = H + 0.2; g.add(roof);
  g.userData.slices = slices;
  return g;
}

// ---------- pecera / canasta ----------
export function fishbowl(o = {}) {
  const g = new THREE.Group(), R = o.r || 1.1;
  const glass = new THREE.Mesh(new THREE.SphereGeometry(R, 48, 32, 0, Math.PI * 2, 0.35, Math.PI - 0.35), new THREE.MeshPhysicalMaterial({ color: '#dff3ff', transparent: true, opacity: 0.28, roughness: 0.02, metalness: 0, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false }));
  glass.position.y = R * 0.94; g.add(glass);
  const lip = new THREE.Mesh(new THREE.TorusGeometry(R * Math.sin(0.35), 0.04, 10, 40), phys('#eaf6ff', { transparent: true, opacity: 0.7 })); lip.rotation.x = Math.PI / 2; lip.position.y = R * 0.94 + R * Math.cos(0.35); g.add(lip);
  const water = new THREE.Mesh(new THREE.SphereGeometry(R * 0.96, 40, 24, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2 - 0.3), new THREE.MeshPhysicalMaterial({ color: '#3FA9F5', transparent: true, opacity: 0.42, roughness: 0.1, side: THREE.DoubleSide, depthWrite: false }));
  water.position.y = R * 0.94; g.add(water);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(R * 0.45, R * 0.5, 0.12, 32), phys('#dff3ff', { transparent: true, opacity: 0.5 })); base.position.y = 0.1; g.add(base);
  const inside = new THREE.Group(); inside.position.y = R * 0.45; g.add(inside);
  const r = prng(11);
  for (let i = 0; i < 9; i++) { const c = coin('$', { r: 0.16, th: 0.05 }); c.position.set((r() - 0.5) * R, r() * 0.4, (r() - 0.5) * R); c.rotation.set(r() * 3, r() * 3, r() * 3); inside.add(c); }
  g.userData = { glass, water, inside, R };
  return g;
}
export function etfBasket() {
  const g = new THREE.Group(); const b = basket(); b.scale.setScalar(1.25); b.position.y = 0.95; g.add(b);
  ['SPY', 'QQQ', 'VNQ'].forEach((s, i) => { const t = ticket(s, ['#1A84C4', '#2E9E7A', '#C9A227'][i]); t.scale.setScalar(0.62); t.position.set(-0.45 + i * 0.45, 1.55 + (i % 2) * 0.12, 0.05); t.rotation.z = (i - 1) * -0.25; g.add(t); });
  return g;
}
export function ticket(txt = 'ETF', col = '#1A84C4', o = {}) {
  const tex = canvasTex(256, 160, (c, w, h) => {
    c.fillStyle = col; roundRectPath(c, 4, 4, w - 8, h - 8, 22); c.fill();
    c.fillStyle = 'rgba(255,255,255,.22)'; c.fillRect(0, h * 0.62, w, 6);
    c.fillStyle = '#fff'; c.font = FT(txt.length > 4 ? 44 : 64); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, w / 2, h * 0.38);
    c.font = FS(20, 700); c.fillText(o.sub || 'participación', w / 2, h * 0.8);
  });
  const m = new THREE.Mesh(roundedBox(1.0, 0.62, 0.05, 0.02, 2), [std(col), std(col), std(col)]);
  const f = new THREE.Mesh(new THREE.PlaneGeometry(0.98, 0.6), new THREE.MeshBasicMaterial({ map: tex, transparent: true, toneMapped: false })); f.position.z = 0.027; m.add(f);
  const bk = f.clone(); bk.rotation.y = Math.PI; bk.position.z = -0.027; m.add(bk);
  return m;
}

// ---------- materias primas ----------
export function barrel(col = '#1f2a36') {
  const g = new THREE.Group();
  const b = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 1.1, 32), phys(col, { metalness: 0.5, roughness: 0.35, clearcoat: 0.6 })); b.position.y = 0.55; g.add(b);
  [0.25, 0.85].forEach((y) => { const r = new THREE.Mesh(new THREE.TorusGeometry(0.425, 0.03, 8, 40), std('#9aa9b6', { metalness: 0.8, roughness: 0.3 })); r.rotation.x = Math.PI / 2; r.position.y = y; g.add(r); });
  const drop = new THREE.Mesh(new THREE.SphereGeometry(0.12, 16, 12), std('#F2A33A', { emissive: '#F2A33A', emissiveIntensity: 0.3 })); drop.scale.set(1, 1.3, 0.3); drop.position.set(0, 0.6, 0.43); g.add(drop);
  return g;
}
export function ingot(col) {
  const m = col ? phys(col, { metalness: 1, roughness: 0.3, clearcoat: 0.4 }) : gold();
  const geo = new THREE.CylinderGeometry(0.5, 0.62, 0.3, 4, 1); geo.rotateY(Math.PI / 4); geo.scale(1, 1, 0.55);
  const i = new THREE.Mesh(geo, m); i.position.y = 0.15; const g = new THREE.Group(); g.add(i); return g;
}
export function wheat(n = 7) {
  const g = new THREE.Group(), r = prng(5), stem = std('#c9a227', { roughness: 0.7 }), grain = std('#e3b74d', { roughness: 0.6 });
  for (let i = 0; i < n; i++) {
    const s = new THREE.Group(); const a = (i / n) * Math.PI * 2, tilt = 0.12 + r() * 0.12;
    const st = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.016, 1.3, 5), stem); st.position.y = 0.65; s.add(st);
    for (let k = 0; k < 7; k++) { const gr = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 6), grain); gr.scale.set(0.8, 1.6, 0.8); gr.position.set((k % 2 ? 0.04 : -0.04), 1.3 + k * 0.07, 0); gr.rotation.z = k % 2 ? -0.4 : 0.4; s.add(gr); }
    s.rotation.set(Math.cos(a) * tilt, 0, Math.sin(a) * tilt); g.add(s);
  }
  const tie = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.025, 6, 16), std('#8E3F3F')); tie.rotation.x = Math.PI / 2; tie.position.y = 0.55; g.add(tie);
  return g;
}
export function sack(label = 'TRIGO', col = '#c9a46a') {
  const g = new THREE.Group();
  const pts = [[0.001, 0], [0.42, 0.02], [0.52, 0.3], [0.5, 0.75], [0.38, 1.02], [0.18, 1.12], [0.001, 1.14]].map(([x, y]) => new THREE.Vector2(x, y));
  // la etiqueta va en u = 0.25 (lado +x del torno); el costal se gira para que mire al frente (+z) y el texto cabe en la cara visible
  const tex = canvasTex(512, 128, (c, w, h) => {
    c.fillStyle = col; c.fillRect(0, 0, w, h); for (let i = 0; i < 700; i++) { c.fillStyle = `rgba(90,60,20,${Math.random() * 0.12})`; c.fillRect(Math.random() * w, Math.random() * h, 2, 2); }
    if (!label) return;
    let fs = 40; c.font = FT(fs); const mw = c.measureText(label).width; if (mw > 92) { fs = Math.floor(fs * 92 / mw); c.font = FT(fs); }
    c.fillStyle = '#5a3c14'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(label, w * 0.25, h * 0.5);
  });
  const b = new THREE.Mesh(new THREE.LatheGeometry(pts, 32), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.95 })); b.rotation.y = -Math.PI / 2; g.add(b);
  const tie = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.04, 6, 16), std('#6b4a33')); tie.rotation.x = Math.PI / 2; tie.position.y = 1.08; g.add(tie);
  return g;
}
export function corn() {
  const g = new THREE.Group();
  const c = new THREE.Mesh(new THREE.CapsuleGeometry(0.14, 0.5, 6, 12), std('#F2C94C', { roughness: 0.5 })); c.position.y = 0.4; g.add(c);
  [-1, 1].forEach((s) => { const l = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.7, 6, 1, true), std('#7fae4a', { side: THREE.DoubleSide })); l.position.set(s * 0.1, 0.3, 0); l.rotation.z = s * 0.3; g.add(l); });
  return g;
}

// ---------- divisas y cripto ----------
export function fxCoins() {
  const g = new THREE.Group();
  [['€', '#2F8FD8', '#123d6b', -0.75, 0.1], ['$', '#2E8B57', '#14432a', 0.0, 0.25], ['£', '#8E3F3F', '#4a1a1a', 0.75, 0.1], ['¥', '#E7B851', '#8a5a12', 0, -0.55]].forEach(([s, bg, ink, x, z], i) => {
    const c = coin(s, { r: 0.42, th: 0.12, bg, ink, edge: bg }); c.rotation.x = Math.PI / 2; c.position.set(x, 0.55 + (i === 1 ? 0.35 : 0), z); g.add(c);
  });
  return g;
}
export function block(o = {}) {
  const s = o.s || 0.7;
  const g = new THREE.Group();
  const m = new THREE.Mesh(roundedBox(s, s, s, 0.06, 3), new THREE.MeshPhysicalMaterial({ color: o.color || '#7fd3ff', transparent: true, opacity: 0.55, roughness: 0.08, clearcoat: 1, emissive: o.color || '#3FA9F5', emissiveIntensity: 0.25 }));
  g.add(m);
  const e = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(s * 1.01, s * 1.01, s * 1.01)), new THREE.LineBasicMaterial({ color: o.edge || '#bff0ff', transparent: true, opacity: 0.9 }));
  g.add(e);
  const core = new THREE.Mesh(new THREE.BoxGeometry(s * 0.36, s * 0.36, s * 0.36), std(o.core || '#E7B851', { emissive: o.core || '#E7B851', emissiveIntensity: 0.5, metalness: 0.4 })); g.add(core);
  g.userData = { body: m, edges: e, core };
  return g;
}
export function cryptoEmblem() {
  const g = new THREE.Group();
  const c = coin('₿', { r: 0.62, th: 0.14, bg: '#F2A33A', ink: '#7a3d07', edge: '#d98a1e' }); c.rotation.x = Math.PI / 2; c.position.set(0, 1.25, 0.1); g.add(c);
  for (let i = 0; i < 3; i++) { const b = block({ s: 0.42 }); b.position.set(-0.6 + i * 0.6, 0.25, -0.25); g.add(b); }
  return g;
}

// ---------- hielo y fuego (termómetro) ----------
export function iceCube(on = 1) {
  const m = new THREE.Mesh(roundedBox(0.42, 0.42, 0.42, 0.07, 3), new THREE.MeshPhysicalMaterial({ color: on ? '#bfe6ff' : '#c8d0d6', transparent: true, opacity: on ? 0.85 : 0.35, roughness: 0.05, clearcoat: 1, emissive: on ? '#3FA9F5' : '#000000', emissiveIntensity: on ? 0.35 : 0 }));
  return m;
}
export function flame(on = 1) {
  const g = new THREE.Group();
  const outer = new THREE.Mesh(new THREE.SphereGeometry(0.22, 18, 14), new THREE.MeshStandardMaterial({ color: on ? '#E8492F' : '#c8d0d6', emissive: on ? '#E8492F' : '#000000', emissiveIntensity: on ? 0.9 : 0, transparent: !on, opacity: on ? 1 : 0.4 }));
  outer.scale.set(1, 1.7, 1); outer.position.y = 0.3; g.add(outer);
  const inner = new THREE.Mesh(new THREE.SphereGeometry(0.12, 14, 10), new THREE.MeshStandardMaterial({ color: on ? '#FFD36B' : '#dde3e8', emissive: on ? '#FFB13B' : '#000000', emissiveIntensity: on ? 1 : 0 }));
  inner.scale.set(1, 1.6, 1); inner.position.set(0, 0.24, 0.1); g.add(inner);
  return g;
}

// ---------- emblema de cada instrumento (0..8) ----------
export function emblem(i) {
  const g = new THREE.Group();
  if (i === 0) { const b = govBuilding(); b.scale.setScalar(0.62); b.position.set(0.25, 0, -0.35); g.add(b); const c = certificate(); c.scale.setScalar(0.72); c.position.set(-0.35, 0.75, 0.35); c.rotation.set(-0.1, 0.35, 0.08); g.add(c); const s = coinStack(3); s.scale.setScalar(0.8); s.position.set(0.75, 0, 0.55); g.add(s); }
  if (i === 1) { const t = tower({ h: 1.9, w: 0.75 }); t.position.set(0.35, 0, -0.3); g.add(t); const t2 = tower({ h: 1.3, w: 0.6, base: '#3b4f6a' }); t2.position.set(-0.45, 0, -0.5); g.add(t2); const c = certificate({ kick: 'BONO CORPORATIVO', title: 'Empresa S.A.', color: '#2F8FD8', seal: 'A' }); c.scale.setScalar(0.72); c.position.set(-0.25, 0.7, 0.45); c.rotation.set(-0.1, 0.3, 0.06); g.add(c); }
  if (i === 2) { const f = fishbowl({ r: 0.95 }); g.add(f); }
  if (i === 3) { g.add(etfBasket()); }
  if (i === 4) { const w = warehouse({ w: 1.6, d: 1.0 }); w.position.set(-0.5, 0, 0.2); w.scale.setScalar(0.75); g.add(w); const t = tower({ h: 1.7, w: 0.6, sign: 'HOTEL', signBg: '#8E3F3F' }); t.position.set(0.6, 0, -0.3); g.add(t); const s = shops(); s.scale.setScalar(0.55); s.position.set(0.1, 0, 0.75); g.add(s); }
  if (i === 5) { const p = pieBuilding({ r: 0.85, h: 1.0 }); p.userData.slices[0].position.copy(p.userData.slices[0].userData.dir).multiplyScalar(0.32); p.userData.slices[0].position.y = 0.25; p.rotation.y = 0.6; g.add(p); }
  if (i === 6) { const b = barrel(); b.position.set(0.55, 0, -0.2); g.add(b); const a = ingot(); a.position.set(-0.45, 0, 0.35); g.add(a); const a2 = ingot(); a2.position.set(-0.45, 0.3, 0.35); a2.rotation.y = 0.3; g.add(a2); const w = wheat(); w.scale.setScalar(0.85); w.position.set(-0.55, 0, -0.45); g.add(w); }
  if (i === 7) { g.add(fxCoins()); }
  if (i === 8) { g.add(cryptoEmblem()); }
  return g;
}
export const NAMES = ['Deuda gubernamental', 'Deuda corporativa', 'Fondos indexados', 'ETF', 'FIBRAS', 'Acciones', 'Commodities', 'Forex', 'Criptomonedas'];
export const LEVELS = [1, 2, 2, 2, 3, 4, 3, 3, 5];
