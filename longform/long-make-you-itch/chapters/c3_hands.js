// Chapter 3 (Test 3 / 6): look at your hands. s1 palms up on a table; s2 -> dot1 a still panel with one sun dot;
// s2b -> look1 the palms alone on the panel; s3 what you felt (glows at the fingertips, a pulse ring, warmth, an itch
// spark; DOT vs HANDS); s4 the density map (felt: sun dots; touch sensors: cyan dots); s5 the gate on the nerve and the
// attention spotlight, then the fridge hum; s6 an eye on a hand: stronger / or weaker; s7 some people rarely feel them;
// s8 attention changes what you feel, a pin (bridge to c4). Everything timed from cues; canvas drawing is a pure
// function of t (lib/hands.js).
import { C, el, svg } from '/engine/js/core.js';
import { background, label, keyPhrase, tag, card, Lobe, fx, svgLayer, stageColors, stageProgress, canvas2d, headline } from '/engine/js/kit.js';
import { drawPalms, drawPalm, palmPoints, handPoints, drawGlow, HAND } from './lib/hands.js';

const TAU = Math.PI * 2;
const sm = (t, a, b) => { const u = Math.min(1, Math.max(0, (t - a) / (b - a))); return u * u * (3 - 2 * u); };

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx);
  const back = ctx.layer('back', 4), calm = ctx.layer('calm', 5), stim = ctx.layer('stim', 8), world = ctx.layer('world', 10), ui = ctx.layer('ui', 20);
  for (const l of [back, calm, stim, world, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);
  const show = (n, at, d = 0.3) => tl.fromTo(n, { autoAlpha: 0 }, { autoAlpha: 1, duration: d, ease: 'none', immediateRender: false }, at);
  const hide = (n, at, d = 0.3) => tl.fromTo(n, { autoAlpha: 1 }, { autoAlpha: 0, duration: d, ease: 'none', immediateRender: false }, at);
  const lab = (txt, x, y, color = C.cyan, size = 56) => { const n = label(world, txt, { x, y, size, color, cls: 't-mono' }); gsap.set(n, { autoAlpha: 0 }); return n; };

  // ------------------------------------------------------------ anchors
  const S2 = ctx.beat('s2'), D1 = ctx.beat('dot1'), S2B = ctx.beat('s2b'), L1 = ctx.beat('look1');
  const S3 = cue('s3'), S4 = cue('s4'), S5 = cue('s5'), S6 = cue('s6'), S7 = cue('s7'), S8 = cue('s8');
  const PIN = cue('s2:look#2') - 0.45;          // the still panel comes in ("Look at the yellow dot")
  const POUT = S3 - 0.2;                         // and goes out with "What do you feel?"
  const DIFF = cue('s3:different') - 0.3;
  const OPEN = cue('s5:attention');              // the gate opens
  const HUM = cue('s5:hum') - 0.45;              // nerve scene out, fridge in

  // ------------------------------------------------------------ still panel + progress bars (the holds)
  {
    const sc = stageColors(stageProgress(ctx, ctx.T0 + PIN));
    const p = el('div', 'layer', { background: `radial-gradient(1500px 1000px at 50% 42%, ${sc.ink3} 0%, ${sc.ink2} 40%, ${sc.ink} 80%)` });
    p.appendChild(el('div', 'layer', { background: `radial-gradient(95% 95% at 50% 46%, transparent 52%, color-mix(in srgb, ${sc.ink0} 78%, transparent) 100%)` }));
    calm.appendChild(p); gsap.set(p, { autoAlpha: 0 }); show(p, PIN, 0.6); hide(p, POUT, 0.6);
  }
  const bar = (s, e) => {
    const pb = el('div', 'abs', { left: '760px', top: '1004px', width: '400px', height: '6px', borderRadius: '3px', background: 'rgba(244,241,234,.12)' });
    const pf = el('div', 'abs', { left: 0, top: 0, width: '400px', height: '6px', borderRadius: '3px', background: 'rgba(255,210,63,.55)', transformOrigin: '0 50%' });
    pb.appendChild(pf); ui.appendChild(pb); gsap.set(pb, { autoAlpha: 0 }); gsap.set(pf, { scaleX: 0 });
    show(pb, s - 0.3); tl.to(pf, { scaleX: 1, duration: e - s, ease: 'none' }, s); hide(pb, e + 0.1);
  };
  bar(D1.s, D1.e); bar(L1.s, L1.e);

  // ------------------------------------------------------------ tag
  const tg = tag(ui, 'Test 3 / 6'); gsap.set(tg, { autoAlpha: 0 });
  show(tg, 0.2, 0.4); hide(tg, PIN - 0.1); show(tg, S3 + 0.2, 0.4);

  // ------------------------------------------------------------ canvas state
  const { g } = canvas2d(stim);
  const PL = { a: 0, y: 700, s: 1.0 };                         // the big palms (s1, s2b-s3)
  const GL = { tingle: 0, pulse: 0, warm: 0, itch: 0 };       // s3 feelings
  const DOT = { a: 0, k: 1 };                                  // the fixation dot
  const MINI = { a: 0 };                                       // s3 "HANDS" mini card
  const MAP = { a: 0, felt: -1, sens: -1 };                    // s4 density maps (start times)
  const NV = { a: 0, cone: 0, gate: 0 };                       // s5 nerve, gate, spotlight
  const EYE = { a: 0, glow: 0.55 };                            // s6 hand glow
  const PS = { a: 0 };                                         // s8 small palms, nothing touching them

  // s4: deterministic density samples in hand px (denser toward the fingertips)
  const sample = (seed, perFinger, palmN) => {
    const r = ctx.rng(seed), out = [];
    for (const f of [HAND.THUMB, ...HAND.FINGERS]) {
      const [bx, by, ang, len, w] = f, n = f === HAND.THUMB ? Math.round(perFinger * 0.8) : perFinger;
      for (let i = 0; i < n; i++) {
        const u = Math.pow(r(), 1 / 2.6), along = u * (len - w * 0.28), side = (r() - 0.5) * w * 0.66;
        out.push({ x: bx + Math.sin(ang) * along + Math.cos(ang) * side, y: by - Math.cos(ang) * along + Math.sin(ang) * side, o: r() });
      }
    }
    for (let i = 0; i < palmN; i++) { const a = r() * TAU, rr = Math.sqrt(r()); out.push({ x: 8 + Math.cos(a) * 82 * rr, y: -4 + Math.sin(a) * 86 * rr, o: r() }); }
    return out;
  };
  const FELT = sample('felt', 20, 9), SENS = sample('sens', 34, 16);
  const MAPL = { x: 640, y: 690, s: 1.0 }, MAPR = { x: 1280, y: 690, s: 1.0 };
  const drawMap = (pts, H, side, t0, t, color, r) => {
    if (t0 < 0 || t < t0) return;
    const m = side === 'L' ? 1 : -1;
    g.fillStyle = color;
    for (const p of pts) {
      const ta = t0 + p.o * 1.6, k = Math.min(1, Math.max(0, (t - ta) / 0.22));
      if (k <= 0) continue;
      const sc = k < 1 ? 1 + 0.4 * Math.sin(k * Math.PI) : 1;
      g.globalAlpha = MAP.a * Math.min(1, k * 1.5);
      g.beginPath(); g.arc(H.x + p.x * H.s * m, H.y + p.y * H.s, r * sc * k, 0, TAU); g.fill();
    }
    g.globalAlpha = 1;
  };

  // s5: the nerve line, gate, dots
  const NX0 = 455, NX1 = 1430, NY = 600, GX = 960, SPD = 250, DT = 0.32, TS = S5 - 2.5;
  const spark = (x, y, r, a) => {                                // 4-point star (coral), no flashing
    g.save(); g.globalAlpha *= a; g.fillStyle = C.coral; g.beginPath();
    for (let i = 0; i < 8; i++) { const ang = i * Math.PI / 4 - Math.PI / 2, rr = i % 2 ? r * 0.32 : r; g.lineTo(x + Math.cos(ang) * rr, y + Math.sin(ang) * rr); }
    g.closePath(); g.fill(); g.restore();
  };

  ctx.onFrame((t) => {
    g.clearRect(0, 0, 1920, 1080);
    // the fixation dot
    if (DOT.a > 0.001) {
      const k = DOT.k * (1 + 0.04 * Math.sin(TAU * 0.25 * (t - D1.s)));
      drawGlow(g, 966, 552, 70 * k, 0.55 * DOT.a, '#02040E');
      g.save(); g.globalAlpha = DOT.a; g.fillStyle = C.sun; g.beginPath(); g.arc(960, 540, 34 * k, 0, TAU); g.fill(); g.restore();
    }
    // the big palms + s3 feelings
    if (PL.a > 0.001) {
      const s = PL.s, y = PL.y, P = palmPoints(960, y, { s }), glow = [];
      const breath = 0.8 + 0.2 * Math.sin(TAU * 0.45 * t);
      if (GL.tingle > 0) for (const h of [P.L, P.R]) for (const p of h.tips) glow.push({ x: p.x, y: p.y, r: 44 * s, a: GL.tingle * breath });
      if (GL.warm > 0) for (const h of [P.L, P.R]) glow.push({ x: h.palm.x, y: h.palm.y, r: 170 * s, a: 0.6 * GL.warm * (0.85 + 0.15 * Math.sin(TAU * 0.4 * t)), color: C.coral });
      drawPalms(g, 960, y, { s, alpha: PL.a, glow });
      if (GL.pulse > 0) {                                        // one slow pulse ring (0.9 Hz) at the right middle fingertip
        const p = P.R.tips[2], ph = ((t - cue('s3:pulse')) * 0.9) % 1, u = ph < 0 ? ph + 1 : ph;
        g.save(); g.globalAlpha = PL.a * GL.pulse * (1 - u) * 0.9; g.strokeStyle = C.sun; g.lineWidth = 6;
        g.beginPath(); g.arc(p.x, p.y, (26 + 50 * u) * s, 0, TAU); g.stroke(); g.restore();
        drawGlow(g, p.x, p.y, 40 * s, PL.a * GL.pulse * 0.7);
      }
      if (GL.itch > 0) {
        const p = P.L.palm, k = 1 + 0.12 * Math.sin(TAU * 0.6 * t);
        drawGlow(g, p.x - 30 * s, p.y - 40 * s, 60 * s, 0.5 * GL.itch * PL.a, C.coral);
        spark(p.x - 30 * s, p.y - 40 * s, 30 * s * k * GL.itch, PL.a);
      }
    }
    // s3 mini card: small palms
    if (MINI.a > 0.001) drawPalms(g, 1280, 520, { s: 0.36, alpha: MINI.a });
    // s4 density maps
    if (MAP.a > 0.001) {
      drawPalm(g, MAPL.x, MAPL.y, { s: MAPL.s, side: 'L', alpha: MAP.a });
      drawMap(FELT, MAPL, 'L', MAP.felt, t, C.sun, 8);
      if (MAP.sens >= 0 && t >= MAP.sens - 0.4) {
        g.save(); g.globalAlpha = sm(t, MAP.sens - 0.4, MAP.sens); drawPalm(g, MAPR.x, MAPR.y, { s: MAPR.s, side: 'R', alpha: MAP.a }); g.restore();
        drawMap(SENS, MAPR, 'R', MAP.sens, t, C.cyan, 5);
      }
    }
    // s5 nerve + gate + travelling signals + attention spotlight
    if (NV.a > 0.001) {
      g.save(); g.globalAlpha = NV.a;
      if (NV.cone > 0) {                                         // soft sun spotlight from Lobe to the hand
        g.save(); g.globalAlpha = NV.a * NV.cone * 0.16; g.fillStyle = C.sun;
        g.beginPath(); g.moveTo(1500, 520); g.lineTo(330, 300); g.lineTo(330, 860); g.closePath(); g.fill(); g.restore();
        drawGlow(g, 330, 560, 330, 0.4 * NV.cone * NV.a);
      }
      drawPalm(g, 330, 640, { s: 0.72, side: 'R' });
      g.strokeStyle = 'rgba(244,241,234,0.2)'; g.lineWidth = 12; g.lineCap = 'round';
      g.beginPath(); g.moveTo(NX0, NY); g.lineTo(NX1, NY); g.stroke();
      // signals
      const n0 = Math.max(0, Math.floor((t - TS - (NX1 - NX0) / SPD) / DT)), n1 = Math.floor((t - TS) / DT);
      const sig = (ti, pass) => {
        const x = NX0 + (t - ti) * SPD; if (x < NX0 || x > NX1) return;
        let a = sm(x, NX0, NX0 + 40) * (1 - sm(x, NX1 - 70, NX1));
        if (!pass) { if (x > GX - 20) return; a *= 1 - sm(x, GX - 150, GX - 20); }
        g.globalAlpha = NV.a * a; g.fillStyle = C.sun; g.beginPath(); g.arc(x, NY, 11, 0, TAU); g.fill();
      };
      for (let i = n0; i <= n1; i++) {
        const ti = TS + i * DT, ta = ti + (GX - NX0) / SPD;
        sig(ti, ta >= OPEN || i % 4 === 0);
        if (ta >= OPEN) sig(ti + DT / 2, true);                  // twice as many once attention is on
      }
      g.globalAlpha = NV.a;
      // the gate: a post and a bar that lifts when attention arrives
      g.fillStyle = 'rgba(2,4,14,0.35)'; g.beginPath(); g.roundRect(GX - 6, NY - 84 - 140 * NV.gate + 10, 24, 168, 12); g.fill();
      g.fillStyle = '#CFC9BC'; g.beginPath(); g.roundRect(GX - 12, NY - 84 - 140 * NV.gate, 24, 168, 12); g.fill();
      g.fillStyle = C.paper; g.beginPath(); g.roundRect(GX - 12, NY - 84 - 140 * NV.gate, 12, 168, [12, 0, 0, 12]); g.fill();
      g.restore();
    }
    // s8 small palms with soft tingles
    if (PS.a > 0.001) {
      const P = palmPoints(1360, 680, { s: 0.6 }), b = 0.75 + 0.25 * Math.sin(TAU * 0.45 * t);
      drawPalms(g, 1360, 680, { s: 0.6, alpha: PS.a, glow: [...P.L.tips, ...P.R.tips].map((p) => ({ x: p.x, y: p.y, r: 44, a: b })) });
    }
    // s6 eye on a hand
    if (EYE.a > 0.001) {
      drawPalm(g, 1240, 660, { s: 0.82, side: 'R', alpha: EYE.a });
      const k = 0.92 + 0.08 * Math.sin(TAU * 0.5 * t);
      drawGlow(g, 1240, 650, 260 * EYE.glow * k, Math.min(1, EYE.glow) * 0.85 * EYE.a);
    }
  });

  // ------------------------------------------------------------ s1: palms up on a table
  const table = card(back, { x: 960, y: 800, w: 1500, h: 760, fill: '#1C2550', rim: 'rgba(120,140,255,.3)' });
  gsap.set(table, { autoAlpha: 0 }); fx.in(tl, table, 0.15, { from: 0.96, y: 40 }); fx.out(tl, table, cue('s2:look') - 0.1);
  tl.fromTo(PL, { a: 0, y: 860 }, { a: 1, y: 700, duration: 0.6, ease: 'back.out(1.3)', immediateRender: false }, cue('s1:hands') - 0.4);
  ctx.sfx('swish', cue('s1:hands') - 0.3, { gain: 0.35 });
  const pu = lab('PALMS UP', 960, 200);
  fx.in(tl, pu, cue('s1:palms') - 0.15); fx.out(tl, pu, cue('s2:look') - 0.2);
  tl.to(PL, { y: 712, duration: 0.5, ease: 'power2.inOut', yoyo: true, repeat: 1 }, cue('s1:relax') - 0.1);
  const lobe1 = Lobe(world, { x: 1700, y: 300, size: 170 }); lobe1.idle(ctx, { amp: 5 }); lobe1.look(-0.9, 0.6);
  fx.in(tl, lobe1, cue('s1:palms') - 0.2); lobe1.blink(tl, cue('s1:relax')); lobe1.lookTo(tl, cue('s2:look') - 0.2, -0.2, -0.2);
  fx.out(tl, lobe1, PIN - 0.3);
  const dl = lab("DON'T LOOK AT THEM", 960, 200);
  fx.in(tl, dl, cue('s2:look') - 0.15); fx.out(tl, dl, PIN);
  tl.to(PL, { a: 0, y: 980, duration: 0.5, ease: 'power2.in' }, cue('s2:look') - 0.1);

  // ------------------------------------------------------------ s2 -> dot1: the dot
  tl.fromTo(DOT, { a: 0, k: 0.6 }, { a: 1, k: 1, duration: 0.45, ease: 'back.out(1.6)', immediateRender: false }, cue('s2:yellow') - 0.25);
  ctx.sfx('pop', cue('s2:yellow') - 0.2, { gain: 0.3 });
  const la = label(world, 'LOOK AT THE DOT', { x: 960, y: 300, size: 52, color: C.cyan, cls: 't-mono' }); gsap.set(la, { autoAlpha: 0 });
  show(la, cue('s2:dot') - 0.1); hide(la, D1.s + 2, 0.6);
  tl.to(DOT, { a: 0, duration: 0.5, ease: 'none' }, S2B.s);

  // ------------------------------------------------------------ s2b -> look1: only your hands
  tl.set(PL, { y: 640, s: 1.1 }, S2B.s);
  tl.fromTo(PL, { a: 0 }, { a: 1, duration: 0.7, ease: 'none', immediateRender: false }, cue('s2b:down') - 0.2);
  const oh = label(world, 'ONLY YOUR HANDS', { x: 960, y: 150, size: 52, color: C.cyan, cls: 't-mono' }); gsap.set(oh, { autoAlpha: 0 });
  show(oh, cue('s2b:Only') - 0.1); hide(oh, L1.s + 2, 0.6);

  // ------------------------------------------------------------ s3: what did you feel?
  const fl = [['A TINGLE?', 's3:tingle', 's3:pulse'], ['A PULSE?', 's3:pulse', 's3:Warmth'], ['WARMTH?', 's3:Warmth', 's3:itch'], ['AN ITCH?', 's3:itch', 's3:different']];
  for (const [txt, a, b] of fl) { const n = lab(txt, 960, 170); fx.in(tl, n, cue(a) - 0.15, { dur: 0.3 }); fx.out(tl, n, cue(b) - 0.3); }
  tl.to(GL, { tingle: 1, duration: 0.6, ease: 'none' }, cue('s3:tingle') - 0.1);
  ctx.sfx('shimmer', cue('s3:tingle') - 0.1, { gain: 0.25 });
  tl.to(GL, { tingle: 0.35, duration: 0.5, ease: 'none' }, cue('s3:pulse') - 0.1);
  tl.to(GL, { pulse: 1, duration: 0.3, ease: 'none' }, cue('s3:pulse') - 0.1);
  tl.to(GL, { pulse: 0, duration: 0.4, ease: 'none' }, cue('s3:Warmth') - 0.2);
  tl.to(GL, { warm: 1, duration: 0.7, ease: 'none' }, cue('s3:Warmth') - 0.15);
  tl.to(GL, { warm: 0.3, duration: 0.5, ease: 'none' }, cue('s3:itch') - 0.3);
  tl.fromTo(GL, { itch: 0 }, { itch: 1, duration: 0.35, ease: 'back.out(2)', immediateRender: false }, cue('s3:itch') - 0.1);
  ctx.sfx('pop', cue('s3:itch') - 0.05, { gain: 0.25, pitch: 4 });
  tl.to(PL, { a: 0, duration: 0.35, ease: 'none' }, DIFF);
  const lobe3 = Lobe(world, { x: 1700, y: 830, size: 170 }); lobe3.idle(ctx, { amp: 5 }); lobe3.look(-0.9, -0.5);
  fx.in(tl, lobe3, S3 + 0.1); lobe3.blink(tl, cue('s3:heartbeat')); lobe3.squint(tl, cue('s3:itch'), 0.5); fx.out(tl, lobe3, DIFF);
  // DOT vs HANDS
  const cD = card(back, { x: 640, y: 520, w: 400, h: 340, fill: '#1C2550', rim: 'rgba(120,140,255,.3)' });
  const cH = card(back, { x: 1280, y: 520, w: 400, h: 340, fill: '#1C2550', rim: 'rgba(120,140,255,.3)' });
  const dsv = svgLayer(cD, { w: 400, h: 340 });
  dsv.appendChild(svg('circle', { cx: 206, cy: 180, r: 30, fill: 'rgba(2,4,14,.4)' })); dsv.appendChild(svg('circle', { cx: 200, cy: 170, r: 30, fill: C.sun }));
  const lD = lab('DOT', 640, 770, C.cyan), lH = lab('HANDS', 1280, 770, C.cyan);
  const q = headline(world, '?', { x: 960, y: 520, size: 200, width: 200, color: C.paper });
  for (const [n, at] of [[cD, DIFF + 0.1], [lD, DIFF + 0.2], [cH, DIFF + 0.35], [lH, DIFF + 0.45], [q, cue('s3:dot') - 0.15]]) fx.in(tl, n, at);
  tl.fromTo(MINI, { a: 0 }, { a: 1, duration: 0.3, ease: 'none', immediateRender: false }, DIFF + 0.4);
  ctx.sfx('pop', DIFF + 0.15, { gain: 0.3 }); ctx.sfx('pop', DIFF + 0.4, { gain: 0.3, pitch: 2 });
  for (const n of [cD, cH, lD, lH, q]) fx.out(tl, n, S4 - 0.35);
  tl.to(MINI, { a: 0, duration: 0.25, ease: 'none' }, S4 - 0.35);

  // ------------------------------------------------------------ s4: almost everyone feels something; the map
  const k4 = keyPhrase(world, 'Almost everyone feels *something*', { x: 960, y: 480, size: 100 });
  fx.in(tl, k4, S4 - 0.1); tl.to(k4, { y: '-=310', scale: 0.82, duration: 0.5, ease: 'power3.inOut' }, cue('s4:experiments') - 0.2);
  fx.out(tl, k4, cue('s4:mapped') - 0.3);
  ctx.sfx('whoosh', S4 - 0.2, { gain: 0.3 });
  tl.fromTo(MAP, { a: 0 }, { a: 1, duration: 0.4, ease: 'none', immediateRender: false }, cue('s4:experiments') - 0.1);
  MAP.felt = cue('s4:mapped') - 0.1;
  MAP.sens = cue('s4:touch') - 0.1;
  ctx.sfx('shimmer', cue('s4:mapped'), { gain: 0.25 });
  const lF = lab('FINGERTIPS', 640, 170, C.cyan); fx.in(tl, lF, cue('s4:fingertips') - 0.15);
  const lS = lab('TOUCH SENSORS', 1280, 170, C.cyan); fx.in(tl, lS, cue('s4:touch') - 0.15);
  ctx.sfx('shimmer', cue('s4:touch'), { gain: 0.2, pitch: 3 });
  // a soft sun ring around the left fingertips on "fingertips"
  const tipsRing = svgLayer(world); const tr = svg('ellipse', { cx: 640, cy: 420, rx: 250, ry: 110, fill: 'none', stroke: C.sun, 'stroke-width': 6, 'stroke-dasharray': '18 14', opacity: 0 });
  tipsRing.appendChild(tr); tl.to(tr, { opacity: 0.8, duration: 0.3 }, cue('s4:fingertips') - 0.1);
  for (const n of [lF, lS]) fx.out(tl, n, S5 - 0.35);
  tl.to(tr, { opacity: 0, duration: 0.25 }, S5 - 0.35);
  tl.to(MAP, { a: 0, duration: 0.3, ease: 'none' }, S5 - 0.35);

  // ------------------------------------------------------------ s5: always there; the gate; the fridge
  tl.fromTo(NV, { a: 0 }, { a: 1, duration: 0.4, ease: 'none', immediateRender: false }, S5 - 0.1);
  const lobe5 = Lobe(world, { x: 1590, y: 560, size: 290 }); lobe5.idle(ctx, { amp: 6 }); lobe5.look(-1, 0.2);
  fx.in(tl, lobe5, S5); ctx.sfx('pop', S5 + 0.05, { gain: 0.3 });
  const k5 = keyPhrase(world, 'Always *there*', { x: 960, y: 190, size: 100 });
  fx.in(tl, k5, cue('s5:there') - 0.15); fx.out(tl, k5, cue('s5:nerves') - 0.3);
  const lSig = lab('SMALL SIGNALS', 700, 470); fx.in(tl, lSig, cue('s5:signals') - 0.2); fx.out(tl, lSig, OPEN - 0.3);
  const lIg = lab('IGNORED', 960, 760); fx.in(tl, lIg, cue('s5:ignores') - 0.15); fx.out(tl, lIg, cue('s5:through') - 0.3);
  lobe5.blink(tl, cue('s5:ignores') + 0.1); lobe5.squint(tl, cue('s5:usually'), 0.6, 0.5);
  tl.to(NV, { cone: 1, duration: 0.6, ease: 'power2.out' }, cue('s5:Point') - 0.1);
  tl.to(NV, { gate: 1, duration: 0.5, ease: 'power3.inOut' }, OPEN - 0.25);
  ctx.sfx('rise', cue('s5:Point') - 0.1, { gain: 0.2 });
  lobe5.surprise(tl, cue('s5:Point'), 0.8);
  const lAt = lab('ATTENTION', 960, 190, C.sun); fx.in(tl, lAt, cue('s5:attention') - 0.15); fx.out(tl, lAt, HUM);
  const lGt = lab('GETS THROUGH', 960, 760); fx.in(tl, lGt, cue('s5:through') - 0.15); fx.out(tl, lGt, HUM);
  tl.to(NV, { a: 0, duration: 0.35, ease: 'none' }, HUM); fx.out(tl, lobe5, HUM);
  // the fridge
  const fr = svgLayer(world);
  const fg = svg('g', {}, [
    svg('ellipse', { cx: 780, cy: 862, rx: 200, ry: 22, fill: 'rgba(2,4,14,.45)' }),
    svg('rect', { x: 642, y: 262, width: 290, height: 600, rx: 34, fill: '#CFC9BC' }),
    svg('rect', { x: 630, y: 250, width: 290, height: 600, rx: 34, fill: C.paper }),
    svg('rect', { x: 630, y: 452, width: 290, height: 10, fill: '#CFC9BC' }),
    svg('rect', { x: 660, y: 300, width: 16, height: 110, rx: 8, fill: '#CFC9BC' }),
    svg('rect', { x: 660, y: 500, width: 16, height: 150, rx: 8, fill: '#CFC9BC' }),
  ]);
  fr.appendChild(fg); gsap.set(fg, { autoAlpha: 0 });
  const hum = svg('g', { fill: 'none', stroke: C.sun, 'stroke-width': 10, 'stroke-linecap': 'round' }, [0, 1, 2].map((i) => svg('path', { d: `M${980 + i * 60} ${450 - 60 - i * 40} Q${1010 + i * 72} 450 ${980 + i * 60} ${450 + 60 + i * 40}` })));
  fr.appendChild(hum); gsap.set(hum, { autoAlpha: 0 });
  tl.fromTo(fg, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.4, ease: 'back.out(1.5)', immediateRender: false }, HUM + 0.2);
  tl.fromTo(hum, { autoAlpha: 0 }, { autoAlpha: 0.18, duration: 0.4, immediateRender: false }, cue('s5:fridge'));
  tl.to(hum, { autoAlpha: 1, duration: 0.4 }, cue('s5:notice') - 0.1);
  ctx.onFrame((t) => { if (t > HUM) hum.setAttribute('transform', `translate(${(6 * Math.sin(TAU * 0.7 * t)).toFixed(2)} 0)`); });
  const lHum = lab('HUM', 1150, 250, C.cyan); fx.in(tl, lHum, cue('s5:hum') - 0.1);
  const lDay = lab('THERE ALL DAY', 1260, 780, C.cyan); fx.in(tl, lDay, cue('s5:day') - 0.25);
  const lob5b = Lobe(world, { x: 1580, y: 520, size: 220 }); lob5b.idle(ctx, { amp: 5 }); lob5b.look(-0.9, 0);
  fx.in(tl, lob5b, cue('s5:fridge') - 0.2); lob5b.blink(tl, cue('s5:day')); lob5b.surprise(tl, cue('s5:mentions'), 0.4);
  ctx.sfx('ding', cue('s5:notice'), { gain: 0.25 });
  for (const n of [fg, hum, lHum, lDay, lob5b]) fx.out(tl, n, S6 - 0.35);

  // ------------------------------------------------------------ s6: where you look changes what you feel
  const ey = svgLayer(world);
  const eyeG = svg('g', { transform: 'translate(560 430)' }, [
    svg('path', { d: 'M-150 8 Q0 -118 150 8 Q0 128 -150 8 Z', fill: 'rgba(2,4,14,.4)' }),
    svg('path', { d: 'M-150 0 Q0 -126 150 0 Q0 120 -150 0 Z', fill: C.paper }),
    svg('circle', { cx: 22, cy: 4, r: 54, fill: C.cyan }), svg('circle', { cx: 28, cy: 6, r: 26, fill: C.ink }), svg('circle', { cx: 40, cy: -8, r: 9, fill: C.paper }),
  ]);
  const sight = svg('line', { x1: 730, y1: 450, x2: 1080, y2: 600, stroke: C.cyan, 'stroke-width': 7, 'stroke-dasharray': '20 16', 'stroke-linecap': 'round', opacity: 0 });
  ey.append(sight, eyeG); gsap.set(eyeG, { autoAlpha: 0 });
  fx.in(tl, eyeG, cue('s6:looked') - 0.6, { from: 0.8 }); ctx.sfx('pop', cue('s6:looked') - 0.5, { gain: 0.3 });
  tl.fromTo(EYE, { a: 0, glow: 0.45 }, { a: 1, glow: 0.45, duration: 0.35, ease: 'none', immediateRender: false }, S6 - 0.05);
  tl.to(sight, { opacity: 0.85, duration: 0.3 }, cue('s6:Looking') - 0.2);
  tl.to(EYE, { glow: 1.25, duration: 0.8, ease: 'power2.out' }, cue('s6:stronger') - 0.3);
  const lSt = lab('STRONGER', 1240, 190, C.sun); fx.in(tl, lSt, cue('s6:stronger') - 0.15); fx.out(tl, lSt, cue('s6:fade') - 0.35);
  tl.to(EYE, { glow: 0.12, duration: 0.8, ease: 'power2.inOut' }, cue('s6:fade') - 0.3);
  const lWk = lab('OR WEAKER', 1240, 190, C.cyan); fx.in(tl, lWk, cue('s6:fade') - 0.15);
  ctx.sfx('rise', cue('s6:stronger') - 0.3, { gain: 0.18 });
  for (const n of [eyeG, sight, lWk]) fx.out(tl, n, S7 - 0.3);
  tl.to(EYE, { a: 0, duration: 0.3, ease: 'none' }, S7 - 0.3);

  // ------------------------------------------------------------ s7: some people rarely feel them
  const lobe7 = Lobe(world, { x: 960, y: 500, size: 300 }); lobe7.idle(ctx, { amp: 6 }); lobe7.look(0, 0.3);
  fx.in(tl, lobe7, S7 - 0.05); ctx.sfx('pop', S7, { gain: 0.3 });
  const l7 = label(world, 'A SMALL GROUP FEELS NOTHING', { x: 960, y: 800, size: 64, color: C.cyan, cls: 't-mono' });
  fx.in(tl, l7, cue('s7:small') - 0.2); fx.out(tl, l7, S8 - 0.3);
  lobe7.blink(tl, cue('s7:nothing')); lobe7.squint(tl, cue('s7:happens'), 0.6, 0.35);

  // ------------------------------------------------------------ s8: attention changes what you feel; a pin (bridge)
  tl.to(lobe7, { x: 560, y: 560, duration: 0.6, ease: 'power3.inOut' }, S8 - 0.1);
  const k8 = keyPhrase(world, 'Attention *changes* what you feel', { x: 960, y: 190, size: 100 });
  fx.in(tl, k8, cue('s8:changes') - 0.3); ctx.sfx('whoosh', cue('s8:changes') - 0.4, { gain: 0.3 });
  lobe7.lookTo(tl, cue('s8:attention'), 0, -0.6); lobe7.blink(tl, cue('s8:touching'));
  tl.fromTo(PS, { a: 0 }, { a: 1, duration: 0.45, ease: 'none', immediateRender: false }, cue('s8:skin') - 0.2);
  ctx.sfx('shimmer', cue('s8:skin') - 0.1, { gain: 0.2 });
  lobe7.lookTo(tl, cue('s8:skin') - 0.1, 1, 0.3);
  const nt = lab('NOTHING TOUCHING', 1360, 330, C.cyan); fx.in(tl, nt, cue('s8:nothing') - 0.15); fx.out(tl, nt, cue('s8:pain') - 0.8);
  tl.to(PS, { a: 0, duration: 0.3, ease: 'none' }, cue('s8:pain') - 0.8);
  const pin = svgLayer(world);
  const pinG = svg('g', { transform: 'translate(1360 600) rotate(-20)' }, [
    svg('rect', { x: -250, y: 4, width: 420, height: 12, rx: 6, fill: 'rgba(2,4,14,.4)' }),
    svg('rect', { x: -260, y: -5, width: 420, height: 11, rx: 5.5, fill: '#CFC9BC' }),
    svg('path', { d: 'M-260 -5 L-300 0.5 L-260 6 Z', fill: '#CFC9BC' }),
    svg('rect', { x: -260, y: -5, width: 420, height: 4, rx: 2, fill: C.paper }),
    svg('circle', { cx: 186, cy: 8, r: 38, fill: 'rgba(2,4,14,.4)' }),
    svg('circle', { cx: 180, cy: 0, r: 38, fill: C.sun }),
    svg('circle', { cx: 168, cy: -12, r: 11, fill: '#FFE38A' }),
  ]);
  pin.appendChild(pinG); gsap.set(pinG, { autoAlpha: 0 });
  fx.in(tl, pinG, cue('s8:pain') - 0.5, { from: 0.6 }); ctx.sfx('pop', cue('s8:pain') - 0.45, { gain: 0.35 });
  lobe7.lookTo(tl, cue('s8:pain') - 0.5, 1, 0.1); lobe7.surprise(tl, cue('s8:pain') - 0.3, 0.6);
}
