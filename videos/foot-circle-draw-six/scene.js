// Circle your right foot, then draw a 6 with your right hand: the foot flips (hand-foot coupling). Format "try-it".
// Storyboard (stage x 70–1010, y 290–1200; captions ~1310):
//  1 hook/promise/circle  frame 0: "LIFT YOUR RIGHT FOOT" + "sit down first"; a flat right footprint on a dashed ring,
//                         a clockwise arrow + "CLOCKWISE". From "clockwise" the foot circles, leaving a yellow trail.
//  2 draw/try             the foot shrinks to the left; on the right a big 6 is drawn again and again by a pen dot
//                         ("RIGHT HAND"); headline "NOW DRAW A 6". Captions quiet.
//  3 flip/look/most       the on-screen foot slows and reverses (coral, counterclockwise arrow);
//                         "DID YOUR FOOT FLIP?" then "FOR MOST PEOPLE, IT DOES" (captions off).
//  4 name                 kicker "RESEARCHERS CALL IT" + "HAND-FOOT COUPLING", a hand dial and a foot dial linked.
//  5 plan/pref            Lobe (your brain) with one cable splitting to the HAND and FOOT dials; both turn clockwise.
//  6 six/drag             the hand dial turns counterclockwise (a 6); a coral pull arrow; the foot dial flips to follow.
//  7 fight                speed slider SLOW → FAST: the foot dial holds while slow, flips when fast.
//  8 line                 Lobe + "NOT TWO LIMBS." / "ONE PLAN." (captions off).
//  9 loop                 back to frame 0 (foot at the top of the ring, still).
import { background, headline, label, kicker, fx, canvas, arrow, Lobe, place, C, svg, clamp } from '/engine/js/kit.js';

export const tail = 0.3;
export const thumbAt = 0;
export const thumb = { line: 'KEEP YOUR FOOT\n*CIRCLING*' };
export const captionPos = { y: 1310, yQuiet: 1290 };

const CX = 540, CY = 870;          // foot ring centre (frame 0)
const R = 200;                     // radius of the path of the foot's centre
const TH0 = -Math.PI / 2;          // start angle: top of the ring
const OMEGA = 2 * Math.PI / 1.5;   // one turn every 1.5 s
const REV = 0.45;                  // seconds to slow down and reverse

// right footprint, top view, centred on (0, 0): big toe on the left (inner side)
function footprint(color) {
  const g = svg('g', { fill: color });
  g.appendChild(svg('path', { d: 'M-8 -92 C34 -96 62 -70 62 -30 C62 6 44 30 44 62 C44 108 22 138 -8 138 C-40 138 -56 108 -54 70 C-52 34 -62 8 -62 -30 C-62 -70 -46 -90 -8 -92 Z' }));
  const toes = [[-38, -128, 24], [-2, -140, 17], [26, -134, 14.5], [48, -120, 12.5], [64, -100, 11]];
  for (const [x, y, r] of toes) g.appendChild(svg('circle', { cx: x, cy: y, r }));
  return g;
}

