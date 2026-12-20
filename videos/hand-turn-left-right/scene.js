// Hand laterality: name a pictured hand left or right, and the brain answers by turning your own hand into the pose
// in imagination, so awkward poses take longer, and where your real hand is changes the answer time.
// Format "try-it". Every test hand is seen from the BACK (nails showing), so the thumb's side settles the answer.
// Storyboard (stage x 70–1010, y 290–1200; captions ~1310):
//  1 hook    frame 0: "YOUR BRAIN SECRETLY TWISTS / YOUR HAND TO ANSWER THIS" over a dark aperture holding a twisted
//            left hand; two answer pills LEFT / RIGHT under it. On "twists" the hand twists a little; rings on "this".
//  2 instr   headline swaps to "LEFT OR RIGHT?"; each pill pulses as it is named; the frame-0 hand leaves.
//  3 h1–h3   three hands pop in one at a time (right upright, left fingers-down, right fingers pointing out);
//            near the end of each hold the correct pill lights sun. Captions quiet.
//  4 slow    aperture out: the three hands small in a row, an answer-time bar under each (short cyan, two tall coral).
//  5 feel    one big upright hand, it turns a little at the wrist; a coral turn arrow around the wrist.
//  6 name    kicker "IT'S CALLED" + "THE HAND LATERALITY TASK" (captions off) above the big hand.
//  7 why     Lobe (left) looks at a small aperture (right) with the fingers-down hand; a coral ghost hand turns from
//            upright into that pose and locks on (ding).
//  8 hates   the ghost goes back up and turns again, straining near the awkward end; "AWKWARD POSE = SLOWER ANSWER".
//  9 back    a faceless pawn; a hand slides behind it. "FREE HAND BEHIND YOUR BACK". Then the aperture is back.
// 10 h4–h5   two more hands (right fingers-down, left fingers pointing out), pills light as before.
// 11 study   two answer-time bars: "HANDS IN LAP" (cyan) and "BEHIND YOUR BACK" (coral, taller).
// 12 line    "YOUR BRAIN CAN'T READ A HAND / WITHOUT TRYING IT ON." a coral ghost turns onto a test hand (captions off).
// 13 loop    everything back to frame 0: hook headline, aperture, the twisted hand, plain pills.
import { background, headline, label, kicker, fx, canvas, Lobe, figure, C, svg } from '/engine/js/kit.js';

export const tail = 0.35;
export const thumbAt = 0;
export const thumb = { line: 'LEFT OR\n*RIGHT*?' };
export const captionPos = { y: 1310, yQuiet: 1290 };

const SKIN = '#5468FF', SHADE = '#3A49C9', NAIL = '#B4BCFF', CUFF = C.mute, BLACK = '#04060F';
const AP = [540, 710], AW = 720;                    // the test aperture (centre, size)
const HS = 1.32;                                      // hand scale inside the aperture
const PILL = { L: [330, 1150], R: [750, 1150], w: 330, h: 104 };

