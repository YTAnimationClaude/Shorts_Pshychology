// The shared number line (c1, c6, thumbnail): one picture, built the same way everywhere.
// A horizontal bar from x 200 to x 1720 at y 560 (1,000 at the left end, 1,000,000,000 at the right end),
// cyan end labels under the ends, and pins that point down onto the bar:
//   - the true place of 1,000,000: x = 200 + 1520 * 0.000999 = 201.5 (a sun drop, 26 px wide, label "1 MILLION")
//   - the coral "?" pin (frame 0 / ending) and the coral "where many put it" marker at the middle (x 960).
// Everything is DOM/SVG so GSAP can animate it; pins bob from ctx.onFrame (pure functions of t).
import { C, el, svg } from '/engine/js/core.js';
import { place, svgLayer } from '/engine/js/kit.js';

export const LINE = { x0: 200, x1: 1720, L: 1520, y: 560, h: 14, mid: 960 };
// position of a value n on the 1,000 .. 1,000,000,000 line
export const posOf = (n) => LINE.x0 + LINE.L * (n - 1000) / (1e9 - 1000);
export const X_MILLION = 201.5;            // posOf(1e6) = 201.52
export const X_100M = 351.8;               // posOf(1e8) = 351.85

// numberLine(parent, opts) -> { root, sv, bar, capL, capR, labL, labR }
// root is a full-stage layer; animate root (or its parts) freely.
export function numberLine(parent, { y = LINE.y, x0 = LINE.x0, x1 = LINE.x1, h = LINE.h, leftText = '1,000', rightText = '1,000,000,000',
  labelSize = 52, labelY = null, labelColor = C.cyan, labelCls = 't-body', rightEdge = 1790 } = {}) {
  const root = el('div', 'layer'); parent.appendChild(root);
  const sv = svgLayer(root);
  // soft shadow under the bar
  sv.appendChild(svg('rect', { x: x0 + 6, y: y - h / 2 + 12, width: x1 - x0, height: h + 4, rx: (h + 4) / 2, fill: 'rgba(2,4,14,.42)' }));
  const bar = svg('rect', { x: x0, y: y - h / 2, width: x1 - x0, height: h, rx: h / 2, fill: 'rgba(244,241,234,.86)' });
  sv.appendChild(bar);
  sv.appendChild(svg('rect', { x: x0 + 8, y: y - h / 2 + 2, width: x1 - x0 - 16, height: 3, rx: 1.5, fill: 'rgba(255,255,255,.55)' }));
  const cap = (x) => svg('rect', { x: x - 3.5, y: y - 26, width: 7, height: 52, rx: 3.5, fill: C.paper });
  const capL = cap(x0), capR = cap(x1); sv.append(capL, capR);
  const ly = labelY ?? y + 80;
  const labL = el('div', labelCls, { fontSize: labelSize + 'px', color: labelColor, whiteSpace: 'nowrap' }, leftText);
  root.appendChild(labL); place(labL, x0, ly);
  const labR = el('div', labelCls, { fontSize: labelSize + 'px', color: labelColor, whiteSpace: 'nowrap' }, rightText);
  root.appendChild(labR); place(labR, x1, ly);
  // keep the long right label inside the safe area: right-align it at rightEdge if centring would overflow
  labR.style.visibility = 'hidden';
  const fit = () => { const w = labR.getBoundingClientRect().width || labR.offsetWidth; if (x1 + w / 2 > rightEdge) gsap.set(labR, { x: rightEdge - w / 2 }); labR.style.visibility = ''; };
  fit();
  return { root, sv, bar, capL, capR, labL, labR, y, x0, x1 };
}

