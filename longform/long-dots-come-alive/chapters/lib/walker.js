// The point-light walker (12 dots) and the shared stimuli of "These 12 Dots Become a Person".
// Everything is a pure function of time (the renderer seeks frames in any order).
// Points: 0 head, 1/2 shoulders (L/R), 3/4 elbows, 5/6 wrists, 7 pelvis, 8/9 knees, 10/11 ankles.
// Body frame: X forward, Y up, Z to the walker's left (metres). The walker walks in place (a treadmill).
import { C, clamp } from '/engine/js/core.js';

const D = Math.PI / 180, TAU = Math.PI * 2;
export const N_DOTS = 12;
export const STYLE = {
  normal: { hz: 0.95, hip: 24, knee: 60, arm: 30, elbow: 16, lean: 3, head: 0, sway: 0.025, bob: 1, shW: 0.19, hipW: 0.09 },
  happy:  { hz: 1.15, hip: 25, knee: 66, arm: 34, elbow: 24, lean: 0, head: 0.02, sway: 0.03, bob: 1.5, shW: 0.19, hipW: 0.09 },
  sad:    { hz: 0.62, hip: 13, knee: 40, arm: 7, elbow: 10, lean: 14, head: -0.14, sway: 0.015, bob: 0.5, shW: 0.17, hipW: 0.09 },
};
// circular gaussian bump on a 0..1 phase
const bump = (p, c, w) => { let d = Math.abs(((p - c) % 1 + 1.5) % 1 - 0.5); return Math.exp(-(d / w) * (d / w)); };

function leg(p, s) {
  const h = (5 + s.hip * Math.cos(TAU * p)) * D;
  const k = (6 + 0.22 * s.knee * bump(p, 0.12, 0.08) + s.knee * bump(p, 0.72, 0.12)) * D;
  const LT = 0.45, LS = 0.45;
  const kx = Math.sin(h) * LT, ky = -Math.cos(h) * LT;
  const ax = kx + Math.sin(h - k) * LS, ay = ky - Math.cos(h - k) * LS;
  return { kx, ky, ax, ay };
}
function arm(p, s) {     // p = phase of the SAME-side leg; the arm swings against it
  const a = -s.arm * Math.cos(TAU * p) * D;
  const e = (s.elbow + 0.5 * s.elbow * (1 - Math.cos(TAU * p + Math.PI))) * D;
  const LU = 0.3, LF = 0.27;
  const ex = Math.sin(a) * LU, ey = -Math.cos(a) * LU;
  return { ex, ey, wx: ex + Math.sin(a + e) * LF, wy: ey - Math.cos(a + e) * LF };
}

// 12 points in body space at walking phase `phase` (cycles), style s
export function pose(phase, s = STYLE.normal) {
  const pL = ((phase % 1) + 1) % 1, pR = (pL + 0.5) % 1;
  const L = leg(pL, s), R = leg(pR, s);
  const ground = Math.min(L.ay, R.ay);
  const py = 0.08 - ground * (1 - 0.0) ;                   // pelvis height keeps the lower ankle on the ground
  const bob = (py - 0.98) * (s.bob - 1);
  const Y0 = py + bob;
  const sway = s.sway * Math.sin(TAU * pL);                  // lateral shift toward the stance leg
  const lean = s.lean * D, tor = 0.52;
  const shx = Math.sin(lean) * tor, shy = Y0 + Math.cos(lean) * tor;
  const AL = arm(pL, s), AR = arm(pR, s);
  const pts = [
    [shx + 0.03 + Math.sin(lean) * 0.25 + s.head * -1.2, shy + 0.25 + s.head, sway * 0.6],
    [shx, shy, s.shW + sway * 0.5], [shx, shy, -s.shW + sway * 0.5],
    [shx + AL.ex, shy + AL.ey, s.shW + 0.02 + sway * 0.5], [shx + AR.ex, shy + AR.ey, -s.shW - 0.02 + sway * 0.5],
    [shx + AL.wx, shy + AL.wy, s.shW + 0.03 + sway * 0.5], [shx + AR.wx, shy + AR.wy, -s.shW - 0.03 + sway * 0.5],
    [0, Y0, sway],
    [L.kx, Y0 + L.ky, s.hipW + sway], [R.kx, Y0 + R.ky, -s.hipW + sway],
    [L.ax, Y0 + L.ay, s.hipW + sway * 0.6], [R.ax, Y0 + R.ay, -s.hipW + sway * 0.6],
  ];
  return pts;
}

