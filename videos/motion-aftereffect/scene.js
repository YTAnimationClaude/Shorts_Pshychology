// Motion aftereffect (waterfall illusion). Format "try-it".
// Storyboard (stage x 70–1010, y 290–1200; captions ~1300):
//  1 hook            frame 0: "YOUR EYES WILL SEE A STILL PICTURE MOVE"; a two-arm spiral in a dark aperture,
//                    already turning so its bands pour outward; yellow fixation dot in the middle.
//  2 stare/flow      headline -> "STARE AT THE YELLOW DOT"; "eyes here" arrow; progress arc around the aperture.
//  3 hold/almost     only the spiral moves; captions quiet.
//  4 now             the spiral stops dead (the viewer sees it shrink). Headline gone, nothing else moves.
//  5 still           "NOTHING IS MOVING" (captions off).
//  6 name            aperture shrinks up; kicker + "MOTION AFTEREFFECT"; "aka the waterfall illusion".
//  7 cells           two tiles: OUTWARD cell (arrows out) and INWARD cell (arrows in); Lobe enters.
//  8 balance         a meter in each tile at the same level, "=" between them.
//  9 tired           the outward meter drains, tile dims, "TIRED"; Lobe squints.
// 10 wins            "=" becomes "<", inward meter lights up "WINS"; then a still spiral with arrows sinking inward.
// 11 edit            Lobe + "YOU DON'T SEE MOTION." / "YOU SEE WHICH CELLS ARE SHOUTING LOUDEST." (captions off).
// 12 loop            back to frame 0 (spiral turning, phase matched at the end).
import { background, headline, label, kicker, fx, canvas, arrow, Lobe, place, C, svg, clamp } from '/engine/js/kit.js';

export const tail = 0.3;
export const thumbAt = 0;
export const thumb = { line: 'THIS STILL SPIRAL\nWILL *MOVE*' };
export const captionPos = { y: 1300, yQuiet: 1290 };

const CX = 540, CY = 790, R = 400;
const OMEGA = 190;                       // deg/s; two arms, so any point changes light/dark about once a second
const A = 24;                            // spiral growth per radian (band pair spacing = PI * A)
const DARK = '#04060F';

let uid = 0;
function spiralPath(phase0) {
  const pts = [];
  const tMax = (R + 80) / A;
  for (let th = 0; th <= tMax; th += 0.04) {
    const r = A * th, a = th + phase0;
    pts.push(`${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`);
  }
  return 'M' + pts.join('L');
}

// the stimulus: dark disc, two-arm spiral (rotating group), fixation dot
function stimulus(parent, { x, y, r = R }) {
  const id = 'sp' + (uid++);
  const s = svg('svg', { width: 2 * r, height: 2 * r, viewBox: `${-R} ${-R} ${2 * R} ${2 * R}` });
  s.style.overflow = 'visible';
  s.appendChild(svg('defs', {}, [svg('clipPath', { id }, [svg('circle', { cx: 0, cy: 0, r: R - 4 })])]));
  s.appendChild(svg('circle', { cx: 0, cy: 0, r: R + 70, fill: 'url(#halo)' }));
  s.appendChild(svg('circle', { cx: 0, cy: 0, r: R, fill: DARK }));
  const spin = svg('g', { fill: 'none', stroke: C.paper, 'stroke-width': (Math.PI * A / 2).toFixed(1), 'stroke-linecap': 'round' }, [
    svg('path', { d: spiralPath(0) }), svg('path', { d: spiralPath(Math.PI) }),
  ]);
  s.appendChild(svg('g', { 'clip-path': `url(#${id})` }, [spin]));
  s.appendChild(svg('circle', { cx: 0, cy: 0, r: R, fill: 'none', stroke: C.line, 'stroke-width': 5 }));
  s.appendChild(svg('circle', { cx: 0, cy: 0, r: 30, fill: DARK }));
  const fixRing = svg('circle', { cx: 0, cy: 0, r: 22, fill: 'none', stroke: C.sun, 'stroke-width': 4, opacity: 0.55 });
  s.appendChild(fixRing);
  s.appendChild(svg('circle', { cx: 0, cy: 0, r: 13, fill: C.sun }));
  parent.appendChild(s); place(s, x, y);
  s.spin = spin; s.fixRing = fixRing;
  s.setAngle = (deg) => spin.setAttribute('transform', `rotate(${deg.toFixed(3)})`);
  return s;
}

