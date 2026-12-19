// The shared object library of "Memory Test: You'll Remember 40 Pictures Seen Once".
// Every picture of the memory test (the 40 stream objects, the 14 foils, the state variants, the practice objects)
// is a flat vector drawing on a CanvasRenderingContext2D, light from the top-left: each part is a flat fill with a
// darker rim on its bottom-right side and a lighter rim on its top-left side (see part()). No outlines, no text.
//
//   drawObject(g, id, cx, cy, size, state = 'a')   fits inside a size x size box centred at (cx, cy)
//   drawCard(g, cx, cy, w, h, { alpha = 1 })        the paper card (#F4F1EA, radius 28) with its soft contact shadow
//   STREAM, PAIRS, PRACTICE, CATEGORIES             the test's data
//
// Drawings are pure (no randomness, no time): the same call always draws the same picture.
// Each drawing works in a 100 x 100 unit box centred at 0 (x and y from -50 to 50, y down).

export const STREAM = ['mug', 'car', 'owl', 'guitar', 'sock', 'umbrella', 'lamp', 'banana', 'teapot', 'skateboard',
  'frog', 'drum', 'boot', 'kite', 'chair', 'pineapple', 'pan', 'wheelbarrow', 'cat', 'trumpet',
  'glove', 'tent', 'clock', 'pizza', 'whisk', 'scooter', 'fish', 'maracas', 'cap', 'wateringcan',
  'book', 'carrot', 'toaster', 'cart', 'snail', 'xylophone', 'tie', 'shovel', 'candle', 'cherries'];

const pr = (l, ls, r, rs, old, kind = 'novel') => ({ left: [l, ls], right: [r, rs], old, kind });
export const PAIRS = [
  pr('teapot', 'a', 'anchor', 'a', 'L'),
  pr('rocket', 'a', 'car', 'a', 'R'),
  pr('book', 'a', 'book', 'b', 'L', 'state'),
  pr('cactus', 'a', 'owl', 'a', 'R'),
  pr('guitar', 'a', 'crown', 'a', 'L'),
  pr('umbrella', 'b', 'umbrella', 'a', 'R', 'state'),
  pr('sock', 'a', 'lightbulb', 'a', 'L'),
  pr('trophy', 'a', 'skateboard', 'a', 'R'),
  pr('candle', 'a', 'candle', 'b', 'L', 'state'),
  pr('mushroom', 'a', 'lamp', 'a', 'R'),
  pr('pineapple', 'a', 'sailboat', 'a', 'L'),
  pr('mug', 'b', 'mug', 'a', 'R', 'state'),
  pr('robot', 'a', 'cat', 'a', 'R'),
  pr('boot', 'a', 'balloon', 'a', 'L'),
  pr('banana', 'a', 'banana', 'b', 'L', 'state'),
  pr('hourglass', 'a', 'trumpet', 'a', 'R'),
  pr('tent', 'a', 'snowman', 'a', 'L'),
  pr('toaster', 'b', 'toaster', 'a', 'R', 'state'),
  pr('envelope', 'a', 'wateringcan', 'a', 'R'),
  pr('chair', 'a', 'camera', 'a', 'L'),
];

export const PRACTICE = { stream: ['paperplane', 'apple', 'pencil'], pair: { left: ['pear', 'a'], right: ['apple', 'a'], old: 'R' } };

export const CATEGORIES = {
  kitchen: ['mug', 'teapot', 'pan', 'whisk', 'toaster'],
  wheels: ['car', 'skateboard', 'wheelbarrow', 'scooter', 'cart'],
  animals: ['cat', 'fish', 'owl', 'snail', 'frog'],
  food: ['banana', 'pineapple', 'pizza', 'carrot', 'cherries'],
  music: ['guitar', 'drum', 'trumpet', 'maracas', 'xylophone'],
  wear: ['cap', 'sock', 'boot', 'glove', 'tie'],
  outdoors: ['umbrella', 'wateringcan', 'tent', 'kite', 'shovel'],
  house: ['lamp', 'chair', 'clock', 'book', 'candle'],
};

export const FOILS = ['anchor', 'rocket', 'cactus', 'lightbulb', 'sailboat', 'robot', 'mushroom', 'crown', 'trophy',
  'balloon', 'hourglass', 'snowman', 'envelope', 'camera'];
export const STATES = { mug: ['a', 'b'], toaster: ['a', 'b'], banana: ['a', 'b'], umbrella: ['a', 'b'], book: ['a', 'b'], candle: ['a', 'b'] };

// ------------------------------------------------------------------ color + shape helpers
const TAU = Math.PI * 2;
const rgb = (h) => h[0] === '#' ? [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)) : h.match(/[\d.]+/g).slice(0, 3).map(Number);
// k < 0: darker (towards a deep blue-black), k > 0: lighter (towards white)
export function tone(hex, k) {
  const c = rgb(hex); const t = k < 0 ? [14, 12, 30] : [255, 252, 244]; const a = Math.abs(k);
  return `rgb(${c.map((v, i) => Math.round(v + (t[i] - v) * a)).join(',')})`;
}

const D = {};   // id -> (g, state) => void, drawing in the 100-unit box

function placeholder(g, id) {
  let h = 0; for (const ch of id) h = (h * 31 + ch.charCodeAt(0)) % 360;
  g.fillStyle = `hsl(${h},55%,48%)`; g.beginPath(); g.arc(0, 0, 34, 0, TAU); g.fill();
}

export function drawObject(g, id, cx, cy, size, state = 'a') {
  g.save(); g.translate(cx, cy); const s = size / 100; g.scale(s, s);
  BASE = g.getTransform();
  const f = D[id]; if (f) f(g, state === 'b' ? 'b' : 'a'); else placeholder(g, id);
  BASE = null;
  g.restore();
}
export const hasObject = (id) => !!D[id];

function rrPath(g, x, y, w, h, r) { g.beginPath(); g.roundRect(x, y, w, h, r); }
// The paper card: soft contact shadow, a hard 6 px drop, the paper, a light rim on the top-left edge.
export function drawCard(g, cx, cy, w, h, { alpha = 1 } = {}) {
  if (alpha <= 0) return;
  g.save(); g.globalAlpha = alpha;
  const x = cx - w / 2, y = cy - h / 2, r = 28;
  // soft shadow: a few widening layers, lower and fainter
  for (let i = 0; i < 5; i++) {
    const e = 6 + i * 9; g.fillStyle = `rgba(2,4,14,${0.085 - i * 0.012})`;
    rrPath(g, x - e * 0.6, y + 10 + e * 0.9, w + e * 1.2, h + e * 0.4, r + e); g.fill();
  }
  // contact shadow under the bottom edge
  const cs = g.createRadialGradient(cx, cy + h / 2 + 8, 0, cx, cy + h / 2 + 8, w * 0.55);
  cs.addColorStop(0, 'rgba(2,4,14,.42)'); cs.addColorStop(1, 'rgba(2,4,14,0)');
  g.save(); g.translate(cx, cy + h / 2 + 8); g.scale(1, 0.09); g.translate(-cx, -(cy + h / 2 + 8));
  g.fillStyle = cs; g.beginPath(); g.arc(cx, cy + h / 2 + 8, w * 0.55, 0, TAU); g.fill(); g.restore();
  g.fillStyle = 'rgba(2,4,14,.35)'; rrPath(g, x, y + 6, w, h, r); g.fill();
  g.fillStyle = '#F4F1EA'; rrPath(g, x, y, w, h, r); g.fill();
  // inner rims: light top-left, a faint warm shade bottom-right
  g.save(); rrPath(g, x, y, w, h, r); g.clip();
  g.fillStyle = 'rgba(255,255,255,.75)'; g.beginPath(); g.rect(x - 10, y - 10, w + 20, h + 20); g.roundRect(x + 3, y + 3, w + 10, h + 10, r); g.fill('evenodd');
  g.fillStyle = 'rgba(120,100,70,.10)'; g.beginPath(); g.rect(x - 10, y - 10, w + 20, h + 20); g.roundRect(x - 10, y - 10, w + 7, h + 7, r); g.fill('evenodd');
  g.restore();
  g.restore();
}

// ------------------------------------------------------------------ drawings (added below)
let BASE = null;   // the object's unit frame: rims are offset in this frame, so the light stays top-left under rotations
function shifted(g, dx, dy, f) {
  const cur = g.getTransform(); const B = BASE || cur;
  g.setTransform(B.translate(dx, dy).multiply(B.inverse()).multiply(cur)); f(g); g.setTransform(cur);
}
// One flat part: base colour, a darker rim on the bottom-right edge, a lighter rim on the top-left edge.
// f adds sub-paths (no beginPath). inner(g) draws details clipped to the part's base area (inside both rims).
function part(g, f, col, o = {}, inner) {
  const d = o.d ?? 3.2, l = o.l ?? 1.7;
  g.save();
  g.beginPath(); f(g); g.clip();
  g.fillStyle = tone(col, o.lk ?? 0.32); g.fillRect(-600, -600, 1200, 1200);
  g.beginPath(); shifted(g, l, l, f); g.clip();
  g.fillStyle = tone(col, o.dk ?? -0.3); g.fillRect(-600, -600, 1200, 1200);
  g.beginPath(); shifted(g, -d, -d, f); g.fillStyle = col; g.fill();
  if (inner) { g.clip(); inner(g); }
  g.restore();
}
function flat(g, f, col) { g.beginPath(); f(g); g.fillStyle = col; g.fill(); }
const Ci = (x, y, r) => (g) => { g.moveTo(x + r, y); g.arc(x, y, r, 0, TAU); };
const El = (x, y, rx, ry, rot = 0) => (g) => { g.moveTo(x + rx * Math.cos(rot), y + rx * Math.sin(rot)); g.ellipse(x, y, rx, ry, rot, 0, TAU); };
const Rr = (x, y, w, h, r = 0) => (g) => { g.roundRect(x, y, w, h, r); };
const Pg = (p, r = 0) => (g) => {
  const n = p.length / 2; const X = (i) => p[(i % n) * 2], Y = (i) => p[(i % n) * 2 + 1];
  if (!r) { g.moveTo(X(0), Y(0)); for (let i = 1; i < n; i++) g.lineTo(X(i), Y(i)); g.closePath(); return; }
  g.moveTo((X(n - 1) + X(0)) / 2, (Y(n - 1) + Y(0)) / 2);
  for (let i = 0; i < n; i++) g.arcTo(X(i), Y(i), X(i + 1), Y(i + 1), r);
  g.closePath();
};
const Band = (x, y, R, r, a0, a1) => (g) => { g.moveTo(x + R * Math.cos(a0), y + R * Math.sin(a0)); g.arc(x, y, R, a0, a1); g.arc(x, y, r, a1, a0, true); g.closePath(); };
const U = (...fs) => (g) => fs.forEach((f) => f(g));
function line(g, pts, w, col, cap = 'round') {
  g.beginPath(); g.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2) g.lineTo(pts[i], pts[i + 1]);
  g.lineWidth = w; g.lineCap = cap; g.lineJoin = 'round'; g.strokeStyle = col; g.stroke();
}
function strokeP(g, f, w, col) { g.beginPath(); f(g); g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = col; g.stroke(); }
const ground = (g, x, y, rx, ry = rx * 0.14) => flat(g, El(x, y, rx, ry), 'rgba(80,60,40,.16)');
const gloss = (g, x, y, rx, ry, rot = 0, a = 0.38) => flat(g, El(x, y, rx, ry, rot), `rgba(255,255,255,${a})`);
// a straight rod from (x1,y1) to (x2,y2), w thick, round ends
function bar(g, x1, y1, x2, y2, w, col, o) {
  const a = Math.atan2(y2 - y1, x2 - x1), L = Math.hypot(x2 - x1, y2 - y1);
  g.save(); g.translate(x1, y1); g.rotate(a);
  part(g, Rr(-w / 2, -w / 2, L + w, w, w / 2), col, o || { d: Math.min(3.2, w * 0.32), l: Math.min(1.7, w * 0.18) });
  g.restore();
}
const thin = { d: 1.6, l: 0.9 };

