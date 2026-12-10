// Déjà vu from a matching layout: a new place that copies the layout of a room you forgot feels familiar, and the
// missing memory is the feeling. Format "why-you". No references on screen.
// Storyboard (stage x 70–1010, y 290–1200; captions ~1300):
//  1 hook    frame 0: "A CAFÉ YOU'VE NEVER SEEN" over a flat café (counter, pendant lamp, window, table, plant) with a
//            figure inside. On "walk" the figure steps in.
//  2 felt    "BUT YOU KNOW THIS PLACE": faint cyan ghost outlines flicker over the café's furniture once; on "déjà vu"
//            the headline becomes DÉJÀ VU.
//  3 why     "SO WHY DOES THIS HAPPEN?"; Lobe pops in bottom right, looks at the café.
//  4 lab     the café goes; kicker "IN ONE STUDY"; a participant in a VR headset; three small room cards pop in one
//            after another (ROOM 1, 2, 3).
//  5 later   the cards swap for three NEW rooms (the café among them), each tagged NEW.
//  6 copy    two cards: OLD ROOM (a living room) on top, NEW ROOM (the café) below. On "layout" the old room's cyan
//            outlines appear and slide down onto the café, where they match its yellow outlines; "same shapes" pulse,
//            "same spots" rings, "different things" both rooms' objects bounce.
//  7 result  kicker "DÉJÀ VU REPORTS"; two bars: ALL NEW (short, grey) and SAME LAYOUT (tall, yellow).
//  8 forgot  a small OLD ROOM card over the grey bar fades to an empty dashed frame with "?" (CAN'T RECALL); the
//            yellow bar grows taller.
//  9 idea    kicker "ONE LEADING IDEA"; Lobe centre; left the café card with yellow outlines + MATCH; right an empty
//            dashed card with "?" + MEMORY; Lobe looks left, then right and squints.
// 10 gap     "FAMILIAR" headline with an empty dashed frame below: NOTHING BEHIND IT.
// 11 loop    on "exactly" everything returns to frame 0: café, figure, headline.
import { background, headline, label, kicker, fx, canvas, Lobe, figure, arrow, rings, place, C, svg, el, clamp } from '/engine/js/kit.js';

export const tail = 0.35;
export const thumbAt = 0;
export const thumb = { line: "YOU'VE NEVER BEEN HERE.\nSO WHY DO YOU *KNOW* IT?" };
export const captionPos = { y: 1300, yQuiet: 1285 };

const RW = 860, RH = 600, FLOOR = 540;           // a room, in its own units
const WOOD = '#9A6B4F', WALL = C.ink2, FLR = '#232D62';

// Layouts: the same five boxes, filled with different things.
const L1 = { A: { x: 40, y: 170, w: 170, h: 370 }, D: { x: 330, y: 20, w: 110, h: 160 }, C: { x: 560, y: 90, w: 240, h: 160 },
  B: { x: 380, y: 380, w: 280, h: 160 }, E: { x: 720, y: 300, w: 100, h: 240 } };
const L2 = { A: { x: 640, y: 190, w: 170, h: 350 }, D: { x: 90, y: 20, w: 110, h: 150 }, C: { x: 300, y: 80, w: 260, h: 150 },
  B: { x: 60, y: 390, w: 300, h: 150 }, E: { x: 450, y: 320, w: 100, h: 220 } };
const L3 = { A: { x: 330, y: 230, w: 200, h: 310 }, D: { x: 700, y: 20, w: 110, h: 150 }, C: { x: 40, y: 110, w: 230, h: 150 },
  B: { x: 560, y: 390, w: 270, h: 150 }, E: { x: 60, y: 320, w: 100, h: 220 } };

const CAFE = { A: 'counter', D: 'pendant', C: 'window', B: 'table', E: 'plant' };
const LIVING = { A: 'books', D: 'clock', C: 'painting', B: 'sofa', E: 'floorlamp' };
const OFFICE = { A: 'books', D: 'pendant', C: 'window', B: 'sofa', E: 'plant' };
const GALLERY = { A: 'counter', D: 'clock', C: 'painting', B: 'table', E: 'floorlamp' };

