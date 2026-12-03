// Pilot: Motion-induced blindness (Bonneh, Cooperman & Sagi, Nature 2001).
// Format "try-it": the stimulus runs from frame 0, the viewer is the subject,
// then the mechanism, then a seamless loop back into the first frame.
import { background, headline, label, kicker, chip, fx, canvas, arrow, Lobe, place, C, SAFE, el, svg, clamp, ease } from '/engine/js/kit.js';

export const tail = 0.3;
export const thumbAt = 0;
export const thumb = { line: 'THE YELLOW DOTS\nWILL *VANISH*' };
export const captionPos = { y: 1310, yQuiet: 1290 };   // just under the aperture

const CX = 540, CY = 770, R = 400;
const BLUE = '#5468FF';
const OMEGA = 62;                       // deg/s rotation of the mask

// ------------------------------------------------------------ the stimulus
function stimulus(parent, { x, y, r, dots = true }) {
  const s = svg('svg', { width: 2 * r, height: 2 * r, viewBox: `${-R} ${-R} ${2 * R} ${2 * R}` });
  s.style.overflow = 'visible';
  const id = 'clip' + Math.round(x) + '_' + Math.round(y) + '_' + Math.round(r);
  s.appendChild(svg('defs', {}, [svg('clipPath', { id }, [svg('circle', { cx: 0, cy: 0, r: R - 4 })])]));
  s.appendChild(svg('circle', { cx: 0, cy: 0, r: R + 70, fill: 'url(#halo)' }));
  s.appendChild(svg('circle', { cx: 0, cy: 0, r: R, fill: '#04060F' }));
  const grid = svg('g', { stroke: BLUE, 'stroke-width': 9, 'stroke-linecap': 'round' });
  const sp = 106, a = 22;
  for (let i = -4; i <= 4; i++) for (let j = -4; j <= 4; j++) {
    const px = i * sp, py = j * sp;
    if (Math.hypot(px, py) > R + sp || (i === 0 && j === 0)) continue;
    grid.appendChild(svg('path', { d: `M${px - a} ${py}H${px + a}M${px} ${py - a}V${py + a}`, fill: 'none' }));
  }
  s.appendChild(svg('g', { 'clip-path': `url(#${id})` }, [grid]));
  s.appendChild(svg('circle', { cx: 0, cy: 0, r: R, fill: 'none', stroke: C.line, 'stroke-width': 5 }));
  // fixation
  const fixRing = svg('circle', { cx: 0, cy: 0, r: 26, fill: 'none', stroke: C.paper, 'stroke-width': 4, opacity: 0.5 });
  s.appendChild(svg('circle', { cx: 0, cy: 0, r: 34, fill: '#04060F' }));
  s.appendChild(fixRing);
  s.appendChild(svg('circle', { cx: 0, cy: 0, r: 11, fill: C.paper }));
  // targets
  const dotG = svg('g'); const pts = [];
  for (const deg of [-150, -30, 90]) {
    const px = Math.cos(deg * Math.PI / 180) * R * 0.6, py = Math.sin(deg * Math.PI / 180) * R * 0.6;
    pts.push([px, py]);
    dotG.appendChild(svg('circle', { cx: px, cy: py, r: 15, fill: C.sun }));
  }
  if (dots) s.appendChild(dotG);
  parent.appendChild(s); place(s, x, y);
  s.grid = grid; s.dots = dotG; s.pts = pts; s.fixRing = fixRing;
  s.setAngle = (deg) => grid.setAttribute('transform', `rotate(${deg.toFixed(3)})`);
  return s;
}