// ================================================================== the 40 (kitchen)
D.mug = (g, s) => {
  g.translate(-6, 4);
  const blue = '#3A6EB5';
  ground(g, -2, 40, 34, 4.5);
  part(g, Band(23, 8, 16, 8.5, -1.75, 1.75), blue);
  const body = (g) => { g.moveTo(24, -22); g.ellipse(-2, -22, 26, 7, 0, 0, Math.PI, true); g.lineTo(-25, 33); g.quadraticCurveTo(-24, 40, -17, 40); g.lineTo(13, 40); g.quadraticCurveTo(20, 40, 21, 33); g.closePath(); };
  part(g, body, blue, { d: 4.5, l: 2.2 });
  flat(g, Rr(-20, -12, 4.5, 42, 2.2), 'rgba(255,255,255,.22)');
  if (s === 'a') {
    part(g, El(-2, -22, 22.5, 5.6), tone(blue, 0.25), thin);
    part(g, El(-2, -21.2, 20.5, 4.6), '#5A3820', { d: 1.6, l: 1.1, lk: 0.25 });
    flat(g, El(-8, -22.4, 7, 1.4), 'rgba(255,240,220,.35)');
    const wisp = (x, h) => (g) => { g.moveTo(x, -31); g.bezierCurveTo(x - 6, -36, x + 6, -40, x, -45 - h); };
    strokeP(g, wisp(-9, 0), 3.4, 'rgba(140,132,124,.5)'); strokeP(g, wisp(2, 4), 3.4, 'rgba(140,132,124,.42)'); strokeP(g, wisp(12, -2), 3, 'rgba(140,132,124,.35)');
  } else {
    g.save(); g.beginPath(); El(-2, -22, 22.5, 5.6)(g); g.clip();
    g.fillStyle = tone(blue, 0.42); g.fillRect(-30, -30, 60, 20);
    g.beginPath(); El(-2, -19.2, 22.5, 5.6)(g); g.fillStyle = tone(blue, -0.42); g.fill();
    g.restore();
  }
};

D.teapot = (g) => {
  g.translate(2, 4);
  const c = '#D46A73';
  ground(g, 0, 39, 32, 4.5);
  part(g, Band(27, 8, 16, 9, -1.45, 1.45), c);
  part(g, (g) => { g.moveTo(-20, 0); g.quadraticCurveTo(-34, 0, -42, -20); g.lineTo(-47, -22); g.quadraticCurveTo(-46, -16, -44, -14); g.quadraticCurveTo(-36, 10, -20, 22); g.closePath(); }, c, { d: 2.4, l: 1.3 });
  part(g, Rr(-18, 32, 36, 6, 2.5), tone(c, -0.2), thin);
  part(g, El(0, 12, 31, 24), c, { d: 4.5, l: 2.2 }, (g) => {
    flat(g, Rr(-40, 8, 80, 5), '#F1E2C8');
    for (const x of [-18, 0, 18]) flat(g, Ci(x, 22, 3), '#F1E2C8');
  });
  part(g, (g) => { g.moveTo(-17, -10); g.ellipse(0, -10, 17, 11, 0, Math.PI, 0); g.ellipse(0, -10, 17, 4.5, 0, 0, Math.PI); g.closePath(); }, tone(c, -0.08), { d: 2.4, l: 1.4 });
  part(g, El(0, -22, 5, 4.2), '#F1E2C8', thin);
  gloss(g, -16, 2, 5, 9, 0.5, 0.25);
};

D.pan = (g) => {
  g.translate(-6, 4); g.rotate(-0.08);
  const k = '#3A3D45';
  ground(g, -8, 26, 36, 5);
  part(g, Pg([22, -2, 47, -11, 50, -5, 26, 7], 2.5), '#2C2F36', thin);
  part(g, Pg([34, -6.5, 50, -12.5, 54, -4, 38, 2.5], 3), '#8A5A2E', thin);
  flat(g, Ci(51.5, -8.5, 1.4), '#4A2E18');
  part(g, El(-8, 9, 36, 25), tone(k, -0.25), { d: 2, l: 1 });
  part(g, El(-8, 5, 36, 25), k, { d: 2.4, l: 1.6, lk: 0.4 });
  part(g, El(-8, 4, 30, 19.5), '#54585F', { dk: 0.12, lk: -0.3, d: 2.2, l: 2.2 });
  strokeP(g, (g) => g.ellipse(-8, 4, 22, 13, 0, 3.6, 4.5), 2.4, 'rgba(255,255,255,.2)');
};

D.whisk = (g) => {
  g.rotate(0.55); g.translate(0, 2);
  part(g, Rr(-6, 6, 12, 40, 6), '#C94C3C');
  flat(g, Ci(0, 40, 2.2), tone('#C94C3C', -0.45));
  part(g, Rr(-7, 0, 14, 9, 2.5), '#AEB6C2', thin);
  const loop = (w) => (g) => { g.moveTo(-2, 2); g.bezierCurveTo(-w * 1.15, -18, -w * 0.95, -50, 0, -50); g.bezierCurveTo(w * 0.95, -50, w * 1.15, -18, 2, 2); };
  for (const w of [26, 18, 9.5]) { strokeP(g, loop(w), 2.8, '#6F7988'); }
  line(g, [0, 2, 0, -50], 2.6, '#6F7988');
  for (const w of [26, 18, 9.5]) { g.save(); g.translate(-0.7, -0.7); strokeP(g, loop(w), 1, 'rgba(255,255,255,.5)'); g.restore(); }
};

D.toaster = (g, s) => {
  g.translate(0, 8);
  const c = '#4F9BC4';
  ground(g, 0, 37, 42, 5);
  if (s === 'a') {
    for (const x of [-16, 16]) {
      part(g, (g) => { g.moveTo(x - 10, -10); g.lineTo(x - 10, -36); g.quadraticCurveTo(x - 13, -46, x - 4, -47); g.quadraticCurveTo(x, -44, x + 4, -47); g.quadraticCurveTo(x + 13, -46, x + 10, -36); g.lineTo(x + 10, -10); g.closePath(); }, '#B8732E', { d: 2, l: 1.2 },
        (g) => { flat(g, Rr(x - 8, -41, 16, 34, 5), '#E8BF7E'); });
    }
  }
  part(g, Rr(-40, -16, 80, 50, 14), c, { d: 4.5, l: 2.2 });
  part(g, Rr(-36, -18, 72, 10, 5), tone(c, 0.22), thin);
  for (const x of [-16, 16]) flat(g, Rr(x - 11, -15.5, 22, 4.6, 2.3), '#1F2A36');
  flat(g, Rr(-40, 6, 80, 5), 'rgba(255,255,255,.28)');
  part(g, Rr(40, -2, 7, 5, 2), '#2C333D', thin);
  part(g, Ci(-26, 20, 4.5), '#2C333D', thin);
  part(g, Rr(-34, 33, 10, 4, 2), '#2C333D', thin); part(g, Rr(24, 33, 10, 4, 2), '#2C333D', thin);
  gloss(g, -30, -2, 3, 8, 0, 0.3);
};

// ------------------------------------------------------------------ wheels
function wheel(g, x, y, r, hub = '#B8BDC6', tyre = '#2A2A33') {
  part(g, Ci(x, y, r), tyre, { d: Math.min(3, r * 0.25), l: Math.min(1.6, r * 0.14), lk: 0.25 });
  part(g, Ci(x, y, r * 0.48), hub, thin);
  flat(g, Ci(x, y, r * 0.16), tone(hub, -0.5));
}
D.car = (g) => {
  g.translate(0, 2);
  const red = '#D2402F';
  ground(g, 0, 30, 48, 4.5);
  part(g, Pg([-25, -6, -14, -30, 14, -30, 29, -6], 6), red);
  part(g, Rr(-47, -8, 94, 28, 9), red, { d: 4, l: 2 }, (g) => {
    for (const x of [-27, 27]) flat(g, Ci(x, 21, 14.5), '#2A1C20');
    line(g, [1, -6, 1, 15], 1.2, tone(red, -0.35));
    flat(g, Rr(-10, 0, 7, 2.2, 1), tone(red, -0.4)); flat(g, Rr(8, 0, 7, 2.2, 1), tone(red, -0.4));
  });
  part(g, Pg([-20, -9, -11, -26, -1.5, -26, -1.5, -9], 2.5), '#A8D8EA', thin);
  part(g, Pg([3.5, -9, 3.5, -26, 12, -26, 23, -9], 2.5), '#A8D8EA', thin);
  part(g, El(-44, 1, 3, 4), '#FFD23F', thin);
  part(g, Rr(42, -3, 5, 6, 2), '#8C1C14', thin);
  part(g, Rr(-49, 11, 12, 5, 2.5), '#9AA2AE', thin); part(g, Rr(38, 11, 11, 5, 2.5), '#9AA2AE', thin);
  wheel(g, -27, 21, 11); wheel(g, 27, 21, 11);
};

D.skateboard = (g) => {
  g.scale(0.94, 0.94); g.rotate(-0.22); g.translate(0, -4);
  ground(g, 0, 26, 44, 4);
  const deck = (g) => { g.moveTo(-38, -4); g.lineTo(38, -4); g.quadraticCurveTo(44, -4, 47, -12); g.quadraticCurveTo(49, -16, 52, -12); g.quadraticCurveTo(49, 4, 38, 4); g.lineTo(-38, 4); g.quadraticCurveTo(-49, 4, -52, -12); g.quadraticCurveTo(-49, -16, -47, -12); g.quadraticCurveTo(-44, -4, -38, -4); g.closePath(); };
  for (const x of [-27, 27]) {
    part(g, Pg([x - 7, 3, x + 7, 3, x + 4, 11, x - 4, 11], 1.5), '#9AA2AE', thin);
    part(g, Ci(x + 4, 15, 6.5), tone('#F2C14E', -0.25), thin);
    part(g, Ci(x - 2, 16, 7.5), '#F2C14E', { d: 2, l: 1.2 });
    flat(g, Ci(x - 2, 16, 2.2), '#C9952A');
  }
  part(g, deck, '#E2742F', { d: 2.6, l: 1.4 }, (g) => {
    g.save(); g.beginPath(); shifted(g, 0, 3.3, deck); g.rect(-60, -40, 120, 80); g.clip('evenodd'); g.fillStyle = '#2B2B33'; g.fillRect(-60, -40, 120, 80); g.restore();
    flat(g, Rr(-30, 0, 60, 2), 'rgba(255,255,255,.22)');
  });
};

D.wheelbarrow = (g) => {
  g.translate(-2, 0);
  const gr = '#3F8F4F';
  ground(g, 4, 37, 44, 4.5);
  bar(g, -32, 24, 48, -8, 4, '#6B4A2F');
  bar(g, 18, 6, 20, 34, 4, '#4A3426');
  part(g, Rr(14, 32, 10, 4, 2), '#4A3426', thin);
  part(g, Pg([-32, -16, 34, -16, 22, 12, -20, 12], 4), gr, { d: 4, l: 2 });
  part(g, Rr(-34, -19, 70, 6, 3), tone(gr, 0.18), thin);
  part(g, Rr(42, -11, 11, 6, 3), '#2B2B33', thin);
  bar(g, -32, 24, -20, 8, 4, '#4A3426');
  wheel(g, -32, 25, 12);
};

