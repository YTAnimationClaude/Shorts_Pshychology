// Peripheral drift wheels (peripheral drift illusion). Format "try-it".
// Storyboard (stage x 70–1010, y 290–1200; captions ~1300):
//  1 hook        frame 0: "YOUR SIDE VISION WILL SET THESE RINGS SPINNING"; four still wheels of concentric rings,
//                each ring a repeating step of black, blue, white, yellow (alternating direction ring to ring);
//                a white dot in the middle of the four. Nothing in the stimulus ever moves.
//  2 look/hold1  headline -> "LOOK AT THE WHITE DOT"; look-here rings on the dot; a thin progress ring round the dot.
//  3 creep/blink headline -> "DO THEY MOVE?" then "TRY A BLINK"; captions quiet; stimulus untouched.
//  4 stare       a yellow outline draws round the top-left wheel: "LOOK STRAIGHT AT ONE"; it stops.
//  5 still       "NOTHING HERE MOVES." + a mono frame counter: frames tick, "PIXELS CHANGED: 0" (captions off).
//  6 name        wheels shrink up; kicker + "PERIPHERAL DRIFT ILLUSION" (captions off).
//  7 steps       a large straight strip of the steps; BLACK, BLUE, WHITE, YELLOW labels land on their words; Lobe enters.
//  8 speed       two signal bars race: BRIGHT reaches further than DARK in the same time; Lobe watches.
//  9 delay       a long yellow arrow sweeps along the strip (what the delay reads as); Lobe surprised.
// 10 edge        Lobe looks ahead, a small wheel off to its side with curved turn arrows; Lobe blinks, arrows restart.
// 11 line        Lobe + "THE SPIN ISN'T ON YOUR SCREEN." / "IT'S IN YOUR BRAIN'S TIMING." (captions off).
// 12 loop        back to frame 0.
import { background, headline, label, kicker, fx, canvas, arrow, rings, Lobe, place, C, svg, clamp } from '/engine/js/kit.js';

export const tail = 0.3;
export const thumbAt = 0;
export const thumb = { line: 'DO THESE RINGS\n*SPIN*?' };
export const captionPos = { y: 1300, yQuiet: 1290 };

const CX = 540, CY = 790;              // centre of the four wheels (the fixation dot)
const OFF = 212, WR = 196;             // wheel centre offset and outer radius
const BOX = 2 * (OFF + WR + 12);       // stimulus box size
const STEP = { black: '#05060C', blue: '#2C47D6', white: '#F4F1EA', yellow: '#FFD23F' };
const SEQ = [['black', 1], ['blue', 2], ['white', 1], ['yellow', 2]];   // unit widths, 6 per period
const BANDS = [[196, 160, 21], [156, 120, 16], [116, 80, 11], [76, 42, 7]];  // outer r, inner r, periods

const f = (v) => v.toFixed(2);
function sector(r1, r0, a0, a1) {
  const c0 = Math.cos(a0), s0 = Math.sin(a0), c1 = Math.cos(a1), s1 = Math.sin(a1);
  const large = a1 - a0 > Math.PI ? 1 : 0;
  return `M${f(r1 * c0)} ${f(r1 * s0)}A${r1} ${r1} 0 ${large} 1 ${f(r1 * c1)} ${f(r1 * s1)}L${f(r0 * c1)} ${f(r0 * s1)}A${r0} ${r0} 0 ${large} 0 ${f(r0 * c0)} ${f(r0 * s0)}Z`;
}

// one wheel, drawn around (0,0) of group g; parity flips every ring's direction
function wheel(cx, cy, parity) {
  const g = svg('g', { transform: `translate(${cx} ${cy})` });
  g.appendChild(svg('circle', { cx: 0, cy: 0, r: WR + 4, fill: C.ink3 }));
  BANDS.forEach(([r1, r0, n], bi) => {
    const dir = (bi + parity) % 2 ? 1 : -1;
    const P = 2 * Math.PI / n, u = P / 6, rot = bi * 0.37 + parity * 0.2;
    for (let k = 0; k < n; k++) {
      let acc = 0;
      for (const [name, w] of SEQ) {
        let a0 = k * P + acc * u, a1 = a0 + w * u;
        if (dir < 0) { const t0 = -a1, t1 = -a0; a0 = t0; a1 = t1; }
        g.appendChild(svg('path', { d: sector(r1, r0, a0 + rot, a1 + rot), fill: STEP[name] }));
        acc += w;
      }
    }
  });
  g.appendChild(svg('circle', { cx: 0, cy: 0, r: 38, fill: C.ink3 }));
  return g;
}

