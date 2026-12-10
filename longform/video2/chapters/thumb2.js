// Thumbnail 2 "WAS IT THIS?": the ace of spades huge, Lobe peeking, short question.
import { C, el, svg } from '/engine/js/core.js';
import { place, Lobe, svgLayer } from '/engine/js/kit.js';
import { playingCard } from './lib/cards.js';
export default function build(ctx) {
  const L = ctx.layer('t', 1);
  L.style.background = `radial-gradient(1200px 900px at 30% 50%, #2A2F6E 0%, #141A44 45%, ${C.ink} 100%)`;
  const s = svgLayer(L);
  s.appendChild(svg('circle', { cx: 560, cy: 540, r: 470, fill: C.sun }));
  playingCard(L, { rank: 'A', suit: 'S', x: 560, y: 545, w: 470, rotate: -6 });
  const t = el('div', 't-display', { fontSize: '210px', lineHeight: '0.86', color: C.paper, whiteSpace: 'pre', textAlign: 'left', WebkitTextStroke: '18px #070B1C', paintOrder: 'stroke fill' }, 'WAS IT\n<span style="color:#FFD23F">THIS</span>?');
  L.appendChild(t); place(t, 1390, 330);
  const lobe = Lobe(L, { x: 1400, y: 790, size: 430 }); lobe.look(-0.95, -0.2); lobe.lid(0.3);
}
