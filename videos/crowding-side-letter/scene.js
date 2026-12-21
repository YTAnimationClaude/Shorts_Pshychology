// Visual crowding (Bouma 1970; Pelli & Tillman 2008). Format "try-it", length test "short".
// Storyboard (stage x 70–1010, y 290–1200; captions ~1300):
//  1 hook     frame 0: "YOUR BRAIN WILL SCRAMBLE THIS LETTER"; a wide dark window across the stage: a yellow cross on the
//             far left, one white letter R on the far right. Nothing in the window moves during the stare.
//  2 look     "STARE AT THE CROSS"; look-here rings on the cross; a thin progress ring round the cross.
//  3 lone     "EYES ON THE CROSS" (captions quiet): the lone R stays readable in side vision.
//  4 now      K and N pop in right beside the R, same R, same place: "READ THE MIDDLE LETTER". hold2 = silent stare.
//  5 jumble   "JUST A JUMBLE?" (captions quiet).
//  6 check    "NOW LOOK RIGHT AT IT": rings round the three letters; the progress ring goes.
//  7 same     "SAME LETTER. / SAME SIZE. / SAME SPOT." one per word: R turns yellow, a size box, a spot marker (captions off).
//  8 name     window shrinks up; kicker + "CROWDING" (captions off).
//  9 why      window back: a small sharp circle at the cross, a wide coral patch round the letters; K and N slide into
//             the R and melt into one blur. Lobe in, squinting.
// 10 line     Lobe + "YOU CAN ONLY READ / WHERE YOU LOOK." (captions off).
//     loop    back to frame 0 in the tail.
import { background, headline, label, kicker, fx, canvas, rings, Lobe, place, C, svg, clamp } from '/engine/js/kit.js';

export const tail = 0.5;
export const thumbAt = 0;
export const thumb = { line: 'WATCH THIS\nLETTER *SCRAMBLE*' };
export const captionPos = { y: 1300, yQuiet: 1292 };

const CX = 540, CY = 800;          // window centre
const AW = 940, AH = 420;          // window size
const FX = -375;                   // cross, local x (absolute 165)
const LX = 305;                    // the R, local x (absolute 845)
const SP = 96;                     // letter spacing, centre to centre
const FS = 112;                    // letter size

function letter(ch, x) {
  const t = svg('text', { x, y: 0, 'text-anchor': 'middle', 'dominant-baseline': 'central', fill: C.paper, 'font-family': 'InterV', 'font-weight': 800, 'font-size': FS });
  t.textContent = ch;
  return t;
}

function windowField(parent) {
  const s = svg('svg', { width: AW, height: AH, viewBox: `${-AW / 2} ${-AH / 2} ${AW} ${AH}` });
  s.style.overflow = 'visible';
  s.appendChild(svg('rect', { x: -AW / 2 - 12, y: -AH / 2 - 12, width: AW + 24, height: AH + 24, rx: 54, fill: 'rgba(84,104,255,.16)' }));
  s.appendChild(svg('rect', { x: -AW / 2, y: -AH / 2, width: AW, height: AH, rx: 44, fill: '#04060F', stroke: C.line, 'stroke-width': 5 }));
  // the pooling patches (only for the "why" beat)
  const small = svg('circle', { cx: FX, cy: 0, r: 52, fill: 'rgba(255,210,63,.10)', stroke: C.sun, 'stroke-width': 5, 'stroke-dasharray': '12 10', opacity: 0 });
  const wide = svg('circle', { cx: LX, cy: 0, r: 158, fill: 'rgba(255,90,78,.14)', stroke: C.coral, 'stroke-width': 6, 'stroke-dasharray': '16 12', opacity: 0 });
  s.append(small, wide);
  // the "same size" box and "same spot" marker
  const box = svg('rect', { x: LX - 50, y: -64, width: 100, height: 128, rx: 10, fill: 'none', stroke: C.cyan, 'stroke-width': 5, 'stroke-dasharray': '10 8', opacity: 0 });
  const pin = svg('path', { d: `M${LX} 92 l-20 32 h40 Z`, fill: C.cyan, opacity: 0 });
  s.append(box, pin);
  // fixation cross
  const cross = svg('g', { fill: C.sun }, [
    svg('rect', { x: FX - 30, y: -7, width: 60, height: 14, rx: 4 }),
    svg('rect', { x: FX - 7, y: -30, width: 14, height: 60, rx: 4 }),
  ]);
  s.appendChild(cross);
  const R = letter('R', LX), K = letter('K', LX - SP), N = letter('N', LX + SP);
  K.setAttribute('opacity', 0); N.setAttribute('opacity', 0);
  s.append(K, R, N);
  parent.appendChild(s); place(s, CX, CY);
  Object.assign(s, { R, K, N, small, wide, box, pin, cross });
  return s;
}