function wheels(parent) {
  const s = svg('svg', { width: BOX, height: BOX, viewBox: `${-BOX / 2} ${-BOX / 2} ${BOX} ${BOX}` });
  s.style.overflow = 'visible';
  s.appendChild(wheel(-OFF, -OFF, 0));
  s.appendChild(wheel(OFF, -OFF, 1));
  s.appendChild(wheel(-OFF, OFF, 1));
  s.appendChild(wheel(OFF, OFF, 0));
  s.appendChild(svg('circle', { cx: 0, cy: 0, r: 17, fill: C.ink }));
  s.appendChild(svg('circle', { cx: 0, cy: 0, r: 12, fill: C.paper }));
  parent.appendChild(s); place(s, CX, CY);
  return s;
}

function miniWheel(parent, x, y, scale) {
  const S = 2 * (WR + 10);
  const s = svg('svg', { width: S, height: S, viewBox: `${-S / 2} ${-S / 2} ${S} ${S}` });
  s.style.overflow = 'visible';
  s.appendChild(wheel(0, 0, 0));
  parent.appendChild(s); place(s, x, y, { scale });
  return s;
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx, { glowA: C.violet, glowB: C.cyan });
  const L = ctx.layer('main', 10);
  const over = canvas(ctx.layer('overlay', 20));

  // ---------------------------------------------------------- phase 1: hook (frame 0)
  const stim = wheels(L);
  const h0 = headline(L, 'YOUR SIDE VISION WILL SET\nTHESE RINGS *SPINNING*', { y: 268, size: 74 });

  // ---------------------------------------------------------- phase 2: look at the dot, hold
  const tLook = cue('look') - 0.1;
  const h1 = headline(L, 'LOOK AT THE *WHITE* *DOT*', { y: 268, size: 86 });
  gsap.set(h1, { autoAlpha: 0 });
  fx.out(tl, h0, tLook - 0.12);
  fx.words(tl, h1, tLook);
  const dotRings = rings(over, [[CX, CY]], { color: C.sun, width: 6 });
  fx.rings(tl, dotRings, cue('look:dot') - 0.1, { r1: 20, r2: 90 });
  ctx.sfx('pop', cue('look:dot') - 0.1, { gain: 0.5 });

  // thin progress ring round the dot while the viewer looks (hold1 .. end of hold2)
  const PR = 44, circ = 2 * Math.PI * PR;
  const arc = svg('circle', { cx: CX, cy: CY, r: PR, fill: 'none', stroke: C.paper, 'stroke-width': 5, 'stroke-linecap': 'round', 'stroke-dasharray': circ, 'stroke-dashoffset': circ, opacity: 0, transform: `rotate(-90 ${CX} ${CY})` });
  over.appendChild(arc);
  const tArc0 = cue('hold1'), tArc1 = cue('stare') - 0.1;

  // ---------------------------------------------------------- phase 3: creep? blink
  const tCr = cue('creep') - 0.1;
  const h2 = headline(L, 'DO THEY *MOVE*?', { y: 268, size: 96 });
  gsap.set(h2, { autoAlpha: 0 });
  fx.out(tl, h1, tCr - 0.12);
  fx.words(tl, h2, tCr);
  const tBl = cue('blink') - 0.1;
  const h3 = headline(L, 'NOTHING YET? TRY A *BLINK*', { y: 268, size: 84 });
  gsap.set(h3, { autoAlpha: 0 });
  fx.out(tl, h2, tBl - 0.12);
  fx.words(tl, h3, tBl);
  ctx.sfx('rise', tArc1 - 2.4, { gain: 0.5 });

  // ---------------------------------------------------------- phase 4: look straight at one ring: it stops
  const tSt = cue('stare') - 0.1;
  const h4 = headline(L, 'LOOK *STRAIGHT* AT ONE', { y: 268, size: 90 });
  gsap.set(h4, { autoAlpha: 0 });
  fx.out(tl, h3, tSt - 0.12);
  fx.words(tl, h4, tSt);
  const hl = svg('circle', { cx: CX - OFF, cy: CY - OFF, r: WR + 14, fill: 'none', stroke: C.sun, 'stroke-width': 8, transform: `rotate(-90 ${CX - OFF} ${CY - OFF})` });
  over.appendChild(hl);
  gsap.set(hl, { autoAlpha: 0 });
  const tRing = cue('stare:ring') - 0.15;
  tl.set(hl, { autoAlpha: 1 }, tRing);
  fx.draw(tl, hl, tRing, 0.45);
  ctx.sfx('swish', tRing, { gain: 0.45 });
  ctx.sfx('thud', cue('stare:stops') - 0.05, { gain: 0.6 });

  // ---------------------------------------------------------- phase 5: nothing here moves (frame counter)
  const tNo = cue('still');
  fx.out(tl, h4, tNo - 0.2);
  fx.fadeOut(tl, hl, tNo - 0.2, 0.2);
  const h5 = headline(L, 'NOTHING HERE *MOVES.*', { y: 268, size: 96 });
  gsap.set(h5, { autoAlpha: 0 });
  fx.words(tl, h5, tNo - 0.08, { stagger: 0.09 });
  ctx.sfx('thud', cue('still:moves') - 0.05, { gain: 0.75 });
  const counter = label(L, 'FRAME 0000   PIXELS CHANGED: 0', { y: 1262, size: 38, color: C.cyan, cls: 't-mono' });
  gsap.set(counter, { autoAlpha: 0 });
  fx.in(tl, counter, cue('still:Not') - 0.12, { from: 0.9 });
  fx.pulse(tl, counter, cue('still:pixel') - 0.05, { scale: 1.1 });
  ctx.sfx('tick', cue('still:pixel') - 0.05, { gain: 0.6 });
  const tCount = cue('still:Not') - 0.12;

  ctx.onFrame((t) => {
    arc.setAttribute('stroke-dashoffset', (circ * (1 - clamp((t - tArc0) / (tArc1 - tArc0)))).toFixed(1));
    arc.setAttribute('opacity', (0.55 * clamp((t - tArc0) * 4) * clamp((tArc1 + 0.25 - t) * 4)).toFixed(3));
    const fr = Math.max(0, Math.round((t - tCount) * 60));
    counter.textContent = `FRAME ${String(fr).padStart(4, '0')}   PIXELS CHANGED: 0`;
  });

  // ---------------------------------------------------------- phase 6: the name
  const tN = cue('name');
  fx.out(tl, h5, tN - 0.2);
  fx.fadeOut(tl, counter, tN - 0.2, 0.2);
  tl.to(stim, { scale: 0.56, y: 560, duration: 0.65, ease: ctx.EASE.move }, tN - 0.15);
  ctx.sfx('whoosh', tN - 0.15, { gain: 0.7 });
  const k1 = kicker(L, 'IT HAS A NAME', { y: 880 });
  const hN = headline(L, 'PERIPHERAL\n*DRIFT* ILLUSION', { y: 1030, size: 112 });
  fx.in(tl, k1, cue('name:called') - 0.1);
  fx.words(tl, hN, cue('name:peripheral') - 0.1, { stagger: 0.14 });
  ctx.sfx('thud', cue('name:illusion') - 0.05, { gain: 0.6 });

  // ---------------------------------------------------------- phase 7: the four steps
  const tS = cue('steps');
  for (const n of [k1, hN, stim]) fx.out(tl, n, tS - 0.22);
  ctx.sfx('swish', tS - 0.2, { gain: 0.6 });
  const SW = 880, SH = 170, SY = 560, unit = SW / 12;
  const strip = svg('svg', { width: SW + 16, height: SH + 16, viewBox: `-8 -8 ${SW + 16} ${SH + 16}` });
  strip.style.overflow = 'visible';
  strip.appendChild(svg('rect', { x: -8, y: -8, width: SW + 16, height: SH + 16, rx: 22, fill: C.line }));
  const cellX = [];
  let xx = 0;
  for (let p = 0; p < 2; p++) for (const [name, w] of SEQ) {
    strip.appendChild(svg('rect', { x: f(xx), y: 0, width: f(w * unit + 0.5), height: SH, fill: STEP[name] }));
    if (p === 0) cellX.push(xx + w * unit / 2);
    xx += w * unit;
  }
  L.appendChild(strip); place(strip, 540, SY);
  fx.in(tl, strip, tS - 0.05, { from: 0.85 });
  const X0 = 540 - SW / 2;
  const names = ['BLACK', 'BLUE', 'WHITE', 'YELLOW'];
  const words = ['black', 'blue', 'white', 'yellow'];
  const lbls = names.map((nm, i) => {
    const lb = label(L, nm, { x: X0 + cellX[i], y: SY + SH / 2 + 50, size: 40, color: i === 3 ? C.sun : C.paper, cls: 't-display' });
    gsap.set(lb, { autoAlpha: 0 });
    fx.in(tl, lb, cue('steps:' + words[i]) - 0.1);
    ctx.sfx('pop', cue('steps:' + words[i]) - 0.1, { gain: 0.45, pitch: i * 2 });
    return lb;
  });
  const k2 = kicker(L, 'FOUR STEPS, OVER AND OVER', { y: 400 });
  fx.in(tl, k2, cue('steps:four') - 0.1);
  const lobe = Lobe(L, { x: 540, y: 1100, size: 220 });
  lobe.idle(ctx);
  fx.in(tl, lobe, tS + 0.1, { from: 0.4 });
  ctx.sfx('pop', tS + 0.1, { gain: 0.55 });
  lobe.look(0, -0.8);
  words.forEach((w, i) => lobe.lookTo(tl, cue('steps:' + w) - 0.1, -0.9 + i * 0.6, -0.8, 0.2));

  // ---------------------------------------------------------- phase 8: dark and bright at different speeds
  const tSp = cue('speed');
  for (const lb of lbls) fx.out(tl, lb, tSp - 0.2);
  fx.out(tl, k2, tSp - 0.2);
  const BX0 = 330, BY1 = 790, BY2 = 900;
  const lbB = label(L, 'BRIGHT', { x: 200, y: BY1, size: 46, color: C.paper, cls: 't-display' });
  const lbD = label(L, 'DARK', { x: 200, y: BY2, size: 46, color: C.mute, cls: 't-display' });
  const barB = svg('line', { x1: BX0, y1: BY1, x2: 930, y2: BY1, stroke: C.paper, 'stroke-width': 26, 'stroke-linecap': 'round' });
  const barD = svg('line', { x1: BX0, y1: BY2, x2: 690, y2: BY2, stroke: C.mute, 'stroke-width': 26, 'stroke-linecap': 'round' });
  over.appendChild(barB); over.appendChild(barD);
  gsap.set([barB, barD], { autoAlpha: 0 });
  fx.in(tl, lbB, cue('speed:bright') - 0.15);
  fx.in(tl, lbD, cue('speed:dark') - 0.15);
  const tRace = cue('speed:at') - 0.1;
  tl.set([barB, barD], { autoAlpha: 1 }, tRace);
  fx.draw(tl, barB, tRace, 0.7);
  fx.draw(tl, barD, tRace, 0.7);
  ctx.sfx('swish', tRace, { gain: 0.5 });
  ctx.sfx('ding', cue('speed:different') - 0.05, { gain: 0.55 });
  lobe.lookTo(tl, cue('speed:dark') - 0.1, -0.7, -0.3, 0.25);
  lobe.lookTo(tl, tRace + 0.2, 0.8, -0.3, 0.5);

  // ---------------------------------------------------------- phase 9: the steps arrive apart: motion
  const tD = cue('delay');
  for (const n of [lbB, lbD]) fx.out(tl, n, tD - 0.2);
  fx.fadeOut(tl, [barB, barD], tD - 0.2, 0.2);
  const sweep = arrow(over, 120, 420, 960, 420, { color: C.sun, width: 14, bend: 0 });
  gsap.set(sweep, { autoAlpha: 0 });
  const tSw = cue('delay:apart') - 0.1;
  tl.set(sweep, { autoAlpha: 1 }, tSw);
  fx.draw(tl, sweep.path, tSw, 0.6);
  gsap.set(sweep.head, { autoAlpha: 0 });
  tl.set(sweep.head, { autoAlpha: 1 }, tSw + 0.55);
  ctx.sfx('whoosh', tSw, { gain: 0.5 });
  const lbM = label(L, 'MOTION?', { x: 540, y: 790, size: 96, color: C.sun, cls: 't-display' });
  gsap.set(lbM, { autoAlpha: 0 });
  fx.in(tl, lbM, cue('delay:motion') - 0.1);
  ctx.sfx('thud', cue('delay:motion') - 0.05, { gain: 0.7 });
  lobe.lookTo(tl, tSw, -0.8, -0.8, 0.2);
  lobe.lookTo(tl, tSw + 0.5, 0.8, -0.8, 0.3);
  lobe.surprise(tl, cue('delay:motion'), 0.4);

  // ---------------------------------------------------------- phase 10: side vision falls for it most, blinks restart it
  const tE = cue('edge');
  for (const n of [strip, lbM]) fx.out(tl, n, tE - 0.22);
  fx.fadeOut(tl, sweep, tE - 0.22, 0.2);
  ctx.sfx('swish', tE - 0.2, { gain: 0.55 });
  tl.to(lobe, { x: 290, y: 760, scale: 1.1, duration: 0.5, ease: ctx.EASE.move }, tE - 0.2);
  lobe.lookTo(tl, tE, 0, 0, 0.2);
  const mw = miniWheel(L, 780, 640, 0.62);
  fx.in(tl, mw, tE + 0.05, { from: 0.8 });
  const lbSide = label(L, 'SIDE VISION', { x: 780, y: 420, size: 46, color: C.cyan, cls: 't-display' });
  fx.in(tl, lbSide, cue('edge:vision') - 0.1);
  const AR = 152, mx = 780, my = 640;
  const turnA = svg('path', { d: `M${mx + AR * Math.cos(-2.4)} ${my + AR * Math.sin(-2.4)} A${AR} ${AR} 0 0 1 ${mx + AR * Math.cos(-0.7)} ${my + AR * Math.sin(-0.7)}`, fill: 'none', stroke: C.coral, 'stroke-width': 10, 'stroke-linecap': 'round' });
  const turnB = svg('path', { d: `M${mx + AR * Math.cos(0.74)} ${my + AR * Math.sin(0.74)} A${AR} ${AR} 0 0 1 ${mx + AR * Math.cos(2.44)} ${my + AR * Math.sin(2.44)}`, fill: 'none', stroke: C.coral, 'stroke-width': 10, 'stroke-linecap': 'round' });
  over.appendChild(turnA); over.appendChild(turnB);
  gsap.set([turnA, turnB], { autoAlpha: 0 });
  const tMost = cue('edge:most') - 0.15;
  tl.set([turnA, turnB], { autoAlpha: 1 }, tMost);
  fx.draw(tl, turnA, tMost, 0.4);
  fx.draw(tl, turnB, tMost, 0.4);
  ctx.sfx('rise', tMost - 0.1, { gain: 0.45 });
  const tBk = cue('edge:blinks') - 0.05;
  lobe.blink(tl, tBk);
  tl.to([turnA, turnB], { autoAlpha: 0, duration: 0.08 }, tBk);
  tl.set([turnA, turnB], { autoAlpha: 1 }, cue('edge:restart') - 0.1);
  tl.fromTo([turnA, turnB], { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.4, ease: 'power2.inOut', immediateRender: false }, cue('edge:restart') - 0.1);
  ctx.sfx('ding', cue('edge:restart') - 0.1, { gain: 0.55 });
  lobe.lookTo(tl, cue('edge:restart'), 0.25, 0, 0.3);

  // ---------------------------------------------------------- phase 11: the line
  const tLi = cue('line');
  for (const n of [mw, lbSide]) fx.out(tl, n, tLi - 0.22);
  fx.fadeOut(tl, [turnA, turnB], tLi - 0.22, 0.2);
  tl.to(lobe, { x: 540, y: 520, scale: 1.25, duration: 0.55, ease: ctx.EASE.move }, tLi - 0.2);
  lobe.lookTo(tl, tLi, 0, 0.7, 0.3);
  ctx.sfx('swish', tLi - 0.2, { gain: 0.6 });
  const hL1 = headline(L, "THE SPIN ISN'T\nON YOUR SCREEN.", { y: 800, size: 100, color: C.mute });
  const hL2 = headline(L, "IT'S IN YOUR\nBRAIN'S *TIMING.*", { y: 1060, size: 100 });
  fx.words(tl, hL1, tLi, { stagger: 0.08 });
  fx.words(tl, hL2, cue("line:It's") - 0.08, { stagger: 0.08 });
  ctx.sfx('thud', cue('line:timing') - 0.05, { gain: 0.9 });
  lobe.blink(tl, cue('line:timing') + 0.3);

  // ---------------------------------------------------------- loop back to frame 0
  const tLoop = cue('loop');
  for (const n of [hL1, hL2, lobe]) fx.out(tl, n, tLoop - 0.1);
  tl.set(stim, { x: CX, y: CY, scale: 0.6 }, tLoop - 0.05);
  tl.to(stim, { autoAlpha: 1, scale: 1, duration: 0.5, ease: 'power3.out' }, tLoop);
  tl.to(h0, { autoAlpha: 1, scale: 1, y: 268, duration: 0.3 }, tLoop + 0.2);
  ctx.sfx('whoosh', tLoop - 0.05, { gain: 0.6 });
}
