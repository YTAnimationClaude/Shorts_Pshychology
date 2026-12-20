// "Your eyes can't see past 30 frames a second." Format "myth-or-real", with a live test. No references on screen.
// Storyboard (stage x 70–1010, y 290–1200; captions ~1310):
//  1 hook     frame 0: headline "YOUR EYES CAN'T SEE PAST 30 FRAMES A SECOND"; three lanes, a yellow ball racing in each,
//             the same motion updated 15, 30 and 60 times a second (labels 15 / 30 / 60 FPS at the left).
//  2 flag     a small "GAMERS" game-pad icon pops next to the headline area.
//  3 guess    headline becomes "REAL OR MYTH?".
//  4 test     each lane's number pulses on its word; everything but the balls is still; captions quiet.
//  5 stare    a small progress ring under the lanes fills during the 2.2 s hold.
//  6 same     a dashed bracket around the bottom two lanes, "SAME?" under them.
//  7 seen     "GLIDES" (mint) over the 60 lane, "STUTTERS" (coral) over the 30 lane.
//  8 verdict  lanes out; MYTH stamp; Lobe arrives bottom-left.
//  9 noframes a film strip struck through on "frames"; on "gather" an eye with light streaming into it nonstop.
// 10 steady   a lit lamp (drawn steady, never blinking) and "60–90 / SEC", "LOOKS STEADY".
// 11 edges    a sharp-striped card and a number counting to 500, "FLICKER SPOTTED"; Lobe surprised.
// 12 origin   kicker "WHERE 30 CAME FROM"; a film strip on "Film", a TV on "TV".
// 13 enough   "24" under the film, "30" under the TV; Lobe squints on "fool".
// 14 loop     the TV's 30 turns coral on "screen"; Lobe looks at the eye side; then everything clears and the
//             lanes, balls and frame-0 headline return.
// Nothing flashes: the balls only move; the lamp is drawn lit.
import { background, headline, label, kicker, fx, canvas, ring, Lobe, stamp, bigNumber, place, C, svg, clamp } from '/engine/js/kit.js';

export const tail = 0.4;
export const thumbAt = 0;
export const thumb = { line: 'CAN YOU SEE *60?*' };
export const captionPos = { y: 1310, yQuiet: 1290 };

const LANES = [{ y: 520, r: 15 }, { y: 740, r: 30 }, { y: 960, r: 60 }];
const X0 = 300, X1 = 930;        // ball centre travel
const TRACK = { x0: 235, x1: 995 };

function box(parent, w, h, x, y, k = 1) {          // an SVG centred on (x, y) with its origin in the middle, drawn k times larger
  const s = svg('svg', { width: w * k, height: h * k, viewBox: `${-w / 2} ${-h / 2} ${w} ${h}` });
  s.style.overflow = 'visible';
  parent.appendChild(s); place(s, x, y);
  return s;
}