D.scooter = (g) => {
  g.translate(2, 2);
  const tl = '#2BA3A0';
  ground(g, 0, 42, 46, 4);
  part(g, Band(32, 32, 13, 10, Math.PI * 1.05, Math.PI * 1.95), tl, thin);
  part(g, Rr(-30, 24, 64, 7, 3.5), '#2E3440', { d: 2, l: 1.2 }, (g) => flat(g, Rr(-30, 24, 64, 2.4), tone(tl, 0.1)));
  bar(g, -30, 27, -35, 33, 4, '#2E3440');
  bar(g, -35, 33, -25, -36, 5.5, tl);
  bar(g, -38, -38, -14, -38, 5, '#2E3440');
  part(g, Rr(-41, -41, 8, 6, 3), '#1D2026', thin); part(g, Rr(-18, -41, 8, 6, 3), '#1D2026', thin);
  wheel(g, -35, 34, 9); wheel(g, 32, 34, 9);
};

D.cart = (g) => {
  g.translate(0, -2);
  const w = '#6F7988';
  ground(g, 0, 46, 40, 4);
  const basket = Pg([-40, -28, 32, -28, 24, 14, -30, 14]);
  g.save(); g.beginPath(); basket(g); g.clip();
  g.fillStyle = 'rgba(111,121,136,.16)'; g.fillRect(-50, -40, 100, 60);
  for (let x = -40; x <= 34; x += 8) line(g, [x, -30, x - 2, 16], 1.6, w);
  for (let y = -20; y <= 14; y += 8) line(g, [-44, y, 40, y], 1.6, w);
  g.restore();
  g.save(); g.beginPath(); basket(g); g.lineWidth = 3.4; g.lineJoin = 'round'; g.strokeStyle = '#5A6372'; g.stroke(); g.restore();
  line(g, [32, -28, 44, -36], 3.4, '#5A6372');
  bar(g, 40, -36, 48, -40, 5, '#D2402F');
  line(g, [-28, 14, -26, 38, 26, 38, 22, 14], 3.2, '#5A6372');
  line(g, [-27, 26, 24, 26], 2.6, '#5A6372');
  for (const x of [-26, 26]) { part(g, Ci(x, 42, 5.2), '#2A2A33', thin); flat(g, Ci(x, 42, 1.8), '#B8BDC6'); }
};

// ------------------------------------------------------------------ animals
D.cat = (g) => {
  g.translate(-4, 2);
  const o = '#E58A3A', od = tone(o, -0.25);
  ground(g, 4, 46, 34, 4.5);
  strokeP(g, (g) => { g.moveTo(14, 42); g.quadraticCurveTo(44, 44, 40, 18); g.quadraticCurveTo(38, 8, 44, 2); }, 7.5, od);
  part(g, El(0, 22, 24, 25), o, { d: 4, l: 2 }, (g) => {
    for (const y of [10, 18, 26]) { flat(g, El(-24, y, 8, 2.2, 0.25), od); flat(g, El(24, y, 8, 2.2, -0.25), od); }
  });
  part(g, El(0, 12, 9, 13), '#F6DDBA', thin);
  for (const x of [-9, 9]) part(g, El(x, 44, 7, 4.5), '#F6DDBA', thin);
  part(g, Pg([-18, -26, -13, -48, -2, -33], 3), o, thin);
  part(g, Pg([18, -26, 13, -48, 2, -33], 3), o, thin);
  flat(g, Pg([-14, -29, -12.5, -42, -6, -33]), '#F2A3A0'); flat(g, Pg([14, -29, 12.5, -42, 6, -33]), '#F2A3A0');
  part(g, El(0, -17, 20, 18), o, { d: 3.5, l: 1.8 }, (g) => {
    for (const x of [-5, 0, 5]) flat(g, El(x, -33, 1.6, 5), od);
  });
  for (const x of [-7.5, 7.5]) { flat(g, El(x, -19, 4.2, 5), '#8BC34A'); flat(g, El(x, -19, 1.3, 4), '#1B1B22'); flat(g, Ci(x - 1.4, -21, 1), '#fff'); }
  flat(g, Pg([-3, -11, 3, -11, 0, -8]), '#E46C7A');
  line(g, [0, -8, -3, -5], 1, '#7A3B1E'); line(g, [0, -8, 3, -5], 1, '#7A3B1E');
  for (const s of [-1, 1]) { line(g, [s * 8, -9, s * 24, -11], 0.8, 'rgba(90,50,20,.55)'); line(g, [s * 8, -7, s * 24, -5], 0.8, 'rgba(90,50,20,.55)'); }
};

D.fish = (g) => {
  g.translate(-2, 2);
  const b = '#2F86C8', f = '#F2B630';
  part(g, Pg([22, 0, 46, -20, 41, 0, 46, 20], 3), f, { d: 2.4, l: 1.4 });
  part(g, (g) => { g.moveTo(-16, -16); g.quadraticCurveTo(-2, -36, 18, -12); g.closePath(); }, f, thin);
  part(g, (g) => { g.moveTo(-6, 16); g.quadraticCurveTo(2, 30, 12, 14); g.closePath(); }, f, thin);
  part(g, El(-4, 0, 32, 20), b, { d: 4, l: 2 }, (g) => {
    for (let x = -4; x <= 18; x += 8) for (let y = -12; y <= 12; y += 8) strokeP(g, (g) => g.arc(x + (y % 16 ? 4 : 0), y, 4.5, -1.2, 1.2), 1.3, 'rgba(255,255,255,.3)');
    flat(g, El(0, 14, 30, 7), tone(b, 0.45));
  });
  strokeP(g, (g) => g.arc(-30, 0, 14, -0.9, 0.9), 2.2, tone(b, -0.4));
  flat(g, Ci(-24, -5, 5.2), '#F6F0DE'); flat(g, Ci(-25, -5, 3.1), '#1B1B22'); flat(g, Ci(-26.2, -6.3, 1.1), '#fff');
  line(g, [-36, 5, -32, 6], 1.6, tone(b, -0.45));
};

D.owl = (g) => {
  const br = '#8A5A2E';
  part(g, Rr(-42, 38, 84, 7, 3.5), '#5E3F26', thin);
  part(g, Pg([-24, -24, -27, -46, -10, -32], 3), br, thin);
  part(g, Pg([24, -24, 27, -46, 10, -32], 3), br, thin);
  part(g, El(0, 4, 29, 36), br, { d: 4, l: 2 }, (g) => {
    flat(g, El(0, 16, 19, 20), '#D9B079');
    for (let y = 6; y <= 28; y += 7) for (let x = -10; x <= 10; x += 10) { const xx = x + (y % 14 ? 5 : 0); if (Math.abs(xx) < 14) line(g, [xx - 2.5, y, xx, y + 2, xx + 2.5, y], 1.2, '#9C6B3B'); }
  });
  part(g, El(-26, 10, 9, 22, 0.15), tone(br, -0.12), { d: 2.4, l: 1.2 });
  part(g, El(26, 10, 9, 22, -0.15), tone(br, -0.12), { d: 2.4, l: 1.2 });
  flat(g, El(0, -14, 26, 15), '#B88752');
  for (const x of [-12, 12]) { part(g, Ci(x, -15, 11), '#F3E6C4', thin); flat(g, Ci(x, -15, 6.5), '#F2A33A'); flat(g, Ci(x, -15, 4), '#1B1B22'); flat(g, Ci(x - 1.6, -16.8, 1.4), '#fff'); }
  part(g, Pg([-4, -6, 4, -6, 0, 4], 1), '#E58A2A', thin);
  for (const x of [-9, 9]) for (const dx of [-3, 0, 3]) flat(g, El(x + dx, 39.5, 1.6, 3.2), '#E58A2A');
};

D.snail = (g) => {
  g.translate(2, 4);
  const sh = '#C07A3A', bd = '#A3AE74';
  ground(g, 0, 28, 46, 4);
  strokeP(g, (g) => { g.moveTo(-36, -2); g.quadraticCurveTo(-42, -12, -44, -22); }, 2, tone(bd, -0.2));
  strokeP(g, (g) => { g.moveTo(-32, -2); g.quadraticCurveTo(-30, -14, -30, -24); }, 2, tone(bd, -0.2));
  part(g, (g) => { g.moveTo(38, 26); g.lineTo(-30, 26); g.quadraticCurveTo(-44, 26, -44, 12); g.quadraticCurveTo(-44, -4, -34, -4); g.quadraticCurveTo(-26, -4, -24, 10); g.lineTo(-8, 16); g.lineTo(36, 19); g.quadraticCurveTo(46, 22, 38, 26); g.closePath(); }, bd, { d: 2.8, l: 1.5 });
  flat(g, Ci(-44, -23, 2.6), '#3A3A2A'); flat(g, Ci(-30, -25, 2.6), '#3A3A2A');
  part(g, Ci(8, -4, 24), sh, { d: 4, l: 2 }, (g) => {
    g.beginPath(); let first = true;
    for (let a = 0; a <= TAU * 2.6; a += 0.12) { const r = 2.5 + a * 2.6; const x = 9 + Math.cos(a + 1) * r, y = -3 + Math.sin(a + 1) * r; if (first) { g.moveTo(x, y); first = false; } else g.lineTo(x, y); }
    g.lineWidth = 3.2; g.strokeStyle = tone(sh, -0.38); g.lineCap = 'round'; g.stroke();
  });
  flat(g, Ci(-38, 8, 1.4), '#3A3A2A');
};

D.frog = (g) => {
  g.translate(0, 2);
  const gr = '#4FA34A';
  ground(g, 0, 42, 40, 4.5);
  part(g, El(-32, 28, 13, 10, -0.3), tone(gr, -0.1), { d: 2.6, l: 1.4 });
  part(g, El(32, 28, 13, 10, 0.3), tone(gr, -0.1), { d: 2.6, l: 1.4 });
  for (const x of [-17, 17]) part(g, Ci(x, -14, 11.5), gr, { d: 2.8, l: 1.6 });
  part(g, El(0, 12, 36, 25), gr, { d: 4, l: 2 }, (g) => flat(g, El(0, 26, 22, 14), '#C8DE8A'));
  for (const x of [-17, 17]) { flat(g, Ci(x, -15, 7.6), '#F6F0D8'); flat(g, El(x, -15, 4.6, 3.2), '#1B1B22'); flat(g, Ci(x - 1.8, -16.5, 1.2), '#fff'); }
  strokeP(g, (g) => { g.moveTo(-22, 4); g.quadraticCurveTo(0, 14, 22, 4); }, 1.8, tone(gr, -0.5));
  flat(g, Ci(-4, -3, 1.2), tone(gr, -0.5)); flat(g, Ci(4, -3, 1.2), tone(gr, -0.5));
  for (const x of [-20, 20]) { part(g, El(x, 37, 9, 4.5), gr, thin); for (const dx of [-5, 0, 5]) flat(g, Ci(x + dx, 40, 2), tone(gr, 0.15)); }
};

