// Touch your fingertips and look past them: a floating finger appears (double images, fused by the brain). Format "try-it".
// Storyboard (stage x 70–1010, y 290–1200; captions ~1310):
//  1 hook          frame 0: "FINGERTIPS TOGETHER" + "prop your phone up first"; two flat hands, index fingers tip to tip
//                  at y 960; the yellow dot to look at, above them.
//  2 look/stare    headline "FOCUS FAR"; rings on the dot. The drawn fingers go double (each eye's picture,
//                  half see-through) and a solid little "finger" grows between the tips. Captions quiet.
//  3 see           "WHAT'S THAT?"; rings on the floating piece.
//  4 pull/hang     the hands move apart; the piece floats alone in the gap. "IT FLOATS".
//  5 wink          a pair of eyes, the left one closes; one picture fades, the piece is gone.
//  6 real          "THERE IS NO EXTRA FINGER" (captions off).
//  7 name          kicker "PEOPLE CALL IT" + "THE FLOATING FINGER"; the doubled fingers come back below.
//  8 aim           top-down diagram: Lobe (your eyes) at the bottom, the dot far away at the top, two sight lines
//                  meeting on the dot; the fingers sit between them, off the lines' meeting point.
//  9 spot          two panels: LEFT EYE / RIGHT EYE, the same fingers, shifted in opposite directions.
// 10 stack/join    the panels slide on top of each other; where the fingertips overlap, a yellow piece lights up.
// 11 one           the eye pair again, one eye shut: one panel leaves, the piece is gone.
// 12 line          Lobe + "TWO EYES, TWO PICTURES." / "ONE VIEW." (captions off).
// 13 loop          back to frame 0.
import { background, headline, label, kicker, fx, canvas, Lobe, place, C, svg, clamp } from '/engine/js/kit.js';

export const tail = 0.3;
export const thumbAt = 0;
export const thumb = { line: 'A FINGER WILL\n*APPEAR*' };
export const captionPos = { y: 1310, yQuiet: 1290 };

const FY = 960;            // fingers' height on screen
const TH = 88;             // finger thickness
const DMAX = 100;          // half the shift between the two eyes' pictures
const GMAX = 60;           // gap after pulling the hands apart
const DOT = [540, 610];    // the dot to look at
const PAPER2 = '#D9D3C4';  // shade on the hands

const smooth = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
const ramp = (t, t0, t1) => smooth((t - t0) / (t1 - t0));
const backOut = (x) => { const c = 1.6; return x <= 0 ? 0 : 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };

// a flat left hand, index finger pointing right, fingertip at (0, 0); len = finger length
function hand(len = 420, th = TH, fist = true) {
  const r = th / 2;
  const g = svg('g', {});
  if (fist) {
    g.appendChild(svg('rect', { x: -len - 300, y: -r - 26, width: 330, height: th + 190, rx: 92, fill: C.paper }));
    for (const yy of [r + 34, r + 84, r + 132]) g.appendChild(svg('path', { d: `M${-len - 40} ${yy} C${-len + 8} ${yy - 6} ${-len + 18} ${yy + 10} ${-len + 22} ${yy + 22}`, fill: 'none', stroke: PAPER2, 'stroke-width': 9, 'stroke-linecap': 'round' }));
  }
  g.appendChild(svg('rect', { x: -len, y: -r, width: len, height: th, rx: r, fill: C.paper }));
  g.appendChild(svg('rect', { x: -th * 0.86, y: -r + th * 0.1, width: th * 0.62, height: th * 0.34, rx: th * 0.16, fill: PAPER2 }));
  for (const k of [0.42, 0.72]) g.appendChild(svg('path', { d: `M${-len * k} ${-r + 14} V${r - 14}`, stroke: PAPER2, 'stroke-width': 7, 'stroke-linecap': 'round' }));
  return g;
}