// A drop pin whose tip sits at (x, tipY). Returns the outer node (animate x/y/scale/autoAlpha with GSAP) with
// .inner (the svg: bob it with inner.style.transform) and .head.
//   size = head diameter in px; text inside the head (e.g. '?').
export function pin(parent, { x, tipY = LINE.y - LINE.h / 2 - 2, color = C.coral, shade = null, size = 96, text = null, textColor = C.paper, textSize = null } = {}) {
  const r = size / 2, Hh = size * 1.48;
  const node = el('div', '', { width: size + 'px', height: Hh + 'px' });
  const s = svg('svg', { width: size, height: Hh, viewBox: `${-r} ${-r} ${size} ${Hh}` }); s.style.overflow = 'visible'; s.style.display = 'block';
  // drop shape: circle head + point at (0, Hh - r)
  const tip = Hh - r, k = 0.62;
  const d = `M0 ${tip} C ${-r * 0.35} ${tip - r * 0.55} ${-r} ${r * k} ${-r} 0 A ${r} ${r} 0 1 1 ${r} 0 C ${r} ${r * k} ${r * 0.35} ${tip - r * 0.55} 0 ${tip} Z`;
  s.appendChild(svg('path', { d, fill: 'rgba(2,4,14,.35)', transform: `translate(${size * 0.06} ${size * 0.08})` }));
  const body = svg('path', { d, fill: color }); s.appendChild(body);
  if (shade) s.appendChild(svg('path', { d: `M${r * 0.2} ${-r * 0.92} A ${r * 0.95} ${r * 0.95} 0 0 1 ${r * 0.9} ${r * 0.35}`, fill: 'none', stroke: shade, 'stroke-width': size * 0.07, 'stroke-linecap': 'round', opacity: 0.8 }));
  if (!text) s.appendChild(svg('circle', { cx: 0, cy: 0, r: r * 0.36, fill: 'rgba(10,15,36,.55)' }));
  node.appendChild(s);
  if (text) {
    const tx = el('div', 't-display abs', { left: 0, top: 0, width: size + 'px', height: size + 'px', lineHeight: size + 'px', textAlign: 'center', fontSize: (textSize || size * 0.78) + 'px', color: textColor }, text);
    tx.style.paddingTop = (size * 0.06) + 'px';
    node.appendChild(tx);
  }
  parent.appendChild(node);
  node.classList.add('abs');
  gsap.set(node, { x: x - r, y: tipY - Hh, transformOrigin: `50% 100%` });
  node.inner = node; node.body = body; node.size = size; node.Hh = Hh;
  node.baseX = x - r; node.baseY = tipY - Hh;
  return node;
}

// The coral "?" pin hovering over the middle of the bar (frame 0 of c1, the ending of c6, the thumbnail).
// hover = gap between the tip and the bar; bob it with bobPin(ctx, node).
export function askPin(parent, { x = LINE.mid, size = 104, hover = 26, y = LINE.y } = {}) {
  const p = pin(parent, { x, tipY: y - LINE.h / 2 - hover, color: C.coral, shade: '#FF8F85', size, text: '?', textColor: C.paper });
  return p;
}
// Bob a pin (or any node) up and down by amp px; use a child wrapper so GSAP's x/y on the node stay free.
export function bobPin(ctx, node, { amp = 9, speed = 2.2, phase = 0, when = () => true } = {}) {
  const kids = [...node.childNodes];
  const wrap = el('div', 'abs', { left: 0, top: 0, width: '100%', height: '100%' });
  for (const k of kids) wrap.appendChild(k);
  node.appendChild(wrap);
  ctx.onFrame((t) => { const on = when(t); wrap.style.transform = on ? `translateY(${(Math.sin(t * speed + phase) * amp).toFixed(2)}px)` : 'none'; });
  return wrap;
}

// The true place of 1,000,000: a small sun drop at x 201.5 with a leader line up-right to the label "1 MILLION".
// Returns { pin, label, leader } (all hidden-ready; animate them as you like).
export function millionPin(parent, { x = X_MILLION, labelX = 400, labelY = 400, size = 26, labelSize = 64, text = '1 MILLION', svgRoot = null } = {}) {
  const p = pin(parent, { x, color: C.sun, shade: '#FFE38A', size: Math.max(size, 26) });
  const sv = svgRoot || svgLayer(parent);
  const tipY = LINE.y - LINE.h / 2 - 2, headY = tipY - p.Hh + p.size / 2;
  const lab = el('div', 't-display', { fontSize: labelSize + 'px', color: C.sun, whiteSpace: 'nowrap' }, text);
  parent.appendChild(lab); place(lab, labelX, labelY);
  const w = lab.getBoundingClientRect().width || 280;
  // elbow leader: straight up from the pin head, then right under the label (an underline joined to the pin)
  const ly = labelY + labelSize * 0.62;
  const leader = svg('path', { d: `M${x} ${headY - p.size / 2 - 8} L${x} ${ly} L${labelX + w / 2} ${ly}`, fill: 'none', stroke: C.sun, 'stroke-width': 4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', opacity: 0.85 });
  sv.appendChild(leader);
  return { pin: p, label: lab, leader };
}