// ------------------------------------------------------------------ food
const BAN_OUT = (g) => { g.moveTo(-4, -42); g.quadraticCurveTo(46, -6, -4, 44); g.quadraticCurveTo(14, -2, -4, -42); g.closePath(); };
D.banana = (g, s) => {
  g.translate(-6, 0);
  const y = '#F4C430';
  if (s === 'a') {
    part(g, BAN_OUT, y, { d: 3.5, l: 1.8 }, (g) => strokeP(g, (g) => { g.moveTo(2, -34); g.quadraticCurveTo(28, -4, 2, 36); }, 1.4, tone(y, -0.15)));
    part(g, Rr(-7, -50, 6, 10, 2), '#6B4A26', thin);
    flat(g, El(-3, 43, 3, 2.4, 0.6), '#4A3420');
  } else {
    const flesh = (g) => { g.moveTo(-2, -38); g.quadraticCurveTo(40, -6, 5, 10); g.lineTo(5, 2); g.quadraticCurveTo(14, -4, -2, -38); g.closePath(); };
    part(g, (g) => { g.moveTo(-1, -40); g.quadraticCurveTo(36, -12, 18, 8); g.lineTo(3, 8); g.quadraticCurveTo(13, -6, -1, -40); g.closePath(); }, '#F3E4BC', { d: 2.8, l: 1.5 });
    g.save(); g.beginPath(); g.rect(-60, 0, 120, 60); g.clip();
    part(g, BAN_OUT, y, { d: 3.5, l: 1.8 }, (g) => strokeP(g, (g) => { g.moveTo(2, -34); g.quadraticCurveTo(28, -4, 2, 36); }, 1.4, tone(y, -0.15)));
    g.restore();
    flat(g, El(-3, 43, 3, 2.4, 0.6), '#4A3420');
    part(g, (g) => { g.moveTo(4, 0); g.quadraticCurveTo(-8, 6, -18, 26); g.quadraticCurveTo(-20, 30, -16, 30); g.quadraticCurveTo(-6, 14, 10, 4); g.closePath(); }, y, { d: 2, l: 1.1 });
    part(g, (g) => { g.moveTo(14, 0); g.quadraticCurveTo(32, 4, 40, 26); g.quadraticCurveTo(41, 30, 37, 29); g.quadraticCurveTo(28, 12, 16, 6); g.closePath(); }, y, { d: 2, l: 1.1 });
    part(g, (g) => { g.moveTo(6, 2); g.quadraticCurveTo(10, 14, 6, 30); g.quadraticCurveTo(10, 32, 12, 30); g.quadraticCurveTo(16, 14, 15, 2); g.closePath(); }, tone(y, -0.06), { d: 1.8, l: 1 });
    flat(g, El(-17, 29.5, 2.6, 1.6, -0.6), '#6B4A26'); flat(g, El(38.5, 29, 2.6, 1.6, 0.6), '#6B4A26');
  }
};

D.pineapple = (g) => {
  g.translate(0, 4);
  const b = '#E3A330';
  const leaf = (a, len, col) => part(g, El(Math.sin(a) * len / 2, -14 - Math.cos(a) * len / 2, len / 2, 4.6, a - Math.PI / 2), col, { d: 1.6, l: 0.9 });
  leaf(-0.95, 22, '#3E8E3A'); leaf(0.95, 22, '#3E8E3A'); leaf(-0.55, 30, '#5DAE4A'); leaf(0.55, 30, '#5DAE4A'); leaf(-0.2, 36, '#3E8E3A'); leaf(0.2, 36, '#2F7A2F'); leaf(0, 30, '#5DAE4A');
  part(g, El(0, 16, 23, 29), b, { d: 4, l: 2 }, (g) => {
    for (let k = -60; k <= 60; k += 9) { line(g, [k - 30, -20, k + 30, 50], 1.5, tone(b, -0.3)); line(g, [k + 30, -20, k - 30, 50], 1.5, tone(b, -0.3)); }
    for (let x = -24; x <= 24; x += 9) for (let y = -12; y <= 44; y += 9) flat(g, Ci(x + ((y + 12) / 9 % 2 ? 4.5 : 0), y, 1.2), '#8A5A1E');
  });
};

D.pizza = (g) => {
  g.translate(0, 0);
  const ch = '#F4C542';
  part(g, Pg([-36, -32, 36, -32, 0, 46], 4), ch, { d: 3.5, l: 1.8 }, (g) => {
    for (const [x, y, r] of [[-14, -16, 7], [12, -14, 7], [0, 6, 6.2], [2, 26, 4.2]]) { part(g, Ci(x, y, r), '#C0392B', { d: 1.8, l: 1 }); flat(g, Ci(x - r * 0.3, y - r * 0.3, r * 0.25), 'rgba(255,255,255,.25)'); }
    for (const [x, y, a] of [[-2, -20, 0.5], [-10, 4, -0.6], [14, 2, 0.3]]) flat(g, El(x, y, 3.2, 1.5, a), '#3E8E3A');
  });
  part(g, Rr(-41, -44, 82, 15, 7.5), '#C98A3E', { d: 3, l: 1.6 }, (g) => { for (const x of [-26, -6, 14, 32]) flat(g, El(x, -40, 6, 1.6), 'rgba(255,240,210,.3)'); });
};

D.carrot = (g) => {
  g.rotate(0.62); g.translate(0, 4);
  const o = '#EE7D2A';
  const fr = (a, len, col) => part(g, El(Math.sin(a) * len / 2, -20 - Math.cos(a) * len / 2, len / 2, 4.2, a - Math.PI / 2), col, { d: 1.5, l: 0.8 });
  fr(-0.45, 26, '#3E8E3A'); fr(0.45, 26, '#3E8E3A'); fr(-0.12, 32, '#5DAE4A'); fr(0.18, 30, '#2F7A2F');
  part(g, (g) => { g.moveTo(-13, -18); g.quadraticCurveTo(-11, 20, 0, 48); g.quadraticCurveTo(11, 20, 13, -18); g.quadraticCurveTo(0, -25, -13, -18); g.closePath(); }, o, { d: 3.4, l: 1.8 }, (g) => {
    for (const [y, x, w] of [[-6, -6, 6], [6, 3, 6], [18, -4, 5], [28, 2, 4]]) line(g, [x, y, x + w, y + 1], 1.4, tone(o, -0.3));
  });
};

D.cherries = (g) => {
  const red = '#C8102E';
  strokeP(g, (g) => { g.moveTo(-14, 12); g.quadraticCurveTo(-10, -20, 4, -38); }, 2.6, '#6B7A2A');
  strokeP(g, (g) => { g.moveTo(17, 8); g.quadraticCurveTo(14, -16, 4, -38); }, 2.6, '#6B7A2A');
  part(g, (g) => { g.moveTo(4, -38); g.quadraticCurveTo(18, -52, 38, -40); g.quadraticCurveTo(22, -28, 4, -38); g.closePath(); }, '#4C9A3E', { d: 2, l: 1 }, (g) => line(g, [6, -38, 34, -40], 1, tone('#4C9A3E', -0.35)));
  for (const [x, y] of [[17, 20], [-14, 25]]) {
    part(g, (g) => { g.moveTo(x, y - 12); g.bezierCurveTo(x + 8, y - 17, x + 17, y - 8, x + 15, y + 3); g.bezierCurveTo(x + 13, y + 15, x - 13, y + 15, x - 15, y + 3); g.bezierCurveTo(x - 17, y - 8, x - 8, y - 17, x, y - 12); g.closePath(); }, red, { d: 3.4, l: 1.6 });
    gloss(g, x - 7, y - 3, 3, 5, 0.4, 0.4);
  }
};

// ------------------------------------------------------------------ music
D.guitar = (g) => {
  g.rotate(0.62); g.translate(0, 0);
  const b = '#D98C35', nk = '#6B3E1F';
  part(g, Rr(-4, -46, 8, 44, 2), nk, thin, (g) => { for (let y = -40; y < -4; y += 7) flat(g, Rr(-4, y, 8, 0.8), '#C9C2B0'); });
  part(g, Pg([-6.5, -60, 6.5, -60, 5, -45, -5, -45], 2), '#4A2A14', thin);
  for (const y of [-57, -52, -47.5]) { flat(g, Ci(-8, y, 1.9), '#C9C2B0'); flat(g, Ci(8, y, 1.9), '#C9C2B0'); }
  part(g, U(Ci(0, 7, 16.5), Ci(0, 28, 21), Rr(-12, 10, 24, 14)), b, { d: 4, l: 2 }, (g) => {
    flat(g, El(8, 18, 6, 9, 0.3), tone(b, -0.2));
  });
  flat(g, Ci(0, 9, 6.5), '#3A2414');
  part(g, Rr(-9, 31, 18, 4.5, 2), '#4A2A14', thin);
  for (const x of [-2.4, -0.8, 0.8, 2.4]) line(g, [x, -58, x, 33], 0.45, 'rgba(240,232,214,.9)');
};

D.drum = (g) => {
  g.translate(0, 6);
  const r = '#C9372C';
  ground(g, 0, 37, 38, 4.5);
  bar(g, -28, -46, 12, -20, 3.6, '#D9B27A'); bar(g, 28, -46, -12, -20, 3.6, '#D9B27A');
  flat(g, Ci(-28, -46, 3), '#C99A5E'); flat(g, Ci(28, -46, 3), '#C99A5E');
  const shell = (g) => { g.moveTo(-34, -10); g.lineTo(-34, 26); g.ellipse(0, 26, 34, 9, 0, Math.PI, 0, true); g.lineTo(34, -10); g.ellipse(0, -10, 34, 9, 0, 0, Math.PI, true); g.closePath(); };
  part(g, shell, r, { d: 4.5, l: 2.2 }, (g) => {
    for (let i = 0; i < 6; i++) { const x0 = -30 + i * 12; line(g, [x0, 0, x0 + 6, 18, x0 + 12, 0], 1.7, '#F1E6CF'); }
    for (let i = 0; i < 7; i++) flat(g, Rr(-31 + i * 10.3, -2, 3, 4, 1.4), '#B8BDC6');
  });
  part(g, Band(0, 23, 0, 0, 0, 0), r);
  g.save(); g.beginPath(); shell(g); g.clip(); flat(g, (g) => { g.rect(-40, 20, 80, 20); }, '#9AA2AE'); flat(g, Rr(-40, 22, 80, 1.5), 'rgba(255,255,255,.35)'); g.restore();
  part(g, El(0, -10, 34, 9), '#9AA2AE', { d: 1.2, l: 0.8 });
  part(g, El(0, -10.5, 31, 7.2), '#EAE0C8', { d: 2.2, l: 1.4, dk: -0.18, lk: 0.4 });
};

D.trumpet = (g) => {
  g.translate(-2, 6);
  const br = '#E0A93A';
  strokeP(g, Rr(-30, -4, 46, 18, 9), 4.4, tone(br, -0.12));
  strokeP(g, Rr(-30.5, -4.5, 46, 18, 9), 1.2, 'rgba(255,255,255,.35)');
  part(g, Rr(-42, -9, 54, 5, 2.5), br, { d: 1.4, l: 0.9 });
  part(g, Pg([-50, -10.5, -44, -8, -44, -5, -50, -2.5], 1), tone(br, -0.15), thin);
  part(g, (g) => { g.moveTo(8, -9.5); g.quadraticCurveTo(34, -10, 44, -24); g.lineTo(44, 12); g.quadraticCurveTo(34, -1, 8, -3.5); g.closePath(); }, br, { d: 2.6, l: 1.4 });
  part(g, El(44, -6, 4.6, 18), tone(br, -0.22), { d: 1.4, l: 1, lk: 0.5 });
  flat(g, El(45, -6, 2.6, 14), tone(br, -0.5));
  for (const x of [-12, -3, 6]) {
    part(g, Rr(x - 3.2, -22, 6.4, 34, 2), br, { d: 1.6, l: 0.9 });
    part(g, Rr(x - 4.2, -25, 8.4, 4.4, 1.5), tone(br, -0.12), thin);
    part(g, Rr(x - 1.4, -31, 2.8, 6, 1), tone(br, -0.2), thin);
    part(g, El(x, -32, 4, 2), '#F1E6CF', thin);
  }
};

