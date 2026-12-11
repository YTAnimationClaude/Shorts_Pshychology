// Small flat-vector parts shared by c2_delay and c3_phi (video 4). Static drawings only; timing lives in the chapters.
import { C, el, svg } from '/engine/js/core.js';

// A full-stage container (a 'layer' div) that a whole scene lives in, so it can be faded in/out as one.
export function scene(parent) { const n = el('div', 'layer'); parent.appendChild(n); return n; }

// Fixation cross: paper, two bars 44 x 8 px, centred on (x, y). For SVG roots.
export function crossSvg(root, x, y, { color = C.paper, len = 44, w = 8 } = {}) {
  const g = svg('g', {}, [
    svg('rect', { x: x - len / 2, y: y - w / 2, width: len, height: w, fill: color }),
    svg('rect', { x: x - w / 2, y: y - len / 2, width: w, height: len, fill: color }),
  ]);
  root.appendChild(g); return g;
}
// Same, drawn on a 2D canvas.
export function crossCanvas(g, x, y, { color = C.paper, len = 44, w = 8 } = {}) {
  g.fillStyle = color; g.fillRect(x - len / 2, y - w / 2, len, w); g.fillRect(x - w / 2, y - len / 2, w, len);
}

// A flat disc with a top-left rim light and a soft contact shadow (canvas). Used for the dots in diagrams.
export function discCanvas(g, x, y, r, fill, { shade = null, alpha = 1, shadow = true } = {}) {
  g.save(); g.globalAlpha = alpha;
  if (shadow) { g.fillStyle = 'rgba(3,5,16,.35)'; g.beginPath(); g.ellipse(x + r * 0.12, y + r * 0.22, r, r, 0, 0, 6.2832); g.fill(); }
  g.fillStyle = fill; g.beginPath(); g.arc(x, y, r, 0, 6.2832); g.fill();
  if (shade) { g.fillStyle = shade; g.beginPath(); g.arc(x, y, r, -0.2, 1.75); g.arc(x - r * 0.18, y - r * 0.18, r, 1.75, -0.2, true); g.fill(); }
  g.restore();
}

// Side view of an eye (light enters on the LEFT, retina at the RIGHT). Returns { g, retina: [[x,y]...], lens: [x,y], back: [x,y] }.
export function eyeSide(root, cx, cy, R = 140) {
  const id = 'c23eye' + Math.round(cx) + '_' + Math.round(cy);
  const g = svg('g', {});
  g.append(
    svg('ellipse', { cx: cx + 20, cy: cy + R + 26, rx: R * 0.95, ry: 16, fill: 'rgba(3,5,16,.4)' }),
    // optic nerve (behind the ball)
    svg('path', { d: `M${cx + R * 0.6} ${cy - 22 + 12} L${cx + R + 150} ${cy - 20 + 12} Q${cx + R + 172} ${cy + 12} ${cx + R + 150} ${cy + 20 + 12} L${cx + R * 0.6} ${cy + 22 + 12} Z`, fill: '#CFC9BC' }),
    svg('defs', {}, [svg('clipPath', { id }, [svg('circle', { cx, cy, r: R })])]),
    svg('circle', { cx, cy, r: R, fill: '#CFC9BC' }),
    svg('g', { 'clip-path': `url(#${id})` }, [svg('circle', { cx: cx - 18, cy: cy - 20, r: R, fill: C.paper })]),
    // retina: a coral arc on the back wall
    svg('path', { d: arcPath(cx, cy, R - 14, -62, 62), fill: 'none', stroke: C.coral, 'stroke-width': 12, 'stroke-linecap': 'round' }),
    // cornea bulge, iris (two pieces with the pupil gap), lens
    svg('ellipse', { cx: cx - R + 4, cy, rx: 34, ry: 74, fill: '#A3EFFF', opacity: 0.45 }),
    svg('rect', { x: cx - R + 6, y: cy - 70, width: 16, height: 44, rx: 8, fill: '#1C9CC4' }),
    svg('rect', { x: cx - R + 6, y: cy + 26, width: 16, height: 44, rx: 8, fill: '#1C9CC4' }),
    svg('ellipse', { cx: cx - R + 46, cy, rx: 20, ry: 42, fill: '#A3EFFF', opacity: 0.85 }),
    svg('path', { d: `M${cx - R * 0.62} ${cy - R * 0.62} A ${R} ${R} 0 0 1 ${cx - R * 0.1} ${cy - R * 0.98}`, fill: 'none', stroke: '#FFFFFF', 'stroke-width': 7, 'stroke-linecap': 'round', opacity: 0.6 }),
  );
  root.appendChild(g);
  const pt = (deg, r = R - 14) => [cx + r * Math.cos((deg * Math.PI) / 180), cy + r * Math.sin((deg * Math.PI) / 180)];
  return { g, lens: [cx - R + 46, cy], retina: [pt(-34), pt(0), pt(34)], back: [cx + R + 150, cy + 12] };
}
export function arcPath(cx, cy, r, a0, a1) {
  const p = (a) => [cx + r * Math.cos((a * Math.PI) / 180), cy + r * Math.sin((a * Math.PI) / 180)];
  const [x0, y0] = p(a0), [x1, y1] = p(a1);
  return `M${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${Math.abs(a1 - a0) > 180 ? 1 : 0} 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`;
}

