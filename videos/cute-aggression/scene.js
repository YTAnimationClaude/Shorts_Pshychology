// Cute aggression. Format "why-you".
// Storyboard (stage x 70–1010, y 290–1200; captions ~1310):
//  1 hook    frame 0: headline "YOUR BRAIN MEETS *CUTE* / WITH AN URGE TO _SQUEEZE_", a flat cartoon puppy centre-right,
//            Lobe small bottom-left gazing up at it.
//  2 puppy   headline out; "TINY" pulses the puppy, "round eyes" grow its eyes, "Floppy ears" flop its ears.
//  3 urge    on "pinch" and "squeeze" the puppy squishes, sun squish lines flash; Lobe's eyes go wide and it trembles.
//  4 eat     kicker "YOU MIGHT EVEN SAY" + a speech bubble "I COULD EAT YOU UP!" (captions off).
//  5 why     headline "SO WHY DOES *SWEET* / TURN INTO _SQUEEZE_?" (captions off); Lobe looks up.
//  6 name    puppy and Lobe drop lower; an empty cyan name tag with "?" pops in.
//  7 effect  the tag fills: "*CUTE* / _AGGRESSION_" (captions off); a thud.
//  8 study   kicker "IN ONE STUDY": three photo cards, puppies from less to more baby-faced; stars fill on "rated".
//  9 cuter   coral "URGE TO SQUEEZE" bars grow under the cards, the cutest highest.
// 10 harm    cards dim; a coral heart with "ZERO HARM" in mint pops on top.
// 11 brain   kicker "IN ANOTHER STUDY": a brain; a coral EMOTION spot and a sun REWARD spot glow; a small URGE meter rises.
// 12 idea    kicker "ONE LEADING IDEA": a FEELING meter fills past a dashed TOO MUCH line, turning coral; Lobe wide-eyed.
// 13 down    a coral "SQUEEZE!" weight drops on the meter; the level falls back to the middle, "BACK DOWN" in mint.
// 14 tears   Lobe big in the centre, happy squint, cyan tears; "HAPPY TEARS".
// 15 line    the puppy scene returns; headline "TOO MUCH *SWEET*, / SO A LITTLE _SQUEEZE_" (captions off); one squish.
// 16 loop    the headline swaps back to frame 0's; puppy and Lobe back to frame 0; the last frame equals the first.
import { background, headline, label, kicker, fx, canvas, Lobe, place, rings, C, svg, el, clamp, lerp } from '/engine/js/kit.js';

export const tail = 0.35;
export const thumbAt = 0;
export const thumb = { line: 'WHY CUTE MAKES YOU\nWANT TO _SQUEEZE_' };
export const captionPos = { y: 1310, yQuiet: 1290 };

const FUR = '#E9BE86', FUR_LITE = '#F6DDB8', EAR = '#A86F45', NAVY = '#3A4680';
const PUP = { x: 600, y: 800 }, LB = { x: 190, y: 1085 }, LB_SIZE = 190;
const H1Y = 372;

function box(parent, w, h, x, y) {      // an SVG centred on (x, y) with its origin in the middle
  const s = svg('svg', { width: w, height: h, viewBox: `${-w / 2} ${-h / 2} ${w} ${h}` });
  s.style.overflow = 'visible';
  parent.appendChild(s); place(s, x, y);
  return s;
}

function keyed(keys, t) {               // piecewise-linear value from [[t, v], ...]
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    const [t1, v1] = keys[i], [t0, v0] = keys[i - 1];
    if (t <= t1) return t1 === t0 ? v1 : lerp(v0, v1, (t - t0) / (t1 - t0));
  }
  return keys[keys.length - 1][1];
}

