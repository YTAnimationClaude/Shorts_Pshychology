// Eye dominance: hide a dot behind your thumb with both eyes open, then close each eye in turn. Format "try-it".
// Storyboard (stage x 70–1010, y 290–1200; captions ~1310):
//  1 hook        frame 0: headline "YOUR BRAIN TRUSTS / ONE EYE MORE"; a pair of eyes (L, R) under it; the big yellow
//                dot below. Captions off (the headline says the hook).
//  2 setup       headline "PROP IT UP. / STEP BACK."; the dot pulses smaller (farther away).
//  3 thumb/aim   headline "BOTH EYES OPEN"; a flat thumb rises from below and stops just under the dot (a hint,
//                never covering it); rings on the dot. Hold: nothing moves. Captions quiet.
//  4 left        headline "CLOSE YOUR LEFT"; the L eye shuts. Hold.
//  5 right       headline "CLOSE YOUR RIGHT"; L opens, R shuts. Hold.
//  6 ask         two panels: ONE EYE thumb on the dot "STAYED" / OTHER EYE thumb beside the dot "JUMPED".
//  7 name        kicker "THAT EYE IS YOUR" + "DOMINANT EYE" with one big eye wearing a crown (captions off).
//  8 most        "2 IN 3" + three eyes: two sun "R", one muted "L"; label "RIGHT-EYE DOMINANT".
//  9 hand        an eye and a pencil-hand with a coral "≠" between them.
// 10 why         top-down diagram: Lobe (your eyes) at the bottom, thumb in the middle, the dot far away at the top;
//                each eye's sight line through the thumb lands in a different spot (two thumb images).
// 11 pick        the right eye's line and its image (on the dot) light up: "AIMING".
// 12 lean        the left eye's image slides aside and fades.
// 13 line        Lobe + "YOU SEE WITH TWO." / "YOU AIM WITH ONE." (captions off).
// 14 loop        back to frame 0.
import { background, headline, label, kicker, fx, canvas, Lobe, place, C, svg, clamp } from '/engine/js/kit.js';

export const tail = 0.3;
export const thumbAt = 0;
export const thumb = { line: 'WHICH EYE\nIS THE *BOSS?*' };
export const captionPos = { y: 1310, yQuiet: 1290 };

const DOT = [540, 900];
const EYES_Y = 620;
const PAPER2 = '#D9D3C4';

const smooth = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
const ramp = (t, t0, t1) => smooth((t - t0) / (t1 - t0));

// a flat thumb seen from the back (nail towards the viewer), tip at (0, 0), pointing up
function thumbShape(w = 150, h = 430, fill = C.paper, nail = PAPER2) {
  const g = svg('g', {});
  g.appendChild(svg('rect', { x: -w / 2, y: 0, width: w, height: h, rx: w / 2, fill }));
  g.appendChild(svg('rect', { x: -w * 0.32, y: w * 0.12, width: w * 0.64, height: w * 0.78, rx: w * 0.3, fill: nail }));
  g.appendChild(svg('path', { d: `M${-w * 0.3} ${w * 1.32} Q0 ${w * 1.42} ${w * 0.3} ${w * 1.32}`, fill: 'none', stroke: nail, 'stroke-width': w * 0.06, 'stroke-linecap': 'round' }));
  return g;
}

// one flat eye; .shut(p) closes it (0 open .. 1 shut)
let eyeId = 0;
function eyeShape(rx = 82, ry = 50, iris = C.ink) {
  const g = svg('g', {});
  const id = 'deye' + (eyeId++);
  g.appendChild(svg('clipPath', { id }, [svg('ellipse', { cx: 0, cy: 0, rx, ry })]));
  g.appendChild(svg('ellipse', { cx: 0, cy: 0, rx, ry, fill: C.paper }));
  const lid = svg('rect', { x: -rx - 8, y: -ry - 10, width: 2 * rx + 16, height: 0, fill: C.mute });
  g.appendChild(svg('g', { 'clip-path': `url(#${id})` }, [svg('circle', { cx: 0, cy: 0, r: ry * 0.58, fill: iris }), svg('circle', { cx: ry * 0.18, cy: -ry * 0.18, r: ry * 0.15, fill: C.paper }), lid]));
  g.shut = (p) => lid.setAttribute('height', ((2 * ry + 20) * clamp(p)).toFixed(1));
  return g;
}

