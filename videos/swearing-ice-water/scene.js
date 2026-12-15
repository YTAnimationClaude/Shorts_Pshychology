// Swearing and the ice-water test. Format "experiment".
// Storyboard (stage x 70–1010, y 290–1200; captions ~1310).
//  1 hook    frame 0 (captions off): "YOUR HAND CAN STAND / ICE WATER LONGER / IF YOU SWEAR"; below, a big bucket of
//            ice water with a paper arm dipped in from the left and a coral grawlix bubble (#@$%!) beside it.
//  2 bucket  hook out; kicker "ONE STUDY"; a paper student (left), a smaller bucket (right), a stopwatch (upper
//            right); on "plunge" the arm dips into the water with a splash ring; cubes bob on "ice".
//  3 calm    a paper speech bubble "WOODEN" over the student; the stopwatch runs; at the beat's end the hand
//            jumps out and a paper mark stays on the stopwatch where trial 1 stopped.
//  4 swear   the bubble becomes a coral grawlix that shakes; the hand goes back in; the stopwatch restarts.
//  5 longer  the hand passes the paper mark; a sun arc from the mark to the hand; the stopwatch pulses; hand out.
//  6 hurt    a "PAIN" tag with a sun down-arrow over the student on "less"; a coral heart on the student's
//            chest beats, faster on "faster", with a coral up-arrow.
//  7 again   lab clears; kicker "LATER STUDIES"; three small stopwatches fill, sun checks under each.
//  8 fake    kicker "MADE-UP SWEAR WORDS"; a paper student centre; cyan bubbles "FOUCH" and "TWIZPIPE" pop on
//            their words.
//  9 flop    the bubbles sag and turn grey; a coral cross over each (no text: the captions carry the words).
// 10 why     kicker "ONE LEADING IDEA"; Lobe centre; a coral grawlix pops on "swear"; sun burst lines on "emotion".
// 11 jolt    a sun lightning bolt zaps in on "jolt"; Lobe goes wide-eyed and shakes.
// 12 dull    a "PAIN" slider at the right; its coral fill drains on "down"; Lobe looks at it, relaxed.
// 13 line    (captions off) "IT'S NOT THE WORD / THAT HELPS".
// 14 loop    (captions off) "IT'S THE JOLT / BEHIND IT" with the bolt; then the hook frame returns: frame 0.
import { background, headline, label, kicker, fx, canvas, arrow, ring, Lobe, place, C, el, svg } from '/engine/js/kit.js';

export const tail = 0.4;
export const thumbAt = 0;
export const thumb = { line: 'COULD A BAD WORD\nBEAT *ICE WATER*?', lobe: false };
export const captionPos = { y: 1310, yQuiet: 1290 };

const WATER = '#9EEBFF', METAL = '#8D94B8', METAL2 = '#6E76A0';
const clamp01 = (v) => Math.max(0, Math.min(1, v));

// small pill tag (display type on ink)
function tag(parent, text, { x, y, color, size = 46 }) {
  const n = el('div', 't-display', { padding: '8px 20px', borderRadius: '18px', background: C.ink, color, fontSize: size + 'px', whiteSpace: 'nowrap' }, text);
  parent.appendChild(n); place(n, x, y); return n;
}

// a speech bubble (HTML) with a tail at the bottom, left or right
function bubble(parent, text, { x, y, bg, color, size = 64, side = 'left' }) {
  const n = el('div', 't-display', { position: 'absolute', padding: '18px 34px 14px', borderRadius: '34px', background: bg, color, fontSize: size + 'px', whiteSpace: 'nowrap' }, text);
  const t = el('div', '', { position: 'absolute', bottom: '-16px', width: '36px', height: '36px', background: bg, transform: 'rotate(45deg)', borderRadius: '6px' });
  t.style[side] = '44px';
  n.appendChild(t);
  parent.appendChild(n); place(n, x, y); return n;
}

