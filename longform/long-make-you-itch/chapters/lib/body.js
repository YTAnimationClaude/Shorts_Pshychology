// Shared drawing library for long-make-you-itch (BRIEF.md, "Shared drawing library"). Written by writer A.
// Every canvas function is a pure function of its arguments (no state, no Math.random); sprites are pre-rendered
// once and cached (no canvas filters, no CSS blur). Flat vector, no outlines: paper #F4F1EA, shade #CFC9BC
// (bottom-right), soft contact shadows, light from the top-left. Never marks, bumps or red on the skin.
//
// API
//   drawArm(g, x, y, { s = 1, rot = 0, alpha = 1, shadow = true })
//       A forearm lying horizontally: WRIST at (x, y), the flat hand (palm down, fingers together) extends to the
//       LEFT of it (~340 px at s = 1), the forearm to the RIGHT (760 px to the elbow, ~108 px thick at the wrist,
//       ~150 px near the elbow). rot (radians) turns the whole arm around (x, y).
//   armPoint(x, y, u, { s = 1, rot = 0, v = 0 }) -> { x, y, a }
//       Point on the forearm: u = 0 wrist … 1 elbow, v = -1 (top edge) … 0 (centre line) … +1 (bottom edge).
//       a = the arm's direction (radians, pointing from wrist to elbow): ants walking up the arm use dir = a.
//   armHalf(u, s = 1)      half-thickness of the forearm at u (px).
//   ARM = { len: 760, hand: 330 }
//   drawScratchHand(g, x, y, { s = 1, phase = 0, alpha = 1, rot = 0, shadow = true })
//       A second hand seen from above, fingers curled like a claw, FINGERTIPS at (x, y); the back of the hand and a
//       forearm stub rise up-right out of it (rot turns it around the fingertips). phase 0…1 curls the fingers a
//       little more (the scratch stroke).
//   drawAnt(g, x, y, { s = 1, dir = 0, t = 0, alpha = 1 })
//       A small ink ant (~34 px long at s = 1) centred at (x, y), heading dir (radians, 0 = to the right),
//       legs alternating (tripod gait) with t (seconds).
//   drawHead(g, x, y, { s = 1, alpha = 1 })
//       Face-less head-and-shoulders silhouette seen from the front, (x, y) = centre of the head oval; top of the
//       head at y - 150 s, bottom of the shoulders at y + 370 s (520 px tall at s = 1). Paper at ~18 % on the ink,
//       with a soft rim light on the top-left edge.
//   HEAD = { scalp: {x, y}, nose: {x, y}, neck: {x, y} }   offsets from (x, y) at s = 1 (multiply by s).
//   glowSprite(color) -> canvas (256 x 256, soft round glow, alpha 1 at the centre to 0 at the edge).
//   drawGlow(g, x, y, r, { color = C.sun, alpha = 1 })   draws glowSprite(color) with radius r centred at (x, y).
//   softShadow(g, x, y, rx, ry, alpha = 1)               soft ink contact-shadow ellipse.
//   countCard(parent, { x, y, tl, scale = 1 }) -> { node, rows, mark(row, at, { q = true }), highlight(row, at) }
//       DOM card (~620 x 240) with the rows 'SCRATCHES' and 'YAWNS' (Inter 48, cyan) and an empty tally box each.
//       row = 'scratches' | 'yawns' (or 0 | 1). mark() pops in one sun '?' (q = false: one sun tally stroke) at
//       the next free place in that row's box; highlight() pulses the row (sun wash behind it, ~0.9 s).
//       It is the viewer's own count: the video only adds '?' marks or highlights, never a real number.
//       Entrances / exits of the card itself are the caller's (fx.in(tl, cc.node, at), fx.out(...)).
import { C, el } from '/engine/js/core.js';
import { card, place } from '/engine/js/kit.js';

const TAU = Math.PI * 2;
export const PAPER = C.paper, SHADE = '#CFC9BC', ANT = '#151A33';

