// Props for c4_cards and c5_knock (writer 3): playing cards with real pip layouts, the still panel, small flat icons.
//
//   const c = playingCard(world, { rank: '6', suit: 'S', color: C.coral, x: 960, y: 540, w: 300 });   // the trick card
//   const b = cardBack(world, { x, y, w });                                                            // face down
//   const p = stillPanel(ctx, layer, at, fadeIn = 0.6);  fx.fadeOut(tl, p, later, 0.7)                  // opaque calm stage
//
// Card: w x 1.4w (300 x 420 at w 300), corner radius 22 px at w 300 (scales with w), paper face #F4F1EA,
// red = coral #FF5A4E, black = ink #0A0F24. Flat suit shapes, no logos, light from the top-left.
import { C, el, svg } from '/engine/js/core.js';
import { place, stageColors, stageProgress } from '/engine/js/kit.js';

export const INK = '#0A0F24';
export const PURPLE = '#9B6BD6';
export const SUIT_PATH = {
  H: 'M50 90 C22 68 4 50 4 31 C4 16 16 6 29 6 C39 6 46 12 50 21 C54 12 61 6 71 6 C84 6 96 16 96 31 C96 50 78 68 50 90 Z',
  D: 'M50 3 L84 50 L50 97 L16 50 Z',
  S: 'M50 4 C78 30 96 45 96 62 C96 76 85 85 73 85 C64 85 57 81 53 75 C55 85 59 91 66 97 L34 97 C41 91 45 85 47 75 C43 81 36 85 27 85 C15 85 4 76 4 62 C4 45 22 30 50 4 Z',
  C: 'M50 6 A21 21 0 0 1 66 41 A21 21 0 1 1 55 72 C56 84 60 91 67 97 L33 97 C40 91 44 84 45 72 A21 21 0 1 1 34 41 A21 21 0 0 1 50 6 Z',
};
export const suitColor = (s) => (s === 'H' || s === 'D' ? C.coral : INK);

// Standard pip positions in a 100 x 140 card box: [x, y, upside-down]
const X = { l: 29, c: 50, r: 71 };
const LAYOUT = {
  2: [[X.c, 27], [X.c, 113, 1]],
  3: [[X.c, 27], [X.c, 70], [X.c, 113, 1]],
  6: [[X.l, 27], [X.r, 27], [X.l, 70], [X.r, 70], [X.l, 113, 1], [X.r, 113, 1]],
  8: [[X.l, 27], [X.r, 27], [X.c, 48], [X.l, 70], [X.r, 70], [X.c, 92, 1], [X.l, 113, 1], [X.r, 113, 1]],
  9: [[X.l, 27], [X.r, 27], [X.l, 55.5], [X.r, 55.5], [X.c, 70], [X.l, 84.5, 1], [X.r, 84.5, 1], [X.l, 113, 1], [X.r, 113, 1]],
};

function pip(g, suit, cx, cy, size, rot, color) {
  const s = size / 100;
  g.appendChild(svg('path', { d: SUIT_PATH[suit], fill: color, transform: `translate(${cx} ${cy}) rotate(${rot}) scale(${s}) translate(-50 -50)` }));
}

export function suitIcon(parent, suit, { x, y, size = 60, color = null } = {}) {
  const s = svg('svg', { width: size, height: size, viewBox: '0 0 100 100' }); s.style.overflow = 'visible';
  s.appendChild(svg('path', { d: SUIT_PATH[suit], fill: color || suitColor(suit) })); parent.appendChild(s); place(s, x, y); return s;
}

function cardBase(w, shadow) {
  const h = Math.round(w * 1.4), rx = 22 * 100 / 300;
  const s = svg('svg', { width: w, height: h, viewBox: '0 0 100 140' }); s.style.overflow = 'visible';
  if (shadow) s.appendChild(svg('rect', { x: 2.5, y: 4.5, width: 100, height: 140, rx, fill: 'rgba(2,4,14,.42)' }));
  s.appendChild(svg('rect', { x: 0, y: 0, width: 100, height: 140, rx, fill: C.paper }));
  s.appendChild(svg('path', { d: `M${rx} 0.9 H${100 - rx} M0.9 ${rx} V${140 - rx}`, stroke: '#FFFFFF', 'stroke-width': 1.6, fill: 'none', opacity: 0.9 }));
  s.appendChild(svg('path', { d: `M99.1 ${rx + 2} V${140 - rx} Q99.1 139.1 ${100 - rx} 139.1 H${rx + 2}`, stroke: '#CFC9BC', 'stroke-width': 1.8, fill: 'none' }));
  return { s, h };
}

