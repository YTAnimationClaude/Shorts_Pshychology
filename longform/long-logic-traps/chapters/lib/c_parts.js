// Small flat parts for writer C's chapters (c5_spam, c6_bar): envelopes, flags, a filter funnel, glasses,
// an ID card, a stopwatch, the rule banner. All flat vector, no outlines, light from the top-left.
import { C, el, svg } from '/engine/js/core.js';
import { place } from '/engine/js/kit.js';

export const SHADE = { paper: '#CFC9BC', coral: '#C93A31', sun: '#D9A514', cyan: '#1C9CC4' };

// ---- canvas envelope (cx, cy centre; w, h size). color: body; flap drawn in the shade.
export function envCanvas(g, cx, cy, w, h, color = C.paper, shade = SHADE.paper, alpha = 1) {
  if (alpha <= 0.001) return;
  g.globalAlpha = alpha;
  const x = cx - w / 2, y = cy - h / 2, r = Math.max(2, w * 0.08);
  g.fillStyle = color; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill();
  g.strokeStyle = shade; g.lineWidth = Math.max(1.5, w * 0.07); g.lineJoin = 'round'; g.lineCap = 'round';
  g.beginPath(); g.moveTo(x + w * 0.1, y + h * 0.16); g.lineTo(cx, y + h * 0.6); g.lineTo(x + w * 0.9, y + h * 0.16); g.stroke();
  g.globalAlpha = 1;
}
// a small sun pennant on a pole, planted at (x, y) = foot of the pole; s = height of the pole
export function flagCanvas(g, x, y, s, alpha = 1, color = C.sun) {
  if (alpha <= 0.001) return;
  g.globalAlpha = alpha;
  g.strokeStyle = C.paper; g.lineWidth = Math.max(1.5, s * 0.12); g.lineCap = 'round';
  g.beginPath(); g.moveTo(x, y); g.lineTo(x, y - s); g.stroke();
  g.fillStyle = color; g.beginPath(); g.moveTo(x, y - s); g.lineTo(x + s * 0.8, y - s * 0.74); g.lineTo(x, y - s * 0.46); g.closePath(); g.fill();
  g.globalAlpha = 1;
}

