// Lobe's shelf: the whole video's slow change (the spine of "Attention Test: This Video Changes While You Watch").
// One flat scene drawn on a canvas. Its state is a pure function of p in 0..1, and p is a function of GLOBAL video time:
// p = 0 at the very start of the video, p = 1 at the word "now" in beat r2 (c6), where the first frame and "now" sit side
// by side. Three things change slowly and continuously with p; the yellow mug NEVER changes:
//   1. the plant grows (stem 100 -> 250 px, leaves 3 -> 7, each new leaf scaling in smoothly);
//   2. the sky in the wall picture turns from day blue to sunset;
//   3. the little desk clock fades out (gone from p = 0.9).
// Every chapter that shows the shelf calls drawShelf(g, shelfP(ctx, t), opts) every frame, so the state is continuous
// across the whole video. Never animate these three things any other way, never highlight them before c6.
import { C, clamp, lerp } from '/engine/js/core.js';

const TAU = Math.PI * 2;
let P_END = null;
// global time (s) of the word "now" in r2: p reaches 1 there
export function shelfEnd(ctx) {
  if (P_END != null) return P_END;
  const b = ctx.timing.beats.find((x) => x.id === 'r2');
  const w = b && b.words.find((x) => x.w.toLowerCase().replace(/[^a-z]/g, '') === 'now');
  P_END = w ? w.s : ctx.timing.duration - 30;
  return P_END;
}
// p for a chapter-local time t
export const shelfP = (ctx, t) => clamp((ctx.T0 + t) / shelfEnd(ctx));
const sm = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
const mix = (a, b, k) => {
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16)), pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  return `rgb(${pa.map((v, i) => Math.round(lerp(v, pb[i], k))).join(',')})`;
};

// Layout of the scene in "scene units" (1 unit = 1 px at s = 1), origin = centre of the shelf board's top edge.
// The scene spans about x -430..430, y -440..90.  Default placement for narrator shots: x 1290, y 700, s 1
// (objects then sit inside x 860-1720, y 260-790).
export const SHELF = { X: 1290, Y: 700, S: 1 };
// Where the mug is (scene units, its centre): for highlight rings and Lobe's gaze.
export const MUG = { x: 120, y: -62, r: 80 };

function shadow(g, x, y, rx, ry, a = 0.38) {
  g.save(); g.fillStyle = `rgba(3,5,16,${a})`; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, TAU); g.fill(); g.restore();
}
function rr(g, x, y, w, h, r) { g.beginPath(); g.roundRect(x, y, w, h, r); }

// The wall picture (frame + mountains + sky that turns to sunset)
function picture(g, p) {
  const k = sm(p);
  const x = -240, y = -440, w = 330, h = 240;
  shadow(g, x + w / 2 + 10, y + h + 16, w * 0.46, 10, 0.25);
  g.fillStyle = '#E4DED2'; rr(g, x, y, w, h, 14); g.fill();                 // frame (paper shade)
  g.fillStyle = '#F4F1EA'; rr(g, x, y, w, h - 8, 14); g.fill();
  const ix = x + 20, iy = y + 20, iw = w - 40, ih = h - 48;
  g.save(); rr(g, ix, iy, iw, ih, 6); g.clip();
  const sky = g.createLinearGradient(0, iy, 0, iy + ih);
  sky.addColorStop(0, mix('#5FB8E0', '#E2506A', k)); sky.addColorStop(1, mix('#BFE9F7', '#FFB35C', k));
  g.fillStyle = sky; g.fillRect(ix, iy, iw, ih);
  g.fillStyle = mix('#FFF6D8', '#FFE38A', k); g.beginPath(); g.arc(ix + iw * 0.7, iy + ih * 0.36, 22, 0, TAU); g.fill();   // the sun disc (same place)
  g.fillStyle = '#2C5D74'; g.beginPath(); g.moveTo(ix, iy + ih); g.lineTo(ix + iw * 0.28, iy + ih * 0.42); g.lineTo(ix + iw * 0.52, iy + ih * 0.78); g.lineTo(ix + iw * 0.74, iy + ih * 0.5); g.lineTo(ix + iw, iy + ih * 0.86); g.lineTo(ix + iw, iy + ih); g.fill();
  g.fillStyle = '#1E4456'; g.beginPath(); g.moveTo(ix, iy + ih); g.lineTo(ix + iw * 0.18, iy + ih * 0.78); g.lineTo(ix + iw * 0.44, iy + ih); g.fill();
  g.restore();
}

