// Change blindness, flicker task (Rensink, O'Regan & Clark 1997; Simons & Levin 1997). Format "try-it".
// Storyboard (stage x 70–1010, y 290–1200; captions ~1310):
//  1 hook/promise/stare/found  frame 0: "FIND WHAT CHANGES" over a flat night street (aperture 900x820 at y 760).
//                              The picture alternates with a gray blank: A 0.8 s, blank 0.2 s, B 0.8 s, blank 0.2 s...
//                              (one blank per second). B has no rooftop water tower. Progress bar under the picture.
//  2 reveal/there              blank removed: A and B alternate directly, the tower blinks on/off; "THE WATER TOWER" + rings.
//  3 name                      picture shrinks up; kicker + "CHANGE BLINDNESS".
//  4 study                     picture flickers again (small); a stopwatch fills: "MANY SECONDS"; Lobe enters bottom-left.
//  5 motion                    no blank: every change sends out a yellow burst ("MOTION SIGNAL"); arrow to Lobe, Lobe looks.
//  6 blank                     blank back: no burst ("NO SIGNAL"); a yellow spotlight hops over the picture, spot by spot.
//  7 eyes                      everything outside the spotlight goes dark: "ONLY THIS PART".
//  8 edit                      Lobe + "YOU DON'T KEEP A PICTURE." / "YOU KEEP CHECKING." (captions off).
//  9 loop                      back to frame 0 (picture A, full size, headline).
import { background, headline, label, kicker, fx, canvas, arrow, ring, Lobe, place, C, svg, clamp, lerp, ease } from '/engine/js/kit.js';

export const tail = 0.3;
export const thumbAt = 0;
export const thumb = { line: 'SOMETHING HERE\nKEEPS *CHANGING*' };
export const captionPos = { y: 1310, yQuiet: 1290 };

const CX = 540, CY = 760;               // picture centre
const AW = 900, AH = 820;               // picture size
const SMALL = 0.55, SY = 560;           // the picture's size and place in the explanation half
const BLANK = '#4C505E';                // the gray blank (mid-dark, never red)
const PIC = 0.8, GAP = 0.2;             // flicker timing: one blank per second
const SWAP = 0.6;                       // direct alternation (no blank)
const TOWER = [-335, -262];             // the change, in picture coordinates

