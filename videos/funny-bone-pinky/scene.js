// Funny bone: a bump on the ulnar nerve at the elbow is felt in the little and ring fingers (projected sensation).
// Format "why-you". Flat schematic arm (no faces, no real people). No references on screen.
// Storyboard (stage x 70–1010, y 290–1200; captions ~1310):
//  1 hook      frame 0: "YOUR BRAIN FEELS AN / ELBOW BUMP IN YOUR / LITTLE FINGER" + a flat arm coming in from the left,
//              bent at the elbow, forearm resting on a table; a coral impact star at the elbow, the ring finger and
//              pinky glowing yellow with buzz lines. Star pulses on "bump", fingers pulse on "finger".
//  2 moment    the star and glow clear; the arm lifts and drops on "table": star + thud. On "jolt" a yellow zap runs
//              down the forearm; on "pinky" the two fingers light up, buzz lines, rings.
//  3 why       "SO WHY DO YOUR FINGERS BUZZ?" (captions off); Lobe ("your brain") pops in top left, looks at the
//              fingers, then squints at the elbow.
//  4 name      kicker "PEOPLE CALL IT" + "THE FUNNY BONE" (captions off); ring at the elbow; on "But" the headline
//              becomes "BUT IT'S NOT A BONE".
//  5 nerve     kicker "THE ULNAR NERVE"; rings on the pinky, then the ring finger; the nerve draws from the fingers
//              along the forearm, round the back of the elbow, up the arm and out to Lobe; Lobe blinks on "brain".
//  6 groove    a close-up panel (top right): skin, the nerve (yellow) sitting in the bone's groove; labels;
//              ring pulse at the elbow groove.
//  7 hit       in the panel a coral block presses the skin onto the nerve; the nerve squashes and turns coral;
//              star at the elbow again, the elbow part of the nerve glows coral.
//  8 rule      panel out; a signal travels from the elbow up the nerve to Lobe; Lobe squints ("can't tell");
//              on "every signal" a coral arrow from Lobe to the fingers, "THE FAR END" label, fingers flash.
//  9 study     kicker "IN ONE STUDY"; a thin cyan probe touches the nerve mid-forearm ("ZAPPED HERE"); signals run up
//              to Lobe; a yellow glow on the hand ("FELT HERE"); Lobe looks at the hand.
// 10 loop      study items and Lobe out, nerve fades; on "hit" the arm drops and the star returns; on "But" the
//              fingers glow and the headline returns: the last frame equals frame 0.
import { background, headline, label, kicker, fx, canvas, arrow, Lobe, panel, place, C, svg, clamp } from '/engine/js/kit.js';

export const tail = 0.35;
export const thumbAt = 0;
export const thumb = { line: 'YOU HIT YOUR ELBOW.\nWHY THE *PINKY*?' };
export const captionPos = { y: 1310, yQuiet: 1290 };

const ARMC = '#3E4B8C', TABLE = '#222B5C', TABLE_TOP = '#33407A', NERVE = C.paper;
const P_NERVE = 'M858 962 C835 948 805 940 770 936 L420 952 C340 958 300 985 266 970 C228 950 180 880 120 835 C70 798 58 720 110 650 C140 605 165 585 198 545';
const P_RING = 'M893 924 C860 928 820 934 790 938';
const P_ZAP = 'M266 970 C300 985 340 958 420 952 L770 936 C805 940 835 948 858 962';   // elbow -> pinky
const P_UP = 'M266 970 C228 950 180 880 120 835 C70 798 58 720 110 650 C140 605 165 585 198 545'; // elbow -> brain
const P_PROBE = 'M560 946 L420 952 C340 958 300 985 266 970 C228 950 180 880 120 835 C70 798 58 720 110 650 C140 605 165 585 198 545';
const ELBOW = [262, 984], GROOVE = [266, 970], PINKY = [858, 962], RINGF = [893, 924], FINGERS = [870, 945];
const LOBE = [200, 465];
const PANEL = { x: 712, y: 560, w: 500, h: 420 };

