// The moon illusion (Kaufman & Rock 1962; Rock & Kaufman 1962; Kaufman & Kaufman 2000). Format "why-you".
// Storyboard (stage x 70–1010, y 290–1200; captions ~1310):
//  1 hook    frame 0: "YOUR BRAIN *FAKES* THE GIANT MOON ON THE HORIZON." (captions off). A night landscape: hills,
//            tiny houses and trees on the horizon, a road running to it, a big pale moon rising behind them;
//            Lobe on the hill bottom right, looking at the moon.
//  2 test    headline goes; a second moon (same radius) pops high in the empty sky. Lobe looks up at it.
//  3 guess   rings round the low moon; Lobe looks at it.
//  4 same    a dashed sun ring + caliper traces the high moon, then slides down onto the low moon: a perfect fit.
//  5 real    landscape out; an eye diagram: one eye, a high moon and a low moon at the same distance, two
//            equal wedges, "0.5°" on each; kicker "IN YOUR EYE".
//  6 smaller the low moon slides a little farther and its wedge narrows a hair; label "A BIT FARTHER".
//  7 name    diagram out, landscape back; headline "IT'S CALLED THE *MOON ILLUSION*" (captions off).
//  8 why     headline "SO WHY DOES THIS *HAPPEN?*" (captions off); landscape dims; Lobe to the middle.
//  9 bowl    kicker "ONE LEADING IDEA"; side view: a person on the ground under a dome; the cyan dome squashes
//            into a flattened bowl: "THE SKY YOUR BRAIN SEES".
// 10 far     a short arrow up "CLOSE", a long arrow to the horizon "FAR".
// 11 inflate two small moons, same size: one overhead, one on the horizon; a dashed ghost grows round the low one.
// 12 so      the low moon inflates to the ghost's size; Lobe surprised.
// 13 hide    diagram out, landscape back with the moon drawn giant; kicker "IN ONE EXPERIMENT"; a dark screen
//            with a round hole hides the ground.
// 14 shrink  the moon shrinks back inside the hole.
// 15 line    screen out; headline "THE GIANT MOON WAS *NEVER* IN THE SKY" (captions off); Lobe looks at the moon.
// 16 loop    back to the frame-0 landscape; the hook headline returns.
import { background, headline, label, kicker, fx, canvas, arrow, Lobe, place, rings, figure, C, svg } from '/engine/js/kit.js';

export const tail = 0.35;
export const thumbAt = 0;
export const thumb = { line: 'THIS MOON\nIS *FAKE*' };
export const captionPos = { y: 1310, yQuiet: 1290 };

const MOON = '#F3E3B3', CRATER = '#E0CB90', GROUND = '#10173A', GROUND2 = '#151E48', SIL = '#060A1C', ROAD = '#1B2456';
const LM = { x: 700, y: 912, r: 125 };          // the low moon (landscape)
const HM = { x: 290, y: 590, r: 125 };          // the high moon (test)
const LB = { x: 900, y: 1105, size: 170 };
const HORIZON = (x) => 1000 + 14 * Math.sin(x / 140) - (x < 300 ? (300 - x) * 0.12 : 0) - (x > 860 ? (x - 860) * 0.18 : 0);

function box(parent, w, h, x, y) {      // an SVG centred on (x, y) with its origin in the middle
  const s = svg('svg', { width: w, height: h, viewBox: `${-w / 2} ${-h / 2} ${w} ${h}` });
  s.style.overflow = 'visible';
  parent.appendChild(s); place(s, x, y);
  return s;
}
function moonArt(g, r) {
  for (let i = 4; i >= 1; i--) g.appendChild(svg('circle', { cx: 0, cy: 0, r: r * (1 + 0.16 * i), fill: MOON, opacity: 0.035 }));
  g.appendChild(svg('circle', { cx: 0, cy: 0, r, fill: MOON }));
  for (const [cx, cy, cr, o] of [[-0.32, -0.28, 0.2, 0.8], [0.28, -0.05, 0.14, 0.7], [-0.08, 0.36, 0.17, 0.75], [0.38, 0.42, 0.09, 0.6], [-0.5, 0.12, 0.08, 0.6], [0.1, -0.52, 0.07, 0.55]]) {
    g.appendChild(svg('circle', { cx: cx * r, cy: cy * r, r: cr * r, fill: CRATER, opacity: o }));
  }
}
function moon(parent, x, y, r) { const b = box(parent, 2 * r, 2 * r, x, y); moonArt(b, r); return b; }
const pill = (L, txt, color, x, y, size = 50) => {
  const n = label(L, txt, { x, y, size, color, cls: 't-display' });
  n.style.padding = '8px 30px'; n.style.borderRadius = '60px'; n.style.border = `5px solid ${color}`;
  gsap.set(n, { autoAlpha: 0 }); return n;
};

