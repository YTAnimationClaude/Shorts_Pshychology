// The nasal cycle: tissue inside one side of the nose swells while the other side shrinks, so one nostril
// carries most of the air; the sides swap every few hours. Format "try-it" (length test: short).
// Storyboard (stage x 70–1010, y 290–1200; captions ~1310):
//  1 hook    frame 0: "YOUR BRAIN SWITCHED OFF / HALF YOUR NOSE" over a big flat nose (front view). Under the left
//            nostril a thick sun-yellow airflow stream rises; under the right one only a thin grey trickle.
//            On "half" rings on the right nostril.
//  2 instr   headline "CLOSE *ONE* NOSTRIL" (captions off); a flat finger presses the left wing: left stream stops.
//  3 sniff   headline "SNIFF. NOW THE *OTHER* SIDE" (captions off); the thin right stream pulses on "Sniff";
//            on "other" the finger jumps to the right wing: the left stream flows thick.
//  4 feel    hold: "WHICH SIDE WAS *EASIER*?" rings on the left stream.
//  5 result  finger out, both streams back; labels EASY (sun) / HARD (mute) beside the streams.
//  6 swell   nose out, a cross-section panel: two dark airways with coral tissue lobes; the right tissue swells,
//            its stream thins.
//  7 shrink  the left tissue shrinks, its stream thickens.
//  8 name    headline "IT'S CALLED / THE NASAL *CYCLE*" over the panel (captions off).
//  9 swap    a clock above the panel spins; the tissues swap sides, so do the streams.
// 10 rest    labels RESTING (mute) under the swollen side, WORKING (sun) under the open side; a small "z".
// 11 study   scent dots drift up both airways; two smell bubbles above show different blobs (mint vs violet).
// 12 line    panel out, the nose back as on frame 0; "YOU'VE BREATHED IN *SHIFTS* / YOUR WHOLE LIFE"
//            (captions off); Lobe pops in at the lower right and looks at the nose.
// 13 loop    Lobe out, hook headline back: everything as on frame 0.
import { background, headline, label, fx, canvas, Lobe, C, svg } from '/engine/js/kit.js';

export const tail = 0.35;
export const thumbAt = 0;
export const thumb = { line: 'HALF YOUR NOSE\nIS *OFF*' };
export const captionPos = { y: 1310, yQuiet: 1290 };

const SKIN = '#5468FF', SHADE = '#3A49C9', LITE = '#7A8BFF', HOLE = '#050816', BLACK = '#04060F';
const FINGER = '#6E80FF', NAIL = '#B4BCFF', TISSUE = '#FF7A6E', TISSUE_D = '#D94B42';
const NL = [470, 902], NR = [610, 902];             // nostrils (front view)
const WL = [398, 842], WR = [682, 842];             // nose wings, where the finger presses
const F0 = { L: 1.0, R: 0.22 };                     // frame-0 flow: left works, right rests