function pill(parent, text, x, y, color = C.paper, size = 42) {
  const n = label(parent, text, { x, y, size, color, cls: 't-display' });
  Object.assign(n.style, { background: C.ink, padding: '4px 22px 8px', borderRadius: '30px' });
  return n;
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  const END = ctx.dur + tail;
  background(ctx, { glowA: C.violet, glowB: C.cyan });
  const L = ctx.layer('main', 10);
  const over = canvas(ctx.layer('overlay', 20));
  const ACX = CX + FX, ALX = CX + LX;   // absolute x of cross and letter

  // ---------------------------------------------------------- phase 1: hook (frame 0)
  const stim = windowField(L);
  const h0 = headline(L, 'YOUR BRAIN WILL *SCRAMBLE*\nTHIS LETTER', { y: 330, size: 84 });

  // ---------------------------------------------------------- phase 2: stare at the cross
  const tLook = cue('look') - 0.1;
  const h1 = headline(L, 'STARE AT THE *CROSS*', { y: 340, size: 96 });
  gsap.set(h1, { autoAlpha: 0 });
  fx.out(tl, h0, tLook - 0.12);
  fx.words(tl, h1, tLook);
  const crossRings = rings(over, [[ACX, CY]], { color: C.sun, width: 6 });
  fx.rings(tl, crossRings, cue('look:cross') - 0.12, { r1: 40, r2: 110 });
  ctx.sfx('pop', cue('look:cross') - 0.12, { gain: 0.5 });

  const PR = 62, circ = 2 * Math.PI * PR;
  const arc = svg('circle', { cx: ACX, cy: CY, r: PR, fill: 'none', stroke: C.paper, 'stroke-width': 5, 'stroke-linecap': 'round', 'stroke-dasharray': circ, 'stroke-dashoffset': circ, opacity: 0, transform: `rotate(-90 ${ACX} ${CY})` });
  over.appendChild(arc);
  const tArc0 = cue('lone'), tArc1 = cue('check') - 0.1;
  ctx.onFrame((t) => {
    arc.setAttribute('stroke-dashoffset', (circ * (1 - clamp((t - tArc0) / (tArc1 - tArc0)))).toFixed(1));
    arc.setAttribute('opacity', (0.5 * clamp((t - tArc0) * 4) * clamp((tArc1 + 0.25 - t) * 4)).toFixed(3));
  });

  // ---------------------------------------------------------- phase 3: the lone letter is readable
  const tLone = cue('lone') - 0.1;
  const h2 = headline(L, 'EYES ON THE *CROSS*', { y: 340, size: 96 });
  gsap.set(h2, { autoAlpha: 0 });
  fx.out(tl, h1, tLone - 0.12);
  fx.words(tl, h2, tLone);
  const h2b = headline(L, 'READ THAT *LETTER?*', { y: 340, size: 96 });
  gsap.set(h2b, { autoAlpha: 0 });
  fx.out(tl, h2, cue('lone:You') - 0.15);
  fx.words(tl, h2b, cue('lone:You') - 0.05);

  // ---------------------------------------------------------- phase 4: neighbors arrive
  const tNow = cue('now') - 0.1;
  const h3 = headline(L, 'KEEP *STARING*', { y: 340, size: 96 });
  gsap.set(h3, { autoAlpha: 0 });
  fx.out(tl, h2b, tNow - 0.12);
  fx.words(tl, h3, tNow);
  const h4 = headline(L, 'READ THE *MIDDLE* LETTER', { y: 340, size: 90 });
  gsap.set(h4, { autoAlpha: 0 });
  const tFl = cue('now:Now') - 0.08;
  tl.set([stim.K, stim.N], { opacity: 1 }, tFl);
  ctx.sfx('pop', tFl, { gain: 0.55 });
  fx.out(tl, h3, tFl - 0.1);
  fx.words(tl, h4, tFl + 0.05);

  // ---------------------------------------------------------- phase 5: just a jumble?
  const tJ = cue('jumble') - 0.1;
  const h5 = headline(L, 'JUST A *JUMBLE?*', { y: 340, size: 100 });
  gsap.set(h5, { autoAlpha: 0 });
  fx.out(tl, h4, tJ - 0.12);
  fx.words(tl, h5, tJ);
  ctx.sfx('rise', tJ - 1.4, { gain: 0.45 });

  // ---------------------------------------------------------- phase 6: now look right at it
  const tC = cue('check') - 0.1;
  const h6 = headline(L, 'NOW LOOK *RIGHT* AT IT', { y: 340, size: 92 });
  gsap.set(h6, { autoAlpha: 0 });
  fx.out(tl, h5, tC - 0.12);
  fx.words(tl, h6, tC);
  const letterRings = rings(over, [[ALX, CY]], { color: C.sun, width: 7 });
  fx.rings(tl, letterRings, cue('check:right') - 0.1, { r1: 110, r2: 200 });
  ctx.sfx('pop', cue('check:right') - 0.1, { gain: 0.5 });

  // ---------------------------------------------------------- phase 7: same letter, same size, same spot
  const tS = cue('same');
  fx.out(tl, h6, tS - 0.18);
  ctx.sfx('ding', tS, { gain: 0.75 });
  const s1 = headline(L, 'SAME *LETTER.*', { y: 300, size: 76 });
  const s2 = headline(L, 'SAME *SIZE.*', { y: 390, size: 76 });
  const s3 = headline(L, 'SAME *SPOT.*', { y: 480, size: 76 });
  gsap.set([s1, s2, s3], { autoAlpha: 0 });
  const tL1 = cue('same:letter') - 0.15, tL2 = cue('same:size') - 0.15, tL3 = cue('same:spot') - 0.15;
  fx.words(tl, s1, cue('same') - 0.05, { stagger: 0.08 });
  tl.to(stim.R, { fill: C.sun, duration: 0.2 }, tL1);
  tl.to([stim.K, stim.N], { opacity: 0.4, duration: 0.25 }, tL1);
  fx.words(tl, s2, cue('same:Same#2') - 0.05, { stagger: 0.08 });
  tl.to(stim.box, { opacity: 1, duration: 0.2 }, tL2);
  ctx.sfx('tick', tL2, { gain: 0.5 });
  fx.words(tl, s3, cue('same:Same#3') - 0.05, { stagger: 0.08 });
  tl.to(stim.pin, { opacity: 1, duration: 0.2 }, tL3);
  ctx.sfx('thud', cue('same:spot') - 0.05, { gain: 0.7 });

  // ---------------------------------------------------------- phase 8: the name
  const tN = cue('name');
  for (const n of [s1, s2, s3]) fx.out(tl, n, tN - 0.2);
  tl.to([stim.box, stim.pin], { opacity: 0, duration: 0.2 }, tN - 0.2);
  tl.to(stim, { scale: 0.62, y: 560, duration: 0.6, ease: ctx.EASE.move }, tN - 0.15);
  ctx.sfx('whoosh', tN - 0.15, { gain: 0.65 });
  const k1 = kicker(L, 'IT HAS A NAME', { y: 820 });
  const hN = headline(L, '*CROWDING*', { y: 950, size: 150 });
  gsap.set([k1, hN], { autoAlpha: 0 });
  fx.in(tl, k1, cue('name:called') - 0.1);
  fx.words(tl, hN, cue('name:crowding') - 0.1);
  ctx.sfx('thud', cue('name:crowding') - 0.02, { gain: 0.6 });

  // ---------------------------------------------------------- phase 9: side vision merges a wide patch
  const tW = cue('why');
  fx.out(tl, k1, tW - 0.22); fx.out(tl, hN, tW - 0.22);
  tl.to(stim, { scale: 1, y: 760, duration: 0.55, ease: ctx.EASE.move }, tW - 0.2);
  tl.to(stim.R, { fill: C.paper, duration: 0.3 }, tW - 0.2);
  tl.to([stim.K, stim.N], { opacity: 1, duration: 0.3 }, tW - 0.2);
  ctx.sfx('swish', tW - 0.2, { gain: 0.6 });
  const k2 = kicker(L, 'OFF TO THE SIDE', { y: 330 });
  gsap.set(k2, { autoAlpha: 0 });
  fx.in(tl, k2, tW + 0.05);
  // a small sharp patch where you look
  const tSm = cue('why:side') - 0.05;
  tl.to(stim.small, { opacity: 1, duration: 0.25 }, tSm);
  const sharpL = pill(L, 'SHARP', ACX + 20, 760 + 262, C.sun, 42);
  gsap.set(sharpL, { autoAlpha: 0 });
  fx.in(tl, sharpL, tSm + 0.05);
  ctx.sfx('pop', tSm, { gain: 0.45 });
  // the wide patch round the letters
  const tWide = cue('why:wide') - 0.15;
  tl.fromTo(stim.wide, { opacity: 0, scale: 0.5, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, duration: 0.45, ease: ctx.EASE.in, immediateRender: false }, tWide);
  const wideL = pill(L, 'ONE WIDE PATCH', ALX - 120, 760 + 262, C.coral, 42);
  gsap.set(wideL, { autoAlpha: 0 });
  fx.in(tl, wideL, tWide + 0.1);
  ctx.sfx('wipe', tWide, { gain: 0.5 });
  // the brain merges: neighbors slide into the R and melt into one blur
  const tM = cue('why:merges') - 0.1;
  tl.to(stim.K, { attr: { x: LX - 30 }, opacity: 0.7, rotation: -8, transformOrigin: '50% 50%', duration: 0.6, ease: 'power2.inOut' }, tM);
  tl.to(stim.N, { attr: { x: LX + 30 }, opacity: 0.7, rotation: 7, transformOrigin: '50% 50%', duration: 0.6, ease: 'power2.inOut' }, tM);
  tl.to(stim.R, { opacity: 0.8, duration: 0.6 }, tM);
  ctx.sfx('swish', tM, { gain: 0.45 });
  const tMelt = cue('why:melt') - 0.1;
  tl.to([stim.K, stim.N], { attr: { x: LX }, opacity: 0.55, duration: 0.5, ease: 'power2.inOut' }, tMelt);
  tl.to([stim.K, stim.N, stim.R], { scaleX: 1.25, duration: 0.5, ease: 'power2.inOut' }, tMelt);
  ctx.sfx('shimmer', tMelt, { gain: 0.45 });
  const lobe = Lobe(L, { x: 540, y: 1150, size: 150 });
  gsap.set(lobe, { autoAlpha: 0 });
  lobe.idle(ctx);
  lobe.look(1, -0.6);
  fx.in(tl, lobe, cue('why:brain') - 0.1, { from: 0.4 });
  lobe.lookTo(tl, tWide, 1, -0.5, 0.3);
  lobe.squint(tl, tMelt + 0.1, 0.7);

  // ---------------------------------------------------------- phase 10: the line
  const tLn = cue('line');
  for (const n of [k2, sharpL, wideL]) fx.out(tl, n, tLn - 0.22);
  fx.out(tl, stim, tLn - 0.22);
  tl.to(lobe, { x: 540, y: 560, scale: 1.6, duration: 0.55, ease: ctx.EASE.move }, tLn - 0.2);
  lobe.lookTo(tl, tLn, 0, 0.7, 0.3);
  ctx.sfx('swish', tLn - 0.2, { gain: 0.6 });
  const hL1 = headline(L, 'YOU CAN ONLY READ', { y: 860, size: 100, color: C.mute });
  const hL2 = headline(L, '*WHERE* *YOU* *LOOK.*', { y: 990, size: 116 });
  gsap.set([hL1, hL2], { autoAlpha: 0 });
  fx.words(tl, hL1, tLn, { stagger: 0.08 });
  fx.words(tl, hL2, cue('line:where') - 0.08, { stagger: 0.09 });
  ctx.sfx('thud', cue('line:look') - 0.05, { gain: 0.85 });
  lobe.blink(tl, cue('line:look') + 0.2);

  // ---------------------------------------------------------- loop back to frame 0
  const tLoop = ctx.dur + 0.02;
  for (const n of [hL1, hL2, lobe]) fx.out(tl, n, tLoop - 0.05, { dur: 0.18 });
  tl.set(stim.K, { opacity: 0, attr: { x: LX - SP }, rotation: 0, scaleX: 1 }, tLoop + 0.12);
  tl.set(stim.N, { opacity: 0, attr: { x: LX + SP }, rotation: 0, scaleX: 1 }, tLoop + 0.12);
  tl.set(stim.R, { opacity: 1, fill: C.paper, scaleX: 1 }, tLoop + 0.12);
  tl.set([stim.small, stim.wide], { opacity: 0 }, tLoop + 0.12);
  tl.set(stim, { x: CX, y: CY, scale: 0.7 }, tLoop + 0.12);
  tl.to(stim, { autoAlpha: 1, scale: 1, duration: 0.3, ease: 'power3.out' }, tLoop + 0.12);
  tl.fromTo(h0, { autoAlpha: 0, scale: 0.9 }, { autoAlpha: 1, scale: 1, y: 330, duration: 0.28, immediateRender: false }, tLoop + 0.15);
  ctx.sfx('whoosh', tLoop, { gain: 0.55 });
}
