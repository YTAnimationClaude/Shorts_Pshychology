// Two-tone ("Mooney") pictures made in code: a tiny ray-marched 3D scene, lit by one sun through leaves,
// rendered once to a luminance map. From it come (1) the two-tone picture: blurred and cut at one gray level,
// so object edges and shadow edges look the same, and (2) the colour original: the same light and shadows in
// three flat tones per material, in the channel's palette. Pure functions: same input, same pixels.
//
//   const pic = renderScene('A');                    // { w, h, lum, mat }  (computed once, ~0.5 s)
//   drawTwoTone(g, pic, { x, y, size, level })      // ink / paper picture into a 2D context
//   drawColour(g, pic, { x, y, size })              // flat-tone colour original
//   drawMix(g, pic, { x, y, size, mix })            // 0 = two-tone, 1 = colour (cross-fade without a white flash)

const N = 420;            // internal resolution (square)

// ---------------------------------------------------------------- vector helpers
const v = (x, y, z) => [x, y, z];
const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const mul = (a, s) => [a[0] * s, a[1] * s, a[2] * s];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const len = (a) => Math.hypot(a[0], a[1], a[2]);
const norm = (a) => { const l = len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));

// ---------------------------------------------------------------- SDF primitives
function sdSphere(p, c, r) { return Math.hypot(p[0] - c[0], p[1] - c[1], p[2] - c[2]) - r; }
function sdEll(p, c, r) {   // ellipsoid (approximate, good enough for shading)
  const x = (p[0] - c[0]) / r[0], y = (p[1] - c[1]) / r[1], z = (p[2] - c[2]) / r[2];
  const k0 = Math.hypot(x, y, z), k1 = Math.hypot(x / r[0], y / r[1], z / r[2]);
  return k1 === 0 ? -Math.min(r[0], r[1], r[2]) : k0 * (k0 - 1) / k1;
}
function sdCap(p, a, b, r) {
  const pa = sub(p, a), ba = sub(b, a); const h = clamp(dot(pa, ba) / dot(ba, ba), 0, 1);
  return len(sub(pa, mul(ba, h))) - r;
}
function sdCapR(p, a, b, ra, rb) {   // capsule with different end radii
  const pa = sub(p, a), ba = sub(b, a); const h = clamp(dot(pa, ba) / dot(ba, ba), 0, 1);
  return len(sub(pa, mul(ba, h))) - (ra + (rb - ra) * h);
}
function smin(a, b, k) { const h = clamp(0.5 + 0.5 * (b - a) / k, 0, 1); return b + (a - b) * h - k * h * (1 - h); }

// ---------------------------------------------------------------- deterministic value noise
function hash(i, j, s) { let h = (i * 374761393 + j * 668265263 + s * 2147483647) | 0; h = (h ^ (h >>> 13)) * 1274126177 | 0; return ((h ^ (h >>> 16)) >>> 0) / 4294967295; }
function vnoise(x, y, s) {
  const i = Math.floor(x), j = Math.floor(y), fx = x - i, fy = y - j;
  const u = fx * fx * (3 - 2 * fx), w = fy * fy * (3 - 2 * fy);
  const a = hash(i, j, s), b = hash(i + 1, j, s), c = hash(i, j + 1, s), d = hash(i + 1, j + 1, s);
  return a + (b - a) * u + (c - a) * w + (a - b - c + d) * u * w;
}
function fbm(x, y, s) { return 0.6 * vnoise(x, y, s) + 0.3 * vnoise(x * 2.1, y * 2.1, s + 7) + 0.1 * vnoise(x * 4.3, y * 4.3, s + 13); }

// ---------------------------------------------------------------- scenes
// Each scene: object SDF (material 2), a ground (0) and a back wall (1), clutter (3), camera, sun, leaf pattern.
const SCENES = {};

