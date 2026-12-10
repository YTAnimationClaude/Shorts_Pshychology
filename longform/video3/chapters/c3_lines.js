// Chapter 3 (Color 2 / 6): a few lines of colour on a gray picture.
// A flat still life (bowl of apples and an orange, a mug, a potted plant) is drawn in TRUE colours on a canvas at 2x,
// then turned into its gray version (every pixel R = G = B = Rec.709 luma) and a separate "lines" canvas: a grid of
// 9 px lines every 44 px whose pixels take the true colour under them (chroma boosted 1.3x). Everything between the
// lines is the gray canvas, so it is exactly gray. g4 zooms into an apple and a picker reads a gap pixel; g5 takes the
// lines away; g6 splits a picture into sharp brightness + blurry colour, then shows the lines "spread out" into a
// whole shape (computed: luma of the gray picture + blurred chroma of the lines alone); g7 the 2 x 2 block of video
// colour storage; g8 the bridge.
import { C, el, svg, clamp } from '/engine/js/core.js';
import { background, keyPhrase, tag, Lobe, fx, svgLayer, camera, label, arrow, place, rings } from '/engine/js/kit.js';
import { luma, boxBlur, mkCanvas, picker, rgbStr } from './lib/c3c4.js';

const TAU = Math.PI * 2;
export const PW = 1160, PH = 680, S = 2;                // picture size in stage px, and its native supersampling
const NW = PW * S, NH = PH * S;
export const PITCH = 34, LW = 9, OFF = 10, BOOST = 1.5;  // the grid, in picture px
const inLine = (u) => (((u - OFF) % PITCH) + PITCH) % PITCH < LW;
const PX0 = 240, PY0 = 150;                              // picture's top-left on the stage

// ---------------------------------------------------------------- the still life (picture coordinates)
function ell(g, x, y, rx, ry, rot, fill) { g.fillStyle = fill; g.beginPath(); g.ellipse(x, y, rx, ry, rot, 0, TAU); g.fill(); }
function fruit(g, cx, cy, r, base, dark, lite, kind) {
  g.save(); g.beginPath(); g.arc(cx, cy, r, 0, TAU); g.clip();
  g.fillStyle = dark; g.fillRect(cx - r, cy - r, 2 * r, 2 * r);
  g.fillStyle = base; g.beginPath(); g.arc(cx - 9, cy - 10, r * 0.95, 0, TAU); g.fill();
  g.restore();
  ell(g, cx - r * 0.45, cy - r * 0.45, r * 0.2, r * 0.12, -0.75, lite);
  if (kind === 'apple') {
    g.strokeStyle = '#6B3E1E'; g.lineWidth = 8; g.lineCap = 'round';
    g.beginPath(); g.moveTo(cx + 2, cy - r + 10); g.quadraticCurveTo(cx + 4, cy - r - 10, cx + 12, cy - r - 22); g.stroke();
    ell(g, cx + 30, cy - r - 10, 22, 10, -0.45, '#3E9E4C');
  } else {
    ell(g, cx + 8, cy - r + 12, 7, 5, 0, '#B65A0E');
  }
}
export function stillLife(g) {
  // wall with a soft patch of window light
  g.fillStyle = '#76A8D8'; g.fillRect(0, 0, PW, PH);
  g.fillStyle = '#8AB8E2'; g.beginPath(); g.roundRect(560, -60, 620, 420, 60); g.fill();
  // table
  g.fillStyle = '#C88D52'; g.fillRect(0, 450, PW, 150);
  g.fillStyle = '#DBA46C'; g.fillRect(0, 450, PW, 10);
  g.fillStyle = '#93602F'; g.fillRect(0, 600, PW, 80);
  // contact shadows
  ell(g, 182, 512, 96, 14, 0, 'rgba(70,40,15,.38)');
  ell(g, 566, 552, 232, 20, 0, 'rgba(70,40,15,.38)');
  ell(g, 962, 524, 100, 14, 0, 'rgba(70,40,15,.38)');
  // plant: leaves, then the pot
  const leaves = [[96, 330, 22, 84, -0.95, '#2F8540'], [258, 330, 22, 84, 0.95, '#2F8540'], [122, 280, 25, 108, -0.5, '#3E9E4C'],
    [232, 280, 25, 108, 0.5, '#3E9E4C'], [176, 250, 27, 125, 0, '#2F8540'], [148, 232, 20, 98, -0.22, '#4DB35A'], [206, 236, 20, 96, 0.24, '#4DB35A']];
  for (const [x, y, rx, ry, rot, f] of leaves) ell(g, x, y, rx, ry, rot, f);
  g.fillStyle = '#C8613A'; g.beginPath(); g.moveTo(112, 392); g.lineTo(242, 392); g.lineTo(224, 512); g.lineTo(130, 512); g.closePath(); g.fill();
  g.fillStyle = '#A64A2B'; g.beginPath(); g.moveTo(194, 392); g.lineTo(242, 392); g.lineTo(224, 512); g.lineTo(184, 512); g.closePath(); g.fill();
  g.fillStyle = '#DD7A52'; g.beginPath(); g.roundRect(100, 368, 154, 34, 9); g.fill();
  // bowl back, fruit, bowl front
  ell(g, 560, 430, 210, 40, 0, '#213E86');
  fruit(g, 566, 358, 72, '#F28A1C', '#C9620C', '#FFB45A', 'orange');
  fruit(g, 474, 398, 76, '#D4242D', '#A3141E', '#F2615C', 'apple');
  fruit(g, 655, 392, 76, '#D4242D', '#A3141E', '#F2615C', 'apple');
  const front = new Path2D(); front.moveTo(770, 430); front.ellipse(560, 430, 210, 40, 0, 0, Math.PI); front.bezierCurveTo(350, 520, 450, 548, 560, 548); front.bezierCurveTo(670, 548, 770, 520, 770, 430); front.closePath();
  g.fillStyle = '#3A64C2'; g.fill(front);
  g.save(); g.clip(front); ell(g, 830, 520, 170, 220, 0, '#2C4FA0'); g.restore();
  g.strokeStyle = '#6A90E0'; g.lineWidth = 10; g.beginPath(); g.ellipse(560, 430, 210, 40, 0, 0.15, Math.PI - 0.15); g.stroke();
  g.fillStyle = '#2C4FA0'; g.beginPath(); g.roundRect(498, 540, 124, 16, 6); g.fill();
  // mug
  g.strokeStyle = '#D9A624'; g.lineWidth = 20; g.beginPath(); g.arc(1012, 440, 38, -Math.PI / 2, Math.PI / 2); g.stroke();
  const body = new Path2D(); body.roundRect(880, 360, 132, 162, [0, 0, 24, 24]);
  g.fillStyle = '#F2BF2F'; g.fill(body);
  g.save(); g.clip(body); g.fillStyle = '#D3A020'; g.fillRect(968, 340, 60, 200); g.restore();
  ell(g, 946, 360, 66, 14, 0, '#F8D45E'); ell(g, 946, 362, 54, 10, 0, '#5A3A1C');
}