// a pair of eyes; .shut(p) closes the left one (0 open .. 1 shut)
function eyes(parent, x, y) {
  const s = svg('svg', { width: 420, height: 160, viewBox: '-210 -80 420 160' });
  s.style.overflow = 'visible';
  const lids = [];
  for (const cx of [-105, 105]) {
    const id = 'eyeclip' + (cx < 0 ? 'L' : 'R');
    s.appendChild(svg('clipPath', { id }, [svg('ellipse', { cx, cy: 0, rx: 82, ry: 50 })]));
    s.appendChild(svg('ellipse', { cx, cy: 0, rx: 82, ry: 50, fill: C.paper }));
    const lid = svg('rect', { x: cx - 90, y: -60, width: 180, height: 0, fill: C.mute });
    s.appendChild(svg('g', { 'clip-path': `url(#${id})` }, [svg('circle', { cx, cy: 0, r: 28, fill: C.ink }), svg('circle', { cx: cx + 9, cy: -9, r: 7, fill: C.paper }), lid]));
    lids.push(lid);
  }
  parent.appendChild(s); place(s, x, y);
  s.shut = (p) => lids[0].setAttribute('height', (120 * clamp(p)).toFixed(1));
  return s;
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx, { glowA: C.violet, glowB: C.cyan });
  const L = ctx.layer('main', 10);
  const over = canvas(ctx.layer('overlay', 20));

  // ---------------------------------------------------------- phase 1: hands and dot (frame 0)
  const stage = svg('svg', { width: 1080, height: 1920, viewBox: '0 0 1080 1920' });
  stage.style.position = 'absolute'; stage.style.left = '0'; stage.style.top = '0'; stage.style.overflow = 'visible';
  L.appendChild(stage);
  const dot = svg('circle', { cx: DOT[0], cy: DOT[1], r: 22, fill: C.sun });
  stage.appendChild(dot);
  // two copies of each hand: copy A = one eye's picture, copy B = the other eye's
  const mk = (flip) => { const outer = svg('g', {}); const inner = hand(); if (flip) inner.setAttribute('transform', 'scale(-1 1)'); outer.appendChild(inner); return outer; };
  const copyA = svg('g', {}, [mk(false), mk(true)]);
  const copyB = svg('g', {}, [mk(false), mk(true)]);
  const handsAll = svg('g', {}, [copyB, copyA]);
  stage.appendChild(handsAll);
  const saus = svg('rect', { x: 0, y: FY - TH / 2, width: 0, height: TH, rx: TH / 2, fill: C.paper, opacity: 0 });
  const sausG = svg('g', {}, [saus]);
  stage.appendChild(sausG);

  const h1 = headline(L, 'FINGERTIPS *TOGETHER*', { y: 262, size: 92 });
  const sub = label(L, 'prop your phone up first', { y: 372, size: 44, color: C.mute });

  // times
  const tLook = cue('look') - 0.1;
  const tGhost0 = cue('look:dot'), tGhost1 = cue('stare') + 1.2;
  const tSee = cue('see');
  const tPull0 = cue('pull:apart') - 0.2, tPull1 = cue('pull:apart') + 0.7;
  const tWink = cue('wink:close') - 0.1;
  const tReal = cue('real');
  const tName = cue('name');
  const tAim = cue('aim');
  const tLoop = cue('loop');

  // the hands' state, as pure functions of t
  const ghostAt = (t) => {
    if (t >= tLoop - 0.06) return 0;
    if (t < tReal - 0.25) return ramp(t, tGhost0, tGhost1);
    if (t < tName) return 0;                         // "no extra finger": back to one picture
    return ramp(t, tName + 0.2, tName + 1.0);
  };
  const gapAt = (t) => (t >= tLoop - 0.06 ? 0 : (t < tReal - 0.25 ? ramp(t, tPull0, tPull1) * GMAX : (t < tName ? GMAX : GMAX)));
  const oneEyeAt = (t) => (t >= tWink && t < tReal - 0.25 ? ramp(t, tWink + 0.35, tWink + 0.75) : 0);
  ctx.onFrame((t) => {
    const gh = ghostAt(t), g = gapAt(t), one = oneEyeAt(t);
    const d = DMAX * gh;
    const set = (copy, dx) => {
      copy.children[0].setAttribute('transform', `translate(${(540 - g / 2 + dx).toFixed(1)} ${FY})`);
      copy.children[1].setAttribute('transform', `translate(${(540 + g / 2 + dx).toFixed(1)} ${FY})`);
    };
    set(copyA, d * (1 - one)); set(copyB, -d * (1 - one));
    copyA.setAttribute('opacity', (1 - 0.5 * gh * (1 - one)).toFixed(3));
    copyB.setAttribute('opacity', (0.5 * gh * (1 - one)).toFixed(3));
    // the floating piece: where copy A's left fingertip passes copy B's right fingertip
    const half = Math.max(0, d - g / 2);
    saus.setAttribute('x', (540 - half - TH / 2).toFixed(1));
    saus.setAttribute('width', (2 * half + TH).toFixed(1));
    saus.setAttribute('opacity', (half > 4 ? clamp((half - 4) / 40) * (1 - one) : 0).toFixed(3));
  });

  // hook beat: point at the fingertips, then at the eyes' distance
  const tipRings = [0, 1].map(() => { const c = svg('circle', { cx: 540, cy: FY, r: 20, fill: 'none', stroke: C.sun, 'stroke-width': 7, opacity: 0 }); over.appendChild(c); return c; });
  fx.rings(tl, tipRings, cue('hook:tip') - 0.05, { r1: 60, r2: 170 });
  ctx.sfx('pop', cue('hook:tip') - 0.05, { gain: 0.4 });
  fx.pulse(tl, sub, cue('hook:eyes') - 0.1, { scale: 1.1 });

  // ---------------------------------------------------------- phase 2: look past them
  fx.out(tl, h1, tLook); fx.out(tl, sub, tLook);
  const h2 = headline(L, 'FOCUS *FAR*', { y: 262, size: 104 });
  gsap.set(h2, { autoAlpha: 0 });
  fx.words(tl, h2, tLook + 0.12);
  ctx.sfx('swish', tLook, { gain: 0.5 });
  const dotRings = [0, 1].map(() => { const c = svg('circle', { cx: DOT[0], cy: DOT[1], r: 20, fill: 'none', stroke: C.sun, 'stroke-width': 7, opacity: 0 }); over.appendChild(c); return c; });
  fx.rings(tl, dotRings, cue('look:dot') - 0.05, { r1: 30, r2: 110 });
  fx.rings(tl, dotRings, cue('stare') + 0.6, { r1: 30, r2: 110 });
  fx.pulse(tl, dot, cue('look:dot') - 0.05, { scale: 1.3 });
  ctx.sfx('pop', cue('look:dot') - 0.05, { gain: 0.5 });
  ctx.sfx('shimmer', tGhost0 + 0.3, { gain: 0.4 });

  // ---------------------------------------------------------- phase 3: see it
  const h3 = headline(L, "WHAT'S *THAT?*", { y: 262, size: 104 });
  gsap.set(h3, { autoAlpha: 0 });
  fx.out(tl, h2, tSee - 0.15);
  fx.words(tl, h3, tSee - 0.05);
  const sRings = [0, 1].map(() => { const c = svg('circle', { cx: 540, cy: FY, r: 20, fill: 'none', stroke: C.sun, 'stroke-width': 8, opacity: 0 }); over.appendChild(c); return c; });
  fx.rings(tl, sRings, cue('see:floating') - 0.05, { r1: 120, r2: 230 });
  ctx.sfx('ding', cue('see:floating') - 0.05, { gain: 0.6 });
  const tipsL = label(L, 'TWO TIPS', { x: 540, y: FY + 150, size: 48, color: C.cyan, cls: 't-display' });
  fx.in(tl, tipsL, cue('see:two') - 0.1);
  ctx.sfx('pop', cue('see:two') - 0.1, { gain: 0.4 });

  // ---------------------------------------------------------- phase 4: pull apart
  const h4 = headline(L, 'IT *FLOATS*', { y: 262, size: 104 });
  gsap.set(h4, { autoAlpha: 0 });
  fx.out(tl, h3, tPull0 - 0.1); fx.out(tl, tipsL, tPull0 - 0.1);
  fx.words(tl, h4, cue('pull:hangs') - 0.1);
  ctx.sfx('swish', tPull0, { gain: 0.5 });
  fx.rings(tl, sRings, cue('pull:air') - 0.05, { r1: 90, r2: 200 });
  ctx.sfx('shimmer', cue('pull:air') - 0.05, { gain: 0.4 });

  // ---------------------------------------------------------- phase 5: one eye
  const eyePair = eyes(L, 540, 300);
  gsap.set(eyePair, { autoAlpha: 0 });
  fx.out(tl, h4, tWink - 0.2);
  fx.in(tl, eyePair, tWink - 0.05);
  ctx.onFrame((t) => {
    const p = (t >= tWink && t < tReal - 0.1) ? ramp(t, tWink + 0.3, tWink + 0.55)
      : (t >= cue('one') - 0.1 && t < cue('line') - 0.1) ? ramp(t, cue('one:one') - 0.05, cue('one:one') + 0.2) : 0;
    eyePair.shut(p);
  });
  ctx.sfx('pop', tWink - 0.05, { gain: 0.5 });
  ctx.sfx('drop', cue('wink:gone') - 0.1, { gain: 0.6 });

  // ---------------------------------------------------------- phase 6: no extra finger
  fx.out(tl, eyePair, tReal - 0.2);
  const h5 = headline(L, 'THERE IS NO\n*EXTRA* FINGER', { y: 330, size: 96 });
  gsap.set(h5, { autoAlpha: 0 });
  fx.words(tl, h5, tReal - 0.05, { stagger: 0.08 });
  ctx.sfx('thud', cue('real:extra') - 0.05, { gain: 0.8 });
  tl.to(dot, { opacity: 0.35, duration: 0.3 }, tReal - 0.1);
  tl.to(dot, { opacity: 0, duration: 0.2 }, tName - 0.2);

  // ---------------------------------------------------------- phase 7: the name
  fx.out(tl, h5, tName - 0.2);
  ctx.sfx('whoosh', tName - 0.2, { gain: 0.5 });
  const k1 = kicker(L, 'PEOPLE CALL IT', { y: 390 });
  const h6 = headline(L, 'THE FLOATING\n*FINGER*', { y: 560, size: 128 });
  fx.in(tl, k1, tName);
  fx.words(tl, h6, cue('name:floating') - 0.1, { stagger: 0.12 });
  ctx.sfx('thud', cue('name:finger') - 0.05, { gain: 0.6 });

  // ---------------------------------------------------------- phase 8: aim (top-down diagram)
  for (const n of [k1, h6]) fx.out(tl, n, tAim - 0.22);
  tl.to([handsAll, sausG], { opacity: 0, duration: 0.22 }, tAim - 0.22);
  ctx.sfx('whoosh', tAim - 0.2, { gain: 0.5 });
  const LX = 540, LY = 1060, LS = 230;
  const lobe = Lobe(L, { x: LX, y: LY, size: LS });
  lobe.idle(ctx, { amp: 4 });
  fx.in(tl, lobe, tAim, { from: 0.5 });
  lobe.look(0, -1);
  const k = LS / 200, top = LY - LS * 1.12 / 2;
  const eL = [LX - LS / 2 + 72 * k, top + 100 * k], eR = [LX - LS / 2 + 128 * k, top + 100 * k];
  const FAR = [540, 400], TIP = [540, 760];
  const diag = svg('g', {});
  diag.appendChild(svg('line', { x1: 230, y1: FAR[1], x2: 850, y2: FAR[1], stroke: 'rgba(244,241,234,.22)', 'stroke-width': 8, 'stroke-linecap': 'round' }));
  const sightL = svg('line', { x1: eL[0], y1: eL[1], x2: FAR[0], y2: FAR[1], stroke: C.sun, 'stroke-width': 8, 'stroke-dasharray': '18 14', 'stroke-linecap': 'round' });
  const sightR = svg('line', { x1: eR[0], y1: eR[1], x2: FAR[0], y2: FAR[1], stroke: C.sun, 'stroke-width': 8, 'stroke-dasharray': '18 14', 'stroke-linecap': 'round' });
  diag.appendChild(sightL); diag.appendChild(sightR);
  diag.appendChild(svg('circle', { cx: FAR[0], cy: FAR[1], r: 24, fill: C.sun }));
  const tipDot = svg('g', {}, [svg('rect', { x: TIP[0] - 150, y: TIP[1] - 30, width: 300, height: 60, rx: 30, fill: C.paper })]);
  diag.appendChild(tipDot);
  over.appendChild(diag);
  const farL = label(L, 'THE DOT', { x: 760, y: FAR[1] - 62, size: 44, color: C.cyan, cls: 't-display' });
  const tipL = label(L, 'YOUR FINGERS', { x: 820, y: TIP[1] - 6, size: 44, color: C.cyan, cls: 't-display' });
  gsap.set(diag, { autoAlpha: 0 });
  tl.set(diag, { autoAlpha: 1 }, tAim + 0.1);
  gsap.set(tipDot, { autoAlpha: 0 }); gsap.set([sightL, sightR], { autoAlpha: 0 });
  fx.in(tl, farL, tAim + 0.1);
  tl.to(tipDot, { autoAlpha: 1, duration: 0.25 }, cue('aim:fingers') - 0.15);
  fx.in(tl, tipL, cue('aim:fingers') - 0.1);
  tl.set([sightL, sightR], { autoAlpha: 1 }, cue('aim:past') - 0.1);
  fx.draw(tl, sightL, cue('aim:past') - 0.1, 0.5);
  fx.draw(tl, sightR, cue('aim:past') - 0.05, 0.5);
  ctx.sfx('swish', cue('aim:past') - 0.1, { gain: 0.5 });
  ctx.sfx('ding', cue('aim:dot') - 0.05, { gain: 0.5 });
  lobe.blink(tl, cue('aim:dot') + 0.3);

  // ---------------------------------------------------------- phase 9: two pictures
  const tSpot = cue('spot');
  tl.to(diag, { autoAlpha: 0, duration: 0.22 }, tSpot - 0.22);
  fx.out(tl, farL, tSpot - 0.22); fx.out(tl, tipL, tSpot - 0.22);
  tl.to(lobe, { y: 1110, scale: 0.75, duration: 0.45, ease: ctx.EASE.move }, tSpot - 0.2);
  ctx.sfx('whoosh', tSpot - 0.2, { gain: 0.5 });
  const PW = 430, PH = 330, PY = 720, PXL = 295, PXR = 785, SH = 40, S = 0.42;
  const mkPanel = (shift, bg) => {
    const g = svg('g', {});
    const r = svg('rect', { x: -PW / 2, y: -PH / 2, width: PW, height: PH, rx: 36, fill: C.ink3 });
    if (bg) g.appendChild(r);
    const content = svg('g', {});
    content.appendChild(svg('circle', { cx: 0, cy: -90, r: 13, fill: C.sun }));
    const fingers = svg('g', {});
    const hl = svg('g', { transform: `scale(${S})` }, [hand(440, TH, false)]);
    const hr = svg('g', { transform: `scale(${-S} ${S})` }, [hand(440, TH, false)]);
    fingers.appendChild(hl); fingers.appendChild(hr);
    content.appendChild(fingers);
    g.appendChild(content);
    g.r = r; g.content = content; g.fingers = fingers; g.shift = shift;
    return g;
  };
  const pL = mkPanel(SH, true), pR = mkPanel(-SH, true);
  const pY = svg('g', {}, [pL, pR]);
  over.appendChild(pY);
  const pLL = label(L, 'LEFT EYE', { x: PXL, y: PY - PH / 2 - 50, size: 46, color: C.cyan, cls: 't-display' });
  const pRL = label(L, 'RIGHT EYE', { x: PXR, y: PY - PH / 2 - 50, size: 46, color: C.cyan, cls: 't-display' });
  const tShift = cue('spot:different') - 0.15;
  const tStack = cue('stack:top') - 0.5;
  const tJoin = cue('join:overlap') - 0.1;
  const tOne = cue('one:one') - 0.05;
  const tLine = cue('line');
  ctx.onFrame((t) => {
    const sh = ramp(t, tShift, tShift + 0.45);
    const st = ramp(t, tStack, tStack + 0.6);
    const out = ramp(t, tOne + 0.2, tOne + 0.6);
    const xl = PXL + (540 - PXL) * st, xr = PXR + (540 - PXR) * st + 700 * out;
    const z = 1 + 0.65 * st;
    const aL = backOut(clamp((t - tSpot) / 0.38)), aR = backOut(clamp((t - tSpot - 0.12) / 0.38));
    pL.setAttribute('transform', `translate(${xl.toFixed(1)} ${PY}) scale(${(z * (0.6 + 0.4 * aL)).toFixed(3)})`);
    pR.setAttribute('transform', `translate(${xr.toFixed(1)} ${PY}) scale(${(z * (0.6 + 0.4 * aR)).toFixed(3)})`);
    pL.style.opacity = clamp(aL * 3).toFixed(3); pR.style.opacity = clamp(aR * 3).toFixed(3);
    pL.fingers.setAttribute('transform', `translate(${(SH * sh).toFixed(1)} 0)`);
    pR.fingers.setAttribute('transform', `translate(${(-SH * sh).toFixed(1)} 0)`);
    pR.r.setAttribute('opacity', (1 - st).toFixed(3));
    const half = 0.5 + 0.5 * (1 - st);
    pL.content.setAttribute('opacity', (st > 0 ? 1 - 0.45 * st + 0.45 * out * st : 1).toFixed(3));
    pR.content.setAttribute('opacity', (half * (1 - out)).toFixed(3));
  });
  gsap.set(pY, { autoAlpha: 0 });
  tl.to(pY, { autoAlpha: 1, duration: 0.01 }, tSpot - 0.02);
  fx.in(tl, pLL, tSpot + 0.05); fx.in(tl, pRL, tSpot + 0.17);
  ctx.sfx('pop', tSpot, { gain: 0.5 });
  ctx.sfx('swish', tShift, { gain: 0.4 });
  lobe.lookTo(tl, tSpot + 0.1, -0.8, -1);
  lobe.lookTo(tl, tShift + 0.3, 0.8, -1);

  // ---------------------------------------------------------- phase 10: stack and join
  fx.out(tl, pLL, tStack - 0.1); fx.out(tl, pRL, tStack - 0.1);
  ctx.sfx('whoosh', tStack, { gain: 0.5 });
  lobe.lookTo(tl, tStack + 0.3, 0, -1);
  // the extra piece: from the right finger's tip in one picture to the left finger's tip in the other
  const pieceW = 2 * SH + TH * S;
  const piece = svg('rect', { x: -pieceW / 2, y: -TH * S / 2, width: pieceW, height: TH * S, rx: TH * S / 2, fill: C.sun });
  const pieceG = svg('g', { transform: `translate(540 ${PY}) scale(1.65)` }, [piece]);
  over.appendChild(pieceG);
  gsap.set(piece, { autoAlpha: 0 });
  tl.to(piece, { autoAlpha: 1, duration: 0.2 }, tJoin);
  const jRings = [0, 1].map(() => { const c = svg('circle', { cx: 540, cy: PY, r: 20, fill: 'none', stroke: C.sun, 'stroke-width': 7, opacity: 0 }); over.appendChild(c); return c; });
  fx.rings(tl, jRings, tJoin + 0.05, { r1: 100, r2: 230 });
  ctx.sfx('ding', tJoin, { gain: 0.6 });
  const xtra = label(L, 'THE EXTRA PIECE', { x: 540, y: 410, size: 46, color: C.cyan, cls: 't-display' });
  fx.in(tl, xtra, cue('join:extra') - 0.1);
  lobe.surprise(tl, cue('join:extra'), 0.5);

  // ---------------------------------------------------------- phase 11: one eye, one picture
  const tOneB = cue('one');
  fx.out(tl, xtra, tOneB - 0.15);
  tl.to(eyePair, { autoAlpha: 1, scale: 0.8, y: '+=0', duration: 0.3, ease: ctx.EASE.in }, tOneB - 0.05);
  tl.to(piece, { autoAlpha: 0, duration: 0.2 }, tOne + 0.25);
  ctx.sfx('swish', tOne + 0.2, { gain: 0.5 });
  ctx.sfx('drop', cue('one:nothing') - 0.05, { gain: 0.5 });

  // ---------------------------------------------------------- phase 12: the line
  fx.out(tl, eyePair, tLine - 0.22);
  tl.to(pY, { autoAlpha: 0, duration: 0.22 }, tLine - 0.22);
  tl.to(lobe, { x: 540, y: 560, scale: 1.2, duration: 0.55, ease: ctx.EASE.move }, tLine - 0.2);
  lobe.lookTo(tl, tLine, 0, 0.6, 0.3);
  ctx.sfx('swish', tLine - 0.2, { gain: 0.6 });
  const h7 = headline(L, 'TWO EYES, TWO PICTURES.', { y: 860, size: 76, color: C.mute });
  const h8 = headline(L, '*ONE* VIEW.', { y: 1030, size: 150 });
  gsap.set([h7, h8], { autoAlpha: 0 });
  fx.words(tl, h7, tLine - 0.05, { stagger: 0.08 });
  fx.words(tl, h8, cue('line:Your') - 0.05, { stagger: 0.12 });
  ctx.sfx('thud', cue('line:one') - 0.05, { gain: 0.9 });
  lobe.blink(tl, cue('line:one') + 0.3);

  // ---------------------------------------------------------- loop back to frame 0
  for (const n of [h7, h8, lobe]) fx.out(tl, n, tLoop - 0.1);
  tl.set(dot, { opacity: 1 }, tLoop - 0.06);
  tl.set(sausG, { opacity: 1 }, tLoop - 0.06);
  tl.fromTo(handsAll, { opacity: 0 }, { opacity: 1, duration: 0.4, immediateRender: false }, tLoop - 0.05);
  tl.fromTo(dot, { opacity: 0 }, { opacity: 1, duration: 0.4, immediateRender: false }, tLoop);
  tl.to(h1, { autoAlpha: 1, scale: 1, y: 262, duration: 0.3 }, tLoop + 0.25);
  tl.to(sub, { autoAlpha: 1, scale: 1, y: 372, duration: 0.3 }, tLoop + 0.3);
  ctx.sfx('whoosh', tLoop - 0.05, { gain: 0.6 });
}
