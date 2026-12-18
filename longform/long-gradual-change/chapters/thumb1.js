// Thumbnail 1 "SOMETHING HERE IS CHANGING": Lobe's shelf large on the right (p = 0.3: no sunset yet, spoiler-free),
// a big sun ring on the mug, Lobe peeking in from the bottom left with wide eyes, the hook text huge on the left.
import { C, el, svg } from '/engine/js/core.js';
import { place, Lobe, svgLayer, stageColors } from '/engine/js/kit.js';
import { drawShelf, mugAt } from './lib/shelf.js';
export default function build(ctx) {
  const L = ctx.layer('t', 1);
  const sc = stageColors(0);
  L.style.background = `radial-gradient(1300px 900px at 68% 46%, ${sc.ink3} 0%, ${sc.ink2} 45%, ${C.ink} 100%)`;
  const cv = document.createElement('canvas'); cv.width = 1920; cv.height = 1080; cv.className = 'abs'; L.appendChild(cv);
  const P = { x: 1400, y: 800, s: 1.24 };
  drawShelf(cv.getContext("2d"), 0.3, P);
  const m = mugAt(P);
  const s = svgLayer(L);
  s.appendChild(svg('circle', { cx: m.x, cy: m.y + 4, r: 150, fill: 'none', stroke: C.sun, 'stroke-width': 16 }));
  const lobe = Lobe(L, { x: 300, y: 930, size: 420 }); lobe.wide(1); lobe.look(1, -0.6);
  const t = el('div', 't-display', { fontSize: '172px', lineHeight: '0.88', color: C.paper, letterSpacing: '-0.03em', whiteSpace: 'pre', textAlign: 'left' },
    `SOMETHING\nHERE IS\n<span style="color:${C.sun}">CHANGING</span>`);
  L.appendChild(t); place(t, 470, 330);
}