// ---------------------------------------------------------------- the three canvases (true, gray, lines) at 2x
export function buildPictures() {
  const col = mkCanvas(NW, NH);
  col.g.scale(S, S); col.g.save(); col.g.beginPath(); col.g.roundRect(0, 0, PW, PH, 26); col.g.clip(); stillLife(col.g); col.g.restore();
  const src = col.g.getImageData(0, 0, NW, NH).data;
  const gray = mkCanvas(NW, NH), lines = mkCanvas(NW, NH);
  const gd = gray.g.createImageData(NW, NH), ld = lines.g.createImageData(NW, NH);
  const Y = new Float32Array(NW * NH);
  const vx = new Uint8Array(NW), vy = new Uint8Array(NH);
  for (let x = 0; x < NW; x++) vx[x] = inLine((x + 0.5) / S);
  for (let y = 0; y < NH; y++) vy[y] = inLine((y + 0.5) / S);
  for (let y = 0, i = 0; y < NH; y++) for (let x = 0; x < NW; x++, i++) {
    const o = i * 4, r = src[o], g = src[o + 1], b = src[o + 2], a = src[o + 3];
    const l = luma(r, g, b); Y[i] = l;
    gd.data[o] = gd.data[o + 1] = gd.data[o + 2] = l; gd.data[o + 3] = a;
    if (vx[x] || vy[y]) {
      ld.data[o] = clamp(Math.round(l + BOOST * (r - l)), 0, 255); ld.data[o + 1] = clamp(Math.round(l + BOOST * (g - l)), 0, 255);
      ld.data[o + 2] = clamp(Math.round(l + BOOST * (b - l)), 0, 255); ld.data[o + 3] = a;
    }
  }
  gray.g.putImageData(gd, 0, 0); lines.g.putImageData(ld, 0, 0);
  return { col, gray, lines, src, gd: gd.data, ld: ld.data, Y };
}

// Rec.709 Y'CbCr (unscaled): Cb = (B - Y)/1.8556, Cr = (R - Y)/1.5748
const toRGB = (y, cb, cr) => [y + 1.5748 * cr, y - 0.1873 * cb - 0.4681 * cr, y + 1.8556 * cb].map((v) => clamp(Math.round(v), 0, 255));

