// Shared parts for c2_switch and c3_circle (owned by the c2/c3 writer).
// Flat vector hands (paper #F4F1EA, shade #CFC9BC bottom-right, soft contact shadow), a pen, a metronome,
// colour helpers and a few pure phase functions. Everything is SVG built once; motion is set from ctx.onFrame.
import { C, el, svg, clamp } from '/engine/js/core.js';

export const PAPER = C.paper, SHADE = '#CFC9BC', SHADOW = 'rgba(3,5,16,.42)';
export const D2R = Math.PI / 180, TAU = Math.PI * 2;
export const sstep = (u) => { u = clamp(u); return u * u * (3 - 2 * u); };
export const prog = (t, a, b) => clamp((t - a) / (b - a));

export function scene(parent) { const n = el('div', 'layer'); parent.appendChild(n); return n; }

// hex colour lerp ('#rrggbb')
export function mix(a, b, u) {
  const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const A = p(a), B = p(b); u = clamp(u);
  return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * u).toString(16).padStart(2, '0')).join('');
}

// a shape drawn twice: shade copy offset to the bottom-right, then the paper copy on top
function shaded(g, make, { fill = PAPER, shade = SHADE, dx = 6, dy = 7 } = {}) {
  const s = make(shade); const sg = svg('g', { transform: `translate(${dx} ${dy})` }); sg.appendChild(s); g.appendChild(sg);
  const f = make(fill); g.appendChild(f); return f;
}
const rr = (x, y, w, h, r) => (fill) => svg('rect', { x, y, width: w, height: h, rx: r, fill });
const circ = (cx, cy, r) => (fill) => svg('circle', { cx, cy, r, fill });

// Upright hand seen from the back, index finger up (wagging fingers). Built as a RIGHT hand (index on its left,
// the inner side); side 'L' mirrors it. set(deg) tilts the index finger in SCREEN degrees (+ = tip to the right).
// opts.arm = forearm length; opts.bands = draw two muscle bands on the forearm (inner/outer), setBands(inner, outer) 0..1.
export function fingerHand(root, { x = 0, y = 0, s = 1, side = 'R', arm = 170, bands = false } = {}) {
  const mx = side === 'L' ? -1 : 1;
  const g = svg('g', { transform: `translate(${x} ${y}) scale(${s * mx} ${s})` });
  g.appendChild(svg('ellipse', { cx: 6, cy: arm + 8, rx: 96, ry: 13, fill: SHADOW }));
  shaded(g, rr(-62, -10, 124, arm, 34));
  let bIn = null, bOut = null;
  if (bands) {
    bIn = svg('rect', { x: -48, y: 40, width: 34, height: arm - 80, rx: 17, fill: '#BDB6A8' });
    bOut = svg('rect', { x: 14, y: 40, width: 34, height: arm - 80, rx: 17, fill: '#BDB6A8' });
    g.append(bIn, bOut);
  }
  shaded(g, (f) => svg('ellipse', { cx: -96, cy: -52, rx: 25, ry: 54, fill: f, transform: 'rotate(-16 -96 -52)' }));
  shaded(g, rr(-92, -150, 184, 172, 50));
  // folded middle, ring and little fingers: knuckle bumps on top of the palm
  shaded(g, circ(-6, -148, 31)); shaded(g, circ(42, -143, 28)); shaded(g, circ(80, -128, 22));
  const fin = svg('g', {}); g.appendChild(fin);
  shaded(fin, rr(-83, -352, 54, 236, 27));
  fin.appendChild(svg('path', { d: 'M-74 -250 Q-56 -244 -38 -250', fill: 'none', stroke: SHADE, 'stroke-width': 5, 'stroke-linecap': 'round' }));
  root.appendChild(g);
  const set = (deg) => fin.setAttribute('transform', `rotate(${(deg * mx).toFixed(2)} -56 -136)`);
  // tip position in screen coords for a given screen angle (for motion arcs)
  const tip = (deg) => { const a = deg * D2R, L = 225 * s; const bx = x + mx * -56 * s, by = y - 136 * s; return [bx + L * Math.sin(a), by - L * Math.cos(a)]; };
  const setBands = (inner, outer) => { if (!bIn) return; bIn.setAttribute('fill', mix('#BDB6A8', C.sun, inner)); bOut.setAttribute('fill', mix('#BDB6A8', C.sun, outer)); };
  const pos = (nx, ny) => { x = nx; y = ny; g.setAttribute('transform', `translate(${nx.toFixed(1)} ${ny.toFixed(1)}) scale(${s * mx} ${s})`); };
  set(0);
  return { g, set, tip, setBands, pos, get base() { return [x + mx * -56 * s, y - 136 * s]; } };
}

