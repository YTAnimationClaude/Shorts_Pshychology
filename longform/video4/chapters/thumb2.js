// Thumbnail 2 "THIS ALREADY HAPPENED": Lobe with wide eyes beside a clock dial (sun dot near the rim).
import { C, el, svg } from '/engine/js/core.js';
import { place, Lobe, svgLayer } from '/engine/js/kit.js';
export default function build(ctx) {
  const L = ctx.layer('t', 1);
  L.style.background = `radial-gradient(1300px 900px at 72% 46%, #1C2550 0%, #131A3A 45%, ${C.ink} 100%)`;
  const s = svgLayer(L), cx = 1330, cy = 470, R = 330, TAU = Math.PI * 2;
  s.appendChild(svg('circle', { cx: cx + 14, cy: cy + 26, r: R + 40, fill: 'rgba(2,4,14,.45)' }));
  s.appendChild(svg('circle', { cx, cy, r: R + 40, fill: '#1E2752' }));
  s.appendChild(svg('circle', { cx, cy, r: R + 40, fill: 'none', stroke: 'rgba(255,255,255,.18)', 'stroke-width': 6 }));
  for (let i = 0; i < 60; i++) {
    const a = (i / 60) * TAU, l = i % 5 === 0 ? 40 : 18;
    s.appendChild(svg('line', { x1: cx + R * Math.sin(a), y1: cy - R * Math.cos(a), x2: cx + (R - l) * Math.sin(a), y2: cy - (R - l) * Math.cos(a), stroke: C.paper, 'stroke-width': i % 5 === 0 ? 9 : 5, 'stroke-linecap': 'round', opacity: i % 5 === 0 ? 0.9 : 0.5 }));
  }
  const a = (8 / 60) * TAU;
  for (let i = 0; i < 30; i++) {          // a short motion trail
    const aa = a - (i / 30) * 0.7, r = 46 * (1 - i / 45);
    s.appendChild(svg('circle', { cx: cx + (R - 80) * Math.sin(aa), cy: cy - (R - 80) * Math.cos(aa), r, fill: C.sun, opacity: (0.35 * (1 - i / 30)).toFixed(3) }));
  }
  s.appendChild(svg('circle', { cx: cx + (R - 80) * Math.sin(a), cy: cy - (R - 80) * Math.cos(a), r: 48, fill: C.sun }));
  s.appendChild(svg('rect', { x: cx - 26, y: cy - 7, width: 52, height: 14, fill: C.paper })); s.appendChild(svg('rect', { x: cx - 7, y: cy - 26, width: 14, height: 52, fill: C.paper }));
  const t = el('div', 't-display', { fontSize: '200px', lineHeight: '0.86', color: C.paper, letterSpacing: '-0.03em', whiteSpace: 'pre', textAlign: 'left' }, `THIS\nALREADY\n<span style="color:${C.sun}">HAPPENED</span>`);
  L.appendChild(t); place(t, 470, 540);
  const lobe = Lobe(L, { x: 1640, y: 820, size: 400 }); lobe.look(-0.55, -0.75); lobe.wide(1);
}
