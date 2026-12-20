// Thumbnail 1 "CAN YOU READ THIS?": the three triangle signs from frame 0, large, with their doubled words in ink
// (nothing marked: no reveal), the question top-left, Lobe top-right squinting at the signs.
import { C, el } from '/engine/js/core.js';
import { place, Lobe, stageColors } from '/engine/js/kit.js';
import { sign, SIGNS } from './lib/parts.js';

export default function build(ctx) {
  const L = ctx.layer('t', 1);
  const sc = stageColors(0);
  L.style.background = `radial-gradient(1400px 900px at 50% 60%, ${sc.ink3} 0%, ${sc.ink2} 45%, ${C.ink} 100%)`;
  const t = el('div', 't-display', { fontSize: '176px', lineHeight: '0.9', color: C.paper, letterSpacing: '-0.02em', whiteSpace: 'pre', textAlign: 'left' },
    `CAN YOU <span style="color:${C.sun}">READ</span> THIS?`);
  L.appendChild(t); place(t, 80, 190, { xPercent: 0 });
  SIGNS.forEach((s, i) => sign(L, { ...s, x: 340 + i * 620 }, { y: 690, scale: 1.22 }));
  const lobe = Lobe(L, { x: 1730, y: 200, size: 330, shadow: false }); lobe.look(-0.8, 0.8); lobe.lid(0.35);
}