// a pawn (the kit's figure shape) drawn into an SVG group; bottom of the body at y + 48 s
function pawn(parent, x, y, s, color) {
  const g = svg('g', { transform: `translate(${x - 50 * s} ${y - 50 * s}) scale(${s})` });
  g.appendChild(svg('ellipse', { cx: 50, cy: 99, rx: 34, ry: 4.5, fill: 'rgba(3,5,16,.45)' }));
  g.appendChild(svg('path', { d: 'M12 98 C12 66 28 50 50 50 C72 50 88 66 88 98 Z', fill: color }));
  g.appendChild(svg('circle', { cx: 50, cy: 27, r: 19, fill: color }));
  parent.appendChild(g);
  return g;
}

// a bucket of ice water, rim centre (cx, cy), scale s. g.arm is the layer between the body and the water.
function bucket(parent, cx, cy, s) {
  const g = svg('g', { transform: `translate(${cx} ${cy}) scale(${s})` });
  g.appendChild(svg('path', { d: 'M-146 6 C-150 -150 150 -150 146 6', fill: 'none', stroke: METAL2, 'stroke-width': 9, 'stroke-linecap': 'round' }));
  g.appendChild(svg('path', { d: 'M-150 0 L-116 206 Q0 222 116 206 L150 0 Z', fill: METAL }));
  g.appendChild(svg('path', { d: 'M-140 58 L140 58 L136 80 L-136 80 Z', fill: METAL2, opacity: 0.55 }));
  g.appendChild(svg('path', { d: 'M-127 150 L127 150 L124 170 L-124 170 Z', fill: METAL2, opacity: 0.55 }));
  const arm = svg('g', {}); g.appendChild(arm);
  g.appendChild(svg('ellipse', { cx: 0, cy: 0, rx: 142, ry: 27, fill: WATER }));
  g.appendChild(svg('ellipse', { cx: 0, cy: 3, rx: 108, ry: 17, fill: C.cyan, opacity: 0.45 }));
  const ice = svg('g', {}); g.appendChild(ice);
  for (const [x, y, r] of [[-82, -4, -12], [-12, 6, 9], [66, -6, -20]]) {
    const cube = svg('g', { transform: `translate(${x} ${y}) rotate(${r})` }, [
      svg('rect', { x: -26, y: -22, width: 52, height: 44, rx: 10, fill: C.paper, opacity: 0.95 }),
      svg('rect', { x: -16, y: -14, width: 18, height: 10, rx: 4, fill: '#FFFFFF' }),
    ]);
    ice.appendChild(cube);
  }
  g.appendChild(svg('ellipse', { cx: 0, cy: 0, rx: 150, ry: 30, fill: 'none', stroke: '#C3C8E0', 'stroke-width': 10 }));
  const wisps = svg('g', { opacity: 0.75 });
  for (const x of [-70, 10, 85]) wisps.appendChild(svg('path', { d: `M${x} -40 c-14 -18 14 -30 0 -50 c-14 -18 12 -28 0 -46`, fill: 'none', stroke: C.cyan, 'stroke-width': 7, 'stroke-linecap': 'round' }));
  g.appendChild(wisps);
  parent.appendChild(g);
  g.arm = arm; g.ice = ice; g.wisps = wisps;
  return g;
}

// stopwatch at (cx, cy), radius r. .set(p) drives the arc and the hand.
function stopwatch(parent, cx, cy, r) {
  const g = svg('g', {});
  g.appendChild(svg('rect', { x: cx - 22, y: cy - r - 40, width: 44, height: 30, rx: 8, fill: METAL }));
  g.appendChild(svg('rect', { x: cx - 36, y: cy - r - 52, width: 72, height: 18, rx: 8, fill: C.paper }));
  g.appendChild(svg('circle', { cx, cy, r, fill: C.ink3, stroke: C.paper, 'stroke-width': 10 }));
  const rg = ring(g, cx, cy, r - 22, { color: C.sun, width: 16 });
  const hand = svg('line', { x1: cx, y1: cy, x2: cx, y2: cy - (r - 34), stroke: C.paper, 'stroke-width': 8, 'stroke-linecap': 'round' });
  g.appendChild(hand);
  g.appendChild(svg('circle', { cx, cy, r: 11, fill: C.paper }));
  parent.appendChild(g);
  g.set = (p) => { rg.set(p); hand.setAttribute('transform', `rotate(${(p * 360).toFixed(2)} ${cx} ${cy})`); };
  g.set(0);
  return g;
}

