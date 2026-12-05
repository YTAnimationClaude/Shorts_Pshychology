// Why you can't tickle yourself (Blakemore, Frith & Wolpert 1999; Blakemore, Wolpert & Frith 1998). Format "experiment".
// Storyboard (stage x 70–1010, y 290–1200; captions ~1310):
//  1 hook/try/nothing  frame 0: "TICKLE YOUR OWN PALM", a big flat open hand with a finger of the other hand on the palm,
//                      the TICKLE meter (empty) under it. During "try" the finger strokes; the meter barely moves: "barely".
//  2 lab/setup         "LONDON · 1999": the robot box, a handle you move (left), a wire, the robot arm with a soft yellow
//                      tip stroking your other palm (right). Tip copies the handle exactly; meter stays low ("barely").
//  3 delay/more        "+0.2 s" badge on the wire; the tip lags the handle; meter rises: "MORE"; chip (1999).
//  4 why/miss          "ONE LEADING IDEA": three rows: predicted (cyan, dashed), actual touch (yellow), what you feel (coral).
//                      Prediction cancels the touch -> flat line; the touch shifts (delay) -> the feeling comes back. Chip (1998). Lobe watches.
//  5 edit              Lobe + "YOU CAN'T TICKLE YOURSELF." / "YOUR BRAIN SEES IT COMING." (captions off).
//  6 loop              back to frame 0.
import { background, headline, label, kicker, chip, fx, canvas, Lobe, figure, place, C, svg, clamp, ease, lerp } from '/engine/js/kit.js';

export const tail = 0.3;
export const thumbAt = 0;
export const thumb = { line: 'TRY TO *TICKLE*\nYOURSELF' };
export const captionPos = { y: 1310, yQuiet: 1290 };

const SKIN = '#EFE6D8', SKIN2 = '#D8CCBA', CREASE = '#C9BBA5';
const OMEGA = 2 * Math.PI * 0.9;            // stroke frequency of the robot (rad/s)
const win = (t, a, b, k = 4) => clamp((t - a) * k) * clamp((b - t) * k);

