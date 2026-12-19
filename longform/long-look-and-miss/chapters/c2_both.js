// Chapter 2 (Test 2 / 6): conjunction search, Treisman, guided search. THE KEY APPEARS HERE (beat q2).
// t1 three sample glyphs on cards, the stopwatch at 0.0. q1 still panel, field + CONJ8 (no transform) from q1 - 0.15.
// t2 ring, then CONJ8 out, a sample yellow T, and CONJ64 exactly at q2 (stopwatch from q2 through the end of q2).
// The key: drawKey(g) from q2 + KEY.start for KEY.dur s in whole 60 fps frames, no fade, drawn with the letters.
// t3 ring the target, dim the rest, stopwatch frozen. t4 the display shrinks left, a time-vs-items chart, a gaze dot,
// numbered dots. t5 two pawns with names, the chart redraws, a mini grid, a spotlight one at a time. t6 two sheets
// (colors, shapes) merge, attention binds a yellow T. t7 a mini CONJ64: blue letters skipped, the spotlight checks
// only yellow ones. t8 pops vs hard rows, then the circle teaser.
import { C, el, svg, clamp } from '/engine/js/core.js';
import { background, label, keyPhrase, tag, card, Lobe, fx, svgLayer, canvas2d, figure } from '/engine/js/kit.js';
import { FIELD, CONJ8, CONJ64, KEY, drawField, drawItem, drawKey, drawClock, positions, prng } from './lib/search.js';
import { FC, withView, toScreen, lerpView, stillPanel, sstep, outBack, fadeTo, drawRing, checkMark, crossMark, hopAt } from './lib/c12_parts.js';

