// Afterimage filling-in (van Lier, Vergeer & Anstis 2009; opponent process, Hurvich & Jameson 1957). Format "try-it".
// Storyboard (stage x 70–1010, y 290–1200; captions ~1290):
//  1 hook/promise/stare   frame 0: "STARE AT THE WHITE DOT", "8 seconds" line, gray aperture with an eight-pointed star:
//                         four orange points (+) and four teal points (x) around a gray hub with a white dot; "eyes here"
//                         arrow; progress bar under the aperture. Nothing moves on the stimulus.
//  2 see                  the star vanishes at once: gray field + thin black outline of the + star (captions quiet).
//  3 none                 "ONLY GRAY AND THIN LINES" headline (captions off).
//  4 again/stare2         the star comes back, "ONCE MORE", progress bar again.
//  5 now                  the star vanishes: gray + outline of the x star.
//  6 name                 aperture shrinks up and shows the star; kicker + "COLOR AFTERIMAGE".
//  7 tired                two tiles: the star ("STARED AT") and its blurry blue ghost ("ON GRAY"); Lobe enters, squints.
//  8 spread               one tile: + outline, blurry ghost blobs, then the color spreads and stops at the edge.
//  9 study                two tiles: same ghost, + outline filled blue, x outline filled pink.
// 10 edit                 Lobe + "YOUR EYES MAKE THE COLOR." / "YOUR BRAIN DECIDES WHERE IT GOES." (captions off).
// 11 loop                 back to frame 0.
import { background, headline, label, kicker, fx, canvas, arrow, Lobe, place, C, svg, clamp } from '/engine/js/kit.js';

export const tail = 0.3;
export const thumbAt = 0;
export const thumb = { line: 'THE BLACK LINES\nTURN *COLOR*' };
export const captionPos = { y: 1300, yQuiet: 1290 };

const CX = 540, CY = 800;               // aperture centre
const AW = 900, AH = 800;               // aperture size (viewBox units)
const GREY = '#8C8C8C';
const ORANGE = '#FF8A1E';               // + points -> bluish afterimage
const TEAL = '#00BFA6';                 // x points -> reddish afterimage
const GHOST_A = '#7FB2FF';              // drawn ghost of the orange points
const GHOST_B = '#FF8FB4';              // drawn ghost of the teal points
const RO = 345, RI = 118;               // star outer / inner radius

let uid = 0;
const starPts = (rot) => {
  const p = [];
  for (let k = 0; k < 8; k++) {
    const a = (rot + k * 45 - 90) * Math.PI / 180, r = k % 2 ? RI : RO;
    p.push(`${(Math.cos(a) * r).toFixed(1)},${(Math.sin(a) * r).toFixed(1)}`);
  }
  return p.join(' ');
};
const tips = (rot) => [0, 1, 2, 3].map((k) => { const a = (rot + k * 90 - 90) * Math.PI / 180; return [Math.cos(a) * RO * 0.58, Math.sin(a) * RO * 0.58]; });

function defs() {
  const g = (id, c, o) => svg('radialGradient', { id }, [
    svg('stop', { offset: '0%', 'stop-color': c, 'stop-opacity': o }),
    svg('stop', { offset: '55%', 'stop-color': c, 'stop-opacity': o * 0.55 }),
    svg('stop', { offset: '100%', 'stop-color': c, 'stop-opacity': 0 }),
  ]);
  document.body.appendChild(svg('svg', { width: 0, height: 0, style: 'position:absolute' }, [svg('defs', {}, [g('gA', GHOST_A, 0.85), g('gB', GHOST_B, 0.85)])]));
}

