// Two-point touch: two fingertips a finger-width apart feel like two on the lips but, for most people, like one on
// the back of the forearm. Format "try-it". Flat schematic body parts in the channel's stimulus blue. No references.
// Storyboard (stage x 70–1010, y 290–1200; captions ~1310):
//  1 hook    frame 0: "YOUR ARM CAN'T EVEN / COUNT TO TWO" + a forearm across the stage, a hand from the right
//            pressing two fingertips on it; two yellow contact dots. Rings on both dots on "two".
//  2 spread  the hand lifts; a yellow bracket between the fingertips, "1 FINGER WIDE".
//  3 lips    the arm fades, lips pop in; the fingertips press the upper lip: two separate dots, two rings, "2 POINTS".
//  4 arm     lips out, the arm back; the fingertips press the forearm again. A closed-eye icon on "Don't look".
//  5 feel    hold: slow rings from both dots (captions quiet).
//  6 ask     "1 OR 2?".
//  7 most    on "one": the two dots dim, one big yellow glow covers both: "FEELS LIKE ONE".
//  8 name    kicker "IT'S CALLED" + "TWO-POINT DISCRIMINATION" (captions off).
//  9 tips    the scene clears; row 1 "FINGERTIP": a fingertip strip with two dots a few px apart, "A FEW MM".
// 10 fore    row 2 "FOREARM": two dots that spread far apart, "OVER AN INCH".
// 11 dense   two panels: fingertip skin with many tiny sensor patches (cyan circles).
// 12 sparse  forearm skin with a few wide patches.
// 13 both    the same two fingertip dots land on each: two tiny patches light ("2"), one wide patch lights ("1").
// 14 map     Lobe with its touch map as an arc: huge yellow LIPS and HAND, a thin cyan ARM sliver; Lobe squints at it.
// 15 line    "YOUR BRAIN SPENDS ITS TOUCH / ON YOUR FACE AND HANDS" (captions off).
// 16 loop    everything out; arm, hand, dots and the hook headline return: the last frame equals frame 0.
import { background, headline, label, kicker, fx, canvas, Lobe, C, svg } from '/engine/js/kit.js';

export const tail = 0.35;
export const thumbAt = 0;
export const thumb = { line: 'ONE FINGER\nOR *TWO?*' };
export const captionPos = { y: 1310, yQuiet: 1290 };

const SKIN = '#4A58A8', FING = '#5C6BC0', SHADE = '#1C2550', LIP = '#B8607A';
const ARM_Y = 930, ARM_W = 170;                 // the forearm band
const HAND0 = [540, ARM_Y - ARM_W / 2];         // fingertips' midpoint at frame 0 (pressing the arm's top edge)
const GAP = 70;                                 // half the gap between the two fingertips
const DIR = [0.8, -0.6];                        // the fingers point down-left, the hand is off to the right

