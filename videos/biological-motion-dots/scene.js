// Biological motion (a point-light walker). Format "try-it".
// Storyboard (stage x 70–1010, y 290–1200; captions ~1300):
//  1 hook     frame 0: "YOUR BRAIN WILL INVENT A PERSON FROM 15 DOTS"; 15 white dots, frozen, in a dark panel.
//  2 still    kicker "FROZEN" under the dots; the dots pulse once on "dots".
//  3 move     headline "WATCH THEM MOVE"; the dots start walking (a walker seen from the side, facing right,
//             walking in place); progress bar under the panel while the viewer watches (captions off).
//  4 ask      headline "WHICH WAY IS IT WALKING?" (captions off), hold.
//  5 right    arrow to the right under the walker; headline "A PERSON."
//  6 shuffle  every dot flies to a random place but keeps its own motion (scrambled walker); "SCRAMBLED".
//  7 gone     "NOBODY'S THERE." (captions off).
//  8 back     the dots fly home; "SAME 15 DOTS"; the gait slows, arm swing shrinks, the head drops.
//  9 sad      the slumped walker; headline "IT LOOKS SAD".
// 10 name     walker panel shrinks up; kicker + "BIOLOGICAL MOTION" (captions off); gait back to normal.
// 11 fast     walker panel moves left; Lobe enters right; a coral arrow shoots from the walker to Lobe.
// 12 side     a sun patch glows on Lobe's side and pulses with every step of the walker.
// 13 babies   kicker "NEWBORNS, 2 DAYS OLD"; walker tile vs scrambled tile; ring + "LOOKED LONGER" on the walker.
// 14 line     Lobe + "YOU NEVER SAW A PERSON." / "YOUR BRAIN BUILT ONE." (captions off).
// 15 loop     back to frame 0: the walker slows and stops in the opening pose, hook headline back.
import { background, headline, label, kicker, fx, canvas, arrow, rings, Lobe, place, C, svg, clamp } from '/engine/js/kit.js';

export const tail = 0.3;
export const thumbAt = 0;
export const thumb = { line: 'YOUR BRAIN\nINVENTS A *PERSON*' };
export const captionPos = { y: 1300, yQuiet: 1290 };

const CX = 540, CY = 750;
const PW = 800, PH = 740;               // the dark panel around the walker
const DOT = 14;
const FS = 1.12;                        // figure scale inside the panel
const F0 = 0.95;                        // steps cycle per second (one full stride)
const PHI0 = 0.0;                       // the frozen opening pose
const DEG = Math.PI / 180;
const DARK = '#04060F';
const smooth = (x) => { const u = clamp(x); return u * u * (3 - 2 * u); };

