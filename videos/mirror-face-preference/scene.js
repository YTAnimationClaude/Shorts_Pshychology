// Why you hate photos of yourself (Mita, Dermer & Knight 1977; Montoya et al. 2017). Format "why-you".
// The "face" is a faceless flat head (the channel draws no faces): its asymmetry is a side parting and one freckle.
// True orientation = scaleX 1 (what a camera shows); mirror = scaleX -1.
// Storyboard (stage x 70–1010, y 290–1200; captions ~1310):
//  1 hook        frame 0: "MIRROR YOU" + oval mirror with the mirrored head. On "photo": mirror slides left,
//                a photo (true head) pops in right, headline becomes "PHOTO YOU".
//  2 off         the photo wobbles; Lobe pops in below and squints at it.
//  3 why         "SO WHY?" (captions off); Lobe looks up.
//  4 flip        one big head (true), dashed axis + double arrow; on "flips" it flips to the mirror version.
//  5 side        arrow + label to the parting, ring + label on the freckle; on "other" it flips back, rings on the new spots.
//  6 daily       a week of small mirrors (M..S), each with the mirrored head; kicker "EVERY DAY".
//  7 camera      one photo (true) watched by three faceless figures; kicker "WHAT EVERYONE ELSE SEES".
//  8 study       two photos, TRUE and MIRRORED, chip Mita, Dermer & Knight · JPSP · 1977.
//  9 result      "YOU" figure under MIRRORED (highlight), "FRIENDS" figures under TRUE (highlight).
// 10 name        "ONE LEADING IDEA" / "MERE EXPOSURE" (captions off) + chip Montoya et al. 2017 (REVIEW); Lobe.
// 11 expo        graph: times seen -> liking, curve rises and levels off; a dot rides it.
// 12 line        "THE PHOTO ISN'T WRONG." then back to frame 0 (mirror + "MIRROR YOU") on "mirror".
import { background, headline, label, kicker, chip, fx, canvas, arrow, Lobe, place, figure, panel, C, svg, clamp } from '/engine/js/kit.js';

export const tail = 0.35;
export const thumbAt = 0;
export const thumb = { line: 'WHY PHOTOS\nLOOK *OFF*' };
export const captionPos = { y: 1310, yQuiet: 1290 };

const BLUE = '#5468FF';
let uid = 0;

// ---------------------------------------------------------------- the head (local coords, centre of face = 0,0)
function head({ flipped = false } = {}) {
  const g = svg('g', {});
  g.appendChild(svg('path', { d: 'M-175 340 C-175 238 -102 182 0 182 C102 182 175 238 175 340 Z', fill: C.mute }));   // shoulders
  g.appendChild(svg('rect', { x: -38, y: 96, width: 76, height: 104, rx: 20, fill: '#DCD6CA' }));                  // neck
  g.appendChild(svg('ellipse', { cx: -116, cy: 18, rx: 22, ry: 34, fill: C.paper }));                               // ears
  g.appendChild(svg('ellipse', { cx: 116, cy: 18, rx: 22, ry: 34, fill: C.paper }));
  g.appendChild(svg('ellipse', { cx: 0, cy: 0, rx: 118, ry: 142, fill: C.paper }));                                 // face
  // hair: a big sweep to the left of the parting, a small one to the right; the gap between them is the parting
  g.appendChild(svg('path', { fill: BLUE, d: 'M34 -152 C-50 -170 -138 -128 -132 -30 C-131 2 -122 34 -112 40 C-112 -20 -92 -58 -40 -76 C-8 -86 18 -90 34 -96 Z' }));
  g.appendChild(svg('path', { fill: BLUE, d: 'M54 -150 C104 -144 136 -100 130 -30 C126 -10 122 2 116 8 C112 -40 96 -78 54 -98 Z' }));
  g.appendChild(svg('path', { d: 'M44 -158 L44 -94', stroke: C.ink3, 'stroke-width': 9, 'stroke-linecap': 'round' }));
  const freckle = svg('circle', { cx: 58, cy: 46, r: 12, fill: C.sun });
  g.appendChild(freckle);
  const outer = svg('g', {}, [g]);
  gsap.set(g, { scaleX: flipped ? -1 : 1, svgOrigin: '0 0' });
  outer.flip = g; outer.freckle = freckle;
  return outer;
}

