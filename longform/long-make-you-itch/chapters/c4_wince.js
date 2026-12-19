// Chapter 4 (Test 4 / 6): the pin and the phone. p1 "nothing will touch you"; p2 -> pin1 a still panel, a big upright
// finger and a sewing pin closing in from the right, CUT to the empty dark panel about 40 px before the skin (no contact,
// no red); p3 the finger back untouched; p4 108 pawns, nearly 1/3 coral, same part of the body; p5 two brains (10 who
// felt it vs 10 who didn't); p6 ready on your body; p7 -> buzz1 the phone shakes (position only); p8 9 in 10 students,
// 2 in 3 hospital staff, the expected buzz; p9 expect it, feel it, and the count card (YAWNS) for the second count.
// All canvas drawing is a pure function of t; everything is timed from cues.
import { C, el, svg } from '/engine/js/core.js';
import { background, label, keyPhrase, tag, card, Lobe, fx, svgLayer, stageColors, stageProgress, canvas2d, headline, figure } from '/engine/js/kit.js';
import { drawFinger, fingerPad, drawGlow } from './lib/hands.js';
import { countCard } from './lib/body.js';

const TAU = Math.PI * 2;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const sm = (t, a, b) => { const u = clamp((t - a) / (b - a)); return u * u * (3 - 2 * u); };
const mix = (a, b, u) => { const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)); const A = p(a), B = p(b); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * clamp(u))).join(',')})`; };
const PAWN_BODY = new Path2D('M12 98 C12 66 28 50 50 50 C72 50 88 66 88 98 Z');
const BRAIN = new Path2D('M100 14 C132 6 166 22 176 52 C196 66 198 104 180 124 C178 152 152 172 124 166 C112 180 84 182 72 168 C44 172 20 152 22 124 C2 106 4 66 26 52 C34 22 68 6 100 14 Z');
const FOLDS = ['M100 16 C96 34 104 46 100 62', 'M52 44 C64 38 74 46 72 58', 'M148 44 C136 38 126 46 128 58', 'M30 112 C42 118 46 132 40 142', 'M170 112 C158 118 154 132 160 142', 'M84 150 C92 158 108 158 116 150', 'M70 92 C84 84 96 96 110 88', 'M120 116 C132 108 146 118 150 106'].map((d) => new Path2D(d));

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx);
  const back = ctx.layer('back', 4), calm = ctx.layer('calm', 5), stim = ctx.layer('stim', 8), world = ctx.layer('world', 10), ui = ctx.layer('ui', 20);
  for (const l of [back, calm, stim, world, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);
  const show = (n, at, d = 0.3) => tl.fromTo(n, { autoAlpha: 0 }, { autoAlpha: 1, duration: d, ease: 'none', immediateRender: false }, at);
  const hide = (n, at, d = 0.3) => tl.fromTo(n, { autoAlpha: 1 }, { autoAlpha: 0, duration: d, ease: 'none', immediateRender: false }, at);
  const lab = (txt, x, y, color = C.cyan, size = 56) => { const n = label(world, txt, { x, y, size, color, cls: 't-mono' }); gsap.set(n, { autoAlpha: 0 }); return n; };

  // ------------------------------------------------------------ anchors
  const P2 = cue('p2'), PB = ctx.beat('pin1'), P3 = cue('p3'), P4 = cue('p4'), P5 = cue('p5'), P6 = cue('p6'), P7 = cue('p7');
  const BZ = ctx.beat('buzz1'), P8 = cue('p8'), P9 = cue('p9');
  const CUT = PB.e - 0.15;                       // the cut: fade to the empty dark panel (0.15 s), never to white
  const BACK = P3 + 0.3;                          // the finger comes back after a short dark silence
  const PANEL1 = [P2 - 0.35, BACK + 0.15], PANEL2 = [cue('p7:Did') - 0.35, P8 - 0.1];
  const IDEA = cue('p8:One#2') - 0.3;   // "One idea" (the first "one" is "In one survey")

  // ------------------------------------------------------------ still panels + progress bars
  const mkStill = (tIn, tOut) => {
    const sc = stageColors(stageProgress(ctx, ctx.T0 + tIn));
    const p = el('div', 'layer', { background: `radial-gradient(1500px 1000px at 50% 42%, ${sc.ink3} 0%, ${sc.ink2} 40%, ${sc.ink} 80%)` });
    p.appendChild(el('div', 'layer', { background: `radial-gradient(95% 95% at 50% 46%, transparent 52%, color-mix(in srgb, ${sc.ink0} 78%, transparent) 100%)` }));
    calm.appendChild(p); gsap.set(p, { autoAlpha: 0 }); show(p, tIn, 0.5); hide(p, tOut, 0.6);
  };
  mkStill(...PANEL1); mkStill(...PANEL2);
  const bar = (s, e, out = e + 0.1, outDur = 0.3) => {
    const pb = el('div', 'abs', { left: '760px', top: '1004px', width: '400px', height: '6px', borderRadius: '3px', background: 'rgba(244,241,234,.12)' });
    const pf = el('div', 'abs', { left: 0, top: 0, width: '400px', height: '6px', borderRadius: '3px', background: 'rgba(255,210,63,.55)', transformOrigin: '0 50%' });
    pb.appendChild(pf); ui.appendChild(pb); gsap.set(pb, { autoAlpha: 0 }); gsap.set(pf, { scaleX: 0 });
    show(pb, s - 0.3); tl.to(pf, { scaleX: 1, duration: e - s, ease: 'none' }, s); hide(pb, out, outDur);
  };
  bar(PB.s, PB.e, CUT, 0.15); bar(BZ.s, BZ.e);

  // ------------------------------------------------------------ tag
  const tg = tag(ui, 'Test 4 / 6'); gsap.set(tg, { autoAlpha: 0 });
  show(tg, 0.2, 0.4); hide(tg, PANEL1[0]); show(tg, PANEL1[1] + 0.3, 0.4); hide(tg, PANEL2[0]); show(tg, PANEL2[1] + 0.3, 0.4);

  // ------------------------------------------------------------ canvas
  const { g } = canvas2d(stim);
  const FG = { x: 960, y: 470, s: 1.25 };
  const PAD = fingerPad(FG.x, FG.y, { s: FG.s });               // right edge of the fingertip pad
  const PINY = PAD.y, PINLEN = 440, X0 = 1880, X1 = PAD.x + 10 * FG.s + 40;   // pin tip travels X0 -> X1 (40 px short of the finger's visible edge, shade included)
  const FI = { a: 0, pin: 0, feel: 0 };                          // finger + pin (p2-p3)
  const GR = { a: 0 };                                           // the 108-pawn grid
  const BS = { a: 0 };                                           // two body silhouettes
  const BR = { a: 0, felt: 0, other: 0 };                        // two brains
  const SF = { a: 0, glow: 0 };                                  // small finger (p6)
  const PH = { a: 0, x: 960, y: 520, s: 1 };                     // the phone
  const BUB = { a: 0 };                                          // phone icon in Lobe's thought bubble
  const TP = cue('p2:pin') - 0.2;
  const pinTipX = (t) => {
    if (t <= TP) return X0;
    if (t <= CUT) { const u = (t - TP) / (CUT - TP); return X0 + (X1 - X0) * (0.25 * u + 0.75 * u * u); }   // slow, then a bit faster
    return X1 - 6 * sm(t, CUT, CUT + 0.15);                                                                 // eases to a stop: never touches
  };
  const drawPin = (x, y, a) => {                                 // a sewing pin pointing left, tip at (x, y)
    g.save(); g.globalAlpha *= a;
    g.fillStyle = 'rgba(2,4,14,0.35)'; g.beginPath(); g.roundRect(x + 30, y + 14, PINLEN - 30, 10, 5); g.fill();
    g.fillStyle = '#CFC9BC';
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + 34, y - 5); g.lineTo(x + PINLEN, y - 5); g.lineTo(x + PINLEN, y + 5); g.lineTo(x + 34, y + 5); g.closePath(); g.fill();
    g.fillStyle = C.paper; g.fillRect(x + 34, y - 5, PINLEN - 34, 3);
    drawGlow(g, x + PINLEN + 30, y + 16, 46, 0.7, '#02040E');
    g.fillStyle = C.sun; g.beginPath(); g.arc(x + PINLEN + 22, y, 30, 0, TAU); g.fill();
    g.fillStyle = '#FFE38A'; g.beginPath(); g.arc(x + PINLEN + 13, y - 10, 9, 0, TAU); g.fill();
    g.restore();
  };
  const pawn = (x, y, size, color, a = 1) => {                  // (x, y) = bottom centre
    g.save(); g.globalAlpha *= a; g.translate(x - size / 2, y - size); g.scale(size / 100, size / 100); g.fillStyle = color;
    g.fill(PAWN_BODY); g.beginPath(); g.arc(50, 27, 19, 0, TAU); g.fill(); g.restore();
  };
  // 108 pawns, 12 x 9; 31 of them (a deterministic scattered set) turn coral on "Nearly a third"
  const GX0 = 170, GY0 = 300, GS = 64;
  const order = [...Array(108).keys()]; { const r = ctx.rng('third'); for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; } }
  const hot = new Map(order.slice(0, 31).map((idx, k) => [idx, k]));
  const T3 = cue('p4:third') - 0.4, TG = cue('p4:hundred') - 0.3;
  const body = (x, y, s, a, spot) => {                           // a simple flat body silhouette, (x, y) = head centre
    g.save(); g.globalAlpha *= a; g.translate(x, y); g.scale(s, s);
    g.fillStyle = '#CFC9BC'; g.strokeStyle = '#CFC9BC'; g.lineCap = 'round';
    g.beginPath(); g.arc(0, 0, 34, 0, TAU); g.fill();
    g.beginPath(); g.roundRect(-46, 44, 92, 150, 34); g.fill();
    g.lineWidth = 30; for (const [x1, y1, x2, y2] of [[-40, 64, -92, 170], [40, 64, 92, 170], [-22, 180, -30, 320], [22, 180, 30, 320]]) { g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); }
    g.restore();
    if (spot > 0) drawGlow(g, x + 92 * s, y + 166 * s, 52 * s, spot * a, C.coral);
  };
  const brain = (x, y, s, a, glows) => {
    g.save(); g.globalAlpha *= a; g.translate(x - 100 * s, y - 100 * s); g.scale(s, s);
    g.save(); g.translate(5, 7); g.fillStyle = 'rgba(2,4,14,0.4)'; g.fill(BRAIN); g.restore();
    g.fillStyle = '#2A3468'; g.fill(BRAIN);
    g.save(); g.clip(BRAIN); for (const [gx, gy, r, ga] of glows) if (ga > 0) drawGlow(g, gx, gy, r, ga, C.coral); g.restore();
    g.strokeStyle = 'rgba(10,15,36,0.55)'; g.lineWidth = 5; g.lineCap = 'round'; for (const f of FOLDS) g.stroke(f);
    g.restore();
  };
  const shake = (t, t0) => {                                     // two short sideways shakes, 0.25 s each (position only)
    let dx = 0, arc = 0;
    for (const ts of [t0, t0 + 0.4]) { const u = (t - ts) / 0.25; if (u > 0 && u < 1) dx += 8 * Math.sin(u * TAU * 2) * Math.sin(u * Math.PI); arc = Math.max(arc, sm(t, ts - 0.05, ts + 0.05) * (1 - sm(t, ts + 0.25, ts + 0.4))); }
    return { dx, arc };
  };
  const phone = (x, y, s, a, t, t0) => {
    const { dx, arc } = shake(t, t0);
    g.save(); g.globalAlpha *= a; g.translate(x + dx * s, y); g.scale(s, s);
    drawGlow(g, 10, 40, 330, 0.5, '#02040E');
    g.fillStyle = 'rgba(244,241,234,0.3)'; g.beginPath(); g.roundRect(-150, -280, 300, 560, 46); g.fill();
    g.fillStyle = '#0A0F24'; g.beginPath(); g.roundRect(-126, -240, 252, 480, 26); g.fill();
    g.fillStyle = 'rgba(244,241,234,0.3)'; g.beginPath(); g.roundRect(-36, -264, 72, 10, 5); g.fill();
    if (arc > 0) {
      g.strokeStyle = C.paper; g.lineWidth = 10; g.lineCap = 'round'; g.globalAlpha = a * arc * 0.8;
      for (const m of [-1, 1]) for (const r of [210, 260]) { g.beginPath(); g.arc(0, 0, r, m > 0 ? -0.32 : Math.PI - 0.32, m > 0 ? 0.32 : Math.PI + 0.32); g.stroke(); }
    }
    g.restore();
  };
  const T_BUZZ = BZ.s + 0.05, T_BUB = cue('p8:feels') - 0.1;

  ctx.onFrame((t) => {
    g.clearRect(0, 0, 1920, 1080);
    if (FI.a > 0.001) {
      drawFinger(g, FG.x, FG.y, { s: FG.s, alpha: FI.a });
      if (FI.feel > 0) drawGlow(g, PAD.x - 40, PAD.y, 70, FI.feel * FI.a * (0.8 + 0.2 * Math.sin(TAU * 0.5 * t)));
      if (FI.pin > 0) drawPin(pinTipX(t), PINY, FI.a * FI.pin);
    }
    if (GR.a > 0.001) {
      for (let i = 0; i < 108; i++) {
        const c = i % 12, r = Math.floor(i / 12), k = sm(t, TG + (r * 12 + c) * 0.008, TG + (r * 12 + c) * 0.008 + 0.25);
        if (k <= 0) continue;
        const h = hot.has(i) ? sm(t, T3 + hot.get(i) * 0.03, T3 + hot.get(i) * 0.03 + 0.3) : 0;
        pawn(GX0 + c * GS + GS / 2, GY0 + r * GS + GS * 0.9, 50 * (0.7 + 0.3 * k), mix('#F4F1EA', '#FF5A4E', h), GR.a * k);
      }
    }
    if (BS.a > 0.001) { body(1270, 420, 0.95, BS.a, 0.9); body(1600, 420, 0.95, BS.a, sm(t, cue('p4:same') + 0.2, cue('p4:same') + 0.8)); }
    if (BR.a > 0.001) {
      const br = 0.85 + 0.15 * Math.sin(TAU * 0.4 * t);
      brain(600, 500, 2.1, BR.a, [[70, 70, 60, BR.felt * br], [130, 90, 56, BR.felt * br], [96, 130, 48, BR.felt * 0.8 * br]]);
      brain(1320, 500, 2.1, BR.a, [[100, 96, 40, BR.other * 0.35]]);
    }
    if (SF.a > 0.001) {
      drawFinger(g, 1420, 340, { s: 0.7, alpha: SF.a });
      if (SF.glow > 0) { const p = fingerPad(1420, 340, { s: 0.7 }); drawGlow(g, p.x - 30, p.y, 60, SF.glow * SF.a * (0.8 + 0.2 * Math.sin(TAU * 0.5 * t))); }
    }
    if (PH.a > 0.001) phone(PH.x, PH.y, PH.s, PH.a, t, T_BUZZ);
    if (BUB.a > 0.001) phone(1290, 360, 0.34, BUB.a, t, T_BUB);
  });

  // ------------------------------------------------------------ p1: nothing will touch you
  const c1 = card(world, { x: 960, y: 420, w: 1280, h: 230, fill: C.paper, rotate: -1.5 });
  c1.appendChild(el('div', 't-display', { position: 'absolute', left: 0, top: 0, width: '1280px', lineHeight: '230px', textAlign: 'center', fontSize: '104px', color: C.ink }, 'NOTHING WILL TOUCH YOU'));
  fx.in(tl, c1, cue('p1:nothing') - 0.2); ctx.sfx('pop', cue('p1:nothing') - 0.15, { gain: 0.4 });
  const la = label(world, 'Look away if you like', { x: 960, y: 650, size: 56, color: C.cyan }); gsap.set(la, { autoAlpha: 0 });
  fx.in(tl, la, cue('p1:needles') - 0.2);
  const lobe1 = Lobe(world, { x: 1600, y: 790, size: 200 }); lobe1.idle(ctx, { amp: 5 }); lobe1.look(-0.8, -0.6);
  fx.in(tl, lobe1, 0.4); lobe1.blink(tl, cue('p1:quick')); lobe1.lookTo(tl, cue('p1:needles') - 0.2, -0.6, -0.1); lobe1.squint(tl, cue('p1:away'), 0.5, 0.3);
  for (const n of [c1, la, lobe1]) fx.out(tl, n, PANEL1[0] - 0.05);

  // ------------------------------------------------------------ p2 -> pin1: the finger and the pin, cut before contact
  tl.fromTo(FI, { a: 0 }, { a: 1, duration: 0.5, ease: 'none', immediateRender: false }, cue('p2:finger') - 0.4);
  const wf = label(world, 'WATCH THE FINGERTIP', { x: 960, y: 150, size: 52, color: C.cyan, cls: 't-mono' }); gsap.set(wf, { autoAlpha: 0 });
  show(wf, cue('p2:watch') - 0.1); hide(wf, PB.s + 1.2, 0.5);
  tl.fromTo(FI, { pin: 0 }, { pin: 1, duration: 0.4, ease: 'none', immediateRender: false }, TP - 0.2);
  ctx.sfx('rise', TP, { gain: 0.15 });
  tl.to(FI, { a: 0, duration: 0.15, ease: 'none' }, CUT);                                     // the cut (no sound)
  // p3: the finger back, untouched, the pin gone
  tl.set(FI, { pin: 0 }, CUT + 0.2);
  tl.to(FI, { a: 1, duration: 0.4, ease: 'none' }, BACK);
  const fl = lab('FLINCH?', 1420, 300, C.paper, 80); fl.classList.replace('t-mono', 't-display');
  fx.in(tl, fl, BACK + 0.1); fx.out(tl, fl, P4 - 0.35);
  const ff = lab('FEEL ANYTHING?', 1440, 410, C.cyan); fx.in(tl, ff, cue('p3:fingertip') - 0.1); fx.out(tl, ff, cue('p3:prickle') - 0.3);
  const fp = lab('A PRICKLE? A JOLT?', 1440, 410, C.cyan); fx.in(tl, fp, cue('p3:prickle') - 0.15); fx.out(tl, fp, P4 - 0.35);
  tl.to(FI, { feel: 1, duration: 0.6, ease: 'none' }, cue('p3:feel') - 0.2);
  const lobe3 = Lobe(world, { x: 1500, y: 700, size: 220 }); lobe3.idle(ctx, { amp: 5 }); lobe3.look(-0.9, -0.5); lobe3.lid(0.5);
  fx.in(tl, lobe3, BACK + 0.4); tl.to(lobe3.state, { lid: 0, duration: 0.5, onUpdate: lobe3.apply }, BACK + 0.9);   // relieved: eyes open again
  lobe3.blink(tl, cue('p3:jolt'));
  tl.to(FI, { a: 0, duration: 0.3, ease: 'none' }, P4 - 0.35); fx.out(tl, lobe3, P4 - 0.35);

  // ------------------------------------------------------------ p4: 108 people, nearly a third
  tl.set(GR, { a: 1 }, TG);
  const l108 = lab('108 PEOPLE', GX0 + GS * 6, 230, C.cyan); fx.in(tl, l108, cue('p4:hundred') - 0.2);
  ctx.sfx('shimmer', TG + 0.1, { gain: 0.25 });
  // the picture card
  const pc = card(world, { x: 1440, y: 480, w: 620, h: 470, fill: C.ink3, rim: 'rgba(120,140,255,.35)', rotate: 2 });
  const pw = figure(pc, { x: 310, y: 180, size: 220, color: C.paper });
  pw.appendChild(svg('rect', { x: 30, y: 66, width: 40, height: 13, rx: 6.5, fill: '#CFC9BC', transform: 'rotate(-24 50 72)' }));
  pw.appendChild(svg('rect', { x: 43, y: 67, width: 14, height: 11, rx: 3, fill: '#E6E0D3', transform: 'rotate(-24 50 72)' }));
  pc.appendChild(el('div', 't-body', { position: 'absolute', left: 0, top: '320px', width: '620px', textAlign: 'center', fontSize: '50px', lineHeight: '1.15', fontWeight: 700, color: C.paper }, 'PICTURES OF PEOPLE<br>GETTING HURT'));
  fx.in(tl, pc, cue('p4:pictures') - 0.2); ctx.sfx('swish', cue('p4:pictures') - 0.2, { gain: 0.35 });
  fx.out(tl, pc, cue('p4:Nearly') - 0.3);
  const nr = headline(world, 'Nearly\n_1/3_', { x: 1440, y: 470, size: 150, width: 700 });
  fx.words(tl, nr, cue('p4:Nearly') - 0.15, { stagger: 0.2 }); fx.out(tl, nr, cue('p4:same') - 0.35);
  ctx.sfx('pop', cue('p4:third') - 0.2, { gain: 0.35 });
  tl.fromTo(BS, { a: 0 }, { a: 1, duration: 0.35, ease: 'none', immediateRender: false }, cue('p4:same') - 0.25);
  const lsp = lab('SAME SPOT', 1435, 860, C.cyan); fx.in(tl, lsp, cue('p4:part') - 0.1);
  for (const n of [l108, lsp]) fx.out(tl, n, P5 - 0.3);
  tl.to(GR, { a: 0, duration: 0.3, ease: 'none' }, P5 - 0.3); tl.to(BS, { a: 0, duration: 0.3, ease: 'none' }, P5 - 0.3);

  // ------------------------------------------------------------ p5: ten who felt it vs ten who didn't
  tl.fromTo(BR, { a: 0 }, { a: 1, duration: 0.4, ease: 'none', immediateRender: false }, cue('p5:scanned') - 0.3);
  ctx.sfx('whoosh', cue('p5:scanned') - 0.3, { gain: 0.3 });
  const lFelt = lab('10 WHO FELT IT', 600, 820, C.coral); fx.in(tl, lFelt, cue('p5:ten') - 0.15);
  const lNot = lab("10 WHO DIDN'T", 1320, 820, C.cyan); fx.in(tl, lNot, cue('p5:ten#2') - 0.15);
  tl.to(BR, { felt: 1, duration: 0.9, ease: 'power2.out' }, cue('p5:areas') - 0.2);
  const kp = keyPhrase(world, '*Pain* areas', { x: 960, y: 170, size: 100 });
  fx.in(tl, kp, cue('p5:pain') - 0.15); ctx.sfx('rise', cue('p5:areas') - 0.2, { gain: 0.18 });
  tl.to(BR, { other: 1, duration: 0.6, ease: 'power2.out' }, cue('p5:little') - 0.2);
  const vl = lab('VERY LITTLE', 1320, 180, C.cyan); tl.to(kp, { x: 600, duration: 0.5, ease: 'power3.inOut' }, cue('p5:others') - 0.4);
  fx.in(tl, vl, cue('p5:little') - 0.25);
  for (const n of [lFelt, lNot, kp, vl]) fx.out(tl, n, P6 - 0.35);
  tl.to(BR, { a: 0, duration: 0.3, ease: 'none' }, P6 - 0.35);

  // ------------------------------------------------------------ p6: ready on your own body
  const lobe6 = Lobe(world, { x: 700, y: 560, size: 330 }); lobe6.idle(ctx, { amp: 6 }); lobe6.look(0.2, -0.3);
  fx.in(tl, lobe6, P6 - 0.1); ctx.sfx('pop', P6, { gain: 0.3 });
  const yb = lab('YOUR BRAIN', 700, 250, C.coral); fx.in(tl, yb, cue('p6:brain') - 0.15); fx.out(tl, yb, cue('p6:ready') - 0.4);
  const k6 = keyPhrase(world, 'Ready on *your* body', { x: 960, y: 170, size: 100 });
  fx.in(tl, k6, cue('p6:ready') - 0.2); lobe6.squint(tl, cue('p6:ready') - 0.1, 0.9, 0.45);
  tl.fromTo(SF, { a: 0 }, { a: 1, duration: 0.4, ease: 'none', immediateRender: false }, cue('p6:injury') - 0.3);
  lobe6.lookTo(tl, cue('p6:injury') - 0.3, 0.9, -0.2);
  tl.to(SF, { glow: 1, duration: 0.6, ease: 'none' }, cue('p6:own') - 0.2);
  fx.out(tl, k6, P7 - 0.3); tl.to(SF, { a: 0, duration: 0.3, ease: 'none' }, P7 - 0.3);
  const om = lab('ONE MORE', 1300, 560, C.cyan); fx.in(tl, om, P7 - 0.05); fx.out(tl, om, PANEL2[0] - 0.1);
  lobe6.lookTo(tl, P7, 0.8, 0); lobe6.blink(tl, cue('p7:here'));
  fx.out(tl, lobe6, PANEL2[0] - 0.1);

  // ------------------------------------------------------------ p7 -> buzz1: did your phone just buzz?
  tl.fromTo(PH, { a: 0 }, { a: 1, duration: 0.4, ease: 'none', immediateRender: false }, cue('p7:phone') - 0.3);
  const bz = label(world, 'BZZ?', { x: 960, y: 885, size: 64, color: C.cyan, cls: 't-mono' }); gsap.set(bz, { autoAlpha: 0 });
  show(bz, cue('p7:buzz') - 0.05); hide(bz, BZ.e + 0.1);

  // ------------------------------------------------------------ p8: a buzz that never happened
  tl.to(PH, { x: 400, y: 520, s: 0.62, duration: 0.6, ease: 'power3.inOut' }, P8 - 0.1);
  const nh = lab('NEVER HAPPENED', 400, 790, C.cyan); fx.in(tl, nh, cue('p8:never') - 0.15);
  const PX = (i, n, w) => 1240 + (i - (n - 1) / 2) * w;
  const stu = el('div', 'layer'); world.appendChild(stu);
  const sp = [...Array(10)].map((_, i) => figure(stu, { x: PX(i, 10, 84), y: 330, size: 92, color: C.paper }));
  const ls = lab('STUDENTS', 1240, 200, C.cyan); fx.in(tl, ls, cue('p8:students') - 0.2);
  sp.forEach((p, i) => fx.in(tl, p, cue('p8:survey') - 0.1 + i * 0.05, { dur: 0.3 }));
  const n9 = headline(world, 'Nearly _9_ _in_ _10_', { x: 1240, y: 455, size: 84, width: 1000 });
  fx.words(tl, n9, cue('p8:nine') - 0.2, { stagger: 0.08 });
  sp.forEach((p, i) => { if (i !== 6) tl.to(p.querySelectorAll('path, circle'), { fill: C.coral, duration: 0.25 }, cue('p8:nine') - 0.1 + i * 0.04); });
  ctx.sfx('pop', cue('p8:nine') - 0.1, { gain: 0.3 });
  const hs = lab('HOSPITAL STAFF', 1240, 590, C.cyan); fx.in(tl, hs, cue('p8:hospital') - 0.25);
  const st = el('div', 'layer'); world.appendChild(st);
  const hp = [0, 1, 2].map((i) => figure(st, { x: PX(i, 3, 110), y: 710, size: 92, color: C.paper }));
  hp.forEach((p, i) => fx.in(tl, p, cue('p8:another') - 0.1 + i * 0.07, { dur: 0.3 }));
  const n23 = headline(world, 'About _2_ _in_ _3_', { x: 1240, y: 845, size: 84, width: 1000 });
  fx.words(tl, n23, cue('p8:two') - 0.2, { stagger: 0.08 });
  hp.forEach((p, i) => { if (i < 2) tl.to(p.querySelectorAll('path, circle'), { fill: C.coral, duration: 0.25 }, cue('p8:thirds') - 0.1 + i * 0.06); });
  ctx.sfx('pop', cue('p8:thirds') - 0.1, { gain: 0.3, pitch: 2 });
  for (const n of [nh, stu, st, ls, hs, n9, n23]) fx.out(tl, n, IDEA);
  tl.to(PH, { a: 0, duration: 0.25, ease: 'none' }, IDEA);
  // the expected buzz: a thought bubble from Lobe
  const lobe8 = Lobe(world, { x: 680, y: 620, size: 320 }); lobe8.idle(ctx, { amp: 6 }); lobe8.look(0.8, -0.7);
  fx.in(tl, lobe8, IDEA + 0.15); ctx.sfx('pop', IDEA + 0.2, { gain: 0.3 });
  const bs = svgLayer(back);                                     // under the canvas, so the phone icon sits inside it
  const bub = svg('g', {}, [
    svg('circle', { cx: 875, cy: 470, r: 16, fill: C.ink3 }), svg('circle', { cx: 935, cy: 420, r: 26, fill: C.ink3 }),
    svg('rect', { x: 990, y: 150, width: 600, height: 420, rx: 120, fill: 'rgba(2,4,14,.4)', transform: 'translate(10 14)' }),
    svg('rect', { x: 990, y: 150, width: 600, height: 420, rx: 120, fill: C.ink3 }),
  ]);
  bs.appendChild(bub); gsap.set(bub, { autoAlpha: 0 });
  tl.fromTo(bub, { autoAlpha: 0, scale: 0.85, svgOrigin: '1000 450' }, { autoAlpha: 1, scale: 1, duration: 0.35, ease: 'back.out(1.6)', immediateRender: false }, cue('p8:idea') - 0.2);
  tl.fromTo(BUB, { a: 0 }, { a: 1, duration: 0.3, ease: 'none', immediateRender: false }, cue('p8:idea') + 0.05);
  const ex = lab('EXPECTS IT', 1290, 650, C.cyan); fx.in(tl, ex, cue('p8:expects') - 0.15);
  lobe8.squint(tl, cue('p8:expects'), 0.6, 0.35); lobe8.surprise(tl, cue('p8:feels') - 0.05, 0.6);
  const nt = lab("ISN'T THERE", 1290, 760, C.coral); fx.in(tl, nt, cue('p8:there') - 0.25);
  for (const n of [bub, ex, nt]) fx.out(tl, n, P9 - 0.3);
  tl.to(BUB, { a: 0, duration: 0.25, ease: 'none' }, P9 - 0.3);

  // ------------------------------------------------------------ p9: expect it, feel it; the second count
  const k9 = keyPhrase(world, 'Expect it, *feel* it', { x: 1240, y: 470, size: 110 });
  fx.in(tl, k9, cue('p9:Expecting') - 0.1); ctx.sfx('whoosh', cue('p9:Expecting') - 0.3, { gain: 0.3 });
  lobe8.lookTo(tl, cue('p9:Expecting'), 0.9, -0.2); lobe8.blink(tl, cue('p9:Hold')); lobe8.squint(tl, cue('p9:that') - 0.1, 0.5, 0.35);
  fx.out(tl, k9, cue('p9:Now') - 0.3);
  tl.to(lobe8, { x: 520, duration: 0.5, ease: 'power3.inOut' }, cue('p9:Now') - 0.3);
  const cc = countCard(world, { x: 1180, y: 520, tl });
  fx.in(tl, cc.node, cue('p9:Now') - 0.1); ctx.sfx('swish', cue('p9:Now') - 0.1, { gain: 0.35 });
  cc.highlight('yawns', cue('p9:second') - 0.1);
  lobe8.lookTo(tl, cue('p9:Now'), 1, -0.1);
}