function crown(w = 120, fill = C.sun) {
  const h = w * 0.62;
  return svg('path', { d: `M${-w / 2} ${h / 2} L${-w / 2} ${-h / 2} L${-w / 4} ${-h * 0.05} L0 ${-h / 2} L${w / 4} ${-h * 0.05} L${w / 2} ${-h / 2} L${w / 2} ${h / 2} Z`, fill });
}

function pencil(len = 260, th = 46) {
  const g = svg('g', {});
  g.appendChild(svg('rect', { x: -len / 2, y: -th / 2, width: len * 0.78, height: th, rx: 8, fill: C.sun }));
  g.appendChild(svg('rect', { x: -len / 2 - 4, y: -th / 2, width: 40, height: th, rx: 10, fill: C.coral }));
  g.appendChild(svg('path', { d: `M${len * 0.28} ${-th / 2} L${len / 2} 0 L${len * 0.28} ${th / 2} Z`, fill: PAPER2 }));
  g.appendChild(svg('path', { d: `M${len * 0.43} ${-th * 0.16} L${len / 2} 0 L${len * 0.43} ${th * 0.16} Z`, fill: C.ink }));
  return g;
}

function stageSvg(parent) {
  const s = svg('svg', { width: 1080, height: 1920, viewBox: '0 0 1080 1920' });
  s.style.position = 'absolute'; s.style.left = '0'; s.style.top = '0'; s.style.overflow = 'visible';
  parent.appendChild(s);
  return s;
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx, { glowA: C.violet, glowB: C.cyan });
  const L = ctx.layer('main', 10);
  const S = stageSvg(L);
  const over = canvas(ctx.layer('overlay', 20));
  const ringsAt = (x, y, n = 2, w = 7) => Array.from({ length: n }, () => { const c = svg('circle', { cx: x, cy: y, r: 20, fill: 'none', stroke: C.sun, 'stroke-width': w, opacity: 0 }); over.appendChild(c); return c; });

  // ---------------------------------------------------------- phase 1: frame 0
  const dotG = svg('g', { transform: `translate(${DOT[0]} ${DOT[1]})` });
  dotG.appendChild(svg('circle', { cx: 0, cy: 0, r: 40, fill: C.sun }));
  S.appendChild(dotG);
  const dotScale = { s: 1 };
  const eyeL = eyeShape(), eyeR = eyeShape();
  eyeL.setAttribute('transform', `translate(${540 - 125} ${EYES_Y})`);
  eyeR.setAttribute('transform', `translate(${540 + 125} ${EYES_Y})`);
  const eyesG = svg('g', {}, [eyeL, eyeR]);
  S.appendChild(eyesG);
  const lL = label(L, 'L', { x: 540 - 125, y: EYES_Y + 92, size: 44, color: C.cyan, cls: 't-display' });
  const lR = label(L, 'R', { x: 540 + 125, y: EYES_Y + 92, size: 44, color: C.cyan, cls: 't-display' });
  const h1 = headline(L, 'YOUR BRAIN TRUSTS\n*ONE* EYE MORE', { y: 365, size: 92 });

  // times
  const tSetup = cue('setup'), tThumb = cue('thumb'), tLeft = cue('left'), tRight = cue('right');
  const tAsk = cue('ask'), tName = cue('name'), tMost = cue('most'), tHand = cue('hand');
  const tWhy = cue('why'), tPick = cue('pick'), tLean = cue('lean'), tLine = cue('line'), tLoop = cue('loop');

  // eyes' lids, as pure functions of t
  const tLshut = cue('left:Close') - 0.05, tRopen = cue('right:open') - 0.05, tRshut = cue('right:close') - 0.05;
  ctx.onFrame((t) => {
    const l = (t >= tLshut && t < tAsk - 0.2) ? ramp(t, tLshut, tLshut + 0.25) * (1 - ramp(t, tRopen, tRopen + 0.25)) : 0;
    const r = (t >= tRshut && t < tAsk - 0.2) ? ramp(t, tRshut, tRshut + 0.25) : 0;
    eyeL.shut(l); eyeR.shut(r);
    dotG.setAttribute('transform', `translate(${DOT[0]} ${DOT[1]}) scale(${dotScale.s.toFixed(3)})`);
  });

  // hook: the eyes blink, then a ring singles out one of them
  ctx.onFrame((t) => {
    const b = cue('hook:trusts');
    if (t >= b && t < b + 0.2) { const p = 1 - Math.abs((t - b) / 0.1 - 1); eyeL.shut(p); eyeR.shut(p); }
  });
  fx.rings(tl, ringsAt(540 + 125, EYES_Y, 2), cue('hook:one') - 0.05, { r1: 80, r2: 160 });
  ctx.sfx('pop', cue('hook:one') - 0.05, { gain: 0.4 });
  fx.pulse(tl, lR, cue('hook:other') - 0.1, { scale: 1.4 });

  // ---------------------------------------------------------- phase 2: setup
  fx.out(tl, h1, tSetup - 0.15);
  const h2 = headline(L, 'PROP IT UP.\n*STEP* *BACK.*', { y: 365, size: 92 });
  gsap.set(h2, { autoAlpha: 0 });
  fx.words(tl, h2, tSetup - 0.05, { stagger: 0.1 });
  ctx.sfx('swish', tSetup - 0.15, { gain: 0.5 });
  tl.to(dotScale, { s: 0.75, duration: 0.6, ease: 'power2.inOut' }, cue('setup:step') - 0.1);
  ctx.sfx('whoosh', cue('setup:step') - 0.1, { gain: 0.4 });

  // ---------------------------------------------------------- phase 3: thumb + hold
  fx.out(tl, h2, tThumb - 0.15);
  const h3 = headline(L, 'BOTH EYES *OPEN*', { y: 330, size: 96 });
  gsap.set(h3, { autoAlpha: 0 });
  fx.words(tl, h3, tThumb - 0.05);
  ctx.sfx('swish', tThumb - 0.15, { gain: 0.5 });
  const th = thumbShape(150, 250);
  const thumbG = svg('g', { transform: `translate(${DOT[0]} 1980)` }, [th]);
  S.appendChild(thumbG);
  const thumbY = { y: 1980 };
  ctx.onFrame(() => thumbG.setAttribute('transform', `translate(${DOT[0]} ${thumbY.y.toFixed(1)})`));
  tl.to(thumbY, { y: DOT[1] + 58, duration: 0.6, ease: 'back.out(1.4)' }, cue('thumb:thumb') - 0.35);
  ctx.sfx('pop', cue('thumb:thumb') - 0.1, { gain: 0.5 });
  const dRings = ringsAt(DOT[0], DOT[1]);
  fx.rings(tl, dRings, cue('thumb:dot') - 0.1, { r1: 40, r2: 120 });
  fx.rings(tl, [...ringsAt(540 - 125, EYES_Y, 1), ...ringsAt(540 + 125, EYES_Y, 1)], cue('thumb:both') - 0.05, { r1: 70, r2: 150, stagger: 0.05 });

  // ---------------------------------------------------------- phase 4: left eye
  fx.out(tl, h3, tLeft - 0.15);
  const h4 = headline(L, 'CLOSE YOUR *LEFT*', { y: 330, size: 96 });
  gsap.set(h4, { autoAlpha: 0 });
  fx.words(tl, h4, cue('left:Close') - 0.1);
  ctx.sfx('pop', tLshut, { gain: 0.4 });
  fx.pulse(tl, lL, tLshut, { scale: 1.4 });

  // ---------------------------------------------------------- phase 5: right eye
  fx.out(tl, h4, tRight - 0.15);
  const h5 = headline(L, 'CLOSE YOUR *RIGHT*', { y: 330, size: 96 });
  gsap.set(h5, { autoAlpha: 0 });
  fx.words(tl, h5, cue('right:close') - 0.15);
  ctx.sfx('pop', tRshut, { gain: 0.4 });
  fx.pulse(tl, lR, tRshut, { scale: 1.4 });

  // ---------------------------------------------------------- phase 6: what happened
  for (const n of [h5, lL, lR]) fx.out(tl, n, tAsk - 0.2);
  tl.to([eyesG, thumbG, dotG], { autoAlpha: 0, duration: 0.2 }, tAsk - 0.2);
  ctx.sfx('whoosh', tAsk - 0.2, { gain: 0.5 });
  const mkPanel = (cx, shift) => {
    const g = svg('g', { transform: `translate(${cx} 760)` });
    g.appendChild(svg('rect', { x: -205, y: -280, width: 410, height: 560, rx: 40, fill: C.ink3 }));
    g.appendChild(svg('circle', { cx: 0, cy: -60, r: 34, fill: C.sun }));
    const t2 = thumbShape(110, 300);
    const tg = svg('g', { transform: `translate(${shift} -100)` }, [t2]);
    g.appendChild(svg('g', { 'clip-path': 'none' }, [tg]));
    g.tg = tg;
    S.appendChild(g);
    return g;
  };
  // clip the thumbs to the panels so they do not hang out of the bottom
  const pA = mkPanel(300, 0), pB = mkPanel(780, 0);
  for (const [p, i] of [[pA, 'A'], [pB, 'B']]) {
    const id = 'pclip' + i;
    p.insertBefore(svg('clipPath', { id }, [svg('rect', { x: -205, y: -280, width: 410, height: 560, rx: 40 })]), p.firstChild);
    p.tg.parentNode.setAttribute('clip-path', `url(#${id})`);
  }
  gsap.set([pA, pB], { autoAlpha: 0 });
  const kA = label(L, 'ONE EYE', { x: 300, y: 420, size: 46, color: C.cyan, cls: 't-display' });
  const kB = label(L, 'THE OTHER', { x: 780, y: 420, size: 46, color: C.cyan, cls: 't-display' });
  const sA = label(L, 'STAYED', { x: 300, y: 1110, size: 62, color: C.sun, cls: 't-display' });
  const sB = label(L, 'JUMPED', { x: 780, y: 1110, size: 62, color: C.coral, cls: 't-display' });
  tl.to(pA, { autoAlpha: 1, duration: 0.2 }, tAsk); fx.in(tl, kA, tAsk + 0.05);
  ctx.sfx('pop', tAsk, { gain: 0.5 });
  fx.in(tl, sA, cue('ask:stayed') - 0.1);
  tl.to(pB, { autoAlpha: 1, duration: 0.2 }, cue('ask:other') - 0.25); fx.in(tl, kB, cue('ask:other') - 0.2);
  ctx.sfx('pop', cue('ask:other') - 0.25, { gain: 0.5 });
  tl.to(pB.tg, { attr: { transform: 'translate(120 -100)' }, duration: 0.3, ease: 'back.out(2)' }, cue('ask:jumped') - 0.05);
  fx.in(tl, sB, cue('ask:jumped') - 0.05);
  ctx.sfx('drop', cue('ask:jumped') - 0.05, { gain: 0.6 });

  // ---------------------------------------------------------- phase 7: the name
  for (const n of [kA, kB, sA, sB]) fx.out(tl, n, tName - 0.2);
  tl.to([pA, pB], { autoAlpha: 0, duration: 0.2 }, tName - 0.2);
  ctx.sfx('whoosh', tName - 0.2, { gain: 0.5 });
  const k1 = kicker(L, 'THAT EYE IS YOUR', { y: 380 });
  const h6 = headline(L, '*DOMINANT*\nEYE', { y: 560, size: 140 });
  const bigEye = eyeShape(150, 92);
  const crownN = crown(150);
  crownN.setAttribute('transform', 'translate(0 -150)');
  const bigEyeG = svg('g', {}, [svg('g', {}, [bigEye, crownN])]);
  const bigEyeWrap = stageSvg(L);
  bigEyeWrap.appendChild(svg('g', { transform: 'translate(540 960)' }, [bigEyeG]));
  gsap.set(bigEyeWrap, { autoAlpha: 0 });
  fx.in(tl, k1, tName);
  fx.words(tl, h6, cue('name:dominant') - 0.1, { stagger: 0.12 });
  ctx.sfx('thud', cue('name:dominant') - 0.05, { gain: 0.8 });
  fx.fadeIn(tl, bigEyeWrap, cue('name:kept') - 0.1, 0.25);
  tl.fromTo(crownN, { attr: { transform: 'translate(0 -260)' }, opacity: 0 }, { attr: { transform: 'translate(0 -150)' }, opacity: 1, duration: 0.4, ease: 'back.out(2)', immediateRender: false }, cue('name:dominant') + 0.1);
  ctx.sfx('ding', cue('name:dominant') + 0.15, { gain: 0.5 });

  // ---------------------------------------------------------- phase 8: two in three
  for (const n of [k1, h6, bigEyeWrap]) fx.out(tl, n, tMost - 0.2);
  ctx.sfx('swish', tMost - 0.2, { gain: 0.5 });
  const h7 = headline(L, '*2* IN *3*', { y: 470, size: 200 });
  gsap.set(h7, { autoAlpha: 0 });
  fx.words(tl, h7, tMost - 0.05, { stagger: 0.1 });
  const trio = stageSvg(L);
  const trioEyes = [];
  [[290, 'R', true], [540, 'R', true], [790, 'L', false]].forEach(([x, , on], i) => {
    const e = eyeShape(90, 56, on ? C.ink : C.ink);
    const g = svg('g', { transform: `translate(${x} 830)` }, [e]);
    if (on) g.insertBefore(svg('ellipse', { cx: 0, cy: 0, rx: 112, ry: 78, fill: 'none', stroke: C.sun, 'stroke-width': 10 }), g.firstChild);
    else g.setAttribute('opacity', '0.45');
    trio.appendChild(g); trioEyes.push(g);
  });
  const tL1 = label(L, 'R', { x: 290, y: 950, size: 52, color: C.sun, cls: 't-display' });
  const tL2 = label(L, 'R', { x: 540, y: 950, size: 52, color: C.sun, cls: 't-display' });
  const tL3 = label(L, 'L', { x: 790, y: 950, size: 52, color: C.mute, cls: 't-display' });
  const rd = label(L, 'RIGHT EYE BOSS', { x: 540, y: 1080, size: 56, color: C.cyan, cls: 't-display' });
  gsap.set(trioEyes, { autoAlpha: 0 });
  trioEyes.forEach((g, i) => tl.to(g, { autoAlpha: 1, duration: 0.2 }, tMost + 0.1 + 0.12 * i));
  fx.in(tl, tL1, cue('most:three') - 0.1); fx.in(tl, tL2, cue('most:three') + 0.02); fx.in(tl, tL3, cue('most:three') + 0.14);
  ctx.sfx('pop', cue('most:two'), { gain: 0.5 });
  fx.in(tl, rd, cue('most:people') - 0.05);
  ctx.sfx('ding', cue('most:people'), { gain: 0.5 });

  // ---------------------------------------------------------- phase 9: not the writing hand
  for (const n of [h7, trio, tL1, tL2, tL3, rd]) fx.out(tl, n, tHand - 0.2);
  ctx.sfx('whoosh', tHand - 0.2, { gain: 0.5 });
  const handW = stageSvg(L);
  const hEye = eyeShape(110, 68);
  const hEyeG = svg('g', { transform: 'translate(290 760)' }, [hEye]);
  const pen = pencil(300, 54);
  const penG = svg('g', { transform: 'translate(790 760) rotate(-35)' }, [pen]);
  const neqIn = svg('g', {}, [
    svg('rect', { x: -60, y: -34, width: 120, height: 20, rx: 10, fill: C.coral }),
    svg('rect', { x: -60, y: 14, width: 120, height: 20, rx: 10, fill: C.coral }),
    svg('rect', { x: -10, y: -80, width: 20, height: 160, rx: 10, fill: C.coral, transform: 'rotate(30)' }),
  ]);
  const neq = svg('g', { transform: 'translate(540 760)' }, [neqIn]);
  handW.appendChild(hEyeG); handW.appendChild(penG); handW.appendChild(neq);
  const eyeLbl = label(L, 'YOUR EYE', { x: 290, y: 900, size: 46, color: C.cyan, cls: 't-display' });
  const handLbl = label(L, 'YOUR HAND', { x: 790, y: 900, size: 46, color: C.cyan, cls: 't-display' });
  gsap.set([hEyeG, penG, neqIn], { autoAlpha: 0 });
  tl.to(hEyeG, { autoAlpha: 1, duration: 0.25 }, tHand);
  fx.in(tl, eyeLbl, tHand + 0.05);
  tl.to(penG, { autoAlpha: 1, duration: 0.25 }, cue('hand:hand') - 0.15);
  fx.in(tl, handLbl, cue('hand:hand') - 0.1);
  ctx.sfx('pop', cue('hand:hand') - 0.15, { gain: 0.5 });
  tl.fromTo(neqIn, { autoAlpha: 0, scale: 0.5, svgOrigin: '0 0' }, { autoAlpha: 1, scale: 1, duration: 0.35, ease: 'back.out(2)', immediateRender: false }, cue('hand:doesn\'t') - 0.05);
  ctx.sfx('thud', cue('hand:doesn\'t') - 0.05, { gain: 0.6 });
  tl.to(penG, { attr: { transform: 'translate(790 760) rotate(-20)' }, duration: 0.25, yoyo: true, repeat: 3, ease: 'sine.inOut' }, cue('hand:write') - 0.1);

  // ---------------------------------------------------------- phase 10: why (top-down diagram)
  for (const n of [handW, eyeLbl, handLbl]) fx.out(tl, n, tWhy - 0.2);
  ctx.sfx('whoosh', tWhy - 0.2, { gain: 0.5 });
  const LX = 540, LY = 1095, LS = 280;
  const lobe = Lobe(L, { x: LX, y: LY, size: LS });
  lobe.idle(ctx, { amp: 3 });
  lobe.look(0, -1);
  fx.in(tl, lobe, tWhy, { from: 0.5 });
  const kk = LS / 200, top = LY - LS * 1.12 / 2;
  const eL = [LX - LS / 2 + 72 * kk, top + 100 * kk], eR = [LX - LS / 2 + 128 * kk, top + 100 * kk];
  const FARY = 400, TY = 800;
  const FAR = [540, FARY];
  // the thumb sits on the right eye's line to the dot
  const TX = eR[0] + (FAR[0] - eR[0]) * (eR[1] - TY) / (eR[1] - FARY);
  const hitL = eL[0] + (TX - eL[0]) * (eL[1] - FARY) / (eL[1] - TY);
  const diag = svg('g', {});
  diag.appendChild(svg('line', { x1: 200, y1: FARY, x2: 880, y2: FARY, stroke: 'rgba(244,241,234,.22)', 'stroke-width': 8, 'stroke-linecap': 'round' }));
  diag.appendChild(svg('circle', { cx: FAR[0], cy: FAR[1], r: 26, fill: C.sun }));
  const sightL = svg('line', { x1: eL[0], y1: eL[1], x2: hitL, y2: FARY, stroke: C.paper, 'stroke-width': 7, 'stroke-dasharray': '16 14', 'stroke-linecap': 'round', opacity: 0.75 });
  const sightR = svg('line', { x1: eR[0], y1: eR[1], x2: FAR[0], y2: FARY, stroke: C.paper, 'stroke-width': 7, 'stroke-dasharray': '16 14', 'stroke-linecap': 'round', opacity: 0.75 });
  diag.appendChild(sightL); diag.appendChild(sightR);
  const ghost = (x, col) => { const g = svg('g', { transform: `translate(${x} ${FARY - 40})` }, [thumbShape(62, 120, col, 'rgba(10,15,36,.25)')]); return g; };
  const gL = ghost(hitL, C.paper), gR = ghost(FAR[0], C.paper);
  gL.setAttribute('opacity', '0.6'); gR.setAttribute('opacity', '0.6');
  diag.appendChild(gL); diag.appendChild(gR);
  const thumbTop = svg('g', { transform: `translate(${TX} ${TY - 60})` }, [thumbShape(70, 120)]);
  diag.appendChild(thumbTop);
  over.appendChild(diag);
  const farL = label(L, 'THE DOT', { x: 790, y: FARY - 70, size: 44, color: C.cyan, cls: 't-display' });
  const thL = label(L, 'YOUR THUMB', { x: 800, y: TY, size: 44, color: C.cyan, cls: 't-display' });
  gsap.set(diag, { autoAlpha: 0 });
  gsap.set([thumbTop, gL, gR, sightL, sightR], { autoAlpha: 0 });
  tl.set(diag, { autoAlpha: 1 }, tWhy + 0.1);
  fx.in(tl, farL, tWhy + 0.1);
  tl.to(thumbTop, { autoAlpha: 1, duration: 0.25 }, cue('why:thumb') - 0.15);
  fx.in(tl, thL, cue('why:thumb') - 0.1);
  tl.set([sightL, sightR], { autoAlpha: 1 }, cue('why:sees') - 0.15);
  fx.draw(tl, sightL, cue('why:sees') - 0.15, 0.45);
  fx.draw(tl, sightR, cue('why:sees') - 0.05, 0.45);
  ctx.sfx('swish', cue('why:sees') - 0.15, { gain: 0.5 });
  tl.to(gL, { autoAlpha: 0.6, duration: 0.2 }, cue('why:different') - 0.15);
  tl.to(gR, { autoAlpha: 0.6, duration: 0.2 }, cue('why:different') - 0.05);
  const gRings = [...ringsAt(hitL, FARY + 20, 1), ...ringsAt(FAR[0], FARY + 20, 1)];
  fx.rings(tl, gRings, cue('why:different') - 0.05, { r1: 40, r2: 120, stagger: 0.1 });
  ctx.sfx('pop', cue('why:different') - 0.1, { gain: 0.5 });
  lobe.lookTo(tl, cue('why:thumb'), 0.1, -1);
  lobe.blink(tl, cue('why:spot'));

  // ---------------------------------------------------------- phase 11: one eye aims
  const aimL = label(L, 'AIMING', { x: 300, y: FARY - 70, size: 50, color: C.sun, cls: 't-display' });
  fx.out(tl, farL, tPick - 0.1);
  tl.to(sightR, { attr: { stroke: C.sun, 'stroke-width': 11 }, opacity: 1, duration: 0.25 }, cue('pick:one') - 0.1);
  tl.to(gR, { opacity: 1, duration: 0.25 }, cue('pick:one') - 0.1);
  tl.to(gR.firstChild.firstChild, { attr: { fill: C.sun }, duration: 0.25 }, cue('pick:one') - 0.1);
  fx.in(tl, aimL, cue('pick:aim') - 0.1);
  ctx.sfx('ding', cue('pick:one') - 0.05, { gain: 0.6 });
  lobe.lookTo(tl, cue('pick:one') - 0.1, 0.6, -1);

  // ---------------------------------------------------------- phase 12: the other is pushed aside
  tl.to(gL, { attr: { transform: `translate(${hitL + 170} ${FARY - 40})` }, opacity: 0, duration: 0.6, ease: 'power2.in' }, cue('lean:pushed') - 0.1);
  tl.to(sightL, { opacity: 0.15, duration: 0.5 }, cue('lean:pushed') - 0.05);
  ctx.sfx('swish', cue('lean:pushed') - 0.1, { gain: 0.5 });
  lobe.squint(tl, cue('lean:quietly'), 0.6, 0.35);

  // ---------------------------------------------------------- phase 13: the line
  tl.to(diag, { autoAlpha: 0, duration: 0.22 }, tLine - 0.22);
  for (const n of [aimL, thL]) fx.out(tl, n, tLine - 0.22);
  tl.to(lobe, { x: 540, y: 560, scale: 1.15, duration: 0.55, ease: ctx.EASE.move }, tLine - 0.2);
  lobe.lookTo(tl, tLine, 0, 0.6, 0.3);
  ctx.sfx('swish', tLine - 0.2, { gain: 0.6 });
  const h8 = headline(L, 'YOU SEE WITH *TWO*.', { y: 880, size: 92, color: C.paper });
  const h9 = headline(L, 'YOU AIM WITH *ONE*.', { y: 1030, size: 112 });
  gsap.set([h8, h9], { autoAlpha: 0 });
  fx.words(tl, h8, tLine - 0.05, { stagger: 0.08 });
  fx.words(tl, h9, cue('line:You#2') - 0.05, { stagger: 0.1 });
  ctx.sfx('thud', cue('line:one') - 0.05, { gain: 0.9 });
  tl.to(lobe.state, { lid: 1, duration: 0.08, onUpdate: lobe.apply }, cue('line:one') + 0.15);
  tl.to(lobe.state, { lid: 0, duration: 0.12, onUpdate: lobe.apply }, cue('line:one') + 0.45);

  // ---------------------------------------------------------- loop back to frame 0
  for (const n of [h8, h9, lobe]) fx.out(tl, n, tLoop - 0.1);
  tl.set(dotScale, { s: 1 }, tLoop - 0.06);
  tl.set(thumbG, { autoAlpha: 0 }, tLoop - 0.06);
  tl.fromTo([eyesG, dotG], { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4, immediateRender: false }, tLoop);
  tl.to(lL, { autoAlpha: 1, scale: 1, y: EYES_Y + 92, duration: 0.3 }, tLoop + 0.1);
  tl.to(lR, { autoAlpha: 1, scale: 1, y: EYES_Y + 92, duration: 0.3 }, tLoop + 0.1);
  tl.to(h1, { autoAlpha: 1, scale: 1, y: 365, duration: 0.3 }, tLoop + 0.25);
  ctx.sfx('whoosh', tLoop - 0.05, { gain: 0.6 });
}