export default function build(ctx) {
  const { tl, cue } = ctx;
  const END = ctx.dur + tail;
  background(ctx, { glowA: C.violet, glowB: C.cyan });
  const sky = canvas(ctx.layer('sky', 5));
  const moonsL = ctx.layer('moons', 6);
  const land = canvas(ctx.layer('land', 7));
  const maskC = canvas(ctx.layer('mask', 8));
  const diag = canvas(ctx.layer('diag', 9));
  const L = ctx.layer('main', 10);
  const mid = ctx.layer('mid', 11);
  const T = ctx.layer('top', 14);
  const over = canvas(ctx.layer('overlay', 20));

  // ---------------------------------------------------------- phase 1: the landscape (frame 0)
  const R0 = ctx.rng(11);
  const stars = svg('g', {}); sky.appendChild(stars);
  for (let i = 0; i < 46; i++) {
    const x = 80 + R0() * 920, y = 300 + R0() * 620, r = 1.6 + R0() * 2.4;
    if (Math.hypot(x - LM.x, y - LM.y) < 170 || Math.hypot(x - HM.x, y - HM.y) < 160) continue;
    stars.appendChild(svg('circle', { cx: x.toFixed(1), cy: y.toFixed(1), r: r.toFixed(2), fill: C.paper, opacity: (0.25 + R0() * 0.45).toFixed(2) }));
  }
  const lowMoon = moon(moonsL, LM.x, LM.y, LM.r);

  const scene = svg('g', {}); land.appendChild(scene);
  let d = 'M-20 1920 L-20 ' + HORIZON(0).toFixed(1);
  for (let x = 0; x <= 1100; x += 20) d += ` L${x} ${HORIZON(x).toFixed(1)}`;
  d += ' L1100 1920 Z';
  scene.appendChild(svg('path', { d, fill: GROUND }));
  scene.appendChild(svg('path', { d: 'M-20 1920 L-20 1090 Q260 1040 560 1100 Q820 1150 1100 1070 L1100 1920 Z', fill: GROUND2 }));
  // the road runs to the horizon right under the moon
  const VP = { x: 655, y: HORIZON(655) + 2 };
  scene.appendChild(svg('path', { d: `M${VP.x - 6} ${VP.y} L${VP.x + 6} ${VP.y} L760 1920 L330 1920 Z`, fill: ROAD }));
  scene.appendChild(svg('path', { d: `M${VP.x} ${VP.y + 6} L545 1920`, stroke: C.paper, 'stroke-width': 5, 'stroke-dasharray': '18 22', opacity: 0.35, fill: 'none' }));
  // tiny houses and trees on the horizon, in front of the moon's lower edge
  const sil = svg('g', { fill: SIL }); scene.appendChild(sil);
  const house = (x, w, h) => { const y = HORIZON(x) + 4; sil.appendChild(svg('path', { d: `M${x - w / 2} ${y} L${x - w / 2} ${y - h} L${x} ${y - h - w * 0.45} L${x + w / 2} ${y - h} L${x + w / 2} ${y} Z` })); };
  const tree = (x, h) => { const y = HORIZON(x) + 4; sil.appendChild(svg('path', { d: `M${x - h * 0.28} ${y} L${x} ${y - h} L${x + h * 0.28} ${y} Z` })); };
  for (const [x, h] of [[560, 26], [575, 34], [592, 22], [690, 30], [742, 24], [756, 36], [770, 26], [835, 30], [850, 22], [470, 24], [905, 28]]) tree(x, h);
  for (const [x, w, h] of [[618, 26, 16], [652, 22, 14], [716, 30, 18], [800, 24, 15], [512, 22, 14]]) house(x, w, h);
  // telephone poles along the road, shrinking toward the horizon (depth)
  for (const k of [0.07, 0.17, 0.32, 0.52, 0.8]) {
    const y = VP.y + (1250 - VP.y) * k, x = VP.x - (VP.x - 250) * k - 40 * k, h = 14 + 240 * k, w = 2 + 9 * k;
    sil.appendChild(svg('rect', { x: (x - w / 2).toFixed(1), y: (y - h).toFixed(1), width: w.toFixed(1), height: h.toFixed(1) }));
    sil.appendChild(svg('rect', { x: (x - h * 0.16).toFixed(1), y: (y - h).toFixed(1), width: (h * 0.32).toFixed(1), height: Math.max(2, w * 0.7).toFixed(1) }));
  }
  // a lit window or two
  for (const x of [618, 716]) sil.appendChild(svg('rect', { x: x - 3, y: HORIZON(x) - 8, width: 6, height: 6, fill: C.sun, opacity: 0.8 }));

  const lobe = Lobe(L, { x: LB.x, y: LB.y, size: LB.size, shadow: false });
  lobe.idle(ctx, { amp: 4, speed: 1.2 });
  lobe.look(-0.9, -0.6);

  const h1 = headline(T, 'YOUR BRAIN *FAKES* THE GIANT\nMOON ON THE HORIZON', { y: 370, size: 78 });

  // ---------------------------------------------------------- phase 2: which moon is bigger?
  const tT = cue('test');
  fx.out(tl, h1, tT - 0.15);
  ctx.sfx('swish', tT - 0.12, { gain: 0.45 });
  const highMoon = moon(moonsL, HM.x, HM.y, HM.r);
  fx.in(tl, highMoon, cue('test:moon') - 0.12, { dur: 0.45, from: 0.6, y: 0 });
  ctx.sfx('pop', cue('test:moon') - 0.12, { gain: 0.55 });
  lobe.lookTo(tl, cue('test:moon'), -1, -1, 0.3);
  lobe.lookTo(tl, cue('test:bigger') - 0.05, -0.9, -0.5, 0.25);

  // ---------------------------------------------------------- phase 3: the low one, right?
  const tG = cue('guess:low') - 0.1;
  const gr = rings(over, [[LM.x, LM.y]], { color: C.sun, width: 7 });
  fx.rings(tl, gr, tG, { r1: LM.r + 8, r2: LM.r + 80, dur: 0.6 });
  ctx.sfx('tick', tG, { gain: 0.5 });
  fx.pulse(tl, lowMoon, tG, { scale: 1.05, dur: 0.4 });
  lobe.lookTo(tl, tG, -0.9, -0.55, 0.25);

  // ---------------------------------------------------------- phase 4: they're the exact same size
  const tS = cue('same');
  const cal = box(T, 2 * HM.r + 80, 2 * HM.r + 80, HM.x, HM.y);
  const calRing = svg('circle', { cx: 0, cy: 0, r: HM.r, fill: 'none', stroke: C.sun, 'stroke-width': 7, 'stroke-dasharray': '22 14' });
  cal.appendChild(calRing);
  const calBar = svg('g', { stroke: C.cyan, 'stroke-width': 7, 'stroke-linecap': 'round' });
  calBar.appendChild(svg('line', { x1: -HM.r, y1: 0, x2: HM.r, y2: 0 }));
  calBar.appendChild(svg('line', { x1: -HM.r, y1: -28, x2: -HM.r, y2: 28 }));
  calBar.appendChild(svg('line', { x1: HM.r, y1: -28, x2: HM.r, y2: 28 }));
  cal.appendChild(calBar);
  gsap.set(cal, { autoAlpha: 0 });
  tl.to(cal, { autoAlpha: 1, duration: 0.12 }, tS - 0.15);
  fx.draw(tl, calRing, tS - 0.15, 0.45);
  ctx.sfx('shimmer', tS - 0.12, { gain: 0.35 });
  const tMove = cue('same:exact') - 0.2;
  tl.to(cal, { x: LM.x, y: LM.y, duration: 0.6, ease: ctx.EASE.move }, tMove);
  ctx.sfx('whoosh', tMove, { gain: 0.45 });
  const tFit = cue('same:size') - 0.05;
  const fr = rings(over, [[LM.x, LM.y]], { color: C.cyan, width: 6 });
  fx.rings(tl, fr, tFit, { r1: LM.r + 4, r2: LM.r + 70, dur: 0.55 });
  ctx.sfx('ding', tFit, { gain: 0.55 });
  fx.pulse(tl, cal, tFit, { scale: 1.06 });
  lobe.surprise(tl, tFit, 0.6);

  // ---------------------------------------------------------- phase 5: in your eye, it never grows
  const tR = cue('real');
  fx.out(tl, cal, tR - 0.18);
  tl.to([scene, stars], { opacity: 0, duration: 0.3 }, tR - 0.18);
  tl.to([lowMoon, highMoon], { autoAlpha: 0, duration: 0.25 }, tR - 0.18);
  tl.to(lobe, { x: 905, y: 1150, scale: 0.55, duration: 0.5, ease: ctx.EASE.move }, tR - 0.18);
  ctx.sfx('whoosh', tR - 0.15, { gain: 0.55 });
  const EYE = { x: 215, y: 860 }, RD = 600, mr = 46;
  const eyeG = svg('g', {}); diag.appendChild(eyeG);
  const wedgeHi = svg('path', { fill: C.sun, opacity: 0.16 }), wedgeLo = svg('path', { fill: C.sun, opacity: 0.16 });
  const edgeHi = svg('path', { fill: 'none', stroke: C.sun, 'stroke-width': 4, opacity: 0.7 }), edgeLo = svg('path', { fill: 'none', stroke: C.sun, 'stroke-width': 4, opacity: 0.7 });
  eyeG.appendChild(wedgeHi); eyeG.appendChild(wedgeLo); eyeG.appendChild(edgeHi); eyeG.appendChild(edgeLo);
  // the eye
  eyeG.appendChild(svg('path', { d: `M${EYE.x - 78} ${EYE.y} Q${EYE.x} ${EYE.y - 62} ${EYE.x + 78} ${EYE.y} Q${EYE.x} ${EYE.y + 62} ${EYE.x - 78} ${EYE.y} Z`, fill: C.paper }));
  eyeG.appendChild(svg('circle', { cx: EYE.x + 22, cy: EYE.y, r: 30, fill: C.cyan }));
  eyeG.appendChild(svg('circle', { cx: EYE.x + 26, cy: EYE.y, r: 14, fill: C.ink }));
  const aHi = -38 * Math.PI / 180;
  const eyeMoonHi = moon(mid, EYE.x + RD * Math.cos(aHi), EYE.y + RD * Math.sin(aHi), mr);
  const eyeMoonLo = moon(mid, EYE.x + RD, EYE.y, mr);
  const lo = { d: RD, s: 1 };
  const wedge = (a, dist, r) => {
    const ca = Math.cos(a), sa = Math.sin(a);
    const px = -sa * r, py = ca * r;
    const mx = EYE.x + dist * ca, my = EYE.y + dist * sa;
    const ex = EYE.x + 40 * ca, ey = EYE.y + 40 * sa;
    const p1 = [mx + px, my + py], p2 = [mx - px, my - py];
    return { fill: `M${ex.toFixed(1)} ${ey.toFixed(1)} L${p1[0].toFixed(1)} ${p1[1].toFixed(1)} L${p2[0].toFixed(1)} ${p2[1].toFixed(1)} Z`,
      edge: `M${p1[0].toFixed(1)} ${p1[1].toFixed(1)} L${ex.toFixed(1)} ${ey.toFixed(1)} L${p2[0].toFixed(1)} ${p2[1].toFixed(1)}` };
  };
  const wh = wedge(aHi, RD, mr); wedgeHi.setAttribute('d', wh.fill); edgeHi.setAttribute('d', wh.edge);
  ctx.onFrame(() => { const w = wedge(0, lo.d, mr * lo.s); wedgeLo.setAttribute('d', w.fill); edgeLo.setAttribute('d', w.edge); });
  const degHi = label(T, '0.5°', { x: EYE.x + 330 * Math.cos(aHi) - 40, y: EYE.y + 330 * Math.sin(aHi) - 40, size: 44, color: C.sun, cls: 't-display' });
  const degLo = label(T, '0.5°', { x: EYE.x + 330, y: EYE.y - 62, size: 44, color: C.sun, cls: 't-display' });
  const kEye = kicker(T, 'IN YOUR EYE', { y: 380 });
  gsap.set([eyeG, eyeMoonHi, eyeMoonLo, degHi, degLo], { autoAlpha: 0 });
  tl.to(eyeG, { autoAlpha: 1, duration: 0.3 }, tR + 0.05);
  fx.in(tl, eyeMoonHi, cue('real:moon') - 0.1);
  fx.in(tl, eyeMoonLo, cue('real:moon') + 0.02);
  ctx.sfx('pop', cue('real:moon') - 0.1, { gain: 0.5 });
  const tEye = cue('real:eye') - 0.15;
  fx.in(tl, kEye, tEye);
  ctx.sfx('tick', tEye, { gain: 0.45 });
  fx.in(tl, degHi, cue('real:never') - 0.15);
  fx.in(tl, degLo, cue('real:never') - 0.05);
  ctx.sfx('ding', cue('real:never') - 0.1, { gain: 0.5 });
  lobe.lookTo(tl, tR + 0.3, -1, -0.5, 0.3);

  // ---------------------------------------------------------- phase 6: if anything, slightly smaller
  const tSm = cue('smaller:slightly') - 0.15;
  tl.to(lo, { d: RD + 70, s: 0.93, duration: 0.6, ease: 'power3.inOut' }, tSm);
  tl.to(eyeMoonLo, { x: '+=70', scale: 0.93, duration: 0.6, ease: 'power3.inOut' }, tSm);
  tl.to(degLo, { x: '+=40', duration: 0.6, ease: 'power3.inOut' }, tSm);
  ctx.sfx('swish', tSm, { gain: 0.4 });
  const lFar = label(T, 'A BIT FARTHER', { x: 790, y: EYE.y + 105, size: 40, color: C.cyan, cls: 't-display' });
  fx.in(tl, lFar, cue('smaller:smaller') - 0.1);
  ctx.sfx('pop', cue('smaller:smaller') - 0.1, { gain: 0.45 });
  lobe.squint(tl, cue('smaller:smaller'), 0.5, 0.35);

  // ---------------------------------------------------------- phase 7: it's called the moon illusion
  const tN = cue('name');
  for (const n of [eyeG, eyeMoonHi, eyeMoonLo, degHi, degLo, kEye, lFar]) fx.out(tl, n, tN - 0.2);
  ctx.sfx('whoosh', tN - 0.18, { gain: 0.55 });
  tl.to([scene, stars], { opacity: 1, duration: 0.35 }, tN - 0.1);
  tl.to(lowMoon, { autoAlpha: 1, duration: 0.35 }, tN - 0.1);
  tl.to(lobe, { x: LB.x, y: LB.y, scale: 1, duration: 0.5, ease: ctx.EASE.move }, tN - 0.15);
  lobe.lookTo(tl, tN + 0.2, -0.9, -0.6, 0.3);
  const h2 = headline(T, "IT'S CALLED THE\n*MOON* *ILLUSION*", { y: 400, size: 96 });
  gsap.set(h2, { autoAlpha: 0 });
  fx.words(tl, h2, tN - 0.02, { stagger: 0.09 });
  ctx.sfx('ding', cue('name:moon') - 0.1, { gain: 0.5 });

  // ---------------------------------------------------------- phase 8: so why does this happen?
  const tW = cue('why');
  fx.out(tl, h2, tW - 0.15);
  const h3 = headline(T, 'SO WHY DOES THIS\n*HAPPEN?*', { y: 400, size: 96 });
  gsap.set(h3, { autoAlpha: 0 });
  fx.words(tl, h3, tW - 0.06, { stagger: 0.09 });
  ctx.sfx('pop', tW - 0.05, { gain: 0.6 });
  tl.to([scene, stars], { opacity: 0.3, duration: 0.35 }, tW - 0.1);
  tl.to(lowMoon, { autoAlpha: 0.3, duration: 0.35 }, tW - 0.1);
  tl.to(lobe, { x: 540, y: 800, scale: 1.6, duration: 0.55, ease: ctx.EASE.move }, tW - 0.1);
  lobe.lookTo(tl, tW + 0.25, 0, -1, 0.3);

  // ---------------------------------------------------------- phase 9: the sky as a flattened bowl
  const tB = cue('bowl');
  fx.out(tl, h3, tB - 0.2);
  ctx.sfx('whoosh', tB - 0.18, { gain: 0.6 });
  tl.to([scene, stars], { opacity: 0, duration: 0.3 }, tB - 0.2);
  tl.to(lowMoon, { autoAlpha: 0, duration: 0.3 }, tB - 0.2);
  tl.to(lobe, { x: 925, y: 1160, scale: 0.5, duration: 0.55, ease: ctx.EASE.move }, tB - 0.2);
  const GY = 1050, BX = 540, BR = 360, FLAT = 220;
  const bowlG = svg('g', {}); diag.appendChild(bowlG);
  const arc = (ry) => `M${BX - BR} ${GY} A${BR} ${ry.toFixed(1)} 0 0 1 ${BX + BR} ${GY}`;
  const dome = svg('path', { d: arc(BR), fill: 'none', stroke: C.mute, 'stroke-width': 6, 'stroke-dasharray': '16 14', opacity: 0 });
  const bowl = svg('path', { d: arc(BR), fill: C.cyan, 'fill-opacity': 0.07, stroke: C.cyan, 'stroke-width': 10 });
  const bw = { ry: BR };
  ctx.onFrame(() => bowl.setAttribute('d', arc(bw.ry)));
  bowlG.appendChild(dome); bowlG.appendChild(bowl);
  bowlG.appendChild(svg('rect', { x: 110, y: GY, width: 860, height: 150, rx: 24, fill: GROUND }));
  bowlG.appendChild(svg('line', { x1: 110, y1: GY, x2: 970, y2: GY, stroke: C.line, 'stroke-width': 6, 'stroke-linecap': 'round' }));
  const person = figure(L, { x: BX, y: GY - 55, size: 110 });
  const kIdea = kicker(T, 'ONE LEADING IDEA', { y: 380 });
  const lSky = label(T, 'THE SKY YOUR BRAIN SEES', { x: BX, y: GY - FLAT - 62, size: 40, color: C.cyan, cls: 't-display' });
  gsap.set([bowlG, person, lSky], { autoAlpha: 0 });
  fx.in(tl, kIdea, tB);
  tl.to(bowlG, { autoAlpha: 1, duration: 0.3 }, tB + 0.05);
  fx.in(tl, person, tB + 0.1, { dur: 0.3 });
  ctx.sfx('pop', tB + 0.1, { gain: 0.45 });
  const tFl = cue('bowl:flattened') - 0.2;
  tl.to(dome, { opacity: 0.6, duration: 0.2 }, tFl);
  tl.to(bw, { ry: FLAT, duration: 0.6, ease: 'back.out(1.4)' }, tFl);
  ctx.sfx('drop', tFl, { gain: 0.5 });
  fx.in(tl, lSky, cue('bowl:bowl') - 0.1);
  lobe.lookTo(tl, tB + 0.3, -1, -0.6, 0.3);

  // ---------------------------------------------------------- phase 10: overhead close, the horizon far
  const tF = cue('far');
  const head = { x: BX, y: GY - 112 };
  const arrG = svg('g', {}); over.appendChild(arrG);
  const aUp = arrow(arrG, head.x, head.y - 4, head.x, GY - FLAT + 18, { color: C.sun, width: 9, bend: 0 });
  const aFar = arrow(arrG, BX - 60, GY - 42, BX - BR + 26, GY - 16, { color: C.sun, width: 9, bend: 0.08 });
  const lClose = label(T, 'CLOSE', { x: BX + 95, y: GY - FLAT + 70, size: 44, color: C.sun, cls: 't-display' });
  const lFar2 = label(T, 'FAR', { x: (BX - 60 + BX - BR + 26) / 2, y: GY - 92, size: 44, color: C.sun, cls: 't-display' });
  gsap.set([lClose, lFar2], { autoAlpha: 0 });
  const tClose = cue('far:close') - 0.25;
  gsap.set([aUp, aFar], { opacity: 0 });
  tl.to(aUp, { opacity: 1, duration: 0.15 }, tClose);
  fx.draw(tl, aUp.path, tClose, 0.35);
  fx.in(tl, lClose, tClose + 0.05);
  ctx.sfx('pop', tClose, { gain: 0.5 });
  const tFar = cue('far:far') - 0.3;
  tl.to(aFar, { opacity: 1, duration: 0.15 }, tFar);
  fx.draw(tl, aFar.path, tFar, 0.45);
  fx.in(tl, lFar2, tFar + 0.05);
  ctx.sfx('whoosh', tFar, { gain: 0.45 });
  lobe.lookTo(tl, tF + 0.1, -0.6, -1, 0.25);
  lobe.lookTo(tl, tFar, -1, -0.2, 0.25);

  // ---------------------------------------------------------- phase 11: same size in your eye, but farther away
  const tI = cue('inflate');
  for (const p of [arrG, lClose, lFar2]) tl.to(p, { autoAlpha: 0, duration: 0.2 }, tI - 0.15);
  const sm = 40;
  const mTop = moon(mid, BX, GY - FLAT - 4, sm);
  const HL = { x: BX - BR + 60, y: GY - sm - 2 };
  const mLow = moon(mid, HL.x, HL.y, sm);
  fx.in(tl, mTop, cue('inflate:Same') - 0.1);
  fx.in(tl, mLow, cue('inflate:Same') + 0.02);
  ctx.sfx('pop', cue('inflate:Same') - 0.1, { gain: 0.5 });
  tl.to(lSky, { autoAlpha: 0, duration: 0.2 }, tI - 0.15);
  const ir = rings(over, [[HL.x, HL.y]], { color: C.sun, width: 6 });
  fx.rings(tl, ir, cue('inflate:farther') - 0.1, { r1: sm + 6, r2: sm + 60, dur: 0.5 });
  ctx.sfx('tick', cue('inflate:farther') - 0.1, { gain: 0.45 });
  const ghost = svg('circle', { cx: HL.x, cy: HL.y, r: sm, fill: 'none', stroke: C.sun, 'stroke-width': 6, 'stroke-dasharray': '16 12', opacity: 0 });
  over.appendChild(ghost);
  const BIG = 2.6;
  const tHuge = cue('inflate:huge') - 0.2;
  tl.to(ghost, { opacity: 1, duration: 0.1 }, tHuge);
  tl.to(ghost, { attr: { r: sm * BIG }, duration: 0.5, ease: 'back.out(1.6)' }, tHuge);
  ctx.sfx('rise', tHuge - 0.1, { gain: 0.4 });

  // ---------------------------------------------------------- phase 12: so your brain inflates it
  const tSo = cue('so:inflates') - 0.15;
  tl.to(mLow, { scale: BIG, duration: 0.55, ease: 'back.out(1.5)' }, tSo);
  tl.to(ghost, { opacity: 0, duration: 0.3 }, tSo + 0.4);
  ctx.sfx('thud', tSo + 0.2, { gain: 0.55 });
  lobe.surprise(tl, tSo + 0.1, 0.6);

  // ---------------------------------------------------------- phase 13: the ground hidden
  const tH = cue('hide');
  for (const n of [bowlG, person, mTop, mLow, kIdea]) tl.to(n, { autoAlpha: 0, duration: 0.22 }, tH - 0.2);
  ctx.sfx('whoosh', tH - 0.18, { gain: 0.55 });
  tl.to([scene, stars], { opacity: 1, duration: 0.35 }, tH - 0.1);
  tl.set(lowMoon, { scale: 1.28 }, tH - 0.15);
  tl.to(lowMoon, { autoAlpha: 1, duration: 0.35 }, tH - 0.1);
  tl.to(lobe, { x: LB.x, y: LB.y, scale: 1, duration: 0.5, ease: ctx.EASE.move }, tH - 0.15);
  lobe.lookTo(tl, tH + 0.2, -0.9, -0.6, 0.3);
  const kExp = kicker(T, 'IN ONE EXPERIMENT', { y: 380 });
  fx.in(tl, kExp, tH);
  const HOLE = 190;
  const scr = svg('g', {}); maskC.appendChild(scr);
  scr.appendChild(svg('path', { d: `M0 0 H1080 V1920 H0 Z M${LM.x - HOLE} ${LM.y} a${HOLE} ${HOLE} 0 1 0 ${2 * HOLE} 0 a${HOLE} ${HOLE} 0 1 0 ${-2 * HOLE} 0 Z`, fill: '#070B1E', 'fill-rule': 'evenodd' }));
  scr.appendChild(svg('circle', { cx: LM.x, cy: LM.y, r: HOLE, fill: 'none', stroke: C.line, 'stroke-width': 10 }));
  gsap.set(scr, { opacity: 0, y: 160 });
  const tHid = cue('hide:ground') - 0.15;
  tl.to(scr, { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' }, tHid);
  ctx.sfx('wipe', tHid, { gain: 0.5 });
  tl.to(scene, { opacity: 0, duration: 0.3 }, tHid + 0.15);
  const lHid = label(T, 'GROUND HIDDEN', { x: 540, y: 1160, size: 44, color: C.cyan, cls: 't-display' });
  fx.in(tl, lHid, cue('hide:hidden') - 0.1);

  // ---------------------------------------------------------- phase 14: the giant moon shrank
  const tSh = cue('shrink:shrank') - 0.2;
  tl.to(lowMoon, { scale: 0.92, duration: 0.6, ease: 'power3.inOut' }, tSh);
  ctx.sfx('drop', tSh, { gain: 0.55 });
  const sr = rings(over, [[LM.x, LM.y]], { color: C.sun, width: 6 });
  fx.rings(tl, sr, tSh + 0.4, { r1: 150, r2: 100, dur: 0.45 });

  // ---------------------------------------------------------- phase 15: the giant moon was never in the sky
  const tLn = cue('line');
  for (const n of [kExp, lHid]) fx.out(tl, n, tLn - 0.18);
  tl.to(scr, { opacity: 0, duration: 0.3 }, tLn - 0.18);
  tl.to(scene, { opacity: 1, duration: 0.3 }, tLn - 0.18);
  tl.to(lowMoon, { scale: 1, duration: 0.4, ease: 'power2.out' }, tLn - 0.1);
  ctx.sfx('swish', tLn - 0.15, { gain: 0.45 });
  const h4 = headline(T, 'THE GIANT MOON WAS\n*NEVER* IN THE SKY', { y: 400, size: 86 });
  gsap.set(h4, { autoAlpha: 0 });
  fx.words(tl, h4, tLn - 0.05, { stagger: 0.07 });
  ctx.sfx('thud', cue('line:never') - 0.05, { gain: 0.55 });
  tl.to(lobe, { x: 330, y: 760, scale: 1.3, duration: 0.6, ease: ctx.EASE.move }, tLn - 0.1);
  lobe.lookTo(tl, tLn + 0.4, 1, 0.6, 0.3);
  lobe.blink(tl, cue('line.end') - 0.25);

  // ---------------------------------------------------------- phase 16: it's in your head -> loop
  const tL = cue('loop');
  fx.out(tl, h4, tL - 0.12);
  ctx.sfx('whoosh', tL - 0.08, { gain: 0.5 });
  tl.to(lobe, { x: LB.x, y: LB.y, scale: 1, duration: 0.55, ease: ctx.EASE.move }, tL - 0.05);
  lobe.lookTo(tl, tL + 0.3, -0.9, -0.6, 0.3);
  tl.set(h1, { scale: 0.92, y: 370 + 18 }, tL + 0.1);
  tl.to(h1, { autoAlpha: 1, scale: 1, y: 370, duration: 0.4, ease: 'power3.out' }, Math.min(tL + 0.4, END - 0.5));
}
