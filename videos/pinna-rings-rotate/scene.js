// The rotating rings illusion. Format "try-it".
// Storyboard (stage x 70–1010, y 290–1200; captions ~1310):
//  1 hook/promise/stare  frame 0: "STARE AT THE DOT", grey aperture with two rings of light/dark squares and a yellow
//                        centre dot; a progress ring around the aperture while the viewer moves the phone.
//  2 turn                "DO THEY TURN?"; two curved arrows (outer one way, inner the other) flash briefly.
//  3 watch/grow          "OR JUST WATCH": the rings grow and shrink smoothly on screen (no flicker).
//  4 never               "NOTHING IS TURNING" (captions off).
//  5 proof/still/gone    the squares turn to point straight out; same growth; "NO SPIN" (captions off).
//  6 name                stimulus shrinks up; kicker + "ROTATING RINGS ILLUSION" (captions off).
//  7 why/slide           one sensor's tiny window: a tilted edge moving out (cyan arrow) seen sliding sideways (coral).
//  8 sum                 the rings again with small arrows on every square: all one way per ring -> one spin. Lobe.
//  9 edit                Lobe + "YOU DON'T SEE MOTION." / "YOU SEE YOUR BRAIN'S BEST GUESS." (captions off).
// 10 loop                back to frame 0.
import { background, headline, label, kicker, fx, canvas, arrow, ring, Lobe, place, C, svg, clamp } from '/engine/js/kit.js';

export const tail = 0.3;
export const thumbAt = 0;
export const thumb = { line: 'TWO RINGS\nWILL *SPIN*' };
export const captionPos = { y: 1310, yQuiet: 1290 };

const CX = 540, CY = 800, AR = 400;           // aperture centre and radius
const GREY = '#7F7F7F', WHITE = '#FFFFFF', BLACK = '#000000';
const SQ = 44, SW = 7;                         // square side, edge width
const RINGS = [{ r: 318, n: 34, flip: 1 }, { r: 205, n: 22, flip: -1 }];

// One square in local ring coordinates: +x = outward, +y = clockwise.
// Test squares: white on the outer side and on one tangential side (which one flips between rings), black on the other two.
// Control squares: turned 45 deg so the white corner points straight out (mirror-symmetric about the radius: no spin).
function square(flip, control) {
  const h = SQ / 2;
  const side = (x1, y1, x2, y2, col) => svg('line', { x1, y1, x2, y2, stroke: col, 'stroke-width': SW, 'stroke-linecap': 'square' });
  const ty = control ? -1 : flip;                         // which tangential side is white
  const g = svg('g', control ? { transform: 'rotate(45) scale(0.76)' } : {}, [
    side(-h, -h, -h, h, BLACK),                           // inner side
    side(-h, -ty * h, h, -ty * h, BLACK),                 // dark tangential side
    side(h, -h, h, h, WHITE),                             // outer side
    side(-h, ty * h, h, ty * h, WHITE),                   // light tangential side
  ]);
  return g;
}

function ringSet(control) {
  const g = svg('g', {});
  for (const { r, n, flip } of RINGS) for (let i = 0; i < n; i++) {
    const a = (360 * i) / n + (flip > 0 ? 0 : 180 / n);
    const e = svg('g', { transform: `rotate(${a.toFixed(3)}) translate(${r} 0)` }, [square(flip, control)]);
    g.appendChild(e);
  }
  return g;
}

