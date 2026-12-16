// Gráficas SVG del M5 (todas con pathLength = 1 para dibujarse en la línea de tiempo).
const f1 = (v) => +v.toFixed(1);

// ---------- Gráfica de líneas ----------
// o: { w, h, x0, x1, y0, y1, series: [{ pts: [[x, y]], col, w, label, lx, ly, dash, area }], xt: [[x, txt]], yt: [[y, txt]],
//      marks: [{ x, label, col, y }], bands: [{ x0, x1, label, col }], dots: [{ x, y, label, col, dx, dy, anchor }], pad }
export function lineChart(o) {
  const P = { l: 74, r: 30, t: 30, b: 54, ...(o.pad || {}) }, W = o.w, H = o.h;
  const X = (x) => f1(P.l + (x - o.x0) / (o.x1 - o.x0) * (W - P.l - P.r));
  const Y = (y) => f1(H - P.b - (y - o.y0) / (o.y1 - o.y0) * (H - P.t - P.b));
  const grid = (o.yt || []).map(([y, tx]) => `<line class="g" x1="${P.l}" x2="${W - P.r}" y1="${Y(y)}" y2="${Y(y)}"/><text class="yt" x="${P.l - 12}" y="${Y(y) + 7}">${tx}</text>`).join('');
  const xt = (o.xt || []).map(([x, tx]) => `<text class="xt" x="${X(x)}" y="${H - P.b + 36}">${tx}</text>`).join('');
  const bands = (o.bands || []).map((b) => `<g class="band"><rect x="${X(b.x0)}" y="${P.t}" width="${X(b.x1) - X(b.x0)}" height="${H - P.t - P.b}" fill="${b.col || 'rgba(255,90,120,.16)'}"/>${b.label ? `<text class="bl" x="${(X(b.x0) + X(b.x1)) / 2}" y="${P.t + 30}">${b.label}</text>` : ''}</g>`).join('');
  const marks = (o.marks || []).map((m) => `<g class="mark"><line x1="${X(m.x)}" x2="${X(m.x)}" y1="${P.t}" y2="${H - P.b}" stroke="${m.col || '#fff'}"/><text x="${X(m.x) + 10}" y="${m.y != null ? Y(m.y) : P.t + 26}" fill="${m.col || '#fff'}">${m.label}</text></g>`).join('');
  const series = (o.series || []).map((s, i) => {
    const d = s.pts.map(([x, y], k) => (k ? 'L' : 'M') + X(x) + ' ' + Y(y)).join(' ');
    const last = s.pts[s.pts.length - 1];
    const area = s.area ? `<path class="area" d="${d} L${X(last[0])} ${Y(o.y0)} L${X(s.pts[0][0])} ${Y(o.y0)} Z" fill="${s.col}"/>` : '';
    return `<g class="ser" data-i="${i}" style="--sc:${s.col}">${area}<path class="ln-path" pathLength="1" d="${d}" stroke="${s.col}" stroke-width="${s.w || 6}" ${s.dash ? `stroke-dasharray="${s.dash}"` : ''}/>${s.label ? `<text class="sl" x="${X(s.lx ?? last[0]) + 12}" y="${Y(s.ly ?? last[1]) + 8}" fill="${s.col}">${s.label}</text>` : ''}</g>`;
  }).join('');
  const dots = (o.dots || []).map((p) => `<g class="dot" style="--sc:${p.col || '#fff'}"><circle cx="${X(p.x)}" cy="${Y(p.y)}" r="${p.r || 11}" fill="${p.col || '#fff'}"/>${p.label ? `<text x="${X(p.x) + (p.dx ?? 16)}" y="${Y(p.y) + (p.dy ?? -16)}" text-anchor="${p.anchor || 'start'}" fill="${p.tc || p.col || '#fff'}">${p.label}</text>` : ''}</g>`).join('');
  const axis = `<line class="ax" x1="${P.l}" x2="${W - P.r}" y1="${Y(o.base ?? o.y0)}" y2="${Y(o.base ?? o.y0)}"/>`;
  return `<svg class="lc ${o.cls || ''}" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" style="${o.style || ''}">${bands}${grid}${axis}${xt}${marks}${series}${dots}${o.extra ? o.extra({ X, Y }) : ''}</svg>`;
}
// dibuja las líneas de una gráfica en la línea de tiempo
export function drawIn(ctx, svg, t, o = {}) {
  const paths = [...svg.querySelectorAll(o.sel || '.ln-path')];
  paths.forEach((p, i) => {
    if (p.getAttribute('stroke-dasharray')) { ctx.gsap.set(p, { opacity: 0 }); ctx.M.fromTo(p, { opacity: 0 }, { opacity: 1, duration: 0.8, immediateRender: false }, t + i * (o.st ?? 0.35)); return; }
    p.style.strokeDasharray = '1 1'; p.style.strokeDashoffset = '1';
    ctx.M.fromTo(p, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: o.d ?? 1.8, ease: 'inout', immediateRender: false }, t + i * (o.st ?? 0.35));
  });
  const extras = [...svg.querySelectorAll(o.extraSel || '.sl, .area')];
  if (extras.length) ctx.show(extras, t + (o.d ?? 1.8) * 0.8, { y: 8, st: 0.1, d: 0.5 });
  return t + (o.d ?? 1.8) + paths.length * (o.st ?? 0.35);
}

