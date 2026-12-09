// Thumbnail (rendered at 1920x1080, scaled to 1280x720):  node tools/render.cjs --free --still thumb1:0 --out video/out
// Research/04: a large sun area next to a large ink area (never navy alone: it vanishes in dark mode), 3 words,
// Lobe instead of a face, bottom-right corner clear for the duration badge. The word "sleep" never appears.
import { W, H, C, el, svg } from '/engine/js/core.js';
import { place, Lobe, svgLayer } from '/engine/js/kit.js';

export default function build(ctx) {
  const L = ctx.layer('t', 1);
  L.style.background = `radial-gradient(1300px 900px at 74% 46%, #2A2F6E 0%, #141A44 45%, ${C.ink} 100%)`;
  // sun block, slanted edge
  const s = svgLayer(L);
  s.appendChild(svg('path', { d: 'M0 0 H1060 L900 1080 H0 Z', fill: C.sun }));
  s.appendChild(svg('path', { d: 'M1060 0 H1100 L940 1080 H900 Z', fill: '#D9A514' }));
  const t = el('div', 't-display', { fontSize: '300px', lineHeight: '0.86', color: C.ink, letterSpacing: '-0.03em', whiteSpace: 'pre', textAlign: 'left' }, 'DID I\nSAY\nIT<span style="color:#C93A31">?</span>');
  L.appendChild(t); place(t, 470, 540);
  // the hole: a dashed word slot Lobe is squinting at
  const slot = el('div', 't-display', { fontSize: '150px', color: C.coral, padding: '10px 190px 0', border: `12px dashed ${C.coral}`, borderRadius: '40px', background: 'rgba(255,90,78,.10)' }, '?');
  L.appendChild(slot); place(slot, 1480, 250, { rotation: -5 });
  const lobe = Lobe(L, { x: 1470, y: 690, size: 620 }); lobe.look(0.1, -0.9); lobe.lid(0.28);
  for (const [x, y, w] of [[1180, 330, 'BED'], [1790, 420, 'REST'], [1140, 560, 'DREAM']]) {
    const n = el('div', 't-display', { fontSize: '74px', color: C.paper, opacity: 0.92 }, w); L.appendChild(n); place(n, x, y, { rotation: x < 1400 ? -6 : 6 });
  }
}