D.maracas = (g) => {
  g.translate(0, -2);
  const one = (x, rot, head, pat, patCol) => {
    g.save(); g.translate(x, 6); g.rotate(rot);
    part(g, Rr(-3.6, -4, 7.2, 34, 3.6), '#C98F55', { d: 1.8, l: 1 });
    part(g, El(0, 31, 5.5, 3.2), tone('#C98F55', -0.15), thin);
    part(g, El(0, -20, 15, 18), head, { d: 3.6, l: 1.8 }, pat);
    g.restore();
  };
  one(-13, -0.45, '#D9473A', (g) => { line(g, [-16, -24, -10, -18, -4, -24, 2, -18, 8, -24, 14, -18], 3, '#F2C14E'); line(g, [-16, -10, -10, -4, -4, -10, 2, -4, 8, -10, 14, -4], 3, '#F2C14E'); });
  one(13, 0.45, '#3E9A52', (g) => { for (const [x, y] of [[-6, -28], [5, -26], [-8, -16], [3, -15], [-2, -6], [9, -12]]) flat(g, Ci(x, y, 2.4), '#F2C14E'); flat(g, Rr(-20, -22, 40, 2.4), '#F1E6CF'); });
};

D.xylophone = (g) => {
  g.translate(0, -2);
  const cols = ['#D9473A', '#EE7D2A', '#F2B630', '#4CA64C', '#2BA3A0', '#2F6FB5', '#7D4CB5'];
  part(g, Pg([-44, -24, 44, -12, 44, -8, -44, -19], 1.5), '#5A3A24', thin);
  part(g, Pg([-44, 24, 44, 14, 44, 18, -44, 29], 1.5), '#5A3A24', thin);
  cols.forEach((c, i) => {
    const x = -37 + i * 12.3, h = 58 - i * 4.6, top = -2 - h / 2 + (i * 0.8);
    part(g, Rr(x - 4.8, top, 9.6, h, 2.5), c, { d: 2, l: 1.1 });
    flat(g, Ci(x, top + 5, 1.3), 'rgba(40,30,20,.55)'); flat(g, Ci(x, top + h - 5, 1.3), 'rgba(40,30,20,.55)');
  });
  bar(g, 6, 46, 30, 22, 2.8, '#D9B27A'); part(g, Ci(31, 21, 4.6), '#C0392B', thin);
  bar(g, 22, 48, 40, 26, 2.8, '#D9B27A'); part(g, Ci(41, 25, 4.6), '#C0392B', thin);
};

// ------------------------------------------------------------------ wear
D.cap = (g) => {
  g.translate(8, 8);
  const c = '#2F5DA8';
  part(g, (g) => { g.moveTo(-26, 4); g.quadraticCurveTo(-52, 2, -52, 12); g.quadraticCurveTo(-44, 18, -22, 14); g.closePath(); }, tone(c, -0.18), { d: 2, l: 1.2 });
  part(g, (g) => { g.moveTo(-30, 10); g.quadraticCurveTo(-32, -32, 4, -32); g.quadraticCurveTo(38, -30, 38, 10); g.closePath(); }, c, { d: 4, l: 2 }, (g) => {
    strokeP(g, (g) => { g.moveTo(4, -32); g.quadraticCurveTo(-12, -14, -16, 10); }, 1.3, tone(c, -0.35));
    strokeP(g, (g) => { g.moveTo(4, -32); g.quadraticCurveTo(14, -10, 14, 10); }, 1.3, tone(c, -0.35));
    flat(g, Rr(-40, 4, 90, 6), tone(c, -0.15));
    for (const [x, y] of [[-8, -18], [20, -16]]) flat(g, Ci(x, y, 1.3), tone(c, -0.45));
  });
  part(g, El(4, -33, 4.5, 2.6), tone(c, -0.1), thin);
  flat(g, Pg([28, 10, 34, 2, 38, 10]), tone(c, -0.5));
};

D.sock = (g) => {
  g.translate(-4, 0);
  const t = '#2A9D8F', nv = '#28406E';
  const sock = (g) => { g.moveTo(-20, -40); g.lineTo(8, -40); g.lineTo(8, 4); g.lineTo(30, 10); g.quadraticCurveTo(47, 15, 45, 28); g.quadraticCurveTo(43, 41, 28, 41); g.lineTo(-8, 41); g.quadraticCurveTo(-25, 41, -25, 24); g.closePath(); };
  part(g, sock, t, { d: 4, l: 2 }, (g) => {
    for (const y of [-26, -14, -2]) flat(g, Pg([-30, y, 12, y, 12, y + 5, -30, y + 5]), '#F1E6CF');
    flat(g, Ci(-20, 36, 14), nv); flat(g, Ci(46, 30, 15), nv);
  });
  part(g, Rr(-21.5, -47, 31, 10, 3), tone(t, -0.1), thin, (g) => { for (let x = -18; x < 8; x += 4) flat(g, Rr(x, -48, 1.4, 12), tone(t, -0.35)); });
};

D.boot = (g) => {
  g.translate(10, 0);
  const b = '#8A5530';
  part(g, Rr(-48, 29, 74, 10, 4), '#3A2A22', { d: 2, l: 1 }, (g) => { for (let x = -44; x < 24; x += 7) flat(g, Rr(x, 36, 4, 4), '#251A15'); });
  part(g, (g) => { g.moveTo(-6, -42); g.lineTo(20, -42); g.quadraticCurveTo(22, -10, 25, 22); g.lineTo(25, 31); g.lineTo(-40, 31); g.quadraticCurveTo(-49, 31, -47, 22); g.quadraticCurveTo(-44, 8, -26, 5); g.quadraticCurveTo(-10, 2, -8, -10); g.closePath(); }, b, { d: 4, l: 2 }, (g) => {
    flat(g, El(-37, 24, 13, 10), tone(b, -0.15));
    flat(g, Pg([12, 10, 30, 10, 30, 40, 12, 40]), tone(b, -0.15));
    for (let i = 0; i < 5; i++) { const y = -32 + i * 8, x = -7 - i * 2.4; flat(g, Ci(x, y, 1.4), '#D9C9A8'); }
    for (let i = 0; i < 4; i++) { const y = -32 + i * 8, x = -7 - i * 2.4; line(g, [x, y, x - 2.4 + 9, y + 8], 1.6, '#F1E6CF'); line(g, [x + 9, y, x - 2.4, y + 8], 1.6, '#E3D2B2'); }
  });
  part(g, Rr(-9, -47, 31, 9, 4.5), '#6B3E22', thin);
};

D.glove = (g) => {
  g.translate(2, -2);
  const c = '#3E6FC4';
  g.save(); g.translate(-18, 12); g.rotate(-0.75); part(g, Rr(-5.5, -26, 11, 28, 5.5), c, { d: 2.4, l: 1.2 }); g.restore();
  for (const [x, h] of [[-19, 32], [-9, 38], [1, 36], [11, 28]]) part(g, Rr(x - 0.5, -8 - h, 10, h + 14, 5), c, { d: 2.4, l: 1.2 });
  part(g, Rr(-20.5, -12, 42, 42, 12), c, { d: 4, l: 2 });
  part(g, Rr(-21, 26, 42, 20, 5), '#F2B630', { d: 2.4, l: 1.3 }, (g) => { for (let x = -18; x < 22; x += 5) flat(g, Rr(x, 24, 1.8, 24), tone('#F2B630', -0.25)); });
};

D.tie = (g) => {
  const c = '#2E7D5B', st = '#E8B84A';
  part(g, Pg([-22, -48, -4, -46, -10, -28], 2), '#BFD7EA', { d: 1.8, l: 1 });
  part(g, Pg([22, -48, 4, -46, 10, -28], 2), '#BFD7EA', { d: 1.8, l: 1 });
  const stripes = (g) => { for (let k = -100; k < 100; k += 13) flat(g, Pg([k, -60, k + 5, -60, k + 65, 60, k + 60, 60]), st); };
  part(g, Pg([-7, -32, 7, -32, 17, 30, 0, 48, -17, 30], 3), c, { d: 3.4, l: 1.8 }, stripes);
  part(g, Pg([-10, -46, 10, -46, 6, -31, -6, -31], 2.5), tone(c, -0.08), { d: 2, l: 1.1 }, stripes);
};

// ------------------------------------------------------------------ outdoors
D.umbrella = (g, s) => {
  const p = '#7D4CB5', p2 = '#B48AE0', sh = '#3A3340';
  part(g, Rr(-1.8, -4, 3.6, 41, 1.6), sh, thin);
  part(g, Band(-5.6, 37, 7.6, 3.8, 0, Math.PI), '#7A4A2A', { d: 1.6, l: 0.9 });
  if (s === 'a') {
    part(g, Rr(-1.6, -56, 3.2, 10, 1.6), sh, thin);
    part(g, (g) => { g.moveTo(-45, -4); g.arc(0, -4, 45, Math.PI, 0, false); for (let i = 0; i < 4; i++) { const x0 = 45 - 22.5 * i, x1 = x0 - 22.5; g.quadraticCurveTo((x0 + x1) / 2, -13, x1, -4); } g.closePath(); }, p, { d: 4, l: 2 }, (g) => {
      flat(g, Pg([0, -49, -27, 6, 0, 6]), p2); flat(g, Pg([0, -49, 27, 6, 60, 6, 60, -60]), p2);
    });
    flat(g, Ci(-45, -4, 1.6), sh); flat(g, Ci(45, -4, 1.6), sh); flat(g, Ci(-22.5, -4, 1.6), sh); flat(g, Ci(22.5, -4, 1.6), sh); flat(g, Ci(0, -4, 1.6), sh);
  } else {
    part(g, Rr(-1.6, -56, 3.2, 10, 1.6), sh, thin);
    part(g, (g) => { g.moveTo(0, -48); g.quadraticCurveTo(10, -10, 7.5, 12); g.quadraticCurveTo(0, 16, -7.5, 12); g.quadraticCurveTo(-10, -10, 0, -48); g.closePath(); }, p, { d: 2.8, l: 1.5 }, (g) => {
      flat(g, Pg([0, -48, 3, 14, 8, 14, 8, -10]), p2); flat(g, Pg([0, -48, -8, 0, -6, 14, -3, 14]), p2);
    });
    part(g, Rr(-6.5, -14, 13, 5, 2), '#2B2530', thin);
    flat(g, Ci(0, -11.5, 1.3), '#B8BDC6');
  }
};

D.wateringcan = (g) => {
  g.translate(6, 4);
  const m = '#5C93BF';
  part(g, Band(2, -10, 20, 14.5, Math.PI, TAU), tone(m, -0.1), { d: 2, l: 1.1 });
  part(g, Pg([-18, 20, -46, -20, -42, -23, -16, 8], 1.5), m, { d: 1.8, l: 1 });
  g.save(); g.translate(-45, -23); g.rotate(-0.95); part(g, Rr(-5, -7.5, 9, 15, 3), tone(m, -0.15), { d: 1.8, l: 1 }); g.restore();
  part(g, Pg([-22, -12, 22, -12, 26, 34, -26, 34], 6), m, { d: 4, l: 2 }, (g) => {
    flat(g, Rr(-30, -2, 60, 3), 'rgba(255,255,255,.25)'); flat(g, Rr(-30, 14, 60, 3), 'rgba(255,255,255,.2)');
    flat(g, Rr(-30, 28, 60, 8), tone(m, -0.2));
  });
  part(g, El(0, -12, 20, 4.5), tone(m, 0.2), thin);
  flat(g, El(6, -12.5, 9, 2.6), tone(m, -0.5));
};

