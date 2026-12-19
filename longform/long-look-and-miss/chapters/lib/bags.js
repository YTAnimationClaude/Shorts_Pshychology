// The X-ray bag stream of Test 4 (c4_rare). Pure, deterministic drawing into a 2D canvas.
// Every bag is built once from a fixed seed (prng from lib/search.js), drawn once into an offscreen canvas and then
// blitted, so the stream, the thumbnails and the enlargements show exactly the same bag.
// X-ray palette (BRIEF): organic = muted orange, metal = teal-blue, plastic = soft green; the bag itself muted teal.
// The scissors are metal like every other metal thing (coins, glasses, cable, hair-dryer coil, umbrella shaft...),
// always the same size (about 140 px long), and partly covered by exactly one other object. No key, no sun yellow.
import { C } from '/engine/js/core.js';
import { prng, FIELD } from './search.js';

export const BAG = { cx: 960, cy: 500, w: 720, h: 440 };
export const STREAM = { inDur: 0.18, stand: 0.64, outDur: 0.18, dist: 1080 };   // one bag = exactly 1.0 s
export const X1 = { n: 10, scissors: [1, 3, 4, 7, 9] };    // bag numbers counted from 1
export const X2 = { n: 20, scissors: [14] };
export const BELT = { x: FIELD.x + 40, y: 742, w: FIELD.w - 80, h: 42 };
export const COUNTER_Y = 836;

const ORG = 'rgba(217,138,58,0.55)', MET = 'rgba(46,143,184,0.75)', PLA = 'rgba(95,163,122,0.55)';
const TEAL = '#5E9C98';
export const XRAY = { ORG, MET, PLA, TEAL };

// ---------------------------------------------------------------- objects (local coords, centred on 0,0)
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); };
const ell = (g, x, y, rx, ry, rot = 0) => { g.beginPath(); g.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); g.fill(); };
const line = (g, pts, w, col) => { g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); };

export function drawScissors(g, color = MET) {
  // closed scissors pointing right; pivot at x = 8; total length about 140 px (x -68 .. 72)
  g.fillStyle = color; g.strokeStyle = color;
  // blades: two slim tapered blades from the pivot to the tips
  g.beginPath(); g.moveTo(0, -9); g.lineTo(72, -3); g.lineTo(72, 0); g.lineTo(2, 3); g.closePath(); g.fill();
  g.beginPath(); g.moveTo(0, 9); g.lineTo(70, 4); g.lineTo(70, 1); g.lineTo(2, -2); g.closePath(); g.fill();
  // shanks to the finger rings
  line(g, [[8, -3], [-24, -16]], 9, color); line(g, [[8, 3], [-24, 16]], 9, color);
  // finger rings
  g.lineWidth = 8; g.beginPath(); g.ellipse(-44, -20, 20, 14, -0.25, 0, Math.PI * 2); g.stroke();
  g.beginPath(); g.ellipse(-44, 20, 20, 14, 0.25, 0, Math.PI * 2); g.stroke();
  // pivot screw
  ell(g, 6, 0, 6, 6);
}

