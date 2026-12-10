// Chapter 4 (Color 3 / 6): no red pixels, then the dress.
// A small scene (Lobe sitting on a table with a white mug, a lemon, a plant and a blue book) is drawn in TRUE colours
// on a full-frame canvas, then given a strong blue-green cast with a per-object recipe: Lobe's body (folds, highlight
// and shading included, eyes excluded) becomes an EXACT neutral gray (R = G = B, from its true luma), everything else
// goes through a multiplicative cyan filter (castR/G/B below) so whites come out clearly cyan. A neutral gray inside a
// strong cyan cast is what reads as reddish (Kitaoka's gray strawberries), and it only works when the cast covers the
// whole field: during l1-l2 the scene fills the frame, no navy, no card edge. Light falls off away from a lamp above
// Lobe (applied in true colours before the cast), which helps the cast read as light, not paint.
// Every pixel of the filtered scene has R <= G (checked at build time and on rendered stills), so the picture holds
// no red-dominant pixel.
// l3 picks Lobe's body pixel and shows it alone; l5 object x light = eye, then eye - light = object; l6 the white shirt
// under a yellow lamp and in blue shade, then the scene minus its cast; l7-l9 the dress (our own drawing, never the
// photo), the survey as pawns, the two assumed lights; l10 the bridge.
import { C, el, svg, clamp } from '/engine/js/core.js';
import { background, keyPhrase, tag, Lobe, fx, svgLayer, label, arrow, place, figure, thinkRing, rings } from '/engine/js/kit.js';
import { mkCanvas, picker, rgbStr } from './lib/c3c4.js';

const TAU = Math.PI * 2;
const DW = 1200, DH = 680, K = 1.6;        // scene drawn in a 1200 x 680 box, scaled by K (bottom 8 px cropped)
const SW = 1920, SH = 1080;                // the scene canvas IS the frame at rest
const SX = 960, SY = 540, OY = -30;       // OY: the drawing is lifted 30 px so the key phrases clear Lobe
const COOL = '#E4F1F1';                    // cool white for text / picker during l1-l4 (no red-dominant pixel anywhere)
export const CAST = { m: [0.08, 0.72, 0.78], c: [0, 55, 62] };   // blue-green cast for everything but Lobe's body: out = m * in + c
const ch = (v, k) => clamp(Math.round(CAST.m[k] * v + CAST.c[k]), 0, 255);
export const filt = (r, g, b) => [ch(r, 0), ch(g, 1), ch(b, 2)];
export const lobeGray = (r, g, b) => clamp(Math.round(1.0 * (0.2126 * r + 0.7152 * g + 0.0722 * b) + 12), 0, 255);