// ------------------------------------------------------------------ furniture, drawn in a box
const R = (x, y, w, h, fill, rx = 0, extra = {}) => svg('rect', { x, y, width: w, height: h, rx, fill, ...extra });
function item(kind, b) {
  const g = svg('g', {});
  const { x, y, w, h } = b, cx = x + w / 2;
  if (kind === 'counter') {
    const top = y + h * 0.5;
    g.append(R(x, top, w, h * 0.5, C.ink3, 10), R(x - 6, top - 10, w + 12, 16, C.sun, 6));
    g.append(R(x + 18, top - 92, 70, 82, C.mute, 12), R(x + 32, top - 70, 42, 18, C.ink, 6), R(x + 46, top - 46, 14, 26, C.ink));
    for (const sy of [y + 40, y + 110]) {
      g.append(R(x + 4, sy + 34, w - 8, 8, C.line, 4));
      for (let i = 0; i < 4; i++) g.append(R(x + 18 + i * 38, sy, 26, 32, i % 2 ? C.cyan : C.paper, 6));
    }
  } else if (kind === 'books') {
    g.append(R(x, y, w, h, C.ink3, 12), R(x, y, w, h, 'none', 12, { stroke: C.line, 'stroke-width': 8 }));
    const cols = [C.violet, C.cyan, C.sun, C.paper, C.mint, C.violet, C.sun];
    const n = 4, sh = (h - 20) / n;
    for (let r = 0; r < n; r++) {
      const by = y + 10 + r * sh;
      g.append(R(x + 6, by + sh - 8, w - 12, 8, C.line));
      let bx = x + 16;
      for (let i = 0; bx < x + w - 30; i++) {
        const bw = 16 + ((i * 7 + r * 5) % 4) * 4, bh = sh - 26 - ((i * 3 + r) % 3) * 8;
        g.append(R(bx, by + sh - 8 - bh, bw, bh, cols[(i + r * 2) % cols.length], 3));
        bx += bw + 5;
      }
    }
  } else if (kind === 'pendant') {
    const dy = y + h * 0.55;
    g.append(svg('line', { x1: cx, y1: y - 30, x2: cx, y2: dy - 40, stroke: C.line, 'stroke-width': 6 }));
    g.append(svg('ellipse', { cx, cy: dy + 46, rx: w * 0.62, ry: 34, fill: 'rgba(255,210,63,.13)' }));
    g.append(svg('path', { d: `M${x + 6} ${dy + 10} Q${cx} ${dy - 90} ${x + w - 6} ${dy + 10} Z`, fill: C.sun }));
    g.append(svg('circle', { cx, cy: dy + 16, r: 14, fill: C.paper }));
  } else if (kind === 'clock') {
    const r = Math.min(w, h) * 0.42, cy = y + h - r - 6;
    g.append(svg('line', { x1: cx, y1: y - 30, x2: cx, y2: cy - r, stroke: C.line, 'stroke-width': 6 }));
    g.append(svg('circle', { cx, cy, r, fill: C.paper }), svg('circle', { cx, cy, r: r - 9, fill: 'none', stroke: C.violet, 'stroke-width': 6 }));
    g.append(svg('path', { d: `M${cx} ${cy - r * 0.6} V${cy} H${cx + r * 0.45}`, fill: 'none', stroke: C.ink, 'stroke-width': 7, 'stroke-linecap': 'round' }));
  } else if (kind === 'window') {
    g.append(R(x, y + 26, w, h - 26, '#26357A', 10), R(x, y + 26, w, h - 26, 'none', 10, { stroke: C.line, 'stroke-width': 10 }));
    g.append(svg('path', { d: `M${cx} ${y + 26} V${y + h} M${x} ${y + 26 + (h - 26) / 2} H${x + w}`, stroke: C.line, 'stroke-width': 8 }));
    const n = 6, sw = (w + 20) / n;
    for (let i = 0; i < n; i++) g.append(svg('path', { d: `M${x - 10 + i * sw} ${y} h${sw} v30 q${-sw / 2} 16 ${-sw} 0 Z`, fill: i % 2 ? C.paper : C.cyan }));
  } else if (kind === 'painting') {
    g.append(R(x, y, w, h, C.sun, 8), R(x + 14, y + 14, w - 28, h - 28, '#26357A', 4));
    g.append(svg('path', { d: `M${x + 14} ${y + h - 14} L${x + w * 0.38} ${y + h * 0.4} L${x + w * 0.58} ${y + h * 0.66} L${x + w * 0.72} ${y + h * 0.5} L${x + w - 14} ${y + h - 14} Z`, fill: C.violet }));
    g.append(svg('circle', { cx: x + w * 0.76, cy: y + h * 0.3, r: 16, fill: C.paper }));
  } else if (kind === 'table') {
    const ty = y + 56;
    g.append(R(x + 4, y + 70, 54, 90, C.line, 10), R(x + w - 58, y + 70, 54, 90, C.line, 10));
    g.append(R(cx - 10, ty, 20, h - 66, C.mute), R(cx - 50, y + h - 12, 100, 12, C.mute, 6));
    g.append(svg('ellipse', { cx, cy: ty, rx: w / 2 - 50, ry: 22, fill: C.cyan }));
    g.append(R(cx - 56, ty - 40, 30, 30, C.paper, 6), R(cx + 26, ty - 40, 30, 30, C.paper, 6));
  } else if (kind === 'sofa') {
    g.append(R(x + 20, y + 10, w - 40, h * 0.55, C.violet, 26), R(x, y + 60, 50, h - 74, '#7565E0', 20), R(x + w - 50, y + 60, 50, h - 74, '#7565E0', 20));
    g.append(R(x + 40, y + h * 0.5, w - 80, h * 0.36, C.violet, 14));
    g.append(R(x + 60, y + h * 0.5 - 10, (w - 130) / 2, 30, '#A99CFF', 12), R(cx + 5, y + h * 0.5 - 10, (w - 130) / 2, 30, '#A99CFF', 12));
    g.append(R(x + 30, y + h - 14, 16, 14, C.line), R(x + w - 46, y + h - 14, 16, 14, C.line));
  } else if (kind === 'plant') {
    g.append(svg('path', { d: `M${x + 18} ${y + h - 80} H${x + w - 18} L${x + w - 28} ${y + h} H${x + 28} Z`, fill: WOOD }));
    const lv = [[-30, 30, 0.7], [25, 26, 0.65], [-8, 0, 0.9], [10, 60, 0.55], [-24, 90, 0.5]];
    for (const [a, oy, k] of lv) g.append(svg('ellipse', { cx: cx + a * 0.9, cy: y + oy + 60, rx: 20, ry: 62 * k, fill: C.mint, transform: `rotate(${a} ${cx} ${y + h - 80})` }));
  } else if (kind === 'floorlamp') {
    g.append(svg('line', { x1: cx, y1: y + 60, x2: cx, y2: y + h - 10, stroke: C.mute, 'stroke-width': 8 }));
    g.append(R(cx - 36, y + h - 14, 72, 14, C.mute, 7));
    g.append(svg('path', { d: `M${x + 22} ${y + 70} L${x + 34} ${y} H${x + w - 34} L${x + w - 22} ${y + 70} Z`, fill: C.sun }));
  }
  return g;
}

