// Ouchi illusion (floating disc). Format "try-it".
// Storyboard (stage x 70–1010, y 290–1200; captions ~1300):
//  1 hook        frame 0: "YOUR BRAIN WILL LIFT THIS CIRCLE OFF THE SCREEN"; a big square field of horizontal
//                black-and-white bricks with a disc of vertical bricks in the middle. Nothing moves.
//  2 look/hold1  "LOOK AROUND IT. JIGGLE YOUR PHONE." (the headline jiggles); small rings hop round the disc.
//  3 float       "DOES THE CIRCLE SLIDE?" (captions quiet).
//  4 watch/hold2 "OR HOLD STILL"; the whole picture starts to shake in small smooth circles (rigidly).
//  5 never       "THE CIRCLE IS GLUED IN PLACE"; a dashed cyan outline rides on the disc's edge (captions off).
//  6 proof/still "NOW TURN ITS STRIPES"; the disc's bricks turn 90 degrees to match: the disc disappears.
//  7 gone        "NO CIRCLE. NO FLOATING." while it keeps shaking; then the shake stops.
//  8 name        field shrinks up, the disc's bricks turn back; kicker + "OUCHI ILLUSION" (captions off).
//  9 why         field small at the top; two small rings on it open into two big "tiny windows" below:
//                BACKGROUND (horizontal stripes) and CIRCLE (vertical stripes).
// 10 across      both windows' stripes move the same diagonal way; left window: cyan REAL diagonal arrow, then a sun
//                up-down arrow: what the cell can see. Label UP-DOWN.
// 11 two         right window: the same diagonal motion reads as sideways. Label SIDEWAYS.
// 12 split       windows go; field back to mid size and shakes, the disc drawn sliding apart from the background
//                ("WHAT YOUR BRAIN SEES"); Lobe enters bottom-left and watches it.
// 13 line        Lobe + "ONE FLAT PICTURE." / "YOUR BRAIN CUTS THE CIRCLE LOOSE." (captions off).
// 14 loop        back to frame 0.
import { background, headline, label, kicker, fx, canvas, arrow, rings, Lobe, place, C, svg, clamp } from '/engine/js/kit.js';

export const tail = 0.3;
export const thumbAt = 0;
export const thumb = { line: 'WATCH IT\n*FLOAT*' };
export const captionPos = { y: 1300, yQuiet: 1292 };

const CX = 540, CY = 780;          // field centre
const AS = 840;                    // field size (square)
const BW = 60, BH = 15;            // brick size (4:1)
const DR = 200;                    // disc radius
const DARK = '#04060F';
const f = (v) => v.toFixed(2);
const smooth = (x) => { const c = clamp(x); return c * c * (3 - 2 * c); };

// the Ouchi field: background of horizontal bricks, disc of the same bricks turned by `theta`
function field(parent) {
  const s = svg('svg', { width: AS, height: AS, viewBox: `${-AS / 2} ${-AS / 2} ${AS} ${AS}` });
  s.style.overflow = 'visible';
  const H2 = AS / 2;
  const tile = () => [
    svg('rect', { x: 0, y: 0, width: 2 * BW, height: 2 * BH, fill: DARK }),
    svg('rect', { x: 0, y: 0, width: BW, height: BH, fill: C.paper }),
    svg('rect', { x: BW, y: BH, width: BW, height: BH, fill: C.paper }),
  ];
  const pD = svg('pattern', { id: 'ouD', patternUnits: 'userSpaceOnUse', width: 2 * BW, height: 2 * BH, patternTransform: 'rotate(90)' }, tile());
  s.appendChild(svg('defs', {}, [
    svg('pattern', { id: 'ouH', patternUnits: 'userSpaceOnUse', width: 2 * BW, height: 2 * BH }, tile()),
    pD,
    svg('clipPath', { id: 'ouclip' }, [svg('rect', { x: -H2, y: -H2, width: AS, height: AS, rx: 44 })]),
  ]));
  s.appendChild(svg('rect', { x: -H2 - 14, y: -H2 - 14, width: AS + 28, height: AS + 28, rx: 56, fill: 'rgba(84,104,255,.18)' }));
  const shake = svg('g', {});
  const inner = svg('g', { 'clip-path': 'url(#ouclip)' });
  inner.appendChild(svg('rect', { x: -H2, y: -H2, width: AS, height: AS, fill: 'url(#ouH)' }));
  const disc = svg('circle', { cx: 0, cy: 0, r: DR, fill: 'url(#ouD)' });
  inner.appendChild(disc);
  shake.appendChild(inner);
  const outline = svg('circle', { cx: 0, cy: 0, r: DR, fill: 'none', stroke: C.cyan, 'stroke-width': 8, 'stroke-dasharray': '22 14', opacity: 0 });
  shake.appendChild(outline);
  s.appendChild(shake);
  s.appendChild(svg('rect', { x: -H2, y: -H2, width: AS, height: AS, rx: 44, fill: 'none', stroke: C.line, 'stroke-width': 5 }));
  parent.appendChild(s); place(s, CX, CY);
  Object.assign(s, { shake, disc, pD, outline });
  return s;
}

