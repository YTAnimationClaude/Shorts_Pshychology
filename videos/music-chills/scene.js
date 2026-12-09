// Music chills: dopamine is released in the run-up to a song's peak and again at the peak (why-you).
// No references on screen. The arm is a flat side-on shape, no face, no person.
// Storyboard (stage x 70–1010, y 290–1200; captions ~1310):
//  1 hook     frame 0: "THE SONG BUILDS" + a sun-yellow waveform (y 400–680) breathing softly + a flat forearm
//             across the stage (y ~770–915), its hairs lying flat. On "builds" the waveform swells; on the second
//             "The" the headline becomes "THE HAIR ON YOUR ARMS / STANDS UP"; on "stands" the hairs spring up
//             and goosebumps rise along the arm.
//  2 shiver   the arm trembles, cyan shiver marks flick around it; the waveform is at full size.
//  3 why      "SO WHY CAN A SOUND / GIVE YOU GOOSEBUMPS?" (captions off); Lobe pops in under the arm, looks up.
//  4 scan     arm + waveform out; kicker "IN ONE STUDY"; a scanner ring draws round a listener figure with
//             headphones; music notes float out on "chills"; Lobe moves to the bottom left.
//  5 dope     sun dopamine dots burst from the listener's head; label "DOPAMINE".
//  6 twice    scanner out; "IT WAS RELEASED / TWICE" (captions off).
//  7 first    a panel with the song as a curve over time; a playhead runs along it; on "before" the run-up
//             band lights cyan ("BEFORE"); on "coming" a dopamine burst rises from the band.
//  8 second   the playhead reaches the peak: a star, "AT THE PEAK" (coral), the second burst.
//  9 same     panel out; Lobe to the centre; a note and an apple on either side, arrows into Lobe; kicker
//             "YOUR REWARD SYSTEM".
// 10 idea     kicker "ONE LEADING IDEA"; above Lobe a dashed sun curve (the prediction) draws ahead.
// 11 pay      the real curve (cyan) draws over it; a mint check at the peak; on "pays" sparks burst from Lobe.
// 12 chill    chart out; Lobe to the bottom left; the arm and the waveform return; sparks fly from Lobe to the
//             arm and the hairs rise in a ripple from the hand up the arm.
// 13 loop     "Your brain saw it coming": Lobe looks at the waveform; "And every time": Lobe leaves, the hairs
//             lie down, the waveform settles and "THE SONG BUILDS" returns: the last frame equals frame 0.
import { background, headline, label, kicker, fx, canvas, arrow, Lobe, figure, panel, place, C, svg, clamp } from '/engine/js/kit.js';

export const tail = 0.35;
export const thumbAt = 0;
export const thumb = { line: 'WHY A SONG GIVES YOU\n*GOOSEBUMPS*' };
export const captionPos = { y: 1310, yQuiet: 1290 };