// ------------------------------------------------------------ the picture
function picture(parent, r) {
  const s = svg('svg', { width: AW, height: AH, viewBox: `${-AW / 2} ${-AH / 2} ${AW} ${AH}` });
  s.style.overflow = 'visible';
  s.appendChild(svg('defs', {}, [
    svg('clipPath', { id: 'picclip' }, [svg('rect', { x: -AW / 2, y: -AH / 2, width: AW, height: AH, rx: 44 })]),
    svg('linearGradient', { id: 'sky', x1: 0, y1: 0, x2: 0, y2: 1 }, [
      svg('stop', { offset: '0%', 'stop-color': '#10163A' }), svg('stop', { offset: '100%', 'stop-color': '#26306A' })]),
    svg('radialGradient', { id: 'lampglow' }, [
      svg('stop', { offset: '0%', 'stop-color': '#FFE59A', 'stop-opacity': 0.55 }), svg('stop', { offset: '100%', 'stop-color': '#FFE59A', 'stop-opacity': 0 })]),
  ]));
  s.appendChild(svg('rect', { x: -AW / 2 - 14, y: -AH / 2 - 14, width: AW + 28, height: AH + 28, rx: 56, fill: 'rgba(84,104,255,.18)' }));
  const g = svg('g', { 'clip-path': 'url(#picclip)' });
  const add = (tag, a) => { const n = svg(tag, a); g.appendChild(n); return n; };
  add('rect', { x: -AW / 2, y: -AH / 2, width: AW, height: AH, fill: 'url(#sky)' });
  for (let i = 0; i < 18; i++) add('circle', { cx: (-430 + r() * 860).toFixed(1), cy: (-400 + r() * 180).toFixed(1), r: (2 + r() * 2.5).toFixed(1), fill: C.paper, opacity: (0.35 + r() * 0.4).toFixed(2) });
  add('circle', { cx: 250, cy: -318, r: 44, fill: '#F4F1EA', opacity: 0.92 });
  add('circle', { cx: 268, cy: -330, r: 40, fill: '#1A2150' });
  // far skyline
  for (const [x, w, top] of [[-330, 200, -230], [-110, 130, -160], [60, 150, -205], [330, 140, -300]]) add('rect', { x, y: top, width: w, height: 600, fill: '#1A2352' });
  // the change: a water tower on the left roof
  const tower = svg('g', { fill: '#4A5AAE' }, [
    svg('rect', { x: -382, y: -214, width: 9, height: 66 }), svg('rect', { x: -298, y: -214, width: 9, height: 66 }),
    svg('rect', { x: -340, y: -214, width: 9, height: 66 }),
    svg('path', { d: 'M-385 -218 L-286 -218 L-290 -246 L-381 -246 Z', fill: '#3E4D9C' }),
    svg('rect', { x: -392, y: -330, width: 114, height: 92, rx: 10 }),
    svg('path', { d: 'M-400 -328 L-335 -378 L-270 -328 Z', fill: '#5B6BC2' }),
    svg('rect', { x: -392, y: -300, width: 114, height: 7, fill: '#3E4D9C' }),
    svg('rect', { x: -392, y: -266, width: 114, height: 7, fill: '#3E4D9C' }),
  ]);
  g.appendChild(tower);
  // windows helper (lit pattern from the seeded generator)
  const windows = (x0, y0, cols, rows, w, h, gx, gy, p = 0.45) => {
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      const lit = r() < p;
      add('rect', { x: x0 + i * gx, y: y0 + j * gy, width: w, height: h, rx: 4, fill: lit ? '#F2C66D' : '#161C44', opacity: lit ? 0.88 : 1 });
    }
  };
  // left building
  add('rect', { x: -460, y: -150, width: 300, height: 520, fill: '#2E3A7A' });
  add('rect', { x: -460, y: -162, width: 300, height: 16, fill: '#3A4790' });
  windows(-430, -110, 4, 4, 44, 58, 66, 88);
  // middle building with a shop
  add('rect', { x: -150, y: -40, width: 300, height: 420, fill: '#3A4790' });
  add('rect', { x: -150, y: -52, width: 300, height: 16, fill: '#4553A4' });
  windows(-118, -2, 4, 2, 44, 52, 70, 80, 0.5);
  for (let i = 0; i < 6; i++) add('path', { d: `M${-140 + i * 48} 160 h48 l-6 40 h-36 Z`, fill: i % 2 ? '#F4F1EA' : '#3DDCFF', opacity: 0.9 });
  add('rect', { x: -120, y: 205, width: 130, height: 60, rx: 6, fill: '#F2C66D', opacity: 0.75 });
  add('rect', { x: 40, y: 200, width: 70, height: 100, rx: 6, fill: '#161C44' });
  // right building
  add('rect', { x: 165, y: -240, width: 300, height: 620, fill: '#27306A' });
  add('rect', { x: 165, y: -252, width: 300, height: 16, fill: '#323D82' });
  windows(195, -205, 4, 5, 40, 54, 64, 84, 0.4);
  // street
  add('rect', { x: -AW / 2, y: 290, width: AW, height: 46, fill: '#1E2652' });
  add('rect', { x: -AW / 2, y: 336, width: AW, height: 80, fill: '#12183A' });
  for (let i = 0; i < 6; i++) add('rect', { x: -430 + i * 160, y: 372, width: 80, height: 8, rx: 4, fill: C.paper, opacity: 0.35 });
  // tree
  add('rect', { x: -200, y: 170, width: 16, height: 124, fill: '#16304A' });
  add('circle', { cx: -192, cy: 150, r: 62, fill: '#2B7F86' });
  add('circle', { cx: -228, cy: 178, r: 40, fill: '#25707A' });
  add('circle', { cx: -156, cy: 180, r: 42, fill: '#25707A' });
  // street lamp
  add('circle', { cx: 262, cy: 40, r: 90, fill: 'url(#lampglow)' });
  add('rect', { x: 256, y: 40, width: 12, height: 256, fill: '#0F1430' });
  add('path', { d: 'M236 30 h52 l-10 22 h-32 Z', fill: '#0F1430' });
  add('circle', { cx: 262, cy: 46, r: 12, fill: '#FFE59A' });
  // parked car
  add('path', { d: 'M-430 330 v-38 q0 -14 14 -16 l40 -6 l34 -34 q8 -8 20 -8 h112 q12 0 20 10 l30 32 l44 6 q14 2 14 16 v38 Z', fill: '#5468FF' });
  add('path', { d: 'M-334 270 l26 -26 h48 v26 Z M-250 270 v-26 h50 l24 26 Z', fill: '#BFD0FF', opacity: 0.85 });
  add('circle', { cx: -370, cy: 332, r: 22, fill: '#0B0F26' }); add('circle', { cx: -200, cy: 332, r: 22, fill: '#0B0F26' });
  // the gray blank, the motion burst, the attention spotlight
  const blank = add('rect', { x: -AW / 2, y: -AH / 2, width: AW, height: AH, fill: BLANK, opacity: 0 });
  const burst = [0, 1].map(() => add('circle', { cx: TOWER[0], cy: TOWER[1], r: 30, fill: 'none', stroke: C.sun, 'stroke-width': 12, opacity: 0 }));
  const dim = add('path', { d: '', fill: '#05081A', 'fill-rule': 'evenodd', opacity: 0 });
  const spot = add('circle', { cx: 0, cy: 0, r: 120, fill: 'none', stroke: C.sun, 'stroke-width': 12, opacity: 0 });
  s.appendChild(g);
  s.appendChild(svg('rect', { x: -AW / 2, y: -AH / 2, width: AW, height: AH, rx: 44, fill: 'none', stroke: C.line, 'stroke-width': 5 }));
  parent.appendChild(s); place(s, CX, CY);
  Object.assign(s, { tower, blank, burst, dim, spot });
  return s;
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  const END = ctx.dur + tail;
  background(ctx, { glowA: C.violet, glowB: C.cyan });
  const L = ctx.layer('main', 10);
  const over = canvas(ctx.layer('overlay', 20));

  // ---------------------------------------------------------- picture state over time
  const tNB = cue('reveal:flash.end') + 0.25;      // blank removed: direct alternation
  const tNBend = cue('name') - 0.25;               // tower stays on
  const tS0 = cue('study') + 0.3, tS1 = cue('motion') - 0.15;   // flicker again (small)
  const tM0 = cue('motion:change') - 0.05, tM1 = cue('blank') - 0.1;  // direct alternation + bursts
  const tB0 = cue('blank') - 0.05, tB1 = cue('eyes') - 0.15;        // flicker again, no burst
  const flick = (t, t0) => { const u = t - t0, k = Math.floor(u / (PIC + GAP)); return { blank: u - k * (PIC + GAP) >= PIC, tower: k % 2 === 0 }; };
  const direct = (t, t0) => { const k = Math.floor((t - t0) / SWAP); return { blank: false, tower: k % 2 === 1, since: t - t0 - k * SWAP }; };
  const state = (t) => {
    if (t < tNB) return flick(t, 0);
    if (t < tNBend) return direct(t, tNB);
    if (t >= tS0 && t < tS1) return flick(t, tS0);
    if (t >= tM0 && t < tM1) return { ...direct(t, tM0), burst: true };
    if (t >= tB0 && t < tB1) return flick(t, tB0);
    return { blank: false, tower: true };
  };

  // ---------------------------------------------------------- phase 1: the test (frame 0)
  const pic = picture(L, ctx.rng(7));
  const h1 = headline(L, 'FIND WHAT *CHANGES*', { y: 250, size: 98 });

  const BX0 = CX - AW / 2 + 40, BX1 = CX + AW / 2 - 40, BY = CY + AH / 2 + 34;
  const track = svg('line', { x1: BX0, y1: BY, x2: BX1, y2: BY, stroke: 'rgba(244,241,234,.14)', 'stroke-width': 8, 'stroke-linecap': 'round', opacity: 0 });
  const bar = svg('line', { x1: BX0, y1: BY, x2: BX0, y2: BY, stroke: C.paper, 'stroke-width': 8, 'stroke-linecap': 'round', opacity: 0 });
  over.appendChild(track); over.appendChild(bar);
  const tBar0 = cue('hook:Find') - 0.1, tBar1 = cue('reveal');

  // spotlight path (picture coordinates): hops around, ends on the tower
  const hops = [[-60, 120], [250, -120], [330, 210], [-250, 40], [40, -180], [-160, 260], TOWER];
  const tSp0 = cue('blank:search') - 0.1, tSpHop = (cue('eyes:attention') - tSp0) / (hops.length - 1);
  const spotAt = (t) => {
    const u = clamp((t - tSp0) / tSpHop, 0, hops.length - 1), i = Math.min(Math.floor(u), hops.length - 2), f = ease.inOut(clamp((u - i) * 1.6));
    return [lerp(hops[i][0], hops[i + 1][0], f), lerp(hops[i][1], hops[i + 1][1], f)];
  };
  const tDim0 = cue('eyes') - 0.05, tDim1 = cue('edit') - 0.25;

  ctx.onFrame((t) => {
    const st = state(t);
    pic.blank.setAttribute('opacity', st.blank ? 1 : 0);
    pic.tower.setAttribute('opacity', st.tower ? 1 : 0);
    pic.burst.forEach((b, i) => {
      if (!st.burst) { b.setAttribute('opacity', 0); return; }
      const k = clamp((st.since - i * 0.12) / 0.5);
      b.setAttribute('r', (40 + 150 * ease.outCubic(k)).toFixed(1));
      b.setAttribute('opacity', (k > 0 && k < 1 ? 0.95 * (1 - k) : 0).toFixed(3));
    });
    const p = clamp((t - tBar0) / (tBar1 - tBar0));
    const o = (clamp((t - tBar0) * 4) * clamp((tBar1 + 0.4 - t) * 3)).toFixed(3);
    bar.setAttribute('x2', (BX0 + (BX1 - BX0) * p).toFixed(1));
    bar.setAttribute('opacity', (0.55 * o).toFixed(3)); track.setAttribute('opacity', o);
    // spotlight + dimming
    const [sx, sy] = spotAt(t), R = 120;
    const so = clamp((t - tSp0 + 0.15) * 5) * clamp((tDim1 - t) * 5);
    pic.spot.setAttribute('cx', sx.toFixed(1)); pic.spot.setAttribute('cy', sy.toFixed(1));
    pic.spot.setAttribute('opacity', so.toFixed(3));
    const dO = 0.86 * clamp((t - tDim0) * 3) * clamp((tDim1 - t) * 5);
    pic.dim.setAttribute('opacity', dO.toFixed(3));
    if (dO > 0) pic.dim.setAttribute('d', `M${-AW / 2} ${-AH / 2}H${AW / 2}V${AH / 2}H${-AW / 2}Z M${(sx - R).toFixed(1)} ${sy.toFixed(1)} a${R} ${R} 0 1 0 ${2 * R} 0 a${R} ${R} 0 1 0 ${-2 * R} 0Z`);
  });
  ctx.sfx('rise', cue('found') - 3.0, { gain: 0.7 });

  // ---------------------------------------------------------- phase 2: without the blank
  fx.out(tl, h1, cue('reveal') - 0.12);
  ctx.sfx('swish', cue('reveal') - 0.1, { gain: 0.5 });
  ctx.sfx('pop', tNB, { gain: 0.6 });
  const hT = headline(L, 'THE WATER *TOWER*', { y: 250, size: 98 });
  gsap.set(hT, { autoAlpha: 0 });
  fx.words(tl, hT, cue('there') - 0.05);
  const towerStage = [CX + TOWER[0], CY + TOWER[1]];
  const tRings = [0, 1, 2].map(() => svg('circle', { cx: towerStage[0], cy: towerStage[1], r: 20, fill: 'none', stroke: C.sun, 'stroke-width': 8, opacity: 0 }));
  tRings.forEach((c) => over.appendChild(c));
  fx.rings(tl, tRings, cue('there') - 0.05, { r1: 90, r2: 170, stagger: 0.12 });
  fx.rings(tl, tRings, cue('there:jumps') - 0.05, { r1: 90, r2: 170, stagger: 0.12 });
  ctx.sfx('ding', cue('there') - 0.05, { gain: 0.8 });
  ctx.sfx('thud', cue('there:jumps') - 0.05, { gain: 0.7 });

  // ---------------------------------------------------------- phase 3: the name
  const tName = cue('name');
  fx.out(tl, hT, tName - 0.2);
  tl.to(pic, { scale: SMALL, y: SY, duration: 0.65, ease: ctx.EASE.move }, tName - 0.15);
  ctx.sfx('whoosh', tName - 0.15, { gain: 0.7 });
  const k1 = kicker(L, 'IT HAS A NAME', { y: 846 });
  const h3 = headline(L, 'CHANGE\n*BLINDNESS*', { y: 982, size: 128 });
  fx.in(tl, k1, cue('name:called') - 0.1);
  fx.words(tl, h3, cue('name:change') - 0.1, { stagger: 0.16 });
  ctx.sfx('thud', cue('name:blindness') - 0.05, { gain: 0.6 });

  // ---------------------------------------------------------- phase 4: many seconds
  const tS = cue('study');
  for (const n of [k1, h3]) fx.out(tl, n, tS - 0.22);
  ctx.sfx('swish', tS - 0.2, { gain: 0.6 });
  const k2 = kicker(L, 'IN ONE STUDY', { y: 846 });
  const WX = 500, WY = 1000;
  const watch = svg('svg', { width: 260, height: 300, viewBox: '-130 -150 260 300' });
  watch.style.overflow = 'visible';
  watch.appendChild(svg('rect', { x: -16, y: -134, width: 32, height: 26, rx: 6, fill: C.paper, opacity: 0.8 }));
  const dial = ring(watch, 0, 0, 96, { color: C.sun, width: 16 });
  const hand = svg('line', { x1: 0, y1: 0, x2: 0, y2: -70, stroke: C.paper, 'stroke-width': 8, 'stroke-linecap': 'round' });
  watch.appendChild(hand); watch.appendChild(svg('circle', { cx: 0, cy: 0, r: 10, fill: C.paper }));
  L.appendChild(watch); place(watch, WX, WY);
  gsap.set(watch, { autoAlpha: 0 });
  const secs = label(L, 'MANY', { x: 790, y: 1000, size: 52, color: C.paper, cls: 't-display' });
  secs.innerHTML = 'MANY<br><span style="color:' + C.sun + '">SECONDS</span>';
  const tW0 = cue('study:needed') - 0.1, tW1 = cue('motion') - 0.2;
  ctx.onFrame((t) => {
    const p = clamp((t - tW0) / (tW1 - tW0));
    dial.set(p);
    const a = p * 2 * Math.PI * 3;
    hand.setAttribute('x2', (70 * Math.sin(a)).toFixed(1)); hand.setAttribute('y2', (-70 * Math.cos(a)).toFixed(1));
  });
  const lobe = Lobe(L, { x: 200, y: 1040, size: 210 });
  lobe.idle(ctx);
  fx.in(tl, k2, tS + 0.02);
  fx.in(tl, lobe, cue('study:people') - 0.1, { from: 0.4 });
  ctx.sfx('pop', cue('study:people') - 0.1, { gain: 0.6 });
  lobe.look(0.6, -0.9);
  fx.in(tl, watch, tW0 - 0.1, { from: 0.8 });
  fx.in(tl, secs, cue('study:seconds') - 0.1);
  ctx.sfx('tick', cue('study:seconds') - 0.1, { gain: 0.7 });
  lobe.squint(tl, cue('study:seconds'), 0.8);

  // ---------------------------------------------------------- phase 5: the motion signal
  const tM = cue('motion');
  for (const n of [k2, watch, secs]) fx.out(tl, n, tM - 0.22);
  ctx.sfx('swish', tM - 0.2, { gain: 0.5 });
  tl.to(lobe, { x: 760, y: 1010, duration: 0.55, ease: ctx.EASE.move }, tM - 0.2);
  const k3 = kicker(L, 'WITHOUT THE FLASH', { y: 846, color: C.cyan });
  const sig = label(L, 'MOTION SIGNAL', { x: 300, y: 940, size: 50, color: C.sun, cls: 't-display' });
  const sigArrow = arrow(over, 450, 990, 640, 1010, { color: C.sun, width: 9, bend: -0.25 });
  fx.in(tl, k3, tM + 0.02);
  fx.in(tl, sig, cue('motion:motion') - 0.1);
  ctx.sfx('pop', cue('motion:motion') - 0.1, { gain: 0.6 });
  lobe.lookTo(tl, tM + 0.2, -0.9, -0.9, 0.3);
  fx.fadeIn(tl, sigArrow, cue('motion:pulls') - 0.1, 0.25);
  lobe.lookTo(tl, cue('motion:pulls') - 0.05, -1, -0.6, 0.15);
  lobe.surprise(tl, cue('motion:attention'), 0.5);
  ctx.sfx('ding', cue('motion:attention') - 0.05, { gain: 0.6 });

  // ---------------------------------------------------------- phase 6: the blank hides it
  const tB = cue('blank');
  for (const n of [k3, sig]) fx.out(tl, n, tB - 0.22);
  fx.fadeOut(tl, sigArrow, tB - 0.22, 0.2);
  const k4 = kicker(L, 'WITH THE FLASH', { y: 846, color: C.coral });
  const nosig = label(L, 'NO SIGNAL', { x: 300, y: 940, size: 50, color: C.coral, cls: 't-display' });
  const spotL = label(L, 'SPOT BY SPOT', { x: 330, y: 1060, size: 46, color: C.sun, cls: 't-display' });
  fx.in(tl, k4, tB + 0.02);
  fx.in(tl, nosig, cue('blank:hides') - 0.1);
  ctx.sfx('drop', cue('blank:hides') - 0.05, { gain: 0.6 });
  lobe.squint(tl, cue('blank:hides'), 0.5);
  fx.in(tl, spotL, cue('blank:spot') - 0.1);
  ctx.sfx('tick', tSp0, { gain: 0.5 });
  // Lobe follows the spotlight
  for (let i = 1; i < hops.length; i++) {
    const [hx, hy] = hops[i];
    lobe.lookTo(tl, tSp0 + i * tSpHop - 0.1, clamp(hx / 450 - 0.6, -1, 1), -0.9 + hy / 900, 0.2);
  }

  // ---------------------------------------------------------- phase 7: only the attended part
  const tE = cue('eyes');
  for (const n of [k4, nosig, spotL]) fx.out(tl, n, tE - 0.22);
  const k5 = kicker(L, 'WHAT YOU HOLD', { y: 846, color: C.sun });
  const only = headline(L, 'ONLY *THIS*\nPART', { x: 380, y: 1010, size: 92, width: 560 });
  gsap.set(only, { autoAlpha: 0 });
  fx.in(tl, k5, tE + 0.02);
  fx.words(tl, only, cue('eyes:Only') - 0.08);
  ctx.sfx('wipe', tE - 0.05, { gain: 0.6 });
  ctx.sfx('thud', cue('eyes:attention') - 0.05, { gain: 0.6 });
  lobe.blink(tl, cue('eyes:whole'));

  // ---------------------------------------------------------- phase 8: the line
  const tEdit = cue('edit');
  for (const n of [k5, only, pic]) fx.out(tl, n, tEdit - 0.22);
  tl.to(lobe, { x: 540, y: 520, scale: 1.2, duration: 0.55, ease: ctx.EASE.move }, tEdit - 0.2);
  lobe.lookTo(tl, tEdit, 0, 0.7, 0.3);
  ctx.sfx('swish', tEdit - 0.2, { gain: 0.6 });
  const h4 = headline(L, "YOU DON'T KEEP\nA PICTURE.", { y: 800, size: 100, color: C.mute });
  const h5 = headline(L, 'YOU KEEP\n*CHECKING.*', { y: 1060, size: 124 });
  fx.words(tl, h4, tEdit, { stagger: 0.08 });
  fx.words(tl, h5, cue('edit:You#2') - 0.08, { stagger: 0.1 });
  ctx.sfx('thud', cue('edit:checking') - 0.05, { gain: 0.9 });
  lobe.blink(tl, cue('edit:checking') + 0.3);

  // ---------------------------------------------------------- loop back to frame 0
  const tLoop = cue('loop');
  for (const n of [h4, h5, lobe]) fx.out(tl, n, tLoop - 0.1);
  tl.set(pic, { x: CX, y: CY, scale: 0.6 }, tLoop - 0.05);
  tl.to(pic, { autoAlpha: 1, scale: 1, duration: 0.5, ease: 'power3.out' }, tLoop);
  tl.to(h1, { autoAlpha: 1, scale: 1, y: 250, duration: 0.3 }, tLoop + 0.2);
  ctx.sfx('whoosh', tLoop - 0.05, { gain: 0.6 });
}
