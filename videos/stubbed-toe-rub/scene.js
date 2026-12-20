// Rubbing a stubbed toe: touch signals help close a pain "gate" in the spine (gate control theory).
// Format "why-you". Flat schematic foot, leg and hands (no faces, no real people). No references on screen.
// Storyboard (stage x 70–1010, y 290–1200; captions ~1310):
//  1 hook      frame 0: "YOUR BRAIN *BLOCKS* PAIN / EVERY TIME YOU *RUB* IT" + a flat leg and foot, the big toe against a
//              bedpost, a coral impact star on the toe, a hand on the toe rubbing (side to side). Star shrinks a little
//              on "blocks", pulses on "rub".
//  2 moment    headline out; the hand lifts away, the foot pulls back and kicks the post on "stub" (thud, big star);
//              on "grabs" the hand swoops back onto the toe; on "rubs" it rubs again and the star shrinks.
//  3 test      the foot scene clears; a big flat back of a hand, fingers up. Kicker "TRY IT NOW", headline
//              "PINCH THE BACK / OF YOUR HAND" (captions off); two fingertips pinch a spot, a small coral star.
//  4 pinch     silent hold: the star throbs.
//  5 rub       headline "NOW RUB NEXT / TO THE PINCH" (captions off); a yellow circling arrow beside the pinch.
//  6 rubbing   silent hold: the arrow keeps circling.
//  7 dull      the coral star shrinks and dims; rings.
//  8 why       hand out; "SO WHY DOES / RUBBING WORK?" (captions off); Lobe ("your brain") pops in.
//  9 two       the diagram: a toe star at the bottom, the spine block in the middle ("SPINE"), Lobe on top.
// 10 pain      a thin coral lane draws toe -> spine -> brain; slow coral dots crawl up; "PAIN / THIN, SLOW" (captions off).
// 11 touch     a thick yellow lane toe -> spine; fast yellow dots; "TOUCH / THICK, FAST" (captions off).
// 12 gate      the gate in the spine block pulses, doors appear (open); ring.
// 13 crowd     yellow dots stream in densely, the doors slide shut; most coral dots stop at the gate; Lobe relaxes.
// 14 study     diagram out; kicker "IN ONE STUDY"; a patch of skin with a sore spot, yellow touch dots around it;
//              a "PAIN FELT" meter drops on "lowered".
// 15 name      headline "THE GATE / CONTROL THEORY" (captions off), the gate doors snap shut once more.
// 16 line      "THAT GRAB ISN'T / JUST COMFORT" (captions off); the foot scene returns, the hand grabs the toe.
// 17 loop      the hand rubs, the star is back, the opening headline returns: the last frame equals frame 0.
import { background, headline, label, kicker, fx, canvas, Lobe, panel, C, svg, clamp } from '/engine/js/kit.js';

export const tail = 0.35;
export const thumbAt = 0;
export const thumb = { line: 'STUBBED TOE?\nYOU *RUB* IT. WHY?' };
export const captionPos = { y: 1310, yQuiet: 1290 };

const LEG = '#3E4B8C', HAND = '#5468FF', POST = '#33407A', POST2 = '#222B5C';
const TOE = [778, 1108];
const P_FOOT = 'M350 990 C350 1080 360 1142 430 1142 L742 1142 C784 1142 796 1112 772 1090 C712 1058 572 1040 490 980 Z';

function star(n, r1, r2) {
  const p = [];
  for (let i = 0; i < n * 2; i++) { const a = (i / (n * 2)) * Math.PI * 2 - Math.PI / 2, r = i % 2 ? r2 : r1; p.push(`${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`); }
  return 'M' + p.join(' L') + ' Z';
}
function hitStar(root, x, y, s = 1) {
  const g = svg('g', {}, [svg('path', { d: star(9, 62, 34), fill: C.coral }), svg('path', { d: star(9, 30, 17), fill: C.sun })]);
  root.appendChild(g);
  gsap.set(g, { svgOrigin: '0 0', x, y, scale: s });
  return g;
}
function ringAt(root, x, y, color = C.sun) {
  const c = svg('circle', { cx: x, cy: y, r: 20, fill: 'none', stroke: color, 'stroke-width': 7, opacity: 0 });
  root.appendChild(c); return c;
}
function ringPulse(tl, c, at, { r1 = 30, r2 = 110, dur = 0.55 } = {}) {
  tl.fromTo(c, { attr: { r: r1 }, opacity: 0.95 }, { attr: { r: r2 }, opacity: 0, duration: dur, ease: 'power2.out', immediateRender: false }, at);
}
const limb = (x1, y1, x2, y2, w, color) => svg('line', { x1, y1, x2, y2, stroke: color, 'stroke-width': w, 'stroke-linecap': 'round' });