export default function build(ctx) {
  const { tl, cue } = ctx;
  const END = ctx.dur + tail;
  background(ctx, { glowA: C.violet, glowB: C.cyan });
  const back = canvas(ctx.layer('back', 8));
  const stage = canvas(ctx.layer('main', 10));
  const over = canvas(ctx.layer('overlay', 20));
  const T = ctx.layer('text', 25);
  const LB = ctx.layer('lobe', 22);
  const hide = (n) => gsap.set(n, { autoAlpha: 0 });
  const K = Math.max(1, Math.round(END * 0.85)) / END;   // stream speed: a whole number of cycles over the video (loop)
  const mixC = gsap.utils.interpolate(C.mute, C.sun);

  const ringAt = (x, y, color) => { const c = svg('circle', { cx: x, cy: y, r: 20, fill: 'none', stroke: color, 'stroke-width': 7, opacity: 0 }); over.appendChild(c); return c; };
  const ringPulse = (x, y, at, { color = C.sun, r1 = 40, r2 = 150, dur = 0.55 } = {}) =>
    tl.fromTo(ringAt(x, y, color), { attr: { r: r1 }, opacity: 0.95 }, { attr: { r: r2 }, opacity: 0, duration: dur, ease: 'power2.out', immediateRender: false }, at);

  // ------------------------------------------------------------ airflow stream (procedural, loop-safe)
  // particles rise from y0 (bottom) to y1 (top), spread over halfW at the bottom, narrowing to topW at the top
  function stream(parent, { x, y0, y1, halfW, topW, n = 28, seed, flow }) {
    const g = svg('g', {}); parent.appendChild(g);
    const r = ctx.rng(seed);
    const P = [];
    for (let i = 0; i < n; i++) {
      const d = svg('line', { x1: 0, y1: 0, x2: 0, y2: 26, stroke: C.sun, 'stroke-width': 9, 'stroke-linecap': 'round' });
      g.appendChild(d);
      P.push({ d, u: r() * 2 - 1, p: r(), k: (i % 3 === 0 ? 1 : i % 3 === 1 ? 2 : 3) });
    }
    const st = { flow, x, y0, y1, halfW, topW, on: 1 };
    ctx.onFrame((t) => {
      const f = st.flow, col = mixC(Math.min(1, Math.max(0, (f - 0.25) / 0.55)));
      const vis = f * n;
      for (let i = 0; i < n; i++) {
        const q = (P[i].p + K * P[i].k * t) % 1;
        const w = st.topW + (st.halfW * (0.35 + 0.65 * f) - st.topW) * (1 - q);
        const px = st.x + P[i].u * w, py = st.y0 + (st.y1 - st.y0) * q;
        const a = Math.min(1, Math.max(0, vis - i)) * Math.sin(Math.PI * q) * st.on;
        P[i].d.setAttribute('transform', `translate(${px.toFixed(1)} ${py.toFixed(1)})`);
        P[i].d.setAttribute('opacity', a.toFixed(3));
        P[i].d.setAttribute('stroke', col);
        P[i].d.setAttribute('stroke-width', (6 + 4 * f).toFixed(1));
      }
    });
    st.g = g;
    return st;
  }

  // ------------------------------------------------------------ the nose (front view), frame 0
  const nose = svg('g', {}); stage.appendChild(nose);
  nose.appendChild(svg('path', { d: 'M492 352 C484 512 430 636 392 752 C372 812 380 860 420 884 L660 884 C700 860 708 812 688 752 C650 636 596 512 588 352 Z', fill: SKIN }));
  nose.appendChild(svg('circle', { cx: WL[0], cy: WL[1], r: 78, fill: SKIN }));
  nose.appendChild(svg('circle', { cx: WR[0], cy: WR[1], r: 78, fill: SKIN }));
  nose.appendChild(svg('circle', { cx: 540, cy: 826, r: 100, fill: SKIN }));
  nose.appendChild(svg('path', { d: 'M520 380 C516 520 500 640 486 740', fill: 'none', stroke: LITE, 'stroke-width': 14, 'stroke-linecap': 'round', opacity: 0.7 }));
  nose.appendChild(svg('circle', { cx: 512, cy: 800, r: 26, fill: LITE, opacity: 0.6 }));
  nose.appendChild(svg('path', { d: 'M340 812 C352 776 380 760 410 764', fill: 'none', stroke: SHADE, 'stroke-width': 9, 'stroke-linecap': 'round' }));
  nose.appendChild(svg('path', { d: 'M740 812 C728 776 700 760 670 764', fill: 'none', stroke: SHADE, 'stroke-width': 9, 'stroke-linecap': 'round' }));
  nose.appendChild(svg('rect', { x: 350, y: 884, width: 380, height: 40, rx: 20, fill: SKIN }));
  nose.appendChild(svg('ellipse', { cx: NL[0], cy: NL[1], rx: 46, ry: 22, fill: HOLE, transform: `rotate(12 ${NL[0]} ${NL[1]})` }));
  nose.appendChild(svg('ellipse', { cx: NR[0], cy: NR[1], rx: 46, ry: 22, fill: HOLE, transform: `rotate(-12 ${NR[0]} ${NR[1]})` }));
  gsap.set(nose, { svgOrigin: '540 700' });

  const sL = stream(back, { x: NL[0], y0: 1190, y1: 912, halfW: 130, topW: 30, n: 40, seed: 11, flow: F0.L });
  const sR = stream(back, { x: NR[0], y0: 1190, y1: 912, halfW: 130, topW: 30, n: 40, seed: 23, flow: F0.R });
  const setFlow = (s, flow, at, dur = 0.35) => tl.to(s, { flow, duration: dur, ease: 'power2.out' }, at);

  const hook = headline(T, 'YOUR BRAIN SWITCHED OFF\nHALF YOUR *NOSE*', { y: 262, size: 80 });
  const hookY = +gsap.getProperty(hook, 'y') || 0;

  // ------------------------------------------------------------ 1 hook
  ringPulse(NR[0], NR[1], cue('hook:half') - 0.08, { color: C.coral, r1: 50, r2: 170, dur: 0.6 });
  ctx.sfx('tick', cue('hook:half') - 0.08, { gain: 0.5 });
  tl.to(sR, { flow: 0.08, duration: 0.25, ease: 'power2.out' }, cue('hook:off') - 0.05);
  tl.to(sR, { flow: F0.R, duration: 0.3, ease: 'power2.out' }, cue('hook.end'));

  // ------------------------------------------------------------ the finger
  const finger = svg('g', {}); over.appendChild(finger);
  finger.appendChild(svg('rect', { x: -52, y: 0, width: 104, height: 330, rx: 52, fill: FINGER }));
  finger.appendChild(svg('rect', { x: -30, y: 14, width: 60, height: 70, rx: 26, fill: NAIL }));
  finger.appendChild(svg('line', { x1: -30, y1: 150, x2: 30, y2: 150, stroke: SHADE, 'stroke-width': 7, 'stroke-linecap': 'round' }));
  const FL = { x: WL[0] - 62, y: WL[1] + 18, rotation: -38 }, FR = { x: WR[0] + 62, y: WR[1] + 18, rotation: 38 };
  gsap.set(finger, { svgOrigin: '0 0', x: FL.x - 260, y: FL.y + 360, rotation: FL.rotation, autoAlpha: 0 });

  // ------------------------------------------------------------ 2 instr
  const tI = cue('instr');
  fx.out(tl, hook, tI - 0.18);
  const hClose = headline(T, 'CLOSE *ONE* NOSTRIL', { y: 262, size: 96 }); hide(hClose);
  fx.in(tl, hClose, tI);
  tl.to(finger, { autoAlpha: 1, duration: 0.12 }, tI + 0.05);
  tl.to(finger, { x: FL.x, y: FL.y, duration: 0.42, ease: 'back.out(1.4)' }, tI + 0.05);
  ctx.sfx('swish', tI + 0.05, { gain: 0.4 });
  setFlow(sL, 0, tI + 0.4, 0.25);
  tl.to(nose, { scaleX: 0.985, duration: 0.12, yoyo: true, repeat: 1 }, tI + 0.42);

  // ------------------------------------------------------------ 3 sniff
  const tS = cue('sniff');
  fx.out(tl, hClose, tS - 0.15);
  const hSniff = headline(T, 'SNIFF. NOW THE\n*OTHER* SIDE', { y: 262, size: 88 }); hide(hSniff);
  fx.in(tl, hSniff, tS);
  ringPulse(NR[0], NR[1] + 120, cue('sniff:Sniff'), { color: C.mute, r1: 30, r2: 120 });
  ctx.sfx('whoosh', cue('sniff:Sniff'), { gain: 0.3 });
  const tO = cue('sniff:other') - 0.08;
  tl.to(finger, { x: FL.x - 220, y: FL.y + 300, duration: 0.18, ease: 'power2.in' }, tO - 0.2);
  tl.set(finger, { x: FR.x + 220, y: FR.y + 300, rotation: FR.rotation }, tO);
  tl.to(finger, { x: FR.x, y: FR.y, duration: 0.34, ease: 'back.out(1.4)' }, tO);
  ctx.sfx('swish', tO, { gain: 0.4 });
  setFlow(sR, 0, tO + 0.25, 0.2);
  setFlow(sL, F0.L, tO + 0.3, 0.4);

  // ------------------------------------------------------------ 4 feel (silent hold)
  const tF = cue('feel');
  fx.out(tl, hSniff, tF - 0.05);
  const hWhich = headline(T, 'WHICH SIDE WAS\n*EASIER*?', { y: 262, size: 92 }); hide(hWhich);
  fx.in(tl, hWhich, tF + 0.05);
  ringPulse(NL[0], 1060, tF + 0.35, { r1: 60, r2: 200, dur: 0.7 });
  ringPulse(NL[0], 1060, tF + 1.05, { r1: 60, r2: 200, dur: 0.7 });

  // ------------------------------------------------------------ 5 result
  const tR = cue('result');
  fx.out(tl, hWhich, tR - 0.1);
  tl.to(finger, { x: FR.x + 240, y: FR.y + 320, duration: 0.24, ease: 'power2.in' }, tR - 0.1);
  tl.set(finger, { autoAlpha: 0 }, tR + 0.16);
  setFlow(sR, F0.R, tR + 0.05);
  const lEasy = label(T, 'EASY', { x: 230, y: 1050, size: 64, color: C.sun, cls: 't-display' }); hide(lEasy);
  const lHard = label(T, 'HARD', { x: 850, y: 1050, size: 64, color: C.mute, cls: 't-display' }); hide(lHard);
  fx.in(tl, lEasy, tR + 0.1); fx.in(tl, lHard, tR + 0.3);
  ctx.sfx('pop', tR + 0.1, { gain: 0.4 }); ctx.sfx('pop', tR + 0.3, { gain: 0.35, pitch: -2 });
  fx.pulse(tl, lEasy, cue('result:easier'));

  // ------------------------------------------------------------ 6/7 the cross-section
  const PX = { c: 540, cy: 770, w: 780, h: 640 };
  const CH = { L: [190, 470], R: [610, 890], y0: 490, y1: 1060 };     // airway x ranges
  const xs = svg('g', {}); stage.appendChild(xs);
  xs.appendChild(svg('rect', { x: PX.c - PX.w / 2, y: PX.cy - PX.h / 2, width: PX.w, height: PX.h, rx: 56, fill: C.ink3 }));
  const tissues = { L: [], R: [] };
  for (const side of ['L', 'R']) {
    const [a, b] = CH[side];
    const id = 'air' + side;
    xs.appendChild(svg('clipPath', { id }, [svg('rect', { x: a, y: CH.y0, width: b - a, height: CH.y1 - CH.y0, rx: 60 })]));
    xs.appendChild(svg('rect', { x: a, y: CH.y0, width: b - a, height: CH.y1 - CH.y0, rx: 60, fill: BLACK }));
    const g = svg('g', { 'clip-path': `url(#${id})` }); xs.appendChild(g);
    const wall = side === 'L' ? a : b;
    for (const cy of [600, 775, 950]) {
      const e = svg('ellipse', { cx: wall, cy, rx: 70, ry: 78, fill: TISSUE });
      const e2 = svg('ellipse', { cx: wall, cy: cy + 10, rx: 40, ry: 50, fill: TISSUE_D, opacity: 0.45 });
      g.appendChild(e); g.appendChild(e2);
      tissues[side].push(e, e2);
    }
  }
  const tis = { L: { r: 70 }, R: { r: 70 } };
  ctx.onFrame(() => {
    for (const side of ['L', 'R']) {
      const r = tis[side].r;
      tissues[side].forEach((e, i) => e.setAttribute('rx', (i % 2 ? r * 0.57 : r).toFixed(1)));
    }
  });
  const xL = stream(xs, { x: 330, y0: 1050, y1: 500, halfW: 90, topW: 50, seed: 31, flow: 0.55 });
  const xR = stream(xs, { x: 750, y0: 1050, y1: 500, halfW: 90, topW: 50, seed: 47, flow: 0.55 });
  // stream centre follows the open part of the airway
  ctx.onFrame(() => {
    xL.x = (CH.L[0] + tis.L.r + CH.L[1]) / 2; xL.halfW = Math.max(20, (CH.L[1] - CH.L[0] - tis.L.r) / 2 - 18); xL.topW = xL.halfW * 0.6;
    xR.x = (CH.R[0] + CH.R[1] - tis.R.r) / 2; xR.halfW = Math.max(20, (CH.R[1] - CH.R[0] - tis.R.r) / 2 - 18); xR.topW = xR.halfW * 0.6;
  });
  gsap.set(xs, { svgOrigin: '540 770', autoAlpha: 0 });

  const tW = cue('swell');
  for (const n of [lEasy, lHard]) fx.out(tl, n, tW - 0.15);
  tl.to(nose, { autoAlpha: 0, scale: 0.9, duration: 0.22, ease: 'power2.in' }, tW - 0.15);
  tl.to(sL, { on: 0, duration: 0.2 }, tW - 0.15);
  tl.to(sR, { on: 0, duration: 0.2 }, tW - 0.15);
  tl.fromTo(xs, { autoAlpha: 0, scale: 0.9 }, { autoAlpha: 1, scale: 1, duration: 0.34, ease: 'back.out(1.5)', immediateRender: false }, tW);
  ctx.sfx('whoosh', tW, { gain: 0.4 });
  const tSw = cue('swell:swells') - 0.05;
  tl.to(tis.R, { r: 230, duration: 0.6, ease: 'power2.inOut' }, tSw);
  setFlow(xR, 0.15, tSw, 0.6);
  ringPulse(830, 775, tSw, { color: C.coral, r1: 40, r2: 170 });
  ctx.sfx('rise', tSw, { gain: 0.35 });
  const tSh = cue('shrink:shrinks') - 0.05;
  tl.to(tis.L, { r: 30, duration: 0.5, ease: 'power2.inOut' }, tSh);
  setFlow(xL, 1, tSh, 0.5);
  ringPulse(330, 775, tSh + 0.1, { r1: 40, r2: 180 });
  ctx.sfx('pop', tSh, { gain: 0.4 });

  // ------------------------------------------------------------ 8 name
  const tN = cue('name');
  const hName = headline(T, "IT'S CALLED\nTHE NASAL *CYCLE*", { y: 262, size: 88 }); hide(hName);
  fx.in(tl, hName, tN - 0.05);
  ctx.sfx('ding', cue('name:cycle') - 0.05, { gain: 0.45 });
  fx.pulse(tl, hName, cue('name:cycle') - 0.05, { scale: 1.06 });

  // ------------------------------------------------------------ 9 swap: the clock
  const tC = cue('swap');
  fx.out(tl, hName, tC - 0.15);
  const clock = svg('g', {}); over.appendChild(clock);
  clock.appendChild(svg('circle', { cx: 0, cy: 0, r: 62, fill: C.ink2, stroke: C.cyan, 'stroke-width': 9 }));
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; clock.appendChild(svg('line', { x1: Math.sin(a) * 46, y1: -Math.cos(a) * 46, x2: Math.sin(a) * 54, y2: -Math.cos(a) * 54, stroke: C.mute, 'stroke-width': 4 })); }
  const hHour = svg('line', { x1: 0, y1: 0, x2: 0, y2: -30, stroke: C.paper, 'stroke-width': 9, 'stroke-linecap': 'round' });
  const hMin = svg('line', { x1: 0, y1: 0, x2: 0, y2: -46, stroke: C.cyan, 'stroke-width': 6, 'stroke-linecap': 'round' });
  clock.appendChild(hHour); clock.appendChild(hMin);
  clock.appendChild(svg('circle', { cx: 0, cy: 0, r: 8, fill: C.paper }));
  gsap.set(clock, { svgOrigin: '0 0', x: 540, y: 372, autoAlpha: 0 });
  gsap.set([hHour, hMin], { svgOrigin: '0 0' });
  tl.fromTo(clock, { autoAlpha: 0, scale: 0.6 }, { autoAlpha: 1, scale: 1, duration: 0.3, ease: 'back.out(2)', immediateRender: false }, tC);
  ctx.sfx('pop', tC, { gain: 0.4 });
  tl.to(hMin, { rotation: 360 * 4, duration: 1.5, ease: 'power1.inOut' }, tC + 0.1);
  tl.to(hHour, { rotation: 120, duration: 1.5, ease: 'power1.inOut' }, tC + 0.1);
  const tX = cue('swap:swap') - 0.1;
  tl.to(tis.L, { r: 230, duration: 0.6, ease: 'power2.inOut' }, tX);
  tl.to(tis.R, { r: 30, duration: 0.6, ease: 'power2.inOut' }, tX);
  setFlow(xL, 0.15, tX, 0.6);
  setFlow(xR, 1, tX, 0.6);
  ctx.sfx('swish', tX, { gain: 0.45 });

  // ------------------------------------------------------------ 10 rest
  const tRe = cue('rest');
  fx.out(tl, clock, tRe - 0.1);
  const lRest = label(T, 'RESTING', { x: 330, y: 1140, size: 58, color: C.mute, cls: 't-display' }); hide(lRest);
  const lWork = label(T, 'WORKING', { x: 750, y: 1140, size: 58, color: C.sun, cls: 't-display' }); hide(lWork);
  fx.in(tl, lWork, tRe + 0.05); fx.in(tl, lRest, cue('rest:blocked') - 0.05);
  ctx.sfx('pop', tRe + 0.05, { gain: 0.35 });
  const zz = label(T, 'z', { x: 250, y: 440, size: 90, color: C.cyan, cls: 't-display' }); hide(zz);
  const zz2 = label(T, 'z', { x: 300, y: 380, size: 64, color: C.cyan, cls: 't-display' }); hide(zz2);
  fx.in(tl, zz, cue('rest:rest') - 0.05); fx.in(tl, zz2, cue('rest:rest') + 0.15);
  ctx.sfx('ding', cue('rest:rest') - 0.05, { gain: 0.3, pitch: -3 });

  // ------------------------------------------------------------ 11 study: smells
  const tY = cue('study');
  for (const n of [zz, zz2]) fx.out(tl, n, tY - 0.1);
  const bub = (x, color, seed) => {
    const g = svg('g', {}); over.appendChild(g);
    g.appendChild(svg('circle', { cx: 0, cy: 0, r: 72, fill: C.ink2, stroke: C.line, 'stroke-width': 5 }));
    const r = ctx.rng(seed);
    for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 + r(); g.appendChild(svg('circle', { cx: Math.cos(a) * 26, cy: Math.sin(a) * 26, r: 18 + r() * 6, fill: color })); }
    g.appendChild(svg('circle', { cx: 0, cy: 0, r: 16, fill: C.paper }));
    gsap.set(g, { svgOrigin: '0 0', x, y: 372, autoAlpha: 0 });
    return g;
  };
  const bL = bub(330, C.violet, 5), bR = bub(750, C.mint, 9);
  // scent dots: violet puffs rising in both airways
  const scent = svg('g', {}); xs.appendChild(scent);
  const sr = ctx.rng(77), SD = [];
  for (let i = 0; i < 16; i++) { const d = svg('circle', { cx: 0, cy: 0, r: 11, fill: C.violet, opacity: 0 }); scent.appendChild(d); SD.push({ d, side: i % 2, u: sr() * 2 - 1, p: sr() }); }
  const sc = { on: 0 };
  ctx.onFrame((t) => {
    for (const s of SD) {
      const st = s.side ? xR : xL, sp = s.side ? 1.3 : 0.55;
      const q = (s.p + K * sp * t) % 1;
      s.d.setAttribute('cx', (st.x + s.u * st.halfW * 0.8).toFixed(1));
      s.d.setAttribute('cy', (1040 - 520 * q).toFixed(1));
      s.d.setAttribute('opacity', (sc.on * Math.sin(Math.PI * q)).toFixed(3));
    }
  });
  tl.to(sc, { on: 1, duration: 0.3 }, tY);
  tl.fromTo(bL, { autoAlpha: 0, scale: 0.5 }, { autoAlpha: 1, scale: 1, duration: 0.32, ease: 'back.out(2)', immediateRender: false }, cue('study:nostril') - 0.05);
  tl.fromTo(bR, { autoAlpha: 0, scale: 0.5 }, { autoAlpha: 1, scale: 1, duration: 0.32, ease: 'back.out(2)', immediateRender: false }, cue('study:nostril') + 0.2);
  ctx.sfx('pop', cue('study:nostril') - 0.05, { gain: 0.4 }); ctx.sfx('pop', cue('study:nostril') + 0.2, { gain: 0.4, pitch: 3 });
  fx.pulse(tl, bL, cue('study:differently')); fx.pulse(tl, bR, cue('study:differently') + 0.15);

  // ------------------------------------------------------------ 12 line: back to the nose
  const tLn = cue('line');
  for (const n of [bL, bR, lRest, lWork]) fx.out(tl, n, tLn - 0.15);
  tl.to(sc, { on: 0, duration: 0.2 }, tLn - 0.15);
  tl.to(xs, { autoAlpha: 0, scale: 0.9, duration: 0.22, ease: 'power2.in' }, tLn - 0.15);
  tl.set(sL, { flow: F0.L }, tLn - 0.1); tl.set(sR, { flow: F0.R }, tLn - 0.1);
  tl.to(nose, { autoAlpha: 1, scale: 1, duration: 0.34, ease: 'back.out(1.5)' }, tLn);
  tl.to(sL, { on: 1, duration: 0.3 }, tLn + 0.05);
  tl.to(sR, { on: 1, duration: 0.3 }, tLn + 0.05);
  ctx.sfx('whoosh', tLn, { gain: 0.4 });
  const hLine = headline(T, "YOU'VE BREATHED IN *SHIFTS*\nYOUR WHOLE LIFE", { y: 262, size: 76 }); hide(hLine);
  fx.in(tl, hLine, tLn + 0.05);
  const lobe = Lobe(LB, { x: 880, y: 1090, size: 170 });
  lobe.look(-0.8, -0.4); hide(lobe);
  fx.in(tl, lobe, tLn + 0.3);
  ctx.sfx('pop', tLn + 0.3, { gain: 0.35 });
  lobe.blink(tl, cue('line:shifts'));
  fx.pulse(tl, hLine, cue('line:shifts') - 0.05, { scale: 1.05 });

  // ------------------------------------------------------------ 13 loop: back to frame 0
  const tL = cue('loop');
  fx.out(tl, lobe, tL - 0.05);
  fx.out(tl, hLine, tL - 0.05);
  tl.fromTo(hook, { autoAlpha: 0, scale: 0.92 }, { autoAlpha: 1, scale: 1, y: hookY, duration: 0.3, ease: 'back.out(1.6)', immediateRender: false }, tL + 0.15);
  tl.to(finger, { autoAlpha: 0, duration: 0.01 }, END - 0.02);
}