// ---------------------------------------------------------------- the walker's 15 joints
// order: head, neck, shoulder R/L, elbow R/L, wrist R/L, pelvis, hip R/L, knee R/L, ankle R/L
function pose(ph, slow = 0, droop = 0) {
  const amp = 1 - 0.3 * slow, armA = 1 - 0.65 * slow;
  const lean = (3 + 9 * droop) * DEG;
  const bob = -9 * Math.cos(2 * ph) * amp;
  const pel = [0, bob];
  const neck = [pel[0] + 225 * Math.sin(lean), pel[1] - 225 * Math.cos(lean)];
  const hA = lean + (6 + 40 * droop) * DEG;
  const head = [neck[0] + 74 * Math.sin(hA), neck[1] - 74 * Math.cos(hA)];
  const shY = neck[1] + 22 + 14 * droop;
  const out = { head, neck, pel };
  for (const [s, k] of [[0, 'R'], [Math.PI, 'L']]) {
    const lp = ph + s, ap = ph + s + Math.PI;
    const hip = [pel[0] + (k === 'R' ? 32 : -32), pel[1]];
    const th = 24 * DEG * amp * Math.sin(lp);
    const kn = (6 + 52 * amp * Math.pow(Math.max(0, Math.cos(lp)), 1.5)) * DEG;
    const knee = [hip[0] + 150 * Math.sin(th), hip[1] + 150 * Math.cos(th)];
    const ank = [knee[0] + 150 * Math.sin(th - kn), knee[1] + 150 * Math.cos(th - kn)];
    const sh = [neck[0] + (k === 'R' ? 22 : -22), shY];
    const ta = 21 * DEG * armA * Math.sin(ap);
    const ef = (14 + 22 * armA * Math.max(0, Math.sin(ap))) * DEG;
    const elb = [sh[0] + 118 * Math.sin(ta), sh[1] + 118 * Math.cos(ta)];
    const wr = [elb[0] + 105 * Math.sin(ta + ef), elb[1] + 105 * Math.cos(ta + ef)];
    Object.assign(out, { ['hip' + k]: hip, ['kn' + k]: knee, ['an' + k]: ank, ['sh' + k]: sh, ['el' + k]: elb, ['wr' + k]: wr });
  }
  return ['head', 'neck', 'shR', 'shL', 'elR', 'elL', 'wrR', 'wrL', 'pel', 'hipR', 'hipL', 'knR', 'knL', 'anR', 'anL'].map((k) => [out[k][0] * FS, out[k][1] * FS]);
}
const N = 15;
// each dot's average place over one stride, and a scrambled place for it (seeded, spread over the body's box)
const BASE = (() => {
  const acc = Array.from({ length: N }, () => [0, 0]);
  const S = 96;
  for (let i = 0; i < S; i++) pose(2 * Math.PI * i / S).forEach((p, j) => { acc[j][0] += p[0] / S; acc[j][1] += p[1] / S; });
  return acc;
})();
const SCR = (() => {
  // deterministic scatter: a jittered 3 x 5 grid, shuffled so no dot stays near home
  const cells = [];
  for (let r = 0; r < 5; r++) for (let c = 0; c < 3; c++) cells.push([-220 + c * 220 + ((r * 7 + c * 3) % 5 - 2) * 22, -300 + r * 155 + ((c * 5 + r * 2) % 5 - 2) * 14]);
  const order = [9, 13, 1, 12, 2, 14, 0, 7, 5, 10, 3, 4, 11, 6, 8];
  return order.map((o) => cells[o]);
})();

