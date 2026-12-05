// The blind spot (Mariotte, 1660s; Ramachandran 1992; Komatsu 2006). Format "try-it".
// Storyboard (stage x 70–1010, y 290–1200; captions ~1310):
//  1 hook/promise/stare  frame 0: "CLOSE YOUR LEFT EYE", aperture with a white cross (left) and a yellow dot (right),
//                        "eyes here" arrow to the cross; progress bar under the aperture while the viewer moves closer.
//  2 gap/broken/look     the dot turns into a gap in a vertical yellow line; captions quiet.
//  3 whole               headline "IT LOOKS WHOLE" (captions off).
//  4 name                stimulus shrinks up; kicker + "BLIND SPOT" + chip (Ramachandran 1992).
//  5 where               eye cross-section: retina sensors, optic nerve, light ray landing in the sensor gap.
//  6 fill/never          "what your eye sends": view with a dark hole; Lobe; brain paints it in; chip (Komatsu 2006).
//  7 edit                Lobe + "SOME OF WHAT YOU SEE WAS NEVER THERE" / "YOUR BRAIN PAINTED IT IN" (captions off).
//  8 loop                back to frame 0.
import { background, headline, label, kicker, chip, fx, canvas, arrow, Lobe, place, C, svg, clamp } from '/engine/js/kit.js';

export const tail = 0.3;
export const thumbAt = 0;
export const thumb = { line: 'THE YELLOW DOT\nWILL *VANISH*' };
export const captionPos = { y: 1310, yQuiet: 1290 };

const CX = 540, CY = 770;              // aperture centre
const AW = 900, AH = 600;              // aperture size
const CROSS_X = -350, DOT_X = 330;     // local x of the cross and the dot (710 px apart)
const GAP = 46, LINE_H = 282;          // half-gap and half-length of the line
const BLUE = '#5468FF';

function stimulus(parent) {
  const s = svg('svg', { width: AW, height: AH, viewBox: `${-AW / 2} ${-AH / 2} ${AW} ${AH}` });
  s.style.overflow = 'visible';
  s.appendChild(svg('rect', { x: -AW / 2 - 14, y: -AH / 2 - 14, width: AW + 28, height: AH + 28, rx: 58, fill: 'rgba(84,104,255,.18)' }));
  s.appendChild(svg('rect', { x: -AW / 2, y: -AH / 2, width: AW, height: AH, rx: 46, fill: '#04060F', stroke: C.line, 'stroke-width': 5 }));
  // fixation cross
  s.appendChild(svg('path', { d: `M${CROSS_X - 34} 0H${CROSS_X + 34}M${CROSS_X} -34V34`, stroke: C.paper, 'stroke-width': 12, 'stroke-linecap': 'round', fill: 'none' }));
  // the line with a gap (hidden at first)
  const lineA = svg('path', { d: `M${DOT_X} ${-LINE_H}V${-GAP}`, stroke: C.sun, 'stroke-width': 14, 'stroke-linecap': 'round', fill: 'none' });
  const lineB = svg('path', { d: `M${DOT_X} ${LINE_H}V${GAP}`, stroke: C.sun, 'stroke-width': 14, 'stroke-linecap': 'round', fill: 'none' });
  const line = svg('g', {}, [lineA, lineB]);
  s.appendChild(line);
  const dot = svg('circle', { cx: DOT_X, cy: 0, r: 30, fill: C.sun });
  s.appendChild(dot);
  parent.appendChild(s); place(s, CX, CY);
  s.line = line; s.lineA = lineA; s.lineB = lineB; s.dot = dot;
  return s;
}

