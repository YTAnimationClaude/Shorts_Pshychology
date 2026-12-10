// Thumbnail 1 "THIS IS GRAY": Lobe in the c4 blue-green cast (gray-teal), glowing, on its filtered table scene.
// Every color on the right is the c4 filter of a true color (R' = .35R, G' = .72G + 55, B' = .72B + 60).
import { C, el, svg } from '/engine/js/core.js';
import { place, Lobe, svgLayer } from '/engine/js/kit.js';
const F = ([r, g, b]) => `rgb(${Math.round(0.35 * r)},${Math.round(0.72 * g + 55)},${Math.round(0.72 * b + 60)})`;
export default function build(ctx) {
  const L = ctx.layer('t', 1);
  L.style.background = `radial-gradient(1300px 900px at 30% 46%, #1C2550 0%, #131A3A 45%, ${C.ink} 100%)`;
  // the filtered scene, a panel on the right
  const scene = el('div', '', { width: '1060px', height: '1000px', borderRadius: '48px', overflow: 'hidden', background: F([232, 220, 196]), boxShadow: '0 34px 60px rgba(2,4,14,.6)' });
  L.appendChild(scene); place(scene, 1370, 540);
  const s = svg('svg', { width: 1060, height: 1000, viewBox: '0 0 1060 1000', style: 'position:absolute;left:0;top:0' });
  s.append(
    svg('circle', { cx: 560, cy: 470, r: 420, fill: F([255, 236, 200]), opacity: 0.9 }),                       // warm light patch on the wall
    svg('rect', { x: 0, y: 760, width: 1060, height: 240, fill: F([176, 122, 74]) }),                            // table
    svg('rect', { x: 0, y: 760, width: 1060, height: 18, fill: F([206, 152, 98]) }),
  );
  scene.appendChild(s);
  // the glow behind Lobe (filtered warm light)
  const glow = el('div', '', { width: '980px', height: '980px', borderRadius: '50%', background: `radial-gradient(closest-side, ${F([255, 250, 235])} 0%, rgba(90,240,230,.45) 45%, rgba(90,240,230,0) 100%)` });
  L.appendChild(glow); place(glow, 1330, 520);
  const lobe = Lobe(L, { x: 1330, y: 560, size: 600, color: F([255, 90, 78]) });
  const k = lobe.inner.children; k[1].setAttribute('stroke', F([217, 63, 58])); k[2].setAttribute('stroke', F([255, 138, 120]));
  lobe.querySelectorAll('ellipse').forEach((e) => { if (e.getAttribute('fill') === C.paper) e.setAttribute('fill', F([244, 241, 234])); });
  lobe.querySelectorAll('circle').forEach((e) => { const f = e.getAttribute('fill'); if (f === C.ink) e.setAttribute('fill', F([10, 15, 36])); if (f === C.paper) e.setAttribute('fill', F([244, 241, 234])); });
  lobe.look(-0.55, -0.2);
  const t = el('div', 't-display', { fontSize: '250px', lineHeight: '0.84', color: C.paper, letterSpacing: '-0.03em', whiteSpace: 'pre', textAlign: 'left' }, `THIS\nIS\n<span style="color:${C.sun}">GRAY</span>`);
  L.appendChild(t); place(t, 430, 540);
}