const OBJ = {
  bottle: { r: 95, draw(g) { g.fillStyle = PLA; rr(g, -34, -80, 68, 160, 20); rr(g, -14, -112, 28, 36, 6); g.fillStyle = ORG; rr(g, -27, -18, 54, 88, 14); g.fillStyle = MET; rr(g, -16, -124, 32, 14, 4); } },
  shoes: { r: 100, draw(g) {
    for (const dy of [-40, 40]) { g.fillStyle = ORG; ell(g, 0, dy, 92, 30); ell(g, -50, dy - 6, 40, 32); g.fillStyle = 'rgba(217,138,58,0.35)'; rr(g, -92, dy + 18, 184, 12, 6); }
  } },
  book: { r: 105, draw(g) { g.fillStyle = ORG; rr(g, -80, -105, 160, 210, 8); g.fillStyle = 'rgba(217,138,58,0.35)'; rr(g, -80, -105, 22, 210, 6); } },
  laptop: { r: 165, draw(g) { g.fillStyle = PLA; rr(g, -155, -100, 310, 200, 14); g.fillStyle = MET; rr(g, -110, 24, 220, 52, 8); for (const [x, y] of [[-135, -80], [135, -80], [-135, 80], [135, 80]]) ell(g, x, y, 6, 6); rr(g, -60, -60, 70, 46, 4); } },
  phone: { r: 80, draw(g) { g.fillStyle = PLA; rr(g, -38, -76, 76, 152, 14); g.fillStyle = MET; rr(g, -26, -44, 52, 78, 6); ell(g, 0, -62, 6, 6); } },
  cable: { r: 85, draw(g) {
    g.strokeStyle = MET; g.lineWidth = 6;
    for (const [rx, ry, dx] of [[62, 38, 0], [56, 34, 10], [66, 40, -8]]) { g.beginPath(); g.ellipse(dx, 0, rx, ry, 0.2, 0, Math.PI * 2); g.stroke(); }
    line(g, [[60, 20], [96, 48]], 6, MET); g.fillStyle = PLA; rr(g, 88, 40, 36, 24, 6); g.fillStyle = MET; rr(g, 120, 46, 14, 4, 1); rr(g, 120, 56, 14, 4, 1);
  } },
  coins: { r: 55, draw(g) { g.fillStyle = MET; for (const [x, y, r] of [[-30, -10, 17], [6, -24, 15], [26, 8, 18], [-8, 22, 14], [40, -30, 13]]) ell(g, x, y, r, r); } },
  glasses: { r: 105, draw(g) {
    g.fillStyle = 'rgba(95,163,122,0.3)'; ell(g, -44, 0, 34, 26); ell(g, 44, 0, 34, 26);
    g.strokeStyle = MET; g.lineWidth = 7; g.beginPath(); g.ellipse(-44, 0, 34, 26, 0, 0, Math.PI * 2); g.stroke();
    g.beginPath(); g.ellipse(44, 0, 34, 26, 0, 0, Math.PI * 2); g.stroke();
    line(g, [[-12, -6], [0, -12], [12, -6]], 6, MET); line(g, [[-78, -6], [-104, 10]], 6, MET); line(g, [[78, -6], [104, 10]], 6, MET);
  } },
  headphones: { r: 100, draw(g) {
    g.strokeStyle = PLA; g.lineWidth = 18; g.lineCap = 'round'; g.beginPath(); g.arc(0, 10, 78, Math.PI * 1.05, Math.PI * 1.95); g.stroke();
    g.fillStyle = PLA; rr(g, -98, -4, 40, 70, 16); rr(g, 58, -4, 40, 70, 16); g.fillStyle = MET; ell(g, -78, 31, 12, 18); ell(g, 78, 31, 12, 18);
  } },
  umbrella: { r: 150, draw(g) {
    g.fillStyle = ORG; g.beginPath(); g.moveTo(-120, -22); g.quadraticCurveTo(10, -34, 104, -6); g.lineTo(104, 6); g.quadraticCurveTo(10, 34, -120, 22); g.closePath(); g.fill();
    line(g, [[-140, 0], [128, 0]], 6, MET); line(g, [[-140, 0], [-152, 0]], 6, MET);
    g.strokeStyle = MET; g.lineWidth = 7; g.beginPath(); g.arc(-152, 22, 22, Math.PI * 1.5, Math.PI * 0.6, true); g.stroke();
    line(g, [[-90, -16], [90, -4]], 3, MET); line(g, [[-90, 16], [90, 4]], 3, MET);
  } },
  dryer: { r: 110, draw(g) {
    g.fillStyle = PLA; rr(g, -100, -40, 170, 80, 38); rr(g, -34, 18, 56, 112, 22); rr(g, 66, -34, 30, 68, 10);
    g.strokeStyle = MET; g.lineWidth = 5; g.beginPath(); for (let i = 0; i <= 8; i++) { const x = -60 + i * 14, y = i % 2 ? -16 : 16; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke();
    line(g, [[-6, 130], [-6, 160], [30, 180]], 6, MET);
  } },
  toothbrush: { r: 95, draw(g) { g.fillStyle = PLA; rr(g, -92, -8, 184, 16, 8); g.fillStyle = 'rgba(95,163,122,0.4)'; rr(g, 56, -22, 36, 16, 4); } },
  wallet: { r: 70, draw(g) { g.fillStyle = ORG; rr(g, -62, -42, 124, 84, 10); g.fillStyle = MET; rr(g, 34, -10, 18, 20, 4); } },
  watch: { r: 60, draw(g) { g.fillStyle = PLA; rr(g, -14, -60, 28, 120, 10); g.fillStyle = MET; ell(g, 0, 0, 26, 26); g.fillStyle = 'rgba(46,143,184,0.45)'; ell(g, 0, 0, 17, 17); } },
  tshirt: { r: 120, draw(g) { g.fillStyle = 'rgba(217,138,58,0.38)'; g.beginPath(); g.moveTo(-60, -80); g.lineTo(-120, -40); g.lineTo(-96, 0); g.lineTo(-66, -16); g.lineTo(-66, 90); g.lineTo(66, 90); g.lineTo(66, -16); g.lineTo(96, 0); g.lineTo(120, -40); g.lineTo(60, -80); g.quadraticCurveTo(0, -50, -60, -80); g.fill(); } },
};
const KINDS = Object.keys(OBJ);
const METALLIC = ['coins', 'glasses', 'cable', 'dryer', 'umbrella', 'watch', 'headphones'];
const COVERS = ['book', 'shoes', 'laptop', 'tshirt', 'wallet', 'bottle'];   // things that may lie partly over the scissors

// ---------------------------------------------------------------- one bag
// spec = { seed, scissors: {x, y, rot} | null, items: [{kind, x, y, rot, s}] (draw order) }
export function makeBag(seed, hasScissors, { count = null, clutter = false } = {}) {
  const R = prng('bag:' + seed);
  // half extents of the box an object's centre may use, so that (at any rotation) it stays inside the bag
  const lim = (r) => ({ x: Math.max(30, 340 - r * 0.85), y: Math.max(24, 205 - r * 0.85) });
  const n = count ?? (6 + Math.floor(R() * 4));   // 6..9 objects
  const items = [];
  let sc = null;
  if (hasScissors) sc = { x: (R() * 2 - 1) * 210, y: (R() * 2 - 1) * 110, rot: (R() * 2 - 1) * Math.PI };
  // at least two metal things per bag so the scissors never are the only metal
  const kinds = [METALLIC[Math.floor(R() * METALLIC.length)], METALLIC[Math.floor(R() * METALLIC.length)]];
  while (kinds.length < n) kinds.push(KINDS[Math.floor(R() * KINDS.length)]);
  for (const kind of kinds) {
    const o = OBJ[kind];
    for (let k = 0; k < 40; k++) {
      const x = (R() * 2 - 1) * lim(o.r).x, y = (R() * 2 - 1) * lim(o.r).y, rot = (R() * 2 - 1) * Math.PI;
      if (sc && Math.hypot(x - sc.x, y - sc.y) < o.r + 70) continue;            // keep clear of the scissors
      const crowd = items.filter((it) => Math.hypot(it.x - x, it.y - y) < (OBJ[it.kind].r + o.r) * (clutter ? 0.35 : 0.55)).length;
      if (crowd > (clutter ? 2 : 1)) continue;                                   // overlap, but not a pile
      items.push({ kind, x, y, rot, s: 0.9 + R() * 0.15 }); break;
    }
  }
  if (sc) {
    // exactly one object lies partly over the scissors (drawn after them)
    const kind = COVERS[Math.floor(R() * COVERS.length)], o = OBJ[kind];
    const a = R() * Math.PI * 2, d = o.r * 0.55 + 40;
    const L = lim(o.r * 0.85), cx = Math.max(-L.x, Math.min(L.x, sc.x + Math.cos(a) * d)), cy = Math.max(-L.y, Math.min(L.y, sc.y + Math.sin(a) * d));
    items.push({ kind, x: cx, y: cy, rot: (R() * 2 - 1) * Math.PI, s: 0.85, cover: true });
  }
  // shuffle draw order, but the cover object must come after the scissors: scissors are drawn first of all
  return { seed, scissors: sc, items };
}

function drawBagBody(g) {
  const { w, h } = BAG;
  g.fillStyle = 'rgba(94,156,152,0.10)'; g.beginPath(); g.roundRect(-w / 2, -h / 2, w, h, 46); g.fill();
  g.save(); g.globalAlpha = 0.6; g.strokeStyle = TEAL; g.lineWidth = 10; g.lineJoin = 'round';
  g.beginPath(); g.roundRect(-w / 2, -h / 2, w, h, 46); g.stroke();
  g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.moveTo(-86, -h / 2 - 2); g.lineTo(-86, -h / 2 - 26); g.quadraticCurveTo(-86, -h / 2 - 50, -60, -h / 2 - 50);
  g.lineTo(60, -h / 2 - 50); g.quadraticCurveTo(86, -h / 2 - 50, 86, -h / 2 - 26); g.lineTo(86, -h / 2 - 2); g.stroke();
  g.globalAlpha = 0.28; g.lineWidth = 5; g.setLineDash([14, 10]); g.beginPath(); g.moveTo(-w / 2 + 40, -h / 2 + 30); g.lineTo(w / 2 - 40, -h / 2 + 30); g.stroke();
  g.restore();
}

// Draw the bag (centred on 0,0) into g in bag coordinates.
export function drawBagLocal(g, spec) {
  drawBagBody(g);
  g.save(); g.beginPath(); g.roundRect(-BAG.w / 2 + 8, -BAG.h / 2 + 8, BAG.w - 16, BAG.h - 16, 40); g.clip();
  if (spec.scissors) { const s = spec.scissors; g.save(); g.translate(s.x, s.y); g.rotate(s.rot); drawScissors(g); g.restore(); }
  for (const it of spec.items) { g.save(); g.translate(it.x, it.y); g.rotate(it.rot); g.scale(it.s, it.s); OBJ[it.kind].draw(g); g.restore(); }
  g.restore();
}

// Offscreen cache: one canvas per bag (deterministic content, so caching keeps every frame a pure function of t).
const PAD = 70, CW = BAG.w + PAD * 2, CH = BAG.h + PAD * 2;
const cache = new Map();
function bagImage(spec) {
  let cv = cache.get(spec);
  if (!cv) {
    cv = document.createElement('canvas'); cv.width = CW; cv.height = CH;
    const g = cv.getContext('2d'); g.translate(CW / 2, CH / 2); drawBagLocal(g, spec); cache.set(spec, cv);
  }
  return cv;
}
// Draw a bag centred at (x, y) on the stage, scaled.
export function drawBag(g, spec, x = BAG.cx, y = BAG.cy, scale = 1, alpha = 1) {
  g.save(); g.globalAlpha *= alpha; g.drawImage(bagImage(spec), x - (CW / 2) * scale, y - (CH / 2) * scale, CW * scale, CH * scale); g.restore();
}
// Stage position of the scissors' middle for a bag drawn at (x, y, scale).
export function scissorsAt(spec, x = BAG.cx, y = BAG.cy, scale = 1) {
  if (!spec.scissors) return null;
  const s = spec.scissors, mx = Math.cos(s.rot) * 2, my = Math.sin(s.rot) * 2;   // middle of the scissors is ~x 2 in local coords
  return { x: x + (s.x + mx) * scale, y: y + (s.y + my) * scale };
}

// The two streams. Bag k (from 1) of x1 holds scissors iff k is in X1.scissors.
export const BAGS_X1 = Array.from({ length: X1.n }, (_, i) => makeBag('x1:' + (i + 1), X1.scissors.includes(i + 1)));
export const BAGS_X2 = Array.from({ length: X2.n }, (_, i) => makeBag('x2:' + (i + 1), X2.scissors.includes(i + 1)));

// ---------------------------------------------------------------- the stream
const p3out = (u) => 1 - Math.pow(1 - u, 3), p3in = (u) => u * u * u;
// Which bag is on screen at local time t of a hold starting at `start`, and its x offset. null = none.
export function streamAt(t, start, n) {
  const k = t - start; if (k < 0 || k >= n) return null;
  const i = Math.floor(k + 1e-6), u = k - i;
  let dx = 0;
  if (u < STREAM.inDur) dx = STREAM.dist * (1 - p3out(u / STREAM.inDur));
  else if (u >= STREAM.inDur + STREAM.stand) dx = -STREAM.dist * p3in((u - STREAM.inDur - STREAM.stand) / STREAM.outDur);
  return { i, dx };
}

export function drawBelt(g, { alpha = 1, shift = 0 } = {}) {
  const { x, y, w, h } = BELT;
  g.save(); g.globalAlpha *= alpha;
  g.fillStyle = '#0D1330'; g.beginPath(); g.roundRect(x, y, w, h, 21); g.fill();
  g.fillStyle = 'rgba(94,156,152,0.35)';
  for (let k = 0; k < 23; k++) { const cx = x + 30 + ((k * (w - 60) / 23 + shift) % (w - 60)); g.beginPath(); g.arc(cx, y + h / 2, 9, 0, Math.PI * 2); g.fill(); }
  g.restore();
}

// The whole X-ray screen for a hold: field card, belt, the current bag (clipped to the field), the counter.
export function drawStream(g, t, start, bags, { alpha = 1 } = {}) {
  const { x, y, w, h, r } = FIELD;
  g.save(); g.globalAlpha = alpha;
  g.fillStyle = '#141B38'; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill();
  drawBelt(g);
  const s = streamAt(t, start, bags.length);
  if (s) {
    g.save(); g.beginPath(); g.roundRect(x, y, w, h, r); g.clip();
    drawBag(g, bags[s.i], BAG.cx + s.dx, BAG.cy, 1);
    g.restore();
    g.fillStyle = C.cyan; g.font = '700 48px "JBMono", monospace'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText('BAG ' + (s.i + 1), 960, COUNTER_Y);
  }
  g.restore();
}
