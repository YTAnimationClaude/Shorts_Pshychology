// Chapter 2: why the fingers switch (diagrams, no test).
// s1 a lab: the scientist pawn ("SCOTT KELSO"), a participant at a table wagging both index fingers in parallel with
// a metronome that speeds up. s2 a pattern-vs-speed graph: a ball rides the PARALLEL level, steps down to MIRROR
// ("SUDDEN"); a second ball starts in MIRROR and never jumps; slowing down never goes back ("NEVER BACK").
// s3 two forearms with muscle bands: mirror = the same bands at once, parallel = they take turns; slow = either,
// fast = mirror wins; then three people with different switch speeds. s4 Kelso + 2, the maths card (a sudden step),
// water drop -> ice cube. s5 THE LANDSCAPE: a ball in the shallow PARALLEL valley; as speed rises that valley
// flattens, the ball wobbles more, a small push tips it into the deep MIRROR valley, where it barely wobbles.
// s6 two hands wagging separately join into one coral-linked shape: "One system". s7 "Just timing", a line and a
// circle, the pen; Lobe looks at it.
import { C, el, svg, clamp } from '/engine/js/core.js';
import { background, label, keyPhrase, headline, card, Lobe, fx, svgLayer, arrow, figure, canvas2d, stamp } from '/engine/js/kit.js';
import { scene, fingerHand, bandsFor, metronome, pen, cyclesRamp, cyclesPL, crossings, check, cross, sstep, prog, D2R, TAU, mix } from './lib/c23_hands.js';

