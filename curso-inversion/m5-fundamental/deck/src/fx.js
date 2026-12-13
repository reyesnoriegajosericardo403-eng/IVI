// Capa de cine en 2D: partículas según el ambiente (polvo dorado, escarcha, burbujas, bokeh, brasas, chispas).
// Cada modo tiene su intensidad en FX.S (0..1) y la línea de tiempo la anima: es reversible porque la posición de
// cada partícula se calcula con el reloj (no se integra paso a paso).
const W = 1920, H = 1080;
function rng(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
function sprite(col, soft = 0.0, ring = false) {
  const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d');
  if (ring) {
    g.strokeStyle = col; g.globalAlpha = 0.9; g.lineWidth = 3; g.beginPath(); g.arc(32, 32, 26, 0, 7); g.stroke();
    g.globalAlpha = 0.18; g.fillStyle = col; g.beginPath(); g.arc(32, 32, 26, 0, 7); g.fill();
    g.globalAlpha = 0.95; g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(23, 21, 6, 4, -0.6, 0, 7); g.fill();
    return c;
  }
  const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, col); gr.addColorStop(Math.min(0.95, 0.25 + soft), col); gr.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
  return c;
}
function hexA(hex, a) { const n = parseInt(hex.slice(1), 16); return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`; }

const MODES = {
  dust: { n: 70, seed: 3, add: false, cols: ['#E8B65A', '#F2C96E', '#ffffff'], soft: 0.1 },
  frost: { n: 120, seed: 7, add: false, cols: ['#ffffff', '#dff3ff', '#bfe6ff'], soft: 0.15 },
  bubbles: { n: 46, seed: 11, add: false, cols: ['#bff7ee', '#8ff0e0'], ring: true },
  bokeh: { n: 44, seed: 13, add: true, cols: ['#ffcf7a', '#ff9f6a', '#ffe3a6', '#c98bff', '#7fd0ff'], soft: 0.55 },
  embers: { n: 96, seed: 17, add: true, cols: ['#ffb255', '#ff7a2e', '#ffd27a'], soft: 0.0 },
  sparks: { n: 76, seed: 19, add: true, cols: ['#b48cff', '#5ff0d6', '#ffffff', '#ff7ad9'], soft: 0.0 },
};

const KEYS = Object.keys(MODES);
export function createFX(host) {
  const c = document.createElement('canvas');
  c.width = W; c.height = H; c.style.cssText = 'position:absolute;inset:0;width:1920px;height:1080px';
  host.appendChild(c);
  const g = c.getContext('2d');
  const S = { dust: 0, frost: 0, bubbles: 0, bokeh: 0, embers: 0, sparks: 0 };
  const P = {};
  for (const [k, m] of Object.entries(MODES)) {
    const r = rng(m.seed), list = [];
    for (let i = 0; i < m.n; i++) list.push({ x: r() * W, y: r() * H, s: r(), v: r(), p: r() * Math.PI * 2, c: Math.floor(r() * m.cols.length), z: r() });
    P[k] = { list, spr: m.cols.map((col) => sprite(col, m.soft, m.ring)) };
  }
  let dirty = false, scale = 1;
  const api = {
    S,
    enabled: true,
    setScale(s) { scale = s; },
    render(time) {
      const any = KEYS.some((k) => S[k] > 0.01);
      if (!any || !api.enabled) { if (dirty) { g.clearRect(0, 0, W, H); dirty = false; } return; }
      g.clearRect(0, 0, W, H); dirty = true;
      const T = time;
      for (const k of KEYS) {
        const a = Math.min(1, S[k]); if (a <= 0.01) continue;
        const { list, spr } = P[k], m = MODES[k];
        g.globalCompositeOperation = m.add ? 'lighter' : 'source-over';
        for (let i = 0; i < list.length; i++) {
          const q = list[i]; let x, y, sz, al;
          if (k === 'dust') {
            x = q.x + T * (6 + q.v * 10) + Math.sin(T * 0.4 + q.p) * 30; y = q.y + Math.sin(T * 0.3 + q.p * 2) * 40 - T * (2 + q.v * 4);
            sz = 2 + q.s * 4 + (q.z > 0.92 ? 6 : 0); al = (0.22 + 0.5 * (0.5 + 0.5 * Math.sin(T * (1 + q.v) + q.p))) * (q.z > 0.92 ? 0.35 : 1);
          } else if (k === 'frost') {
            const big = q.z > 0.9;
            x = q.x + Math.sin(T * (0.5 + q.v * 0.6) + q.p) * (30 + q.s * 30) + T * 8; y = q.y + T * (16 + q.v * 34) * (big ? 1.6 : 1);
            sz = big ? 12 + q.s * 18 : 1.6 + q.s * 3.6; al = big ? 0.16 : 0.55 + 0.4 * q.v;
          } else if (k === 'bubbles') {
            x = q.x + Math.sin(T * (0.8 + q.v) + q.p) * 18; y = q.y - T * (22 + q.v * 50);
            sz = 4 + q.s * 13; al = 0.35 + 0.35 * q.v;
          } else if (k === 'bokeh') {
            const fly = q.z > 0.55;
            if (fly) { x = q.x + Math.sin(T * (0.7 + q.v) + q.p) * 60 + T * 4; y = q.y + Math.cos(T * (0.5 + q.v) + q.p) * 40; sz = 2 + q.s * 2.5; al = 0.5 + 0.5 * Math.sin(T * (2 + q.v * 3) + q.p); }
            else { x = q.x + T * (5 + q.v * 6); y = q.y + Math.sin(T * 0.2 + q.p) * 30; sz = 18 + q.s * 46; al = 0.07 + 0.16 * q.v; }
          } else if (k === 'embers') {
            x = q.x + Math.sin(T * (1.2 + q.v) + q.p) * 26 + T * 10; y = q.y - T * (40 + q.v * 80);
            sz = 1.5 + q.s * 3; al = 0.45 + 0.55 * Math.abs(Math.sin(T * (5 + q.v * 6) + q.p));
          } else { // sparks
            x = q.x + Math.sin(T * 0.3 + q.p) * 20; y = q.y - T * (8 + q.v * 18);
            sz = 1.6 + q.s * 3.2; al = Math.max(0, Math.sin(T * (1.4 + q.v * 2.2) + q.p)) ** 2;
          }
          x = ((x % (W + 160)) + W + 160) % (W + 160) - 80; y = ((y % (H + 160)) + H + 160) % (H + 160) - 80;
          g.globalAlpha = Math.max(0, Math.min(1, al * a));
          if (k === 'sparks' && q.z > 0.5) { g.fillStyle = MODES.sparks.cols[q.c]; g.fillRect(x - sz * 0.5, y - sz * 2, sz, sz * 4); g.fillRect(x - sz * 2, y - sz * 0.5, sz * 4, sz); continue; }
          const sp = spr[q.c]; g.drawImage(sp, x - sz, y - sz, sz * 2, sz * 2);
        }
      }
      g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
    },
  };
  return api;
}
export const FX_KEYS = Object.keys(MODES);
export { hexA };
