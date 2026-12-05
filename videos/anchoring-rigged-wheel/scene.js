// Anchoring: the rigged wheel (Tversky & Kahneman 1974; Klein et al. 2014, Many Labs). Format "experiment".
// Storyboard (stage x 70–1010, y 290–1200; captions ~1310):
//  1 hook        frame 0: "A WHEEL LANDS ON 65", a big wheel of fortune (0–95) stopped on 65 under a yellow pointer;
//                the wheel spins and lands on 65 again as the line is spoken.
//  2 ask/think   wheel shrinks up; "WHAT % OF UN COUNTRIES ARE IN AFRICA?"; a 0–100 % line with a wobbling "?" guess.
//  3 setup       "1974 · THE EXPERIMENT": two researchers (cyan) and three participants (paper) under the wheel; chip.
//  4 rigged      every number but 10 and 65 dims; coral "RIGGED" with an arrow to the wheel.
//  5 knew        the wheel spins again and lands on 10; label "PURE CHANCE".
//  6 low/high    "TYPICAL GUESS" bars: wheel said 10 -> 25 %, wheel said 65 -> 45 %, with a dashed line at the wheel's number.
//  7 name        anchor icon, "IT'S CALLED" + "ANCHORING".
//  8 why         two 0–100 lines: a pin at 65 and at 10, a guess dot starts on each pin and slides toward the middle,
//                stopping short; "STOPPED TOO SOON"; Lobe watches.
//  9 rep         "2014 · 36 LABS": 36 dots pop in, light up on "strongest"; chip (Klein et al., REPLICATION).
// 10 line        Lobe + "A NUMBER THAT MEANT NOTHING / MOVED THEIR GUESSES." + "MAYBE YOURS TOO." (captions off)
// 11 loop        the wheel returns, spins and lands on 65: frame 0.
import { background, headline, label, kicker, chip, fx, canvas, arrow, Lobe, place, figure, bars, C, svg, clamp, ease } from '/engine/js/kit.js';

export const tail = 0.35;
export const thumbAt = 0;
export const thumb = { line: 'THIS NUMBER\nMEANS *NOTHING*' };
export const captionPos = { y: 1310, yQuiet: 1290 };

const BLUE = '#5468FF';
const WX = 540, WY = 790, WR = 330;          // wheel centre and radius at full size
const N = 20, STEP = 360 / N;                // 0, 5, ..., 95
const rotFor = (v) => -(v / 5) * STEP;       // rotation that puts value v under the pointer
const R65 = rotFor(65), R10 = rotFor(10);

function wedge(r, a0, a1) {
  const p = (a) => [Math.sin(a * Math.PI / 180) * r, -Math.cos(a * Math.PI / 180) * r];
  const [x0, y0] = p(a0), [x1, y1] = p(a1);
  return `M0 0 L${x0.toFixed(1)} ${y0.toFixed(1)} A${r} ${r} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)} Z`;
}

function wheel(parent) {
  const S = WR + 70;
  const s = svg('svg', { width: 2 * S, height: 2 * S, viewBox: `${-S} ${-S} ${2 * S} ${2 * S}` });
  s.style.overflow = 'visible';
  s.appendChild(svg('circle', { cx: 0, cy: 0, r: WR + 26, fill: C.ink2, stroke: C.line, 'stroke-width': 6 }));
  const rot = svg('g', {});
  const nums = [];
  for (let i = 0; i < N; i++) {
    const a = i * STEP;
    rot.appendChild(svg('path', { d: wedge(WR, a - STEP / 2, a + STEP / 2), fill: i % 2 ? C.ink3 : BLUE }));
    const t = svg('text', { x: 0, y: -WR + 62, transform: `rotate(${a})`, 'text-anchor': 'middle', 'dominant-baseline': 'middle', fill: C.paper, 'font-family': 'Bricolage', 'font-weight': 800, 'font-size': 46 });
    t.textContent = String(i * 5);
    rot.appendChild(t); nums.push(t);
  }
  for (let i = 0; i < N; i++) {
    const a = (i * STEP + STEP / 2) * Math.PI / 180;
    rot.appendChild(svg('circle', { cx: (Math.sin(a) * (WR + 12)).toFixed(1), cy: (-Math.cos(a) * (WR + 12)).toFixed(1), r: 7, fill: C.paper, opacity: 0.7 }));
  }
  rot.appendChild(svg('circle', { cx: 0, cy: 0, r: WR * 0.36, fill: C.ink, stroke: C.line, 'stroke-width': 6 }));
  rot.appendChild(svg('circle', { cx: 0, cy: 0, r: 22, fill: C.paper }));
  s.appendChild(rot);
  // fixed highlight window at the top + pointer
  const win = svg('path', { d: wedge(WR, -STEP / 2, STEP / 2), fill: 'none', stroke: C.sun, 'stroke-width': 9, 'stroke-linejoin': 'round' });
  s.appendChild(win);
  s.appendChild(svg('path', { d: `M-34 ${-WR - 62} L34 ${-WR - 62} L0 ${-WR + 4} Z`, fill: C.sun, stroke: C.ink, 'stroke-width': 6, 'stroke-linejoin': 'round' }));
  parent.appendChild(s); place(s, WX, WY);
  s.rot = rot; s.nums = nums; s.win = win;
  return s;
}