// small versions for g6: sharp gray, blurry colour, and the two combined
function equationImages(P, w, h) {
  const sm = mkCanvas(w, h); sm.g.imageSmoothingQuality = 'high'; sm.g.drawImage(P.col.cv, 0, 0, w, h);
  const d = sm.g.getImageData(0, 0, w, h).data, n = w * h;
  const Yc = new Float32Array(n), Cb = new Float32Array(n), Cr = new Float32Array(n), R = new Float32Array(n), G = new Float32Array(n), B = new Float32Array(n);
  for (let i = 0; i < n; i++) { const r = d[i * 4], g = d[i * 4 + 1], b = d[i * 4 + 2]; const y = 0.2126 * r + 0.7152 * g + 0.0722 * b; Yc[i] = y; Cb[i] = (b - y) / 1.8556; Cr[i] = (r - y) / 1.5748; R[i] = r; G[i] = g; B[i] = b; }
  const rad = Math.round(w / 40);
  boxBlur(R, w, h, rad); boxBlur(G, w, h, rad); boxBlur(B, w, h, rad); boxBlur(Cb, w, h, rad); boxBlur(Cr, w, h, rad);
  const out = ['gray', 'blur', 'sum'].map(() => mkCanvas(w, h));
  const ds = out.map((o) => o.g.createImageData(w, h));
  for (let i = 0; i < n; i++) {
    const o = i * 4, a = d[o + 3];
    const l = Math.round(Yc[i]); ds[0].data.set([l, l, l, a], o);
    ds[1].data.set([Math.round(R[i]), Math.round(G[i]), Math.round(B[i]), a], o);
    ds[2].data.set([...toRGB(Yc[i], Cb[i], Cr[i]), a], o);
  }
  out.forEach((c, k) => c.g.putImageData(ds[k], 0, 0));
  return out.map((o) => o.cv);
}

// g6 second half: a crop of the lined picture, and what "spreading" the line colour does (luma + blurred line chroma)
function spreadImages(P, cx0, cy0, cw, ch) {
  const x0 = cx0 * S, y0 = cy0 * S, w = cw * S, h = ch * S, n = w * h;
  const lined = mkCanvas(w, h), fill = mkCanvas(w, h);
  const ld = lined.g.createImageData(w, h), fd = fill.g.createImageData(w, h);
  const Yv = new Float32Array(n), M = new Float32Array(n), Cb = new Float32Array(n), Cr = new Float32Array(n);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = y * w + x, j = ((y0 + y) * NW + (x0 + x)) * 4;
    const isL = P.ld[j + 3] > 0;
    const r = isL ? P.ld[j] : P.gd[j], g = isL ? P.ld[j + 1] : P.gd[j + 1], b = isL ? P.ld[j + 2] : P.gd[j + 2];
    ld.data.set([r, g, b, 255], i * 4);
    const yy = P.Y[(y0 + y) * NW + (x0 + x)]; Yv[i] = yy;
    if (isL) { M[i] = 1; const ly = 0.2126 * r + 0.7152 * g + 0.0722 * b; Cb[i] = (b - ly) / 1.8556 / BOOST; Cr[i] = (r - ly) / 1.5748 / BOOST; }
  }
  const rad = Math.round(PITCH * S * 0.28);
  boxBlur(M, w, h, rad); boxBlur(Cb, w, h, rad); boxBlur(Cr, w, h, rad);
  for (let i = 0; i < n; i++) { const m = Math.max(M[i], 1e-3); fd.data.set([...toRGB(Yv[i], Cb[i] / m, Cr[i] / m), 255], i * 4); }
  lined.g.putImageData(ld, 0, 0); fill.g.putImageData(fd, 0, 0);
  return [lined.cv, fill.cv];
}