// Orthographic projection. yaw 0 = side view walking to screen-right; yaw 90 = frontal (toward the viewer, or away:
// the picture is the same). (cx, cy) = the screen point under the feet centre; scale = px per metre; invert flips upside down
// about the body's middle (y = 0.9 m).
export function project(pts, { cx = 960, cy = 900, scale = 300, yaw = 0, invert = false } = {}) {
  const c = Math.cos(yaw * D), s = Math.sin(yaw * D);
  return pts.map(([X, Y, Z]) => {
    const x = X * c + Z * s;
    const y = invert ? (2 * 0.9 - Y) : Y;
    return [cx + x * scale, cy - y * scale];
  });
}
export function walkerAt(t, { hz, style = STYLE.normal, phase0 = 0, ...view } = {}) {
  const f = hz ?? style.hz;
  return project(pose(phase0 + t * f, style), view);
}

export function dot(g, x, y, r = 11, color = C.paper, alpha = 1) {
  g.globalAlpha = alpha; g.fillStyle = color; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.globalAlpha = 1;
}
export function drawDots(g, pts, { r = 11, color = C.paper, alpha = 1, glow = true } = {}) {
  if (alpha <= 0) return;
  for (const [x, y] of pts) {
    if (glow) { g.globalAlpha = alpha * 0.18; g.fillStyle = color; g.beginPath(); g.arc(x, y, r * 2.1, 0, TAU); g.fill(); }
    dot(g, x, y, r, color, alpha);
  }
  g.globalAlpha = 1;
}

