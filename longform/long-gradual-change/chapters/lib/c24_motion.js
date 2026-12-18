// Test 5 (c4_count): the bouncing shapes and the cyan cross. Pure functions of the time since the hold `kh` started
// (no imports, so node can run the checker: node -e "import('./c24_motion.js').then(m=>console.log(m.countTouches()))").
// Box 1200 x 660 centred at (960, 500), drawn as a 4 px line: inner edges x 362..1558, y 172..828.
// A shape (64 px) touches an edge when its centre reaches x 394 / 1526 or y 204 / 796 (perfect reflection,
// triangle-wave position). The 4 yellow squares move almost horizontally (speeds ~240-275 px/s, slight vertical drift that never reaches a top/bottom edge) so that, in the
// 15 s hold, they touch an edge exactly 12 times: no corner hits (x and y hit of one square >= 0.15 s apart), no
// hit within 0.15 s of the window's ends, no two hits closer than 0.3 s (countable). Phases chosen by hand
// (first touches at 1.2, 2.0, 2.9, 3.8 s), checked by countTouches() below and in the chapter (console.warn if not 12).
export const BOX = { cx: 960, cy: 500, w: 1200, h: 660, line: 4 };
export const HALF = 32;
export const XR = [BOX.cx - BOX.w / 2 + BOX.line / 2 + HALF, BOX.cx + BOX.w / 2 - BOX.line / 2 - HALF];
export const YR = [BOX.cy - BOX.h / 2 + BOX.line / 2 + HALF, BOX.cy + BOX.h / 2 - BOX.line / 2 - HALF];
export const HOLD = 15.0;

// u0: unfolded start coordinate (0..2L), v: px/s. Squares then circles.
export const SQUARES = [
  { ux: 844.0, vx: 240, uy: 396, vy: -22 },
  { ux: 632.0, vx: 250, uy: 18, vy: 36 },
  { ux: 759.8, vx: -262, uy: 574, vy: -36 },
  { ux: 1026.0, vx: -270, uy: 196, vy: 22 },
];
export const CIRCLES = [
  { ux: 106, vx: 310, uy: 96, vy: 180 },
  { ux: 956, vx: -260, uy: 416, vy: 200 },
  { ux: 506, vx: 200, uy: 516, vy: -250 },
  { ux: 856, vx: -180, uy: 46, vy: -290 },
];

const tri = (u, L) => { const m = ((u % (2 * L)) + 2 * L) % (2 * L); return m <= L ? m : 2 * L - m; };
// centre of a shape at time s (seconds since kh, clamped by the caller)
export function posAt(sh, s) {
  const Lx = XR[1] - XR[0], Ly = YR[1] - YR[0];
  return [XR[0] + tri(sh.ux + sh.vx * s, Lx), YR[0] + tri(sh.uy + sh.vy * s, Ly)];
}
// times (0..T] at which the unfolded coordinate crosses a multiple of L (= an edge touch)
export function hitTimes(u0, v, L, T = HOLD) {
  const out = []; if (!v) return out;
  const a = u0 / L, b = (u0 + v * T) / L;
  const lo = Math.min(a, b), hi = Math.max(a, b);
  for (let k = Math.floor(lo) + 1; k <= Math.floor(hi); k++) { if (k === a) continue; out.push((k * L - u0) / v); }
  if (Number.isInteger(b) && v < 0) { /* already included */ }
  return out.sort((p, q) => p - q);
}
// all edge touches of the yellow squares in the hold: [{ i, t, axis }]
export function touches(list = SQUARES, T = HOLD) {
  const Lx = XR[1] - XR[0], Ly = YR[1] - YR[0], out = [];
  list.forEach((sh, i) => {
    for (const t of hitTimes(sh.ux, sh.vx, Lx, T)) out.push({ i, t, axis: 'x' });
    for (const t of hitTimes(sh.uy, sh.vy, Ly, T)) out.push({ i, t, axis: 'y' });
  });
  return out.sort((p, q) => p.t - q.t);
}
// Count as a viewer would: a corner (x and y touch of one square within 0.05 s) counts once.
export function countTouches(list = SQUARES, T = HOLD) {
  const h = touches(list, T); let n = 0;
  h.forEach((e, k) => { const dup = h.slice(0, k).some((f) => f.i === e.i && Math.abs(f.t - e.t) < 0.05); if (!dup) n++; });
  return n;
}
// The cross: enters at the right edge at kh + 5, leaves at the left edge at kh + 10, y = 500 (clipped to the box).
export const CROSS = { t0: 5.0, t1: 10.0, arm: 120, bar: 34, y: 500, x0: BOX.cx + BOX.w / 2 + 60, x1: BOX.cx - BOX.w / 2 - 60 };
export const crossX = (s) => CROSS.x0 + (CROSS.x1 - CROSS.x0) * ((s - CROSS.t0) / (CROSS.t1 - CROSS.t0));
