// Parts shared by c1_slow, c6_shelf and thumb1 (long-gradual-change). Static drawings and pure helpers only;
// all timing lives in the chapters.
import { C, el, clamp } from '/engine/js/core.js';
import { stageColors } from '/engine/js/kit.js';

const TAU = Math.PI * 2;
export const sm = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
export const ramp = (t, t0, dur) => clamp((t - t0) / dur);
export function scene(parent) { const n = el('div', 'layer'); parent.appendChild(n); return n; }

// ---------------------------------------------------------------- colour (OKLab mix, for the hill)
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
const toLin = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const toSrgb = (c) => (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055);
function lab(h) {
  const [r, g, b] = hex(h).map(toLin);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s];
}
function rgbOf([L, a, b2], dark = 1) {
  const l = (L + 0.3963377774 * a + 0.2158037573 * b2) ** 3, m = (L - 0.1055613458 * a - 0.0638541728 * b2) ** 3, s = (L - 0.0894841775 * a - 1.291485548 * b2) ** 3;
  const r = 4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, g = -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, b = -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s;
  return `rgb(${[r, g, b].map((v) => Math.round(clamp(toSrgb(clamp(v * dark)), 0, 1) * 255)).join(',')})`;
}
export const HILL_A = '#4E9A5E', HILL_B = '#8A5BB0';
const LA = lab(HILL_A), LB = lab(HILL_B);
// hill colour for u in 0..1 (u already eased by the caller); dark < 1 gives the same hue's shaded side
export const hillColor = (u, dark = 1) => rgbOf(LA.map((v, i) => v + (LB[i] - v) * clamp(u)), dark);

// ---------------------------------------------------------------- the still panel (covers the stage during a test)
export function stillPanel(parent) {
  const sc = stageColors(0);
  const n = el('div', 'layer', { background: `radial-gradient(1500px 1000px at 50% 42%, ${sc.ink3} 0%, ${sc.ink2} 40%, ${sc.ink} 80%)` });
  n.appendChild(el('div', 'layer', { background: `radial-gradient(95% 95% at 50% 46%, transparent 52%, color-mix(in srgb, ${sc.ink0} 78%, transparent) 100%)` }));
  parent.appendChild(n); return n;
}