// A face-up card. color overrides the suit colour (the trick cards).
export function playingCard(parent, { rank = '6', suit = 'S', color = null, x = 960, y = 540, w = 300, rotate = 0, shadow = true } = {}) {
  const { s, h } = cardBase(w, shadow);
  const col = color || suitColor(suit);
  const idx = (cx, cy, rot) => {
    const g = svg('g', { transform: `translate(${cx} ${cy}) rotate(${rot})` });
    const t = svg('text', { x: 0, y: 0, 'text-anchor': 'middle', 'font-family': 'Bricolage', 'font-weight': 800, 'font-size': 20, fill: col, style: 'font-stretch:85%' });
    t.textContent = rank; g.appendChild(t); pip(g, suit, 0, 11, 11, 0, col); s.appendChild(g);
  };
  idx(11, 21, 0); idx(89, 119, 180);
  for (const [px, py, fl] of LAYOUT[rank]) pip(s, suit, px, py, 17, fl ? 180 : 0, col);
  const n = el('div', '', { width: w + 'px', height: h + 'px' }); n.appendChild(s);
  parent.appendChild(n); place(n, x, y, { rotation: rotate }); n.w = w; n.h = h; return n;
}

// A face-down card: navy back, paper border, a quiet diamond lattice.
let CLIP = 0;
export function cardBack(parent, { x = 960, y = 540, w = 300, rotate = 0, shadow = true } = {}) {
  const { s, h } = cardBase(w, shadow);
  s.appendChild(svg('rect', { x: 6, y: 6, width: 88, height: 128, rx: 4.5, fill: '#1C2550' }));
  const id = 'kb' + (++CLIP);
  s.appendChild(svg('clipPath', { id }, [svg('rect', { x: 6, y: 6, width: 88, height: 128, rx: 4.5 })]));
  const pat = svg('g', { 'clip-path': `url(#${id})`, opacity: 0.55 });
  for (let i = -8; i < 14; i++) pat.appendChild(svg('path', { d: `M${6 + i * 12} 6 L${6 + i * 12 + 128} 134 M${6 + i * 12} 134 L${6 + i * 12 + 128} 6`, stroke: '#3A4890', 'stroke-width': 1.6 }));
  s.appendChild(pat);
  s.appendChild(svg('circle', { cx: 50, cy: 70, r: 13, fill: C.paper })); s.appendChild(svg('circle', { cx: 50, cy: 70, r: 7, fill: '#1C2550' }));
  const n = el('div', '', { width: w + 'px', height: h + 'px' }); n.appendChild(s);
  parent.appendChild(n); place(n, x, y, { rotation: rotate }); n.w = w; n.h = h; n.svg = s; return n;
}

// Opaque calm panel (no grid, no motes, no glows), coloured like the stage at time `at`.
export function stillPanel(ctx, layer, at, fadeIn = 0.6) {
  const sc = stageColors(stageProgress(ctx, ctx.T0 + at));
  const p = el('div', 'layer', { background: `radial-gradient(1500px 1000px at 50% 42%, ${sc.ink3} 0%, ${sc.ink2} 40%, ${sc.ink} 80%)` });
  p.appendChild(el('div', 'layer', { background: `radial-gradient(95% 95% at 50% 46%, transparent 52%, color-mix(in srgb, ${sc.ink0} 78%, transparent) 100%)` }));
  layer.appendChild(p); gsap.set(p, { autoAlpha: 0 }); ctx.tl.to(p, { autoAlpha: 1, duration: fadeIn, ease: 'none' }, at);
  return p;
}

// Simple bubble (thought or speech) as an SVG node centred on (x, y); w x h body, tail toward (tx, ty) in stage px.
export function bubble(parent, { x, y, w = 260, h = 190, tx, ty, kind = 'thought', fill = C.paper } = {}) {
  const pad = 40, s = svg('svg', { width: w + pad * 2, height: h + pad * 2, viewBox: `${-pad} ${-pad} ${w + pad * 2} ${h + pad * 2}` }); s.style.overflow = 'visible';
  const lx = tx - (x - w / 2), ly = ty - (y - h / 2);       // tail target in local px
  if (kind === 'thought') {
    const dx = lx - w / 2, dy = ly - h / 2;
    for (const [f, r] of [[0.62, 16], [0.8, 11], [0.95, 7]]) s.appendChild(svg('circle', { cx: w / 2 + dx * f, cy: h / 2 + dy * f, r, fill }));
  } else {
    s.appendChild(svg('path', { d: `M${w / 2 - 34} ${h / 2} L${lx} ${ly} L${w / 2 + 34} ${h / 2} Z`, fill }));
  }
  s.appendChild(svg('rect', { x: 0, y: 0, width: w, height: h, rx: h / 2.2, fill }));
  parent.appendChild(s); place(s, x, y); s.w = w; s.h = h; return s;
}

// Flat eye icon (almond, cyan iris), centred on (x, y), width = size.
export function eyeIcon(parent, { x, y, size = 180, white = C.paper } = {}) {
  const s = svg('svg', { width: size, height: size * 0.8, viewBox: '-100 -80 200 160' }); s.style.overflow = 'visible';
  s.append(svg('path', { d: 'M-90 0 Q0 -70 90 0 Q0 70 -90 0 Z', fill: white }), svg('circle', { cx: 0, cy: 0, r: 30, fill: C.cyan }),
    svg('circle', { cx: 0, cy: 0, r: 14, fill: C.ink }), svg('circle', { cx: 9, cy: -9, r: 5, fill: C.paper }));
  parent.appendChild(s); place(s, x, y); return s;
}