// The plant: pot + stem + leaves; grows with p
function plant(g, p) {
  const k = sm(p), x = -340, base = 0;
  const stemH = lerp(100, 250, k);
  shadow(g, x + 6, base + 4, 74, 11);
  // leaves along the stem: leaf i appears (scales in) when k passes its threshold
  const leaves = [
    { at: 0.00, f: 0.35, side: -1 }, { at: 0.00, f: 0.62, side: 1 }, { at: 0.00, f: 0.92, side: -1 },
    { at: 0.15, f: 0.5, side: 1 }, { at: 0.35, f: 0.78, side: 1 }, { at: 0.55, f: 0.2, side: 1 }, { at: 0.75, f: 1.0, side: 1 },
  ];
  const potTop = base - 104;
  g.strokeStyle = '#2F8A57'; g.lineWidth = 10; g.lineCap = 'round';
  g.beginPath(); g.moveTo(x, potTop + 6); g.quadraticCurveTo(x - 12, potTop - stemH * 0.5, x + 4, potTop - stemH); g.stroke();
  for (const L of leaves) {
    const s = L.at === 0 ? 1 : sm((k - L.at) / 0.2);
    if (s <= 0) continue;
    const ly = potTop - stemH * L.f, lx = x + (L.f > 0.5 ? 2 : -6);
    const len = 78 * s, wid = 30 * s, ang = L.side * (0.55 + 0.25 * L.f);
    g.save(); g.translate(lx, ly); g.rotate(L.side > 0 ? -ang : Math.PI - ang);
    g.fillStyle = '#3FA66B'; g.beginPath(); g.ellipse(len / 2, 0, len / 2, wid / 2, 0, 0, TAU); g.fill();
    g.fillStyle = '#2F8A57'; g.beginPath(); g.ellipse(len / 2, wid * 0.12, len / 2 * 0.92, wid / 2 * 0.45, 0, 0, Math.PI); g.fill();
    g.restore();
  }
  // pot (paper shade, flat 3D)
  g.fillStyle = '#CFC9BC'; g.beginPath(); g.moveTo(x - 62, potTop); g.lineTo(x + 62, potTop); g.lineTo(x + 48, base); g.lineTo(x - 48, base); g.fill();
  g.fillStyle = '#F4F1EA'; g.beginPath(); g.moveTo(x - 62, potTop); g.lineTo(x + 20, potTop); g.lineTo(x + 6, base); g.lineTo(x - 48, base); g.fill();
  g.fillStyle = '#E4DED2'; rr(g, x - 70, potTop - 14, 140, 24, 8); g.fill();
}

// Books: fixed
function books(g) {
  const B = [
    { x: -150, w: 46, h: 190, c: '#1C9CC4', l: '#3DDCFF' },
    { x: -100, w: 40, h: 160, c: '#CFC9BC', l: '#F4F1EA' },
    { x: -56, w: 52, h: 205, c: '#2A3463', l: '#3A4680' },
  ];
  shadow(g, -80, 4, 120, 10);
  for (const b of B) {
    g.fillStyle = b.c; rr(g, b.x, -b.h, b.w, b.h, 6); g.fill();
    g.fillStyle = b.l; rr(g, b.x, -b.h, b.w * 0.42, b.h, 6); g.fill();
    g.fillStyle = 'rgba(10,15,36,0.25)'; g.fillRect(b.x + 6, -b.h + 30, b.w - 12, 8); g.fillRect(b.x + 6, -44, b.w - 12, 8);
  }
}