// short curved arrow along a circle of radius r from angle a0 to a1 (degrees, screen clockwise positive)
function arcArrow(r, a0, a1, color, width = 10) {
  const p = (a) => [r * Math.cos(a * Math.PI / 180), r * Math.sin(a * Math.PI / 180)];
  const [x0, y0] = p(a0), [x1, y1] = p(a1);
  const sweep = a1 > a0 ? 1 : 0;
  const path = svg('path', { d: `M${x0.toFixed(1)} ${y0.toFixed(1)} A${r} ${r} 0 0 ${sweep} ${x1.toFixed(1)} ${y1.toFixed(1)}`, fill: 'none', stroke: color, 'stroke-width': width, 'stroke-linecap': 'round' });
  const dir = (a1 > a0 ? 1 : -1), ta = a1 * Math.PI / 180;
  const tx = -Math.sin(ta) * dir, tyy = Math.cos(ta) * dir;      // tangent at the end
  const nx = Math.cos(ta), ny = Math.sin(ta), L = width * 2.4;
  const head = svg('path', { d: `M${(x1 - tx * L + nx * L * 0.6).toFixed(1)} ${(y1 - tyy * L + ny * L * 0.6).toFixed(1)} L${x1.toFixed(1)} ${y1.toFixed(1)} L${(x1 - tx * L - nx * L * 0.6).toFixed(1)} ${(y1 - tyy * L - ny * L * 0.6).toFixed(1)}`, fill: 'none', stroke: color, 'stroke-width': width, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  return svg('g', {}, [path, head]);
}

function stimulus(parent) {
  const D = 2 * AR + 80;
  const s = svg('svg', { width: D, height: D, viewBox: `${-D / 2} ${-D / 2} ${D} ${D}` });
  s.style.overflow = 'visible';
  s.appendChild(svg('circle', { cx: 0, cy: 0, r: AR + 14, fill: 'rgba(84,104,255,.18)' }));
  s.appendChild(svg('circle', { cx: 0, cy: 0, r: AR, fill: GREY }));
  const zoom = svg('g', {});
  const test = ringSet(false), ctrl = ringSet(true);
  zoom.appendChild(test); zoom.appendChild(ctrl);
  s.appendChild(zoom);
  // explanation arrows (sum phase): outer ring clockwise, inner ring counter-clockwise
  const spin = svg('g', {});
  for (let k = 0; k < 6; k++) {
    const a = k * 60 - 75;
    spin.appendChild(arcArrow(372, a, a + 26, C.coral, 9));
    spin.appendChild(arcArrow(150, a + 30 + 26, a + 30, C.cyan, 8));
  }
  s.appendChild(spin);
  // "do they turn?" arrows
  const turn = svg('g', {}, [arcArrow(372, -150, -95, C.sun, 11), arcArrow(150, 60, 10, C.sun, 10)]);
  s.appendChild(turn);
  s.appendChild(svg('circle', { cx: 0, cy: 0, r: 15, fill: C.sun, stroke: C.ink, 'stroke-width': 5 }));
  parent.appendChild(s); place(s, CX, CY);
  Object.assign(s, { zoom, test, ctrl, spin, turn });
  return s;
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  const END = ctx.dur + tail;
  background(ctx, { glowA: C.violet, glowB: C.cyan });
  const L = ctx.layer('main', 10);
  const over = canvas(ctx.layer('overlay', 20));

  // ---------------------------------------------------------- phase 1: the test (frame 0)
  const stim = stimulus(L);
  gsap.set([stim.ctrl, stim.spin, stim.turn], { autoAlpha: 0 });
  const h1 = headline(L, 'STARE AT THE *DOT*', { y: 258, size: 96 });
  const sub = label(L, 'then bring your phone closer', { y: 340, size: 44, color: C.mute });

  // progress ring around the aperture while the viewer moves the phone
  const prog = ring(over, CX, CY, AR + 22, { color: C.paper, width: 7 });
  const tP0 = cue('promise:closer'), tP1 = cue('turn');
  ctx.onFrame((t) => {
    prog.set(clamp((t - tP0) / (tP1 - tP0)));
    prog.style.opacity = (clamp((t - tP0) * 4) * clamp((tP1 + 0.4 - t) * 3) * 0.6).toFixed(3);
  });
  ctx.sfx('rise', cue('turn') - 2.6, { gain: 0.6 });

  // on-screen growth: a smooth size change (about 0.6 cycles per second), test rings then control rings
  const g0 = cue('watch:grow') - 0.1, g1 = cue('never') + 0.2;
  const c0 = cue('proof:out') - 0.1, c1 = cue('gone') + 0.2;
  const wave = (t, a, b) => {
    if (t <= a || t >= b) return 1;
    const p = (t - a) / (b - a), env = Math.sin(Math.PI * p) ** 0.5;
    const cycles = Math.max(1, Math.round((b - a) / 1.7));
    return 1 + 0.17 * env * Math.sin(2 * Math.PI * cycles * p);
  };
  ctx.onFrame((t) => {
    const k = t < c0 - 0.5 ? wave(t, g0, g1) : wave(t, c0, c1);
    stim.zoom.setAttribute('transform', `scale(${k.toFixed(4)})`);
  });

  // ---------------------------------------------------------- phase 2: do they turn?
  const h2 = headline(L, 'DO THEY *TURN?*', { y: 258, size: 96 });
  gsap.set(h2, { autoAlpha: 0 });
  fx.out(tl, h1, cue('turn') - 0.15); fx.out(tl, sub, cue('turn') - 0.15);
  fx.words(tl, h2, cue('turn') - 0.05);
  ctx.sfx('pop', cue('turn') - 0.05, { gain: 0.5 });
  tl.to(stim.turn, { autoAlpha: 1, duration: 0.2 }, cue('turn:opposite') - 0.1);
  tl.to(stim.turn, { autoAlpha: 0, duration: 0.3 }, cue('turn:directions') + 0.6);
  ctx.sfx('swish', cue('turn:opposite') - 0.1, { gain: 0.5 });

  // ---------------------------------------------------------- phase 3: just watch it grow
  const h3 = headline(L, 'OR JUST *WATCH*', { y: 258, size: 96 });
  gsap.set(h3, { autoAlpha: 0 });
  fx.out(tl, h2, cue('watch') - 0.15);
  fx.words(tl, h3, cue('watch') - 0.05);

  // ---------------------------------------------------------- phase 4: nothing is turning
  const h4 = headline(L, 'NOTHING IS *TURNING*', { y: 258, size: 92 });
  gsap.set(h4, { autoAlpha: 0 });
  fx.out(tl, h3, cue('never') - 0.15);
  fx.words(tl, h4, cue('never') - 0.05);
  ctx.sfx('thud', cue('never:turning') - 0.05, { gain: 0.8 });

  // ---------------------------------------------------------- phase 5: point them straight out
  const h5 = headline(L, 'NOW POINT THEM *OUT*', { y: 258, size: 92 });
  gsap.set(h5, { autoAlpha: 0 });
  fx.out(tl, h4, cue('proof') - 0.15);
  fx.words(tl, h5, cue('proof') - 0.05);
  const tSwap = cue('proof:square') - 0.1;
  tl.to(stim.test, { autoAlpha: 0, duration: 0.35 }, tSwap);
  tl.to(stim.ctrl, { autoAlpha: 1, duration: 0.35 }, tSwap);
  ctx.sfx('wipe', tSwap, { gain: 0.6 });
  const h6 = headline(L, 'NO *SPIN*', { y: 258, size: 112 });
  gsap.set(h6, { autoAlpha: 0 });
  fx.out(tl, h5, cue('gone') - 0.15);
  fx.words(tl, h6, cue('gone') - 0.05);
  ctx.sfx('ding', cue('gone:gone') - 0.05, { gain: 0.7 });

  // ---------------------------------------------------------- phase 6: the name
  const tName = cue('name');
  fx.out(tl, h6, tName - 0.2);
  tl.to(stim.ctrl, { autoAlpha: 0, duration: 0.3 }, tName - 0.2);
  tl.to(stim.test, { autoAlpha: 1, duration: 0.3 }, tName - 0.2);
  const SC = 0.58, SY = 570;
  tl.to(stim, { scale: SC, y: SY, duration: 0.65, ease: ctx.EASE.move }, tName - 0.15);
  ctx.sfx('whoosh', tName - 0.15, { gain: 0.7 });
  const k1 = kicker(L, "IT'S CALLED THE", { y: 868 });
  const hName = headline(L, 'ROTATING\n*RINGS* ILLUSION', { y: 1020, size: 118 });
  fx.in(tl, k1, cue('name:called') - 0.1);
  fx.words(tl, hName, cue('name:rotating') - 0.1, { stagger: 0.12 });
  ctx.sfx('thud', cue('name:rings') - 0.05, { gain: 0.7 });

  // ---------------------------------------------------------- phase 7: one sensor's tiny window
  const tWhy = cue('why');
  for (const n of [k1, hName, stim]) fx.out(tl, n, tWhy - 0.22);
  ctx.sfx('swish', tWhy - 0.2, { gain: 0.6 });
  const WX = 560, WY = 740, WR = 290;
  const win = svg('svg', { width: 2 * WR + 60, height: 2 * WR + 60, viewBox: `${-WR - 30} ${-WR - 30} ${2 * WR + 60} ${2 * WR + 60}` });
  win.style.overflow = 'visible';
  win.appendChild(svg('defs', {}, [svg('clipPath', { id: 'winclip' }, [svg('circle', { cx: 0, cy: 0, r: WR })])]));
  win.appendChild(svg('circle', { cx: 0, cy: 0, r: WR + 18, fill: C.ink3, stroke: C.line, 'stroke-width': 5 }));
  const P = 170;                                           // stripe period (across the stripes)
  const stripes = svg('g', { transform: 'rotate(-30)' });
  for (let i = -6; i <= 6; i++) {
    stripes.appendChild(svg('rect', { x: i * P, y: -900, width: P / 2, height: 1800, fill: C.paper }));
    stripes.appendChild(svg('rect', { x: i * P + P / 2, y: -900, width: P / 2, height: 1800, fill: '#2B355F' }));
  }
  const slide = svg('g', {}, [stripes]);
  win.appendChild(svg('g', { 'clip-path': 'url(#winclip)' }, [slide]));
  L.appendChild(win); place(win, WX, WY);
  // the stripes move straight up ("outward"); the vertical period of a stripe at 30 deg from vertical is P / sin(30) = 2P
  ctx.onFrame((t) => {
    const off = ((t - tWhy) * 150) % (2 * P);
    slide.setAttribute('transform', `translate(0 ${(-off).toFixed(2)})`);
  });
  const k2 = kicker(L, 'ONE MOTION SENSOR', { y: 372 });
  const realArrow = arrow(over, 955, 880, 955, 560, { color: C.cyan, width: 12, bend: 0 });
  const realLbl = label(L, 'MOVES\nOUT', { x: 955, y: 960, size: 50, color: C.cyan, cls: 't-display' });
  const seenShadow = arrow(over, WX - 150, WY + 87, WX + 170, WY - 98, { color: C.ink, width: 26, bend: 0 });
  const seenArrow = arrow(over, WX - 150, WY + 87, WX + 170, WY - 98, { color: C.coral, width: 14, bend: 0 });
  const seenLbl = label(L, 'LOOKS LIKE\nIT SLIDES', { x: 700, y: 1130, size: 54, color: C.coral, cls: 't-display' });
  const lobe = Lobe(L, { x: 160, y: 1130, size: 190 });
  lobe.idle(ctx);
  fx.in(tl, k2, tWhy + 0.05);
  fx.in(tl, win, tWhy + 0.1, { from: 0.6 });
  ctx.sfx('pop', tWhy + 0.1, { gain: 0.6 });
  fx.pulse(tl, win, cue('why:tiny') - 0.1, { scale: 1.06 });
  fx.in(tl, lobe, tWhy + 0.15, { from: 0.4 });
  lobe.look(0.8, -0.8);
  lobe.squint(tl, cue('why:window'), 0.5);
  const tOut = cue('slide:outward') - 0.1;
  gsap.set([realArrow, realLbl], { autoAlpha: 0 });
  fx.fadeIn(tl, realArrow, tOut, 0.2); fx.draw(tl, realArrow.path, tOut, 0.35); fx.in(tl, realLbl, tOut);
  ctx.sfx('swish', tOut, { gain: 0.5 });
  const tSide = cue('slide:slide') - 0.1;
  gsap.set([seenArrow, seenShadow, seenLbl], { autoAlpha: 0 });
  fx.fadeIn(tl, seenShadow, tSide, 0.2); fx.draw(tl, seenShadow.path, tSide, 0.35);
  fx.fadeIn(tl, seenArrow, tSide, 0.2); fx.draw(tl, seenArrow.path, tSide, 0.35); fx.in(tl, seenLbl, tSide + 0.05);
  ctx.sfx('ding', tSide + 0.1, { gain: 0.6 });
  lobe.surprise(tl, tSide + 0.2, 0.5);
  lobe.lookTo(tl, tSide + 0.1, 1, -0.3, 0.25);

  // ---------------------------------------------------------- phase 8: add the slides into one spin
  const tSum = cue('sum');
  for (const n of [k2, win, realLbl, seenLbl]) fx.out(tl, n, tSum - 0.22);
  fx.fadeOut(tl, realArrow, tSum - 0.22, 0.2); fx.fadeOut(tl, seenArrow, tSum - 0.22, 0.2); fx.fadeOut(tl, seenShadow, tSum - 0.22, 0.2);
  ctx.sfx('whoosh', tSum - 0.2, { gain: 0.6 });
  const k3 = kicker(L, 'EVERY SQUARE, ONE WAY', { y: 372 });
  const SC2 = 0.78, SY2 = 760;
  tl.set(stim, { x: CX + 60, y: SY2, scale: SC2 * 0.8 }, tSum - 0.05);
  tl.to(stim, { autoAlpha: 1, scale: SC2, duration: 0.4, ease: ctx.EASE.in }, tSum);
  fx.in(tl, k3, tSum + 0.05);
  tl.to(lobe, { x: 170, y: 1100, scale: 0.85, duration: 0.5, ease: ctx.EASE.move }, tSum - 0.2);
  lobe.lookTo(tl, tSum + 0.2, 0.9, -0.6, 0.25);
  const tTilt = cue('sum:tilts') - 0.1;
  tl.to(stim.spin, { autoAlpha: 1, duration: 0.3 }, tTilt);
  ctx.sfx('pop', tTilt, { gain: 0.5 });
  fx.pulse(tl, stim, cue('sum:spin') - 0.1, { scale: SC2 * 1.05 });
  ctx.sfx('thud', cue('sum:spin') - 0.05, { gain: 0.7 });
  lobe.blink(tl, cue('sum:spin') + 0.2);

  // ---------------------------------------------------------- phase 9: the line
  const tEdit = cue('edit');
  fx.out(tl, k3, tEdit - 0.22); fx.out(tl, stim, tEdit - 0.22);
  tl.to(lobe, { x: 540, y: 540, scale: 1.25, duration: 0.55, ease: ctx.EASE.move }, tEdit - 0.2);
  lobe.lookTo(tl, tEdit, 0, 0.7, 0.3);
  ctx.sfx('swish', tEdit - 0.2, { gain: 0.6 });
  const e1 = headline(L, "YOU DON'T SEE MOTION.", { y: 820, size: 86, color: C.mute });
  const e2 = headline(L, "YOU SEE YOUR BRAIN'S\n*BEST* *GUESS*.", { y: 1040, size: 106 });
  fx.words(tl, e1, tEdit, { stagger: 0.08 });
  fx.words(tl, e2, cue('edit:You#2') - 0.08, { stagger: 0.1 });
  ctx.sfx('thud', cue('edit:best') - 0.05, { gain: 0.9 });
  lobe.blink(tl, cue('edit:guess') + 0.3);

  // ---------------------------------------------------------- loop back to frame 0
  const tLoop = cue('loop');
  for (const n of [e1, e2, lobe]) fx.out(tl, n, tLoop - 0.1);
  tl.set(stim.spin, { autoAlpha: 0 }, tLoop - 0.05);
  tl.set(stim, { x: CX, y: CY, scale: 0.6 }, tLoop - 0.05);
  tl.to(stim, { autoAlpha: 1, scale: 1, duration: 0.5, ease: 'power3.out' }, tLoop);
  tl.to(h1, { autoAlpha: 1, scale: 1, y: 258, duration: 0.3 }, tLoop + 0.2);
  tl.to(sub, { autoAlpha: 1, scale: 1, y: 340, duration: 0.3 }, tLoop + 0.25);
  ctx.sfx('whoosh', tLoop - 0.05, { gain: 0.6 });
}