// an oval mirror holding a head; returns an <svg> centred on (x, y)
function mirror(parent, x, y, { s = 1, flipped = true } = {}) {
  const RX = 250, RY = 320, id = 'mclip' + (uid++);
  const m = svg('svg', { width: (2 * RX + 60) * s, height: (2 * RY + 60) * s, viewBox: `${-RX - 30} ${-RY - 30} ${2 * RX + 60} ${2 * RY + 60}` });
  m.style.overflow = 'visible';
  m.appendChild(svg('defs', {}, [svg('clipPath', { id }, [svg('ellipse', { cx: 0, cy: 0, rx: RX - 8, ry: RY - 8 })])]));
  m.appendChild(svg('ellipse', { cx: 0, cy: 0, rx: RX + 16, ry: RY + 16, fill: '#3A4680' }));
  m.appendChild(svg('ellipse', { cx: 0, cy: 0, rx: RX, ry: RY, fill: C.ink3 }));
  const h = head({ flipped });
  const inner = svg('g', { 'clip-path': `url(#${id})` }, [svg('g', { transform: 'translate(0 30) scale(0.9)' }, [h])]);
  inner.appendChild(svg('path', { d: `M${-RX * 0.62} ${-RY * 0.2} L${-RX * 0.05} ${-RY * 0.86}`, stroke: 'rgba(244,241,234,.16)', 'stroke-width': 34, 'stroke-linecap': 'round' }));
  inner.appendChild(svg('path', { d: `M${-RX * 0.5} ${RY * 0.12} L${RX * 0.08} ${-RY * 0.6}`, stroke: 'rgba(244,241,234,.09)', 'stroke-width': 16, 'stroke-linecap': 'round' }));
  m.appendChild(inner);
  parent.appendChild(m); place(m, x, y);
  m.head = h;
  return m;
}

// a photo print holding a head
function photo(parent, x, y, { s = 1, flipped = false } = {}) {
  const W2 = 220, H2 = 260, id = 'pclip' + (uid++);
  const p = svg('svg', { width: (2 * W2 + 80) * s, height: (2 * H2 + 140) * s, viewBox: `${-W2 - 40} ${-H2 - 40} ${2 * W2 + 80} ${2 * H2 + 140}` });
  p.style.overflow = 'visible';
  p.appendChild(svg('defs', {}, [svg('clipPath', { id }, [svg('rect', { x: -W2, y: -H2, width: 2 * W2, height: 2 * H2 })])]));
  const frame = svg('rect', { x: -W2 - 26, y: -H2 - 26, width: 2 * W2 + 52, height: 2 * H2 + 120, rx: 14, fill: C.paper });
  p.appendChild(frame);
  p.appendChild(svg('rect', { x: -W2, y: -H2, width: 2 * W2, height: 2 * H2, fill: C.ink3 }));
  const h = head({ flipped });
  p.appendChild(svg('g', { 'clip-path': `url(#${id})` }, [svg('g', { transform: 'translate(0 40) scale(0.86)' }, [h])]));
  const hl = svg('rect', { x: -W2 - 44, y: -H2 - 44, width: 2 * W2 + 88, height: 2 * H2 + 156, rx: 26, fill: 'none', stroke: C.sun, 'stroke-width': 14, opacity: 0 });
  p.appendChild(hl);
  parent.appendChild(p); place(p, x, y);
  p.head = h; p.hl = hl;
  return p;
}