// Inner/outer muscle intensity for a hand from its SCREEN angle (side L/R), 0..1 each.
export function bandsFor(side, deg, A = 22) { const local = side === 'L' ? -deg : deg; return [clamp(-local / A), clamp(local / A)]; }

// Top-down hand on a table, fingers pointing up the screen. kind 'point': LEFT hand, index finger extended, the
// fingertip at the returned .tip. kind 'pen': RIGHT hand in a writing grip, the pen tip at .tip.
export function topHand(root, { x = 0, y = 0, s = 1, kind = 'point', rot = 0 } = {}) {
  const g = svg('g', { transform: `translate(${x} ${y}) rotate(${rot}) scale(${s})` });
  let tip;
  if (kind === 'point') {
    g.appendChild(svg('ellipse', { cx: 18, cy: 40, rx: 120, ry: 150, fill: 'rgba(3,5,16,.3)' }));
    shaded(g, rr(-62, 60, 124, 400, 44));
    shaded(g, (f) => svg('rect', { x: 72, y: -56, width: 42, height: 130, rx: 21, fill: f, transform: 'rotate(14 93 10)' }));
    shaded(g, rr(-92, -96, 178, 206, 62));
    shaded(g, circ(-64, -86, 26)); shaded(g, circ(-26, -102, 28)); shaded(g, circ(12, -106, 28));
    shaded(g, rr(30, -306, 46, 240, 23));
    tip = [53, -290];
  } else {
    g.appendChild(svg('ellipse', { cx: 14, cy: 30, rx: 100, ry: 130, fill: 'rgba(3,5,16,.3)' }));
    shaded(g, rr(-62, 60, 124, 400, 44));
    shaded(g, rr(-86, -100, 172, 200, 70));
    shaded(g, circ(40, -96, 28)); shaded(g, circ(70, -70, 24));
    // the pen lies over the hand: tip up-left in front of the fingers, back end over the knuckles
    const pg = svg('g', { transform: 'rotate(-28)' }); g.appendChild(pg);
    pen(pg, { x: 0, y: -40, len: 400, w: 26 });
    // index finger along the pen and the thumb pinching it from the left
    shaded(g, (f) => svg('rect', { x: -8, y: -196, width: 40, height: 140, rx: 20, fill: f, transform: 'rotate(-28 0 -40) translate(-26 0)' }));
    shaded(g, (f) => svg('rect', { x: -104, y: -130, width: 40, height: 116, rx: 20, fill: f, transform: 'rotate(22 -84 -72)' }));
    const a = -28 * D2R; tip = [240 * Math.sin(a), -240 * Math.cos(a)];   // pen tip (0,-240) in the pen group, rotated
  }
  root.appendChild(g);
  // tip in screen coords
  const r = rot * D2R, [lx, ly] = tip;
  const sx = x + s * (lx * Math.cos(r) - ly * Math.sin(r)), sy = y + s * (lx * Math.sin(r) + ly * Math.cos(r));
  return { g, tip: [sx, sy] };
}

// A flat pen, axis vertical, centred on (x, y), tip pointing up. Sun body, dark tip, ink cap end.
export function pen(root, { x = 0, y = 0, len = 400, w = 28, rot = 0 } = {}) {
  const h = len / 2;
  const g = svg('g', { transform: `translate(${x} ${y}) rotate(${rot})` });
  g.append(
    svg('rect', { x: -w / 2 + 5, y: -h + 40 + 6, width: w, height: len - 40, rx: w / 2, fill: 'rgba(3,5,16,.35)' }),
    svg('path', { d: `M${-w / 2 + 3} ${-h + 46} L0 ${-h} L${w / 2 - 3} ${-h + 46} Z`, fill: '#E9E4D8' }),
    svg('path', { d: `M-5 ${-h + 14} L0 ${-h} L5 ${-h + 14} Z`, fill: '#1A2236' }),
    svg('rect', { x: -w / 2, y: -h + 40, width: w, height: len - 40, rx: w / 2, fill: '#D9A514' }),
    svg('rect', { x: -w / 2, y: -h + 40, width: w * 0.62, height: len - 40, rx: w * 0.31, fill: C.sun }),
    svg('rect', { x: -w / 2, y: h - 70, width: w, height: 70, rx: w / 2, fill: '#1A2236' }),
    svg('rect', { x: w / 2 - 4, y: h - 150, width: 8, height: 110, rx: 4, fill: '#2A3350' }),
  );
  root.appendChild(g); return g;
}