function numberLine(svgRoot, y, { x0 = 140, x1 = 940 } = {}) {
  const g = svg('g', {});
  g.appendChild(svg('line', { x1: x0, y1: y, x2: x1, y2: y, stroke: 'rgba(244,241,234,.28)', 'stroke-width': 8, 'stroke-linecap': 'round' }));
  for (const v of [0, 50, 100]) {
    const x = x0 + (x1 - x0) * v / 100;
    g.appendChild(svg('line', { x1: x, y1: y - 18, x2: x, y2: y + 18, stroke: 'rgba(244,241,234,.45)', 'stroke-width': 6, 'stroke-linecap': 'round' }));
    const t = svg('text', { x, y: y + 62, 'text-anchor': 'middle', fill: C.mute, 'font-family': 'InterV', 'font-weight': 600, 'font-size': 40 });
    t.textContent = v + '%'; g.appendChild(t);
  }
  svgRoot.appendChild(g);
  g.px = (v) => x0 + (x1 - x0) * v / 100;
  return g;
}

function anchorIcon(parent, x, y, size = 200) {
  const s = svg('svg', { width: size, height: size, viewBox: '-60 -60 120 120' });
  s.style.overflow = 'visible';
  const st = { fill: 'none', stroke: C.sun, 'stroke-width': 11, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' };
  s.appendChild(svg('circle', { cx: 0, cy: -42, r: 11, ...st }));
  s.appendChild(svg('path', { d: 'M0 -31 V50 M-26 -14 H26 M-44 18 C-40 42 -20 50 0 50 C20 50 40 42 44 18 M-52 26 L-44 14 L-34 24 M52 26 L44 14 L34 24', ...st }));
  parent.appendChild(s); place(s, x, y); return s;
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  const END = ctx.dur + tail;
  background(ctx, { glowA: C.violet, glowB: C.cyan });
  const L = ctx.layer('main', 10);
  const over = canvas(ctx.layer('overlay', 20));

  // ---------------------------------------------------------- phase 1: the wheel (frame 0)
  const W = wheel(L);
  const h1 = headline(L, 'A WHEEL LANDS ON *65*', { y: 262, size: 96 });

  // wheel rotation, all from the timeline clock (deterministic)
  const tLand = cue('hook:65') - 0.05;
  const tK0 = cue('knew:spin') - 0.1, tK1 = cue('knew.end') + 0.1;
  const tL0 = cue('loop') + 0.15, tL1 = END - 0.2;
  const K_END = R10 + 360, L_END = R65 + 720;       // spins start and stop at rest (no strobing)
  const spins = [[0.02, tLand], [tK0, tK1], [tL0, tL1]];
  const sm = (a, b, t) => (1 - Math.cos(Math.PI * clamp((t - a) / (b - a)))) / 2;
  const rotAt = (t) => {
    if (t < tLand) return R65 - 360 + 360 * sm(0, tLand, t);
    if (t < tK0) return R65;
    if (t < tK1) return R65 + (K_END - R65) * sm(tK0, tK1, t);
    if (t < tL0) return K_END;
    return K_END + (L_END - K_END) * sm(tL0, tL1, t);
  };
  ctx.onFrame((t) => {
    W.rot.setAttribute('transform', `rotate(${rotAt(t).toFixed(2)})`);
    const spinning = spins.some(([a, b]) => t > a && t < b - 0.08);
    W.win.setAttribute('opacity', spinning ? 0 : 1);
  });
  ctx.sfx('whoosh', 0.05, { gain: 0.5 });
  ctx.sfx('ding', tLand, { gain: 0.7 });

  // ---------------------------------------------------------- phase 2: the question
  const tAsk = cue('ask');
  fx.out(tl, h1, tAsk - 0.2);
  tl.to(W, { y: 600, scale: 0.6, duration: 0.6, ease: ctx.EASE.move }, tAsk - 0.15);
  ctx.sfx('swish', tAsk - 0.15, { gain: 0.6 });
  const h2 = headline(L, 'WHAT % OF UN COUNTRIES\nARE IN *AFRICA?*', { y: 262, size: 80 });
  gsap.set(h2, { autoAlpha: 0 });
  fx.words(tl, h2, cue('ask:What') - 0.1, { stagger: 0.07 });
  const lineQ = numberLine(over, 1010);
  gsap.set(lineQ, { autoAlpha: 0 });
  const youLbl = label(L, 'YOUR GUESS', { y: 900, size: 46, color: C.sun, cls: 't-display' });
  const qDot = svg('g', {}, [svg('circle', { cx: 0, cy: 0, r: 34, fill: C.sun })]);
  const qMark = svg('text', { x: 0, y: 3, 'text-anchor': 'middle', 'dominant-baseline': 'middle', fill: C.ink, 'font-family': 'Bricolage', 'font-weight': 800, 'font-size': 50 });
  qMark.textContent = '?'; qDot.appendChild(qMark); over.appendChild(qDot);
  const tQ = cue('ask:percent') - 0.1;
  fx.fadeIn(tl, lineQ, tQ, 0.3);
  fx.in(tl, youLbl, tQ + 0.1);
  gsap.set(qDot, { autoAlpha: 0 });
  tl.to(qDot, { autoAlpha: 1, duration: 0.2 }, tQ + 0.2);
  ctx.sfx('pop', tQ + 0.2, { gain: 0.6 });
  ctx.onFrame((t) => {
    const v = 50 + 22 * Math.sin((t - tQ) * 2.6) * Math.cos((t - tQ) * 0.9);
    qDot.setAttribute('transform', `translate(${lineQ.px(v).toFixed(1)} 1010)`);
  });

  // ---------------------------------------------------------- phase 3: 1974, the setup
  const tSet = cue('setup');
  fx.out(tl, h2, tSet - 0.2); fx.out(tl, youLbl, tSet - 0.2);
  fx.fadeOut(tl, lineQ, tSet - 0.2, 0.2); fx.fadeOut(tl, qDot, tSet - 0.2, 0.2);
  tl.to(W, { y: 640, scale: 0.62, duration: 0.5, ease: ctx.EASE.move }, tSet - 0.15);
  const k1 = kicker(L, '1974 · THE EXPERIMENT', { y: 300 });
  fx.in(tl, k1, tSet - 0.05);
  ctx.sfx('swish', tSet - 0.15, { gain: 0.5 });
  const people = [];
  const res = [[175, C.cyan], [315, C.cyan]], parts = [[520, C.paper], [660, C.paper], [800, C.paper]];
  for (const [x, col] of [...res, ...parts]) people.push(figure(L, { x, y: 1040, size: 150, color: col }));
  const resLbl = label(L, 'RESEARCHERS', { x: 245, y: 1150, size: 34, color: C.cyan, cls: 't-display' });
  const parLbl = label(L, 'PEOPLE GUESSING', { x: 660, y: 1150, size: 34, color: C.mute, cls: 't-display' });
  people.slice(0, 2).forEach((p, i) => fx.in(tl, p, cue('setup:researchers') - 0.15 + i * 0.08));
  fx.in(tl, resLbl, cue('setup:researchers'));
  people.slice(2).forEach((p, i) => fx.in(tl, p, cue('setup:people') - 0.15 + i * 0.08));
  fx.in(tl, parLbl, cue('setup:people'));
  ctx.sfx('pop', cue('setup:researchers') - 0.15, { gain: 0.5 });
  ctx.sfx('pop', cue('setup:people') - 0.15, { gain: 0.5, pitch: 3 });

  // ---------------------------------------------------------- phase 4: rigged
  const tRig = cue('rigged:rigged') - 0.1;
  const rig = headline(L, '_RIGGED_', { x: 860, y: 430, size: 92 });
  gsap.set(rig, { autoAlpha: 0, rotation: 8 });
  fx.in(tl, rig, tRig);
  const rigArrow = arrow(over, 840, 490, 720, 560, { color: C.coral, width: 10, bend: -0.25 });
  fx.fadeIn(tl, rigArrow, tRig + 0.1, 0.2);
  ctx.sfx('thud', tRig, { gain: 0.7 });
  const keep = [2, 13];
  const tDim = cue('rigged:only') - 0.1;
  W.nums.forEach((n, i) => {
    if (keep.includes(i)) tl.to(n, { attr: { fill: C.sun }, duration: 0.25 }, tDim);
    else tl.to(n, { opacity: 0.18, duration: 0.35 }, tDim);
  });
  fx.pulse(tl, W, cue('rigged:10') - 0.05, { scale: 0.65 });
  fx.pulse(tl, W, cue('rigged:65') - 0.05, { scale: 0.65 });
  ctx.sfx('pop', cue('rigged:10') - 0.05, { gain: 0.5 });
  ctx.sfx('pop', cue('rigged:65') - 0.05, { gain: 0.5, pitch: 3 });

  // ---------------------------------------------------------- phase 5: they watched it spin
  fx.out(tl, rig, tK0 - 0.1); fx.fadeOut(tl, rigArrow, tK0 - 0.1, 0.2);
  ctx.sfx('whoosh', tK0, { gain: 0.5 });
  ctx.sfx('ding', tK1 - 0.1, { gain: 0.6 });
  const chance = label(L, 'PURE CHANCE?', { x: 540, y: 300, size: 50, color: C.mute, cls: 't-display' });
  gsap.set(chance, { autoAlpha: 0 });
  fx.out(tl, k1, cue('knew:number') - 0.2);
  fx.in(tl, chance, cue('knew:obviously') - 0.1);
  people.slice(2).forEach((p, i) => tl.to(p, { y: '-=16', duration: 0.18, yoyo: true, repeat: 1, ease: 'power2.out' }, tK0 + 0.1 + i * 0.1));

  // ---------------------------------------------------------- phase 6: the result
  const tLow = cue('low');
  for (const n of [W, chance, resLbl, parLbl, ...people]) fx.out(tl, n, tLow - 0.22);
  ctx.sfx('whoosh', tLow - 0.2, { gain: 0.6 });
  const TOP = 70, BY = 760, BH = 640;
  const b = bars(L, { y: BY, h: BH, items: [{ label: 'WHEEL\nSAID 10', value: 25, color: C.cyan }, { label: 'WHEEL\nSAID 65', value: 45, color: C.sun }], max: TOP, unit: '%' });
  gsap.set(b, { autoAlpha: 0 });
  const k2 = kicker(L, 'TYPICAL GUESS', { y: 372 });
  fx.in(tl, k2, tLow + 0.05);
  tl.set(b, { autoAlpha: 1 }, tLow + 0.05);
  const c1 = chip(L, 'Tversky &amp; Kahneman · Science · 1974', { y: 1170 });
  fx.in(tl, c1, tLow + 0.15); ctx.sfx('tick', tLow + 0.15, { gain: 0.8 });
  b.growOne(tl, 0, cue('low:25') - 0.35);
  b.growOne(tl, 1, cue('high:45') - 0.35);
  ctx.sfx('pop', cue('low:25') - 0.35, { gain: 0.6 });
  ctx.sfx('thud', cue('high:45') - 0.1, { gain: 0.8 });
  // dashed line at the wheel's number on each bar
  const base = BY - BH / 2 + BH - 86, perUnit = (BH - 86 - 96) / TOP;
  const marks = [[340, 10, 'low:after'], [740, 65, 'high:After']].map(([x, v, c]) => {
    const y = base - v * perUnit;
    const g = svg('g', {}, [svg('line', { x1: x - 125, y1: y, x2: x + 125, y2: y, stroke: C.paper, 'stroke-width': 6, 'stroke-dasharray': '16 12', opacity: 0.8 })]);
    const t = svg('text', { x: x + 140, y: y + 2, 'dominant-baseline': 'middle', fill: C.paper, 'font-family': 'Bricolage', 'font-weight': 800, 'font-size': 44 });
    t.textContent = String(v); g.appendChild(t);
    over.appendChild(g); gsap.set(g, { autoAlpha: 0 });
    tl.to(g, { autoAlpha: 1, duration: 0.25 }, cue(c) - 0.1);
    return g;
  });

  // ---------------------------------------------------------- phase 7: the name
  const tName = cue('name');
  for (const n of [b, k2, ...marks]) fx.out(tl, n, tName - 0.22);
  ctx.sfx('swish', tName - 0.2, { gain: 0.6 });
  const icon = anchorIcon(L, 540, 600, 260);
  const k3 = kicker(L, "IT'S CALLED", { y: 820 });
  const h3 = headline(L, '*ANCHORING*', { y: 930, size: 150 });
  fx.in(tl, icon, tName - 0.05, { from: 0.5 });
  fx.in(tl, k3, tName + 0.05);
  fx.words(tl, h3, cue('name:anchoring') - 0.1);
  ctx.sfx('thud', cue('name:anchoring') - 0.05, { gain: 0.8 });
  tl.to(icon, { rotation: 8, duration: 0.5, ease: 'sine.inOut', yoyo: true, repeat: 1 }, tName + 0.4);

  // ---------------------------------------------------------- phase 8: start and adjust too little
  const tWhy = cue('why');
  for (const n of [icon, k3, h3, c1]) fx.out(tl, n, tWhy - 0.22);
  ctx.sfx('whoosh', tWhy - 0.2, { gain: 0.6 });
  const k4 = kicker(L, 'ONE LEADING IDEA', { y: 372 });
  fx.in(tl, k4, tWhy);
  const Y1 = 600, Y2 = 880;
  const lA = numberLine(over, Y1), lB = numberLine(over, Y2);
  gsap.set([lA, lB], { autoAlpha: 0 });
  fx.fadeIn(tl, lA, tWhy + 0.1, 0.3); fx.fadeIn(tl, lB, tWhy + 0.2, 0.3);
  const pin = (line, y, v) => {
    const x = line.px(v);
    const g = svg('g', {}, [svg('path', { d: `M${x - 22} ${y - 74} H${x + 22} L${x} ${y - 30} Z`, fill: C.coral })]);
    const t = svg('text', { x, y: y - 100, 'text-anchor': 'middle', fill: C.coral, 'font-family': 'Bricolage', 'font-weight': 800, 'font-size': 50 });
    t.textContent = String(v); g.appendChild(t); over.appendChild(g); return g;
  };
  const pA = pin(lA, Y1, 65), pB = pin(lB, Y2, 10);
  const tStart = cue('why:start') - 0.1;
  fx.in(tl, pA, tStart, { y: -20 }); fx.in(tl, pB, tStart + 0.1, { y: -20 });
  ctx.sfx('pop', tStart, { gain: 0.6 });
  const dA = svg('circle', { cx: 0, cy: 0, r: 26, fill: C.sun }), dB = svg('circle', { cx: 0, cy: 0, r: 26, fill: C.sun });
  over.appendChild(dA); over.appendChild(dB);
  gsap.set([dA, dB], { autoAlpha: 0 });
  const tDots = cue('why:number') - 0.1;
  tl.to([dA, dB], { autoAlpha: 1, duration: 0.2 }, tDots);
  ctx.sfx('pop', tDots, { gain: 0.5, pitch: 4 });
  const tAdj = cue('why:adjust') - 0.1, tSoon = cue('why:soon');
  ctx.onFrame((t) => {
    const p = 1 - Math.pow(1 - clamp((t - tAdj) / (tSoon - tAdj)), 2.2);
    dA.setAttribute('cx', lA.px(65 - 20 * p).toFixed(1)); dA.setAttribute('cy', Y1);
    dB.setAttribute('cx', lB.px(10 + 15 * p).toFixed(1)); dB.setAttribute('cy', Y2);
  });
  ctx.sfx('swish', tAdj, { gain: 0.5 });
  const soon = headline(L, 'STOPPED TOO SOON', { y: 995, size: 70, color: C.coral });
  gsap.set(soon, { autoAlpha: 0 });
  fx.in(tl, soon, tSoon - 0.1);
  ctx.sfx('thud', tSoon - 0.05, { gain: 0.7 });
  const lobe = Lobe(L, { x: 540, y: 1135, size: 160 });
  lobe.idle(ctx);
  fx.in(tl, lobe, tWhy + 0.3, { from: 0.4 });
  lobe.look(0.6, -1);
  lobe.lookTo(tl, tStart, 0.7, -1, 0.25);
  lobe.lookTo(tl, tAdj + 0.3, -0.2, -1, 0.5);
  lobe.squint(tl, tSoon, 0.6);

  // ---------------------------------------------------------- phase 9: 36 labs
  const tRep = cue('rep');
  for (const n of [k4, lA, lB, pA, pB, dA, dB, soon]) fx.out(tl, n, tRep - 0.22);
  tl.to(lobe, { y: 1010, scale: 1.05, duration: 0.5, ease: ctx.EASE.move }, tRep - 0.15);
  ctx.sfx('swish', tRep - 0.2, { gain: 0.6 });
  const k5 = kicker(L, '2014 · 36 LABS', { y: 372 });
  fx.in(tl, k5, tRep + 0.05);
  const labs = [];
  for (let j = 0; j < 6; j++) for (let i = 0; i < 6; i++) {
    const d = svg('circle', { cx: 340 + i * 80, cy: 480 + j * 72, r: 24, fill: C.paper, opacity: 0 });
    over.appendChild(d); labs.push(d);
  }
  const tLabs = cue('rep:36') - 0.15;
  labs.forEach((d, i) => tl.fromTo(d, { opacity: 0, attr: { r: 6 } }, { opacity: 0.85, attr: { r: 24 }, duration: 0.25, ease: 'back.out(2)', immediateRender: false }, tLabs + i * 0.022));
  ctx.sfx('rise', tLabs, { gain: 0.5 });
  const c2 = chip(L, 'Klein et al. · Social Psychology · 2014', { y: 1170, tag: 'REPLICATION' });
  fx.in(tl, c2, cue('rep:ran') - 0.1); ctx.sfx('tick', cue('rep:ran') - 0.1, { gain: 0.8 });
  const tStrong = cue('rep:strongest') - 0.1;
  labs.forEach((d, i) => tl.to(d, { attr: { fill: C.sun }, opacity: 1, duration: 0.2 }, tStrong + (i % 6 + Math.floor(i / 6)) * 0.03));
  ctx.sfx('ding', tStrong, { gain: 0.7 });
  lobe.lookTo(tl, tRep + 0.3, 0, -1, 0.3);
  lobe.surprise(tl, tStrong + 0.1, 0.5);

  // ---------------------------------------------------------- phase 10: the line
  const tLine = cue('line');
  for (const n of [k5, c2]) fx.out(tl, n, tLine - 0.22);
  tl.to(labs, { opacity: 0, duration: 0.22 }, tLine - 0.22);
  tl.to(lobe, { x: 540, y: 520, scale: 1.4, duration: 0.55, ease: ctx.EASE.move }, tLine - 0.2);
  lobe.lookTo(tl, tLine, 0, 0.7, 0.3);
  ctx.sfx('swish', tLine - 0.2, { gain: 0.6 });
  const h4 = headline(L, 'A NUMBER THAT MEANT NOTHING\nMOVED THEIR GUESSES.', { y: 810, size: 74, color: C.mute });
  const h5 = headline(L, 'MAYBE *YOURS* TOO.', { y: 1030, size: 118 });
  fx.words(tl, h4, tLine, { stagger: 0.07 });
  fx.words(tl, h5, cue('line:Maybe') - 0.08, { stagger: 0.1 });
  ctx.sfx('thud', cue('line:yours') - 0.05, { gain: 0.9 });
  lobe.lookTo(tl, cue('line:Maybe'), 0, 1, 0.3);
  lobe.blink(tl, cue('line:yours') + 0.3);

  // ---------------------------------------------------------- loop back to frame 0
  const tLoop = cue('loop');
  for (const n of [h4, h5, lobe]) fx.out(tl, n, tLoop - 0.12);
  tl.set(W.nums, { opacity: 1, attr: { fill: C.paper } }, tLoop - 0.1);
  tl.set(W, { x: WX, y: WY, scale: 0.7 }, tLoop - 0.1);
  tl.to(W, { autoAlpha: 1, scale: 1, duration: 0.5, ease: 'power3.out' }, tLoop - 0.05);
  tl.to(h1, { autoAlpha: 1, scale: 1, y: 262, duration: 0.3 }, tLoop + 0.25);
  ctx.sfx('whoosh', tLoop, { gain: 0.5 });
  ctx.sfx('ding', tL1, { gain: 0.6 });
}
