// Vection on a parked train (Brandt, Dichgans & Koenig 1973; Palmisano et al. 2015; Cullen 2012). Format "why-you".
// Storyboard (stage x 70–1010, y 290–1200; captions ~1310):
//  1 hook    frame 0: "YOUR BRAIN CAN FEEL YOU *MOVING* WHILE YOU SIT STILL" (captions off). Inside a train
//            carriage: a wide window, the blue neighbor train standing still outside, Lobe on a seat looking out.
//  2 scene   the headline goes; a sun pill "PARKED" over the window.
//  3 roll    the neighbor train starts sliding left, slowly, then faster (its carriages stream past).
//  4 sure    Lobe lurches, eyes wide; a coral arrow pointing right with "IS IT ME?".
//  5 why     headline "SO WHY DOES THIS *HAPPEN?*" (captions off); the train keeps sliding; Lobe looks up.
//  6 ear     the carriage goes; a chart with two lanes over time: SPEED (cyan, ramps up then flat) and
//            INNER EAR (coral, a bump only while the speed changes); a sun band "SPEEDING UP" on "changes".
//  7 steady  a band over the flat part "STEADY SPEED"; the ear lane stays flat: "NOTHING".
//  8 eyes    chart out; Lobe big in the middle looking left and right; kicker "PLAN B: YOUR EYES".
//  9 side    two tall panels left and right with stripes streaming left; label "SIDE VISION".
// 10 decide  "WORLD: STILL" (cyan) over the stripes, Lobe drifts right with speed lines, "YOU: MOVING" (coral).
// 11 name    headline "IT'S CALLED *VECTION*" (captions off).
// 12 study   kicker "IN ONE CLASSIC STUDY"; a striped drum (front view) with a person inside; the stripes turn;
//            cyan arrow "DRUM SPINS" on "spinning".
// 13 felt    a coral arrow around the person the other way: "FEELS: I'M TURNING"; Lobe surprised.
// 14 sim     drum out; a simulator screen with a road rushing toward a seated person; "SAME TRICK".
// 15 line    headline "YOUR EYES CAN *MOVE* YOU WITHOUT MOVING YOU" (captions off).
// 16 loop    back in the carriage: neighbor train still, Lobe on the seat looking out; the hook headline returns.
import { background, headline, label, kicker, fx, canvas, arrow, Lobe, place, rings, figure, C, svg, clamp, lerp } from '/engine/js/kit.js';

export const tail = 0.35;
export const thumbAt = 0;
export const thumb = { line: 'WHICH TRAIN\nIS *MOVING?*' };
export const captionPos = { y: 1310, yQuiet: 1290 };

const BLUE = '#5468FF', LBLUE = '#7385FF', NAVY = '#3A4680';
const WIN = { x0: 130, y0: 520, x1: 950, y1: 900 };
const LB = { x: 330, y: 1010 };
const PERIOD = 600;                           // one neighbor carriage + gap, px