D.tent = (g) => {
  g.translate(0, 4);
  const o = '#E2702F';
  line(g, [-28, -6, -48, 36], 1.1, '#5A4A3A'); line(g, [28, -6, 48, 36], 1.1, '#5A4A3A');
  part(g, Rr(-50, 34, 100, 7, 3.5), '#5A9E4A', thin);
  part(g, Rr(-1.4, -50, 2.8, 12, 1.2), '#5A4A3A', thin);
  part(g, Pg([0, -42, 45, 36, -45, 36], 3), o, { d: 4.5, l: 2.2 }, (g) => {
    flat(g, Pg([0, -22, 17, 40, -17, 40]), '#4A2414');
    flat(g, Pg([0, -22, -17, 40, -27, 40]), tone(o, 0.3));
    flat(g, Pg([0, -22, 17, 40, 27, 40]), tone(o, -0.2));
    flat(g, Rr(-60, 33, 120, 2), tone(o, -0.3));
  });
  flat(g, Ci(-48, 36, 1.4), '#5A4A3A'); flat(g, Ci(48, 36, 1.4), '#5A4A3A');
};

D.kite = (g) => {
  const tail = (g) => { g.moveTo(-2, 30); g.bezierCurveTo(8, 38, 18, 30, 22, 38); g.bezierCurveTo(26, 46, 36, 40, 44, 48); };
  strokeP(g, tail, 1.3, '#4A4A55');
  for (const [x, y, c] of [[10, 34, '#D8432F'], [24, 40, '#2F6FB5'], [37, 44, '#F2B630']]) {
    part(g, Pg([x, y, x - 5, y - 4, x - 5, y + 4]), c, { d: 1, l: 0.6 }); part(g, Pg([x, y, x + 5, y - 4, x + 5, y + 4]), c, { d: 1, l: 0.6 });
  }
  g.save(); g.translate(-4, -8); g.rotate(-0.28);
  const T = [0, -40], Lp = [-28, -10], R = [28, -10], B = [0, 40], M = [0, -10];
  part(g, Pg([...T, ...M, ...Lp]), '#D8432F', { d: 2.6, l: 1.3 });
  part(g, Pg([...T, ...R, ...M]), '#F2B630', { d: 2.6, l: 1.3 });
  part(g, Pg([...M, ...R, ...B]), '#2F6FB5', { d: 2.6, l: 1.3 });
  part(g, Pg([...Lp, ...M, ...B]), '#3E9A52', { d: 2.6, l: 1.3 });
  line(g, [0, -40, 0, 40], 1.5, '#5A3A24'); line(g, [-28, -10, 28, -10], 1.5, '#5A3A24');
  g.restore();
};

D.shovel = (g) => {
  g.scale(0.92, 0.92); g.rotate(0.38); g.translate(0, 2);
  part(g, Rr(-2.8, -46, 5.6, 54, 2.5), '#B07A45', { d: 1.8, l: 1 });
  part(g, U(Band(0, -48, 9.5, 5, Math.PI, TAU), Rr(-9.5, -50, 19, 4.5, 2)), '#2B2B33', { d: 1.6, l: 1 });
  part(g, Rr(-4.5, 4, 9, 12, 2), '#6F7988', thin);
  part(g, (g) => { g.moveTo(-15, 12); g.lineTo(15, 12); g.lineTo(15, 34); g.quadraticCurveTo(15, 46, 0, 54); g.quadraticCurveTo(-15, 46, -15, 34); g.closePath(); }, '#8E98A6', { d: 3.2, l: 1.7 }, (g) => flat(g, Rr(-1.4, 14, 2.8, 32, 1.4), 'rgba(255,255,255,.3)'));
};

// ------------------------------------------------------------------ house
D.lamp = (g) => {
  g.translate(0, 2);
  const sh = '#2F9E8F', bs = '#C2553A', br = '#C9A045';
  ground(g, 0, 44, 26, 4);
  part(g, Rr(-3, -8, 6, 16, 2), br, thin);
  part(g, Rr(-20, 37, 40, 7, 3.5), br, { d: 2, l: 1.1 });
  part(g, El(0, 22, 17, 16), bs, { d: 3.5, l: 1.8 });
  part(g, Rr(-5, 4, 10, 5, 2), bs, thin);
  part(g, Pg([-21, -44, 21, -44, 35, -6, -35, -6], 3), sh, { d: 4, l: 2 }, (g) => { flat(g, Rr(-40, -11, 80, 5), tone(sh, -0.22)); flat(g, Rr(-40, -42, 80, 3), tone(sh, 0.2)); });
  line(g, [12, -6, 12, 6], 1, '#8A6A2A'); flat(g, Ci(12, 7, 1.6), br);
};

D.chair = (g) => {
  const w = '#9C6B3E', wd = tone(w, -0.25);
  part(g, Rr(-24, 8, 5, 30, 2), wd, thin); part(g, Rr(19, 8, 5, 30, 2), wd, thin);
  part(g, Rr(-24, -48, 6, 58, 2.5), w, { d: 2, l: 1.1 }); part(g, Rr(18, -48, 6, 58, 2.5), w, { d: 2, l: 1.1 });
  part(g, Rr(-25, -48, 50, 10, 3), w, { d: 2.2, l: 1.2 });
  part(g, Rr(-20, -30, 40, 6, 2), w, { d: 1.8, l: 1 });
  part(g, Rr(-20, -18, 40, 6, 2), w, { d: 1.8, l: 1 });
  part(g, Pg([-25, 0, 25, 0, 32, 10, -32, 10], 2), tone(w, 0.15), { d: 1.6, l: 1 });
  part(g, Rr(-32, 9, 64, 7, 2.5), w, { d: 2, l: 1.1 });
  part(g, Rr(-31, 15, 6, 31, 2.5), w, { d: 2, l: 1.1 }); part(g, Rr(25, 15, 6, 31, 2.5), w, { d: 2, l: 1.1 });
  part(g, Rr(-27, 32, 54, 3.6, 1.8), wd, thin);
  ground(g, 0, 46.5, 36, 2.2);
};

D.clock = (g) => {
  const rim = '#2E6B5A';
  part(g, Rr(-4, -50, 8, 8, 3), tone(rim, -0.15), thin);
  part(g, Ci(0, 0, 43), rim, { d: 4, l: 2 });
  part(g, Ci(0, 0, 35), '#FBF3E0', { d: 2.4, l: 1.4, dk: -0.15, lk: 0, }, (g) => {
    for (let i = 0; i < 12; i++) { const a = i * TAU / 12, big = i % 3 === 0; g.save(); g.rotate(a); flat(g, Rr(-(big ? 2 : 1.2), -31, big ? 4 : 2.4, big ? 8 : 5, 1), '#2A2D36'); g.restore(); }
  });
  const hand = (a, len, w, col) => { g.save(); g.rotate(a); part(g, Rr(-w / 2, -len, w, len + 5, w / 2), col, { d: 0.9, l: 0.5 }); g.restore(); };
  hand(-TAU * (50 / 60) / 1 * 0 - TAU / 6, 17, 4.2, '#22252E');
  hand(TAU / 6, 26, 3, '#22252E');
  g.save(); g.rotate(TAU * 0.58); flat(g, Rr(-0.7, -28, 1.4, 34, 0.7), '#D9473A'); g.restore();
  flat(g, Ci(0, 0, 3), '#22252E'); flat(g, Ci(0, 0, 1.2), '#D9473A');
};

D.book = (g, s) => {
  const c = '#8E3B2E', gold = '#D9B44A';
  if (s === 'a') {
    g.translate(4, 0);
    ground(g, 2, 45, 32, 3.5);
    part(g, Pg([18, -38, 28, -35, 28, 41, 18, 43], 1), '#EFE4CA', thin, (g) => { for (let x = 19; x < 28; x += 2) line(g, [x, -36, x, 42], 0.5, '#CDBF9F'); });
    part(g, Pg([-30, -35, -16, -40, -16, 45, -30, 41], 2), tone(c, -0.22), { d: 2, l: 1.1 }, (g) => { for (const y of [-26, -20, 28, 34]) flat(g, Pg([-32, y, -14, y - 5, -14, y - 3, -32, y + 2]), gold); });
    part(g, Pg([-16, -40, 26, -36, 26, 42, -16, 45], 2), c, { d: 4, l: 2 }, (g) => {
      strokeP(g, Pg([-9, -30, 19, -27.5, 19, 34, -9, 37]), 1.4, gold);
      flat(g, El(5, 2, 7, 8, 0.05), gold); flat(g, El(5, 2, 4, 5, 0.05), c);
    });
  } else {
    g.translate(0, 4);
    ground(g, 0, 36, 46, 4);
    part(g, (g) => { g.moveTo(-48, -26); g.quadraticCurveTo(-24, -32, 0, -24); g.quadraticCurveTo(24, -32, 48, -26); g.lineTo(48, 32); g.quadraticCurveTo(24, 26, 0, 34); g.quadraticCurveTo(-24, 26, -48, 32); g.closePath(); }, c, { d: 3, l: 1.6 }, (g) => { for (const x of [-46, 42]) for (const y of [-20, -14, 22]) flat(g, Rr(x, y, 4, 2), gold); });
    const page = (sg) => (g) => { g.moveTo(0, -20); g.quadraticCurveTo(sg * 20, -30, sg * 44, -24); g.lineTo(sg * 44, 26); g.quadraticCurveTo(sg * 20, 20, 0, 28); g.closePath(); };
    for (const sg of [-1, 1]) part(g, page(sg), '#F3EBD8', { d: 2.2, l: 1.2, dk: -0.2, lk: 0.5 }, (g) => {
      for (let i = 0; i < 7; i++) { const y = -15 + i * 5.6, x0 = sg * 7, x1 = sg * (i === 6 ? 24 : 38); strokeP(g, (g) => { g.moveTo(x0, y + 1); g.quadraticCurveTo((x0 + x1) / 2, y - 3, x1, y - 1); }, 1.6, '#B9AE97'); }
    });
    flat(g, (g) => { g.moveTo(0, -20); g.lineTo(2, -20); g.lineTo(2, 28); g.lineTo(0, 28); }, 'rgba(90,60,30,.25)');
  }
};