// a canvas shown at a given CSS size inside a rounded, shadowed frame centred on (x, y)
function framed(parent, cv, x, y, w, h, radius = 22) {
  const f = el('div', '', { width: w + 'px', height: h + 'px', borderRadius: radius + 'px', overflow: 'hidden', background: C.ink3, boxShadow: '0 26px 50px rgba(2,4,14,.5), 0 5px 0 rgba(2,4,14,.35)' });
  const list = Array.isArray(cv) ? cv : [cv];
  for (const c of list) { Object.assign(c.style, { position: 'absolute', left: '0px', top: '0px', width: w + 'px', height: h + 'px' }); f.appendChild(c); }
  parent.appendChild(f); place(f, x, y); return f;
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx, { fixed: 0 });
  const pic = ctx.layer('pic', 10), world = ctx.layer('world', 12), lobeL = ctx.layer('lobe', 15), ui = ctx.layer('ui', 20);
  for (const l of [pic, world, lobeL, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);
  const cam = camera(pic);

  const t2 = tag(ui, 'Color 2 / 6'); fx.fadeIn(tl, t2, 0.2, 0.4); fx.fadeOut(tl, t2, cue('g4:zoom') - 0.2, 0.25); tl.to(t2, { autoAlpha: 1, duration: 0.3, ease: 'none' }, cue('g5') + 0.9); fx.fadeOut(tl, t2, cue('g6') - 0.3, 0.3);

  // ------------------------------------------------------------ the picture
  const P = buildPictures();
  const wrap = el('div', 'abs', { width: PW + 'px', height: PH + 'px', borderRadius: '26px', boxShadow: '0 34px 60px rgba(2,4,14,.5), 0 6px 0 rgba(2,4,14,.35)', background: '#7F7F7F' });
  for (const c of [P.gray.cv, P.lines.cv]) { Object.assign(c.style, { position: 'absolute', left: '0px', top: '0px', width: PW + 'px', height: PH + 'px' }); wrap.appendChild(c); }
  pic.appendChild(wrap); gsap.set(wrap, { x: PX0, y: PY0, transformOrigin: '50% 50%' });
  fx.in(tl, wrap, 0.25, { dur: 0.45, from: 0.85 }); ctx.sfx('swish', 0.25, { gain: 0.4 });
  fx.out(tl, wrap, cue('g6') - 0.25);

  // lines draw on along a diagonal sweep (pure function of t), fade away at g5
  const L0 = cue('g2:lines') - 0.15, LD = 1.2;
  ctx.onFrame((t) => {
    const p = clamp((t - L0) / LD); const e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
    const k = 360, xr = -k + (PW + 2 * k) * e;
    P.lines.cv.style.clipPath = p >= 1 ? 'none' : `polygon(0px 0px, ${(xr + k).toFixed(1)}px 0px, ${xr.toFixed(1)}px ${PH}px, 0px ${PH}px)`;
  });
  ctx.sfx('shimmer', L0 + 0.1, { gain: 0.45 });
  fx.fadeOut(tl, P.lines.cv, cue('g5:away') - 0.1, 0.6); ctx.sfx('wipe', cue('g5:away') - 0.1, { gain: 0.35 });

  // ------------------------------------------------------------ Lobe
  const lobe = Lobe(lobeL, { x: 1645, y: 640, size: 230 }); lobe.idle(ctx); lobe.look(-0.8, -0.1);
  fx.in(tl, lobe, 0.5, { dur: 0.4 });
  [2.1, 5.4, 9.6, 13.9, 17.2].forEach((b) => lobe.blink(tl, b));
  lobe.lookTo(tl, cue('g1:plant') - 0.1, -1, -0.4); lobe.lookTo(tl, cue('g1:cup') - 0.1, -0.5, -0.1);
  lobe.lookTo(tl, cue('g2:lines'), -0.8, 0); lobe.surprise(tl, cue('g2:lines') + 0.9, 0.6);
  lobe.lookTo(tl, cue('g3:Red') - 0.1, -0.9, -0.1); lobe.lookTo(tl, cue('g3:green') - 0.1, -1, -0.5);
  fx.out(tl, lobe, cue('g4') - 0.1);

  // ------------------------------------------------------------ g1: a gray picture
  const objRing = svgLayer(world);
  const rg = rings(objRing, [[PX0 + 565, PY0 + 470], [PX0 + 950, PY0 + 440], [PX0 + 176, PY0 + 300]], { color: C.sun, width: 8 });
  fx.rings(tl, [rg[0]], cue('g1:bowl') - 0.05, { r1: 60, r2: 190, dur: 0.7 });
  fx.rings(tl, [rg[1]], cue('g1:cup') - 0.05, { r1: 50, r2: 150, dur: 0.6 });
  fx.rings(tl, [rg[2]], cue('g1:plant') - 0.05, { r1: 60, r2: 190, dur: 0.7 });
  const kpY = 900;
  const allGray = keyPhrase(world, 'All *gray*', { x: 820, y: kpY, size: 84 });
  fx.in(tl, allGray, cue('g1:All') - 0.12); fx.out(tl, allGray, cue('g2') - 0.1);

  // ------------------------------------------------------------ g2: lines of colour
  const few = keyPhrase(world, 'A few *lines*', { x: 820, y: kpY, size: 84 });
  fx.in(tl, few, cue('g2:few') - 0.12); fx.out(tl, few, cue('g2.end') + 0.2);

  // ------------------------------------------------------------ g3: it looks like a colour picture
  const colPic = keyPhrase(world, 'A *color* picture?', { x: 820, y: kpY, size: 84 });
  fx.in(tl, colPic, cue('g3:color') - 0.15); fx.out(tl, colPic, cue('g4') - 0.25);
  const lab = (text, x, y, at) => { const n = keyPhrase(world, text, { x, y, size: 58 }); fx.in(tl, n, at, { dur: 0.32 }); fx.out(tl, n, cue('g4') - 0.25); ctx.sfx('pop', at, { gain: 0.35, pitch: 3 }); return n; };
  lab('~Red~ ~apples~', PX0 + 565, PY0 + 632, cue('g3:Red') - 0.12);
  lab('~An~ ~orange~', PX0 + 566, PY0 + 236, cue('g3:orange') - 0.15);
  lab('~Green~ ~plant~', PX0 + 182, PY0 + 74, cue('g3:green') - 0.12);

  // ------------------------------------------------------------ g4: zoom into the right apple, pick a gap
  const AX = 655, AY = 392, ZS = 3.2;
  const zIn = cue('g4:zoom') - 0.15, zOut = cue('g5') - 0.05;
  cam.to(tl, zIn, { x: PX0 + AX, y: PY0 + AY, scale: ZS }, 1.1);
  cam.to(tl, zOut, { x: 960, y: 540, scale: 1 }, 1.0);
  ctx.sfx('whoosh', zIn + 0.1, { gain: 0.5 }); ctx.sfx('whoosh', zOut + 0.05, { gain: 0.4 });
  const toScreen = (px, py) => [960 + (PX0 + px - (PX0 + AX)) * ZS, 540 + (PY0 + py - (PY0 + AY)) * ZS];
  // gap centres sit at OFF + LW + (PITCH - LW) / 2 + k * PITCH
  const gc = (k) => OFF + LW + (PITCH - LW) / 2 + k * PITCH;
  const kx = Math.round((AX - gc(0)) / PITCH), ky = Math.round((AY - gc(0)) / PITCH);
  const gx = gc(kx), gy = gc(ky);                         // a gap centre on flat apple red in the true picture
  const lineY = OFF + ky * PITCH + LW / 2;                // the horizontal line just above it
  const pix = (px, py, arr) => { const j = (Math.floor(py * S) * NW + Math.floor(px * S)) * 4; return [arr[j], arr[j + 1], arr[j + 2]]; };
  const gapRGB = pix(gx, gy, P.gd);
  const lineX = OFF + (kx + 1) * PITCH + LW / 2, lineY2 = gc(ky + 1);
  const lineRGB = pix(lineX, lineY2, P.ld);     // a pixel on the horizontal line just above
  // look between the lines: rings in four gaps
  const gapRings = svgLayer(ui);
  const gpts = [[gc(kx - 1), gc(ky - 1)], [gc(kx + 1), gc(ky - 1)], [gc(kx - 1), gc(ky + 1)], [gc(kx + 1), gc(ky + 1)]].map(([x, y]) => toScreen(x, y));
  const gr = rings(gapRings, gpts, { color: C.sun, width: 8 });
  fx.rings(tl, gr, cue('g4:between') - 0.1, { r1: 20, r2: 64, stagger: 0.1, dur: 0.6 });
  const [sx, sy] = toScreen(gx, gy);
  const pk1 = picker(ui, { x: sx, y: sy, sx: 1420, sy: 250, rgb: gapRGB });
  pk1.show(tl, cue('g4:Every') - 0.1); ctx.sfx('tick', cue('g4:Every'), { gain: 0.5 });
  const [lx, ly] = toScreen(lineX, lineY2);
  const pk2 = picker(ui, { x: lx, y: ly, sx: 1420, sy: 830, rgb: lineRGB });
  pk2.show(tl, cue('g4:only') - 0.2); ctx.sfx('tick', cue('g4:only') - 0.1, { gain: 0.5, pitch: 3 });
  pk1.hide(tl, zOut - 0.25); pk2.hide(tl, zOut - 0.25);
  const still = keyPhrase(ui, 'Still *gray*', { x: 620, y: 860, size: 96 });
  fx.in(tl, still, cue('g4:still') - 0.12); fx.out(tl, still, cue('g4:The#2') - 0.12);
  const only = keyPhrase(ui, 'Only in the *lines*', { x: 620, y: 220, size: 96 });
  fx.in(tl, only, cue('g4:only') - 0.12); fx.out(tl, only, zOut - 0.2);

  // ------------------------------------------------------------ g5: lines away, gray again
  const again = keyPhrase(world, 'Gray *again*', { x: 820, y: kpY, size: 84 });
  fx.in(tl, again, cue('g5:black') - 0.15); fx.out(tl, again, cue('g6') - 0.25);
  tl.set(lobe, { x: 1645, y: 640 }, cue('g5') - 0.2); fx.in(tl, lobe, cue('g5:lines'), { dur: 0.4 });
  lobe.lookTo(tl, cue('g5:lines'), -0.9, 0); lobe.blink(tl, cue('g5:black') + 0.2);
  fx.out(tl, lobe, cue('g6') - 0.25);

  // ------------------------------------------------------------ g6a: brightness sharp + colour blurry = what you see
  const EW = 480, EH = Math.round(EW * PH / PW), EY = 430;
  const [cGray, cBlur, cSum] = equationImages(P, EW, EH);
  const ex = [370, 960, 1550];
  const pa = framed(world, cGray, ex[0], EY, EW, EH), pb = framed(world, cBlur, ex[1], EY, EW, EH), pc = framed(world, cSum, ex[2], EY, EW, EH);
  const sign = (t, x) => label(world, t, { x, y: EY, size: 110, cls: 't-display', color: C.paper });
  const plus = sign('+', 665), eq = sign('=', 1255);
  const la = label(world, 'BRIGHTNESS', { x: ex[0], y: EY + EH / 2 + 62, size: 50, color: C.cyan, cls: 't-display' });
  const lb = label(world, 'COLOR', { x: ex[1], y: EY + EH / 2 + 62, size: 50, color: C.cyan, cls: 't-display' });
  const lc = label(world, 'WHAT YOU SEE', { x: ex[2], y: EY + EH / 2 + 62, size: 50, color: C.cyan, cls: 't-display' });
  const eqOut = cue('g6:lines') - 0.45;
  const aIn = cue('g6:brightness') - 0.2, bIn = cue('g6:color') - 0.2, cIn = cue('g6:blurry') - 0.1;
  fx.in(tl, pa, aIn); fx.in(tl, la, aIn + 0.1); ctx.sfx('pop', aIn, { gain: 0.4 });
  fx.in(tl, plus, bIn - 0.1); fx.in(tl, pb, bIn); fx.in(tl, lb, bIn + 0.1); ctx.sfx('pop', bIn, { gain: 0.4, pitch: 2 });
  fx.in(tl, eq, cIn - 0.1); fx.in(tl, pc, cIn); fx.in(tl, lc, cIn + 0.1); ctx.sfx('pop', cIn, { gain: 0.4, pitch: 4 });
  const fine = keyPhrase(world, 'Brightness: *sharp*', { x: 960, y: 860, size: 84 });
  fx.in(tl, fine, cue('g6:fine') - 0.15); fx.out(tl, fine, cue('g6:but') - 0.05);
  const broad = keyPhrase(world, 'Color: *blurry*', { x: 960, y: 860, size: 84 });
  fx.in(tl, broad, cue('g6:broad') - 0.1); fx.out(tl, broad, eqOut);
  for (const n of [pa, pb, pc, plus, eq, la, lb, lc]) fx.out(tl, n, eqOut);

  // ------------------------------------------------------------ g6b: a few lines, spread out, paint a whole shape
  const CX0 = 370, CY0 = 270, CW = 440, CH = 290, DW = 620, DH = Math.round(DW * CH / CW);
  const [cvLined, cvFill] = spreadImages(P, CX0, CY0, CW, CH);
  const cvLined2 = mkCanvas(cvLined.width, cvLined.height); cvLined2.g.drawImage(cvLined, 0, 0);
  const SY = 430;
  const sl = framed(world, cvLined, 520, SY, DW, DH), sr = framed(world, [cvLined2.cv, cvFill], 1400, SY, DW, DH);
  const sIn = cue('g6:lines') - 0.2;
  fx.in(tl, sl, sIn); ctx.sfx('pop', sIn, { gain: 0.4 });
  const lsl = label(world, 'ON SCREEN', { x: 520, y: SY + DH / 2 + 60, size: 50, color: C.cyan, cls: 't-display' });
  const lsr = label(world, 'YOUR BRAIN', { x: 1400, y: SY + DH / 2 + 60, size: 50, color: C.cyan, cls: 't-display' });
  fx.in(tl, lsl, sIn + 0.1);
  const spAt = cue('g6:spread') - 0.25;
  fx.in(tl, sr, spAt - 0.25); fx.in(tl, lsr, spAt - 0.15);
  const arrS = svgLayer(world); const ar = arrow(arrS, 860, SY, 1060, SY, { color: C.sun, width: 10, bend: 0 });
  gsap.set(arrS, { autoAlpha: 0 }); tl.set(arrS, { autoAlpha: 1 }, spAt - 0.3); fx.draw(tl, ar.path, spAt - 0.3, 0.35); fx.draw(tl, ar.head, spAt + 0.0, 0.15);
  gsap.set(cvFill, { opacity: 0 }); tl.to(cvFill, { opacity: 1, duration: 1.5, ease: 'power1.inOut' }, spAt + 0.1);
  ctx.sfx('shimmer', spAt + 0.1, { gain: 0.4 });
  const whole = keyPhrase(world, 'A whole *shape*', { x: 960, y: 860, size: 88 });
  fx.in(tl, whole, cue('g6:whole') - 0.15); fx.out(tl, whole, cue('g7') - 0.3);
  for (const n of [sl, sr, lsl, lsr, arrS]) fx.out(tl, n, cue('g7') - 0.3);

  // ------------------------------------------------------------ g7: engineers, video stores colour at a quarter
  const lobe2 = Lobe(lobeL, { x: 1690, y: 830, size: 190 }); lobe2.idle(ctx, { phase: 1 }); lobe2.look(-0.8, -0.4);
  fx.in(tl, lobe2, cue('g7') - 0.1, { dur: 0.4 });
  // an old TV with the picture on it
  const tv = el('div', '', { width: '560px', height: '420px' });
  const tvS = svg('svg', { width: 560, height: 420, viewBox: '0 0 560 420' }); tvS.style.position = 'absolute';
  tvS.append(svg('line', { x1: 280, y1: 70, x2: 190, y2: 0, stroke: C.mute, 'stroke-width': 9, 'stroke-linecap': 'round' }), svg('line', { x1: 280, y1: 70, x2: 380, y2: 6, stroke: C.mute, 'stroke-width': 9, 'stroke-linecap': 'round' }),
    svg('rect', { x: 20, y: 70, width: 520, height: 330, rx: 46, fill: C.ink3 }), svg('rect', { x: 20, y: 70, width: 520, height: 330, rx: 46, fill: 'none', stroke: C.line, 'stroke-width': 6 }),
    svg('circle', { cx: 486, cy: 170, r: 16, fill: C.mute }), svg('circle', { cx: 486, cy: 226, r: 16, fill: C.mute }),
    svg('rect', { x: 120, y: 400, width: 40, height: 18, rx: 6, fill: C.line }), svg('rect', { x: 400, y: 400, width: 40, height: 18, rx: 6, fill: C.line }));
  tv.appendChild(tvS);
  const tvScreen = mkCanvas(EW, EH); tvScreen.g.drawImage(cSum, 0, 0);
  Object.assign(tvScreen.cv.style, { position: 'absolute', left: '50px', top: '100px', width: '400px', height: Math.round(400 * PH / PW) + 'px', borderRadius: '30px' });
  tv.appendChild(tvScreen.cv);
  world.appendChild(tv); place(tv, 860, 430);
  fx.in(tl, tv, cue('g7:Engineers') - 0.15); ctx.sfx('pop', cue('g7:Engineers') - 0.1, { gain: 0.4 });
  const dec = keyPhrase(world, 'For *decades*', { x: 860, y: 820, size: 88 });
  fx.in(tl, dec, cue('g7:decades') - 0.2); fx.out(tl, dec, cue('g7:Almost') - 0.2); fx.out(tl, tv, cue('g7:Almost') - 0.2);
  lobe2.lookTo(tl, cue('g7:Engineers'), -1, -0.5);

  // the 2 x 2 block: four brightness samples + one colour sample = four coloured pixels
  const BY = 400, SQ = 132, GAP = 12, BL = SQ * 2 + GAP;
  const grays = [168, 128, 112, 84];
  const red = [212, 36, 45]; const ry = 0.2126 * red[0] + 0.7152 * red[1] + 0.0722 * red[2];
  const rCb = (red[2] - ry) / 1.8556, rCr = (red[0] - ry) / 1.5748;
  const block = (x, fills) => {
    const b = el('div', '', { width: BL + 'px', height: BL + 'px' });
    fills.forEach((f, i) => b.appendChild(el('div', 'abs', { left: (i % 2) * (SQ + GAP) + 'px', top: Math.floor(i / 2) * (SQ + GAP) + 'px', width: SQ + 'px', height: SQ + 'px', borderRadius: '14px', background: f })));
    world.appendChild(b); place(b, x, BY); return b;
  };
  const bx = [470, 960, 1450];
  const bGray = block(bx[0], grays.map((v) => rgbStr([v, v, v])));
  const bCol = el('div', '', { width: BL + 'px', height: BL + 'px', borderRadius: '18px', background: rgbStr(red) }); world.appendChild(bCol); place(bCol, bx[1], BY);
  const bSum = block(bx[2], grays.map((v) => rgbStr(toRGB(v, rCb, rCr))));
  const p2 = label(world, '+', { x: 715, y: BY, size: 110, cls: 't-display' }), e2 = label(world, '=', { x: 1205, y: BY, size: 110, cls: 't-display' });
  const lb1 = label(world, '4 BRIGHTNESS', { x: bx[0], y: BY + BL / 2 + 60, size: 50, color: C.cyan, cls: 't-display' });
  const lb2 = label(world, '1 COLOR', { x: bx[1], y: BY + BL / 2 + 60, size: 50, color: C.cyan, cls: 't-display' });
  const lb3 = label(world, '4 PIXELS', { x: bx[2], y: BY + BL / 2 + 60, size: 50, color: C.cyan, cls: 't-display' });
  const k1 = cue('g7:Almost') - 0.05, k2 = cue('g7:color') - 0.2, k3 = cue('g7:quarter') - 0.1;
  fx.in(tl, bGray, k1); fx.in(tl, lb1, k1 + 0.1); ctx.sfx('pop', k1, { gain: 0.4 });
  fx.in(tl, p2, k2 - 0.1); fx.in(tl, bCol, k2); fx.in(tl, lb2, k2 + 0.1); ctx.sfx('pop', k2, { gain: 0.4, pitch: 2 });
  fx.in(tl, e2, k3 - 0.1); fx.in(tl, bSum, k3); fx.in(tl, lb3, k3 + 0.1); ctx.sfx('pop', k3, { gain: 0.4, pitch: 4 });
  const every = keyPhrase(world, 'Every *video* online', { x: 860, y: 820, size: 84 });
  fx.in(tl, every, cue('g7:every') - 0.15); fx.out(tl, every, cue('g7:including') - 0.12);
  const thisOne = keyPhrase(world, 'Including *this* one', { x: 860, y: 820, size: 84 });
  fx.in(tl, thisOne, cue('g7:including') - 0.05); fx.out(tl, thisOne, k3 - 0.15);
  const quarter = keyPhrase(world, 'A *quarter* of the detail', { x: 860, y: 820, size: 84 });
  fx.in(tl, quarter, k3); fx.out(tl, quarter, cue('g7:never') - 0.2);
  const noticed = keyPhrase(world, 'You never *noticed*', { x: 860, y: 820, size: 84 });
  fx.in(tl, noticed, cue('g7:never') - 0.1); fx.out(tl, noticed, cue('g8') - 0.3);
  lobe2.lookTo(tl, k1, -1, -0.6); lobe2.lookTo(tl, k3, -0.5, -0.8);
  lobe2.lookTo(tl, cue('g7:never'), 0, 0); lobe2.squint(tl, cue('g7:point') - 0.1, 0.6, 0.5);
  [cue('g7:online'), cue('g7:brightness') + 0.3].forEach((b) => lobe2.blink(tl, b));
  for (const n of [bGray, bCol, bSum, p2, e2, lb1, lb2, lb3]) fx.out(tl, n, cue('g8') - 0.3);

  // ------------------------------------------------------------ g8: bridge
  tl.to(lobe2, { x: 960, y: 450, scale: 1.6, duration: 0.7, ease: 'power3.inOut' }, cue('g8') - 0.2);
  const added = keyPhrase(world, 'Your brain *added* color', { x: 960, y: 800, size: 92 });
  fx.in(tl, added, cue('g8:added') - 0.15); fx.out(tl, added, cue('g8:Next') - 0.1);
  const isnt = keyPhrase(world, "Somewhere it *isn't*", { x: 960, y: 800, size: 92 });
  fx.in(tl, isnt, cue('g8:somewhere') - 0.15);
  lobe2.lookTo(tl, cue('g8:Next'), 0.7, -0.4); lobe2.lookTo(tl, cue('g8:somewhere'), -0.4, 0.3); lobe2.surprise(tl, cue("g8:isn't") - 0.05, 0.6);
  lobe2.blink(tl, cue('g8:far'));
  ctx.sfx('rise', cue('g8:Next') - 0.2, { gain: 0.3 });
}