// a "tiny window": a round aperture with moving stripes (horizontal or vertical)
function windowView(over, id, x, y, r, vertical) {
  const S = 30;
  const pat = svg('pattern', { id, patternUnits: 'userSpaceOnUse', width: vertical ? 2 * S : 20, height: vertical ? 20 : 2 * S }, [
    svg('rect', { x: 0, y: 0, width: vertical ? 2 * S : 20, height: vertical ? 20 : 2 * S, fill: DARK }),
    svg('rect', { x: 0, y: 0, width: vertical ? S : 20, height: vertical ? 20 : S, fill: C.paper }),
  ]);
  const clip = svg('clipPath', { id: id + 'c' }, [svg('circle', { cx: x, cy: y, r })]);
  const g = svg('g', {});
  g.appendChild(svg('defs', {}, [pat, clip]));
  g.appendChild(svg('circle', { cx: x, cy: y, r: r + 16, fill: 'rgba(84,104,255,.22)' }));
  g.appendChild(svg('rect', { x: x - r, y: y - r, width: 2 * r, height: 2 * r, fill: `url(#${id})`, 'clip-path': `url(#${id}c)` }));
  g.appendChild(svg('circle', { cx: x, cy: y, r, fill: 'none', stroke: C.sun, 'stroke-width': 7 }));
  over.appendChild(g);
  g.move = (dx, dy) => pat.setAttribute('patternTransform', `translate(${f(dx)} ${f(dy)})`);
  return g;
}

// a double-headed arrow through (x, y) along (ux, uy), with an ink underlay so it reads on black and white
function dblArrow(over, x, y, ux, uy, len, color) {
  const g = svg('g', {});
  for (const [c, w] of [[DARK, 20], [color, 10]]) {
    for (const s of [1, -1]) {
      const a = arrow(g, x, y, x + s * ux * len, y + s * uy * len, { color: c, width: w, bend: 0 });
      a.head.setAttribute('stroke-linecap', 'round');
    }
  }
  over.appendChild(g);
  return g;
}

