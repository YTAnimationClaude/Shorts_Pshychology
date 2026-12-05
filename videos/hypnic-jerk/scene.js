// The hypnic jerk (Oswald 1959; Saper, Chou & Scammell 2001; Calandra-Buonaura et al. 2014). Format "why-you".
// Storyboard (stage x 70–1010, y 290–1200; captions ~1310):
//  1 hook        frame 0: "YOU'RE ALMOST ASLEEP", Lobe in bed with sleepy eyes, moon, drifting Z's.
//                "Then you fall": headline "THEN YOU FALL", the whole bed drops, speed lines rush up.
//  2 jolt        bed snaps back, Lobe hops, coral jolt marks, eyes wide open.
//  3 why         headline "SO WHY DOES THIS HAPPEN?" (captions off), Lobe looks up at it.
//  4 name        bed out; kicker + "HYPNIC JERK" + chip (Oswald 1959); a row of 10 people, most light up.
//  5 switch      panel with two meters: WAKING SYSTEM drains, SLEEP SYSTEM fills; chip (Saper 2001); Lobe drifts off.
//  6 rough       the meters judder, a coral spark at the crossover.
//  7 burst       Lobe on top, a wire to three muscle traces (neck, arms, legs); a coral pulse runs down,
//                all three traces spike together; Lobe startled.
//  8 senses      three icons pop on their words: falling, a flash (small star, no screen flash), a snap.
//  9 normal      headline "A NORMAL PART OF FALLING ASLEEP" (captions off).
// 10 unknown     big question mark, kicker "OPEN QUESTION", Lobe looks at it.
// 11 loop        everything back to frame 0: bed, Lobe in bed, eyes closing, headline.
import { background, headline, label, kicker, chip, fx, canvas, Lobe, figure, place, C, svg, clamp, lerp } from '/engine/js/kit.js';

export const tail = 0.35;
export const thumbAt = 0;
export const thumb = { line: 'WHY YOUR BODY\n*JOLTS* AWAKE' };
export const captionPos = { y: 1310, yQuiet: 1290 };

const BLUE = '#5468FF';
const BED = { x: 540, y: 910 }, BLANKET = { x: 575, y: 910 }, MOON = { x: 880, y: 440 };
const LB = { x: 300, y: 798 };          // Lobe in bed

function box(parent, w, h, x, y) {      // an SVG centred on (x, y) with its origin in the middle
  const s = svg('svg', { width: w, height: h, viewBox: `${-w / 2} ${-h / 2} ${w} ${h}` });
  s.style.overflow = 'visible';
  parent.appendChild(s); place(s, x, y);
  return s;
}