// A flat cartoon puppy drawn into `root` (origin = centre of the drawing). cute 0..1 = how baby-faced.
function puppy(root, { s = 1, cute = 1 } = {}) {
  const g = svg('g', { transform: `scale(${s})` });
  const hr = 165 * lerp(0.84, 1, cute), er = lerp(0.55, 1, cute);
  g.appendChild(svg('ellipse', { cx: 0, cy: 150, rx: lerp(165, 150, cute), ry: lerp(112, 100, cute), fill: FUR }));                 // body
  for (const sx of [-1, 1]) g.appendChild(svg('ellipse', { cx: sx * 70, cy: 240, rx: 46, ry: 26, fill: FUR_LITE }));               // paws
  g.appendChild(svg('circle', { cx: 0, cy: -40, r: hr, fill: FUR }));                                                              // head
  g.appendChild(svg('ellipse', { cx: 0, cy: 40 * lerp(0.8, 1, cute), rx: 80, ry: 58 * lerp(1.15, 1, cute), fill: FUR_LITE }));     // muzzle
  const ears = [-1, 1].map((sx) => {
    const ax = sx * hr * 0.87, ay = -40 - hr * 0.5;
    const eg = svg('g', {});
    eg.appendChild(svg('path', { d: 'M12 -12 C-50 -22 -96 60 -82 150 C-74 202 -30 206 -4 166 C16 130 26 40 12 -12 Z', fill: EAR }));
    eg.ax = ax; eg.ay = ay; eg.sx = sx;
    eg.setAngle = (a) => eg.setAttribute('transform', `translate(${ax} ${ay}) scale(${sx} 1) rotate(${a.toFixed(2)})`);
    eg.setAngle(0); g.appendChild(eg); return eg;
  });
  const eyes = svg('g', {});
  for (const sx of [-1, 1]) {
    const e = svg('g', { transform: `translate(${sx * 62} -40)` });
    e.appendChild(svg('ellipse', { cx: 0, cy: 0, rx: 30 * er, ry: 36 * er, fill: C.ink }));
    e.appendChild(svg('circle', { cx: -9 * er, cy: -13 * er, r: 10 * er, fill: C.paper }));
    e.appendChild(svg('circle', { cx: 9 * er, cy: 10 * er, r: 4.5 * er, fill: C.paper }));
    eyes.appendChild(e);
  }
  g.appendChild(eyes);
  for (const sx of [-1, 1]) g.appendChild(svg('circle', { cx: sx * 112, cy: 28, r: 24, fill: C.coral, opacity: 0.3 }));            // cheeks
  g.appendChild(svg('path', { d: 'M-24 18 Q0 8 24 18 Q14 40 0 42 Q-14 40 -24 18 Z', fill: C.ink }));                               // nose
  g.appendChild(svg('path', { d: 'M-28 60 Q-14 74 0 60 Q14 74 28 60', fill: 'none', stroke: C.ink, 'stroke-width': 6, 'stroke-linecap': 'round' }));
  root.appendChild(g);
  g.ears = ears; g.eyes = eyes;
  return g;
}