function filmStrip(parent, x, y, k = 1) {
  const s = box(parent, 320, 220, x, y, k);
  s.appendChild(svg('rect', { x: -150, y: -95, width: 300, height: 190, rx: 14, fill: C.ink3 }));
  for (let i = 0; i < 7; i++) {
    s.appendChild(svg('rect', { x: -132 + i * 40, y: -84, width: 22, height: 16, rx: 4, fill: C.ink }));
    s.appendChild(svg('rect', { x: -132 + i * 40, y: 68, width: 22, height: 16, rx: 4, fill: C.ink }));
  }
  [-95, 0, 95].forEach((fx0, i) => {
    s.appendChild(svg('rect', { x: fx0 - 42, y: -52, width: 84, height: 104, rx: 8, fill: C.paper }));
    s.appendChild(svg('circle', { cx: fx0 - 20 + i * 20, cy: 0, r: 16, fill: C.sun }));
  });
  return s;
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  const END = ctx.dur + tail;
  background(ctx, { glowA: C.cyan, glowB: '#5468FF' });
  const L = ctx.layer('main', 10);
  const over = canvas(ctx.layer('overlay', 20));

  // ---------------------------------------------------------- the three lanes (frame 0)
  const lanes = LANES.map(({ y, r }) => {
    const s = box(L, 1080, 160, 540, y);
    s.appendChild(svg('rect', { x: TRACK.x0 - 540, y: -64, width: TRACK.x1 - TRACK.x0, height: 128, rx: 64, fill: 'rgba(4,6,15,.75)' }));
    const ball = svg('circle', { cx: X0 - 540, cy: 0, r: 50, fill: C.sun });
    s.appendChild(ball);
    const num = label(L, String(r), { x: 140, y: y - 14, size: 92, color: C.paper, cls: 't-display' });
    const unit = label(L, 'FPS', { x: 140, y: y + 46, size: 28, color: C.cyan, cls: 't-mono' });
    return { s, ball, num, unit, r, y };
  });
  // Same motion for all three (a smooth back-and-forth sweep), an integer number of round trips per video so the loop is seamless;
  // each ball only takes a new position 15, 30 or 60 times a second (every 4th, 2nd or every frame of the 60 fps final).
  const K = Math.max(1, Math.round(END / 1.5)), P = END / K;
  const posAt = (tt) => { const u = ((tt / P) % 1 + 1) % 1; const tri = (1 - Math.cos(2 * Math.PI * u)) / 2; return X0 + (X1 - X0) * tri; };
  ctx.onFrame((t) => {
    for (const ln of lanes) {
      const tq = ln.r >= 60 ? t : Math.floor(t * ln.r + 1e-6) / ln.r;
      ln.ball.setAttribute('cx', (posAt(tq) - 540).toFixed(1));
    }
  });
  const laneNodes = lanes.flatMap((l) => [l.s, l.num, l.unit]);
  const laneY0 = laneNodes.map((n) => +gsap.getProperty(n, 'y') || 0);

  // ---------------------------------------------------------- 1 hook
  const H1Y = 262;
  const h1 = headline(L, "YOUR EYES CAN'T SEE PAST\n*30* FRAMES A SECOND", { y: H1Y, size: 84 });
  fx.pulse(tl, lanes[1].num, cue('hook:30') - 0.05, { scale: 1.15 });
  ctx.sfx('pop', cue('hook:30') - 0.05, { gain: 0.4 });

  // ---------------------------------------------------------- 2 flag: what gamers get told
  const pad = box(L, 200, 120, 540, 1110, 1.3);
  pad.appendChild(svg('path', { d: 'M-70 -34 L70 -34 C100 -34 112 -10 118 20 C124 52 104 64 84 50 L58 30 L-58 30 L-84 50 C-104 64 -124 52 -118 20 C-112 -10 -100 -34 -70 -34 Z', fill: C.paper }));
  pad.appendChild(svg('rect', { x: -66, y: -14, width: 36, height: 12, rx: 4, fill: C.ink3 }));
  pad.appendChild(svg('rect', { x: -54, y: -26, width: 12, height: 36, rx: 4, fill: C.ink3 }));
  pad.appendChild(svg('circle', { cx: 46, cy: -14, r: 9, fill: C.coral }));
  pad.appendChild(svg('circle', { cx: 66, cy: 4, r: 9, fill: C.sun }));
  gsap.set(pad, { autoAlpha: 0 });
  const tGm = cue('flag:gamers') - 0.1;
  fx.in(tl, pad, tGm);
  ctx.sfx('pop', tGm, { gain: 0.5 });

  // ---------------------------------------------------------- 3 real or myth?
  const tG = cue('guess');
  fx.out(tl, h1, tG - 0.2);
  const h2 = headline(L, 'REAL OR *MYTH?*', { y: H1Y, size: 112 });
  gsap.set(h2, { autoAlpha: 0 });
  fx.words(tl, h2, tG - 0.06, { stagger: 0.12 });
  ctx.sfx('whoosh', tG - 0.1, { gain: 0.55 });
  fx.out(tl, pad, cue('test') - 0.2);

  // ---------------------------------------------------------- 4 test: the three numbers
  ['15', '30', '60'].forEach((w, i) => {
    const at = cue(`test:${w}`) - 0.05;
    fx.pulse(tl, lanes[i].num, at, { scale: 1.18 });
    tl.to(lanes[i].num, { color: C.sun, duration: 0.15 }, at).to(lanes[i].num, { color: C.paper, duration: 0.3 }, at + 0.45);
    ctx.sfx('pop', at, { gain: 0.35, pitch: i * 2 });
  });

  // ---------------------------------------------------------- 5 stare: progress ring
  const cd = box(L, 140, 140, 540, 1110);
  const cdr = ring(cd, 0, 0, 40, { width: 10 });
  gsap.set(cd, { autoAlpha: 0 });
  const tS0 = cue('stare'), tS1 = cue('stare.end');
  fx.in(tl, cd, tS0 - 0.3);
  ctx.onFrame((t) => cdr.set((t - tS0) / (tS1 - tS0)));
  fx.out(tl, cd, tS1 + 0.05);

  // ---------------------------------------------------------- 6 same: bracket around the bottom two
  const tSm = cue('same');
  fx.out(tl, h2, tSm - 0.2);
  const br = svg('rect', { x: 62, y: 660, width: 956, height: 380, rx: 40, fill: 'none', stroke: C.sun, 'stroke-width': 7, 'stroke-dasharray': '22 16' });
  over.appendChild(br);
  gsap.set(br, { autoAlpha: 0 });
  const tB = cue('same:bottom') - 0.15;
  tl.to(br, { autoAlpha: 1, duration: 0.25 }, tB);
  ctx.sfx('swish', tB, { gain: 0.45 });
  const same = label(L, 'SAME?', { x: 540, y: 1120, size: 84, color: C.sun, cls: 't-display' });
  gsap.set(same, { autoAlpha: 0 });
  fx.in(tl, same, cue('same:same') - 0.1);
  ctx.sfx('pop', cue('same:same') - 0.1, { gain: 0.5 });

  // ---------------------------------------------------------- 7 seen: glides vs stutters
  const tSe = cue('seen');
  fx.out(tl, same, tSe - 0.15);
  const glide = label(L, 'GLIDES', { x: 615, y: 960 - 104, size: 44, color: C.mint, cls: 't-mono' });
  const stut = label(L, 'STUTTERS', { x: 615, y: 740 - 104, size: 44, color: C.coral, cls: 't-mono' });
  gsap.set([glide, stut], { autoAlpha: 0 });
  fx.in(tl, glide, cue('seen:glide') - 0.1);
  fx.in(tl, stut, cue('seen:stutters') - 0.1);
  ctx.sfx('ding', cue('seen:glide') - 0.1, { gain: 0.45 });
  ctx.sfx('brake', cue('seen:stutters') - 0.1, { gain: 0.4 });
  tl.to(br, { autoAlpha: 0, duration: 0.2 }, tSe - 0.15);

  // ---------------------------------------------------------- 8 verdict: myth
  const tV = cue('verdict');
  for (const n of [...laneNodes, glide, stut]) fx.out(tl, n, tV - 0.22);
    const st = stamp(L, 'MYTH', { y: 700, size: 220 });
  fx.stamp(tl, st, cue('verdict:myth') - 0.12);
  ctx.sfx('thud', cue('verdict:myth') - 0.02, { gain: 1 });
  const lobe = Lobe(L, { x: 165, y: 1065, size: 180 });
  lobe.idle(ctx, { amp: 6 });
  gsap.set(lobe, { autoAlpha: 0 });
  fx.in(tl, lobe, tV - 0.05);
  lobe.lookTo(tl, tV + 0.1, 1, -1, 0.3);
  lobe.surprise(tl, cue('verdict:myth'), 0.5);

  // ---------------------------------------------------------- 9 no frames: film struck, light streams into an eye
  const tN = cue('noframes');
  fx.out(tl, st, tN - 0.2);
  const film = filmStrip(L, 540, 680, 1.8);
  gsap.set(film, { autoAlpha: 0 });
  fx.in(tl, film, tN - 0.05);
  ctx.sfx('pop', tN - 0.05, { gain: 0.5 });
  const strike = svg('line', { x1: 290, y1: 840, x2: 790, y2: 520, stroke: C.coral, 'stroke-width': 22, 'stroke-linecap': 'round' });
  over.appendChild(strike);
  fx.draw(tl, strike, cue('noframes:frames') - 0.1, 0.3);
  ctx.sfx('swish', cue('noframes:frames') - 0.1, { gain: 0.6 });
  lobe.lookTo(tl, tN, 1, -0.7, 0.3);

  const tGa = cue('noframes:gather') - 0.15;
  tl.to([film, strike], { autoAlpha: 0, duration: 0.22, ease: 'power2.in' }, tGa - 0.2);
  const EYE = { x: 690, y: 680 };
  const eye = box(L, 420, 300, EYE.x, EYE.y, 1.3);
  eye.appendChild(svg('path', { d: 'M-180 0 Q0 -150 180 0 Q0 150 -180 0 Z', fill: C.paper }));
  eye.appendChild(svg('circle', { cx: 0, cy: 0, r: 66, fill: C.cyan }));
  eye.appendChild(svg('circle', { cx: 0, cy: 0, r: 32, fill: C.ink }));
  eye.appendChild(svg('circle', { cx: 18, cy: -20, r: 11, fill: C.paper }));
  gsap.set(eye, { autoAlpha: 0 });
  fx.in(tl, eye, tGa);
  ctx.sfx('shimmer', tGa, { gain: 0.45 });
  const beam = svg('g', {}, []);
  over.appendChild(beam);
  const NB = 9;
  const dots = Array.from({ length: NB }, (_, i) => { const d = svg('circle', { cx: 0, cy: 0, r: 13 - (i % 3) * 2, fill: C.sun }); beam.appendChild(d); return d; });
  gsap.set(beam, { autoAlpha: 0 });
  tl.to(beam, { autoAlpha: 1, duration: 0.3 }, tGa + 0.1);
  const noRate = label(L, 'NO FRAME RATE', { x: 600, y: 940, size: 46, color: C.cyan, cls: 't-mono' });
  gsap.set(noRate, { autoAlpha: 0 });
  fx.in(tl, noRate, cue('noframes:nonstop') - 0.1);
  ctx.onFrame((t) => {
    dots.forEach((d, i) => {
      const p = ((t * 0.85 + i / NB) % 1 + 1) % 1;
      const x = 150 + (EYE.x - 60 - 150) * p;
      const y = EYE.y + (1 - p) * [-110, 0, 110][i % 3];
      d.setAttribute('cx', x.toFixed(1)); d.setAttribute('cy', y.toFixed(1));
      d.setAttribute('opacity', clamp(Math.min(p / 0.15, (1 - p) / 0.15)).toFixed(2));
    });
  });

  // ---------------------------------------------------------- 10 steady: a lit lamp, 60–90 a second
  const tSt = cue('steady');
  for (const n of [eye, noRate]) fx.out(tl, n, tSt - 0.2);
  tl.to(beam, { autoAlpha: 0, duration: 0.2 }, tSt - 0.2);
  const lamp = box(L, 320, 360, 290, 640, 1.25);
  lamp.appendChild(svg('circle', { cx: 0, cy: -30, r: 150, fill: 'rgba(255,210,63,.12)' }));
  lamp.appendChild(svg('circle', { cx: 0, cy: -30, r: 115, fill: 'rgba(255,210,63,.18)' }));
  lamp.appendChild(svg('circle', { cx: 0, cy: -30, r: 82, fill: C.sun }));
  lamp.appendChild(svg('rect', { x: -38, y: 50, width: 76, height: 26, rx: 8, fill: C.mute }));
  lamp.appendChild(svg('rect', { x: -32, y: 82, width: 64, height: 22, rx: 8, fill: C.mute }));
  gsap.set(lamp, { autoAlpha: 0 });
  const tLp = cue('steady:light') - 0.15;
  fx.in(tl, lamp, tLp);
  ctx.sfx('pop', tLp, { gain: 0.5 });
  const rate = label(L, '60–90', { x: 715, y: 590, size: 170, color: C.sun, cls: 't-display' });
  const perS = label(L, 'PER SECOND', { x: 715, y: 705, size: 40, color: C.paper, cls: 't-mono' });
  gsap.set([rate, perS], { autoAlpha: 0 });
  fx.in(tl, rate, cue('steady:60') - 0.1); fx.in(tl, perS, cue('steady:second') - 0.1);
  ctx.sfx('pop', cue('steady:60') - 0.1, { gain: 0.5, pitch: 3 });
  const looks = label(L, 'LOOKS SOLID', { x: 540, y: 920, size: 96, color: C.mint, cls: 't-display' });
  gsap.set(looks, { autoAlpha: 0 });
  fx.in(tl, looks, cue('steady:steady') - 0.1);
  ctx.sfx('ding', cue('steady:steady') - 0.1, { gain: 0.45 });
  lobe.lookTo(tl, tSt, 1, -0.6, 0.3);

  // ---------------------------------------------------------- 11 edges: flicker spotted at 500
  const tE = cue('edges');
  for (const n of [lamp, rate, perS, looks]) fx.out(tl, n, tE - 0.2);
  const edge = box(L, 300, 300, 290, 640, 1.25);
  edge.appendChild(svg('rect', { x: -130, y: -130, width: 260, height: 260, rx: 24, fill: C.ink }));
  for (let i = 0; i < 6; i++) edge.appendChild(svg('rect', { x: -110 + i * 40, y: -110, width: 20, height: 220, fill: C.paper }));
  gsap.set(edge, { autoAlpha: 0 });
  fx.in(tl, edge, cue('edges:study') - 0.1);
  ctx.sfx('pop', cue('edges:study') - 0.1, { gain: 0.5 });
  const n500 = bigNumber(L, { x: 720, y: 620, size: 230, to: 500, color: C.sun });
  gsap.set(n500, { autoAlpha: 0 });
  const t500 = cue('edges:500') - 0.5;
  tl.to(n500, { autoAlpha: 1, duration: 0.2 }, t500);
  n500.count(tl, t500, 0.7);
  ctx.sfx('rise', t500, { gain: 0.45 });
  const perS2 = label(L, 'PER SECOND', { x: 720, y: 760, size: 40, color: C.paper, cls: 't-mono' });
  gsap.set(perS2, { autoAlpha: 0 });
  fx.in(tl, perS2, cue('edges:second') - 0.1);
  const spot = label(L, 'FLICKER SPOTTED', { x: 540, y: 920, size: 96, color: C.coral, cls: 't-display' });
  gsap.set(spot, { autoAlpha: 0 });
  fx.in(tl, spot, cue('edges:sharp') - 0.15);
  ctx.sfx('thud', cue('edges:sharp') - 0.1, { gain: 0.6 });
  lobe.lookTo(tl, tE, 1, -0.6, 0.3);
  lobe.surprise(tl, cue('edges:500'), 0.5);

  // ---------------------------------------------------------- 12 origin: film and TV
  const tO = cue('origin');
  for (const n of [edge, n500, perS2, spot]) fx.out(tl, n, tO - 0.2);
  ctx.sfx('swish', tO - 0.2, { gain: 0.5 });
  const k1 = kicker(L, 'WHERE 30 CAME FROM', { y: 330 });
  gsap.set(k1, { autoAlpha: 0 });
  fx.in(tl, k1, tO);
  const film2 = filmStrip(L, 335, 660, 1.3);
  gsap.set(film2, { autoAlpha: 0 });
  fx.in(tl, film2, cue('origin:film') - 0.1);
  ctx.sfx('pop', cue('origin:film') - 0.1, { gain: 0.5 });
  const tv = box(L, 340, 300, 780, 640, 1.3);
  tv.appendChild(svg('line', { x1: -10, y1: -100, x2: -60, y2: -150, stroke: C.paper, 'stroke-width': 8, 'stroke-linecap': 'round' }));
  tv.appendChild(svg('line', { x1: 10, y1: -100, x2: 60, y2: -150, stroke: C.paper, 'stroke-width': 8, 'stroke-linecap': 'round' }));
  tv.appendChild(svg('rect', { x: -150, y: -100, width: 300, height: 210, rx: 28, fill: C.paper }));
  tv.appendChild(svg('rect', { x: -128, y: -80, width: 256, height: 170, rx: 18, fill: C.ink2 }));
  tv.appendChild(svg('rect', { x: -60, y: 110, width: 120, height: 16, rx: 8, fill: C.mute }));
  gsap.set(tv, { autoAlpha: 0 });
  fx.in(tl, tv, cue('origin:tv') - 0.1);
  ctx.sfx('pop', cue('origin:tv') - 0.1, { gain: 0.5, pitch: 2 });
  lobe.lookTo(tl, tO, 1, -0.6, 0.3);

  // ---------------------------------------------------------- 13 enough: 24 and 30
  const n24 = label(L, '24', { x: 335, y: 900, size: 150, color: C.sun, cls: 't-display' });
  const n30 = label(L, '30', { x: 780, y: 647, size: 150, color: C.sun, cls: 't-display' });
  gsap.set([n24, n30], { autoAlpha: 0 });
  fx.in(tl, n24, cue('enough:24') - 0.1);
  fx.in(tl, n30, cue('enough:30') - 0.1);
  ctx.sfx('pop', cue('enough:24') - 0.1, { gain: 0.5 });
  ctx.sfx('pop', cue('enough:30') - 0.1, { gain: 0.5, pitch: 2 });
  const fps24 = label(L, 'FILM', { x: 335, y: 1000, size: 38, color: C.cyan, cls: 't-mono' });
  const fps30 = label(L, 'TV', { x: 780, y: 900, size: 38, color: C.cyan, cls: 't-mono' });
  gsap.set([fps24, fps30], { autoAlpha: 0 });
  fx.in(tl, fps24, cue('enough:24') + 0.05);
  fx.in(tl, fps30, cue('enough:30') + 0.05);
  lobe.squint(tl, cue('enough:fool') - 0.05, 0.6);

  // ---------------------------------------------------------- 14 loop
  const tL = cue('loop');
  tl.to(n30, { color: C.coral, duration: 0.2 }, cue('loop:screen') - 0.1);
  fx.pulse(tl, tv, cue('loop:screen') - 0.1, { scale: 1.08 });
  ctx.sfx('thud', cue('loop:screen') - 0.1, { gain: 0.55 });
  lobe.lookTo(tl, cue('loop:eyes') - 0.2, 0.6, -0.4, 0.3);
  lobe.blink(tl, cue('loop:eyes'));
  const tClr = cue('loop:still') - 0.25;
  for (const n of [k1, film2, tv, n24, n30, fps24, fps30]) fx.out(tl, n, tClr);
  fx.out(tl, lobe, tClr + 0.05);
  ctx.sfx('swish', tClr, { gain: 0.5 });
  laneNodes.forEach((n, i) => tl.fromTo(n, { autoAlpha: 0, scale: 0.92, y: laneY0[i] + 18 }, { autoAlpha: 1, scale: 1, y: laneY0[i], duration: 0.35, ease: 'power2.out', immediateRender: false }, tClr + 0.2));
  tl.set(h1, { y: H1Y, scale: 0.9 }, END - 0.6);
  tl.to(h1, { autoAlpha: 1, scale: 1, duration: 0.35, ease: ctx.EASE.in }, END - 0.55);
}