// one flat hand seen from the back, fingers up, right hand by default (thumb on the viewer's left)
function handShape(color, { nails = true, cuff = true, shade = true } = {}) {
  const g = svg('g', {});
  if (cuff) g.appendChild(svg('rect', { x: -82, y: 118, width: 164, height: 100, rx: 20, fill: CUFF }));
  g.appendChild(svg('line', { x1: -80, y1: 66, x2: -152, y2: -22, stroke: color, 'stroke-width': 50, 'stroke-linecap': 'round' }));
  g.appendChild(svg('rect', { x: -96, y: -44, width: 192, height: 180, rx: 58, fill: color }));
  const F = [[-64, -176], [-21, -206], [22, -192], [64, -150]];
  for (const [x, tip] of F) g.appendChild(svg('line', { x1: x, y1: -20, x2: x, y2: tip, stroke: color, 'stroke-width': 40, 'stroke-linecap': 'round' }));
  if (shade) for (const [x] of F) g.appendChild(svg('line', { x1: x - 11, y1: -26, x2: x + 11, y2: -26, stroke: SHADE, 'stroke-width': 7, 'stroke-linecap': 'round' }));
  if (nails) {
    for (const [x, tip] of F) g.appendChild(svg('rect', { x: x - 13, y: tip - 10, width: 26, height: 32, rx: 11, fill: NAIL }));
    g.appendChild(svg('circle', { cx: -146, cy: -14, r: 13, fill: NAIL }));
  }
  return g;
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  const END = ctx.dur + tail;
  background(ctx, { glowA: C.violet, glowB: C.cyan });
  const behind = canvas(ctx.layer('behind', 8));
  const stage = canvas(ctx.layer('main', 10));
  const P = ctx.layer('pawn', 12);
  const M = ctx.layer('mid', 15);
  const over = canvas(ctx.layer('overlay', 20));
  const T = ctx.layer('text', 25);

  // ------------------------------------------------------------ helpers
  const mkHand = (parent, { left = false, color = SKIN, x = AP[0], y = AP[1], rot = 0, s = HS, show = false, nails = true, opacity = 1 } = {}) => {
    const outer = svg('g', {});
    const inner = handShape(color, { nails, cuff: color === SKIN, shade: color === SKIN });
    if (left) inner.setAttribute('transform', 'scale(-1,1)');
    outer.appendChild(inner); parent.appendChild(outer);
    gsap.set(outer, { svgOrigin: '0 0', x, y, rotation: rot, scale: s, autoAlpha: show ? opacity : 0 });
    outer.s = s; outer.op = opacity;
    return outer;
  };
  const popIn = (g, at, dur = 0.18) => tl.fromTo(g, { autoAlpha: 0, scale: g.s * 0.6 }, { autoAlpha: g.op, scale: g.s, duration: dur, ease: 'back.out(2)', immediateRender: false }, at);
  const popOut = (g, at, dur = 0.14) => tl.to(g, { autoAlpha: 0, scale: g.s * 0.8, duration: dur, ease: 'power2.in' }, at);
  const ringAt = (x, y, color = C.sun) => { const c = svg('circle', { cx: x, cy: y, r: 20, fill: 'none', stroke: color, 'stroke-width': 7, opacity: 0 }); over.appendChild(c); return c; };
  const ringPulse = (x, y, at, { color = C.sun, r1 = 40, r2 = 160, dur = 0.55 } = {}) =>
    tl.fromTo(ringAt(x, y, color), { attr: { r: r1 }, opacity: 0.95 }, { attr: { r: r2 }, opacity: 0, duration: dur, ease: 'power2.out', immediateRender: false }, at);
  const hide = (n) => gsap.set(n, { autoAlpha: 0 });

  // ------------------------------------------------------------ aperture + answer pills (frame 0)
  const apG = svg('g', {}); stage.appendChild(apG);
  apG.appendChild(svg('rect', { x: AP[0] - AW / 2, y: AP[1] - AW / 2, width: AW, height: AW, rx: 64, fill: BLACK, stroke: C.line, 'stroke-width': 4 }));
  const pills = {};
  for (const k of ['L', 'R']) {
    const [px, py] = PILL[k];
    const rect = svg('rect', { x: px - PILL.w / 2, y: py - PILL.h / 2, width: PILL.w, height: PILL.h, rx: PILL.h / 2, fill: C.ink3, stroke: C.line, 'stroke-width': 4 });
    apG.appendChild(rect);
    const txt = label(T, k === 'L' ? 'LEFT' : 'RIGHT', { x: px, y: py + 2, size: 66, color: C.paper, cls: 't-display' });
    pills[k] = { rect, txt, x: px, y: py };
  }
  const apAll = [apG, pills.L.txt, pills.R.txt];
  const lightPill = (k, at, hold = 0.55) => {
    const p = pills[k];
    tl.to(p.rect, { attr: { fill: C.sun }, duration: 0.08 }, at);
    tl.to(p.txt, { color: C.ink, duration: 0.08 }, at);
    tl.to(p.rect, { attr: { fill: C.ink3 }, duration: 0.2 }, at + hold);
    tl.to(p.txt, { color: C.paper, duration: 0.2 }, at + hold);
    ctx.sfx('ding', at, { gain: 0.4 });
  };
  const flickPill = (k, at) => {                      // a sun outline pulse (naming the pill, not an answer)
    tl.to(pills[k].rect, { attr: { stroke: C.sun }, duration: 0.08 }, at);
    tl.to(pills[k].rect, { attr: { stroke: C.line }, duration: 0.25 }, at + 0.35);
    fx.pulse(tl, pills[k].txt, at, { scale: 1.12 });
  };

  // the frame-0 hand: a left hand, twisted
  const H0 = mkHand(stage, { left: true, rot: 140, show: true });

  const h0Head = headline(T, 'YOUR BRAIN SECRETLY TWISTS\nYOUR HAND TO ANSWER *THIS*', { y: 262, size: 74 });

  // ------------------------------------------------------------ 1 hook
  const tTw = cue('hook:twists') - 0.1;
  tl.to(H0, { rotation: 162, duration: 0.28, ease: 'power2.out' }, tTw);
  tl.to(H0, { rotation: 140, duration: 0.4, ease: 'back.out(1.6)' }, tTw + 0.3);
  ctx.sfx('swish', tTw, { gain: 0.45 });
  ringPulse(AP[0], AP[1], cue('hook:this') - 0.1, { r1: 120, r2: 330 });
  ctx.sfx('tick', cue('hook:this') - 0.1, { gain: 0.5 });

  // ------------------------------------------------------------ 2 instr
  const tI = cue('instr');
  fx.out(tl, h0Head, tI - 0.2);
  const qHead = headline(T, 'LEFT OR *RIGHT*?', { y: 262, size: 112 });
  hide(qHead);
  fx.in(tl, qHead, tI);
  flickPill('L', cue('instr:Left') - 0.05);
  flickPill('R', cue('instr:right') - 0.05);
  ctx.sfx('pop', cue('instr:Left') - 0.05, { gain: 0.4 });
  ctx.sfx('pop', cue('instr:right') - 0.05, { gain: 0.4, pitch: 2 });
  popOut(H0, cue('instr:fast') - 0.05);

  // ------------------------------------------------------------ 3 the test: hands one at a time
  const runHand = (id, spec, answer) => {
    const g = mkHand(stage, spec);
    const t0 = cue(id), t1 = cue(id + '.end');
    popIn(g, t0 - 0.02);
    ctx.sfx('tick', t0 - 0.02, { gain: 0.55 });
    lightPill(answer, t1 - 0.32, 0.5);
    popOut(g, t1 + 0.02);
    return g;
  };
  runHand('h1', { left: false, rot: 0 }, 'R');
  runHand('h2', { left: true, rot: 180 }, 'L');
  runHand('h3', { left: false, rot: 90 }, 'R');

  // ------------------------------------------------------------ 4 slow: answer times
  const tS = cue('slow');
  fx.out(tl, qHead, tS - 0.1);
  for (const n of apAll) tl.to(n, { autoAlpha: 0, duration: 0.22 }, tS - 0.05);
  const kTime = kicker(T, 'YOUR ANSWER TIME', { y: 330 });
  hide(kTime); fx.in(tl, kTime, tS + 0.05);
  const mini = [
    mkHand(stage, { left: false, rot: 0, x: 250, y: 545, s: 0.52 }),
    mkHand(stage, { left: true, rot: 180, x: 540, y: 545, s: 0.52 }),
    mkHand(stage, { left: false, rot: 90, x: 830, y: 545, s: 0.52 }),
  ];
  mini.forEach((g, i) => { popIn(g, tS + 0.1 + i * 0.12); });
  ctx.sfx('pop', tS + 0.1, { gain: 0.45 });
  const BASE = 1110;
  const mkBar = (x, color) => { const r = svg('rect', { x: x - 62, y: BASE, width: 124, height: 0, rx: 16, fill: color }); stage.appendChild(r); return r; };
  const bars3 = [mkBar(250, C.cyan), mkBar(540, C.coral), mkBar(830, C.coral)];
  const grow = (r, h, at, dur = 0.45) => tl.to(r, { attr: { y: BASE - h, height: h }, duration: dur, ease: 'power3.out' }, at);
  grow(bars3[0], 90, cue('slow:instant') - 0.1);
  ctx.sfx('tick', cue('slow:instant') - 0.1, { gain: 0.5 });
  grow(bars3[1], 330, cue('slow:longer') - 0.25, 0.6);
  grow(bars3[2], 290, cue('slow:longer') - 0.1, 0.6);
  ctx.sfx('rise', cue('slow:longer') - 0.25, { gain: 0.45 });
  const lFast = label(T, 'FAST', { x: 250, y: 990, size: 52, color: C.cyan, cls: 't-display' });
  const lSlow = label(T, 'SLOW', { x: 685, y: 720, size: 52, color: C.coral, cls: 't-display' });
  hide(lFast); hide(lSlow);
  fx.in(tl, lFast, cue('slow:instant') + 0.15);
  fx.in(tl, lSlow, cue('slow:longer') + 0.3);

  // ------------------------------------------------------------ 5 feel: your own wrist turns
  const tF = cue('feel');
  fx.out(tl, kTime, tF - 0.15);
  for (const n of [...mini, ...bars3, lFast, lSlow]) tl.to(n, { autoAlpha: 0, duration: 0.2 }, tF - 0.12);
  const BIG = [540, 790];
  const big = mkHand(stage, { left: false, rot: 0, x: BIG[0], y: BIG[1], s: 1.45 });
  popIn(big, tF + 0.02, 0.32);
  ctx.sfx('whoosh', tF - 0.05, { gain: 0.45 });
  const tTurn = cue('feel:wrist') - 0.1;
  tl.to(big, { rotation: -14, duration: 0.35, ease: 'sine.inOut' }, tTurn);
  tl.to(big, { rotation: 12, duration: 0.5, ease: 'sine.inOut' }, tTurn + 0.35);
  tl.to(big, { rotation: 0, duration: 0.4, ease: 'sine.inOut' }, tTurn + 0.85);
  const wy = BIG[1] + 1.45 * 150;
  const turnArc = svg('path', { d: `M${BIG[0] - 190} ${wy - 40} Q${BIG[0]} ${wy + 120} ${BIG[0] + 190} ${wy - 40}`, fill: 'none', stroke: C.coral, 'stroke-width': 12, 'stroke-linecap': 'round', opacity: 0 });
  const turnHead = svg('path', { d: `M${BIG[0] + 150} ${wy - 62} L${BIG[0] + 194} ${wy - 38} L${BIG[0] + 170} ${wy + 6}`, fill: 'none', stroke: C.coral, 'stroke-width': 12, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', opacity: 0 });
  over.append(turnArc, turnHead);
  tl.set(turnArc, { opacity: 1 }, tTurn);
  fx.draw(tl, turnArc, tTurn, 0.45);
  tl.to(turnHead, { opacity: 1, duration: 0.1 }, tTurn + 0.45);
  ctx.sfx('swish', tTurn, { gain: 0.45 });

  // ------------------------------------------------------------ 6 name
  const tN = cue('name');
  const kN = kicker(T, "IT'S CALLED", { y: 190 });
  const hN = headline(T, 'THE HAND\n*LATERALITY* TASK', { y: 300, size: 94 });
  hide(kN); hide(hN);
  fx.in(tl, kN, tN - 0.05);
  fx.words(tl, hN, cue('name:hand') - 0.1, { stagger: 0.1 });
  ctx.sfx('whoosh', tN - 0.05, { gain: 0.4 });
  tl.to([turnArc, turnHead], { opacity: 0, duration: 0.25 }, tN + 0.1);

  // ------------------------------------------------------------ 7 why: your brain turns its own hand into the pose
  const tW = cue('why');
  fx.out(tl, kN, tW - 0.15); fx.out(tl, hN, tW - 0.15);
  popOut(big, tW - 0.1, 0.2);
  const SA = [700, 760], SW = 520;                    // small aperture on the right
  const apS = svg('rect', { x: SA[0] - SW / 2, y: SA[1] - SW / 2, width: SW, height: SW, rx: 52, fill: BLACK, stroke: C.line, 'stroke-width': 4, opacity: 0 });
  stage.appendChild(apS);
  tl.to(apS, { opacity: 1, duration: 0.25 }, tW);
  const target = mkHand(stage, { left: true, rot: 180, x: SA[0], y: SA[1], s: 0.95 });
  popIn(target, tW + 0.1);
  ctx.sfx('pop', tW + 0.1, { gain: 0.5 });
  const lobe = Lobe(M, { x: 205, y: 470, size: 230, shadow: false });
  lobe.idle(ctx, { amp: 4, speed: 1.4 });
  hide(lobe);
  fx.in(tl, lobe, tW + 0.15, { from: 0.4, y: 0 });
  lobe.lookTo(tl, tW + 0.4, 1, 0.6, 0.25);
  const ghost = mkHand(over, { left: true, color: C.coral, rot: 0, x: SA[0], y: SA[1], s: 0.95, nails: false, opacity: 0.62 });
  const tPic = cue('why:pictures') - 0.1, tPose = cue('why:pose');
  popIn(ghost, tPic, 0.25);
  ctx.sfx('shimmer', tPic, { gain: 0.45 });
  tl.to(ghost, { rotation: 180, duration: Math.max(0.8, tPose - tPic - 0.25), ease: 'power1.inOut' }, tPic + 0.25);
  ringPulse(SA[0], SA[1], tPose, { color: C.coral, r1: 100, r2: 280 });
  ctx.sfx('ding', tPose, { gain: 0.55 });
  lobe.blink(tl, tPose + 0.1);
  const lYour = label(T, 'YOUR OWN HAND', { x: SA[0], y: SA[1] - SW / 2 - 46, size: 48, color: C.coral, cls: 't-display' });
  hide(lYour); fx.in(tl, lYour, cue('why:your#2') - 0.1);

  // ------------------------------------------------------------ 8 hates: awkward poses take longer
  const tH = cue('hates');
  fx.out(tl, lYour, tH - 0.1);
  tl.to(ghost, { rotation: 0, duration: 0.35, ease: 'power2.inOut' }, tH - 0.05);
  const tHate = cue('hates:hates') - 0.1;
  const strainEnd = Math.max(tHate + 1.5, cue('hates:longer'));
  tl.to(ghost, { rotation: 150, duration: 0.6, ease: 'power2.out' }, tH + 0.3);
  // strain: small slow wobbles near the awkward end, then it finally lands
  tl.to(ghost, { rotation: 158, duration: 0.22, ease: 'sine.inOut', yoyo: true, repeat: 3 }, tH + 0.9);
  tl.to(ghost, { rotation: 180, duration: 0.4, ease: 'power2.inOut' }, Math.max(tH + 1.8, strainEnd));
  lobe.squint(tl, tHate, 0.8);
  ctx.sfx('brake', tHate, { gain: 0.4 });
  const hHate = headline(T, 'AWKWARD POSE =\n_SLOWER_ ANSWER', { y: 290, size: 82, x: 600 });
  hide(hHate);
  fx.in(tl, hHate, tHate);
  const tReal = cue('hates:real') - 0.1;
  ringPulse(SA[0], SA[1], Math.max(tReal, tH + 2.25), { color: C.coral, r1: 100, r2: 280 });
  ctx.sfx('thud', Math.max(tReal, tH + 2.25), { gain: 0.5 });

  // ------------------------------------------------------------ 9 back: tuck your free hand behind your back
  const tB = cue('back');
  fx.out(tl, hHate, tB - 0.15);
  fx.out(tl, lobe, tB - 0.1);
  for (const n of [ghost, target]) popOut(n, tB - 0.1, 0.2);
  tl.to(apS, { opacity: 0, duration: 0.2 }, tB - 0.1);
  const pawn = figure(P, { x: 540, y: 790, size: 420, color: C.paper });
  hide(pawn);
  fx.in(tl, pawn, tB + 0.05);
  ctx.sfx('whoosh', tB - 0.05, { gain: 0.4 });
  const tuck = mkHand(behind, { left: false, rot: 70, x: 870, y: 860, s: 0.62 });
  popIn(tuck, tB + 0.25);
  const tBeh = cue('back:behind') - 0.25;
  tl.to(tuck, { x: 560, y: 880, rotation: 90, duration: 0.6, ease: 'power3.inOut' }, tBeh);
  ctx.sfx('swish', tBeh, { gain: 0.45 });
  const hBack = headline(T, 'FREE HAND\n*BEHIND* YOUR BACK', { y: 262, size: 90 });
  hide(hBack); fx.in(tl, hBack, tB + 0.05);
  // "Again." the test comes back
  const tAg = cue('back:Again') - 0.15;
  fx.out(tl, hBack, tAg);
  fx.out(tl, pawn, tAg);
  popOut(tuck, tAg, 0.2);
  for (const n of apAll) tl.to(n, { autoAlpha: 1, duration: 0.25 }, tAg + 0.05);
  const qHead2 = headline(T, 'LEFT OR *RIGHT*?', { y: 262, size: 112 });
  hide(qHead2); fx.in(tl, qHead2, tAg + 0.05);

  // ------------------------------------------------------------ 10 h4–h5
  runHand('h4', { left: false, rot: 180 }, 'R');
  runHand('h5', { left: true, rot: -90 }, 'L');

  // ------------------------------------------------------------ 11 study: behind the back = slower
  const tSt = cue('study');
  fx.out(tl, qHead2, tSt - 0.1);
  for (const n of apAll) tl.to(n, { autoAlpha: 0, duration: 0.22 }, tSt - 0.05);
  const kOne = kicker(T, 'IN ONE STUDY · ANSWER TIME', { y: 330 });
  hide(kOne); fx.in(tl, kOne, tSt + 0.05);
  const B2 = 1050;
  const mkBar2 = (x, color) => { const r = svg('rect', { x: x - 110, y: B2, width: 220, height: 0, rx: 22, fill: color }); stage.appendChild(r); return r; };
  const barLap = mkBar2(330, C.cyan), barBack = mkBar2(750, C.coral);
  const grow2 = (r, h, at) => tl.to(r, { attr: { y: B2 - h, height: h }, duration: 0.55, ease: 'power3.out' }, at);
  grow2(barLap, 380, cue('study:hands') - 0.1);
  ctx.sfx('tick', cue('study:hands') - 0.1, { gain: 0.5 });
  grow2(barBack, 520, cue('study:slower') - 0.15);
  ctx.sfx('thud', cue('study:slower') - 0.15, { gain: 0.55 });
  const lLap = label(T, 'HANDS\nIN LAP', { x: 330, y: 1130, size: 50, color: C.cyan, cls: 't-display' });
  const lBk = label(T, 'BEHIND\nYOUR BACK', { x: 750, y: 1130, size: 50, color: C.coral, cls: 't-display' });
  hide(lLap); hide(lBk);
  fx.in(tl, lLap, cue('study:hands') - 0.05);
  fx.in(tl, lBk, cue('study:back') - 0.1);

  // ------------------------------------------------------------ 12 line
  const tL = cue('line');
  fx.out(tl, kOne, tL - 0.15);
  for (const n of [barLap, barBack, lLap, lBk]) tl.to(n, { autoAlpha: 0, duration: 0.2 }, tL - 0.12);
  const hL = headline(T, "YOUR BRAIN CAN'T READ A HAND\nWITHOUT *TRYING* *IT* *ON*.", { y: 280, size: 70 });
  hide(hL);
  fx.words(tl, hL, tL - 0.05, { stagger: 0.06 });
  ctx.sfx('whoosh', tL - 0.1, { gain: 0.45 });
  const lineHand = mkHand(stage, { left: false, rot: 90, x: 540, y: 780, s: 1.1 });
  popIn(lineHand, tL + 0.05, 0.3);
  const lineGhost = mkHand(over, { left: false, color: C.coral, rot: 0, x: 540, y: 780, s: 1.1, nails: false, opacity: 0.62 });
  const tOn = cue('line:trying') - 0.2;
  popIn(lineGhost, tOn - 0.4, 0.25);
  tl.to(lineGhost, { rotation: 90, duration: 0.6, ease: 'power2.inOut' }, tOn - 0.15);
  ringPulse(540, 780, cue('line:on') - 0.05, { color: C.coral, r1: 120, r2: 320 });
  ctx.sfx('ding', cue('line:on') - 0.05, { gain: 0.5 });

  // ------------------------------------------------------------ 13 loop back to frame 0
  const tLp = cue('loop');
  fx.out(tl, hL, tLp - 0.15);
  popOut(lineHand, tLp - 0.12, 0.2); popOut(lineGhost, tLp - 0.12, 0.2);
  ctx.sfx('whoosh', tLp - 0.1, { gain: 0.4 });
  const tBack = Math.min(tLp + 0.1, END - 0.6);
  for (const n of apAll) tl.to(n, { autoAlpha: 1, duration: 0.25 }, tBack);
  tl.set([pills.L.rect, pills.R.rect], { attr: { fill: C.ink3, stroke: C.line } }, tBack);
  tl.set([pills.L.txt, pills.R.txt], { color: C.paper, scale: 1 }, tBack);
  tl.set(H0, { rotation: 140 }, tBack);
  tl.fromTo(H0, { autoAlpha: 0, scale: HS * 0.6 }, { autoAlpha: 1, scale: HS, duration: 0.3, ease: 'back.out(2)', immediateRender: false }, tBack + 0.05);
  tl.fromTo(h0Head, { autoAlpha: 0, scale: 0.92 }, { autoAlpha: 1, scale: 1, y: 262, duration: 0.35, ease: 'power3.out', immediateRender: false }, Math.min(tBack + 0.15, END - 0.45));
}