// a stream of dots along a path: one every `period` seconds from t0 to t1, each taking `travel` seconds.
// stopAt(spawn) -> fraction of the path where that dot stops and fades (1 = all the way).
function stream(ctx, root, d, { t0, t1, period, travel, color, r, stopAt = () => 1, fadeOut = 1e9, n = 40 }) {
  const path = svg('path', { d, fill: 'none', stroke: 'none' }); root.appendChild(path);
  const len = path.getTotalLength();
  const dots = Array.from({ length: n }, () => { const c = svg('circle', { r, fill: color, opacity: 0 }); root.appendChild(c); return c; });
  ctx.onFrame((t) => {
    const fade = clamp((fadeOut - t) / 0.3 + 1, 0, 1);
    const k0 = Math.max(0, Math.floor((t - t0 - travel) / period));
    dots.forEach((dot, i) => {
      const k = k0 + i, spawn = t0 + k * period;
      if (spawn > t1 || spawn > t) { dot.setAttribute('opacity', 0); return; }
      const u = (t - spawn) / travel, stop = stopAt(spawn);
      if (u < 0 || u > stop + 0.04) { dot.setAttribute('opacity', 0); return; }
      const p = path.getPointAtLength(Math.min(u, stop) * len);
      dot.setAttribute('cx', p.x.toFixed(1)); dot.setAttribute('cy', p.y.toFixed(1));
      const o = Math.min(1, u * 12, (stop + 0.04 - u) * 25) * fade;
      dot.setAttribute('opacity', clamp(o).toFixed(3));
    });
  });
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  const END = ctx.dur + tail;
  background(ctx, { glowA: C.violet, glowB: C.coral });
  const stage = canvas(ctx.layer('main', 10));
  const M = ctx.layer('mid', 15);
  const over = canvas(ctx.layer('overlay', 20));
  const T = ctx.layer('text', 25);

  // ---------------------------------------------------------- the foot scene (frame 0)
  const footScene = svg('g', {}); stage.appendChild(footScene);
  footScene.appendChild(svg('rect', { x: 60, y: 1142, width: 960, height: 12, rx: 6, fill: C.line }));
  footScene.appendChild(svg('rect', { x: 790, y: 740, width: 96, height: 404, rx: 12, fill: POST }));
  footScene.appendChild(svg('rect', { x: 760, y: 700, width: 330, height: 56, rx: 14, fill: POST2 }));
  const foot = svg('g', {}); footScene.appendChild(foot);
  foot.appendChild(limb(-60, 520, 410, 1000, 128, LEG));
  foot.appendChild(svg('path', { d: P_FOOT, fill: LEG }));
  const toeStar = hitStar(footScene, TOE[0], TOE[1], 1);
  // the hand: forearm from the upper right, palm on the toe, fingers curling over it
  const hand = svg('g', {}); footScene.appendChild(hand);
  const handIn = svg('g', {}); hand.appendChild(handIn);
  handIn.appendChild(limb(1130, 560, 760, 960, 100, HAND));
  handIn.appendChild(svg('ellipse', { cx: 716, cy: 1012, rx: 78, ry: 60, fill: HAND }));
  for (const [x1, y1, x2, y2] of [[660, 990, 608, 1050], [672, 1020, 626, 1080], [690, 1046, 650, 1100], [712, 1062, 686, 1112]]) handIn.appendChild(limb(x1, y1, x2, y2, 34, HAND));
  handIn.appendChild(limb(770, 1000, 800, 1060, 32, HAND));

  // rubbing: side-to-side wobble of the hand while `rubOn` is 1 (offset is 0 at t = 0 and at the end)
  const rubWin = [];   // [start, end] windows
  ctx.onFrame((t) => {
    let a = 0;
    for (const [s, e] of rubWin) a = Math.max(a, clamp((t - s) / 0.15) * clamp((e - t) / 0.15));
    const off = a * 16 * Math.sin(2 * Math.PI * 2.4 * t);
    handIn.setAttribute('transform', `translate(${off.toFixed(2)} ${(off * -0.35).toFixed(2)})`);
  });

  const h1 = headline(T, 'YOUR BRAIN *BLOCKS* PAIN\nEVERY TIME YOU *RUB* IT', { y: 262, size: 88 });

  // ---------------------------------------------------------- 1 hook
  rubWin.push([-1, cue('hook.end') + 0.1]);
  tl.to(toeStar, { scale: 0.8, duration: 0.3, ease: 'power2.out' }, cue('hook:blocks') - 0.1);
  ctx.sfx('pop', cue('hook:blocks') - 0.1, { gain: 0.45, pitch: -3 });
  ringPulse(tl, ringAt(over, ...TOE), cue('hook:rub') - 0.12, { r1: 50, r2: 150 });
  ctx.sfx('tick', cue('hook:rub') - 0.12, { gain: 0.5 });

  // ---------------------------------------------------------- 2 moment: the stub, the grab
  const tM = cue('moment');
  fx.out(tl, h1, tM - 0.2);
  tl.to(hand, { x: 260, y: -260, opacity: 0, duration: 0.3, ease: 'power2.in' }, tM - 0.1);
  tl.to(toeStar, { opacity: 0, scale: 0.5, duration: 0.2 }, tM - 0.1);
  tl.to(foot, { x: -90, duration: 0.4, ease: 'power2.out' }, tM);
  const tStub = cue('moment:stub') - 0.12;
  tl.to(foot, { x: 0, duration: 0.13, ease: 'power3.in' }, Math.max(tM + 0.42, tStub));
  const tHit = Math.max(tM + 0.55, tStub + 0.13);
  tl.fromTo(toeStar, { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1.25, duration: 0.28, ease: 'back.out(2.4)', immediateRender: false }, tHit);
  tl.to(footScene, { x: 8, duration: 0.05, yoyo: true, repeat: 3, ease: 'sine.inOut' }, tHit);
  tl.set(footScene, { x: 0 }, tHit + 0.22);
  ctx.sfx('thud', tHit, { gain: 1 });
  ringPulse(tl, ringAt(over, ...TOE), tHit, { r1: 60, r2: 180 });
  const tGrab = cue('moment:grabs') - 0.15;
  tl.fromTo(hand, { x: 260, y: -260, opacity: 0 }, { x: 0, y: 0, opacity: 1, duration: 0.3, ease: 'power3.out', immediateRender: false }, tGrab);
  ctx.sfx('swish', tGrab, { gain: 0.5 });
  const tRubs = cue('moment:rubs') - 0.1;
  rubWin.push([tRubs, cue('test') - 0.1]);
  tl.to(toeStar, { scale: 0.85, duration: 0.4 }, tRubs);
  ctx.sfx('pop', tRubs, { gain: 0.4, pitch: 2 });

  // ---------------------------------------------------------- 3–7 test: pinch, rub, dull
  const tT = cue('test');
  tl.to(footScene, { opacity: 0, duration: 0.25 }, tT - 0.2);
  ctx.sfx('whoosh', tT - 0.15, { gain: 0.5 });
  const big = svg('g', {}); stage.appendChild(big);
  // back of a left hand, fingers up, thumb to the right
  big.appendChild(svg('rect', { x: 420, y: 930, width: 250, height: 320, rx: 60, fill: HAND }));          // wrist
  big.appendChild(svg('rect', { x: 350, y: 620, width: 380, height: 380, rx: 110, fill: HAND }));         // back of the hand
  for (const [x, top] of [[400, 520], [490, 470], [580, 480], [665, 540]]) big.appendChild(limb(x, 700, x, top, 76, HAND));
  big.appendChild(limb(720, 880, 840, 740, 74, HAND));                                                     // thumb
  const knuckles = svg('g', { fill: 'none', stroke: '#6B7DFF', 'stroke-width': 6, 'stroke-linecap': 'round' });
  for (const x of [400, 490, 580, 665]) knuckles.appendChild(svg('path', { d: `M${x - 20} 690 Q${x} 678 ${x + 20} 690` }));
  big.appendChild(knuckles);
  gsap.set(big, { svgOrigin: '540 800', opacity: 0 });
  const PIN = [470, 830], RUB = [620, 830];
  const tipA = svg('ellipse', { cx: PIN[0], cy: PIN[1] - 70, rx: 34, ry: 26, fill: C.paper, opacity: 0 });
  const tipB = svg('ellipse', { cx: PIN[0], cy: PIN[1] + 70, rx: 34, ry: 26, fill: C.paper, opacity: 0 });
  const pinStar = hitStar(over, PIN[0], PIN[1], 0.6);
  gsap.set(pinStar, { opacity: 0 });
  over.append(tipA, tipB);
  over.appendChild(pinStar);   // the star sits on top of the fingertips
  // the circling rub arrow
  const rubArrow = svg('g', { opacity: 0 }, [
    svg('path', { d: 'M0 -70 A70 70 0 1 1 -66 -24', fill: 'none', stroke: C.sun, 'stroke-width': 14, 'stroke-linecap': 'round' }),
    svg('path', { d: 'M-90 -30 L-60 -6 L-52 -46 Z', fill: C.sun }),
  ]);
  over.appendChild(rubArrow);
  const tRub = cue('rub'), tDull = cue('dull');
  ctx.onFrame((t) => {
    const ang = (t - tRub) * 300;
    rubArrow.setAttribute('transform', `translate(${RUB[0]} ${RUB[1]}) rotate(${ang.toFixed(1)})`);
  });

  const kT = kicker(T, 'TRY IT NOW', { y: 196 });
  const hT = headline(T, 'PINCH THE *BACK*\nOF YOUR HAND', { y: 300, size: 92 });
  const hR = headline(T, 'NOW *RUB* NEXT\nTO THE PINCH', { y: 262, size: 96 });
  gsap.set([kT, hT, hR], { autoAlpha: 0 });
  fx.in(tl, kT, tT - 0.05);
  tl.fromTo(big, { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.35, ease: 'back.out(1.6)', immediateRender: false }, tT);
  const tPinch = cue('test:Pinch') - 0.1;
  fx.words(tl, hT, tPinch, { stagger: 0.07 });
  const tSq = cue('test:hand') - 0.05;
  tl.fromTo([tipA, tipB], { opacity: 0 }, { opacity: 1, duration: 0.2, immediateRender: false }, tPinch + 0.1);
  tl.to(tipA, { attr: { cy: PIN[1] - 34 }, duration: 0.18, ease: 'power3.in' }, tSq);
  tl.to(tipB, { attr: { cy: PIN[1] + 34 }, duration: 0.18, ease: 'power3.in' }, tSq);
  tl.fromTo(pinStar, { opacity: 0, scale: 0.2 }, { opacity: 1, scale: 0.6, duration: 0.25, ease: 'back.out(2.4)', immediateRender: false }, tSq + 0.16);
  ctx.sfx('pop', tSq + 0.16, { gain: 0.55, pitch: 3 });
  // hold: the sting throbs
  const tHold = cue('pinch');
  tl.to(pinStar, { scale: 0.72, duration: 0.3, yoyo: true, repeat: 3, ease: 'sine.inOut' }, tHold);
  // rub beside it
  fx.out(tl, kT, tRub - 0.2); fx.out(tl, hT, tRub - 0.2);
  fx.words(tl, hR, tRub - 0.05, { stagger: 0.07 });
  tl.to([tipA, tipB], { opacity: 0, duration: 0.2 }, tRub - 0.1);
  tl.set(pinStar, { scale: 0.6 }, tRub - 0.1);
  tl.fromTo(rubArrow, { opacity: 0 }, { opacity: 1, duration: 0.25, immediateRender: false }, cue('rub:rub') - 0.1);
  ctx.sfx('swish', cue('rub:rub') - 0.1, { gain: 0.45 });
  ringPulse(tl, ringAt(over, ...RUB), cue('rub:next') - 0.1, { r1: 40, r2: 130 });
  // dull
  fx.out(tl, hR, tDull - 0.2);
  tl.to(pinStar, { scale: 0.32, opacity: 0.45, duration: 0.6, ease: 'power2.out' }, cue('dull:sting') - 0.05);
  ringPulse(tl, ringAt(over, ...PIN, C.cyan), cue('dull:dulls') - 0.1, { r1: 30, r2: 120 });
  ctx.sfx('ding', cue('dull:dulls') - 0.1, { gain: 0.5 });

  // ---------------------------------------------------------- 8 why: Lobe arrives
  const tWhy = cue('why');
  tl.to([big, rubArrow, pinStar], { opacity: 0, duration: 0.25 }, tWhy - 0.2);
  const hW = headline(T, 'SO WHY DOES\n*RUBBING* WORK?', { y: 262, size: 96 });
  gsap.set(hW, { autoAlpha: 0 });
  fx.words(tl, hW, tWhy - 0.06, { stagger: 0.08 });
  ctx.sfx('whoosh', tWhy - 0.1, { gain: 0.5 });
  const LB = [540, 560];
  const lobe = Lobe(M, { x: LB[0], y: LB[1], size: 230, shadow: false });
  lobe.idle(ctx, { amp: 4, speed: 1.4 });
  gsap.set(lobe, { autoAlpha: 0 });
  fx.in(tl, lobe, tWhy + 0.3, { from: 0.4, y: 0 });
  ctx.sfx('pop', tWhy + 0.3, { gain: 0.6 });
  lobe.lookTo(tl, tWhy + 0.45, 0, 1, 0.25);

  // ---------------------------------------------------------- 9–13 the diagram
  const tTwo = cue('two');
  fx.out(tl, hW, tTwo - 0.2);
  const dia = svg('g', {}); stage.appendChild(dia);
  const GY = 830;                       // the gate's height
  const TOE2 = [540, 1150];
  const P_PAIN = `M${TOE2[0] - 30} ${TOE2[1] - 20} C360 1060 510 950 528 ${GY + 40} L540 ${GY} L540 ${LB[1] + 125}`;
  const P_PAIN_LO = `M${TOE2[0] - 30} ${TOE2[1] - 20} C360 1060 510 950 528 ${GY + 40}`;
  const P_PAIN_HI = `M528 ${GY + 40} L540 ${GY} L540 ${LB[1] + 125}`;
  const P_TOUCH = `M${TOE2[0] + 30} ${TOE2[1] - 20} C720 1060 570 950 556 ${GY + 34}`;
  const spine = svg('rect', { x: 170, y: GY - 60, width: 740, height: 120, rx: 32, fill: C.ink3 });
  const wallL = svg('rect', { x: 200, y: GY - 16, width: 306, height: 32, rx: 12, fill: C.line });
  const wallR = svg('rect', { x: 574, y: GY - 16, width: 306, height: 32, rx: 12, fill: C.line });
  const laneLo = svg('path', { d: P_PAIN_LO, fill: 'none', stroke: C.coral, 'stroke-width': 8, 'stroke-linecap': 'round', opacity: 0.55 });
  const laneHi = svg('path', { d: P_PAIN_HI, fill: 'none', stroke: C.coral, 'stroke-width': 8, 'stroke-linecap': 'round', opacity: 0.55 });
  const laneT = svg('path', { d: P_TOUCH, fill: 'none', stroke: C.sun, 'stroke-width': 24, 'stroke-linecap': 'round', opacity: 0.45 });
  const doorL = svg('rect', { x: 480, y: GY - 28, width: 36, height: 56, rx: 9, fill: C.cyan, opacity: 0 });
  const doorR = svg('rect', { x: 564, y: GY - 28, width: 36, height: 56, rx: 9, fill: C.cyan, opacity: 0 });
  dia.append(spine, laneLo, laneHi, laneT, wallL, wallR, doorL, doorR);
  const toe2 = hitStar(dia, TOE2[0], TOE2[1], 0.75);
  const lSpine = label(M, 'SPINE', { x: 290, y: GY - 100, size: 56, color: C.cyan, cls: 't-display' });
  const lToe = label(M, 'TOE', { x: 400, y: TOE2[1], size: 54, color: C.paper, cls: 't-display' });
  const lPain = headline(M, '_PAIN_', { x: 215, y: 985, size: 92, width: 300 });
  const lPain2 = label(M, 'THIN, SLOW', { x: 215, y: 1070, size: 48, color: C.paper, cls: 't-display' });
  const lTouch = headline(M, '*TOUCH*', { x: 860, y: 985, size: 92, width: 300 });
  const lTouch2 = label(M, 'THICK, FAST', { x: 860, y: 1070, size: 48, color: C.paper, cls: 't-display' });
  const diaNodes = [lSpine, lToe, lPain, lPain2, lTouch, lTouch2];
  gsap.set([laneLo, laneHi, laneT, spine, wallL, wallR, toe2], { opacity: 0 });
  gsap.set(diaNodes, { autoAlpha: 0 });
  tl.to([spine, wallL, wallR], { opacity: 1, duration: 0.3 }, tTwo);
  fx.in(tl, lSpine, cue('two:spine') - 0.12);
  ringPulse(tl, ringAt(over, 540, GY, C.cyan), cue('two:spine') - 0.12, { r1: 60, r2: 220 });
  tl.fromTo(toe2, { opacity: 0, scale: 0.2 }, { opacity: 1, scale: 0.75, duration: 0.3, ease: 'back.out(2.4)', immediateRender: false }, cue('two:signals') - 0.1);
  fx.in(tl, lToe, cue('two:signals') - 0.05);
  ctx.sfx('pop', cue('two:signals') - 0.1, { gain: 0.5 });
  ctx.sfx('swish', cue('two:race') - 0.1, { gain: 0.45 });
  lobe.lookTo(tl, cue('two:race'), 0, 1, 0.3);
  // a first quick run of both signals on "race"
  const tRace = cue('two:race') - 0.1;
  stream(ctx, over, P_TOUCH, { t0: tRace, t1: tRace + 0.3, period: 0.15, travel: 0.6, color: C.sun, r: 14, n: 6 });
  stream(ctx, over, P_PAIN_LO, { t0: tRace, t1: tRace + 0.3, period: 0.15, travel: 1.1, color: C.coral, r: 10, n: 6 });

  // pain: the thin, slow lane, toe -> spine -> brain
  const tP = cue('pain');
  tl.set([laneLo, laneHi], { opacity: 0.55 }, tP - 0.1);
  fx.draw(tl, laneLo, tP - 0.1, 0.5); fx.draw(tl, laneHi, tP + 0.35, 0.4);
  fx.in(tl, lPain, cue('pain:Pain') - 0.08);
  fx.in(tl, lPain2, cue('pain:thin') - 0.1);
  ctx.sfx('pop', cue('pain:Pain') - 0.08, { gain: 0.45, pitch: -2 });
  // the gate state over time: open (0) until the crowd, then closing to 0.8
  const tC = cue('crowd'), tClose = cue('crowd:close') - 0.1;
  const shut = (t) => clamp((t - tClose) / 0.5) * 0.85;
  const tStudy = cue('study');
  stream(ctx, over, P_PAIN, {
    t0: tP + 0.2, t1: tStudy - 1.2, period: 0.5, travel: 2.6, color: C.coral, r: 10, n: 8, fadeOut: tStudy - 0.2,
    // a pain dot reaches the gate at ~42% of its path; once the gate is shut, two in three stop there
    stopAt: (spawn) => (shut(spawn + 1.1) > 0.5 && Math.round((spawn - tP) / 0.5) % 3 !== 0 ? 0.42 : 1),
  });
  lobe.lookTo(tl, tP + 0.2, -0.2, 1, 0.3);
  lobe.squint(tl, cue('pain:slow'), 0.9, 0.6);

  // touch: the thick, fast lane, toe -> spine
  const tTo = cue('touch');
  tl.set(laneT, { opacity: 0.45 }, tTo - 0.1);
  fx.draw(tl, laneT, tTo - 0.1, 0.3);
  fx.in(tl, lTouch, cue('touch:Touch') - 0.08);
  fx.in(tl, lTouch2, cue('touch:thick') - 0.1);
  ctx.sfx('pop', cue('touch:Touch') - 0.08, { gain: 0.45, pitch: 3 });
  stream(ctx, over, P_TOUCH, { t0: tTo + 0.1, t1: tC - 0.1, period: 0.4, travel: 0.6, color: C.sun, r: 14, n: 6, fadeOut: tStudy - 0.2 });
  stream(ctx, over, P_TOUCH, { t0: tC, t1: tStudy - 0.7, period: 0.12, travel: 0.6, color: C.sun, r: 14, n: 10, fadeOut: tStudy - 0.2 });
  lobe.lookTo(tl, tTo + 0.1, 0.2, 1, 0.3);

  // gate: the doors appear, open
  const tG = cue('gate');
  fx.out(tl, lPain, tG - 0.15); fx.out(tl, lPain2, tG - 0.15); fx.out(tl, lTouch, tG - 0.15); fx.out(tl, lTouch2, tG - 0.15);
  const tGate = cue('gate:gate') - 0.1;
  tl.fromTo([doorL, doorR], { opacity: 0 }, { opacity: 1, duration: 0.2, immediateRender: false }, cue('gate:meet') - 0.1);
  gsap.set(spine, { svgOrigin: `540 ${GY}` });
  fx.pulse(tl, spine, tGate, { scale: 1.06 });
  ringPulse(tl, ringAt(over, 540, GY), tGate, { r1: 50, r2: 200 });
  ctx.sfx('ding', tGate, { gain: 0.5 });
  lobe.lookTo(tl, cue('gate:meet'), 0, 1, 0.3);

  // crowd: the doors slide shut, Lobe relaxes
  tl.to(doorL, { attr: { x: 505 }, duration: 0.45, ease: 'power3.out' }, tClose);
  tl.to(doorR, { attr: { x: 539 }, duration: 0.45, ease: 'power3.out' }, tClose);
  ctx.sfx('thud', tClose + 0.35, { gain: 0.7 });
  ctx.sfx('rise', tC, { gain: 0.3 });
  const tLess = cue('crowd:Less') - 0.1;
  lobe.lookTo(tl, tLess, 0, 0.3, 0.3);
  lobe.blink(tl, tLess + 0.2);
  tl.to(laneHi, { opacity: 0.18, duration: 0.4 }, tLess);
  ringPulse(tl, ringAt(over, ...LB, C.cyan), tLess, { r1: 130, r2: 240 });

  // ---------------------------------------------------------- 14 study: touch around a sore spot, pain felt drops
  tl.to(dia, { opacity: 0, duration: 0.25 }, tStudy - 0.2);
  fx.out(tl, lSpine, tStudy - 0.2); fx.out(tl, lToe, tStudy - 0.2);
  fx.out(tl, lobe, tStudy - 0.2);
  const kS = kicker(T, 'IN ONE STUDY', { y: 262 });
  gsap.set(kS, { autoAlpha: 0 });
  fx.in(tl, kS, tStudy - 0.05);
  ctx.sfx('whoosh', tStudy - 0.15, { gain: 0.45 });
  const SK = [380, 760];
  const skinP = panel(M, { x: SK[0], y: SK[1], w: 420, h: 420, fill: HAND, radius: 60 });
  const lab = canvas(ctx.layer('lab', 18));
  const sore = svg('circle', { cx: SK[0], cy: SK[1], r: 46, fill: C.coral });
  const soreGlow = svg('circle', { cx: SK[0], cy: SK[1], r: 80, fill: C.coral, opacity: 0.3 });
  lab.append(soreGlow, sore);
  const touches = [];
  for (let i = 0; i < 8; i++) {
    const a = i / 8 * Math.PI * 2;
    const d = svg('circle', { cx: SK[0] + Math.cos(a) * 140, cy: SK[1] + Math.sin(a) * 140, r: 22, fill: C.sun, opacity: 0 });
    lab.appendChild(d); touches.push(d);
  }
  const MX = 800, MY0 = 560, MY1 = 980;
  const track = svg('rect', { x: MX - 50, y: MY0, width: 100, height: MY1 - MY0, rx: 24, fill: C.ink3 });
  const fill = svg('rect', { x: MX - 50, y: MY0 + 50, width: 100, height: MY1 - MY0 - 50, rx: 24, fill: C.coral });
  lab.append(track, fill);
  const lFelt = label(M, 'PAIN FELT', { x: MX, y: MY1 + 60, size: 54, color: C.cyan, cls: 't-display' });
  const studyNodes = [skinP, lFelt];
  gsap.set(studyNodes, { autoAlpha: 0 });
  gsap.set([sore, soreGlow, track, fill], { opacity: 0 });
  fx.in(tl, skinP, tStudy + 0.05, { from: 0.6 });
  tl.to([sore, track, fill], { opacity: 1, duration: 0.25 }, tStudy + 0.15);
  tl.to(soreGlow, { opacity: 0.3, duration: 0.25 }, tStudy + 0.15);
  fx.in(tl, lFelt, tStudy + 0.25);
  const tSore = cue('study:sore') - 0.1;
  ringPulse(tl, ringAt(over, ...SK, C.coral), tSore, { r1: 50, r2: 140 });
  const tTouch = cue('study:touch') - 0.1;
  touches.forEach((d, i) => tl.fromTo(d, { opacity: 0, attr: { r: 6 } }, { opacity: 1, attr: { r: 22 }, duration: 0.25, ease: 'back.out(2.4)', immediateRender: false }, tTouch + i * 0.05));
  ctx.sfx('pop', tTouch, { gain: 0.5, pitch: 2 });
  const tLow = cue('study:lowered') - 0.1;
  tl.to(fill, { attr: { y: MY0 + 230, height: MY1 - MY0 - 230 }, duration: 0.6, ease: 'power3.out' }, tLow);
  tl.to(sore, { attr: { r: 30 }, duration: 0.5 }, tLow);
  tl.to(soreGlow, { opacity: 0.08, duration: 0.5 }, tLow);
  ctx.sfx('drop', tLow, { gain: 0.5 });
  ringPulse(tl, ringAt(over, MX, MY0 + 230, C.cyan), tLow + 0.3, { r1: 40, r2: 130 });

  // ---------------------------------------------------------- 15 name
  const tN = cue('name');
  fx.out(tl, kS, tN - 0.2);
  for (const n of studyNodes) fx.out(tl, n, tN - 0.2);
  tl.to([sore, soreGlow, track, fill, ...touches], { opacity: 0, duration: 0.2 }, tN - 0.2);
  const hN = headline(T, 'THE *GATE*\nCONTROL THEORY', { y: 560, size: 120 });
  gsap.set(hN, { autoAlpha: 0 });
  fx.words(tl, hN, cue('name') + 0.05, { stagger: 0.12 });
  ctx.sfx('thud', cue('name:gate') - 0.1, { gain: 0.7 });
  // a small gate under it, snapping shut
  const g2 = svg('g', {}); over.appendChild(g2);
  const g2L = svg('rect', { x: 330, y: 860, width: 180, height: 28, rx: 10, fill: C.line });
  const g2R = svg('rect', { x: 570, y: 860, width: 180, height: 28, rx: 10, fill: C.line });
  const g2dL = svg('rect', { x: 486, y: 852, width: 30, height: 44, rx: 8, fill: C.cyan });
  const g2dR = svg('rect', { x: 564, y: 852, width: 30, height: 44, rx: 8, fill: C.cyan });
  g2.append(g2L, g2R, g2dL, g2dR);
  gsap.set(g2, { opacity: 0 });
  tl.to(g2, { opacity: 1, duration: 0.25 }, cue('name:gate'));
  tl.to(g2dL, { attr: { x: 510 }, duration: 0.3, ease: 'power3.out' }, cue('name:theory') - 0.1);
  tl.to(g2dR, { attr: { x: 540 }, duration: 0.3, ease: 'power3.out' }, cue('name:theory') - 0.1);
  ctx.sfx('pop', cue('name:theory') + 0.1, { gain: 0.45 });

  // ---------------------------------------------------------- 16 line: back to the toe, the grab
  const tLn = cue('line');
  fx.out(tl, hN, tLn - 0.2);
  tl.to(g2, { opacity: 0, duration: 0.2 }, tLn - 0.2);
  const hL = headline(T, "THAT GRAB ISN'T\nJUST _COMFORT_", { y: 262, size: 96 });
  gsap.set(hL, { autoAlpha: 0 });
  fx.words(tl, hL, tLn - 0.05, { stagger: 0.07 });
  tl.set(hand, { x: 260, y: -260, opacity: 0 }, tLn - 0.2);
  tl.set(toeStar, { opacity: 1, scale: 1.2 }, tLn - 0.2);
  tl.to(footScene, { opacity: 1, duration: 0.3 }, tLn - 0.15);
  ctx.sfx('whoosh', tLn - 0.15, { gain: 0.5 });
  const tG2 = cue('line:grab') - 0.1;
  tl.to(hand, { x: 0, y: 0, opacity: 1, duration: 0.3, ease: 'power3.out' }, tG2);
  ctx.sfx('swish', tG2, { gain: 0.5 });

  // ---------------------------------------------------------- 17 loop back to frame 0
  const tL = cue('loop');
  rubWin.push([tL - 0.1, END - 0.02]);
  tl.to(toeStar, { scale: 1, duration: 0.3 }, tL);
  fx.out(tl, hL, Math.min(tL + 0.2, END - 0.7));
  tl.fromTo(h1, { autoAlpha: 0, scale: 0.92 }, { autoAlpha: 1, scale: 1, y: 262, duration: 0.35, ease: 'power3.out', immediateRender: false }, Math.min(tL + 0.4, END - 0.45));
  ctx.sfx('pop', cue('loop:works') - 0.1, { gain: 0.4 });
}
