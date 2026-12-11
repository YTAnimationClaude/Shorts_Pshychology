// Chapter 1 (Past 1 / 4): hook + the flash-lag test.
// Frame 0 = the thumbnail moment: the flash-lag ring already running, "YOU'RE SEEING THE PAST", Lobe following the dot.
// Before k1 the text and Lobe leave, a still panel fades in and the ring moves to the centre. From k1 nothing moves
// but the stimulus (and a quiet progress bar far below); cyan flashes start on "flash" in k2 and stop at k4.
// k4: the ring freezes on exactly the yellow position of one real flash frame, shrinks left, and a labelled diagram
// shows what most people see (a ghost behind). k5: that flash frame, cyan in place, a radial line through both dots,
// frame 1 / frame 2, then every flash of the test. k6: your brain moved the dot. k7: following vs still eyes. k8: Why?
import { C, el, clamp } from '/engine/js/core.js';
import { background, headline, label, tag, card, Lobe, fx, stamp, stageColors, stageProgress, canvas2d } from '/engine/js/kit.js';
import { FL, frameOf, timeOf, yellowAngle, onRing, flashSchedule, flashAt, drawRing, dot, cross } from './lib/flashlag.js';

const TAU = Math.PI * 2, DEG = Math.PI / 180;
const HOOK = { cx: 1240, cy: 520, s: 0.78 };       // ring placement during the hook (frame 0)
const DIAG = { cx: 620, cy: 520, s: 0.8 };         // ring placement for the k4-k6 diagram
const COL = 1430;                                  // right-column centre for the diagram's words

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx);
  const calm = ctx.layer('calm', 5), stim = ctx.layer('stim', 8), world = ctx.layer('world', 10), ui = ctx.layer('ui', 20);
  for (const l of [stim, world, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);

  // ------------------------------------------------------------ timing anchors (all from cues)
  const K1 = cue('k1'), MOVE = K1 - 1.0, K4 = cue('k4'), K5 = cue('k5'), K6 = cue('k6'), K7 = cue('k7'), K8 = cue('k8');
  const T0 = ctx.T0;
  // flash onsets in global 60 fps frames: the first exactly on "flash" in k2, the last window ends before k4
  const flashes = flashSchedule(ctx.rng('flashes'), frameOf(cue('k2:flash'), T0), frameOf(K4, T0));
  // freeze: on a frame where the yellow dot is exactly where it was in one real flash frame (72 frames = one lap),
  // the earliest such frame at least 0.45 s into k4 (the motion runs on for about half a second, then stops)
  const fMin = frameOf(K4 + 0.45, T0);
  const freezeFor = (F) => F + 72 * Math.ceil((fMin - F) / 72);
  const FJ = flashes.reduce((a, b) => (freezeFor(b) < freezeFor(a) ? b : a));
  const FZ = freezeFor(FJ), TZ = timeOf(FZ, T0);
  const A0 = yellowAngle(timeOf(FJ, T0));            // the frozen flash frame's angle (yellow and cyan)
  window.__fl = { flashes, FJ, FZ, T0 };

  // ------------------------------------------------------------ still panel (covers grid, motes, glows during the test)
  const sc = stageColors(stageProgress(ctx, T0 + K1));
  const still = el('div', 'layer', { background: `radial-gradient(1500px 1000px at 50% 42%, ${sc.ink3} 0%, ${sc.ink2} 40%, ${sc.ink} 80%)` });
  still.appendChild(el('div', 'layer', { background: `radial-gradient(95% 95% at 50% 46%, transparent 52%, color-mix(in srgb, ${sc.ink0} 78%, transparent) 100%)` }));
  calm.appendChild(still); gsap.set(still, { autoAlpha: 0 });
  tl.to(still, { autoAlpha: 1, duration: 0.7, ease: 'none' }, MOVE);
  tl.to(still, { autoAlpha: 0, duration: 0.8, ease: 'none' }, TZ + 0.25);

  // ------------------------------------------------------------ the ring (one full-frame canvas)
  const RS = { ...HOOK };
  tl.to(RS, { cx: FL.CX, cy: FL.CY, s: 1, duration: 0.8, ease: 'power3.inOut' }, MOVE);
  tl.to(RS, { ...DIAG, duration: 0.7, ease: 'power3.inOut' }, TZ + 0.25);
  ctx.sfx('whoosh', MOVE + 0.05, { gain: 0.4 });
  // diagram state after the freeze
  const D = { ghost: 0, arc: 0, cyan: 0, line: 0, step: 0, all: 0, ahead: 0, pulse: 1, alpha: 1 };
  const { g } = canvas2d(stim);
  const arcArrow = (cx, cy, r, a1, a2, s, p, color) => {
    if (p <= 0) return;
    const a2p = a1 + (a2 - a1) * p;
    g.strokeStyle = color; g.lineWidth = 8 * s; g.lineCap = 'round';
    g.beginPath(); g.arc(cx, cy, r, a1 - Math.PI / 2, a2p - Math.PI / 2); g.stroke();
    const [hx, hy] = onRing(a2p, r, cx, cy), tx = Math.cos(a2p), ty = Math.sin(a2p);   // tangent (clockwise)
    const nx = Math.sin(a2p), ny = -Math.cos(a2p), L = 26 * s;
    g.fillStyle = color; g.beginPath();
    g.moveTo(hx + tx * L * 0.9, hy + ty * L * 0.9); g.lineTo(hx - tx * L * 0.5 + nx * L * 0.7, hy - ty * L * 0.5 + ny * L * 0.7); g.lineTo(hx - tx * L * 0.5 - nx * L * 0.7, hy - ty * L * 0.5 - ny * L * 0.7); g.fill();
  };
  const dashedDot = (x, y, s, color, a) => {
    g.save(); g.globalAlpha = a; g.setLineDash([10 * s, 8 * s]); g.strokeStyle = color; g.lineWidth = 5 * s;
    g.beginPath(); g.arc(x, y, (FL.DOT - 2) * s, 0, TAU); g.stroke(); g.restore();
  };
  ctx.onFrame((t) => {
    g.clearRect(0, 0, 1920, 1080);
    const G = frameOf(t, T0), { cx, cy, s } = RS;
    if (G < FZ) { drawRing(g, { cx, cy, s, ang: yellowAngle(t), flash: flashAt(flashes, G) >= 0 }); return; }
    if (D.alpha <= 0.001) return;
    g.save(); g.globalAlpha = D.alpha;
    const a = A0 + D.step * (TAU / 72);              // frame 1 = the flash frame, frame 2 = the next one
    drawRing(g, { cx, cy, s, ang: a, yellow: false });
    // every flash of the test (k5 end): small aligned pairs
    if (D.all > 0) for (const F of flashes) {
      const af = yellowAngle(timeOf(F, T0)); const [x1, y1] = onRing(af, (FL.R - 50) * s, cx, cy), [x2, y2] = onRing(af, (FL.RF + 48) * s, cx, cy);
      g.globalAlpha = D.alpha * D.all * 0.55; g.strokeStyle = C.sun; g.lineWidth = 3 * s; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke();
      dot(g, ...onRing(af, FL.R * s, cx, cy), C.sun, s, { r: 13, shadow: false, alpha: D.alpha * D.all * 0.7 });
      dot(g, ...onRing(af, FL.RF * s, cx, cy), C.cyan, s, { r: 13, shadow: false, alpha: D.alpha * D.all * 0.7 });
    }
    g.globalAlpha = D.alpha;
    // what most people see (diagram): a ghost cyan dot behind, an arrow "already moved on"
    if (D.ghost > 0) {
      const [gx, gy] = onRing(a - 32 * DEG, FL.RF * s, cx, cy);
      dot(g, gx, gy, C.cyan, s, { alpha: D.alpha * D.ghost * 0.45, shadow: false });
      dashedDot(gx, gy, s, C.cyan, D.alpha * D.ghost);
    }
    arcArrow(cx, cy, (FL.RF + 78) * s, a - 30 * DEG, a - 4 * DEG, s, D.arc, C.sun);
    // the yellow dot (k6: moved ahead by the brain, the true place stays as an outline)
    if (D.ahead > 0) dashedDot(...onRing(a, FL.R * s, cx, cy), s, C.sun, D.alpha * clamp(D.ahead * 3));
    dot(g, ...onRing(a + D.ahead * 30 * DEG, FL.R * s, cx, cy), C.sun, s * D.pulse, { alpha: D.alpha });
    if (D.cyan > 0) dot(g, ...onRing(a, FL.RF * s, cx, cy), C.cyan, s * D.pulse, { alpha: D.alpha * D.cyan });
    // the radial line from the centre through both dots
    if (D.line > 0) {
      const [x1, y1] = onRing(a, 34 * s, cx, cy), [x2, y2] = onRing(a, (34 + (FL.RF + 96 - 34) * D.line) * s, cx, cy);
      g.globalAlpha = D.alpha * Math.min(1, D.line * 2) * (1 - 0.45 * D.ahead); g.strokeStyle = C.sun; g.lineWidth = 5 * s; g.lineCap = 'round';
      g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke();
    }
    g.restore();
  });

  // progress bar during the test (thin, far below the cross)
  const pb = el('div', 'abs', { left: '760px', top: '1004px', width: '400px', height: '6px', borderRadius: '3px', background: 'rgba(244,241,234,.12)' });
  const pf = el('div', 'abs', { left: 0, top: 0, width: '400px', height: '6px', borderRadius: '3px', background: 'rgba(255,210,63,.55)', transformOrigin: '0 50%' });
  pb.appendChild(pf); ui.appendChild(pb); gsap.set(pf, { scaleX: 0 }); fx.fadeIn(tl, pb, K1 - 0.4, 0.4);
  tl.to(pf, { scaleX: 1, duration: K4 - K1, ease: 'none' }, K1); fx.fadeOut(tl, pb, TZ + 0.1, 0.3);

  // ------------------------------------------------------------ hook (frame 0 already complete)
  const lobe = Lobe(world, { x: 1700, y: 800, size: 230 }); lobe.idle(ctx, { amp: 6 });
  ctx.onFrame((t) => {
    if (t > MOVE + 0.5) return;
    const [x, y] = onRing(yellowAngle(t), FL.R * RS.s, RS.cx, RS.cy);
    const vx = x - 1700, vy = y - 770, n = Math.hypot(vx, vy) || 1;
    lobe.look((vx / n) * 0.95, (vy / n) * 0.85);
  });
  lobe.blink(tl, 2.4); lobe.surprise(tl, cue('h1:already'), 0.7); lobe.blink(tl, cue('h2:hides') + 0.4);
  lobe.surprise(tl, cue('h2:next'), 0.6); lobe.blink(tl, cue('h2:four') + 0.8); lobe.squint(tl, cue('h3:exact'), 0.8, 0.35);
  fx.out(tl, lobe, MOVE - 0.15);

  const HX = 530, HY = 520;
  const h0 = headline(world, "You're\nseeing the\n*past*", { x: HX, y: HY, size: 150, width: 840, align: 'left' });
  fx.out(tl, h0, cue('h2:fraction') - 0.4);
  const h1 = headline(world, 'A *fraction*\nof a second', { x: HX, y: HY, size: 130, width: 840, align: 'left' });
  fx.words(tl, h1, cue('h2:fraction') - 0.25, { stagger: 0.08 }); fx.out(tl, h1, cue('h2:brain') - 0.4);
  const h2 = headline(world, '_Your_ _brain_\nhides it', { x: HX, y: HY, size: 130, width: 840, align: 'left' });
  fx.words(tl, h2, cue('h2:brain') - 0.25, { stagger: 0.08 }); fx.out(tl, h2, cue('h2:next') - 0.35);
  const h3 = headline(world, 'Next\n*10* minutes', { x: HX, y: HY, size: 130, width: 840, align: 'left' });
  fx.words(tl, h3, cue('h2:next') - 0.2, { stagger: 0.08 }); fx.out(tl, h3, cue('h2:four') - 0.35);
  const h4 = headline(world, '*4*\nexperiments', { x: HX, y: HY - 60, size: 130, width: 840, align: 'left' });
  fx.words(tl, h4, cue('h2:four') - 0.2, { stagger: 0.1 }); fx.out(tl, h4, cue('h3:catch') - 0.35);
  const pips = [0, 1, 2, 3].map((i) => {
    const p = el('div', 'abs', { left: 110 + i * 92 + 'px', top: '650px', width: '60px', height: '60px', borderRadius: '50%', background: C.sun, boxShadow: '0 8px 14px rgba(2,4,14,.45)' });
    world.appendChild(p); fx.in(tl, p, cue('h2:times') - 0.1 + i * 0.1, { dur: 0.3 }); fx.out(tl, p, cue('h3:catch') - 0.35);
    ctx.sfx('pop', cue('h2:times') - 0.1 + i * 0.1, { pitch: i * 2, gain: 0.45 });
    return p;
  });
  tl.to(pips[3], { background: C.coral, scale: 1.25, duration: 0.25, ease: 'back.out(3)' }, cue('h3:end') - 0.1);
  const h5 = headline(world, 'The moment\nyou *decide*', { x: HX, y: HY, size: 130, width: 840, align: 'left' });
  fx.words(tl, h5, cue('h3:catch') - 0.2, { stagger: 0.08 }); fx.out(tl, h5, MOVE - 0.2);
  ctx.sfx('whoosh', cue('h2:fraction') - 0.3, { gain: 0.35 });

  // ------------------------------------------------------------ k4: freeze, "what most people see" (diagram)
  ctx.sfx('brake', TZ, { gain: 0.45 });
  const t1 = tag(ui, 'Past 1 / 4'); fx.fadeIn(tl, t1, TZ + 0.6, 0.4);
  const lab1 = label(world, 'WHAT MOST\nPEOPLE SEE', { x: COL, y: 300, size: 56, color: C.cyan, cls: 't-mono' });
  fx.in(tl, lab1, TZ + 0.45); fx.out(tl, lab1, K5 - 0.3);
  tl.to(D, { ghost: 1, duration: 0.35 }, Math.max(TZ + 0.6, cue('k4:behind') - 0.15));
  const behind = headline(world, 'A little\n*behind*', { x: COL, y: 560, size: 130, width: 760 });
  fx.in(tl, behind, Math.max(TZ + 0.6, cue('k4:behind') - 0.1)); fx.out(tl, behind, K5 - 0.3);
  ctx.sfx('pop', Math.max(TZ + 0.6, cue('k4:behind') - 0.1), { gain: 0.4 });
  tl.to(D, { arc: 1, duration: 0.6, ease: 'power2.inOut' }, cue('k4:already') - 0.3);
  tl.to(D, { ghost: 0, arc: 0, duration: 0.3 }, K5 - 0.3);

  // ------------------------------------------------------------ k5: the real flash frame
  const lab2 = label(world, 'WHAT WAS\nON SCREEN', { x: COL, y: 300, size: 56, color: C.cyan, cls: 't-mono' });
  fx.in(tl, lab2, K5 - 0.05); fx.out(tl, lab2, cue('k6:But') - 0.3);
  tl.to(D, { cyan: 1, duration: 0.12, ease: 'none' }, cue('k5:flashes') - 0.1); ctx.sfx('pop', cue('k5:flashes') - 0.1, { gain: 0.5 });
  tl.to(D, { line: 1, duration: 0.45, ease: 'power2.out' }, cue('k5:lined') - 0.1); ctx.sfx('ding', cue('k5:lined'), { gain: 0.45 });
  const lined = headline(world, '*Lined* *up*', { x: COL, y: 540, size: 150, width: 760 });
  fx.in(tl, lined, cue('k5:lined') - 0.05); fx.out(tl, lined, cue('k6:But') - 0.3);
  const fr1 = label(world, 'FRAME 1', { x: COL, y: 760, size: 52, color: C.paper, cls: 't-mono' });
  const fr2 = label(world, 'FRAME 2', { x: COL, y: 760, size: 52, color: C.paper, cls: 't-mono' });
  const frA = label(world, 'EVERY FLASH', { x: COL, y: 760, size: 52, color: C.paper, cls: 't-mono' });
  const tF1 = cue('k5:In') - 0.05, tF2 = cue('k5:frame') - 0.05, tAll = cue('k5:every#2') - 0.05;
  fx.fadeIn(tl, fr1, tF1, 0.15); tl.set(fr1, { autoAlpha: 0 }, tF2);
  fx.fadeIn(tl, fr2, tF2, 0.01); tl.set(D, { step: 1 }, tF2); ctx.sfx('tick', tF2, { gain: 0.4 });
  tl.set(fr2, { autoAlpha: 0 }, tAll); tl.set(D, { step: 0 }, tAll);
  fx.fadeIn(tl, frA, tAll, 0.15); fx.out(tl, frA, K6 - 0.3);
  tl.to(D, { all: 1, duration: 0.7, ease: 'none' }, tAll); tl.to(D, { all: 0, duration: 0.4 }, K6 - 0.3);
  ctx.sfx('shimmer', tAll, { gain: 0.3 });

  // ------------------------------------------------------------ k6: your brain moved the dot
  tl.to(D, { pulse: 1.25, duration: 0.16, ease: 'power2.out', yoyo: true, repeat: 1 }, cue('k6:Same') - 0.05);
  tl.to(D, { pulse: 1.25, duration: 0.16, ease: 'power2.out', yoyo: true, repeat: 1 }, cue('k6:same#2') - 0.05);
  const moved = headline(world, '_Your_ _brain_\nmoved the\n*dot*', { x: COL, y: 500, size: 130, width: 760 });
  fx.words(tl, moved, cue('k6:brain') - 0.3, { stagger: 0.08 }); fx.out(tl, moved, K7 - 0.3);
  tl.to(D, { ahead: 1, duration: 0.6, ease: 'power3.inOut' }, cue('k6:ahead') - 0.2); ctx.sfx('swish', cue('k6:ahead') - 0.2, { gain: 0.4 });
  tl.to(D, { alpha: 0, duration: 0.3 }, K7 - 0.35);

  // ------------------------------------------------------------ k7: eyes following vs eyes still
  const mkEyeCard = (x, follow) => {
    const c = card(world, { x, y: 450, w: 560, h: 520, fill: C.ink3, rim: 'rgba(120,140,255,.35)' });
    const { g: e } = canvas2d(c, { w: 560, h: 520 });
    ctx.onFrame((t) => {
      if (t < K7 - 0.5 || t > K8 + 0.2) return;
      e.clearRect(0, 0, 560, 520);
      const mx = 280, my = 350, r = 100, a = yellowAngle(t);
      e.strokeStyle = 'rgba(244,241,234,.12)'; e.lineWidth = 4; e.beginPath(); e.arc(mx, my, r, 0, TAU); e.stroke();
      cross(e, mx, my, 0.6);
      const [dx, dy] = onRing(a, r, mx, my); dot(e, dx, dy, C.sun, 0.45);
      for (const ex of [222, 338]) {
        const ey = 140; const tx = follow ? dx : mx, ty = follow ? dy : my;
        const vx = tx - ex, vy = ty - ey, n = Math.hypot(vx, vy) || 1;
        e.fillStyle = C.paper; e.beginPath(); e.ellipse(ex, ey, 44, 52, 0, 0, TAU); e.fill();
        e.fillStyle = C.ink; e.beginPath(); e.arc(ex + (vx / n) * 20, ey + (vy / n) * 24, 21, 0, TAU); e.fill();
        e.fillStyle = C.paper; e.beginPath(); e.arc(ex + (vx / n) * 20 + 7, ey + (vy / n) * 24 - 8, 6, 0, TAU); e.fill();
      }
    });
    return c;
  };
  const c1 = mkEyeCard(620, true), c2 = mkEyeCard(1300, false);
  const l1 = label(world, 'FOLLOWING', { x: 620, y: 790, size: 52, color: C.cyan, cls: 't-mono' });
  const l2 = label(world, 'STILL', { x: 1300, y: 790, size: 52, color: C.cyan, cls: 't-mono' });
  const tC1 = cue('k7:followed') - 0.25, tC2 = cue('k7:works') - 0.2;
  fx.in(tl, c1, tC1); fx.in(tl, l1, tC1 + 0.1); fx.in(tl, c2, tC2); fx.in(tl, l2, tC2 + 0.1);
  ctx.sfx('swish', tC1, { gain: 0.4 }); ctx.sfx('swish', tC2, { gain: 0.4 });
  const ok = stamp(world, 'Best', { x: 1490, y: 230, size: 80, color: C.mint, rotate: -8 });
  fx.stamp(tl, ok, cue('k7:best') - 0.05); ctx.sfx('thud', cue('k7:best') + 0.12, { gain: 0.4 });
  for (const n of [c1, c2, l1, l2, ok]) fx.out(tl, n, K8 - 0.3);
  // the k6->k7 gap before the first card: a short phrase over the empty stage
  const saw = headline(world, 'Saw them\n*lined* *up*?', { x: 960, y: 480, size: 140, width: 1200 });
  fx.in(tl, saw, K7 - 0.1); fx.out(tl, saw, tC1 - 0.3);

  // ------------------------------------------------------------ k8: Lobe, "Why?"
  const lobe2 = Lobe(world, { x: 720, y: 520, size: 380 }); lobe2.idle(ctx, { amp: 8 }); lobe2.look(0.4, -0.3);
  fx.in(tl, lobe2, K8 - 0.15); ctx.sfx('pop', K8 - 0.1, { gain: 0.4 });
  lobe2.squint(tl, cue('k8:going'), 0.6, 0.35); lobe2.lookTo(tl, cue('k8:Why') - 0.1, 0.9, -0.1);
  lobe2.surprise(tl, cue('k8:move'), 0.5);
  const why = headline(world, '*Why?*', { x: 1300, y: 500, size: 240, width: 800 });
  fx.in(tl, why, cue('k8:Why') - 0.1); ctx.sfx('pop', cue('k8:Why') - 0.05, { pitch: 4, gain: 0.5 });
}
