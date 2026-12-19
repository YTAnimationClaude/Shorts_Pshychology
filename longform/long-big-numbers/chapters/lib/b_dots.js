// The Test 3 stimulus: exactly 240 paper dots, deterministic (pass ctx.rng('dots240')).
// Radius 11-14 px (base 12.5 x 0.88-1.12), no overlap: centre distance >= 2.6 x the larger radius,
// inside the ellipse centred (960, 530) with radii 660 x 370 (x 300-1620, y 160-900), dot fully inside.
export const DOT_COUNT = 240;
export function makeDots(rand, n = DOT_COUNT) {
  const pts = [];
  const CX = 960, CY = 530, RX = 660, RY = 370;
  for (let tries = 0; pts.length < n && tries < 400000; tries++) {
    const r = 12.5 * (0.88 + 0.24 * rand());
    const x = CX + (rand() * 2 - 1) * RX, y = CY + (rand() * 2 - 1) * RY;
    const ex = (x - CX) / (RX - r), ey = (y - CY) / (RY - r);
    if (ex * ex + ey * ey > 1) continue;
    let ok = true;
    for (const p of pts) { const d = 2.6 * Math.max(r, p.r); const dx = p.x - x, dy = p.y - y; if (dx * dx + dy * dy < d * d) { ok = false; break; } }
    if (ok) pts.push({ x, y, r });
  }
  if (pts.length !== n) throw new Error(`dot stimulus: placed ${pts.length} dots, need exactly ${n}`);
  return Object.freeze(pts.map(Object.freeze));
}
export function drawDots(g, pts, alpha = 1, color = '#F4F1EA') {
  if (alpha <= 0.001) return;
  g.save(); g.globalAlpha = alpha; g.fillStyle = color;
  for (const p of pts) { g.beginPath(); g.arc(p.x, p.y, p.r, 0, Math.PI * 2); g.fill(); }
  g.restore();
}