// ---------------------------------------------------------------- drawing (true colours)
const LOBE_BODY = 'M100 14 C132 6 166 22 176 52 C196 66 198 104 180 124 C178 152 152 172 124 166 C112 180 84 182 72 168 C44 172 20 152 22 124 C2 106 4 66 26 52 C34 22 68 6 100 14 Z';
const LOBE_FOLDS = ['M100 16 C96 34 104 46 100 62', 'M52 44 C64 38 74 46 72 58', 'M148 44 C136 38 126 46 128 58', 'M30 112 C42 118 46 132 40 142', 'M170 112 C158 118 154 132 160 142', 'M84 150 C92 158 108 158 116 150'];
function ell(g, x, y, rx, ry, rot, fill) { g.fillStyle = fill; g.beginPath(); g.ellipse(x, y, rx, ry, rot, 0, TAU); g.fill(); }
// Lobe in the kit's 200 x 224 box, top-left at (x, y), scale s, pupils (dx, dy)
export function drawLobe(g, x, y, s, { dx = 0, dy = 0.1, shade = false } = {}) {
  g.save(); g.translate(x, y); g.scale(s, s);
  const bodyP = new Path2D(LOBE_BODY);
  g.fillStyle = '#FF5A4E'; g.fill(bodyP);
  if (shade) { g.save(); g.clip(bodyP); const gr = g.createRadialGradient(70, 60, 20, 90, 80, 170); gr.addColorStop(0, 'rgba(255,90,78,0)'); gr.addColorStop(0.55, 'rgba(255,90,78,0)'); gr.addColorStop(1, '#D8443A'); g.fillStyle = gr; g.fill(bodyP); g.restore(); }
  g.strokeStyle = '#D93F3A'; g.lineWidth = 5.5; g.lineCap = 'round'; g.globalAlpha = 0.55;
  for (const d of LOBE_FOLDS) g.stroke(new Path2D(d));
  g.globalAlpha = 0.8; g.strokeStyle = '#FF8A78'; g.lineWidth = 7; g.stroke(new Path2D('M44 58 C50 38 70 28 86 28')); g.globalAlpha = 1;
  for (const cx of [72, 128]) {
    ell(g, cx, 100, 21, 25, 0, '#F4F1EA');
    g.save(); g.beginPath(); g.ellipse(cx, 100, 21, 25, 0, 0, TAU); g.clip();
    ell(g, cx + dx * 8, 100 + dy * 10, 10.5, 10.5, 0, '#0A0F24'); ell(g, cx + 4 + dx * 8, 95 + dy * 10, 3.2, 3.2, 0, '#F4F1EA');
    g.restore();
  }
  g.restore();
}
const LX = 430, LY = 250, LS = 1.7;        // Lobe in the scene
function drawScene(g, withLobe = true) {
  g.save(); g.translate(0, OY); g.scale(K, K); drawScene0(g, withLobe); g.restore(); light(g);
}
// Lobe alone on a transparent layer, same place and light as in the scene
function drawLobeLayer(g) { g.save(); g.translate(0, OY); g.scale(K, K); drawLobe(g, LX, LY, LS, { shade: true }); g.restore(); light(g); }
// light falling off away from the lamp (true colours, before the cast): it makes the cast read as light
function light(g) {
  const d = g.getImageData(0, 0, SW, SH), lx = 600 * K, ly = 60 * K, s2 = 2 * Math.pow(560 * K, 2);
  for (let y = 0; y < SH; y++) for (let x = 0; x < SW; x++) {
    const I = 0.7 + 0.3 * Math.exp(-((x - lx) ** 2 + (y - ly) ** 2) / s2), o = (y * SW + x) * 4;
    d.data[o] = Math.round(d.data[o] * I); d.data[o + 1] = Math.round(d.data[o + 1] * I); d.data[o + 2] = Math.round(d.data[o + 2] * I);
  }
  g.putImageData(d, 0, 0);
}
function drawScene0(g, withLobe) {
  const SW = DW, SH = DH;
  g.fillStyle = '#E2D9C8'; g.fillRect(0, 0, SW, SH);
  g.fillStyle = '#EAE3D5'; g.beginPath(); g.roundRect(700, -40, 560, 380, 50); g.fill();          // window light
  g.fillStyle = '#B9824F'; g.fillRect(0, 470, SW, 130);
  g.fillStyle = '#CC9662'; g.fillRect(0, 470, SW, 10);
  g.fillStyle = '#8A5A30'; g.fillRect(0, 600, SW, 120);
  // contact shadows
  const sh = 'rgba(70,40,15,.35)';
  ell(g, 182, 556, 88, 13, 0, sh); ell(g, 362, 566, 84, 11, 0, sh); ell(g, 600, 566, 150, 18, 0, sh); ell(g, 912, 568, 72, 12, 0, sh); ell(g, 1074, 574, 62, 9, 0, sh);
  // plant in a cream pot
  const leaves = [[110, 360, 22, 84, -0.95, '#2F8540'], [258, 360, 22, 84, 0.95, '#2F8540'], [134, 318, 24, 104, -0.5, '#3E9E4C'], [232, 318, 24, 104, 0.5, '#3E9E4C'], [182, 290, 26, 120, 0, '#2F8540'], [156, 280, 19, 92, -0.22, '#4DB35A'], [210, 282, 19, 92, 0.24, '#4DB35A']];
  for (const [x, y, rx, ry, rot, f] of leaves) ell(g, x, y, rx, ry, rot, f);
  g.fillStyle = '#EDE6D6'; g.beginPath(); g.moveTo(122, 430); g.lineTo(244, 430); g.lineTo(228, 556); g.lineTo(138, 556); g.closePath(); g.fill();
  g.fillStyle = '#D2CABA'; g.beginPath(); g.moveTo(200, 430); g.lineTo(244, 430); g.lineTo(228, 556); g.lineTo(192, 556); g.closePath(); g.fill();
  g.fillStyle = '#F6F1E6'; g.beginPath(); g.roundRect(112, 410, 142, 30, 8); g.fill();
  // blue book lying flat
  g.fillStyle = '#F4F1EA'; g.beginPath(); g.roundRect(286, 534, 156, 26, 5); g.fill();
  g.fillStyle = '#3D6CC9'; g.beginPath(); g.roundRect(280, 520, 168, 18, 5); g.fill();
  g.fillStyle = '#2C54A6'; g.beginPath(); g.roundRect(280, 556, 168, 12, 5); g.fill();
  g.fillStyle = '#2C54A6'; g.fillRect(280, 520, 14, 48);
  // Lobe
  if (withLobe) drawLobe(g, LX, LY, LS, { shade: true });
  // the hanging lamp above Lobe (a white shade: under the cast it glows blue-green)
  g.fillStyle = '#7A6A58'; g.fillRect(597, 0, 6, 52);
  g.fillStyle = '#F4F1EA'; g.beginPath(); g.moveTo(548, 104); g.lineTo(652, 104); g.lineTo(626, 50); g.lineTo(574, 50); g.closePath(); g.fill();
  g.fillStyle = '#D9D3C6'; g.beginPath(); g.moveTo(612, 104); g.lineTo(652, 104); g.lineTo(626, 50); g.lineTo(606, 50); g.closePath(); g.fill();
  ell(g, 600, 106, 30, 10, 0, '#FFFDF6');
  // white mug
  g.strokeStyle = '#E4DFD4'; g.lineWidth = 16; g.beginPath(); g.arc(954, 505, 30, -Math.PI / 2, Math.PI / 2); g.stroke();
  const body = new Path2D(); body.roundRect(860, 440, 104, 128, [0, 0, 20, 20]);
  g.fillStyle = '#F4F1EA'; g.fill(body);
  g.save(); g.clip(body); g.fillStyle = '#D8D2C5'; g.fillRect(930, 420, 50, 170); g.restore();
  ell(g, 912, 440, 52, 11, 0, '#FBF8F2'); ell(g, 912, 442, 43, 8, 0, '#5A3A1C');
  // lemon
  ell(g, 1074, 548, 58, 34, -0.1, '#D9A514'); ell(g, 1068, 543, 54, 30, -0.1, '#FFD23F'); ell(g, 1124, 541, 10, 7, -0.1, '#E6B52A'); ell(g, 1050, 532, 16, 7, -0.4, '#FFE38A');
}

// The cast. bg: the scene without Lobe (opaque), goes through filt(). lobe: Lobe alone (transparent around it); its
// coral pixels (body, folds, highlight, shading: R - G large) become the exact neutral gray lobeGray(), its eye pixels
// (paper, ink: R - G small) go through filt() like everything else, with a steep blend between the two. The Lobe layer
// is then laid over the cast background with its own alpha. Every result has R <= G (gray: R = G), and so does any
// blend of such pixels; the build stops if one does not.
function castScene(bgCanvas, lobeCanvas) {
  const w = bgCanvas.width, h = bgCanvas.height, out = mkCanvas(w, h);
  const d = bgCanvas.getContext('2d').getImageData(0, 0, w, h), L = lobeCanvas.getContext('2d').getImageData(0, 0, w, h).data;
  let worst = -999;
  for (let i = 0; i < d.data.length; i += 4) {
    let [r, g, b] = filt(d.data[i], d.data[i + 1], d.data[i + 2]);
    const a = L[i + 3] / 255;
    if (a > 0) {
      const r0 = L[i], g0 = L[i + 1], b0 = L[i + 2];
      const wv = clamp((r0 - g0 - 10) / 60), v = lobeGray(r0, g0, b0), f = filt(r0, g0, b0);
      const lr = v * wv + f[0] * (1 - wv), lg = v * wv + f[1] * (1 - wv), lb = v * wv + f[2] * (1 - wv);
      r = lr * a + r * (1 - a); g = lg * a + g * (1 - a); b = lb * a + b * (1 - a);
      r = Math.round(r); g = Math.round(g); b = Math.round(b); if (r > g) r = g;   // guard against a rounding tie only
    }
    d.data[i] = r; d.data[i + 1] = g; d.data[i + 2] = b;
    worst = Math.max(worst, r - g);
  }
  if (worst > 0) throw new Error('c4: cast scene has a pixel with R > G: ' + worst);
  out.g.putImageData(d, 0, 0); return out.cv;
}