// ---------------------------------------------------------------- the landscape (Test 1)
// 1280 x 720 picture. Sky, sun, clouds, the far hill (the only thing that changes), meadow, lake, path, house,
// three trees, a bush, a fence. Back and front are pre-rendered once; per frame only the hill is filled.
export const PIC = { W: 1280, H: 720 };
// a rough centre + radii of the hill's visible area (picture px): for highlight rings
export const HILL_RING = { x: 650, y: 330, rx: 640, ry: 150 };
function hillPath(g) {
  g.beginPath(); g.moveTo(-10, 360);
  g.bezierCurveTo(120, 300, 250, 215, 380, 215); g.bezierCurveTo(500, 215, 580, 300, 690, 305);
  g.bezierCurveTo(800, 310, 880, 235, 990, 240); g.bezierCurveTo(1110, 245, 1200, 320, 1290, 345);
  g.lineTo(1290, 540); g.lineTo(-10, 540); g.closePath();
}
function hillShadePath(g) {   // the shaded far slopes (same hill, darker tone)
  g.beginPath(); g.moveTo(380, 215); g.bezierCurveTo(470, 225, 540, 300, 560, 540); g.lineTo(820, 540); g.bezierCurveTo(800, 400, 860, 300, 990, 240);
  g.bezierCurveTo(1060, 250, 1120, 330, 1140, 540); g.lineTo(1290, 540); g.lineTo(1290, 345); g.bezierCurveTo(1200, 320, 1110, 245, 990, 240);
  g.bezierCurveTo(880, 235, 800, 310, 690, 305); g.bezierCurveTo(580, 300, 500, 215, 380, 215); g.closePath();
}
function cloud(g, x, y, s) {
  g.fillStyle = '#F7FBFC';
  for (const [dx, dy, r] of [[-50, 8, 30], [-12, -10, 40], [34, 0, 34], [66, 12, 24]]) { g.beginPath(); g.arc(x + dx * s, y + dy * s, r * s, 0, TAU); g.fill(); }
  g.fillRect(x - 60 * s, y + 8 * s, 140 * s, 30 * s);
}
function tree(g, x, by, r) {
  g.fillStyle = 'rgba(20,30,20,.22)'; g.beginPath(); g.ellipse(x + 10, by + 4, r * 0.9, r * 0.18, 0, 0, TAU); g.fill();
  g.fillStyle = '#6B4A35'; g.fillRect(x - r * 0.13, by - r * 1.1, r * 0.26, r * 1.1);
  g.fillStyle = '#2E6B47'; g.beginPath(); g.arc(x, by - r * 1.55, r, 0, TAU); g.fill();
  g.beginPath(); g.arc(x - r * 0.55, by - r * 1.15, r * 0.62, 0, TAU); g.fill(); g.beginPath(); g.arc(x + r * 0.55, by - r * 1.12, r * 0.66, 0, TAU); g.fill();
  g.fillStyle = '#3D8558'; g.beginPath(); g.arc(x - r * 0.3, by - r * 1.8, r * 0.5, 0, TAU); g.fill();
}
function drawBack(g) {
  const sky = g.createLinearGradient(0, 0, 0, 470); sky.addColorStop(0, '#79C3E2'); sky.addColorStop(1, '#CDEEF6');
  g.fillStyle = sky; g.fillRect(0, 0, PIC.W, PIC.H);
  g.fillStyle = '#FFF0B8'; g.beginPath(); g.arc(1090, 118, 54, 0, TAU); g.fill();
  cloud(g, 250, 110, 1.1); cloud(g, 690, 74, 0.8);
}
function drawFront(g) {
  // meadow (middle ground) + foreground band
  g.fillStyle = '#9DBF63'; g.beginPath(); g.moveTo(0, 462); g.bezierCurveTo(260, 430, 520, 478, 820, 452); g.bezierCurveTo(1000, 438, 1150, 450, 1280, 446); g.lineTo(1280, 720); g.lineTo(0, 720); g.closePath(); g.fill();
  g.fillStyle = '#86AC52'; g.beginPath(); g.moveTo(0, 650); g.bezierCurveTo(300, 620, 700, 660, 1280, 628); g.lineTo(1280, 720); g.lineTo(0, 720); g.closePath(); g.fill();
  // lake
  g.fillStyle = '#3F86A8'; g.beginPath(); g.ellipse(330, 566, 240, 60, 0, 0, TAU); g.fill();
  g.fillStyle = '#7FC0D8'; g.fillRect(230, 552, 120, 7); g.fillRect(380, 574, 90, 6); g.fillRect(290, 590, 60, 5);
  // path from the house down to the bottom
  g.fillStyle = '#D9C79E'; g.beginPath(); g.moveTo(930, 522); g.bezierCurveTo(900, 580, 760, 600, 720, 720); g.lineTo(820, 720); g.bezierCurveTo(840, 620, 950, 590, 965, 522); g.closePath(); g.fill();
  // house
  g.fillStyle = 'rgba(20,30,20,.2)'; g.beginPath(); g.ellipse(955, 526, 110, 10, 0, 0, TAU); g.fill();
  g.fillStyle = '#EDE3CF'; g.fillRect(872, 432, 160, 92);
  g.fillStyle = '#D3C6AC'; g.fillRect(990, 432, 42, 92);
  g.fillStyle = '#7C3E2E'; g.fillRect(990, 360, 20, 48);
  g.fillStyle = '#9C4F3A'; g.beginPath(); g.moveTo(852, 438); g.lineTo(952, 366); g.lineTo(1052, 438); g.closePath(); g.fill();
  g.fillStyle = '#6B4A35'; g.fillRect(932, 470, 34, 54);
  g.fillStyle = '#3D5A80'; g.fillRect(888, 454, 32, 30); g.fillRect(992, 454, 30, 30);
  // trees (in front of the hill)
  tree(g, 600, 498, 44); tree(g, 1130, 470, 50); tree(g, 150, 486, 40);
  // bush
  g.fillStyle = '#5E8F45'; for (const [x, y, r] of [[1060, 612, 34], [1100, 604, 40], [1140, 616, 30]]) { g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); }
  // fence
  g.fillStyle = '#8A6A4A';
  for (let x = 460; x <= 700; x += 40) g.fillRect(x, 618, 10, 58);
  g.fillRect(452, 630, 262, 9); g.fillRect(452, 654, 262, 9);
}
let LAYERS = null;
function layers() {
  if (LAYERS) return LAYERS;
  const mk = (fn) => { const c = document.createElement('canvas'); c.width = PIC.W; c.height = PIC.H; fn(c.getContext('2d')); return c; };
  LAYERS = { back: mk(drawBack), front: mk(drawFront) };
  return LAYERS;
}
// Draw the picture at its own scale into g (origin = the picture's top-left). u = hill progress 0..1 (eased).
export function drawLandscape(g, u) {
  const L = layers();
  g.drawImage(L.back, 0, 0);
  g.fillStyle = hillColor(u); hillPath(g); g.fill();
  g.fillStyle = hillColor(u, 0.8); hillShadePath(g); g.fill();
  g.drawImage(L.front, 0, 0);
}
// A picture card: a DOM card (rounded, soft shadow) holding a 1280 x 720 canvas. card.draw(u) redraws only on change.
export function pictureCard(parent, { x = 960, y = 500, scale = 1 } = {}) {
  const n = el('div', '', { width: PIC.W + 'px', height: PIC.H + 'px', borderRadius: '24px', overflow: 'hidden', background: '#CDEEF6', boxShadow: '0 34px 60px rgba(2,4,14,.5), 0 6px 0 rgba(2,4,14,.35)' });
  const cv = document.createElement('canvas'); cv.width = PIC.W; cv.height = PIC.H; cv.style.display = 'block'; n.appendChild(cv);
  parent.appendChild(n);
  n.classList.add('abs'); gsap.set(n, { x, y, xPercent: -50, yPercent: -50, scale });
  const g = cv.getContext('2d'); let last = -1;
  n.draw = (u) => { const k = Math.round(clamp(u) * 4000); if (k === last) return; last = k; drawLandscape(g, k / 4000); };
  return n;
}