// deterministic pseudo-random (mulberry32 on a string seed)
export function prng(seed) {
  let h = 2166136261; for (let i = 0; i < seed.length; i++) { h ^= seed.charCodeAt(i); h = Math.imul(h, 16777619); }
  let a = h >>> 0;
  return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

// The hidden-walker cloud: mask dots, each copying one joint's motion (relative to its mean) at a random place, with its
// own phase; plus the real walker at (wx, wy). Returns a function t -> { mask: [[x,y]], walker: [[x,y]] }.
export function makeCloud(seed, { n = 44, box = [300, 170, 1620, 900], wx = 1180, wy = 760, scale = 250, invert = false } = {}) {
  const R = prng(seed);
  const mean = []; // mean position of each joint over a cycle (body space)
  for (let j = 0; j < N_DOTS; j++) {
    let sx = 0, sy = 0; for (let k = 0; k < 40; k++) { const p = pose(k / 40)[j]; sx += p[0]; sy += p[1]; } mean.push([sx / 40, sy / 40]);
  }
  const mask = [];
  for (let i = 0; i < n; i++) mask.push({ j: Math.floor(R() * N_DOTS), x: box[0] + R() * (box[2] - box[0]), y: box[1] + R() * (box[3] - box[1]), ph: R() });
  const midY = (box[1] + box[3]) / 2;
  const flip = (y) => (invert ? 2 * midY - y : y);
  return (t) => {
    const f = STYLE.normal.hz;
    const out = mask.map((m) => { const p = pose(m.ph + t * f)[m.j]; return [m.x + (p[0] - mean[m.j][0]) * scale, flip(m.y - (p[1] - mean[m.j][1]) * scale)]; });
    const w = project(pose(t * f), { cx: wx, cy: wy, scale }).map(([x, y]) => [x, flip(y)]);
    return { mask: out, walker: w };
  };
}

// smoothstep / easing helpers
export const sstep = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
export const outBack = (x, s = 1.7) => { x = clamp(x); const c = x - 1; return 1 + (s + 1) * c * c * c + s * c * c; };

// Keyframe track: [[t, x, y], ...] -> position at t (Catmull-Rom through the keys, clamped at the ends) and heading.
export function track(keys) {
  const at = (t) => {
    if (t <= keys[0][0]) return [keys[0][1], keys[0][2]];
    const n = keys.length; if (t >= keys[n - 1][0]) return [keys[n - 1][1], keys[n - 1][2]];
    let i = 0; while (i < n - 2 && t > keys[i + 1][0]) i++;
    const k0 = keys[Math.max(0, i - 1)], k1 = keys[i], k2 = keys[i + 1], k3 = keys[Math.min(n - 1, i + 2)];
    const u = (t - k1[0]) / (k2[0] - k1[0]), u2 = u * u, u3 = u2 * u;
    const cr = (a, b, c, d) => 0.5 * ((2 * b) + (-a + c) * u + (2 * a - 5 * b + 4 * c - d) * u2 + (-a + 3 * b - 3 * c + d) * u3);
    return [cr(k0[1], k1[1], k2[1], k3[1]), cr(k0[2], k1[2], k2[2], k3[2])];
  };
  const heading = (t, prev = 0) => { const a = at(t - 0.06), b = at(t + 0.06); const dx = b[0] - a[0], dy = b[1] - a[1]; return Math.hypot(dx, dy) < 0.4 ? null : Math.atan2(dy, dx); };
  return { at, heading };
}
// heading with memory: the last defined heading before t (sampled backwards), so a shape that stops keeps facing the same way
export function headingAt(tr, t, fallback = 0) {
  for (let k = 0; k < 60; k++) { const h = tr.heading(t - k * 0.05); if (h != null) return h; }
  return fallback;
}

export function triangle(g, x, y, size, ang, color, alpha = 1) {
  g.save(); g.translate(x, y); g.rotate(ang); g.globalAlpha = alpha; g.fillStyle = color;
  g.beginPath(); g.moveTo(size * 0.62, 0); g.lineTo(-size * 0.38, size * 0.5); g.lineTo(-size * 0.38, -size * 0.5); g.closePath(); g.fill();
  g.restore();
}

// A point-light walking hen (11 dots), side view facing right, in a box about 260 x 220 px at scale 1, origin at the
// feet centre. Head bobs with the step (a hen's head holds then thrusts), legs alternate.
export function henPose(phase) {
  const p = ((phase % 1) + 1) % 1, TAU2 = Math.PI * 2;
  const thrust = sstep(((p * 2) % 1 - 0.55) / 0.3);            // head hold then quick thrust, twice per cycle
  const hx = 92 + 30 * thrust - 15, hy = -225 + 4 * Math.sin(TAU2 * p * 2);
  const body = -3 * Math.abs(Math.sin(TAU2 * p));
  const legX = (ph) => 36 * Math.sin(TAU2 * ph), legLift = (ph) => Math.max(0, Math.cos(TAU2 * ph)) * 22;
  const pts = [
    [hx, hy], [hx - 28, hy + 52],                                // head, neck
    [5, -170 + body], [-75, -165 + body], [-130, -215 + body],   // back, rump, tail
    [80, -125 + body], [-5, -95 + body],                         // breast, belly
    [legX(p) * 0.5 + 5, -50 + body], [legX(p + 0.5) * 0.5 + 5, -50 + body],          // knees
    [legX(p) + 5, -legLift(p)], [legX(p + 0.5) + 5, -legLift(p + 0.5)],               // feet
  ];
  return pts;
}
export function drawHen(g, t, { cx, cy, scale = 1, alpha = 1, invert = false, scramble = null, color = C.paper, r = 9 } = {}) {
  const pts = henPose(t * 1.1);
  const out = pts.map(([x, y], i) => {
    let X = x, Y = y;
    if (scramble) { const s = scramble[i]; X = s[0] + (x - HEN_MEAN[i][0]); Y = s[1] + (y - HEN_MEAN[i][1]); }
    if (invert) Y = -110 * 2 - Y;
    return [cx + X * scale, cy + Y * scale];
  });
  drawDots(g, out, { r, alpha, color });
}
const HEN_MEAN = (() => { const m = henPose(0).map(() => [0, 0]); for (let k = 0; k < 40; k++) henPose(k / 40).forEach(([x, y], i) => { m[i][0] += x / 40; m[i][1] += y / 40; }); return m; })();
export function henScramble(seed) { const R = prng(seed); return HEN_MEAN.map(() => [-130 + R() * 260, -230 + R() * 230]); }