export default function build(ctx) {
  const { tl, cue } = ctx;
  const END = ctx.dur + tail;
  background(ctx, { glowA: C.violet, glowB: C.cyan });
  const stage = canvas(ctx.layer('main', 10));
  const M = ctx.layer('mid', 15);
  const over = canvas(ctx.layer('overlay', 20));
  const T = ctx.layer('text', 25);

  const defs = svg('defs', {}, [
    svg('radialGradient', { id: 'felt' }, [
      svg('stop', { offset: 0, 'stop-color': C.sun, 'stop-opacity': 0.95 }),
      svg('stop', { offset: 0.55, 'stop-color': C.sun, 'stop-opacity': 0.55 }),
      svg('stop', { offset: 1, 'stop-color': C.sun, 'stop-opacity': 0 }),
    ]),
  ]);
  stage.appendChild(defs);

  // ------------------------------------------------------------ the forearm (band from the left, wrist at right)
  const arm = svg('g', {}); stage.appendChild(arm);
  arm.append(
    svg('line', { x1: -120, y1: ARM_Y + 6, x2: 1200, y2: ARM_Y + 6, stroke: SHADE, 'stroke-width': ARM_W + 10, 'stroke-linecap': 'round' }),
    svg('line', { x1: -120, y1: ARM_Y, x2: 1200, y2: ARM_Y, stroke: SKIN, 'stroke-width': ARM_W, 'stroke-linecap': 'round' }),
    svg('line', { x1: 120, y1: ARM_Y - 40, x2: 380, y2: ARM_Y - 46, stroke: FING, 'stroke-width': 10, 'stroke-linecap': 'round', opacity: 0.5 }),
    svg('line', { x1: 720, y1: ARM_Y - 44, x2: 940, y2: ARM_Y - 40, stroke: FING, 'stroke-width': 10, 'stroke-linecap': 'round', opacity: 0.5 }),
  );
  const armLabel = label(T, 'FOREARM', { x: 200, y: ARM_Y + 140, size: 44, color: C.cyan, cls: 't-display' });
  gsap.set(armLabel, { autoAlpha: 0 });

  // ------------------------------------------------------------ the lips (hidden at frame 0)
  const lips = svg('g', {}); stage.appendChild(lips);
  lips.append(
    svg('path', { d: 'M300 930 C360 872 440 846 500 866 Q540 882 580 866 C640 846 720 872 780 930 Z', fill: LIP }),
    svg('path', { d: 'M300 930 C400 940 680 940 780 930 C720 1020 620 1046 540 1046 C460 1046 360 1020 300 930 Z', fill: LIP }),
    svg('path', { d: 'M300 930 C400 944 680 944 780 930', fill: 'none', stroke: SHADE, 'stroke-width': 10, 'stroke-linecap': 'round' }),
    svg('path', { d: 'M430 990 C480 1004 560 1006 640 992', fill: 'none', stroke: '#D88A9C', 'stroke-width': 10, 'stroke-linecap': 'round', opacity: 0.6 }),
  );
  gsap.set(lips, { svgOrigin: '540 940', autoAlpha: 0 });
  const LIPTIP_Y = 872;

  // ------------------------------------------------------------ the hand: two fingers in from the right
  const hand = svg('g', {}); stage.appendChild(hand);
  const L = 470;
  const fingerG = (dx) => {
    const x2 = dx + DIR[0] * L, y2 = DIR[1] * L;
    return [
      svg('line', { x1: dx, y1: 5, x2, y2: y2 + 5, stroke: SHADE, 'stroke-width': 66, 'stroke-linecap': 'round' }),
      svg('line', { x1: dx, y1: 0, x2, y2, stroke: FING, 'stroke-width': 56, 'stroke-linecap': 'round' }),
    ];
  };
  hand.append(...fingerG(-GAP), ...fingerG(GAP));
  hand.append(svg('circle', { cx: GAP + DIR[0] * L + 70, cy: DIR[1] * L + 30, r: 150, fill: FING }));
  // nails (lighter tips, so you can see which end touches)
  for (const dx of [-GAP, GAP]) hand.append(svg('line', { x1: dx + 14, y1: -10, x2: dx + 40, y2: -30, stroke: '#7D8BD8', 'stroke-width': 24, 'stroke-linecap': 'round' }));
  gsap.set(hand, { svgOrigin: '0 0', x: HAND0[0], y: HAND0[1] });

  // contact dots (in stage coordinates, over the fingers)
  const dot = (x) => { const c = svg('circle', { cx: x, cy: HAND0[1], r: 17, fill: C.sun }); over.appendChild(c); return c; };
  const dA = dot(HAND0[0] - GAP), dB = dot(HAND0[0] + GAP);
  const felt = svg('circle', { cx: HAND0[0], cy: HAND0[1], r: 160, fill: 'url(#felt)', opacity: 0 });
  stage.insertBefore(felt, hand);

  const ringAt = (x, y, color = C.sun) => { const c = svg('circle', { cx: x, cy: y, r: 20, fill: 'none', stroke: color, 'stroke-width': 7, opacity: 0 }); over.appendChild(c); return c; };
  const ringPulse = (x, y, at, { r1 = 26, r2 = 90, dur = 0.55, color = C.sun } = {}) =>
    tl.fromTo(ringAt(x, y, color), { attr: { r: r1 }, opacity: 0.95 }, { attr: { r: r2 }, opacity: 0, duration: dur, ease: 'power2.out', immediateRender: false }, at);
  const moveTips = (at, x, y, dur = 0.5, ease = 'power3.inOut') => {
    tl.to(hand, { x, y, duration: dur, ease }, at);
    tl.to(dA, { attr: { cx: x - GAP, cy: y }, duration: dur, ease }, at);
    tl.to(dB, { attr: { cx: x + GAP, cy: y }, duration: dur, ease }, at);
  };

  const h1 = headline(T, "YOUR ARM CAN'T EVEN\nCOUNT TO *TWO*", { y: 262, size: 92 });

  // ------------------------------------------------------------ 1 hook
  const tTwo = cue('hook:two') - 0.12;
  ringPulse(HAND0[0] - GAP, HAND0[1], tTwo);
  ringPulse(HAND0[0] + GAP, HAND0[1], tTwo + 0.12);
  ctx.sfx('tick', tTwo, { gain: 0.5 });

  // ------------------------------------------------------------ 2 spread: a finger-width apart
  const tS = cue('spread');
  fx.out(tl, h1, tS - 0.2);
  const LIFT = [540, 700];
  tl.to(hand, { x: LIFT[0], y: LIFT[1], duration: 0.45, ease: 'power3.inOut' }, tS - 0.1);
  tl.to([dA, dB], { opacity: 0, duration: 0.15 }, tS - 0.1);
  ctx.sfx('whoosh', tS - 0.1, { gain: 0.4 });
  const tW = cue('spread:fingerwidth') - 0.1;
  const brk = svg('path', { d: `M${LIFT[0] - GAP} ${LIFT[1] + 62} l0 18 L${LIFT[0] + GAP} ${LIFT[1] + 80} l0 -18`, fill: 'none', stroke: C.sun, 'stroke-width': 8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', opacity: 0 });
  over.appendChild(brk);
  tl.set(brk, { opacity: 1 }, tW);
  fx.draw(tl, brk, tW, 0.3);
  const lW = label(T, '1 FINGER WIDE', { x: LIFT[0], y: LIFT[1] + 140, size: 54, color: C.sun, cls: 't-display' });
  gsap.set(lW, { autoAlpha: 0 });
  fx.in(tl, lW, tW + 0.05);
  ctx.sfx('pop', tW, { gain: 0.5 });
  fx.pulse(tl, hand, cue('spread:Spread') - 0.05, { scale: 1.06 });

  // ------------------------------------------------------------ 3 lips: clearly two
  const tL = cue('lips');
  tl.to(brk, { opacity: 0, duration: 0.2 }, tL - 0.15);
  fx.out(tl, lW, tL - 0.15);
  tl.to(arm, { autoAlpha: 0, duration: 0.3 }, tL - 0.15);
  tl.fromTo(lips, { autoAlpha: 0, scale: 0.7 }, { autoAlpha: 1, scale: 1, duration: 0.4, ease: 'back.out(1.6)', immediateRender: false }, tL);
  ctx.sfx('pop', tL, { gain: 0.55 });
  const tP = cue('lips:Press') - 0.05;
  tl.set([dA, dB], { attr: { cy: LIPTIP_Y } }, tP);
  moveTips(tP, 540, LIPTIP_Y, 0.4);
  tl.to([dA, dB], { opacity: 1, duration: 0.1 }, tP + 0.38);
  ctx.sfx('tick', tP + 0.38, { gain: 0.5 });
  const tTwo2 = cue('lips:two') - 0.12;
  ringPulse(540 - GAP, LIPTIP_Y, tTwo2, { r2: 80 });
  ringPulse(540 + GAP, LIPTIP_Y, tTwo2, { r2: 80 });
  ctx.sfx('ding', tTwo2, { gain: 0.55 });
  const h2 = headline(T, '*2* POINTS', { y: 300, size: 120 });
  gsap.set(h2, { autoAlpha: 0 });
  fx.in(tl, h2, tTwo2);

  // ------------------------------------------------------------ 4 arm: now the forearm, don't look
  const tA = cue('arm');
  fx.out(tl, h2, tA - 0.15);
  tl.to([dA, dB], { opacity: 0, duration: 0.12 }, tA - 0.15);
  tl.to(hand, { x: LIFT[0], y: LIFT[1], duration: 0.4, ease: 'power3.inOut' }, tA - 0.1);
  tl.to(lips, { autoAlpha: 0, scale: 0.85, duration: 0.25 }, tA - 0.05);
  tl.to(arm, { autoAlpha: 1, duration: 0.3 }, cue('arm:back') - 0.15);
  fx.in(tl, armLabel, cue('arm:forearm') - 0.1);
  ctx.sfx('whoosh', tA - 0.1, { gain: 0.4 });
  const tF = cue('arm:forearm');
  tl.set([dA, dB], { attr: { cy: HAND0[1] } }, tF);
  moveTips(tF, HAND0[0], HAND0[1], 0.4);
  tl.to([dA, dB], { opacity: 1, duration: 0.1 }, tF + 0.38);
  ctx.sfx('tick', tF + 0.38, { gain: 0.5 });
  // closed eye: an arc with lashes, struck through
  const eye = svg('g', {}); over.appendChild(eye);
  eye.append(
    svg('path', { d: 'M-90 0 C-50 50 50 50 90 0', fill: 'none', stroke: C.cyan, 'stroke-width': 12, 'stroke-linecap': 'round' }),
    ...[-55, -18, 18, 55].map((x) => svg('line', { x1: x, y1: 30, x2: x * 1.25, y2: 62, stroke: C.cyan, 'stroke-width': 10, 'stroke-linecap': 'round' })),
  );
  gsap.set(eye, { svgOrigin: '0 0', x: 540, y: 270, autoAlpha: 0 });
  const tLook = cue("arm:don't") - 0.1;
  tl.fromTo(eye, { autoAlpha: 0, scale: 0.6 }, { autoAlpha: 1, scale: 1, duration: 0.35, ease: 'back.out(1.8)', immediateRender: false }, tLook);
  ctx.sfx('pop', tLook, { gain: 0.45 });

  // ------------------------------------------------------------ 5 feel: hold, slow rings from both dots
  const tH = cue('feel');
  for (let k = 0; k < 2; k++) {
    ringPulse(HAND0[0] - GAP, HAND0[1], tH + 0.15 + k * 0.75, { r2: 110, dur: 0.7 });
    ringPulse(HAND0[0] + GAP, HAND0[1], tH + 0.15 + k * 0.75, { r2: 110, dur: 0.7 });
  }

  // ------------------------------------------------------------ 6 ask: one or two?
  const tQ = cue('ask');
  tl.to(eye, { autoAlpha: 0, duration: 0.2 }, tQ - 0.15);
  const hQ = headline(T, '*1* OR *2*?', { y: 290, size: 130 });
  gsap.set(hQ, { autoAlpha: 0 });
  fx.in(tl, hQ, tQ - 0.05);
  ctx.sfx('pop', tQ - 0.05, { gain: 0.5 });

  // ------------------------------------------------------------ 7 most: the two blur into one
  const tM = cue('most:blur') - 0.1;
  fx.out(tl, hQ, cue('most') - 0.1);
  tl.to([dA, dB], { attr: { fill: C.mute, r: 11 }, duration: 0.3 }, tM);
  tl.fromTo(felt, { opacity: 0, attr: { r: 60 } }, { opacity: 1, attr: { r: 165 }, duration: 0.6, ease: 'power2.out', immediateRender: false }, tM);
  ctx.sfx('rise', tM - 0.2, { gain: 0.4 });
  const tOne = cue('most:one') - 0.1;
  ringPulse(HAND0[0], HAND0[1], tOne, { r1: 120, r2: 230, dur: 0.6 });
  ctx.sfx('thud', tOne, { gain: 0.65 });
  const hOne = headline(T, 'FEELS LIKE *ONE*', { y: 300, size: 104 });
  gsap.set(hOne, { autoAlpha: 0 });
  fx.in(tl, hOne, cue('most.end') + 0.02);

  // ------------------------------------------------------------ 8 name
  const tN = cue('name');
  fx.out(tl, hOne, tN - 0.15);
  const kN = kicker(T, "IT'S CALLED", { y: 196 });
  const hN = headline(T, 'TWO-POINT\n*DISCRIMINATION*', { y: 300, size: 96 });
  gsap.set([kN, hN], { autoAlpha: 0 });
  fx.in(tl, kN, tN - 0.05);
  fx.words(tl, hN, cue('name:twopoint') - 0.1, { stagger: 0.12 });
  ctx.sfx('whoosh', tN - 0.05, { gain: 0.45 });

  // ------------------------------------------------------------ 9 tips: a few millimeters
  const tT = cue('tips');
  fx.out(tl, kN, tT - 0.15); fx.out(tl, hN, tT - 0.15);
  tl.to([arm, hand, felt, dA, dB], { autoAlpha: 0, duration: 0.25 }, tT - 0.15);
  fx.out(tl, armLabel, tT - 0.15);
  ctx.sfx('swish', tT - 0.15, { gain: 0.45 });
  const row = (y, name) => {
    const g = svg('g', {}); stage.appendChild(g);
    g.append(
      svg('line', { x1: 150, y1: y + 5, x2: 930, y2: y + 5, stroke: SHADE, 'stroke-width': 120, 'stroke-linecap': 'round' }),
      svg('line', { x1: 150, y1: y, x2: 930, y2: y, stroke: name === 'tip' ? FING : SKIN, 'stroke-width': 110, 'stroke-linecap': 'round' }),
    );
    gsap.set(g, { svgOrigin: `540 ${y}`, autoAlpha: 0 });
    return g;
  };
  const Y1 = 560, Y2 = 930;
  const r1 = row(Y1, 'tip'), r2 = row(Y2, 'arm');
  const l1 = label(T, 'FINGERTIP', { x: 540, y: Y1 - 105, size: 50, color: C.cyan, cls: 't-display' });
  const l2 = label(T, 'FOREARM', { x: 540, y: Y2 - 105, size: 50, color: C.cyan, cls: 't-display' });
  const v1 = label(T, 'A FEW MM', { x: 540, y: Y1 + 105, size: 60, color: C.sun, cls: 't-display' });
  const v2 = label(T, 'OVER AN INCH', { x: 540, y: Y2 + 105, size: 60, color: C.sun, cls: 't-display' });
  gsap.set([l1, l2, v1, v2], { autoAlpha: 0 });
  const p1 = [svg('circle', { cx: 528, cy: Y1, r: 11, fill: C.sun, opacity: 0 }), svg('circle', { cx: 552, cy: Y1, r: 11, fill: C.sun, opacity: 0 })];
  const p2 = [svg('circle', { cx: 528, cy: Y2, r: 11, fill: C.sun, opacity: 0 }), svg('circle', { cx: 552, cy: Y2, r: 11, fill: C.sun, opacity: 0 })];
  over.append(...p1, ...p2);
  const tFt = cue('tips:fingertips') - 0.1;
  tl.fromTo(r1, { autoAlpha: 0, scale: 0.8 }, { autoAlpha: 1, scale: 1, duration: 0.35, ease: 'back.out(1.6)', immediateRender: false }, tFt);
  fx.in(tl, l1, tFt + 0.05);
  ctx.sfx('pop', tFt, { gain: 0.5 });
  const tSplit = cue('tips:split') - 0.1;
  tl.to(p1, { opacity: 1, duration: 0.15 }, tSplit);
  ringPulse(528, Y1, tSplit + 0.05, { r1: 16, r2: 60 }); ringPulse(552, Y1, tSplit + 0.05, { r1: 16, r2: 60 });
  ctx.sfx('tick', tSplit, { gain: 0.5 });
  const tMm = cue('tips:millimeters') - 0.1;
  fx.in(tl, v1, tMm);
  ctx.sfx('pop', tMm, { gain: 0.45, pitch: 3 });

  // ------------------------------------------------------------ 10 fore: over an inch
  const tFo = cue('fore:forearm') - 0.1;
  tl.fromTo(r2, { autoAlpha: 0, scale: 0.8 }, { autoAlpha: 1, scale: 1, duration: 0.35, ease: 'back.out(1.6)', immediateRender: false }, tFo);
  fx.in(tl, l2, tFo + 0.05);
  tl.to(p2, { opacity: 1, duration: 0.15 }, tFo + 0.2);
  ctx.sfx('pop', tFo, { gain: 0.5 });
  const tIn = cue('fore:apart') - 0.6;
  tl.to(p2[0], { attr: { cx: 330 }, duration: 0.6, ease: 'power3.inOut' }, tIn);
  tl.to(p2[1], { attr: { cx: 750 }, duration: 0.6, ease: 'power3.inOut' }, tIn);
  ctx.sfx('swish', tIn, { gain: 0.45 });
  const brk2 = svg('path', { d: `M330 ${Y2 - 80} l0 -18 L750 ${Y2 - 98} l0 18`, fill: 'none', stroke: C.sun, 'stroke-width': 8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', opacity: 0 });
  over.appendChild(brk2);
  const tInch = cue('fore:inch') - 0.1;
  fx.in(tl, v2, tInch);
  ctx.sfx('thud', tInch, { gain: 0.55 });

  // ------------------------------------------------------------ 11–13 dense / sparse / both
  const tD = cue('dense');
  tl.to([r1, r2, ...p1, ...p2], { autoAlpha: 0, duration: 0.25 }, tD - 0.15);
  [l1, l2, v1, v2].forEach((n) => fx.out(tl, n, tD - 0.15));
  ctx.sfx('whoosh', tD - 0.15, { gain: 0.4 });
  const PY = 820, PW = 400, PH = 560;
  const panelG = (cx, fill) => {
    const g = svg('g', {}); stage.appendChild(g);
    g.append(svg('rect', { x: cx - PW / 2, y: PY - PH / 2, width: PW, height: PH, rx: 60, fill }));
    gsap.set(g, { svgOrigin: `${cx} ${PY}`, autoAlpha: 0 });
    return g;
  };
  const LX = 300, RX = 780;
  const pL = panelG(LX, FING), pR = panelG(RX, SKIN);
  const hL = label(T, 'LIPS &amp;\nFINGERTIPS', { x: LX, y: PY - PH / 2 - 85, size: 46, color: C.cyan, cls: 't-display' });
  const hR = label(T, 'FOREARM', { x: RX, y: PY - PH / 2 - 60, size: 46, color: C.cyan, cls: 't-display' });
  gsap.set([hL, hR], { autoAlpha: 0 });
  // tiny patches: a 7 x 10 grid
  const tiny = [];
  for (let r = 0; r < 10; r++) for (let c = 0; c < 7; c++) {
    const x = LX - 150 + c * 50, y = PY - 228 + r * 50.5;
    const n = svg('circle', { cx: x, cy: y, r: 21, fill: 'rgba(61,220,255,.12)', stroke: C.cyan, 'stroke-width': 3, opacity: 0 });
    over.appendChild(n); tiny.push({ n, x, y });
  }
  // wide patches: 2 x 3
  const wide = [];
  for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) {
    const x = RX - 92 + c * 184, y = PY - 180 + r * 180;
    const n = svg('circle', { cx: x, cy: y, r: 86, fill: 'rgba(61,220,255,.12)', stroke: C.cyan, 'stroke-width': 4, opacity: 0 });
    over.appendChild(n); wide.push({ n, x, y });
  }
  tl.fromTo(pL, { autoAlpha: 0, scale: 0.85 }, { autoAlpha: 1, scale: 1, duration: 0.35, ease: 'back.out(1.5)', immediateRender: false }, tD);
  fx.in(tl, hL, tD + 0.05);
  ctx.sfx('pop', tD, { gain: 0.5 });
  const tPk = cue('dense:packed') - 0.1;
  tiny.forEach((p, i) => tl.to(p.n, { opacity: 1, duration: 0.12 }, tPk + (i % 7) * 0.03 + Math.floor(i / 7) * 0.04));
  ctx.sfx('shimmer', tPk, { gain: 0.4 });
  fx.pulse(tl, pL, cue('dense:tiny') - 0.1, { scale: 1.04 });
  const tSp = cue('sparse');
  tl.fromTo(pR, { autoAlpha: 0, scale: 0.85 }, { autoAlpha: 1, scale: 1, duration: 0.35, ease: 'back.out(1.5)', immediateRender: false }, tSp - 0.05);
  fx.in(tl, hR, tSp);
  ctx.sfx('pop', tSp - 0.05, { gain: 0.5 });
  const tSparse = cue('sparse:sparse') - 0.1;
  wide.forEach((p, i) => tl.fromTo(p.n, { opacity: 0, attr: { r: 30 } }, { opacity: 1, attr: { r: 86 }, duration: 0.3, ease: 'back.out(1.6)', immediateRender: false }, tSparse + i * 0.08));
  ctx.sfx('tick', tSparse, { gain: 0.45 });
  fx.pulse(tl, pR, cue('sparse:wide') - 0.1, { scale: 1.04 });
  // both: two fingertip dots, 100 px apart, on each panel
  const BG = 50, BY = PY;
  const tB = cue('both:fingers') - 0.15;
  const WX = wide[2].x, WY = wide[2].y;            // one wide patch, middle row left
  const bd = [LX - BG, LX + BG, WX - BG, WX + BG].map((x) => { const c = svg('circle', { cx: x, cy: BY - 120, r: 16, fill: C.sun, opacity: 0 }); over.appendChild(c); return c; });
  tl.fromTo(bd, { opacity: 0, attr: { cy: BY - 120 } }, { opacity: 1, attr: { cy: BY }, duration: 0.3, ease: 'power3.out', immediateRender: false }, tB);
  ctx.sfx('tick', tB + 0.3, { gain: 0.5 });
  // which patches light up
  const near = (list, x, y) => list.reduce((b, p) => (Math.hypot(p.x - x, p.y - y) < Math.hypot(b.x - x, b.y - y) ? p : b));
  const litL = [near(tiny, LX - BG, BY), near(tiny, LX + BG, BY)];
  const litR = near(wide, WX, WY);
  const tLit = cue('both:one') - 0.1;
  tl.to(litL.map((p) => p.n), { attr: { fill: 'rgba(255,210,63,.75)', stroke: C.sun }, duration: 0.2 }, tB + 0.35);
  tl.to(litR.n, { attr: { fill: 'rgba(255,210,63,.6)', stroke: C.sun }, duration: 0.2 }, tLit);
  const n2 = headline(T, '*2*', { x: LX, y: PY + PH / 2 + 30, size: 110 });
  const n1 = headline(T, '*1*', { x: RX, y: PY + PH / 2 + 30, size: 110 });
  gsap.set([n2, n1], { autoAlpha: 0 });
  fx.in(tl, n2, tB + 0.35);
  fx.in(tl, n1, tLit);
  ringPulse(litR.x, litR.y, tLit, { r1: 90, r2: 170, dur: 0.6 });
  ctx.sfx('thud', tLit, { gain: 0.6 });

  // ------------------------------------------------------------ 14 map: Lobe's touch map
  const tMp = cue('map');
  tl.to([pL, pR, ...tiny.map((p) => p.n), ...wide.map((p) => p.n), ...bd], { autoAlpha: 0, duration: 0.25 }, tMp - 0.15);
  [hL, hR, n1, n2].forEach((n) => fx.out(tl, n, tMp - 0.15));
  ctx.sfx('swish', tMp - 0.15, { gain: 0.45 });
  const lobe = Lobe(M, { x: 540, y: 1000, size: 250, shadow: false });
  lobe.idle(ctx, { amp: 4, speed: 1.4 });
  gsap.set(lobe, { autoAlpha: 0 });
  fx.in(tl, lobe, tMp, { from: 0.4, y: 0 });
  ctx.sfx('pop', tMp, { gain: 0.55 });
  const kM = kicker(T, "YOUR BRAIN'S TOUCH MAP", { y: 470 });
  gsap.set(kM, { autoAlpha: 0 });
  fx.in(tl, kM, tMp + 0.1);
  const CX = 540, CY = 1000, R = 310;
  const pt = (a, r = R) => [CX + r * Math.cos(a * Math.PI / 180), CY + r * Math.sin(a * Math.PI / 180)];
  const arc = (a0, a1, color) => {
    const [x0, y0] = pt(a0), [x1, y1] = pt(a1);
    const p = svg('path', { d: `M${x0.toFixed(1)} ${y0.toFixed(1)} A${R} ${R} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`, fill: 'none', stroke: color, 'stroke-width': 86, opacity: 0 });
    stage.appendChild(p); return p;
  };
  // left to right: leg, back, arm (sliver), hand (huge), lips (huge)
  const SEG = [['LEG', 16, C.mute], ['BACK', 12, C.mute], ['ARM', 7, C.cyan], ['HAND', 66, C.sun], ['LIPS', 75, C.sun]];
  let a = 182; const segs = [];
  for (const [name, span, color] of SEG) {
    const p = arc(a, a + span - 2, color);
    const [lx, ly] = pt(a + (span - 2) / 2, R + (span > 30 ? 0 : 92));
    const lab = label(T, name, { x: lx, y: ly, size: span > 30 ? 52 : 36, color: span > 30 ? C.ink : (color === C.cyan ? C.cyan : C.paper), cls: 't-display' });
    gsap.set(lab, { autoAlpha: 0 });
    segs.push({ name, p, lab, mid: a + (span - 2) / 2 });
    a += span;
  }
  const seg = (n) => segs.find((s) => s.name === n);
  const tSm = tMp + 0.35;
  for (const s of segs.filter((s) => s.name === 'LEG' || s.name === 'BACK' || s.name === 'ARM')) {
    tl.set(s.p, { opacity: 1 }, tSm); fx.draw(tl, s.p, tSm, 0.3); fx.in(tl, s.lab, tSm + 0.15);
  }
  const tHuge = cue('map:huge') - 0.15;
  for (const s of [seg('HAND'), seg('LIPS')]) { tl.set(s.p, { opacity: 1 }, tHuge); fx.draw(tl, s.p, tHuge, 0.45); fx.in(tl, s.lab, tHuge + 0.3); }
  ctx.sfx('rise', tHuge - 0.1, { gain: 0.4 });
  lobe.lookTo(tl, tHuge, 0.8, -0.8, 0.25);
  lobe.surprise(tl, tHuge + 0.2, 0.4);
  const tTiny = cue('map:tiny') - 0.1;
  const [ax, ay] = pt(seg('ARM').mid);
  ringPulse(ax, ay, tTiny, { color: C.cyan, r1: 40, r2: 120 });
  ringPulse(ax, ay, tTiny + 0.18, { color: C.cyan, r1: 40, r2: 120 });
  ctx.sfx('tick', tTiny, { gain: 0.5 });
  lobe.lookTo(tl, tTiny, -0.9, -0.5, 0.25);
  lobe.squint(tl, tTiny + 0.1, 0.5);

  // ------------------------------------------------------------ 15 line
  const tLn = cue('line');
  fx.out(tl, kM, tLn - 0.15);
  const hLn = headline(T, 'YOUR BRAIN SPENDS ITS TOUCH\nON YOUR *FACE* AND *HANDS*', { y: 300, size: 72 });
  gsap.set(hLn, { autoAlpha: 0 });
  fx.words(tl, hLn, tLn - 0.05, { stagger: 0.07 });
  ctx.sfx('whoosh', tLn - 0.1, { gain: 0.45 });
  lobe.lookTo(tl, cue('line:face') - 0.1, 0.9, -0.6, 0.25);
  lobe.blink(tl, cue('line:hands') + 0.1);
  for (const s of [seg('HAND'), seg('LIPS')]) fx.pulse(tl, s.lab, cue('line:face') - 0.1, { scale: 1.15 });

  // ------------------------------------------------------------ 16 loop back to frame 0
  const tLp = cue('loop');
  fx.out(tl, hLn, tLp - 0.15);
  fx.out(tl, lobe, tLp - 0.1);
  tl.to(segs.map((s) => s.p), { opacity: 0, duration: 0.25 }, tLp - 0.1);
  segs.forEach((s) => fx.out(tl, s.lab, tLp - 0.1));
  ctx.sfx('whoosh', tLp - 0.1, { gain: 0.45 });
  const tBack = Math.min(tLp + 0.15, END - 1.0);
  // reset the frame-0 objects while hidden, then bring them back
  tl.set(hand, { x: HAND0[0] + 260, y: HAND0[1] - 200 }, tBack - 0.01);
  tl.set([dA, dB], { attr: { fill: C.sun, r: 17, cy: HAND0[1] } }, tBack - 0.01);
  tl.set(dA, { attr: { cx: HAND0[0] - GAP } }, tBack - 0.01);
  tl.set(dB, { attr: { cx: HAND0[0] + GAP } }, tBack - 0.01);
  tl.set(felt, { autoAlpha: 0 }, tBack - 0.01);
  tl.to(arm, { autoAlpha: 1, duration: 0.3 }, tBack);
  tl.to(hand, { autoAlpha: 1, x: HAND0[0], y: HAND0[1], duration: 0.5, ease: 'power3.out' }, tBack);
  tl.to([dA, dB], { autoAlpha: 1, duration: 0.1 }, tBack + 0.45);
  tl.fromTo(h1, { autoAlpha: 0, scale: 0.92 }, { autoAlpha: 1, scale: 1, y: 262, duration: 0.35, ease: 'power3.out', immediateRender: false }, Math.min(tLp + 0.3, END - 0.5));
}