D.candle = (g, s) => {
  g.translate(0, 4);
  const c = '#C8413B', br = '#C9A045';
  ground(g, 0, 42, 32, 4);
  part(g, El(0, 36, 28, 7), br, { d: 2.4, l: 1.3 });
  part(g, Band(30, 32, 8, 4, -1.6, 1.6), br, thin);
  part(g, Rr(-12, 24, 24, 9, 2), tone(br, -0.1), thin);
  part(g, (g) => { g.moveTo(-11, -12); g.lineTo(-11, 28); g.lineTo(11, 28); g.lineTo(11, -12); g.ellipse(0, -12, 11, 3.2, 0, 0, Math.PI, true); g.closePath(); }, c, { d: 3.2, l: 1.7 }, (g) => {
    flat(g, (g) => { g.moveTo(-12, -14); g.lineTo(-12, -6); g.quadraticCurveTo(-9, -4, -8, 2); g.quadraticCurveTo(-6, 6, -4, 0); g.quadraticCurveTo(-3, -6, 2, -6); g.quadraticCurveTo(4, -2, 6, -6); g.lineTo(12, -6); g.lineTo(12, -14); g.closePath(); }, tone(c, 0.14));
  });
  part(g, El(0, -12, 9, 2.4), tone(c, 0.25), thin);
  if (s === 'a') {
    const glow = g.createRadialGradient(0, -30, 0, 0, -30, 22); glow.addColorStop(0, 'rgba(255,210,63,.4)'); glow.addColorStop(1, 'rgba(255,210,63,0)');
    g.fillStyle = glow; g.beginPath(); g.arc(0, -30, 22, 0, TAU); g.fill();
    line(g, [0, -12, 0, -17], 1.6, '#2A2420');
    const fl = (k) => (g) => { g.moveTo(0, -46 * k - 15 * (1 - k)); g.bezierCurveTo(8 * k, -32 * k - 15 * (1 - k), 8 * k, -16, 0, -15); g.bezierCurveTo(-8 * k, -16, -8 * k, -32 * k - 15 * (1 - k), 0, -46 * k - 15 * (1 - k)); g.closePath(); };
    flat(g, fl(1), '#F59A2E'); flat(g, (g) => { g.moveTo(0, -40); g.bezierCurveTo(5, -30, 5, -18, 0, -17); g.bezierCurveTo(-5, -18, -5, -30, 0, -40); g.closePath(); }, '#FFD23F');
    flat(g, El(0, -21, 2.2, 4), '#FFF3C4');
  } else {
    strokeP(g, (g) => { g.moveTo(0, -12); g.quadraticCurveTo(0.5, -18, 2.5, -21); }, 1.8, '#1F1B18');
  }
};

// ================================================================== foils (never in the stream)
D.anchor = (g) => {
  const c = '#3D4F66';
  part(g, U(Ci(0, -39, 8.5), (g) => { g.moveTo(0 + 4.5, -39); g.arc(0, -39, 4.5, 0, TAU, true); }), c, { d: 2, l: 1.1 });
  part(g, Rr(-4, -31, 8, 70, 3), c, { d: 2.4, l: 1.2 });
  part(g, Rr(-19, -26, 38, 7, 3.5), c, { d: 2.2, l: 1.2 });
  part(g, Band(0, 6, 34, 27, 0.32, Math.PI - 0.32), c, { d: 2.6, l: 1.3 });
  part(g, Pg([-40, 14, -30, -6, -23, 16], 1.5), c, { d: 2, l: 1.1 });
  part(g, Pg([40, 14, 30, -6, 23, 16], 1.5), c, { d: 2, l: 1.1 });
  part(g, Pg([-6, 36, 6, 36, 0, 45], 1.5), c, thin);
};

D.rocket = (g) => {
  g.rotate(0.55); g.translate(0, 2);
  const bd = '#C9D6E2', red = '#E0483A';
  flat(g, (g) => { g.moveTo(-7, 15); g.quadraticCurveTo(-6, 32, 0, 44); g.quadraticCurveTo(6, 32, 7, 15); g.closePath(); }, '#F59A2E');
  flat(g, (g) => { g.moveTo(-4, 15); g.quadraticCurveTo(-3, 26, 0, 34); g.quadraticCurveTo(3, 26, 4, 15); g.closePath(); }, '#FFD23F');
  part(g, Pg([-13, -4, -27, 20, -11, 14], 2), red, { d: 2, l: 1.1 });
  part(g, Pg([13, -4, 27, 20, 11, 14], 2), red, { d: 2, l: 1.1 });
  part(g, Rr(-8.5, 9, 17, 7, 2), '#5A6372', thin);
  part(g, (g) => { g.moveTo(0, -48); g.quadraticCurveTo(17, -30, 14, 11); g.lineTo(-14, 11); g.quadraticCurveTo(-17, -30, 0, -48); g.closePath(); }, bd, { d: 4, l: 2, dk: -0.35 }, (g) => {
    flat(g, Rr(-30, -60, 60, 34), red);
    flat(g, Rr(-30, 2, 60, 4), red);
  });
  part(g, Ci(0, -12, 7.5), '#7D8796', thin); part(g, Ci(0, -12, 5.2), '#3D7CC9', thin); flat(g, Ci(-1.8, -13.8, 1.5), 'rgba(255,255,255,.7)');
  part(g, Rr(-1.6, -4, 3.2, 18, 1.5), red, thin);
};

D.cactus = (g) => {
  const gr = '#3E8E4A', pot = '#C46A3C';
  const ribs = (x0, x1) => (g) => { for (let x = x0; x <= x1; x += 6) flat(g, Rr(x, -60, 1.2, 120), tone(gr, -0.2)); };
  part(g, U(Rr(-31, -22, 10, 26, 5), Rr(-31, -2, 22, 9, 4.5)), gr, { d: 2.4, l: 1.3 }, ribs(-28, -22));
  part(g, U(Rr(21, -33, 10, 25, 5), Rr(9, -16, 22, 9, 4.5)), gr, { d: 2.4, l: 1.3 }, ribs(24, 28));
  part(g, Rr(-11.5, -44, 23, 64, 11.5), gr, { d: 3.4, l: 1.8 }, ribs(-6, 6));
  for (const [x, y] of [[-12, -30], [12, -22], [-12, -6], [12, 6], [-34, -14], [34, -26], [-2, -38]]) { line(g, [x, y, x + (x < 0 ? -3 : 3), y - 2], 0.9, '#2A3A20'); }
  part(g, Ci(0, -45, 4), '#E8669A', thin); flat(g, Ci(0, -45, 1.4), '#FFD23F');
  part(g, Pg([-20, 18, 20, 18, 16, 46, -16, 46], 3), pot, { d: 3, l: 1.6 });
  part(g, Rr(-24, 12, 48, 9, 3), tone(pot, 0.08), { d: 2, l: 1.1 });
};

D.lightbulb = (g) => {
  g.translate(0, 2);
  const y = '#FFD86B';
  part(g, U(Ci(0, -16, 27), Pg([-13, 0, 13, 0, 11, 20, -11, 20])), y, { d: 4, l: 2, dk: -0.25 });
  strokeP(g, (g) => { g.moveTo(-5, 18); g.lineTo(-5, -10); g.lineTo(-2, -16); g.lineTo(1, -10); g.lineTo(4, -16); g.lineTo(5, -10); g.lineTo(5, 18); }, 1.5, '#8A5A1E');
  gloss(g, -12, -26, 5, 9, 0.6, 0.55);
  part(g, Rr(-12, 18, 24, 19, 3), '#9AA3AE', { d: 2.2, l: 1.2 }, (g) => { for (const yy of [22, 28, 34]) flat(g, Pg([-14, yy, 14, yy - 2, 14, yy, -14, yy + 2]), '#6F7988'); });
  part(g, Rr(-6, 36, 12, 7, 3), '#3A3D45', thin);
};

D.sailboat = (g) => {
  g.translate(0, 2);
  part(g, Rr(-1.6, -48, 3.2, 66, 1.4), '#4A3426', thin);
  part(g, Pg([1.6, -44, 32, -8, 32, 10, 1.6, 10], 2), '#E8604C', { d: 3, l: 1.6 }, (g) => flat(g, Rr(0, -8, 40, 2.5), tone('#E8604C', 0.2)));
  part(g, Pg([-1.6, -40, -1.6, 10, -28, 10], 2), '#BFD8EE', { d: 3, l: 1.6, dk: -0.35 });
  part(g, Pg([1.6, -48, 13, -44, 1.6, -40]), '#F2B630', thin);
  part(g, Pg([-40, 14, 40, 14, 30, 30, -30, 30], 4), '#8A4E2B', { d: 3.2, l: 1.6 }, (g) => flat(g, Rr(-50, 18, 100, 3), '#F1E6CF'));
  part(g, (g) => { g.moveTo(-50, 30); for (let i = 0; i < 5; i++) { const x = -50 + i * 20; g.quadraticCurveTo(x + 5, 24, x + 10, 29); g.quadraticCurveTo(x + 15, 34, x + 20, 30); } g.lineTo(50, 44); g.lineTo(-50, 44); g.closePath(); }, '#3D8FC9', { d: 2.4, l: 1.2 });
};

D.robot = (g) => {
  const hd = '#A4AFBD', bd = '#5D86B8';
  line(g, [0, -42, 0, -50], 2, '#3A3D45'); part(g, Ci(0, -51, 4), '#D9473A', thin);
  part(g, Rr(-25, 18, 13, 18, 3), '#7D8796', { d: 2, l: 1.1 }); part(g, Rr(12, 18, 13, 18, 3), '#7D8796', { d: 2, l: 1.1 });
  part(g, Rr(-28, 34, 18, 8, 3), '#3A3D45', thin); part(g, Rr(10, 34, 18, 8, 3), '#3A3D45', thin);
  part(g, Rr(-38, -10, 10, 26, 4), hd, { d: 2, l: 1.1 }); part(g, Rr(28, -10, 10, 26, 4), hd, { d: 2, l: 1.1 });
  part(g, Band(-33, 21, 6, 2.5, -0.2, Math.PI + 0.2), '#3A3D45', thin); part(g, Band(33, 21, 6, 2.5, -0.2, Math.PI + 0.2), '#3A3D45', thin);
  part(g, Rr(-26, -14, 52, 36, 6), bd, { d: 3.5, l: 1.8 }, (g) => {
    flat(g, Rr(-15, -6, 30, 18, 3), tone(bd, -0.3));
    for (const [x, c] of [[-8, '#D9473A'], [0, '#FFD23F'], [8, '#4CA64C']]) flat(g, Ci(x, 3, 3), c);
  });
  part(g, Rr(-6, -18, 12, 6, 2), '#7D8796', thin);
  part(g, Rr(-20, -44, 40, 28, 6), hd, { d: 3.2, l: 1.7 }, (g) => {
    for (const x of [-9, 9]) { flat(g, Ci(x, -33, 5.8), '#2A2D36'); flat(g, Ci(x, -33, 3.8), '#FFD23F'); }
    flat(g, Rr(-9, -24, 18, 5, 2), '#2A2D36'); for (const x of [-4.5, 0, 4.5]) flat(g, Rr(x - 0.6, -24, 1.2, 5), hd);
  });
  part(g, Rr(-23, -34, 4, 8, 2), '#7D8796', thin); part(g, Rr(19, -34, 4, 8, 2), '#7D8796', thin);
};

D.mushroom = (g) => {
  g.translate(0, 4);
  part(g, Pg([-26, 40, -18, 32, -12, 42], 1), '#5A9E4A', thin); part(g, Pg([20, 42, 26, 32, 30, 42], 1), '#5A9E4A', thin);
  part(g, (g) => { g.moveTo(-12, 2); g.quadraticCurveTo(-14, 30, -16, 42); g.lineTo(16, 42); g.quadraticCurveTo(14, 30, 12, 2); g.closePath(); }, '#EADCC0', { d: 3, l: 1.6, dk: -0.25 });
  part(g, El(0, 2, 34, 7), '#D8C7A3', thin);
  part(g, (g) => { g.moveTo(-42, 0); g.ellipse(0, 0, 42, 40, 0, Math.PI, TAU); g.quadraticCurveTo(0, 8, -42, 0); g.closePath(); }, '#D63B2F', { d: 4, l: 2 }, (g) => {
    for (const [x, y, r] of [[-20, -18, 6], [6, -28, 7], [24, -12, 5], [-4, -10, 4], [-32, -4, 3.5], [34, -2, 3]]) part(g, Ci(x, y, r), '#F4E9D2', { d: 1.4, l: 0.8, dk: -0.15 });
  });
};

