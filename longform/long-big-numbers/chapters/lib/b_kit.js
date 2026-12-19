// Writer B's shared helpers for c2_ladder and c3_dots (long-big-numbers). Nothing here is used by other writers.
import { C, el, svg } from '/engine/js/core.js';
import { stageColors, stageProgress, label } from '/engine/js/kit.js';

export function kitB(ctx) {
  const { tl } = ctx;
  // plain fades (no scale), safe for nodes that were already popped in
  const show = (n, at, d = 0.3) => tl.fromTo(n, { autoAlpha: 0 }, { autoAlpha: 1, duration: d, ease: 'none', immediateRender: false }, at);
  const hide = (n, at, d = 0.3) => tl.to(n, { autoAlpha: 0, duration: d, ease: 'none' }, at);

  // calm still panel for the viewer's holds (covers the drifting grid and motes)
  const still = (parent, tIn, tOut, dIn = 0.5, dOut = 0.5) => {
    const sc = stageColors(stageProgress(ctx, ctx.T0 + tIn));
    const p = el('div', 'layer', { background: `radial-gradient(1500px 1000px at 50% 42%, ${sc.ink3} 0%, ${sc.ink2} 40%, ${sc.ink} 80%)` });
    p.appendChild(el('div', 'layer', { background: `radial-gradient(95% 95% at 50% 46%, transparent 52%, color-mix(in srgb, ${sc.ink0} 78%, transparent) 100%)` }));
    parent.appendChild(p); gsap.set(p, { autoAlpha: 0 }); show(p, tIn, dIn); hide(p, tOut, dOut);
    return p;
  };

  // a left-aligned label (label() centres; this keeps the left edge at x)
  const labL = (parent, text, o) => { const n = label(parent, text, o); gsap.set(n, { xPercent: 0, x: o.x }); return n; };

  return { show, hide, still, labL };
}

// drop pin, tip at (x, y), pointing down. Returns a <g>; move it with gsap x/y.
export function pin(root, { x, y, color = C.sun, s = 1, hole = true }) {
  const kids = [
    svg('ellipse', { cx: 0, cy: 3, rx: 11, ry: 4, fill: 'rgba(2,4,14,.45)' }),
    svg('path', { d: 'M0 0 C-5 -13 -17 -25 -17 -41 A17 17 0 1 1 17 -41 C17 -25 5 -13 0 0 Z', fill: color }),
  ];
  if (hole) kids.push(svg('circle', { cx: 0, cy: -41, r: 6.5, fill: 'rgba(10,15,36,.5)' }));
  const inner = svg('g', { transform: `scale(${s})` }, kids);
  const g = svg('g', {}, [inner]); root.appendChild(g); gsap.set(g, { x, y }); g.inner = inner; return g;
}

// the simple number-line bar (paper, rounded, soft shadow, end caps)
export function bar(root, x1, x2, y, { h = 14, color = 'rgba(244,241,234,.85)', caps = true } = {}) {
  const g = svg('g', {}, [
    svg('rect', { x: x1, y: y - h / 2 + 9, width: x2 - x1, height: h, rx: h / 2, fill: 'rgba(2,4,14,.42)' }),
    svg('rect', { x: x1, y: y - h / 2, width: x2 - x1, height: h, rx: h / 2, fill: color }),
  ]);
  if (caps) for (const x of [x1, x2]) g.appendChild(svg('rect', { x: x - 3.5, y: y - 24, width: 7, height: 48, rx: 3.5, fill: color }));
  root.appendChild(g); return g;
}

// sunflower (phyllotaxis) cluster of n dots: compact, no overlap, deterministic
export function clusterPts(n, r, k = 1.5) {
  const pts = [], c = r * k * 1.25;
  if (n === 1) return [[0, 0]];
  for (let i = 0; i < n; i++) { const rr = c * Math.sqrt(i + 0.5), a = i * 2.39996323; pts.push([rr * Math.cos(a), rr * Math.sin(a)]); }
  return pts;
}
export function cluster(root, cx, cy, n, { r = 12, color = C.paper, k = 1.5 } = {}) {
  const g = svg('g', {});
  for (const [x, y] of clusterPts(n, r, k)) g.appendChild(svg('circle', { cx: (cx + x).toFixed(1), cy: (cy + y).toFixed(1), r, fill: color }));
  root.appendChild(g); return g;
}

// a small tick-mark check (mint) centred on (x, y)
export function check(root, x, y, { s = 1, color = C.mint, width = 14 } = {}) {
  const p = svg('path', { d: `M${x - 34 * s} ${y + 2 * s} L${x - 10 * s} ${y + 26 * s} L${x + 36 * s} ${y - 26 * s}`, fill: 'none', stroke: color, 'stroke-width': width, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  root.appendChild(p); return p;
}

// a chip: rounded outline box with text
export function chip(parent, text, { x, y, size = 48, color = C.cyan } = {}) {
  const n = el('div', 't-body', { fontSize: size + 'px', color, border: `4px solid ${color}`, borderRadius: '18px', padding: '4px 26px 6px', whiteSpace: 'nowrap', fontWeight: 700, letterSpacing: '.04em' }, text);
  parent.appendChild(n); gsap.set(n, { x, y, xPercent: -50, yPercent: -50 }); n.classList.add('abs'); return n;
}