function starPath(cx, cy, r) {
  let d = '';
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r;
    d += (i ? 'L' : 'M') + (cx + Math.cos(a) * rr).toFixed(1) + ' ' + (cy + Math.sin(a) * rr).toFixed(1);
  }
  return d + 'Z';
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  const END = ctx.dur + tail;
  background(ctx, { glowA: C.coral, glowB: C.violet });
  const back = canvas(ctx.layer('back', 5));
  const L = ctx.layer('main', 10);
  const over = canvas(ctx.layer('overlay', 20));

  // ---------------------------------------------------------- phase 1: the puppy (frame 0)
  const pupBox = box(L, 640, 680, PUP.x, PUP.y);
  const pup = puppy(pupBox);
  gsap.set(pup.eyes, { transformOrigin: '50% 50%' });

  const lobe = Lobe(L, { x: LB.x, y: LB.y, size: LB_SIZE });
  lobe.look(0.9, -0.7);

  const h1 = headline(L, 'YOUR BRAIN MEETS *CUTE*\nWITH AN URGE TO _SQUEEZE_', { y: H1Y, size: 84 });

  // squish lines on both sides of the puppy
  const squish = svg('g', { stroke: C.sun, 'stroke-width': 10, 'stroke-linecap': 'round', opacity: 0 });
  for (const sx of [-1, 1]) for (const [dy, len] of [[-80, 50], [0, 70], [80, 50]]) {
    const x0 = PUP.x + sx * 250;
    squish.appendChild(svg('line', { x1: x0, y1: PUP.y + dy - 60, x2: x0 + sx * len, y2: PUP.y + dy * 1.3 - 60 }));
  }
  over.appendChild(squish);
  const squishAt = (at, b = 1) => {
    tl.to(pupBox, { scaleX: 1.15 * b, scaleY: 0.86 * b, duration: 0.12, ease: 'power2.out' }, at);
    tl.to(pupBox, { scaleX: b, scaleY: b, duration: 0.4, ease: 'elastic.out(1, 0.45)' }, at + 0.14);
    tl.fromTo(squish, { opacity: 1 }, { opacity: 0, duration: 0.45, ease: 'power2.in', immediateRender: false }, at);
    ctx.sfx('pop', at, { gain: 0.5, pitch: 4 });
  };

  // ---------------------------------------------------------- phase 2: tiny, round eyes, floppy ears
  const tP = cue('puppy');
  fx.out(tl, h1, tP - 0.15);
  fx.pulse(tl, pupBox, cue('puppy:tiny') - 0.05, { scale: 1.08 });
  ctx.sfx('pop', cue('puppy:tiny') - 0.05, { gain: 0.5 });
  const tEy = cue('puppy:round') - 0.1;
  tl.to(pup.eyes, { scale: 1.2, duration: 0.18, ease: 'back.out(3)' }, tEy);
  tl.to(pup.eyes, { scale: 1, duration: 0.35, ease: 'power2.out' }, tEy + 0.5);
  ctx.sfx('shimmer', tEy, { gain: 0.45 });
  const tEa = cue('puppy:floppy') - 0.05;
  ctx.sfx('swish', tEa, { gain: 0.35, pitch: 3 });

  // ---------------------------------------------------------- phase 3: pinch it, squeeze it
  const tPi = cue('urge:pinch') - 0.05, tSq = cue('urge:squeeze') - 0.05;
  squishAt(tPi); squishAt(tSq);
  lobe.surprise(tl, cue('urge') - 0.05, 1.6);
  const tLine = cue('line'), tSq2 = cue('line:squeeze') - 0.05;
  const flops = [tEa, tPi, tSq, tSq2];
  ctx.onFrame((t) => {
    let a = 0;
    for (const f of flops) { const u = t - f; if (u > 0 && u < 2) a += Math.sin(u * 14) * 16 * Math.exp(-u * 3); }
    for (const e of pup.ears) e.setAngle(a);
  });
  // Lobe trembles with the urge; gentle bob otherwise (the frame-0 offset is zero at t = 0 and at the end)
  const shakeK = [[0, 0], [tPi - 0.1, 0], [tPi, 1], [tSq + 0.6, 1], [tSq + 0.9, 0], [tSq2 - 0.1, 0], [tSq2, 1], [tSq2 + 0.5, 0]];
  ctx.onFrame((t) => {
    const sh = Math.sin(t * 70) * 3.5 * keyed(shakeK, t);
    const bob = Math.sin(t * 2 * Math.PI / (END / Math.max(1, Math.round(END / 3.2)))) * 3;
    lobe.inner.setAttribute('transform', `translate(${sh.toFixed(2)} ${bob.toFixed(2)})`);
  });

  // ---------------------------------------------------------- phase 4: I could eat you up
  const tE = cue('eat');
  const k0 = kicker(L, 'YOU MIGHT EVEN SAY', { y: 320, color: C.cyan });
  fx.in(tl, k0, tE - 0.05);
  const bub = box(L, 720, 260, 470, 450);
  bub.appendChild(svg('path', { d: 'M-330 -90 Q-330 -110 -310 -110 L310 -110 Q330 -110 330 -90 L330 60 Q330 80 310 80 L-160 80 L-250 150 L-220 80 L-310 80 Q-330 80 -330 60 Z', fill: C.paper }));
  const bubTxt = headline(L, 'I COULD EAT _YOU_ _UP!_', { y: 437, size: 66, color: C.ink, width: 640 });
  const tEat = cue('eat:i') - 0.1;
  fx.in(tl, bub, tEat, { from: 0.5 }); fx.in(tl, bubTxt, tEat + 0.05, { from: 0.5 });
  ctx.sfx('pop', tEat, { gain: 0.65 });
  fx.pulse(tl, pupBox, cue('eat:up') - 0.05, { scale: 1.06 });
  lobe.lookTo(tl, tEat, 0.6, -1, 0.25);

  // ---------------------------------------------------------- phase 5: why
  const tW = cue('why');
  for (const n of [k0, bub, bubTxt]) fx.out(tl, n, tW - 0.18);
  const h2 = headline(L, 'SO WHY DOES *SWEET*\nTURN INTO _SQUEEZE_?', { y: H1Y, size: 88 });
  gsap.set(h2, { autoAlpha: 0 });
  fx.words(tl, h2, tW - 0.05, { stagger: 0.08 });
  ctx.sfx('whoosh', tW - 0.1, { gain: 0.5 });
  lobe.lookTo(tl, tW + 0.1, 0.2, -1, 0.3);

  // ---------------------------------------------------------- phase 6: it has a name
  const tN = cue('name');
  fx.out(tl, h2, tN - 0.15);
  tl.to(pupBox, { x: 600, y: 900, scale: 0.8, duration: 0.5, ease: ctx.EASE.move }, tN - 0.15);
  const tag = box(L, 860, 320, 540, 500);
  tag.appendChild(svg('rect', { x: -410, y: -140, width: 820, height: 280, rx: 40, fill: C.ink3, stroke: C.cyan, 'stroke-width': 8 }));
  tag.appendChild(svg('circle', { cx: -360, cy: -90, r: 14, fill: C.cyan }));
  const q = headline(L, '~?~', { y: 500, size: 150 });
  fx.in(tl, tag, tN - 0.02); fx.in(tl, q, tN + 0.1, { from: 0.4 });
  ctx.sfx('pop', tN, { gain: 0.6 });
  lobe.lookTo(tl, tN + 0.1, 0.8, -1, 0.3);

  // ---------------------------------------------------------- phase 7: cute aggression
  const tC = cue('effect');
  fx.out(tl, q, tC - 0.12);
  const h3 = headline(L, '*CUTE*\n_AGGRESSION_', { y: 500, size: 118 });
  gsap.set(h3, { autoAlpha: 0 });
  fx.words(tl, h3, tC - 0.05, { stagger: 0.18 });
  ctx.sfx('thud', cue('effect:aggression') - 0.05, { gain: 0.8 });
  fx.pulse(tl, tag, cue('effect:aggression') - 0.02, { scale: 1.05 });
  squishAt(cue('effect:aggression') + 0.05, 0.8);

  // ---------------------------------------------------------- phase 8: one study, cute photos rated
  const tS = cue('study');
  for (const n of [tag, h3, pupBox]) fx.out(tl, n, tS - 0.22);
  tl.to(lobe, { autoAlpha: 0, duration: 0.22 }, tS - 0.22);
  ctx.sfx('whoosh', tS - 0.2, { gain: 0.6 });
  const k1 = kicker(L, 'IN ONE STUDY', { y: 340 });
  fx.in(tl, k1, tS + 0.02);
  const CX = [230, 540, 850], CY = 600;
  const cards = CX.map((x, i) => {
    const c = box(L, 280, 300, x, CY);
    c.appendChild(svg('rect', { x: -130, y: -140, width: 260, height: 280, rx: 26, fill: C.ink3, stroke: C.line, 'stroke-width': 6 }));
    const inner = svg('g', { transform: 'translate(0 -6)' }); c.appendChild(inner);
    puppy(inner, { s: 0.42, cute: i / 2 });
    return c;
  });
  cards.forEach((c, i) => fx.in(tl, c, tS + 0.1 + i * 0.12));
  ctx.sfx('pop', tS + 0.1, { gain: 0.55 });
  // star ratings under each card: 1, 3, 5
  const starsG = svg('g', {}); back.appendChild(starsG);
  const starFill = [];
  CX.forEach((x, i) => {
    for (let k = 0; k < 5; k++) {
      const sx = x - 100 + k * 50;
      starsG.appendChild(svg('path', { d: starPath(sx, 795, 21), fill: C.line }));
      if (k < [1, 3, 5][i]) { const f = svg('path', { d: starPath(sx, 795, 21), fill: C.sun, opacity: 0 }); starsG.appendChild(f); starFill.push(f); }
    }
  });
  gsap.set(starsG, { autoAlpha: 0 });
  tl.to(starsG, { autoAlpha: 1, duration: 0.25 }, cue('study:rated') - 0.2);
  starFill.forEach((f, i) => tl.to(f, { opacity: 1, duration: 0.1 }, cue('study:rated') + i * 0.05));
  ctx.sfx('shimmer', cue('study:rated'), { gain: 0.45 });
  const cuteLbl = label(L, 'HOW CUTE', { x: 540, y: 852, size: 42, color: C.sun, cls: 't-display' });
  fx.in(tl, cuteLbl, cue('study:cute') - 0.1);

  // ---------------------------------------------------------- phase 9: the cuter, the stronger the urge
  const BASE = 1150, BH = [70, 150, 250];
  const urgeBars = CX.map((x) => { const r = svg('rect', { x: x - 60, y: BASE, width: 120, height: 0, rx: 16, fill: C.coral }); back.appendChild(r); return r; });
  const baseLine = svg('rect', { x: 120, y: BASE, width: 840, height: 6, rx: 3, fill: C.line, opacity: 0 }); back.appendChild(baseLine);
  const urgeLbl = label(L, 'URGE TO SQUEEZE', { x: 540, y: 1188, size: 44, color: C.coral, cls: 't-display' });
  fx.in(tl, urgeLbl, cue('cuter:stronger') - 0.15);
  tl.to(baseLine, { opacity: 1, duration: 0.2 }, cue('cuter') - 0.1);
  const tSt = cue('cuter:stronger') - 0.1;
  urgeBars.forEach((r, i) => tl.to(r, { attr: { y: BASE - BH[i], height: BH[i] }, duration: 0.55, ease: 'power3.out' }, tSt + i * 0.18));
  ctx.sfx('rise', tSt - 0.1, { gain: 0.45 });
  fx.pulse(tl, cards[2], cue('cuter:cuter') - 0.05, { scale: 1.08 });
  // the bar heights are encoded in attributes; to fade them out we fade their parent groups below
  const urgeG = urgeBars;

  // ---------------------------------------------------------- phase 10: no wish to harm
  const tH = cue('harm');
  const dimmed = [...cards, cuteLbl, urgeLbl];
  tl.to(dimmed, { opacity: 0.22, duration: 0.25 }, tH - 0.1);
  tl.to([starsG, ...urgeG, baseLine], { opacity: 0.22, duration: 0.25 }, tH - 0.1);
  const heart = box(L, 300, 280, 540, 690);
  heart.appendChild(svg('path', { d: 'M0 110 C-40 75 -130 20 -130 -45 C-130 -95 -90 -120 -55 -120 C-25 -120 -8 -100 0 -82 C8 -100 25 -120 55 -120 C90 -120 130 -95 130 -45 C130 20 40 75 0 110 Z', fill: C.coral }));
  const harmLbl = headline(L, 'ZERO HARM', { y: 900, size: 96, color: C.mint });
  fx.in(tl, heart, cue('harm:want') - 0.1, { from: 0.4 });
  fx.in(tl, harmLbl, cue('harm:hurt') - 0.1);
  ctx.sfx('ding', cue('harm:hurt') - 0.1, { gain: 0.5 });

  // ---------------------------------------------------------- phase 11: brain signals for emotion and reward
  const tB = cue('brain');
  for (const n of [...dimmed, heart, harmLbl, k1]) fx.out(tl, n, tB - 0.22);
  tl.to([starsG, ...urgeG, baseLine], { opacity: 0, duration: 0.22 }, tB - 0.22);
  ctx.sfx('swish', tB - 0.2, { gain: 0.6 });
  const k2 = kicker(L, 'IN ANOTHER STUDY', { y: 340 });
  fx.in(tl, k2, tB + 0.02);
  const BR = { x: 470, y: 700 };
  const brain = box(L, 540, 460, BR.x, BR.y);
  const halfD = (side) => side < 0 ? 'M-10 -190 C-140 -190 -215 -105 -215 0 C-215 115 -140 190 -10 190 Z' : 'M10 -190 C140 -190 215 -105 215 0 C215 115 140 190 10 190 Z';
  brain.appendChild(svg('path', { d: halfD(-1), fill: NAVY }));
  brain.appendChild(svg('path', { d: halfD(1), fill: NAVY }));
  const folds = svg('g', { fill: 'none', stroke: C.ink, 'stroke-width': 9, 'stroke-linecap': 'round', opacity: 0.35 });
  for (const s of [-1, 1]) {
    folds.appendChild(svg('path', { d: `M${s * 55} -140 C${s * 100} -110 ${s * 85} -65 ${s * 140} -45` }));
    folds.appendChild(svg('path', { d: `M${s * 38} -25 C${s * 95} -8 ${s * 112} 28 ${s * 178} 28` }));
    folds.appendChild(svg('path', { d: `M${s * 65} 85 C${s * 102} 112 ${s * 130} 102 ${s * 150} 140` }));
  }
  brain.appendChild(folds);
  const defs = svg('defs', {}, [
    svg('radialGradient', { id: 'gEmo' }, [svg('stop', { offset: '0%', 'stop-color': C.coral, 'stop-opacity': 1 }), svg('stop', { offset: '100%', 'stop-color': C.coral, 'stop-opacity': 0 })]),
    svg('radialGradient', { id: 'gRew' }, [svg('stop', { offset: '0%', 'stop-color': C.sun, 'stop-opacity': 1 }), svg('stop', { offset: '100%', 'stop-color': C.sun, 'stop-opacity': 0 })]),
  ]);
  brain.appendChild(defs);
  const emo = svg('circle', { cx: -95, cy: 55, r: 105, fill: 'url(#gEmo)', opacity: 0 });
  const rew = svg('circle', { cx: 90, cy: -40, r: 105, fill: 'url(#gRew)', opacity: 0 });
  brain.append(emo, rew);
  fx.in(tl, brain, tB + 0.1, { from: 0.85 });
  ctx.sfx('pop', tB + 0.1, { gain: 0.55 });
  const tEm = cue('brain:emotion') - 0.1, tRw = cue('brain:reward') - 0.1;
  const emoLbl = label(L, 'EMOTION', { x: 330, y: 990, size: 50, color: C.coral, cls: 't-display' });
  const rewLbl = label(L, 'REWARD', { x: 610, y: 990, size: 50, color: C.sun, cls: 't-display' });
  fx.in(tl, emoLbl, tEm); fx.in(tl, rewLbl, tRw);
  ctx.sfx('shimmer', tEm, { gain: 0.45 }); ctx.sfx('shimmer', tRw, { gain: 0.45, pitch: 3 });
  // urge meter on the right, rises on "rose"
  const meterB = svg('g', {}); back.appendChild(meterB);
  meterB.appendChild(svg('rect', { x: 840, y: 500, width: 110, height: 400, rx: 55, fill: C.ink3, stroke: C.line, 'stroke-width': 6 }));
  const mFill = svg('rect', { x: 852, y: 888, width: 86, height: 0, rx: 43, fill: C.coral }); meterB.appendChild(mFill);
  const mLbl = label(L, 'URGE', { x: 895, y: 955, size: 40, color: C.coral, cls: 't-display' });
  gsap.set(meterB, { autoAlpha: 0 });
  tl.to(meterB, { autoAlpha: 1, duration: 0.25 }, cue('brain:urge') - 0.2);
  fx.in(tl, mLbl, cue('brain:urge') - 0.15);
  const tRo = cue('brain:rose') - 0.1;
  tl.to(mFill, { attr: { y: 540, height: 348 }, duration: 0.8, ease: 'power2.out' }, tRo);
  ctx.sfx('rise', tRo - 0.1, { gain: 0.4 });
  const spotK = [[0, 0], [tRo, 0], [tRo + 0.5, 0.35], [tEm, 0.35], [tEm + 0.3, 1]];
  const spotK2 = [[0, 0], [tRo, 0], [tRo + 0.5, 0.35], [tRw, 0.35], [tRw + 0.3, 1]];
  const tI = cue('idea');
  ctx.onFrame((t) => {
    const fade = clamp((tI - 0.1 - t) / 0.2);
    const pulse = 0.88 + 0.12 * Math.sin(t * 7);
    emo.setAttribute('opacity', (keyed(spotK, t) * pulse * fade).toFixed(3));
    rew.setAttribute('opacity', (keyed(spotK2, t) * pulse * fade).toFixed(3));
  });

  // ---------------------------------------------------------- phase 12: one leading idea, the feeling gets too big
  for (const n of [k2, brain, emoLbl, rewLbl, mLbl]) fx.out(tl, n, tI - 0.22);
  tl.to(meterB, { autoAlpha: 0, duration: 0.22 }, tI - 0.22);
  ctx.sfx('whoosh', tI - 0.2, { gain: 0.6 });
  const k3 = kicker(L, 'ONE LEADING IDEA', { y: 340 });
  fx.in(tl, k3, tI + 0.02);
  const M = { x: 620, top: 470, bot: 1060, w: 190 };
  const meter = svg('g', {}); back.appendChild(meter);
  meter.appendChild(svg('rect', { x: M.x - M.w / 2, y: M.top, width: M.w, height: M.bot - M.top, rx: 50, fill: C.ink3, stroke: C.line, 'stroke-width': 8 }));
  const clipM = svg('clipPath', { id: 'clipM' }, [svg('rect', { x: M.x - M.w / 2 + 12, y: M.top + 12, width: M.w - 24, height: M.bot - M.top - 24, rx: 40 })]);
  meter.appendChild(svg('defs', {}, [clipM]));
  const level = svg('rect', { x: M.x - M.w / 2, y: M.bot, width: M.w, height: 0, fill: C.sun, 'clip-path': 'url(#clipM)' });
  meter.appendChild(level);
  const LIM = 590;
  const limLine = svg('line', { x1: M.x - M.w / 2 - 30, y1: LIM, x2: M.x + M.w / 2 + 30, y2: LIM, stroke: C.coral, 'stroke-width': 7, 'stroke-dasharray': '18 14', 'stroke-linecap': 'round' });
  meter.appendChild(limLine);
  gsap.set(meter, { autoAlpha: 0 });
  const feelLbl = label(L, 'FEELING', { x: M.x, y: 1110, size: 44, color: C.sun, cls: 't-display' });
  const tooLbl = label(L, 'TOO\nMUCH', { x: 875, y: LIM, size: 44, color: C.coral, cls: 't-display' });
  tl.to(meter, { autoAlpha: 1, duration: 0.25 }, tI + 0.1);
  fx.in(tl, feelLbl, cue('idea:feeling') - 0.15);
  fx.in(tl, tooLbl, cue('idea:big') - 0.15);
  // Lobe returns at the left, wide-eyed, watching the meter
  tl.set(lobe, { x: 280, y: 930, scale: 1.1 }, tI - 0.05);
  tl.to(lobe, { autoAlpha: 1, duration: 0.3 }, tI + 0.15);
  lobe.lookTo(tl, tI, 1, -0.3, 0.01);
  const tBig = cue('idea:big') - 0.15, tDn = cue('down:down') - 0.1, tRough = cue('down:rough-looking') - 0.1;
  const levelK = [[0, 0], [tI + 0.2, 0], [cue('idea:feeling'), 0.35], [tBig, 0.8], [tBig + 0.35, 1.04], [tDn, 1.04], [tDn + 0.6, 0.5], [END, 0.5]];
  const H_IN = M.bot - M.top;
  // overflow drops spilling over the top while the level is past the limit
  const drops = [0, 1, 2, 3].map(() => { const d = svg('circle', { cx: 0, cy: 0, r: 13, fill: C.coral, opacity: 0 }); back.appendChild(d); return d; });
  ctx.onFrame((t) => {
    const v = keyed(levelK, t);
    const hh = clamp(v, 0, 1) * H_IN;
    level.setAttribute('y', (M.bot - hh).toFixed(1)); level.setAttribute('height', hh.toFixed(1));
    const over = M.bot - hh < LIM;
    level.setAttribute('fill', over ? C.coral : C.sun);
    const spill = t > tBig + 0.3 && t < tDn + 0.2;
    drops.forEach((d, i) => {
      const p = ((t - tBig) * 1.3 + i / 4) % 1, sx = i % 2 ? 1 : -1;
      if (!spill) { d.setAttribute('opacity', 0); return; }
      d.setAttribute('cx', (M.x + sx * (M.w / 2 - 20 + p * 70)).toFixed(1));
      d.setAttribute('cy', (M.top - 10 + p * p * 220 - Math.sin(p * Math.PI) * 50).toFixed(1));
      d.setAttribute('opacity', (1 - p).toFixed(3));
    });
  });
  lobe.surprise(tl, tBig + 0.2, 1.2);
  ctx.sfx('rise', tBig - 0.25, { gain: 0.5 });

  // ---------------------------------------------------------- phase 13: a rough-looking reaction brings it back down
  const weight = box(L, 300, 200, M.x, 330);
  weight.appendChild(svg('path', { d: 'M-130 -60 Q-130 -80 -110 -80 L110 -80 Q130 -80 130 -60 L130 60 Q130 80 110 80 L-110 80 Q-130 80 -130 60 Z', fill: C.coral }));
  const wTxt = headline(L, 'SQUEEZE!', { x: M.x, y: 330, size: 60, color: C.paper });
  const wGroup = [weight, wTxt];
  fx.out(tl, k3, tRough - 0.2);
  wGroup.forEach((n) => fx.in(tl, n, tRough, { from: 0.6, y: -60 }));
  ctx.sfx('pop', tRough, { gain: 0.6 });
  tl.to(wGroup, { y: 400, duration: 0.3, ease: 'power3.in' }, tDn - 0.25);
  ctx.sfx('thud', tDn, { gain: 0.75 });
  fx.out(tl, tooLbl, tDn + 0.2);
  const backLbl = label(L, 'BACK\nDOWN', { x: 875, y: 790, size: 48, color: C.mint, cls: 't-display' });
  fx.in(tl, backLbl, tDn + 0.25);
  lobe.lookTo(tl, tDn, 1, 0.4, 0.3);

  // ---------------------------------------------------------- phase 14: happy tears
  const tT = cue('tears');
  for (const n of [...wGroup, feelLbl, backLbl]) fx.out(tl, n, tT - 0.22);
  tl.to(meter, { autoAlpha: 0, duration: 0.22 }, tT - 0.22);
  ctx.sfx('whoosh', tT - 0.2, { gain: 0.55 });
  tl.to(lobe, { x: 540, y: 700, scale: 2, duration: 0.55, ease: ctx.EASE.move }, tT - 0.2);
  lobe.lookTo(tl, tT, 0, 0, 0.3);
  tl.to(lobe.state, { lid: 0.45, duration: 0.25, onUpdate: lobe.apply }, cue('tears:happy') - 0.2);
  tl.to(lobe.state, { lid: 0, duration: 0.25, onUpdate: lobe.apply }, tLine - 0.2);
  const tearLbl = headline(L, '*HAPPY* ~TEARS~', { y: 1110, size: 92 });
  gsap.set(tearLbl, { autoAlpha: 0 });
  fx.words(tl, tearLbl, cue('tears:happy') - 0.1, { stagger: 0.15 });
  ctx.sfx('shimmer', cue('tears:tears') - 0.1, { gain: 0.5 });
  // tears fall from Lobe's eyes (eye centres at stage ≈ 540 ± 56·scale, y ≈ 700 + (100-112)·scale)
  const tearDrops = [0, 1, 2, 3].map(() => { const d = svg('path', { d: 'M0 -22 C8 -8 16 2 16 12 C16 22 8 28 0 28 C-8 28 -16 22 -16 12 C-16 2 -8 -8 0 -22 Z', fill: C.cyan, opacity: 0 }); over.appendChild(d); return d; });
  const tTe = cue('tears:happy');
  ctx.onFrame((t) => {
    const on = t > tTe && t < tLine - 0.15;
    tearDrops.forEach((d, i) => {
      if (!on) { d.setAttribute('opacity', 0); return; }
      const p = ((t - tTe) * 0.9 + i * 0.5) % 1, sx = i % 2 ? 1 : -1;
      const x = 540 + sx * (56 + p * 14), y = 722 + p * 230;
      d.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
      d.setAttribute('opacity', (Math.min(1, p * 5) * (1 - p)).toFixed(3));
    });
  });

  // ---------------------------------------------------------- phase 15: too much sweet, so a little squeeze
  fx.out(tl, tearLbl, tLine - 0.22);
  tl.to(lobe, { x: LB.x, y: LB.y, scale: 1, duration: 0.5, ease: ctx.EASE.move }, tLine - 0.22);
  lobe.lookTo(tl, tLine, 0.9, -0.7, 0.3);
  tl.set(pupBox, { x: PUP.x, y: PUP.y + 20, scale: 0.9 }, tLine - 0.25);
  tl.to(pupBox, { autoAlpha: 1, y: PUP.y, scale: 1, duration: 0.45, ease: 'power3.out' }, tLine - 0.2);
  const h4 = headline(L, 'TOO MUCH *SWEET*,\nSO A LITTLE _SQUEEZE_', { y: H1Y, size: 88 });
  gsap.set(h4, { autoAlpha: 0 });
  fx.words(tl, h4, tLine - 0.05, { stagger: 0.08 });
  squishAt(tSq2);
  ctx.sfx('thud', tSq2 + 0.05, { gain: 0.6 });

  // ---------------------------------------------------------- phase 16: loop back to frame 0
  const tL = cue('loop');
  fx.out(tl, h4, tL - 0.1);
  tl.fromTo(h1, { autoAlpha: 0, scale: 0.96, y: H1Y + 14 }, { autoAlpha: 1, scale: 1, y: H1Y, duration: 0.35, ease: 'power2.out', immediateRender: false }, END - 0.55);
}