function pulseRing(svgRoot, x, y, color = C.sun) {
  const c = svg('circle', { cx: x, cy: y, r: 20, fill: 'none', stroke: color, 'stroke-width': 7, opacity: 0 });
  svgRoot.appendChild(c); return c;
}
function ringPulse(tl, c, at, { r1 = 30, r2 = 100, dur = 0.55 } = {}) {
  tl.fromTo(c, { attr: { r: r1 }, opacity: 0.95 }, { attr: { r: r2 }, opacity: 0, duration: dur, ease: 'power2.out', immediateRender: false }, at);
}
function flipTo(tl, h, at, sx, dur = 0.5) {
  return tl.to(h.flip, { scaleX: sx, svgOrigin: '0 0', duration: dur, ease: 'power3.inOut' }, at);
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  const END = ctx.dur + tail;
  background(ctx, { glowA: C.violet, glowB: C.cyan });
  const L = ctx.layer('main', 10);
  const over = canvas(ctx.layer('overlay', 20));

  // ---------------------------------------------------------- 1 hook (frame 0)
  const MX = 540, MY = 760;
  const mir = mirror(L, MX, MY, { s: 1 });
  const h0 = headline(L, 'MIRROR *YOU*', { y: 262, size: 104 });
  const tPhoto = cue('hook:photo') - 0.15;
  tl.to(mir, { x: 290, y: 720, scale: 0.72, duration: 0.6, ease: ctx.EASE.move }, tPhoto - 0.25);
  const ph1 = photo(L, 790, 700, { s: 0.74 });
  fx.in(tl, ph1, tPhoto + 0.05, { from: 0.6 });
  const flashRing = pulseRing(over, 790, 700, C.paper);
  ringPulse(tl, flashRing, tPhoto + 0.1, { r1: 120, r2: 300, dur: 0.5 });
  ctx.sfx('pop', tPhoto + 0.05, { gain: 0.7 });
  const h0b = headline(L, 'PHOTO *YOU*', { y: 262, size: 104 });
  gsap.set(h0b, { autoAlpha: 0 });
  fx.out(tl, h0, tPhoto - 0.05);
  fx.words(tl, h0b, tPhoto + 0.1);
  const lm = label(L, 'MIRROR', { x: 290, y: 1010, size: 46, color: C.cyan, cls: 't-display' });
  const lp = label(L, 'PHOTO', { x: 790, y: 1010, size: 46, color: C.cyan, cls: 't-display' });
  fx.in(tl, lm, tPhoto - 0.05); fx.in(tl, lp, tPhoto + 0.15);

  // ---------------------------------------------------------- 2 off
  const tOff = cue('off');
  const lobe = Lobe(L, { x: 540, y: 1080, size: 200 });
  lobe.idle(ctx);
  fx.in(tl, lobe, tOff - 0.1, { from: 0.4 });
  ctx.sfx('pop', tOff - 0.1, { gain: 0.5, pitch: 3 });
  lobe.look(0.9, -0.6);
  lobe.squint(tl, cue('off:off') - 0.05, 0.6);
  tl.to(ph1, { rotation: -4, duration: 0.09, ease: 'power1.inOut', yoyo: true, repeat: 3 }, cue('off:off') - 0.05);
  ctx.sfx('brake', cue('off:off') - 0.05, { gain: 0.5 });
  const qm = label(L, '?', { x: 960, y: 420, size: 130, color: C.coral, cls: 't-display' });
  fx.in(tl, qm, cue('off:off'));

  // ---------------------------------------------------------- 3 why
  const tWhy = cue('why');
  for (const n of [mir, ph1, h0b, lm, lp, qm]) fx.out(tl, n, tWhy - 0.22);
  ctx.sfx('whoosh', tWhy - 0.2, { gain: 0.6 });
  const hWhy = headline(L, 'SO *WHY?*', { y: 680, size: 190 });
  gsap.set(hWhy, { autoAlpha: 0 });
  fx.words(tl, hWhy, tWhy, { stagger: 0.14 });
  lobe.lookTo(tl, tWhy + 0.1, 0, -1, 0.25);
  ctx.sfx('thud', cue('why:why') - 0.05, { gain: 0.6 });

  // ---------------------------------------------------------- 4 flip
  const tFlip = cue('flip');
  fx.out(tl, hWhy, tFlip - 0.2);
  tl.to(lobe, { x: 170, y: 1090, scale: 0.85, duration: 0.5, ease: ctx.EASE.move }, tFlip - 0.2);
  const BX = 560, BY = 700;
  const big = svg('svg', { width: 600, height: 760, viewBox: '-300 -330 600 760' });
  big.style.overflow = 'visible';
  const axis = svg('path', { d: 'M0 -300V380', stroke: C.line, 'stroke-width': 6, 'stroke-dasharray': '18 16' });
  big.appendChild(axis);
  const bh = head({ flipped: false });
  big.appendChild(bh);
  L.appendChild(big); place(big, BX, BY);
  const k1 = kicker(L, 'IN THE MIRROR', { y: 300 });
  const dbl = svg('g', { stroke: C.sun, 'stroke-width': 10, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', fill: 'none' }, [
    svg('path', { d: `M${BX - 170} 420H${BX + 170}` }),
    svg('path', { d: `M${BX - 140} 394L${BX - 172} 420L${BX - 140} 446` }),
    svg('path', { d: `M${BX + 140} 394L${BX + 172} 420L${BX + 140} 446` }),
  ]);
  over.appendChild(dbl);
  fx.in(tl, big, tFlip, { from: 0.85 });
  fx.in(tl, k1, tFlip + 0.05);
  ctx.sfx('pop', tFlip, { gain: 0.6 });
  fx.fadeIn(tl, dbl, cue('flip:flips') - 0.15, 0.2);
  flipTo(tl, bh, cue('flip:flips') - 0.05, -1, 0.55);
  ctx.sfx('swish', cue('flip:flips') - 0.05, { gain: 0.7 });
  tl.to(dbl, { scaleX: 1.12, svgOrigin: `${BX} 420`, duration: 0.18, yoyo: true, repeat: 1 }, cue('flip:left') - 0.05);
  lobe.lookTo(tl, tFlip + 0.2, 1, -0.4, 0.25);

  // ---------------------------------------------------------- 5 side
  const tPart = cue('side:parting') - 0.12;
  fx.fadeOut(tl, dbl, tPart - 0.1, 0.2);
  // mirrored features: parting at local x -44, freckle at local x -58
  const partX = BX - 44, partY = BY - 128, frX = BX - 58, frY = BY + 46;
  const pArrow = arrow(over, 250, 330, partX - 8, partY - 22, { color: C.coral, width: 9, bend: -0.25 });
  const pLbl = label(L, 'PARTING', { x: 200, y: 300, size: 48, color: C.coral, cls: 't-display' });
  fx.out(tl, k1, tPart - 0.1);
  fx.in(tl, pLbl, tPart); fx.fadeIn(tl, pArrow, tPart + 0.05, 0.2);
  ctx.sfx('pop', tPart, { gain: 0.5 });
  const tFr = cue('side:freckle') - 0.12;
  const frRing = pulseRing(over, frX, frY);
  const frLbl = label(L, 'FRECKLE', { x: 820, y: 1030, size: 48, color: C.sun, cls: 't-display' });
  const frArrow = arrow(over, 770, 990, frX + 26, frY + 20, { color: C.sun, width: 9, bend: -0.2 });
  fx.in(tl, frLbl, tFr); fx.fadeIn(tl, frArrow, tFr + 0.05, 0.2);
  ringPulse(tl, frRing, tFr + 0.05, { r1: 18, r2: 70 });
  ctx.sfx('ding', tFr + 0.05, { gain: 0.5 });
  lobe.lookTo(tl, tFr, 1, 0, 0.2);
  const tOther = cue('side:other') - 0.15;
  for (const n of [pLbl, frLbl]) fx.out(tl, n, tOther - 0.2);
  fx.fadeOut(tl, pArrow, tOther - 0.2, 0.2); fx.fadeOut(tl, frArrow, tOther - 0.2, 0.2);
  flipTo(tl, bh, tOther, 1, 0.5);
  ctx.sfx('swish', tOther, { gain: 0.6 });
  const r2a = pulseRing(over, BX + 44, partY), r2b = pulseRing(over, BX + 58, frY);
  ringPulse(tl, r2a, tOther + 0.5, { r1: 18, r2: 70 });
  ringPulse(tl, r2b, tOther + 0.62, { r1: 18, r2: 70 });

  // ---------------------------------------------------------- 6 daily: a week of mirrors
  const tDaily = cue('daily');
  fx.out(tl, big, tDaily - 0.22);
  ctx.sfx('whoosh', tDaily - 0.2, { gain: 0.6 });
  const k2 = kicker(L, 'EVERY DAY', { y: 340, color: C.sun });
  const days = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];
  const minis = [];
  const pos = [[210, 560], [430, 560], [650, 560], [870, 560], [320, 900], [540, 900], [760, 900]];
  pos.forEach(([x, y], i) => {
    const m = mirror(L, x, y, { s: 0.36 });
    const d = label(L, days[i], { x, y: y + 150, size: 32, color: C.mute, cls: 'kicker' });
    minis.push(m, d);
    const at = tDaily + 0.05 + i * 0.16;
    fx.in(tl, m, at, { from: 0.5 }); fx.in(tl, d, at + 0.05);
    ctx.sfx('pop', at, { gain: 0.35, pitch: i });
  });
  fx.in(tl, k2, cue('daily:every') - 0.1);
  lobe.lookTo(tl, tDaily + 0.3, 0.7, -0.8, 0.3);
  lobe.blink(tl, cue('daily:day') + 0.1);

  // ---------------------------------------------------------- 7 camera: what everyone else sees
  const tCam = cue('camera');
  for (const n of [...minis, k2]) fx.out(tl, n, tCam - 0.22);
  fx.out(tl, lobe, tCam - 0.22);
  ctx.sfx('whoosh', tCam - 0.2, { gain: 0.6 });
  const k3 = kicker(L, 'WHAT EVERYONE ELSE SEES', { y: 330 });
  const ph2 = photo(L, 540, 620, { s: 0.7 });
  fx.in(tl, ph2, tCam, { from: 0.6 });
  const flash2 = pulseRing(over, 540, 620, C.paper);
  ringPulse(tl, flash2, tCam + 0.05, { r1: 120, r2: 300, dur: 0.5 });
  ctx.sfx('pop', tCam, { gain: 0.6 });
  const tEv = cue('camera:everyone') - 0.15;
  fx.in(tl, k3, tEv - 0.1);
  const crowd = [[250, 1060], [540, 1100], [830, 1060]].map(([x, y], i) => {
    const f = figure(L, { x, y, size: 170 });
    fx.in(tl, f, tEv + i * 0.12, { from: 0.5 });
    ctx.sfx('pop', tEv + i * 0.12, { gain: 0.35, pitch: 2 + i });
    return f;
  });

  // ---------------------------------------------------------- 8 study: true vs mirrored
  const tStudy = cue('study');
  for (const n of [ph2, k3, ...crowd]) fx.out(tl, n, tStudy - 0.22);
  ctx.sfx('swish', tStudy - 0.2, { gain: 0.6 });
  const c1 = chip(L, 'Mita, Dermer &amp; Knight · JPSP · 1977', { y: 330 });
  fx.in(tl, c1, cue('study:1977') - 0.15);
  ctx.sfx('tick', cue('study:1977') - 0.15, { gain: 0.8 });
  const TX = 290, MX2 = 790, PY = 650;
  const pT = photo(L, TX, PY, { s: 0.68 });
  const pM = photo(L, MX2, PY, { s: 0.68, flipped: true });
  const lT = label(L, 'TRUE', { x: TX, y: 905, size: 52, color: C.paper, cls: 't-display' });
  const lM = label(L, 'MIRRORED', { x: MX2, y: 905, size: 52, color: C.paper, cls: 't-display' });
  fx.in(tl, pT, tStudy, { from: 0.6 });
  fx.in(tl, pM, tStudy + 0.15, { from: 0.6 });
  ctx.sfx('pop', tStudy, { gain: 0.5 });
  fx.in(tl, lT, cue('study:true') - 0.1);
  fx.in(tl, lM, cue('study:mirrored') - 0.1);
  ctx.sfx('pop', cue('study:mirrored') - 0.1, { gain: 0.4, pitch: 4 });

  // ---------------------------------------------------------- 9 result
  const tRes = cue('result:picked') - 0.1;
  const you = figure(L, { x: MX2, y: 1060, size: 150 });
  const youL = label(L, 'THEM', { x: MX2, y: 1180, size: 40, color: C.cyan, cls: 'kicker' });
  fx.in(tl, you, tRes - 0.15, { from: 0.5 }); fx.in(tl, youL, tRes - 0.1);
  tl.to(pM.hl, { opacity: 1, duration: 0.2 }, tRes + 0.1);
  tl.to(lM, { color: C.sun, duration: 0.2 }, tRes + 0.1);
  fx.pulse(tl, pM, tRes + 0.1, { scale: 1.06 });
  ctx.sfx('ding', tRes + 0.1, { gain: 0.6 });
  const tFr2 = cue('result:friends') - 0.15;
  const friends = [[TX - 70, 1060], [TX + 70, 1060]].map(([x, y]) => figure(L, { x, y, size: 140 }));
  const frL = label(L, 'FRIENDS', { x: TX, y: 1180, size: 40, color: C.cyan, cls: 'kicker' });
  friends.forEach((f, i) => fx.in(tl, f, tFr2 + i * 0.1, { from: 0.5 }));
  fx.in(tl, frL, tFr2 + 0.1);
  ctx.sfx('pop', tFr2, { gain: 0.4 });
  const tTrue = cue('result:true') - 0.1;
  tl.to(pT.hl, { opacity: 1, duration: 0.2 }, tTrue);
  tl.to(lT, { color: C.sun, duration: 0.2 }, tTrue);
  fx.pulse(tl, pT, tTrue, { scale: 1.06 });
  ctx.sfx('ding', tTrue, { gain: 0.6, pitch: 3 });

  // ---------------------------------------------------------- 10 name
  const tName = cue('name');
  for (const n of [c1, pT, pM, lT, lM, you, youL, ...friends, frL]) fx.out(tl, n, tName - 0.22);
  ctx.sfx('whoosh', tName - 0.2, { gain: 0.6 });
  const k4 = kicker(L, 'ONE LEADING IDEA', { y: 520 });
  const hName = headline(L, 'MERE\n*EXPOSURE*', { y: 690, size: 150 });
  gsap.set(hName, { autoAlpha: 0 });
  fx.in(tl, k4, tName);
  fx.words(tl, hName, cue('name:mere') - 0.1, { stagger: 0.16 });
  ctx.sfx('thud', cue('name:exposure') - 0.05, { gain: 0.8 });
  const c2 = chip(L, 'Montoya et al. · Psychological Bulletin · 2017', { y: 1172, tag: 'REVIEW' });
  fx.in(tl, c2, cue('name:effect') - 0.05);
  ctx.sfx('tick', cue('name:effect') - 0.05, { gain: 0.8 });
  const lobe2 = Lobe(ctx.layer('front', 30), { x: 540, y: 960, size: 200 });
  lobe2.idle(ctx, { phase: 1 });
  fx.in(tl, lobe2, tName + 0.05, { from: 0.4 });
  lobe2.look(0, -0.9);

  // ---------------------------------------------------------- 11 expo: the graph
  const tExpo = cue('expo');
  fx.out(tl, k4, tExpo - 0.2);
  tl.to(hName, { y: 360, scale: 0.6, duration: 0.55, ease: ctx.EASE.move }, tExpo - 0.2);
  tl.to(lobe2, { x: 900, y: 1060, scale: 0.7, duration: 0.55, ease: ctx.EASE.move }, tExpo - 0.2);
  lobe2.lookTo(tl, tExpo + 0.2, -0.9, -0.4, 0.25);
  const GX = 540, GY = 760, GW = 760, GH = 440;
  const pnl = panel(L, { x: GX, y: GY, w: GW + 80, h: GH + 120 });
  const g = svg('svg', { width: GW, height: GH, viewBox: `0 0 ${GW} ${GH}` });
  g.style.overflow = 'visible';
  g.appendChild(svg('path', { d: `M60 30V${GH - 60}H${GW - 30}`, stroke: C.mute, 'stroke-width': 6, fill: 'none', 'stroke-linecap': 'round' }));
  const curveD = `M80 ${GH - 90} C 240 ${GH - 110} 300 ${GH - 300} 460 ${GH - 340} S 660 ${GH - 360} 710 ${GH - 362}`;
  const curve = svg('path', { d: curveD, stroke: C.sun, 'stroke-width': 12, fill: 'none', 'stroke-linecap': 'round' });
  g.appendChild(curve);
  const rider = svg('circle', { cx: 80, cy: GH - 90, r: 18, fill: C.sun, opacity: 0 });
  g.appendChild(rider);
  L.appendChild(g); place(g, GX, GY - 10);
  const ax1 = label(L, 'TIMES SEEN →', { x: GX + 60, y: GY + GH / 2 - 10, size: 38, color: C.cyan, cls: 'kicker' });
  const ax2 = label(L, 'LIKING ↑', { x: GX - 150, y: GY - GH / 2 + 10, size: 38, color: C.cyan, cls: 'kicker' });
  const tG = tExpo + 0.05;
  fx.in(tl, pnl, tG, { from: 0.9 }); fx.in(tl, g, tG, { from: 0.9 });
  fx.in(tl, ax1, cue('expo:see') - 0.1); fx.in(tl, ax2, cue('expo:more') + 0.1);
  ctx.sfx('pop', tG, { gain: 0.5 });
  const tC0 = cue('expo:more') - 0.05, tC1 = cue('expo:like') + 0.2;
  fx.draw(tl, curve, tC0, tC1 - tC0);
  ctx.sfx('rise', tC0, { gain: 0.5 });
  curve.setAttribute('pathLength', 1);
  let LEN = 0;
  ctx.onFrame((t) => {
    if (!LEN) LEN = curve.getTotalLength();
    const p = clamp((t - tC0) / (tC1 - tC0));
    const pt = curve.getPointAtLength(LEN * p);
    rider.setAttribute('cx', pt.x.toFixed(1)); rider.setAttribute('cy', pt.y.toFixed(1));
    rider.setAttribute('opacity', t > tC0 && t < cue('line') ? 1 : 0);
  });
  lobe2.blink(tl, cue('expo:like') + 0.15);
  ctx.sfx('ding', cue('expo:like'), { gain: 0.5 });

  // ---------------------------------------------------------- 12 line + loop back to frame 0
  const tLine = cue('line');
  for (const n of [hName, c2, pnl, g, ax1, ax2]) fx.out(tl, n, tLine - 0.22);
  tl.to(lobe2, { x: 540, y: 1040, scale: 1, duration: 0.5, ease: ctx.EASE.move }, tLine - 0.2);
  lobe2.lookTo(tl, tLine, 0, -0.8, 0.25);
  ctx.sfx('swish', tLine - 0.2, { gain: 0.6 });
  const hL = headline(L, 'THE PHOTO\nISN\'T *WRONG.*', { y: 620, size: 130 });
  gsap.set(hL, { autoAlpha: 0 });
  fx.words(tl, hL, tLine, { stagger: 0.1 });
  ctx.sfx('thud', cue('line:wrong') - 0.05, { gain: 0.9 });
  const tBack = cue('line:mirror') - 0.25;
  fx.out(tl, hL, tBack - 0.15);
  fx.out(tl, lobe2, tBack - 0.15);
  // the opening mirror returns to centre, full size, then the opening headline
  tl.set(mir, { x: MX, y: MY, scale: 0.6 }, tBack - 0.05);
  tl.to(mir, { autoAlpha: 1, scale: 1, duration: 0.5, ease: 'power3.out' }, tBack);
  ctx.sfx('whoosh', tBack - 0.05, { gain: 0.6 });
  tl.set(h0, { y: 262, scale: 1 }, tBack);
  tl.to(h0, { autoAlpha: 1, duration: 0.3 }, Math.min(cue('line:never'), END - 0.5));
}
