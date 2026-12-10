// Thumbnail 1 "I KNOW YOUR CARD": sun block with 3-4 words, Lobe squinting at a face-down card. Bottom-right kept clear.
import { C, el, svg } from '/engine/js/core.js';
import { place, Lobe, svgLayer } from '/engine/js/kit.js';
import { playingCard } from './lib/cards.js';
export default function build(ctx) {
  const L = ctx.layer('t', 1);
  L.style.background = `radial-gradient(1300px 900px at 74% 46%, #2A2F6E 0%, #141A44 45%, ${C.ink} 100%)`;
  const s = svgLayer(L);
  s.appendChild(svg('path', { d: 'M0 0 H1000 L840 1080 H0 Z', fill: C.sun }));
  s.appendChild(svg('path', { d: 'M1000 0 H1040 L880 1080 H840 Z', fill: '#D9A514' }));
  const t = el('div', 't-display', { fontSize: '250px', lineHeight: '0.84', color: C.ink, letterSpacing: '-0.03em', whiteSpace: 'pre', textAlign: 'left' }, 'I KNOW\nYOUR\nCARD<span style="color:#C93A31">.</span>');
  L.appendChild(t); place(t, 450, 540);
  const c = playingCard(L, { rank: 'A', suit: 'S', x: 1250, y: 330, w: 300, faceUp: false, rotate: -10 });
  const q = el('div', 't-display', { fontSize: '200px', color: C.sun, WebkitTextStroke: '16px #070B1C', paintOrder: 'stroke fill' }, '?'); L.appendChild(q); place(q, 1250, 330, { rotation: -10 });
  const lobe = Lobe(L, { x: 1560, y: 700, size: 560 }); lobe.look(-0.6, -0.6); lobe.lid(0.42);
}