const PI = Math.PI;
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
  const world = ctx.layer('world', 10), lobeL = ctx.layer('lobe', 15), ui = ctx.layer('ui', 20);
  for (const l of [world, lobeL, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);
  const sceneIn = (n, at, d = 0.35) => { gsap.set(n, { autoAlpha: 0 }); tl.to(n, { autoAlpha: 1, duration: d, ease: 'none' }, at); };
  const sceneOut = (n, at, d = 0.3) => tl.to(n, { autoAlpha: 0, duration: d, ease: 'none' }, at);

  // ================================================================ s1: the lab
  const S1 = scene(world);
  sceneIn(S1, 0.05, 0.2); sceneOut(S1, cue('s2') - 0.35);
  const sci = figure(S1, { x: 330, y: 560, size: 250, color: C.paper });
  const board = card(S1, { x: 400, y: 640, w: 86, h: 116, fill: C.cyan, radius: 12, rim: 'rgba(255,255,255,.5)', rotate: 8 });
  fx.in(tl, sci, cue('s1') - 0.1); fx.in(tl, board, cue('s1') + 0.15);
  const lKelso = label(S1, 'SCOTT KELSO', { x: 330, y: 800, size: 52, color: C.cyan, cls: 't-mono' });
  fx.in(tl, lKelso, cue('s1:Scott') - 0.12); ctx.sfx('pop', cue('s1:Scott') - 0.1, { gain: 0.4 });

  const lab = scene(S1);
  const part = figure(lab, { x: 1010, y: 640, size: 300, color: '#E9E4D8' });
  const v1 = svgLayer(lab);
  const hL = fingerHand(v1, { x: 850, y: 560, s: 0.32, side: 'L' }), hR = fingerHand(v1, { x: 1170, y: 560, s: 0.32, side: 'R' });
  v1.append(
    svg('rect', { x: 760, y: 742, width: 22, height: 170, rx: 8, fill: '#26304C' }),
    svg('rect', { x: 1580, y: 742, width: 22, height: 170, rx: 8, fill: '#26304C' }),
    svg('rect', { x: 690, y: 716, width: 980, height: 34, rx: 12, fill: '#3A4566' }),
    svg('rect', { x: 690, y: 716, width: 980, height: 8, rx: 4, fill: '#56628A' }),
  );
  const met = metronome(v1, { x: 1460, y: 716, s: 0.8 });
  const tLab = cue('s1:lab') - 0.2;
  gsap.set(lab, { autoAlpha: 0 }); tl.fromTo(lab, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.45, ease: 'power3.out', immediateRender: false }, tLab);
  ctx.sfx('swish', tLab, { gain: 0.45 });
  const lPar = label(S1, 'PARALLEL', { x: 1010, y: 360, size: 52, color: C.cyan, cls: 't-mono' });
  fx.in(tl, lPar, cue('s1:parallel') - 0.12);
  const lFast = label(S1, 'FASTER', { x: 1460, y: 430, size: 52, color: C.sun, cls: 't-mono' });
  fx.in(tl, lFast, cue('s1:faster') - 0.15);
  // metronome and fingers: one swing function, speeding up from "People" to just after "faster"
  const P0 = cue('s1:People'), P1 = cue('s1:faster') + 0.8, S1end = cue('s2') - 0.05;
  const cyc1 = (t) => cyclesRamp(t, P0, P1, 0.7, 1.7);
  ctx.onFrame((t) => {
    if (t > S1end + 0.1) return;
    const sw = Math.sin(TAU * cyc1(t));
    met.set(24 * sw); hL.set(22 * sw); hR.set(22 * sw);
  });
  for (const at of crossings(cyc1, tLab + 0.3, S1end - 0.3)) ctx.sfx('tick', at, { gain: 0.22, pitch: 2 });

  // ================================================================ s2: pattern vs speed
  const S2 = scene(world); const T2 = cue('s2');
  sceneIn(S2, T2 - 0.15); sceneOut(S2, cue('s3') - 0.35);
  const AX0 = 440, AX1 = 1640, AY = 800, LP = 430, LM = 640, XS = 1060;
  const v2 = svgLayer(S2);
  v2.append(
    svg('path', { d: `M${AX0 - 30} ${AY} L${AX1 + 40} ${AY}`, stroke: 'rgba(244,241,234,.55)', 'stroke-width': 6, 'stroke-linecap': 'round' }),
    svg('path', { d: `M${AX1 + 14} ${AY - 18} L${AX1 + 42} ${AY} L${AX1 + 14} ${AY + 18}`, fill: 'none', stroke: 'rgba(244,241,234,.55)', 'stroke-width': 6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }),
    svg('path', { d: `M${AX0} ${LP} L${AX1} ${LP}`, stroke: 'rgba(244,241,234,.10)', 'stroke-width': 4, 'stroke-dasharray': '10 14' }),
    svg('path', { d: `M${AX0} ${LM} L${AX1} ${LM}`, stroke: 'rgba(244,241,234,.10)', 'stroke-width': 4, 'stroke-dasharray': '10 14' }),
  );
  const lSpeed = label(S2, 'SPEED', { x: 1560, y: 856, size: 48, color: C.cyan, cls: 't-mono' });
  const lvP = label(S2, 'PARALLEL', { x: 250, y: LP, size: 48, color: C.paper, weight: 700 });
  const lvM = label(S2, 'MIRROR', { x: 250, y: LM, size: 48, color: C.paper, weight: 700 });
  fx.in(tl, lSpeed, cue('s2:speed') - 0.2); fx.in(tl, lvP, cue('s2:parallel') - 0.15); fx.in(tl, lvM, cue('s2:mirror') - 0.15);
  const c2 = canvas2d(S2);
  const iL = fingerHand(v2, { x: 0, y: 0, s: 0.24, side: 'L' }), iR = fingerHand(v2, { x: 0, y: 0, s: 0.24, side: 'R' });
  const icons = svg('g', {}); v2.appendChild(icons); icons.append(iL.g, iR.g);
  // ball 1: rides PARALLEL, steps down at XS on "jumped", rides MIRROR to the end
  const Ta = T2 + 0.1, Tj0 = cue('s2:jumped') - 0.15, Tj1 = Tj0 + 0.28, Tc = cue('s2:Not') + 0.9;
  const b1 = (t) => {
    if (t < Tj0) { const u = prog(t, Ta, Tj0); return [AX0 + (XS - AX0) * (u * u * 0.4 + u * 0.6), LP, 0]; }
    if (t < Tj1) { const u = sstep(prog(t, Tj0, Tj1)); return [XS, LP + (LM - LP) * u, u]; }
    const u = prog(t, Tj1, Tc); return [XS + (AX1 - XS) * (1 - (1 - u) * (1 - u)), LM, 1];
  };
  // ball 2 (cyan): starts in MIRROR, crosses without a jump, then slows back to x 900
  const Td = cue('s2:started') - 0.15, Te = cue('s2:all') + 0.3, Tf = cue('s2:slowing') - 0.1, Tg = cue('s2:back') - 0.35, XB = 900;
  const b2 = (t) => {
    if (t < Tf) { const u = sstep(prog(t, Td, Te)); return [AX0 + (AX1 - AX0) * u, LM]; }
    const u = sstep(prog(t, Tf, Tg)); return [AX1 + (XB - AX1) * u, LM];
  };
  const S2st = { show1: 0, dim1: 0, show2: 0, icon2: 0 };
  tl.to(S2st, { show1: 1, duration: 0.3 }, Ta - 0.1);
  tl.to(S2st, { dim1: 1, duration: 0.4 }, Td - 0.3);
  tl.to(S2st, { show2: 1, duration: 0.3 }, Td - 0.1);
  gsap.set(icons, { autoAlpha: 0 }); tl.to(icons, { autoAlpha: 1, duration: 0.3 }, Ta);
  tl.to(icons, { autoAlpha: 0, duration: 0.2 }, Td - 0.45); tl.to(icons, { autoAlpha: 1, duration: 0.25 }, Td);
  tl.to(icons, { autoAlpha: 0, duration: 0.25 }, cue("s2:didn't") - 0.35);
  const cycI = cyclesPL([[Ta, 0.8], [Tj0, 2.0], [Td, 2.0], [Td + 0.01, 1.6], [Te, 1.6], [Tg, 0.9]]);
  ctx.onFrame((t) => {
    const g = c2.g; g.clearRect(0, 0, 1920, 1080);
    if (t < Ta - 0.2 || t > cue('s3')) return;
    // trajectory 1
    const [x1, y1, m1] = b1(t);
    g.save(); g.globalAlpha = S2st.show1 * (1 - 0.65 * S2st.dim1); g.strokeStyle = C.sun; g.lineWidth = 9; g.lineCap = 'round'; g.lineJoin = 'round';
    g.beginPath(); g.moveTo(AX0, LP);
    if (t < Tj0) g.lineTo(x1, LP); else { g.lineTo(XS, LP); g.lineTo(XS, y1); if (t >= Tj1) g.lineTo(x1, LM); }
    g.stroke(); g.restore();
    disc(g, x1, y1, 24, C.sun, '#D9A514', S2st.show1 * (1 - 0.65 * S2st.dim1));
    // trajectory 2
    let x2 = AX0, y2 = LM;
    if (S2st.show2 > 0) {
      [x2, y2] = b2(t);
      g.save(); g.globalAlpha = S2st.show2; g.strokeStyle = C.cyan; g.lineWidth = 9; g.lineCap = 'round';
      const far = t < Tf ? x2 : AX1;
      g.beginPath(); g.moveTo(AX0, LM); g.lineTo(far, LM); g.stroke(); g.restore();
      disc(g, x2, y2, 24, C.cyan, '#1C9CC4', S2st.show2);
    }
    // the finger icons ride the current ball, showing its pattern
    const two = t >= Td - 0.2;
    const [ix, iy] = two ? [x2, y2] : [x1, y1];
    const mm = two ? 1 : m1;                         // 0 parallel, 1 mirror
    const ph = TAU * cycI(t), A = 22;
    iL.pos(ix - 52, iy - 96); iR.pos(ix + 52, iy - 96);
    iL.set(A * Math.sin(ph)); iR.set(A * Math.sin(ph + PI * mm));
  });
  // SUDDEN, NO JUMP, SLOWER, NEVER BACK
  const sud = stamp(S2, 'Sudden', { x: 760, y: 535, size: 74, color: C.coral, rotate: -6 });
  fx.stamp(tl, sud, cue('s2:Suddenly') - 0.05); ctx.sfx('thud', cue('s2:Suddenly') + 0.12, { gain: 0.5 }); fx.out(tl, sud, Td - 0.4);
  ctx.sfx('drop', Tj0, { gain: 0.45 });
  const lNo = label(S2, 'NO JUMP', { x: 700, y: 708, size: 48, color: C.cyan, cls: 't-mono' });
  fx.in(tl, lNo, cue('s2:no') - 0.15); fx.out(tl, lNo, cue('s2:Even') - 0.1);
  const lSlow = label(S2, 'SLOWER', { x: 1330, y: 708, size: 48, color: C.cyan, cls: 't-mono' });
  fx.in(tl, lSlow, Tf); fx.out(tl, lSlow, cue('s3') - 0.6);
  const back = arrow(v2, XB, LM - 44, XB, LP + 30, { color: C.coral, width: 9, bend: -0.35 });
  fx.draw(tl, back.path, cue("s2:didn't") - 0.1, 0.4); gsap.set(back.head, { autoAlpha: 0 }); tl.to(back.head, { autoAlpha: 1, duration: 0.1 }, cue("s2:didn't") + 0.25);
  const bx = cross(v2, XB - 36, (LM + LP) / 2 + 4, 56, C.coral); gsap.set(bx, { autoAlpha: 0, transformOrigin: '50% 50%' });
  tl.fromTo(bx, { autoAlpha: 0, scale: 1.8 }, { autoAlpha: 1, scale: 1, duration: 0.2, ease: 'power4.in', immediateRender: false }, cue('s2:back') - 0.25);
  const nb = stamp(S2, 'Never back', { x: 600, y: 535, size: 60, color: C.coral, rotate: -6 });
  fx.stamp(tl, nb, cue('s2:back') - 0.1); ctx.sfx('thud', cue('s2:back') + 0.08, { gain: 0.45 });

  // ================================================================ s3: muscles
  const S3 = scene(world); const T3 = cue('s3');
  sceneIn(S3, T3 - 0.15);
  const v3 = svgLayer(S3);
  const fL = fingerHand(v3, { x: 760, y: 480, s: 0.72, side: 'L', arm: 300, bands: true });
  const fR = fingerHand(v3, { x: 1160, y: 480, s: 0.72, side: 'R', arm: 300, bands: true });
  const arms = svg('g', {}); v3.appendChild(arms); arms.append(fL.g, fR.g);
  gsap.set(arms, { autoAlpha: 0 }); tl.fromTo(arms, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.45, ease: 'power3.out', immediateRender: false }, T3 - 0.1);
  const H3 = (txt, a, b) => { const h = headline(S3, txt, { x: 960, y: 118, size: 76, width: 1500 }); fx.in(tl, h, a); fx.out(tl, h, b); return h; };
  const tPar = cue('s3:parallel') - 0.2, tSlow = cue('s3:Slowly') - 0.15, tFav = cue('s3:favorite') - 0.35, tDiff = cue('s3:And') - 0.2;
  H3('Mirror: *same* muscles', T3 + 0.1, tPar - 0.25);
  H3('Parallel: take *turns*', tPar, tSlow - 0.25);
  H3('Slow: *either* one', tSlow, cue('s3:But') - 0.1);
  H3('Fast: *mirror* wins', cue('s3:speed') - 0.1, tDiff - 0.25);
  // one swing; mode m: 1 mirror, 0 parallel (right finger's phase shifted by pi*m, continuous)
  const cyc3 = cyclesPL([[T3, 1.1], [tSlow - 0.3, 1.1], [tSlow + 0.5, 0.6], [cue('s3:speed') - 0.2, 0.6], [cue('s3:speed') + 0.8, 2.1]]);
  const M3 = { m: 1 };
  tl.to(M3, { m: 0, duration: 0.45, ease: 'power2.inOut' }, tPar - 0.1);
  tl.to(M3, { m: 1, duration: 0.45, ease: 'power2.inOut' }, cue('s3:either') - 0.3);
  tl.to(M3, { m: 0, duration: 0.45, ease: 'power2.inOut' }, cue('s3:one') + 0.2);
  tl.to(M3, { m: 1, duration: 0.3, ease: 'power2.inOut' }, tFav);
  ctx.onFrame((t) => {
    if (t < T3 - 0.3 || t > tDiff + 0.4) return;
    const ph = TAU * cyc3(t), aL = 22 * Math.sin(ph), aR = 22 * Math.sin(ph + PI * M3.m);
    fL.set(aL); fR.set(aR);
    fL.setBands(...bandsFor('L', aL)); fR.setBands(...bandsFor('R', aR));
  });
  ctx.sfx('swish', tFav, { gain: 0.4 });
  fx.out(tl, arms, tDiff, { y: 0 });
  // different for every person: three pawns, each with its own switch point on a speed track
  const ppl = scene(S3); const v3b = svgLayer(ppl);
  const lSw = label(ppl, 'SWITCH SPEED', { x: 960, y: 170, size: 52, color: C.cyan, cls: 't-mono' });
  fx.in(tl, lSw, cue('s3:switch') - 0.15);
  const pts = [0.34, 0.74, 0.52];
  pts.forEach((p, i) => {
    const x = 560 + i * 400;
    const f = figure(ppl, { x, y: 430, size: 210, color: C.paper }); fx.in(tl, f, tDiff + 0.15 + i * 0.12);
    const trk = svg('rect', { x: x - 160, y: 600, width: 320, height: 16, rx: 8, fill: 'rgba(244,241,234,.16)' });
    const fill = svg('rect', { x: x - 160, y: 600, width: 0, height: 16, rx: 8, fill: C.sun });
    const mk = svg('rect', { x: x - 160 + 320 * p - 7, y: 578, width: 14, height: 60, rx: 7, fill: C.coral });
    v3b.append(trk, fill, mk); gsap.set([trk, fill], { autoAlpha: 0 }); tl.to([trk, fill], { autoAlpha: 1, duration: 0.25 }, tDiff + 0.3 + i * 0.12);
    const a = cue('s3:speed#2') + i * 0.35;
    tl.to(fill, { attr: { width: 320 * p }, duration: 0.8, ease: 'power2.in' }, a);
    gsap.set(mk, { autoAlpha: 0, transformOrigin: '50% 50%' }); tl.fromTo(mk, { autoAlpha: 0, scaleY: 0.3 }, { autoAlpha: 1, scaleY: 1, duration: 0.2, ease: 'back.out(3)', immediateRender: false }, a + 0.8);
    ctx.sfx('pop', a + 0.8, { gain: 0.4, pitch: i * 2 });
  });
  const kDiff = keyPhrase(ppl, '*Different* for every person', { x: 960, y: 820, size: 84 });
  fx.in(tl, kDiff, cue('s3:different') - 0.15);
  sceneOut(S3, cue('s4') - 0.35);

  // ================================================================ s4: Kelso + 2, sudden change of state
  const S4 = scene(world); const T4 = cue('s4');
  sceneIn(S4, T4 - 0.15, 0.2); sceneOut(S4, cue('s5') - 0.35);
  const pK = figure(S4, { x: 400, y: 520, size: 240, color: C.paper });
  const pA = figure(S4, { x: 250, y: 560, size: 190, color: '#CFC9BC' }), pB = figure(S4, { x: 550, y: 560, size: 190, color: '#CFC9BC' });
  S4.insertBefore(pA, pK); S4.insertBefore(pB, pK);
  fx.in(tl, pK, T4 - 0.1); fx.in(tl, pA, cue('s4:two') - 0.15); fx.in(tl, pB, cue('s4:two') - 0.02);
  const lK2 = label(S4, 'KELSO + 2', { x: 400, y: 740, size: 52, color: C.cyan, cls: 't-mono' });
  fx.in(tl, lK2, cue('s4:two') - 0.1);
  const mc = card(S4, { x: 1220, y: 450, w: 860, h: 520, fill: C.ink3, radius: 32, rim: 'rgba(120,140,255,.35)' });
  fx.in(tl, mc, cue('s4:borrowing') - 0.2); ctx.sfx('swish', cue('s4:borrowing') - 0.2, { gain: 0.4 });
  const mv = svgLayer(mc, { w: 860, h: 520 });
  const stepD = (() => { let d = ''; for (let i = 0; i <= 60; i++) { const u = i / 60, x = 90 + 680 * u, y = 380 - 260 / (1 + Math.exp(-(u - 0.55) * 34)); d += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1); } return d; })();
  const axes = svg('path', { d: 'M90 80 L90 420 L790 420', fill: 'none', stroke: 'rgba(244,241,234,.35)', 'stroke-width': 5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  const stepP = svg('path', { d: stepD, fill: 'none', stroke: C.sun, 'stroke-width': 10, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  const mathG = svg('g', {}, [axes, stepP]); mv.appendChild(mathG);
  gsap.set(axes, { autoAlpha: 0 }); tl.to(axes, { autoAlpha: 1, duration: 0.3 }, cue('s4:math') - 0.2);
  fx.draw(tl, stepP, cue('s4:math') - 0.05, 0.9);
  const lState = label(S4, 'SUDDEN CHANGE OF STATE', { x: 1220, y: 790, size: 52, color: C.cyan, cls: 't-mono' });
  fx.in(tl, lState, cue('s4:sudden') - 0.12); ctx.sfx('pop', cue('s4:sudden') - 0.1, { gain: 0.4 });
  // a sun dot runs along the step, again and again
  const sd = svg('circle', { r: 20, fill: C.sun }); mv.appendChild(sd); gsap.set(sd, { autoAlpha: 0 });
  const tD0 = cue('s4:sudden'), tD1 = cue('s4:water') - 0.45;
  tl.to(sd, { autoAlpha: 1, duration: 0.2 }, tD0); tl.to(sd, { autoAlpha: 0, duration: 0.2 }, tD1);
  ctx.onFrame((t) => {
    if (t < tD0 - 0.1 || t > tD1 + 0.3) return;
    const u = (((t - tD0) / 1.6) % 1 + 1) % 1, uu = sstep(u * 1.15);
    sd.setAttribute('cx', (90 + 680 * uu).toFixed(1)); sd.setAttribute('cy', (380 - 260 / (1 + Math.exp(-(uu - 0.55) * 34)) - 2).toFixed(1));
  });
  tl.to(mathG, { autoAlpha: 0, duration: 0.3 }, tD1);
  // water drop -> ice cube
  const drop = svg('g', { transform: 'translate(230 270)' }, [
    svg('ellipse', { cx: 8, cy: 112, rx: 80, ry: 12, fill: 'rgba(3,5,16,.4)' }),
    svg('path', { d: 'M0 -120 C34 -64 84 -14 84 30 C84 78 46 104 0 104 C-46 104 -84 78 -84 30 C-84 -14 -34 -64 0 -120 Z', fill: '#4FB8E8' }),
    svg('path', { d: 'M0 -120 C34 -64 84 -14 84 30 C84 78 46 104 0 104 C30 90 54 64 54 30 C54 -10 24 -56 0 -120 Z', fill: '#2E8CC0' }),
    svg('path', { d: 'M-50 26 C-50 -4 -36 -30 -22 -52', fill: 'none', stroke: '#A3EFFF', 'stroke-width': 12, 'stroke-linecap': 'round' }),
  ]);
  const cube = svg('g', { transform: 'translate(630 270)' }, [
    svg('ellipse', { cx: 10, cy: 112, rx: 104, ry: 13, fill: 'rgba(3,5,16,.4)' }),
    svg('path', { d: 'M-92 -60 L20 -98 L102 -62 L102 70 L-10 108 L-92 72 Z', fill: '#7FD6F0' }),
    svg('path', { d: 'M-10 -22 L102 -62 L102 70 L-10 108 Z', fill: '#4FB8E8' }),
    svg('path', { d: 'M-92 -60 L20 -98 L102 -62 L-10 -22 Z', fill: '#D6F7FF' }),
    svg('path', { d: 'M-70 -20 L-70 40', stroke: '#F4FDFF', 'stroke-width': 12, 'stroke-linecap': 'round' }),
  ]);
  const arr = arrow(mv, 360, 270, 500, 270, { color: C.paper, width: 9, bend: 0 });
  mv.append(drop, cube);
  for (const n of [drop, cube]) gsap.set(n, { autoAlpha: 0 });
  gsap.set(arr, { autoAlpha: 0 });
  tl.fromTo(drop, { autoAlpha: 0, scale: 0.6, svgOrigin: '230 270' }, { autoAlpha: 1, scale: 1, duration: 0.35, ease: 'back.out(2)', immediateRender: false }, cue('s4:water') - 0.25);
  tl.to(arr, { autoAlpha: 1, duration: 0.2 }, cue('s4:into') - 0.15);
  tl.fromTo(cube, { autoAlpha: 0, scale: 0.6, svgOrigin: '630 270' }, { autoAlpha: 1, scale: 1, duration: 0.3, ease: 'back.out(2.4)', immediateRender: false }, cue('s4:ice') - 0.12);
  ctx.sfx('pop', cue('s4:water') - 0.2, { gain: 0.4, pitch: -2 }); ctx.sfx('shimmer', cue('s4:ice') - 0.1, { gain: 0.35 });

  // ================================================================ s5: the landscape (key visual)
  const S5 = scene(world); const T5 = cue('s5');
  sceneIn(S5, T5 - 0.2, 0.25); sceneOut(S5, cue('s6') - 0.35);
  const c5 = canvas2d(S5);
  const XP = 620, XM = 1300;                                    // x of the parallel (phi = pi) and mirror (phi = 0) valleys
  const xOf = (phi) => XP + ((PI - phi) / PI) * (XM - XP);
  const phiOf = (x) => PI - ((x - XP) / (XM - XP)) * PI;
  const V = (phi, b) => -Math.cos(phi) - b * Math.cos(2 * phi);
  const Y0 = 520, K = 120;
  const yOf = (phi, b) => Y0 - K * V(phi, b);
  const XL = 200, XR = 1720;
  // speed -> b (depth of the parallel valley)
  const W0 = cue('s5:Just'), WP = cue('s5:push'), TIP = cue('s5:tips'), ROLL = 1.15;
  const bAt = (t) => t < W0 ? 1 : t < WP ? 1 - 0.68 * sstep(prog(t, W0, WP)) : 0.32 - 0.14 * sstep(prog(t, WP, TIP + 0.3));
  const cycW = cyclesPL([[T5, 1.5], [W0, 1.5], [WP, 0.85]]);
  const wob = (t) => PI + (0.04 * PI + 0.26 * PI * sstep(prog(t, W0 + 0.4, WP))) * Math.sin(TAU * cycW(t));
  const phi0 = wob(TIP);
  const ballPhi = (t) => {
    if (t < TIP) return wob(t);
    const u = (t - TIP) / ROLL;
    if (u <= 1) return phi0 + (0 - phi0) * (u * u * (1.6 - 0.6 * u));   // accelerates downhill, arrives fast
    const tau = t - TIP - ROLL;
    return -0.2 * PI * Math.exp(-tau / 0.45) * Math.sin(TAU * 1.25 * tau) + 0.014 * PI * Math.sin(TAU * 1.6 * tau) * (1 - Math.exp(-tau / 0.6));
  };
  const L5 = { curve: 0, ball: 0, push: 0, alpha: 1 };
  tl.to(L5, { curve: 1, duration: 0.9, ease: 'power2.inOut' }, T5 - 0.15);
  tl.to(L5, { ball: 1, duration: 0.35, ease: 'back.out(2)' }, T5 + 0.55);
  tl.to(L5, { push: 1, duration: 0.2 }, WP - 0.15); tl.to(L5, { push: 0, duration: 0.25 }, TIP + 0.35);
  ctx.sfx('drop', T5 + 0.55, { gain: 0.35, pitch: 4 });
  ctx.sfx('rise', W0 + 0.5, { gain: 0.25 });
  ctx.sfx('whoosh', TIP, { gain: 0.5 }); ctx.sfx('thud', TIP + ROLL, { gain: 0.45 });
  const ballXY = (t, b) => {
    const p = ballPhi(t), x = xOf(p), y = yOf(p, b);
    const dp = 0.002, dydx = (yOf(p - dp, b) - yOf(p + dp, b)) / (xOf(p - dp) - xOf(p + dp));
    const n = Math.hypot(1, dydx), R = 36;
    return [x + (dydx / n) * R, y - R / n];
  };
  ctx.onFrame((t) => {
    const g = c5.g; g.clearRect(0, 0, 1920, 1080);
    if (t < T5 - 0.3 || t > cue('s6')) return;
    const b = bAt(t);
    const xEnd = XL + (XR - XL) * L5.curve;
    // ground under the curve
    g.save();
    g.beginPath(); g.moveTo(XL, 1080);
    for (let x = XL; x <= xEnd; x += 6) g.lineTo(x, yOf(phiOf(x), b));
    g.lineTo(xEnd, 1080); g.closePath();
    const gr = g.createLinearGradient(0, 380, 0, 1000); gr.addColorStop(0, 'rgba(244,241,234,.10)'); gr.addColorStop(1, 'rgba(244,241,234,0)');
    g.fillStyle = gr; g.fill();
    g.beginPath();
    for (let x = XL; x <= xEnd; x += 6) { const y = yOf(phiOf(x), b); if (x === XL) g.moveTo(x, y); else g.lineTo(x, y); }
    g.strokeStyle = C.paper; g.lineWidth = 9; g.lineCap = 'round'; g.lineJoin = 'round'; g.stroke();
    g.restore();
    if (L5.ball <= 0) return;
    // the ball: a short fading trail while it wobbles or rolls, then the ball itself
    for (let k = 6; k >= 1; k--) {
      const tk = t - k * 0.035; if (tk < T5 + 0.6) continue;
      const [tx, ty] = ballXY(tk, bAt(tk));
      disc(g, tx, ty, 36, C.sun, null, 0.07 * (7 - k) * 0.5);
    }
    const [bx, by] = ballXY(t, b);
    const r = 36 * L5.ball;
    disc(g, bx, by + (1 - L5.ball) * -40, r, C.sun, '#D9A514');
    // the push: a small coral arrow from the left
    if (L5.push > 0) {
      g.save(); g.globalAlpha = L5.push; g.strokeStyle = C.coral; g.fillStyle = C.coral; g.lineWidth = 10; g.lineCap = 'round';
      const ax = bx - 150, ay = by;
      g.beginPath(); g.moveTo(ax, ay); g.lineTo(ax + 78, ay); g.stroke();
      g.beginPath(); g.moveTo(ax + 104, ay); g.lineTo(ax + 72, ay - 22); g.lineTo(ax + 72, ay + 22); g.closePath(); g.fill();
      g.restore();
    }
  });
  const lvP5 = label(S5, 'PARALLEL', { x: XP, y: 652, size: 52, color: C.paper, weight: 700 });
  const lvM5 = label(S5, 'MIRROR', { x: XM, y: 862, size: 52, color: C.paper, weight: 700 });
  fx.in(tl, lvP5, T5 + 0.5); fx.in(tl, lvM5, T5 + 0.75);
  // speed gauge (top left)
  const gauge = el('div', 'abs', { left: '120px', top: '120px', width: '640px', height: '70px' }); S5.appendChild(gauge);
  gauge.append(el('div', 't-mono abs', { left: 0, top: '6px', fontSize: '48px', color: C.cyan, letterSpacing: '.08em' }, 'SPEED'));
  const gTrack = el('div', 'abs', { left: '200px', top: '26px', width: '420px', height: '18px', borderRadius: '9px', background: 'rgba(244,241,234,.14)' });
  const gFill = el('div', 'abs', { left: 0, top: 0, width: '420px', height: '18px', borderRadius: '9px', background: C.sun, transformOrigin: '0 50%' });
  gTrack.appendChild(gFill); gauge.appendChild(gTrack);
  fx.fadeIn(tl, gauge, cue('s5:prediction') - 0.1, 0.3);
  ctx.onFrame((t) => { if (t < T5 || t > cue('s6')) return; gsap.set(gFill, { scaleX: 0.12 + 0.88 * (1 - bAt(t)) / 0.82 }); });
  tl.to(gauge, { autoAlpha: 0, duration: 0.3 }, cue('s5:Later') - 0.4);
  // warning signs: an inset trace whose wobble grows before the switch; found (mint check)
  const ws = card(S5, { x: 470, y: 250, w: 640, h: 250, fill: C.ink3, radius: 28, rim: 'rgba(120,140,255,.35)' });
  const wsL = label(ws, 'WARNING SIGNS', { x: 280, y: 58, size: 48, color: C.coral, weight: 700 });
  const wsv = svgLayer(ws, { w: 640, h: 250 });
  let wd = ''; for (let i = 0; i <= 200; i++) { const u = i / 200, x = 50 + 480 * u, a = u < 0.8 ? 6 + 46 * Math.pow(u / 0.8, 1.6) : 5; const y = (u < 0.8 ? 160 : 196) + a * Math.sin(u * 46); wd += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1); }
  const wpath = svg('path', { d: wd, fill: 'none', stroke: C.sun, 'stroke-width': 6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }); wsv.appendChild(wpath);
  const ck = check(wsv, 570, 58, 56, C.mint); gsap.set(ck, { autoAlpha: 0 });
  fx.in(tl, ws, cue('s5:experiments') - 0.1); fx.draw(tl, wpath, cue('s5:experiments') + 0.15, 1.2);
  tl.to(ck, { autoAlpha: 1, duration: 0.15 }, cue('s5:found') - 0.05); ctx.sfx('ding', cue('s5:found'), { gain: 0.4 });
  fx.out(tl, ws, cue('s5:mirror') - 0.45);
  const kBar = keyPhrase(S5, 'Mirror *barely* wobbles', { x: 1000, y: 250, size: 84 });
  fx.in(tl, kBar, cue('s5:barely') - 0.2);

  // ================================================================ s6: one system
  const S6 = scene(world); const T6 = cue('s6');
  sceneIn(S6, T6 - 0.15, 0.2);
  const v6 = svgLayer(S6);
  const link = svg('rect', { x: 760, y: 610, width: 400, height: 56, rx: 28, fill: C.coral }); v6.appendChild(link);
  const div6 = svg('path', { d: 'M960 260 L960 720', stroke: C.cyan, 'stroke-width': 6, 'stroke-dasharray': '18 16', 'stroke-linecap': 'round' }); v6.appendChild(div6);
  const gL = fingerHand(v6, { x: 600, y: 580, s: 0.62, side: 'L' }), gR = fingerHand(v6, { x: 1320, y: 580, s: 0.62, side: 'R' });
  const arcs = svg('g', { fill: 'none', stroke: C.coral, 'stroke-width': 9, 'stroke-linecap': 'round' }); v6.appendChild(arcs);
  const P6 = { xl: 600, xr: 1320 };
  const tOne = cue('s6:one') - 0.45;
  tl.to(P6, { xl: 800, xr: 1120, duration: 0.7, ease: 'power3.inOut' }, tOne);
  gsap.set(link, { autoAlpha: 0, scaleX: 0, svgOrigin: '960 638' });
  tl.to(link, { autoAlpha: 1, scaleX: 1, duration: 0.35, ease: 'back.out(1.8)' }, tOne + 0.5);
  ctx.sfx('swish', tOne, { gain: 0.4 }); ctx.sfx('pop', tOne + 0.5, { gain: 0.45 });
  gsap.set(div6, { autoAlpha: 0 }); tl.to(div6, { autoAlpha: 1, duration: 0.25 }, cue('s6:separate') - 0.15); tl.to(div6, { autoAlpha: 0, duration: 0.2 }, tOne);
  const hands6 = [gL.g, gR.g]; gsap.set(hands6, { autoAlpha: 0 }); tl.to(hands6, { autoAlpha: 1, duration: 0.3, stagger: 0.1 }, T6 - 0.1);
  const W6 = { w: 0 };
  tl.to(W6, { w: 1, duration: 0.7, ease: 'power2.inOut' }, tOne + 0.2);
  // motion arcs (mirror: both in, both out) appear on "favorite"
  const arcPath = (bx, by, R, a0, a1) => { const p0 = [bx + R * Math.sin(a0 * D2R), by - R * Math.cos(a0 * D2R)], p1 = [bx + R * Math.sin(a1 * D2R), by - R * Math.cos(a1 * D2R)]; return `M${p0[0].toFixed(1)} ${p0[1].toFixed(1)} A${R} ${R} 0 0 1 ${p1[0].toFixed(1)} ${p1[1].toFixed(1)}`; };
  const arcL = svg('path', {}), arcR = svg('path', {}); arcs.append(arcL, arcR);
  gsap.set(arcs, { autoAlpha: 0 }); tl.to(arcs, { autoAlpha: 1, duration: 0.3 }, cue('s6:favorite') - 0.15);
  const cycA = (t) => 1.0 * t, cycB = (t) => 1.37 * t + 0.3, cycM = (t) => 1.3 * t;
  ctx.onFrame((t) => {
    if (t < T6 - 0.3) return;
    gL.pos(P6.xl, 580); gR.pos(P6.xr, 580);
    const w = W6.w, m = 22 * Math.sin(TAU * cycM(t));
    gL.set((1 - w) * 20 * Math.sin(TAU * cycA(t)) + w * m);
    gR.set((1 - w) * 20 * Math.sin(TAU * cycB(t)) - w * m);
    const [lx, ly] = gL.base, [rx, ry] = gR.base, R = 0.62 * 250;
    arcL.setAttribute('d', arcPath(lx, ly, R, -26, 26)); arcR.setAttribute('d', arcPath(rx, ry, R, -26, 26));
  });
  const kOne = keyPhrase(S6, '*One* system', { x: 960, y: 860, size: 96 });
  fx.in(tl, kOne, cue('s6:one') - 0.12); ctx.sfx('ding', cue('s6:one'), { gain: 0.4 });

  // ================================================================ s7: just timing -> two shapes -> the pen
  const T7 = cue('s7');
  fx.out(tl, kOne, cue('s7:just') - 0.3);
  const kTime = keyPhrase(S6, 'Just *timing*', { x: 960, y: 860, size: 96 });
  fx.in(tl, kTime, cue('s7:just') - 0.1); fx.out(tl, kTime, cue('s7:draw') - 0.3);
  tl.to(S6, { autoAlpha: 0, duration: 0.3 }, cue('s7:hands') - 0.1);
  const S7 = scene(world);
  const v7 = svgLayer(S7);
  const lineP = svg('path', { d: 'M700 270 L700 590', stroke: C.sun, 'stroke-width': 14, 'stroke-linecap': 'round', fill: 'none' });
  const circP = svg('path', { d: 'M1220 285 A150 150 0 1 1 1219.9 285', stroke: C.sun, 'stroke-width': 14, 'stroke-linecap': 'round', fill: 'none' });
  v7.append(lineP, circP);
  fx.draw(tl, lineP, cue('s7:draw') - 0.1, 0.5); fx.draw(tl, circP, cue('s7:different') - 0.15, 0.6);
  ctx.sfx('swish', cue('s7:draw') - 0.1, { gain: 0.35 }); ctx.sfx('swish', cue('s7:different') - 0.15, { gain: 0.35, pitch: 3 });
  const kShapes = keyPhrase(S7, 'Two *shapes*', { x: 960, y: 820, size: 96 });
  fx.in(tl, kShapes, cue('s7:shapes') - 0.15);
  const penG = svg('g', {}); v7.appendChild(penG); pen(penG, { x: 960, y: 440, len: 360, w: 30, rot: 24 });
  gsap.set(penG, { autoAlpha: 0 });
  tl.fromTo(penG, { autoAlpha: 0, scale: 0.4, rotation: -30, svgOrigin: '960 440' }, { autoAlpha: 1, scale: 1, rotation: 0, duration: 0.45, ease: 'back.out(2)', immediateRender: false }, cue('s7:pen') - 0.2);
  ctx.sfx('pop', cue('s7:pen') - 0.15, { gain: 0.5, pitch: 3 });
  const lobe = Lobe(lobeL, { x: 1640, y: 760, size: 210 }); lobe.idle(ctx, { amp: 6 }); lobe.look(-0.6, 0.2);
  fx.in(tl, lobe, cue('s7:Get') - 0.25);
  lobe.lookTo(tl, cue('s7:pen') - 0.1, -0.95, -0.5); lobe.surprise(tl, cue('s7:pen'), 0.4);
}