// ---------------------------------------------------------------- props (SVG)
const DRESS = 'M72 14 C84 28 116 28 128 14 L150 24 L170 66 L150 78 L142 68 C141 104 138 132 134 160 C150 236 166 312 174 380 C130 394 70 394 26 380 C34 312 50 236 66 160 C62 132 59 104 58 68 L50 78 L30 66 L50 24 Z';
const BANDS = [[40, 18], [96, 18], [150, 22], [210, 22], [272, 22], [338, 24]];
export const DRESS_COL = { amb: ['#8D9DD3', '#76613E'], bb: ['#2F4FC9', '#17151C'], wg: ['#EEEBE3', '#C99B36'] };
let CLIP = 0;
function dress(parent, { x, y, h = 360, colors = DRESS_COL.amb }) {
  const id = 'c4dress' + CLIP++;
  const s = svg('svg', { width: h * 0.5, height: h, viewBox: '0 0 200 400' }); s.style.overflow = 'visible';
  const shadow = svg('ellipse', { cx: 100, cy: 392, rx: 78, ry: 8, fill: 'rgba(3,5,16,.4)' });
  const clip = svg('clipPath', { id }, [svg('path', { d: DRESS })]);
  const body = svg('path', { d: DRESS, fill: colors[0] });
  const bands = svg('g', { 'clip-path': `url(#${id})` }, BANDS.map(([by, bh]) => svg('rect', { x: 0, y: by, width: 200, height: bh, fill: colors[1] })));
  const shade = svg('g', { 'clip-path': `url(#${id})` }, [svg('path', { d: 'M120 0 L200 0 L200 400 L150 400 C140 300 130 200 120 0 Z', fill: 'rgba(5,8,24,.16)' })]);
  s.append(clip, shadow, body, bands, shade); parent.appendChild(s); place(s, x, y);
  s.paint = (tl, at, [b, st], dur = 0.5) => { tl.to(body, { attr: { fill: b }, duration: dur, ease: 'power2.inOut' }, at); tl.to([...bands.children], { attr: { fill: st }, duration: dur, ease: 'power2.inOut' }, at); return tl; };
  return s;
}
function shirt(g, color) {
  g.appendChild(svg('path', { d: 'M62 22 L86 12 C92 26 108 26 114 12 L138 22 L180 52 L162 86 L144 74 L144 188 L56 188 L56 74 L38 86 L20 52 Z', fill: color }));
  g.appendChild(svg('path', { d: 'M114 12 L138 22 L180 52 L162 86 L144 74 L144 188 L112 188 Z', fill: 'rgba(5,8,24,.10)' }));
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx, { fixed: 0 });
  const world = ctx.layer('world', 10), lobeL = ctx.layer('lobe', 15), ui = ctx.layer('ui', 20);
  for (const l of [world, lobeL, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);
  const t3 = tag(ui, 'Color 3 / 6'); fx.fadeIn(tl, t3, cue('l3') + 0.4, 0.4); fx.fadeOut(tl, t3, cue('l7') - 0.3, 0.3);   // no UI over the full-frame scene

  // ------------------------------------------------------------ the scene: true -> filtered
  const tru = mkCanvas(SW, SH);
  drawScene(tru.g);          // fully opaque: the frame's CSS radius rounds the corners
  const bgc = mkCanvas(SW, SH); drawScene(bgc.g, false);
  const lob = mkCanvas(SW, SH); drawLobeLayer(lob.g);
  const fil = castScene(bgc.cv, lob.cv);
  const frame = (cv, w, h) => {
    const f = el('div', '', { width: w + 'px', height: h + 'px', borderRadius: '28px', overflow: 'hidden', boxShadow: '0 34px 60px rgba(2,4,14,.5), 0 6px 0 rgba(2,4,14,.35)' });
    Object.assign(cv.style, { position: 'absolute', left: '0px', top: '0px', width: w + 'px', height: h + 'px' }); f.appendChild(cv); return f;
  };
  const scene = frame(fil, SW, SH); world.appendChild(scene); place(scene, SX, SY); scene.style.borderRadius = '0px';
  fx.fadeIn(tl, scene, 0.05, 0.6); ctx.sfx('swish', 0.1, { gain: 0.35 });      // full frame: fade, never a sudden cut

  // l1: what colour am I?
  const KY = 915, KS = 72;                 // l1-l4: small key phrases near the bottom, cool white + cyan only
  const what = keyPhrase(ui, 'What color am ~I?~', { x: 960, y: KY, size: KS, color: COOL });
  fx.in(tl, what, cue('l1:What') - 0.15); fx.out(tl, what, cue('l2') - 0.45);
  // l2: reddish, probably
  const red = keyPhrase(ui, 'Not quite ~gray?~', { x: 960, y: KY, size: KS, color: COOL });
  fx.in(tl, red, cue('l2:Not') - 0.12); fx.out(tl, red, cue('l2:little') - 0.15);
  const warm = keyPhrase(ui, 'A little ~warm~', { x: 960, y: KY, size: KS, color: COOL });
  fx.in(tl, warm, cue('l2:little') - 0.1); fx.out(tl, warm, cue('l2:Maybe') - 0.15);
  const coral = keyPhrase(ui, 'Maybe a little ~pink~', { x: 960, y: KY, size: KS, color: COOL });
  fx.in(tl, coral, cue('l2:Maybe') - 0.1); fx.out(tl, coral, cue('l3') - 0.2);

  // ------------------------------------------------------------ l3: pick Lobe's body, alone on the stage
  const shrinkAt = cue('l3') - 0.25, SC = 0.4, SX2 = 560, SY2 = 450;
  tl.to(scene, { x: SX2, y: SY2, scale: SC, borderRadius: '64px', duration: 0.7, ease: 'power3.inOut' }, shrinkAt);
  const at = (px, py) => [SX2 + (px - SW / 2) * SC, SY2 + (py - SH / 2) * SC];
  const fpix = fil.getContext('2d').getImageData(0, 0, SW, SH).data;
  const P = (x, y, d = fpix) => { const j = (Math.round(y) * SW + Math.round(x)) * 4; return [d[j], d[j + 1], d[j + 2]]; };
  const lobePt = [(LX + 100 * LS) * K, (LY + 137 * LS) * K + OY];   // between the eyes and the smile: plain body
  const lobeRGB = P(...lobePt);
  const big = el('div', '', { width: '300px', height: '300px', borderRadius: '36px', background: rgbStr(lobeRGB), boxShadow: '0 30px 54px rgba(2,4,14,.5)' });
  ui.appendChild(big); place(big, 1420, 360);
  const bigTxt = el('div', 't-mono', { fontSize: '50px', fontWeight: 700, color: COOL, whiteSpace: 'pre' }, `R ${lobeRGB[0]}  G ${lobeRGB[1]}  B ${lobeRGB[2]}`);
  ui.appendChild(bigTxt); place(bigTxt, 1420, 580);
  const pkS = svgLayer(ui);
  const [lpx, lpy] = at(...lobePt);
  const pRing = svg('circle', { cx: lpx, cy: lpy, r: 17, fill: 'none', stroke: COOL, 'stroke-width': 6 });
  const pDot = svg('circle', { cx: lpx, cy: lpy, r: 4, fill: COOL });
  const pLine = svg('line', { x1: lpx + 17, y1: lpy - 4, x2: 1265, y2: 360, stroke: COOL, 'stroke-width': 5, 'stroke-linecap': 'round' });
  pkS.append(pLine, pRing, pDot); gsap.set(pkS, { autoAlpha: 0 });
  const pkAt = cue('l3:single') - 0.3;
  tl.set(pkS, { autoAlpha: 1 }, pkAt);
  tl.fromTo(pRing, { attr: { r: 60 }, opacity: 0 }, { attr: { r: 17 }, opacity: 1, duration: 0.3, ease: 'power3.out', immediateRender: false }, pkAt);
  fx.draw(tl, pLine, pkAt + 0.15, 0.3);
  fx.in(tl, big, pkAt + 0.3); fx.in(tl, bigTxt, pkAt + 0.4); ctx.sfx('tick', pkAt + 0.3, { gain: 0.5 });
  const none = keyPhrase(ui, 'No ~red~ or ~pink~ pixels', { x: 960, y: KY, size: KS, color: COOL });
  fx.in(tl, none, cue('l3:red') - 0.15); fx.out(tl, none, cue('l3:My') - 0.1);
  const plain = keyPhrase(ui, 'My body: plain ~gray~', { x: 960, y: KY, size: KS, color: COOL });
  fx.in(tl, plain, cue('l3:My') - 0.05); fx.out(tl, plain, cue('l3:Everything') - 0.1);
  // more samples: the white mug, the lemon, the plant, the book, the wall
  const samples = [[880, 500], [1074, 548], [182, 300], [360, 527], [300, 120]].map(([x, y]) => [x * K, y * K + OY]);
  const chipX = (i) => 1420 + (i - 2) * 112;
  const chips = samples.map(([x, y], i) => {
    const c = el('div', '', { width: '92px', height: '92px', borderRadius: '18px', background: rgbStr(P(x, y)), boxShadow: '0 14px 26px rgba(2,4,14,.5)' });
    ui.appendChild(c); place(c, chipX(i), 760); fx.in(tl, c, cue('l3:Everything') - 0.1 + i * 0.12, { dur: 0.3 }); ctx.sfx('tick', cue('l3:Everything') + i * 0.12, { gain: 0.3, pitch: i }); return c;
  });
  const chipRings = rings(pkS, samples.map(([x, y]) => at(x, y)), { color: COOL, width: 6 });
  chipRings.forEach((r, i) => fx.rings(tl, [r], cue('l3:Everything') - 0.1 + i * 0.12, { r1: 10, r2: 40, dur: 0.5 }));
  const shade = keyPhrase(ui, 'The rest: ~blue-green~', { x: 960, y: KY, size: KS, color: COOL });
  fx.in(tl, shade, cue('l3:else') - 0.15); fx.out(tl, shade, cue('l4') - 0.15);

  // ------------------------------------------------------------ l4: your brain put it there
  const notOn = keyPhrase(ui, 'Not on the ~screen~', { x: 960, y: KY, size: KS, color: COOL });
  fx.in(tl, notOn, cue('l4:isn\'t') - 0.15); fx.out(tl, notOn, cue('l4:Your') - 0.12);
  const put = keyPhrase(ui, 'Your ~brain~ put it there', { x: 960, y: KY, size: KS, color: COOL });
  fx.in(tl, put, cue('l4:Your') - 0.05);
  fx.pulse(tl, scene, cue('l4:brain'), { scale: SC * 1.04 });
  const l4Out = cue('l5') - 0.25;
  for (const n of [put, big, bigTxt, pkS, ...chips]) fx.out(tl, n, l4Out);
  fx.out(tl, scene, l4Out);

  // ------------------------------------------------------------ l5: object x light = eye; eye - light = object
  const icon = (filter) => {
    const k = 0.95, w = Math.round(200 * k + 20), h = Math.round(224 * k + 20);
    const c = mkCanvas(w, h); c.g.fillStyle = C.ink3; c.g.fillRect(0, 0, w, h);
    const l = mkCanvas(w, h); drawLobe(l.g, 10, 10, k, { dx: 0, dy: 0.1 });
    if (!filter) { c.g.drawImage(l.cv, 0, 0); return c.cv; }
    return castScene(c.cv, l.cv);
  };
  const DY = 420, xs = [470, 960, 1450];
  const holder = (cv) => { const d = el('div', '', { width: cv.width + 'px', height: cv.height + 'px', borderRadius: '32px', overflow: 'hidden', boxShadow: '0 24px 44px rgba(2,4,14,.5)' }); Object.assign(cv.style, { position: 'absolute', left: '0px', top: '0px' }); d.appendChild(cv); world.appendChild(d); return d; };
  const objG = holder(icon(false)); place(objG, xs[0], DY);
  const eyeG = holder(icon(true)); place(eyeG, xs[2], DY);
  const lampS = svg('svg', { width: 300, height: 300, viewBox: '-150 -150 300 300' }); lampS.style.overflow = 'visible';
  for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; lampS.appendChild(svg('line', { x1: Math.cos(a) * 118, y1: Math.sin(a) * 118, x2: Math.cos(a) * 146, y2: Math.sin(a) * 146, stroke: '#2EC4B6', 'stroke-width': 12, 'stroke-linecap': 'round' })); }
  lampS.appendChild(svg('circle', { r: 98, fill: '#2EC4B6' })); lampS.appendChild(svg('circle', { cx: -30, cy: -32, r: 22, fill: 'rgba(255,255,255,.3)' }));
  world.appendChild(lampS); place(lampS, xs[1], DY);
  const cover = (x) => { const d = el('div', 't-display', { width: '250px', height: '250px', borderRadius: '50%', background: C.ink3, color: C.mute, fontSize: '170px', lineHeight: '270px', textAlign: 'center', border: `6px dashed ${C.line}` }, '?'); world.appendChild(d); place(d, x, DY); gsap.set(d, { autoAlpha: 0 }); return d; };
  const qObj = cover(xs[0]), qLamp = cover(xs[1]);
  const signA = label(world, '×', { x: 715, y: DY, size: 120, cls: 't-display' }), signB = label(world, '=', { x: 1205, y: DY, size: 120, cls: 't-display' });
  const signM = label(world, '−', { x: 715, y: DY, size: 120, cls: 't-display' }); gsap.set(signM, { autoAlpha: 0 });
  const LBY = 650;
  const lObj = label(world, 'OBJECT', { x: xs[0], y: LBY, size: 52, color: C.cyan, cls: 't-display' });
  const lLamp = label(world, 'LIGHT', { x: xs[1], y: LBY, size: 52, color: C.cyan, cls: 't-display' });
  const lEye = label(world, 'AT YOUR EYE', { x: xs[2], y: LBY, size: 52, color: C.cyan, cls: 't-display' });
  const e1 = cue('l5:eye') - 0.2, o1 = cue('l5:object') - 0.2, li1 = cue('l5:light#2') - 0.25;
  fx.in(tl, eyeG, e1); fx.in(tl, lEye, e1 + 0.1); ctx.sfx('pop', e1, { gain: 0.4 });
  fx.in(tl, signA, cue('l5:two') - 0.1); fx.in(tl, signB, cue('l5:things') - 0.1);
  fx.in(tl, objG, o1); fx.in(tl, lObj, o1 + 0.1); ctx.sfx('pop', o1, { gain: 0.4, pitch: 2 });
  fx.in(tl, lampS, li1); fx.in(tl, lLamp, li1 + 0.1); ctx.sfx('pop', li1, { gain: 0.4, pitch: 4 });
  const mixes = keyPhrase(world, 'Mixed *together*', { x: 960, y: 860, size: 88 });
  fx.in(tl, mixes, cue('l5:mixes') - 0.12); fx.out(tl, mixes, cue('l5:Your#2') - 0.15);
  // can't measure them separately: object and light become question marks
  const qAt = cue('l5:can\'t') - 0.1;
  tl.to([objG, lampS], { autoAlpha: 0, duration: 0.2 }, qAt); fx.in(tl, qObj, qAt + 0.05); fx.in(tl, qLamp, qAt + 0.12);
  ctx.sfx('drop', qAt, { gain: 0.4 });
  const cant = keyPhrase(world, "Can't *separate* them", { x: 960, y: 860, size: 88 });
  fx.in(tl, cant, cue('l5:measure') - 0.15); fx.out(tl, cant, cue('l5:So') - 0.12);
  // estimates the light (a guess), takes it away: eye - light = object
  const estAt = cue('l5:estimates') - 0.1;
  tl.to(qLamp, { autoAlpha: 0, duration: 0.2 }, estAt); tl.to(lampS, { autoAlpha: 1, duration: 0.25 }, estAt + 0.05);
  const guess = label(world, 'GUESS', { x: xs[1], y: DY - 205, size: 52, color: C.sun, cls: 't-display' }); fx.in(tl, guess, estAt + 0.1);
  const est = keyPhrase(world, 'Estimate the *light*', { x: 960, y: 860, size: 88 });
  fx.in(tl, est, cue('l5:estimates') - 0.15); fx.out(tl, est, cue('l5:takes') - 0.15);
  const swapAt = cue('l5:takes') - 0.25;
  // the row is rebuilt (quick out, quick in) as  eye - light = object
  tl.to([eyeG, lEye, qObj, lObj, signA], { autoAlpha: 0, duration: 0.18, ease: 'power2.in' }, swapAt);
  tl.set([eyeG, lEye], { x: xs[0] }, swapAt + 0.2); tl.set([objG, lObj], { x: xs[2] }, swapAt + 0.2);
  const pop = (n, t0, s0 = 0.75) => tl.fromTo(n, { autoAlpha: 0, scale: s0 }, { autoAlpha: 1, scale: 1, duration: 0.35, ease: 'back.out(1.6)', immediateRender: false }, t0);
  pop(eyeG, swapAt + 0.25); pop(lEye, swapAt + 0.3, 0.9); pop(signM, swapAt + 0.35, 0.6);
  ctx.sfx('swish', swapAt, { gain: 0.4 });
  const revAt = swapAt + 0.75;
  pop(objG, revAt); pop(lObj, revAt + 0.05, 0.9);
  ctx.sfx('ding', revAt, { gain: 0.4 });
  const away = keyPhrase(world, 'Take it *away*', { x: 960, y: 860, size: 88 });
  fx.in(tl, away, cue('l5:away') - 0.15); fx.out(tl, away, cue('l6') - 0.2);
  for (const n of [eyeG, objG, lampS, signM, signB, lObj, lLamp, lEye, guess]) fx.out(tl, n, cue('l6') - 0.25);

  // ------------------------------------------------------------ l6: a white shirt, yellow lamp vs blue shade
  const panel = (x, bg) => { const c = el('div', '', { width: '700px', height: '560px', borderRadius: '36px', background: bg, overflow: 'hidden', boxShadow: '0 34px 60px rgba(2,4,14,.5), inset 3px 3px 0 rgba(255,255,255,.18)' }); world.appendChild(c); place(c, x, 430); return c; };
  const pL = panel(530, 'linear-gradient(180deg, #4A3A2A 0%, #2A2018 100%)'), pR = panel(1390, 'linear-gradient(180deg, #243B5E 0%, #18263F 100%)');
  const sL = svg('svg', { width: 700, height: 560, viewBox: '0 0 700 560' }); sL.style.position = 'absolute'; pL.appendChild(sL);
  sL.append(svg('path', { d: 'M350 70 L150 560 L550 560 Z', fill: 'rgba(255,214,110,.22)' }), svg('rect', { x: 346, y: 0, width: 8, height: 40, fill: '#8D7A5A' }),
    svg('path', { d: 'M290 76 L410 76 L380 36 L320 36 Z', fill: '#FFD23F' }), svg('ellipse', { cx: 350, cy: 78, rx: 26, ry: 10, fill: '#FFF1B8' }));
  const shL = svg('g', { transform: 'translate(230 250) scale(1.2)' }); shirt(shL, '#F7E3A6'); sL.appendChild(shL);
  const sR = svg('svg', { width: 700, height: 560, viewBox: '0 0 700 560' }); sR.style.position = 'absolute'; pR.appendChild(sR);
  sR.append(svg('rect', { x: 560, y: 60, width: 36, height: 500, fill: '#3B2A22' }));
  for (const [x, y, r] of [[520, 40, 120], [640, 90, 110], [420, 0, 100], [300, -20, 110], [180, 10, 90]]) sR.appendChild(svg('circle', { cx: x, cy: y, r, fill: '#1F5A3A' }));
  const shR = svg('g', { transform: 'translate(230 250) scale(1.2)' }); shirt(shR, '#AFC6EC'); sR.appendChild(shR);
  const lYL = label(world, 'YELLOW LAMP', { x: 530, y: 790, size: 52, color: C.cyan, cls: 't-display' });
  const lBS = label(world, 'BLUE SHADE', { x: 1390, y: 790, size: 52, color: C.cyan, cls: 't-display' });
  const a6 = cue('l6:shirt') - 0.2, b6 = cue('l6:blue') - 0.2;
  fx.in(tl, pL, a6); fx.in(tl, lYL, cue('l6:yellow') - 0.1); ctx.sfx('pop', a6, { gain: 0.4 });
  fx.in(tl, pR, b6); fx.in(tl, lBS, b6 + 0.1); ctx.sfx('pop', b6, { gain: 0.4, pitch: 2 });
  const looks = keyPhrase(world, 'Both look *white*', { x: 960, y: 920, size: 84 });
  fx.in(tl, looks, cue('l6:tree') - 0.05); fx.out(tl, looks, cue('l6:Here') - 0.2);
  // scene with its cast, minus the cast, = what you see
  const p6Out = cue('l6:Here') - 0.25;
  for (const n of [pL, pR, lYL, lBS]) fx.out(tl, n, p6Out);
  const fil2 = mkCanvas(SW, SH); fil2.g.drawImage(fil, 0, 0);
  const tru2 = mkCanvas(SW, SH); tru2.g.drawImage(tru.cv, 0, 0);
  const S6 = 0.36;
  const sA = frame(fil2.cv, SW, SH); world.appendChild(sA); place(sA, 520, 420, { scale: S6 });
  const sB = frame(tru2.cv, SW, SH); world.appendChild(sB); place(sB, 1400, 420, { scale: S6 });
  const ar6S = svgLayer(world); const ar6 = arrow(ar6S, 880, 420, 1040, 420, { color: C.sun, width: 10, bend: 0 }); gsap.set(ar6S, { autoAlpha: 0 });
  const castL = label(world, 'MINUS THE CAST', { x: 960, y: 172, size: 48, color: C.cyan, cls: 't-display' });
  const lSee = label(world, 'WHAT YOU SEE', { x: 1400, y: 670, size: 52, color: C.cyan, cls: 't-display' });
  fx.in(tl, sA, cue('l6:Here') - 0.1); ctx.sfx('pop', cue('l6:Here') - 0.1, { gain: 0.4 });
  const sees = keyPhrase(world, 'A ~blue-green~ cast', { x: 960, y: 880, size: 88 });
  fx.in(tl, sees, cue('l6:blue-green') - 0.15); fx.out(tl, sees, cue('l6:removes') - 0.12);
  const rm = cue('l6:removes') - 0.15;
  tl.set(ar6S, { autoAlpha: 1 }, rm); fx.draw(tl, ar6.path, rm, 0.35); fx.draw(tl, ar6.head, rm + 0.3, 0.15); fx.in(tl, castL, rm + 0.1);
  fx.in(tl, sB, rm + 0.45); fx.in(tl, lSee, rm + 0.55); ctx.sfx('whoosh', rm, { gain: 0.4 });
  const left = keyPhrase(world, "What's left looks _warm_", { x: 960, y: 880, size: 88 });
  fx.in(tl, left, cue('l6:what\'s') - 0.12);
  const l6Out = cue('l7') - 0.25;
  for (const n of [sA, sB, ar6S, castL, lSee, left]) fx.out(tl, n, l6Out);

  // ------------------------------------------------------------ l7: you never notice... until the dress
  const lobe = Lobe(lobeL, { x: 960, y: 450, size: 320 }); lobe.idle(ctx); lobe.look(0, 0);
  fx.in(tl, lobe, cue('l7') + 0.1, { dur: 0.45 });
  const notice = keyPhrase(world, 'You never *notice*', { x: 960, y: 820, size: 92 });
  fx.in(tl, notice, cue('l7:never') - 0.15); fx.out(tl, notice, cue('l7:Until') - 0.12);
  const diff = keyPhrase(world, 'Brains guess *differently*', { x: 960, y: 820, size: 92 });
  fx.in(tl, diff, cue('l7:brains') - 0.15); fx.out(tl, diff, cue('l7:In') - 0.15);
  lobe.blink(tl, cue('l7:works')); lobe.lookTo(tl, cue('l7:Until'), -0.6, -0.3); lobe.lookTo(tl, cue('l7:differently'), 0.6, -0.3); lobe.squint(tl, cue('l7:differently') + 0.2, 0.5, 0.4);
  tl.to(lobe, { x: 1700, y: 830, scale: 0.5, duration: 0.6, ease: 'power3.inOut' }, cue('l7:In') - 0.25);
  lobe.lookTo(tl, cue('l7:photo'), -0.9, -0.5);
  const dC = dress(world, { x: 960, y: 420, h: 520 });
  const dIn = cue('l7:photo') - 0.2; fx.in(tl, dC, dIn); ctx.sfx('pop', dIn, { gain: 0.45 });
  const stripedL = keyPhrase(world, 'A *striped* dress', { x: 960, y: 860, size: 84 });
  fx.in(tl, stripedL, cue('l7:striped') - 0.15); fx.out(tl, stripedL, cue('l7:split') - 0.1);
  const DXL = 560, DXR = 1360;
  const dL = dress(world, { x: 960, y: 420, h: 520 }), dR = dress(world, { x: 960, y: 420, h: 520 }); gsap.set([dL, dR], { autoAlpha: 0 });
  const spl = cue('l7:split') - 0.1;
  tl.set([dL, dR], { autoAlpha: 1 }, spl); tl.set(dC, { autoAlpha: 0 }, spl);
  tl.to(dL, { x: DXL, rotation: -4, duration: 0.6, ease: 'power3.inOut' }, spl); tl.to(dR, { x: DXR, rotation: 4, duration: 0.6, ease: 'power3.inOut' }, spl);
  tl.to([dL, dR], { rotation: 0, duration: 0.3 }, spl + 0.6);
  ctx.sfx('whoosh', spl, { gain: 0.5 });
  dL.paint(tl, cue('l7:blue') - 0.2, DRESS_COL.bb); dR.paint(tl, cue('l7:white') - 0.2, DRESS_COL.wg);
  const lBB = label(world, 'BLUE & BLACK', { x: DXL, y: 740, size: 56, color: C.cyan, cls: 't-display' });
  const lWG = label(world, 'WHITE & GOLD', { x: DXR, y: 740, size: 56, color: C.cyan, cls: 't-display' });
  fx.in(tl, lBB, cue('l7:blue') - 0.1); fx.in(tl, lWG, cue('l7:white') - 0.1);
  ctx.sfx('pop', cue('l7:blue') - 0.1, { gain: 0.35 }); ctx.sfx('pop', cue('l7:white') - 0.1, { gain: 0.35, pitch: 3 });

  // ------------------------------------------------------------ l8: the survey as pawns
  const up = cue('l8') - 0.2;
  tl.to([dL, dR], { y: 290, scale: 0.62, duration: 0.6, ease: 'power3.inOut' }, up);
  tl.to([lBB, lWG], { y: 490, duration: 0.6, ease: 'power3.inOut' }, up);
  const PY = 640, pawns = [];
  for (let i = 0; i < 10; i++) {
    const f = figure(world, { x: 960 + (i - 4.5) * 120, y: PY, size: 120, color: C.paper }); pawns.push(f);
    fx.in(tl, f, cue('l8:survey') - 0.15 + i * 0.05, { dur: 0.3 });
  }
  ctx.sfx('tick', cue('l8:survey'), { gain: 0.35 });
  const fill = (f, col) => [...f.children].slice(1);
  const PB = '#3F63D8', PG = '#E2B23C';
  const mostAt = cue('l8:most') - 0.15, tenAt = cue('l8:three') - 0.15;
  pawns.slice(0, 7).forEach((f, i) => { tl.to(f, { x: DXL + (i - 3) * 96, duration: 0.55, ease: 'power3.inOut' }, mostAt + i * 0.03); tl.to(fill(f), { attr: { fill: PB }, duration: 0.3 }, mostAt + 0.2 + i * 0.03); });
  pawns.slice(7).forEach((f, i) => { tl.to(f, { x: DXR + (i - 1) * 110, duration: 0.55, ease: 'power3.inOut' }, tenAt + i * 0.04); tl.to(fill(f), { attr: { fill: PG }, duration: 0.3 }, tenAt + 0.2 + i * 0.04); });
  ctx.sfx('swish', mostAt, { gain: 0.35 }); ctx.sfx('swish', tenAt, { gain: 0.35 });
  const most = keyPhrase(world, '*Most:* blue & black', { x: 960, y: 860, size: 84 });
  fx.in(tl, most, cue('l8:most') - 0.1); fx.out(tl, most, cue('l8:and#2') - 0.05);
  const ten = keyPhrase(world, '*3* *in* *10:* white & gold', { x: 960, y: 860, size: 84 });
  fx.in(tl, ten, cue('l8:three') - 0.15); fx.out(tl, ten, cue('l8:Same') - 0.15);
  const same = keyPhrase(world, 'Same *pixels*, different colors', { x: 960, y: 860, size: 84 });
  fx.in(tl, same, cue('l8:Same') + 0.1);
  dL.paint(tl, cue('l8:Same') - 0.05, DRESS_COL.amb, 0.6); dR.paint(tl, cue('l8:Same') - 0.05, DRESS_COL.amb, 0.6);
  dL.paint(tl, cue('l8:different') - 0.05, DRESS_COL.bb, 0.5); dR.paint(tl, cue('l8:different') - 0.05, DRESS_COL.wg, 0.5);
  lobe.lookTo(tl, cue('l8:most'), -1, -0.4); lobe.lookTo(tl, cue('l8:three'), -0.3, -0.6); lobe.blink(tl, cue('l8:Same') + 0.3);
  const l8Out = cue('l9') - 0.25;
  for (const n of [dL, dR, lBB, lWG, same, ...pawns]) fx.out(tl, n, l8Out);

  // ------------------------------------------------------------ l9: the light each brain assumed
  const dQ = dress(world, { x: 960, y: 400, h: 460 }); fx.in(tl, dQ, cue('l9') - 0.05);
  const assumed = keyPhrase(world, 'The light it *assumed*', { x: 960, y: 820, size: 88 });
  fx.in(tl, assumed, cue('l9:light') - 0.15); fx.out(tl, assumed, cue('l9:Assume') - 0.2);
  fx.out(tl, dQ, cue('l9:Assume') - 0.25);
  lobe.lookTo(tl, cue('l9'), -1, -0.6);
  const lightPanel = (x, bg, deco) => {
    const c = el('div', '', { width: '800px', height: '540px', borderRadius: '36px', background: bg, overflow: 'hidden', boxShadow: '0 34px 60px rgba(2,4,14,.5), inset 3px 3px 0 rgba(255,255,255,.18)' });
    const s = svg('svg', { width: 800, height: 540, viewBox: '0 0 800 540' }); s.style.position = 'absolute'; c.appendChild(s); deco(s);
    world.appendChild(c); place(c, x, 420); return c;
  };
  const shadeP = lightPanel(500, 'linear-gradient(160deg, #2B4C86 0%, #1A2C55 100%)', (s) => { for (const [x, y, r] of [[60, -10, 120], [200, -40, 110], [340, -30, 100]]) s.appendChild(svg('circle', { cx: x, cy: y, r, fill: '#183F30' })); });
  const warmP = lightPanel(1420, 'radial-gradient(520px 420px at 50% 10%, #A8692A 0%, #5A3A1E 60%, #33220F 100%)', (s) => { s.append(svg('rect', { x: 396, y: 0, width: 8, height: 34, fill: '#8D7A5A' }), svg('path', { d: 'M340 70 L460 70 L430 30 L370 30 Z', fill: '#FFD23F' })); });
  const inPanel = (p, cx) => {
    const a = dress(p, { x: 220, y: 290, h: 380 });
    const r = dress(p, { x: 600, y: 290, h: 380 });
    const s = svg('svg', { width: 800, height: 540, viewBox: '0 0 800 540' }); s.style.position = 'absolute'; s.style.left = '0px'; s.style.top = '0px'; p.appendChild(s);
    const ar = arrow(s, 330, 290, 480, 290, { color: C.sun, width: 10, bend: 0 });
    return { a, r, ar, s };
  };
  const A = inPanel(shadeP), B = inPanel(warmP);
  for (const q of [A, B]) { gsap.set([q.r, q.s], { autoAlpha: 0 }); }
  const lShade = label(world, 'BLUISH SHADE', { x: 500, y: 760, size: 52, color: C.cyan, cls: 't-display' });
  const lWarm = label(world, 'WARM LIGHT', { x: 1420, y: 760, size: 52, color: C.cyan, cls: 't-display' });
  const aA = cue('l9:Assume') - 0.15, aB = cue('l9:Assume#2') - 0.15;
  fx.in(tl, shadeP, aA); fx.in(tl, lShade, cue('l9:bluish') - 0.1); ctx.sfx('pop', aA, { gain: 0.4 });
  const tA = cue('l9:take') - 0.1;
  tl.set(A.s, { autoAlpha: 1 }, tA); fx.draw(tl, A.ar.path, tA, 0.35); fx.draw(tl, A.ar.head, tA + 0.3, 0.15);
  fx.in(tl, A.r, tA + 0.35); A.r.paint(tl, cue('l9:white') - 0.3, DRESS_COL.wg, 0.5);
  const takeBlue = keyPhrase(world, 'Take the *blue* away', { x: 960, y: 880, size: 84 });
  fx.in(tl, takeBlue, cue('l9:take') - 0.15); fx.out(tl, takeBlue, cue('l9:white') - 0.15);
  const wg = keyPhrase(world, '*White* & *gold*', { x: 960, y: 880, size: 84 });
  fx.in(tl, wg, cue('l9:white') - 0.1); fx.out(tl, wg, aB - 0.1);
  fx.in(tl, warmP, aB); fx.in(tl, lWarm, cue('l9:warm') - 0.1); ctx.sfx('pop', aB, { gain: 0.4, pitch: 2 });
  const tB = cue('l9:looks#2') - 0.45;
  tl.set(B.s, { autoAlpha: 1 }, tB); fx.draw(tl, B.ar.path, tB, 0.35); fx.draw(tl, B.ar.head, tB + 0.3, 0.15);
  fx.in(tl, B.r, tB + 0.35); B.r.paint(tl, cue('l9:blue#2') - 0.25, DRESS_COL.bb, 0.5);
  const bb = keyPhrase(world, '*Blue* & *black*', { x: 960, y: 880, size: 84 });
  fx.in(tl, bb, cue('l9:blue#2') - 0.1); fx.out(tl, bb, cue('l10') - 0.25);
  tl.to(lobe, { autoAlpha: 0, duration: 0.25 }, aA - 0.1); tl.set(lobe, { x: 960, y: 420, scale: 1 }, cue('l10') - 0.4);
  for (const n of [shadeP, warmP, lShade, lWarm]) fx.out(tl, n, cue('l10') - 0.25);

  // ------------------------------------------------------------ l10: not the light, its best guess; covers a gap
  tl.fromTo(lobe, { autoAlpha: 0, scale: 0.7 }, { autoAlpha: 1, scale: 1, duration: 0.45, ease: 'back.out(1.6)', immediateRender: false }, cue('l10') - 0.1);
  lobe.lookTo(tl, cue('l10'), 0, 0);
  const notLight = keyPhrase(world, 'Not the *light*', { x: 960, y: 800, size: 96 });
  fx.in(tl, notLight, cue('l10:doesn\'t') - 0.15); fx.out(tl, notLight, cue('l10:It') - 0.12);
  const best = keyPhrase(world, 'Its *best* *guess*', { x: 960, y: 800, size: 96 });
  fx.in(tl, best, cue('l10:best') - 0.2); fx.out(tl, best, cue('l10:And') - 0.12);
  const gap = keyPhrase(world, 'Covers a *gap*', { x: 960, y: 800, size: 96 });
  fx.in(tl, gap, cue('l10:covers') - 0.15);
  lobe.blink(tl, cue('l10:show') + 0.2); lobe.lookTo(tl, cue('l10:world'), 0.5, -0.5); lobe.blink(tl, cue('l10:sometimes'));
  lobe.lookTo(tl, cue('l10:gap'), 0, 0); lobe.surprise(tl, cue('l10:Literally') - 0.05, 0.6);
  ctx.sfx('thud', cue('l10:Literally'), { gain: 0.4 });
}