let uid = 0;
function walker(parent, { x, y, scale = 1, scrambled = false }) {
  const id = 'wk' + (uid++);
  const s = svg('svg', { width: PW, height: PH, viewBox: `${-PW / 2} ${-PH / 2} ${PW} ${PH}` });
  s.style.overflow = 'visible';
  s.appendChild(svg('rect', { x: -PW / 2 - 60, y: -PH / 2 - 60, width: PW + 120, height: PH + 120, rx: 90, fill: 'url(#halo)' }));
  s.appendChild(svg('rect', { x: -PW / 2, y: -PH / 2, width: PW, height: PH, rx: 48, fill: DARK }));
  s.appendChild(svg('rect', { x: -PW / 2, y: -PH / 2, width: PW, height: PH, rx: 48, fill: 'none', stroke: C.line, 'stroke-width': 5 }));
  const g = svg('g', { fill: C.paper, transform: 'translate(0 -10)' });
  const nodes = Array.from({ length: N }, () => { const c = svg('circle', { r: DOT }); g.appendChild(c); return c; });
  s.appendChild(g);
  parent.appendChild(s); place(s, x, y, { scale });
  s.update = (ph, { slow = 0, droop = 0, mix = scrambled ? 1 : 0 } = {}) => {
    const P = pose(ph, slow, droop);
    for (let i = 0; i < N; i++) {
      const bx = BASE[i][0] + (SCR[i][0] - BASE[i][0]) * mix, by = BASE[i][1] + (SCR[i][1] - BASE[i][1]) * mix;
      nodes[i].setAttribute('cx', (P[i][0] - BASE[i][0] + bx).toFixed(2));
      nodes[i].setAttribute('cy', (P[i][1] - BASE[i][1] + by).toFixed(2));
    }
  };
  s.nodes = nodes; s.dotsG = g;
  return s;
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  const END = ctx.dur + tail;
  document.body.appendChild(svg('svg', { width: 0, height: 0, style: 'position:absolute' }, [svg('defs', {}, [
    svg('radialGradient', { id: 'halo' }, [svg('stop', { offset: '70%', 'stop-color': '#5468FF', 'stop-opacity': 0.26 }), svg('stop', { offset: '100%', 'stop-color': '#5468FF', 'stop-opacity': 0 })]),
  ])]));
  background(ctx, { glowA: C.violet, glowB: C.cyan });
  const L = ctx.layer('main', 10);
  const over = canvas(ctx.layer('overlay', 20));

  // ---------------------------------------------------------- the gait over time
  const tMove = cue('move:move') - 0.15;
  const tSlow = cue('back:Slow') - 0.1, tDroop = cue('back:Drop') - 0.1, tName = cue('name');
  const slowF = (t) => smooth((t - tSlow) / 0.9) * (1 - smooth((t - tName - 0.2) / 0.9));
  const droopF = (t) => smooth((t - tDroop) / 0.7) * (1 - smooth((t - tName - 0.2) / 0.9));
  const omega = (t) => 2 * Math.PI * F0 * smooth((t - tMove) / 0.55) * (1 - 0.32 * slowF(t));
  // integrate the phase once (deterministic table), then ease into the opening pose for the loop
  const DT = 1 / 240, nT = Math.ceil((END + 1) / DT) + 2, PHT = new Float64Array(nT);
  PHT[0] = PHI0;
  for (let i = 1; i < nT; i++) PHT[i] = PHT[i - 1] + omega((i - 0.5) * DT) * DT;
  const phInt = (t) => { const f = clamp(t, 0, (nT - 2) * DT) / DT, i = Math.floor(f); return PHT[i] + (PHT[i + 1] - PHT[i]) * (f - i); };
  const tL = cue('loop'), D = Math.max(0.4, END - 0.12 - tL);
  const pL = phInt(tL), v = omega(tL) * D;
  const k = Math.ceil((pL + v / 3 + 0.05 - PHI0) / (2 * Math.PI));
  const pT = PHI0 + 2 * Math.PI * k;
  const phase = (t) => {
    if (t <= tL) return phInt(t);
    const u = clamp((t - tL) / D), u2 = u * u, u3 = u2 * u;
    return (2 * u3 - 3 * u2 + 1) * pL + (u3 - 2 * u2 + u) * v + (-2 * u3 + 3 * u2) * pT;
  };

  // scramble mix: out on "shuffle", home on "back"
  const tShuf = cue('shuffle:shuffle') - 0.1, tHome = cue('back:Put') - 0.1;
  const mixF = (t) => smooth((t - tShuf) / 0.7) * (1 - smooth((t - tHome) / 0.7));

  // ---------------------------------------------------------- phase 1: hook (frame 0)
  const W = walker(L, { x: CX, y: CY });
  const h0 = headline(L, 'YOUR BRAIN WILL INVENT\nA *PERSON* FROM 15 DOTS', { y: 250, size: 80 });

  // progress bar under the panel while the viewer watches
  const BX0 = 240, BX1 = 840, BY = CY + PH / 2 + 34;
  const barT = svg('line', { x1: BX0, y1: BY, x2: BX1, y2: BY, stroke: 'rgba(244,241,234,.14)', 'stroke-width': 8, 'stroke-linecap': 'round', opacity: 0 });
  const barF = svg('line', { x1: BX0, y1: BY, x2: BX0, y2: BY, stroke: C.paper, 'stroke-width': 8, 'stroke-linecap': 'round', opacity: 0 });
  over.appendChild(barT); over.appendChild(barF);
  const tB0 = tMove + 0.2, tB1 = cue('right') - 0.1;

  // ---------------------------------------------------------- phase 2: frozen, just dots
  const kFz = kicker(L, 'FROZEN', { y: CY + PH / 2 + 44 });
  gsap.set(kFz, { autoAlpha: 0 });
  fx.in(tl, kFz, cue('still:frozen') - 0.1);
  ctx.sfx('tick', cue('still:frozen') - 0.1, { gain: 0.55 });
  fx.pulse(tl, W.dotsG, cue('still:dots') - 0.1, { scale: 1.06 });
  ctx.sfx('pop', cue('still:dots') - 0.1, { gain: 0.45 });

  // ---------------------------------------------------------- phase 3: watch them move
  const hMove = headline(L, 'WATCH THEM *MOVE*', { y: 262, size: 92 });
  gsap.set(hMove, { autoAlpha: 0 });
  fx.out(tl, h0, cue('move') - 0.25);
  fx.out(tl, kFz, tMove - 0.1);
  fx.words(tl, hMove, cue('move') - 0.1);
  ctx.sfx('rise', tMove - 0.2, { gain: 0.5 });

  // ---------------------------------------------------------- phase 4: which way?
  const hAsk = headline(L, 'WHICH WAY IS\nIT *WALKING*?', { y: 250, size: 86 });
  gsap.set(hAsk, { autoAlpha: 0 });
  fx.out(tl, hMove, cue('ask') - 0.25);
  fx.words(tl, hAsk, cue('ask') - 0.1);
  ctx.sfx('pop', cue('ask:walking') - 0.1, { gain: 0.5 });

  // ---------------------------------------------------------- phase 5: right
  const tR = cue('right') - 0.1;
  const AY = CY + PH / 2 - 60;
  const arR = arrow(over, CX - 150, AY, CX + 300, AY, { color: C.sun, width: 12, bend: 0 });
  gsap.set(arR, { autoAlpha: 0 });
  tl.set(arR, { autoAlpha: 1 }, tR);
  fx.draw(tl, arR.path, tR, 0.35);
  ctx.sfx('ding', tR, { gain: 0.65 });
  const hPer = headline(L, 'A *PERSON*.', { y: 262, size: 104 });
  gsap.set(hPer, { autoAlpha: 0 });
  fx.out(tl, hAsk, tR - 0.15);
  fx.words(tl, hPer, cue('right:knew') - 0.1);
  ctx.sfx('thud', cue('right:instantly') - 0.05, { gain: 0.6 });

  // ---------------------------------------------------------- phase 6: shuffled
  fx.fadeOut(tl, arR, tShuf - 0.15, 0.2);
  fx.out(tl, hPer, tShuf - 0.15);
  const hScr = headline(L, '*SCRAMBLED*', { y: 262, size: 104 });
  gsap.set(hScr, { autoAlpha: 0 });
  fx.words(tl, hScr, tShuf);
  ctx.sfx('swish', tShuf, { gain: 0.6 });
  ctx.sfx('shimmer', cue('shuffle:Same') - 0.1, { gain: 0.45 });

  // ---------------------------------------------------------- phase 7: nobody's there
  const tGone = cue('gone');
  fx.out(tl, hScr, tGone - 0.2);
  const hGone = headline(L, "NOBODY'S *THERE*.", { y: 262, size: 100 });
  gsap.set(hGone, { autoAlpha: 0 });
  fx.words(tl, hGone, tGone - 0.08, { stagger: 0.1 });
  ctx.sfx('thud', cue('gone:there') - 0.05, { gain: 0.75 });

  // ---------------------------------------------------------- phase 8–9: back, slower, head down: sad
  fx.out(tl, hGone, tHome - 0.15);
  const hSame = headline(L, 'SAME *15* DOTS', { y: 262, size: 100 });
  gsap.set(hSame, { autoAlpha: 0 });
  fx.words(tl, hSame, tHome);
  ctx.sfx('swish', tHome, { gain: 0.55 });
  ctx.sfx('brake', tSlow, { gain: 0.4 });
  ctx.sfx('drop', tDroop, { gain: 0.45 });
  const hSad = headline(L, 'IT LOOKS *SAD*', { y: 262, size: 100 });
  gsap.set(hSad, { autoAlpha: 0 });
  fx.out(tl, hSame, cue('sad') - 0.2);
  fx.words(tl, hSad, cue('sad') - 0.05);

  // ---------------------------------------------------------- phase 10: the name
  fx.out(tl, hSad, tName - 0.2);
  tl.to(W, { scale: 0.5, y: 540, duration: 0.65, ease: ctx.EASE.move }, tName - 0.15);
  ctx.sfx('whoosh', tName - 0.15, { gain: 0.7 });
  const k1 = kicker(L, 'IT HAS A NAME', { y: 870 });
  const h3 = headline(L, 'BIOLOGICAL\n*MOTION*', { y: 1010, size: 124 });
  fx.in(tl, k1, cue('name:called') - 0.1);
  fx.words(tl, h3, cue('name:biological') - 0.1, { stagger: 0.14 });
  ctx.sfx('thud', cue('name:motion') - 0.05, { gain: 0.6 });

  // ---------------------------------------------------------- phase 11: a fast system for bodies
  const tF = cue('fast');
  fx.out(tl, k1, tF - 0.22); fx.out(tl, h3, tF - 0.22);
  tl.to(W, { scale: 0.48, x: 290, y: 700, duration: 0.6, ease: ctx.EASE.move }, tF - 0.2);
  ctx.sfx('swish', tF - 0.2, { gain: 0.55 });
  const lobe = Lobe(L, { x: 790, y: 700, size: 300 });
  lobe.idle(ctx);
  // the patch on the side of the brain (drawn inside Lobe's own box)
  const patch = svg('ellipse', { cx: 160, cy: 122, rx: 16, ry: 22, fill: C.sun, opacity: 0 });
  lobe.inner.appendChild(patch);
  gsap.set(lobe, { autoAlpha: 0 });
  fx.in(tl, lobe, tF + 0.05, { from: 0.4 });
  ctx.sfx('pop', tF + 0.05, { gain: 0.6 });
  lobe.look(-0.9, -0.1);
  const hBody = headline(L, 'A *BODY* DETECTOR', { y: 330, size: 92 });
  gsap.set(hBody, { autoAlpha: 0 });
  fx.words(tl, hBody, cue('fast:fast') - 0.1);
  const zap = arrow(over, 480, 700, 620, 700, { color: C.coral, width: 12, bend: 0 });
  gsap.set(zap, { autoAlpha: 0 });
  tl.set(zap, { autoAlpha: 1 }, cue('fast:fast') - 0.1);
  fx.draw(tl, zap.path, cue('fast:fast') - 0.1, 0.22);
  ctx.sfx('whoosh', cue('fast:fast') - 0.1, { gain: 0.45, pitch: 4 });
  lobe.surprise(tl, cue('fast:tuned'), 0.5);
  fx.pulse(tl, W, cue('fast:bodies') - 0.1, { scale: 0.48 * 1.06 });

  // ---------------------------------------------------------- phase 12: a patch on the side of your brain
  const tS = cue('side');
  fx.fadeOut(tl, zap, tS - 0.15, 0.2);
  tl.to(lobe, { scale: 1.25, x: 780, y: 720, duration: 0.55, ease: ctx.EASE.move }, tS - 0.15);
  const tP = cue('side:patch') - 0.1;
  const rP = rings(over, [[780 + (160 - 100) * 300 / 200 * 1.25, 720 + (122 - 112) * 300 / 200 * 1.25]], { color: C.sun });
  fx.rings(tl, rP, tP);
  ctx.sfx('ding', tP, { gain: 0.55 });
  let patchOn = () => 0;
  patchOn = (t) => clamp((t - tP) / 0.3) * (1 - clamp((t - cue('babies') + 0.25) / 0.2));

  // ---------------------------------------------------------- phase 13: newborns
  const tBb = cue('babies');
  fx.out(tl, hBody, tBb - 0.22);
  fx.out(tl, lobe, tBb - 0.22);
  ctx.sfx('whoosh', tBb - 0.2, { gain: 0.55 });
  const W2 = walker(L, { x: 780, y: 700, scale: 0.48, scrambled: true });
  gsap.set(W2, { autoAlpha: 0 });
  const kB = kicker(L, 'NEWBORNS · 2 DAYS OLD', { y: 340 });
  fx.in(tl, kB, cue('babies:babies') - 0.1);
  fx.in(tl, W2, cue('babies:scrambled') - 0.4, { from: 0.85 });
  const lbW = label(L, 'WALKING', { x: 290, y: 1020, size: 64, cls: 't-display' });
  const lbS = label(L, 'SCRAMBLED', { x: 780, y: 1020, size: 64, cls: 't-display', color: C.mute });
  fx.in(tl, lbW, cue('babies:walking') - 0.1);
  fx.in(tl, lbS, cue('babies:scrambled') - 0.1);
  ctx.sfx('pop', cue('babies:scrambled') - 0.1, { gain: 0.5 });
  const lk = label(L, 'LOOKED LONGER', { x: 290, y: 1100, size: 58, cls: 't-display', color: C.sun });
  fx.in(tl, lk, cue('babies:longer') - 0.1);
  fx.pulse(tl, W, cue('babies:longer') - 0.1, { scale: 0.48 * 1.07 });
  ctx.sfx('ding', cue('babies:longer') - 0.1, { gain: 0.6 });

  // ---------------------------------------------------------- phase 14: the line
  const tLi = cue('line');
  for (const n of [kB, W2, lbW, lbS, lk]) fx.out(tl, n, tLi - 0.22);
  tl.to(W, { autoAlpha: 0, scale: 0.3, duration: 0.22 }, tLi - 0.22);
  ctx.sfx('swish', tLi - 0.2, { gain: 0.6 });
  tl.set(lobe, { x: 540, y: 560, scale: 0.6 }, tLi - 0.05);
  tl.to(lobe, { autoAlpha: 1, scale: 1.2, duration: 0.45, ease: 'back.out(1.6)' }, tLi - 0.05);
  lobe.lookTo(tl, tLi, 0, 0.7, 0.3);
  const h4 = headline(L, 'YOU NEVER SAW\nA PERSON.', { y: 860, size: 100, color: C.mute });
  const h5 = headline(L, 'YOUR BRAIN\n*BUILT* ONE.', { y: 1100, size: 100 });
  fx.words(tl, h4, tLi, { stagger: 0.08 });
  fx.words(tl, h5, cue('line:Your') - 0.08, { stagger: 0.08 });
  ctx.sfx('thud', cue('line:built') - 0.05, { gain: 0.9 });
  lobe.blink(tl, cue('line:one') + 0.2);

  // ---------------------------------------------------------- loop back to frame 0
  for (const n of [h4, h5, lobe]) fx.out(tl, n, tL - 0.1);
  tl.set(W, { x: CX, y: CY, scale: 0.6 }, tL + 0.08);
  tl.to(W, { autoAlpha: 1, scale: 1, duration: 0.45, ease: 'power3.out' }, tL + 0.12);
  tl.to(h0, { autoAlpha: 1, scale: 1, y: 250, duration: 0.3 }, tL + 0.2);
  ctx.sfx('whoosh', tL - 0.05, { gain: 0.6 });

  // ---------------------------------------------------------- per frame
  ctx.onFrame((t) => {
    const ph = phase(t);
    W.update(ph, { slow: slowF(t), droop: droopF(t), mix: mixF(t) });
    if (t > tBb - 0.5 && t < tLi) W2.update(ph);
    const pb = clamp((t - tB0) / (tB1 - tB0));
    const vis = clamp((t - tB0 + 0.2) * 5) * clamp((tB1 + 0.3 - t) * 5);
    barT.setAttribute('opacity', (0.9 * vis).toFixed(3));
    barF.setAttribute('opacity', (0.7 * vis).toFixed(3));
    barF.setAttribute('x2', (BX0 + (BX1 - BX0) * pb).toFixed(1));
    // the patch glows, brighter on each footfall
    const on = patchOn(t);
    patch.setAttribute('opacity', (on * (0.55 + 0.45 * Math.abs(Math.cos(ph)))).toFixed(3));
  });
}
