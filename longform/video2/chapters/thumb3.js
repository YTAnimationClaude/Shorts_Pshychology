// Thumbnail 3 "SEALED": the sealed envelope with Lobe's seal, "I already know" — the open loop of the video.
import { C, el, svg } from '/engine/js/core.js';
import { place, Lobe, svgLayer } from '/engine/js/kit.js';
import { envelope, playingCard } from './lib/cards.js';
export default function build(ctx) {
  const L = ctx.layer('t', 1);
  L.style.background = `radial-gradient(1300px 900px at 70% 50%, #2A2F6E 0%, #141A44 45%, ${C.ink} 100%)`;
  const s = svgLayer(L);
  s.appendChild(svg('path', { d: 'M0 0 H900 L760 1080 H0 Z', fill: C.coral }));
  s.appendChild(svg('path', { d: 'M900 0 H940 L800 1080 H760 Z', fill: '#C93A31' }));
  const t = el('div', 't-display', { fontSize: '230px', lineHeight: '0.84', color: C.paper, whiteSpace: 'pre', textAlign: 'left', letterSpacing: '-0.02em' }, 'I WROTE\nYOUR\n<span style="color:#FFD23F">PICK</span>');
  L.appendChild(t); place(t, 420, 540);
  playingCard(L, { rank: 'K', suit: 'H', x: 1180, y: 320, w: 230, faceUp: false, rotate: -14 });
  playingCard(L, { rank: 'Q', suit: 'S', x: 1700, y: 300, w: 230, faceUp: false, rotate: 12 });
  envelope(L, { x: 1420, y: 520, w: 720 });
  const lobe = Lobe(L, { x: 1420, y: 870, size: 300 }); lobe.look(0, -0.9); lobe.lid(0.25);
}
