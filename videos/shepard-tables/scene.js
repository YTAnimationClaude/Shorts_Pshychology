// Shepard tables. Format "try-it".
// Storyboard (stage x 70–1010, y 290–1200; captions ~1300):
//  1 hook        frame 0: "YOUR EYES ARE LYING ABOUT THESE TWO TABLES"; two flat-drawn tables on legs:
//                left top long and thin (its long side runs away up-right), right top short and wide.
//                Both tops are the same parallelogram, the right one turned by the angle between its sides.
//  2 ask/guess   "WHICH TOP IS LONGER?" (captions off); nothing moves while the viewer judges.
//  3 most        tags pop: "LONGER" (sun) over the left table, "SHORTER" (mute) over the right.
//  4 lift        the left top rises off its legs, gains a cyan rim; a dashed outline marks where it was.
//  5 turn        it turns clockwise by 80 degrees, in the air.
//  6 drop/land   it glides over the right table and drops onto it: edge to edge, nothing peeks out.
//  7 same        "A PERFECT FIT. THE EXACT SAME SHAPE." (captions off); the rim pulses.
//  8 back        it flies back, unturns and lands on its own legs.
//  9 grows       "AND IT STRETCHES AGAIN" (captions off): long and thin again.
// 10 name        tables shrink up; kicker + "THE SHEPARD TABLES ILLUSION" (captions off).
// 11 flat        tables back; fills drain to outlines: just lines on a flat screen.
// 12 room        fills return, an oblique floor of tiles fades in under them; Lobe pops in below.
// 13 away        coral arrows run along each top's receding side: "RUNS AWAY FROM YOU".
// 14 stretch     dashed sun ghosts stretch each top along that side: the brain's version.
// 15 know        ghosts go; "STILL LOOKS LONGER" over the left table; Lobe squints.
// 16 line        tables go; Lobe + "YOUR EYES SEE THE DRAWING." / "YOUR BRAIN SEES THE TABLE." (captions off).
// 17 loop        back to frame 0.
import { background, headline, label, kicker, fx, canvas, arrow, Lobe, place, C, svg, clamp } from '/engine/js/kit.js';

export const tail = 0.3;
export const thumbAt = 0;
export const thumb = { line: 'WHICH TOP IS\n*LONGER*?' };
export const captionPos = { y: 1300, yQuiet: 1292 };

const f = (v) => v.toFixed(2);
const DEG = Math.PI / 180;
const A = 58, B = -22;                 // edge directions (degrees, y up)
const TURN = A - B;                    // 80: the right top is the left top turned clockwise by this
const LL = 390, SS = 165;              // long and short side of the top
const THK = 22, LEG = 150, LW = 22;    // top thickness, leg length, leg width
const dir = (deg, len) => [len * Math.cos(deg * DEG), -len * Math.sin(deg * DEG)];
const add = (p, q, k = 1) => [p[0] + k * q[0], p[1] + k * q[1]];
const rot = (p, deg) => { const c = Math.cos(deg * DEG), s = Math.sin(deg * DEG); return [p[0] * c - p[1] * s, p[0] * s + p[1] * c]; }; // y-down: + = clockwise
const pts = (arr) => arr.map((p) => `${f(p[0])},${f(p[1])}`).join(' ');
const smooth = (x) => { const c = clamp(x); return c * c * (3 - 2 * c); };
const easeIn = (x) => { const c = clamp(x); return c * c * c; };
const inOut = (x) => { const c = clamp(x); return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2; };

// the top, relative to its own centroid
const U = dir(A, LL), V = dir(B, SS);
const TOP = (() => { const q = [[0, 0], U, add(U, V), V]; const c = [(U[0] + V[0]) / 2, (U[1] + V[1]) / 2]; return q.map((p) => [p[0] - c[0], p[1] - c[1]]); })();
const PL = [292, 700];                 // centroid of the left top
const PR = [772, 742];                 // centroid of the right top
const TOP_L = TOP.map((p) => add(PL, p));
const TOP_R = TOP.map((p) => add(PR, rot(p, TURN)));

const SUN = C.sun, SKIRT = '#B98E14', LEGC = '#5468FF', LEGD = '#3A4BD0';