const ID = { scale: 1, dx: 0, dy: 0 };
const MINI = { scale: 0.55, dx: -440, dy: 10 };     // t4: display on the left
const T7V = { scale: 0.62, dx: -180, dy: 0 };       // t7: mini CONJ64

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx, { fixed: 0 });
  const world = ctx.layer('world', 10), lobeL = ctx.layer('lobe', 15), calm = ctx.layer('calm', 25), stim = ctx.layer('stim', 30), ui = ctx.layer('ui', 40);
  for (const l of [world, lobeL, calm, stim, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);

  // ------------------------------------------------------------ t1: what to find
  const tg1 = tag(ui, 'Test 2 / 6'); fx.fadeIn(tl, tg1, 0.25, 0.4); fx.fadeOut(tl, tg1, cue('q1') - 0.6, 0.3);
  const marks = svgLayer(world);
  const SAMPLES = [
    ['t1:yellow', 't1:T', 560, { kind: 'T', color: C.sun }, true],
    ['t1:yellow#2', 't1:L', 960, { kind: 'L', color: C.sun }, false],
    ['t1:blue', 't1:T#2', 1360, { kind: 'T', color: C.cyan }, false],
  ];
  const t1Nodes = [];
  SAMPLES.forEach(([at, mAt, x, it, ok], i) => {
    const c = card(world, { x, y: 470, w: 300, h: 300, fill: '#141B38', rim: 'rgba(120,140,255,.3)', radius: 30 });
    const cv = canvas2d(c, { w: 300, h: 300 }); drawItem(cv.g, { ...it, x: 150, y: 150, rot: 0, size: 150 });
    fx.in(tl, c, cue(at) - 0.15); ctx.sfx('pop', cue(at) - 0.12, { gain: 0.45, pitch: i * 2 });
    const m = ok ? checkMark(marks, x, 720, 1.3) : crossMark(marks, x, 720, 1.1);
    gsap.set(m, { autoAlpha: 0 }); tl.fromTo(m, { autoAlpha: 0, scale: 0.4 }, { autoAlpha: 1, scale: 1, duration: 0.3, ease: 'back.out(2)', immediateRender: false }, cue(mAt) + 0.05);
    ctx.sfx(ok ? 'ding' : 'tick', cue(mAt) + 0.05, { gain: 0.35 });
    t1Nodes.push(c, m);
  });
  t1Nodes.forEach((n) => fx.out(tl, n, cue('q1') - 0.55));

  // ------------------------------------------------------------ q1 / q2 / t3: the searches (still panel)
  const Q1S = cue('q1') - 0.15, Q1E = ctx.beat('q1').e, R1 = cue('t2') - 0.1, CL = cue('t2:Now') - 0.1;
  const Q2S = cue('q2'), Q2E = ctx.beat('q2').e, R2 = cue('t3') - 0.1, SH0 = cue('t4') - 0.35, UNDIM = cue('t4:If') - 0.1;
  const CLOCK_IN = cue('t1:Watch') - 0.1, CLOCK_OUT = cue('t4') - 0.5;
  const SAMPLE_IN = cue('t2:Find') - 0.1, SAMPLE_OUT = Q2S - 0.3;
  const panel = stillPanel(calm);
  tl.to(panel, { autoAlpha: 1, duration: 0.35, ease: 'none' }, cue('q1') - 0.55);
  tl.to(panel, { autoAlpha: 0, duration: 0.45, ease: 'none' }, cue('t4') - 0.5);
  // the key, in whole 60 fps frames of the whole video
  const FR = (t) => Math.floor((t + ctx.T0) * 60 + 1e-4);
  const KF0 = Math.floor((Q2S + KEY.start + ctx.T0) * 60 + 1e-4), KF1 = KF0 + Math.round(KEY.dur * 60);
  const keyOn = (t) => { const f = FR(t); return f >= KF0 && f < KF1; };
  const tg8 = CONJ8.find((d) => d.target), tg64 = CONJ64.find((d) => d.target);
  // t4: gaze dot and numbered dots (field coords)
  const GAZE_T = cue('t4:landed') - 0.35, COUNT_T = cue('t4:counting') - 0.1, T4_OUT = cue('t5') - 0.3;
  const NUM = [[1250, 560], [1050, 470], [850, 560], [650, 450], [450, 560]].map(([ax, ay]) => CONJ64.filter((d) => !d.target).reduce((b, d) => (Math.hypot(d.x - ax, d.y - ay) < Math.hypot(b.x - ax, b.y - ay) ? d : b)));
  const sv = canvas2d(stim);
  ctx.onFrame((t) => {
    const g = sv.g; g.clearRect(0, 0, 1920, 1080);
    if (t > T4_OUT + 0.4) return;
    // view: identity, shrinking to MINI at t4; whole display fades out before t5
    const v = lerpView(ID, MINI, sstep((t - SH0) / 0.8));
    const aAll = 1 - clamp((t - T4_OUT) / 0.3);
    g.save(); g.globalAlpha = aAll;
    if (t >= Q1S) {
      const fa = t < Q2S ? 1 : 1;
      withView(g, v, () => {
        drawField(g, { alpha: fa });
        if (t < Q2S) {
          // CONJ8: appears at Q1S, ring + dim at R1, out at CL
          const a = clamp((t - Q1S) / 0.12) * (1 - clamp((t - CL) / 0.25)), dim = fadeTo(t, R1);
          if (a > 0) for (const it of CONJ8) drawItem(g, it, { alpha: a * (it.target ? 1 : dim) });
          // sample yellow T in the empty field
          if (t > SAMPLE_IN && t < SAMPLE_OUT + 0.25) {
            const u = outBack((t - SAMPLE_IN) / 0.35), o = 1 - clamp((t - SAMPLE_OUT) / 0.25);
            drawItem(g, { kind: 'T', x: FC.x, y: FC.y, rot: 0, color: C.sun, size: 150 * Math.max(0.01, u) }, { alpha: o * clamp((t - SAMPLE_IN) / 0.15) });
          }
        } else {
          // CONJ64: appears exactly at Q2S; nothing changes during q2 except the key and the clock
          const dim = t < UNDIM ? fadeTo(t, R2) : 0.35 + 0.65 * sstep((t - UNDIM) / 0.3);
          for (const it of CONJ64) drawItem(g, it, { alpha: it.target ? 1 : dim });
          if (keyOn(t)) drawKey(g);
        }
      });
    }
    // reveal rings (screen px)
    const p8 = toScreen(ID, tg8.x, tg8.y); drawRing(g, p8.x, p8.y, t, R1, { r: 60, t1: CL });
    const p64 = toScreen(v, tg64.x, tg64.y); drawRing(g, p64.x, p64.y, t, R2, { r: 60 * v.scale, w: 9, t1: UNDIM });
    // stopwatch
    if (t >= CLOCK_IN && t < CLOCK_OUT + 0.3) {
      let secs = 0;
      if (t >= Q2S) secs = Math.min(t, Q2E) - Q2S;
      else if (t >= Q1S && t < CL + 0.25) secs = Math.min(t, Q1E) - Q1S;
      drawClock(g, secs, { alpha: clamp((t - CLOCK_IN) / 0.2) * (1 - clamp((t - CLOCK_OUT) / 0.3)) });
    }
    // t4: a gaze dot lands near the target, then numbered dots over the letters checked first
    if (t > GAZE_T && t < COUNT_T) {
      const u = sstep((t - GAZE_T) / 0.5), a = Math.min(1, (t - GAZE_T) / 0.15) * (1 - clamp((t - COUNT_T + 0.3) / 0.3));
      const s0 = toScreen(v, FC.x, FC.y), s1 = toScreen(v, tg64.x - 70, tg64.y - 40);
      const x = s0.x + (s1.x - s0.x) * u, y = s0.y + (s1.y - s0.y) * u;
      g.globalAlpha = aAll * a; g.fillStyle = C.cyan; g.beginPath(); g.arc(x, y, 14, 0, Math.PI * 2); g.fill();
      g.strokeStyle = C.cyan; g.lineWidth = 5; g.beginPath(); g.arc(x, y, 30, 0, Math.PI * 2); g.stroke(); g.globalAlpha = aAll;
    }
    NUM.forEach((d, i) => {
      const t0 = COUNT_T + i * 0.38; if (t < t0) return;
      const p = toScreen(v, d.x, d.y), u = outBack((t - t0) / 0.3, 2);
      g.save(); g.translate(p.x, p.y); g.scale(u, u);
      g.fillStyle = C.cyan; g.beginPath(); g.arc(0, 0, 32, 0, Math.PI * 2); g.fill();
      g.fillStyle = C.ink; g.font = '800 48px "InterV", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(i + 1), 0, 3);
      g.restore();
    });
    g.restore();
  });
  ctx.sfx('swish', Q1S, { gain: 0.3 }); ctx.sfx('ding', R1 + 0.05, { gain: 0.4 }); ctx.sfx('wipe', CL, { gain: 0.3 });
  ctx.sfx('pop', SAMPLE_IN, { gain: 0.4, pitch: 3 }); ctx.sfx('swish', Q2S, { gain: 0.3 }); ctx.sfx('ding', R2 + 0.05, { gain: 0.45, pitch: 3 });
  const tg2 = tag(ui, 'Test 2 / 6'); fx.fadeIn(tl, tg2, R2 + 0.3, 0.4); fx.fadeOut(tl, tg2, cue('t5') - 0.3, 0.3);

  // ------------------------------------------------------------ t4-t5: the chart (time vs number of items)
  const CH = { x0: 1110, x1: 1750, y0: 230, y1: 700 };
  const F1 = cue('t4:dot') - 0.3, RI1 = cue('t4:more') - 0.1, CLR = cue('t5:measured') - 0.2, F2 = cue('t5:one') - 0.2, RI2 = cue('t5:mix') - 0.1, CH_OUT = cue('t6') - 0.3;
  const AX_IN = cue('t4') - 0.1;
  const cv = canvas2d(world);
  const R = prng('c2axis'), FEW = positions('c2few', 2, { x: 1130, y: 724, w: 70, h: 40 }), MANY = positions('c2many', 10, { x: 1590, y: 716, w: 150, h: 56 });
  void R;
  ctx.onFrame((t) => {
    const g = cv.g; g.clearRect(0, 0, 1920, 1080);
    if (t < AX_IN || t > CH_OUT + 0.3) return;
    g.save(); g.globalAlpha = clamp((t - AX_IN) / 0.3) * (1 - clamp((t - CH_OUT) / 0.3));
    g.strokeStyle = 'rgba(244,241,234,.55)'; g.lineWidth = 6; g.lineCap = 'round';
    g.beginPath(); g.moveTo(CH.x0, CH.y0); g.lineTo(CH.x0, CH.y1); g.lineTo(CH.x1, CH.y1); g.stroke();
    // few / many item icons under the x axis
    g.fillStyle = 'rgba(61,220,255,.75)';
    for (const p of FEW) { g.beginPath(); g.arc(p.x, p.y + 10, 9, 0, Math.PI * 2); g.fill(); }
    for (const p of MANY) { g.beginPath(); g.arc(p.x, p.y + 10, 8, 0, Math.PI * 2); g.fill(); }
    const lineP = (t0, d) => sstep((t - t0) / d);
    const clr = t < CLR ? 1 : 1 - clamp((t - CLR) / 0.3);
    const pf = t < CLR + 0.3 ? lineP(F1, 0.6) * clr : lineP(F2, 0.6), pr = t < CLR + 0.3 ? lineP(RI1, 1.6) * clr : lineP(RI2, 1.5);
    const aF = t < CLR + 0.3 ? clr : 1;
    const seg = (xa, ya, xb, yb, p, col, a) => { if (p <= 0) return; g.globalAlpha *= 1; g.save(); g.globalAlpha *= a; g.strokeStyle = col; g.lineWidth = 12; g.beginPath(); g.moveTo(xa, ya); g.lineTo(xa + (xb - xa) * p, ya + (yb - ya) * p); g.stroke(); g.restore(); };
    seg(CH.x0 + 20, 612, CH.x1 - 20, 598, t < CLR + 0.3 ? lineP(F1, 0.6) : pf, C.sun, aF);
    seg(CH.x0 + 20, 618, CH.x1 - 20, 270, t < CLR + 0.3 ? lineP(RI1, 1.6) : pr, C.coral, aF);
    g.restore();
  });
  const lTime = label(world, 'TIME', { x: CH.x0 + 70, y: CH.y0 - 30, size: 48, color: C.mute, cls: 't-mono' });
  fx.fadeIn(tl, lTime, AX_IN, 0.3); fx.fadeOut(tl, lTime, CH_OUT, 0.3);
  const lOne = label(world, 'ONE FEATURE', { x: 1560, y: 548, size: 48, color: C.sun });
  const lTwo = label(world, 'TWO FEATURES', { x: 1370, y: 330, size: 48, color: C.coral });
  fx.in(tl, lOne, F1 + 0.3); fx.fadeOut(tl, lOne, CLR, 0.3); { const l2 = lOne.cloneNode(true); world.appendChild(l2); gsap.set(l2, { x: 1560, y: 548, xPercent: -50, yPercent: -50 }); fx.in(tl, l2, cue('t5:feature') - 0.1); fx.fadeOut(tl, l2, CH_OUT, 0.3); }
  fx.in(tl, lTwo, cue('t4:longer#2') - 0.1); fx.fadeOut(tl, lTwo, CLR, 0.3); { const l2 = lTwo.cloneNode(true); world.appendChild(l2); gsap.set(l2, { x: 1370, y: 330, xPercent: -50, yPercent: -50 }); fx.in(tl, l2, cue('t5:two') - 0.1); fx.fadeOut(tl, l2, CH_OUT, 0.3); }
  ctx.sfx('swish', F1, { gain: 0.3 }); ctx.sfx('rise', RI1, { gain: 0.3 }); ctx.sfx('swish', F2, { gain: 0.3 }); ctx.sfx('rise', RI2, { gain: 0.3 });
  ctx.sfx('tick', GAZE_T + 0.4, { gain: 0.3 }); NUM.forEach((_, i) => ctx.sfx('tick', COUNT_T + i * 0.38, { gain: 0.3, pitch: i }));

  // t5: the two psychologists (pawns, names on their words)
  const pw1 = figure(world, { x: 290, y: 500, size: 210, color: C.cyan }), pw2 = figure(world, { x: 760, y: 500, size: 210, color: C.cyan });
  const nm1 = label(world, 'ANNE TREISMAN', { x: 290, y: 680, size: 48, color: C.cyan, cls: 't-mono' }), nm2 = label(world, 'GARRY GELADE', { x: 760, y: 680, size: 48, color: C.cyan, cls: 't-mono' });
  fx.in(tl, pw1, cue('t5:psychologists') - 0.1); fx.in(tl, pw2, cue('t5:psychologists') + 0.1);
  fx.in(tl, nm1, cue('t5:Anne') - 0.1); fx.in(tl, nm2, cue('t5:Garry') - 0.1);
  for (const n of [pw1, pw2, nm1, nm2]) fx.out(tl, n, cue('t5:When') - 0.35);
  // t5: a mini grid: one feature (cyan Ts + one yellow T), then two features (yellow Ls, cyan Ts, one yellow T); a spotlight one at a time
  const G_IN = cue('t5:When') - 0.1, G_SW = cue('t5:mix') - 0.2, HOP_T = cue('t5:as') - 0.1;
  const GP = positions('c2grid', 12, { x: 190, y: 340, w: 660, h: 360 }), GT = 7;
  const GR = prng('c2grid:r'), ROT = GP.map(() => [0, 90, 180, 270][Math.floor(GR() * 4)]);
  const gridA = GP.map((p, i) => ({ kind: 'T', ...p, rot: ROT[i], color: i === GT ? C.sun : C.cyan, size: 62 }));
  const gridB = GP.map((p, i) => ({ kind: i === GT || i % 2 === 0 ? 'T' : 'L', ...p, rot: ROT[i], color: i === GT || i % 2 ? C.sun : C.cyan, size: 62 }));
  const HOPS = [0, 3, 5, 1, 8, 10, 2, 6].map((i) => GP[i]);
  const gv = canvas2d(world);
  ctx.onFrame((t) => {
    const g = gv.g; g.clearRect(0, 0, 1920, 1080);
    if (t < G_IN || t > CH_OUT + 0.3) return;
    g.save(); g.globalAlpha = clamp((t - G_IN) / 0.3) * (1 - clamp((t - CH_OUT) / 0.3));
    g.fillStyle = '#141B38'; g.beginPath(); g.roundRect(150, 300, 740, 440, 24); g.fill();
    const x = sstep((t - G_SW) / 0.3);
    if (x < 1) { const a0 = g.globalAlpha; g.globalAlpha = a0 * (1 - x); for (const it of gridA) drawItem(g, it); g.globalAlpha = a0; }
    if (x > 0) { const a0 = g.globalAlpha; g.globalAlpha = a0 * x; for (const it of gridB) drawItem(g, it); g.globalAlpha = a0; }
    if (t > HOP_T) {
      const p = hopAt(HOPS, t, HOP_T, 0.36, 0.14);
      g.fillStyle = 'rgba(255,210,63,.16)'; g.beginPath(); g.arc(p.x, p.y, 54, 0, Math.PI * 2); g.fill();
      g.strokeStyle = C.sun; g.lineWidth = 7; g.beginPath(); g.arc(p.x, p.y, 54, 0, Math.PI * 2); g.stroke();
    }
    g.restore();
  });
  ctx.sfx('pop', G_IN, { gain: 0.35 }); ctx.sfx('swish', G_SW, { gain: 0.3 }); HOPS.forEach((_, i) => i && ctx.sfx('tick', HOP_T + i * 0.36, { gain: 0.22, pitch: i }));

  // ------------------------------------------------------------ t6: two maps, attention binds
  const S6_IN = cue('t6') - 0.1, C_IN = cue('t6:colors') - 0.15, S_IN = cue('t6:shapes') - 0.15, ALL = cue('t6:all') - 0.1;
  const MERGE = cue('t6:belong') - 0.4, SPOT = cue('t6:attention') - 0.1, BIND = cue('t6:right') - 0.05, S6_OUT = cue('t7') - 0.3;
  const SW = 900, SHh = 420, SX = 900, SY = 0.5;
  const SR = prng('c2sheet'), CELLS = [];
  for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) CELLS.push({ u: 95 + c * 142, v: 80 + r * 130 });
  const TI = 8;
  CELLS.forEach((cl, i) => { const yel = i === TI || SR() < 0.5; cl.col = yel ? C.sun : C.cyan; cl.kind = i === TI ? 'T' : yel ? 'L' : SR() < 0.6 ? 'T' : 'L'; cl.rot = [0, 90, 180, 270][Math.floor(SR() * 4)]; if (i === TI) cl.rot = 0; });
  const sheetXY = (cy, u, v) => ({ x: SX + (u - SW / 2) + (v - SHh / 2) * 0.5, y: cy + (v - SHh / 2) * SY });
  const s6 = canvas2d(world);
  ctx.onFrame((t) => {
    const g = s6.g; g.clearRect(0, 0, 1920, 1080);
    if (t < C_IN - 0.05 || t > S6_OUT + 0.3) return;
    const m = sstep((t - MERGE) / 0.9), cyC = 300 + (480 - 300) * m, cyS = 650 + (480 - 650) * m;
    const shim = t > ALL ? Math.sin(Math.PI * clamp((t - ALL) / 1.0)) : 0;
    const out = 1 - clamp((t - S6_OUT) / 0.3);
    const sheet = (cy, a, draw) => {
      if (a <= 0) return;
      g.save(); g.globalAlpha = a * out; g.translate(SX, cy); g.transform(1, 0, 0.5, SY, 0, 0); g.translate(-SW / 2, -SHh / 2);
      g.fillStyle = 'rgba(163,239,255,.10)'; g.beginPath(); g.roundRect(0, 0, SW, SHh, 26); g.fill();
      draw(); g.restore();
    };
    const aC = outBack((t - C_IN) / 0.35) > 0 ? clamp((t - C_IN) / 0.25) : 0, aS = clamp((t - S_IN) / 0.25);
    sheet(cyC, aC, () => { for (const c of CELLS) { g.globalAlpha = (0.75 + 0.25 * shim) * aC * out; g.fillStyle = c.col; g.beginPath(); g.arc(c.u, c.v, 40 + 8 * shim, 0, Math.PI * 2); g.fill(); } });
    sheet(cyS, aS, () => {
      for (const c of CELLS) { g.save(); g.translate(c.u, c.v); g.rotate((c.rot * Math.PI) / 180); g.lineJoin = 'round'; g.lineCap = 'round';
        const s = 80 + 10 * shim, h = s / 2; g.beginPath();
        if (c.kind === 'T') { g.moveTo(-h, -h); g.lineTo(h, -h); g.moveTo(0, -h); g.lineTo(0, h); } else { g.moveTo(-h, -h); g.lineTo(-h, h); g.lineTo(h, h); }
        g.lineWidth = 17; g.strokeStyle = '#070B1C'; g.stroke(); g.lineWidth = 8; g.strokeStyle = C.paper; g.stroke(); g.restore(); }
    });
    // attention: a sun spotlight where the two sheets line up, and the bound yellow T
    if (t > SPOT) {
      const p = sheetXY(480, CELLS[TI].u, CELLS[TI].v), u = clamp((t - SPOT) / 0.3);
      g.save(); g.globalAlpha = u * out; g.fillStyle = 'rgba(255,210,63,.18)'; g.beginPath(); g.ellipse(p.x, p.y, 92, 80, 0, 0, Math.PI * 2); g.fill();
      g.strokeStyle = C.sun; g.lineWidth = 8; g.beginPath(); g.ellipse(p.x, p.y, 92 + 30 * (1 - u), 80 + 30 * (1 - u), 0, 0, Math.PI * 2); g.stroke(); g.restore();
    }
    if (t > BIND) { const p = sheetXY(480, CELLS[TI].u, CELLS[TI].v), u = outBack((t - BIND) / 0.35, 2.2); g.save(); g.globalAlpha = out; drawItem(g, { kind: 'T', x: p.x, y: p.y, rot: 0, color: C.sun, size: 100 * Math.max(0.01, u) }); g.restore(); }
  });
  const lCols = label(world, 'COLORS', { x: 250, y: 300, size: 52, color: C.cyan, cls: 't-mono' }), lShps = label(world, 'SHAPES', { x: 250, y: 650, size: 52, color: C.cyan, cls: 't-mono' });
  fx.in(tl, lCols, C_IN); fx.in(tl, lShps, S_IN); fx.out(tl, lCols, MERGE); fx.out(tl, lShps, MERGE);
  const kBind = keyPhrase(world, '*Attention* binds', { x: 900, y: 860, size: 104 }); fx.in(tl, kBind, SPOT); fx.out(tl, kBind, S6_OUT);
  ctx.sfx('swish', C_IN, { gain: 0.35 }); ctx.sfx('swish', S_IN, { gain: 0.35, pitch: 3 }); ctx.sfx('shimmer', ALL, { gain: 0.3 });
  ctx.sfx('whoosh', MERGE, { gain: 0.35 }); ctx.sfx('ding', BIND, { gain: 0.5, pitch: 4 });
  const lobe = Lobe(lobeL, { x: 1680, y: 560, size: 220 }); lobe.idle(ctx, { phase: 0.5 }); lobe.look(-0.9, 0);
  fx.in(tl, lobe, S6_IN, { dur: 0.4 }); lobe.lookTo(tl, C_IN, -1, -0.5); lobe.lookTo(tl, S_IN, -1, 0.4); lobe.blink(tl, cue('t6:But') - 0.1);
  lobe.lookTo(tl, MERGE, -1, 0); lobe.surprise(tl, BIND, 0.6);

  // ------------------------------------------------------------ t7: guided search on a mini CONJ64
  const T7_IN = cue('t7') - 0.2, ONE = cue('t7:research') - 0.1, YEL = cue('t7:yellow') - 0.1, SKIP = cue('t7:skipped') - 0.1, CHK = cue('t7:checked') - 0.1, T7_OUT = cue('t8') - 0.3;
  const yel = CONJ64.filter((d) => d.color === C.sun && !d.target).sort((a, b) => a.x - b.x);
  const GH = [...yel.filter((_, i) => i % 3 === 0).slice(0, 7), tg64].map((d) => toScreen(T7V, d.x, d.y));
  const ANY = [3, 17, 30, 44, 51].map((i) => CONJ64[i]).map((d) => toScreen(T7V, d.x, d.y));
  const s7 = canvas2d(world);
  ctx.onFrame((t) => {
    const g = s7.g; g.clearRect(0, 0, 1920, 1080);
    if (t < T7_IN || t > T7_OUT + 0.3) return;
    g.save(); g.globalAlpha = clamp((t - T7_IN) / 0.3) * (1 - clamp((t - T7_OUT) / 0.3));
    const a0 = g.globalAlpha, skip = fadeTo(t, SKIP, 0.15, 0.5), bump = t > YEL ? Math.sin(Math.PI * clamp((t - YEL) / 0.5)) : 0;
    withView(g, T7V, () => {
      drawField(g);
      for (const it of CONJ64) drawItem(g, it, { alpha: it.color === C.cyan ? skip : 1, scale: it.color === C.sun ? 1 + 0.18 * bump : 1 });
    });
    g.globalAlpha = a0;
    // "one by one": a paper spotlight over any letter, fading before "isn't"
    if (t > ONE && t < ONE + ANY.length * 0.36 + 0.4) {
      const p = hopAt(ANY, t, ONE, 0.36, 0.14); g.globalAlpha = a0 * (1 - clamp((t - ONE - ANY.length * 0.36) / 0.3));
      g.strokeStyle = C.paper; g.lineWidth = 6; g.beginPath(); g.arc(p.x, p.y, 36, 0, Math.PI * 2); g.stroke(); g.globalAlpha = a0;
    }
    // guided: the sun spotlight checks only yellow letters, ending on the yellow T
    if (t > CHK) {
      const p = hopAt(GH, t, CHK, 0.42, 0.16);
      g.fillStyle = 'rgba(255,210,63,.16)'; g.beginPath(); g.arc(p.x, p.y, 38, 0, Math.PI * 2); g.fill();
      g.strokeStyle = C.sun; g.lineWidth = 7; g.beginPath(); g.arc(p.x, p.y, 38, 0, Math.PI * 2); g.stroke();
    }
    g.restore();
  });
  lobe.lookTo(tl, T7_IN, -1, 0); lobe.lookTo(tl, cue('t7:brain'), -0.4, -0.3); lobe.squint(tl, cue('t7:knows'), 0.5, 0.3);
  lobe.lookTo(tl, CHK, -1, 0.2); lobe.blink(tl, cue('t7:researcher'));
  const wolfe = label(world, 'JEREMY WOLFE', { x: 1640, y: 790, size: 48, color: C.cyan, cls: 't-mono' }); fx.in(tl, wolfe, cue('t7:Jeremy') - 0.1); fx.out(tl, wolfe, T7_OUT);
  const kGuide = keyPhrase(world, '*Guided* search', { x: 780, y: 870, size: 100 }); fx.in(tl, kGuide, cue('t7:guided') - 0.1); fx.out(tl, kGuide, T7_OUT);
  fx.out(tl, lobe, T7_OUT);
  ctx.sfx('swish', T7_IN, { gain: 0.3 }); ctx.sfx('drop', SKIP, { gain: 0.35 }); GH.forEach((_, i) => i && ctx.sfx('tick', CHK + i * 0.42, { gain: 0.22, pitch: i }));

  // ------------------------------------------------------------ t8: what you share with the crowd; the teaser
  const ROW1 = cue('t8:So') - 0.1, ROW2 = cue('t8:shares') - 0.1, GUIDE = cue('t8:guide') - 0.1, ROWS_OUT = cue('t8:sometimes') - 0.25;
  const TZ = cue('t8:same') - 0.15, QM = cue('t8:shapes') - 0.05, W1 = cue('t8:which') - 0.1, W2 = cue('t8:look') - 0.1;
  const rowItems = (y, kind) => Array.from({ length: 9 }, (_, i) => {
    const x = 300 + i * 140, rot = [0, 90, 180, 270][(i * 7 + (kind === 'dot' ? 1 : 3)) % 4];
    if ((kind === 'dot' && i === 6) || (kind === 'L' && i === 3)) return { kind: 'T', x, y, rot: kind === 'dot' ? 0 : 90, color: C.sun, size: 90, target: true };
    return kind === 'dot' ? { kind: 'dot', x, y, color: C.cyan, size: 30 } : { kind: 'L', x, y, rot, color: C.sun, size: 90 };
  });
  const r1 = rowItems(360, 'dot'), r2 = rowItems(640, 'L');
  const s8 = canvas2d(world);
  ctx.onFrame((t) => {
    const g = s8.g; g.clearRect(0, 0, 1920, 1080);
    if (t < ROW1 || t > ctx.dur) return;
    const outR = 1 - clamp((t - ROWS_OUT) / 0.25);
    const row = (items, t0, y) => {
      if (t < t0 || outR <= 0) return; const a = clamp((t - t0) / 0.25) * outR;
      g.save(); g.globalAlpha = a; g.fillStyle = '#141B38'; g.beginPath(); g.roundRect(200, y - 110, 1300, 220, 26); g.fill();
      for (const it of items) drawItem(g, it); g.restore();
    };
    row(r1, ROW1, 360); row(r2, ROW2, 640);
    if (outR > 0) { const t1 = r1.find((d) => d.target); g.save(); g.globalAlpha = outR; drawRing(g, t1.x, t1.y, t, GUIDE, { r: 66 }); g.restore(); }
    if (t > TZ) {
      const u = outBack((t - TZ) / 0.4), a = clamp((t - TZ) / 0.2);
      g.save(); g.globalAlpha = a;
      drawItem(g, { kind: 'circ', x: 640, y: 560, line: true, color: C.paper, size: 220 }, { scale: Math.max(0.01, u) });
      drawItem(g, { kind: 'circ', x: 1280, y: 560, line: false, color: C.paper, size: 220 }, { scale: Math.max(0.01, outBack((t - TZ - 0.12) / 0.4)) });
      g.restore();
      drawRing(g, 640, 560, t, W1, { r: 170, w: 10, t1: W2 });
      drawRing(g, 1280, 560, t, W2, { r: 170, w: 10 });
    }
  });
  const lPops = label(world, 'POPS', { x: 1660, y: 360, size: 72, color: C.sun, cls: 't-display' }), lHard = label(world, 'HARD', { x: 1660, y: 640, size: 72, color: C.coral, cls: 't-display' });
  fx.in(tl, lPops, cue('t8:more') - 0.05); fx.in(tl, lHard, cue('t8:less') - 0.1); fx.out(tl, lPops, ROWS_OUT); fx.out(tl, lHard, ROWS_OUT);
  const q = label(world, '?', { x: 960, y: 540, size: 170, color: C.sun, cls: 't-display' }); fx.in(tl, q, QM);
  ctx.sfx('pop', ROW1, { gain: 0.35 }); ctx.sfx('pop', ROW2, { gain: 0.35, pitch: 3 }); ctx.sfx('ding', GUIDE, { gain: 0.35 });
  ctx.sfx('swish', ROWS_OUT, { gain: 0.3 }); ctx.sfx('pop', TZ, { gain: 0.4 }); ctx.sfx('pop', QM, { gain: 0.4, pitch: 5 });
  ctx.sfx('tick', W1, { gain: 0.3 }); ctx.sfx('tick', W2, { gain: 0.3, pitch: 3 });
}
