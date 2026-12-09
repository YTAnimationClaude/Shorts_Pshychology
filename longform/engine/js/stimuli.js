// Stimuli for the experiments: pure drawing functions on a 2D canvas context. Deterministic in t.
// Parameters and their sources are documented in research/05-experiments-and-sources.md and video/sources.md.
import { clamp, lerp, rng } from './core.js';

const TAU = Math.PI * 2;
const hex = (v) => '#' + [v, v, v].map((x) => Math.round(x).toString(16).padStart(2, '0')).join('');

// ---------------------------------------------------------------- checker shadow (after Adelson, 1995)
// A board of light/dark tiles; a soft shadow multiplies everything under it by `shade`. With light = 200 and
// dark = 120 and shade = 0.6, a LIGHT tile in the shadow is 200 * 0.6 = 120: exactly the paint of a lit DARK tile.
// makeChecker() pre-renders the board once; draw() places it in an oblique view and can fade everything except
// the two test tiles to prove they are identical.
export function makeChecker({ n = 6, tile = 150, light = 200, dark = 120, shade = 0.6, A = [1, 4], B = [4, 2], shadow = { cx: 4.4, cy: 2.5, rx: 2.0, ry: 1.3, rot: -0.25, blur: 46 } } = {}) {
  const S = n * tile;
  const mk = () => { const c = document.createElement('canvas'); c.width = c.height = S; return c; };
  const board = mk(), g = board.getContext('2d');
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { g.fillStyle = hex((i + j) % 2 ? dark : light); g.fillRect(i * tile, j * tile, tile, tile); }
  // shadow: blurred ellipse, multiplied
  const sh = mk(), s = sh.getContext('2d');
  s.fillStyle = '#fff'; s.fillRect(0, 0, S, S);
  s.filter = `blur(${shadow.blur}px)`; s.fillStyle = hex(255 * shade);
  s.beginPath(); s.ellipse(shadow.cx * tile, shadow.cy * tile, shadow.rx * tile, shadow.ry * tile, shadow.rot, 0, TAU); s.fill(); s.filter = 'none';
  // make the plateau exact: a hard-edged core under the blur
  s.beginPath(); s.ellipse(shadow.cx * tile, shadow.cy * tile, shadow.rx * tile - shadow.blur * 1.6, shadow.ry * tile - shadow.blur * 1.6, shadow.rot, 0, TAU); s.fill();
  g.globalCompositeOperation = 'multiply'; g.drawImage(sh, 0, 0); g.globalCompositeOperation = 'source-over';
  const px = (t) => { const d = g.getImageData(t[0] * tile + tile / 2, t[1] * tile + tile / 2, 1, 1).data; return d[0]; };
  const va = px(A), vb = px(B);
  // the two test tiles get the exact same paint value (they already are within rounding; this removes even that)
  const same = hex(dark);
  g.fillStyle = same; g.fillRect(A[0] * tile, A[1] * tile, tile, tile); g.fillRect(B[0] * tile, B[1] * tile, tile, tile);
  // "only the two tiles" version
  const only = mk(), o = only.getContext('2d');
  o.fillStyle = same; o.fillRect(A[0] * tile, A[1] * tile, tile, tile); o.fillRect(B[0] * tile, B[1] * tile, tile, tile);
  return { board, only, S, tile, n, A, B, same, measured: { a: va, b: vb }, shadow };
}