// A: an elephant, side-on, walking left (the picture the video never explains until the end)
SCENES.A = {
  cam: { pos: v(-1.3, 1.9, -5.0), at: v(-0.1, 1.2, 0), fov: 0.42 },
  sun: norm(v(-0.75, 0.6, -0.3)), leaf: { scale: 0.9, cut: 0.47, soft: 0.05, seed: 11 }, wall: 2.4, wallAlbedo: 1.8,
  object(p) {
    let d = sdEll(p, v(0.35, 1.45, 0), v(1.15, 0.78, 0.7));                     // body
    d = smin(d, sdSphere(p, v(-0.85, 1.75, -0.05), 0.52), 0.25);              // head
    d = smin(d, sdCapR(p, v(-1.2, 1.7, -0.1), v(-1.5, 1.15, -0.15), 0.24, 0.16), 0.12);   // trunk
    d = smin(d, sdCapR(p, v(-1.5, 1.15, -0.15), v(-1.45, 0.55, -0.2), 0.16, 0.12), 0.06);
    d = smin(d, sdCapR(p, v(-1.45, 0.55, -0.2), v(-1.25, 0.38, -0.22), 0.12, 0.1), 0.05);
    d = Math.min(d, sdEll(p, v(-0.48, 1.68, -0.48), v(0.14, 0.55, 0.42)));    // near ear
    for (const [x, z] of [[-0.25, -0.35], [0.95, -0.35], [-0.15, 0.35], [1.05, 0.35]])   // legs
      d = smin(d, sdCapR(p, v(x, 1.2, z), v(x + 0.05, 0.12, z), 0.27, 0.24), 0.12);
    d = smin(d, sdCapR(p, v(1.45, 1.6, 0), v(1.62, 0.95, 0.02), 0.05, 0.03), 0.05);   // tail
    d = Math.min(d, sdCapR(p, v(-1.05, 1.42, -0.35), v(-1.32, 1.12, -0.5), 0.065, 0.03));  // tusk
    return d;
  },
  features(p) { return [sdSphere(p, v(-1.13, 1.86, -0.42), 0.06), 4]; },
  clutter(p) {
    let d = sdSphere(p, v(2.6, 0.3, 1.0), 0.9);
    d = Math.min(d, sdSphere(p, v(-2.9, 0.15, 0.8), 0.75));
    d = Math.min(d, sdEll(p, v(1.9, 0.12, -1.2), v(0.6, 0.25, 0.4)));
    return d;
  },
  colours: { 0: ['#C9A86A', '#8E7444', '#4E3E22'], 1: ['#3D6B4A', '#264A33', '#13281B'], 2: ['#B8C2D6', '#7D89A3', '#3D4660'], 3: ['#6E8F55', '#4B6739', '#25351C'], 4: ['#0A0F24', '#0A0F24', '#0A0F24'], 5: ['#F4F1EA', '#CFC9BC', '#8A8478'] },
};

// B: a teddy bear sitting, facing us (solved on the spot in chapter 1)
SCENES.B = {
  cam: { pos: v(0.5, 1.7, -4.4), at: v(0, 1.15, 0), fov: 0.46 },
  sun: norm(v(-0.8, 0.55, -0.25)), leaf: { scale: 1.0, cut: 0.5, soft: 0.05, seed: 31 }, wall: 1.6, wallAlbedo: 1.15,
  object(p) {
    let d = sdEll(p, v(0, 0.85, 0), v(0.62, 0.72, 0.5));                     // body
    d = smin(d, sdSphere(p, v(0, 1.82, -0.05), 0.5), 0.18);                   // head
    d = Math.min(d, sdSphere(p, v(-0.38, 2.22, 0), 0.19));                    // ears
    d = Math.min(d, sdSphere(p, v(0.38, 2.22, 0), 0.19));
    d = smin(d, sdEll(p, v(0, 1.68, -0.45), v(0.2, 0.15, 0.14)), 0.06);       // muzzle
    d = smin(d, sdCapR(p, v(-0.5, 1.2, -0.05), v(-0.78, 0.7, -0.3), 0.18, 0.16), 0.1);  // arms
    d = smin(d, sdCapR(p, v(0.5, 1.2, -0.05), v(0.78, 0.7, -0.3), 0.18, 0.16), 0.1);
    d = smin(d, sdCapR(p, v(-0.32, 0.35, -0.1), v(-0.42, 0.22, -0.7), 0.22, 0.2), 0.1); // legs forward
    d = smin(d, sdCapR(p, v(0.32, 0.35, -0.1), v(0.42, 0.22, -0.7), 0.22, 0.2), 0.1);
    return d;
  },
  features(p) {
    let d = sdSphere(p, v(-0.17, 1.93, -0.47), 0.07); d = Math.min(d, sdSphere(p, v(0.17, 1.93, -0.47), 0.07));
    d = Math.min(d, sdEll(p, v(0, 1.74, -0.58), v(0.09, 0.06, 0.05)));
    const mz = sdEll(p, v(0, 1.68, -0.45), v(0.205, 0.155, 0.145));
    return d < mz ? [d, 4] : [mz, 5];
  },
  clutter(p) {
    let d = sdSphere(p, v(-1.8, 0.35, 0.6), 0.6);
    d = Math.min(d, sdEll(p, v(1.7, 0.25, 0.3), v(0.5, 0.5, 0.5)));
    return d;
  },
  colours: { 0: ['#D9C9A3', '#A08E66', '#574A30'], 1: ['#5B4E7A', '#3D3355', '#211B30'], 2: ['#E0A060', '#A86E36', '#5E3A17'], 3: ['#4F8F8A', '#336360', '#183533'], 4: ['#0A0F24', '#0A0F24', '#0A0F24'], 5: ['#F6D9B0', '#D9A877', '#8E6238'] },
};