// ---- SVG envelope node (DOM, positioned with place). opts.flag adds a flag group (node.flag) hidden at start.
export function envNode(parent, { x = 960, y = 540, w = 120, h = 82, color = C.paper, shade = SHADE.paper, flag = false } = {}) {
  const pad = Math.round(w * 0.45);
  const s = svg('svg', { width: w + pad * 2, height: h + pad * 2, viewBox: `${-pad} ${-pad} ${w + pad * 2} ${h + pad * 2}` }); s.style.overflow = 'visible';
  s.appendChild(svg('ellipse', { cx: w / 2 + w * 0.04, cy: h + h * 0.16, rx: w * 0.46, ry: h * 0.07, fill: 'rgba(3,5,16,.4)' }));
  s.appendChild(svg('rect', { x: 0, y: 0, width: w, height: h, rx: w * 0.06, fill: color }));
  s.appendChild(svg('path', { d: `M${w * 0.08} ${h * 0.14} L${w / 2} ${h * 0.6} L${w * 0.92} ${h * 0.14}`, fill: 'none', stroke: shade, 'stroke-width': w * 0.05, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
  s.appendChild(svg('rect', { x: 0, y: 0, width: w, height: h * 0.05, rx: 2, fill: 'rgba(255,255,255,.35)' }));
  if (flag) {
    const fs = h * 0.9, fx0 = w * 0.84, fy0 = h * 0.12;
    const fg = svg('g', {}, [
      svg('line', { x1: fx0, y1: fy0, x2: fx0, y2: fy0 - fs, stroke: C.paper, 'stroke-width': Math.max(3, w * 0.03), 'stroke-linecap': 'round' }),
      svg('path', { d: `M${fx0} ${fy0 - fs} L${fx0 + fs * 0.8} ${fy0 - fs * 0.74} L${fx0} ${fy0 - fs * 0.46} Z`, fill: C.sun }),
    ]);
    s.appendChild(fg); s.flag = fg; fg.style.transformOrigin = `${fx0}px ${fy0}px`; fg.style.transformBox = 'view-box';
  }
  parent.appendChild(s); place(s, x, y); return s;
}

// ---- a flat filter funnel (cyan), centred at (cx, cy), width w
export function funnel(root, cx, cy, w = 340) {
  const h = w * 1.05, top = cy - h / 2;
  const g = svg('g', {}, [
    svg('ellipse', { cx: cx + 10, cy: cy + h / 2 + 18, rx: w * 0.3, ry: 12, fill: 'rgba(3,5,16,.4)' }),
    svg('path', { d: `M${cx - w / 2} ${top + 30} L${cx + w / 2} ${top + 30} L${cx + w * 0.11} ${cy + h * 0.12} L${cx + w * 0.11} ${cy + h / 2} L${cx - w * 0.11} ${cy + h / 2} L${cx - w * 0.11} ${cy + h * 0.12} Z`, fill: C.cyan }),
    svg('path', { d: `M${cx + w * 0.12} ${top + 30} L${cx + w / 2} ${top + 30} L${cx + w * 0.11} ${cy + h * 0.12} L${cx + w * 0.11} ${cy + h / 2} L${cx} ${cy + h / 2} L${cx} ${cy + h * 0.12} Z`, fill: SHADE.cyan, opacity: 0.55 }),
    svg('ellipse', { cx, cy: top + 30, rx: w / 2, ry: 30, fill: '#A3EFFF' }),
    svg('ellipse', { cx, cy: top + 34, rx: w / 2 - 22, ry: 20, fill: C.ink3 }),
    // mesh lines on the cone
    svg('path', { d: `M${cx - w * 0.36} ${top + 90} L${cx + w * 0.36} ${top + 90} M${cx - w * 0.25} ${top + 150} L${cx + w * 0.25} ${top + 150}`, stroke: '#A3EFFF', 'stroke-width': 8, 'stroke-linecap': 'round', opacity: 0.6 }),
  ]);
  root.appendChild(g); return g;
}

// ---- glasses (SVG, cx/cy centre, h height). beer: amber with a white foam top; cola: dark brown with bubbles.
export function glass(root, cx, cy, h, kind = 'beer') {
  const w = h * 0.62, top = cy - h / 2, bot = cy + h / 2;
  const body = kind === 'beer' ? '#E8A22B' : '#4A2A1C', shade = kind === 'beer' ? '#C07D16' : '#2E1A11';
  const kids = [
    svg('path', { d: `M${cx - w / 2} ${top} L${cx + w / 2} ${top} L${cx + w * 0.4} ${bot} L${cx - w * 0.4} ${bot} Z`, fill: 'rgba(200,215,235,.35)' }),
    svg('path', { d: `M${cx - w * 0.46} ${top + h * 0.16} L${cx + w * 0.46} ${top + h * 0.16} L${cx + w * 0.38} ${bot - h * 0.05} L${cx - w * 0.38} ${bot - h * 0.05} Z`, fill: body }),
    svg('path', { d: `M${cx + w * 0.12} ${top + h * 0.16} L${cx + w * 0.46} ${top + h * 0.16} L${cx + w * 0.38} ${bot - h * 0.05} L${cx + w * 0.1} ${bot - h * 0.05} Z`, fill: shade, opacity: 0.6 }),
  ];
  if (kind === 'beer') {
    kids.push(svg('path', { d: `M${cx - w * 0.5} ${top + h * 0.2} C${cx - w * 0.62} ${top - h * 0.02} ${cx - w * 0.2} ${top - h * 0.14} ${cx} ${top - h * 0.04} C${cx + w * 0.2} ${top - h * 0.16} ${cx + w * 0.64} ${top - h * 0.04} ${cx + w * 0.5} ${top + h * 0.2} Z`, fill: '#FFFFFF' }));
  } else {
    for (const [dx, dy, r] of [[-0.18, 0.35, 0.05], [0.12, 0.5, 0.04], [-0.05, 0.68, 0.045], [0.2, 0.3, 0.035]]) kids.push(svg('circle', { cx: cx + w * dx, cy: top + h * dy, r: w * r, fill: 'rgba(255,255,255,.55)' }));
  }
  kids.push(svg('path', { d: `M${cx - w * 0.36} ${top + h * 0.22} L${cx - w * 0.3} ${bot - h * 0.12}`, stroke: 'rgba(255,255,255,.55)', 'stroke-width': Math.max(3, w * 0.07), 'stroke-linecap': 'round' }));
  const g = svg('g', {}, kids); root.appendChild(g); return g;
}

// ---- ID card icon (SVG group): a paper-shade card with a pawn and lines
export function idCard(root, cx, cy, w = 150) {
  const h = w * 0.66, x = cx - w / 2, y = cy - h / 2;
  const g = svg('g', {}, [
    svg('rect', { x: x + 6, y: y + 8, width: w, height: h, rx: 12, fill: 'rgba(3,5,16,.25)' }),
    svg('rect', { x, y, width: w, height: h, rx: 12, fill: C.cyan }),
    svg('rect', { x, y, width: w, height: h * 0.2, rx: 12, fill: SHADE.cyan }),
    svg('circle', { cx: x + w * 0.27, cy: y + h * 0.46, r: h * 0.13, fill: C.ink }),
    svg('path', { d: `M${x + w * 0.12} ${y + h * 0.86} C${x + w * 0.12} ${y + h * 0.62} ${x + w * 0.42} ${y + h * 0.62} ${x + w * 0.42} ${y + h * 0.86} Z`, fill: C.ink }),
    svg('rect', { x: x + w * 0.52, y: y + h * 0.4, width: w * 0.36, height: h * 0.09, rx: 4, fill: C.ink3 }),
    svg('rect', { x: x + w * 0.52, y: y + h * 0.6, width: w * 0.26, height: h * 0.09, rx: 4, fill: C.ink3 }),
  ]);
  root.appendChild(g); return g;
}

// ---- a pair of speech bubbles / familiar house icon for "IT'S FAMILIAR": a flat house
export function house(root, cx, cy, w = 150) {
  const h = w * 0.8, x = cx - w / 2, y = cy - h / 2;
  const g = svg('g', {}, [
    svg('rect', { x: x + w * 0.15, y: y + h * 0.42, width: w * 0.7, height: h * 0.58, rx: 6, fill: C.sun }),
    svg('path', { d: `M${x} ${y + h * 0.48} L${cx} ${y} L${x + w} ${y + h * 0.48} Z`, fill: C.coral }),
    svg('rect', { x: cx - w * 0.1, y: y + h * 0.66, width: w * 0.2, height: h * 0.34, rx: 4, fill: C.ink3 }),
    svg('rect', { x: x + w * 0.6, y: y + h * 0.42, width: w * 0.25, height: h * 0.58, fill: SHADE.sun, opacity: 0.6 }),
  ]);
  root.appendChild(g); return g;
}

// ---- stopwatch (SVG group); g.set(p) fills the dial 0..1
export function stopwatch(root, cx, cy, r = 50, color = C.mint) {
  const wedge = svg('path', { d: '', fill: color, opacity: 0.95 });
  const hand = svg('line', { x1: cx, y1: cy, x2: cx, y2: cy - r * 0.78, stroke: C.ink, 'stroke-width': Math.max(4, r * 0.1), 'stroke-linecap': 'round' });
  const g = svg('g', {}, [
    svg('rect', { x: cx - r * 0.2, y: cy - r - r * 0.36, width: r * 0.4, height: r * 0.3, rx: 4, fill: '#CFC9BC' }),
    svg('rect', { x: cx - r * 0.34, y: cy - r - r * 0.52, width: r * 0.68, height: r * 0.22, rx: r * 0.11, fill: C.paper }),
    svg('circle', { cx, cy, r: r + r * 0.15, fill: C.paper }),
    svg('circle', { cx, cy, r, fill: '#E6E1D6' }), wedge, hand, svg('circle', { cx, cy, r: r * 0.11, fill: C.ink }),
  ]);
  root.appendChild(g);
  g.set = (p) => {
    p = Math.max(0, Math.min(1, p)); const a = -Math.PI / 2 + p * Math.PI * 2, rr = r * 0.92;
    const x = cx + rr * Math.cos(a), y = cy + rr * Math.sin(a);
    wedge.setAttribute('d', p <= 0 ? '' : p >= 0.999 ? `M${cx} ${cy - rr} A ${rr} ${rr} 0 1 1 ${cx - 0.01} ${cy - rr} Z` : `M${cx} ${cy} L${cx} ${cy - rr} A ${rr} ${rr} 0 ${p > 0.5 ? 1 : 0} 1 ${x.toFixed(1)} ${y.toFixed(1)} Z`);
    hand.setAttribute('x2', (cx + r * 0.78 * Math.cos(a)).toFixed(1)); hand.setAttribute('y2', (cy + r * 0.78 * Math.sin(a)).toFixed(1));
  };
  g.set(0); return g;
}

// ---- the c2 rule banner: paper card, ink Bricolage, VOWEL and EVEN on a sun marker
export function ruleBanner(parent, { x = 960, y = 180, w = 1560, h = 150, size = 56 } = {}) {
  const n = el('div', '', { width: w + 'px', height: h + 'px', background: C.paper, borderRadius: '28px',
    boxShadow: '0 30px 50px rgba(2,4,14,.5), 0 6px 0 rgba(2,4,14,.35), inset 3px 3px 0 rgba(255,255,255,.6), inset -6px -8px 0 rgba(160,150,130,.28)' });
  const hl = (t) => `<span style="background:${C.sun};border-radius:10px;padding:0 .14em">${t}</span>`;
  const t = el('div', 't-display abs', { left: 0, top: 0, width: w + 'px', height: h + 'px', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center',
    fontSize: size + 'px', color: C.ink, lineHeight: 1.12, padding: '0 40px', boxSizing: 'border-box' },
    `IF A ${hl('VOWEL')} IS ON ONE SIDE → AN ${hl('EVEN')} NUMBER IS ON THE OTHER`);
  n.appendChild(t); parent.appendChild(n); place(n, x, y); return n;
}
