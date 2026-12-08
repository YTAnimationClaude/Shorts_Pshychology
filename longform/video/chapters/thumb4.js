// Thumbnail 4: "15 WORDS. 1 FAKE." The word list as a wall of cards with one coral dashed impostor; Lobe peeks.
import { C, el, svg } from '/engine/js/core.js';
import { place, Lobe, svgLayer } from '/engine/js/kit.js';

export default function build(ctx) {
  const L = ctx.layer('t', 1);
  L.style.background = `radial-gradient(1500px 1000px at 30% 45%, #2A2F6E 0%, #141A44 45%, ${C.ink} 100%)`;
  const words = ['BED', 'REST', 'AWAKE', 'TIRED', 'DREAM', '?', 'SNOOZE', 'DOZE', 'NAP'];
  words.forEach((w, i) => {
    const c = i % 3, r = Math.floor(i / 3), fake = w === '?';
    const n = el('div', 't-display', { width: '330px', height: '200px', lineHeight: '212px', textAlign: 'center', fontSize: fake ? '190px' : '84px', borderRadius: '26px',
      color: fake ? C.coral : C.ink, background: fake ? 'rgba(255,90,78,.14)' : C.paper, border: fake ? `12px dashed ${C.coral}` : 'none', boxShadow: fake ? 'none' : '0 22px 40px rgba(0,0,0,.5)' }, w);
    L.appendChild(n); place(n, 250 + c * 365, 300 + r * 240, { rotation: [-3, 2, -2, 3, -1, 0, 2, -3, 1][i], scale: fake ? 1.12 : 1 });
  });
  const s = svgLayer(L);
  s.appendChild(svg('path', { d: 'M1270 0 H1920 V1080 H1150 Z', fill: C.sun }));
  s.appendChild(svg('path', { d: 'M1230 0 H1270 L1150 1080 H1110 Z', fill: '#D9A514' }));
  const t = el('div', 't-display', { fontSize: '250px', lineHeight: '0.86', color: C.ink, letterSpacing: '-0.03em', whiteSpace: 'pre', textAlign: 'left' }, '1 WAS\nNEVER\nSAID');
  L.appendChild(t); place(t, 1560, 380);
  const lobe = Lobe(L, { x: 1500, y: 880, size: 330, shadow: false }); lobe.look(-0.9, -0.4); lobe.lid(0.25);
}