D.crown = (g) => {
  g.translate(0, 4);
  const au = '#E8B33A';
  part(g, Pg([-34, 16, -40, -24, -19, -2, 0, -32, 19, -2, 40, -24, 34, 16], 2.5), au, { d: 4, l: 2 });
  for (const [x, y] of [[-40, -26], [0, -35], [40, -26]]) part(g, Ci(x, y, 4.5), au, thin);
  part(g, Rr(-36, 12, 72, 15, 4), tone(au, -0.06), { d: 2.6, l: 1.4 });
  part(g, El(0, 19.5, 5, 4.5), '#C0392B', thin); part(g, El(-20, 19.5, 4, 3.6), '#2F6FB5', thin); part(g, El(20, 19.5, 4, 3.6), '#3E9A52', thin);
  part(g, Pg([0, -14, 4, -8, 0, -2, -4, -8]), '#C0392B', thin);
};

D.trophy = (g) => {
  const au = '#E0A93A';
  part(g, Band(-24, -24, 14, 8.5, Math.PI / 2, Math.PI * 1.5), au, { d: 2, l: 1.1 });
  part(g, Band(24, -24, 14, 8.5, -Math.PI / 2, Math.PI / 2), au, { d: 2, l: 1.1 });
  part(g, Rr(-4.5, 0, 9, 18, 2), au, thin);
  part(g, Pg([-15, 22, 15, 22, 11, 16, -11, 16], 1.5), au, thin);
  part(g, (g) => { g.moveTo(-26, -42); g.lineTo(26, -42); g.quadraticCurveTo(26, 0, 0, 4); g.quadraticCurveTo(-26, 0, -26, -42); g.closePath(); }, au, { d: 4, l: 2 }, (g) => {
    const st = (g) => { for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 4 : 9; const x = Math.cos(a) * r, y = -20 + Math.sin(a) * r; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.closePath(); };
    flat(g, st, tone(au, 0.35));
  });
  part(g, El(0, -42, 26, 4), tone(au, -0.25), thin);
  part(g, Rr(-24, 22, 48, 20, 3), '#5A3A24', { d: 3, l: 1.6 }, (g) => flat(g, Rr(-12, 28, 24, 8, 1.5), tone(au, 0.1)));
};

D.balloon = (g) => {
  const c = '#E0457B';
  strokeP(g, (g) => { g.moveTo(0, 24); g.bezierCurveTo(-8, 32, 8, 40, -2, 50); }, 1.4, '#5A5A66');
  part(g, Pg([0, 17, 5, 25, -5, 25], 1), tone(c, -0.15), thin);
  part(g, (g) => { g.moveTo(0, 19); g.bezierCurveTo(-20, 16, -30, -4, -30, -18); g.bezierCurveTo(-30, -38, -16, -50, 0, -50); g.bezierCurveTo(16, -50, 30, -38, 30, -18); g.bezierCurveTo(30, -4, 20, 16, 0, 19); g.closePath(); }, c, { d: 4.5, l: 2.2 });
  gloss(g, -14, -30, 5, 10, 0.5, 0.45);
};

D.hourglass = (g) => {
  const wd = '#8A5A2E', sand = '#E3B04A';
  part(g, U(Rr(-23, -40, 5, 80, 2), Rr(18, -40, 5, 80, 2)), tone(wd, -0.1), { d: 1.8, l: 1 });
  const glass = (g) => { g.moveTo(-17, -38); g.lineTo(17, -38); g.quadraticCurveTo(17, -12, 3, 0); g.quadraticCurveTo(17, 12, 17, 38); g.lineTo(-17, 38); g.quadraticCurveTo(-17, 12, -3, 0); g.quadraticCurveTo(-17, -12, -17, -38); g.closePath(); };
  part(g, glass, '#CFE3EE', { d: 2.6, l: 1.4, dk: -0.2 }, (g) => {
    flat(g, Rr(-20, -18, 40, 20), sand);
    flat(g, (g) => { g.moveTo(-20, 40); g.lineTo(-20, 32); g.quadraticCurveTo(0, 14, 20, 32); g.lineTo(20, 40); g.closePath(); }, sand);
    flat(g, Rr(-0.8, 0, 1.6, 26), sand);
  });
  gloss(g, -10, -26, 2, 7, 0, 0.6);
  part(g, Rr(-28, -47, 56, 9, 3), wd, { d: 2.2, l: 1.2 }); part(g, Rr(-28, 38, 56, 9, 3), wd, { d: 2.2, l: 1.2 });
};

D.snowman = (g) => {
  const sn = '#E6EEF5', o = { d: 4, l: 2, dk: -0.3, lk: 0.6 };
  line(g, [-16, -4, -36, -18, -40, -24], 2.2, '#6B4A2F'); line(g, [-36, -18, -42, -16], 2, '#6B4A2F');
  line(g, [16, -4, 36, -16, 40, -22], 2.2, '#6B4A2F'); line(g, [36, -16, 42, -12], 2, '#6B4A2F');
  part(g, Ci(0, 26, 24), sn, o);
  part(g, Ci(0, -6, 18), sn, o);
  part(g, Rr(-16, -21, 32, 7, 3.5), '#D2402F', thin);
  part(g, Rr(6, -18, 7, 16, 3), '#B8322B', thin);
  part(g, Ci(0, -32, 13), sn, o);
  part(g, Rr(-16, -46, 32, 4.5, 2), '#25262E', thin);
  part(g, Rr(-10, -60, 20, 15, 2), '#25262E', thin, (g) => flat(g, Rr(-12, -49, 24, 3), '#D2402F'));
  for (const x of [-4.5, 4.5]) flat(g, Ci(x, -35, 1.8), '#25262E');
  part(g, Pg([0, -32, 14, -29, 0, -27.5], 1), '#EE7D2A', thin);
  for (const y of [-6, 2, 18, 30]) flat(g, Ci(0, y, 2), '#25262E');
};

D.envelope = (g) => {
  const k = '#D7A35E';
  part(g, Rr(-44, -28, 88, 58, 4), k, { d: 4, l: 2 }, (g) => {
    flat(g, Pg([-46, 32, 0, 2, 46, 32]), tone(k, -0.1));
    flat(g, Pg([-46, -30, 0, 2, -46, 32]), tone(k, 0.06));
  });
  part(g, Pg([-44, -28, 44, -28, 0, 8], 3), tone(k, 0.08), { d: 2.6, l: 1.4 });
  part(g, Ci(0, 6, 8.5), '#B8322B', { d: 2, l: 1.1 }, (g) => strokeP(g, Ci(0, 6, 5), 1.2, tone('#B8322B', -0.3)));
};

D.camera = (g) => {
  g.translate(0, 4);
  const k = '#30333B';
  part(g, Pg([-18, -20, -12, -33, 14, -33, 20, -20], 3), k, { d: 2.4, l: 1.3, lk: 0.4 });
  part(g, Rr(24, -27, 12, 7, 2), '#D9473A', thin);
  part(g, Rr(-44, -22, 88, 52, 8), k, { d: 4, l: 2, lk: 0.4 }, (g) => { flat(g, Rr(-50, -6, 100, 26), '#4A4E57'); });
  part(g, Rr(-38, -17, 13, 8, 2), '#E8E8EE', thin);
  part(g, Ci(0, 4, 22), '#6B7380', { d: 2.4, l: 1.3 });
  part(g, Ci(0, 4, 16.5), '#1C1E24', thin);
  part(g, Ci(0, 4, 10.5), '#3D5E8C', thin);
  flat(g, Ci(-4, 0, 3), 'rgba(255,255,255,.6)'); flat(g, Ci(4, 8, 1.4), 'rgba(255,255,255,.35)');
};

// ================================================================== practice
D.paperplane = (g) => {
  g.translate(-2, 4);
  const p = '#CFE0F2';
  strokeP(g, (g) => { g.moveTo(-46, 30); g.quadraticCurveTo(-36, 18, -24, 22); }, 1.6, 'rgba(61,120,190,.45)');
  part(g, Pg([46, -26, -18, 6, -30, 26]), tone(p, -0.25), { d: 2.4, l: 1.2 });
  part(g, Pg([46, -26, -18, 6, -12, 16]), tone(p, -0.4), { d: 2, l: 1 });
  part(g, Pg([46, -26, -44, -14, -18, 6]), p, { d: 3.4, l: 1.8, dk: -0.35 });
};

D.apple = (g) => {
  g.translate(0, 4);
  const r = '#D2312B';
  strokeP(g, (g) => { g.moveTo(0, -22); g.quadraticCurveTo(0, -34, 5, -42); }, 3.2, '#6B4A26');
  part(g, (g) => { g.moveTo(3, -32); g.quadraticCurveTo(16, -46, 30, -38); g.quadraticCurveTo(18, -26, 3, -32); g.closePath(); }, '#4C9A3E', { d: 1.8, l: 1 });
  part(g, (g) => { g.moveTo(0, -24); g.bezierCurveTo(14, -36, 40, -30, 38, 0); g.bezierCurveTo(36, 30, 16, 42, 0, 37); g.bezierCurveTo(-16, 42, -36, 30, -38, 0); g.bezierCurveTo(-40, -30, -14, -36, 0, -24); g.closePath(); }, r, { d: 4.5, l: 2.2 });
  gloss(g, -18, -10, 5, 10, 0.3, 0.4);
};

D.pencil = (g) => {
  g.rotate(-0.62);
  const y = '#F2B630';
  part(g, Rr(-50, -7, 12, 14, 4), '#EE8A9A', { d: 2, l: 1.1 });
  part(g, Rr(-40, -7.5, 10, 15, 1.5), '#AEB6C2', { d: 1.6, l: 1 }, (g) => { for (const x of [-37, -33]) flat(g, Rr(x, -9, 1.2, 18), '#7D8796'); });
  part(g, Pg([32, -7, 49, 0, 32, 7]), '#E8C394', { d: 1.6, l: 1 });
  flat(g, Pg([43.5, -2.3, 49.5, 0, 43.5, 2.3]), '#2A2D36');
  part(g, Rr(-31, -7, 64, 14, 1), y, { d: 2.2, l: 1.2 }, (g) => flat(g, Rr(-32, -2, 66, 3.6), tone(y, 0.25)));
};

D.pear = (g) => {
  g.translate(0, 4);
  const c = '#A9C94A';
  strokeP(g, (g) => { g.moveTo(0, -32); g.quadraticCurveTo(-2, -40, 3, -46); }, 3, '#6B4A26');
  part(g, (g) => { g.moveTo(1, -40); g.quadraticCurveTo(-12, -50, -24, -42); g.quadraticCurveTo(-12, -32, 1, -40); g.closePath(); }, '#4C9A3E', { d: 1.8, l: 1 });
  part(g, (g) => { g.moveTo(0, -34); g.bezierCurveTo(8, -34, 10, -16, 16, -4); g.bezierCurveTo(34, 14, 30, 42, 0, 42); g.bezierCurveTo(-30, 42, -34, 14, -16, -4); g.bezierCurveTo(-10, -16, -8, -34, 0, -34); g.closePath(); }, c, { d: 4.5, l: 2.2 }, (g) => flat(g, El(14, 20, 10, 12), 'rgba(220,120,60,.25)'));
  gloss(g, -12, 8, 4, 9, 0.3, 0.35);
};
