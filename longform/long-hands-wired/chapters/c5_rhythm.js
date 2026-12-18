// Chapter 5 (Test 5 / 5): three against two.
// The tap lanes (a real stimulus): yellow lane (right hand) at y 400 with dots at 0, 0.5, 1.0 s of a 1.5 s bar, cyan
// ("blue", left hand) at y 600 with dots at 0, 0.75 s; one bar spans x 360-1560; a paper playhead sweeps it, looping.
// Dot pops and ticks are computed from the time since each loop started (pure functions of t), never from frames.
// Loop A: from "Start" (r2) through tap2; yellow only until the first bar at "blue" (r3), then both. Still panel.
// Loop B (r5, silent): the two lanes merged into one lopsided row. Loop C: from the word "pass" (r6) through tap3,
// with the syllables PASS the GOL DEN BUT TER under the bar at 0, 0.25 ... 1.25 s. Each loop ends on a final downbeat.
// r4 question; r5 accuracy bars, two clocks crossed out, one combined pattern; r7 the lanes merge; r8 one plan,
// practice, a pull meter that shrinks but stays; r9 Lobe and a dashed ghost hand (bridge to c6).
import { C, el, svg, clamp } from '/engine/js/core.js';
import { background, label, keyPhrase, headline, tag, Lobe, fx, svgLayer, figure, canvas2d } from '/engine/js/kit.js';
import { stillPanel, drawHandTop, ghostHand, ping } from './lib/c45_parts.js';

const TAU = Math.PI * 2;
const X0 = 360, X1 = 1560, BAR = 1.5, YY = 400, YC = 600, YM = 500, DR = 34, SYL_Y = 770;
const xOf = (tb) => X0 + (tb / BAR) * (X1 - X0);
const YEL = [0, 0.5, 1.0], CYA = [0, 0.75];
const SYL = [['PASS', 0, 'big'], ['the', 0.25, 'small'], ['GOL', 0.5, 'big'], ['DEN', 0.75, 'big'], ['BUT', 1.0, 'big'], ['TER', 1.25, 'small']];