// a direction cell: tile with a hub and four arrows (out or in) and a level meter
function cellTile(parent, { x, y, dir }) {
  const W = 400, H = 440;
  const s = svg('svg', { width: W, height: H, viewBox: `${-W / 2} ${-H / 2} ${W} ${H}` });
  s.style.overflow = 'visible';
  const bg = svg('rect', { x: -W / 2, y: -H / 2, width: W, height: H, rx: 44, fill: C.ink3, stroke: C.line, 'stroke-width': 4 });
  s.appendChild(bg);
  const icon = svg('g', { transform: 'translate(0 -60)' });
  icon.appendChild(svg('circle', { cx: 0, cy: 0, r: 26, fill: C.paper, opacity: 0.25 }));
  const arrows = svg('g', { fill: 'none', stroke: C.cyan, 'stroke-width': 12, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  for (let k = 0; k < 4; k++) {
    const g = svg('g', { transform: `rotate(${k * 90 + 45})` });
    if (dir === 'out') g.appendChild(svg('path', { d: 'M48 0 L118 0 M96 -20 L120 0 L96 20' }));
    else g.appendChild(svg('path', { d: 'M126 0 L52 0 M74 -20 L50 0 L74 20' }));
    arrows.appendChild(g);
  }
  icon.appendChild(arrows);
  s.appendChild(icon);
  const MW = 300, MY = 140;
  const track = svg('rect', { x: -MW / 2, y: MY - 14, width: MW, height: 28, rx: 14, fill: 'rgba(244,241,234,.12)' });
  const fill = svg('rect', { x: -MW / 2, y: MY - 14, width: MW * 0.6, height: 28, rx: 14, fill: C.paper });
  const meter = svg('g', {}, [track, fill]);
  s.appendChild(meter);
  parent.appendChild(s); place(s, x, y);
  gsap.set(meter, { autoAlpha: 0 });
  Object.assign(s, { arrows, meter, fill, bg, MW });
  return s;
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  const END = ctx.dur + tail;
  document.body.appendChild(svg('svg', { width: 0, height: 0, style: 'position:absolute' }, [svg('defs', {}, [svg('radialGradient', { id: 'halo' }, [svg('stop', { offset: '80%', 'stop-color': '#5468FF', 'stop-opacity': 0.34 }), svg('stop', { offset: '100%', 'stop-color': '#5468FF', 'stop-opacity': 0 })])])]));
  background(ctx, { glowA: C.violet, glowB: C.cyan });
  const L = ctx.layer('main', 10);
  const over = canvas(ctx.layer('overlay', 20));

  // ---------------------------------------------------------- rotation: turns from frame 0, stops dead on "Now",
  // turns again from the loop beat, landing exactly on the frame-0 angle at END.
  const tStop = cue('now') - 0.05, tLoop = cue('loop');
  const theta = (t) => t < tStop ? -OMEGA * t : t < tLoop - 0.2 ? -OMEGA * tStop : -OMEGA * (t - END);

  // ---------------------------------------------------------- phase 1: hook (frame 0)
  const stim = stimulus(L, { x: CX, y: CY });
  const h0 = headline(L, 'YOUR EYES WILL SEE A\n*STILL* PICTURE MOVE', { y: 262, size: 84 });
  const h1 = headline(L, 'STARE AT THE *YELLOW* *DOT*', { y: 262, size: 88 });
  gsap.set(h1, { autoAlpha: 0 });
  const eyesLbl = label(L, 'eyes here', { x: 880, y: 430, size: 46, color: C.coral, cls: 't-display' });
  Object.assign(eyesLbl.style, { background: C.ink, padding: '4px 22px 8px', borderRadius: '30px' });
  const eyesArrow = arrow(over, 840, 470, CX + 34, CY - 34, { color: C.coral, width: 11, bend: 0.2 });
  gsap.set([eyesLbl, eyesArrow], { autoAlpha: 0 });

  // progress arc around the aperture while the viewer stares
  const PR = R + 22, circ = 2 * Math.PI * PR;
  const arc = svg('circle', { cx: CX, cy: CY, r: PR, fill: 'none', stroke: C.paper, 'stroke-width': 6, 'stroke-linecap': 'round', 'stroke-dasharray': circ, 'stroke-dashoffset': circ, opacity: 0, transform: `rotate(-90 ${CX} ${CY})` });
  over.appendChild(arc);
  const tArc0 = cue('stare:Stare'), tArc1 = tStop;

  let stillSpiral = null;
  ctx.onFrame((t) => {
    arc.setAttribute('stroke-dashoffset', (circ * (1 - clamp((t - tArc0) / (tArc1 - tArc0)))).toFixed(1));
    arc.setAttribute('opacity', (0.55 * clamp((t - tArc0) * 4) * clamp((tArc1 + 0.25 - t) * 4)).toFixed(3));
    stim.setAngle(theta(t));
    stim.fixRing.setAttribute('r', (22 + 4 * Math.sin(t * 3.2)).toFixed(2));
    if (stillSpiral) stillSpiral.tick(t);
  });

  const tStare = cue('stare') - 0.1;
  fx.out(tl, h0, tStare - 0.12);
  fx.words(tl, h1, tStare);
  fx.in(tl, eyesLbl, cue('stare:yellow') - 0.1);
  fx.fadeIn(tl, eyesArrow, cue('stare:yellow') - 0.05, 0.2);
  ctx.sfx('pop', cue('stare:yellow') - 0.1, { gain: 0.6 });
  tl.to([eyesArrow, eyesLbl], { autoAlpha: 0, duration: 0.3 }, cue('flow') - 0.15);
  ctx.sfx('rise', tStop - 3.0, { gain: 0.7 });

  // ---------------------------------------------------------- phase 2: it stops
  fx.out(tl, h1, tStop - 0.15);
  ctx.sfx('swish', tStop, { gain: 0.45 });

  // ---------------------------------------------------------- phase 3: nothing is moving
  const hN = headline(L, 'NOTHING IS *MOVING*', { y: 262, size: 96 });
  gsap.set(hN, { autoAlpha: 0 });
  fx.words(tl, hN, cue('still') - 0.08);
  ctx.sfx('thud', cue('still:moving') - 0.05, { gain: 0.7 });

  // ---------------------------------------------------------- phase 4: the name
  const tName = cue('name');
  fx.out(tl, hN, tName - 0.2);
  tl.to(stim, { scale: 0.55, y: 560, duration: 0.65, ease: ctx.EASE.move }, tName - 0.15);
  ctx.sfx('whoosh', tName - 0.15, { gain: 0.7 });
  const k1 = kicker(L, 'IT HAS A NAME', { y: 846 });
  const h3 = headline(L, 'MOTION\n*AFTEREFFECT*', { y: 982, size: 122 });
  const aka = label(L, 'aka the waterfall illusion', { y: 1140, size: 46, color: C.cyan });
  fx.in(tl, k1, cue('name:called') - 0.1);
  fx.words(tl, h3, cue('name:motion') - 0.1, { stagger: 0.16 });
  ctx.sfx('thud', cue('name:aftereffect') - 0.05, { gain: 0.6 });
  fx.in(tl, aka, cue('name:waterfall') - 0.12);
  ctx.sfx('pop', cue('name:waterfall') - 0.12, { gain: 0.5 });

  // ---------------------------------------------------------- phase 5: direction cells
  const tC = cue('cells');
  for (const n of [k1, h3, aka, stim]) fx.out(tl, n, tC - 0.22);
  ctx.sfx('swish', tC - 0.2, { gain: 0.6 });
  const k2 = kicker(L, 'MOTION CELLS', { y: 360 });
  const outT = cellTile(L, { x: 300, y: 650, dir: 'out' });
  const inT = cellTile(L, { x: 780, y: 650, dir: 'in' });
  const lblOut = label(L, 'OUTWARD', { x: 300, y: 470, size: 48, color: C.paper, cls: 't-display' });
  const lblIn = label(L, 'INWARD', { x: 780, y: 470, size: 48, color: C.paper, cls: 't-display' });
  const lobe = Lobe(L, { x: 540, y: 1070, size: 220 });
  lobe.idle(ctx);
  fx.in(tl, k2, tC + 0.02);
  fx.in(tl, lobe, cue('cells:cells') - 0.15, { from: 0.4 });
  ctx.sfx('pop', cue('cells:cells') - 0.15, { gain: 0.6 });
  lobe.look(0, -0.8);
  fx.in(tl, outT, cue('cells:one') - 0.1, { from: 0.85 });
  fx.in(tl, lblOut, cue('cells:one') - 0.02);
  lobe.lookTo(tl, cue('cells:one'), -0.9, -0.8, 0.3);
  fx.in(tl, inT, cue('cells:direction') - 0.1, { from: 0.85 });
  fx.in(tl, lblIn, cue('cells:direction') - 0.02);
  ctx.sfx('pop', cue('cells:direction') - 0.1, { gain: 0.6, pitch: 3 });
  lobe.lookTo(tl, cue('cells:direction'), 0.9, -0.8, 0.3);
  // arrows breathe in their own direction so the tiles read as "out" and "in"
  ctx.onFrame((t) => {
    const k = ((t * 1.4) % 1);
    const sc = (d) => d === 'out' ? 0.88 + 0.16 * k : 1.04 - 0.16 * k;
    outT.arrows.setAttribute('transform', `scale(${sc('out').toFixed(3)})`);
    inT.arrows.setAttribute('transform', `scale(${sc('in').toFixed(3)})`);
  });

  // ---------------------------------------------------------- phase 6: balance
  const tB = cue('balance');
  const eq = headline(L, '=', { x: 540, y: 650, size: 130, color: C.sun });
  const lt = headline(L, '<', { x: 540, y: 650, size: 130, color: C.sun });
  gsap.set([eq, lt], { autoAlpha: 0 });
  fx.fadeIn(tl, outT.meter, cue('balance:outward') - 0.1, 0.25);
  fx.fadeIn(tl, inT.meter, cue('balance:inward') - 0.1, 0.25);
  ctx.sfx('tick', cue('balance:outward') - 0.1, { gain: 0.6 });
  ctx.sfx('tick', cue('balance:inward') - 0.1, { gain: 0.6 });
  fx.in(tl, eq, cue('balance:balance') - 0.1);
  ctx.sfx('pop', cue('balance:balance') - 0.1, { gain: 0.6 });
  lobe.lookTo(tl, tB, 0, -0.9, 0.3);
  lobe.blink(tl, cue('balance:balance') + 0.2);

  // ---------------------------------------------------------- phase 7: the outward cells tire
  const tT = cue('tired:tires') - 0.1;
  const tiredLbl = label(L, 'TIRED', { x: 300, y: 910, size: 50, color: C.coral, cls: 't-display' });
  lobe.lookTo(tl, cue('tired:outward') - 0.1, -0.9, -0.8, 0.3);
  fx.pulse(tl, outT, cue('tired:outward') - 0.1, { scale: 1.06 });
  tl.to(outT.fill, { attr: { width: outT.MW * 0.16 }, fill: C.mute, duration: 0.9, ease: 'power2.inOut' }, tT);
  tl.to(outT.arrows, { attr: { stroke: C.mute }, duration: 0.6 }, tT);
  tl.to(outT, { opacity: 0.6, duration: 0.6 }, tT + 0.3);
  fx.in(tl, tiredLbl, tT + 0.1);
  ctx.sfx('drop', tT, { gain: 0.6 });
  lobe.squint(tl, tT + 0.1, 0.9);

  // ---------------------------------------------------------- phase 8: inward wins, the still spiral sinks
  const tW = cue('wins:inward') - 0.1;
  const winLbl = label(L, 'WINS', { x: 780, y: 910, size: 50, color: C.sun, cls: 't-display' });
  fx.out(tl, eq, tW - 0.1);
  fx.in(tl, lt, tW);
  tl.to(inT.fill, { fill: C.sun, duration: 0.25 }, tW);
  tl.to(inT.arrows, { attr: { stroke: C.sun }, duration: 0.25 }, tW);
  fx.pulse(tl, inT, tW + 0.05, { scale: 1.08 });
  fx.in(tl, winLbl, tW + 0.05);
  ctx.sfx('ding', tW, { gain: 0.7 });
  lobe.lookTo(tl, tW, 0.9, -0.8, 0.3);
  lobe.surprise(tl, tW + 0.1, 0.4);

  const tSk = cue('wins:still') - 0.15;
  for (const n of [k2, outT, inT, lblOut, lblIn, tiredLbl, winLbl, lt]) fx.out(tl, n, tSk - 0.12);
  ctx.sfx('whoosh', tSk - 0.1, { gain: 0.6 });
  const mini = stimulus(L, { x: 540, y: 640, r: R * 0.72 });
  mini.setAngle(-OMEGA * tStop);
  const kS = kicker(L, 'STILL PICTURE', { y: 300, color: C.sun });
  // inward chevrons drifting toward the centre: what the viewer felt, drawn on top of the still spiral
  const chev = svg('g', { fill: 'none', stroke: C.coral, 'stroke-width': 14, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  const chevs = [];
  for (let k = 0; k < 4; k++) { const g = svg('g'); g.appendChild(svg('path', { d: 'M-34 -30 L0 0 L-34 30' })); chev.appendChild(g); chevs.push([g, k * 90 + 45]); }
  over.appendChild(chev);
  gsap.set(chev, { autoAlpha: 0 });
  stillSpiral = { tick: (t) => {
    const u = ((t - tSk) * 0.9) % 1;
    const rr = 330 - 200 * (u < 0 ? 0 : u);
    for (const [g, a] of chevs) {
      const rad = a * Math.PI / 180;
      g.setAttribute('transform', `translate(${(540 + Math.cos(rad) * rr).toFixed(1)} ${(640 + Math.sin(rad) * rr).toFixed(1)}) rotate(${a + 180})`);
    }
  } };
  fx.in(tl, mini, tSk, { from: 0.85 });
  fx.in(tl, kS, tSk + 0.05);
  fx.fadeIn(tl, chev, cue('wins:sink') - 0.15, 0.2);
  ctx.sfx('shimmer', cue('wins:sink') - 0.1, { gain: 0.6 });
  tl.to(lobe, { x: 540, y: 1100, duration: 0.4, ease: ctx.EASE.move }, tSk);
  lobe.lookTo(tl, tSk + 0.2, 0, -1, 0.3);

  // ---------------------------------------------------------- phase 9: the line
  const tEdit = cue('edit');
  for (const n of [mini, kS]) fx.out(tl, n, tEdit - 0.22);
  fx.fadeOut(tl, chev, tEdit - 0.22, 0.2);
  tl.to(lobe, { x: 540, y: 520, scale: 1.25, duration: 0.55, ease: ctx.EASE.move }, tEdit - 0.2);
  lobe.lookTo(tl, tEdit, 0, 0.7, 0.3);
  ctx.sfx('swish', tEdit - 0.2, { gain: 0.6 });
  const h4 = headline(L, "YOU DON'T\nSEE MOTION.", { y: 800, size: 100, color: C.mute });
  const h5 = headline(L, 'YOU SEE WHICH CELLS\nARE *SHOUTING* *LOUDEST.*', { y: 1060, size: 92 });
  fx.words(tl, h4, tEdit, { stagger: 0.08 });
  fx.words(tl, h5, cue('edit:You#2') - 0.08, { stagger: 0.08 });
  ctx.sfx('thud', cue('edit:loudest') - 0.05, { gain: 0.9 });
  lobe.blink(tl, cue('edit:loudest') + 0.3);

  // ---------------------------------------------------------- loop back to frame 0
  for (const n of [h4, h5, lobe]) fx.out(tl, n, tLoop - 0.1);
  tl.set(stim, { x: CX, y: CY, scale: 0.6 }, tLoop - 0.05);
  tl.to(stim, { autoAlpha: 1, scale: 1, duration: 0.5, ease: 'power3.out' }, tLoop);
  tl.to(h0, { autoAlpha: 1, scale: 1, y: 262, duration: 0.3 }, tLoop + 0.2);
  ctx.sfx('whoosh', tLoop - 0.05, { gain: 0.6 });
}