// A stopwatch (flat). Returns { g, wedge } where wedge.set(p) fills 0..1 of the dial.
export function stopwatch(root, cx, cy, r = 84) {
  const wedge = svg('path', { d: '', fill: C.sun, opacity: 0.9 });
  const hand = svg('line', { x1: cx, y1: cy, x2: cx, y2: cy - r * 0.78, stroke: C.ink, 'stroke-width': 8, 'stroke-linecap': 'round' });
  const g = svg('g', {}, [
    svg('ellipse', { cx: cx + 8, cy: cy + r + 16, rx: r * 0.85, ry: 10, fill: 'rgba(3,5,16,.4)' }),
    svg('rect', { x: cx - 16, y: cy - r - 30, width: 32, height: 26, rx: 6, fill: '#CFC9BC' }),
    svg('rect', { x: cx - 28, y: cy - r - 44, width: 56, height: 18, rx: 9, fill: C.paper }),
    svg('circle', { cx, cy, r: r + 12, fill: C.paper }),
    svg('circle', { cx, cy, r, fill: '#E6E1D6' }),
    wedge, hand,
    svg('circle', { cx, cy, r: 9, fill: C.ink }),
  ]);
  root.appendChild(g);
  g.set = (p) => {
    p = Math.max(0, Math.min(1, p));
    const a = -Math.PI / 2 + p * Math.PI * 2, rr = r * 0.92;
    const x = cx + rr * Math.cos(a), y = cy + rr * Math.sin(a);
    wedge.setAttribute('d', p <= 0 ? '' : p >= 0.999 ? `M${cx} ${cy - rr} A ${rr} ${rr} 0 1 1 ${cx - 0.01} ${cy - rr} Z` : `M${cx} ${cy} L${cx} ${cy - rr} A ${rr} ${rr} 0 ${p > 0.5 ? 1 : 0} 1 ${x.toFixed(1)} ${y.toFixed(1)} Z`);
    hand.setAttribute('x2', (cx + r * 0.78 * Math.cos(a)).toFixed(1)); hand.setAttribute('y2', (cy + r * 0.78 * Math.sin(a)).toFixed(1));
  };
  g.set(0);
  return g;
}

// A flat tennis ball on a canvas (sun with the white seam).
export function tennisBall(g, x, y, r, { alpha = 1, rot = 0 } = {}) {
  g.save(); g.globalAlpha = alpha;
  g.fillStyle = 'rgba(3,5,16,.35)'; g.beginPath(); g.ellipse(x + 6, y + r + 14, r * 0.8, 8, 0, 0, 6.2832); g.fill();
  g.fillStyle = C.sun; g.beginPath(); g.arc(x, y, r, 0, 6.2832); g.fill();
  g.fillStyle = '#D9A514'; g.beginPath(); g.arc(x, y, r, -0.2, 1.75); g.arc(x - r * 0.2, y - r * 0.2, r, 1.75, -0.2, true); g.fill();
  g.translate(x, y); g.rotate(rot);
  g.strokeStyle = C.paper; g.lineWidth = Math.max(3, r * 0.12); g.lineCap = 'round';
  g.beginPath(); g.arc(-r * 1.25, 0, r * 0.95, -0.75, 0.75); g.stroke();
  g.beginPath(); g.arc(r * 1.25, 0, r * 0.95, Math.PI - 0.75, Math.PI + 0.75); g.stroke();
  g.restore();
}