function keyed(keys, t) {               // piecewise-linear value from [[t, v], ...]
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    const [t1, v1] = keys[i], [t0, v0] = keys[i - 1];
    if (t <= t1) return t1 === t0 ? v1 : lerp(v0, v1, (t - t0) / (t1 - t0));
  }
  return keys[keys.length - 1][1];
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  const END = ctx.dur + tail;
  background(ctx, { glowA: C.violet, glowB: BLUE });
  const back = canvas(ctx.layer('back', 5));
  const L = ctx.layer('main', 10);
  const over = canvas(ctx.layer('overlay', 20));

  // ---------------------------------------------------------- phase 1: in bed (frame 0)
  const moon = box(L, 160, 160, MOON.x, MOON.y);
  moon.appendChild(svg('defs', {}, [svg('mask', { id: 'moonmask' }, [
    svg('rect', { x: -80, y: -80, width: 160, height: 160, fill: '#fff' }),
    svg('circle', { cx: 26, cy: -18, r: 52, fill: '#000' })])]));
  moon.appendChild(svg('circle', { cx: 0, cy: 0, r: 58, fill: C.paper, opacity: 0.85, mask: 'url(#moonmask)' }));

  const bed = box(L, 880, 420, BED.x, BED.y);
  bed.appendChild(svg('rect', { x: -412, y: -222, width: 46, height: 330, rx: 18, fill: C.ink3 }));         // headboard
  bed.appendChild(svg('rect', { x: 364, y: -112, width: 34, height: 220, rx: 14, fill: C.ink3 }));          // footboard
  bed.appendChild(svg('rect', { x: -380, y: 40, width: 22, height: 70, rx: 6, fill: C.ink3 }));              // legs
  bed.appendChild(svg('rect', { x: 336, y: 40, width: 22, height: 70, rx: 6, fill: C.ink3 }));
  bed.appendChild(svg('rect', { x: -392, y: -32, width: 772, height: 84, rx: 26, fill: '#3A4680' }));        // mattress
  bed.appendChild(svg('ellipse', { cx: -250, cy: -48, rx: 122, ry: 44, fill: C.paper, opacity: 0.92 }));   // pillow

  const lobe = Lobe(L, { x: LB.x, y: LB.y, size: 220, shadow: false });
  lobe.idle(ctx, { amp: 4, speed: 1.2 });

  const blanket = box(L, 760, 240, BLANKET.x, BLANKET.y);
  blanket.appendChild(svg('path', { d: 'M-352 58 L-352 -36 C-300 -80 -170 -64 -90 -44 C40 -14 210 -44 350 -30 L350 58 Q350 74 334 74 L-336 74 Q-352 74 -352 58 Z', fill: BLUE }));
  blanket.appendChild(svg('path', { d: 'M-352 -6 C-260 -40 -150 -28 -90 -16 C40 10 210 -16 350 -2', fill: 'none', stroke: '#7385FF', 'stroke-width': 8, 'stroke-linecap': 'round' }));

  // drifting Z's: whole number of cycles over the video, so the last frame matches the first
  const zs = [0, 1, 2].map((i) => label(L, 'Z', { x: 0, y: 0, size: 58 + i * 10, color: C.mute, cls: 't-display' }));
  const cycles = Math.max(1, Math.round(END / 2.6));
  const zVis = [[0, 1], [cue('hook:Then') - 0.2, 1], [cue('hook:Then'), 0], [cue('loop:edge') - 0.4, 0], [END - 0.3, 1], [END, 1]];
  ctx.onFrame((t) => {
    const vis = keyed(zVis, t);
    zs.forEach((z, i) => {
      const p = ((t / END) * cycles + i / 3) % 1;
      const o = Math.sin(p * Math.PI) * 0.9 * vis;
      gsap.set(z, { x: LB.x + 110 + p * 70 + i * 6, y: LB.y - 90 - p * 150, autoAlpha: o, rotation: -12 });
    });
  });

  const h1 = headline(L, "YOU'RE *ALMOST* ASLEEP", { y: 262, size: 96 });

  // the fall: everything in bed drops, speed lines rush up
  const tFall = cue('hook:fall') - 0.08, tJolt = cue('jolt:jolts') - 0.08;
  const h1b = headline(L, 'THEN YOU *FALL*', { y: 262, size: 112 });
  gsap.set(h1b, { autoAlpha: 0 });
  fx.out(tl, h1, cue('hook:Then') - 0.12);
  fx.words(tl, h1b, cue('hook:Then') - 0.05, { stagger: 0.1 });
  const DROP = 170;
  tl.to(bed, { y: BED.y + DROP, duration: 0.45, ease: 'power2.in' }, tFall);
  tl.to(blanket, { y: BLANKET.y + DROP, duration: 0.45, ease: 'power2.in' }, tFall);
  tl.to(lobe, { y: LB.y + DROP - 30, duration: 0.45, ease: 'power2.in' }, tFall);
  ctx.sfx('drop', tFall, { gain: 0.9 });
  const speed = [140, 230, 330, 760, 860, 950].map((x, i) => {
    const ln = svg('line', { x1: x, y1: 0, x2: x, y2: 0, stroke: C.paper, 'stroke-width': 6, 'stroke-linecap': 'round', opacity: 0 });
    back.appendChild(ln); return { ln, x, off: i * 173 };
  });
  ctx.onFrame((t) => {
    const on = clamp((t - tFall) * 6) * clamp((tJolt + 0.1 - t) * 8);
    for (const s of speed) {
      const yy = 1150 - (((t - tFall) * 1900 + s.off) % 900);
      s.ln.setAttribute('y1', yy.toFixed(1)); s.ln.setAttribute('y2', (yy + 150).toFixed(1));
      s.ln.setAttribute('opacity', (0.45 * on).toFixed(3));
    }
  });

  // ---------------------------------------------------------- phase 2: the jolt
  tl.to(bed, { y: BED.y, duration: 0.14, ease: 'expo.out' }, tJolt);
  tl.to(blanket, { y: BLANKET.y, duration: 0.14, ease: 'expo.out' }, tJolt);
  tl.to(lobe, { y: LB.y - 80, duration: 0.16, ease: 'expo.out' }, tJolt);
  tl.to(lobe, { y: LB.y, duration: 0.35, ease: 'bounce.out' }, tJolt + 0.18);
  const marks = box(L, 420, 420, LB.x, LB.y - 40);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 - Math.PI / 2 + 0.2;
    if (Math.sin(a) > 0.5) continue;                                         // nothing under the blanket line
    marks.appendChild(svg('line', { x1: Math.cos(a) * 150, y1: Math.sin(a) * 150, x2: Math.cos(a) * 196, y2: Math.sin(a) * 196, stroke: C.coral, 'stroke-width': 11, 'stroke-linecap': 'round' }));
  }
  fx.in(tl, marks, tJolt, { from: 0.6, y: 0, dur: 0.2 });
  fx.out(tl, marks, tJolt + 0.75);
  fx.out(tl, h1b, tJolt - 0.05);
  ctx.sfx('thud', tJolt, { gain: 1 });
  lobe.surprise(tl, tJolt, 1.6);
  lobe.lookTo(tl, cue('jolt:wide'), 0.4, -0.3, 0.2);

  // ---------------------------------------------------------- phase 3: why
  const h2 = headline(L, 'SO WHY DOES\nTHIS *HAPPEN?*', { y: 300, size: 96 });
  gsap.set(h2, { autoAlpha: 0 });
  fx.words(tl, h2, cue('why') - 0.08, { stagger: 0.09 });
  ctx.sfx('pop', cue('why') - 0.05, { gain: 0.6 });
  lobe.lookTo(tl, cue('why') + 0.1, 0.5, -1, 0.3);
  tl.to(moon, { y: MOON.y + 60, duration: 0.4, ease: ctx.EASE.move }, cue('why') - 0.25);

  // ---------------------------------------------------------- phase 4: the name
  const tName = cue('name');
  for (const n of [h2, bed, blanket, moon]) fx.out(tl, n, tName - 0.22);
  ctx.sfx('whoosh', tName - 0.2, { gain: 0.7 });
  tl.to(lobe, { x: 540, y: 1010, scale: 0.62, duration: 0.6, ease: ctx.EASE.move }, tName - 0.2);
  lobe.lookTo(tl, tName, 0, -1, 0.3);
  const k1 = kicker(L, "IT'S CALLED A", { y: 380 });
  const h3 = headline(L, 'HYPNIC *JERK*', { y: 510, size: 150 });
  const c1 = chip(L, 'Oswald · Brain · 1959', { y: 1160 });
  fx.in(tl, k1, cue('name:called') - 0.1);
  fx.words(tl, h3, cue('name:hypnic') - 0.1, { stagger: 0.16 });
  ctx.sfx('thud', cue('name:jerk') - 0.05, { gain: 0.7 });
  fx.in(tl, c1, cue('name:jerk') + 0.1);
  ctx.sfx('tick', cue('name:jerk') + 0.1, { gain: 0.8 });
  const people = [], lit = [];
  for (let i = 0; i < 10; i++) {
    const x = 162 + i * 84;
    people.push(figure(L, { x, y: 790, size: 78, color: '#3A4680' }));
    if (i !== 2 && i !== 6 && i !== 9) lit.push(figure(L, { x, y: 790, size: 78, color: C.sun }));
  }
  const crowd = [...people, ...lit];
  people.forEach((p, i) => fx.in(tl, p, cue('name:jerk') + 0.25 + i * 0.03, { dur: 0.3 }));
  lit.forEach((p) => gsap.set(p, { autoAlpha: 0 }));
  lit.forEach((p, i) => tl.to(p, { autoAlpha: 1, duration: 0.18 }, cue('name:Most') - 0.05 + i * 0.07));
  ctx.sfx('shimmer', cue('name:Most') - 0.05, { gain: 0.6 });
  lobe.lookTo(tl, cue('name:Most'), 0, -0.6, 0.3);

  // ---------------------------------------------------------- phase 5: the switch
  const tSw = cue('switch');
  for (const n of [k1, h3, c1, ...crowd]) fx.out(tl, n, tSw - 0.22);
  ctx.sfx('swish', tSw - 0.2, { gain: 0.6 });
  const k2 = kicker(L, 'THE HANDOVER', { y: 380 });
  const pnl = box(L, 880, 480, 540, 700);
  pnl.appendChild(svg('rect', { x: -430, y: -230, width: 860, height: 460, rx: 44, fill: C.ink3, stroke: C.line, 'stroke-width': 4 }));
  const BX0 = -360, BW = 720, BH = 50, Y1 = -60, Y2 = 140;
  const mkMeter = (y, color) => {
    pnl.appendChild(svg('rect', { x: BX0, y: y - BH / 2, width: BW, height: BH, rx: BH / 2, fill: 'rgba(244,241,234,.10)' }));
    const f = svg('rect', { x: BX0, y: y - BH / 2, width: BW, height: BH, rx: BH / 2, fill: color });
    pnl.appendChild(f); return f;
  };
  const wakeBar = mkMeter(Y1, C.sun), sleepBar = mkMeter(Y2, C.cyan);
  const wakeLbl = label(L, 'WAKING SYSTEM', { y: 700 + Y1 - 78, size: 50, color: C.sun, cls: 't-display' });
  const sleepLbl = label(L, 'SLEEP SYSTEM', { y: 700 + Y2 - 78, size: 50, color: C.cyan, cls: 't-display' });
  const spark = box(L, 200, 200, 540, 740);
  spark.appendChild(svg('path', { d: 'M-18 -78 L22 -18 L-8 -10 L26 74 L-30 2 L0 -6 Z', fill: C.coral }));
  gsap.set(spark, { autoAlpha: 0 });
  const c2 = chip(L, 'Saper, Chou &amp; Scammell · Trends Neurosci · 2001', { y: 1160, tag: 'THEORY' });
  fx.in(tl, k2, tSw + 0.02);
  fx.in(tl, pnl, tSw + 0.05, { from: 0.88 });
  fx.in(tl, wakeLbl, tSw + 0.15); fx.in(tl, sleepLbl, tSw + 0.25);
  ctx.sfx('pop', tSw + 0.05, { gain: 0.6 });
  fx.in(tl, c2, cue('switch:hands') - 0.1);
  ctx.sfx('tick', cue('switch:hands') - 0.1, { gain: 0.8 });
  const tRough = cue('rough'), tBurst = cue('burst');
  const wakeK = [[0, 1], [cue('switch:powers') - 0.1, 1], [cue('switch:down.end') + 0.2, 0.14]];
  const sleepK = [[0, 0.1], [cue('switch:takes') - 0.1, 0.1], [cue('switch:over.end') + 0.2, 1]];
  ctx.onFrame((t) => {
    const j = clamp((t - tRough) * 3) * clamp((tBurst - t) * 3);
    const w = clamp(keyed(wakeK, t) + j * 0.22 * Math.abs(Math.sin(t * 21)));
    const s = clamp(keyed(sleepK, t) - j * 0.25 * Math.abs(Math.sin(t * 17 + 1)), 0.06, 1);
    wakeBar.setAttribute('width', (BW * w).toFixed(1));
    sleepBar.setAttribute('width', (BW * s).toFixed(1));
  });
  ctx.sfx('swish', cue('switch:powers') - 0.1, { gain: 0.45, pitch: -4 });
  ctx.sfx('rise', cue('switch:takes') - 0.1, { gain: 0.5 });
  lobe.lookTo(tl, cue('switch:waking') - 0.1, -0.3, -1, 0.3);
  lobe.lookTo(tl, cue('switch:sleep') - 0.1, -0.3, -0.4, 0.3);

  // ---------------------------------------------------------- phase 6: not always smooth
  fx.in(tl, spark, cue('rough:smooth') - 0.12, { from: 0.4, y: 0, dur: 0.25 });
  fx.pulse(tl, spark, cue('rough:smooth') + 0.25, { scale: 1.18 });
  ctx.sfx('pop', cue('rough:smooth') - 0.12, { gain: 0.7, pitch: -3 });

  // ---------------------------------------------------------- phase 7: the burst
  const tB = cue('burst');
  for (const n of [k2, pnl, wakeLbl, sleepLbl, spark, c2]) fx.out(tl, n, tB - 0.22);
  ctx.sfx('whoosh', tB - 0.2, { gain: 0.6 });
  tl.to(lobe, { x: 540, y: 470, scale: 1, duration: 0.6, ease: ctx.EASE.move }, tB - 0.2);
  lobe.lookTo(tl, tB + 0.2, 0, 1, 0.3);
  const TR = [{ y: 800, name: 'NECK' }, { y: 920, name: 'ARMS' }, { y: 1040, name: 'LEGS' }];
  const TX0 = 300, TX1 = 870, SPX = 600;
  const wireD = `M540 620 V680 H240 V${TR[2].y} ` + TR.map((r) => `M240 ${r.y} H${TX0 - 10}`).join(' ');
  const burstG = svg('g', {}); over.appendChild(burstG);
  burstG.appendChild(svg('rect', { x: 110, y: 720, width: 860, height: 400, rx: 40, fill: C.ink3, stroke: C.line, 'stroke-width': 4 }));
  burstG.appendChild(svg('path', { d: wireD, fill: 'none', stroke: '#3A4680', 'stroke-width': 10, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
  const pulseA = svg('path', { d: `M540 620 V680 H240 V${TR[2].y}`, fill: 'none', stroke: C.coral, 'stroke-width': 12, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  burstG.appendChild(pulseA);
  const band = svg('rect', { x: SPX - 70, y: 740, width: 140, height: 360, rx: 26, fill: 'none', stroke: C.coral, 'stroke-width': 6, 'stroke-dasharray': '16 12', opacity: 0 });
  burstG.appendChild(band);
  const noise = ctx.rng('emg'); const NZ = Array.from({ length: 400 }, () => noise() * 2 - 1);
  const traces = TR.map((r) => { const p = svg('path', { d: '', fill: 'none', stroke: C.paper, 'stroke-width': 6, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }); burstG.appendChild(p); return p; });
  const trLbls = TR.map((r) => label(L, r.name, { x: 178, y: r.y, size: 40, color: C.mute, cls: 't-body' }));
  // labels sit inside the panel (over layer is on top): move them to the overlay's z by re-parenting
  const trLayer = ctx.layer('labels', 21); trLbls.forEach((n) => trLayer.appendChild(n));
  gsap.set(burstG, { autoAlpha: 0 }); trLbls.forEach((n) => gsap.set(n, { autoAlpha: 0 }));
  tl.to(burstG, { autoAlpha: 1, duration: 0.3 }, tB + 0.05);
  trLbls.forEach((n, i) => tl.to(n, { autoAlpha: 1, duration: 0.25 }, tB + 0.15 + i * 0.08));
  ctx.sfx('pop', tB + 0.05, { gain: 0.5 });
  const tPulse = cue('burst:burst') - 0.1, tTw = cue('burst:twitch') - 0.05;
  pulseA.setAttribute('pathLength', 1); pulseA.style.strokeDasharray = '0.18 1.2';
  ctx.onFrame((t) => {
    const p = clamp((t - tPulse) / Math.max(0.3, tTw - tPulse));
    pulseA.style.strokeDashoffset = (0.18 - p * 1.2).toFixed(4);
    pulseA.style.opacity = (p > 0 && p < 1) ? 1 : 0;
    const A = t < tTw ? 0 : Math.exp(-(t - tTw) / 0.9) * clamp((t - tTw) * 14);
    const k = Math.floor(t * 24);
    traces.forEach((path, i) => {
      let d = '';
      for (let x = TX0, n = 0; x <= TX1; x += 10, n++) {
        const u = (x - SPX) / 56;
        const spike = Math.sin(u * 3.1 + i) * Math.exp(-u * u) * 72 * A;
        const yy = TR[i].y + NZ[(n + k + i * 97) % 400] * 3 + spike;
        d += (n ? 'L' : 'M') + x + ' ' + yy.toFixed(1);
      }
      path.setAttribute('d', d);
    });
  });
  ctx.sfx('swish', tPulse, { gain: 0.55, pitch: 3 });
  tl.fromTo(band, { opacity: 0 }, { opacity: 1, duration: 0.12, immediateRender: false }, tTw);
  ctx.sfx('thud', tTw, { gain: 1 });
  lobe.surprise(tl, tTw, 0.7);

  // ---------------------------------------------------------- phase 8: falling, flash, snap
  const tS = cue('senses');
  tl.to([burstG, ...trLbls], { autoAlpha: 0, duration: 0.22 }, tS - 0.22);
  ctx.sfx('swish', tS - 0.2, { gain: 0.5 });
  lobe.lookTo(tl, tS, 0, 0.4, 0.3);
  const ICY = 860;
  const iFall = box(L, 240, 240, 230, ICY);
  for (const [x, y1, y2] of [[-60, -110, -40], [0, -120, -70], [60, -110, -40]]) iFall.appendChild(svg('line', { x1: x, y1, x2: x, y2, stroke: C.paper, 'stroke-width': 9, 'stroke-linecap': 'round', opacity: 0.45 }));
  iFall.appendChild(svg('path', { d: 'M0 -40 V80 M-50 34 L0 84 L50 34', fill: 'none', stroke: C.sun, 'stroke-width': 22, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
  const iFlash = box(L, 240, 240, 540, ICY);
  const star = []; for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2, r = i % 2 ? 40 : 104; star.push(`${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`); }
  iFlash.appendChild(svg('path', { d: 'M' + star.join(' L') + ' Z', fill: C.sun }));
  iFlash.appendChild(svg('circle', { cx: 0, cy: 0, r: 24, fill: C.paper }));
  const iSnap = box(L, 260, 240, 850, ICY);
  const jag = []; for (let i = 0; i < 14; i++) { const a = (i / 14) * Math.PI * 2, r = i % 2 ? 58 : 92; jag.push(`${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r * 0.9).toFixed(1)}`); }
  iSnap.appendChild(svg('path', { d: 'M' + jag.join(' L') + ' Z', fill: C.coral }));
  iSnap.appendChild(svg('path', { d: 'M-14 -40 L10 -6 L-10 2 L14 40', fill: 'none', stroke: C.ink, 'stroke-width': 10, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
  for (const s of [-1, 1]) for (const r of [112, 136]) iSnap.appendChild(svg('path', { d: `M${s * r * 0.78} ${-r * 0.5} Q${s * r} 0 ${s * r * 0.78} ${r * 0.5}`, fill: 'none', stroke: C.paper, 'stroke-width': 8, 'stroke-linecap': 'round', opacity: 0.55 }));
  const slots = [230, 540, 850].map((x) => { const c = svg('circle', { cx: x, cy: ICY, r: 112, fill: 'rgba(28,37,80,.6)', stroke: C.line, 'stroke-width': 6, 'stroke-dasharray': '18 14' }); back.appendChild(c); return c; });
  slots.forEach((c, i) => fx.in(tl, c, tS + 0.05 + i * 0.12, { y: 0, dur: 0.3 }));
  ctx.sfx('pop', tS + 0.05, { gain: 0.5 });
  const flashRing = svg('circle', { cx: 540, cy: ICY, r: 40, fill: 'none', stroke: C.sun, 'stroke-width': 7, opacity: 0 }); over.appendChild(flashRing);
  const tF1 = cue('senses:falling') - 0.1, tF2 = cue('senses:flash') - 0.1, tF3 = cue('senses:snap') - 0.1;
  fx.in(tl, iFall, tF1); tl.fromTo(iFall, { y: ICY - 40 }, { y: ICY, duration: 0.45, ease: 'power2.in', immediateRender: false }, tF1);
  ctx.sfx('drop', tF1, { gain: 0.6 });
  lobe.lookTo(tl, tF1, -0.9, 0.7, 0.2);
  fx.in(tl, iFlash, tF2, { from: 0.4 });
  tl.fromTo(flashRing, { attr: { r: 90 }, opacity: 0.9 }, { attr: { r: 190 }, opacity: 0, duration: 0.55, ease: 'power2.out', immediateRender: false }, tF2 + 0.05);
  ctx.sfx('shimmer', tF2, { gain: 0.6 });
  lobe.lookTo(tl, tF2, 0, 1, 0.2);
  fx.in(tl, iSnap, tF3, { from: 0.5 });
  ctx.sfx('thud', tF3 + 0.05, { gain: 0.8 });
  lobe.lookTo(tl, tF3, 0.9, 0.7, 0.2);
  lobe.surprise(tl, tF3 + 0.05, 0.5);

  // ---------------------------------------------------------- phase 9: normal
  const tN = cue('normal');
  for (const n of [iFall, iFlash, iSnap, ...slots]) fx.out(tl, n, tN - 0.22);
  const h4 = headline(L, 'A *NORMAL* PART OF\nFALLING ASLEEP.', { y: 880, size: 100 });
  gsap.set(h4, { autoAlpha: 0 });
  fx.words(tl, h4, tN - 0.05, { stagger: 0.09 });
  ctx.sfx('thud', cue('normal:normal') - 0.05, { gain: 0.7 });
  lobe.lookTo(tl, tN, 0, 1, 0.3);

  // ---------------------------------------------------------- phase 10: still not settled
  const tU = cue('unknown');
  fx.out(tl, h4, tU - 0.2);
  tl.to(lobe, { x: 360, y: 560, duration: 0.55, ease: ctx.EASE.move }, tU - 0.2);
  lobe.lookTo(tl, tU, 1, -0.2, 0.3);
  const q = label(L, '?', { x: 760, y: 560, size: 400, color: C.sun, cls: 't-display' });
  const k3 = kicker(L, 'OPEN QUESTION', { y: 900 });
  const qRing = svg('circle', { cx: 760, cy: 560, r: 60, fill: 'none', stroke: C.sun, 'stroke-width': 7, opacity: 0 }); over.appendChild(qRing);
  fx.in(tl, q, cue('unknown:exactly') - 0.15, { from: 0.5 });
  ctx.sfx('pop', cue('unknown:exactly') - 0.15, { gain: 0.7 });
  fx.in(tl, k3, cue('unknown:still') - 0.1);
  tl.fromTo(qRing, { attr: { r: 150 }, opacity: 0.9 }, { attr: { r: 260 }, opacity: 0, duration: 0.6, ease: 'power2.out', immediateRender: false }, cue('unknown:settled') - 0.1);
  fx.pulse(tl, q, cue('unknown:settled') - 0.1, { scale: 1.1 });
  ctx.sfx('ding', cue('unknown:settled') - 0.1, { gain: 0.6 });

  // ---------------------------------------------------------- loop back to frame 0
  const tL = cue('loop');
  for (const n of [q, k3]) fx.out(tl, n, tL - 0.15);
  ctx.sfx('whoosh', tL - 0.1, { gain: 0.6 });
  tl.set(bed, { x: BED.x, y: BED.y + 30, scale: 0.9 }, tL - 0.05);
  tl.set(blanket, { x: BLANKET.x, y: BLANKET.y + 30, scale: 0.9 }, tL - 0.05);
  tl.set(moon, { x: MOON.x, y: MOON.y + 30, scale: 0.9 }, tL - 0.05);
  tl.to([bed, blanket], { autoAlpha: 1, y: (i) => (i ? BLANKET.y : BED.y), scale: 1, duration: 0.5, ease: 'power3.out' }, tL);
  tl.to(moon, { autoAlpha: 1, y: MOON.y, scale: 1, duration: 0.5, ease: 'power3.out' }, tL + 0.15);
  tl.to(lobe, { x: LB.x, y: LB.y, scale: 1, duration: 0.6, ease: ctx.EASE.move }, tL);
  lobe.lookTo(tl, tL + 0.3, 0, 0, 0.4);
  tl.to(h1, { autoAlpha: 1, scale: 1, y: 262, duration: 0.35 }, END - 0.55);

  // Lobe's eyelids: sleepy at the start and end, wide awake after the jolt, drifting during the handover
  const lidK = [
    [0, 0.72], [tJolt - 0.04, 0.72], [tJolt + 0.04, 0],
    [cue('switch:drift'), 0], [cue('switch.end'), 0.6], [tTw - 0.05, 0.6], [tTw + 0.03, 0],
    [tN, 0], [tN + 0.4, 0.3], [tU - 0.1, 0.3], [tU + 0.2, 0],
    [tL + 0.3, 0], [END - 0.3, 0.72], [END, 0.72],
  ];
  const blinks = [cue('why') + 0.25, cue('name:jerk') + 0.4, cue('senses:light') + 0.1, cue('unknown:settled') + 0.4];
  ctx.onFrame((t) => {
    let v = keyed(lidK, t);
    for (const b of blinks) v = Math.max(v, 1 - Math.abs(t - b) / 0.09);
    lobe.lid(clamp(v));
  });
}