// ---------------------------------------------------------------- little canvas drawings for diagrams
// A flat pawn (people are pawns): centred at (x, y) = middle of the body, size = height.
export function pawn(g, x, y, size, color) {
  const s = size / 100;
  g.fillStyle = color;
  g.beginPath(); g.arc(x, y - 23 * s, 19 * s, 0, TAU); g.fill();
  g.beginPath(); g.moveTo(x - 38 * s, y + 48 * s); g.bezierCurveTo(x - 38 * s, y + 16 * s, x - 22 * s, y, x, y); g.bezierCurveTo(x + 22 * s, y, x + 38 * s, y + 16 * s, x + 38 * s, y + 48 * s); g.closePath(); g.fill();
}
// A flat eye (front view): almond, iris, pupil looking toward (dx, dy) in -1..1.
export function eye(g, x, y, w, dx = 0, dy = 0, { lid = 0 } = {}) {
  const h = w * 0.5;
  g.save();
  g.fillStyle = C.paper; g.beginPath(); g.moveTo(x - w / 2, y); g.quadraticCurveTo(x, y - h * (1 - lid), x + w / 2, y); g.quadraticCurveTo(x, y + h * (1 - lid), x - w / 2, y); g.fill();
  g.clip();
  g.fillStyle = C.cyan; g.beginPath(); g.arc(x + dx * w * 0.22, y + dy * h * 0.25, w * 0.2, 0, TAU); g.fill();
  g.fillStyle = C.ink; g.beginPath(); g.arc(x + dx * w * 0.22, y + dy * h * 0.25, w * 0.1, 0, TAU); g.fill();
  g.fillStyle = C.paper; g.beginPath(); g.arc(x + dx * w * 0.22 + w * 0.05, y + dy * h * 0.25 - w * 0.05, w * 0.035, 0, TAU); g.fill();
  g.restore();
}
// A magnifier: lens centre (x, y), radius r
export function magnifier(g, x, y, r, color = C.paper) {
  g.save(); g.strokeStyle = color; g.lineCap = 'round';
  g.lineWidth = r * 0.22; g.beginPath(); g.arc(x, y, r, 0, TAU); g.stroke();
  g.lineWidth = r * 0.3; g.beginPath(); g.moveTo(x + r * 0.78, y + r * 0.78); g.lineTo(x + r * 1.6, y + r * 1.6); g.stroke();
  g.fillStyle = 'rgba(244,241,234,.12)'; g.beginPath(); g.arc(x, y, r * 0.88, 0, TAU); g.fill();
  g.restore();
}
// check mark and cross (stroke drawings), centred at (x, y), size s
export function check(g, x, y, s, color, k = 1) {
  if (k <= 0) return;
  g.save(); g.strokeStyle = color; g.lineWidth = s * 0.2; g.lineCap = 'round'; g.lineJoin = 'round';
  const pts = [[-0.42, 0.02], [-0.12, 0.32], [0.46, -0.32]];
  g.beginPath(); g.moveTo(x + pts[0][0] * s, y + pts[0][1] * s);
  const L1 = 0.42, kk = clamp(k);
  if (kk < L1) { const u = kk / L1; g.lineTo(x + (pts[0][0] + (pts[1][0] - pts[0][0]) * u) * s, y + (pts[0][1] + (pts[1][1] - pts[0][1]) * u) * s); }
  else { const u = (kk - L1) / (1 - L1); g.lineTo(x + pts[1][0] * s, y + pts[1][1] * s); g.lineTo(x + (pts[1][0] + (pts[2][0] - pts[1][0]) * u) * s, y + (pts[1][1] + (pts[2][1] - pts[1][1]) * u) * s); }
  g.stroke(); g.restore();
}
export function cross(g, x, y, s, color, k = 1) {
  if (k <= 0) return;
  g.save(); g.strokeStyle = color; g.lineWidth = s * 0.2; g.lineCap = 'round';
  const a = clamp(k * 2), b = clamp(k * 2 - 1), d = s * 0.36;
  g.beginPath(); g.moveTo(x - d, y - d); g.lineTo(x - d + 2 * d * a, y - d + 2 * d * a); g.stroke();
  if (b > 0) { g.beginPath(); g.moveTo(x + d, y - d); g.lineTo(x + d - 2 * d * b, y - d + 2 * d * b); g.stroke(); }
  g.restore();
}
// rounded-rect path
export function rr(g, x, y, w, h, r) { g.beginPath(); g.roundRect(x, y, w, h, r); }