// one gray panel with the star, both outlines, ghost fills and the fixation dot; every layer can be toggled
function panel(parent, { x, y, w = AW, frame = true }) {
  const id = 'p' + (uid++);
  const s = svg('svg', { width: w, height: w * AH / AW, viewBox: `${-AW / 2} ${-AH / 2} ${AW} ${AH}` });
  s.style.overflow = 'visible';
  s.appendChild(svg('defs', {}, [
    svg('clipPath', { id: id + 'ap' }, [svg('rect', { x: -AW / 2, y: -AH / 2, width: AW, height: AH, rx: 46 })]),
    svg('clipPath', { id: id + 'A' }, [svg('polygon', { points: starPts(0) })]),
    svg('clipPath', { id: id + 'B' }, [svg('polygon', { points: starPts(45) })]),
  ]));
  if (frame) s.appendChild(svg('rect', { x: -AW / 2 - 14, y: -AH / 2 - 14, width: AW + 28, height: AH + 28, rx: 58, fill: 'rgba(84,104,255,.18)' }));
  const inner = svg('g', { 'clip-path': `url(#${id}ap)` });
  inner.appendChild(svg('rect', { x: -AW / 2, y: -AH / 2, width: AW, height: AH, fill: GREY }));
  // the colored star: teal x points, orange + points, gray hub
  const star = svg('g', {}, [
    svg('polygon', { points: starPts(45), fill: TEAL }),
    svg('polygon', { points: starPts(0), fill: ORANGE }),
    svg('circle', { cx: 0, cy: 0, r: RI * 1.02, fill: GREY }),
  ]);
  // ghost blobs (the raw, blurry afterimage) and the filled-in versions
  const blobsA = svg('g', {}, tips(0).map(([px, py]) => svg('circle', { cx: px.toFixed(1), cy: py.toFixed(1), r: 150, fill: 'url(#gA)' })));
  const fillA = svg('circle', { cx: 0, cy: 0, r: RO + 10, fill: GHOST_A, opacity: 0.62 });
  const fillB = svg('circle', { cx: 0, cy: 0, r: RO + 10, fill: GHOST_B, opacity: 0.62 });
  const lineA = svg('polygon', { points: starPts(0), fill: 'none', stroke: '#101114', 'stroke-width': 6, 'stroke-linejoin': 'round' });
  const lineB = svg('polygon', { points: starPts(45), fill: 'none', stroke: '#101114', 'stroke-width': 6, 'stroke-linejoin': 'round' });
  inner.append(star, blobsA, svg('g', { 'clip-path': `url(#${id}A)` }, [fillA]), svg('g', { 'clip-path': `url(#${id}B)` }, [fillB]), lineA, lineB);
  s.appendChild(inner);
  if (frame) s.appendChild(svg('rect', { x: -AW / 2, y: -AH / 2, width: AW, height: AH, rx: 46, fill: 'none', stroke: C.line, 'stroke-width': 5 }));
  const fix = svg('g', {}, [svg('circle', { cx: 0, cy: 0, r: 16, fill: '#15161A' }), svg('circle', { cx: 0, cy: 0, r: 10, fill: '#FFFFFF' })]);
  s.appendChild(fix);
  parent.appendChild(s); place(s, x, y);
  gsap.set([blobsA, fillA, fillB, lineA, lineB], { autoAlpha: 0 });
  Object.assign(s, { star, blobsA, fillA, fillB, lineA, lineB, fix });
  return s;
}