// A room as an HTML node holding one SVG (so place/fx/scale work). parts.items[key] and parts.outline.
function room(parent, kinds, layout, { x = 540, y = 730, s = 1, outline = null, empty = false } = {}) {
  const box = el('div', '', { width: RW * s + 'px', height: RH * s + 'px' });
  const root = svg('svg', { width: RW * s, height: RH * s, viewBox: `0 0 ${RW} ${RH}` });
  root.style.overflow = 'visible';
  box.appendChild(root);
  root.append(R(0, 0, RW, RH, WALL, 36));
  root.appendChild(svg('path', { d: `M0 ${FLOOR} H${RW} V${RH - 36} Q${RW} ${RH} ${RW - 36} ${RH} H36 Q0 ${RH} 0 ${RH - 36} Z`, fill: FLR }));
  root.appendChild(svg('line', { x1: 0, y1: FLOOR, x2: RW, y2: FLOOR, stroke: C.line, 'stroke-width': 6 }));
  box.items = {};
  if (!empty) for (const k of 'ABCDE') { const g = item(kinds[k], layout[k]); root.appendChild(g); box.items[k] = g; }
  if (outline) { box.outline = outlines(layout, outline); root.appendChild(box.outline); }
  root.appendChild(R(0, 0, RW, RH, 'none', 36, { stroke: C.line, 'stroke-width': 8 / Math.max(s, 0.3) }));
  parent.appendChild(box); place(box, x, y);
  box.root = root;
  return box;
}
function outlines(layout, color, width = 8) {
  const g = svg('g', { fill: 'none', stroke: color, 'stroke-width': width, 'stroke-dasharray': '22 14', 'stroke-linecap': 'round' });
  g.boxes = {};
  for (const k of 'ABCDE') { const b = layout[k]; const r = R(b.x - 12, b.y - 12, b.w + 24, b.h + 24, 'none', 18); g.appendChild(r); g.boxes[k] = r; }
  return g;
}
// An outline-only overlay, the same size as a room node.
function ghost(parent, layout, color, { x, y, s }) {
  const box = el('div', '', { width: RW * s + 'px', height: RH * s + 'px' });
  const root = svg('svg', { width: RW * s, height: RH * s, viewBox: `0 0 ${RW} ${RH}` });
  root.style.overflow = 'visible';
  box.appendChild(root);
  box.g = outlines(layout, color, 9);
  root.appendChild(box.g);
  parent.appendChild(box); place(box, x, y);
  return box;
}
function tag(parent, text, x, y, { bg = C.sun, color = C.ink, size = 40 } = {}) {
  const n = el('div', 't-display', { fontSize: size + 'px', color, background: bg, padding: '10px 22px 6px', borderRadius: '18px', whiteSpace: 'pre' }, text);
  parent.appendChild(n); place(n, x, y); return n;
}
function emptyCard(parent, { x, y, w, h }) {
  const n = el('div', 't-display', { width: w + 'px', height: h + 'px', border: `7px dashed ${C.mute}`, borderRadius: '30px', boxSizing: 'border-box',
    display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: Math.round(h * 0.55) + 'px', color: C.mute }, '?');
  parent.appendChild(n); place(n, x, y); return n;
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  const END = ctx.dur + tail;
  background(ctx, { glowA: C.violet, glowB: C.cyan });
  const L = ctx.layer('main', 10);
  const M = ctx.layer('mid', 15);
  const over = canvas(ctx.layer('overlay', 20));
  const T2 = ctx.layer('text', 25);

  // ---------------------------------------------------------- frame 0: the café
  const CY = 745;
  const cafe = room(L, CAFE, L1, { x: 540, y: CY, s: 1, outline: C.sun });
  gsap.set(cafe.outline, { opacity: 0 });
  const ox = 540 - RW / 2, oy = CY - RH / 2;                   // café origin on stage
  const FIG = 170, FOFF = FIG * 0.49, FX0 = ox + 290, FY = oy + FLOOR - FOFF + 6;
  const you = figure(M, { x: FX0, y: FY, size: FIG });
  gsap.set(you, { transformOrigin: '50% 98%' });
  const h1 = headline(T2, "A CAFÉ YOU'VE\n*NEVER* SEEN", { y: 250, size: 96 });

  // ---------------------------------------------------------- 1 hook: step in
  const tWalk = cue('hook:walk') - 0.1;
  tl.to(you, { x: FX0 + 30, duration: 0.5, ease: 'power2.inOut' }, tWalk);
  tl.to(you, { y: FY - 14, duration: 0.12, yoyo: true, repeat: 3, ease: 'sine.inOut' }, tWalk);
  ctx.sfx('swish', tWalk, { gain: 0.35 });
  const doorR = rings(over, [[FX0 + 30, FY - FIG * 0.25]], { color: C.sun });
  fx.rings(tl, doorR, cue('hook:café') - 0.1, { r1: 40, r2: 130 });

  // ---------------------------------------------------------- 2 felt: you know this place, déjà vu
  const tBut = cue('felt') - 0.1;
  const h1b = headline(T2, 'BUT YOU _KNOW_\nTHIS PLACE', { y: 250, size: 96 });
  const h1c = headline(T2, 'DÉJÀ *VU*', { y: 250, size: 150 });
  gsap.set([h1b, h1c], { autoAlpha: 0 });
  fx.out(tl, h1, tBut - 0.05);
  fx.words(tl, h1b, tBut, { stagger: 0.08 });
  ctx.sfx('whoosh', tBut, { gain: 0.4 });
  // ghost outlines flicker over the furniture (2 soft pulses, far under 3 Hz)
  const cafeGhost = ghost(T2, L1, C.cyan, { x: 540, y: CY, s: 1 });
  gsap.set(cafeGhost, { autoAlpha: 0 });
  const tKnow = cue('felt:know') - 0.1;
  tl.to(cafeGhost, { autoAlpha: 0.8, duration: 0.3, ease: 'power2.out' }, tKnow);
  tl.to(cafeGhost, { autoAlpha: 0.15, duration: 0.35 }, tKnow + 0.45);
  tl.to(cafeGhost, { autoAlpha: 0.7, duration: 0.3 }, tKnow + 0.85);
  tl.to(cafeGhost, { autoAlpha: 0, duration: 0.4 }, tKnow + 1.3);
  ctx.sfx('shimmer', tKnow, { gain: 0.45 });
  tl.to(you, { rotation: -6, duration: 0.25, ease: 'power2.out' }, tKnow);
  tl.to(you, { rotation: 0, duration: 0.3 }, tKnow + 0.6);
  const tDeja = cue('felt:It\'s') - 0.05;
  fx.out(tl, h1b, tDeja - 0.08);
  fx.in(tl, h1c, tDeja, { from: 0.6, y: 0 });
  ctx.sfx('thud', tDeja + 0.15, { gain: 0.6 });

  // ---------------------------------------------------------- 3 why: Lobe
  const tWhy = cue('why');
  fx.out(tl, h1c, tWhy - 0.2);
  const h2 = headline(T2, 'SO WHY DOES\nTHIS *HAPPEN*?', { y: 250, size: 96 });
  gsap.set(h2, { autoAlpha: 0 });
  fx.words(tl, h2, tWhy - 0.06, { stagger: 0.07 });
  ctx.sfx('whoosh', tWhy - 0.1, { gain: 0.45 });
  const LP = { x: 150, y: 1148 };
  const lobe = Lobe(M, { x: LP.x, y: LP.y, size: 150, shadow: false });
  lobe.idle(ctx, { amp: 4, speed: 1.4 });
  gsap.set(lobe, { autoAlpha: 0 });
  fx.in(tl, lobe, tWhy + 0.2, { from: 0.4, y: 0 });
  ctx.sfx('pop', tWhy + 0.2, { gain: 0.55 });
  lobe.lookTo(tl, tWhy + 0.3, 0.8, -0.9, 0.25);
  lobe.squint(tl, cue('why:happen') - 0.05, 0.5);

  // ---------------------------------------------------------- 4 lab: VR tour, room after room
  const tLab = cue('lab');
  fx.out(tl, h2, tLab - 0.2);
  tl.to([cafe, you], { autoAlpha: 0, scale: 0.9, duration: 0.3, ease: 'power2.in' }, tLab - 0.2);
  ctx.sfx('whoosh', tLab - 0.2, { gain: 0.55 });
  const k1 = kicker(T2, 'IN ONE STUDY', { y: 340 });
  gsap.set(k1, { autoAlpha: 0 });
  fx.in(tl, k1, cue('lab:study') - 0.2);
  const PF = 230;
  const part = figure(M, { x: 540, y: 560, size: PF });
  const vr = svg('svg', { width: 150, height: 70, viewBox: '0 0 150 70' });
  vr.append(R(0, 8, 150, 54, C.ink3, 22), R(12, 18, 56, 34, C.cyan, 14), R(82, 18, 56, 34, C.cyan, 14));
  const vrBox = el('div', '', {}); vrBox.appendChild(vr); M.appendChild(vrBox); place(vrBox, 540, 560 - PF * 0.23);
  gsap.set([part, vrBox], { autoAlpha: 0 });
  fx.in(tl, part, tLab + 0.05);
  fx.in(tl, vrBox, cue('lab:virtual') - 0.15, { y: -30 });
  ctx.sfx('pop', cue('lab:virtual') - 0.15, { gain: 0.5 });
  const vrL = label(T2, 'VR', { x: 690, y: 445, size: 56, color: C.cyan, cls: 't-display' });
  gsap.set(vrL, { autoAlpha: 0 });
  fx.in(tl, vrL, cue('lab:reality') - 0.1);
  const S = 0.3, CW = RW * S;
  const seenRooms = [[OFFICE, L2], [LIVING, L1], [GALLERY, L3]];
  const cardX = [210, 540, 870], cardY = 900;
  const seen = seenRooms.map(([k, l], i) => room(L, k, l, { x: cardX[i], y: cardY, s: S }));
  const seenTags = cardX.map((x, i) => label(T2, 'ROOM ' + (i + 1), { x, y: cardY + 125, size: 40, color: C.cyan, cls: 't-display' }));
  const tTour = [cue('lab:toured') - 0.1, cue('lab:rooms') - 0.05, cue('lab:one') - 0.1];
  seen.forEach((c, i) => {
    gsap.set([c, seenTags[i]], { autoAlpha: 0 });
    fx.in(tl, c, tTour[i]); fx.in(tl, seenTags[i], tTour[i] + 0.05);
    ctx.sfx('pop', tTour[i], { gain: 0.45, pitch: i });
  });
  const tourR = rings(over, cardX.map((x) => [x, cardY]), { color: C.sun });
  const tAnother = cue('lab:another') - 0.1;
  tourR.forEach((r, i) => fx.rings(tl, [r], tAnother - 0.5 + i * 0.25, { r1: 60, r2: 170 }));
  lobe.lookTo(tl, tLab + 0.1, 0.7, -1, 0.25);
  lobe.lookTo(tl, tTour[0], 0.2, -0.9, 0.2);
  lobe.lookTo(tl, tTour[2], 1, -0.5, 0.2);

  // ---------------------------------------------------------- 5 later: brand-new rooms
  const tLater = cue('later') - 0.1;
  seen.forEach((c, i) => { fx.out(tl, c, tLater + i * 0.05); fx.out(tl, seenTags[i], tLater + i * 0.05); });
  fx.out(tl, k1, tLater);
  const k1b = kicker(T2, 'LATER', { y: 340 });
  gsap.set(k1b, { autoAlpha: 0 });
  fx.in(tl, k1b, tLater + 0.1);
  const newRooms = [[LIVING, L3], [CAFE, L1], [GALLERY, L2]];
  const fresh = newRooms.map(([k, l], i) => room(L, k, l, { x: cardX[i], y: cardY, s: S }));
  const freshTags = cardX.map((x) => tag(T2, 'NEW', x, cardY + 125, { size: 38 }));
  const tNew = cue('later:walked') - 0.1;
  fresh.forEach((c, i) => {
    gsap.set([c, freshTags[i]], { autoAlpha: 0 });
    fx.in(tl, c, tNew + i * 0.14);
    fx.in(tl, freshTags[i], cue('later:rooms') - 0.12 + i * 0.1);
  });
  ctx.sfx('swish', tNew, { gain: 0.45 });
  ctx.sfx('ding', cue('later:rooms') - 0.1, { gain: 0.45 });
  tl.to(part, { x: 560, duration: 0.3, ease: 'power2.inOut', yoyo: true, repeat: 1 }, tNew);
  tl.to(vrBox, { x: 560, duration: 0.3, ease: 'power2.inOut', yoyo: true, repeat: 1 }, tNew);

  // ---------------------------------------------------------- 6 copy: the layouts slide on top of each other
  const tCopy = cue('copy') - 0.15;
  for (const n of [k1b, part, vrBox, vrL, ...freshTags]) fx.out(tl, n, tCopy);
  fresh.forEach((c, i) => { if (i !== 1) fx.out(tl, c, tCopy); });
  const S2 = 0.56, PX = 640, OLDY = 560, NEWY = 975;
  const oldR = room(L, LIVING, L1, { x: PX, y: OLDY, s: S2 });
  const newR = room(L, CAFE, L1, { x: PX, y: NEWY, s: S2, outline: C.sun });
  gsap.set(newR.outline, { opacity: 0 });
  gsap.set(oldR, { autoAlpha: 0 });
  // the café card grows from its small slot into the lower card
  gsap.set(newR, { autoAlpha: 0 });
  tl.to(fresh[1], { x: PX, y: NEWY, scale: S2 / S, duration: 0.45, ease: ctx.EASE.move }, tCopy);
  tl.set(newR, { autoAlpha: 1 }, tCopy + 0.45);
  tl.set(fresh[1], { autoAlpha: 0 }, tCopy + 0.46);
  fx.in(tl, oldR, tCopy + 0.1, { from: 0.85 });
  ctx.sfx('whoosh', tCopy, { gain: 0.5 });
  const lOld = label(T2, 'A ROOM\nTHEY SAW', { x: 175, y: OLDY, size: 46, color: C.cyan, cls: 't-display' });
  const lNew = label(T2, 'A NEW\nROOM', { x: 175, y: NEWY, size: 46, color: C.sun, cls: 't-display' });
  gsap.set([lOld, lNew], { autoAlpha: 0 });
  fx.in(tl, lOld, cue('copy:room') - 0.15);
  fx.in(tl, lNew, tCopy + 0.35);
  // the old room's outlines appear, then slide down onto the new room
  const gh = ghost(T2, L1, C.cyan, { x: PX, y: OLDY, s: S2 });
  gsap.set(gh, { autoAlpha: 0 });
  const tLay = cue('copy:layout') - 0.15;
  tl.to(gh, { autoAlpha: 1, duration: 0.25 }, tLay);
  ctx.sfx('tick', tLay, { gain: 0.5 });
  const tSlide = Math.max(tLay + 0.5, cue('copy:seen') - 0.1);
  tl.to(gh, { y: NEWY, duration: 0.6, ease: ctx.EASE.move }, tSlide);
  ctx.sfx('swish', tSlide, { gain: 0.5 });
  tl.to(newR.outline, { opacity: 1, duration: 0.2 }, tSlide + 0.5);
  ctx.sfx('ding', tSlide + 0.55, { gain: 0.5 });
  const tShapes = cue('copy:Same') - 0.1;
  fx.pulse(tl, gh, tShapes, { scale: 1.05 });
  ctx.sfx('pop', tShapes, { gain: 0.4 });
  const spot = (k) => { const b = L1[k]; return [ox2(b.x + b.w / 2), NEWY - RH * S2 / 2 + (b.y + b.h / 2) * S2]; };
  function ox2(x) { return PX - RW * S2 / 2 + x * S2; }
  const spotR = rings(over, ['A', 'C', 'B', 'E'].map(spot), { color: C.sun });
  fx.rings(tl, spotR, cue('copy:spots') - 0.15, { r1: 20, r2: 80, stagger: 0.08 });
  const tThings = cue('copy:things') - 0.15;
  tl.to(gh, { autoAlpha: 0, duration: 0.3 }, tThings - 0.1);
  for (const k of 'ABCDE') {
    for (const card of [oldR, newR]) {
      tl.to(card.items[k], { y: -18, duration: 0.14, yoyo: true, repeat: 1, ease: 'power2.out' }, tThings + 'ABCDE'.indexOf(k) * 0.06);
    }
  }
  const diff = tag(T2, 'DIFFERENT THINGS', PX, 768, { bg: C.paper, size: 42 });
  gsap.set(diff, { autoAlpha: 0 });
  fx.in(tl, diff, tThings);
  ctx.sfx('pop', tThings, { gain: 0.45, pitch: 2 });
  lobe.lookTo(tl, tCopy, 1, -1, 0.25);
  lobe.lookTo(tl, tSlide, 1, -0.3, 0.4);

  // ---------------------------------------------------------- 7 result: bars
  const tRes = cue('result') - 0.12;
  for (const n of [oldR, newR, lOld, lNew, diff]) fx.out(tl, n, tRes);
  const k2 = kicker(T2, 'DÉJÀ VU REPORTS', { y: 340 });
  gsap.set(k2, { autoAlpha: 0 });
  fx.in(tl, k2, tRes + 0.1);
  const barC = canvas(L);
  const BASE = 1060, BW = 250, BX1 = 330, BX2 = 750;
  barC.appendChild(svg('rect', { x: 140, y: BASE, width: 800, height: 8, rx: 4, fill: C.line }));
  const bar1 = svg('rect', { x: BX1 - BW / 2, y: BASE, width: BW, height: 0, rx: 18, fill: C.mute });
  const bar2 = svg('rect', { x: BX2 - BW / 2, y: BASE, width: BW, height: 0, rx: 18, fill: C.sun });
  barC.append(bar1, bar2);
  gsap.set(barC, { autoAlpha: 0 });
  tl.to(barC, { autoAlpha: 1, duration: 0.25 }, tRes + 0.05);
  const bl1 = label(T2, 'ALL NEW', { x: BX1, y: BASE + 60, size: 46, color: C.mute, cls: 't-display' });
  const bl2 = label(T2, 'SAME LAYOUT', { x: BX2, y: BASE + 60, size: 46, color: C.sun, cls: 't-display' });
  gsap.set([bl1, bl2], { autoAlpha: 0 });
  fx.in(tl, bl1, tRes + 0.1); fx.in(tl, bl2, tRes + 0.2);
  const H1 = 230, H2 = 400, H3 = 540;
  tl.to(bar1, { attr: { y: BASE - H1, height: H1 }, duration: 0.5, ease: 'power2.out' }, cue('result:rooms') - 0.1);
  tl.to(bar2, { attr: { y: BASE - H2, height: H2 }, duration: 0.6, ease: 'power2.out' }, cue('result:more') - 0.2);
  ctx.sfx('rise', cue('result:rooms') - 0.1, { gain: 0.4 });
  ctx.sfx('ding', cue('result:more') + 0.3, { gain: 0.5 });
  lobe.lookTo(tl, tRes, 1, -0.6, 0.25);
  lobe.surprise(tl, cue('result:more'), 0.4);

  // ---------------------------------------------------------- 8 forgot: the old room is gone, the bar grows
  const tMost = cue('forgot:Most') - 0.1;
  const fOld = room(T2, LIVING, L1, { x: BX1, y: 560, s: 0.32 });
  const fEmpty = emptyCard(T2, { x: BX1, y: 560, w: RW * 0.32, h: RH * 0.32 });
  const fLab = label(T2, "CAN'T RECALL IT", { x: BX1, y: 700, size: 40, color: C.coral, cls: 't-display' });
  gsap.set([fOld, fEmpty, fLab], { autoAlpha: 0 });
  fx.in(tl, fOld, tMost);
  ctx.sfx('pop', tMost, { gain: 0.45 });
  const tRecall = cue('forgot:recall') - 0.1;
  tl.to(fOld, { autoAlpha: 0, scale: 0.9, duration: 0.45, ease: 'power2.in' }, tRecall);
  tl.to(fEmpty, { autoAlpha: 1, duration: 0.35 }, tRecall + 0.2);
  fx.in(tl, fLab, tRecall + 0.3);
  ctx.sfx('drop', tRecall + 0.1, { gain: 0.45 });
  const tGrow = cue('forgot:room') - 0.1;
  tl.to(bar2, { attr: { y: BASE - H3, height: H3 }, duration: 0.5, ease: 'back.out(1.4)' }, tGrow);
  ctx.sfx('thud', tGrow + 0.2, { gain: 0.6 });
  const growR = rings(over, [[BX2, BASE - H3]], { color: C.sun });
  fx.rings(tl, growR, tGrow + 0.25, { r1: 30, r2: 120 });
  lobe.lookTo(tl, tMost, 0.5, -1, 0.25);
  lobe.lookTo(tl, tGrow, 1, -1, 0.25);

  // ---------------------------------------------------------- 9 idea: match found, memory missing
  const tIdea = cue('idea');
  for (const n of [k2, barC, bl1, bl2, fEmpty, fLab]) fx.out(tl, n, tIdea - 0.2);
  const LC = { x: 540, y: 600 };
  tl.to(lobe, { x: LC.x, y: LC.y, scale: 1.7, duration: 0.6, ease: ctx.EASE.move }, tIdea - 0.2);
  ctx.sfx('whoosh', tIdea - 0.2, { gain: 0.5 });
  const k3 = kicker(T2, 'ONE LEADING IDEA', { y: 340 });
  gsap.set(k3, { autoAlpha: 0 });
  fx.in(tl, k3, cue('idea:leading') - 0.15);
  const S3 = 0.42, MX1 = 270, MX2 = 810, MY = 960;
  const mCard = room(L, CAFE, L1, { x: MX1, y: MY, s: S3, outline: C.sun });
  const mEmpty = emptyCard(L, { x: MX2, y: MY, w: RW * S3, h: RH * S3 });
  const mL1 = tag(T2, 'MATCH', MX1, MY + 165, { bg: C.sun, size: 46 });
  const mL2 = tag(T2, 'MEMORY', MX2, MY + 165, { bg: C.ink3, color: C.mute, size: 46 });
  gsap.set([mCard, mEmpty, mL1, mL2], { autoAlpha: 0 });
  const tMatch = cue('idea:spots') - 0.1;
  fx.in(tl, mCard, tMatch);
  fx.in(tl, mL1, cue('idea:match') - 0.1);
  ctx.sfx('ding', cue('idea:match') - 0.1, { gain: 0.5 });
  const a1 = arrow(over, 470, 730, 330, 820, { color: C.sun, bend: -0.2, width: 9 });
  gsap.set(a1, { autoAlpha: 0 }); gsap.set(a1.head, { opacity: 0 });
  tl.set(a1, { autoAlpha: 1 }, tMatch); fx.draw(tl, a1.path, tMatch, 0.3);
  tl.to(a1.head, { opacity: 1, duration: 0.1 }, tMatch + 0.25);
  lobe.lookTo(tl, tMatch, -1, 0.8, 0.2);
  const tFind = cue('idea:find') - 0.12;
  fx.in(tl, mEmpty, tFind);
  fx.in(tl, mL2, cue('idea:memory') - 0.1);
  const a2 = arrow(over, 610, 730, 750, 820, { color: C.coral, bend: 0.2, width: 9 });
  gsap.set(a2, { autoAlpha: 0 }); gsap.set(a2.head, { opacity: 0 });
  tl.set(a2, { autoAlpha: 1 }, tFind); fx.draw(tl, a2.path, tFind, 0.3);
  tl.to(a2.head, { opacity: 1, duration: 0.1 }, tFind + 0.25);
  ctx.sfx('pop', tFind, { gain: 0.45 });
  lobe.lookTo(tl, tFind, 1, 0.8, 0.2);
  lobe.lookTo(tl, cue('idea:came') - 0.1, 0.6, 1, 0.25);
  lobe.squint(tl, cue('idea:came'), 0.5);
  fx.pulse(tl, mEmpty, cue('idea:from') - 0.05, { scale: 1.08 });
  ctx.sfx('thud', cue('idea:from') - 0.05, { gain: 0.5 });

  // ---------------------------------------------------------- 10 gap: familiar, with nothing behind it
  const tGap = cue('gap') - 0.1;
  for (const n of [k3, mCard, mEmpty, mL1, mL2, a1, a2]) fx.out(tl, n, tGap);
  tl.to(lobe, { x: 540, y: 1075, scale: 1.1, duration: 0.5, ease: ctx.EASE.move }, tGap);
  const fam = headline(T2, '*FAMILIAR*', { y: 470, size: 150 });
  gsap.set(fam, { autoAlpha: 0 });
  fx.in(tl, fam, cue('gap:feeling') - 0.15, { from: 0.6, y: 0 });
  ctx.sfx('shimmer', cue('gap:feeling') - 0.15, { gain: 0.45 });
  const gEmpty = emptyCard(L, { x: 540, y: 750, w: 520, h: 250 });
  gsap.set(gEmpty, { autoAlpha: 0 });
  const gLab = label(T2, 'NOTHING BEHIND IT', { x: 540, y: 920, size: 50, color: C.coral, cls: 't-display' });
  gsap.set(gLab, { autoAlpha: 0 });
  fx.in(tl, gEmpty, cue('gap:with') - 0.15);
  fx.in(tl, gLab, cue('gap:nothing') - 0.1);
  ctx.sfx('drop', cue('gap:nothing') - 0.1, { gain: 0.5 });
  lobe.lookTo(tl, tGap + 0.2, 0, -1, 0.25);
  lobe.blink(tl, cue('gap:behind') + 0.2);

  // ---------------------------------------------------------- 11 loop: back into the café
  const tBack = cue('loop:exactly') - 0.15;
  for (const n of [fam, gEmpty, gLab]) fx.out(tl, n, tBack);
  fx.out(tl, lobe, tBack);
  ctx.sfx('whoosh', tBack, { gain: 0.55 });
  tl.set(you, { x: FX0, y: FY, rotation: 0 }, tBack);
  tl.to([cafe, you], { autoAlpha: 1, scale: 1, duration: 0.4, ease: 'power3.out' }, tBack + 0.1);
  tl.fromTo(h1, { autoAlpha: 0, scale: 0.92 }, { autoAlpha: 1, scale: 1, y: 250, duration: 0.35, ease: 'power3.out', immediateRender: false }, Math.min(cue('loop:happens') - 0.1, END - 0.45));
}