// expanding highlight rings around the three targets (in stage coordinates)
function targetRings(svgRoot, stim, cx, cy, scale = 1, color = C.sun) {
  return stim.pts.map(([px, py]) => {
    const c = svg('circle', { cx: cx + px * scale, cy: cy + py * scale, r: 20, fill: 'none', stroke: color, 'stroke-width': 7, opacity: 0 });
    svgRoot.appendChild(c); return c;
  });
}
function ringPulse(tl, rings, at, { stagger = 0.12, r1 = 22, r2 = 74, dur = 0.55 } = {}) {
  rings.forEach((c, i) => tl.fromTo(c, { attr: { r: r1 }, opacity: 0.95 }, { attr: { r: r2 }, opacity: 0, duration: dur, ease: 'power2.out', immediateRender: false }, at + i * stagger));
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  // one shared SVG gradient for the soft halo behind every aperture
  document.body.appendChild(svg('svg', { width: 0, height: 0, style: 'position:absolute' }, [svg('defs', {}, [svg('radialGradient', { id: 'halo' }, [svg('stop', { offset: '80%', 'stop-color': '#5468FF', 'stop-opacity': 0.34 }), svg('stop', { offset: '100%', 'stop-color': '#5468FF', 'stop-opacity': 0 })])])]));
  const END = ctx.dur + tail;
  background(ctx, { glowA: C.violet, glowB: C.cyan });
  const L = ctx.layer('main', 10);
  const over = canvas(ctx.layer('overlay', 20));

  // ---------------------------------------------------------- rotation profile θ(t)
  const tBrake0 = cue('stop:motion'), tBrake1 = cue('stop:stops') + 0.12;
  const tGo0 = cue('name') - 0.15, tGo1 = tGo0 + 0.6;
  const speed = (t) => t < tBrake0 ? 1 : t < tBrake1 ? 1 - ease.inOut((t - tBrake0) / (tBrake1 - tBrake0)) : t < tGo0 ? 0 : t < tGo1 ? ease.inOut((t - tGo0) / (tGo1 - tGo0)) : 1;
  const DT = 1 / 240, N = Math.ceil(END / DT) + 2, table = new Float32Array(N);
  for (let i = 1; i < N; i++) table[i] = table[i - 1] + OMEGA * speed((i - 0.5) * DT) * DT;
  const raw = (t) => { const f = clamp(t / DT, 0, N - 2), i = Math.floor(f); return table[i] + (table[i + 1] - table[i]) * (f - i); };
  const fix = (90 - (raw(END) % 90)) % 90;                      // land on a 90° multiple so the loop is seamless
  const tLoop = cue('loop');
  const theta = (t) => raw(t) + fix * ease.inOut(clamp((t - tLoop) / (END - tLoop)));

  // ---------------------------------------------------------- phase 1: the test
  const stim = stimulus(L, { x: CX, y: CY, r: R });
  const h1 = headline(L, 'STARE AT THE *WHITE* *DOT*', { y: 262, size: 88 });
  const stareArrow = arrow(over, 872, 452, 594, 736, { color: C.coral, width: 11, bend: 0.2 });
  const stareLbl = label(L, 'eyes here', { x: 884, y: 404, size: 46, color: C.coral, cls: 't-display' });
  const rings1 = targetRings(over, stim, CX, CY, 1);

  // progress arc around the aperture during the stare
  const PR = R + 22, circ = 2 * Math.PI * PR;
  const arc = svg('circle', { cx: CX, cy: CY, r: PR, fill: 'none', stroke: C.paper, 'stroke-width': 6, 'stroke-linecap': 'round', 'stroke-dasharray': circ, 'stroke-dashoffset': circ, opacity: 0.55, transform: `rotate(-90 ${CX} ${CY})` });
  over.appendChild(arc);
  const tArc0 = cue('promise:vanish'), tArc1 = cue('gone');
  ctx.onFrame((t) => {
    arc.setAttribute('stroke-dashoffset', (circ * (1 - clamp((t - tArc0) / (tArc1 - tArc0)))).toFixed(1));
    arc.setAttribute('opacity', (0.55 * clamp((t - tArc0) * 4) * clamp((tArc1 + 0.5 - t) * 3)).toFixed(3));
    const th = theta(t);
    stim.setAngle(th); stim2.setAngle(th);
    stim.fixRing.setAttribute('r', (26 + 5 * Math.sin(t * 3.2)).toFixed(2));
  });

  tl.to([stareArrow, stareLbl], { autoAlpha: 0, duration: 0.3 }, cue('promise') - 0.15);
  ringPulse(tl, rings1, cue('promise:three'));
  ['pop', 'pop', 'pop'].forEach((n, i) => ctx.sfx(n, cue('promise:three') + i * 0.12, { pitch: i * 2, gain: 0.7 }));
  ctx.sfx('rise', cue('gone') - 3.2, { gain: 0.5 });

  // reveal
  const h2 = headline(L, 'THEY NEVER *LEFT*', { y: 262, size: 98 });
  gsap.set(h2, { autoAlpha: 0 });
  fx.out(tl, h1, cue('gone') - 0.05);
  fx.words(tl, h2, cue('never:never') - 0.12);
  ctx.sfx('swish', cue('gone') - 0.05, { gain: 0.6 });
  ctx.sfx('thud', cue('never:never') - 0.05, { gain: 0.8 });
  ctx.sfx('brake', tBrake0, { gain: 0.7 });
  ringPulse(tl, rings1, tBrake1 + 0.1, { stagger: 0.09 });
  ringPulse(tl, rings1, tBrake1 + 0.5, { stagger: 0.09 });
  ctx.sfx('ding', tBrake1 + 0.1, { gain: 0.8 });

  // ---------------------------------------------------------- phase 2: the name
  const tName = cue('name');
  fx.out(tl, h2, tName - 0.2);
  tl.to(stim, { scale: 0.55, y: 560, duration: 0.65, ease: ctx.EASE.move }, tName - 0.15);
  ctx.sfx('whoosh', tName - 0.15, { gain: 0.7 });
  const k1 = kicker(L, 'IT HAS A NAME', { y: 846 });
  const h3 = headline(L, 'MOTION-INDUCED\n*BLINDNESS*', { y: 982, size: 122 });
  const c1 = chip(L, 'Bonneh, Cooperman &amp; Sagi · Nature · 2001', { y: 1172 });
  fx.in(tl, k1, cue('name:called') - 0.1);
  fx.words(tl, h3, cue('name:motion-induced') - 0.1, { stagger: 0.16 });
  fx.in(tl, c1, cue('name:Nature') - 0.15);
  ctx.sfx('pop', cue('name:motion-induced') - 0.1, { gain: 0.6 });
  ctx.sfx('thud', cue('name:blindness') - 0.05, { gain: 0.6 });
  ctx.sfx('tick', cue('name:Nature') - 0.15, { gain: 0.8 });

  // ---------------------------------------------------------- phase 3: eyes vs brain
  const tEyes = cue('eyes'), SC = 0.55;
  for (const n of [k1, h3, c1]) fx.out(tl, n, tEyes - 0.22);
  tl.to(stim, { scale: SC, x: 284, y: 690, duration: 0.6, ease: ctx.EASE.move }, tEyes - 0.2);
  ctx.sfx('swish', tEyes - 0.2, { gain: 0.6 });
  const lblA = kicker(L, 'ON YOUR SCREEN', { x: 284, y: 428, color: C.sun });
  const lblB = kicker(L, 'IN YOUR HEAD', { x: 796, y: 428, color: C.coral });
  const stim2 = stimulus(L, { x: 796, y: 690, r: R * SC });
  const ringsA = targetRings(over, stim, 284, 690, SC);
  const lobe = Lobe(L, { x: 540, y: 1062, size: 240 });
  lobe.idle(ctx);
  fx.in(tl, lblA, tEyes + 0.1);
  ringPulse(tl, ringsA, cue('eyes:hitting'), { r1: 12, r2: 44 });
  ringPulse(tl, ringsA, cue('eyes:hitting') + 0.45, { r1: 12, r2: 44 });
  ctx.sfx('tick', cue('eyes:hitting'), { gain: 0.6 }); ctx.sfx('tick', cue('eyes:hitting') + 0.45, { gain: 0.6 });
  const tBrain = cue('eyes:Your#2') - 0.1;
  fx.in(tl, stim2, tBrain); fx.in(tl, lblB, tBrain + 0.08);
  fx.in(tl, lobe, tBrain + 0.15, { from: 0.4 });
  ctx.sfx('pop', tBrain, { gain: 0.7 }); ctx.sfx('pop', tBrain + 0.15, { gain: 0.6, pitch: 4 });
  lobe.look(-0.9, -0.8);
  lobe.lookTo(tl, cue('eyes:stopped') - 0.25, 0.9, -0.8, 0.3);
  tl.to(stim2.dots, { autoAlpha: 0, scale: 0.2, transformOrigin: '50% 50%', duration: 0.35, ease: 'power2.in' }, cue('eyes:stopped'));
  ctx.sfx('drop', cue('eyes:stopped'), { gain: 0.8 });
  lobe.blink(tl, cue('eyes:showing') + 0.1);
  lobe.lookTo(tl, cue('eyes:you') - 0.05, 0, 0.1, 0.25);

  // ---------------------------------------------------------- phase 4: the lens idea
  const tWhy = cue('why');
  for (const n of [lblA, lblB, stim2, stim]) fx.out(tl, n, tWhy - 0.22);
  tl.to(lobe, { x: 200, y: 1010, scale: 0.8, duration: 0.55, ease: ctx.EASE.move }, tWhy - 0.2);
  ctx.sfx('whoosh', tWhy - 0.2, { gain: 0.7 });
  const k2 = kicker(L, 'ONE LEADING IDEA', { y: 372 });
  const LX = 560, LY = 750, LR = 310;
  const lens = svg('svg', { width: 2 * LR + 60, height: 2 * LR + 60, viewBox: `${-LR - 30} ${-LR - 30} ${2 * LR + 60} ${2 * LR + 60}` });
  lens.style.overflow = 'visible';
  lens.appendChild(svg('defs', {}, [svg('clipPath', { id: 'lensclip' }, [svg('circle', { cx: 0, cy: 0, r: LR - 6 })])]));
  lens.appendChild(svg('circle', { cx: 0, cy: 0, r: LR + 20, fill: C.ink3, stroke: C.line, 'stroke-width': 5 }));
  lens.appendChild(svg('circle', { cx: 0, cy: 0, r: LR, fill: '#04060F' }));
  const world = svg('g', { stroke: BLUE, 'stroke-width': 9, 'stroke-linecap': 'round', fill: 'none' });
  const WSP = 116, rows = [];
  for (let j = -3; j <= 3; j++) { const g = svg('g'); for (let i = -4; i <= 5; i++) { const px = i * WSP + (j % 2 ? WSP / 2 : 0), py = j * 96; g.appendChild(svg('path', { d: `M${px - 20} ${py}H${px + 20}M${px} ${py - 20}V${py + 20}` })); } world.appendChild(g); rows.push(g); }
  const speckX = 96, speckY = -70;
  const stroke = svg('path', { d: `M${speckX - 120} ${speckY + 34} C${speckX - 50} ${speckY - 50} ${speckX + 30} ${speckY + 50} ${speckX + 120} ${speckY - 30}`, fill: 'none', stroke: '#04060F', 'stroke-width': 84, 'stroke-linecap': 'round' });
  const speck = svg('circle', { cx: speckX, cy: speckY, r: 22, fill: C.sun });
  lens.appendChild(svg('g', { 'clip-path': 'url(#lensclip)' }, [world, speck, stroke]));
  lens.appendChild(svg('path', { d: `M${-LR * 0.72} ${-LR * 0.5} A${LR * 0.9} ${LR * 0.9} 0 0 1 ${-LR * 0.2} ${-LR * 0.86}`, fill: 'none', stroke: C.paper, 'stroke-width': 10, 'stroke-linecap': 'round', opacity: 0.22 }));
  L.appendChild(lens); place(lens, LX, LY);
  ctx.onFrame((t) => rows.forEach((g, j) => g.setAttribute('transform', `translate(${(-(((t - tWhy) * (70 + (j % 3) * 14)) % WSP)).toFixed(2)} 0)`)));
  const still = label(L, 'never moves', { x: LX + speckX + 110, y: LY + speckY - 150, size: 50, color: C.sun, cls: 't-display' });
  const stillArrow = arrow(over, LX + speckX + 100, LY + speckY - 112, LX + speckX + 22, LY + speckY - 36, { color: C.sun, width: 8, bend: 0.2 });
  const c2 = chip(L, 'New &amp; Scholl · Psychological Science · 2008', { y: 1172, tag: 'THEORY' });
  gsap.set(stroke, { strokeDasharray: 1, strokeDashoffset: 1 }); stroke.setAttribute('pathLength', 1);
  fx.in(tl, k2, tWhy + 0.05); fx.in(tl, lens, tWhy + 0.1, { from: 0.8 });
  fx.in(tl, still, cue('why:still') - 0.1); fx.fadeIn(tl, stillArrow, cue('why:still') - 0.05, 0.2);
  ctx.sfx('pop', cue('why:still') - 0.1, { gain: 0.6 });
  lobe.lookTo(tl, cue('why:still'), 0.8, -0.9, 0.3);
  fx.in(tl, c2, cue('why:flaw') - 0.1); ctx.sfx('tick', cue('why:flaw') - 0.1, { gain: 0.8 });
  lobe.squint(tl, cue('why:flaw'), 1.2, 0.5);
  const tPaint = cue('speck:paints') - 0.05;
  fx.out(tl, still, tPaint - 0.25); fx.fadeOut(tl, stillArrow, tPaint - 0.25, 0.2);
  tl.to(stroke, { strokeDashoffset: 0, duration: 0.42, ease: 'power2.inOut' }, tPaint);
  tl.set(speck, { autoAlpha: 0 }, tPaint + 0.3);
  tl.to(stroke, { autoAlpha: 0, duration: 0.55, ease: 'power1.inOut' }, tPaint + 0.62);
  ctx.sfx('wipe', tPaint, { gain: 0.9 });
  lobe.surprise(tl, tPaint + 0.35, 0.5);

  // ---------------------------------------------------------- phase 5: the line
  const tEdit = cue('edit');
  for (const n of [k2, lens, c2]) fx.out(tl, n, tEdit - 0.22);
  tl.to(lobe, { x: 540, y: 520, scale: 1.05, duration: 0.55, ease: ctx.EASE.move }, tEdit - 0.2);
  lobe.lookTo(tl, tEdit, 0, 0.7, 0.3);
  ctx.sfx('swish', tEdit - 0.2, { gain: 0.6 });
  const h4 = headline(L, "YOU DON'T SEE\nTHE WORLD.", { y: 800, size: 104, color: C.mute });
  const h5 = headline(L, "YOU SEE YOUR\nBRAIN'S *VERSION.*", { y: 1062, size: 120 });
  fx.words(tl, h4, tEdit, { stagger: 0.09 });
  fx.words(tl, h5, cue('edit:You#2') - 0.08, { stagger: 0.1 });
  ctx.sfx('thud', cue('edit:version') - 0.05, { gain: 0.9 });
  lobe.blink(tl, cue('edit:version') + 0.3);

  // ---------------------------------------------------------- loop back to frame 0
  for (const n of [h4, h5, lobe]) fx.out(tl, n, tLoop - 0.1);
  tl.set(stim, { x: CX, y: CY, scale: 0.6 }, tLoop - 0.05);
  tl.to(stim, { autoAlpha: 1, scale: 1, duration: 0.5, ease: 'power3.out' }, tLoop);
  tl.to(h1, { autoAlpha: 1, scale: 1, y: 262, duration: 0.3 }, tLoop + 0.25);
  tl.to([stareArrow, stareLbl], { autoAlpha: 1, duration: 0.25 }, END - 0.32);
  ctx.sfx('whoosh', tLoop - 0.05, { gain: 0.6 });

}
