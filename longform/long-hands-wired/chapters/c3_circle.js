// Chapter 3 (Test 2 / 5): line and circle.
// c1 top-down sketch: a sheet of paper, the pen in the right hand, the left hand's fingertip on the table.
// c2 -> draw1 -> c3 -> draw2: a still panel with two pacing guides (a dot tracing a vertical line, a dot tracing a
// circle, one cycle every 1.1 s, in sync: both dots always at the same height) and a thin progress bar; nothing else.
// c4 the dots ease to a stop, "Look at your line". c5 an illustration on a sheet, "WHAT MOST PEOPLE DRAW": the line
// bulged into a narrow coral oval, the circle squashed flat, the ideal shapes dashed behind. c6 study cards, then
// ALONE vs TOGETHER, the shapes pulling toward each other. c7 each hand alone draws its own shape cleanly; together
// they leak into each other; one coral plan feeds both hands. c8 "Straight?" + "Remember it" (bookmark). c9 "What
// leaks?" MUSCLES? / SOMETHING ELSE?
import { C, el, svg, clamp } from '/engine/js/core.js';
import { background, label, keyPhrase, headline, card, Lobe, fx, svgLayer, arrow, figure, canvas2d, tag, stageColors, stageProgress } from '/engine/js/kit.js';
import { scene, topHand, check, sstep, prog, TAU, mix } from './lib/c23_hands.js';

const CYC = 1.1;                     // seconds per line stroke (up and down) = per circle lap
const LX = 660, CX = 1260, GY = 470, R = 170;

