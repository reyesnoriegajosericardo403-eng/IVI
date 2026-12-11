// Set «gallery»: la galería del riesgo. Nueve vitrinas en arco, del hielo (izquierda) al fuego (derecha).
// S.p0..p8: aparece cada vitrina · S.hl: vitrina destacada (-1 ninguna) · S.snow / S.ember: partículas · S.spin: giro extra.
import { THREE, makeSet, canvasTex, roundRectPath, std, phys, prng, clamp, back, addLabel } from './kit.js';
import { emblem, NAMES, LEVELS, RISK, FT, FS } from './props.js';

export const GX = (i) => (i - 4) * 4.6;
export const GZ = (i) => -(GX(i) * GX(i)) / 50;
export const GTOP = 1.35;

// Termómetro de riesgo en canvas: 2 cubos + 3 flamas; se encienden hasta el nivel
export function drawLevel(c, x, y, s, lvl, gap = 0.28) {
  for (let k = 0; k < 5; k++) {
    const cx = x + k * s * (1 + gap), on = k < lvl;
    if (k < 2) {
      c.fillStyle = on ? '#7fd0ff' : 'rgba(120,140,155,.28)';
      roundRectPath(c, cx, y, s, s, s * 0.22); c.fill();
      if (on) { c.fillStyle = 'rgba(255,255,255,.65)'; roundRectPath(c, cx + s * 0.14, y + s * 0.12, s * 0.34, s * 0.22, s * 0.08); c.fill(); c.strokeStyle = '#2b8fd8'; c.lineWidth = s * 0.06; roundRectPath(c, cx, y, s, s, s * 0.22); c.stroke(); }
    } else {
      const fx = cx + s / 2, fy = y + s;
      c.beginPath(); c.moveTo(fx, fy); c.bezierCurveTo(fx - s * 0.55, fy, fx - s * 0.5, y + s * 0.35, fx - s * 0.08, y - s * 0.05); c.bezierCurveTo(fx - s * 0.02, y + s * 0.3, fx + s * 0.2, y + s * 0.32, fx + s * 0.18, y + s * 0.12); c.bezierCurveTo(fx + s * 0.55, y + s * 0.45, fx + s * 0.5, fy, fx, fy); c.closePath();
      c.fillStyle = on ? '#E8492F' : 'rgba(120,140,155,.28)'; c.fill();
      if (on) { c.beginPath(); c.ellipse(fx, fy - s * 0.25, s * 0.16, s * 0.24, 0, 0, Math.PI * 2); c.fillStyle = '#FFD36B'; c.fill(); }
    }
  }
}
// HTML del termómetro (para tarjetas y la tabla de síntesis)
export function levelHTML(lvl, size = 34) {
  return `<span class="therm" style="--s:${size}px">${[0, 1, 2, 3, 4].map((k) => `<i class="${k < 2 ? 'ice' : 'fire'} ${k < lvl ? 'on' : ''}"></i>`).join('')}</span>`;
}

function pedestal(i) {
  const g = new THREE.Group();
  const col = RISK[i];
  const body = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 1.4, GTOP, 48), phys('#ffffff', { roughness: 0.25, clearcoat: 0.8 }));
  body.position.y = GTOP / 2; body.castShadow = true; body.receiveShadow = true; g.add(body);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.26, 0.05, 10, 64), std(col, { emissive: col, emissiveIntensity: 0.9 })); ring.rotation.x = Math.PI / 2; ring.position.y = GTOP; g.add(ring);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(1.55, 1.6, 0.12, 48), std('#e7edf2')); base.position.y = 0.06; g.add(base);
  // placa frontal con nombre y nivel
  const tex = canvasTex(512, 220, (c, w, h) => {
    c.fillStyle = 'rgba(255,255,255,.96)'; roundRectPath(c, 4, 4, w - 8, h - 8, 26); c.fill();
    c.fillStyle = col; roundRectPath(c, 4, 4, 16, h - 8, 8); c.fill();
    c.fillStyle = '#0B2236'; c.font = FT(NAMES[i].length > 16 ? 36 : 42); c.textAlign = 'center'; c.fillText(NAMES[i], w / 2 + 6, 70);
    const s = 58, tw = 5 * s + 4 * s * 0.28; drawLevel(c, (w - tw) / 2 + 6, 104, s, LEVELS[i]);
  });
  const plate = new THREE.Mesh(new THREE.PlaneGeometry(1.95, 0.84), new THREE.MeshBasicMaterial({ map: tex, transparent: true, toneMapped: false }));
  plate.position.set(0, GTOP * 0.52, 1.42); plate.rotation.x = -0.08; g.add(plate);
  // vitrina de cristal
  const glass = new THREE.Mesh(new THREE.CylinderGeometry(1.18, 1.18, 2.7, 48, 1, true), new THREE.MeshPhysicalMaterial({ color: '#eaf6ff', transparent: true, opacity: 0.16, roughness: 0.02, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false }));
  glass.position.y = GTOP + 1.35; g.add(glass);
  const cap = new THREE.Mesh(new THREE.TorusGeometry(1.18, 0.035, 8, 48), phys('#ffffff', { metalness: 0.4, roughness: 0.2 })); cap.rotation.x = Math.PI / 2; cap.position.y = GTOP + 2.7; g.add(cap);
  // haz de luz (destacado)
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 1.6, 9, 32, 1, true), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
  beam.position.y = GTOP + 4.3; g.add(beam);
  const em = emblem(i); em.position.y = GTOP + 0.05; g.add(em);
  g.userData = { em, beam, ring };
  return g;
}

