// Thumbnail 1 "ONLY 4 IN 100 GET THIS": the four cards E K 4 7 (no marks, no hint), Lobe squinting at them.
import { C, el } from '/engine/js/core.js';
import { place, Lobe } from '/engine/js/kit.js';
import { puzzleCard } from './lib/cards.js';

export default function build(ctx) {
  const L = ctx.layer('t', 1);
  L.style.background = `radial-gradient(1400px 950px at 45% 58%, #24306A 0%, #151C44 45%, ${C.ink} 100%)`;
  const t = el('div', 't-display', { fontSize: '150px', lineHeight: '0.9', color: C.paper, letterSpacing: '-0.02em', whiteSpace: 'nowrap', textAlign: 'center' },
    `MOST PEOPLE GET THIS <span style="color:${C.sun}">WRONG</span>`);
  L.appendChild(t); place(t, 960, 190);
  ['E', 'K', '4', '7'].forEach((f, i) => {
    const c = puzzleCard(L, { x: 330 + i * 345, y: 650, w: 300, h: 420, text: f, size: 220, radius: 34 });
    gsap.set(c, { rotation: [-4, -1.5, 1.5, 4][i] });
  });
  const lobe = Lobe(L, { x: 1700, y: 760, size: 330 }); lobe.look(-0.9, -0.2); lobe.lid(0.45);
}