// Oblique placement: board space -> screen. Returns the transform so callers can place labels.
export function checkerXform({ cx = 960, cy = 560, scale = 1, rot = Math.PI / 4, squash = 0.5 } = {}) {
  const c = Math.cos(rot) * scale, s = Math.sin(rot) * scale;
  return { a: c, b: s * squash, c: -s, d: c * squash, cx, cy };
}
export function checkerPoint(ch, xf, bx, by) {              // board coords (in tiles) -> screen px
  const x = bx * ch.tile - ch.S / 2, y = by * ch.tile - ch.S / 2;
  return [xf.cx + xf.a * x + xf.c * y, xf.cy + xf.b * x + xf.d * y];
}
export function drawChecker(g, ch, xf, { iso = 0, alpha = 1, slab = 38, bg = null } = {}) {
  g.save(); g.globalAlpha = alpha;
  // slab sides (gives the board thickness)
  const P = (bx, by) => checkerPoint(ch, xf, bx, by);
  const n = ch.n, c0 = P(0, n), c1 = P(n, n), c2 = P(n, 0);
  if (iso < 1) {
    g.globalAlpha = alpha * (1 - iso);
    g.fillStyle = '#3d4257'; g.beginPath(); g.moveTo(...c0); g.lineTo(...c1); g.lineTo(c1[0], c1[1] + slab); g.lineTo(c0[0], c0[1] + slab); g.closePath(); g.fill();
    g.fillStyle = '#2c3044'; g.beginPath(); g.moveTo(...c1); g.lineTo(...c2); g.lineTo(c2[0], c2[1] + slab); g.lineTo(c1[0], c1[1] + slab); g.closePath(); g.fill();
    g.setTransform(xf.a, xf.b, xf.c, xf.d, xf.cx, xf.cy);
    g.drawImage(ch.board, -ch.S / 2, -ch.S / 2);
  }
  g.globalAlpha = alpha;
  g.setTransform(xf.a, xf.b, xf.c, xf.d, xf.cx, xf.cy);
  g.drawImage(ch.only, -ch.S / 2, -ch.S / 2);
  g.restore();
}

// ---------------------------------------------------------------- lilac chaser (Hinton, 2005)
// 12 blurred magenta discs on mid-grey around a fixation cross; one disc is missing, and the gap steps round.
export function drawLilac(g, t, { cx = 960, cy = 540, R = 300, r = 62, n = 12, step = 0.1, color = [255, 90, 255], peak = 0.85, cross = true, show = 1, gap = true } = {}) {
  const k = gap ? Math.floor(t / step) % n : -1;
  for (let i = 0; i < n; i++) {
    if (i === k) continue;
    const a = (i / n) * TAU - Math.PI / 2, x = cx + R * Math.cos(a), y = cy + R * Math.sin(a);
    const gr = g.createRadialGradient(x, y, 0, x, y, r);
    const [cr, cg, cb] = color;
    gr.addColorStop(0, `rgba(${cr},${cg},${cb},${peak * show})`); gr.addColorStop(0.45, `rgba(${cr},${cg},${cb},${peak * 0.62 * show})`); gr.addColorStop(1, `rgba(${cr},${cg},${cb},0)`);
    g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill();
  }
  if (cross) drawCross(g, cx, cy, 16, 5, '#111');
}
export function drawCross(g, x, y, s = 16, w = 5, color = '#111') {
  g.save(); g.strokeStyle = color; g.lineWidth = w; g.lineCap = 'round';
  g.beginPath(); g.moveTo(x - s, y); g.lineTo(x + s, y); g.moveTo(x, y - s); g.lineTo(x, y + s); g.stroke(); g.restore();
}

// ---------------------------------------------------------------- spiral (motion aftereffect)
// Pre-rendered logarithmic spiral with soft edges; drawSpiral rotates it. Rotating one way it seems to pour
// inward, the other way outward.
export function makeSpiral({ size = 900, arms = 4, tight = 3.2, c0 = [18, 22, 44], c1 = [244, 241, 234] } = {}) {
  const c = document.createElement('canvas'); c.width = c.height = size; const g = c.getContext('2d');
  const img = g.createImageData(size, size), d = img.data, h = size / 2;
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const dx = x - h + 0.5, dy = y - h + 0.5, rr = Math.hypot(dx, dy), i = (y * size + x) * 4;
    if (rr > h) { d[i + 3] = 0; continue; }
    const th = Math.atan2(dy, dx);
    const v = 0.5 + 0.5 * Math.sin(arms * th + tight * Math.log(rr + 6) * arms);
    const s = clamp((v - 0.5) * 5 + 0.5);                                   // soft-edged stripes (anti-aliased)
    const edge = clamp((h - rr) / 3) * clamp(rr / 10);
    d[i] = lerp(c0[0], c1[0], s); d[i + 1] = lerp(c0[1], c1[1], s); d[i + 2] = lerp(c0[2], c1[2], s); d[i + 3] = 255 * edge;
  }
  g.putImageData(img, 0, 0); return c;
}
export function drawSpiral(g, sp, t, { cx = 960, cy = 540, rps = 0.6, scale = 1, alpha = 1 } = {}) {
  g.save(); g.globalAlpha = alpha; g.translate(cx, cy); g.rotate(t * rps * TAU); g.scale(scale, scale);
  g.drawImage(sp, -sp.width / 2, -sp.height / 2); g.restore();
}

export { TAU, hex };