// a table under a given top (4 points): back leg, front legs, skirt along the lower boundary
function table(g, top) {
  const iL = top.reduce((b, p, i) => (p[0] < top[b][0] ? i : b), 0);
  const iR = top.reduce((b, p, i) => (p[0] > top[b][0] ? i : b), 0);
  const iB = top.reduce((b, p, i) => (p[1] > top[b][1] ? i : b), 0);
  const iT = [0, 1, 2, 3].find((i) => i !== iL && i !== iR && i !== iB);
  const leg = (p, side, back) => svg('rect', { x: f(p[0] - LW / 2 + side * LW * 0.55), y: f(p[1] + (back ? 0 : THK - 2)), width: LW, height: back ? LEG + THK : LEG, fill: back ? LEGD : LEGC });
  g.appendChild(leg(top[iT], 0, true));
  const lower = [top[iL], top[iB], top[iR]];
  g.appendChild(svg('polygon', { points: pts([...lower, ...lower.slice().reverse().map((p) => add(p, [0, THK]))]), fill: SKIRT }));
  g.appendChild(leg(top[iL], 1, false));
  g.appendChild(leg(top[iB], 0, false));
  g.appendChild(leg(top[iR], -1, false));
  return { iL, iR, iB, iT };
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx, { glowA: C.violet, glowB: C.cyan });
  const L = ctx.layer('main', 10);

  // ---------------------------------------------------------- the stimulus (frame 0)
  const field = svg('svg', { width: 1080, height: 1920, viewBox: '0 0 1080 1920' });
  field.style.overflow = 'visible';
  // floor tiles in the tables' own two directions (phase 12)
  const floor = svg('g', { opacity: 0 });
  const clipId = 'floorclip';
  field.appendChild(svg('defs', {}, [svg('clipPath', { id: clipId }, [svg('rect', { x: 90, y: 420, width: 900, height: 780, rx: 46 })])]));
  const fg = svg('g', { 'clip-path': `url(#${clipId})` });
  const ua = dir(A, 1), ub = dir(B, 1);
  for (let k = -14; k <= 14; k++) {
    const o1 = add([540, 820], ub, k * 82), o2 = add([540, 820], ua, k * 82);
    fg.appendChild(svg('line', { x1: f(o1[0] - ua[0] * 1400), y1: f(o1[1] - ua[1] * 1400), x2: f(o1[0] + ua[0] * 1400), y2: f(o1[1] + ua[1] * 1400), stroke: C.line, 'stroke-width': 4 }));
    fg.appendChild(svg('line', { x1: f(o2[0] - ub[0] * 1400), y1: f(o2[1] - ub[1] * 1400), x2: f(o2[0] + ub[0] * 1400), y2: f(o2[1] + ub[1] * 1400), stroke: C.line, 'stroke-width': 4 }));
  }
  floor.appendChild(fg);
  field.appendChild(floor);

  const tblL = svg('g', {}); const tblR = svg('g', {});
  table(tblL, TOP_L);
  const rIdx = table(tblR, TOP_R);
  field.appendChild(tblL); field.appendChild(tblR);
  const topR = svg('polygon', { points: pts(TOP_R), fill: SUN, stroke: SUN, 'stroke-width': 2, 'stroke-linejoin': 'round' });
  tblR.appendChild(topR);
  // where the left top was (after it lifts)
  const was = svg('polygon', { points: pts(TOP_L), fill: 'none', stroke: C.cyan, 'stroke-width': 4, 'stroke-dasharray': '14 12', opacity: 0 });
  field.appendChild(was);
  // the stretch ghosts (phase 14), the receding-side arrows (phase 13)
  const ghostL = svg('polygon', { points: pts(TOP_L), fill: 'rgba(255,210,63,.16)', stroke: SUN, 'stroke-width': 5, 'stroke-dasharray': '16 10', opacity: 0 });
  const ghostR = svg('polygon', { points: pts(TOP_R), fill: 'rgba(255,210,63,.16)', stroke: SUN, 'stroke-width': 5, 'stroke-dasharray': '16 10', opacity: 0 });
  field.appendChild(ghostL); field.appendChild(ghostR);
  // the left top itself: the one that moves
  const mover = svg('g', {});
  const moverTop = svg('polygon', { points: pts(TOP), fill: SUN, stroke: SUN, 'stroke-width': 2, 'stroke-linejoin': 'round' });
  const rim = svg('polygon', { points: pts(TOP), fill: 'none', stroke: C.cyan, 'stroke-width': 6, 'stroke-linejoin': 'round', opacity: 0 });
  const shadow = svg('polygon', { points: pts(TOP), fill: 'rgba(4,6,15,.45)', opacity: 0 });
  mover.appendChild(moverTop); mover.appendChild(rim);
  field.insertBefore(shadow, ghostL);
  field.appendChild(mover);
  const arrows = svg('g', { opacity: 0 });
  field.appendChild(arrows);

  const stim = document.createElement('div');
  stim.style.width = '1080px'; stim.style.height = '1920px';
  stim.appendChild(field);
  L.appendChild(stim); place(stim, 540, 960);
  gsap.set(stim, { transformOrigin: '540px 760px' });

  const h0 = headline(L, 'YOUR EYES ARE LYING ABOUT\nTHESE *TWO* *TABLES*', { y: 262, size: 72 });

  // ---------------------------------------------------------- phase 2: which top is longer?
  const tAs = cue('ask') - 0.1;
  const h1 = headline(L, 'WHICH TOP IS\n*LONGER?*', { y: 262, size: 88 });
  gsap.set(h1, { autoAlpha: 0 });
  fx.out(tl, h0, tAs - 0.12);
  fx.words(tl, h1, tAs, { stagger: 0.08 });
  ctx.sfx('pop', cue('ask:longer') - 0.1, { gain: 0.4 });

  // ---------------------------------------------------------- phase 3: most say left
  const tMo = cue('most:left') - 0.1;
  const tagL = label(L, 'LONGER', { x: 250, y: 400, size: 50, color: C.ink, cls: 't-display' });
  Object.assign(tagL.style, { background: SUN, padding: '4px 24px 8px', borderRadius: '30px' });
  const tagR = label(L, 'SHORTER', { x: 790, y: 520, size: 50, color: C.ink, cls: 't-display' });
  Object.assign(tagR.style, { background: C.mute, padding: '4px 24px 8px', borderRadius: '30px' });
  gsap.set([tagL, tagR], { autoAlpha: 0 });
  fx.in(tl, tagL, tMo);
  fx.in(tl, tagR, tMo + 0.25);
  ctx.sfx('pop', tMo, { gain: 0.5 });
  ctx.sfx('pop', tMo + 0.25, { gain: 0.4, pitch: 0.85 });
  fx.pulse(tl, tagL, cue('most:lot') - 0.1, { scale: 1.15 });

  // ---------------------------------------------------------- phases 4–9: lift, turn, drop, back
  const tLi = cue('lift') - 0.1;
  const h2 = headline(L, '*LIFT* IT OFF', { y: 270, size: 100 });
  const h3 = headline(L, '*TURN* IT', { y: 270, size: 100 });
  const h4 = headline(L, 'SET IT ON THE *RIGHT*', { y: 270, size: 92 });
  const h5 = headline(L, 'A PERFECT FIT.\nTHE *EXACT* *SAME* SHAPE.', { y: 262, size: 76 });
  const h6 = headline(L, 'PUT IT *BACK*', { y: 270, size: 100 });
  const h7 = headline(L, 'AND IT *STRETCHES*\nAGAIN', { y: 262, size: 84 });
  gsap.set([h2, h3, h4, h5, h6, h7], { autoAlpha: 0 });
  fx.out(tl, h1, tLi - 0.12);
  fx.out(tl, tagL, tLi - 0.12); fx.out(tl, tagR, tLi - 0.12);
  fx.words(tl, h2, tLi);

  const H = 120;
  const t1 = cue('lift:lift') - 0.05;
  const t2 = Math.max(cue('turn:turn') - 0.1, t1 + 0.6);
  const t3 = Math.max(cue('drop:set') - 0.1, t2 + 0.75);
  const t4 = Math.max(cue('drop.end') - 0.05, t3 + 0.85);
  const t5 = cue('back') - 0.1;
  const segs = [
    { t: t1, d: 0.55, to: { y: PL[1] - H } },
    { t: t2, d: 0.7, to: { r: TURN } },
    { t: t3, d: 0.85, to: { x: PR[0], y: PR[1] - H * 0.55 } },
    { t: t4, d: 0.26, to: { y: PR[1] }, e: easeIn },
    { t: t5, d: 0.3, to: { y: PR[1] - H } },
    { t: t5 + 0.3, d: 0.8, to: { x: PL[0], y: PL[1] - H, r: 0 } },
    { t: t5 + 1.12, d: 0.26, to: { y: PL[1] }, e: easeIn },
  ];
  const moverAt = (t) => {
    const full = { x: PL[0], y: PL[1], r: 0 }, cur = { ...full };
    for (const s of segs) {
      if (t < s.t) break;
      const p = (s.e || inOut)((t - s.t) / s.d);
      for (const k in s.to) { cur[k] = full[k] + (s.to[k] - full[k]) * p; full[k] = s.to[k]; }
    }
    return cur;
  };
  const landR = t4 + 0.26, landL = t5 + 1.38;

  // lift
  tl.to(rim, { opacity: 1, duration: 0.25 }, t1);
  tl.to(was, { opacity: 0.8, duration: 0.3 }, t1 + 0.2);
  tl.to(shadow, { opacity: 1, duration: 0.3 }, t1);
  ctx.sfx('swish', t1, { gain: 0.45 });
  // turn
  const tTu = cue('turn') - 0.1;
  fx.out(tl, h2, tTu - 0.1);
  fx.words(tl, h3, tTu);
  ctx.sfx('whoosh', t2, { gain: 0.45 });
  // drop
  const tDr = cue('drop') - 0.1;
  fx.out(tl, h3, tDr - 0.1);
  fx.words(tl, h4, tDr, { stagger: 0.08 });
  ctx.sfx('swish', t3, { gain: 0.45 });
  ctx.sfx('thud', landR, { gain: 0.7 });
  tl.to(shadow, { opacity: 0, duration: 0.1 }, landR - 0.05);
  // same
  const tSa = cue('same') - 0.08;
  fx.out(tl, h4, tSa - 0.15);
  fx.words(tl, h5, tSa, { stagger: 0.08 });
  ctx.sfx('ding', cue('same:fit') - 0.05, { gain: 0.75 });
  tl.to(rim, { attr: { 'stroke-width': 14 }, duration: 0.16, yoyo: true, repeat: 1, ease: 'power2.out' }, cue('same:fit') - 0.1);
  tl.to(rim, { attr: { 'stroke-width': 14 }, duration: 0.16, yoyo: true, repeat: 1, ease: 'power2.out' }, cue('same:same') - 0.1);
  // back
  const tBa = cue('back') - 0.1;
  fx.out(tl, h5, tBa - 0.15);
  fx.words(tl, h6, tBa);
  tl.to(shadow, { opacity: 1, duration: 0.15 }, t5);
  ctx.sfx('swish', t5 + 0.3, { gain: 0.45 });
  ctx.sfx('thud', landL, { gain: 0.6 });
  tl.to(shadow, { opacity: 0, duration: 0.1 }, landL - 0.05);
  tl.to(was, { opacity: 0, duration: 0.1 }, landL - 0.02);
  tl.to(rim, { opacity: 0, duration: 0.3 }, landL + 0.1);
  // grows
  const tGr = cue('grows') - 0.08;
  fx.out(tl, h6, tGr - 0.15);
  fx.words(tl, h7, tGr, { stagger: 0.08 });
  ctx.sfx('rise', cue('grows:stretches') - 0.2, { gain: 0.4 });
  const tagL2 = label(L, 'LONGER', { x: 250, y: 400, size: 50, color: C.ink, cls: 't-display' });
  Object.assign(tagL2.style, { background: SUN, padding: '4px 24px 8px', borderRadius: '30px' });
  gsap.set(tagL2, { autoAlpha: 0 });
  fx.in(tl, tagL2, cue('grows:again') - 0.1);
  ctx.sfx('pop', cue('grows:again') - 0.1, { gain: 0.45 });

  // ---------------------------------------------------------- phase 10: the name
  const tN = cue('name');
  fx.out(tl, h7, tN - 0.2); fx.out(tl, tagL2, tN - 0.2);
  tl.to(stim, { scale: 0.62, y: 960 - 170, duration: 0.6, ease: ctx.EASE.move }, tN - 0.15);
  ctx.sfx('whoosh', tN - 0.15, { gain: 0.6 });
  const k1 = kicker(L, 'IT HAS A NAME', { y: 900 });
  const hN = headline(L, 'THE SHEPARD\n*TABLES* ILLUSION', { y: 1050, size: 104 });
  gsap.set([k1, hN], { autoAlpha: 0 });
  fx.in(tl, k1, cue('name:called') - 0.1);
  fx.words(tl, hN, cue('name:shepard') - 0.1, { stagger: 0.12 });
  ctx.sfx('thud', cue('name:tables') - 0.05, { gain: 0.6 });

  // ---------------------------------------------------------- phase 11: just lines on a flat screen
  const tFl = cue('flat');
  fx.out(tl, k1, tFl - 0.2); fx.out(tl, hN, tFl - 0.2);
  tl.to(stim, { scale: 0.85, y: 960 + 30, duration: 0.6, ease: ctx.EASE.move }, tFl - 0.15);
  ctx.sfx('swish', tFl - 0.15, { gain: 0.5 });
  const kF = kicker(L, 'WHAT YOUR EYES GET', { y: 330 });
  const hF = headline(L, 'LINES ON A *FLAT* SCREEN', { y: 400, size: 64 });
  gsap.set([kF, hF], { autoAlpha: 0 });
  fx.in(tl, kF, tFl + 0.1);
  fx.words(tl, hF, cue('flat:lines') - 0.1, { stagger: 0.06 });
  const tLines = cue('flat:lines') - 0.1;
  const solids = [tblL, tblR];
  const lineArt = svg('g', { opacity: 0 });
  for (const P of [TOP_L, TOP_R]) lineArt.appendChild(svg('polygon', { points: pts(P), fill: 'none', stroke: C.paper, 'stroke-width': 5, 'stroke-linejoin': 'round' }));
  field.insertBefore(lineArt, arrows);
  tl.to(solids, { opacity: 0.12, duration: 0.4 }, tLines);
  tl.to([moverTop, topR], { opacity: 0, duration: 0.4 }, tLines);
  tl.to(lineArt, { opacity: 1, duration: 0.4 }, tLines);
  ctx.sfx('pop', tLines, { gain: 0.35 });

  // ---------------------------------------------------------- phase 12: two real tables in a room
  const tRo = cue('room');
  fx.out(tl, kF, tRo - 0.2); fx.out(tl, hF, tRo - 0.2);
  const kR = kicker(L, 'WHAT YOUR BRAIN BUILDS', { y: 330 });
  const hR = headline(L, 'TWO *REAL* TABLES', { y: 400, size: 64 });
  gsap.set([kR, hR], { autoAlpha: 0 });
  fx.in(tl, kR, tRo + 0.05);
  fx.words(tl, hR, cue('room:real') - 0.1, { stagger: 0.08 });
  tl.to(solids, { opacity: 1, duration: 0.4 }, cue('room:real') - 0.1);
  tl.to([moverTop, topR], { opacity: 1, duration: 0.4 }, cue('room:real') - 0.1);
  tl.to(lineArt, { opacity: 0, duration: 0.4 }, cue('room:real') - 0.1);
  tl.to(floor, { opacity: 1, duration: 0.6 }, cue('room:room') - 0.2);
  ctx.sfx('shimmer', cue('room:real') - 0.1, { gain: 0.4 });
  const lobe = Lobe(L, { x: 540, y: 1150, size: 150 });
  gsap.set(lobe, { autoAlpha: 0 });
  lobe.idle(ctx);
  lobe.look(-0.4, -0.8);
  fx.in(tl, lobe, cue('room:standing') - 0.1, { from: 0.4 });
  ctx.sfx('pop', cue('room:standing') - 0.1, { gain: 0.4 });

  // ---------------------------------------------------------- phase 13: the side that runs away
  const tAw = cue('away');
  fx.out(tl, kR, tAw - 0.2); fx.out(tl, hR, tAw - 0.2);
  const kA = kicker(L, 'THIS SIDE', { y: 330 });
  const hA = headline(L, '*RUNS* *AWAY* FROM YOU', { y: 400, size: 64 });
  gsap.set([kA, hA], { autoAlpha: 0 });
  fx.in(tl, kA, tAw + 0.05);
  fx.words(tl, hA, cue('away:runs') - 0.1, { stagger: 0.07 });
  // left: the long right edge, front corner -> back corner; right: the short right edge, front -> back
  const offL = dir(B, 46);
  const aL0 = add(add(TOP_L[3], U, 0.08), offL), aL1 = add(add(TOP_L[3], U, 0.92), offL);
  const rFront = TOP_R[rIdx.iB], rBack = TOP_R[rIdx.iR];
  const vR = [rBack[0] - rFront[0], rBack[1] - rFront[1]];
  const offR2 = dir(B, 44);
  const aR0 = add(add(rFront, vR, 0.1), offR2), aR1 = add(add(rFront, vR, 0.95), offR2);
  const arL = arrow(arrows, aL0[0], aL0[1], aL1[0], aL1[1], { color: C.coral, width: 11, bend: 0 });
  const arR = arrow(arrows, aR0[0], aR0[1], aR1[0], aR1[1], { color: C.coral, width: 11, bend: 0 });
  tl.set(arrows, { opacity: 1 }, cue('away:runs') - 0.15);
  fx.draw(tl, arL.path, cue('away:runs') - 0.15, 0.45);
  fx.draw(tl, arR.path, cue('away:runs') + 0.05, 0.4);
  gsap.set([arL.head, arR.head], { opacity: 0 });
  tl.to(arL.head, { opacity: 1, duration: 0.1 }, cue('away:runs') + 0.28);
  tl.to(arR.head, { opacity: 1, duration: 0.1 }, cue('away:runs') + 0.43);
  ctx.sfx('swish', cue('away:runs') - 0.15, { gain: 0.4 });
  lobe.lookTo(tl, cue('away:away') - 0.1, -0.7, -0.9, 0.3);
  const hA2 = headline(L, 'MUST BE *LONGER*', { y: 400, size: 64 });
  gsap.set(hA2, { autoAlpha: 0 });
  fx.out(tl, hA, cue('away:longer') - 0.3);
  fx.words(tl, hA2, cue('away:longer') - 0.15, { stagger: 0.07 });
  ctx.sfx('pop', cue('away:longer') - 0.1, { gain: 0.45 });

  // ---------------------------------------------------------- phase 14: so the brain stretches it
  const tSt = cue('stretch');
  fx.out(tl, kA, tSt - 0.2); fx.out(tl, hA2, tSt - 0.2);
  const kS = kicker(L, 'YOUR BRAIN', { y: 330, color: C.coral });
  const hS = headline(L, '*STRETCHES* IT', { y: 400, size: 72 });
  gsap.set([kS, hS], { autoAlpha: 0 });
  fx.in(tl, kS, tSt + 0.05);
  fx.words(tl, hS, cue('stretch:stretches') - 0.1);
  const tG = cue('stretch:stretches') - 0.1, tGo = cue('know') - 0.1;
  tl.to([ghostL, ghostR], { opacity: 1, duration: 0.2 }, tG);
  tl.to(arrows, { opacity: 0.35, duration: 0.3 }, tG);
  ctx.sfx('rise', tG, { gain: 0.45 });
  ctx.sfx('thud', cue('stretch:automatically') - 0.05, { gain: 0.6 });
  lobe.squint(tl, cue('stretch:automatically'), 0.6);
  const hS2 = headline(L, '*AUTOMATICALLY*', { y: 400, size: 72 });
  gsap.set(hS2, { autoAlpha: 0 });
  fx.out(tl, hS, cue('stretch:automatically') - 0.25);
  fx.words(tl, hS2, cue('stretch:automatically') - 0.1);

  // ---------------------------------------------------------- phase 15: knowing doesn't switch it off
  const tKn = cue('know');
  fx.out(tl, kS, tKn - 0.2); fx.out(tl, hS2, tKn - 0.2);
  tl.to([ghostL, ghostR, arrows], { opacity: 0, duration: 0.3 }, tGo);
  const tagS = label(L, 'STILL LONGER', { x: 300, y: 330, size: 50, color: C.ink, cls: 't-display' });
  Object.assign(tagS.style, { background: SUN, padding: '4px 24px 8px', borderRadius: '30px' });
  gsap.set(tagS, { autoAlpha: 0 });
  fx.in(tl, tagS, cue('know:knowing') + 0.1);
  ctx.sfx('pop', cue('know:knowing') + 0.1, { gain: 0.45 });
  fx.pulse(tl, tagS, cue('know:off') - 0.1, { scale: 1.12 });
  lobe.lookTo(tl, cue('know:knowing'), -0.6, -0.8, 0.3);
  lobe.blink(tl, cue('know:off'));

  // ---------------------------------------------------------- phase 16: the line
  const tLn = cue('line');
  fx.out(tl, tagS, tLn - 0.22);
  tl.to(stim, { autoAlpha: 0, scale: 0.7, duration: 0.3, ease: 'power2.in' }, tLn - 0.25);
  tl.to(lobe, { x: 540, y: 560, scale: 1.7, duration: 0.55, ease: ctx.EASE.move }, tLn - 0.2);
  lobe.lookTo(tl, tLn, 0, 0.7, 0.3);
  ctx.sfx('swish', tLn - 0.2, { gain: 0.6 });
  const hL1 = headline(L, 'YOUR EYES SEE\n~THE~ ~DRAWING.~', { y: 830, size: 100 });
  const hL2 = headline(L, 'YOUR BRAIN SEES\n_THE_ _TABLE._', { y: 1080, size: 100 });
  gsap.set([hL1, hL2], { autoAlpha: 0 });
  fx.words(tl, hL1, tLn, { stagger: 0.08 });
  fx.words(tl, hL2, cue('line:brain') - 0.2, { stagger: 0.09 });
  ctx.sfx('thud', cue('line:table') - 0.05, { gain: 0.9 });
  lobe.blink(tl, cue('line:table') + 0.3);

  // ---------------------------------------------------------- loop back to frame 0
  const tLoop = cue('loop');
  for (const n of [hL1, hL2, lobe]) fx.out(tl, n, tLoop - 0.1);
  tl.set(floor, { opacity: 0 }, tLoop - 0.05);
  tl.set(stim, { y: 960, scale: 0.6 }, tLoop - 0.05);
  tl.to(stim, { autoAlpha: 1, scale: 1, duration: 0.5, ease: 'power3.out' }, tLoop);
  tl.fromTo(h0, { autoAlpha: 0, scale: 0.9 }, { autoAlpha: 1, scale: 1, y: 262, duration: 0.35, immediateRender: false }, tLoop + 0.2);
  ctx.sfx('whoosh', tLoop - 0.05, { gain: 0.6 });

  // ---------------------------------------------------------- per-frame: the moving top and the ghosts
  ctx.onFrame((t) => {
    const m = moverAt(t);
    mover.setAttribute('transform', `translate(${f(m.x)} ${f(m.y)}) rotate(${f(m.r)})`);
    const bx = clamp((m.x - PL[0]) / (PR[0] - PL[0]));
    shadow.setAttribute('transform', `translate(${f(m.x + 8)} ${f(PL[1] + (PR[1] - PL[1]) * bx + 10)}) rotate(${f(m.r)})`);
    // ghosts: front edge fixed, stretched backwards along the receding side
    const k = 1 + 0.32 * smooth((t - tG) / 0.6);
    const gl = [TOP_L[0], add(TOP_L[0], U, k), add(TOP_L[3], U, k), TOP_L[3]];
    ghostL.setAttribute('points', pts(gl));
    const fr0 = TOP_R[rIdx.iL], fr1 = TOP_R[rIdx.iB];
    const back = [TOP_R[rIdx.iR][0] - fr1[0], TOP_R[rIdx.iR][1] - fr1[1]];
    ghostR.setAttribute('points', pts([fr0, fr1, add(fr1, back, k), add(fr0, back, k)]));
  });
}