function pill(parent, text, x, y, color = C.paper, size = 44) {
  const n = label(parent, text, { x, y, size, color, cls: 't-display' });
  Object.assign(n.style, { background: C.ink, padding: '4px 22px 8px', borderRadius: '30px' });
  return n;
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx, { glowA: C.violet, glowB: C.cyan });
  const L = ctx.layer('main', 10);
  const over = canvas(ctx.layer('overlay', 20));

  // ---------------------------------------------------------- phase 1: hook (frame 0)
  const stim = field(L);
  const h0 = headline(L, 'YOUR BRAIN WILL LIFT THIS\n*CIRCLE* OFF THE SCREEN', { y: 258, size: 72 });

  // ---------------------------------------------------------- phase 2: look around, jiggle the phone
  const tLook = cue('look') - 0.1;
  const h1 = headline(L, 'LOOK AROUND IT.\n*JIGGLE* YOUR PHONE.', { y: 262, size: 74 });
  gsap.set(h1, { autoAlpha: 0 });
  fx.out(tl, h0, tLook - 0.12);
  fx.words(tl, h1, tLook);
  const tJig = cue('look:jiggle') - 0.05;
  tl.fromTo(h1, { rotation: 0 }, { rotation: 2.2, duration: 0.07, ease: 'sine.inOut', yoyo: true, repeat: 7, immediateRender: false }, tJig);
  ctx.sfx('pop', cue('look:around') - 0.1, { gain: 0.45 });
  // rings hop round the disc: "look around it"
  const around = [0, 1, 2, 3, 4].map((i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / 5; return [CX + Math.cos(a) * 300, CY + Math.sin(a) * 300]; });
  const aroundRings = rings(over, around, { color: C.sun, width: 6 });
  fx.rings(tl, aroundRings, cue('look:around') - 0.05, { r1: 18, r2: 64, stagger: 0.42 });

  // ---------------------------------------------------------- phase 3: does it slide?
  const tFl = cue('float') - 0.1;
  const h2 = headline(L, 'DOES THE *CIRCLE* SLIDE?', { y: 268, size: 92 });
  gsap.set(h2, { autoAlpha: 0 });
  fx.out(tl, h1, tFl - 0.12);
  fx.words(tl, h2, tFl);

  // ---------------------------------------------------------- phase 4: hold still, I'll shake it
  const tW = cue('watch') - 0.1;
  const h3 = headline(L, 'OR HOLD *STILL*', { y: 268, size: 100 });
  gsap.set(h3, { autoAlpha: 0 });
  fx.out(tl, h2, tW - 0.12);
  fx.words(tl, h3, tW);
  const tS0 = cue('watch:shake') - 0.1, tS1 = cue('gone.end') + 0.1;
  ctx.sfx('rise', tS0, { gain: 0.4 });

  // ---------------------------------------------------------- phase 5: glued in place
  const tNv = cue('never');
  const h4 = headline(L, 'THE CIRCLE IS *GLUED*\nIN PLACE', { y: 262, size: 84 });
  gsap.set(h4, { autoAlpha: 0 });
  fx.out(tl, h3, tNv - 0.2);
  fx.words(tl, h4, tNv - 0.08, { stagger: 0.08 });
  ctx.sfx('ding', tNv, { gain: 0.8 });
  tl.to(stim.outline, { opacity: 1, duration: 0.25 }, cue('never:glued') - 0.1);
  ctx.sfx('thud', cue('never:glued') - 0.05, { gain: 0.6 });
  tl.to(stim.outline, { opacity: 0, duration: 0.3 }, cue('proof') - 0.1);

  // ---------------------------------------------------------- phase 6: turn its stripes to match
  const tP = cue('proof') - 0.1;
  const h5 = headline(L, 'NOW *TURN* ITS STRIPES', { y: 268, size: 90 });
  gsap.set(h5, { autoAlpha: 0 });
  fx.out(tl, h4, tP - 0.12);
  fx.words(tl, h5, tP);
  const tR0 = cue('proof:match') - 0.05, tR1 = tR0 + 0.9;
  ctx.sfx('swish', tR0, { gain: 0.55 });

  // ---------------------------------------------------------- phase 7: no circle, no floating
  const tG = cue('gone');
  const h6 = headline(L, 'NO CIRCLE.\nNO *FLOATING.*', { y: 262, size: 90 });
  gsap.set(h6, { autoAlpha: 0 });
  fx.out(tl, h5, tG - 0.2);
  fx.words(tl, h6, tG - 0.08, { stagger: 0.1 });
  ctx.sfx('thud', cue('gone:floating') - 0.05, { gain: 0.7 });

  // ---------------------------------------------------------- phase 8: the name (disc turns back)
  const tN = cue('name');
  fx.out(tl, h6, tN - 0.2);
  tl.to(stim, { scale: 0.55, y: 560, duration: 0.65, ease: ctx.EASE.move }, tN - 0.15);
  ctx.sfx('whoosh', tN - 0.15, { gain: 0.7 });
  const tR2 = tN + 0.25, tR3 = tR2 + 0.8;
  const k1 = kicker(L, 'IT HAS A NAME', { y: 860 });
  const hN = headline(L, 'OUCHI\n*ILLUSION*', { y: 1000, size: 124 });
  gsap.set([k1, hN], { autoAlpha: 0 });
  fx.in(tl, k1, cue('name:called') - 0.1);
  fx.words(tl, hN, cue('name:ouchi') - 0.1, { stagger: 0.16 });
  ctx.sfx('thud', cue('name:illusion') - 0.05, { gain: 0.6 });

  // ---------------------------------------------------------- phase 9: tiny windows
  const tWy = cue('why');
  const SW = 0.5, WY = 575;
  fx.out(tl, k1, tWy - 0.22); fx.out(tl, hN, tWy - 0.22);
  tl.to(stim, { scale: SW, y: WY, duration: 0.6, ease: ctx.EASE.move }, tWy - 0.2);
  ctx.sfx('swish', tWy - 0.2, { gain: 0.55 });
  const k2 = kicker(L, 'ONE LEADING IDEA', { y: 318 });
  gsap.set(k2, { autoAlpha: 0 });
  fx.in(tl, k2, tWy + 0.05);
  const spotBG = [CX + (-270) * SW, WY + (-260) * SW], spotD = [CX + 50 * SW, WY + 40 * SW];
  const spots = [spotBG, spotD].map(([x, y]) => {
    const c = svg('circle', { cx: x, cy: y, r: 24, fill: 'none', stroke: C.sun, 'stroke-width': 6, opacity: 0 });
    over.appendChild(c); return c;
  });
  const WR = 140, WYb = 1010, WX1 = 300, WX2 = 770;
  const win1 = windowView(over, 'ouw1', WX1, WYb, WR, false);
  const win2 = windowView(over, 'ouw2', WX2, WYb, WR, true);
  gsap.set([win1, win2], { autoAlpha: 0, transformOrigin: '50% 50%' });
  const lb1 = label(L, 'BACKGROUND', { x: WX1, y: WYb - WR - 42, size: 32, color: C.cyan, cls: 'kicker' });
  const lb2 = label(L, 'CIRCLE', { x: WX2, y: WYb - WR - 42, size: 32, color: C.cyan, cls: 'kicker' });
  gsap.set([lb1, lb2], { autoAlpha: 0 });
  const tWin = cue('why:window') - 0.25;
  spots.forEach((c, i) => tl.to(c, { opacity: 1, duration: 0.2 }, cue('why:cell') - 0.1 + i * 0.12));
  ctx.sfx('pop', cue('why:cell') - 0.1, { gain: 0.5 });
  [win1, win2].forEach((w, i) => tl.fromTo(w, { autoAlpha: 0, scale: 0.3 }, { autoAlpha: 1, scale: 1, duration: 0.42, ease: ctx.EASE.in, immediateRender: false }, tWin + i * 0.12));
  fx.in(tl, lb1, tWin + 0.15); fx.in(tl, lb2, tWin + 0.27);
  ctx.sfx('whoosh', tWin, { gain: 0.5 });

  // ---------------------------------------------------------- phase 10: only across, never along
  const tA = cue('across');
  const tM0 = cue('across:move') - 0.2;                 // windows' stripes start moving
  const D = Math.SQRT1_2;
  const real1 = dblArrow(over, WX1, WYb, D, D, 92, C.cyan);
  const seen1 = dblArrow(over, WX1, WYb, 0, 1, 92, C.sun);
  const real2 = dblArrow(over, WX2, WYb, D, D, 92, C.cyan);
  const seen2 = dblArrow(over, WX2, WYb, 1, 0, 92, C.sun);
  gsap.set([real1, seen1, real2, seen2], { autoAlpha: 0 });
  const rl1 = pill(L, 'REAL', WX1 - 150, WYb - WR + 6, C.cyan, 38);
  gsap.set(rl1, { autoAlpha: 0 });
  fx.fadeIn(tl, real1, tM0 + 0.1, 0.2);
  fx.in(tl, rl1, tM0 + 0.1);
  ctx.sfx('swish', tM0, { gain: 0.45 });
  const tAc = cue('across:across') - 0.15;
  tl.to(real1, { autoAlpha: 0.25, duration: 0.2 }, tAc);
  fx.fadeIn(tl, seen1, tAc, 0.2);
  const lbUD = pill(L, 'UP–DOWN', WX1, WYb + WR + 46, C.sun, 46);
  gsap.set(lbUD, { autoAlpha: 0 });
  fx.in(tl, lbUD, tAc + 0.05);
  ctx.sfx('pop', tAc, { gain: 0.5 });
  fx.pulse(tl, seen1, cue('across:never') - 0.05, { scale: 1.08 });

  // ---------------------------------------------------------- phase 11: two different answers
  const tTw = cue('two');
  fx.fadeIn(tl, real2, tTw - 0.1, 0.2);
  const tDf = cue('two:different') - 0.15;
  tl.to(real2, { autoAlpha: 0.25, duration: 0.2 }, tDf);
  fx.fadeIn(tl, seen2, tDf, 0.2);
  const lbSW = pill(L, 'SIDEWAYS', WX2, WYb + WR + 46, C.sun, 46);
  gsap.set(lbSW, { autoAlpha: 0 });
  fx.in(tl, lbSW, tDf + 0.05);
  ctx.sfx('pop', tDf, { gain: 0.5 });
  fx.pulse(tl, seen1, cue('two:answers') - 0.1, { scale: 1.08 });
  fx.pulse(tl, seen2, cue('two:answers') - 0.1, { scale: 1.08 });

  // ---------------------------------------------------------- phase 12: what your brain sees
  const tSp = cue('split');
  const winStuff = [win1, win2, real1, seen1, real2, seen2, lbUD, lbSW, lb1, lb2, rl1, k2, ...spots];
  for (const n of winStuff) fx.fadeOut(tl, n, tSp - 0.25, 0.2);
  const SM = 0.74, SMY = 690;
  tl.to(stim, { scale: SM, y: SMY, duration: 0.6, ease: ctx.EASE.move }, tSp - 0.2);
  ctx.sfx('whoosh', tSp - 0.2, { gain: 0.55 });
  const k3 = kicker(L, 'WHAT YOUR BRAIN SEES', { y: 318 });
  gsap.set(k3, { autoAlpha: 0 });
  fx.in(tl, k3, tSp + 0.05);
  const tF0 = tSp + 0.3, tF1 = cue('line') - 0.25;
  ctx.sfx('shimmer', cue('split:sliding') - 0.15, { gain: 0.45 });
  const lobe = Lobe(L, { x: 165, y: 1130, size: 170 });
  gsap.set(lobe, { autoAlpha: 0 });
  lobe.idle(ctx);
  lobe.look(0.8, -0.9);
  fx.in(tl, lobe, cue('split:brain') - 0.1, { from: 0.4 });
  lobe.surprise(tl, cue('split:apart') - 0.05, 0.5);

  // ---------------------------------------------------------- phase 13: the line
  const tLn = cue('line');
  fx.out(tl, k3, tLn - 0.22);
  fx.out(tl, stim, tLn - 0.22);
  tl.to(lobe, { x: 540, y: 520, scale: 1.6, duration: 0.55, ease: ctx.EASE.move }, tLn - 0.2);
  lobe.lookTo(tl, tLn, 0, 0.7, 0.3);
  ctx.sfx('swish', tLn - 0.2, { gain: 0.6 });
  const hL1 = headline(L, 'ONE FLAT\nPICTURE.', { y: 800, size: 104, color: C.mute });
  const hL2 = headline(L, 'YOUR BRAIN CUTS\nTHE *CIRCLE* LOOSE.', { y: 1060, size: 100 });
  gsap.set([hL1, hL2], { autoAlpha: 0 });
  fx.words(tl, hL1, tLn, { stagger: 0.08 });
  fx.words(tl, hL2, cue('line:Your') - 0.08, { stagger: 0.09 });
  ctx.sfx('thud', cue('line:loose') - 0.05, { gain: 0.9 });
  lobe.blink(tl, cue('line:loose') + 0.3);

  // ---------------------------------------------------------- loop back to frame 0
  const tLoop = cue('loop');
  for (const n of [hL1, hL2, lobe]) fx.out(tl, n, tLoop - 0.1);
  tl.set(stim, { x: CX, y: CY, scale: 0.6 }, tLoop - 0.05);
  tl.to(stim, { autoAlpha: 1, scale: 1, duration: 0.5, ease: 'power3.out' }, tLoop);
  tl.fromTo(h0, { autoAlpha: 0, scale: 0.9 }, { autoAlpha: 1, scale: 1, y: 258, duration: 0.35, immediateRender: false }, tLoop + 0.2);
  ctx.sfx('whoosh', tLoop - 0.05, { gain: 0.6 });

  // ---------------------------------------------------------- per-frame: shake, disc angle, windows
  const FR = 1.6, AMP = 11;
  ctx.onFrame((t) => {
    // rigid shake of the whole picture (proof phase), and the "seen" float (split phase)
    const e1 = smooth((t - tS0) / 0.5) * (1 - smooth((t - tS1) / 0.5));
    const e2 = smooth((t - tF0) / 0.4) * (1 - smooth((t - tF1) / 0.3));
    const e = Math.max(e1, e2);
    const ph = 2 * Math.PI * FR * t;
    const sx = AMP * e * Math.cos(ph), sy = AMP * e * Math.sin(ph);
    stim.shake.setAttribute('transform', e > 0.0005 ? `translate(${f(sx)} ${f(sy)})` : '');
    // in the split phase the disc lags and swings wider: the brain's version
    const ph2 = ph - 1.4;
    const dx = 2.4 * AMP * e2 * Math.cos(ph2), dy = 2.4 * AMP * e2 * Math.sin(ph2);
    stim.disc.setAttribute('transform', e2 > 0.0005 ? `translate(${f(dx)} ${f(dy)})` : '');
    // disc bricks: 90 degrees (vertical) except while turned to match
    const th = 90 * (1 - smooth((t - tR0) / (tR1 - tR0))) + 90 * smooth((t - tR2) / (tR3 - tR2));
    stim.pD.setAttribute('patternTransform', `rotate(${f(th)})`);
    // the windows: the same diagonal back-and-forth motion in both
    const m = t > tM0 ? 34 * Math.sin(2 * Math.PI * 0.9 * (t - tM0)) * smooth((t - tM0) / 0.3) : 0;
    win1.move(m * D, m * D);
    win2.move(m * D, m * D);
  });
}
