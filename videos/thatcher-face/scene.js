// The Thatcher illusion. Format "try-it".
// Storyboard (stage x 70–1010, y 290–1200; captions ~1300):
//  1 hook        frame 0: "YOUR BRAIN IS HIDING A MONSTER IN THIS FACE"; a big window with a flat cartoon face shown
//                upside down. Its eyes and its mouth are flipped (Thatcherized), so upside down they look normal.
//  2 look/hold1  "LOOK CLOSELY" -> "ODD... BUT FINE?" (captions quiet); the face sits still, a slow push-in.
//  3 turn/hold2  "NOW TURN IT UPRIGHT": the face rotates 180 degrees; upright, the flipped eyes and mouth look monstrous.
//  4 reveal      "EYES AND MOUTH: UPSIDE DOWN" (captions off); sun rings draw around both eyes and the mouth.
//  5 back        the face turns back over; the monster almost disappears.
//  6 name        window shrinks up; kicker + "THE THATCHER ILLUSION" (captions off).
//  7 most        two small windows, both upside down: NORMAL and FLIPPED look alike; on "turns" both turn upright,
//                only FLIPPED becomes a monster.
//  8 whole       one normal upright face; a cyan frame draws around the whole face: "UPRIGHT: ONE PATTERN"; Lobe below.
//  9 fit         cyan lines join eyes and mouth (the face's layout).
// 10 inv         the face turns upside down; the lines turn coral, dashed, and fall away (it "breaks"). Lobe squints.
// 11 parts       sun boxes pop around each part, one by one.
// 12 each        while upside down, the eyes and the mouth flip; each box turns mint: each part still looks fine.
// 13 line        the face turns upright: the monster. "THE MONSTER WAS ALWAYS THERE." / "YOUR BRAIN NEEDS IT UPRIGHT".
// 14 loop        back to frame 0.
import { background, headline, kicker, fx, Lobe, place, C, svg, clamp } from '/engine/js/kit.js';

export const tail = 0.3;
export const thumbAt = 0;
export const thumb = { line: 'WHAT IS WRONG\nWITH THIS *FACE*?' };
export const captionPos = { y: 1300, yQuiet: 1292 };

// stimulus colours (inside the face windows only)
const SKIN = '#E9B48C', SHADE = '#C98E6A', HAIR = '#3B2620', LIPS = '#C8505A', MOUTH = '#5A1420';
const TEETH = '#FAF6EE', IRIS = '#4F7FD0', WHITE = '#FBF7F0', LASH = '#2A1A16', SHIRT = '#5468FF', NOSTRIL = '#8E5A44';
const EYES = [[-95, -40], [95, -40]];
const MOUTH_Y = 150;
let uid = 0;

const smooth = (x) => { const c = clamp(x); return c * c * (3 - 2 * c); };
// piecewise value from keyframes [[t0, t1, from, to], ...] (value before the first = first.from)
const keyed = (t, base, keys) => {
  let v = base;
  for (const [t0, t1, a, b] of keys) { if (t >= t1) v = b; else if (t > t0) { v = a + (b - a) * smooth((t - t0) / (t1 - t0)); break; } else break; }
  return v;
};

// ---------------------------------------------------------------- the face (local coords, centre 0,0)
function makeEye(id) {
  const clip = svg('clipPath', { id }, [svg('path', { d: 'M-62 4 C-40 -40 40 -40 62 4 C40 30 -40 30 -62 4 Z' })]);
  return svg('g', {}, [
    clip,
    svg('path', { d: 'M-48 -26 C-24 -56 24 -56 48 -26', fill: 'none', stroke: SHADE, 'stroke-width': 6, 'stroke-linecap': 'round' }),
    svg('path', { d: 'M-62 4 C-40 -40 40 -40 62 4 C40 30 -40 30 -62 4 Z', fill: WHITE }),
    svg('g', { 'clip-path': `url(#${id})` }, [
      svg('circle', { cx: 0, cy: -2, r: 25, fill: IRIS }),
      svg('circle', { cx: 0, cy: -2, r: 12.5, fill: '#0B0D16' }),
      svg('circle', { cx: 8, cy: -10, r: 5.5, fill: WHITE }),
    ]),
    svg('path', { d: 'M-50 20 C-25 32 25 32 50 20', fill: 'none', stroke: SHADE, 'stroke-width': 4, 'stroke-linecap': 'round', opacity: 0.7 }),
    svg('path', { d: 'M-68 8 C-42 -46 42 -46 68 8', fill: 'none', stroke: LASH, 'stroke-width': 11, 'stroke-linecap': 'round' }),
    svg('path', { d: 'M-62 -6 L-82 -20 M-52 -20 L-68 -38 M-38 -30 L-48 -50', fill: 'none', stroke: LASH, 'stroke-width': 7, 'stroke-linecap': 'round' }),
  ]);
}

