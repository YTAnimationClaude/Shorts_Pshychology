// Writer C helpers (c4_seconds, c5_fold): flat SVG icons on a 100 x 100 grid, one light from the top-left.
// icon(parent, name, { x, y, size }) returns a centred <svg> node (placed with place()).
import { C, svg } from '/engine/js/core.js';
import { place } from '/engine/js/kit.js';

const SH = 'rgba(3,5,16,.45)';
const PS = '#CFC9BC';

const DRAW = {
  // coffee cup on a saucer, two steam curls
  cup: () => [
    svg('ellipse', { cx: 50, cy: 92, rx: 40, ry: 6, fill: SH }),
    svg('ellipse', { cx: 48, cy: 84, rx: 40, ry: 8, fill: PS }),
    svg('path', { d: 'M18 40 L78 40 L72 78 C70 84 64 86 58 86 L38 86 C32 86 26 84 24 78 Z', fill: C.paper }),
    svg('path', { d: 'M60 40 L78 40 L72 78 C70 84 64 86 58 86 L52 86 C58 80 62 60 60 40 Z', fill: PS }),
    svg('path', { d: 'M77 48 C94 46 94 70 74 70', fill: 'none', stroke: C.paper, 'stroke-width': 7, 'stroke-linecap': 'round' }),
    svg('ellipse', { cx: 48, cy: 41, rx: 30, ry: 5, fill: '#7A4A2A' }),
    svg('path', { d: 'M38 30 C32 22 44 18 38 8', fill: 'none', stroke: 'rgba(244,241,234,.55)', 'stroke-width': 5, 'stroke-linecap': 'round' }),
    svg('path', { d: 'M56 30 C50 22 62 18 56 8', fill: 'none', stroke: 'rgba(244,241,234,.55)', 'stroke-width': 5, 'stroke-linecap': 'round' }),
  ],
  // suitcase (holiday) with two straps and a handle
  suitcase: () => [
    svg('ellipse', { cx: 50, cy: 92, rx: 42, ry: 6, fill: SH }),
    svg('path', { d: 'M38 26 L38 16 C38 12 40 10 44 10 L56 10 C60 10 62 12 62 16 L62 26', fill: 'none', stroke: PS, 'stroke-width': 7 }),
    svg('rect', { x: 8, y: 24, width: 84, height: 64, rx: 10, fill: C.cyan }),
    svg('rect', { x: 52, y: 24, width: 40, height: 64, rx: 10, fill: '#1C9CC4' }),
    svg('rect', { x: 24, y: 24, width: 8, height: 64, fill: C.sun }),
    svg('rect', { x: 68, y: 24, width: 8, height: 64, fill: '#D9A514' }),
    svg('path', { d: 'M14 30 L40 30', stroke: '#A3EFFF', 'stroke-width': 4, 'stroke-linecap': 'round' }),
  ],
  house: () => [
    svg('ellipse', { cx: 50, cy: 94, rx: 42, ry: 5, fill: SH }),
    svg('rect', { x: 18, y: 46, width: 64, height: 46, fill: C.paper }),
    svg('rect', { x: 52, y: 46, width: 30, height: 46, fill: PS }),
    svg('path', { d: 'M8 50 L50 12 L92 50 Z', fill: C.coral }),
    svg('path', { d: 'M50 12 L92 50 L76 50 Z', fill: '#C93A31' }),
    svg('rect', { x: 42, y: 64, width: 16, height: 28, rx: 3, fill: C.ink3 }),
    svg('rect', { x: 24, y: 56, width: 13, height: 13, rx: 2, fill: C.sun }),
    svg('rect', { x: 64, y: 56, width: 13, height: 13, rx: 2, fill: '#D9A514' }),
  ],
  mountain: () => [
    svg('ellipse', { cx: 50, cy: 94, rx: 46, ry: 5, fill: SH }),
    svg('path', { d: 'M2 92 L40 18 L60 50 L70 36 L98 92 Z', fill: '#8D94B8' }),
    svg('path', { d: 'M40 18 L60 50 L56 92 L98 92 L70 36 L60 50 Z', fill: '#646B91' }),
    svg('path', { d: 'M40 18 L50 37 L44 33 L38 40 L32 34 Z', fill: C.paper }),
    svg('path', { d: 'M70 36 L77 50 L72 47 L66 51 L64 46 Z', fill: C.paper }),
  ],
  // calendar-free clock face; the hand is returned as .hand (rotate it about 50 50)
  clock: () => [
    svg('ellipse', { cx: 50, cy: 96, rx: 34, ry: 4, fill: SH }),
    svg('circle', { cx: 50, cy: 50, r: 44, fill: C.paper }),
    svg('path', { d: 'M81 19 A44 44 0 0 1 19 81 A44 44 0 0 0 81 19 Z', fill: PS }),
    ...Array.from({ length: 12 }, (_, i) => svg('line', { x1: 50, y1: 12, x2: 50, y2: i % 3 ? 17 : 21, stroke: C.ink3, 'stroke-width': i % 3 ? 2.5 : 4, 'stroke-linecap': 'round', transform: `rotate(${i * 30} 50 50)` })),
    svg('line', { x1: 50, y1: 50, x2: 50, y2: 30, stroke: C.ink3, 'stroke-width': 6, 'stroke-linecap': 'round', transform: 'rotate(120 50 50)' }),
    svg('circle', { cx: 50, cy: 50, r: 5, fill: C.coral }),
  ],
};

export function icon(parent, name, { x = 960, y = 540, size = 160 } = {}) {
  const s = svg('svg', { width: size, height: size, viewBox: '0 0 100 100' }); s.style.overflow = 'visible';
  for (const n of DRAW[name]()) s.appendChild(n);
  if (name === 'clock') {
    const hand = svg('line', { x1: 50, y1: 54, x2: 50, y2: 18, stroke: C.sun, 'stroke-width': 4, 'stroke-linecap': 'round' });
    s.insertBefore(hand, s.lastChild); s.hand = hand;
  }
  parent.appendChild(s); place(s, x, y); return s;
}

// A half-day / half-night disc (sun half, moon half) that turns: day.set(angleDeg). Flash-safe (a slow rotation).
export function dayNight(parent, { x = 960, y = 540, size = 120 } = {}) {
  const s = svg('svg', { width: size, height: size, viewBox: '-50 -50 100 100' }); s.style.overflow = 'visible';
  const g = svg('g', {}, [
    svg('path', { d: 'M-46 0 A46 46 0 0 1 46 0 Z', fill: '#3A4680' }),
    svg('path', { d: 'M-46 0 A46 46 0 0 0 46 0 Z', fill: '#2A6FA0' }),
    svg('circle', { cx: 0, cy: -24, r: 12, fill: C.paper }),
    svg('circle', { cx: 5, cy: -27, r: 10, fill: '#3A4680' }),
    svg('circle', { cx: 0, cy: 24, r: 13, fill: C.sun }),
  ]);
  s.appendChild(svg('circle', { r: 49, fill: 'none', stroke: 'rgba(244,241,234,.25)', 'stroke-width': 3 }));
  s.appendChild(g); parent.appendChild(s); place(s, x, y);
  s.set = (deg) => g.setAttribute('transform', `rotate(${deg.toFixed(2)})`);
  return s;
}
