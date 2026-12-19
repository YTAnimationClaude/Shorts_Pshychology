// Chapter 2 (Test 2 / 6): watch an arm being scratched (hold scratch1), then ants walking up the wrist (hold ants1).
// w3 count it; w4 the England video study (scratching vs tapping screens, itch bars, 2 in 3 scratched); w4b they
// scratched their own head; w5 the still-pictures study (ants on a hand vs butterflies); w6 the brain scan (touch and
// movement planning light up, itch meter); w7 still zero?; w8 the palms (bridge to test 3).
import { C, el, svg } from '/engine/js/core.js';
import { background, headline, label, keyPhrase, tag, card, figure, Lobe, fx, svgLayer, stageColors, stageProgress, canvas2d } from '/engine/js/kit.js';
import { drawArm, armPoint, drawScratchHand, drawAnt, countCard, drawGlow, softShadow, SHADE, PAPER } from './lib/body.js';
import { drawPalms } from './lib/hands.js';

const BIG = { x: 698, y: 560, s: 1.25 };          // the arm on the still panel: wrist at x 698, elbow at x 1648
const STROKE = 0.9;                                // one scratch pass (one direction) per 0.9 s
const sm = (t, a, b) => { const u = Math.min(1, Math.max(0, (t - a) / (b - a))); return u * u * (3 - 2 * u); };

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx);
  const calm = ctx.layer('calm', 5), stim = ctx.layer('stim', 8), world = ctx.layer('world', 10), over = ctx.layer('over', 12), ui = ctx.layer('ui', 20);
  for (const l of [calm, stim, world, over, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);
  const show = (n, at, d = 0.3) => tl.fromTo(n, { autoAlpha: 0 }, { autoAlpha: 1, duration: d, ease: 'none', immediateRender: false }, at);
  const hide = (n, at, d = 0.3) => tl.fromTo(n, { autoAlpha: 1 }, { autoAlpha: 0, duration: d, ease: 'none', immediateRender: false }, at);
  const mono = (text, x, y, color = C.cyan, size = 52) => { const n = label(world, text, { x, y, size, color, cls: 't-mono', weight: 700 }); gsap.set(n, { autoAlpha: 0 }); return n; };

  // ------------------------------------------------------------ anchors
  const SC = ctx.beat('scratch1'), AN = ctx.beat('ants1');
  const W3 = cue('w3'), W4 = cue('w4'), W4B = cue('w4b'), W5 = cue('w5'), W6 = cue('w6'), W7 = cue('w7'), W8 = cue('w8');
  const S0 = cue('w1:scratching') - 0.3;                         // first stroke starts
  const SEND = S0 + Math.ceil((SC.e - S0) / STROKE) * STROKE;     // strokes end on a turn, at or after the hold's end
  const ANT0 = cue('w2:ants') - 0.15;

  // ------------------------------------------------------------ still panel (w1 -> ants1) + progress bars
  {
    const sc = stageColors(stageProgress(ctx, ctx.T0 + 0.1));
    const p = el('div', 'layer', { background: `radial-gradient(1500px 1000px at 50% 42%, ${sc.ink3} 0%, ${sc.ink2} 40%, ${sc.ink} 80%)` });
    p.appendChild(el('div', 'layer', { background: `radial-gradient(95% 95% at 50% 46%, transparent 52%, color-mix(in srgb, ${sc.ink0} 78%, transparent) 100%)` }));
    calm.appendChild(p); gsap.set(p, { autoAlpha: 0 }); show(p, 0.05, 0.4); hide(p, W3 - 0.1, 0.5);
    for (const B of [SC, AN]) {
      const pb = el('div', 'abs', { left: '760px', top: '1004px', width: '400px', height: '6px', borderRadius: '3px', background: 'rgba(244,241,234,.12)' });
      const pf = el('div', 'abs', { left: 0, top: 0, width: '400px', height: '6px', borderRadius: '3px', background: 'rgba(255,210,63,.55)', transformOrigin: '0 50%' });
      pb.appendChild(pf); ui.appendChild(pb); gsap.set(pb, { autoAlpha: 0 }); gsap.set(pf, { scaleX: 0 });
      show(pb, B.s - 0.3); tl.to(pf, { scaleX: 1, duration: B.e - B.s, ease: 'none' }, B.s); hide(pb, B.e + 0.1);
    }
  }
  const t2 = tag(ui, 'Test 2 / 6'); gsap.set(t2, { autoAlpha: 0 });
  show(t2, 0.1, 0.4); hide(t2, SC.s - 0.5); show(t2, W3, 0.4);

  // ------------------------------------------------------------ the stimulus canvas (big arm, scratch hand, ants)
  const { g } = canvas2d(stim);
  const BA = { a: 0 };
  const ANTS = [];
  { const r = ctx.rng('ants'); for (let i = 0; i < 5; i++) ANTS.push({ t0: ANT0 + [0, 0.9, 0.35, 1.5, 2.1][i], v: [-0.6, 0.45, -0.05, -0.45, 0.6][i] + (r() - 0.5) * 0.1, sp: [74, 66, 70, 62, 68][i], ph: r() * 6, u0: [0.06, 0.03, 0.0, 0.02, 0.0][i] }); }
  const handU = (t) => 0.475 - 0.175 * Math.cos(Math.PI * Math.max(0, t - S0) / STROKE);   // eased at the turns
  ctx.onFrame((t) => {
    g.clearRect(0, 0, 1920, 1080);
    if (BA.a <= 0.001) return;
    drawArm(g, BIG.x, BIG.y, { s: BIG.s, alpha: BA.a });
    // ants (w2 -> ants1)
    for (const A of ANTS) {
      if (t < A.t0) continue;
      const dt = t - A.t0, u = A.u0 + (A.sp * dt) / (760 * BIG.s);
      const v = A.v + 0.12 * Math.sin(dt * 1.1 + A.ph), dv = 0.12 * 1.1 * Math.cos(dt * 1.1 + A.ph);
      const p = armPoint(BIG.x, BIG.y, u, { s: BIG.s, v });
      drawAnt(g, p.x, p.y, { s: 1.4, dir: Math.atan2(dv * 66, A.sp), t: dt + A.ph, alpha: BA.a * sm(t, A.t0, A.t0 + 0.35) });
    }
    // the scratching hand: comes down before the first stroke, lifts away after the last
    const inA = sm(t, S0 - 0.55, S0 - 0.05), outA = 1 - sm(t, SEND, SEND + 0.5);
    const ha = inA * outA;
    if (ha > 0.001) {
      const u = t < S0 ? 0.3 : t > SEND ? handU(SEND) : handU(t);
      const p = armPoint(BIG.x, BIG.y, u, { s: BIG.s, v: -0.25 });
      const lift = (1 - inA) * 90 + (1 - outA) * 110;
      const phase = t >= S0 && t <= SEND ? Math.abs(Math.sin(Math.PI * (t - S0) / STROKE)) : 0;
      const hx = p.x + lift * 0.6, hy = p.y - lift;
      // faint motion lines beside the back of the hand (over the stage, not on the skin), stronger when moving fast
      const vel = t >= S0 && t <= SEND ? Math.sin(Math.PI * (t - S0) / STROKE) : 0;          // + = moving toward the elbow
      if (Math.abs(vel) > 0.15) {
        g.save(); g.globalAlpha = ha * BA.a * 0.55 * Math.min(1, Math.abs(vel)); g.strokeStyle = SHADE; g.lineWidth = 7; g.lineCap = 'round';
        const side = vel > 0 ? -1 : 1;              // trail behind the motion
        for (const [dy, L] of [[-210, 60], [-180, 84], [-150, 60]]) {
          const x0 = hx + side * 125, y0 = hy + dy;
          g.beginPath(); g.moveTo(x0, y0); g.lineTo(x0 + side * L, y0); g.stroke();
        }
        g.restore();
      }
      drawScratchHand(g, hx, hy, { s: 0.95, phase, alpha: ha * BA.a });
    }
  });
  tl.fromTo(BA, { a: 0 }, { a: 1, duration: 0.5, ease: 'none', immediateRender: false }, 0.1);
  tl.to(BA, { a: 0, duration: 0.4, ease: 'none' }, W3 - 0.1);
  for (let k = 0; S0 + k * STROKE < SEND - 0.05; k++) ctx.sfx('swish', S0 + k * STROKE + 0.05, { gain: 0.18, pitch: k % 2 ? -2 : 0, pan: k % 2 ? -0.15 : 0.15 });

  // ------------------------------------------------------------ w3: check your hands, count it
  const lobe = Lobe(world, { x: 560, y: 500, size: 320 }); lobe.idle(ctx, { amp: 7 }); lobe.look(0, 0.1);
  fx.in(tl, lobe, W3 + 0.05); ctx.sfx('pop', W3 + 0.1, { gain: 0.4 });
  lobe.lookTo(tl, cue('w3:hands'), 0, 1); lobe.blink(tl, cue('w3:move'));
  lobe.lookTo(tl, cue('w3:scratch') - 0.1, 0.9, -0.1); lobe.squint(tl, cue('w3:Count'), 0.5, 0.45);
  const ch = keyPhrase(world, 'Check your *hands*', { x: 960, y: 190, size: 96 }); fx.in(tl, ch, cue('w3:Check') - 0.1);
  const cc = countCard(world, { x: 1260, y: 480, tl, scale: 1.2 });
  fx.in(tl, cc.node, cue('w3:Did') - 0.1); ctx.sfx('pop', cue('w3:Did'), { gain: 0.35 });
  cc.highlight('scratches', cue('w3:scratch') - 0.1);
  const ci = keyPhrase(world, 'Count *it*', { x: 1260, y: 760, size: 100 }); fx.in(tl, ci, cue('w3:Count') - 0.12);
  ctx.sfx('ding', cue('w3:Count'), { gain: 0.3 });
  for (const n of [lobe, ch, cc.node, ci]) fx.out(tl, n, W4 - 0.3);

  // ------------------------------------------------------------ w4: the study in England (scratching vs tapping)
  const eng = mono('ENGLAND', 960, 120, C.cyan, 52); fx.in(tl, eng, cue('w4:England') - 0.15);
  const SCR = [{ x: 600, y: 330 }, { x: 1320, y: 330 }];
  const scr = SCR.map(({ x, y }) => { const n = card(world, { x, y, w: 540, h: 300, fill: '#141B3E', rim: 'rgba(120,140,255,.35)', radius: 26 }); gsap.set(n, { autoAlpha: 0 }); return n; });
  // the screens' contents live on a canvas above the cards
  const { g: g2 } = canvas2d(over);
  const SV = [{ a: 0 }, { a: 0 }];
  const MINI = { a: 0, x: 560, y: 420, s: 0.42, cross: 0 };    // w4b: the arm they saw, faint
  const PIC = [{ a: 0, k: 1 }, { a: 0, k: 1 }];               // w5 picture cards' contents
  const BR = { a: 0, touch: 0, plan: 0, boost: 0, scan: -1 };   // w6 glows on Lobe
  const MS = { a: 0, x: 1440, y: 360 };                       // w6 mini screen (scratch video)
  const miniArm = (gg, cx, cy, s, t, mode, alpha) => {           // a small arm being scratched (mode 0) or tapped (mode 1)
    const wx = cx - (760 - 340) * s / 2, wy = cy + (mode === 2 ? 20 : 70) * s;
    drawArm(gg, wx, wy, { s, alpha });
    if (mode === 0) {
      const u = 0.45 - 0.16 * Math.cos(Math.PI * t / 0.75), p = armPoint(wx, wy, u, { s, v: -0.25 });
      drawScratchHand(gg, p.x, p.y, { s: s * 1.05, phase: Math.abs(Math.sin(Math.PI * t / 0.75)), alpha });
    } else if (mode === 1) {
      const p = armPoint(wx, wy, 0.48, { s, v: -0.3 }), lift = Math.max(0, Math.sin(Math.PI * 2 * t / 1.1)) * 46 * s / 0.42;
      gg.save(); gg.globalAlpha *= alpha;
      softShadow(gg, p.x + 10, p.y + 8, 26, 12, 0.5 * (1 - lift / 60));
      gg.lineCap = 'round';
      const k = s / 0.42;
      for (const [dx, dy, col] of [[4, 5, SHADE], [0, 0, PAPER]]) {      // one index finger from a loose fist, upper right
        const x0 = p.x + dx, y0 = p.y - lift + dy;
        gg.strokeStyle = col; gg.lineWidth = 84 * k; gg.beginPath(); gg.moveTo(x0 + 66 * k, y0 - 132 * k); gg.lineTo(x0 + 100 * k, y0 - 180 * k); gg.stroke();
        gg.lineWidth = 28 * k; gg.beginPath(); gg.moveTo(x0, y0); gg.lineTo(x0 + 44 * k, y0 - 100 * k); gg.stroke();
      }
      gg.restore();
    }
  };
  const drawButterfly = (gg, x, y, t, alpha) => {
    const f = 0.75 + 0.25 * Math.cos(t * Math.PI * 2 * 0.6);    // slow wing beat (0.6 Hz, shape only)
    gg.save(); gg.globalAlpha *= alpha; gg.translate(x, y);
    softShadow(gg, 10, 90, 110, 18, 0.6);
    for (const m of [-1, 1]) {
      gg.save(); gg.scale(m * f, 1);
      gg.fillStyle = '#1C9CC4'; gg.beginPath(); gg.ellipse(56, -30, 62, 46, -0.5, 0, Math.PI * 2); gg.fill();
      gg.fillStyle = C.cyan; gg.beginPath(); gg.ellipse(52, -36, 58, 42, -0.5, 0, Math.PI * 2); gg.fill();
      gg.fillStyle = '#A3EFFF'; gg.beginPath(); gg.ellipse(44, 34, 40, 30, 0.5, 0, Math.PI * 2); gg.fill();
      gg.fillStyle = 'rgba(255,255,255,.35)'; gg.beginPath(); gg.ellipse(40, -50, 18, 10, -0.5, 0, Math.PI * 2); gg.fill();
      gg.restore();
    }
    gg.fillStyle = '#151A33'; gg.beginPath(); gg.roundRect(-8, -62, 16, 124, 8); gg.fill();
    gg.strokeStyle = '#151A33'; gg.lineWidth = 4; gg.lineCap = 'round';
    for (const m of [-1, 1]) { gg.beginPath(); gg.moveTo(0, -58); gg.quadraticCurveTo(m * 14, -88, m * 26, -96); gg.stroke(); }
    gg.restore();
  };
  ctx.onFrame((t) => {
    g2.clearRect(0, 0, 1920, 1080);
    SV.forEach((V, i) => { if (V.a > 0.001) { g2.save(); g2.beginPath(); g2.roundRect(SCR[i].x - 250, SCR[i].y - 135, 500, 270, 18); g2.clip(); miniArm(g2, SCR[i].x, SCR[i].y, 0.42, t, i, V.a); g2.restore(); } });
    if (MINI.a > 0.001) {
      miniArm(g2, MINI.x, MINI.y, MINI.s, 0, 2, MINI.a);
      if (MINI.cross > 0.001) {
        g2.save(); g2.globalAlpha = MINI.cross; g2.strokeStyle = C.cyan; g2.lineWidth = 16; g2.lineCap = 'round';
        const r = 120 * Math.min(1, MINI.cross * 1.4);
        g2.beginPath(); g2.moveTo(MINI.x - r, MINI.y - r * 0.8); g2.lineTo(MINI.x + r, MINI.y + r * 0.8); g2.moveTo(MINI.x + r, MINI.y - r * 0.8); g2.lineTo(MINI.x - r, MINI.y + r * 0.8); g2.stroke();
        g2.restore();
      }
    }
    if (PIC[0].a > 0.001) {      // ants on a hand
      g2.save(); g2.translate(600, 380); g2.scale(PIC[0].k, PIC[0].k); g2.translate(-600, -380);
      const wx = 516, wy = 400;
      drawArm(g2, wx, wy, { s: 0.4, alpha: PIC[0].a });
      [[-0.32, -0.3, 0], [-0.18, 0.35, 1.3], [0.1, -0.1, 2.4]].forEach(([u0, v, ph]) => {
        const p = u0 < 0 ? { x: wx + u0 * 340 * 0.4 * 1.6, y: wy + v * 40 } : armPoint(wx, wy, u0, { s: 0.4, v });
        drawAnt(g2, p.x + Math.sin(t * 0.7 + ph) * 6, p.y, { s: 0.95, dir: Math.PI + 0.3 * Math.sin(t * 0.7 + ph), t: t + ph, alpha: PIC[0].a });
      });
      g2.restore();
    }
    if (PIC[1].a > 0.001) drawButterfly(g2, 1320, 370, t, PIC[1].a);
    if (MS.a > 0.001) {
      g2.save(); g2.beginPath(); g2.roundRect(MS.x - 210, MS.y - 115, 420, 230, 16); g2.clip(); miniArm(g2, MS.x, MS.y, 0.34, t, 0, MS.a); g2.restore();
    }
    if (BR.a > 0.001) {
      const br = 0.85 + 0.15 * Math.sin(t * Math.PI * 2 * 0.5);
      for (const [x, k] of [[694, BR.plan], [832, BR.touch]]) {
        if (k <= 0.001) continue;
        const a = BR.a * k * br * (0.8 + 0.2 * BR.boost);
        drawGlow(g2, x, 362, (96 + 30 * BR.boost) * k, { alpha: a });
        drawGlow(g2, x, 362, (44 + 14 * BR.boost) * k, { alpha: a, color: '#FFE38A' });     // a brighter core
      }
      if (BR.scan >= 0 && BR.scan <= 1) {         // a cyan scan line passing down over the brain (position only)
        const y = 250 + BR.scan * 500, a = Math.sin(Math.PI * BR.scan) * 0.7;
        g2.save(); g2.globalAlpha = a; g2.fillStyle = C.cyan; g2.beginPath(); g2.roundRect(470, y - 3, 580, 6, 3); g2.fill(); g2.restore();
      }
    }
  });
  const sl = [mono('SCRATCHING', 600, 530), mono('TAPPING', 1320, 530)];
  fx.in(tl, scr[0], cue('w4:short') - 0.2); tl.to(SV[0], { a: 1, duration: 0.3 }, cue('w4:short'));
  fx.in(tl, sl[0], cue('w4:scratching') - 0.12); ctx.sfx('pop', cue('w4:short') - 0.1, { gain: 0.4 });
  fx.in(tl, scr[1], cue('w4:other') - 0.2); tl.to(SV[1], { a: 1, duration: 0.3 }, cue('w4:other'));
  fx.in(tl, sl[1], cue('w4:tapping') - 0.12); ctx.sfx('pop', cue('w4:other') - 0.1, { gain: 0.4, pitch: 2 });
  // the volunteer on a chair, seen from behind, between the screens
  const pawn = el('div', 'layer'); world.appendChild(pawn); pawn.style.transformOrigin = '960px 760px';
  const chairS = svgLayer(pawn);
  chairS.append(
    svg('rect', { x: 846, y: 852, width: 240, height: 26, rx: 10, fill: 'rgba(2,4,14,.35)' }),
    svg('rect', { x: 840, y: 842, width: 240, height: 26, rx: 10, fill: '#3A4580' }),
    svg('rect', { x: 860, y: 866, width: 18, height: 60, rx: 6, fill: '#2A3468' }),
    svg('rect', { x: 1042, y: 866, width: 18, height: 60, rx: 6, fill: '#2A3468' }),
  );
  figure(pawn, { x: 960, y: 750, size: 220, color: C.paper });
  const hand = el('div', 'abs', { left: '0px', top: '0px', width: '52px', height: '52px', borderRadius: '50%', background: '#E2DDD2', boxShadow: '4px 6px 0 rgba(2,4,14,.3)' });
  pawn.appendChild(hand); gsap.set(hand, { x: 1040 - 26, y: 800 - 26, autoAlpha: 0 });
  const ml = svgLayer(pawn);
  const mlG = svg('g', { fill: 'none', stroke: SHADE, 'stroke-width': 7, 'stroke-linecap': 'round' }, [
    svg('path', { d: 'M1040 650 Q1060 636 1076 644' }), svg('path', { d: 'M1054 684 Q1078 676 1092 688' }), svg('path', { d: 'M1046 616 Q1060 600 1074 602' }),
  ]);
  ml.appendChild(mlG); gsap.set(mlG, { autoAlpha: 0 });
  gsap.set(pawn, { autoAlpha: 0, y: -60 });
  tl.fromTo(pawn, { autoAlpha: 0, y: -20 }, { autoAlpha: 1, y: -60, duration: 0.4, ease: 'back.out(1.6)', immediateRender: false }, cue('w4:volunteers') - 0.15);
  ctx.sfx('pop', cue('w4:volunteers') - 0.1, { gain: 0.35 });
  // itch bars under the screens
  const barS = svgLayer(world);
  const b0 = svg('rect', { x: 560, y: 600, width: 80, height: 0, rx: 14, fill: C.coral });
  const b1 = svg('rect', { x: 1280, y: 600, width: 80, height: 0, rx: 14, fill: C.paper });
  const base = svg('g', { fill: 'rgba(244,241,234,.18)' }, [svg('rect', { x: 500, y: 800, width: 200, height: 6, rx: 3 }), svg('rect', { x: 1220, y: 800, width: 200, height: 6, rx: 3 })]);
  barS.append(base, b0, b1); gsap.set(base, { autoAlpha: 0 });
  const itl = mono('ITCH', 770, 720, C.paper, 48);
  tl.to(base, { autoAlpha: 1, duration: 0.3 }, cue('w4:made') - 0.4);
  tl.fromTo(b0, { attr: { y: 800, height: 0 } }, { attr: { y: 610, height: 190 }, duration: 0.7, ease: 'power3.out', immediateRender: false }, cue('w4:made') - 0.1);
  tl.fromTo(b1, { attr: { y: 800, height: 0 } }, { attr: { y: 740, height: 60 }, duration: 0.7, ease: 'power3.out', immediateRender: false }, cue('w4:made') + 0.15);
  ctx.sfx('rise', cue('w4:made') - 0.1, { gain: 0.3 });
  // 2 in 3 scratched: the pawn's hand goes to its head
  const two = keyPhrase(world, '*2* *in* *3* scratched', { x: 960, y: 905, size: 76 });
  fx.in(tl, two, cue('w4:two') - 0.15); ctx.sfx('ding', cue('w4:two'), { gain: 0.35 });
  tl.to(itl, { autoAlpha: 0, duration: 0.2 }, cue('w4:two') - 0.3);
  fx.in(tl, itl, cue('w4:itchier') - 0.1);
  tl.to(hand, { autoAlpha: 1, duration: 0.2 }, cue('w4:two') - 0.4);
  tl.to(hand, { x: 1000 - 26, y: 684 - 26, duration: 0.45, ease: 'power3.inOut' }, cue('w4:two') - 0.2);
  tl.to(mlG, { autoAlpha: 1, duration: 0.2 }, cue('w4:scratched') - 0.1);
  // the hand scratches (small position wobble) whenever it is on the head
  const ON = [[cue('w4:scratched') - 0.1, W4B - 0.4], [cue('w4b:scratched') - 0.05, cue('w4b:spread') + 0.4]];
  ctx.onFrame((t) => {
    const on = ON.some(([a, b]) => t >= a && t <= b);
    gsap.set(hand, { xPercent: on ? 22 * Math.sin(t * Math.PI * 2 * 2.2) : 0 });
  });
  tl.to(mlG, { autoAlpha: 0, duration: 0.2 }, W4B - 0.4);
  tl.to(hand, { x: 1040 - 26, y: 800 - 26, duration: 0.4, ease: 'power3.inOut' }, W4B - 0.4);
  for (const n of [eng, ...scr, ...sl, itl, two]) fx.out(tl, n, W4B - 0.3);
  tl.to([b0, b1, base], { autoAlpha: 0, duration: 0.25 }, W4B - 0.3);
  tl.to(SV, { a: 0, duration: 0.25 }, W4B - 0.3);

  // ------------------------------------------------------------ w4b: not the arm, their own head and hair
  tl.to(pawn, { x: 300, y: -170, scale: 1.3, duration: 0.7, ease: 'power3.inOut' }, W4B - 0.2);   // pawn centre -> (1260, 590)
  const odd = keyPhrase(world, 'The *odd* part', { x: 960, y: 170, size: 96 });
  fx.in(tl, odd, cue('w4b:odd') - 0.15); fx.out(tl, odd, cue('w4b:They') - 0.25);
  tl.fromTo(MINI, { a: 0 }, { a: 0.5, duration: 0.4, ease: 'none', immediateRender: false }, cue('w4b:They') - 0.2);
  tl.to(MINI, { cross: 1, duration: 0.25, ease: 'power3.out' }, cue('w4b:arm') - 0.15); ctx.sfx('thud', cue('w4b:arm'), { gain: 0.4 });
  const nta = mono('NOT THE ARM', 560, 620, C.cyan, 56); fx.in(tl, nta, cue('w4b:arm') - 0.1);
  tl.to(hand, { x: 1000 - 26, y: 684 - 26, duration: 0.45, ease: 'power3.inOut' }, cue('w4b:scratched') - 0.4);
  tl.to(mlG, { autoAlpha: 1, duration: 0.2 }, cue('w4b:scratched'));
  const hh = mono('HEAD AND HAIR', 1260, 270, C.cyan, 56); fx.in(tl, hh, cue('w4b:head') - 0.12);
  ctx.sfx('pop', cue('w4b:head') - 0.08, { gain: 0.35 });
  const spr = keyPhrase(world, 'The itch *spread*', { x: 960, y: 880, size: 92 });
  fx.in(tl, spr, cue('w4b:spread') - 0.15);
  for (const n of [nta, hh, spr, pawn]) fx.out(tl, n, W5 - 0.3);
  tl.to(MINI, { a: 0, cross: 0, duration: 0.25 }, W5 - 0.3);

  // ------------------------------------------------------------ w5: still pictures (ants on a hand vs butterflies)
  const p30 = mono('30 PEOPLE', 960, 120, C.cyan, 52); fx.in(tl, p30, cue('w5:thirty') - 0.15);
  const pc = [{ x: 600, y: 380 }, { x: 1320, y: 380 }].map(({ x, y }) => { const n = card(world, { x, y, w: 500, h: 340, fill: '#141B3E', rim: 'rgba(120,140,255,.35)', radius: 26 }); gsap.set(n, { autoAlpha: 0 }); return n; });
  const pl = [mono('ANTS ON A HAND', 600, 600, C.cyan, 52), mono('BUTTERFLIES', 1320, 600, C.cyan, 52)];
  fx.in(tl, pc[0], cue('w5:looked') - 0.2); tl.to(PIC[0], { a: 1, duration: 0.3 }, cue('w5:looked'));
  fx.in(tl, pc[1], cue('w5:pictures') - 0.2); tl.to(PIC[1], { a: 1, duration: 0.3 }, cue('w5:pictures'));
  ctx.sfx('pop', cue('w5:looked') - 0.15, { gain: 0.35 }); ctx.sfx('pop', cue('w5:pictures') - 0.15, { gain: 0.35, pitch: 2 });
  fx.in(tl, pl[0], cue('w5:ants') - 0.15); fx.pulse(tl, pc[0], cue('w5:ants') - 0.1, { scale: 1.05 });
  fx.in(tl, pl[1], cue('w5:butterflies') - 0.15);
  tl.to(PIC[0], { k: 1.05, duration: 0.16, yoyo: true, repeat: 1 }, cue('w5:ants') - 0.1);
  // itch bars + small scratching-hand icons under each picture
  const bs = svgLayer(world);
  const hb = [svg('rect', { x: 400, y: 680, width: 0, height: 44, rx: 22, fill: C.coral }), svg('rect', { x: 1120, y: 680, width: 0, height: 44, rx: 22, fill: C.paper })];
  const tr = [svg('rect', { x: 400, y: 680, width: 400, height: 44, rx: 22, fill: 'rgba(244,241,234,.12)' }), svg('rect', { x: 1120, y: 680, width: 400, height: 44, rx: 22, fill: 'rgba(244,241,234,.12)' })];
  bs.append(...tr, ...hb); gsap.set(tr, { autoAlpha: 0 });
  tl.to(tr, { autoAlpha: 1, duration: 0.3 }, cue('w5:made') - 0.3);
  tl.fromTo(hb[0], { attr: { width: 0 } }, { attr: { width: 360 }, duration: 0.8, ease: 'power3.out', immediateRender: false }, cue('w5:itchier') - 0.15);
  tl.fromTo(hb[1], { attr: { width: 0 } }, { attr: { width: 90 }, duration: 0.6, ease: 'power3.out', immediateRender: false }, cue('w5:calm') - 0.15);
  ctx.sfx('rise', cue('w5:itchier') - 0.15, { gain: 0.3 });
  const icons = el('div', 'layer'); world.appendChild(icons);
  ctx.sfx('tick', cue('w5:scratch') - 0.1, { gain: 0.3 });
  for (const n of [p30, ...pc, ...pl, icons]) fx.out(tl, n, W6 - 0.3);
  tl.to([...hb, ...tr], { autoAlpha: 0, duration: 0.25 }, W6 - 0.3);
  tl.to(PIC, { a: 0, duration: 0.25 }, W6 - 0.3);

  // ------------------------------------------------------------ w6: the brain scan
  const big = Lobe(world, { x: 760, y: 500, size: 440 }); big.idle(ctx, { amp: 5, speed: 1.2 }); big.look(0.8, 0);
  fx.in(tl, big, W6 - 0.1); ctx.sfx('whoosh', W6 - 0.2, { gain: 0.35 });
  tl.set(BR, { a: 1 }, W6);
  tl.fromTo(BR, { scan: 0 }, { scan: 1, duration: 0.9, ease: 'power1.inOut', immediateRender: false }, cue('w6:scanned') - 0.1);
  tl.fromTo(BR, { scan: 0 }, { scan: 1, duration: 0.9, ease: 'power1.inOut', immediateRender: false }, cue('w6:scanned') + 0.9);
  tl.set(BR, { scan: -1 }, cue('w6:scanned') + 1.85);
  // the scratch video they watched
  const msc = card(world, { x: 1440, y: 360, w: 460, h: 270, fill: '#141B3E', rim: 'rgba(120,140,255,.35)', radius: 24 }); gsap.set(msc, { autoAlpha: 0 });
  fx.in(tl, msc, cue('w6:watched') - 0.2); tl.to(MS, { a: 1, duration: 0.3 }, cue('w6:watched'));
  big.lookTo(tl, cue('w6:watched'), 1, -0.3);
  tl.to(BR, { touch: 1, duration: 0.45, ease: 'back.out(2)' }, cue('w6:touch') - 0.15);
  tl.to(BR, { plan: 1, duration: 0.45, ease: 'back.out(2)' }, cue('w6:movements') - 0.2);
  ctx.sfx('shimmer', cue('w6:touch') - 0.1, { gain: 0.25 }); ctx.sfx('shimmer', cue('w6:movements') - 0.1, { gain: 0.25, pitch: 3 });
  const lt = mono('TOUCH', 1010, 200, C.cyan, 54), lp = mono('MOVEMENT PLANNING', 480, 200, C.cyan, 54);
  fx.in(tl, lt, cue('w6:touch') - 0.1); fx.in(tl, lp, cue('w6:movements') - 0.1);
  big.blink(tl, cue('w6:active') + 0.2);
  // itch meter rises with the glow
  fx.out(tl, msc, cue('w6:itchier') - 0.3); tl.to(MS, { a: 0, duration: 0.25 }, cue('w6:itchier') - 0.3);
  const mtr = svgLayer(world);
  const mt = svg('rect', { x: 1410, y: 330, width: 64, height: 400, rx: 32, fill: 'rgba(244,241,234,.14)' });
  const mf = svg('rect', { x: 1410, y: 730, width: 64, height: 0, rx: 32, fill: C.coral });
  mtr.append(mt, mf); gsap.set([mt], { autoAlpha: 0 });
  const il = mono('ITCH', 1442, 790, C.paper, 52);
  tl.to(mt, { autoAlpha: 1, duration: 0.3 }, cue('w6:itchier') - 0.2); fx.in(tl, il, cue('w6:itchier') - 0.1);
  tl.fromTo(mf, { attr: { y: 730, height: 0 } }, { attr: { y: 610, height: 120 }, duration: 0.6, ease: 'power2.out', immediateRender: false }, cue('w6:felt') - 0.2);
  tl.to(mf, { attr: { y: 380, height: 350 }, duration: 1.2, ease: 'power2.inOut' }, cue('w6:more#2') - 0.2);
  tl.to(BR, { boost: 1, duration: 1.2, ease: 'power2.inOut' }, cue('w6:more#2') - 0.2);
  ctx.sfx('rise', cue('w6:more#2') - 0.2, { gain: 0.3 });
  big.lookTo(tl, cue('w6:felt'), 1, 0.1);
  big.lookTo(tl, cue('w6:Seeing') - 0.1, 0.2, 0.2); big.squint(tl, cue('w6:small'), 0.9, 0.4);
  const reh = keyPhrase(world, 'A small *rehearsal*', { x: 960, y: 885, size: 96 });
  fx.in(tl, reh, cue('w6:small') - 0.15); ctx.sfx('pop', cue('w6:small') - 0.1, { gain: 0.4 });
  for (const n of [lt, lp, il, reh]) fx.out(tl, n, W7 - 0.3);
  tl.to([mt, mf], { autoAlpha: 0, duration: 0.25 }, W7 - 0.3);
  tl.to(BR, { a: 0, duration: 0.25 }, W7 - 0.3);
  tl.to(big, { x: 560, scale: 320 / 440, duration: 0.6, ease: 'power3.inOut' }, W7 - 0.3);

  // ------------------------------------------------------------ w7: still zero?
  const cc2 = countCard(world, { x: 1260, y: 470, tl, scale: 1.25 });
  fx.in(tl, cc2.node, W7 - 0.05); ctx.sfx('pop', W7, { gain: 0.35 });
  cc2.highlight('scratches', cue('w7:count') - 0.1);
  const sz = keyPhrase(world, 'Still *zero*?', { x: 1260, y: 220, size: 100 });
  fx.in(tl, sz, cue('w7:zero') - 0.15);
  big.lookTo(tl, W7, 0.9, -0.2);
  // shrug with the eyes: up-left, up-right, half-lidded
  big.lookTo(tl, cue('w7:might') - 0.1, -0.6, -0.8, 0.2); big.lookTo(tl, cue('w7:one') , 0.6, -0.8, 0.25);
  tl.to(big.state, { lid: 0.35, duration: 0.2, onUpdate: big.apply }, cue('w7:barely') - 0.1);
  tl.to(big.state, { lid: 0, duration: 0.2, onUpdate: big.apply }, cue('w7:They') - 0.05);
  big.lookTo(tl, cue('w7:They'), 0, 0); big.blink(tl, cue('w7:exist') + 0.1);
  const ex = keyPhrase(world, 'They *exist*', { x: 1260, y: 740, size: 90 });
  fx.in(tl, ex, cue('w7:They') - 0.12); fx.out(tl, ex, cue('w7:Keep') - 0.25);
  const kc = keyPhrase(world, 'Keep *counting*', { x: 1260, y: 740, size: 90 });
  fx.in(tl, kc, cue('w7:Keep') - 0.1); cc2.highlight('scratches', cue('w7:counting') - 0.1);
  big.lookTo(tl, cue('w7:Keep'), 0.9, 0);
  for (const n of [cc2.node, sz, kc]) fx.out(tl, n, W8 - 0.3);

  // ------------------------------------------------------------ w8: just your hands
  const { g: g3 } = canvas2d(over);
  const PH = { a: 0, dy: 80 };
  ctx.onFrame(() => { g3.clearRect(0, 0, 1920, 1080); if (PH.a > 0.001) drawPalms(g3, 1280, 520 + PH.dy, { s: 0.55, alpha: PH.a }); });
  const nt = keyPhrase(world, 'No *pictures*', { x: 1280, y: 220, size: 96 });
  fx.in(tl, nt, cue('w8:pictures') - 0.15);
  tl.fromTo(PH, { a: 0, dy: 80 }, { a: 1, dy: 0, duration: 0.5, ease: 'back.out(1.4)', immediateRender: false }, cue('w8:Just') - 0.3);
  ctx.sfx('swish', cue('w8:Just') - 0.3, { gain: 0.4 });
  fx.out(tl, nt, cue('w8:Just') - 0.3);
  const jh = keyPhrase(world, 'Just your *hands*', { x: 1280, y: 220, size: 96 });
  fx.in(tl, jh, cue('w8:Just') - 0.1);
  big.lookTo(tl, cue('w8:Just') - 0.1, 1, 0.5); big.surprise(tl, cue('w8:hands'), 0.5);
}
