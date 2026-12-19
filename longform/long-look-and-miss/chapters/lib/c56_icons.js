// Small SVG icons and helpers for c5_more and c6_key (long-look-and-miss). Static drawings; timing lives in the chapters.
import { C, el, svg } from '/engine/js/core.js';

// A <g> with its transform origin at (x, y), so gsap scale/rotation work about that point.
export function group(root, x, y, children = []) { const g = svg('g', {}, children); root.appendChild(g); gsap.set(g, { svgOrigin: `${x} ${y}` }); return g; }

// Reveal ring (sun by default): pops from 1.35 r to r. Returns the circle.
export function ringAt(tl, root, x, y, r, at, { color = C.sun, width = 9, dash = null } = {}) {
  const c = svg('circle', { cx: x, cy: y, r, fill: 'none', stroke: color, 'stroke-width': width, opacity: 0, ...(dash ? { 'stroke-dasharray': dash } : {}) });
  root.appendChild(c);
  tl.fromTo(c, { attr: { r: r * 1.35 }, opacity: 0 }, { attr: { r }, opacity: 1, duration: 0.25, ease: 'power2.out', immediateRender: false }, at);
  return c;
}

export function check(x, y, s = 1, color = C.mint) {
  return svg('path', { d: `M${x - 26 * s} ${y} L${x - 8 * s} ${y + 20 * s} L${x + 28 * s} ${y - 22 * s}`, fill: 'none', stroke: color, 'stroke-width': 12 * s, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
}
export function cross(x, y, s = 1, color = C.coral, w = 12) {
  return svg('path', { d: `M${x - 22 * s} ${y - 22 * s} L${x + 22 * s} ${y + 22 * s} M${x + 22 * s} ${y - 22 * s} L${x - 22 * s} ${y + 22 * s}`, fill: 'none', stroke: color, 'stroke-width': w * s, 'stroke-linecap': 'round' });
}
// An eye seen from the front: almond (paper), iris (cyan), pupil (ink), glint.
export function eyeIcon(root, x, y, s = 1) {
  const g = group(root, x, y, [
    svg('path', { d: `M${x - 80 * s} ${y} Q${x} ${y - 70 * s} ${x + 80 * s} ${y} Q${x} ${y + 70 * s} ${x - 80 * s} ${y} Z`, fill: C.paper }),
    svg('circle', { cx: x, cy: y, r: 30 * s, fill: C.cyan }),
    svg('circle', { cx: x, cy: y, r: 14 * s, fill: C.ink }),
    svg('circle', { cx: x + 8 * s, cy: y - 9 * s, r: 5 * s, fill: C.paper }),
  ]);
  return g;
}
// A bullseye target.
export function target(root, x, y, r, { color = C.sun, alpha = 1 } = {}) {
  return group(root, x, y, [
    svg('circle', { cx: x, cy: y, r, fill: color, opacity: alpha }),
    svg('circle', { cx: x, cy: y, r: r * 0.66, fill: C.ink3, opacity: alpha }),
    svg('circle', { cx: x, cy: y, r: r * 0.36, fill: color, opacity: alpha }),
  ]);
}
// A door, ajar, with an arrow walking out.
export function doorIcon(root, x, y) {
  return group(root, x, y, [
    svg('rect', { x: x - 70, y: y - 100, width: 120, height: 200, rx: 6, fill: 'none', stroke: C.paper, 'stroke-width': 10 }),
    svg('path', { d: `M${x - 70} ${y - 100} L${x - 10} ${y - 80} L${x - 10} ${y + 118} L${x - 70} ${y + 100} Z`, fill: '#CFC9BC' }),
    svg('circle', { cx: x - 24, cy: y + 10, r: 7, fill: C.ink }),
    svg('path', { d: `M${x + 10} ${y} L${x + 100} ${y} M${x + 74} ${y - 26} L${x + 100} ${y} L${x + 74} ${y + 26}`, fill: 'none', stroke: C.coral, 'stroke-width': 11, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }),
  ]);
}
// A gear (8 teeth), centred on (x, y).
export function gearIcon(root, x, y, r = 80, color = C.coral) {
  const teeth = [];
  for (let i = 0; i < 8; i++) teeth.push(svg('rect', { x: x - 16, y: y - r - 22, width: 32, height: 40, rx: 6, fill: color, transform: `rotate(${i * 45} ${x} ${y})` }));
  return group(root, x, y, [...teeth, svg('circle', { cx: x, cy: y, r, fill: color }), svg('circle', { cx: x, cy: y, r: r * 0.38, fill: C.ink })]);
}
// A speech bubble (ink, sun text), tail at the bottom-left. Positioned with its centre on (x, y).
export function bubble(parent, text, { x, y, size = 84, color = C.sun, tail = 'left' } = {}) {
  const n = el('div', 't-display abs', { fontSize: size + 'px', color, background: C.ink, padding: `${size * 0.28}px ${size * 0.5}px ${size * 0.18}px`, borderRadius: size * 0.45 + 'px', whiteSpace: 'nowrap', boxShadow: '0 20px 40px rgba(2,4,14,.45), inset 3px 3px 0 rgba(120,140,255,.3)' }, text);
  const t = el('div', 'abs', { width: size * 0.5 + 'px', height: size * 0.5 + 'px', background: C.ink, left: tail === 'left' ? size * 0.5 + 'px' : 'auto', right: tail === 'right' ? size * 0.5 + 'px' : 'auto', top: 'auto', bottom: -size * 0.2 + 'px', transform: 'rotate(45deg)' });
  n.appendChild(t); parent.appendChild(n); gsap.set(n, { x, y, xPercent: -50, yPercent: -50 }); return n;
}
// A rounded pill with mono text (labels on top of pictures).
export function pill(parent, text, { x, y, size = 48, color = C.cyan, bg = 'rgba(10,15,36,.92)' } = {}) {
  const n = el('div', 't-mono abs', { fontSize: size + 'px', color, background: bg, padding: `${size * 0.2}px ${size * 0.45}px`, borderRadius: size * 0.6 + 'px', whiteSpace: 'nowrap', fontWeight: 700, letterSpacing: '.06em' }, text);
  parent.appendChild(n); gsap.set(n, { x, y, xPercent: -50, yPercent: -50 }); return n;
}