function check(parent, x, y, s = 1, color = C.sun) {
  const p = svg('path', { d: `M${x - 22 * s} ${y} L${x - 6 * s} ${y + 16 * s} L${x + 24 * s} ${y - 18 * s}`, fill: 'none', stroke: color, 'stroke-width': 11 * s, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  parent.appendChild(p); return p;
}
function cross(parent, x, y, r, color = C.coral, w = 14) {
  const g = svg('g', { stroke: color, 'stroke-width': w, 'stroke-linecap': 'round' }, [
    svg('path', { d: `M${x - r} ${y - r} L${x + r} ${y + r}` }), svg('path', { d: `M${x + r} ${y - r} L${x - r} ${y + r}` }),
  ]);
  parent.appendChild(g); return g;
}
function heart(parent, x, y, s, color = C.coral) {
  const g = svg('g', { transform: `translate(${x} ${y}) scale(${s})` }, [
    svg('path', { d: 'M0 34 C-70 -8 -44 -66 0 -32 C44 -66 70 -8 0 34 Z', fill: color }),
  ]);
  parent.appendChild(g); return g;
}
function bolt(parent, x, y, s, color = C.sun) {
  const g = svg('g', { transform: `translate(${x} ${y}) scale(${s})` }, [
    svg('path', { d: 'M18 -90 L-46 12 L-4 12 L-22 90 L48 -18 L6 -18 Z', fill: color, 'stroke-linejoin': 'round' }),
  ]);
  parent.appendChild(g); return g;
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx, { glowA: C.cyan, glowB: C.violet });
  const back = canvas(ctx.layer('back', 5));
  const L = ctx.layer('main', 10);
  const over = canvas(ctx.layer('overlay', 20));
  const popIn = (n, at, ox, oy, dur = 0.32) => { gsap.set(n, { autoAlpha: 0 }); return tl.fromTo(n, { autoAlpha: 0, scale: 0.6, svgOrigin: `${ox} ${oy}` }, { autoAlpha: 1, scale: 1, svgOrigin: `${ox} ${oy}`, duration: dur, ease: ctx.EASE.in, immediateRender: false }, at); };
  const hide = (nodes, at, d = 0.2) => tl.to(nodes, { autoAlpha: 0, duration: d, ease: 'none' }, at);

  const tBucket = cue('bucket'), tCalm = cue('calm'), tSwear = cue('swear'), tLonger = cue('longer'), tHurt = cue('hurt');
  const tAgain = cue('again'), tFake = cue('fake'), tFlop = cue('flop'), tWhy = cue('why'), tJolt = cue('jolt');
  const tDull = cue('dull'), tLine = cue('line'), tLoop = cue('loop');

  // ---------------------------------------------------------- 1 hook (frame 0)
  const hookG = svg('g', {}); back.appendChild(hookG);
  const HB = bucket(hookG, 600, 960, 1.15);
  HB.arm.appendChild(svg('path', { d: 'M-440 -150 C-260 -190 -90 -150 -40 -6', fill: 'none', stroke: C.paper, 'stroke-width': 46, 'stroke-linecap': 'round' }));
  HB.arm.appendChild(svg('path', { d: 'M-470 -142 C-400 -158 -340 -168 -290 -170', fill: 'none', stroke: C.violet, 'stroke-width': 60, 'stroke-linecap': 'butt' }));
  const h1 = headline(L, 'YOUR HAND CAN STAND\n*ICE* *WATER* LONGER\nIF YOU _SWEAR_', { y: 420, size: 88 });
  const g1 = bubble(L, '#@$%!', { x: 830, y: 660, bg: C.coral, color: C.paper, size: 76, side: 'left' });
  // the hook wisps drift gently (deterministic, period matches the loop well enough: tiny amplitude)
  ctx.onFrame((t) => {
    const k = Math.sin(t * 2.4) * 6;
    HB.wisps.setAttribute('transform', `translate(0 ${k.toFixed(2)})`);
  });

  // ---------------------------------------------------------- 2 bucket: the lab
  fx.out(tl, h1, tBucket - 0.24); fx.out(tl, g1, tBucket - 0.24);
  hide(hookG, tBucket - 0.3);
  ctx.sfx('swish', tBucket - 0.22, { gain: 0.45 });
  const kStudy = kicker(L, 'ONE STUDY', { y: 340 });
  fx.in(tl, kStudy, tBucket - 0.05);

  const lab = svg('g', {}); over.appendChild(lab);
  const PX = 290, PY = 1012, PS = 2.5;            // student: head centre y = PY - 23 PS, body bottom = PY + 48 PS
  const BX = 720, BY = 985, BS = 0.85;
  const B = bucket(lab, BX, BY, BS);
  // the arm lives in the bucket's arm layer (bucket coordinates); shoulder in stage px -> bucket px
  const toB = (x, y) => [(x - BX) / BS, (y - BY) / BS];
  const [sx, sy] = toB(PX + 26 * PS, PY + 8 * PS);
  const armG = svg('g', {}); B.arm.appendChild(armG);
  armG.appendChild(svg('path', { d: `M${sx} ${sy} C${sx + 140} ${sy - 170} ${-120} ${-150} ${-30} ${-4}`, fill: 'none', stroke: C.paper, 'stroke-width': 40, 'stroke-linecap': 'round' }));
  const student = pawn(lab, PX, PY, PS, C.paper);
  const SW = { x: 800, y: 560, r: 104 };
  const watch = stopwatch(lab, SW.x, SW.y, SW.r);
  gsap.set(lab, { autoAlpha: 0 });
  tl.to(lab, { autoAlpha: 1, duration: 0.3, ease: 'none' }, tBucket - 0.05);
  ctx.sfx('pop', tBucket, { gain: 0.45 });

  // arm out (rotated up about the shoulder) / in
  const OUT = -24;
  gsap.set(armG, { rotation: OUT, svgOrigin: `${sx} ${sy}` });
  const armIn = (at) => tl.to(armG, { rotation: 0, svgOrigin: `${sx} ${sy}`, duration: 0.3, ease: 'power2.in' }, at);
  const armOut = (at) => tl.to(armG, { rotation: OUT, svgOrigin: `${sx} ${sy}`, duration: 0.22, ease: 'power2.out' }, at);
  const splash = (at) => {
    const c = svg('ellipse', { cx: BX - 30 * BS, cy: BY + 6, rx: 20, ry: 6, fill: 'none', stroke: C.paper, 'stroke-width': 6, opacity: 0 });
    over.appendChild(c);
    tl.fromTo(c, { attr: { rx: 20, ry: 6 }, opacity: 0.95 }, { attr: { rx: 110, ry: 28 }, opacity: 0, duration: 0.55, ease: 'power2.out', immediateRender: false }, at);
    ctx.sfx('drop', at, { gain: 0.45 });
  };

  const tPl = cue('bucket:plunge') - 0.1;
  armIn(tPl);
  splash(tPl + 0.28);
  tl.to(B.ice, { y: 6, duration: 0.18, ease: 'power2.out', yoyo: true, repeat: 3 }, cue('bucket:ice') - 0.1);

  // the stopwatch: trial 1 (boring word) and trial 2 (swear word), driven per frame
  const t1s = tCalm - 0.05, t1e = Math.max(t1s + 1.2, cue('calm.end') + 0.05), P1 = 0.42;
  const t2s = cue('swear:again') - 0.05, t2e = Math.max(t2s + 2.0, cue('longer.end') + 0.1), P2 = 0.82;
  ctx.onFrame((t) => {
    let p = 0;
    if (t >= t1s && t < t2s) p = P1 * clamp01((t - t1s) / (t1e - t1s));
    else if (t >= t2s) p = P2 * clamp01((t - t2s) / (t2e - t2s));
    watch.set(p);
  });
  const markA = (P1 * 360 - 90) * Math.PI / 180, mr = SW.r - 22;
  const mark = svg('line', { x1: SW.x + (mr - 22) * Math.cos(markA), y1: SW.y + (mr - 22) * Math.sin(markA), x2: SW.x + (mr + 22) * Math.cos(markA), y2: SW.y + (mr + 22) * Math.sin(markA), stroke: C.paper, 'stroke-width': 10, 'stroke-linecap': 'round' });
  lab.appendChild(mark);
  gsap.set(mark, { autoAlpha: 0 });

  // ---------------------------------------------------------- 3 calm: a plain, boring word
  const bw = bubble(L, 'WOODEN', { x: PX + 30, y: 700, bg: C.paper, color: C.ink, size: 62, side: 'left' });
  fx.in(tl, bw, cue('calm:plain') - 0.12);
  ctx.sfx('pop', cue('calm:plain') - 0.12, { gain: 0.4 });
  ctx.sfx('tick', t1s, { gain: 0.35 });
  armOut(t1e);
  tl.set(mark, { autoAlpha: 1 }, t1e);
  ctx.sfx('swish', t1e, { gain: 0.35 });

  // ---------------------------------------------------------- 4 swear: again, with a swear word
  fx.out(tl, bw, tSwear - 0.15);
  armIn(t2s - 0.25);
  splash(t2s + 0.03);
  const g2 = bubble(L, '#@$%!', { x: PX + 30, y: 700, bg: C.coral, color: C.paper, size: 76, side: 'left' });
  const tSw = cue('swear:swear') - 0.12;
  fx.in(tl, g2, tSw);
  ctx.sfx('thud', tSw + 0.02, { gain: 0.5 });
  tl.to(g2, { rotation: 4, duration: 0.07, ease: 'sine.inOut', yoyo: true, repeat: 5 }, tSw + 0.35);
  tl.to(student, { x: -6, duration: 0.07, ease: 'sine.inOut', yoyo: true, repeat: 5 }, tSw + 0.35);

  // ---------------------------------------------------------- 5 longer: past the first mark
  const tPass = t2s + (t2e - t2s) * (P1 / P2);
  tl.to(watch, { scale: 1.08, svgOrigin: `${SW.x} ${SW.y}`, duration: 0.14, ease: 'power2.out', yoyo: true, repeat: 1 }, tPass);
  ctx.sfx('ding', tPass, { gain: 0.45 });
  const endA = (P2 * 360 - 90) * Math.PI / 180, ar = SW.r + 34;
  const pass = svg('path', { d: `M${SW.x + ar * Math.cos(markA)} ${SW.y + ar * Math.sin(markA)} A${ar} ${ar} 0 0 1 ${SW.x + ar * Math.cos(endA)} ${SW.y + ar * Math.sin(endA)}`, fill: 'none', stroke: C.sun, 'stroke-width': 10, 'stroke-linecap': 'round' });
  lab.appendChild(pass);
  gsap.set(pass, { autoAlpha: 0 });
  const tLg = cue('longer:longer') - 0.1;
  tl.set(pass, { autoAlpha: 1 }, tLg);
  fx.draw(tl, pass, tLg, Math.max(0.3, t2e - tLg));
  armOut(t2e);
  ctx.sfx('swish', t2e, { gain: 0.35 });

  // ---------------------------------------------------------- 6 hurt: less pain, faster heart
  fx.out(tl, g2, tHurt - 0.15);
  const painTag = tag(L, 'PAIN', { x: PX - 40, y: 700, color: C.cyan, size: 58 });
  const down = arrow(over, PX + 70, 650, PX + 70, 760, { color: C.sun, width: 11, bend: 0 });
  gsap.set(down, { autoAlpha: 0 });
  const tLess = cue('hurt:less') - 0.12;
  fx.in(tl, painTag, tLess);
  tl.set(down, { autoAlpha: 1 }, tLess);
  fx.draw(tl, down.path, tLess, 0.3);
  ctx.sfx('pop', tLess, { gain: 0.4 });
  const HX = PX, HY = PY + 22 * PS;
  const ht = heart(lab, HX, HY, 0.75);
  popIn(ht, cue('hurt:hearts') - 0.1, HX, HY);
  const tFast = cue('hurt:faster') - 0.1;
  tl.to(ht, { scale: 1.18, svgOrigin: `${HX} ${HY}`, duration: 0.2, ease: 'power2.out', yoyo: true, repeat: 1 }, cue('hurt:hearts') + 0.25);
  for (let i = 0; i < 5; i++) tl.to(ht, { scale: 1.22, svgOrigin: `${HX} ${HY}`, duration: 0.09, ease: 'power2.out', yoyo: true, repeat: 1 }, tFast + i * 0.22);
  const upA = arrow(over, HX + 100, HY + 40, HX + 100, HY - 70, { color: C.coral, width: 11, bend: 0 });
  gsap.set(upA, { autoAlpha: 0 });
  tl.set(upA, { autoAlpha: 1 }, tFast);
  fx.draw(tl, upA.path, tFast, 0.3);
  ctx.sfx('tick', tFast, { gain: 0.4, pitch: 3 });

  // ---------------------------------------------------------- 7 again: later studies
  fx.out(tl, kStudy, tAgain - 0.22); fx.out(tl, painTag, tAgain - 0.22);
  hide([lab, down, upA], tAgain - 0.22);
  ctx.sfx('whoosh', tAgain - 0.2, { gain: 0.45 });
  const kLater = kicker(L, 'LATER STUDIES', { y: 340 });
  fx.in(tl, kLater, tAgain - 0.05);
  const MX = [270, 540, 810], MY = 720;
  const minis = MX.map((x) => stopwatch(over, x, MY, 92));
  const miniChecks = MX.map((x) => check(over, x, MY + 190, 1.3));
  minis.forEach((m, i) => popIn(m, tAgain + i * 0.12, MX[i], MY));
  ctx.sfx('pop', tAgain, { gain: 0.45 });
  const tSame = cue('again:same') - 0.6;
  ctx.onFrame((t) => minis.forEach((m, i) => m.set(0.8 * clamp01((t - (tAgain + 0.2 + i * 0.12)) / Math.max(0.6, tSame + 0.5 - tAgain)))));
  miniChecks.forEach((c, i) => popIn(c, cue('again:same') - 0.1 + i * 0.1, MX[i], MY + 190, 0.26));
  ctx.sfx('ding', cue('again:same') - 0.1, { gain: 0.45 });

  // ---------------------------------------------------------- 8 fake: made-up swear words
  fx.out(tl, kLater, tFake - 0.22);
  hide([...minis, ...miniChecks], tFake - 0.22);
  ctx.sfx('swish', tFake - 0.2, { gain: 0.45 });
  const kFake = kicker(L, 'MADE-UP SWEAR WORDS', { y: 340 });
  fx.in(tl, kFake, cue('fake:made-up') - 0.1);
  const p2 = svg('g', {}); over.appendChild(p2);
  pawn(p2, 540, 990, 2.4, C.paper);
  gsap.set(p2, { autoAlpha: 0 });
  tl.fromTo(p2, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.32, ease: ctx.EASE.in, immediateRender: false }, tFake - 0.05);
  const fb1 = bubble(L, 'FOUCH!', { x: 330, y: 600, bg: C.cyan, color: C.ink, size: 80, side: 'right' });
  const fb2 = bubble(L, 'TWIZPIPE!', { x: 735, y: 760, bg: C.cyan, color: C.ink, size: 80, side: 'left' });
  fx.in(tl, fb1, cue('fake:fouch') - 0.12);
  fx.in(tl, fb2, cue('fake:twizpipe') - 0.12);
  ctx.sfx('pop', cue('fake:fouch') - 0.12, { gain: 0.45, pitch: 2 });
  ctx.sfx('pop', cue('fake:twizpipe') - 0.12, { gain: 0.45, pitch: 5 });

  // ---------------------------------------------------------- 9 flop: they didn't work nearly as well
  const tDid = cue('flop:didn\'t') - 0.12;
  tl.to(fb1, { rotation: -10, y: '+=40', backgroundColor: C.mute, duration: 0.4, ease: 'power2.inOut' }, tDid);
  tl.to(fb2, { rotation: 9, y: '+=40', backgroundColor: C.mute, duration: 0.4, ease: 'power2.inOut' }, tDid + 0.08);
  const x1 = cross(over, 330, 640, 54), x2 = cross(over, 735, 800, 54);
  popIn(x1, tDid + 0.3, 330, 640, 0.26);
  popIn(x2, tDid + 0.42, 735, 800, 0.26);
  ctx.sfx('brake', tDid, { gain: 0.3, pitch: -3 });
  ctx.sfx('thud', tDid + 0.3, { gain: 0.5 });

  // ---------------------------------------------------------- 10 why: a burst of emotion
  fx.out(tl, kFake, tWhy - 0.22); fx.out(tl, fb1, tWhy - 0.22); fx.out(tl, fb2, tWhy - 0.22);
  hide([p2, x1, x2], tWhy - 0.22);
  ctx.sfx('whoosh', tWhy - 0.2, { gain: 0.45 });
  const kIdea = kicker(L, 'ONE LEADING IDEA', { y: 340 });
  fx.in(tl, kIdea, tWhy - 0.05);
  const LX = 540, LY = 860;
  const lobe = Lobe(L, { x: LX, y: LY, size: 300 });
  lobe.idle(ctx);
  gsap.set(lobe, { autoAlpha: 0 });
  tl.fromTo(lobe, { autoAlpha: 0, scale: 0.7 }, { autoAlpha: 1, scale: 1, duration: 0.38, ease: ctx.EASE.in, immediateRender: false }, tWhy + 0.1);
  const g3 = bubble(L, '#@$%!', { x: 300, y: 560, bg: C.coral, color: C.paper, size: 72, side: 'right' });
  fx.in(tl, g3, cue('why:swear') - 0.12);
  ctx.sfx('pop', cue('why:swear') - 0.12, { gain: 0.45 });
  lobe.lookTo(tl, cue('why:swear') - 0.05, -0.8, -0.8, 0.2);
  const burst = svg('g', {}); over.appendChild(burst);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2 + 0.13;
    burst.appendChild(svg('path', { d: `M${LX + 205 * Math.cos(a)} ${LY + 190 * Math.sin(a)} L${LX + 265 * Math.cos(a)} ${LY + 245 * Math.sin(a)}`, stroke: C.sun, 'stroke-width': 12, 'stroke-linecap': 'round' }));
  }
  const tEmo = cue('why:emotion') - 0.12;
  popIn(burst, tEmo, LX, LY, 0.34);
  ctx.sfx('shimmer', tEmo, { gain: 0.4 });
  lobe.lookTo(tl, tEmo, 0, 0, 0.2);

  // ---------------------------------------------------------- 11 jolt: a tiny fight-or-flight jolt
  const bt = bolt(over, 790, 560, 1.15);
  const tJ = cue('jolt:jolt') - 0.12;
  popIn(bt, tJ, 790, 560, 0.24);
  ctx.sfx('thud', tJ + 0.02, { gain: 0.6 });
  lobe.surprise(tl, tJ, 0.6);
  tl.to(lobe, { x: '+=8', duration: 0.05, ease: 'sine.inOut', yoyo: true, repeat: 5 }, tJ + 0.05);
  tl.to(burst, { scale: 1.1, svgOrigin: `${LX} ${LY}`, duration: 0.12, ease: 'power2.out', yoyo: true, repeat: 1 }, tJ + 0.05);

  // ---------------------------------------------------------- 12 dull: turns your pain down
  hide([burst], tDull - 0.15);
  fx.out(tl, g3, tDull - 0.15);
  hide([bt], tDull - 0.15);
  tl.to(lobe, { x: LX - 110, duration: 0.4, ease: ctx.EASE.move }, tDull - 0.1);
  const SX = 860, ST = 560, SB = 1060;
  const slider = svg('g', {}); over.appendChild(slider);
  slider.appendChild(svg('rect', { x: SX - 34, y: ST, width: 68, height: SB - ST, rx: 34, fill: C.ink3, stroke: C.line, 'stroke-width': 4 }));
  const fill = svg('rect', { x: SX - 22, y: ST + 12, width: 44, height: SB - ST - 24, rx: 22, fill: C.coral });
  slider.appendChild(fill);
  const knob = svg('circle', { cx: SX, cy: ST + 34, r: 40, fill: C.paper });
  slider.appendChild(knob);
  gsap.set(slider, { autoAlpha: 0 });
  tl.to(slider, { autoAlpha: 1, duration: 0.25, ease: 'none' }, tDull);
  const painL = label(L, 'PAIN', { x: SX, y: ST - 56, size: 50, color: C.cyan, cls: 't-display' });
  fx.in(tl, painL, tDull);
  ctx.sfx('pop', tDull, { gain: 0.4 });
  lobe.lookTo(tl, tDull + 0.2, 1, -0.3, 0.25);
  const tDn = cue('dull:down') - 0.35;
  const low = SB - ST - 24 - 120;
  tl.to(fill, { attr: { y: ST + 12 + low, height: 120 }, duration: 0.6, ease: 'power2.inOut' }, tDn);
  tl.to(knob, { attr: { cy: SB - 34 - 60 }, duration: 0.6, ease: 'power2.inOut' }, tDn);
  ctx.sfx('drop', tDn + 0.1, { gain: 0.4 });
  lobe.squint(tl, cue('dull:down') + 0.15, 0.5, 0.35);

  // ---------------------------------------------------------- 13 line (captions off)
  fx.out(tl, kIdea, tLine - 0.22); fx.out(tl, painL, tLine - 0.22); fx.out(tl, lobe, tLine - 0.22);
  hide([slider], tLine - 0.22);
  ctx.sfx('whoosh', tLine - 0.2, { gain: 0.45 });
  const hL = headline(L, 'IT\'S NOT THE *WORD*\nTHAT HELPS', { y: 640, size: 112 });
  gsap.set(hL, { autoAlpha: 0 });
  fx.words(tl, hL, tLine - 0.05, { stagger: 0.08 });
  ctx.sfx('ding', cue('line:word') - 0.05, { gain: 0.45 });

  // ---------------------------------------------------------- 14 loop (captions off), back to frame 0
  fx.out(tl, hL, tLoop - 0.2);
  const hJ = headline(L, 'IT\'S THE _JOLT_\nBEHIND IT', { y: 560, size: 120 });
  gsap.set(hJ, { autoAlpha: 0 });
  fx.words(tl, hJ, tLoop - 0.05, { stagger: 0.08 });
  const bt2 = bolt(over, 540, 900, 1.5);
  popIn(bt2, cue('loop:jolt') - 0.1, 540, 900, 0.26);
  ctx.sfx('thud', cue('loop:jolt') - 0.08, { gain: 0.55 });
  hide([hJ, bt2], ctx.dur - 0.2, 0.18);
  tl.set(h1, { y: 420, scale: 1 }, ctx.dur - 0.25);
  tl.set(g1, { y: 660, scale: 1 }, ctx.dur - 0.25);
  tl.to([h1, g1, hookG], { autoAlpha: 1, duration: 0.2, ease: 'none' }, ctx.dur - 0.05);
}
