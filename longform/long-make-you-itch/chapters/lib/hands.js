// Shared hand drawings for long-make-you-itch (BRIEF.md, "Second library"). Written by the c3/c4 writer; others import,
// never edit. Pure canvas functions: (g = CanvasRenderingContext2D, positions in stage px), each a pure function of its
// arguments. Flat vector, no outlines: paper #F4F1EA, shade #CFC9BC offset bottom-right, soft contact shadow, inner palm
// #FBF8F1. Light from the top-left. Nothing red, no marks on the skin.
//
//   drawPalms(g, cx, y, { s = 1, alpha = 1, glow = [] })
//       two hands palm up side by side (palm centres at cx - 230 s and cx + 230 s, y), fingers up the screen and slightly
//       apart, thumbs outward, wrists running down into an ink-blue sleeve cuff. Fingertips at about y - 290 s, cuff bottom at y + 460 s.
//       glow = [{ x, y, r, a, color? }] soft glows drawn on top (pre-rendered sprite, default sun).
//   drawPalm(g, x, y, { s = 1, side = 'L' | 'R', alpha = 1, shadow = true, cuff = true })   one hand of drawPalms (palm centre x, y).
//   palmPoints(cx, y, { s = 1 })  -> { L: { palm, tips: [thumb, index, middle, ring, little] }, R: {...} } stage points
//       ({x, y}) for glows (fingertip pads, palm centre). handPoints(x, y, { s, side }) gives one hand's.
//   drawFinger(g, x, y, { s = 1, alpha = 1, rot = 0 })  one upright index finger seen from the side, fingertip at (x, y),
//       pad facing RIGHT (the pin comes from the right), nail on the left; knuckle and curled fist below-left (about
//       420 s px below the tip, 300 s px to the left). rot (radians) turns it around the fingertip.
//   HAND = { FINGERS, THUMB }  finger geometry in hand px (for density maps); see handShape.
//   glowSprite2(color)  pre-rendered soft round glow canvas (256 px) used by `glow`; drawGlow(g, x, y, r, a, color).
import { C } from '/engine/js/core.js';

const TAU = Math.PI * 2;
export const PAPER = C.paper, SHADE = '#CFC9BC', INNER = '#FBF8F1';

// ---------------------------------------------------------------- sprites (built once)
let SH = null;
function shadowSprite() {
  if (SH) return SH;
  const r = 64, cv = document.createElement('canvas'); cv.width = cv.height = r * 2;
  const g = cv.getContext('2d'), gr = g.createRadialGradient(r, r, 0, r, r, r);
  gr.addColorStop(0, 'rgba(2,4,14,0.6)'); gr.addColorStop(0.5, 'rgba(2,4,14,0.32)'); gr.addColorStop(1, 'rgba(2,4,14,0)');
  g.fillStyle = gr; g.fillRect(0, 0, r * 2, r * 2); SH = cv; return cv;
}
// Draw fn() at full opacity into a scratch canvas, then composite it with `alpha`, so overlapping parts (shade copy,
// fingers over the palm) fade as one flat shape instead of showing through each other.
let SCR = null;
function asOne(g, alpha, fn) {
  if (alpha * g.globalAlpha >= 0.999) { fn(g); return; }
  const cv = g.canvas;
  if (!SCR || SCR.width !== cv.width || SCR.height !== cv.height) { SCR = document.createElement('canvas'); SCR.width = cv.width; SCR.height = cv.height; }
  const s = SCR.getContext('2d');
  s.setTransform(1, 0, 0, 1, 0, 0); s.clearRect(0, 0, SCR.width, SCR.height); s.globalAlpha = 1;
  s.setTransform(g.getTransform()); fn(s);
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha *= alpha; g.drawImage(SCR, 0, 0); g.restore();
}
function softShadow(g, x, y, rx, ry, alpha = 1) {
  g.save(); g.globalAlpha *= alpha; g.drawImage(shadowSprite(), x - rx, y - ry, rx * 2, ry * 2); g.restore();
}
const GL = {};
export function glowSprite2(color = C.sun) {
  if (GL[color]) return GL[color];
  const r = 128, cv = document.createElement('canvas'); cv.width = cv.height = r * 2;
  const g = cv.getContext('2d'), gr = g.createRadialGradient(r, r, 0, r, r, r);
  const h = color.replace('#', ''), rgb = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)).join(',');
  gr.addColorStop(0, `rgba(${rgb},0.95)`); gr.addColorStop(0.22, `rgba(${rgb},0.7)`); gr.addColorStop(0.5, `rgba(${rgb},0.28)`);
  gr.addColorStop(0.78, `rgba(${rgb},0.07)`); gr.addColorStop(1, `rgba(${rgb},0)`);
  g.fillStyle = gr; g.fillRect(0, 0, r * 2, r * 2); GL[color] = cv; return cv;
}
export function drawGlow(g, x, y, r, a = 1, color = C.sun) {
  if (a <= 0 || r <= 0) return;
  g.save(); g.globalAlpha *= Math.min(1, a); g.drawImage(glowSprite2(color), x - r, y - r, r * 2, r * 2); g.restore();
}