function makeMouth() {
  return svg('g', { transform: 'translate(0 -21)' }, [
    svg('path', { d: 'M-92 -6 C-50 8 50 8 92 -6 C60 70 -60 70 -92 -6 Z', fill: MOUTH }),
    svg('ellipse', { cx: 0, cy: 42, rx: 44, ry: 13, fill: '#B8404C' }),
    svg('path', { d: 'M-80 -2 C-40 10 40 10 80 -2 L72 16 C40 26 -40 26 -72 16 Z', fill: TEETH }),
    svg('path', { d: 'M-98 -8 C-70 -32 -30 -38 -12 -27 C-5 -23 5 -23 12 -27 C30 -38 70 -32 98 -8 C50 2 -50 2 -98 -8 Z', fill: LIPS }),
    svg('path', { d: 'M-94 -6 C-62 90 62 90 94 -6 C60 70 -60 70 -94 -6 Z', fill: LIPS }),
    svg('path', { d: 'M-104 -18 C-110 -8 -108 4 -100 10', fill: 'none', stroke: SHADE, 'stroke-width': 5, 'stroke-linecap': 'round' }),
    svg('path', { d: 'M104 -18 C110 -8 108 4 100 10', fill: 'none', stroke: SHADE, 'stroke-width': 5, 'stroke-linecap': 'round' }),
  ]);
}

