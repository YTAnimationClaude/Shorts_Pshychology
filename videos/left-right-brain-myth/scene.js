// The left-brain / right-brain personality myth. Format "myth-or-real".
// Storyboard (stage x 70–1010, y 290–1200; captions ~1310):
//  1 hook     frame 0: "YOUR BRAIN HAS TWO HALVES. PEOPLE SAY ONE RUNS YOU"; a top-view brain, two halves, LEFT / RIGHT tags.
//  2 left     left half turns cyan; number symbols pop on it.
//  3 right    right half turns sun; a star, a brush swirl and a wave pop on it.
//  4 guess    headline "REAL OR MYTH?", countdown ring under the brain during the 1 s think hold.
//  5 origin   kicker "WHERE IT CAME FROM"; a glowing bridge appears between the halves.
//  6 surgery  label "THE BRIDGE" with an arrow; a coral cut line, the bridge breaks, the halves part a little.
//  7 tests    a glow spot pulses on each side; the halves tilt apart.
//  8 language a speech bubble on the left half, its region glows; label "LANGUAGE".
//  9 retold   brain out; two figures, each with "its" half above: LOGICAL (cyan), CREATIVE (sun).
// 10 verdict  MYTH stamp; Lobe arrives bottom-left and looks at it.
// 11 scans    a grid of 80 mini brains pops in; "1,000+ BRAINS".
// 12 nobody   the mini brains fall onto a MORE LEFT ... MORE RIGHT axis and pile up in the middle; the two end bins stay empty.
// 13 both     brain back, bridge whole; LOGIC then CREATIVITY over both halves; pulses run across the bridge.
// 14 true     headline "SOME JOBS LEAN TO ONE SIDE"; the language spot on the left.
// 15 loop     "YOU DON'T." under the brain, then back to frame 0.
import { background, headline, label, kicker, fx, canvas, ring, Lobe, figure, stamp, place, C, svg, clamp, lerp } from '/engine/js/kit.js';

export const tail = 0.45;
export const thumbAt = 0;
export const thumb = { line: 'WHICH HALF\nRUNS *YOU?*' };
export const captionPos = { y: 1310, yQuiet: 1290 };

const INK = [0x2A, 0x34, 0x68], CY = [0x3D, 0xDC, 0xFF], SU = [0xFF, 0xD2, 0x3F];
const mixc = (a, b, k) => a.map((v, i) => v + (b[i] - v) * clamp(k));
const rgb = (c) => `rgb(${c.map(Math.round).join(',')})`;
const smooth = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
const BR = { x: 540, y: 720 };

function box(parent, w, h, x, y) {                 // an SVG centred on (x, y) with its origin in the middle
  const s = svg('svg', { width: w, height: h, viewBox: `${-w / 2} ${-h / 2} ${w} ${h}` });
  s.style.overflow = 'visible';
  parent.appendChild(s); place(s, x, y);
  return s;
}
const HALF = 'M-16 -262 C-110 -296 -318 -262 -366 -92 C-398 40 -352 236 -178 276 C-100 294 -38 282 -16 252 Z';
const GYRI = ['M-60 -210 C-150 -200 -170 -140 -250 -150', 'M-40 -90 C-120 -110 -200 -40 -300 -60', 'M-50 40 C-140 20 -190 90 -310 70', 'M-60 170 C-130 150 -180 210 -250 220'];