// ---------------------------------------------------------------- sprites
let SHADOW = null;
function shadowSprite() {
  if (SHADOW) return SHADOW;
  const r = 64, cv = document.createElement('canvas'); cv.width = cv.height = r * 2;
  const g = cv.getContext('2d'), gr = g.createRadialGradient(r, r, 0, r, r, r);
  gr.addColorStop(0, 'rgba(2,4,14,0.6)'); gr.addColorStop(0.5, 'rgba(2,4,14,0.34)'); gr.addColorStop(1, 'rgba(2,4,14,0)');
  g.fillStyle = gr; g.fillRect(0, 0, r * 2, r * 2); SHADOW = cv; return cv;
}
export function softShadow(g, x, y, rx, ry, alpha = 1) {
  if (alpha <= 0) return;
  g.save(); g.globalAlpha *= alpha; g.drawImage(shadowSprite(), x - rx, y - ry, rx * 2, ry * 2); g.restore();
}
const GLOWS = {};
function rgbOf(hex) { const n = parseInt(hex.replace('#', ''), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; }
export function glowSprite(color = C.sun) {
  if (GLOWS[color]) return GLOWS[color];
  const r = 128, cv = document.createElement('canvas'); cv.width = cv.height = r * 2;
  const g = cv.getContext('2d'), [R, G, B] = rgbOf(color), gr = g.createRadialGradient(r, r, 0, r, r, r);
  gr.addColorStop(0, `rgba(${R},${G},${B},1)`); gr.addColorStop(0.18, `rgba(${R},${G},${B},0.85)`);
  gr.addColorStop(0.45, `rgba(${R},${G},${B},0.35)`); gr.addColorStop(0.75, `rgba(${R},${G},${B},0.08)`); gr.addColorStop(1, `rgba(${R},${G},${B},0)`);
  g.fillStyle = gr; g.fillRect(0, 0, r * 2, r * 2); GLOWS[color] = cv; return cv;
}
export function drawGlow(g, x, y, r, { color = C.sun, alpha = 1 } = {}) {
  if (alpha <= 0 || r <= 0) return;
  g.save(); g.globalAlpha *= alpha; g.drawImage(glowSprite(color), x - r, y - r, r * 2, r * 2); g.restore();
}

// ---------------------------------------------------------------- the arm (wrist at the origin, elbow at +x)
export const ARM = { len: 760, hand: 330 };
export function armHalf(u, s = 1) {
  const uu = Math.min(1, Math.max(0, u));
  return s * (54 + 18 * uu + 9 * Math.sin(Math.PI * Math.min(1, uu * 1.1)) * uu);   // tapered, a little muscle near the elbow
}
export function armPoint(x, y, u, { s = 1, rot = 0, v = 0 } = {}) {
  const lx = u * ARM.len * s, ly = v * armHalf(u, s) * 0.92;
  const c = Math.cos(rot), sn = Math.sin(rot);
  return { x: x + lx * c - ly * sn, y: y + lx * sn + ly * c, a: rot };
}
function forearmPath(g, k = 1) {   // local px at s = 1; k shrinks the thickness (for the inner highlight)
  const N = 24;
  g.beginPath();
  g.moveTo(-6, -armHalf(0) * k);
  for (let i = 1; i <= N; i++) { const u = i / N; g.lineTo(u * ARM.len, -armHalf(u) * k); }
  const hE = armHalf(1) * k;
  g.bezierCurveTo(ARM.len + hE * 0.95, -hE, ARM.len + hE * 0.95, hE, ARM.len, hE);    // rounded elbow
  for (let i = N - 1; i >= 0; i--) { const u = i / N; g.lineTo(u * ARM.len, armHalf(u) * k); }
  g.lineTo(-6, armHalf(0) * k);
  g.closePath();
}
// palm (back of the hand) and four fingers together pointing left; thumb on the top side. Local px at s = 1.
const FINGERS = [[-40, 162, 15], [-12, 176, 15], [16, 166, 15], [42, 132, 13.5]];   // [y, length from x = -150, half-width]
function palmPath(g) {
  g.beginPath();
  g.moveTo(6, -52);
  g.bezierCurveTo(-40, -58, -110, -62, -156, -58);
  g.lineTo(-160, 58);
  g.bezierCurveTo(-110, 62, -40, 58, 6, 52);
  g.closePath();
}
function fingerRects(g, grow = 0) {
  for (const [y, L, w] of FINGERS) { g.beginPath(); g.roundRect(-150 - L - grow, y - w - grow, L + 20, 2 * w + grow * 2, w + grow); g.fill(); }
}
function thumbPath(g) {
  g.beginPath();
  g.moveTo(-30, -46);
  g.bezierCurveTo(-60, -96, -110, -112, -160, -106);
  g.bezierCurveTo(-190, -102, -192, -78, -166, -72);
  g.bezierCurveTo(-132, -66, -100, -60, -84, -50);
  g.closePath();
}
export function drawArm(g, x, y, { s = 1, rot = 0, alpha = 1, shadow = true } = {}) {
  if (alpha <= 0) return;
  g.save(); g.globalAlpha *= alpha;
  g.translate(x, y); g.rotate(rot); g.scale(s, s);
  if (shadow) {   // soft contact shadow under the arm and hand (offset down-right)
    for (let i = 0; i <= 6; i++) softShadow(g, -260 + i * 170, 34 + i * 3, 190, 92 + i * 6, 0.55);
  }
  // shade copies (bottom-right), then paper
  for (const [dx, dy, col] of [[7, 9, SHADE], [0, 0, PAPER]]) {
    g.save(); g.translate(dx, dy); g.fillStyle = col;
    thumbPath(g); g.fill(); palmPath(g); g.fill(); fingerRects(g); forearmPath(g); g.fill();
    g.restore();
  }
  // finger separations: each finger's lower edge in soft shade (drawn under the next finger)
  g.fillStyle = 'rgba(207,201,188,0.9)';
  for (const [y, L, w] of FINGERS.slice(0, 3)) { g.beginPath(); g.roundRect(-150 - L + 6, y + w - 6, L - 4, 6, 3); g.fill(); }
  // the underside in shade (lower band of the forearm), a soft top highlight
  g.save(); forearmPath(g); g.clip();
  g.fillStyle = SHADE;
  g.beginPath(); g.moveTo(-10, 400);
  for (let i = 0; i <= 24; i++) { const u = i / 24; g.lineTo(u * ARM.len, armHalf(u) * 0.46); }
  g.lineTo(ARM.len + 200, armHalf(1) * 0.46); g.lineTo(ARM.len + 200, 400); g.closePath(); g.fill();
  g.fillStyle = 'rgba(255,255,255,0.32)';
  g.beginPath(); g.moveTo(30, -400);
  for (let i = 0; i <= 24; i++) { const u = 0.04 + 0.9 * i / 24; g.lineTo(u * ARM.len, -armHalf(u) * 0.72); }
  g.lineTo(ARM.len, -400); g.closePath(); g.fill();
  g.restore();
  // hand: lower edge of the palm in shade, two soft knuckle marks (no outlines around the shape)
  g.save(); palmPath(g); g.clip();
  g.fillStyle = SHADE; g.beginPath(); g.ellipse(-80, 74, 120, 34, 0, 0, TAU); g.fill();
  g.restore();
  g.fillStyle = 'rgba(255,255,255,0.35)';
  g.beginPath(); g.roundRect(-140, -50, 120, 14, 7); g.fill();
  g.restore();
}

// ---------------------------------------------------------------- the scratching hand (fingertips at the origin)
export function drawScratchHand(g, x, y, { s = 1, phase = 0, alpha = 1, rot = 0, shadow = true } = {}) {
  if (alpha <= 0) return;
  const ph = Math.min(1, Math.max(0, phase));
  g.save(); g.globalAlpha *= alpha;
  if (shadow) softShadow(g, x + 40 * s, y + 22 * s, 120 * s, 40 * s, 0.32);
  g.translate(x, y); g.rotate(rot); g.scale(s, s);
  const knY = -96 + 10 * ph;                      // the knuckle row (the fingers curl under as phase grows)
  const fing = [[-66, 0.86], [-22, 1], [22, 0.97], [64, 0.82]];
  const body = (col, dx, dy) => {
    g.save(); g.translate(dx, dy); g.fillStyle = col; g.strokeStyle = col; g.lineCap = 'round';
    // forearm stub going up and to the right, out of the picture
    g.save(); g.translate(40, knY - 110); g.rotate(-0.55); g.beginPath(); g.roundRect(-54, -560, 108, 600, 52); g.fill(); g.restore();
    // back of the hand
    g.beginPath(); g.roundRect(-96, knY - 150, 196, 168, 58); g.fill();
    // thumb tucked along the left side
    g.save(); g.translate(-104, knY - 40); g.rotate(0.55); g.beginPath(); g.ellipse(0, 0, 24, 56, 0, 0, TAU); g.fill(); g.restore();
    // curled fingers: a short capsule from each knuckle down to the fingertip line
    for (const [fx0, k] of fing) {
      const tipY = -12 * (1 - k) + 6 * ph * (1 - k);
      g.lineWidth = 40; g.beginPath(); g.moveTo(fx0 * 1.0, knY + 6); g.lineTo(fx0 * 0.94, tipY - 2); g.stroke();
    }
    g.restore();
  };
  body(SHADE, 6, 7); body(PAPER, 0, 0);
  // shading on the fingers' lower ends and the knuckles (flat, no outlines)
  g.fillStyle = SHADE;
  for (const [fx0, k] of fing) {
    const tipY = -12 * (1 - k) + 6 * ph * (1 - k);
    g.beginPath(); g.ellipse(fx0 * 0.94 + 4, tipY + 4, 17, 11 + 4 * ph, 0, 0, Math.PI); g.fill();
  }
  g.fillStyle = 'rgba(207,201,188,0.55)';
  for (const [fx0] of fing) { g.beginPath(); g.ellipse(fx0 + 3, knY - 6, 16, 5, 0, 0, TAU); g.fill(); }
  g.fillStyle = 'rgba(255,255,255,0.3)';
  g.beginPath(); g.roundRect(-80, knY - 138, 120, 26, 13); g.fill();
  g.restore();
}

// ---------------------------------------------------------------- the ant (centred, heading dir)
export function drawAnt(g, x, y, { s = 1, dir = 0, t = 0, alpha = 1 } = {}) {
  if (alpha <= 0) return;
  g.save(); g.globalAlpha *= alpha;
  softShadow(g, x + 3 * s, y + 4 * s, 20 * s, 11 * s, 0.35);
  g.translate(x, y); g.rotate(dir); g.scale(s, s);
  const step = Math.sin(t * TAU * 3.2);          // tripod gait, ~3 steps per second
  g.strokeStyle = ANT; g.lineWidth = 1.9; g.lineCap = 'round'; g.lineJoin = 'round';
  // six legs from the thorax (x ≈ 0): two tripods swing in opposition
  for (const [lx, side, grp] of [[4, -1, 0], [0, 1, 1], [-4, -1, 1], [4, 1, 1], [0, -1, 0], [-4, 1, 0]]) {
    const sw = (grp ? step : -step) * 4.5;
    const fwd = lx * 1.6 + sw;
    g.beginPath(); g.moveTo(lx * 0.5, side * 2);
    g.lineTo(lx * 0.8 + sw * 0.4, side * 8.5);
    g.lineTo(fwd, side * 13); g.stroke();
  }
  // antennae
  g.lineWidth = 1.5;
  for (const side of [-1, 1]) { g.beginPath(); g.moveTo(14, side * 2); g.quadraticCurveTo(19, side * 4, 21 + step * 0.6, side * 8); g.stroke(); }
  // body: abdomen, thorax, head
  g.fillStyle = ANT;
  g.beginPath(); g.ellipse(-10, 0, 8.5, 6.2, 0, 0, TAU); g.fill();
  g.beginPath(); g.ellipse(1, 0, 4.6, 3.4, 0, 0, TAU); g.fill();
  g.beginPath(); g.ellipse(11, 0, 4.4, 4, 0, 0, TAU); g.fill();
  g.fillStyle = 'rgba(244,241,234,0.28)';           // tiny sheen (top-left)
  g.beginPath(); g.ellipse(-12, -2.6, 3.2, 1.6, -0.2, 0, TAU); g.fill();
  g.restore();
}

// ---------------------------------------------------------------- the head (centre of the head oval at the origin)
export const HEAD = { scalp: { x: -34, y: -112 }, nose: { x: 0, y: 6 }, neck: { x: 66, y: 150 } };
let HEADCV = null;
function headPath(g, ox, oy) {   // local px at s = 1
  g.beginPath();
  g.ellipse(ox, oy, 118, 150, 0, 0, TAU, true);     // same winding as the body below (one union, no hole)
  g.moveTo(ox - 58, oy + 110);
  g.lineTo(ox - 58, oy + 175);
  g.bezierCurveTo(ox - 120, oy + 200, ox - 250, oy + 205, ox - 272, oy + 290);
  g.lineTo(ox - 282, oy + 370); g.lineTo(ox + 282, oy + 370); g.lineTo(ox + 272, oy + 290);
  g.bezierCurveTo(ox + 250, oy + 205, ox + 120, oy + 200, ox + 58, oy + 175);
  g.lineTo(ox + 58, oy + 110); g.closePath();
}
function headSprite() {
  if (HEADCV) return HEADCV;
  const W0 = 640, H0 = 560, ox = 320, oy = 170;           // origin inside the sprite
  const cv = document.createElement('canvas'); cv.width = W0; cv.height = H0;
  const g = cv.getContext('2d');
  // rim: the silhouette shifted up-left, then the silhouette itself cut out of it -> a thin crescent on the top-left
  g.fillStyle = 'rgba(244,241,234,0.3)'; headPath(g, ox - 5, oy - 6); g.fill();
  g.globalCompositeOperation = 'destination-out'; g.fillStyle = '#000'; headPath(g, ox, oy); g.fill();
  g.globalCompositeOperation = 'source-over';
  const gr = g.createLinearGradient(0, 0, W0 * 0.6, H0);
  gr.addColorStop(0, 'rgba(244,241,234,0.21)'); gr.addColorStop(1, 'rgba(244,241,234,0.14)');
  g.fillStyle = gr; headPath(g, ox, oy); g.fill();
  HEADCV = { cv, ox, oy }; return HEADCV;
}
export function drawHead(g, x, y, { s = 1, alpha = 1 } = {}) {
  if (alpha <= 0) return;
  const { cv, ox, oy } = headSprite();
  g.save(); g.globalAlpha *= alpha;
  g.drawImage(cv, x - ox * s, y - oy * s, cv.width * s, cv.height * s);
  g.restore();
}

// ---------------------------------------------------------------- the count card (DOM)
export function countCard(parent, { x = 1400, y = 540, tl, scale = 1 } = {}) {
  const Wc = 620, Hc = 240;
  const node = card(parent, { x, y, w: Wc, h: Hc, fill: C.ink3, rim: 'rgba(120,140,255,.35)', radius: 30 });
  if (scale !== 1) gsap.set(node, { scale });
  const rows = ['SCRATCHES', 'YAWNS'].map((name, i) => {
    const top = 26 + i * 100;
    const wash = el('div', 'abs', { left: '14px', top: top - 6 + 'px', width: Wc - 28 + 'px', height: '96px', borderRadius: '20px', background: 'rgba(255,210,63,.16)', opacity: 0 });
    const lab = el('div', 't-body abs', { left: '34px', top: top + 'px', height: '84px', lineHeight: '84px', fontSize: '48px', fontWeight: 700, color: C.cyan, letterSpacing: '.02em', transformOrigin: '0 50%' }, name);
    const box = el('div', 'abs', { left: '384px', top: top + 6 + 'px', width: '210px', height: '72px', borderRadius: '14px', background: 'rgba(2,4,14,.4)', boxShadow: 'inset 2px 2px 0 rgba(2,4,14,.35)' });
    node.append(wash, lab, box);
    return { name, wash, lab, box, n: 0 };
  });
  const rowOf = (r) => (typeof r === 'number' ? rows[r] : rows[String(r).toLowerCase().startsWith('y') ? 1 : 0]);
  const api = {
    node, rows,
    mark(row, at, { q = true } = {}) {
      const R = rowOf(row), i = R.n++;
      const m = q
        ? el('div', 't-display abs', { left: 18 + i * 46 + 'px', top: '2px', width: '40px', textAlign: 'center', fontSize: '64px', lineHeight: '68px', color: C.sun }, '?')
        : el('div', 'abs', { left: 28 + i * 30 + 'px', top: '12px', width: '10px', height: '48px', borderRadius: '5px', background: C.sun });
      R.box.appendChild(m);
      gsap.set(m, { autoAlpha: 0 });
      if (tl) tl.fromTo(m, { autoAlpha: 0, scale: 0.4, y: 12 }, { autoAlpha: 1, scale: 1, y: 0, duration: 0.34, ease: 'back.out(2.2)', immediateRender: false }, at);
      return m;
    },
    highlight(row, at) {
      const R = rowOf(row);
      if (!tl) return api;
      tl.fromTo(R.wash, { opacity: 0 }, { opacity: 1, duration: 0.2, ease: 'power2.out', immediateRender: false }, at)
        .to(R.wash, { opacity: 0, duration: 0.5, ease: 'power2.in' }, at + 0.75);
      tl.to(R.lab, { scale: 1.1, color: C.sun, duration: 0.18, ease: 'power2.out' }, at)
        .to(R.lab, { scale: 1, color: C.cyan, duration: 0.3, ease: 'power2.inOut' }, at + 0.7);
      return api;
    },
  };
  return api;
}