// thatcher: start with eyes and mouth flipped. Returns g plus setFlip(v): v = 1 normal .. -1 flipped.
function makeFace(thatcher) {
  const g = svg('g', {});
  g.appendChild(svg('path', { d: 'M-430 470 C-410 350 -260 300 -90 296 L90 296 C260 300 410 350 430 470 Z', fill: SHIRT }));
  g.appendChild(svg('rect', { x: -72, y: 200, width: 144, height: 120, fill: SHADE }));
  g.appendChild(svg('path', { d: 'M-90 296 L0 372 L90 296 Z', fill: SHADE }));
  g.appendChild(svg('ellipse', { cx: -212, cy: -6, rx: 36, ry: 60, fill: SHADE }));
  g.appendChild(svg('ellipse', { cx: 212, cy: -6, rx: 36, ry: 60, fill: SHADE }));
  g.appendChild(svg('ellipse', { cx: 0, cy: 0, rx: 215, ry: 275, fill: SKIN }));
  g.appendChild(svg('path', { d: 'M-222 -20 C-240 -200 -130 -318 10 -312 C150 -306 246 -200 222 -20 C214 -110 180 -170 120 -190 C60 -150 -40 -200 -110 -180 C-170 -160 -205 -100 -222 -20 Z', fill: HAIR }));
  g.appendChild(svg('ellipse', { cx: -135, cy: 72, rx: 42, ry: 22, fill: '#F08C7A', opacity: 0.35 }));
  g.appendChild(svg('ellipse', { cx: 135, cy: 72, rx: 42, ry: 22, fill: '#F08C7A', opacity: 0.35 }));
  // brows (never flipped)
  g.appendChild(svg('path', { d: 'M-160 -104 C-130 -140 -80 -146 -42 -118', fill: 'none', stroke: HAIR, 'stroke-width': 20, 'stroke-linecap': 'round' }));
  g.appendChild(svg('path', { d: 'M160 -104 C130 -140 80 -146 42 -118', fill: 'none', stroke: HAIR, 'stroke-width': 20, 'stroke-linecap': 'round' }));
  // nose (never flipped)
  g.appendChild(svg('path', { d: 'M-6 -30 C-12 10 -24 34 -30 50 C-22 64 -10 60 0 66 C10 60 22 64 30 50', fill: 'none', stroke: SHADE, 'stroke-width': 7, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
  g.appendChild(svg('ellipse', { cx: -15, cy: 52, rx: 9, ry: 5, fill: NOSTRIL }));
  g.appendChild(svg('ellipse', { cx: 15, cy: 52, rx: 9, ry: 5, fill: NOSTRIL }));
  // flippable parts
  const parts = [];
  EYES.forEach(([x, y]) => { const p = svg('g', {}); const e = makeEye('tfeye' + (uid++)); if (x > 0) e.setAttribute('transform', 'scale(-1 1)'); p.appendChild(e); g.appendChild(p); parts.push([p, x, y]); });
  const mp = svg('g', {}); mp.appendChild(makeMouth()); g.appendChild(mp); parts.push([mp, 0, MOUTH_Y]);
  let last = null;
  g.setFlip = (v) => {
    if (v === last) return; last = v;
    for (const [p, x, y] of parts) p.setAttribute('transform', `translate(${x} ${y}) scale(1.12 ${(1.12 * v).toFixed(4)})`);
  };
  g.setFlip(thatcher ? -1 : 1);
  return g;
}

// ---------------------------------------------------------------- a window that holds a face
function makeWindow(parent, { cx, cy, w, h, scale, thatcher, radius = 48 }) {
  const id = 'tfwin' + (uid++);
  const s = svg('svg', { width: 1080, height: 1920, viewBox: '0 0 1080 1920' });
  s.style.overflow = 'visible';
  const x0 = cx - w / 2, y0 = cy - h / 2;
  s.appendChild(svg('clipPath', { id }, [svg('rect', { x: x0, y: y0, width: w, height: h, rx: radius })]));
  s.appendChild(svg('rect', { x: x0 - 14, y: y0 - 14, width: w + 28, height: h + 28, rx: radius + 12, fill: 'rgba(84,104,255,.16)' }));
  s.appendChild(svg('rect', { x: x0, y: y0, width: w, height: h, rx: radius, fill: C.ink3 }));
  const clipped = svg('g', { 'clip-path': `url(#${id})` });
  clipped.appendChild(svg('circle', { cx, cy, r: Math.max(w, h) * 0.5, fill: 'rgba(139,123,255,.10)' }));
  const pose = svg('g', {});
  const face = makeFace(thatcher);
  pose.appendChild(face);
  clipped.appendChild(pose);
  s.appendChild(clipped);
  s.appendChild(svg('rect', { x: x0, y: y0, width: w, height: h, rx: radius, fill: 'none', stroke: C.line, 'stroke-width': 5 }));
  const wrap = document.createElement('div');
  wrap.style.width = '1080px'; wrap.style.height = '1920px';
  wrap.appendChild(s);
  parent.appendChild(wrap); place(wrap, 540, 960);
  gsap.set(wrap, { transformOrigin: `${cx}px ${cy}px` });
  let last = '';
  const setPose = (deg, k = 1) => {
    const tr = `translate(${cx} ${cy}) rotate(${deg.toFixed(3)}) scale(${(scale * k).toFixed(4)})`;
    if (tr !== last) { pose.setAttribute('transform', tr); last = tr; }
  };
  setPose(180);
  return { wrap, face, pose, setPose };
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx, { glowA: C.violet, glowB: C.coral });
  const L = ctx.layer('main', 10);
  const T = ctx.layer('text', 20);

  // ---------------------------------------------------------- the main window (frame 0)
  const MW = makeWindow(L, { cx: 540, cy: 760, w: 860, h: 840, scale: 0.98, thatcher: true });
  const stim = MW.wrap;
  // reveal rings, in face coords (they turn with the face)
  const revealG = svg('g', { fill: 'none', stroke: C.sun, 'stroke-width': 10, 'stroke-linecap': 'round' });
  const rE1 = svg('circle', { cx: EYES[0][0], cy: EYES[0][1], r: 88, opacity: 0 });
  const rE2 = svg('circle', { cx: EYES[1][0], cy: EYES[1][1], r: 88, opacity: 0 });
  const rM = svg('ellipse', { cx: 0, cy: MOUTH_Y + 8, rx: 132, ry: 92, opacity: 0 });
  for (const r of [rE1, rE2, rM]) revealG.appendChild(r);
  MW.pose.appendChild(revealG);

  const h0 = headline(T, 'YOUR BRAIN IS HIDING\nA _MONSTER_ IN THIS FACE', { y: 252, size: 70 });

  // ---------------------------------------------------------- look
  const tLk = cue('look') - 0.1;
  const h1 = headline(T, 'LOOK *CLOSELY*', { y: 262, size: 100 });
  const h1b = headline(T, 'A BIT ODD...\nBUT *FINE?*', { y: 252, size: 80 });
  gsap.set([h1, h1b], { autoAlpha: 0 });
  fx.out(tl, h0, tLk - 0.12);
  fx.words(tl, h1, tLk);
  ctx.sfx('pop', tLk, { gain: 0.35 });
  fx.out(tl, h1, cue('look:bit') - 0.2);
  fx.words(tl, h1b, cue('look:bit') - 0.1, { stagger: 0.09 });
  ctx.sfx('tick', cue('look:fine') - 0.1, { gain: 0.35 });

  // ---------------------------------------------------------- turn
  const tTu = cue('turn') - 0.1;
  const h2 = headline(T, 'NOW TURN IT *UPRIGHT*', { y: 262, size: 88 });
  gsap.set(h2, { autoAlpha: 0 });
  fx.out(tl, h1b, tTu - 0.12);
  fx.words(tl, h2, tTu);
  const tR0 = cue('turn:up') - 0.05, tR1 = tR0 + 1.35;
  ctx.sfx('rise', tR0 - 0.1, { gain: 0.45 });
  ctx.sfx('whoosh', tR0 + 0.25, { gain: 0.55 });
  ctx.sfx('thud', tR1 - 0.1, { gain: 0.9 });

  // ---------------------------------------------------------- reveal
  const tRv = cue('reveal');
  const h3 = headline(T, 'EYES AND MOUTH:\n*UPSIDE* *DOWN*', { y: 252, size: 80 });
  gsap.set(h3, { autoAlpha: 0 });
  fx.out(tl, h2, tRv - 0.2);
  fx.words(tl, h3, tRv - 0.08, { stagger: 0.08 });
  fx.draw(tl, rE1, cue('reveal:eyes') - 0.15, 0.35); tl.set(rE1, { opacity: 1 }, cue('reveal:eyes') - 0.15);
  fx.draw(tl, rE2, cue('reveal:eyes') - 0.05, 0.35); tl.set(rE2, { opacity: 1 }, cue('reveal:eyes') - 0.05);
  fx.draw(tl, rM, cue('reveal:mouth') - 0.15, 0.4); tl.set(rM, { opacity: 1 }, cue('reveal:mouth') - 0.15);
  ctx.sfx('ding', cue('reveal:eyes') - 0.1, { gain: 0.6 });
  ctx.sfx('pop', cue('reveal:mouth') - 0.1, { gain: 0.5 });
  ctx.sfx('thud', cue('reveal:upside') - 0.05, { gain: 0.7 });

  // ---------------------------------------------------------- back over
  const tBk = cue('back');
  fx.out(tl, h3, tBk - 0.15);
  tl.to([rE1, rE2, rM], { opacity: 0, duration: 0.2 }, tBk - 0.15);
  const tB0 = cue('back:back') - 0.1, tB1 = tB0 + 1.15;
  ctx.sfx('swish', tB0, { gain: 0.55 });
  ctx.sfx('shimmer', cue('back:disappears') - 0.1, { gain: 0.4 });

  // ---------------------------------------------------------- name
  const tN = cue('name');
  tl.to(stim, { scale: 0.5, y: 960 + (560 - 760), duration: 0.6, ease: ctx.EASE.move }, tN - 0.15);
  ctx.sfx('whoosh', tN - 0.15, { gain: 0.6 });
  const k1 = kicker(T, 'IT HAS A NAME', { y: 900 });
  const hN = headline(T, 'THE THATCHER\n*ILLUSION*', { y: 1050, size: 116 });
  gsap.set([k1, hN], { autoAlpha: 0 });
  fx.in(tl, k1, cue('name:called') - 0.1);
  fx.words(tl, hN, cue('name:thatcher') - 0.12, { stagger: 0.14 });
  ctx.sfx('thud', cue('name:illusion') - 0.05, { gain: 0.6 });

  // ---------------------------------------------------------- most: two faces, both upside down, then both upright
  const tMo = cue('most');
  for (const n of [k1, hN]) fx.out(tl, n, tMo - 0.2);
  tl.to(stim, { autoAlpha: 0, scale: 0.4, duration: 0.25, ease: 'power2.in' }, tMo - 0.2);
  const WA = makeWindow(L, { cx: 300, cy: 700, w: 430, h: 560, scale: 0.6, thatcher: false, radius: 40 });
  const WB = makeWindow(L, { cx: 780, cy: 700, w: 430, h: 560, scale: 0.6, thatcher: true, radius: 40 });
  gsap.set([WA.wrap, WB.wrap], { autoAlpha: 0 });
  fx.in(tl, WA.wrap, tMo - 0.05, { y: 0 });
  fx.in(tl, WB.wrap, tMo + 0.08, { y: 0 });
  ctx.sfx('pop', tMo - 0.05, { gain: 0.45 });
  ctx.sfx('pop', tMo + 0.08, { gain: 0.45, pitch: 1.12 });
  const kS = kicker(T, 'UPSIDE DOWN: SAME?', { y: 340 });
  gsap.set(kS, { autoAlpha: 0 });
  fx.in(tl, kS, tMo + 0.15);
  const tM0 = cue('most:turns') - 0.15, tM1 = tM0 + 0.75;
  ctx.sfx('swish', tM0, { gain: 0.55 });
  ctx.sfx('thud', tM1 - 0.05, { gain: 0.8 });
  const lA = headline(T, 'NORMAL', { x: 300, y: 1048, size: 60, color: C.mint, width: 420 });
  const lB = headline(T, 'FLIPPED', { x: 780, y: 1048, size: 60, color: C.coral, width: 420 });
  gsap.set([lA, lB], { autoAlpha: 0 });
  fx.in(tl, lA, tM0 + 0.5);
  fx.in(tl, lB, tM0 + 0.58);
  tl.to(kS, { autoAlpha: 0, duration: 0.2 }, tM0);

  // ---------------------------------------------------------- whole: one upright normal face
  const tWh = cue('whole');
  for (const n of [WA.wrap, WB.wrap, lA, lB]) fx.out(tl, n, tWh + 0.2);
  const XW = makeWindow(L, { cx: 540, cy: 690, w: 720, h: 680, scale: 0.78, thatcher: false });
  XW.setPose(0);
  gsap.set(XW.wrap, { autoAlpha: 0 });
  fx.in(tl, XW.wrap, tWh + 0.3, { y: 0 });
  ctx.sfx('whoosh', tWh + 0.25, { gain: 0.55 });
  const kU = kicker(T, 'UPRIGHT', { y: 318 });
  gsap.set(kU, { autoAlpha: 0 });
  fx.in(tl, kU, tWh + 0.4);
  // whole-face frame (face coords)
  const frame = svg('rect', { x: -262, y: -338, width: 524, height: 640, rx: 70, fill: 'none', stroke: C.cyan, 'stroke-width': 11 });
  XW.pose.appendChild(frame);
  gsap.set(frame, { opacity: 0 });
  tl.set(frame, { opacity: 1 }, cue('whole:whole') - 0.15);
  fx.draw(tl, frame, cue('whole:whole') - 0.15, 0.6);
  ctx.sfx('shimmer', cue('whole:whole') - 0.1, { gain: 0.45 });
  const lobe = Lobe(T, { x: 540, y: 1128, size: 140 });
  gsap.set(lobe, { autoAlpha: 0 });
  lobe.idle(ctx);
  lobe.look(0, -1);
  fx.in(tl, lobe, cue('whole:brain') - 0.1, { from: 0.4 });

  // ---------------------------------------------------------- fit: lines between the parts
  const net = svg('g', { stroke: C.cyan, 'stroke-width': 9, 'stroke-linecap': 'round', fill: 'none' });
  const nodes = [[EYES[0][0], EYES[0][1]], [EYES[1][0], EYES[1][1]], [0, MOUTH_Y]];
  const segs = [[0, 1], [1, 2], [2, 0]].map(([a, b]) => svg('line', { x1: nodes[a][0], y1: nodes[a][1], x2: nodes[b][0], y2: nodes[b][1] }));
  for (const s of segs) net.appendChild(s);
  const dots = nodes.map(([x, y]) => svg('circle', { cx: x, cy: y, r: 15, fill: C.cyan, stroke: 'none' }));
  for (const d of dots) net.appendChild(d);
  XW.pose.appendChild(net);
  gsap.set(dots, { opacity: 0 });
  gsap.set(segs, { opacity: 0 });
  tl.to(frame, { opacity: 0.35, duration: 0.25 }, cue('fit') - 0.1);
  tl.to(dots[0], { opacity: 1, duration: 0.12 }, cue('fit:eyes') - 0.1);
  tl.to(dots[1], { opacity: 1, duration: 0.12 }, cue('fit:eyes') + 0.05);
  tl.to(dots[2], { opacity: 1, duration: 0.12 }, cue('fit:mouth') - 0.1);
  ctx.sfx('pop', cue('fit:eyes') - 0.1, { gain: 0.45 });
  ctx.sfx('pop', cue('fit:mouth') - 0.1, { gain: 0.45, pitch: 1.15 });
  segs.forEach((s, i) => { tl.set(s, { opacity: 1 }, cue('fit:everything') - 0.1 + i * 0.12); fx.draw(tl, s, cue('fit:everything') - 0.1 + i * 0.12, 0.3); });
  ctx.sfx('ding', cue('fit:together') - 0.1, { gain: 0.5 });
  lobe.lookTo(tl, cue('fit:mouth') - 0.1, 0.2, -1, 0.25);

  // ---------------------------------------------------------- inv: upside down, the pattern breaks
  const tIn = cue('inv');
  const kD = kicker(T, 'UPSIDE DOWN', { y: 318, color: C.coral });
  gsap.set(kD, { autoAlpha: 0 });
  fx.out(tl, kU, tIn - 0.15);
  fx.in(tl, kD, tIn);
  tl.to(frame, { opacity: 0, duration: 0.25 }, tIn - 0.1);
  const tI0 = cue('inv:down') - 0.15, tI1 = tI0 + 0.95;
  ctx.sfx('swish', tI0, { gain: 0.55 });
  const tBr = cue('inv:breaks') - 0.1;
  tl.set(net, { attr: { stroke: C.coral, 'stroke-dasharray': '16 18' } }, tBr);
  tl.set(dots, { attr: { fill: C.coral } }, tBr);
  tl.to(segs, { opacity: 0, duration: 0.45, stagger: 0.08 }, tBr + 0.25);
  tl.to(dots, { opacity: 0, duration: 0.3 }, tBr + 0.45);
  ctx.sfx('crunch', tBr, { gain: 0.6, pitch: -0.3 });
  lobe.squint(tl, tBr, 0.7);

  // ---------------------------------------------------------- parts: one box per part
  const boxes = svg('g', { fill: 'none', stroke: C.sun, 'stroke-width': 9 });
  const bxs = [
    svg('rect', { x: EYES[0][0] - 82, y: EYES[0][1] - 56, width: 164, height: 104, rx: 26 }),
    svg('rect', { x: EYES[1][0] - 82, y: EYES[1][1] - 56, width: 164, height: 104, rx: 26 }),
    svg('rect', { x: -56, y: -44, width: 112, height: 124, rx: 26 }),
    svg('rect', { x: -122, y: MOUTH_Y - 52, width: 244, height: 124, rx: 30 }),
  ];
  for (const b of bxs) boxes.appendChild(b);
  XW.pose.appendChild(boxes);
  gsap.set(bxs, { opacity: 0 });
  const tPa = cue('parts:checks') - 0.1;
  const step = Math.max(0.16, (cue('parts:one#2') - tPa) / 3.2);
  bxs.forEach((b, i) => tl.fromTo(b, { opacity: 0 }, { opacity: 1, duration: 0.12, immediateRender: false }, tPa + i * step));
  bxs.forEach((_, i) => ctx.sfx('pop', tPa + i * step, { gain: 0.4, pitch: 1 + i * 0.1 }));
  lobe.lookTo(tl, tPa, -0.5, -1, 0.2);
  lobe.lookTo(tl, tPa + 2 * step, 0.5, -1, 0.2);

  // ---------------------------------------------------------- each: flip the parts while upside down; each looks fine
  const tF0 = cue('each:flipped') - 0.12, tF1 = tF0 + 0.45;
  ctx.sfx('swish', tF0, { gain: 0.4, pitch: 1.2 });
  const tOk = cue('each:fine') - 0.1;
  tl.set(boxes, { attr: { stroke: C.mint } }, tOk);
  bxs.forEach((b, i) => tl.to(b, { attr: { 'stroke-width': 15 }, duration: 0.12, yoyo: true, repeat: 1 }, tOk + i * 0.05));
  ctx.sfx('ding', tOk, { gain: 0.5 });
  lobe.lookTo(tl, tOk, 0, -1, 0.2);
  lobe.blink(tl, tOk + 0.2);

  // ---------------------------------------------------------- line: upright again, the monster
  const tLn = cue('line');
  fx.out(tl, kD, tLn - 0.2);
  tl.to(bxs, { opacity: 0, duration: 0.2 }, tLn - 0.2);
  const tU0 = tLn - 0.05, tU1 = tU0 + 1.0;
  ctx.sfx('whoosh', tU0, { gain: 0.55 });
  ctx.sfx('thud', cue('line:monster') - 0.05, { gain: 0.9 });
  lobe.surprise(tl, cue('line:monster') - 0.05, 0.5);
  fx.out(tl, lobe, cue('line:your') - 0.2);
  const hL1 = headline(T, 'THE _MONSTER_ WAS\nALWAYS THERE.', { y: 252, size: 78 });
  const hL2 = headline(T, 'YOUR BRAIN NEEDS IT\n*UPRIGHT* TO SEE IT.', { y: 1135, size: 72 });
  gsap.set([hL1, hL2], { autoAlpha: 0 });
  fx.words(tl, hL1, tLn, { stagger: 0.08 });
  fx.words(tl, hL2, cue('line:your') - 0.08, { stagger: 0.08 });
  ctx.sfx('thud', cue('line:upright') - 0.05, { gain: 0.6 });

  // ---------------------------------------------------------- loop back to frame 0
  const tLoop = cue('loop');
  for (const n of [hL1, hL2, XW.wrap]) fx.out(tl, n, tLoop - 0.1);
  tl.set(stim, { y: 960, scale: 0.6 }, tLoop - 0.05);
  tl.to(stim, { autoAlpha: 1, scale: 1, duration: 0.5, ease: 'power3.out' }, tLoop);
  tl.fromTo(h0, { autoAlpha: 0, scale: 0.9 }, { autoAlpha: 1, scale: 1, y: 252, duration: 0.35, immediateRender: false }, tLoop + 0.2);
  ctx.sfx('whoosh', tLoop - 0.05, { gain: 0.6 });

  // ---------------------------------------------------------- per frame: rotations, push-in, flips
  const tZ0 = cue('look'), tZ1 = tR0;
  ctx.onFrame((t) => {
    const push = t < tR0 ? 1 + 0.035 * smooth((t - tZ0) / (tZ1 - tZ0)) : keyed(t, 1.035, [[tR0, tR0 + 0.6, 1.035, 1]]);
    MW.setPose(keyed(t, 180, [[tR0, tR1, 180, 360], [tB0, tB1, 360, 540]]), push);
    const m = keyed(t, 180, [[tM0, tM1, 180, 360]]);
    WA.setPose(m); WB.setPose(m);
    XW.setPose(keyed(t, 0, [[tI0, tI1, 0, 180], [tU0, tU1, 180, 360]]));
    XW.face.setFlip(keyed(t, 1, [[tF0, tF1, 1, -1]]));
  });
}