// ---------------------------------------------------------------- one palm-up hand
// Built as the viewer's LEFT hand (thumb pointing left / outward); side 'R' mirrors it. Hand px, palm centre at (0, 0).
// fingers: [base x, base y, angle (rad, + = tip to the right), length, width]
const FINGERS = [
  [-62, -96, -0.2, 156, 48],    // index (next to the thumb)
  [-20, -108, -0.06, 174, 50],  // middle
  [24, -104, 0.08, 162, 48],    // ring
  [66, -86, 0.24, 128, 42],     // little
];
const THUMB = [-104, 10, -0.85, 112, 52];
function tipOf([bx, by, a, len]) { return [bx + Math.sin(a) * len, by - Math.cos(a) * len]; }
// fingertip pads (slightly inside the tip) in hand px, thumb first
const TIPS = [THUMB, ...FINGERS].map((f) => { const [x, y] = tipOf([f[0], f[1], f[2], f[3] - f[4] * 0.35]); return [x, y]; });
export const HAND = { FINGERS, THUMB };   // geometry in hand px (left hand; mirror x for 'R'): [base x, base y, angle, length, width]
export const SLEEVE = '#2A3468', SLEEVE2 = '#1C2550';

function capsule(g, x1, y1, x2, y2, w) {
  g.lineCap = 'round'; g.lineWidth = w; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke();
}
function handShape(g, col, inner) {
  g.fillStyle = col; g.strokeStyle = col;
  g.beginPath(); g.roundRect(-78, 40, 156, 300, 40); g.fill();                          // wrist / forearm (sleeve covers the end)
  g.beginPath(); g.roundRect(-104, -116, 208, 222, [60, 60, 84, 84]); g.fill();         // palm
  for (const f of FINGERS) { const [tx, ty] = tipOf(f); capsule(g, f[0], f[1], tx, ty, f[4]); }
  { const [tx, ty] = tipOf(THUMB); capsule(g, -72, 60, THUMB[0], THUMB[1], 70); capsule(g, THUMB[0], THUMB[1], tx, ty, THUMB[4]); }
  if (inner) {
    g.fillStyle = INNER;
    g.beginPath(); g.ellipse(10, -4, 74, 80, 0, 0, TAU); g.fill();                        // lighter inner palm
    g.beginPath(); g.ellipse(-64, 40, 30, 46, -0.6, 0, TAU); g.fill();                   // thumb mound
    for (const f of FINGERS) { const [tx, ty] = tipOf([f[0], f[1], f[2], f[3] - f[4] * 0.42]); g.beginPath(); g.ellipse(tx, ty, f[4] * 0.3, f[4] * 0.38, f[2], 0, TAU); g.fill(); }
  }
}
function sleeve(g) {
  g.fillStyle = 'rgba(2,4,14,0.35)'; g.beginPath(); g.roundRect(-104, 252, 220, 200, 34); g.fill();
  g.fillStyle = SLEEVE2; g.beginPath(); g.roundRect(-112, 238, 224, 220, 34); g.fill();
  g.fillStyle = SLEEVE; g.beginPath(); g.roundRect(-112, 238, 224, 54, [34, 34, 12, 12]); g.fill();
}
export function drawPalm(g0, x, y, { s = 1, side = 'L', alpha = 1, shadow = true, cuff = true } = {}) {
  if (alpha <= 0) return;
  asOne(g0, alpha, (g) => palm1(g, x, y, s, side, shadow, cuff));
}
function palm1(g, x, y, s, side, shadow, cuff) {
  const m = side === 'L' ? 1 : -1;
  g.save();
  if (shadow) { softShadow(g, x + 18 * s, y + 20 * s, 200 * s, 280 * s, 0.7); softShadow(g, x + 16 * s, y - 200 * s, 160 * s, 150 * s, 0.45); }
  g.translate(x, y); g.scale(s * m, s);
  g.save(); g.translate(7 * m, 8); handShape(g, SHADE, false); g.restore();            // shade copy (bottom-right on screen)
  handShape(g, PAPER, true);
  g.strokeStyle = 'rgba(207,201,188,0.75)'; g.lineWidth = 5; g.lineCap = 'round';      // two soft palm creases
  g.beginPath(); g.moveTo(-58, -42); g.quadraticCurveTo(0, -62, 76, -54); g.stroke();
  g.beginPath(); g.moveTo(-52, 34); g.quadraticCurveTo(-32, -20, 10, -46); g.stroke();
  if (cuff) sleeve(g);
  g.restore();
}
export function handPoints(x, y, { s = 1, side = 'L' } = {}) {
  const m = side === 'L' ? 1 : -1;
  return { palm: { x, y: y - 6 * s }, tips: TIPS.map(([tx, ty]) => ({ x: x + tx * s * m, y: y + ty * s })) };
}
export function palmPoints(cx, y, { s = 1 } = {}) {
  return { L: handPoints(cx - 230 * s, y, { s, side: 'L' }), R: handPoints(cx + 230 * s, y, { s, side: 'R' }) };
}
export function drawPalms(g, cx, y, { s = 1, alpha = 1, glow = [] } = {}) {
  if (alpha <= 0) return;
  drawPalm(g, cx - 230 * s, y, { s, side: 'L', alpha });
  drawPalm(g, cx + 230 * s, y, { s, side: 'R', alpha });
  for (const gl of glow) drawGlow(g, gl.x, gl.y, gl.r, (gl.a ?? 1) * alpha, gl.color || C.sun);
}