function sceneSDF(S, p) {
  const o = S.object(p), c = S.clutter(p), g = p[1], w = S.wall - p[2];
  let d = o, m = 2;
  if (S.features) { const [fd, fm] = S.features(p); if (fd < d + 0.002) { d = Math.min(d, fd); m = fm; } }
  if (c < d) { d = c; m = 3; }
  if (g < d) { d = g; m = 0; }
  if (w < d) { d = w; m = 1; }
  return [d, m];
}
function normalAt(S, p) {
  const e = 0.002, f = (q) => sceneSDF(S, q)[0];
  return norm(v(f(add(p, v(e, 0, 0))) - f(sub(p, v(e, 0, 0))), f(add(p, v(0, e, 0))) - f(sub(p, v(0, e, 0))), f(add(p, v(0, 0, e))) - f(sub(p, v(0, 0, e)))));
}
function shadow(S, p, L) {
  let t = 0.03;
  for (let i = 0; i < 48; i++) { const h = sceneSDF(S, add(p, mul(L, t)))[0]; if (h < 0.002) return 0; t += Math.max(h, 0.02); if (t > 8) break; }
  return 1;
}
function leaf(S, p) {   // sunlight through leaves: a pattern fixed in the sun's frame, so it falls across everything
  const L = S.sun, up = Math.abs(L[1]) > 0.9 ? v(1, 0, 0) : v(0, 1, 0);
  const a = norm(cross(up, L)), b = cross(L, a);
  const x = dot(p, a) * S.leaf.scale, y = dot(p, b) * S.leaf.scale;
  const n = fbm(x, y, S.leaf.seed);
  return clamp((n - S.leaf.cut) / S.leaf.soft + 0.5, 0, 1);
}

const cache = {};
export function renderScene(name) {
  if (cache[name]) return cache[name];
  const S = SCENES[name]; const { pos, at, fov } = S.cam;
  const fw = norm(sub(at, pos)), rt = norm(cross(v(0, 1, 0), fw)), up = cross(fw, rt);
  const lum = new Float32Array(N * N), mat = new Uint8Array(N * N);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const u = (i + 0.5) / N * 2 - 1, w = 1 - (j + 0.5) / N * 2;
    const dir = norm(add(fw, add(mul(rt, u * fov), mul(up, w * fov))));
    let t = 0, hit = false, m = 1;
    for (let k = 0; k < 110; k++) { const [d, mm] = sceneSDF(S, add(pos, mul(dir, t))); if (d < 0.0015) { hit = true; m = mm; break; } t += d; if (t > 30) break; }
    let l = 0.1;
    if (hit) {
      const p = add(pos, mul(dir, t)), n = normalAt(S, p);
      const diff = Math.max(0, dot(n, S.sun));
      const lit = diff > 0 ? shadow(S, add(p, mul(n, 0.004)), S.sun) * (m === 2 || m >= 4 ? 1 : leaf(S, p)) : 0;
      l = (0.12 + 0.88 * diff * lit) * (m === 4 ? 0.1 : m === 1 ? S.wallAlbedo : 1);
    }
    lum[j * N + i] = l; mat[j * N + i] = m;
  }
  return (cache[name] = { w: N, h: N, lum, mat });
}