// Metronome on a table: base at (x, y). Returns { g, set(deg) } (arm angle, screen degrees).
export function metronome(root, { x = 0, y = 0, s = 1 } = {}) {
  const g = svg('g', { transform: `translate(${x} ${y}) scale(${s})` });
  g.appendChild(svg('ellipse', { cx: 10, cy: 4, rx: 110, ry: 12, fill: SHADOW }));
  shaded(g, (f) => svg('path', { d: 'M-92 0 L92 0 L58 -270 Q0 -292 -58 -270 Z', fill: f }));
  g.appendChild(svg('path', { d: 'M-52 -26 L52 -26 L34 -236 L-34 -236 Z', fill: '#1A2236' }));
  const arm = svg('g', {}, [
    svg('rect', { x: -5, y: -214, width: 10, height: 214, rx: 5, fill: '#E9E4D8' }),
    svg('rect', { x: -20, y: -170, width: 40, height: 34, rx: 9, fill: C.sun }),
  ]);
  g.appendChild(arm);
  g.appendChild(svg('circle', { cx: 0, cy: -36, r: 12, fill: SHADE }));
  root.appendChild(g);
  const set = (deg) => arm.setAttribute('transform', `translate(0 -36) rotate(${deg.toFixed(2)})`);
  set(0);
  return { g, set };
}

// Cycles elapsed since T0 for a frequency ramp f0 -> f1 (Hz) between T0 and T1, constant outside (continuous).
export function cyclesRamp(t, T0, T1, f0, f1) {
  if (t <= T0) return f0 * (t - T0);
  const T = T1 - T0;
  if (t <= T1) { const u = t - T0; return f0 * u + ((f1 - f0) * u * u) / (2 * T); }
  return f0 * T + ((f1 - f0) * T) / 2 + f1 * (t - T1);
}
// times in [a, b] where cycles(t) hits k/2 + off (monotonic cycles), by bisection
export function crossings(cyc, a, b, off = 0.25) {
  const out = []; const c0 = cyc(a), c1 = cyc(b);
  for (let k = Math.ceil((c0 - off) * 2); (k / 2 + off) <= c1; k++) {
    const target = k / 2 + off; let lo = a, hi = b;
    for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (cyc(m) < target) lo = m; else hi = m; }
    out.push((lo + hi) / 2);
  }
  return out;
}

// Small check mark / cross as SVG paths
export function check(root, x, y, size = 60, color = C.mint) {
  const p = svg('path', { d: `M${x - size * 0.5} ${y} L${x - size * 0.12} ${y + size * 0.38} L${x + size * 0.55} ${y - size * 0.42}`, fill: 'none', stroke: color, 'stroke-width': size * 0.18, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  root.appendChild(p); return p;
}
export function cross(root, x, y, size = 60, color = C.coral) {
  const d = size / 2;
  const g = svg('g', {}, [
    svg('path', { d: `M${x - d} ${y - d} L${x + d} ${y + d}`, stroke: color, 'stroke-width': size * 0.2, 'stroke-linecap': 'round' }),
    svg('path', { d: `M${x + d} ${y - d} L${x - d} ${y + d}`, stroke: color, 'stroke-width': size * 0.2, 'stroke-linecap': 'round' }),
  ]);
  root.appendChild(g); return g;
}

// Cycles for a piecewise-linear frequency profile knots [[t, f], ...] (sorted); constant outside; 0 at knots[0].
export function cyclesPL(knots) {
  const acc = [0];
  for (let i = 1; i < knots.length; i++) { const [t0, f0] = knots[i - 1], [t1, f1] = knots[i]; acc.push(acc[i - 1] + ((f0 + f1) / 2) * (t1 - t0)); }
  return (t) => {
    if (t <= knots[0][0]) return knots[0][1] * (t - knots[0][0]);
    for (let i = 1; i < knots.length; i++) {
      const [t0, f0] = knots[i - 1], [t1, f1] = knots[i];
      if (t <= t1) { const u = t - t0, T = t1 - t0 || 1e-6; return acc[i - 1] + f0 * u + ((f1 - f0) * u * u) / (2 * T); }
    }
    const n = knots.length - 1; return acc[n] + knots[n][1] * (t - knots[n][0]);
  };
}
