// The 10 percent of your brain myth (James 1907; Raichle & Gusnard 2002; Lennie 2003; Lilienfeld et al. 2010). Format "myth-or-real".
// Storyboard (stage x 70–1010, y 290–1200; captions ~1310):
//  1 hook     frame 0: "YOU ONLY USE 10% OF YOUR BRAIN"; a brain drawn as a grid of dots, a small cluster (10 %) lit yellow.
//  2 rest     the dark 90 % breathes; label "90% IDLE?" under the brain.
//  3 guess    headline "REAL OR MYTH?", a countdown ring fills during the 1 s think hold.
//  4 origin   brain out; kicker "WHERE IT CAME FROM"; three figures; a note card "ONLY PART OF OUR POTENTIAL" over the first
//             (cyan, the psychologist); chip James 1907.
//  5 retold   the card hops figure to figure and turns into "ONLY 10% OF OUR BRAIN" (coral).
//  6 verdict  MYTH stamp + chip Lilienfeld et al. 2010; Lobe arrives bottom-left and looks at it.
//  7 scans    brain back; a day track (sun knob) at the top; dots light region by region until all have had a turn.
//  8 damage   three coral hits on small areas, each with what is lost: VISION, MOVEMENT, SPEECH.
//  9 energy   brain out; bars BODY WEIGHT 2 % vs ENERGY 20 %; chip Raichle & Gusnard 2002; Lobe surprised.
// 10 costly   headline "A COSTLY ORGAN TO LEAVE IDLE" over the bars.
// 11 moment   brain back with a sparse twinkle (a few dots at a time); kicker "AT ANY ONE MOMENT"; chip Lennie 2003.
// 12 lazy     headline "EFFICIENT, NOT LAZY".
// 13 all      every dot lights; headline "YOU USE ALL OF YOUR BRAIN"; Lobe leaves.
// 14 loop     back to the sparse twinkle, then the frame-0 cluster and headline.
import { background, headline, label, kicker, chip, fx, canvas, ring, Lobe, figure, bars, stamp, place, C, svg, clamp, lerp } from '/engine/js/kit.js';

export const tail = 0.35;
export const thumbAt = 0;
export const thumb = { line: 'REAL OR *MYTH?*' };
export const captionPos = { y: 1310, yQuiet: 1290 };