export default function build(ctx) {
  const { tl, cue } = ctx;
  const END = ctx.dur + tail;
  background(ctx, { glowA: C.violet, glowB: C.cyan });
  const L = ctx.layer('main', 10);
  const over = canvas(ctx.layer('overlay', 20));

  // ---------------------------------------------------------- the brain (top view, front at the top)
  const brain = box(L, 900, 700, BR.x, BR.y);
  const mkHalf = (side) => {
    const g = svg('g', { transform: side < 0 ? '' : 'scale(-1 1)' });
    const body = svg('path', { d: HALF, fill: rgb(INK) });
    g.appendChild(body);
    GYRI.forEach((d) => g.appendChild(svg('path', { d, fill: 'none', stroke: 'rgba(10,15,36,.6)', 'stroke-width': 10, 'stroke-linecap': 'round' })));
    const spot = svg('circle', { cx: -250, cy: -10, r: 90, fill: C.sun, opacity: 0 });
    g.appendChild(spot);
    const outer = svg('g', {}, [g]); brain.appendChild(outer);
    return { outer, body, spot, st: { c: 0, s: 0, dx: 0, rot: 0 } };
  };
  const halves = [mkHalf(-1), mkHalf(1)];
  const [HL, HR] = halves;
  // the bridge between the halves
  const bridge = svg('g', { opacity: 0 });
  const bL = svg('rect', { x: -40, y: -70, width: 40, height: 140, rx: 14, fill: C.sun });
  const bR = svg('rect', { x: 0, y: -70, width: 40, height: 140, rx: 14, fill: C.sun });
  bridge.append(bL, bR); brain.appendChild(bridge);
  const BS = { gap: 0, glow: 0 };
  const pulses = [0, 1, 2].map(() => { const c = svg('circle', { cx: 0, cy: 0, r: 13, fill: C.paper, opacity: 0 }); brain.appendChild(c); return c; });

  const tagL = label(L, 'LEFT', { x: 345, y: 1060, size: 34, color: C.mute, cls: 't-mono' });
  const tagR = label(L, 'RIGHT', { x: 735, y: 1060, size: 34, color: C.mute, cls: 't-mono' });

  const tTalk = cue('both:talking') - 0.1, tTrue = cue('true');
  ctx.onFrame((t) => {
    for (const h of halves) {
      h.body.setAttribute('fill', rgb(mixc(mixc(INK, CY, h.st.c * 0.85), SU, h.st.s * 0.85)));
      h.outer.setAttribute('transform', `translate(${h === HL ? -h.st.dx : h.st.dx} 0) rotate(${h === HL ? -h.st.rot : h.st.rot})`);
    }
    bL.setAttribute('x', (-40 - BS.gap).toFixed(1)); bR.setAttribute('x', BS.gap.toFixed(1));
    const on = t > tTalk && t < tTrue - 0.1;
    pulses.forEach((c, i) => {
      const p = ((t - tTalk) / 0.9 + i / 3) % 1;
      const x = Math.sin(p * Math.PI * 2) * 150;
      c.setAttribute('cx', x.toFixed(1)); c.setAttribute('cy', (-40 + i * 40).toFixed(1));
      c.setAttribute('opacity', on ? (0.9 * smooth((t - tTalk) / 0.3) * (1 - smooth((t - tTrue + 0.4) / 0.3))).toFixed(3) : 0);
    });
  });

  // ---------------------------------------------------------- 1 hook (frame 0)
  const h1 = headline(L, 'YOUR BRAIN HAS *TWO* *HALVES.*\nPEOPLE SAY ONE RUNS YOU', { y: 250, size: 76, width: 980 });
  fx.pulse(tl, brain, cue('hook:halves') - 0.1, { scale: 1.03 });
  ctx.sfx('pop', cue('hook:halves') - 0.1, { gain: 0.45 });
  const tOne = cue('hook:one') - 0.05;
  tl.to(HL.st, { rot: 4, duration: 0.18, yoyo: true, repeat: 1, ease: 'power2.out' }, tOne);
  tl.to(HR.st, { rot: 4, duration: 0.18, yoyo: true, repeat: 1, ease: 'power2.out' }, tOne + 0.3);

  // ---------------------------------------------------------- 2 left-brained, 3 right-brained
  const tLf = cue('left'), tRt = cue('right');
  tl.to(HL.st, { c: 1, duration: 0.35 }, tLf - 0.1);
  ctx.sfx('pop', tLf - 0.1, { gain: 0.5 });
  const sym = [['1+1', 255, 560, 58], ['π', 380, 690, 84], ['%', 255, 820, 70], ['=', 390, 900, 96]]
    .map(([s, x, y, z]) => label(L, s, { x, y, size: z, color: C.ink, cls: 't-display' }));
  sym.forEach((n, i) => fx.in(tl, n, cue('left:logical') - 0.15 + i * 0.12, { dur: 0.3 }));
  ctx.sfx('pop', cue('left:numbers') - 0.1, { gain: 0.4, pitch: 2 });
  tl.to(HR.st, { s: 1, duration: 0.35 }, tRt - 0.1);
  ctx.sfx('pop', tRt - 0.1, { gain: 0.5, pitch: 3 });
  const art = canvas(L);
  const star = (cx, cy, r) => { let d = ''; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; d += (i ? 'L' : 'M') + (cx + rr * Math.cos(a)).toFixed(1) + ' ' + (cy + rr * Math.sin(a)).toFixed(1); } return svg('path', { d: d + 'Z', fill: C.ink }); };
  const artNodes = [
    star(735, 570, 52),
    svg('path', { d: 'M650 700 C690 640 760 650 760 700 C760 750 690 760 700 720 C710 690 790 690 820 730', fill: 'none', stroke: C.ink, 'stroke-width': 16, 'stroke-linecap': 'round' }),
    svg('path', { d: 'M640 860 Q680 810 720 860 T800 860', fill: 'none', stroke: C.ink, 'stroke-width': 16, 'stroke-linecap': 'round' }),
  ];
  artNodes.forEach((n) => { const g = svg('g', {}, [n]); art.appendChild(g); });
  [...art.children].forEach((g, i) => { gsap.set(g, { transformOrigin: '50% 50%' }); fx.in(tl, g, cue('right:creative') - 0.15 + i * 0.14, { dur: 0.3, y: 0 }); });
  ctx.sfx('shimmer', cue('right:artistic') - 0.1, { gain: 0.35 });

  // ---------------------------------------------------------- 4 real or myth?
  const tG = cue('guess');
  fx.out(tl, h1, tG - 0.2);
  [...sym, ...art.children].forEach((n) => fx.out(tl, n, tG - 0.2));
  tl.to([HL.st, HR.st], { c: 0, s: 0, duration: 0.3 }, tG - 0.2);
  const h2 = headline(L, 'REAL OR *MYTH?*', { y: 250, size: 112 });
  gsap.set(h2, { autoAlpha: 0 });
  fx.words(tl, h2, tG - 0.06, { stagger: 0.12 });
  ctx.sfx('whoosh', tG - 0.1, { gain: 0.6 });
  fx.out(tl, tagL, tG - 0.2); fx.out(tl, tagR, tG - 0.2);
  const cd = box(L, 200, 200, 540, 1120);
  const cdr = ring(cd, 0, 0, 62, { width: 12 });
  const qm = label(L, '?', { x: 540, y: 1124, size: 84, color: C.sun, cls: 't-display' });
  fx.in(tl, cd, tG + 0.1); fx.in(tl, qm, tG + 0.1);
  const tTh0 = cue('think'), tTh1 = cue('think.end');
  ctx.onFrame((t) => cdr.set((t - tTh0) / (tTh1 - tTh0)));
  ctx.sfx('rise', tTh0, { gain: 0.45 });

  // ---------------------------------------------------------- 5 origin: the bridge
  const tO = cue('origin');
  for (const n of [h2, cd, qm]) fx.out(tl, n, tO - 0.22);
  const k1 = kicker(L, 'WHERE IT CAME FROM', { y: 330 });
  fx.in(tl, k1, tO);
  ctx.sfx('swish', tO - 0.1, { gain: 0.5 });
  tl.to(bridge, { attr: { opacity: 1 }, duration: 0.35 }, cue('origin:real') - 0.1);
  fx.pulse(tl, brain, cue('origin:experiment') - 0.1, { scale: 1.03 });

  // ---------------------------------------------------------- 6 surgery: the cut
  const tS = cue('surgery');
  tl.to([HL.st, HR.st], { rot: 2.5, duration: 0.09, yoyo: true, repeat: 3, ease: 'sine.inOut' }, cue('surgery:seizures') - 0.05);
  const bArrow = arrow2(over, 820, 1050, BR.x + 50, BR.y + 70);
  const bLbl = label(L, 'THE BRIDGE', { x: 820, y: 1100, size: 44, color: C.cyan, cls: 't-display' });
  fx.in(tl, bLbl, cue('surgery:cut') - 0.15);
  fx.draw(tl, bArrow.path, cue('surgery:cut') - 0.05, 0.35);
  tl.fromTo(bArrow.head, { opacity: 0 }, { opacity: 1, duration: 0.1, immediateRender: false }, cue('surgery:cut') + 0.25);
  ctx.sfx('pop', cue('surgery:cut') - 0.15, { gain: 0.5 });
  fx.pulse(tl, bridge, cue('surgery:bridge') - 0.1, { scale: 1.15 });
  const cut = svg('line', { x1: BR.x, y1: BR.y - 150, x2: BR.x, y2: BR.y + 150, stroke: C.coral, 'stroke-width': 10, 'stroke-linecap': 'round', 'stroke-dasharray': '22 16', opacity: 0 });
  over.appendChild(cut);
  const tCut = cue('surgery:between') - 0.1;
  tl.fromTo(cut, { opacity: 0 }, { opacity: 1, duration: 0.12, immediateRender: false }, tCut);
  tl.to(BS, { gap: 34, duration: 0.45, ease: 'power3.out' }, tCut + 0.15);
  tl.to([HL.st, HR.st], { dx: 22, duration: 0.5, ease: 'power3.out' }, tCut + 0.15);
  tl.to(cut, { opacity: 0, duration: 0.25 }, cue('surgery.end'));
  ctx.sfx('crunch', tCut + 0.1, { gain: 0.6 });
  for (const n of [bLbl, bArrow]) fx.out(tl, n, cue('surgery:halves'));

  // ---------------------------------------------------------- 7 tests: some jobs lean to one side
  const tT = cue('tests');
  fx.out(tl, k1, tT - 0.15);
  tl.to(bridge, { attr: { opacity: 0.35 }, duration: 0.3 }, tT - 0.1);
  const spotR = HR.spot; spotR.setAttribute('fill', C.cyan); spotR.setAttribute('cy', -150); spotR.setAttribute('r', 70);
  tl.to(spotR, { attr: { opacity: 0.85 }, duration: 0.25 }, cue('tests:jobs') - 0.1);
  ctx.sfx('pop', cue('tests:jobs') - 0.1, { gain: 0.4 });
  tl.to([HL.st, HR.st], { rot: 3, duration: 0.4, ease: 'power3.out' }, cue('tests:lean') - 0.1);
  ctx.sfx('swish', cue('tests:lean') - 0.1, { gain: 0.35 });

  // ---------------------------------------------------------- 8 language on the left
  const tLg = cue('language');
  tl.to(spotR, { attr: { opacity: 0 }, duration: 0.25 }, tLg - 0.1);
  tl.to([HL.st, HR.st], { rot: 0, duration: 0.4 }, tLg - 0.1);
  HL.spot.setAttribute('cy', 20); HL.spot.setAttribute('r', 105);
  tl.to(HL.spot, { attr: { opacity: 0.9 }, duration: 0.3 }, cue('language:language') - 0.15);
  const bub = box(L, 220, 180, 300, 735);
  bub.appendChild(svg('path', { d: 'M-80 -55 H80 Q100 -55 100 -35 V25 Q100 45 80 45 H-10 L-50 80 L-44 45 H-80 Q-100 45 -100 25 V-35 Q-100 -55 -80 -55 Z', fill: C.paper }));
  [-45, 0, 45].forEach((x) => bub.appendChild(svg('circle', { cx: x, cy: -5, r: 13, fill: C.ink })));
  fx.in(tl, bub, cue('language:language') - 0.1);
  ctx.sfx('pop', cue('language:language') - 0.1, { gain: 0.55 });
  const lgL = label(L, 'LANGUAGE', { x: 330, y: 1070, size: 50, color: C.sun, cls: 't-display' });
  fx.in(tl, lgL, cue('language:left') - 0.15);
  ctx.sfx('ding', cue('language:left') - 0.05, { gain: 0.45 });

  // ---------------------------------------------------------- 9 retold: two kinds of people
  const tRe = cue('retold');
  fx.out(tl, bub, tRe - 0.2); fx.out(tl, lgL, tRe - 0.2);
  tl.to(brain, { autoAlpha: 0, scale: 0.9, duration: 0.25, ease: 'power2.in' }, tRe - 0.2);
  ctx.sfx('swish', tRe - 0.2, { gain: 0.55 });
  const P = [[300, C.cyan, 'LOGICAL', 1], [780, C.sun, 'CREATIVE', -1]];
  const people = P.map(([x, col, word, flip]) => {
    const f = figure(L, { x, y: 900, size: 230, color: C.paper });
    const mini = box(L, 200, 160, x + flip * 40, 640);
    const g = svg('g', { transform: `scale(${0.42 * flip} 0.42)` });
    g.appendChild(svg('path', { d: HALF, fill: col })); mini.appendChild(g);
    const w = label(L, word, { x, y: 1080, size: 50, color: col, cls: 't-display' });
    return [f, mini, w];
  });
  people.forEach((nodes, i) => nodes.forEach((n, j) => fx.in(tl, n, cue('retold:stretched') - 0.1 + i * 0.35 + j * 0.08, { dur: 0.3 })));
  ctx.sfx('pop', cue('retold:stretched') - 0.1, { gain: 0.45 });
  ctx.sfx('pop', cue('retold:stretched') + 0.25, { gain: 0.45, pitch: 3 });
  people.forEach(([f], i) => fx.pulse(tl, f, cue('retold:two') + i * 0.15, { scale: 1.08 }));

  // ---------------------------------------------------------- 10 verdict: myth
  const tV = cue('verdict');
  people.flat().forEach((n) => fx.out(tl, n, tV - 0.22));
  const st = stamp(L, 'MYTH', { y: 650, size: 190 });
  fx.stamp(tl, st, cue('verdict:myth') - 0.12);
  ctx.sfx('thud', cue('verdict:myth') - 0.02, { gain: 1 });
  const lobe = Lobe(L, { x: 165, y: 1110, size: 170 });
  lobe.idle(ctx, { amp: 5 });
  fx.in(tl, lobe, tV - 0.05);
  lobe.lookTo(tl, tV + 0.1, 1, -1, 0.3);
  lobe.surprise(tl, cue('verdict:myth'), 0.5);

  // ---------------------------------------------------------- 11 scans: over a thousand brains
  const tSc = cue('scans');
  fx.out(tl, st, tSc - 0.2);
  ctx.sfx('whoosh', tSc - 0.15, { gain: 0.55 });
  const k2 = kicker(L, 'ONE STUDY', { y: 330 });
  fx.in(tl, k2, tSc);
  const grid = canvas(L);
  const COLS = 10, ROWS = 8, NMINI = COLS * ROWS;
  const rnd = ctx.rng('pile');
  // pile: one bell-shaped heap in the middle of the axis
  const AX = { y: 1010, x0: 170, x1: 910 }, DOT = 26;
  const colH = {}; const pileOrder = [];
  const weights = [-6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6].map((k) => Math.exp(-(k * k) / (2 * 2.2 * 2.2)));
  const wsum = weights.reduce((a, b) => a + b, 0);
  let counts = weights.map((w) => Math.round((w / wsum) * NMINI));
  let diff = NMINI - counts.reduce((a, b) => a + b, 0); counts[6] += diff;
  counts.forEach((n, k) => { for (let j = 0; j < n; j++) pileOrder.push({ px: 540 + (k - 6) * DOT, py: AX.y - 16 - j * DOT }); });
  const minis = [];
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    const gx = 150 + c * 87, gy = 450 + r * 70;
    const g = svg('g', {});
    g.appendChild(svg('ellipse', { cx: -14, cy: 0, rx: 13, ry: 19, fill: C.paper }));
    g.appendChild(svg('ellipse', { cx: 14, cy: 0, rx: 13, ry: 19, fill: C.paper }));
    grid.appendChild(g);
    minis.push({ g, gx, gy, k: rnd(), d: (r + c) * 0.035 });
  }
  // assign pile spots: grid order shuffled by rnd
  const order = minis.map((m, i) => [m.k, i]).sort((a, b) => a[0] - b[0]).map(([, i]) => i);
  order.forEach((i, j) => { minis[i].px = pileOrder[j].px; minis[i].py = pileOrder[j].py; minis[i].fd = (pileOrder[j].py < AX.y - 120 ? 0.25 : 0) + rnd() * 0.35; });
  const tPop = cue('scans:scanned') - 0.2, tFall = cue('nobody:found') - 0.15, tNb = cue('nobody');
  const tBoth = cue('both');
  ctx.onFrame((t) => {
    for (const m of minis) {
      const a = smooth((t - tPop - m.d) / 0.25);
      const f = smooth((t - tFall - m.fd) / 0.55);
      const out = 1 - smooth((t - tBoth + 0.25) / 0.25);
      const x = lerp(m.gx, m.px, f), y = lerp(m.gy, m.py, f) - Math.sin(f * Math.PI) * 60;
      const s = lerp(1, 0.55, f) * (0.6 + 0.4 * a);
      m.g.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s.toFixed(3)})`);
      m.g.setAttribute('opacity', (a * out).toFixed(3));
      m.g.setAttribute('fill', f > 0.98 ? C.sun : C.paper);
      for (const e of m.g.children) e.setAttribute('fill', f > 0.98 ? C.sun : C.paper);
    }
  });
  const thou = label(L, '1,000+ BRAINS', { x: 600, y: 1110, size: 62, color: C.sun, cls: 't-display' });
  fx.in(tl, thou, cue('scans:thousand') - 0.15);
  ctx.sfx('shimmer', tPop, { gain: 0.45 });
  ctx.sfx('pop', cue('scans:thousand') - 0.15, { gain: 0.5 });
  lobe.lookTo(tl, tSc + 0.1, 1, -0.6, 0.3);

  // ---------------------------------------------------------- 12 nobody: one heap, no camps
  fx.out(tl, thou, tNb - 0.2); fx.out(tl, k2, tNb - 0.2);
  const axis = canvas(L);
  const axLine = svg('line', { x1: AX.x0, y1: AX.y, x2: AX.x1, y2: AX.y, stroke: C.line, 'stroke-width': 6, 'stroke-linecap': 'round' });
  axis.appendChild(axLine);
  const aL = label(L, 'MORE LEFT', { x: 250, y: AX.y + 50, size: 32, color: C.cyan, cls: 't-mono' });
  const aR = label(L, 'MORE RIGHT', { x: 830, y: AX.y + 50, size: 32, color: C.sun, cls: 't-mono' });
  fx.fadeIn(tl, axis, tNb - 0.1, 0.25);
  fx.in(tl, aL, tNb - 0.05); fx.in(tl, aR, tNb + 0.05);
  ctx.sfx('swish', tFall + 0.1, { gain: 0.45 });
  ctx.sfx('drop', tFall + 0.5, { gain: 0.5 });
  const bin = (x, at, col) => {
    const p = svg('path', { d: `M${x - 90} ${AX.y - 6} C${x - 70} ${AX.y - 200} ${x + 70} ${AX.y - 200} ${x + 90} ${AX.y - 6}`, fill: 'none', stroke: col, 'stroke-width': 7, 'stroke-dasharray': '18 14', opacity: 0 });
    axis.appendChild(p);
    tl.to(p, { attr: { opacity: 0.9 }, duration: 0.25 }, at);
    const z = label(L, '0', { x, y: AX.y - 70, size: 64, color: col, cls: 't-display' });
    fx.in(tl, z, at + 0.1);
    return [p, z];
  };
  const bins = [...bin(250, cue('nobody:leftbrained') - 0.1, C.cyan), ...bin(830, cue('nobody:rightbrained') - 0.1, C.sun)];
  ctx.sfx('pop', cue('nobody:leftbrained') - 0.1, { gain: 0.4 });
  ctx.sfx('pop', cue('nobody:rightbrained') - 0.1, { gain: 0.4, pitch: 3 });
  fx.out(tl, lobe, tNb - 0.2);

  // ---------------------------------------------------------- 13 both halves, talking
  for (const n of [aL, aR, bins[1], bins[3]]) fx.out(tl, n, tBoth - 0.25);
  tl.to(axis, { autoAlpha: 0, duration: 0.25 }, tBoth - 0.25);
  BS.gap0 = 0;
  tl.set(HL.spot, { attr: { opacity: 0 } }, tBoth - 0.3);
  tl.set(BS, { gap: 0 }, tBoth - 0.3);
  tl.set([HL.st, HR.st], { dx: 0, rot: 0 }, tBoth - 0.3);
  tl.set(bridge, { attr: { opacity: 1 } }, tBoth - 0.3);
  tl.fromTo(brain, { autoAlpha: 0, scale: 0.9 }, { autoAlpha: 1, scale: 1, duration: 0.4, ease: ctx.EASE.in, immediateRender: false }, tBoth - 0.1);
  ctx.sfx('whoosh', tBoth - 0.15, { gain: 0.55 });
  const wLogic = label(L, 'LOGIC', { x: 540, y: 330, size: 70, color: C.cyan, cls: 't-display' });
  const wCre = label(L, 'CREATIVITY', { x: 540, y: 330, size: 70, color: C.sun, cls: 't-display' });
  fx.in(tl, wLogic, cue('both:Logic') - 0.1);
  tl.to([HL.st, HR.st], { c: 1, duration: 0.3 }, cue('both:Logic') - 0.1);
  fx.out(tl, wLogic, cue('both:creativity') - 0.2);
  fx.in(tl, wCre, cue('both:creativity') - 0.1);
  tl.to([HL.st, HR.st], { c: 0, s: 1, duration: 0.3 }, cue('both:creativity') - 0.1);
  ctx.sfx('pop', cue('both:Logic') - 0.1, { gain: 0.45 });
  ctx.sfx('pop', cue('both:creativity') - 0.1, { gain: 0.45, pitch: 3 });
  fx.pulse(tl, brain, cue('both:both') - 0.05, { scale: 1.05 });
  ctx.sfx('ding', cue('both:both') - 0.05, { gain: 0.5 });
  ctx.sfx('shimmer', tTalk, { gain: 0.4 });
  fx.in(tl, lobe, tBoth);
  lobe.lookTo(tl, tBoth, 1, -0.4, 0.3);
  lobe.blink(tl, cue('both:talking'));

  // ---------------------------------------------------------- 14 some jobs lean to one side
  fx.out(tl, wCre, tTrue - 0.2);
  tl.to([HL.st, HR.st], { c: 0, s: 0, duration: 0.3 }, tTrue - 0.2);
  tl.to(HL.spot, { attr: { opacity: 0.9 }, duration: 0.3 }, cue('true:one') - 0.15);
  const h3 = headline(L, 'SOME JOBS LEAN\nTO *ONE* *SIDE*', { y: 250, size: 92 });
  gsap.set(h3, { autoAlpha: 0 });
  fx.words(tl, h3, tTrue - 0.05, { stagger: 0.08 });
  ctx.sfx('pop', cue('true:one') - 0.1, { gain: 0.45 });
  lobe.lookTo(tl, tTrue, 0.8, -1, 0.3);

  // ---------------------------------------------------------- 15 loop: you don't, then frame 0
  const tLp = cue('loop');
  const dont = label(L, "YOU DON'T.", { x: 540, y: 1100, size: 96, color: C.coral, cls: 't-display' });
  fx.in(tl, dont, tLp - 0.08);
  ctx.sfx('thud', tLp - 0.02, { gain: 0.7 });
  lobe.blink(tl, tLp + 0.1);
  fx.out(tl, lobe, tLp + 0.2);
  tl.to(HL.spot, { attr: { opacity: 0 }, duration: 0.3 }, END - 0.6);
  fx.out(tl, h3, END - 0.62); fx.out(tl, dont, END - 0.62);
  tl.set(h1, { y: 250, scale: 0.9 }, END - 0.45);
  tl.to(h1, { autoAlpha: 1, scale: 1, duration: 0.3, ease: ctx.EASE.in }, END - 0.42);
  for (const n of [tagL, tagR]) { tl.set(n, { y: 1060, scale: 0.9 }, END - 0.45); tl.to(n, { autoAlpha: 1, scale: 1, duration: 0.3 }, END - 0.42); }
  tl.to(bridge, { attr: { opacity: 0 }, duration: 0.3 }, END - 0.5);
}

// a straight-ish arrow whose head can be hidden until the line has drawn
function arrow2(root, x1, y1, x2, y2) {
  const mx = (x1 + x2) / 2 + 60, my = (y1 + y2) / 2 + 20;
  const ang = Math.atan2(y2 - my, x2 - mx), a = 0.5, Lh = 32;
  const path = svg('path', { d: `M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}`, fill: 'none', stroke: C.cyan, 'stroke-width': 8, 'stroke-linecap': 'round' });
  const head = svg('path', { d: `M${x2 - Lh * Math.cos(ang - a)} ${y2 - Lh * Math.sin(ang - a)} L${x2} ${y2} L${x2 - Lh * Math.cos(ang + a)} ${y2 - Lh * Math.sin(ang + a)}`, fill: 'none', stroke: C.cyan, 'stroke-width': 8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', opacity: 0 });
  const g = svg('g', {}, [path, head]); root.appendChild(g); g.path = path; g.head = head; return g;
}