function box(parent, w, h, x, y) {      // an SVG centred on (x, y) with its origin in the middle
  const s = svg('svg', { width: w, height: h, viewBox: `${-w / 2} ${-h / 2} ${w} ${h}` });
  s.style.overflow = 'visible';
  parent.appendChild(s); place(s, x, y);
  return s;
}
const smooth = (a, b, x) => { const u = clamp((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const pill = (L, txt, color, x, y, size = 50) => {
  const n = label(L, txt, { x, y, size, color, cls: 't-display' });
  n.style.padding = '8px 30px'; n.style.borderRadius = '60px'; n.style.border = `5px solid ${color}`;
  gsap.set(n, { autoAlpha: 0 }); return n;
};

export default function build(ctx) {
  const { tl, cue } = ctx;
  const END = ctx.dur + tail;
  background(ctx, { glowA: C.violet, glowB: BLUE });
  const back = canvas(ctx.layer('back', 5));
  const L = ctx.layer('main', 10);
  const over = canvas(ctx.layer('overlay', 20));

  // ---------------------------------------------------------- phase 1: inside the carriage (frame 0)
  const car = svg('g', {}); back.appendChild(car);
  car.appendChild(svg('rect', { x: 70, y: 470, width: 940, height: 710, rx: 44, fill: C.ink3 }));
  car.appendChild(svg('defs', {}, [svg('clipPath', { id: 'winclip' }, [
    svg('rect', { x: WIN.x0, y: WIN.y0, width: WIN.x1 - WIN.x0, height: WIN.y1 - WIN.y0, rx: 46 })])]));
  const view = svg('g', { 'clip-path': 'url(#winclip)' }); car.appendChild(view);
  view.appendChild(svg('rect', { x: WIN.x0, y: WIN.y0, width: WIN.x1 - WIN.x0, height: WIN.y1 - WIN.y0, fill: C.ink2 }));
  view.appendChild(svg('rect', { x: WIN.x0, y: 850, width: WIN.x1 - WIN.x0, height: 60, fill: C.ink }));
  const train = svg('g', {}); view.appendChild(train);
  for (let k = -1; k <= 3; k++) {
    const x = 60 + k * PERIOD;
    train.appendChild(svg('rect', { x, y: 585, width: 560, height: 255, rx: 26, fill: BLUE }));
    train.appendChild(svg('rect', { x, y: 790, width: 560, height: 16, fill: LBLUE }));
    for (let w = 0; w < 4; w++) train.appendChild(svg('rect', { x: x + 40 + w * 130, y: 625, width: 100, height: 110, rx: 16, fill: C.paper, opacity: 0.82 }));
    train.appendChild(svg('rect', { x: x + 560, y: 760, width: 40, height: 22, fill: C.ink3 }));       // coupler
    for (const wx of [90, 190, 370, 470]) train.appendChild(svg('circle', { cx: x + wx, cy: 845, r: 22, fill: C.ink3 }));
  }
  car.appendChild(svg('rect', { x: WIN.x0, y: WIN.y0, width: WIN.x1 - WIN.x0, height: WIN.y1 - WIN.y0, rx: 46, fill: 'none', stroke: C.line, 'stroke-width': 16 }));
  car.appendChild(svg('rect', { x: 100, y: 925, width: 880, height: 14, rx: 7, fill: C.line }));       // sill
  // seats
  car.appendChild(svg('rect', { x: 170, y: 905, width: 320, height: 250, rx: 40, fill: NAVY }));
  car.appendChild(svg('rect', { x: 610, y: 905, width: 320, height: 250, rx: 40, fill: NAVY }));
  car.appendChild(svg('rect', { x: 640, y: 1080, width: 260, height: 50, rx: 20, fill: '#46539A' }));

  const lobe = Lobe(L, { x: LB.x, y: LB.y, size: 230, shadow: false });
  lobe.idle(ctx, { amp: 4, speed: 1.2 });
  lobe.look(0.9, -0.6);
  const seatFront = svg('rect', { x: 190, y: 1105, width: 280, height: 55, rx: 22, fill: '#46539A' });
  const frontC = canvas(ctx.layer('front', 12)); frontC.appendChild(seatFront);

  const h1 = headline(L, 'YOUR BRAIN CAN FEEL YOU\n*MOVING* WHILE YOU SIT STILL', { y: 365, size: 78 });

  // neighbor train position: still, then accelerating to the left from "starts"
  const tGo = cue('roll:starts') - 0.1, tLoop = cue('loop') - 0.12;
  const offAt = (t) => {
    if (t < tGo || t > tLoop) return 0;
    const u = t - tGo, a = 260, vmax = 1100, tv = vmax / a;
    return u < tv ? 0.5 * a * u * u : 0.5 * a * tv * tv + vmax * (u - tv);
  };
  ctx.onFrame((t) => { train.setAttribute('transform', `translate(${(-(offAt(t) % PERIOD)).toFixed(2)} 0)`); });

  // ---------------------------------------------------------- phase 2: a parked train
  const tS = cue('scene');
  fx.out(tl, h1, tS - 0.15);
  ctx.sfx('swish', tS - 0.12, { gain: 0.45 });
  const pPark = pill(L, 'PARKED', C.sun, 540, 400);
  fx.in(tl, pPark, cue('scene:parked') - 0.1);
  ctx.sfx('pop', cue('scene:parked') - 0.1, { gain: 0.5 });
  lobe.blink(tl, tS + 0.4);

  // ---------------------------------------------------------- phase 3: the other train rolls
  fx.out(tl, pPark, tGo - 0.05);
  const pTheir = pill(L, 'THE OTHER TRAIN', C.cyan, 540, 400, 46);
  fx.in(tl, pTheir, tGo);
  ctx.sfx('whoosh', tGo + 0.3, { gain: 0.45 });
  ctx.sfx('rise', tGo + 0.1, { gain: 0.35 });
  lobe.lookTo(tl, tGo + 0.2, -0.4, -0.5, 0.6);
  const lArr = arrow(over, 700, 482, 380, 482, { color: C.cyan, bend: 0.0 });
  gsap.set(lArr, { autoAlpha: 0 });
  fx.draw(tl, lArr.path, cue('roll:rolling') - 0.15, 0.35); tl.to(lArr, { autoAlpha: 1, duration: 0.1 }, cue('roll:rolling') - 0.15);

  // ---------------------------------------------------------- phase 4: you'd swear it's you
  const tSu = cue('sure'), tYou = cue('sure:you');
  fx.out(tl, pTheir, tSu - 0.1);
  tl.to(lArr, { autoAlpha: 0, duration: 0.2 }, tSu - 0.1);
  const tLurch = cue('sure:swear') - 0.1;
  tl.to(lobe, { x: LB.x + 44, rotation: 7, duration: 0.18, ease: 'power2.out' }, tLurch);
  tl.to(lobe, { x: LB.x, rotation: 0, duration: 0.5, ease: 'elastic.out(1, 0.5)' }, tLurch + 0.2);
  lobe.surprise(tl, tLurch, 1.0);
  ctx.sfx('thud', tLurch, { gain: 0.5 });
  const pMe = pill(L, 'IS IT ME?', C.coral, 540, 400, 54);
  fx.in(tl, pMe, tYou - 0.12);
  const rArr = arrow(over, 380, 482, 700, 482, { color: C.coral, bend: 0.0 });
  gsap.set(rArr, { autoAlpha: 0 });
  // the arrow sits just under the seats; captions start lower
  tl.to(rArr, { autoAlpha: 1, duration: 0.1 }, tYou - 0.12); fx.draw(tl, rArr.path, tYou - 0.12, 0.3);
  ctx.sfx('pop', tYou - 0.12, { gain: 0.5 });

  // ---------------------------------------------------------- phase 5: so why does this happen?
  const tW = cue('why');
  fx.out(tl, pMe, tW - 0.15); tl.to(rArr, { autoAlpha: 0, duration: 0.2 }, tW - 0.15);
  const h2 = headline(L, 'SO WHY DOES THIS\n*HAPPEN?*', { y: 365, size: 92 });
  gsap.set(h2, { autoAlpha: 0 });
  fx.words(tl, h2, tW - 0.08, { stagger: 0.09 });
  ctx.sfx('pop', tW - 0.05, { gain: 0.6 });
  lobe.lookTo(tl, tW + 0.1, 0.2, -1, 0.3);

  // ---------------------------------------------------------- phase 6: the inner ear feels only changes in speed
  const tE = cue('ear');
  fx.out(tl, h2, tE - 0.22);
  tl.to(car, { opacity: 0, duration: 0.25 }, tE - 0.22);
  tl.to(seatFront, { opacity: 0, duration: 0.25 }, tE - 0.22);
  ctx.sfx('whoosh', tE - 0.2, { gain: 0.7 });
  tl.to(lobe, { x: 905, y: 1150, scale: 0.42, duration: 0.6, ease: ctx.EASE.move }, tE - 0.2);
  lobe.lookTo(tl, tE + 0.3, -1, -0.6, 0.3);

  const CX0 = 190, CX1 = 900, RAMP = 0.32;
  const chart = svg('g', {}); back.appendChild(chart);
  chart.appendChild(svg('rect', { x: 110, y: 470, width: 860, height: 640, rx: 40, fill: C.ink3 }));
  const SY = 760, EY = 1040;                   // lane baselines
  for (const y of [SY, EY]) chart.appendChild(svg('line', { x1: CX0, y1: y, x2: CX1, y2: y, stroke: C.line, 'stroke-width': 6, 'stroke-linecap': 'round' }));
  const band1 = svg('rect', { x: CX0, y: 560, width: (CX1 - CX0) * RAMP, height: 500, fill: C.sun, opacity: 0 });
  const band2 = svg('rect', { x: CX0 + (CX1 - CX0) * RAMP, y: 560, width: (CX1 - CX0) * (1 - RAMP), height: 500, fill: C.paper, opacity: 0 });
  chart.appendChild(band1); chart.appendChild(band2);
  const X = (u) => CX0 + u * (CX1 - CX0);
  const pathOf = (f) => { let d = ''; for (let i = 0; i <= 140; i++) { const u = i / 140; d += (i ? 'L' : 'M') + X(u).toFixed(1) + ' ' + f(u).toFixed(1); } return d; };
  const spd = svg('path', { d: pathOf((u) => SY - 6 - 150 * smooth(0, RAMP, u)), fill: 'none', stroke: C.cyan, 'stroke-width': 11, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  const earP = svg('path', { d: pathOf((u) => EY - 6 - (u < RAMP ? 160 * Math.sin(Math.PI * u / RAMP) ** 2 : 0)), fill: 'none', stroke: C.coral, 'stroke-width': 11, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  chart.appendChild(spd); chart.appendChild(earP);
  const lSpd = label(L, 'SPEED', { x: 270, y: 530, size: 44, color: C.cyan, cls: 't-display' });
  const lEar = label(L, 'INNER EAR', { x: 320, y: 820, size: 44, color: C.coral, cls: 't-display' });
  const chartSet = [chart, lSpd, lEar];
  for (const n of chartSet) gsap.set(n, { autoAlpha: 0 });
  for (const n of chartSet) tl.to(n, { autoAlpha: 1, duration: 0.3 }, tE);
  fx.draw(tl, spd, tE + 0.15, 1.6);
  fx.draw(tl, earP, cue('ear:motion') - 0.1, 1.6);
  ctx.sfx('pop', cue('ear:inner') - 0.1, { gain: 0.5 });
  const tCh = cue('ear:changes') - 0.1;
  tl.to(band1, { opacity: 0.14, duration: 0.25 }, tCh);
  const lUp = label(L, 'SPEEDING UP', { x: X(RAMP / 2) + 20, y: 1080, size: 36, color: C.sun, cls: 't-display' });
  gsap.set(lUp, { autoAlpha: 0 }); fx.in(tl, lUp, tCh);
  ctx.sfx('ding', tCh, { gain: 0.45 });

  // ---------------------------------------------------------- phase 7: at a steady speed, nothing
  const tSt = cue('steady');
  tl.to(band1, { opacity: 0, duration: 0.2 }, tSt - 0.1);
  fx.out(tl, lUp, tSt - 0.1);
  tl.to(band2, { opacity: 0.08, duration: 0.25 }, tSt);
  const lSteady = label(L, 'STEADY SPEED', { x: X((1 + RAMP) / 2), y: 560, size: 40, color: C.paper, cls: 't-display' });
  fx.in(tl, lSteady, cue('steady:steady') - 0.1);
  const lNothing = label(L, 'NOTHING', { x: X((1 + RAMP) / 2), y: 965, size: 56, color: C.mute, cls: 't-display' });
  fx.in(tl, lNothing, cue('steady:nothing') - 0.1);
  ctx.sfx('thud', cue('steady:nothing') - 0.1, { gain: 0.5 });
  lobe.squint(tl, cue('steady:nothing'), 0.6);

  // ---------------------------------------------------------- phase 8: so your brain leans on your eyes
  const tEy = cue('eyes');
  tl.to(chart, { autoAlpha: 0, duration: 0.22 }, tEy - 0.22);
  for (const n of [lSpd, lEar, lSteady, lNothing]) fx.out(tl, n, tEy - 0.22);
  ctx.sfx('whoosh', tEy - 0.2, { gain: 0.6 });
  const LC = { x: 540, y: 800 };
  tl.to(lobe, { x: LC.x, y: LC.y, scale: 1.15, duration: 0.6, ease: ctx.EASE.move }, tEy - 0.2);
  const k1 = kicker(L, 'PLAN B: YOUR EYES', { y: 360 });
  fx.in(tl, k1, cue('eyes:eyes') - 0.1);
  ctx.sfx('pop', cue('eyes:eyes') - 0.1, { gain: 0.5 });
  lobe.lookTo(tl, tEy + 0.3, -1, 0, 0.2);
  lobe.lookTo(tl, cue('eyes:eyes'), 1, 0, 0.2);
  lobe.lookTo(tl, cue('eyes.end'), 0, 0, 0.2);

  // ---------------------------------------------------------- phase 9: moving scenery fills your side vision
  const tSd = cue('side');
  const SP = [{ x0: 80, x1: 320 }, { x0: 760, x1: 1000 }], PY0 = 480, PY1 = 1150;
  const sides = svg('g', {}); back.appendChild(sides);
  const stripeSets = SP.map((p, i) => {
    sides.appendChild(svg('defs', {}, [svg('clipPath', { id: 'sideclip' + i }, [svg('rect', { x: p.x0, y: PY0, width: p.x1 - p.x0, height: PY1 - PY0, rx: 36 })])]));
    const g = svg('g', { 'clip-path': `url(#sideclip${i})` }); sides.appendChild(g);
    g.appendChild(svg('rect', { x: p.x0, y: PY0, width: p.x1 - p.x0, height: PY1 - PY0, fill: C.ink2 }));
    const s = svg('g', {}); g.appendChild(s);
    for (let k = 0; k < 6; k++) s.appendChild(svg('rect', { x: p.x0 - 90 + k * 90, y: PY0, width: 44, height: PY1 - PY0, fill: BLUE }));
    return s;
  });
  gsap.set(sides, { autoAlpha: 0 });
  tl.to(sides, { autoAlpha: 1, duration: 0.35 }, tSd - 0.05);
  const tSdGo = tSd - 0.05;
  ctx.onFrame((t) => {
    const sh = t < tSdGo ? 0 : ((t - tSdGo) * 420) % 90;
    for (const s of stripeSets) s.setAttribute('transform', `translate(${(-sh).toFixed(2)} 0)`);
  });
  fx.out(tl, k1, tSd - 0.1);
  const lSide = label(L, 'SIDE VISION', { x: 540, y: 420, size: 56, color: C.cyan, cls: 't-display' });
  fx.in(tl, lSide, cue('side:side') - 0.1);
  const sr = rings(over, [[200, 815], [880, 815]], { color: C.cyan, width: 7 });
  fx.rings(tl, sr, cue('side:side') - 0.1, { r1: 60, r2: 170, dur: 0.6, stagger: 0.05 });
  ctx.sfx('swish', tSd, { gain: 0.45 });
  lobe.lookTo(tl, tSd + 0.1, -1, 0, 0.15);
  lobe.lookTo(tl, cue('side:side'), 1, 0, 0.15);

  // ---------------------------------------------------------- phase 10: the world stands still, you're moving
  const tD = cue('decide');
  lobe.lookTo(tl, tD, 0, -0.2, 0.2);
  fx.out(tl, lSide, cue('decide:world') - 0.15);
  const pWorld = pill(L, 'WORLD: STILL', C.cyan, 540, 420, 52);
  fx.in(tl, pWorld, cue('decide:world') - 0.1);
  ctx.sfx('tick', cue('decide:world') - 0.1, { gain: 0.55 });
  const tMv = cue('decide:moving') - 0.15;
  tl.to(lobe, { x: LC.x + 50, duration: 0.5, ease: 'power2.inOut' }, cue('decide:you\'re') - 0.1);
  const speed = svg('g', { opacity: 0 });
  for (const [y, w] of [[720, 90], [800, 130], [880, 90]]) speed.appendChild(svg('line', { x1: 410 - w, y1: y, x2: 410, y2: y, stroke: C.coral, 'stroke-width': 10, 'stroke-linecap': 'round' }));
  over.appendChild(speed);
  tl.to(speed, { opacity: 1, duration: 0.2 }, cue('decide:you\'re') - 0.05);
  const pYou = pill(L, 'YOU: MOVING', C.coral, 560, 1080, 52);
  fx.in(tl, pYou, tMv);
  ctx.sfx('thud', tMv, { gain: 0.55 });
  lobe.surprise(tl, tMv, 0.6);

  // ---------------------------------------------------------- phase 11: it's called vection
  const tN = cue('name');
  fx.out(tl, pWorld, tN - 0.18);
  const h3 = headline(L, "IT'S CALLED\n*VECTION*", { y: 380, size: 116 });
  gsap.set(h3, { autoAlpha: 0 });
  fx.words(tl, h3, tN - 0.06, { stagger: 0.1 });
  ctx.sfx('ding', cue('name:vection') - 0.1, { gain: 0.55 });

  // ---------------------------------------------------------- phase 12: the spinning striped drum
  const tSy = cue('study');
  for (const n of [h3, pYou]) fx.out(tl, n, tSy - 0.22);
  tl.to(sides, { autoAlpha: 0, duration: 0.22 }, tSy - 0.22);
  tl.to(speed, { opacity: 0, duration: 0.2 }, tSy - 0.22);
  ctx.sfx('whoosh', tSy - 0.2, { gain: 0.6 });
  tl.to(lobe, { x: 905, y: 1150, scale: 0.42, duration: 0.6, ease: ctx.EASE.move }, tSy - 0.2);
  lobe.lookTo(tl, tSy + 0.3, -1, -0.8, 0.3);
  const k2 = kicker(L, 'IN ONE CLASSIC STUDY', { y: 360 });
  fx.in(tl, k2, tSy + 0.02);
  const D = { x: 540, y: 780, r: 300, top: 520, bot: 1030 };
  const drum = svg('g', {}); back.appendChild(drum);
  drum.appendChild(svg('rect', { x: D.x - D.r, y: D.top, width: 2 * D.r, height: D.bot - D.top, fill: C.ink2 }));
  const NS = 18, stripes = [];
  for (let i = 0; i < NS; i++) { const r = svg('rect', { x: 0, y: D.top, width: 10, height: D.bot - D.top, fill: C.paper, opacity: 0.85 }); drum.appendChild(r); stripes.push(r); }
  drum.appendChild(svg('ellipse', { cx: D.x, cy: D.top, rx: D.r, ry: 50, fill: C.ink3, stroke: C.line, 'stroke-width': 10 }));
  drum.appendChild(svg('path', { d: `M${D.x - D.r} ${D.bot} A${D.r} 50 0 0 0 ${D.x + D.r} ${D.bot}`, fill: 'none', stroke: C.line, 'stroke-width': 10 }));
  drum.appendChild(svg('ellipse', { cx: D.x, cy: D.bot + 6, rx: D.r - 40, ry: 34, fill: C.ink3 }));
  const tSpin = tSy + 0.1;
  ctx.onFrame((t) => {
    const phi = t < tSpin ? 0 : (t - tSpin) * 0.55;
    stripes.forEach((r, i) => {
      const a = (i / NS) * Math.PI * 2 + phi, c = Math.cos(a);
      if (c <= 0.04) { r.setAttribute('opacity', 0); return; }
      const w = 46 * c;
      r.setAttribute('x', (D.x + D.r * Math.sin(a) - w / 2).toFixed(2));
      r.setAttribute('width', w.toFixed(2));
      r.setAttribute('opacity', (0.85 * Math.min(1, c * 3)).toFixed(3));
    });
  });
  gsap.set(drum, { autoAlpha: 0 });
  tl.to(drum, { autoAlpha: 1, duration: 0.3 }, tSy);
  const who = figure(L, { x: D.x, y: 860, size: 230 });
  fx.in(tl, who, cue('study:people') - 0.1);
  ctx.sfx('pop', cue('study:people') - 0.1, { gain: 0.5 });
  const dArr = arrow(over, 330, 470, 750, 470, { color: C.cyan, bend: -0.12 });
  gsap.set(dArr, { autoAlpha: 0 });
  const tSpn = cue('study:spinning') - 0.1;
  tl.to(dArr, { autoAlpha: 1, duration: 0.1 }, tSpn); fx.draw(tl, dArr.path, tSpn, 0.4);
  const lDrum = label(L, 'DRUM SPINS', { x: 540, y: 1110, size: 46, color: C.cyan, cls: 't-display' });
  fx.in(tl, lDrum, cue('study:drum') - 0.1);
  ctx.sfx('swish', tSpn, { gain: 0.45 });

  // ---------------------------------------------------------- phase 13: they felt their own body turning
  const tF = cue('felt'), tTu = cue('felt:turning') - 0.12;
  fx.out(tl, lDrum, tTu - 0.1);
  const selfArr = svg('g', { opacity: 0 }); over.appendChild(selfArr);
  const sa = arrow(selfArr, 690, 860, 390, 860, { color: C.coral, bend: -0.35, width: 11 });
  tl.to(selfArr, { opacity: 1, duration: 0.1 }, tTu); fx.draw(tl, sa.path, tTu, 0.45);
  const lSelf = label(L, "FEELS: I'M TURNING", { x: 540, y: 1110, size: 48, color: C.coral, cls: 't-display' });
  fx.in(tl, lSelf, tTu);
  ctx.sfx('thud', tTu, { gain: 0.55 });
  lobe.surprise(tl, tTu, 0.6);
  fx.pulse(tl, who, cue('felt:body') - 0.1, { scale: 1.08 });
  const lSec = label(L, 'WITHIN SECONDS', { x: 540, y: 420, size: 40, color: C.sun, cls: 't-display' });
  fx.out(tl, k2, tF - 0.12);
  fx.in(tl, lSec, tF - 0.05);

  // ---------------------------------------------------------- phase 14: motion simulators use the same trick
  const tM = cue('sim');
  for (const n of [who, lSelf, lSec]) fx.out(tl, n, tM - 0.22);
  tl.to(drum, { autoAlpha: 0, duration: 0.22 }, tM - 0.22);
  tl.to([dArr, selfArr], { autoAlpha: 0, duration: 0.2 }, tM - 0.22);
  ctx.sfx('whoosh', tM - 0.2, { gain: 0.6 });
  const S = { x0: 130, y0: 520, x1: 950, y1: 940, hz: 640 };
  const sim = svg('g', {}); back.appendChild(sim);
  sim.appendChild(svg('defs', {}, [svg('clipPath', { id: 'simclip' }, [svg('rect', { x: S.x0, y: S.y0, width: S.x1 - S.x0, height: S.y1 - S.y0, rx: 36 })])]));
  const sv = svg('g', { 'clip-path': 'url(#simclip)' }); sim.appendChild(sv);
  sv.appendChild(svg('rect', { x: S.x0, y: S.y0, width: S.x1 - S.x0, height: S.y1 - S.y0, fill: C.ink2 }));
  sv.appendChild(svg('rect', { x: S.x0, y: S.hz, width: S.x1 - S.x0, height: S.y1 - S.hz, fill: NAVY }));
  sv.appendChild(svg('path', { d: `M520 ${S.hz} L560 ${S.hz} L860 ${S.y1} L220 ${S.y1} Z`, fill: C.ink3 }));
  const dashes = [];
  for (let i = 0; i < 6; i++) { const d = svg('rect', { x: 0, y: 0, width: 10, height: 10, fill: C.sun }); sv.appendChild(d); dashes.push(d); }
  sim.appendChild(svg('rect', { x: S.x0, y: S.y0, width: S.x1 - S.x0, height: S.y1 - S.y0, rx: 36, fill: 'none', stroke: C.line, 'stroke-width': 14 }));
  ctx.onFrame((t) => {
    const ph = ((t * 0.9) % 1);
    dashes.forEach((d, i) => {
      const z = ((i / 6 + ph) % 1), p = z * z;                 // 0 at horizon, 1 at the bottom
      const y = S.hz + p * (S.y1 - S.hz), w = 4 + 30 * p, h = 6 + 70 * p;
      d.setAttribute('x', (540 - w / 2).toFixed(2)); d.setAttribute('y', (y - h / 2).toFixed(2));
      d.setAttribute('width', w.toFixed(2)); d.setAttribute('height', h.toFixed(2));
    });
  });
  gsap.set(sim, { autoAlpha: 0 });
  tl.to(sim, { autoAlpha: 1, duration: 0.3 }, tM);
  const rider = figure(L, { x: 540, y: 1070, size: 190 });
  fx.in(tl, rider, tM + 0.1);
  const k3 = kicker(L, 'SIMULATOR', { y: 450 });
  fx.in(tl, k3, cue('sim:simulators') - 0.1);
  const lTrick = label(L, 'SAME TRICK', { x: 840, y: 1000, size: 46, color: C.sun, cls: 't-display' });
  fx.in(tl, lTrick, cue('sim:trick') - 0.1);
  ctx.sfx('ding', cue('sim:trick') - 0.1, { gain: 0.5 });
  lobe.lookTo(tl, tM + 0.3, -1, -0.5, 0.3);

  // ---------------------------------------------------------- phase 15: your eyes can move you without moving you
  const tLn = cue('line');
  fx.out(tl, k3, tLn - 0.15); fx.out(tl, lTrick, tLn - 0.15);
  const h4 = headline(L, 'YOUR EYES CAN *MOVE* YOU\nWITHOUT MOVING YOU', { y: 365, size: 80 });
  gsap.set(h4, { autoAlpha: 0 });
  fx.words(tl, h4, tLn - 0.05, { stagger: 0.08 });
  ctx.sfx('thud', cue('line:move') - 0.05, { gain: 0.55 });
  lobe.blink(tl, cue('line.end'));

  // ---------------------------------------------------------- phase 16: loop back into the carriage
  const tL = cue('loop');
  fx.out(tl, h4, tL - 0.12); fx.out(tl, rider, tL - 0.12);
  tl.to(sim, { autoAlpha: 0, duration: 0.2 }, tL - 0.12);
  ctx.sfx('whoosh', tL - 0.08, { gain: 0.55 });
  tl.to(lobe, { autoAlpha: 0, duration: 0.15 }, tL - 0.12);
  tl.to([car, seatFront], { opacity: 1, duration: 0.4 }, tL + 0.05);
  tl.set(lobe, { x: LB.x, y: LB.y + 20, scale: 0.92, rotation: 0 }, tL + 0.08);
  tl.to(lobe, { autoAlpha: 1, y: LB.y, scale: 1, duration: 0.45, ease: 'power3.out' }, tL + 0.12);
  lobe.lookTo(tl, tL + 0.12, 0.9, -0.6, 0.3);
  tl.set(h1, { scale: 0.92, y: 365 + 18 }, tL + 0.1);
  tl.to(h1, { autoAlpha: 1, scale: 1, y: 365, duration: 0.4, ease: 'power3.out' }, Math.min(tL + 0.35, END - 0.5));
}