// arc arrow around (0,0) of radius r from angle a0 to a1 (radians, SVG: positive = clockwise on screen)
function arcArrow(r, a0, a1, color, width = 12) {
  const p = (a) => [r * Math.cos(a), r * Math.sin(a)];
  const [x0, y0] = p(a0), [x1, y1] = p(a1);
  const sweep = a1 > a0 ? 1 : 0;
  const large = Math.abs(a1 - a0) > Math.PI ? 1 : 0;
  const path = svg('path', { d: `M${x0.toFixed(1)} ${y0.toFixed(1)} A${r} ${r} 0 ${large} ${sweep} ${x1.toFixed(1)} ${y1.toFixed(1)}`, fill: 'none', stroke: color, 'stroke-width': width, 'stroke-linecap': 'round' });
  const dir = sweep ? 1 : -1;                                   // tangent direction at a1
  const tx = -Math.sin(a1) * dir, ty = Math.cos(a1) * dir;
  const nx = Math.cos(a1), ny = Math.sin(a1), Lh = 30;
  const head = svg('path', { d: `M${(x1 - tx * Lh + nx * Lh * 0.7).toFixed(1)} ${(y1 - ty * Lh + ny * Lh * 0.7).toFixed(1)} L${x1.toFixed(1)} ${y1.toFixed(1)} L${(x1 - tx * Lh - nx * Lh * 0.7).toFixed(1)} ${(y1 - ty * Lh - ny * Lh * 0.7).toFixed(1)}`, fill: 'none', stroke: color, 'stroke-width': width, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  return svg('g', {}, [path, head]);
}

// angle of a turning thing: still before t0, turning at +OMEGA (clockwise), reversing smoothly at tRev
function angleAt(t, t0, tRev = Infinity, w = OMEGA) {
  if (t <= t0) return TH0;
  if (t <= tRev) return TH0 + w * (t - t0);
  const a = TH0 + w * (tRev - t0), u = t - tRev;
  if (u <= REV) return a + w * (u - u * u / REV);
  return a - w * (u - REV);
}

// a dial: ring + a marker dot that turns, and two direction arrows (cw sun / ccw coral)
function dial(parent, x, y, r, { cwColor = C.sun, ccwColor = C.coral } = {}) {
  const s = svg('svg', { width: 2 * r + 120, height: 2 * r + 120, viewBox: `${-r - 60} ${-r - 60} ${2 * r + 120} ${2 * r + 120}` });
  s.style.overflow = 'visible';
  s.appendChild(svg('circle', { cx: 0, cy: 0, r: r + 26, fill: C.ink3 }));
  s.appendChild(svg('circle', { cx: 0, cy: 0, r, fill: 'none', stroke: 'rgba(244,241,234,.18)', 'stroke-width': 6, 'stroke-dasharray': '10 12' }));
  const cw = arcArrow(r + 52, -2.2, -0.75, cwColor, 11);
  const ccw = arcArrow(r + 52, -0.75, -2.2, ccwColor, 11);
  ccw.setAttribute('opacity', 0);
  const dot = svg('circle', { cx: 0, cy: -r, r: 22, fill: C.paper });
  s.appendChild(cw); s.appendChild(ccw); s.appendChild(dot);
  parent.appendChild(s); place(s, x, y);
  s.cw = cw; s.ccw = ccw; s.dot = dot; s.r = r;
  s.setAngle = (a) => { dot.setAttribute('cx', (r * Math.cos(a)).toFixed(1)); dot.setAttribute('cy', (r * Math.sin(a)).toFixed(1)); };
  return s;
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  const END = ctx.dur + tail;
  background(ctx, { glowA: C.violet, glowB: C.cyan });
  const L = ctx.layer('main', 10);
  const over = canvas(ctx.layer('overlay', 20));

  // ---------------------------------------------------------- phase 1: the foot (frame 0)
  const stim = svg('svg', { width: 900, height: 900, viewBox: '-450 -450 900 900' });
  stim.style.overflow = 'visible';
  stim.appendChild(svg('circle', { cx: 0, cy: 0, r: R, fill: 'none', stroke: 'rgba(244,241,234,.16)', 'stroke-width': 7, 'stroke-dasharray': '12 14' }));
  const trail = svg('path', { d: '', fill: 'none', stroke: C.sun, 'stroke-width': 20, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', opacity: 0.85 });
  stim.appendChild(trail);
  const foot = svg('g', {}, [svg('g', { transform: 'scale(1.3)' }, [footprint(C.paper)])]);
  stim.appendChild(foot);
  const cwArr = arcArrow(R + 200, -1.0, 0.2, C.sun, 14);
  const ccwArr = arcArrow(R + 200, 0.2, -1.0, C.coral, 14);
  ccwArr.setAttribute('opacity', 0);
  stim.appendChild(cwArr); stim.appendChild(ccwArr);
  L.appendChild(stim); place(stim, CX, CY);

  const h1 = headline(L, 'LIFT YOUR *RIGHT* *FOOT*', { y: 262, size: 92 });
  const sub = label(L, 'sit down first', { y: 372, size: 44, color: C.mute });
  const cwLbl = label(L, 'CLOCKWISE', { x: 870, y: 390, size: 50, color: C.sun, cls: 't-display' });
  const ccwLbl = label(L, 'SWITCHED?', { x: 870, y: 390, size: 50, color: C.coral, cls: 't-display' });
  gsap.set(ccwLbl, { autoAlpha: 0 });

  const tStart = cue('promise:clockwise') - 0.1;
  const tFlip = cue('flip:switch') - 0.15;
  const tLoop = cue('loop');
  const footAngle = (t) => (t >= tLoop - 0.06 ? TH0 : angleAt(t, tStart, tFlip));
  ctx.onFrame((t) => {
    const a = footAngle(t);
    foot.setAttribute('transform', `translate(${(R * Math.cos(a)).toFixed(1)} ${(R * Math.sin(a)).toFixed(1)})`);
    // trail: where the foot was over the last 0.45 s
    if (t > tStart + 0.02 && t < tLoop - 0.06) {
      let d = '';
      for (let k = 0; k <= 16; k++) {
        const tt = Math.max(tStart, t - 0.45 * k / 16), b = footAngle(tt);
        d += (k ? 'L' : 'M') + (R * Math.cos(b)).toFixed(1) + ' ' + (R * Math.sin(b)).toFixed(1);
      }
      trail.setAttribute('d', d);
    } else trail.setAttribute('d', '');
  });
  fx.pulse(tl, cwArr, tStart, { scale: 1.06 });
  tl.to(cwLbl, { scale: 1.12, duration: 0.16, yoyo: true, repeat: 1, ease: 'power2.out' }, tStart);
  ctx.sfx('pop', tStart, { gain: 0.6 });
  ctx.sfx('swish', cue('promise:going') - 0.1, { gain: 0.4 });

  // ---------------------------------------------------------- phase 2: draw a 6
  const tDraw = cue('draw') - 0.1;
  const FX = 285, FY = 880, FS = 0.46;               // the foot's new place and scale
  tl.to(stim, { x: FX, y: FY, scale: FS, duration: 0.6, ease: ctx.EASE.move }, tDraw);
  fx.out(tl, cwLbl, tDraw);
  fx.out(tl, h1, tDraw); fx.out(tl, sub, tDraw);
  ctx.sfx('whoosh', tDraw, { gain: 0.6 });
  const h2 = headline(L, 'NOW DRAW A *6*', { y: 262, size: 96 });
  const sub2 = label(L, 'with your right hand', { y: 372, size: 44, color: C.mute });
  gsap.set([h2, sub2], { autoAlpha: 0 });
  fx.words(tl, h2, tDraw + 0.15);
  fx.in(tl, sub2, cue('draw:right') - 0.1);

  const SX = 775, SY = 760;
  const six = svg('svg', { width: 500, height: 600, viewBox: '-250 -300 500 600' });
  six.style.overflow = 'visible';
  six.appendChild(svg('rect', { x: -215, y: -285, width: 430, height: 570, rx: 42, fill: C.ink3 }));
  const D6 = 'M80 -200 C-10 -205 -110 -120 -110 90 A110 110 0 1 0 110 90 A110 110 0 1 0 -110 90';
  const ghost = svg('path', { d: D6, fill: 'none', stroke: 'rgba(244,241,234,.12)', 'stroke-width': 24, 'stroke-linecap': 'round' });
  const ink = svg('path', { d: D6, fill: 'none', stroke: C.sun, 'stroke-width': 24, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  const pen = svg('circle', { cx: 80, cy: -200, r: 26, fill: C.paper });
  six.appendChild(ghost); six.appendChild(ink); six.appendChild(pen);
  L.appendChild(six); place(six, SX, SY);
  const handLbl = label(L, 'RIGHT HAND', { x: SX, y: 1112, size: 46, color: C.cyan, cls: 't-display' });
  const footLbl = label(L, 'RIGHT FOOT', { x: FX, y: 1112, size: 46, color: C.cyan, cls: 't-display' });
  const t6 = cue('draw:6') - 0.25;
  fx.in(tl, six, t6 - 0.2, { from: 0.85 });
  fx.in(tl, handLbl, t6); fx.in(tl, footLbl, t6 + 0.1);
  ctx.sfx('pop', t6 - 0.2, { gain: 0.6 });
  const LEN = ink.getTotalLength();
  ink.style.strokeDasharray = `${LEN} ${LEN}`;
  const PER = 1.35;                                   // one 6 every 1.35 s
  const t6end = cue('most') - 0.2;
  ctx.onFrame((t) => {
    if (t < t6) { ink.style.strokeDashoffset = LEN; pen.setAttribute('cx', 80); pen.setAttribute('cy', -200); return; }
    const u = Math.min(t, t6end) - t6;
    const ph = (u % PER) / PER;
    const p = clamp(ph / 0.82);                       // draw for 82 % of the cycle, then a short rest
    const e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
    ink.style.strokeDashoffset = (LEN * (1 - e)).toFixed(1);
    ink.setAttribute('opacity', (ph > 0.9 ? clamp((1 - ph) * 10) : 1).toFixed(3));
    const pt = ink.getPointAtLength(LEN * e);
    pen.setAttribute('cx', pt.x.toFixed(1)); pen.setAttribute('cy', pt.y.toFixed(1));
  });
  ctx.sfx('rise', cue('flip') - 2.4, { gain: 0.6 });

  // ---------------------------------------------------------- phase 3: did it flip?
  const h3 = headline(L, 'DID YOUR FOOT *FLIP?*', { y: 262, size: 92 });
  gsap.set(h3, { autoAlpha: 0 });
  fx.out(tl, h2, cue('flip') - 0.15); fx.out(tl, sub2, cue('flip') - 0.15);
  fx.words(tl, h3, cue('flip') - 0.05);
  tl.to(cwArr, { opacity: 0, duration: 0.2 }, tFlip + 0.1);
  tl.to(ccwArr, { opacity: 1, duration: 0.2 }, tFlip + 0.15);
  tl.set(trail, { attr: { stroke: C.coral } }, tFlip + 0.15);
  ctx.sfx('brake', tFlip, { gain: 0.7 });
  const flipRings = [svg('circle', { cx: FX, cy: FY, r: 20, fill: 'none', stroke: C.coral, 'stroke-width': 7, opacity: 0 })];
  over.appendChild(flipRings[0]);
  fx.rings(tl, flipRings, tFlip + 0.25, { r1: 120, r2: 230 });

  const h4 = headline(L, 'FOR MOST PEOPLE,\n*IT* *DOES*', { y: 300, size: 92 });
  gsap.set(h4, { autoAlpha: 0 });
  fx.out(tl, h3, cue('most') - 0.15);
  fx.words(tl, h4, cue('most') - 0.05, { stagger: 0.08 });
  ctx.sfx('thud', cue('most:does') - 0.05, { gain: 0.8 });

  // ---------------------------------------------------------- phase 4: the name
  const tName = cue('name');
  for (const n of [h4, stim, six, handLbl, footLbl]) fx.out(tl, n, tName - 0.22);
  ctx.sfx('whoosh', tName - 0.2, { gain: 0.6 });
  const k1 = kicker(L, 'RESEARCHERS CALL IT', { y: 380 });
  const h5 = headline(L, 'HAND-FOOT\n*COUPLING*', { y: 540, size: 132 });
  fx.in(tl, k1, tName);
  fx.words(tl, h5, cue('name:handfoot') - 0.1, { stagger: 0.12 });
  ctx.sfx('thud', cue('name:coupling') - 0.05, { gain: 0.6 });

  // the two dials, used from here to "drag"
  const HX = 320, DX = 760, DY = 900, DR = 105;
  const dH = dial(L, HX, DY, DR), dF = dial(L, DX, DY, DR);
  const hLbl = label(L, 'HAND', { x: HX, y: 1100, size: 50, color: C.cyan, cls: 't-display' });
  const fLbl = label(L, 'FOOT', { x: DX, y: 1100, size: 50, color: C.cyan, cls: 't-display' });
  const link = svg('path', { d: `M${HX + DR + 40} ${DY} H${DX - DR - 40}`, stroke: C.sun, 'stroke-width': 10, 'stroke-linecap': 'round', 'stroke-dasharray': '4 22', fill: 'none' });
  over.appendChild(link);
  const tDials = cue('name:coupling') - 0.1;
  fx.in(tl, dH, tDials - 0.1, { from: 0.6 }); fx.in(tl, dF, tDials + 0.05, { from: 0.6 });
  fx.in(tl, hLbl, tDials); fx.in(tl, fLbl, tDials + 0.1);
  gsap.set(link, { autoAlpha: 0 });
  tl.to(link, { autoAlpha: 1, duration: 0.25 }, tDials + 0.3);
  ctx.sfx('pop', tDials - 0.1, { gain: 0.5 });

  // ---------------------------------------------------------- phase 5: one plan, same way
  const tPlan = cue('plan');
  fx.out(tl, k1, tPlan - 0.2); fx.out(tl, h5, tPlan - 0.2);
  tl.to(link, { autoAlpha: 0, duration: 0.2 }, tPlan - 0.2);
  const lobe = Lobe(L, { x: 540, y: 470, size: 210 });
  lobe.idle(ctx);
  fx.in(tl, lobe, tPlan, { from: 0.4 });
  lobe.look(0, 0.8);
  ctx.sfx('pop', tPlan, { gain: 0.6 });
  const cable = svg('path', { d: `M540 600 V700 M540 700 C540 760 ${HX} 740 ${HX} ${DY - DR - 40} M540 700 C540 760 ${DX} 740 ${DX} ${DY - DR - 40}`, fill: 'none', stroke: C.coral, 'stroke-width': 10, 'stroke-linecap': 'round' });
  over.appendChild(cable);
  gsap.set(cable, { autoAlpha: 0 });
  const onePlan = label(L, 'ONE PLAN', { x: 665, y: 640, size: 40, color: C.paper, cls: 't-display' });
  gsap.set(onePlan, { autoAlpha: 0 });
  const tTog = cue('plan:planned') - 0.1;
  tl.set(cable, { autoAlpha: 1 }, tTog);
  fx.draw(tl, cable, tTog, 0.55);
  ctx.sfx('swish', tTog, { gain: 0.5 });
  fx.in(tl, onePlan, cue('plan:together') - 0.1);
  ctx.sfx('ding', cue('plan:together') - 0.05, { gain: 0.5 });

  // dial angles: both clockwise from "pref", the hand reverses at "six", the foot at "drag"
  const tSame = cue('pref:move') - 0.1;
  const tHandRev = cue('six:counterclockwise') - 0.2;
  const tFootRev = cue('drag:pulls') - 0.05;
  ctx.onFrame((t) => {
    dH.setAngle(angleAt(t, tSame, tHandRev, OMEGA * 0.8));
    dF.setAngle(angleAt(t, tSame, tFootRev, OMEGA * 0.8));
  });
  const sameRings = rings2(over, [[HX, DY], [DX, DY]]);
  fx.rings(tl, sameRings, cue('pref:same') - 0.05, { r1: DR + 30, r2: DR + 90 });
  ctx.sfx('ding', cue('pref:same') - 0.05, { gain: 0.5, pitch: 3 });
  lobe.lookTo(tl, cue('pref:same'), -0.5, 0.8);
  lobe.lookTo(tl, cue('pref:same') + 0.5, 0.5, 0.8);

  // ---------------------------------------------------------- phase 6: the 6 pulls the foot
  const six2 = svg('path', { d: D6, fill: 'none', stroke: C.cyan, 'stroke-width': 30, 'stroke-linecap': 'round', transform: `translate(${HX} ${DY}) scale(0.28)` });
  over.appendChild(six2);
  gsap.set(six2, { autoAlpha: 0 });
  tl.set(six2, { autoAlpha: 1 }, cue('six') - 0.05);
  fx.draw(tl, six2, cue('six') - 0.05, 0.5);
  tl.to(dH.cw, { opacity: 0, duration: 0.15 }, tHandRev);
  tl.to(dH.ccw, { opacity: 1, duration: 0.15 }, tHandRev + 0.05);
  ctx.sfx('swish', tHandRev, { gain: 0.5 });
  lobe.lookTo(tl, cue('six'), -0.7, 0.8);

  const pull = arrow(over, HX + 40, 1165, DX - 110, 1165, { color: C.coral, width: 11, bend: -0.12 });
  gsap.set(pull, { autoAlpha: 0 });
  tl.set(pull, { autoAlpha: 1 }, cue('drag:pulls') - 0.2);
  fx.draw(tl, pull.path, cue('drag:pulls') - 0.2, 0.4);
  gsap.set(pull.head, { autoAlpha: 0 });
  tl.to(pull.head, { autoAlpha: 1, duration: 0.1 }, cue('drag:pulls') + 0.15);
  tl.to(dF.cw, { opacity: 0, duration: 0.15 }, tFootRev + 0.1);
  tl.to(dF.ccw, { opacity: 1, duration: 0.15 }, tFootRev + 0.15);
  ctx.sfx('brake', tFootRev, { gain: 0.6 });
  lobe.lookTo(tl, tFootRev, 0.7, 0.8);
  lobe.surprise(tl, tFootRev + 0.2, 0.5);

  // ---------------------------------------------------------- phase 7: slow vs fast
  const tFight = cue('fight');
  for (const n of [dH, hLbl, onePlan, pull, six2]) fx.out(tl, n, tFight - 0.22);
  tl.to(cable, { autoAlpha: 0, duration: 0.2 }, tFight - 0.22);
  tl.to(dF, { x: 540, y: 780, scale: 1.25, duration: 0.5, ease: ctx.EASE.move }, tFight - 0.15);
  tl.to(fLbl, { autoAlpha: 0, duration: 0.2 }, tFight - 0.22);
  tl.to(dF.ccw, { opacity: 0, duration: 0.15 }, tFight - 0.1);
  tl.to(dF.cw, { opacity: 1, duration: 0.15 }, tFight - 0.05);
  ctx.sfx('whoosh', tFight - 0.15, { gain: 0.5 });
  // the foot dial's marker during "fight": clockwise and slow, then fast, then it flips
  const tFast = cue('fight:Speed') - 0.1;
  const tGive = cue('fight:wins') - 0.15;
  const fightAngle = (t) => {
    const u = t - tFight;
    if (t < tFast) return TH0 + 2.4 * u;
    const a0 = TH0 + 2.4 * (tFast - tFight), v = t - tFast;
    const vEnd = Math.min(v, tGive - tFast);
    const a1 = a0 + 2.4 * vEnd + 6 * vEnd * vEnd;     // speeding up
    if (t < tGive) return a1;
    const w = 2.4 + 12 * (tGive - tFast);
    return a1 + angleAt(t, tGive, tGive, w) - TH0 - 0;
  };
  ctx.onFrame((t) => { if (t >= tFight - 0.1 && t < cue('line') + 0.2) dF.setAngle(fightAngle(t)); });

  const TX0 = 220, TX1 = 860, TY = 1080;
  const track = svg('line', { x1: TX0, y1: TY, x2: TX1, y2: TY, stroke: 'rgba(244,241,234,.18)', 'stroke-width': 12, 'stroke-linecap': 'round' });
  const knob = svg('circle', { cx: TX0, cy: TY, r: 26, fill: C.paper });
  const sg = svg('g', {}, [track, knob]); over.appendChild(sg);
  gsap.set(sg, { autoAlpha: 0 });
  const slowL = label(L, 'SLOW', { x: TX0, y: TY + 70, size: 44, color: C.cyan, cls: 't-display' });
  const fastL = label(L, 'FAST', { x: TX1, y: TY + 70, size: 44, color: C.coral, cls: 't-display' });
  const holds = label(L, 'IT HOLDS', { x: 540, y: 470, size: 70, color: C.sun, cls: 't-display' });
  const wins = label(L, 'IT FLIPS', { x: 540, y: 470, size: 70, color: C.coral, cls: 't-display' });
  gsap.set([holds, wins], { autoAlpha: 0 });
  tl.to(lobe, { x: 160, y: 440, scale: 0.7, duration: 0.5, ease: ctx.EASE.move }, tFight - 0.15);
  lobe.lookTo(tl, tFight, 1, 0.6);
  tl.to(sg, { autoAlpha: 1, duration: 0.25 }, tFight + 0.05);
  fx.in(tl, slowL, tFight + 0.1); fx.in(tl, fastL, tFight + 0.2);
  fx.in(tl, holds, cue('fight:fight') - 0.1);
  ctx.sfx('pop', cue('fight:fight') - 0.1, { gain: 0.5 });
  tl.to(knob, { attr: { cx: TX1 }, duration: tGive - tFast + 0.1, ease: 'power2.in' }, tFast);
  ctx.sfx('rise', tFast, { gain: 0.5 });
  fx.out(tl, holds, tGive - 0.1);
  fx.in(tl, wins, tGive);
  tl.to(dF.cw, { opacity: 0, duration: 0.12 }, tGive);
  tl.to(dF.ccw, { opacity: 1, duration: 0.12 }, tGive + 0.05);
  ctx.sfx('thud', tGive, { gain: 0.7 });
  lobe.squint(tl, tGive + 0.1, 0.4);

  // ---------------------------------------------------------- phase 8: the line
  const tLine = cue('line');
  for (const n of [dF, slowL, fastL, wins]) fx.out(tl, n, tLine - 0.22);
  tl.to(sg, { autoAlpha: 0, duration: 0.2 }, tLine - 0.22);
  tl.to(lobe, { x: 540, y: 560, scale: 1.25, duration: 0.55, ease: ctx.EASE.move }, tLine - 0.2);
  lobe.lookTo(tl, tLine, 0, 0.6, 0.3);
  ctx.sfx('swish', tLine - 0.2, { gain: 0.6 });
  const h6 = headline(L, 'NOT TWO LIMBS.', { y: 850, size: 96, color: C.mute });
  const h7 = headline(L, '*ONE* PLAN.', { y: 1030, size: 150 });
  gsap.set([h6, h7], { autoAlpha: 0 });
  fx.words(tl, h6, tLine - 0.05, { stagger: 0.08 });
  fx.words(tl, h7, cue("line:You're#2") - 0.08, { stagger: 0.12 });
  ctx.sfx('thud', cue('line:plan') - 0.05, { gain: 0.9 });
  lobe.blink(tl, cue('line:plan') + 0.3);

  // ---------------------------------------------------------- loop back to frame 0
  for (const n of [h6, h7, lobe]) fx.out(tl, n, tLoop - 0.1);
  tl.set(cwArr, { opacity: 1 }, tLoop - 0.06);
  tl.set(ccwArr, { opacity: 0 }, tLoop - 0.06);
  tl.set(trail, { attr: { stroke: C.sun } }, tLoop - 0.06);
  tl.set(stim, { x: CX, y: CY, scale: 0.6 }, tLoop - 0.05);
  tl.to(stim, { autoAlpha: 1, scale: 1, duration: 0.5, ease: 'power3.out' }, tLoop);
  tl.to(h1, { autoAlpha: 1, scale: 1, y: 262, duration: 0.3 }, tLoop + 0.25);
  tl.to(sub, { autoAlpha: 1, scale: 1, y: 372, duration: 0.3 }, tLoop + 0.3);
  tl.to(cwLbl, { autoAlpha: 1, scale: 1, y: 390, duration: 0.3 }, tLoop + 0.35);
  ctx.sfx('whoosh', tLoop - 0.05, { gain: 0.6 });
  void END;
}

function rings2(root, pts) {
  return pts.map(([x, y]) => { const c = svg('circle', { cx: x, cy: y, r: 20, fill: 'none', stroke: C.sun, 'stroke-width': 7, opacity: 0 }); root.appendChild(c); return c; });
}