// A flat open hand, palm towards the viewer, fingers up. Local units; palm centre at (0, 100).
function handShape() {
  const g = svg('g', {});
  const caps = (x, y1, y2, w) => svg('rect', { x: x - w / 2, y: y1, width: w, height: y2 - y1, rx: w / 2, fill: SKIN });
  g.appendChild(svg('g', { transform: 'rotate(-38 -150 150)' }, [svg('rect', { x: -188, y: -40, width: 80, height: 220, rx: 40, fill: SKIN })]));
  for (const [x, top, w] of [[-118, -232, 74], [-40, -300, 78], [40, -282, 78], [118, -210, 70]]) g.appendChild(caps(x, top, 40, w));
  g.appendChild(svg('rect', { x: -168, y: -40, width: 336, height: 300, rx: 118, fill: SKIN }));
  g.appendChild(svg('path', { d: 'M-112 60 C-60 40 20 46 120 22', fill: 'none', stroke: CREASE, 'stroke-width': 9, 'stroke-linecap': 'round' }));
  g.appendChild(svg('path', { d: 'M-128 120 C-60 104 0 112 90 92', fill: 'none', stroke: CREASE, 'stroke-width': 9, 'stroke-linecap': 'round' }));
  g.appendChild(svg('path', { d: 'M-92 18 C-120 100 -96 190 -40 238', fill: 'none', stroke: CREASE, 'stroke-width': 9, 'stroke-linecap': 'round' }));
  for (const x of [-118, -40, 40, 118]) g.appendChild(svg('path', { d: `M${x - 22} -96 H${x + 22}`, stroke: CREASE, 'stroke-width': 7, 'stroke-linecap': 'round' }));
  return g;
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  const END = ctx.dur + tail;
  background(ctx, { glowA: C.violet, glowB: C.coral });
  const L = ctx.layer('main', 10);
  const over = canvas(ctx.layer('overlay', 20));

  // ---------------------------------------------------------- phase 1: frame 0, the self-test
  const big = svg('svg', { width: 800, height: 800, viewBox: '-400 -400 800 800' });
  big.style.overflow = 'visible';
  big.appendChild(handShape());
  // the tickling finger of the other hand, coming in from the lower right; tip at the palm centre
  const finger = svg('g', {});
  const fingerArm = svg('g', { transform: 'rotate(-58)' }, [
    svg('rect', { x: -33, y: -8, width: 66, height: 300, rx: 33, fill: SKIN2 }),
    svg('rect', { x: -96, y: 230, width: 192, height: 210, rx: 80, fill: SKIN2 }),
  ]);
  finger.appendChild(fingerArm);
  const fingerPos = svg('g', { transform: 'translate(20 110)' }, [finger]);
  big.appendChild(fingerPos);
  const touchRing = svg('circle', { cx: 20, cy: 110, r: 30, fill: 'none', stroke: C.sun, 'stroke-width': 8, opacity: 0 });
  big.appendChild(touchRing);
  L.appendChild(big); place(big, 520, 700);

  const h1 = headline(L, 'TICKLE YOUR OWN *PALM*', { y: 262, size: 92 });
  const sub = label(L, 'go on, try hard', { y: 372, size: 46, color: C.mute });

  // the TICKLE meter (frame 0: empty)
  const MX0 = 290, MX1 = 930, MY = 1120;
  const meter = svg('g', {});
  const track = svg('line', { x1: MX0, y1: MY, x2: MX1, y2: MY, stroke: 'rgba(244,241,234,.14)', 'stroke-width': 26, 'stroke-linecap': 'round' });
  const fill = svg('line', { x1: MX0, y1: MY, x2: MX0 + 1, y2: MY, stroke: C.sun, 'stroke-width': 26, 'stroke-linecap': 'round' });
  meter.appendChild(track); meter.appendChild(fill); over.appendChild(meter);
  const mLbl = label(L, 'TICKLE', { x: 180, y: MY + 4, size: 46, color: C.cyan, cls: 't-display' });
  const barely1 = label(L, 'barely', { x: 420, y: MY - 64, size: 44, color: C.mute });
  const barely2 = label(L, 'barely', { x: 420, y: MY - 64, size: 44, color: C.mute });
  const moreLbl = label(L, 'MORE!', { x: 560, y: MY - 70, size: 58, color: C.sun, cls: 't-display' });
  gsap.set([barely1, barely2, moreLbl], { autoAlpha: 0 });

  const tTry0 = cue('hook:tickle'), tTry1 = cue('nothing:right') + 0.35;
  const tRob0 = cue('setup:strokes'), tWhy = cue('why');
  const tDelay = cue('delay:fifth') - 0.1, tMore = cue('more:tickled') - 0.1;

  // ---------------------------------------------------------- phase 2/3: the tickle robot
  const KX = 270, KY = 880, RX = 560, RY = 520, PX = 790, PY = 905;
  const lab = svg('g', { opacity: 0 });
  over.appendChild(lab);
  // the handle you move
  const rail = svg('line', { x1: KX - 120, y1: KY, x2: KX + 120, y2: KY, stroke: C.line, 'stroke-width': 16, 'stroke-linecap': 'round' });
  const knob = svg('circle', { cx: KX, cy: KY, r: 42, fill: C.paper });
  const railG = svg('g', {}, [rail, knob]);
  // wire to the robot
  const wire = svg('path', { d: `M${KX} ${KY - 50} V${RY} H${RX - 110}`, fill: 'none', stroke: C.cyan, 'stroke-width': 7, 'stroke-dasharray': '16 12', 'stroke-linecap': 'round' });
  // the robot box
  const box = svg('g', {}, [
    svg('rect', { x: RX - 110, y: RY - 78, width: 220, height: 156, rx: 30, fill: C.ink3, stroke: C.cyan, 'stroke-width': 6 }),
    svg('circle', { cx: RX - 40, cy: RY - 22, r: 13, fill: C.cyan }),
    svg('circle', { cx: RX + 40, cy: RY - 22, r: 13, fill: C.cyan }),
    svg('rect', { x: RX - 50, y: RY + 22, width: 100, height: 14, rx: 7, fill: C.line }),
  ]);
  // your other palm (small, fingers pointing left) and the robot arm with the soft tip
  const small = svg('g', { transform: `translate(${PX - 55} ${PY}) scale(0.55) rotate(-90)` }, [handShape()]);
  const arm1 = svg('path', { d: '', fill: 'none', stroke: C.cyan, 'stroke-width': 16, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  const tip = svg('circle', { cx: PX, cy: PY - 8, r: 30, fill: C.sun });
  const armG = svg('g', {}, [small, arm1, tip]);
  lab.appendChild(railG); lab.appendChild(wire); lab.appendChild(box); lab.appendChild(armG);
  const kLab = kicker(L, 'LONDON · 1999', { y: 330 });
  const youLbl = label(L, 'YOU MOVE THIS', { x: KX, y: KY + 90, size: 42, color: C.cyan, cls: 't-display' });
  const robLbl = label(L, 'ROBOT', { x: RX, y: RY - 120, size: 46, color: C.cyan, cls: 't-display' });
  const badge = label(L, '+0.2 S DELAY', { x: 540, y: 690, size: 54, color: C.sun, cls: 't-display' });
  const c1 = chip(L, 'Blakemore et al. · J Cogn Neurosci · 1999', { y: 1212 });
  for (const n of [kLab, youLbl, robLbl, badge, c1]) gsap.set(n, { autoAlpha: 0 });

  // ---------------------------------------------------------- per-frame motion (finger, robot, meter)
  ctx.onFrame((t) => {
    // the viewer's own finger
    const e = win(t, tTry0, tTry1, 3);
    const fx_ = (24 * Math.sin(t * 13.8) * e).toFixed(2), fy_ = (12 * Math.sin(t * 19.5 + 1) * e).toFixed(2);
    fingerPos.setAttribute('transform', `translate(${(20 + +fx_).toFixed(2)} ${(110 + +fy_).toFixed(2)})`);
    // the robot: tip copies the handle, with a lag after the delay is added
    const lag = 0.2 * ease.inOut(clamp((t - tDelay) / 0.4));
    const kx = KX + 95 * Math.sin(OMEGA * t);
    knob.setAttribute('cx', kx.toFixed(2));
    const tx = PX + 55 * Math.sin(OMEGA * (t - lag)), ty = PY - 8;
    tip.setAttribute('cx', tx.toFixed(2)); tip.setAttribute('cy', ty);
    arm1.setAttribute('d', `M${RX + 110} ${RY} H${(tx + 40).toFixed(1)} Q${tx.toFixed(1)} ${RY} ${tx.toFixed(1)} ${RY + 60} V${(ty - 26).toFixed(1)}`);
    // the meter
    const low = 0.12 + 0.03 * Math.sin(t * 9.3);
    const eR = win(t, tRob0, tWhy, 4);
    let m = Math.max(e * low, eR * low);
    const up = ease.outCubic(clamp((t - tMore) / 0.9));
    m = Math.max(m, eR * lerp(low, 0.78 + 0.03 * Math.sin(t * 9.3), up));
    fill.setAttribute('x2', (MX0 + 1 + (MX1 - MX0 - 1) * m).toFixed(1));
  });

  // phase 1 timeline
  tl.fromTo(touchRing, { attr: { r: 30 }, opacity: 0.95 }, { attr: { r: 110 }, opacity: 0, duration: 0.55, ease: 'power2.out', immediateRender: false }, tTry0);
  ctx.sfx('pop', tTry0, { gain: 0.6 });
  fx.in(tl, barely1, cue('nothing:Barely') - 0.05);
  ctx.sfx('drop', cue('nothing:Barely') - 0.05, { gain: 0.6 });

  // phase 2: the lab
  const tLab = cue('lab');
  fx.out(tl, big, tLab - 0.2); fx.out(tl, h1, tLab - 0.2); fx.out(tl, sub, tLab - 0.2); fx.out(tl, barely1, tLab - 0.2);
  ctx.sfx('whoosh', tLab - 0.2, { gain: 0.7 });
  fx.in(tl, kLab, tLab + 0.05);
  // the scientists (cyan = researchers) until the robot arrives
  const sci1 = figure(L, { x: 400, y: 760, size: 230, color: C.cyan });
  const sci2 = figure(L, { x: 680, y: 760, size: 230, color: C.cyan });
  gsap.set([sci1, sci2], { autoAlpha: 0 });
  fx.in(tl, sci1, cue('lab:scientists') - 0.1);
  fx.in(tl, sci2, cue('lab:London') - 0.1);
  ctx.sfx('pop', cue('lab:scientists') - 0.1, { gain: 0.5 });
  fx.out(tl, sci1, cue('lab:robot') - 0.3); fx.out(tl, sci2, cue('lab:robot') - 0.3);
  tl.set(lab, { opacity: 1 }, tLab - 0.2);
  gsap.set([railG, wire, box, armG], { autoAlpha: 0 });
  tl.set([railG, wire, box, armG], { autoAlpha: 0 }, tLab - 0.2);
  tl.fromTo(box, { autoAlpha: 0, scale: 0.6, transformOrigin: `${RX}px ${RY}px` }, { autoAlpha: 1, scale: 1, duration: 0.38, ease: 'back.out(1.8)', immediateRender: false }, cue('lab:robot') - 0.12);
  fx.in(tl, robLbl, cue('lab:robot') - 0.05);
  ctx.sfx('pop', cue('lab:robot') - 0.12, { gain: 0.7 });
  tl.to(railG, { autoAlpha: 1, duration: 0.25 }, cue('setup:handle') - 0.15);
  fx.in(tl, youLbl, cue('setup:handle') - 0.1);
  ctx.sfx('pop', cue('setup:handle') - 0.15, { gain: 0.5, pitch: 3 });
  tl.set(wire, { autoAlpha: 1 }, cue('setup:copies') - 0.2);
  fx.draw(tl, wire, cue('setup:copies') - 0.2, 0.45);
  ctx.sfx('swish', cue('setup:copies') - 0.2, { gain: 0.5 });
  tl.to(armG, { autoAlpha: 1, duration: 0.3 }, tRob0 - 0.25);
  ctx.sfx('pop', tRob0 - 0.25, { gain: 0.5 });
  fx.in(tl, barely2, cue('same:barely') - 0.05);
  fx.out(tl, barely2, tDelay - 0.15);

  // phase 3: the delay
  fx.in(tl, badge, tDelay);
  ctx.sfx('ding', tDelay, { gain: 0.6 });
  fx.pulse(tl, badge, cue('more') - 0.05, { scale: 1.1 });
  fx.in(tl, c1, cue('more') - 0.1);
  ctx.sfx('tick', cue('more') - 0.1, { gain: 0.8 });
  ctx.sfx('rise', tMore - 0.2, { gain: 0.7 });
  fx.in(tl, moreLbl, tMore + 0.5);
  ctx.sfx('thud', tMore + 0.5, { gain: 0.7 });

  // ---------------------------------------------------------- phase 4: the mechanism
  for (const n of [kLab, youLbl, robLbl, badge, c1, moreLbl, mLbl]) fx.out(tl, n, tWhy - 0.22);
  tl.to([lab, meter], { autoAlpha: 0, duration: 0.22 }, tWhy - 0.22);
  ctx.sfx('whoosh', tWhy - 0.2, { gain: 0.7 });
  const kWhy = kicker(L, 'ONE LEADING IDEA', { y: 330 });
  const X0 = 150, X1 = 950, XC = 560, BW = 70, BH = 120;
  const rowsY = [610, 820, 1030];
  const mk = (stroke, dash) => svg('path', { d: '', fill: 'none', stroke, 'stroke-width': 11, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...(dash ? { 'stroke-dasharray': '20 16' } : {}) });
  const pPred = mk(C.cyan, true), pAct = mk(C.sun), pFelt = mk(C.coral);
  const waves = svg('g', {}, [pPred, pAct, pFelt]);
  over.appendChild(waves);
  const lPred = label(L, 'PREDICTED', { x: 260, y: rowsY[0] - 160, size: 44, color: C.cyan, cls: 't-display' });
  const lAct = label(L, 'YOUR TOUCH', { x: 260, y: rowsY[1] - 160, size: 44, color: C.sun, cls: 't-display' });
  const lFelt = label(L, 'WHAT YOU FEEL', { x: 290, y: rowsY[2] - 160, size: 44, color: C.coral, cls: 't-display' });
  const c2 = chip(L, 'Blakemore et al. · Nature Neurosci · 1998', { y: 1212 });
  const lobe = Lobe(L, { x: 860, y: 450, size: 150 });
  lobe.idle(ctx); lobe.look(-0.8, 0.6);
  for (const n of [kWhy, lPred, lAct, lFelt, c2, lobe, pPred, pAct, pFelt]) gsap.set(n, { autoAlpha: 0 });
  const tPred = cue('why:predicts') - 0.1, tDown = cue('why:down') - 0.15, tShift = cue('miss:Delay') - 0.05, tBack = cue('miss:comes') - 0.1;
  const bump = (x, c) => Math.exp(-((x - c) ** 2) / (2 * BW * BW));
  ctx.onFrame((t) => {
    if (t < tWhy - 0.3 || t > cue('edit') + 0.1) return;
    const shift = 170 * ease.inOut(clamp((t - tShift) / 0.5));
    const s = ease.inOut(clamp((t - tDown) / 0.6));
    const draw = (fn, y0) => {
      let d = '';
      for (let x = X0; x <= X1; x += 10) d += (x === X0 ? 'M' : 'L') + x + ' ' + (y0 - BH * fn(x)).toFixed(1);
      return d;
    };
    pPred.setAttribute('d', draw((x) => bump(x, XC), rowsY[0]));
    pAct.setAttribute('d', draw((x) => bump(x, XC + shift), rowsY[1]));
    pFelt.setAttribute('d', draw((x) => { const a = bump(x, XC + shift), p = bump(x, XC); return lerp(a, Math.max(0, a - p), s) * (1 - 0.12 * s); }, rowsY[2]));
  });
  fx.in(tl, kWhy, tWhy + 0.05);
  fx.in(tl, lAct, tWhy + 0.1); tl.to(pAct, { autoAlpha: 1, duration: 0.25 }, tWhy + 0.1);
  fx.in(tl, lFelt, tWhy + 0.25); tl.to(pFelt, { autoAlpha: 1, duration: 0.25 }, tWhy + 0.25);
  fx.in(tl, lobe, tWhy + 0.3, { from: 0.4 });
  ctx.sfx('pop', tWhy + 0.1, { gain: 0.6 });
  fx.in(tl, lPred, tPred); tl.to(pPred, { autoAlpha: 1, duration: 0.3 }, tPred);
  ctx.sfx('swish', tPred, { gain: 0.5 });
  lobe.lookTo(tl, tPred, -0.8, -0.1, 0.25);
  fx.in(tl, c2, tPred + 0.3);
  ctx.sfx('tick', tPred + 0.3, { gain: 0.8 });
  lobe.lookTo(tl, tDown, -0.8, 0.9, 0.3);
  ctx.sfx('wipe', tDown, { gain: 0.7 });
  lobe.squint(tl, tDown + 0.2, 0.5);
  lobe.lookTo(tl, tShift, -0.4, 0.4, 0.3);
  ctx.sfx('brake', tShift, { gain: 0.6 });
  fx.pulse(tl, lFelt, tBack, { scale: 1.15 });
  lobe.surprise(tl, tBack, 0.5);
  ctx.sfx('ding', tBack, { gain: 0.7 });

  // ---------------------------------------------------------- phase 5: the line
  const tEdit = cue('edit');
  for (const n of [kWhy, lPred, lAct, lFelt, c2]) fx.out(tl, n, tEdit - 0.22);
  tl.to([pPred, pAct, pFelt], { autoAlpha: 0, duration: 0.22 }, tEdit - 0.22);
  tl.to(lobe, { x: 540, y: 540, scale: 1.8, duration: 0.55, ease: ctx.EASE.move }, tEdit - 0.2);
  lobe.lookTo(tl, tEdit, 0, 0.7, 0.3);
  ctx.sfx('swish', tEdit - 0.2, { gain: 0.6 });
  const h4 = headline(L, "YOU CAN'T TICKLE\nYOURSELF.", { y: 850, size: 84, color: C.mute });
  const h5 = headline(L, 'YOUR BRAIN SEES\nIT *COMING.*', { y: 1060, size: 118 });
  fx.words(tl, h4, tEdit, { stagger: 0.08 });
  fx.words(tl, h5, cue('edit:Your') - 0.08, { stagger: 0.1 });
  ctx.sfx('thud', cue('edit:coming') - 0.05, { gain: 0.9 });
  lobe.blink(tl, cue('edit:coming') + 0.3);

  // ---------------------------------------------------------- loop back to frame 0
  const tLoop = cue('loop');
  for (const n of [h4, h5, lobe]) fx.out(tl, n, tLoop - 0.1);
  tl.set(big, { x: 520, y: 700, scale: 0.6 }, tLoop - 0.05);
  tl.to(big, { autoAlpha: 1, scale: 1, duration: 0.5, ease: 'power3.out' }, tLoop);
  tl.to(h1, { autoAlpha: 1, scale: 1, y: 262, duration: 0.3 }, tLoop + 0.25);
  tl.to(sub, { autoAlpha: 1, scale: 1, y: 372, duration: 0.3 }, tLoop + 0.3);
  tl.to(meter, { autoAlpha: 1, duration: 0.3 }, tLoop + 0.1);
  tl.to(mLbl, { autoAlpha: 1, scale: 1, y: MY + 4, duration: 0.3 }, tLoop + 0.1);
  ctx.sfx('whoosh', tLoop - 0.05, { gain: 0.6 });
}