function pulseRing(svgRoot, x, y, color = C.sun) {
  const c = svg('circle', { cx: x, cy: y, r: 20, fill: 'none', stroke: color, 'stroke-width': 7, opacity: 0 });
  svgRoot.appendChild(c); return c;
}
function ringPulse(tl, c, at, { r1 = 30, r2 = 90, dur = 0.55 } = {}) {
  tl.fromTo(c, { attr: { r: r1 }, opacity: 0.95 }, { attr: { r: r2 }, opacity: 0, duration: dur, ease: 'power2.out', immediateRender: false }, at);
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  const END = ctx.dur + tail;
  defs();
  background(ctx, { glowA: C.violet, glowB: C.cyan });
  const L = ctx.layer('main', 10);
  const over = canvas(ctx.layer('overlay', 20));

  // ---------------------------------------------------------- phase 1: adapt (frame 0)
  const stim = panel(L, { x: CX, y: CY });
  const h1 = headline(L, 'STARE AT THE *WHITE* *DOT*', { y: 250, size: 92 });
  const sub = label(L, "8 seconds · don't move your eyes", { y: 338, size: 42, color: C.mute });
  const eyesLbl = label(L, 'eyes here', { x: 860, y: 450, size: 44, color: C.coral, cls: 't-display' });
  Object.assign(eyesLbl.style, { background: C.ink, padding: '4px 22px 8px', borderRadius: '30px' });
  const eyesArrow = arrow(over, 800, 492, CX + 30, CY - 30, { color: C.coral, width: 11, bend: 0.18 });

  // progress bar while the viewer stares (two rounds)
  const BX0 = CX - AW / 2 + 40, BX1 = CX + AW / 2 - 40, BY = CY + AH / 2 + 34;
  const track = svg('line', { x1: BX0, y1: BY, x2: BX1, y2: BY, stroke: 'rgba(244,241,234,.14)', 'stroke-width': 8, 'stroke-linecap': 'round', opacity: 0 });
  const bar = svg('line', { x1: BX0, y1: BY, x2: BX0, y2: BY, stroke: C.paper, 'stroke-width': 8, 'stroke-linecap': 'round', opacity: 0 });
  over.appendChild(track); over.appendChild(bar);
  const tSw1 = cue('see') - 0.4, tSw2 = cue('now') - 0.4;
  const tR1 = cue('hook:dot'), tR2 = cue('again:Eyes') - 0.1;
  ctx.onFrame((t) => {
    let p = 0, o = 0;
    if (t < tSw1 + 0.6) { p = clamp((t - tR1) / (tSw1 - tR1)); o = clamp((t - tR1) * 4) * clamp((tSw1 + 0.3 - t) * 4); }
    else { p = clamp((t - tR2) / (tSw2 - tR2)); o = clamp((t - tR2) * 4) * clamp((tSw2 + 0.3 - t) * 4); }
    bar.setAttribute('x2', (BX0 + (BX1 - BX0) * p).toFixed(1));
    bar.setAttribute('opacity', (0.55 * o).toFixed(3)); track.setAttribute('opacity', o.toFixed(3));
  });
  tl.to([eyesArrow, eyesLbl], { autoAlpha: 0, duration: 0.3 }, cue('promise') - 0.15);
  ctx.sfx('rise', tSw1 - 3.0, { gain: 0.7 });

  // ---------------------------------------------------------- phase 2: test 1 (the + outline)
  tl.set(stim.star, { autoAlpha: 0 }, tSw1);
  tl.set(stim.lineA, { autoAlpha: 1 }, tSw1);
  ctx.sfx('swish', tSw1, { gain: 0.5 });
  fx.out(tl, sub, tSw1 - 0.1);

  // ---------------------------------------------------------- phase 3: only gray and lines
  const hN = headline(L, 'ONLY *GRAY* AND THIN LINES', { y: 250, size: 84 });
  gsap.set(hN, { autoAlpha: 0 });
  fx.out(tl, h1, cue('none') - 0.15);
  fx.words(tl, hN, cue('none') - 0.05);
  ctx.sfx('thud', cue('none:gray') - 0.05, { gain: 0.7 });

  // ---------------------------------------------------------- phase 4: once more
  const hA = headline(L, 'ONCE MORE. THE *DOT*', { y: 250, size: 92 });
  gsap.set(hA, { autoAlpha: 0 });
  const tAg = cue('again') - 0.1;
  fx.out(tl, hN, tAg - 0.1);
  fx.words(tl, hA, tAg);
  tl.set(stim.lineA, { autoAlpha: 0 }, tAg);
  tl.set(stim.star, { autoAlpha: 1 }, tAg);
  ctx.sfx('pop', tAg, { gain: 0.6 });
  ctx.sfx('rise', tSw2 - 3.0, { gain: 0.7 });

  // ---------------------------------------------------------- phase 5: test 2 (the x outline)
  tl.set(stim.star, { autoAlpha: 0 }, tSw2);
  tl.set(stim.lineB, { autoAlpha: 1 }, tSw2);
  ctx.sfx('swish', tSw2, { gain: 0.5 });

  // ---------------------------------------------------------- phase 6: the name
  const tName = cue('name');
  fx.out(tl, hA, tName - 0.2);
  tl.to(stim, { scale: 0.5, y: 560, duration: 0.65, ease: ctx.EASE.move }, tName - 0.15);
  tl.to(stim.lineB, { autoAlpha: 0, duration: 0.3 }, tName - 0.1);
  tl.to(stim.star, { autoAlpha: 1, duration: 0.3 }, tName - 0.1);
  ctx.sfx('whoosh', tName - 0.15, { gain: 0.7 });
  const k1 = kicker(L, 'IT HAS A NAME', { y: 850 });
  const h3 = headline(L, 'COLOR\n*AFTERIMAGE*', { y: 985, size: 124 });
  fx.in(tl, k1, cue('name:called') - 0.1);
  fx.words(tl, h3, cue('name:color') - 0.1, { stagger: 0.16 });
  ctx.sfx('thud', cue('name:afterimage') - 0.05, { gain: 0.6 });

  // ---------------------------------------------------------- phase 7: tired cells, opposite color
  const tT = cue('tired');
  for (const n of [k1, h3]) fx.out(tl, n, tT - 0.22);
  tl.to(stim, { scale: 0.44, x: 290, y: 650, duration: 0.6, ease: ctx.EASE.move }, tT - 0.2);
  ctx.sfx('swish', tT - 0.2, { gain: 0.6 });
  const k2 = kicker(L, 'TIRED COLOR CELLS', { y: 400 });
  const ghost = panel(L, { x: 790, y: 650, w: AW * 0.44 });
  gsap.set(ghost.star, { autoAlpha: 0 });
  const lblL = label(L, 'STARED AT', { x: 290, y: 870, size: 46, color: C.paper, cls: 't-display' });
  const lblR = label(L, 'ON GRAY', { x: 790, y: 870, size: 46, color: C.paper, cls: 't-display' });
  const arr = arrow(over, 505, 650, 575, 650, { color: C.coral, width: 9, bend: 0 });
  gsap.set(arr, { autoAlpha: 0 });
  const orangeRings = tips(0).map(([px, py]) => pulseRing(over, 290 + px * 0.44, 650 + py * 0.44, C.sun));
  const lobe = Lobe(L, { x: 540, y: 1060, size: 210 });
  lobe.idle(ctx);
  fx.in(tl, k2, tT + 0.02);
  fx.in(tl, lblL, cue('tired:stared') - 0.1);
  orangeRings.forEach((c, i) => ringPulse(tl, c, cue('tired:orange') - 0.05 + i * 0.07));
  ctx.sfx('pop', cue('tired:orange') - 0.05, { gain: 0.6 });
  fx.in(tl, lobe, cue('tired:get') - 0.15, { from: 0.4 });
  lobe.look(-0.9, -0.7);
  lobe.squint(tl, cue('tired:tired'), 0.9);
  ctx.sfx('drop', cue('tired:tired') - 0.05, { gain: 0.5 });
  fx.in(tl, ghost, cue('tired:gray') - 0.1, { from: 0.85 });
  fx.in(tl, lblR, cue('tired:gray'));
  fx.fadeIn(tl, arr, cue('tired:gray') - 0.1, 0.2);
  lobe.lookTo(tl, cue('tired:gray'), 0.9, -0.7, 0.3);
  tl.to(ghost.blobsA, { autoAlpha: 1, duration: 0.5, ease: 'power1.out' }, cue('tired:blue') - 0.1);
  ctx.sfx('shimmer', cue('tired:blue') - 0.1, { gain: 0.6 });
  lobe.surprise(tl, cue('tired:blue'), 0.4);

  // ---------------------------------------------------------- phase 8: the brain spreads it to the edge
  const tS = cue('spread');
  for (const n of [k2, lblL, lblR, stim, ghost]) fx.out(tl, n, tS - 0.22);
  fx.fadeOut(tl, arr, tS - 0.22, 0.2);
  ctx.sfx('whoosh', tS - 0.2, { gain: 0.6 });
  const big = panel(L, { x: 540, y: 660, w: AW * 0.7 });
  gsap.set(big.star, { autoAlpha: 0 });
  gsap.set(big.lineA, { autoAlpha: 1 });
  gsap.set(big.fillA, { attr: { r: 0 } });
  const k3 = kicker(L, 'FAINT, BLURRY GHOST', { y: 330 });
  const edgeLbl = label(L, 'EDGE', { x: 905, y: 430, size: 50, color: C.sun, cls: 't-display' });
  const edgeArr = arrow(over, 880, 460, 790, 540, { color: C.sun, width: 8, bend: 0.2 });
  gsap.set(edgeArr, { autoAlpha: 0 });
  fx.in(tl, big, tS + 0.02, { from: 0.85 });
  fx.in(tl, k3, tS + 0.05);
  tl.to(big.blobsA, { autoAlpha: 1, duration: 0.5 }, cue('spread:ghost') - 0.1);
  tl.to(lobe, { x: 160, y: 1080, scale: 0.85, duration: 0.5, ease: ctx.EASE.move }, tS);
  lobe.lookTo(tl, tS + 0.3, 0.9, -0.8, 0.3);
  const tSp = cue('spread:spreads') - 0.1;
  tl.set(big.fillA, { autoAlpha: 1 }, tSp);
  tl.to(big.fillA, { attr: { r: RO + 10 }, duration: 1.0, ease: 'power2.out' }, tSp);
  tl.to(big.blobsA, { autoAlpha: 0.3, duration: 0.8 }, tSp + 0.3);
  ctx.sfx('wipe', tSp, { gain: 0.7 });
  lobe.blink(tl, tSp + 0.2);
  const tE = cue('spread:edge') - 0.1;
  tl.to(big.lineA, { attr: { stroke: C.sun, 'stroke-width': 12 }, duration: 0.18 }, tE);
  tl.to(big.lineA, { attr: { stroke: '#101114', 'stroke-width': 6 }, duration: 0.4 }, tE + 0.6);
  fx.in(tl, edgeLbl, tE); fx.fadeIn(tl, edgeArr, tE + 0.05, 0.2);
  ctx.sfx('thud', tE + 0.05, { gain: 0.7 });

  // ---------------------------------------------------------- phase 9: same ghost, different lines
  const tSt = cue('study');
  for (const n of [k3, edgeLbl]) fx.out(tl, n, tSt - 0.22);
  fx.fadeOut(tl, edgeArr, tSt - 0.22, 0.2);
  tl.to(big, { scale: 0.44 / 0.7, x: 290, y: 650, duration: 0.6, ease: ctx.EASE.move }, tSt - 0.2);
  tl.to(big.blobsA, { autoAlpha: 0, duration: 0.3 }, tSt - 0.2);
  ctx.sfx('swish', tSt - 0.2, { gain: 0.6 });
  const right = panel(L, { x: 790, y: 650, w: AW * 0.44 });
  gsap.set(right.star, { autoAlpha: 0 });
  gsap.set([right.lineB, right.fillB], { autoAlpha: 1 });
  const k4 = kicker(L, 'SAME GHOST · DIFFERENT LINES', { y: 400 });
  const lblA = label(L, 'THESE LINES', { x: 290, y: 870, size: 44, color: C.paper, cls: 't-display' });
  const lblB = label(L, 'THOSE LINES', { x: 790, y: 870, size: 44, color: C.paper, cls: 't-display' });
  fx.in(tl, k4, tSt + 0.05);
  fx.in(tl, lblA, cue('study:same') - 0.1);
  fx.in(tl, right, cue('study:changed') - 0.1, { from: 0.85 });
  ctx.sfx('pop', cue('study:changed') - 0.1, { gain: 0.6, pitch: 3 });
  fx.in(tl, lblB, cue('study:lines') - 0.1);
  tl.to(lobe, { x: 540, y: 1070, duration: 0.5, ease: ctx.EASE.move }, tSt);
  lobe.lookTo(tl, cue('study:same'), -0.9, -0.8, 0.3);
  lobe.lookTo(tl, cue('study:changed'), 0.9, -0.8, 0.3);
  lobe.surprise(tl, cue('study:lines'), 0.45);

  // ---------------------------------------------------------- phase 10: the line
  const tEdit = cue('edit');
  for (const n of [k4, lblA, lblB, big, right]) fx.out(tl, n, tEdit - 0.22);
  tl.to(lobe, { x: 540, y: 520, scale: 1.25, duration: 0.55, ease: ctx.EASE.move }, tEdit - 0.2);
  lobe.lookTo(tl, tEdit, 0, 0.7, 0.3);
  ctx.sfx('swish', tEdit - 0.2, { gain: 0.6 });
  const h4 = headline(L, 'YOUR EYES MAKE\nTHE COLOR.', { y: 800, size: 100, color: C.mute });
  const h5 = headline(L, 'YOUR BRAIN DECIDES\nWHERE IT *GOES.*', { y: 1060, size: 108 });
  fx.words(tl, h4, tEdit, { stagger: 0.08 });
  fx.words(tl, h5, cue('edit:Your#2') - 0.08, { stagger: 0.09 });
  ctx.sfx('thud', cue('edit:goes') - 0.05, { gain: 0.9 });
  lobe.blink(tl, cue('edit:goes') + 0.3);

  // ---------------------------------------------------------- loop back to frame 0
  const tLoop = cue('loop');
  for (const n of [h4, h5, lobe]) fx.out(tl, n, tLoop - 0.1);
  tl.set(stim, { x: CX, y: CY, scale: 0.6 }, tLoop - 0.05);
  tl.to(stim, { autoAlpha: 1, scale: 1, duration: 0.5, ease: 'power3.out' }, tLoop);
  tl.to(h1, { autoAlpha: 1, scale: 1, y: 250, duration: 0.3 }, tLoop + 0.2);
  tl.to(sub, { autoAlpha: 1, scale: 1, y: 338, duration: 0.3 }, tLoop + 0.25);
  tl.to([eyesArrow, eyesLbl], { autoAlpha: 1, duration: 0.25 }, END - 0.32);
  ctx.sfx('whoosh', tLoop - 0.05, { gain: 0.6 });
}
