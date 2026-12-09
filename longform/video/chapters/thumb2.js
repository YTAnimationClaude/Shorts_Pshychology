// Thumbnail 2: "WHICH IS REAL?" Two pennies, mirror images; Lobe squints between them. Coral/ink split.
import { C, el, svg } from '/engine/js/core.js';
import { place, Lobe, svgLayer } from '/engine/js/kit.js';
import { coin } from './c3_penny.js';

export default function build(ctx) {
  const L = ctx.layer('t', 1);
  L.style.background = `radial-gradient(1500px 1000px at 50% 60%, #2A2F6E 0%, #141A44 45%, ${C.ink} 100%)`;
  const s = svgLayer(L);
  s.appendChild(svg('path', { d: 'M0 0 H1920 V330 L0 430 Z', fill: C.sun }));
  s.appendChild(svg('path', { d: 'M0 430 L1920 330 V362 L0 462 Z', fill: '#D9A514' }));
  const t = el('div', 't-display', { fontSize: '270px', lineHeight: '0.9', color: C.ink, letterSpacing: '-0.03em', whiteSpace: 'nowrap' }, 'WHICH IS REAL<span style="color:#C93A31">?</span>');
  L.appendChild(t); place(t, 960, 190, { rotation: -3 });
  coin(L, 400, 730, 600, { faceRight: false, lib: 'back', date: 'front' });
  coin(L, 1520, 730, 600, { faceRight: true, lib: 'back', date: 'front' });
  const lobe = Lobe(L, { x: 960, y: 760, size: 400 }); lobe.look(-0.9, -0.1); lobe.lid(0.3);
}