const ARM = '#3E4B8C', ARM_LITE = '#4C5AA6', HAIR = '#C9CDE6', BUMP = '#6573C2';
const WAVE_Y = 545, ARM_Y = 845;
const sm = (u) => u * u * (3 - 2 * u);
// piecewise value from keyframes [[t, v], ...], smoothstep between keys (pure function of t: seek-safe)
function keys(list) {
  return (t) => {
    if (t <= list[0][0]) return list[0][1];
    for (let i = 1; i < list.length; i++) {
      const [t1, v1] = list[i];
      if (t <= t1) { const [t0, v0] = list[i - 1]; return v0 + (v1 - v0) * sm(clamp((t - t0) / Math.max(1e-6, t1 - t0))); }
    }
    return list[list.length - 1][1];
  };
}
function star(n, r1, r2) {
  const p = [];
  for (let i = 0; i < n * 2; i++) { const a = (i / (n * 2)) * Math.PI * 2 - Math.PI / 2, r = i % 2 ? r2 : r1; p.push(`${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`); }
  return 'M' + p.join(' L') + ' Z';
}
function note(root, x, y, s, color) {
  const outer = svg('g', { transform: `translate(${x} ${y}) scale(${s})` });
  const g = svg('g', {}, [
    svg('ellipse', { cx: -14, cy: 30, rx: 22, ry: 16, fill: color, transform: 'rotate(-20 -14 30)' }),
    svg('rect', { x: 4, y: -50, width: 9, height: 82, fill: color }),
    svg('path', { d: 'M4 -50 C30 -40 40 -20 30 0 C34 -18 24 -28 13 -30 Z', fill: color }),
  ]);
  outer.appendChild(g); root.appendChild(outer); return g;
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  const END = ctx.dur + tail;
  const R = ctx.rng('music-chills');
  background(ctx, { glowA: C.violet, glowB: C.coral });
  const waveSvg = canvas(ctx.layer('wave', 11));
  const P = ctx.layer('panel', 12);
  const chart = canvas(ctx.layer('chart', 13));
  const armSvg = canvas(ctx.layer('arm', 14));
  const M = ctx.layer('mid', 15);
  const over = canvas(ctx.layer('overlay', 20));
  const T = ctx.layer('text', 25);

  // ---------------------------------------------------------- timing anchors
  const tBuild = cue('hook:builds') - 0.2, tStand = cue('hook:stands') - 0.08;
  const tWhy = cue('why'), tScan = cue('scan');
  const tChill = cue('chill'), tRipple = cue('chill:rippling') - 0.1, tSkin = cue('chill:skin') + 0.1;
  const tLoop = cue('loop'), tAnd = cue('loop:And') - 0.12;

  // ---------------------------------------------------------- the waveform (frame 0)
  const NB = 25, X0 = 150, X1 = 930;
  const bars = [];
  for (let i = 0; i < NB; i++) {
    const x = X0 + (i * (X1 - X0)) / (NB - 1);
    const env = 0.45 + 0.55 * Math.sin(Math.PI * (i + 0.5) / NB);
    const n = Math.max(1, Math.round(END * (1.1 + 1.5 * R())));     // integer cycles over the video: seamless loop
    const ph = R() * Math.PI * 2;
    const r = svg('rect', { x: x - 11, width: 22, rx: 11, fill: C.sun });
    waveSvg.appendChild(r);
    bars.push({ r, env, n, ph });
  }
  const amp = keys([[0, 0.32], [tBuild, 0.32], [tStand + 0.2, 1], [tWhy, 0.85], [tChill - 0.2, 0.32], [tRipple, 0.5], [tSkin, 1], [tAnd, 0.95], [END - 0.15, 0.32]]);
  const waveOn = keys([[0, 1], [tScan - 0.25, 1], [tScan + 0.05, 0], [tChill - 0.25, 0], [tChill + 0.1, 1]]);
  ctx.onFrame((t) => {
    const a = amp(t), on = waveOn(t);
    waveSvg.style.opacity = on.toFixed(3);
    waveSvg.style.visibility = on < 0.005 ? 'hidden' : 'visible';
    for (const b of bars) {
      const wob = 0.5 + 0.5 * Math.sin(2 * Math.PI * b.n * t / END + b.ph);
      const h = 26 + 250 * a * b.env * (0.35 + 0.65 * wob);
      b.r.setAttribute('y', (WAVE_Y - h / 2).toFixed(1));
      b.r.setAttribute('height', h.toFixed(1));
    }
  });

  // ---------------------------------------------------------- the arm (frame 0)
  // forearm from off-screen left to the wrist at x 790, hand to x 975
  armSvg.appendChild(svg('path', { d: `M-40 ${ARM_Y - 72} L790 ${ARM_Y - 58} C812 ${ARM_Y - 57} 816 ${ARM_Y + 58} 790 ${ARM_Y + 58} L-40 ${ARM_Y + 76} Z`, fill: ARM }));
  armSvg.appendChild(svg('path', { d: `M-40 ${ARM_Y - 72} L790 ${ARM_Y - 58} L790 ${ARM_Y - 30} L-40 ${ARM_Y - 40} Z`, fill: ARM_LITE, opacity: 0.7 }));
  // hand: a flat mitten seen from the side, thumb on top
  armSvg.appendChild(svg('path', { d: `M770 ${ARM_Y - 60} C850 ${ARM_Y - 74} 940 ${ARM_Y - 62} 972 ${ARM_Y - 22} C990 ${ARM_Y} 984 ${ARM_Y + 36} 950 ${ARM_Y + 50} C900 ${ARM_Y + 68} 820 ${ARM_Y + 66} 770 ${ARM_Y + 58} Z`, fill: ARM }));
  armSvg.appendChild(svg('path', { d: `M808 ${ARM_Y - 58} C820 ${ARM_Y - 112} 870 ${ARM_Y - 118} 890 ${ARM_Y - 86} C896 ${ARM_Y - 74} 880 ${ARM_Y - 64} 860 ${ARM_Y - 64} Z`, fill: ARM_LITE }));
  for (const dy of [-18, 8, 32]) armSvg.appendChild(svg('path', { d: `M925 ${ARM_Y + dy} L972 ${ARM_Y + dy + 2}`, stroke: C.ink, 'stroke-width': 4, opacity: 0.25, 'stroke-linecap': 'round' }));
  // hairs on the top edge + goosebumps on the surface
  const NH = 24, hairs = [], bumps = [];
  for (let i = 0; i < NH; i++) {
    const x = 70 + i * 29 + (R() - 0.5) * 8;
    const yTop = ARM_Y - 72 + (x + 40) * (14 / 830) + 2;
    const len = 36 + R() * 10;
    const g = svg('g', {}, [svg('line', { x1: 0, y1: 0, x2: 0, y2: -len, stroke: HAIR, 'stroke-width': 5, 'stroke-linecap': 'round' })]);
    armSvg.appendChild(g);
    hairs.push({ g, x, y: yTop, d: 1 - (x - 70) / 700, j: R() });
  }
  for (let row = 0; row < 3; row++) for (let i = 0; i < 22; i++) {
    const x = 90 + i * 31 + (row % 2) * 15 + (R() - 0.5) * 6;
    if (x > 760) continue;
    const y = ARM_Y - 20 + row * 34 + (R() - 0.5) * 8;
    const c = svg('circle', { cx: x, cy: y, r: 0, fill: BUMP });
    armSvg.insertBefore(c, hairs[0].g);
    bumps.push({ c, d: 1 - (x - 70) / 700 });
  }
  // hair "up" amount: the hook raises them all at once (with a small ripple), the chill beat in a slow ripple
  const upHook = keys([[0, 0], [tStand - 0.1, 0], [tStand + 0.35, 1], [tScan - 0.3, 1], [tScan, 0]]);
  const rip = keys([[0, 0], [tRipple, 0], [tSkin, 1], [tAnd, 1], [END - 0.2, 0]]);
  const armOn = keys([[0, 1], [tScan - 0.25, 1], [tScan + 0.05, 0], [tChill - 0.25, 0], [tChill + 0.1, 1]]);
  const shake = { v: 0 };
  ctx.onFrame((t) => {
    const on = armOn(t);
    armSvg.style.opacity = on.toFixed(3);
    armSvg.style.visibility = on < 0.005 ? 'hidden' : 'visible';
    const h = upHook(t), r = rip(t);
    for (const hr of hairs) {
      // ripple: from the hand (d = 0) to the shoulder (d = 1)
      const u = Math.max(clamp(h * 1.25 - hr.d * 0.25), clamp(r * 1.6 - hr.d * 0.6));
      const ang = 74 * (1 - sm(u)) + (u > 0.95 ? 6 * (hr.j - 0.5) : 0);
      hr.g.setAttribute('transform', `translate(${hr.x.toFixed(1)} ${hr.y.toFixed(1)}) rotate(${ang.toFixed(2)})`);
    }
    for (const b of bumps) {
      const u = Math.max(clamp(h * 1.25 - b.d * 0.25), clamp(r * 1.6 - b.d * 0.6));
      b.c.setAttribute('r', (5.5 * sm(u)).toFixed(2));
    }
    armSvg.style.transform = `translateX(${(shake.v * 9 * Math.sin(t * 90)).toFixed(2)}px)`;
  });

  const h1 = headline(T, 'THE SONG *BUILDS*', { y: 262, size: 104 });

  // ---------------------------------------------------------- 1 hook
  ctx.sfx('rise', tBuild, { gain: 0.6 });
  const tHair = cue('hook:The#2') - 0.1;
  const h1b = headline(T, 'THE HAIR ON YOUR ARMS\n_STANDS_ _UP_', { y: 262, size: 90 });
  gsap.set(h1b, { autoAlpha: 0 });
  fx.out(tl, h1, tHair - 0.05);
  fx.words(tl, h1b, tHair, { stagger: 0.08 });
  ctx.sfx('shimmer', tStand, { gain: 0.7 });
  ctx.sfx('pop', tStand + 0.05, { gain: 0.5, pitch: 3 });

  // ---------------------------------------------------------- 2 shiver
  const tSh = cue('shiver:shiver') - 0.1;
  tl.fromTo(shake, { v: 0 }, { v: 1, duration: 0.15, immediateRender: false }, tSh);
  tl.to(shake, { v: 0, duration: 0.5 }, tSh + 0.7);
  const marks = [[110, ARM_Y - 150, -1], [420, ARM_Y + 140, 1], [690, ARM_Y - 140, -1], [250, ARM_Y + 150, 1]].map(([x, y]) => {
    const p = svg('path', { d: `M${x - 34} ${y} l17 -14 l17 14 l17 -14 l17 14`, fill: 'none', stroke: C.cyan, 'stroke-width': 7, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', opacity: 0 });
    over.appendChild(p); return p;
  });
  marks.forEach((m, i) => {
    tl.fromTo(m, { opacity: 0 }, { opacity: 1, duration: 0.12, immediateRender: false }, tSh + i * 0.08);
    tl.to(m, { opacity: 0, duration: 0.25 }, cue('shiver:back') + 0.1 + i * 0.05);
  });
  ctx.sfx('swish', tSh, { gain: 0.5 });

  // ---------------------------------------------------------- 3 why: Lobe
  fx.out(tl, h1b, tWhy - 0.2);
  const h2 = headline(T, 'SO WHY CAN A *SOUND*\nGIVE YOU GOOSEBUMPS?', { y: 262, size: 84 });
  gsap.set(h2, { autoAlpha: 0 });
  fx.words(tl, h2, tWhy - 0.06, { stagger: 0.06 });
  const lobe = Lobe(M, { x: 540, y: 1085, size: 180 });
  lobe.idle(ctx, { amp: 4, speed: 1.5 });
  gsap.set(lobe, { autoAlpha: 0 });
  fx.in(tl, lobe, tWhy + 0.3, { from: 0.4, y: 0 });
  ctx.sfx('pop', tWhy + 0.3, { gain: 0.6 });
  lobe.lookTo(tl, tWhy + 0.45, 0.3, -1, 0.2);
  lobe.squint(tl, cue('why:goosebumps') - 0.1, 0.5);

  // ---------------------------------------------------------- 4 scan: the scanner
  fx.out(tl, h2, tScan - 0.2);
  ctx.sfx('whoosh', tScan - 0.2, { gain: 0.6 });
  tl.to(lobe, { x: 160, y: 1130, scale: 0.75, duration: 0.55, ease: ctx.EASE.move }, tScan - 0.15);
  const k1 = kicker(T, 'IN ONE STUDY', { y: 330 });
  gsap.set(k1, { autoAlpha: 0 });
  fx.in(tl, k1, cue('scan:study') - 0.15);
  const SC = [540, 720];
  const scanG = svg('g', {});
  chart.appendChild(scanG);
  const scanRing = svg('circle', { cx: SC[0], cy: SC[1], r: 290, fill: 'none', stroke: C.ink3, 'stroke-width': 90 });
  const scanEdge = svg('circle', { cx: SC[0], cy: SC[1], r: 340, fill: 'none', stroke: C.line, 'stroke-width': 8 });
  const scanIn = svg('circle', { cx: SC[0], cy: SC[1], r: 240, fill: 'none', stroke: C.line, 'stroke-width': 6 });
  scanG.append(scanRing, scanEdge, scanIn);
  const listener = figure(M, { x: SC[0], y: SC[1] + 40, size: 260, color: C.paper });
  const phones = svg('svg', { width: 260, height: 260, viewBox: '0 0 100 100' });
  phones.style.overflow = 'visible';
  phones.append(
    svg('path', { d: 'M27 30 C27 2 73 2 73 30', fill: 'none', stroke: C.coral, 'stroke-width': 6, 'stroke-linecap': 'round' }),
    svg('rect', { x: 22, y: 20, width: 12, height: 20, rx: 5, fill: C.coral }),
    svg('rect', { x: 66, y: 20, width: 12, height: 20, rx: 5, fill: C.coral }),
  );
  M.appendChild(phones); place(phones, SC[0], SC[1] + 40);
  gsap.set([scanG, listener, phones], { autoAlpha: 0 });
  const tFig = cue('scan:people') - 0.12;
  fx.in(tl, listener, tFig);
  fx.in(tl, phones, tFig + 0.12);
  ctx.sfx('pop', tFig, { gain: 0.5 });
  const notes = [[400, 520, -1], [690, 500, 1], [350, 650, -1], [740, 640, 1]].map(([x, y]) => note(chart, x, y, 1.0, C.sun));
  notes.forEach((n, i) => {
    gsap.set(n, { autoAlpha: 0 });
    const at = cue('scan:songs') - 0.1 + i * 0.12;
    tl.fromTo(n, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.3, ease: ctx.EASE.in, immediateRender: false }, at);
    tl.to(n, { y: -40, duration: 1.6, ease: 'none' }, at + 0.3);
    tl.to(n, { autoAlpha: 0, duration: 0.3 }, cue('scan:scanner') + 0.2 + i * 0.05);
  });
  ctx.sfx('ding', cue('scan:chills') - 0.1, { gain: 0.5 });
  const tScanner = cue('scan:brain') - 0.12;
  tl.set(scanG, { autoAlpha: 1 }, tScanner);
  for (const c of [scanRing, scanEdge, scanIn]) fx.draw(tl, c, tScanner, 0.55);
  ctx.sfx('swish', tScanner, { gain: 0.5 });
  lobe.lookTo(tl, tScan + 0.4, 1, -0.6, 0.25);

  // ---------------------------------------------------------- 5 dope: dopamine dots
  const head = [SC[0], SC[1] - 35];
  const burst = (cx, cy, at, n, spread, color = C.sun, rise = 1) => {
    const out = [];
    for (let i = 0; i < n; i++) {
      const a = -Math.PI / 2 + (R() - 0.5) * Math.PI * 1.4, d = spread * (0.55 + 0.45 * R());
      const c = svg('circle', { cx, cy, r: 9 + R() * 6, fill: color, opacity: 0 });
      over.appendChild(c); out.push(c);
      tl.fromTo(c, { attr: { cx, cy }, opacity: 0 }, { attr: { cx: cx + Math.cos(a) * d, cy: cy + Math.sin(a) * d * rise }, opacity: 1, duration: 0.5, ease: 'power2.out', immediateRender: false }, at + i * 0.025);
      tl.to(c, { opacity: 0, duration: 0.35 }, at + 0.75 + i * 0.015);
    }
    return out;
  };
  const tDope = cue('dope:dopamine') - 0.12;
  burst(head[0], head[1], tDope, 14, 190);
  const lDope = label(T, 'DOPAMINE', { x: 540, y: 1140, size: 64, color: C.sun, cls: 't-display' });
  gsap.set(lDope, { autoAlpha: 0 });
  fx.in(tl, lDope, tDope + 0.1);
  ctx.sfx('shimmer', tDope, { gain: 0.55 });
  lobe.lookTo(tl, tDope, 1, -0.9, 0.2);
  lobe.surprise(tl, cue('dope:reward') - 0.1, 0.4);

  // ---------------------------------------------------------- 6 twice
  const tTw = cue('twice');
  for (const n of [k1, listener, phones, lDope]) fx.out(tl, n, tTw - 0.2);
  tl.to(scanG, { autoAlpha: 0, duration: 0.25 }, tTw - 0.2);
  const h3 = headline(T, 'IT WAS RELEASED\n*TWICE*', { y: 720, size: 130 });
  gsap.set(h3, { autoAlpha: 0 });
  fx.words(tl, h3, tTw - 0.05, { stagger: 0.1 });
  ctx.sfx('thud', cue('twice:twice') - 0.06, { gain: 0.8 });
  lobe.lookTo(tl, tTw, 1, -0.5, 0.2);

  // ---------------------------------------------------------- 7 first: the song over time
  const tF = cue('first');
  fx.out(tl, h3, tF - 0.2);
  ctx.sfx('whoosh', tF - 0.2, { gain: 0.5 });
  const pan = panel(P, { x: 540, y: 770, w: 920, h: 620 });
  gsap.set(pan, { autoAlpha: 0 });
  fx.in(tl, pan, tF - 0.15, { from: 0.94, y: 10 });
  const kD = kicker(T, 'WHEN DOPAMINE IS RELEASED', { y: 380, color: C.cyan });
  gsap.set(kD, { autoAlpha: 0 });
  fx.in(tl, kD, tF);
  const CX0 = 140, CX1 = 940, BASE = 1010, PEAKX = 720, PEAKY = 560;
  const curveD = `M${CX0} 970 C280 965 380 935 460 890 C560 830 650 700 ${PEAKX} ${PEAKY} C735 535 748 570 760 650 C775 760 800 900 ${CX1} 925`;
  const band = svg('rect', { x: 520, y: 520, width: 190, height: BASE - 520, fill: C.cyan, opacity: 0, rx: 10 });
  const axis = svg('path', { d: `M${CX0} ${BASE} L${CX1} ${BASE}`, stroke: C.line, 'stroke-width': 6, 'stroke-linecap': 'round' });
  const curve = svg('path', { d: curveD, fill: 'none', stroke: C.paper, 'stroke-width': 11, 'stroke-linecap': 'round' });
  const playhead = svg('line', { x1: 0, y1: 500, x2: 0, y2: BASE, stroke: C.sun, 'stroke-width': 6, opacity: 0 });
  const peakStar = svg('path', { d: star(5, 44, 20), fill: C.coral, opacity: 0, transform: `translate(${PEAKX} ${PEAKY - 8})` });
  const chartG = svg('g', { opacity: 0 }, [band, axis, curve, playhead, peakStar]);
  chart.appendChild(chartG);
  tl.set(chartG, { opacity: 1 }, tF - 0.05);
  fx.draw(tl, curve, tF + 0.05, 0.9);
  const lSong = label(T, 'THE SONG', { x: 270, y: 905, size: 40, color: C.mute, cls: 't-display' });
  const lTime = label(T, 'TIME', { x: 870, y: 1045, size: 34, color: C.mute, cls: 't-display' });
  gsap.set([lSong, lTime], { autoAlpha: 0 });
  fx.in(tl, lSong, tF + 0.2); fx.in(tl, lTime, tF + 0.3);
  ctx.sfx('swish', tF + 0.05, { gain: 0.45 });
  // playhead: runs along the song from "first" to the peak on "peak", then on to the end
  const tPeak = cue('second:peak') - 0.08, tSame = cue('same');
  const phX = keys([[0, CX0], [tF + 0.3, CX0], [cue('first:coming'), 610], [tPeak, PEAKX], [tSame - 0.3, 800]]);
  const phOn = keys([[0, 0], [tF + 0.3, 0], [tF + 0.45, 1], [tSame - 0.35, 1], [tSame - 0.2, 0]]);
  ctx.onFrame((t) => {
    const x = phX(t).toFixed(1);
    playhead.setAttribute('x1', x); playhead.setAttribute('x2', x);
    playhead.setAttribute('opacity', phOn(t).toFixed(3));
  });
  const tBefore = cue('first:before') - 0.1;
  tl.fromTo(band, { opacity: 0 }, { opacity: 0.28, duration: 0.3, immediateRender: false }, tBefore);
  const lBefore = label(T, 'BEFORE', { x: 615, y: 480, size: 50, color: C.cyan, cls: 't-display' });
  gsap.set(lBefore, { autoAlpha: 0 });
  fx.in(tl, lBefore, tBefore);
  ctx.sfx('pop', tBefore, { gain: 0.5 });
  const tCome = cue('first:coming') - 0.1;
  burst(600, 760, tCome, 10, 150);
  ctx.sfx('shimmer', tCome, { gain: 0.5 });
  lobe.lookTo(tl, tF, 1, -0.6, 0.25);

  // ---------------------------------------------------------- 8 second: at the peak
  tl.fromTo(peakStar, { opacity: 0, scale: 0.3, svgOrigin: `${PEAKX} ${PEAKY - 8}` }, { opacity: 1, scale: 1, duration: 0.3, ease: 'back.out(2.4)', immediateRender: false }, tPeak);
  const lPeak = label(T, 'AT THE PEAK', { x: 830, y: 480, size: 50, color: C.coral, cls: 't-display' });
  gsap.set(lPeak, { autoAlpha: 0 });
  fx.in(tl, lPeak, tPeak + 0.05);
  burst(PEAKX, PEAKY, cue('second:lands') - 0.1, 14, 170);
  ctx.sfx('thud', tPeak, { gain: 0.7 });
  ctx.sfx('shimmer', cue('second:lands') - 0.1, { gain: 0.55 });
  lobe.surprise(tl, cue('second:lands') - 0.1, 0.4);

  // ---------------------------------------------------------- 9 same: the reward system
  for (const n of [pan, kD, lSong, lTime, lBefore, lPeak]) fx.out(tl, n, tSame - 0.2);
  tl.to(chartG, { opacity: 0, duration: 0.22 }, tSame - 0.2);
  ctx.sfx('whoosh', tSame - 0.2, { gain: 0.55 });
  tl.to(lobe, { x: 540, y: 960, scale: 1.25, duration: 0.6, ease: ctx.EASE.move }, tSame - 0.15);
  lobe.lookTo(tl, tSame, 0, 0, 0.2);
  const kR = kicker(T, 'YOUR REWARD SYSTEM', { y: 360, color: C.cyan });
  gsap.set(kR, { autoAlpha: 0 });
  fx.in(tl, kR, cue('same:reward') - 0.12);
  const icons = svg('g', {});
  over.appendChild(icons);
  const nIcon = note(icons, 230, 600, 1.6, C.sun);
  const appleOuter = svg('g', { transform: 'translate(850 610)' });
  const apple = svg('g', {}, [
    svg('path', { d: 'M0 -40 C-30 -62 -78 -48 -78 2 C-78 52 -40 84 -14 76 C-6 73 6 73 14 76 C40 84 78 52 78 2 C78 -48 30 -62 0 -40 Z', fill: C.coral }),
    svg('path', { d: 'M0 -42 C2 -62 8 -74 18 -82', fill: 'none', stroke: C.mint, 'stroke-width': 8, 'stroke-linecap': 'round' }),
    svg('path', { d: 'M8 -64 C24 -84 50 -82 56 -70 C40 -58 20 -58 8 -64 Z', fill: C.mint }),
  ]);
  appleOuter.appendChild(apple); icons.appendChild(appleOuter);
  const aMus = arrow(over, 300, 700, 430, 870, { color: C.sun, bend: 0.2, width: 9 });
  const aFood = arrow(over, 780, 700, 650, 870, { color: C.coral, bend: -0.2, width: 9 });
  gsap.set([nIcon, apple, aMus, aFood], { autoAlpha: 0 });
  const tSys = cue('same:system') - 0.12, tFood = cue('same:food') - 0.12;
  tl.fromTo(nIcon, { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.3, ease: ctx.EASE.in, immediateRender: false }, tSys);
  tl.set(aMus, { autoAlpha: 1 }, tSys + 0.15); fx.draw(tl, aMus.path, tSys + 0.15, 0.3);
  gsap.set(aMus.head, { opacity: 0 }); tl.to(aMus.head, { opacity: 1, duration: 0.1 }, tSys + 0.4);
  tl.fromTo(apple, { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.3, ease: ctx.EASE.in, immediateRender: false }, tFood);
  tl.set(aFood, { autoAlpha: 1 }, tFood + 0.12); fx.draw(tl, aFood.path, tFood + 0.12, 0.3);
  gsap.set(aFood.head, { opacity: 0 }); tl.to(aFood.head, { opacity: 1, duration: 0.1 }, tFood + 0.38);
  ctx.sfx('pop', tSys, { gain: 0.5 });
  ctx.sfx('pop', tFood, { gain: 0.5, pitch: 2 });
  lobe.lookTo(tl, tSys, -0.8, -0.6, 0.2);
  lobe.lookTo(tl, tFood, 0.8, -0.6, 0.2);

  // ---------------------------------------------------------- 10 idea: the prediction
  const tIdea = cue('idea');
  for (const n of [kR, icons, aMus, aFood]) fx.out(tl, n, tIdea - 0.2);
  const kI = kicker(T, 'ONE LEADING IDEA', { y: 340 });
  gsap.set(kI, { autoAlpha: 0 });
  fx.in(tl, kI, cue('idea:leading') - 0.15);
  // small chart above Lobe (x 200–880, y 470–760)
  const pD = 'M200 740 C330 735 420 700 500 650 C580 600 640 520 690 470 C705 455 715 470 725 520 C740 600 780 700 880 720';
  const pred = svg('path', { d: pD, fill: 'none', stroke: C.sun, 'stroke-width': 9, 'stroke-linecap': 'round', 'stroke-dasharray': '2 22', opacity: 0 });
  const real = svg('path', { d: pD, fill: 'none', stroke: C.cyan, 'stroke-width': 11, 'stroke-linecap': 'round', opacity: 0 });
  const mAxis = svg('path', { d: 'M200 780 L880 780', stroke: C.line, 'stroke-width': 5, 'stroke-linecap': 'round', opacity: 0 });
  const check = svg('path', { d: 'M726 430 L750 454 L796 404', fill: 'none', stroke: C.mint, 'stroke-width': 14, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', opacity: 0 });
  over.append(mAxis, pred, real, check);
  // dashed prediction: draw by revealing with a mask-like clip (a growing clip rect keeps the dashes)
  const clipId = 'mc-pred-clip';
  const clipRect = svg('rect', { x: 180, y: 380, width: 0, height: 440 });
  over.appendChild(svg('defs', {}, [svg('clipPath', { id: clipId }, [clipRect])]));
  pred.setAttribute('clip-path', `url(#${clipId})`);
  const tPred = cue('idea:predicting') - 0.15;
  tl.fromTo(mAxis, { opacity: 0 }, { opacity: 1, duration: 0.2, immediateRender: false }, cue('idea:brain') - 0.1);
  tl.set(pred, { opacity: 1 }, tPred);
  tl.fromTo(clipRect, { attr: { width: 0 } }, { attr: { width: 720 }, duration: 0.9, ease: 'power1.inOut', immediateRender: false }, tPred);
  const lPred = label(T, 'PREDICTION', { x: 330, y: 630, size: 44, color: C.sun, cls: 't-display' });
  gsap.set(lPred, { autoAlpha: 0 });
  fx.in(tl, lPred, tPred + 0.1);
  ctx.sfx('swish', tPred, { gain: 0.45 });
  lobe.lookTo(tl, tIdea, 0, -1, 0.25);
  lobe.lookTo(tl, cue('idea:next') - 0.1, 0.8, -1, 0.3);

  // ---------------------------------------------------------- 11 pay: it comes true
  const tReal = cue('pay:prediction') - 0.12;
  tl.set(real, { opacity: 1 }, tReal);
  fx.draw(tl, real, tReal, 0.75);
  ctx.sfx('rise', tReal, { gain: 0.45 });
  const tTrue = cue('pay:true') - 0.08;
  tl.fromTo(check, { opacity: 0, scale: 0.4, svgOrigin: '760 430' }, { opacity: 1, scale: 1, duration: 0.28, ease: 'back.out(2.5)', immediateRender: false }, tTrue);
  ctx.sfx('ding', tTrue, { gain: 0.6 });
  const tPays = cue('pay:pays') - 0.1;
  burst(540, 900, tPays, 18, 260, C.sun, 0.8);
  ctx.sfx('shimmer', tPays, { gain: 0.65 });
  lobe.surprise(tl, tPays, 0.5);

  // ---------------------------------------------------------- 12 chill: the payment reaches the skin
  for (const n of [kI, lPred]) fx.out(tl, n, tChill - 0.2);
  tl.to([pred, real, mAxis, check], { opacity: 0, duration: 0.22 }, tChill - 0.2);
  tl.to(lobe, { x: 160, y: 1130, scale: 0.75, duration: 0.5, ease: ctx.EASE.move }, tChill - 0.2);
  ctx.sfx('whoosh', tChill - 0.2, { gain: 0.5 });
  lobe.lookTo(tl, tChill + 0.2, 0.8, -1, 0.25);
  const tPay2 = cue('chill:payment') - 0.1;
  const flyers = [];
  for (let i = 0; i < 7; i++) {
    const c = svg('circle', { r: 11, fill: C.sun, opacity: 0 });
    over.appendChild(c); flyers.push(c);
    const tx = 260 + i * 70, ty = ARM_Y + 40 - i * 2;
    tl.fromTo(c, { attr: { cx: 200, cy: 1060 }, opacity: 0 }, { attr: { cx: tx, cy: ty }, opacity: 1, duration: 0.45, ease: 'power2.out', immediateRender: false }, tPay2 + i * 0.06);
    tl.to(c, { opacity: 0, duration: 0.3 }, tPay2 + 0.5 + i * 0.06);
  }
  ctx.sfx('swish', tPay2, { gain: 0.45 });
  ctx.sfx('shimmer', tRipple, { gain: 0.6 });

  // ---------------------------------------------------------- 13 loop
  lobe.lookTo(tl, cue('loop:saw') - 0.1, 0.4, -1, 0.25);
  lobe.blink(tl, cue('loop:coming') + 0.1);
  fx.out(tl, lobe, tAnd);
  ctx.sfx('whoosh', tAnd, { gain: 0.45 });
  tl.fromTo(h1, { autoAlpha: 0, scale: 0.92 }, { autoAlpha: 1, scale: 1, y: 262, duration: 0.35, ease: 'power3.out', immediateRender: false }, Math.min(tAnd + 0.2, END - 0.45));
}
