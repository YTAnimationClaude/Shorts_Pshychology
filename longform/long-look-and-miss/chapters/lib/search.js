// Shared search displays for "Find the Odd One Out" (long-look-and-miss). Pure, deterministic drawing into a 2D canvas.
// Every display is a list of items {kind, x, y, rot, color, target} built once from a fixed seed, so c1, c2, c6 (the
// replay of the key) and the thumbnail draw exactly the same picture. Do not edit (owned by the build session).
import { C } from '/engine/js/core.js';

// The test field: a rounded card that covers x 260-1660, y 130-890 (inside the safe area), items inside it.
export const FIELD = { x: 260, y: 130, w: 1400, h: 760, r: 28 };
export const FIELD_IN = { x: FIELD.x + 70, y: FIELD.y + 70, w: FIELD.w - 140, h: FIELD.h - 140 };
// Stopwatch: right of the field.
export const CLOCK = { x: 1745, y: 210 };

// ---------------------------------------------------------------- seeded random
export function prng(seed) {
  let h = 1779033703 ^ String(seed).length;
  for (const ch of String(seed)) { h = Math.imul(h ^ ch.charCodeAt(0), 3432918353); h = (h << 13) | (h >>> 19); }
  let a = h >>> 0;
  return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

// Jittered grid of n positions inside rect (cols x rows chosen to fit), shuffled; `avoid` = [{x, y, r}] keep-out circles.
export function positions(seed, n, rect = FIELD_IN, { jitter = 0.1, avoid = [] } = {}) {
  const R = prng(seed);
  const aspect = rect.w / rect.h;
  let cols = Math.ceil(Math.sqrt(n * aspect * 1.18)), rows = Math.ceil((n * 1.18) / cols);
  const cw = rect.w / cols, rh = rect.h / rows, cells = [];
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const x = rect.x + (c + 0.5 + (R() - 0.5) * jitter * 2) * cw, y = rect.y + (r + 0.5 + (R() - 0.5) * jitter * 2) * rh;
    if (avoid.some((a) => Math.hypot(a.x - x, a.y - y) < a.r)) continue;
    cells.push({ x, y, k: R() });
  }
  cells.sort((a, b) => a.k - b.k);
  return cells.slice(0, n).map(({ x, y }) => ({ x, y }));
}

// ---------------------------------------------------------------- the displays
const ROTS = [0, 90, 180, 270];
function build(seed, n, make, opts) { const P = positions(seed, n, FIELD_IN, opts); const R = prng(seed + ':k'); return P.map((p, i) => make(p, i, R)); }

// Test 1 (c1): pop-out dots. 10 dots, then 150 dots; one yellow.
export const DOTS10 = build('dots10', 10, (p, i) => ({ kind: 'dot', ...p, color: i === 6 ? C.sun : C.cyan, target: i === 6, size: 34 }));
export const DOTS150 = build('dots150', 150, (p, i) => ({ kind: 'dot', ...p, color: i === 97 ? C.sun : C.cyan, target: i === 97, size: 24 }));

// Test 2 (c2): conjunction. Yellow T among yellow Ls and cyan Ts, letters rotated in steps of 90 degrees.
function conj(seed, n, ti, size) {
  return (p, i, R) => {
    const rot = ROTS[Math.floor(R() * 4)];
    if (i === ti) return { kind: 'T', ...p, rot, color: C.sun, target: true, size };
    return i % 2 ? { kind: 'L', ...p, rot, color: C.sun, size } : { kind: 'T', ...p, rot, color: C.cyan, size };
  };
}
export const CONJ8 = build('conj8', 8, conj('conj8', 8, 5, 74));
// The big one (q2). The key's spot (KEY) is kept clear of letters; the target T sits in the lower right part.
export const KEY = { x: 905, y: 470, s: 0.9, start: 3.5, dur: 4.0, angle: -24 };   // start: seconds after q2 begins
export const CONJ64 = (() => {
  const P = positions('conj64', 64, FIELD_IN, { avoid: [{ x: KEY.x, y: KEY.y, r: 56 }] });
  // choose as target the item closest to (1350, 700): far from the key and from the field center
  let ti = 0, best = 1e9; P.forEach((p, i) => { const d = Math.hypot(p.x - 1350, p.y - 700); if (d < best) { best = d; ti = i; } });
  const R = prng('conj64:k');
  return P.map((p, i) => { const rot = ROTS[Math.floor(R() * 4)]; if (i === ti) return { kind: 'T', ...p, rot, color: C.sun, target: true, size: 54 };
    return i % 2 ? { kind: 'L', ...p, rot, color: C.sun, size: 54 } : { kind: 'T', ...p, rot, color: C.cyan, size: 54 }; });
})();