function pulseRings(svgRoot, x, y, color = C.sun) {
  const c = svg('circle', { cx: x, cy: y, r: 20, fill: 'none', stroke: color, 'stroke-width': 7, opacity: 0 });
  svgRoot.appendChild(c); return c;
}
function ringPulse(tl, c, at, { r1 = 40, r2 = 110, dur = 0.55 } = {}) {
  tl.fromTo(c, { attr: { r: r1 }, opacity: 0.95 }, { attr: { r: r2 }, opacity: 0, duration: dur, ease: 'power2.out', immediateRender: false }, at);
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  const END = ctx.dur + tail;
  background(ctx, { glowA: C.violet, glowB: C.cyan });
  const L = ctx.layer('main', 10);
  const over = canvas(ctx.layer('overlay', 20));

  // ---------------------------------------------------------- phase 1: the test (frame 0)
  const stim = stimulus(L);
  gsap.set(stim.line, { autoAlpha: 0 });
  const h1 = headline(L, 'CLOSE YOUR *LEFT* EYE', { y: 262, size: 92 });
  const sub = label(L, 'stare at the cross with your right', { y: 372, size: 44, color: C.mute });
  const eyesLbl = label(L, 'eyes here', { x: 330, y: 1150, size: 46, color: C.coral, cls: 't-display' });
  const eyesArrow = arrow(over, 300, 1112, CX + CROSS_X + 6, CY + 52, { color: C.coral, width: 11, bend: -0.2 });
  const dotRing = pulseRings(over, CX + DOT_X, CY);

  // progress bar while the viewer brings the phone closer
  const BX0 = CX - AW / 2 + 40, BX1 = CX + AW / 2 - 40, BY = CY + AH / 2 + 50;
  const track = svg('line', { x1: BX0, y1: BY, x2: BX1, y2: BY, stroke: 'rgba(244,241,234,.14)', 'stroke-width': 8, 'stroke-linecap': 'round', opacity: 0 });
  const bar = svg('line', { x1: BX0, y1: BY, x2: BX0, y2: BY, stroke: C.paper, 'stroke-width': 8, 'stroke-linecap': 'round', opacity: 0 });
  over.appendChild(track); over.appendChild(bar);
  const tBar0 = cue('promise:closer'), tBar1 = cue('whole');
  ctx.onFrame((t) => {
    const p = clamp((t - tBar0) / (tBar1 - tBar0));
    const o = (clamp((t - tBar0) * 4) * clamp((tBar1 + 0.4 - t) * 3)).toFixed(3);
    bar.setAttribute('x2', (BX0 + (BX1 - BX0) * p).toFixed(1));
    bar.setAttribute('opacity', (0.55 * o).toFixed(3)); track.setAttribute('opacity', o);
  });

  tl.to([eyesArrow, eyesLbl], { autoAlpha: 0, duration: 0.3 }, cue('promise') - 0.15);
  ringPulse(tl, dotRing, cue('promise:yellow') - 0.05);
  ctx.sfx('pop', cue('promise:yellow') - 0.05, { gain: 0.7 });
  ctx.sfx('rise', cue('gap') - 3.0, { gain: 0.8 });

  // ---------------------------------------------------------- phase 2: the dot becomes a gap in a line
  const tLine = cue('gap:Now') - 0.05;
  tl.to(stim.dot, { autoAlpha: 0, scale: 0.2, transformOrigin: '50% 50%', duration: 0.3, ease: 'power2.in' }, tLine);
  tl.set(stim.line, { autoAlpha: 1 }, tLine + 0.1);
  fx.draw(tl, stim.lineA, tLine + 0.1, 0.45);
  fx.draw(tl, stim.lineB, tLine + 0.1, 0.45);
  ctx.sfx('swish', tLine, { gain: 0.6 });
  const h1b = headline(L, 'DOES IT LOOK *BROKEN?*', { y: 262, size: 92 });
  gsap.set(h1b, { autoAlpha: 0 });
  fx.out(tl, h1, cue('broken') - 0.15); fx.out(tl, sub, cue('broken') - 0.15);
  fx.words(tl, h1b, cue('broken') - 0.1);

  // ---------------------------------------------------------- phase 3: it looks whole
  const h2 = headline(L, 'IT LOOKS *WHOLE*', { y: 262, size: 104 });
  gsap.set(h2, { autoAlpha: 0 });
  fx.out(tl, h1b, cue('whole') - 0.15);
  fx.words(tl, h2, cue('whole:looks') - 0.1);
  ctx.sfx('thud', cue('whole:whole') - 0.05, { gain: 0.8 });

  // ---------------------------------------------------------- phase 4: the name
  const tName = cue('name');
  fx.out(tl, h2, tName - 0.2);
  const SC = 0.55, SY = 560;
  tl.to(stim, { scale: SC, y: SY, duration: 0.65, ease: ctx.EASE.move }, tName - 0.15);
  ctx.sfx('whoosh', tName - 0.15, { gain: 0.7 });
  const gapRing = pulseRings(over, CX + DOT_X * SC, SY);
  const k1 = kicker(L, 'YOU JUST FOUND YOUR', { y: 818 });
  const h3 = headline(L, 'BLIND *SPOT*', { y: 940, size: 150 });
  const c1 = chip(L, 'Ramachandran · Scientific American · 1992', { y: 1150 });
  fx.in(tl, k1, cue('name:found') - 0.1);
  fx.words(tl, h3, cue('name:blind') - 0.1, { stagger: 0.14 });
  ringPulse(tl, gapRing, cue('name:blind') + 0.2, { r1: 24, r2: 80 });
  fx.in(tl, c1, cue('name:Every') - 0.15);
  ctx.sfx('thud', cue('name:blind') - 0.05, { gain: 0.6 });
  ctx.sfx('tick', cue('name:Every') - 0.15, { gain: 0.8 });

  // ---------------------------------------------------------- phase 5: inside the eye
  const tWhere = cue('where');
  for (const n of [k1, h3, c1, stim]) fx.out(tl, n, tWhere - 0.22);
  ctx.sfx('swish', tWhere - 0.2, { gain: 0.6 });
  const EX = 470, EY = 740, ER = 270;
  const eye = svg('svg', { width: 1000, height: 800, viewBox: '-500 -400 1000 800' });
  eye.style.overflow = 'visible';
  const NA = 22 * Math.PI / 180;                                    // where the nerve leaves (angle on the eyeball)
  const nx = Math.cos(NA) * ER, ny = Math.sin(NA) * ER;
  const nerve = svg('path', { d: `M${nx - 30} ${ny} C${nx + 90} ${ny + 20} ${nx + 150} ${ny + 90} ${nx + 190} ${ny + 190}`, stroke: '#3A4680', 'stroke-width': 74, 'stroke-linecap': 'round', fill: 'none' });
  eye.appendChild(nerve);
  eye.appendChild(svg('circle', { cx: 0, cy: 0, r: ER, fill: C.ink3, stroke: '#4A5590', 'stroke-width': 6 }));
  eye.appendChild(svg('ellipse', { cx: -ER + 6, cy: 0, rx: 46, ry: 118, fill: C.ink3, stroke: '#4A5590', 'stroke-width': 6 }));
  eye.appendChild(svg('rect', { x: -ER + 4, y: -112, width: 50, height: 224, fill: C.ink3 }));
  eye.appendChild(svg('ellipse', { cx: -ER + 74, cy: 0, rx: 30, ry: 76, fill: C.cyan, opacity: 0.55 }));
  const sensors = svg('g', { fill: C.sun });
  for (let a = -118; a <= 118; a += 7) {
    if (Math.abs(a - 22) < 11) continue;
    const r = a * Math.PI / 180;
    sensors.appendChild(svg('circle', { cx: (Math.cos(r) * (ER - 18)).toFixed(1), cy: (Math.sin(r) * (ER - 18)).toFixed(1), r: 7.5 }));
  }
  eye.appendChild(sensors);
  const disc = svg('circle', { cx: nx - 18, cy: ny - 7, r: 30, fill: 'none', stroke: C.coral, 'stroke-width': 7, opacity: 0 });
  eye.appendChild(disc);
  const ray = svg('path', { d: `M-390 -60 L${-ER + 74} -8 L${nx - 22} ${ny - 8}`, stroke: C.sun, 'stroke-width': 7, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', fill: 'none', opacity: 0.9 });
  eye.appendChild(ray);
  L.appendChild(eye); place(eye, EX, EY);
  const k2 = kicker(L, 'INSIDE YOUR EYE', { y: 372 });
  const nerveLbl = label(L, 'OPTIC NERVE', { x: 830, y: 1150, size: 46, color: C.cyan, cls: 't-display' });
  const noLbl = label(L, 'NO LIGHT\nSENSORS', { x: 860, y: 470, size: 48, color: C.coral, cls: 't-display' });
  const noArrow = arrow(over, 850, 540, EX + nx - 30, EY + ny - 40, { color: C.coral, width: 9, bend: 0.15 });
  fx.in(tl, k2, tWhere + 0.05);
  fx.in(tl, eye, tWhere + 0.05, { from: 0.85 });
  ctx.sfx('pop', tWhere + 0.05, { gain: 0.6 });
  fx.in(tl, nerveLbl, cue('where:optic') - 0.1);
  fx.pulse(tl, nerve, cue('where:leaves') - 0.05, { scale: 1.04 });
  ctx.sfx('pop', cue('where:optic') - 0.1, { gain: 0.5, pitch: 3 });
  fx.draw(tl, ray, cue('where:leaves') + 0.15, 0.6);
  ctx.sfx('swish', cue('where:leaves') + 0.15, { gain: 0.5 });
  const tNo = cue('where:no') - 0.1;
  fx.in(tl, noLbl, tNo); fx.fadeIn(tl, noArrow, tNo + 0.05, 0.2);
  tl.fromTo(disc, { attr: { r: 26 }, opacity: 0 }, { attr: { r: 40 }, opacity: 1, duration: 0.3, ease: 'back.out(2)', immediateRender: false }, tNo + 0.1);
  ctx.sfx('ding', tNo + 0.1, { gain: 0.7 });

  // ---------------------------------------------------------- phase 6: the brain fills it in
  const tFill = cue('fill');
  for (const n of [k2, eye, nerveLbl, noLbl]) fx.out(tl, n, tFill - 0.22);
  fx.fadeOut(tl, noArrow, tFill - 0.22, 0.2);
  ctx.sfx('whoosh', tFill - 0.2, { gain: 0.7 });
  const VX = 570, VY = 720, VR = 290, HOLE = 108;
  const view = svg('svg', { width: 2 * VR + 60, height: 2 * VR + 60, viewBox: `${-VR - 30} ${-VR - 30} ${2 * VR + 60} ${2 * VR + 60}` });
  view.style.overflow = 'visible';
  const brush = svg('path', { d: `M-150 -70 C-60 -150 40 -40 150 -110 M150 -110 C60 -10 -60 40 -150 20 M-150 20 C-40 60 60 120 150 90`, fill: 'none', stroke: '#fff', 'stroke-width': 120, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  view.appendChild(svg('defs', {}, [
    svg('clipPath', { id: 'viewclip' }, [svg('circle', { cx: 0, cy: 0, r: VR - 6 })]),
    svg('mask', { id: 'paintmask', maskUnits: 'userSpaceOnUse', x: -VR, y: -VR, width: 2 * VR, height: 2 * VR }, [brush]),
  ]));
  const content = () => {
    const g = svg('g', {});
    g.appendChild(svg('rect', { x: -VR, y: -VR, width: 2 * VR, height: 2 * VR, fill: '#04060F' }));
    const crosses = svg('g', { stroke: BLUE, 'stroke-width': 9, 'stroke-linecap': 'round', fill: 'none' });
    for (let j = -3; j <= 3; j++) for (let i = -3; i <= 3; i++) {
      const px = i * 96 + (j % 2 ? 48 : 0), py = j * 92;
      if (Math.abs(px) < 30) continue;
      crosses.appendChild(svg('path', { d: `M${px - 18} ${py}H${px + 18}M${px} ${py - 18}V${py + 18}` }));
    }
    g.appendChild(crosses);
    g.appendChild(svg('path', { d: `M0 ${-VR}V${VR}`, stroke: C.sun, 'stroke-width': 16, fill: 'none' }));
    return g;
  };
  view.appendChild(svg('circle', { cx: 0, cy: 0, r: VR + 20, fill: C.ink3, stroke: C.line, 'stroke-width': 5 }));
  const hole = svg('circle', { cx: 0, cy: 0, r: HOLE, fill: '#000', stroke: C.coral, 'stroke-width': 6, 'stroke-dasharray': '14 12' });
  const painted = svg('g', { mask: 'url(#paintmask)' }, [content()]);
  const seg = svg('path', { d: `M0 ${-HOLE}V${HOLE}`, stroke: C.sun, 'stroke-width': 16, fill: 'none', opacity: 0 });
  view.appendChild(svg('g', { 'clip-path': 'url(#viewclip)' }, [content(), hole, painted, seg]));
  L.appendChild(view); place(view, VX, VY);
  const k3 = kicker(L, 'WHAT YOUR EYE SENDS', { y: 372 });
  const k4 = kicker(L, 'WHAT YOU SEE', { y: 372, color: C.sun });
  const c2 = chip(L, 'Komatsu · Nature Reviews Neuroscience · 2006', { y: 1172, tag: 'REVIEW' });
  const lobe = Lobe(L, { x: 190, y: 1020, size: 200 });
  lobe.idle(ctx);
  fx.in(tl, k3, tFill + 0.05); fx.in(tl, view, tFill + 0.1, { from: 0.85 });
  fx.in(tl, lobe, tFill + 0.2, { from: 0.4 });
  ctx.sfx('pop', tFill + 0.2, { gain: 0.6 });
  lobe.look(0.9, -0.7);
  lobe.squint(tl, cue('fill:dark'), 0.6);
  const tPaint = cue('fill:fills') - 0.05;
  gsap.set(brush, { strokeDasharray: 1, strokeDashoffset: 1 }); brush.setAttribute('pathLength', 1);
  tl.to(brush, { strokeDashoffset: 0, duration: 0.7, ease: 'power2.inOut' }, tPaint);
  tl.set(hole, { autoAlpha: 0 }, tPaint + 0.72);
  ctx.sfx('wipe', tPaint, { gain: 0.9 });
  lobe.surprise(tl, tPaint + 0.5, 0.5);
  fx.out(tl, k3, tPaint + 0.3); fx.in(tl, k4, tPaint + 0.4);
  fx.in(tl, c2, cue('fill:fills') + 0.1); ctx.sfx('tick', cue('fill:fills') + 0.1, { gain: 0.8 });
  const segRing = pulseRings(over, VX, VY);
  const tNever = cue('never:never') - 0.1;
  tl.to(seg, { opacity: 1, duration: 0.15 }, tNever);
  tl.to(seg, { opacity: 0, duration: 0.4 }, tNever + 0.7);
  ringPulse(tl, segRing, tNever, { r1: 60, r2: 170 });
  ctx.sfx('ding', tNever, { gain: 0.6 });
  lobe.lookTo(tl, tNever, 1, -0.2, 0.25);

  // ---------------------------------------------------------- phase 7: the line
  const tEdit = cue('edit');
  for (const n of [k4, view, c2]) fx.out(tl, n, tEdit - 0.22);
  tl.to(lobe, { x: 540, y: 520, scale: 1.25, duration: 0.55, ease: ctx.EASE.move }, tEdit - 0.2);
  lobe.lookTo(tl, tEdit, 0, 0.7, 0.3);
  ctx.sfx('swish', tEdit - 0.2, { gain: 0.6 });
  const h4 = headline(L, 'SOME OF WHAT YOU SEE\nWAS NEVER THERE.', { y: 800, size: 86, color: C.mute });
  const h5 = headline(L, 'YOUR BRAIN\n*PAINTED* IT IN.', { y: 1050, size: 120 });
  fx.words(tl, h4, tEdit, { stagger: 0.08 });
  fx.words(tl, h5, cue('edit:Your') - 0.08, { stagger: 0.1 });
  ctx.sfx('thud', cue('edit:painted') - 0.05, { gain: 0.9 });
  lobe.blink(tl, cue('edit:painted') + 0.3);

  // ---------------------------------------------------------- loop back to frame 0
  const tLoop = cue('loop');
  for (const n of [h4, h5, lobe]) fx.out(tl, n, tLoop - 0.1);
  tl.set(stim.line, { autoAlpha: 0 }, tLoop - 0.05);
  tl.set(stim.dot, { autoAlpha: 1, scale: 1 }, tLoop - 0.05);
  tl.set(stim, { x: CX, y: CY, scale: 0.6 }, tLoop - 0.05);
  tl.to(stim, { autoAlpha: 1, scale: 1, duration: 0.5, ease: 'power3.out' }, tLoop);
  tl.to(h1, { autoAlpha: 1, scale: 1, y: 262, duration: 0.3 }, tLoop + 0.25);
  tl.to(sub, { autoAlpha: 1, scale: 1, y: 372, duration: 0.3 }, tLoop + 0.3);
  tl.to([eyesArrow, eyesLbl], { autoAlpha: 1, duration: 0.25 }, END - 0.32);
  ctx.sfx('whoosh', tLoop - 0.05, { gain: 0.6 });
}
