// Thumbnail 3: "NEVER HAPPENED". A tilted photo of a balloon ride with a coral stamp; Lobe proud of the memory.
import { C, el, svg } from '/engine/js/core.js';
import { place, Lobe, svgLayer } from '/engine/js/kit.js';

export default function build(ctx) {
  const L = ctx.layer('t', 1);
  L.style.background = C.sun;
  const s = svgLayer(L);
  s.appendChild(svg('path', { d: 'M1010 0 H1920 V1080 H850 Z', fill: C.ink }));
  s.appendChild(svg('path', { d: 'M970 0 H1010 L850 1080 H810 Z', fill: '#D9A514' }));
  const t = el('div', 't-display', { fontSize: '178px', lineHeight: '0.9', color: C.ink, letterSpacing: '-0.03em', whiteSpace: 'pre', textAlign: 'left' }, 'YOU\nREMEMBER\nTHIS<span style="color:#C93A31">.</span>');
  L.appendChild(t); place(t, 440, 380);
  const lobe = Lobe(L, { x: 330, y: 880, size: 330, shadow: false }); lobe.look(0.9, -0.5); lobe.wide(0.5);
  // the photo
  const ph = el('div', '', { width: '760px', height: '800px', background: C.paper, borderRadius: '18px', boxShadow: '0 40px 70px rgba(0,0,0,.55)' });
  L.appendChild(ph); place(ph, 1400, 520, { rotation: 6 });
  const pic = svg('svg', { viewBox: '0 0 680 600', width: 680, height: 600 }); pic.style.cssText = 'position:absolute;left:40px;top:40px;border-radius:8px';
  pic.appendChild(svg('rect', { width: 680, height: 600, fill: '#7FD6F5' }));
  pic.appendChild(svg('ellipse', { cx: 130, cy: 120, rx: 90, ry: 30, fill: '#fff', opacity: 0.9 })); pic.appendChild(svg('ellipse', { cx: 560, cy: 210, rx: 110, ry: 34, fill: '#fff', opacity: 0.85 }));
  pic.appendChild(svg('path', { d: 'M0 520 Q170 440 340 510 T680 480 V600 H0 Z', fill: '#35B58A' })); pic.appendChild(svg('path', { d: 'M0 560 Q200 500 400 560 T680 540 V600 H0 Z', fill: '#1F8F6C' }));
  // balloon
  const bx = 340, by = 220;
  pic.appendChild(svg('path', { d: `M${bx - 150} ${by} A150 160 0 0 1 ${bx + 150} ${by} Q${bx + 130} ${by + 130} ${bx + 40} ${by + 190} H${bx - 40} Q${bx - 130} ${by + 130} ${bx - 150} ${by} Z`, fill: C.coral }));
  for (const [dx, w, c] of [[-150, 60, C.sun], [-30, 60, C.sun], [90, 60, C.sun]]) pic.appendChild(svg('path', { d: `M${bx + dx} ${by} A150 160 0 0 1 ${bx + dx + w} ${by - (dx === -30 ? 158 : 110)} L${bx + dx / 3.2 + w / 3} ${by + 190} H${bx + dx / 3.2} Z`, fill: c, opacity: dx === -30 ? 1 : 0.0 }));
  pic.appendChild(svg('path', { d: `M${bx - 30} ${by - 157} Q${bx - 70} ${by} ${bx - 14} ${by + 190} H${bx + 14} Q${bx + 70} ${by} ${bx + 30} ${by - 157} Z`, fill: C.sun }));
  pic.appendChild(svg('path', { d: `M${bx - 40} ${by + 190} L${bx - 34} ${by + 250} M${bx + 40} ${by + 190} L${bx + 34} ${by + 250}`, stroke: '#5a3b1c', 'stroke-width': 6 }));
  pic.appendChild(svg('rect', { x: bx - 48, y: by + 250, width: 96, height: 70, rx: 10, fill: '#A8672F' }));
  pic.appendChild(svg('circle', { cx: bx, cy: by + 232, r: 22, fill: C.paper })); pic.appendChild(svg('path', { d: `M${bx - 26} ${by + 262} Q${bx} ${by + 236} ${bx + 26} ${by + 262} Z`, fill: C.paper }));
  pic.appendChild(svg('rect', { x: bx - 42, y: by + 198, width: 84, height: 78, rx: 8, fill: 'none', stroke: C.ink, 'stroke-width': 5, 'stroke-dasharray': '12 9' }));
  ph.appendChild(pic);
  const st = el('div', 't-display', { fontSize: '128px', color: '#E23B30', border: '13px solid #E23B30', borderRadius: '24px', padding: '14px 40px 4px', whiteSpace: 'nowrap', background: 'rgba(244,241,234,.9)' }, 'NEVER HAPPENED');
  L.appendChild(st); place(st, 1380, 800, { rotation: -9 });
}