// ---------- Onda del ciclo sobre la tendencia ----------
export function waveSVG(o = {}) {
  const W = o.w || 1100, H = o.h || 420, n = 220, amp = o.amp || 92, per = o.per || 1.25;
  const base = (x) => H * 0.66 - x * (o.trend ?? 0.12);
  const pts = Array.from({ length: n + 1 }, (_, i) => { const x = (i / n) * W; return [x, base(x) - amp * Math.sin((i / n) * Math.PI * 2 * per + (o.ph ?? 0))]; });
  const d = pts.map(([x, y], i) => (i ? 'L' : 'M') + f1(x) + ' ' + f1(y)).join(' ');
  const tr = `M0 ${f1(base(0))} L${W} ${f1(base(W))}`;
  return `<svg class="wave ${o.cls || ''}" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" style="${o.style || ''}">
    <path class="trend" pathLength="1" d="${tr}"/><text class="tl" x="${W - 8}" y="${f1(base(W)) - 16}" text-anchor="end">tendencia de largo plazo</text>
    <path class="ln-path wv" pathLength="1" d="${d}"/>${o.extra || ''}</svg>`;
}
// posición en la onda (para marcar fases): k de 0 a 1 a lo largo del ancho
export function wavePt(o, k) { const W = o.w || 1100, H = o.h || 420, amp = o.amp || 92, per = o.per || 1.25; const x = k * W; return [x, H * 0.66 - x * (o.trend ?? 0.12) - amp * Math.sin(k * Math.PI * 2 * per + (o.ph ?? 0))]; }

// ---------- Medidor semicircular ----------
// o: { w, val (0..1), zones: [[desde, hasta, color]], label, ticks: [[k, txt]] }
export function gaugeSVG(o) {
  const W = o.w || 420, R = W * 0.4, cx = W / 2, cy = W * 0.5;
  const pt = (k, r = R) => [f1(cx - r * Math.cos(Math.PI * k)), f1(cy - r * Math.sin(Math.PI * k))];
  const arc = (a, b, r = R) => { const [x0, y0] = pt(a, r), [x1, y1] = pt(b, r); return `M${x0} ${y0} A${r} ${r} 0 0 1 ${x1} ${y1}`; };
  const zones = (o.zones || [[0, 1, '#3FA9F5']]).map(([a, b, c]) => `<path d="${arc(a, b)}" stroke="${c}" stroke-width="${W * 0.075}" fill="none"/>`).join('');
  const ticks = (o.ticks || []).map(([k, tx]) => { const [x, y] = pt(k, R + W * 0.085); const [a, b] = pt(k, R - W * 0.05); const [c, d] = pt(k, R + W * 0.045); return `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" class="gt"/><text x="${x}" y="${y + 6}" class="gtx">${tx}</text>`; }).join('');
  return `<svg class="gauge ${o.cls || ''}" viewBox="0 0 ${W} ${W * 0.62}" width="${W}" height="${f1(W * 0.62)}"><path d="${arc(0, 1)}" stroke="rgba(255,255,255,.12)" stroke-width="${W * 0.075}" fill="none"/>${zones}${ticks}
    <g class="needle" style="transform-origin:${cx}px ${cy}px"><line x1="${cx}" y1="${cy}" x2="${cx - R * 0.86}" y2="${cy}" stroke-width="${W * 0.022}" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="${W * 0.04}"/></g></svg>`;
}
export function setGauge(svg, k) { const n = svg.querySelector('.needle'); if (n) n.style.transform = `rotate(${(Math.max(0, Math.min(1, k)) * 180).toFixed(1)}deg)`; }
