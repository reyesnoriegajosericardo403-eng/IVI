// Banderas del Código Internacional de Señales (A–I), una por puerto/capítulo. Diseño estándar marítimo (dominio público).
// flagSVG(letra) para HTML · drawFlag(g, letra, x, y, w, h) para texturas de canvas.
const C = { w: '#FBFAF5', b: '#1E4FA0', r: '#D7263D', y: '#F4C430', k: '#14171c' };
// cada bandera: lista de figuras en coordenadas 0..1 (x hacia el batiente, y hacia abajo) y si es de cola de golondrina
const F = {
  A: { tail: 1, sh: [['r', 0, 0, 0.5, 1, 'w'], ['r', 0.5, 0, 0.5, 1, 'b']] },
  B: { tail: 1, sh: [['r', 0, 0, 1, 1, 'r']] },
  C: { sh: [['r', 0, 0, 1, 0.2, 'b'], ['r', 0, 0.2, 1, 0.2, 'w'], ['r', 0, 0.4, 1, 0.2, 'r'], ['r', 0, 0.6, 1, 0.2, 'w'], ['r', 0, 0.8, 1, 0.2, 'b']] },
  D: { sh: [['r', 0, 0, 1, 0.25, 'y'], ['r', 0, 0.25, 1, 0.5, 'b'], ['r', 0, 0.75, 1, 0.25, 'y']] },
  E: { sh: [['r', 0, 0, 1, 0.5, 'b'], ['r', 0, 0.5, 1, 0.5, 'r']] },
  F: { sh: [['r', 0, 0, 1, 1, 'w'], ['p', [[0.5, 0], [1, 0.5], [0.5, 1], [0, 0.5]], 'r']] },
  G: { sh: [0, 1, 2, 3, 4, 5].map((i) => ['r', i / 6, 0, 1 / 6, 1, i % 2 ? 'b' : 'y']) },
  H: { sh: [['r', 0, 0, 0.5, 1, 'w'], ['r', 0.5, 0, 0.5, 1, 'r']] },
  I: { sh: [['r', 0, 0, 1, 1, 'y'], ['c', 0.5, 0.5, 0.26, 'k']] },
};
export const FLAG_LETTERS = Object.keys(F);
export function flagSVG(L, w = 48, h = 34, cls = '') {
  const f = F[L]; if (!f) return '';
  const id = 'fc' + L + Math.random().toString(36).slice(2, 7);
  const clip = f.tail ? `<clipPath id="${id}"><path d="M0 0H${w}L${w * 0.72} ${h / 2}L${w} ${h}H0Z"/></clipPath>` : `<clipPath id="${id}"><rect width="${w}" height="${h}" rx="2"/></clipPath>`;
  const sh = f.sh.map((s) => {
    if (s[0] === 'r') return `<rect x="${s[1] * w}" y="${s[2] * h}" width="${s[3] * w + 0.5}" height="${s[4] * h + 0.5}" fill="${C[s[5]]}"/>`;
    if (s[0] === 'p') return `<path d="M${s[1].map(([x, y]) => `${x * w} ${y * h}`).join('L')}Z" fill="${C[s[2]]}"/>`;
    return `<circle cx="${s[1] * w}" cy="${s[2] * h}" r="${s[3] * h}" fill="${C[s[4]]}"/>`;
  }).join('');
  const edge = f.tail ? `<path d="M0 0H${w}L${w * 0.72} ${h / 2}L${w} ${h}H0Z" fill="none" stroke="rgba(0,0,0,.25)" stroke-width="1.2"/>` : `<rect width="${w}" height="${h}" rx="2" fill="none" stroke="rgba(0,0,0,.25)" stroke-width="1.2"/>`;
  return `<svg class="m6-flag ${cls}" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-hidden="true"><defs>${clip}</defs><g clip-path="url(#${id})">${sh}</g>${edge}</svg>`;
}
export function drawFlag(g, L, x, y, w, h) {
  const f = F[L]; if (!f) return;
  g.save(); g.translate(x, y);
  g.beginPath();
  if (f.tail) { g.moveTo(0, 0); g.lineTo(w, 0); g.lineTo(w * 0.72, h / 2); g.lineTo(w, h); g.lineTo(0, h); g.closePath(); } else g.rect(0, 0, w, h);
  g.save(); g.clip();
  for (const s of f.sh) {
    if (s[0] === 'r') { g.fillStyle = C[s[5]]; g.fillRect(s[1] * w, s[2] * h, s[3] * w + 1, s[4] * h + 1); }
    else if (s[0] === 'p') { g.fillStyle = C[s[2]]; g.beginPath(); s[1].forEach(([a, b], i) => (i ? g.lineTo(a * w, b * h) : g.moveTo(a * w, b * h))); g.closePath(); g.fill(); }
    else { g.fillStyle = C[s[4]]; g.beginPath(); g.arc(s[1] * w, s[2] * h, s[3] * h, 0, Math.PI * 2); g.fill(); }
  }
  g.restore();
  g.strokeStyle = 'rgba(0,0,0,.3)'; g.lineWidth = Math.max(1, w * 0.02); g.stroke();
  g.restore();
}