const BASE = [0x2A, 0x34, 0x68], SUN = [0xFF, 0xD2, 0x3F], COR = [0xFF, 0x5A, 0x4E];
const mix = (a, b, k) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * k)).join(',')})`;
const BR = { x: 540, y: 690 };                     // brain centre
const smooth = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };

function box(parent, w, h, x, y) {                 // an SVG centred on (x, y) with its origin in the middle
  const s = svg('svg', { width: w, height: h, viewBox: `${-w / 2} ${-h / 2} ${w} ${h}` });
  s.style.overflow = 'visible';
  parent.appendChild(s); place(s, x, y);
  return s;
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  const END = ctx.dur + tail;
  background(ctx, { glowA: C.violet, glowB: '#5468FF' });
  const L = ctx.layer('main', 10);
  const over = canvas(ctx.layer('overlay', 20));

  // ---------------------------------------------------------- the dot brain (side view, front to the left)
  const brain = box(L, 900, 700, BR.x, BR.y);
  const CEREBRUM = 'M-380 40 C-410 -80 -330 -250 -170 -285 C-60 -318 90 -312 200 -262 C330 -212 412 -100 392 18 C382 92 332 132 262 142 C200 152 150 132 100 152 C40 176 -20 200 -100 190 C-200 180 -262 150 -322 120 C-362 100 -376 72 -380 40 Z';
  const CEREBELLUM = 'M118 168 C140 118 260 108 330 140 C372 160 360 220 310 240 C250 262 150 250 124 214 C114 200 112 182 118 168 Z';
  const STEM = 'M70 150 L150 150 L146 300 Q120 322 94 300 Z';
  const shapes = [CEREBRUM, CEREBELLUM, STEM].map((d) => { const p = svg('path', { d, fill: C.ink3, opacity: 0.85 }); brain.appendChild(p); return p; });
  const dots = [];
  const SP = 50;
  for (let row = 0, y = -300; y <= 320; y += SP * 0.866, row++) {
    for (let x = -400 + (row % 2) * SP / 2; x <= 420; x += SP) {
      const pt = new DOMPoint(x, y);
      const inside = shapes.some((s) => s.isPointInFill(pt));
      const margin = [[14, 0], [-14, 0], [0, 14], [0, -14]].every(([dx, dy]) => shapes.some((s) => s.isPointInFill(new DOMPoint(x + dx, y + dy))));
      if (inside && margin) dots.push({ x, y });
    }
  }
  const N = dots.length;
  const rnd = ctx.rng('brain');
  dots.forEach((d) => {
    d.c = svg('circle', { cx: d.x, cy: d.y, r: 17, fill: mix(BASE, SUN, 0) }); brain.appendChild(d.c);
    d.ph = rnd(); d.per = 2.2 + rnd() * 1.4; d.ang = Math.atan2(d.y + 40, d.x);
  });
  // the "10 %": the dots nearest the front of the brain
  const S0 = new Set([...dots].sort((a, b) => Math.hypot(a.x + 270, a.y + 110) - Math.hypot(b.x + 270, b.y + 110)).slice(0, Math.round(N / 10)));
  // order in which the day visits the regions: by angle around the centre, with noise
  const tScan = cue('scans'), tDayEnd = cue('scans.end') + 0.1, tDamage = cue('damage');
  const byAngle = [...dots].filter((d) => !S0.has(d)).map((d) => ({ d, k: ((d.ang + Math.PI + 1.2) % (2 * Math.PI)) + rnd() * 0.9 })).sort((a, b) => a.k - b.k);
  byAngle.forEach(({ d }, i) => { d.at = tScan + 0.25 + (tDayEnd - tScan - 0.5) * (i / byAngle.length); });
  S0.forEach((d) => { d.at = -1; });

  // damage hits: [local x, local y, label, cue]
  const HITS = [
    [330, -20, 'VISION', cue('damage:damage') - 0.05],
    [10, -255, 'MOVEMENT', cue('damage:small') - 0.05],
    [-300, 50, 'SPEECH', cue('damage:loss') - 0.1],
  ];
  dots.forEach((d) => { d.hit = HITS.findIndex(([hx, hy]) => Math.hypot(d.x - hx, d.y - hy) < 62); });

  const tMoment = cue('moment'), tAll = cue('all'), tLoop = cue('loop'), tEnergy = cue('energy');
  const twinkle = (d, t) => { const p = ((t / d.per) + d.ph) % 1; return p < 0.16 ? Math.sin((p / 0.16) * Math.PI) : 0; };
  const myth = (d) => (S0.has(d) ? 1 : 0);
  ctx.onFrame((t) => {
    for (const d of dots) {
      let v, col = SUN;
      if (t < tScan) {
        v = myth(d);
        if (!S0.has(d) && t > cue('rest') && t < cue('guess')) v = 0.08 * Math.sin((t - cue('rest')) * 4) ** 2;
      } else if (t < tEnergy) {
        const since = t - d.at;
        v = since < 0 ? 0 : 0.42 + 0.58 * Math.exp(-since / 0.45);
        if (d.hit >= 0 && t > HITS[d.hit][3]) { col = COR; v = 1; }
      } else if (t < tAll - 0.1) {
        v = twinkle(d, t);
      } else if (t < tLoop) {
        v = Math.max(twinkle(d, t), smooth((t - tAll + 0.1) / 0.45));
      } else {
        const tw = Math.max(twinkle(d, t), 1 - smooth((t - tLoop) / 0.5));
        v = lerp(tw, myth(d), smooth((t - (END - 0.75)) / 0.55));
      }
      d.c.setAttribute('fill', mix(BASE, col, v));
      d.c.setAttribute('r', (17 + 3 * v).toFixed(2));
    }
  });

  // ---------------------------------------------------------- 1 hook (frame 0)
  const h1 = headline(L, 'YOU ONLY USE *10%*\nOF YOUR BRAIN', { y: 236, size: 96 });
  const c10 = [...S0].reduce((a, d) => [a[0] + d.x / S0.size, a[1] + d.y / S0.size], [0, 0]);
  const hookRings = [0, 1].map(() => { const c = svg('circle', { cx: BR.x + c10[0], cy: BR.y + c10[1], r: 60, fill: 'none', stroke: C.sun, 'stroke-width': 7, opacity: 0 }); over.appendChild(c); return c; });
  hookRings.forEach((c, i) => tl.fromTo(c, { attr: { r: 70 }, opacity: 0.95 }, { attr: { r: 170 }, opacity: 0, duration: 0.6, ease: 'power2.out', immediateRender: false }, cue('hook:percent') - 0.1 + i * 0.14));
  ctx.sfx('pop', cue('hook:percent') - 0.1, { gain: 0.5 });
  fx.pulse(tl, brain, cue('hook:brain') - 0.05, { scale: 1.03 });

  // ---------------------------------------------------------- 2 the other 90
  const idle = label(L, '90% · IDLE?', { y: 1110, size: 64, color: C.mute, cls: 't-display' });
  fx.in(tl, idle, cue('rest:other') - 0.1);
  ctx.sfx('pop', cue('rest:other') - 0.1, { gain: 0.5 });

  // ---------------------------------------------------------- 3 real or myth?
  const tG = cue('guess');
  fx.out(tl, h1, tG - 0.2); fx.out(tl, idle, tG - 0.2);
  const h2 = headline(L, 'REAL OR *MYTH?*', { y: 236, size: 112 });
  gsap.set(h2, { autoAlpha: 0 });
  fx.words(tl, h2, tG - 0.06, { stagger: 0.12 });
  ctx.sfx('whoosh', tG - 0.1, { gain: 0.6 });
  const cd = box(L, 200, 200, 540, 1110);
  const cdr = ring(cd, 0, 0, 62, { width: 12 });
  const qm = label(L, '?', { x: 540, y: 1114, size: 84, color: C.sun, cls: 't-display' });
  fx.in(tl, cd, tG + 0.1); fx.in(tl, qm, tG + 0.1);
  const tTh0 = cue('think'), tTh1 = cue('think.end');
  ctx.onFrame((t) => cdr.set((t - tTh0) / (tTh1 - tTh0)));
  ctx.sfx('rise', tTh0, { gain: 0.45 });

  // ---------------------------------------------------------- 4 origin: a misquote
  const tO = cue('origin');
  for (const n of [h2, cd, qm]) fx.out(tl, n, tO - 0.22);
  tl.to(brain, { autoAlpha: 0, scale: 0.9, duration: 0.25, ease: 'power2.in' }, tO - 0.22);
  ctx.sfx('swish', tO - 0.2, { gain: 0.6 });
  const k1 = kicker(L, 'WHERE IT CAME FROM', { y: 330 });
  fx.in(tl, k1, tO);
  const FX = [230, 540, 850], FY = 930;
  const figs = FX.map((x, i) => figure(L, { x, y: FY, size: 190, color: i === 0 ? C.cyan : C.paper }));
  figs.forEach((f, i) => fx.in(tl, f, tO + 0.1 + i * 0.1, { dur: 0.3 }));
  const who = label(L, 'A FAMOUS\nPSYCHOLOGIST', { x: 230, y: 1080, size: 36, color: C.cyan, cls: 't-mono' });
  fx.in(tl, who, cue('origin:famous') - 0.1);
  const mkCard = (html, color) => {
    const c = box(L, 520, 220, FX[0] + 60, 640);
    c.appendChild(svg('rect', { x: -250, y: -95, width: 500, height: 190, rx: 34, fill: C.ink3, stroke: color, 'stroke-width': 6 }));
    c.appendChild(svg('path', { d: 'M-150 92 L-120 140 L-90 92 Z', fill: color }));
    const t = headline(L, html, { x: FX[0] + 60, y: 640, size: 60, width: 460 });
    return { c, t };
  };
  const cardA = mkCard('ONLY *PART* OF OUR\nPOTENTIAL', C.cyan);
  const cardB = mkCard('ONLY _10%_ OF OUR\nBRAIN', C.coral);
  gsap.set([cardB.c, cardB.t], { autoAlpha: 0 });
  const tW = cue('origin:wrote') - 0.1;
  fx.in(tl, cardA.c, tW); fx.in(tl, cardA.t, tW + 0.05);
  ctx.sfx('pop', tW, { gain: 0.6 });
  const c1 = chip(L, 'James · Science · 1907', { y: 1172 });
  fx.in(tl, c1, cue('origin:potential') - 0.2);
  ctx.sfx('tick', cue('origin:potential') - 0.2, { gain: 0.8 });

  // ---------------------------------------------------------- 5 retold
  const tR = cue('retold');
  const hop = (nodes, x, at) => nodes.forEach((n) => tl.to(n, { x, duration: 0.45, ease: 'power3.inOut' }, at));
  hop([cardA.c, cardA.t, cardB.c, cardB.t], FX[1], tR - 0.1);
  ctx.sfx('swish', tR - 0.1, { gain: 0.45 });
  const tB = cue('retold:became') - 0.05;
  hop([cardA.c, cardA.t, cardB.c, cardB.t], FX[2] - 60, tB);
  ctx.sfx('swish', tB, { gain: 0.45, pitch: 2 });
  tl.to([cardA.c, cardA.t], { autoAlpha: 0, duration: 0.18 }, tB + 0.3);
  tl.to([cardB.c, cardB.t], { autoAlpha: 1, duration: 0.18 }, tB + 0.3);
  fx.pulse(tl, cardB.t, tB + 0.5, { scale: 1.08 });
  ctx.sfx('thud', tB + 0.35, { gain: 0.6 });
  fx.out(tl, c1, tR + 0.2);

  // ---------------------------------------------------------- 6 verdict: myth
  const tV = cue('verdict');
  for (const n of [k1, ...figs, who, cardA.c, cardA.t, cardB.c, cardB.t]) fx.out(tl, n, tV - 0.22);
  const st = stamp(L, 'MYTH', { y: 640, size: 190 });
  fx.stamp(tl, st, cue('verdict:myth') - 0.12);
  ctx.sfx('thud', cue('verdict:myth') - 0.02, { gain: 1 });
  const c2 = chip(L, 'Lilienfeld et al. · 50 Great Myths · 2010', { y: 1172, tag: 'REVIEW' });
  fx.in(tl, c2, cue('verdict:myth') + 0.2);
  ctx.sfx('tick', cue('verdict:myth') + 0.2, { gain: 0.7 });
  const LB0 = { x: 170, y: 1010 };
  const lobe = Lobe(L, { x: LB0.x, y: LB0.y, size: 190 });
  lobe.idle(ctx, { amp: 6 });
  fx.in(tl, lobe, tV - 0.05);
  lobe.lookTo(tl, tV + 0.1, 1, -1, 0.3);
  lobe.surprise(tl, cue('verdict:myth'), 0.5);

  // ---------------------------------------------------------- 7 scans: a day in the brain
  fx.out(tl, st, tScan - 0.2); fx.out(tl, c2, tScan - 0.2);
  tl.fromTo(brain, { autoAlpha: 0, scale: 0.9 }, { autoAlpha: 1, scale: 1, duration: 0.4, ease: ctx.EASE.in, immediateRender: false }, tScan - 0.1);
  ctx.sfx('whoosh', tScan - 0.15, { gain: 0.6 });
  const day = box(L, 760, 120, 540, 300);
  day.appendChild(svg('rect', { x: -330, y: -6, width: 660, height: 12, rx: 6, fill: 'rgba(244,241,234,.14)' }));
  const dayFill = svg('rect', { x: -330, y: -6, width: 0, height: 12, rx: 6, fill: C.sun }); day.appendChild(dayFill);
  const knob = svg('circle', { cx: -330, cy: 0, r: 24, fill: C.sun }); day.appendChild(knob);
  const k2 = kicker(L, 'ONE DAY', { y: 236 });
  const dayL = label(L, 'MORNING', { x: 210, y: 352, size: 30, color: C.mute, cls: 't-mono' });
  const dayR = label(L, 'NIGHT', { x: 870, y: 352, size: 30, color: C.mute, cls: 't-mono' });
  for (const n of [day, k2, dayL, dayR]) fx.in(tl, n, tScan + 0.05);
  ctx.onFrame((t) => {
    const p = clamp((t - tScan - 0.25) / (tDayEnd - tScan - 0.5));
    dayFill.setAttribute('width', (660 * p).toFixed(1));
    knob.setAttribute('cx', (-330 + 660 * p).toFixed(1));
  });
  lobe.lookTo(tl, tScan + 0.2, 1, -0.6, 0.3);
  ctx.sfx('shimmer', cue('scans:every') - 0.1, { gain: 0.5 });

  // ---------------------------------------------------------- 8 damage
  for (const n of [day, k2, dayL, dayR]) fx.out(tl, n, tDamage - 0.2);
  const hitRings = HITS.map(([hx, hy]) => { const c = svg('circle', { cx: BR.x + hx, cy: BR.y + hy, r: 40, fill: 'none', stroke: C.coral, 'stroke-width': 8, opacity: 0 }); over.appendChild(c); return c; });
  const LBL = [[900, 440], [540, 330], [215, 872]];
  const hitLbls = HITS.map(([, , name], i) => label(L, name, { x: LBL[i][0], y: LBL[i][1], size: 46, color: C.coral, cls: 't-display' }));
  HITS.forEach(([, , , at], i) => {
    tl.fromTo(hitRings[i], { attr: { r: 30 }, opacity: 1 }, { attr: { r: 110 }, opacity: 0, duration: 0.6, ease: 'power2.out', immediateRender: false }, at);
    fx.in(tl, hitLbls[i], at + 0.05);
    ctx.sfx('thud', at, { gain: 0.55, pitch: i * 2 });
  });
  lobe.squint(tl, HITS[0][3], 1.6);

  // ---------------------------------------------------------- 9 energy
  for (const n of hitLbls) fx.out(tl, n, tEnergy - 0.22);
  tl.to(brain, { autoAlpha: 0, scale: 0.9, duration: 0.25, ease: 'power2.in' }, tEnergy - 0.22);
  ctx.sfx('swish', tEnergy - 0.2, { gain: 0.6 });
  const b = bars(L, { x: 610, y: 800, h: 600, w: 640, items: [{ label: 'BODY\nWEIGHT', value: 2, color: C.mute }, { label: 'ENERGY\nUSED', value: 20, color: C.coral }], unit: '%', max: 20 });
  fx.in(tl, b, tEnergy, { from: 0.94 });
  b.growOne(tl, 0, cue('energy:percent') - 0.35);
  b.growOne(tl, 1, cue('energy:percent#2') - 0.35, 0.9);
  ctx.sfx('pop', cue('energy:percent') - 0.35, { gain: 0.5 });
  ctx.sfx('rise', cue('energy:percent#2') - 0.4, { gain: 0.6 });
  const c3 = chip(L, 'Raichle &amp; Gusnard · PNAS · 2002', { y: 1172 });
  fx.in(tl, c3, cue('energy:body') - 0.1);
  ctx.sfx('tick', cue('energy:body') - 0.1, { gain: 0.7 });
  lobe.lookTo(tl, cue('energy:percent') - 0.3, 1, -0.2, 0.25);
  lobe.surprise(tl, cue('energy:energy') - 0.1, 0.8);

  // ---------------------------------------------------------- 10 costly
  const tC = cue('costly');
  const h3 = headline(L, 'A COSTLY ORGAN\nTO LEAVE *IDLE*', { y: 330, size: 84 });
  gsap.set(h3, { autoAlpha: 0 });
  fx.words(tl, h3, tC - 0.05, { stagger: 0.08 });
  ctx.sfx('thud', cue('costly:idle') - 0.05, { gain: 0.6 });
  lobe.lookTo(tl, tC, 0.8, -1, 0.3);

  // ---------------------------------------------------------- 11 at any one moment
  for (const n of [b, c3, h3]) fx.out(tl, n, tMoment - 0.22);
  tl.fromTo(brain, { autoAlpha: 0, scale: 0.9 }, { autoAlpha: 1, scale: 1, duration: 0.4, ease: ctx.EASE.in, immediateRender: false }, tMoment - 0.1);
  ctx.sfx('whoosh', tMoment - 0.15, { gain: 0.6 });
  const k3 = kicker(L, 'AT ANY ONE MOMENT', { y: 300 });
  fx.in(tl, k3, cue('moment:fraction') - 0.2);
  const c4 = chip(L, 'Lennie · Current Biology · 2003', { y: 1172 });
  fx.in(tl, c4, cue('moment:neurons') - 0.1);
  ctx.sfx('tick', cue('moment:neurons') - 0.1, { gain: 0.7 });
  ctx.sfx('shimmer', cue('moment:active') - 0.1, { gain: 0.45 });
  lobe.lookTo(tl, tMoment, 1, -0.5, 0.3);

  // ---------------------------------------------------------- 12 efficient, not lazy
  const tZ = cue('lazy');
  fx.out(tl, k3, tZ - 0.2); fx.out(tl, c4, tZ - 0.2);
  const h4 = headline(L, 'EFFICIENT,\nNOT _LAZY_', { y: 250, size: 92 });
  gsap.set(h4, { autoAlpha: 0 });
  fx.words(tl, h4, tZ - 0.05, { stagger: 0.1 });
  ctx.sfx('pop', tZ - 0.05, { gain: 0.5 });
  lobe.blink(tl, cue('lazy:lazy'));

  // ---------------------------------------------------------- 13 you use all of it
  fx.out(tl, h4, tAll - 0.2);
  const h5 = headline(L, 'YOU USE *ALL*\nOF YOUR BRAIN', { y: 236, size: 96 });
  gsap.set(h5, { autoAlpha: 0 });
  fx.words(tl, h5, tAll - 0.05, { stagger: 0.08 });
  ctx.sfx('ding', cue('all:all') - 0.05, { gain: 0.6 });
  fx.pulse(tl, brain, cue('all:all'), { scale: 1.04 });
  lobe.surprise(tl, cue('all:all'), 0.5);
  fx.out(tl, lobe, tLoop - 0.1);

  // ---------------------------------------------------------- 14 loop: not all at once, back to frame 0
  fx.out(tl, h5, tLoop + 0.05);
  ctx.sfx('swish', tLoop, { gain: 0.45 });
  tl.set(h1, { y: 236, scale: 0.9 }, END - 0.6);
  tl.to(h1, { autoAlpha: 1, scale: 1, duration: 0.35, ease: ctx.EASE.in }, END - 0.55);
}
