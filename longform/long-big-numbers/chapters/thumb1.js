// Thumbnail 1 "WHERE IS 1 MILLION?": the number line (lib/line.js) big across the lower half, 1,000 and 1 BILLION at its
// ends (cyan), a big coral "?" pin hovering over the middle, Lobe wide-eyed at the side. The true position (the left
// end) is NOT shown.
// Rendered with: LF_VIDEO=long-big-numbers node tools/render.cjs --still thumb1:0 --free --out <dir>
import { C } from '/engine/js/core.js';
import { headline, Lobe } from '/engine/js/kit.js';
import { numberLine, askPin } from './lib/line.js';

export default function build(ctx) {
  const L = ctx.layer('t', 1);
  L.style.background = `radial-gradient(1400px 950px at 50% 60%, #1C2550 0%, #131A3A 48%, ${C.ink} 100%)`;
  numberLine(L, { y: 770, x0: 170, x1: 1750, h: 26, leftText: '1,000', rightText: '1 BILLION', labelSize: 104, labelY: 900, labelCls: 't-display', rightEdge: 1870 });
  askPin(L, { x: 960, y: 770, size: 190, hover: 34 });
  headline(L, 'Where is\n*1* *million*?', { x: 80 + 700, y: 250, size: 205, width: 1400, align: 'left' });
  const lobe = Lobe(L, { x: 1640, y: 360, size: 320 }); lobe.look(-0.9, 0.7); lobe.wide(1);
}