export function makeGallery() {
  const set = makeSet('gallery', { fov: 32, shadow: 26, key: 1.6, keyPos: [4, 16, 12], hemi: 1.15, sky: '#ffffff', ground: '#c9d6e0', rim: 0.9, fog: ['#f3f6f9', 40, 95], S: { az: 0, el: 12, dist: 46, tx: 0, ty: 2.4, tz: -2, drift: 0.6 }, dragK: 0.35 });
  const S = set.S; Object.assign(S, { hl: -1, snow: 1, ember: 1, spin: 0 });
  for (let i = 0; i < 9; i++) S['p' + i] = 1;
  const sc = set.scene;
  // piso con degradado hielo → fuego
  const ft = canvasTex(1024, 256, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, w, 0); g.addColorStop(0, '#d7efff'); g.addColorStop(0.45, '#f7f9fb'); g.addColorStop(0.62, '#fbf3ea'); g.addColorStop(1, '#ffd8c4');
    c.fillStyle = g; c.fillRect(0, 0, w, h);
    c.strokeStyle = 'rgba(11,34,54,.05)'; c.lineWidth = 2; for (let x = 0; x < w; x += 32) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); } for (let y = 0; y < h; y += 32) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
  });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(110, 40), std('#ffffff', { map: ft, roughness: 0.35, metalness: 0.05 }));
  floor.rotation.x = -Math.PI / 2; floor.position.z = -6; floor.receiveShadow = true; sc.add(floor);
  const wt = canvasTex(1024, 128, (c, w, h) => { const g = c.createLinearGradient(0, 0, w, 0); g.addColorStop(0, '#9fd6ff'); g.addColorStop(0.5, '#eef3f7'); g.addColorStop(1, '#ffb38a'); c.fillStyle = g; c.fillRect(0, 0, w, h); const v = c.createLinearGradient(0, 0, 0, h); v.addColorStop(0, 'rgba(255,255,255,.75)'); v.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = v; c.fillRect(0, 0, w, h); });
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(120, 26), new THREE.MeshBasicMaterial({ map: wt, toneMapped: false })); wall.position.set(0, 12, -22); sc.add(wall);
  // vitrinas
  const peds = [];
  for (let i = 0; i < 9; i++) {
    const p = pedestal(i); p.position.set(GX(i), 0, GZ(i)); p.rotation.y = -GX(i) / 50; sc.add(p); peds.push(p);
    addLabel(set, `${NAMES[i]}`, () => new THREE.Vector3(GX(i), GTOP + 3.25 + (i % 2) * 0.6, GZ(i)), 'l_n' + i, 'light');
  }
  // partículas: nieve (izquierda) y chispas (derecha)
  const mkPts = (n, x0, x1, col, size, seed) => {
    const r = prng(seed), pos = new Float32Array(n * 3), sp = new Float32Array(n);
    for (let i = 0; i < n; i++) { pos.set([x0 + r() * (x1 - x0), r() * 10, -12 + r() * 16], i * 3); sp[i] = 0.4 + r() * 0.8; }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const pts = new THREE.Points(geo, new THREE.PointsMaterial({ color: col, size, transparent: true, opacity: 0.85, depthWrite: false, sizeAttenuation: true }));
    pts.userData = { sp, base: pos.slice() }; sc.add(pts); return pts;
  };
  const snow = mkPts(260, -30, -6, '#ffffff', 0.16, 3), ember = mkPts(200, 8, 30, '#ff8a3d', 0.13, 9);
  ember.material.blending = THREE.AdditiveBlending;
  set.peds = peds;
  set.update = (time) => {
    for (let i = 0; i < 9; i++) {
      const p = peds[i], v = clamp(S['p' + i]), k = back(v);
      p.visible = v > 0.002; p.scale.setScalar(Math.max(0.001, k));
      const hl = Math.max(0, 1 - Math.abs(S.hl - i));
      const em = p.userData.em;
      em.rotation.y = time * (0.35 + hl * 0.5) + i + S.spin * Math.PI * 2 * hl;
      em.position.y = GTOP + 0.05 + Math.sin(time * 1.2 + i) * 0.06 + hl * 0.25;
      em.scale.setScalar(1 + hl * 0.18);
      const nn = clamp(S.night);
      p.userData.beam.material.opacity = hl * (0.16 + 0.2 * nn) + nn * 0.045;
      p.userData.ring.material.emissiveIntensity = 0.6 + hl * 1.2 + nn * 0.8;
    }
    const upd = (pts, dir, amt) => {
      pts.visible = amt > 0.02; pts.material.opacity = 0.85 * amt; const a = pts.geometry.attributes.position.array, { sp, base } = pts.userData;
      for (let i = 0; i < sp.length; i++) { let y = (base[i * 3 + 1] + dir * time * sp[i]) % 10; if (y < 0) y += 10; a[i * 3 + 1] = y; a[i * 3] = base[i * 3] + Math.sin(time * 0.7 + i) * 0.3; }
      pts.geometry.attributes.position.needsUpdate = true;
    };
    upd(snow, -0.6, clamp(S.snow)); upd(ember, 0.9, clamp(S.ember));
  };
  return set;
}