function star(n, r1, r2) {
  const p = [];
  for (let i = 0; i < n * 2; i++) { const a = (i / (n * 2)) * Math.PI * 2 - Math.PI / 2, r = i % 2 ? r2 : r1; p.push(`${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`); }
  return 'M' + p.join(' L') + ' Z';
}
function ringAt(root, x, y, color = C.sun) {
  const c = svg('circle', { cx: x, cy: y, r: 20, fill: 'none', stroke: color, 'stroke-width': 7, opacity: 0 });
  root.appendChild(c); return c;
}
function ringPulse(tl, c, at, { r1 = 30, r2 = 110, dur = 0.55 } = {}) {
  tl.fromTo(c, { attr: { r: r1 }, opacity: 0.95 }, { attr: { r: r2 }, opacity: 0, duration: dur, ease: 'power2.out', immediateRender: false }, at);
}
// a dot that rides a (hidden) path between t0 and t1
function rider(ctx, root, d, t0, t1, { color = C.sun, r = 13, count = 1, gap = 0.3 } = {}) {
  const path = svg('path', { d, fill: 'none', stroke: 'none' }); root.appendChild(path);
  const len = path.getTotalLength();
  const dots = Array.from({ length: count }, () => { const c = svg('circle', { r, fill: color, opacity: 0 }); root.appendChild(c); return c; });
  const span = t1 - t0;
  ctx.onFrame((t) => {
    dots.forEach((dot, i) => {
      const u = (t - t0 - i * gap) / span;
      if (u < 0 || u > 1) { dot.setAttribute('opacity', 0); return; }
      const p = path.getPointAtLength(u * len);
      dot.setAttribute('cx', p.x.toFixed(1)); dot.setAttribute('cy', p.y.toFixed(1));
      dot.setAttribute('opacity', Math.min(1, u * 10, (1 - u) * 10).toFixed(3));
    });
  });
  return dots;
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  const END = ctx.dur + tail;
  background(ctx, { glowA: C.violet, glowB: C.cyan });
  const stage = canvas(ctx.layer('main', 10));
  const M = ctx.layer('mid', 15);
  const over = canvas(ctx.layer('overlay', 20));
  const T = ctx.layer('text', 25);

  // ---------------------------------------------------------- the table and the arm (frame 0)
  stage.appendChild(svg('rect', { x: 236, y: 985, width: 900, height: 205, rx: 18, fill: TABLE }));
  stage.appendChild(svg('rect', { x: 236, y: 985, width: 900, height: 16, rx: 8, fill: TABLE_TOP }));
  const arm = svg('g', {}); stage.appendChild(arm);
  const limb = (x1, y1, x2, y2, w, color = ARMC) => svg('line', { x1, y1, x2, y2, stroke: color, 'stroke-width': w, 'stroke-linecap': 'round' });
  arm.appendChild(limb(-90, 640, 300, 930, 124));                       // upper arm (shoulder off stage)
  arm.appendChild(limb(300, 930, 720, 900, 104));                       // forearm
  arm.appendChild(svg('circle', { cx: 785, cy: 900, r: 66, fill: ARMC })); // palm
  const FING = { thumb: [770, 850, 800, 778], index: [820, 866, 893, 832], middle: [830, 888, 905, 880], ring: [825, 910, 893, 924], pinky: [810, 930, 858, 962] };
  for (const k of Object.keys(FING)) arm.appendChild(limb(...FING[k], k === 'pinky' ? 32 : 36));
  // the glow on the ring finger and pinky (on at frame 0)
  const glow = svg('g', {}, [limb(...FING.ring, 36, C.sun), limb(...FING.pinky, 32, C.sun)]);
  arm.appendChild(glow);
  const buzz = svg('g', { stroke: C.sun, 'stroke-width': 8, 'stroke-linecap': 'round', fill: 'none' });
  for (const [x, y, a] of [[858, 962, 20], [858, 962, 65], [893, 924, -15]]) {
    const r = a * Math.PI / 180, x1 = x + Math.cos(r) * 34, y1 = y + Math.sin(r) * 34, x2 = x + Math.cos(r) * 62, y2 = y + Math.sin(r) * 62;
    const nx = -Math.sin(r) * 7, ny = Math.cos(r) * 7, mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
    buzz.appendChild(svg('path', { d: `M${x1.toFixed(1)} ${y1.toFixed(1)} L${(mx + nx).toFixed(1)} ${(my + ny).toFixed(1)} L${(mx - nx).toFixed(1)} ${(my - ny).toFixed(1)} L${x2.toFixed(1)} ${y2.toFixed(1)}` }));
  }
  arm.appendChild(buzz);
  // the nerve (hidden until drawn)
  const nerve = svg('path', { d: P_NERVE, fill: 'none', stroke: NERVE, 'stroke-width': 10, 'stroke-linecap': 'round', opacity: 0 });
  const nerveRing = svg('path', { d: P_RING, fill: 'none', stroke: NERVE, 'stroke-width': 8, 'stroke-linecap': 'round', opacity: 0 });
  const elbowGlow = svg('path', { d: 'M420 952 C340 958 300 985 266 970 C228 950 200 910 180 880', fill: 'none', stroke: C.coral, 'stroke-width': 16, 'stroke-linecap': 'round', opacity: 0 });
  arm.append(nerve, nerveRing, elbowGlow);
  // the impact star at the elbow (on at frame 0)
  const hitStar = svg('g', {}, [svg('path', { d: star(9, 62, 34), fill: C.coral }), svg('path', { d: star(9, 30, 17), fill: C.sun })]);
  arm.appendChild(hitStar);
  gsap.set(hitStar, { svgOrigin: '0 0', x: ELBOW[0], y: ELBOW[1], scale: 1 });

  const h1 = headline(T, 'YOUR BRAIN FEELS AN\nELBOW BUMP IN YOUR\n*LITTLE* *FINGER*', { y: 262, size: 84 });

  // ---------------------------------------------------------- 1 hook
  fx.pulse(tl, hitStar, cue('hook:bump') - 0.1, { scale: 1.2 });
  ctx.sfx('pop', cue('hook:bump') - 0.1, { gain: 0.5, pitch: -3 });
  const rP = ringAt(over, ...FINGERS);
  ringPulse(tl, rP, cue('hook:finger') - 0.12, { r1: 50, r2: 140 });
  tl.fromTo(buzz, { opacity: 1 }, { opacity: 0.3, duration: 0.12, yoyo: true, repeat: 3, immediateRender: false }, cue('hook:finger') - 0.1);
  ctx.sfx('tick', cue('hook:finger') - 0.12, { gain: 0.5 });

  // ---------------------------------------------------------- 2 moment: the clip, the zap
  const tM = cue('moment');
  tl.to([hitStar, glow, buzz], { opacity: 0, duration: 0.2 }, tM - 0.15);
  tl.to(arm, { y: -60, duration: 0.45, ease: 'power2.out' }, tM - 0.05);
  const tTable = cue('moment:table') - 0.12;
  tl.to(arm, { y: 0, duration: 0.14, ease: 'power3.in' }, tTable);
  tl.fromTo(hitStar, { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.28, ease: 'back.out(2.4)', immediateRender: false }, tTable + 0.12);
  tl.to(arm, { x: -8, duration: 0.05, yoyo: true, repeat: 3, ease: 'sine.inOut' }, tTable + 0.14);
  tl.set(arm, { x: 0 }, tTable + 0.36);
  ctx.sfx('thud', tTable + 0.12, { gain: 1 });
  const tJolt = cue('moment:jolt') - 0.1, tPinky = cue('moment:pinky') - 0.1;
  rider(ctx, arm, P_ZAP, tJolt, Math.max(tJolt + 0.5, tPinky), { color: C.sun, r: 15, count: 3, gap: 0.08 });
  ctx.sfx('swish', tJolt, { gain: 0.55, pitch: 4 });
  tl.to(glow, { opacity: 1, duration: 0.12 }, tPinky);
  tl.fromTo(buzz, { opacity: 0 }, { opacity: 1, duration: 0.1, immediateRender: false }, tPinky + 0.05);
  tl.to(buzz, { opacity: 0.35, duration: 0.1, yoyo: true, repeat: 5 }, tPinky + 0.2);
  ringPulse(tl, ringAt(over, ...FINGERS), tPinky, { r1: 50, r2: 150 });
  ctx.sfx('shimmer', tPinky, { gain: 0.6 });
  tl.to(hitStar, { opacity: 0, scale: 0.6, duration: 0.3 }, tPinky + 0.4);

  // ---------------------------------------------------------- 3 why: Lobe arrives
  const tWhy = cue('why');
  fx.out(tl, h1, tWhy - 0.2);
  const h2 = headline(T, 'SO WHY DO YOUR\n*FINGERS* BUZZ?', { y: 262, size: 92 });
  gsap.set(h2, { autoAlpha: 0 });
  fx.words(tl, h2, tWhy - 0.06, { stagger: 0.08 });
  ctx.sfx('whoosh', tWhy - 0.1, { gain: 0.5 });
  const lobe = Lobe(M, { x: LOBE[0], y: LOBE[1], size: 170, shadow: false });
  lobe.idle(ctx, { amp: 4, speed: 1.4 });
  gsap.set(lobe, { autoAlpha: 0 });
  fx.in(tl, lobe, tWhy + 0.25, { from: 0.4, y: 0 });
  ctx.sfx('pop', tWhy + 0.25, { gain: 0.6 });
  lobe.lookTo(tl, tWhy + 0.4, 1, 0.9, 0.25);
  lobe.lookTo(tl, cue('why:buzz') + 0.2, 0.3, 1, 0.25);
  lobe.squint(tl, cue('why:buzz') + 0.25, 0.5);

  // ---------------------------------------------------------- 4 name: the funny bone, not a bone
  const tName = cue('name');
  fx.out(tl, h2, tName - 0.2);
  const k1 = kicker(T, 'PEOPLE CALL IT', { y: 196 });
  const h3 = headline(T, 'THE *FUNNY* *BONE*', { y: 292, size: 112 });
  const h3b = headline(T, "BUT IT'S _NOT_ A BONE", { y: 262, size: 104 });
  gsap.set([k1, h3, h3b], { autoAlpha: 0 });
  fx.in(tl, k1, cue('name:call') - 0.12);
  fx.words(tl, h3, cue('name:funny') - 0.1, { stagger: 0.12 });
  ctx.sfx('pop', cue('name:funny') - 0.1, { gain: 0.5 });
  const rE = ringAt(over, ...ELBOW);
  ringPulse(tl, rE, cue('name:bone') - 0.1, { r1: 40, r2: 140 });
  lobe.lookTo(tl, cue('name:funny'), 0.3, 1, 0.25);
  const tBut = cue('name:But') - 0.12;
  fx.out(tl, k1, tBut - 0.05); fx.out(tl, h3, tBut - 0.05);
  fx.words(tl, h3b, tBut + 0.05, { stagger: 0.07 });
  ctx.sfx('thud', cue('name:not') - 0.06, { gain: 0.7 });
  lobe.surprise(tl, cue('name:not') - 0.05, 0.5);

  // ---------------------------------------------------------- 5 nerve: fingers -> elbow -> brain
  const tNerve = cue('nerve');
  fx.out(tl, h3b, tNerve - 0.15);
  tl.to([glow, buzz], { opacity: 0, duration: 0.25 }, tNerve - 0.1);
  const k2 = headline(T, 'THE *ULNAR* *NERVE*', { y: 262, size: 96 });
  gsap.set(k2, { autoAlpha: 0 });
  fx.in(tl, k2, cue('nerve:nerve') - 0.12);
  ctx.sfx('ding', cue('nerve:nerve') - 0.1, { gain: 0.5 });
  const tPk = cue('nerve:pinky') - 0.12, tRg = cue('nerve:ring') - 0.12;
  ringPulse(tl, ringAt(over, ...PINKY), tPk, { r1: 30, r2: 100 });
  tl.set(glow.children[0], { opacity: 0 }, tNerve + 0.2);
  tl.fromTo(glow, { opacity: 0 }, { opacity: 1, duration: 0.2, immediateRender: false }, tPk);
  tl.to(glow.children[0], { opacity: 1, duration: 0.2 }, tRg);
  ringPulse(tl, ringAt(over, ...RINGF), tRg, { r1: 30, r2: 100 });
  ctx.sfx('pop', tPk, { gain: 0.45 }); ctx.sfx('pop', tRg, { gain: 0.45, pitch: 2 });
  const tUp = cue('nerve:up') - 0.15, tBrain = cue('nerve:brain');
  tl.set([nerve, nerveRing], { opacity: 1 }, tUp);
  fx.draw(tl, nerveRing, tUp, 0.25);
  fx.draw(tl, nerve, tUp, Math.max(0.8, tBrain - tUp + 0.1));
  ctx.sfx('swish', tUp, { gain: 0.5 });
  ctx.sfx('rise', tUp + 0.1, { gain: 0.35 });
  lobe.lookTo(tl, tPk, 1, 0.9, 0.2);
  lobe.lookTo(tl, tUp + 0.3, 0.3, 1, 0.3);
  lobe.lookTo(tl, tBrain - 0.15, 0, 0.6, 0.2);
  lobe.blink(tl, tBrain + 0.1);

  // ---------------------------------------------------------- 6 groove: the close-up
  const tG = cue('groove');
  const pn = panel(M, { ...PANEL, radius: 36 });
  const pbox = svg('svg', { width: PANEL.w, height: PANEL.h, viewBox: `${-PANEL.w / 2} ${-PANEL.h / 2} ${PANEL.w} ${PANEL.h}` });
  pbox.style.overflow = 'visible';
  pn.appendChild(pbox); pbox.style.position = 'absolute'; pbox.style.left = '-4px'; pbox.style.top = '-4px';
  const bone = svg('path', { d: 'M-210 175 L-210 40 C-210 0 -150 -12 -96 6 C-62 18 -48 60 0 60 C48 60 62 18 96 6 C150 -12 210 0 210 40 L210 175 Z', fill: C.mute });
  const nerveX = svg('circle', { cx: 0, cy: 26, r: 30, fill: C.sun });
  const skin = svg('rect', { x: -210, y: -38, width: 420, height: 24, rx: 12, fill: '#5468FF' });
  const press = svg('rect', { x: -70, y: -190, width: 140, height: 70, rx: 14, fill: C.coral, opacity: 0 });
  pbox.append(bone, nerveX, skin, press);
  gsap.set(nerveX, { svgOrigin: '0 26' });
  const kP = kicker(M, 'UP CLOSE', { x: PANEL.x, y: PANEL.y - 160, color: C.cyan });
  const lSkin = label(M, 'SKIN', { x: PANEL.x - 150, y: PANEL.y - 70, size: 40, color: C.paper, cls: 't-display' });
  const lNerve = label(M, 'NERVE', { x: PANEL.x + 140, y: PANEL.y - 70, size: 40, color: C.sun, cls: 't-display' });
  const lBone = label(M, 'BONE', { x: PANEL.x, y: PANEL.y + 160, size: 40, color: C.ink, cls: 't-display' });
  const panelNodes = [pn, kP, lSkin, lNerve, lBone];
  gsap.set(panelNodes, { autoAlpha: 0 });
  fx.out(tl, k2, tG - 0.15);
  fx.in(tl, pn, tG - 0.05, { from: 0.6 });
  fx.in(tl, kP, tG + 0.1);
  ctx.sfx('whoosh', tG - 0.05, { gain: 0.5 });
  ringPulse(tl, ringAt(over, ...GROOVE), cue('groove:elbow') - 0.12, { r1: 40, r2: 150 });
  ctx.sfx('tick', cue('groove:elbow') - 0.12, { gain: 0.5 });
  fx.in(tl, lNerve, cue('groove:runs') - 0.1);
  fx.in(tl, lBone, cue('groove:groove') - 0.12);
  fx.pulse(tl, nerveX, cue('groove:shallow') - 0.1, { scale: 1.15 });
  ctx.sfx('pop', cue('groove:groove') - 0.12, { gain: 0.45 });
  fx.in(tl, lSkin, cue('groove:almost') - 0.1);
  tl.fromTo(skin, { attr: { height: 24 } }, { attr: { height: 14 }, duration: 0.2, yoyo: true, repeat: 1, immediateRender: false }, cue('groove:padding') - 0.1);
  ctx.sfx('pop', cue('groove:padding') - 0.1, { gain: 0.4, pitch: 3 });
  lobe.lookTo(tl, tG, 1, 0.1, 0.25);
  lobe.lookTo(tl, cue('groove:elbow'), 0.4, 1, 0.25);
  lobe.lookTo(tl, cue('groove:shallow'), 1, 0, 0.25);

  // ---------------------------------------------------------- 7 hit: the bump lands on the nerve
  const tHit = cue('hit:bump') - 0.12, tOn = cue('hit:nerve') - 0.1;
  tl.fromTo(press, { opacity: 0, attr: { y: -190 } }, { opacity: 1, attr: { y: -110 }, duration: 0.2, ease: 'power2.out', immediateRender: false }, tHit);
  tl.to(press, { attr: { y: -62 }, duration: 0.14, ease: 'power3.in' }, tOn - 0.12);
  tl.to(skin, { attr: { y: -6 }, duration: 0.14, ease: 'power3.in' }, tOn - 0.12);
  tl.to(nerveX, { scaleY: 0.72, scaleX: 1.15, fill: C.coral, duration: 0.14 }, tOn);
  tl.to(nerveX, { scaleY: 1, scaleX: 1, duration: 0.3, ease: 'back.out(2)' }, tOn + 0.4);
  ctx.sfx('thud', tOn, { gain: 0.9 });
  tl.fromTo(hitStar, { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 0.8, duration: 0.25, ease: 'back.out(2.4)', immediateRender: false }, tOn);
  tl.fromTo(elbowGlow, { opacity: 0 }, { opacity: 1, duration: 0.15, immediateRender: false }, tOn);
  lobe.lookTo(tl, tOn - 0.1, 0.4, 1, 0.2);
  lobe.surprise(tl, tOn, 0.4);

  // ---------------------------------------------------------- 8 rule: every signal comes from the far end
  const tR = cue('rule');
  for (const n of panelNodes) fx.out(tl, n, tR - 0.2);
  tl.to(hitStar, { opacity: 0, scale: 0.5, duration: 0.25 }, tR - 0.1);
  const tSig = cue('rule:where') - 0.2, tSig1 = cue('rule:starts');
  rider(ctx, arm, P_UP, tSig, Math.max(tSig + 0.8, tSig1), { color: C.coral, r: 15, count: 3, gap: 0.22 });
  ctx.sfx('swish', tSig, { gain: 0.45 });
  tl.to(elbowGlow, { opacity: 0, duration: 0.4 }, tSig1);
  lobe.lookTo(tl, tSig, 0.3, 1, 0.25);
  lobe.lookTo(tl, cue('rule:signal') - 0.1, -0.2, 0.7, 0.3);
  lobe.squint(tl, cue('rule:tell') - 0.1, 0.8, 0.5);
  const tEvery = cue('rule:every') - 0.1, tFar = cue('rule:far') - 0.1;
  lobe.lookTo(tl, tEvery, 1, 0.9, 0.25);
  const farA = arrow(over, LOBE[0] + 110, LOBE[1] + 30, FINGERS[0] - 70, FINGERS[1] - 95, { color: C.coral, bend: -0.22, width: 10 });
  gsap.set(farA, { autoAlpha: 0 }); gsap.set(farA.head, { opacity: 0 });
  tl.set(farA, { autoAlpha: 1 }, tEvery); fx.draw(tl, farA.path, tEvery, 0.5);
  tl.to(farA.head, { opacity: 1, duration: 0.1 }, tEvery + 0.45);
  ctx.sfx('swish', tEvery, { gain: 0.5, pitch: 2 });
  const lFar = headline(T, 'THE *FAR* *END*', { x: 760, y: 1085, size: 70, width: 560 });
  fx.in(tl, lFar, tFar);
  tl.fromTo(buzz, { opacity: 0 }, { opacity: 1, duration: 0.1, immediateRender: false }, tFar);
  tl.fromTo(glow, { opacity: 0.25 }, { opacity: 1, duration: 0.12, yoyo: true, repeat: 3, immediateRender: false }, tFar);
  tl.set(glow, { opacity: 1 }, tFar + 0.5);
  ringPulse(tl, ringAt(over, ...FINGERS), tFar, { r1: 50, r2: 150 });
  ctx.sfx('ding', tFar, { gain: 0.55 });

  // ---------------------------------------------------------- 9 study: a probe mid-arm, felt in the hand
  const tS = cue('study');
  fx.out(tl, lFar, tS - 0.2);
  tl.to(farA, { autoAlpha: 0, duration: 0.2 }, tS - 0.2);
  tl.to(buzz, { opacity: 0, duration: 0.2 }, tS - 0.2);
  tl.to(glow, { opacity: 0, duration: 0.2 }, tS - 0.2);
  const k3 = kicker(T, 'IN ONE STUDY', { y: 262 });
  gsap.set(k3, { autoAlpha: 0 });
  fx.in(tl, k3, cue('study:study') - 0.15);
  ctx.sfx('pop', cue('study:study') - 0.15, { gain: 0.45 });
  const probe = svg('g', {}, [
    svg('line', { x1: 560, y1: 700, x2: 560, y2: 936, stroke: C.cyan, 'stroke-width': 7, 'stroke-linecap': 'round' }),
    svg('circle', { cx: 560, cy: 946, r: 11, fill: C.cyan }),
  ]);
  over.appendChild(probe);
  gsap.set(probe, { opacity: 0 });
  const tZap = cue('study:zapped') - 0.12;
  tl.fromTo(probe, { opacity: 0, y: -120 }, { opacity: 1, y: 0, duration: 0.35, ease: 'power3.out', immediateRender: false }, cue('study:researchers') - 0.05);
  const lZap = label(T, 'ZAPPED HERE', { x: 560, y: 650, size: 52, color: C.cyan, cls: 't-display' });
  fx.in(tl, lZap, tZap);
  ringPulse(tl, ringAt(over, 560, 946, C.cyan), tZap + 0.15, { r1: 20, r2: 90 });
  ctx.sfx('tick', tZap + 0.15, { gain: 0.6 });
  rider(ctx, arm, P_PROBE, tZap + 0.2, Math.max(tZap + 1.3, cue('study:arm') + 0.2), { color: C.cyan, r: 13, count: 3, gap: 0.28 });
  lobe.lookTo(tl, cue('study:researchers'), 1, 0.6, 0.25);
  lobe.lookTo(tl, tZap + 0.6, 0.4, 1, 0.3);
  const tFelt = cue('study:felt') - 0.1, tHand = cue('study:hand') - 0.1;
  const handGlow = svg('circle', { cx: 815, cy: 925, r: 46, fill: C.sun, opacity: 0 });
  arm.appendChild(handGlow);
  tl.fromTo(handGlow, { opacity: 0, attr: { r: 20 } }, { opacity: 0.9, attr: { r: 46 }, duration: 0.3, ease: 'back.out(2)', immediateRender: false }, tFelt);
  const lFelt = label(T, 'FELT HERE', { x: 770, y: 1085, size: 60, color: C.sun, cls: 't-display' });
  fx.in(tl, lFelt, tHand);
  ringPulse(tl, ringAt(over, 815, 925), tHand, { r1: 46, r2: 140 });
  ctx.sfx('ding', tFelt, { gain: 0.55 });
  ctx.sfx('thud', tHand, { gain: 0.6 });
  lobe.lookTo(tl, tFelt, 1, 0.9, 0.25);
  lobe.surprise(tl, tHand, 0.5);

  // ---------------------------------------------------------- 10 loop back to frame 0
  const tL = cue('loop');
  for (const n of [k3, lZap, lFelt]) fx.out(tl, n, tL - 0.2);
  tl.to([probe, handGlow], { opacity: 0, duration: 0.2 }, tL - 0.2);
  tl.to([nerve, nerveRing], { opacity: 0, duration: 0.35 }, tL);
  fx.out(tl, lobe, cue('loop:hit') + 0.1);
  ctx.sfx('whoosh', tL - 0.15, { gain: 0.5 });
  const tLHit = cue('loop:hit') - 0.12;
  tl.to(arm, { y: -40, duration: 0.25, ease: 'power2.out' }, tL);
  tl.to(arm, { y: 0, duration: 0.14, ease: 'power3.in' }, tLHit);
  tl.fromTo(hitStar, { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.28, ease: 'back.out(2.4)', immediateRender: false }, tLHit + 0.12);
  ctx.sfx('thud', tLHit + 0.12, { gain: 0.9 });
  ringPulse(tl, ringAt(over, ...ELBOW), cue('loop:elbow') - 0.1, { r1: 40, r2: 140 });
  const tLBut = Math.min(cue('loop:But') - 0.1, END - 0.6);
  tl.to(glow, { opacity: 1, duration: 0.15 }, tLBut);
  tl.to(buzz, { opacity: 1, duration: 0.15 }, tLBut + 0.05);
  ctx.sfx('shimmer', tLBut, { gain: 0.5 });
  tl.fromTo(h1, { autoAlpha: 0, scale: 0.92 }, { autoAlpha: 1, scale: 1, y: 262, duration: 0.35, ease: 'power3.out', immediateRender: false }, Math.min(tLBut + 0.1, END - 0.45));
}