// Test 3 (c3): search asymmetry. s1: one circle WITH a line among plain circles. s2: one plain circle among circles with lines.
export const CIRC_LINE = build('circA', 24, (p, i) => ({ kind: 'circ', ...p, line: i === 11, color: C.paper, target: i === 11, size: 66 }));
export const CIRC_PLAIN = build('circB', 36, (p, i) => ({ kind: 'circ', ...p, line: i !== 23, color: C.paper, target: i === 23, size: 62 }));

// ---------------------------------------------------------------- drawing
export function drawItem(g, it, { alpha = 1, scale = 1 } = {}) {
  const s = it.size * scale;
  g.save(); g.globalAlpha = alpha; g.translate(it.x, it.y); g.fillStyle = it.color; g.strokeStyle = it.color;
  if (it.kind === 'dot') { g.beginPath(); g.arc(0, 0, s, 0, Math.PI * 2); g.fill(); }
  else if (it.kind === 'T' || it.kind === 'L') {
    g.rotate((it.rot * Math.PI) / 180);
    const th = s * 0.2, h = s / 2;
    if (it.kind === 'T') { g.fillRect(-h, -h, s, th); g.fillRect(-th / 2, -h, th, s); }
    else { g.fillRect(-h, -h, th, s); g.fillRect(-h, h - th, s, th); }
  } else if (it.kind === 'circ') {
    g.lineWidth = s * 0.13; g.beginPath(); g.arc(0, 0, s / 2, 0, Math.PI * 2); g.stroke();
    if (it.line) { g.lineCap = 'round'; g.beginPath(); g.moveTo(0, -s * 0.1); g.lineTo(0, -s * 0.78); g.stroke(); }
  }
  g.restore();
}
export function drawDisplay(g, items, opts = {}) { for (const it of items) drawItem(g, it, opts); }

// The gold key (sun, flat): bow ring at the left, shaft to the right, two teeth. Length about 96 px at s = 1.
export function drawKey(g, x = KEY.x, y = KEY.y, s = KEY.s, angle = KEY.angle, color = C.sun) {
  g.save(); g.translate(x, y); g.rotate((angle * Math.PI) / 180); g.scale(s, s); g.fillStyle = color;
  g.beginPath(); g.arc(-30, 0, 20, 0, Math.PI * 2); g.arc(-30, 0, 9, 0, Math.PI * 2, true); g.fill('evenodd');
  g.fillRect(-12, -5, 62, 10); g.fillRect(34, 4, 8, 14); g.fillRect(46, 4, 6, 10);
  g.restore();
}

// The field card (drawn under the items).
export function drawField(g, { alpha = 1, fill = '#141B38' } = {}) {
  const { x, y, w, h, r } = FIELD;
  g.save(); g.globalAlpha = alpha; g.fillStyle = fill; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); g.restore();
}

// Stopwatch: a ring that fills once per second-hand turn (10 s per turn) and the seconds with one decimal underneath.
export function drawClock(g, secs, { x = CLOCK.x, y = CLOCK.y, alpha = 1 } = {}) {
  g.save(); g.globalAlpha = alpha;
  g.lineWidth = 10; g.strokeStyle = 'rgba(244,241,234,.22)'; g.beginPath(); g.arc(x, y, 62, 0, Math.PI * 2); g.stroke();
  const u = ((Math.max(0, secs) % 10) / 10);
  g.strokeStyle = C.cyan; g.lineCap = 'round'; g.beginPath(); g.arc(x, y, 62, -Math.PI / 2, -Math.PI / 2 + u * Math.PI * 2); g.stroke();
  g.fillStyle = C.paper; g.font = '700 52px "JetBrains Mono", monospace'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(Math.max(0, secs).toFixed(1), x, y + 120);
  g.restore();
}