// separable box-blur x3 (≈ gaussian)
function blur(src, w, h, r) {
  let a = Float32Array.from(src), b = new Float32Array(src.length);
  for (let pass = 0; pass < 3; pass++) {
    for (let y = 0; y < h; y++) { let s = 0; for (let x = -r; x <= r; x++) s += a[y * w + clamp(x, 0, w - 1)]; for (let x = 0; x < w; x++) { b[y * w + x] = s / (2 * r + 1); s += a[y * w + clamp(x + r + 1, 0, w - 1)] - a[y * w + clamp(x - r, 0, w - 1)]; } }
    for (let x = 0; x < w; x++) { let s = 0; for (let y = -r; y <= r; y++) s += b[clamp(y, 0, h - 1) * w + x]; for (let y = 0; y < h; y++) { a[y * w + x] = s / (2 * r + 1); s += b[clamp(y + r + 1, 0, h - 1) * w + x] - b[clamp(y - r, 0, h - 1) * w + x]; } }
  }
  return a;
}
const blurCache = {};
function blurred(pic, r) { const k = pic.lum.length + ':' + r + ':' + pic.lum[1234]; return blurCache[k] || (blurCache[k] = blur(pic.lum, pic.w, pic.h, r)); }

function sample(arr, w, h, fx, fy) {   // bilinear
  const x = clamp(fx, 0, w - 1.001), y = clamp(fy, 0, h - 1.001), i = Math.floor(x), j = Math.floor(y), a = x - i, b = y - j;
  const p = arr[j * w + i], q = arr[j * w + i + 1], r = arr[(j + 1) * w + i], s = arr[(j + 1) * w + i + 1];
  return p * (1 - a) * (1 - b) + q * a * (1 - b) + r * (1 - a) * b + s * a * b;
}
function hex(c) { return [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)]; }
const INK = hex('#070B1C'), PAPER = hex('#F4F1EA');

// Pixel buffers are cached per (picture, size): drawing is then one putImageData / drawImage per frame.
const bufCache = new Map();
function buffers(name, pic, size, level, blurR) {
  const key = `${name}|${size}|${level}|${blurR}`;
  if (bufCache.has(key)) return bufCache.get(key);
  const bl = blurred(pic, blurR);
  const two = new OffscreenCanvas(size, size), col = new OffscreenCanvas(size, size);
  const it = new ImageData(size, size), ic = new ImageData(size, size);
  const S = SCENES[name]; const pal = {}; for (const k in S.colours) pal[k] = S.colours[k].map(hex);
  const sc = pic.w / size;
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const fx = (x + 0.5) * sc - 0.5, fy = (y + 0.5) * sc - 0.5, o = (y * size + x) * 4;
    const b = sample(bl, pic.w, pic.h, fx, fy);
    const c = b > level ? PAPER : INK; it.data[o] = c[0]; it.data[o + 1] = c[1]; it.data[o + 2] = c[2]; it.data[o + 3] = 255;
    const l = sample(pic.lum, pic.w, pic.h, fx, fy), m = pic.mat[clamp(Math.round(fy), 0, pic.h - 1) * pic.w + clamp(Math.round(fx), 0, pic.w - 1)];
    const band = l > 0.55 ? 0 : l > 0.3 ? 1 : 2; const cc = pal[m][band];
    ic.data[o] = cc[0]; ic.data[o + 1] = cc[1]; ic.data[o + 2] = cc[2]; ic.data[o + 3] = 255;
  }
  two.getContext('2d').putImageData(it, 0, 0); col.getContext('2d').putImageData(ic, 0, 0);
  const r = { two, col }; bufCache.set(key, r); return r;
}

export const TWO_TONE = { level: { A: 0.4, B: 0.4 }, blur: 3 };   // level = luminance cut (0..1) on the blurred render

export function drawTwoTone(g, name, { x = 0, y = 0, size = 760, level = null, blurR = null } = {}) {
  const b = buffers(name, renderScene(name), size, level ?? TWO_TONE.level[name], blurR ?? TWO_TONE.blur);
  g.drawImage(b.two, x, y);
}
export function drawColour(g, name, { x = 0, y = 0, size = 760 } = {}) {
  const b = buffers(name, renderScene(name), size, TWO_TONE.level[name], TWO_TONE.blur);
  g.drawImage(b.col, x, y);
}
// Cross-fade: mix 0 = two-tone, 1 = colour original. Never passes through white.
export function drawMix(g, name, { x = 0, y = 0, size = 760, mix = 0 } = {}) {
  const b = buffers(name, renderScene(name), size, TWO_TONE.level[name], TWO_TONE.blur);
  g.save(); g.globalAlpha = 1; g.drawImage(b.two, x, y); g.globalAlpha = clamp(mix, 0, 1); g.drawImage(b.col, x, y); g.restore();
}
export const SCENE_NAMES = Object.keys(SCENES);
