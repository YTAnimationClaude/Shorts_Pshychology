// Thumbnail 2 "STARE AT THE DOT": the c1 adapting landscape (strange colors) with its fixation dot, a sun arrow to it.
import { C, el, svg } from '/engine/js/core.js';
import { place, svgLayer } from '/engine/js/kit.js';
import { PIC_W, PIC_H, DOT, landscapeCanvas } from './lib/landscape.js';
export default function build(ctx) {
  const L = ctx.layer('t', 1);
  L.style.background = `radial-gradient(1300px 900px at 30% 46%, #1C2550 0%, #131A3A 45%, ${C.ink} 100%)`;
  const S = 0.74, w = PIC_W * S, h = PIC_H * S, cx = 1880 - w / 2, cy = 560;
  const card = el('div', '', { width: w + 'px', height: h + 'px', borderRadius: '40px', overflow: 'hidden', boxShadow: '0 34px 60px rgba(2,4,14,.6)' });
  L.appendChild(card); place(card, cx, cy, { rotation: -3 });
  const cv = landscapeCanvas('adapt', { w, h, radius: 40 }); cv.className = 'abs'; card.appendChild(cv);
  const ds = svg('svg', { width: w, height: h, viewBox: `0 0 ${w} ${h}`, style: 'position:absolute;left:0;top:0' });
  const dx = DOT.x * S, dy = DOT.y * S;
  ds.append(svg('circle', { cx: dx, cy: dy, r: 62, fill: 'none', stroke: C.sun, 'stroke-width': 12 }), svg('circle', { cx: dx, cy: dy, r: 30, fill: '#0A0F24' }), svg('circle', { cx: dx, cy: dy, r: 20, fill: '#FFFFFF' }));
  card.appendChild(ds);
  const t = el('div', 't-display', { fontSize: '220px', lineHeight: '0.84', color: C.paper, letterSpacing: '-0.03em', whiteSpace: 'pre', textAlign: 'left', WebkitTextStroke: '18px #070B1C', paintOrder: 'stroke fill' }, `STARE\nAT THE\n<span style="color:${C.sun}">DOT</span>`);
  L.appendChild(t); place(t, 375, 560);
}