// sketchy loops: n loops of an ellipse whose radii and tilt drift a little (a hand-drawn shape)
function loopPts(cx, cy, rx, ry, loops, { jx = 6, jy = 6, tilt = 0, seed = 0 } = {}) {
  const pts = []; const N = Math.round(loops * 90);
  for (let i = 0; i <= N; i++) {
    const s = (i / N) * loops, th = TAU * s;
    const ax = rx + jx * Math.sin(1.3 * s + seed), ay = ry + jy * Math.sin(0.9 * s + 1 + seed), tl = (tilt + 2.5 * Math.sin(0.7 * s + seed)) * Math.PI / 180;
    const x0 = ax * Math.sin(th), y0 = -ay * Math.cos(th);
    pts.push([cx + x0 * Math.cos(tl) - y0 * Math.sin(tl) + 3 * Math.sin(2.1 * s + seed), cy + x0 * Math.sin(tl) + y0 * Math.cos(tl)]);
  }
  return pts;
}
function strokePts(g, pts, frac, color, w = 8, alpha = 1) {
  const n = Math.floor((pts.length - 1) * clamp(frac)); if (n < 1) return;
  g.save(); g.globalAlpha = alpha; g.strokeStyle = color; g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round';
  g.beginPath(); g.moveTo(...pts[0]); for (let i = 1; i <= n; i++) g.lineTo(...pts[i]); g.stroke(); g.restore();
}
const disc = (g, x, y, r, fill, shade, a = 1) => {
  g.save(); g.globalAlpha = a;
  g.fillStyle = 'rgba(3,5,16,.35)'; g.beginPath(); g.ellipse(x + r * 0.12, y + r * 0.24, r, r, 0, 0, TAU); g.fill();
  g.fillStyle = fill; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill();
  if (shade) { g.fillStyle = shade; g.beginPath(); g.arc(x, y, r, -0.2, 1.75); g.arc(x - r * 0.18, y - r * 0.18, r, 1.75, -0.2, true); g.fill(); }
  g.restore();
};

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx);
  const calm = ctx.layer('calm', 5), stim = ctx.layer('stim', 8), world = ctx.layer('world', 10), lobeL = ctx.layer('lobe', 15), ui = ctx.layer('ui', 20);
  for (const l of [stim, world, lobeL, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);
  const sceneIn = (n, at, d = 0.35) => { gsap.set(n, { autoAlpha: 0 }); tl.to(n, { autoAlpha: 1, duration: d, ease: 'none' }, at); };
  const sceneOut = (n, at, d = 0.3) => tl.to(n, { autoAlpha: 0, duration: d, ease: 'none' }, at);

  const T2 = cue('c2'), GO = cue('c2:Go'), D2E = ctx.beat('draw2').e, STOP = cue('c4:Stop') - 0.05, T5 = cue('c5');
  const PANEL_IN = T2 - 0.6, PANEL_OUT = T5 - 0.6;

  // ------------------------------------------------------------ tag
  const t1 = tag(ui, 'Test 2 / 5'); fx.fadeIn(tl, t1, 0.1, 0.4); fx.fadeOut(tl, t1, PANEL_IN, 0.3);
  const t2 = tag(ui, 'Test 2 / 5'); fx.fadeIn(tl, t2, T5 + 0.1, 0.4);

  // ================================================================ c1: the set-up, seen from above
  const S1 = scene(world);
  sceneIn(S1, 0.05, 0.2); sceneOut(S1, PANEL_IN + 0.05, 0.35);
  const sheet = card(S1, { x: 1110, y: 470, w: 520, h: 660, fill: C.paper, radius: 14, rotate: -4, rim: 'rgba(255,255,255,.7)' });
  fx.in(tl, sheet, 0.1);
  const v1 = svgLayer(S1);
  const hint = svg('g', { fill: 'none', stroke: '#D9A514', 'stroke-width': 7, 'stroke-linecap': 'round', 'stroke-dasharray': '14 14' }, [svg('path', { d: 'M1090 300 L1090 640' })]);
  const hint2 = svg('circle', { cx: 600, cy: 430, r: 80, fill: 'none', stroke: C.sun, 'stroke-width': 7, 'stroke-dasharray': '14 14', opacity: 0.8 });
  v1.append(hint, hint2);
  const penH = topHand(v1, { x: 1090 + 101, y: 470 + 191, s: 0.9, kind: 'pen' });
  const ptH = topHand(v1, { x: 600 - 48, y: 430 + 261, s: 0.9, kind: 'point' });
  v1.appendChild(hint2);
  const slideUp = (n, at) => { gsap.set(n, { autoAlpha: 0 }); tl.fromTo(n, { autoAlpha: 0, y: 160 }, { autoAlpha: 1, y: 0, duration: 0.55, ease: 'power3.out', immediateRender: false }, at); };
  const wrap = (h) => { const w = svg('g', {}); h.g.parentNode.insertBefore(w, h.g); w.appendChild(h.g); return w; };
  slideUp(wrap(penH), cue('c1:Pen') - 0.15); slideUp(wrap(ptH), cue('c1:Put') - 0.15);
  ctx.sfx('swish', cue('c1:Pen') - 0.15, { gain: 0.4 }); ctx.sfx('swish', cue('c1:Put') - 0.15, { gain: 0.4, pitch: -2 });
  const lPen = label(S1, 'PEN: LINE', { x: 1610, y: 250, size: 52, color: C.cyan, cls: 't-mono' });
  const lFin = label(S1, 'FINGER: CIRCLES', { x: 470, y: 250, size: 52, color: C.cyan, cls: 't-mono' });
  fx.in(tl, lPen, cue('c1:paper') - 0.1); fx.in(tl, lFin, cue('c1:table') - 0.15);
  gsap.set([hint, hint2], { autoAlpha: 0 });
  tl.to(hint, { autoAlpha: 1, duration: 0.3 }, cue('c1:paper')); tl.to(hint2, { autoAlpha: 1, duration: 0.3 }, cue('c1:table'));
  ctx.sfx('pop', cue('c1:paper') - 0.1, { gain: 0.35 }); ctx.sfx('pop', cue('c1:table') - 0.15, { gain: 0.35, pitch: 2 });

  // ================================================================ c2 - draw2: still panel + pacing guides
  const sc = stageColors(stageProgress(ctx, ctx.T0 + T2));
  const still = el('div', 'layer', { background: `radial-gradient(1500px 1000px at 50% 42%, ${sc.ink3} 0%, ${sc.ink2} 40%, ${sc.ink} 80%)` });
  still.appendChild(el('div', 'layer', { background: `radial-gradient(95% 95% at 50% 46%, transparent 52%, color-mix(in srgb, ${sc.ink0} 78%, transparent) 100%)` }));
  calm.appendChild(still); gsap.set(still, { autoAlpha: 0 });
  tl.to(still, { autoAlpha: 1, duration: 0.6, ease: 'none' }, PANEL_IN);
  tl.to(still, { autoAlpha: 0, duration: 0.6, ease: 'none' }, PANEL_OUT);

  // phase: rest at the top until G0, one cycle per CYC, then ease to a stop over DEC after STOP
  const G0 = cue('c2:line') - 0.15, DEC = 0.5;
  const pAt = (t) => {
    if (t <= G0) return 0;
    if (t <= STOP) return (t - G0) / CYC;
    const u = Math.min(t - STOP, DEC);
    return (STOP - G0) / CYC + (u - (u * u) / (2 * DEC)) / CYC;
  };
  const lineXY = (p) => [LX, GY - R * Math.cos(TAU * p)];
  const circXY = (p) => [CX + R * Math.sin(TAU * p), GY - R * Math.cos(TAU * p)];
  const G = { line: 0, circ: 0 };
  tl.to(G, { line: 1, duration: 0.4 }, T2 - 0.1);
  tl.to(G, { circ: 1, duration: 0.4 }, cue('c2:circles') - 0.45);
  const { g } = canvas2d(stim);
  ctx.onFrame((t) => {
    g.clearRect(0, 0, 1920, 1080);
    if (t < T2 - 0.2 || t > PANEL_OUT + 0.7) return;
    const p = pAt(t);
    const one = (xy, show, guide) => {
      if (show <= 0) return;
      g.save(); g.globalAlpha = show;
      guide();
      // trail: the last 0.32 s of the path
      const N = 16;
      for (let k = N; k >= 1; k--) {
        const a = xy(pAt(t - (k * 0.32) / N)), b = xy(pAt(t - ((k - 1) * 0.32) / N));
        g.strokeStyle = `rgba(255,210,63,${(0.5 * (1 - k / (N + 1))).toFixed(3)})`; g.lineWidth = 14; g.lineCap = 'round';
        g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke();
      }
      g.restore();
      const [x, y] = xy(p); disc(g, x, y, 28, C.sun, '#D9A514', show);
    };
    one(lineXY, G.line, () => { g.strokeStyle = 'rgba(255,210,63,.22)'; g.lineWidth = 8; g.lineCap = 'round'; g.beginPath(); g.moveTo(LX, GY - R); g.lineTo(LX, GY + R); g.stroke(); });
    one(circXY, G.circ, () => { g.strokeStyle = 'rgba(255,210,63,.22)'; g.lineWidth = 8; g.beginPath(); g.arc(CX, GY, R, 0, TAU); g.stroke(); });
  });
  tl.to(stim, { opacity: 0, duration: 0.35, ease: 'none' }, PANEL_OUT - 0.15);
  // two small labels during the instructions only (gone before "Go")
  const gl1 = label(stim, 'PEN', { x: LX, y: 730, size: 48, color: C.cyan, cls: 't-mono' });
  const gl2 = label(stim, 'FINGER', { x: CX, y: 730, size: 48, color: C.cyan, cls: 't-mono' });
  fx.fadeIn(tl, gl1, cue('c2:pen') - 0.1, 0.3); fx.fadeIn(tl, gl2, cue('c2:fingertip') - 0.1, 0.3);
  fx.fadeOut(tl, gl1, GO - 0.35, 0.3); fx.fadeOut(tl, gl2, GO - 0.35, 0.3);
  ctx.sfx('ding', GO, { gain: 0.4 });
  // progress bar (thin, far below the guides)
  const pb = el('div', 'abs', { left: '760px', top: '1004px', width: '400px', height: '6px', borderRadius: '3px', background: 'rgba(244,241,234,.12)' });
  const pf = el('div', 'abs', { left: 0, top: 0, width: '400px', height: '6px', borderRadius: '3px', background: 'rgba(255,210,63,.55)', transformOrigin: '0 50%' });
  pb.appendChild(pf); ui.appendChild(pb); gsap.set(pf, { scaleX: 0 }); fx.fadeIn(tl, pb, GO - 0.3, 0.3);
  tl.to(pf, { scaleX: 1, duration: D2E - GO, ease: 'none' }, GO); fx.fadeOut(tl, pb, D2E + 0.1, 0.3);
  // c4: stop, "Look at your line"
  ctx.sfx('brake', STOP, { gain: 0.4 });
  const look = label(stim, 'Look at your line', { x: 960, y: 820, size: 56, color: C.paper });
  fx.fadeIn(tl, look, cue('c4:Look') - 0.1, 0.3);

  // ================================================================ c5: what most people draw (illustration)
  const S5 = scene(world);
  const SW = 1100, SH = 640;
  const sheet5 = card(S5, { x: 960, y: 540, w: SW, h: SH, fill: C.paper, radius: 16, rotate: -1.5, rim: 'rgba(255,255,255,.7)' });
  const c5 = canvas2d(sheet5, { w: SW, h: SH });
  const lMost = label(S5, 'WHAT MOST PEOPLE DRAW', { x: 960, y: 150, size: 52, color: C.cyan, cls: 't-mono' });
  fx.in(tl, sheet5, T5 - 0.15, { dur: 0.45 }); fx.in(tl, lMost, T5 - 0.05);
  ctx.sfx('swish', T5 - 0.25, { gain: 0.4 });
  const ovalPts = loopPts(330, 320, 42, 200, 4.5, { jx: 9, jy: 7, tilt: 4, seed: 0.4 });
  const flatPts = loopPts(770, 320, 205, 118, 3.6, { jx: 7, jy: 9, tilt: -3, seed: 1.7 });
  const S5d = { il: 0, oval: 0, ic: 0, flat: 0 };
  tl.to(S5d, { il: 1, duration: 0.3 }, cue('c5:straight') - 0.15);
  tl.to(S5d, { oval: 1, duration: 1.3, ease: 'none' }, cue('c5:bulges') - 0.15);
  tl.to(S5d, { ic: 1, duration: 0.3 }, cue('c5:circle') - 0.15);
  tl.to(S5d, { flat: 1, duration: 1.0, ease: 'none' }, cue('c5:squashed') - 0.3);
  ctx.sfx('swish', cue('c5:bulges') - 0.15, { gain: 0.3 }); ctx.sfx('swish', cue('c5:squashed') - 0.3, { gain: 0.3, pitch: -2 });
  ctx.onFrame((t) => {
    if (t < T5 - 0.4 || t > cue('c6') + 0.2) return;
    const e = c5.g; e.clearRect(0, 0, SW, SH);
    e.save(); e.setLineDash([16, 14]); e.strokeStyle = '#D9A514'; e.lineWidth = 7; e.lineCap = 'round';
    e.globalAlpha = 0.8 * S5d.il; e.beginPath(); e.moveTo(330, 110); e.lineTo(330, 530); e.stroke();
    e.globalAlpha = 0.8 * S5d.ic; e.beginPath(); e.arc(770, 320, 205, 0, TAU); e.stroke();
    e.restore();
    strokePts(e, ovalPts, S5d.oval, C.coral, 8, 0.92);
    strokePts(e, flatPts, S5d.flat, C.coral, 8, 0.92);
  });
  sceneIn(S5, T5 - 0.3, 0.1); sceneOut(S5, cue('c6') - 0.3);

  // ================================================================ c6: measured many times; alone vs together
  const T6 = cue('c6');
  const S6 = scene(world); sceneIn(S6, T6 - 0.1, 0.1); sceneOut(S6, cue('c7') - 0.3);
  // study cards fanning in ("many times")
  const studies = [0, 1, 2, 3, 4].map((i) => {
    const c = card(S6, { x: 640 + i * 160, y: 480 + (i % 2) * 30, w: 260, h: 330, fill: C.paper, radius: 14, rotate: -8 + i * 4, rim: 'rgba(255,255,255,.7)' });
    const sv = svgLayer(c, { w: 260, h: 330 });
    for (let k = 0; k < 4; k++) sv.appendChild(svg('rect', { x: 30, y: 40 + k * 30, width: 200 - (k % 2) * 60, height: 12, rx: 6, fill: '#CFC9BC' }));
    sv.appendChild(svg('ellipse', { cx: 80, cy: 240, rx: 18, ry: 50, fill: 'none', stroke: C.coral, 'stroke-width': 7 }));
    sv.appendChild(svg('ellipse', { cx: 175, cy: 240, rx: 52, ry: 30, fill: 'none', stroke: C.coral, 'stroke-width': 7 }));
    fx.in(tl, c, cue('c6:measured') - 0.2 + i * 0.13, { dur: 0.32 }); ctx.sfx('pop', cue('c6:measured') - 0.2 + i * 0.13, { gain: 0.3, pitch: i });
    fx.out(tl, c, cue('c6:When') - 0.15 + i * 0.03);
    return c;
  });
  const mkPanel = (x, title, color) => {
    const c = card(S6, { x, y: 470, w: 720, h: 540, fill: C.ink3, radius: 30, rim: 'rgba(120,140,255,.35)' });
    c.appendChild(el('div', 't-display abs', { left: 0, top: '34px', width: '720px', textAlign: 'center', fontSize: '68px', color }, title));
    const cv = canvas2d(c, { w: 720, h: 540 });
    return { c, g: cv.g };
  };
  const PA = mkPanel(560, 'Alone', C.paper), PT = mkPanel(1360, 'Together', C.coral);
  fx.in(tl, PA.c, cue('c6:circles') - 0.25); fx.in(tl, PT.c, cue('c6:same') - 0.25);
  ctx.sfx('swish', cue('c6:circles') - 0.25, { gain: 0.35 }); ctx.sfx('swish', cue('c6:same') - 0.25, { gain: 0.35, pitch: 2 });
  const okA = svgLayer(PA.c, { w: 720, h: 540 }); const ck = check(okA, 640, 470, 52, C.mint); gsap.set(ck, { autoAlpha: 0 });
  tl.to(ck, { autoAlpha: 1, duration: 0.15 }, cue('c6:circles') + 0.6);
  // the pull: coral arrows toward each other
  const arT = svgLayer(PT.c, { w: 720, h: 540 });
  const pullA = arrow(arT, 262, 310, 318, 310, { color: C.coral, width: 8, bend: 0 }), pullB = arrow(arT, 454, 310, 398, 310, { color: C.coral, width: 8, bend: 0 });
  gsap.set([pullA, pullB], { autoAlpha: 0 });
  tl.to([pullA, pullB], { autoAlpha: 1, duration: 0.2 }, cue('c6:bend') - 0.1);
  const S6d = { bend: 0, pr: 0, pf: 0 };
  tl.to(S6d, { bend: 1, duration: 0.9, ease: 'power2.inOut' }, cue('c6:bend') - 0.15);
  tl.to(S6d, { pr: 1, duration: 0.2, yoyo: true, repeat: 1 }, cue('c6:rounder') - 0.15);
  tl.to(S6d, { pf: 1, duration: 0.2, yoyo: true, repeat: 1 }, cue('c6:flatter') - 0.15);
  ctx.sfx('pop', cue('c6:rounder') - 0.1, { gain: 0.35 }); ctx.sfx('pop', cue('c6:flatter') - 0.1, { gain: 0.35, pitch: -2 });
  ctx.onFrame((t) => {
    if (t < T6 || t > cue('c7') + 0.1) return;
    const a = PA.g; a.clearRect(0, 0, 720, 540);
    a.strokeStyle = C.sun; a.lineWidth = 12; a.lineCap = 'round';
    a.beginPath(); a.moveTo(190, 190); a.lineTo(190, 440); a.stroke();
    a.beginPath(); a.arc(500, 315, 125, 0, TAU); a.stroke();
    const b = PT.g; b.clearRect(0, 0, 720, 540);
    const k = 0.35 + 0.65 * S6d.bend;
    b.strokeStyle = mix(C.sun, C.coral, Math.min(1, S6d.bend * 2 + 0.6)); b.lineWidth = 12;
    b.beginPath(); b.ellipse(190, 315, 8 + 44 * k + 8 * S6d.pr, 125, 0, 0, TAU); b.stroke();
    b.beginPath(); b.ellipse(530, 315, 120, 125 - 48 * k - 8 * S6d.pf, 0, 0, TAU); b.stroke();
  });
  const kBend = keyPhrase(S6, '*Bend* toward each other', { x: 960, y: 860, size: 84 });
  fx.in(tl, kBend, cue('c6:bend') - 0.1);

  // ================================================================ c7: alone each is clean; together, one plan
  const T7 = cue('c7');
  const S7 = scene(world); sceneIn(S7, T7 - 0.1, 0.1); sceneOut(S7, cue('c8') - 0.3);
  const v7 = svgLayer(S7);
  const H7 = { lx: 671, rx: 1282 };
  const hl = topHand(v7, { x: 671, y: 760, s: 0.55, kind: 'point' }), hr = topHand(v7, { x: 1282, y: 727, s: 0.55, kind: 'pen' });
  const hlW = svg('g', {}), hrW = svg('g', {}); v7.append(hlW, hrW); hlW.appendChild(hl.g); hrW.appendChild(hr.g);
  const c7 = canvas2d(S7);
  const S7d = { circ: 0, line: 0, ok: 0, merge: 0, shapes: 1 };
  const tEach = cue('c7:Each') - 0.15, tLine = cue('c7:draw') - 0.1, tTog = cue('c7:Together') - 0.15;
  tl.fromTo(hlW, { autoAlpha: 0, y: 120 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: 'power3.out', immediateRender: false }, tEach);
  tl.fromTo(hrW, { autoAlpha: 0, y: 120 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: 'power3.out', immediateRender: false }, tEach + 0.12);
  gsap.set([hlW, hrW], { autoAlpha: 0 });
  tl.to(S7d, { circ: 1, duration: 1.0, ease: 'power1.inOut' }, tLine);
  tl.to(S7d, { line: 1, duration: 0.8, ease: 'power1.inOut' }, cue('c7:own#2') - 0.2);
  tl.to(S7d, { ok: 1, duration: 0.2 }, cue('c7:straight') - 0.1);
  tl.to(S7d, { merge: 1, duration: 1.2, ease: 'power2.inOut' }, tTog);
  tl.to(S7d, { shapes: 0, duration: 0.35 }, cue('c7:following') - 0.5);
  ctx.sfx('ding', cue('c7:straight') - 0.05, { gain: 0.35 }); ctx.sfx('whoosh', tTog, { gain: 0.4 });
  const okL = svgLayer(S7); const ck7a = check(okL, 930, 290, 52, C.mint), ck7b = check(okL, 1420, 290, 52, C.mint);
  gsap.set([ck7a, ck7b], { autoAlpha: 0 });
  tl.to(ck7a, { autoAlpha: 1, duration: 0.15 }, cue('c7:easily') - 0.1); tl.to(ck7b, { autoAlpha: 1, duration: 0.15 }, cue('c7:straight') - 0.05);
  tl.to([ck7a, ck7b], { autoAlpha: 0, duration: 0.2 }, tTog);
  ctx.onFrame((t) => {
    const g7 = c7.g; g7.clearRect(0, 0, 1920, 1080);
    if (t < T7 - 0.2 || t > cue('c8')) return;
    const m = S7d.merge, sh = S7d.shapes; if (sh <= 0) return;
    g7.save(); g7.globalAlpha = sh; g7.lineWidth = 12; g7.lineCap = 'round';
    // circle (left hand) and line (right hand); together: the shapes move closer and bend toward each other
    const ccx = 700 + 120 * m, lcx = 1220 - 120 * m, cy = 420;
    const col = mix(C.sun, C.coral, m);
    g7.strokeStyle = col;
    if (S7d.circ > 0) { g7.beginPath(); g7.ellipse(ccx, cy, 130, 130 - 50 * m, 0, -Math.PI / 2, -Math.PI / 2 + TAU * S7d.circ); g7.stroke(); }
    if (S7d.line > 0) {
      const rx = 2 + 44 * m, top = cy - 130;
      if (m <= 0.01) { g7.beginPath(); g7.moveTo(lcx, top); g7.lineTo(lcx, top + 260 * S7d.line); g7.stroke(); }
      else { g7.beginPath(); g7.ellipse(lcx, cy, rx, 130, 0, 0, TAU); g7.stroke(); }
    }
    g7.restore();
  });
  // hands drift with their shapes when they merge
  ctx.onFrame((t) => {
    if (t < T7 - 0.2 || t > cue('c8')) return;
    const m = S7d.merge;
    hl.g.setAttribute('transform', `translate(${(671 + 120 * m).toFixed(1)} 760) scale(0.55)`);
    hr.g.setAttribute('transform', `translate(${(1282 - 120 * m).toFixed(1)} 727) scale(0.55)`);
  });
  // the one plan: a coral bubble with a blended loop, feeding two arrows down to the two hands
  const plan = svg('g', {}, [
    svg('ellipse', { cx: 964, cy: 300, rx: 150, ry: 14, fill: 'rgba(3,5,16,.4)' }),
    svg('rect', { x: 820, y: 130, width: 280, height: 150, rx: 75, fill: C.coral }),
    svg('rect', { x: 820, y: 130, width: 280, height: 150, rx: 75, fill: '#C93A31', 'clip-path': 'inset(60% 0 0 0)' }),
    svg('ellipse', { cx: 960, cy: 205, rx: 70, ry: 40, fill: 'none', stroke: C.paper, 'stroke-width': 10 }),
    svg('ellipse', { cx: 960, cy: 205, rx: 30, ry: 52, fill: 'none', stroke: C.paper, 'stroke-width': 10, opacity: 0.7 }),
  ]);
  v7.appendChild(plan);
  const aL = arrow(v7, 880, 300, 806, 560, { color: C.coral, width: 10, bend: -0.12 }), aR = arrow(v7, 1040, 300, 1150, 560, { color: C.coral, width: 10, bend: 0.12 });
  gsap.set(plan, { autoAlpha: 0 });
  tl.fromTo(plan, { autoAlpha: 0, scale: 0.5, svgOrigin: '960 205' }, { autoAlpha: 1, scale: 1, duration: 0.4, ease: 'back.out(2)', immediateRender: false }, cue('c7:following') - 0.3);
  fx.draw(tl, aL.path, cue('c7:one') - 0.3, 0.35); fx.draw(tl, aR.path, cue('c7:one') - 0.25, 0.35);
  gsap.set([aL.head, aR.head], { autoAlpha: 0 }); tl.to([aL.head, aR.head], { autoAlpha: 1, duration: 0.1 }, cue('c7:one'));
  ctx.sfx('pop', cue('c7:following') - 0.3, { gain: 0.45, pitch: 3 });
  const kPlan = keyPhrase(S7, '*One* plan', { x: 1540, y: 430, size: 96 });
  fx.in(tl, kPlan, cue('c7:one') - 0.1); ctx.sfx('ding', cue('c7:plan'), { gain: 0.4 });

  // ================================================================ c8: straight? remember it
  const T8 = cue('c8');
  const S8 = scene(world); sceneIn(S8, T8 - 0.1, 0.1); sceneOut(S8, cue('c9') - 0.3);
  const v8 = svgLayer(S8);
  const sLine = svg('path', { d: 'M520 190 L520 390', stroke: C.sun, 'stroke-width': 16, 'stroke-linecap': 'round', fill: 'none' }); v8.appendChild(sLine);
  fx.draw(tl, sLine, T8 - 0.05, 0.4);
  const hS = headline(S8, '*Straight?*', { x: 960, y: 290, size: 170, width: 800 });
  fx.in(tl, hS, cue('c8:straight') - 0.2);
  // you're in the minority: a row of pawns, one lit
  const row = [0, 1, 2, 3, 4, 5, 6].map((i) => {
    const f = figure(S8, { x: 600 + i * 120, y: 560, size: 110, color: i === 5 ? C.sun : '#8A8FA6' });
    fx.in(tl, f, cue('c8:minority') - 0.3 + i * 0.05, { dur: 0.3 }); fx.out(tl, f, cue('c8:Some') - 0.25);
    return f;
  });
  ctx.sfx('pop', cue('c8:minority') - 0.05, { gain: 0.35, pitch: 4 });
  const bm = svg('g', { transform: 'translate(700 640)' }, [
    svg('path', { d: 'M-44 -70 L44 -70 L44 74 L0 40 L-44 74 Z', fill: C.sun }),
    svg('path', { d: 'M8 -70 L44 -70 L44 74 L8 46 Z', fill: '#D9A514' }),
  ]);
  gsap.set(bm, { autoAlpha: 0 });
  tl.fromTo(bm, { autoAlpha: 0, scale: 0.4, svgOrigin: '700 640' }, { autoAlpha: 1, scale: 1, duration: 0.35, ease: 'back.out(2.5)', immediateRender: false }, cue('c8:Some') - 0.1);
  const kSlow = keyPhrase(S8, 'Some stay *straight*', { x: 960, y: 560, size: 96 });
  fx.in(tl, kSlow, cue('c8:Some') - 0.05); fx.out(tl, kSlow, cue('c8:most') - 0.35);
  const kRem = keyPhrase(S8, 'Most people *bend*', { x: 960, y: 640, size: 96 });
  fx.in(tl, kRem, cue('c8:most') - 0.1); ctx.sfx('ding', cue('c8:most'), { gain: 0.4 });
  tl.to(bm, { scale: 1.15, svgOrigin: '700 640', duration: 0.15, yoyo: true, repeat: 1 }, cue('c8:pull') - 0.1);
  const lobe = Lobe(lobeL, { x: 1640, y: 740, size: 230 }); lobe.idle(ctx, { amp: 6 }); lobe.look(-0.8, -0.4);
  fx.in(tl, lobe, T8 + 0.1);
  lobe.lookTo(tl, cue('c8:minority'), -0.7, 0.2); lobe.blink(tl, cue('c8:Some') + 0.2); lobe.lookTo(tl, cue('c8:barely'), -0.5, -0.2); lobe.surprise(tl, cue('c8:pull'), 0.4);

  // ================================================================ c9: what leaks?
  const T9 = cue('c9');
  const S9 = scene(world); sceneIn(S9, T9 - 0.1, 0.1);
  const kLeak = keyPhrase(S9, 'What *leaks?*', { x: 960, y: 280, size: 110 });
  fx.in(tl, kLeak, cue('c9:leaks') - 0.2);
  const chip = (x, w, text, at) => {
    const c = card(S9, { x, y: 560, w, h: 150, fill: C.ink3, radius: 75, rim: 'rgba(120,140,255,.35)' });
    c.appendChild(el('div', 't-display abs', { left: 0, top: '38px', width: w + 'px', textAlign: 'center', fontSize: '80px', color: C.cyan }, text));
    fx.in(tl, c, at); ctx.sfx('pop', at, { gain: 0.4 });
    return c;
  };
  chip(620, 480, 'Muscles?', cue('c9:muscles') - 0.15);
  chip(1180, 600, 'Something else?', cue('c9:something') - 0.15);
  lobe.lookTo(tl, cue('c9:muscles'), -0.9, -0.1); lobe.lookTo(tl, cue('c9:something'), -0.3, -0.3); lobe.squint(tl, cue('c9:else') + 0.2, 0.5, 0.35);
}
