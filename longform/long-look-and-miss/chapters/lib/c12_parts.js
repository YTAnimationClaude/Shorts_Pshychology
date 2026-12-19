// Small helpers shared by c1_odd, c2_both and thumb1 (long-look-and-miss). Pure drawing; timing lives in the chapters.
import { C, el, svg, clamp } from '/engine/js/core.js';
import { stageColors } from '/engine/js/kit.js';
import { FIELD } from './search.js';

// Field centre (the point a view scales about).
export const FC = { x: FIELD.x + FIELD.w / 2, y: FIELD.y + FIELD.h / 2 };   // (960, 510)

// A view = { scale, dx, dy }: scale about the field centre, then offset by (dx, dy).
export function applyView(g, v) { g.translate(FC.x + v.dx, FC.y + v.dy); g.scale(v.scale, v.scale); g.translate(-FC.x, -FC.y); }
export function withView(g, v, fn) { g.save(); applyView(g, v); fn(); g.restore(); }
export function toScreen(v, x, y) { return { x: FC.x + v.dx + (x - FC.x) * v.scale, y: FC.y + v.dy + (y - FC.y) * v.scale }; }
export const lerpView = (a, b, u) => ({ scale: a.scale + (b.scale - a.scale) * u, dx: a.dx + (b.dx - a.dx) * u, dy: a.dy + (b.dy - a.dy) * u });

// Opaque still panel (stage colours at the fixed hue 0, no motes, no grid). Returns the node (starts hidden).
export function stillPanel(parent, { visible = false } = {}) {
  const sc = stageColors(0);
  const n = el('div', 'layer', { background: `radial-gradient(1500px 1000px at 50% 42%, ${sc.ink3} 0%, ${sc.ink2} 40%, ${sc.ink} 80%)` });
  n.appendChild(el('div', 'layer', { background: `radial-gradient(95% 95% at 50% 46%, transparent 52%, color-mix(in srgb, ${sc.ink0} 78%, transparent) 100%)` }));
  parent.appendChild(n); gsap.set(n, { autoAlpha: visible ? 1 : 0 }); return n;
}

export const sstep = (u) => { u = clamp(u); return u * u * (3 - 2 * u); };
export const outCubic = (u) => { u = clamp(u); return 1 - Math.pow(1 - u, 3); };
export const outBack = (u, s = 1.7) => { u = clamp(u); return 1 + (s + 1) * Math.pow(u - 1, 3) + s * Math.pow(u - 1, 2); };
// 1 before t0, eases to `to` over dur.
export const fadeTo = (t, t0, to = 0.35, dur = 0.25) => 1 - (1 - to) * sstep((t - t0) / dur);

// Reveal ring (canvas, screen px): pops in from 1.5x to r over 0.3 s from t0; optional fade out from t1.
export function drawRing(g, x, y, t, t0, { r = 60, color = C.sun, w = 9, t1 = Infinity } = {}) {
  if (t < t0 || t > t1 + 0.25) return;
  const u = clamp((t - t0) / 0.3), a = Math.min(u * 1.5, 1) * (1 - clamp((t - t1) / 0.25));
  g.save(); g.globalAlpha = a; g.strokeStyle = color; g.lineWidth = w;
  g.beginPath(); g.arc(x, y, r * (1.5 - 0.5 * outCubic(u)), 0, Math.PI * 2); g.stroke(); g.restore();
}

// SVG check (mint) and cross (coral) marks centred on (x, y).
export function checkMark(root, x, y, s = 1, color = C.mint) {
  const g = svg('path', { d: `M${x - 34 * s} ${y + 2 * s} L${x - 10 * s} ${y + 26 * s} L${x + 36 * s} ${y - 24 * s}`, fill: 'none', stroke: color, 'stroke-width': 14 * s, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  root.appendChild(g); gsap.set(g, { svgOrigin: `${x} ${y}` }); return g;
}
export function crossMark(root, x, y, s = 1, color = C.coral) {
  const g = svg('g', {}, [
    svg('line', { x1: x - 28 * s, y1: y - 28 * s, x2: x + 28 * s, y2: y + 28 * s, stroke: color, 'stroke-width': 14 * s, 'stroke-linecap': 'round' }),
    svg('line', { x1: x + 28 * s, y1: y - 28 * s, x2: x - 28 * s, y2: y + 28 * s, stroke: color, 'stroke-width': 14 * s, 'stroke-linecap': 'round' }),
  ]);
  root.appendChild(g); gsap.set(g, { svgOrigin: `${x} ${y}` }); return g;
}

// A fixed-size box node centred on (x, y) (so fx.in scales it about its own centre).
export function box(parent, x, y, w, h) {
  const n = el('div', 'abs', { width: w + 'px', height: h + 'px' }); parent.appendChild(n);
  gsap.set(n, { x, y, xPercent: -50, yPercent: -50 }); return n;
}

// Spotlight hop: position along a list of points, moving 0.16 s then holding; returns {x, y} or null.
export function hopAt(pts, t, t0, step = 0.42, move = 0.16) {
  if (t < t0) return null;
  const k = (t - t0) / step, i = Math.floor(k);
  if (i >= pts.length - 1) return pts[pts.length - 1];
  const u = sstep(((k - i) * step) / move);
  const a = pts[i], b = pts[i + 1];
  return { x: a.x + (b.x - a.x) * u, y: a.y + (b.y - a.y) * u };
}