// The yellow mug: NEVER changes
export function mug(g, x = MUG.x, y = 0, s = 1) {
  g.save(); g.translate(x, y); g.scale(s, s);
  shadow(g, 8, 4, 86, 12);
  g.strokeStyle = '#D9A514'; g.lineWidth = 22; g.beginPath(); g.arc(70, -66, 38, -1.3, 1.3); g.stroke();
  g.fillStyle = '#D9A514'; rr(g, -66, -128, 132, 128, 22); g.fill();
  g.fillStyle = '#FFD23F'; rr(g, -66, -128, 100, 128, 22); g.fill();
  g.fillStyle = '#FFE38A'; rr(g, -50, -116, 16, 92, 8); g.fill();
  g.fillStyle = '#B88A10'; g.beginPath(); g.ellipse(0, -128, 66, 10, 0, 0, TAU); g.fill();
  g.restore();
}

// The little desk clock: fades out (fully gone from p = 0.9); hands fixed at 10:10
function clock(g, p) {
  const a = 1 - sm((p - 0.05) / 0.85);
  if (a <= 0.002) return;
  const x = 330, cy = -82;
  g.save(); g.globalAlpha = a;
  shadow(g, x + 6, 4, 62, 10);
  g.fillStyle = '#1C9CC4'; rr(g, x - 40, -24, 80, 24, 8); g.fill();          // base
  g.fillStyle = '#1C9CC4'; g.beginPath(); g.arc(x, cy, 66, 0, TAU); g.fill();
  g.fillStyle = '#3DDCFF'; g.beginPath(); g.arc(x - 4, cy - 4, 62, 0, TAU); g.fill();
  g.fillStyle = '#F4F1EA'; g.beginPath(); g.arc(x - 4, cy - 4, 48, 0, TAU); g.fill();
  g.strokeStyle = '#0A0F24'; g.lineCap = 'round';
  g.lineWidth = 7; g.beginPath(); g.moveTo(x - 4, cy - 4); g.lineTo(x - 4 + 26 * Math.cos(-2.6), cy - 4 + 26 * Math.sin(-2.6)); g.stroke();
  g.lineWidth = 5; g.beginPath(); g.moveTo(x - 4, cy - 4); g.lineTo(x - 4 + 36 * Math.cos(-0.55), cy - 4 + 36 * Math.sin(-0.55)); g.stroke();
  g.fillStyle = '#0A0F24'; g.beginPath(); g.arc(x - 4, cy - 4, 6, 0, TAU); g.fill();
  g.restore();
}

// Draw the whole shelf scene. opts: { x, y, s (scale), alpha }. The board itself spans x -430..430.
export function drawShelf(g, p, { x = SHELF.X, y = SHELF.Y, s = SHELF.S, alpha = 1 } = {}) {
  if (alpha <= 0.001) return;
  g.save(); g.globalAlpha = alpha; g.translate(x, y); g.scale(s, s);
  picture(g, p);
  // the board (flat 3D: top face, front face, two brackets)
  g.fillStyle = '#1B2350'; g.fillRect(-380, 34, 30, 60); g.fillRect(350, 34, 30, 60);
  g.fillStyle = '#3A4680'; rr(g, -430, -6, 860, 18, 6); g.fill();
  g.fillStyle = '#2A3463'; rr(g, -430, 8, 860, 34, 6); g.fill();
  shadow(g, 0, 58, 420, 12, 0.3);
  plant(g, p);
  books(g);
  mug(g);
  clock(g, p);
  g.restore();
}

// The mug's centre in screen px for a placement (for rings and Lobe's gaze)
export const mugAt = ({ x = SHELF.X, y = SHELF.Y, s = SHELF.S } = {}) => ({ x: x + MUG.x * s, y: y + MUG.y * s, r: MUG.r * s });
