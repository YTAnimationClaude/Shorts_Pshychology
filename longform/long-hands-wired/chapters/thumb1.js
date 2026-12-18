// Thumbnail 1 "YOU CAN'T DO THIS": two flat hands, index fingers up; the sun arrows above say "this way" (parallel),
// but the fingers are tilted as mirror images (both in) with coral motion arcs. Lobe, eyes wide, at the side.
// Rendered with: LF_VIDEO=long-hands-wired node tools/render.cjs --still thumb1:0 --free --out <dir>
import { C, el, svg } from '/engine/js/core.js';
import { place, Lobe, svgLayer, canvas2d } from '/engine/js/kit.js';
import { drawHand, drawSwingArc } from './lib/metro.js';

export default function build(ctx) {
  const L = ctx.layer('t', 1);
  L.style.background = `radial-gradient(1300px 900px at 70% 46%, #1C2550 0%, #131A3A 45%, ${C.ink} 100%)`;
  const { g } = canvas2d(L);
  const s = 1.25, y = 905, xl = 1090, xr = 1530;
  drawSwingArc(g, xl, y, { s, side: 'L', width: 11 }); drawSwingArc(g, xr, y, { s, side: 'R', width: 11 });
  drawHand(g, xl, y, { s, side: 'L', rot: 17 }); drawHand(g, xr, y, { s, side: 'R', rot: -17 });
  // "this way": a pair of sun arrows, both pointing right (the parallel pattern the fingers refuse at speed)
  const a = svgLayer(L);
  for (const x0 of [990, 1420]) {
    a.appendChild(svg('path', { d: `M${x0} 200 L${x0 + 210} 200`, stroke: C.sun, 'stroke-width': 22, 'stroke-linecap': 'round', fill: 'none' }));
    a.appendChild(svg('path', { d: `M${x0 + 160} 150 L${x0 + 222} 200 L${x0 + 160} 250`, stroke: C.sun, 'stroke-width': 22, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', fill: 'none' }));
  }
  const t = el('div', 't-display', { fontSize: '215px', lineHeight: '0.86', color: C.paper, letterSpacing: '-0.03em', whiteSpace: 'pre', textAlign: 'left' }, `YOU\n<span style="color:${C.sun}">CAN'T</span>\nDO THIS`);
  L.appendChild(t); place(t, 470, 540);
  const lobe = Lobe(L, { x: 1775, y: 760, size: 230 }); lobe.look(-0.8, -0.6); lobe.wide(1);
}
