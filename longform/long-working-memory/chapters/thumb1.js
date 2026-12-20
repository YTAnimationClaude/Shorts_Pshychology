// Thumbnail 1 "MEMORY TEST / ONLY 4 FIT": the four places filled with a digit, a letter, a colored square and a word,
// a big coral 9 tipping out of the row (the overflow), Lobe wide-eyed. Backed in the first minute (h1).
// Rendered with: LF_VIDEO=long-working-memory node tools/render.cjs --still thumb1:0 --free --out <dir>
import { C } from '/engine/js/core.js';
import { headline, Lobe } from '/engine/js/kit.js';
import { fourPicture } from './lib/wm.js';

export default function build(ctx) {
  const L = ctx.layer('t', 1);
  L.style.background = `radial-gradient(1400px 950px at 50% 60%, #1C2550 0%, #131A3A 48%, ${C.ink} 100%)`;
  headline(L, 'Memory test:\nonly *4* fit', { x: 70 + 820, y: 230, size: 190, width: 1700, align: 'left' });
  const { extra } = fourPicture(L, { cx: 820, cy: 740, s: 260 });
  extra.style.fontSize = '260px';
  gsap.set(extra, { x: 1400, y: 380, rotation: 24 });
  const lobe = Lobe(L, { x: 1690, y: 820, size: 300 }); lobe.look(-0.7, -0.6); lobe.wide(1);
}