// ---------------------------------------------------------------- one upright index finger, side view
// Hand px with the fingertip at (0, 0); the finger runs straight down to the knuckle at y ≈ 360, the curled fist
// sits below-left. Pad faces right (+x), nail on the left near the tip.
function fingerShape(g, col) {
  g.fillStyle = col; g.strokeStyle = col;
  g.beginPath(); g.roundRect(-46, 0, 92, 420, [46, 46, 30, 30]); g.fill();             // index finger
  capsule(g, -120, 760, -250, 1100, 250);                                              // wrist, down-left out of frame
  g.beginPath(); g.roundRect(-250, 330, 300, 380, [110, 60, 90, 130]); g.fill();      // fist (back of the hand on the left)
  for (const [cx, cy, r] of [[44, 420, 50], [58, 510, 52], [44, 600, 50]]) { g.beginPath(); g.arc(cx, cy, r, 0, TAU); g.fill(); }   // curled fingers (palm side)
}
function fingerDetails(g) {
  // thumb lying along the curled fingers, with its own shade
  g.fillStyle = SHADE; g.strokeStyle = SHADE; capsule(g, -150, 470, 10, 446, 66);
  g.fillStyle = PAPER; g.strokeStyle = PAPER; capsule(g, -156, 462, 4, 438, 62);
  g.fillStyle = '#E6E0D3'; g.beginPath(); g.roundRect(-26, 416, 34, 28, 10); g.fill();          // thumbnail
  // curled-finger creases
  g.strokeStyle = 'rgba(207,201,188,0.95)'; g.lineWidth = 5; g.lineCap = 'round';
  for (const yy of [556, 646]) { g.beginPath(); g.moveTo(10, yy); g.quadraticCurveTo(50, yy + 6, 90, yy - 6); g.stroke(); }
}
export function drawFinger(g0, x, y, { s = 1, alpha = 1, rot = 0 } = {}) {
  if (alpha <= 0) return;
  asOne(g0, alpha, (g) => finger1(g, x, y, s, rot));
}
function finger1(g, x, y, s, rot) {
  g.save();
  g.translate(x, y); g.rotate(rot); g.scale(s, s);
  softShadow(g, -60, 560, 330, 340, 0.55);
  g.save(); g.translate(8, 9); fingerShape(g, SHADE); g.restore();
  fingerShape(g, PAPER); fingerDetails(g);
  // lighter pad along the right side of the finger
  g.fillStyle = INNER; g.beginPath(); g.roundRect(4, 10, 34, 330, [20, 30, 16, 16]); g.fill();
  // nail: a soft lighter-shade rounded shape on the left, near the tip
  g.fillStyle = '#E6E0D3'; g.beginPath(); g.roundRect(-40, 22, 30, 92, [16, 8, 8, 14]); g.fill();
  g.fillStyle = 'rgba(255,255,255,0.55)'; g.beginPath(); g.roundRect(-36, 30, 10, 50, 5); g.fill();
  // joint creases on the pad side
  g.strokeStyle = 'rgba(207,201,188,0.95)'; g.lineWidth = 5; g.lineCap = 'round';
  for (const yy of [140, 255]) { g.beginPath(); g.moveTo(16, yy); g.quadraticCurveTo(32, yy + 4, 44, yy - 2); g.stroke(); }
  g.restore();
}
// The fingertip pad's right edge (where the pin aims), for a finger drawn at (x, y) with scale s and rot 0.
export const fingerPad = (x, y, { s = 1 } = {}) => ({ x: x + 46 * s, y: y + 60 * s });