export default function build(ctx) {
  const { tl, cue } = ctx;
  const B = (id) => ctx.beat(id);
  background(ctx);
  const world = ctx.layer('world', 10), calm = ctx.layer('calm', 25), stim = ctx.layer('stim', 30), ui = ctx.layer('ui', 40);
  for (const l of [world, stim, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);

  // ------------------------------------------------------------ the loops (all anchored on cues)
  const mkLoop = (S, Eend, opts) => { const N = Math.max(1, Math.floor((Eend - S) / BAR)); return { S, N, end: S + N * BAR, cyanFrom: 0, ticks: false, syl: false, ...opts }; };
  const A = mkLoop(cue('r2:Start'), B('tap2').e + 0.05, { ticks: true });
  A.cyanFrom = Math.max(0, Math.ceil((cue('r3:blue') - 0.3 - A.S) / BAR));
  const Bl = mkLoop(cue('r5:built'), cue('r6') - 0.2, {});
  const Cl = mkLoop(cue('r6:pass'), B('tap3').e + 0.05, { ticks: true, syl: true });
  const LOOPS = [A, Bl, Cl];
  const loopAt = (t) => { let L = null; for (const l of LOOPS) if (t >= l.S - 0.25) L = l; return L; };
  // ticks: every dot of every bar, plus the final downbeat of the loop
  for (const L of [A, Cl]) {
    for (let k = 0; k <= L.N; k++) {
      const b = L.S + k * BAR, last = k === L.N;
      for (const d of YEL) if (!last || d === 0) ctx.sfx('tick', b + d, { gain: 0.35, pitch: 5 });
      if (k >= L.cyanFrom) for (const d of CYA) if (!last || d === 0) ctx.sfx('tick', b + d, { gain: 0.35, pitch: -3 });
    }
  }
  // pop amount (0..1) of one dot at time t in loop L
  const popOf = (L, t, d, cyan) => {
    if (!L) return 0;
    const u = t - L.S; if (u < 0 || u > L.N * BAR + 0.2) return 0;
    let k = Math.floor((u - d) / BAR); if (k < 0) return 0;
    if (k > L.N - 1 && !(k === L.N && d === 0)) k = L.N - 1;
    if (cyan && k < L.cyanFrom) return 0;
    const dt = t - (L.S + k * BAR + d);
    return dt >= 0 && dt < 0.15 ? 1 - dt / 0.15 : 0;
  };
  const headX = (L, t) => { const u = clamp(t - L.S, 0, L.N * BAR); if (u >= L.N * BAR) return X1; const f = (u % BAR) / BAR; return X0 + f * (X1 - X0); };

  // ------------------------------------------------------------ lane state + canvas (stim layer, above the panels)
  const Ls = { a: 0, yd: 0, cd: 0, cDim: 1, merge: 0, ph: 0, gaps: 0 };
  const yp = YEL.map(() => ({ s: 1 })), cp = CYA.map(() => ({ s: 1 }));
  const lc = canvas2d(stim);
  const dot = (g, x, y, color, sc, pop, alpha) => {
    const r = DR * sc * (1 + 0.2 * pop);
    g.globalAlpha = alpha;
    g.fillStyle = 'rgba(3,5,16,.35)'; g.beginPath(); g.ellipse(x + 4, y + 7, r, r, 0, 0, TAU); g.fill();
    g.fillStyle = color; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill();
    if (pop > 0) { g.globalAlpha = alpha * 0.45 * pop; g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); }
    g.globalAlpha = 1;
  };
  ctx.onFrame((t) => {
    const g = lc.g; g.clearRect(0, 0, 1920, 1080);
    if (Ls.a <= 0.001) return;
    g.save();
    const m = Ls.merge, yY = YY + (YM - YY) * m, yC = YC + (YM - YC) * m, A0 = Ls.a;
    // lanes (drawn on from the left)
    g.globalAlpha = A0;
    if (Ls.yd > 0) { g.fillStyle = 'rgba(255,210,63,.30)'; g.beginPath(); g.roundRect(X0, yY - 3, (X1 - X0) * Ls.yd, 6, 3); g.fill(); }
    if (Ls.cd > 0) { g.fillStyle = `rgba(61,220,255,${0.30 * Ls.cDim})`; g.beginPath(); g.roundRect(X0, yC - 3, (X1 - X0) * Ls.cd, 6, 3); g.fill(); }
    // faint bar line where the next bar starts
    const bl = Math.max(Ls.yd, Ls.cd) >= 0.99 ? 1 : 0;
    if (bl) { g.fillStyle = 'rgba(244,241,234,.22)'; g.beginPath(); g.roundRect(X1 - 2, Math.min(yY, yC) - 70, 4, Math.abs(yC - yY) + 140, 2); g.fill(); }
    // gaps of the combined pattern (r5): long, short, short, long
    if (Ls.gaps > 0) {
      const ev = [0, 0.5, 0.75, 1.0, 1.5].map(xOf);
      g.strokeStyle = `rgba(244,241,234,${0.6 * Ls.gaps})`; g.lineWidth = 6; g.lineCap = 'round';
      for (let i = 0; i < 4; i++) { const a = ev[i] + 44, b = ev[i + 1] - 44, w = b - a; g.beginPath(); g.moveTo(a, YM + 62); g.quadraticCurveTo((a + b) / 2, YM + 62 + w * 0.22, b, YM + 62); g.stroke(); }
    }
    const L = loopAt(t);
    // cyan dots first (the shared downbeat sits under the yellow one when merged)
    CYA.forEach((d, i) => {
      const x = xOf(d), vis = clamp((Ls.cd * (X1 - X0) - (x - X0) + 40) / 50);
      if (vis > 0) dot(g, x, yC, C.cyan, vis * cp[i].s, popOf(L, t, d, true), A0 * (0.28 + 0.72 * Ls.cDim));
    });
    YEL.forEach((d, i) => {
      const x = xOf(d), vis = clamp((Ls.yd * (X1 - X0) - (x - X0) + 40) / 50);
      if (vis <= 0) return;
      if (d === 0 && m > 0) { g.save(); g.beginPath(); g.rect(0, 0, X0 + (1 - m) * 60, 1080); g.clip(); }
      dot(g, x, yY, C.sun, vis * yp[i].s, popOf(L, t, d, false), A0);
      if (d === 0 && m > 0) g.restore();
    });
    // playhead
    if (Ls.ph > 0 && L) {
      const x = headX(L, t);
      g.globalAlpha = A0 * Ls.ph; g.fillStyle = C.paper;
      g.beginPath(); g.roundRect(x - 2, Math.min(yY, yC) - 72, 4, Math.abs(yC - yY) + 144, 2); g.fill();
    }
    g.restore();
  });

  // syllables (DOM, positioned at their times in the bar), lit sun while the playhead is on them (loop C only)
  const sylBox = el('div', 'layer'); stim.appendChild(sylBox); gsap.set(sylBox, { autoAlpha: 0 });
  const sylEls = SYL.map(([txt, tb, kind]) => {
    const n = el('div', 't-display', { fontSize: kind === 'big' ? '68px' : '50px', color: C.paper, opacity: kind === 'big' ? 1 : 0.6, whiteSpace: 'nowrap', textTransform: txt === 'the' ? 'none' : 'uppercase' }, txt);
    sylBox.appendChild(n); gsap.set(n, { position: 'absolute', x: xOf(tb), y: SYL_Y, xPercent: -50, yPercent: -50 }); return n;
  });
  ctx.onFrame((t) => {
    const u = t - Cl.S, on = u >= 0 && u < Cl.N * BAR, cur = on ? Math.floor((u % BAR) / 0.25) : -1;
    const dy = -110 * Ls.merge;
    sylEls.forEach((n, i) => { n.style.color = i === cur ? C.sun : C.paper; n.style.marginTop = dy + 'px'; });
  });

  // ------------------------------------------------------------ tags (hidden during the holds)
  const PANA = A.S - 0.5, PANC = Cl.S - 0.6;
  const tg1 = tag(ui, 'Test 5 / 5'); fx.fadeIn(tl, tg1, 0.2, 0.4); fx.fadeOut(tl, tg1, PANA, 0.3);
  const tg2 = tag(ui, 'Test 5 / 5'); fx.fadeIn(tl, tg2, A.end + 0.4, 0.4); fx.fadeOut(tl, tg2, PANC, 0.3);
  const tg3 = tag(ui, 'Test 5 / 5'); fx.fadeIn(tl, tg3, Cl.end + 0.4, 0.4); fx.fadeOut(tl, tg3, cue('r8') - 0.3, 0.3);

  // ------------------------------------------------------------ r1: hands on the table, the two lanes
  const H = { a: 0 };
  const hc = canvas2d(world);
  ctx.onFrame(() => {
    const g = hc.g; g.clearRect(0, 0, 1920, 1080); if (H.a <= 0.001) return;
    drawHandTop(g, { x: 760, y: 520, s: 0.85, sx: 1, palmUp: false, len: 1, alpha: H.a });
    drawHandTop(g, { x: 1160, y: 520, s: 0.85, sx: -1, palmUp: false, len: 1, alpha: H.a });
  });
  tl.to(H, { a: 1, duration: 0.35 }, 0.25); tl.to(H, { a: 0, duration: 0.3 }, cue('r1:Your') - 0.3);
  const table = keyPhrase(world, 'Hands on the *table*', { x: 960, y: 880, size: 84 });
  fx.in(tl, table, cue('r1:table') - 0.2); fx.out(tl, table, cue('r1:Your') - 0.3);
  tl.set(Ls, { a: 1 }, cue('r1:right') - 0.3);
  tl.to(Ls, { yd: 1, duration: 0.7, ease: 'power2.inOut' }, cue('r1:right') - 0.2);
  tl.to(Ls, { cd: 1, duration: 0.7, ease: 'power2.inOut' }, cue('r1:left') - 0.2);
  ctx.sfx('swish', cue('r1:right') - 0.2, { gain: 0.35 }); ctx.sfx('swish', cue('r1:left') - 0.2, { gain: 0.35, pitch: -2 });
  const mkLaneLabels = () => [
    label(stim, 'RIGHT\nHAND', { x: 205, y: YY, size: 48, color: C.sun, width: 230, weight: 700 }),
    label(stim, 'LEFT\nHAND', { x: 205, y: YC, size: 48, color: C.cyan, width: 230, weight: 700 }),
  ];
  const [lR, lL] = mkLaneLabels();
  fx.in(tl, lR, cue('r1:right') - 0.1); fx.in(tl, lL, cue('r1:left') - 0.1);

  // ------------------------------------------------------------ r2: three beats vs two, the same stretch of time
  const n3 = headline(stim, '*3*', { x: 1690, y: YY, size: 120, width: 200 });
  const n2 = headline(stim, '~2~', { x: 1690, y: YC, size: 120, width: 200 });
  fx.in(tl, n3, cue('r2:three') - 0.15); fx.in(tl, n2, cue('r2:two') - 0.15);
  yp.forEach((o, i) => { tl.to(o, { s: 1.3, duration: 0.12, ease: 'power2.out', yoyo: true, repeat: 1 }, cue('r2:three') - 0.1 + i * 0.2); ctx.sfx('pop', cue('r2:three') - 0.1 + i * 0.2, { gain: 0.3, pitch: 5 }); });
  cp.forEach((o, i) => { tl.to(o, { s: 1.3, duration: 0.12, ease: 'power2.out', yoyo: true, repeat: 1 }, cue('r2:two') - 0.1 + i * 0.3); ctx.sfx('pop', cue('r2:two') - 0.1 + i * 0.3, { gain: 0.3, pitch: -3 }); });
  const br = svgLayer(stim);
  const brk = svg('path', { d: `M${X0} 318 L${X0} 296 L${X1} 296 L${X1} 318`, fill: 'none', stroke: C.cyan, 'stroke-width': 6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  br.appendChild(brk); gsap.set(brk, { opacity: 0 });
  tl.set(brk, { opacity: 1 }, cue('r2:same') - 0.15); fx.draw(tl, brk, cue('r2:same') - 0.15, 0.6);
  const sameT = label(stim, 'SAME TIME', { x: 960, y: 240, size: 52, color: C.cyan, cls: 't-mono' });
  fx.in(tl, sameT, cue('r2:time') - 0.2);
  for (const n of [n3, n2, sameT, lR, lL]) fx.fadeOut(tl, n, PANA, 0.35);
  tl.to(brk, { opacity: 0, duration: 0.35 }, PANA);

  // ------------------------------------------------------------ loop A: still panel, yellow first, then both
  stillPanel(ctx, calm, PANA, A.end + 0.05, { fadeIn: 0.5, fadeOut: 0.5 });
  tl.to(Ls, { cDim: 0, duration: 0.4 }, PANA);
  tl.to(Ls, { ph: 1, duration: 0.2 }, A.S - 0.2);
  tl.to(Ls, { cDim: 1, duration: 0.3 }, A.S + A.cyanFrom * BAR - 0.3);
  const addL = label(stim, '+ LEFT HAND', { x: 960, y: 200, size: 52, color: C.cyan, cls: 't-mono' });
  fx.fadeIn(tl, addL, cue('r3:add') - 0.1, 0.3); fx.fadeOut(tl, addL, B('tap2').s + 1.5, 0.4);

  // ------------------------------------------------------------ r4: two beats, or one?
  const [lR2, lL2] = mkLaneLabels();
  fx.fadeIn(tl, lR2, A.end + 0.3, 0.3); fx.fadeIn(tl, lL2, A.end + 0.3, 0.3);
  const q1 = keyPhrase(world, 'Two *beats*?', { x: 640, y: 868, size: 84 });
  const q2 = keyPhrase(world, 'Or *one*?', { x: 1300, y: 868, size: 84 });
  fx.in(tl, q1, cue('r4:separate') - 0.15); fx.in(tl, q2, cue('r4:melt') - 0.15);
  tl.to(Ls, { merge: 0.3, duration: 0.6, ease: 'power3.inOut' }, cue('r4:melt') - 0.1);
  ctx.sfx('whoosh', cue('r4:melt') - 0.1, { gain: 0.3 });
  const R5 = cue('r5');
  for (const n of [q1, q2]) fx.out(tl, n, R5 - 0.3);
  for (const n of [lR2, lL2]) fx.fadeOut(tl, n, R5 - 0.3, 0.25);
  tl.to(Ls, { a: 0, ph: 0, duration: 0.3, ease: 'none' }, R5 - 0.3);
  tl.set(Ls, { merge: 1 }, R5 + 0.1);

  // ------------------------------------------------------------ r5: hard; accuracy; no two clocks; one pattern
  const hard = headline(world, 'Surprisingly\n*hard*', { x: 960, y: 470, size: 150, width: 1300 });
  fx.words(tl, hard, cue('r5:surprisingly') - 0.2, { stagger: 0.12 }); fx.out(tl, hard, cue('r5:experiments') - 0.1);
  // accuracy bars, no numbers
  const acc = label(world, 'ACCURACY', { x: 960, y: 180, size: 52, color: C.cyan, cls: 't-mono' });
  fx.in(tl, acc, cue('r5:tapping') - 0.15);
  const bs = svgLayer(world);
  const base = svg('rect', { x: 560, y: 716, width: 800, height: 6, rx: 3, fill: C.line }); bs.appendChild(base); gsap.set(base, { opacity: 0 });
  tl.to(base, { opacity: 1, duration: 0.25 }, cue('r5:tapping') - 0.15);
  const bar = (x, h, color) => { const r = svg('rect', { x: x - 100, y: 716, width: 200, height: 0, rx: 16, fill: color }); bs.appendChild(r); return { r, h }; };
  const b32 = bar(760, 230, C.coral), bSame = bar(1160, 440, C.mint);
  const grow = (b, at) => tl.to(b.r, { attr: { y: 716 - b.h, height: b.h }, duration: 0.7, ease: 'power3.out' }, at);
  grow(b32, cue('r5:three') - 0.1); grow(bSame, cue('r5:simpler') - 0.1);
  const l32 = label(world, '3 AGAINST 2', { x: 760, y: 785, size: 52, color: C.paper, cls: 't-mono' });
  const lSame = label(world, 'SIMPLER', { x: 1160, y: 785, size: 52, color: C.paper, cls: 't-mono' });
  fx.in(tl, l32, cue('r5:three') - 0.15); fx.in(tl, lSame, cue('r5:simpler') - 0.15);
  ctx.sfx('pop', cue('r5:three') - 0.1, { gain: 0.35 }); ctx.sfx('pop', cue('r5:simpler') - 0.1, { gain: 0.35, pitch: 4 });
  const tOutBars = cue('r5:And') - 0.25;
  for (const n of [acc, l32, lSame]) fx.out(tl, n, tOutBars);
  tl.to(bs, { autoAlpha: 0, duration: 0.25 }, tOutBars);
  // musicians, two clocks, crossed out
  const pawn = figure(world, { x: 560, y: 500, size: 300, color: C.paper });
  fx.in(tl, pawn, cue('r5:researchers') - 0.1);
  const qm = headline(world, '_?_', { x: 690, y: 290, size: 130, width: 200 });
  fx.in(tl, qm, cue('r5:how') - 0.1); fx.out(tl, qm, cue('r5:training') - 0.3);
  const mus = label(world, 'MUSICAL TRAINING', { x: 560, y: 730, size: 52, color: C.cyan, cls: 't-mono' });
  fx.in(tl, mus, cue('r5:training') - 0.15);
  const dials = svgLayer(world);
  const mkDial = (cx, color) => {
    const gd = svg('g');
    gd.appendChild(svg('circle', { cx: cx + 6, cy: 488, r: 130, fill: 'rgba(3,5,16,.35)' }));
    gd.appendChild(svg('circle', { cx, cy: 480, r: 130, fill: C.ink3 }));
    gd.appendChild(svg('circle', { cx, cy: 480, r: 130, fill: 'none', stroke: color, 'stroke-width': 8, opacity: 0.8 }));
    for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU; gd.appendChild(svg('line', { x1: cx + Math.sin(a) * 104, y1: 480 - Math.cos(a) * 104, x2: cx + Math.sin(a) * 116, y2: 480 - Math.cos(a) * 116, stroke: 'rgba(244,241,234,.45)', 'stroke-width': 5, 'stroke-linecap': 'round' })); }
    const hand = svg('line', { x1: cx, y1: 480, x2: cx, y2: 380, stroke: color, 'stroke-width': 12, 'stroke-linecap': 'round' });
    gd.appendChild(hand); gd.appendChild(svg('circle', { cx, cy: 480, r: 14, fill: color }));
    dials.appendChild(gd); return { gd, hand, cx };
  };
  const d1 = mkDial(1100, C.sun), d2 = mkDial(1460, C.cyan);
  ctx.onFrame((t) => {
    d1.hand.setAttribute('transform', `rotate(${((t * 120) % 360).toFixed(2)} ${d1.cx} 480)`);
    d2.hand.setAttribute('transform', `rotate(${((t * 80) % 360).toFixed(2)} ${d2.cx} 480)`);
  });
  const tDial = cue('r5:two#2') - 0.2;
  fx.in(tl, d1.gd, tDial); fx.in(tl, d2.gd, tDial + 0.12);
  gsap.set([d1.gd, d2.gd], { transformOrigin: '50% 50%' });
  ctx.sfx('pop', tDial, { gain: 0.35 }); ctx.sfx('pop', tDial + 0.12, { gain: 0.35, pitch: 3 });
  const x1 = svg('line', { x1: 940, y1: 330, x2: 1620, y2: 630, stroke: C.coral, 'stroke-width': 16, 'stroke-linecap': 'round' });
  const x2 = svg('line', { x1: 940, y1: 630, x2: 1620, y2: 330, stroke: C.coral, 'stroke-width': 16, 'stroke-linecap': 'round' });
  dials.append(x1, x2); gsap.set([x1, x2], { opacity: 0 });
  const tX = cue('r5:clocks') + 0.05;
  tl.set([x1, x2], { opacity: 1 }, tX); fx.draw(tl, x1, tX, 0.25); fx.draw(tl, x2, tX + 0.15, 0.25);
  ctx.sfx('thud', tX + 0.2, { gain: 0.45 });
  const tOutC = cue('r5:They') - 0.3;
  for (const n of [pawn, mus]) fx.out(tl, n, tOutC);
  tl.to(dials, { autoAlpha: 0, duration: 0.25 }, tOutC);
  // one combined pattern: the merged lane, a silent playhead, the uneven gaps
  tl.to(Ls, { a: 1, duration: 0.35 }, cue('r5:They') - 0.05);
  tl.to(Ls, { ph: 1, duration: 0.2 }, Bl.S - 0.2);
  const lop = keyPhrase(world, '*One* lopsided rhythm', { x: 960, y: 868, size: 88 });
  fx.in(tl, lop, cue('r5:combined') - 0.15); fx.out(tl, lop, cue('r6') - 0.25);
  tl.to(Ls, { gaps: 1, duration: 0.4 }, cue('r5:fitted') - 0.15);
  tl.to(Ls, { gaps: 0, ph: 0, duration: 0.3 }, cue('r6') - 0.25);

  // ------------------------------------------------------------ r6 -> tap3: the trick, "pass the golden butter"
  const trick = keyPhrase(world, "Musicians' *trick*", { x: 960, y: 190, size: 84 });
  fx.in(tl, trick, cue('r6:Musicians') - 0.1); fx.out(tl, trick, PANC);
  stillPanel(ctx, calm, PANC, Cl.end + 0.05, { fadeIn: 0.5, fadeOut: 0.5 });
  tl.to(Ls, { merge: 0, duration: 0.55, ease: 'power3.inOut' }, cue('r6:Say') - 0.25);
  ctx.sfx('whoosh', cue('r6:Say') - 0.25, { gain: 0.3 });
  tl.to(sylBox, { autoAlpha: 1, duration: 0.3 }, cue('r6:Say') - 0.1);
  tl.to(Ls, { ph: 1, duration: 0.2 }, Cl.S - 0.2);
  const pr = svgLayer(stim);
  ping(tl, pr, X0, YY, cue('r6:Both') - 0.05, { color: C.sun, r0: 44, r1: 100 });
  ping(tl, pr, X0, YC, cue('r6:Both') - 0.05, { color: C.cyan, r0: 44, r1: 100 });
  ping(tl, pr, xOf(0.5), YY, cue('r6:right') - 0.05, { color: C.sun, r0: 44, r1: 100 });
  ping(tl, pr, xOf(0.75), YC, cue('r6:left') - 0.05, { color: C.cyan, r0: 44, r1: 100 });
  ping(tl, pr, xOf(1.0), YY, cue('r6:right#2') - 0.05, { color: C.sun, r0: 44, r1: 100 });

  // ------------------------------------------------------------ r7: easier? two rhythms into one
  const R7 = cue('r7'), R8 = cue('r8');
  const easier = keyPhrase(world, '*Easier*?', { x: 960, y: 190, size: 88 });
  fx.in(tl, easier, cue('r7:Easier') - 0.1); fx.out(tl, easier, cue('r7:It') - 0.3);
  tl.to(sylBox, { scale: 1.08, duration: 0.18, ease: 'power2.out', yoyo: true, repeat: 1, transformOrigin: '50% 72%' }, cue('r7:trick') - 0.05);
  const [lR3, lL3] = mkLaneLabels();
  fx.in(tl, lR3, cue('r7:each') - 0.15); fx.in(tl, lL3, cue('r7:each') - 0.05);
  const tMerge = cue('r7:turns') - 0.1;
  fx.out(tl, lR3, tMerge); fx.out(tl, lL3, tMerge);
  tl.to(Ls, { ph: 0, duration: 0.2 }, tMerge - 0.2);
  tl.to(Ls, { merge: 1, duration: 0.8, ease: 'power3.inOut' }, tMerge);
  ctx.sfx('whoosh', tMerge, { gain: 0.35 });
  const one = keyPhrase(world, 'Two rhythms → *one*', { x: 960, y: 880, size: 88 });
  fx.in(tl, one, cue('r7:two') - 0.15); ctx.sfx('ding', cue('r7:one'), { gain: 0.35 });
  fx.out(tl, one, R8 - 0.3);
  tl.to(Ls, { a: 0, duration: 0.3, ease: 'none' }, R8 - 0.3); tl.to(sylBox, { autoAlpha: 0, duration: 0.3 }, R8 - 0.3);

  // ------------------------------------------------------------ r8: one plan; practice helps; smaller, not gone
  const lobe = Lobe(world, { x: 960, y: 430, size: 300 }); lobe.idle(ctx, { amp: 8 }); lobe.look(0, 0.6);
  fx.in(tl, lobe, R8 - 0.1); ctx.sfx('pop', R8 - 0.05, { gain: 0.4 });
  lobe.blink(tl, cue('r8:prefer'));
  const plan = keyPhrase(world, '*One* plan for both hands', { x: 960, y: 820, size: 88 });
  fx.in(tl, plan, cue('r8:one') - 0.15);
  const tP = cue('r8:Practice') - 0.3;
  fx.out(tl, lobe, tP); fx.out(tl, plan, tP);
  // a drummer (face-less pawn) with flat sticks, and a practice ring
  const dr = svgLayer(world);
  const drum = svg('g', {}, [
    svg('ellipse', { cx: 626, cy: 742, rx: 160, ry: 26, fill: 'rgba(3,5,16,.4)' }),
    svg('rect', { x: 470, y: 640, width: 300, height: 96, rx: 18, fill: C.cyan }),
    svg('rect', { x: 470, y: 690, width: 300, height: 46, rx: 18, fill: '#1C9CC4' }),
    svg('ellipse', { cx: 620, cy: 640, rx: 150, ry: 34, fill: '#F4F1EA' }),
    svg('ellipse', { cx: 620, cy: 646, rx: 150, ry: 28, fill: '#CFC9BC', opacity: 0.6 }),
    svg('ellipse', { cx: 614, cy: 636, rx: 140, ry: 26, fill: '#F4F1EA' }),
  ]);
  const body = svg('g', {}, [
    svg('path', { d: 'M500 640 C500 520 550 470 620 470 C690 470 740 520 740 640 Z', fill: C.paper }),
    svg('circle', { cx: 620, cy: 410, r: 58, fill: C.paper }),
  ]);
  const st1 = svg('line', { x1: 440, y1: 540, x2: 555, y2: 622, stroke: C.sun, 'stroke-width': 12, 'stroke-linecap': 'round' });
  const st2 = svg('line', { x1: 800, y1: 540, x2: 685, y2: 622, stroke: C.sun, 'stroke-width': 12, 'stroke-linecap': 'round' });
  const fists = [svg('circle', { cx: 452, cy: 548, r: 24, fill: C.paper }), svg('circle', { cx: 788, cy: 548, r: 24, fill: C.paper })];
  const arms = [svg('path', { d: 'M520 560 L456 548', stroke: C.paper, 'stroke-width': 30, 'stroke-linecap': 'round' }), svg('path', { d: 'M720 560 L784 548', stroke: C.paper, 'stroke-width': 30, 'stroke-linecap': 'round' })];
  const drummer = svg('g', {}, [...arms, body, drum, st1, st2, ...fists]); dr.appendChild(drummer);
  ctx.onFrame((t) => {
    const a1 = -26 * Math.max(0, Math.sin(TAU * 1.0 * t)), a2 = 26 * Math.max(0, Math.sin(TAU * 1.0 * t + Math.PI));
    st1.setAttribute('transform', `rotate(${a1.toFixed(2)} 440 540)`); st2.setAttribute('transform', `rotate(${a2.toFixed(2)} 800 540)`);
  });
  gsap.set(drummer, { transformOrigin: '620px 600px' });
  fx.in(tl, drummer, cue('r8:Practice') - 0.15);
  const rg = svgLayer(world);
  const circ = 2 * Math.PI * 150;
  const ringT = svg('circle', { cx: 1300, cy: 470, r: 150, fill: 'none', stroke: 'rgba(244,241,234,.14)', 'stroke-width': 18 });
  const ringF = svg('circle', { cx: 1300, cy: 470, r: 150, fill: 'none', stroke: C.sun, 'stroke-width': 18, 'stroke-linecap': 'round', 'stroke-dasharray': circ, 'stroke-dashoffset': circ, transform: 'rotate(-90 1300 470)' });
  rg.append(ringT, ringF); gsap.set(rg, { autoAlpha: 0 });
  tl.to(rg, { autoAlpha: 1, duration: 0.3 }, cue('r8:Practice') - 0.1);
  tl.to(ringF, { attr: { 'stroke-dashoffset': circ * 0.12 }, duration: cue('r8:steadier') - cue('r8:Practice'), ease: 'power1.inOut' }, cue('r8:Practice'));
  const steady = label(world, 'STEADIER', { x: 1300, y: 470, size: 52, color: C.sun, cls: 't-mono' });
  fx.in(tl, steady, cue('r8:steadier') - 0.1); ctx.sfx('ding', cue('r8:steadier'), { gain: 0.35 });
  const helps = keyPhrase(world, 'Practice *helps*', { x: 960, y: 880, size: 88 });
  fx.in(tl, helps, cue('r8:helps') - 0.15);
  const drm = label(world, 'DRUMMERS', { x: 1300, y: 700, size: 52, color: C.cyan, cls: 't-mono' });
  fx.in(tl, drm, cue('r8:drummers') - 0.1);
  const tB = cue('r8:But') - 0.25;
  for (const n of [drummer, steady, helps, drm]) fx.out(tl, n, tB);
  tl.to(rg, { autoAlpha: 0, duration: 0.22 }, tB);
  // the pull meter
  const study = label(world, 'ANOTHER STUDY', { x: 960, y: 180, size: 52, color: C.cyan, cls: 't-mono' });
  fx.in(tl, study, cue('r8:study#2') - 0.15);
  const pm = svgLayer(world);
  const track = svg('rect', { x: 620, y: 410, width: 800, height: 70, rx: 35, fill: 'rgba(244,241,234,.08)' });
  const zero = svg('line', { x1: 620, y1: 386, x2: 620, y2: 504, stroke: 'rgba(244,241,234,.5)', 'stroke-width': 5, 'stroke-dasharray': '10 8' });
  const pull = svg('rect', { x: 620, y: 410, width: 800, height: 70, rx: 35, fill: C.coral });
  pm.append(track, pull, zero);
  const dayDots = [0, 1, 2, 3, 4, 5].map((i) => { const c = svg('circle', { cx: 700 + i * 128, cy: 600, r: 18, fill: 'rgba(244,241,234,.18)' }); pm.appendChild(c); return c; });
  gsap.set(pm, { autoAlpha: 0 });
  tl.to(pm, { autoAlpha: 1, duration: 0.3 }, cue('r8:study#2') - 0.05);
  const pullL = label(world, 'PULL', { x: 520, y: 445, size: 52, color: C.coral, cls: 't-mono' });
  fx.in(tl, pullL, cue('r8:study#2') - 0.05);
  const daysL = label(world, 'DAYS OF PRACTICE', { x: 1020, y: 680, size: 52, color: C.cyan, cls: 't-mono' });
  fx.in(tl, daysL, cue('r8:days') - 0.15);
  const tD0 = cue('r8:days') - 0.1, tD1 = cue('r8:pull') + 0.2;
  dayDots.forEach((c, i) => tl.to(c, { attr: { fill: C.cyan }, duration: 0.15 }, tD0 + (i * (tD1 - tD0)) / 6));
  tl.to(pull, { attr: { width: 330 }, duration: tD1 - tD0, ease: 'power2.out' }, tD0);
  ctx.sfx('drop', cue('r8:shrank'), { gain: 0.35 });
  const notGone = keyPhrase(world, 'Smaller, *not* *gone*', { x: 960, y: 868, size: 88 });
  fx.in(tl, notGone, cue('r8:without') - 0.15);
  tl.to(pull, { attr: { width: 350 }, duration: 0.18, ease: 'power2.out', yoyo: true, repeat: 1 }, cue('r8:away') - 0.05);
  const R9 = cue('r9');
  for (const n of [study, pullL, daysL, notGone]) fx.out(tl, n, R9 - 0.3);
  tl.to(pm, { autoAlpha: 0, duration: 0.22 }, R9 - 0.3);

  // ------------------------------------------------------------ r9: where is the plan? a ghost hand (bridge to c6)
  const lobe9 = Lobe(world, { x: 620, y: 470, size: 320 }); lobe9.idle(ctx, { amp: 8 }); lobe9.look(0.2, -0.6);
  fx.in(tl, lobe9, R9 - 0.1); ctx.sfx('pop', R9 - 0.05, { gain: 0.4 });
  const where = keyPhrase(world, 'Where is the *plan*?', { x: 960, y: 868, size: 88 });
  fx.in(tl, where, cue('r9:where') - 0.15); fx.out(tl, where, cue('r9:clue') - 0.3);
  const gl = svgLayer(world);
  const gh = ghostHand(gl, 1320, 470, 0.95);
  gsap.set(gh, { autoAlpha: 0 });
  tl.to(gh, { autoAlpha: 1, duration: 0.7, ease: 'none' }, cue('r9:strange') - 0.1);
  ctx.onFrame((t) => { gl.style.transform = `translateY(${(8 * Math.sin(t * 1.3)).toFixed(2)}px)`; });
  ctx.sfx('shimmer', cue('r9:strange') - 0.1, { gain: 0.3 });
  lobe9.lookTo(tl, cue('r9:strange'), 0.95, 0);
  lobe9.squint(tl, cue('r9:lost'), 0.8, 0.35);
  const clue = keyPhrase(world, 'A strange *clue*', { x: 960, y: 868, size: 88 });
  fx.in(tl, clue, cue('r9:clue') - 0.1);
}
