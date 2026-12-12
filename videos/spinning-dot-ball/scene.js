// Spinning dot ball (kinetic depth effect). Format "try-it".
// Storyboard (stage x 70–1010, y 290–1200; captions ~1300):
//  1 hook            frame 0: "YOUR BRAIN MAY FLIP THIS BALL'S SPIN"; a ball of identical dots turning about a
//                    vertical axis, drawn without perspective (flat projection), in a dark aperture.
//  2 ask/hold/keep   headline -> "FRONT: LEFT OR RIGHT?"; progress arc while the viewer watches; captions quiet.
//  3 noball          "THERE IS NO BALL." (captions off).
//  4 flat            six dots turn yellow with their horizontal tracks; the rest dim: each dot only slides.
//  5 nocue           "WHICH DOTS ARE IN FRONT?" (captions off); every dot back to the same size.
//  6 front           front dots grow (size cue): the spin locks; arrow under the ball points right.
//  7 back            back dots grow instead: the seen spin reverses; the arrow flips to the left.
//  8 name            ball shrinks up; kicker + "KINETIC DEPTH EFFECT" (captions off).
//  9 builds          two tiles: flat sliding dots -> a solid sphere; Lobe enters.
// 10 guess           a small flat ball with two grey arrows, left and right, and a "?"; Lobe looks between.
// 11 mind            one arrow lights, then the other (it changes its mind); Lobe surprised.
// 12 line            Lobe + "YOU DON'T SEE THE BALL." / "YOU SEE YOUR BRAIN'S GUESS." (captions off).
// 13 loop            back to frame 0 (ball phase matched at the end).
import { background, headline, label, kicker, fx, canvas, arrow, Lobe, place, C, svg, clamp } from '/engine/js/kit.js';

export const tail = 0.3;
export const thumbAt = 0;
export const thumb = { line: 'WHICH WAY\nDOES IT *SPIN*?' };
export const captionPos = { y: 1300, yQuiet: 1290 };

const CX = 540, CY = 750, R = 340;
const OMEGA = 1.45;                      // rad/s: one turn in about 4.3 s
const N = 190, DOT = 9.5;
const DARK = '#04060F';
const GOLD = Math.PI * (3 - Math.sqrt(5));
const smooth = (x) => { const u = clamp(x); return u * u * (3 - 2 * u); };

// unit-sphere dot positions (Fibonacci sphere): height, ring radius, longitude
const DOTS = [];
for (let i = 0; i < N; i++) {
  const y = 1 - 2 * (i + 0.5) / N;
  DOTS.push({ y, rr: Math.sqrt(1 - y * y), lon: i * GOLD });
}
const pick = (yy) => DOTS.reduce((b, d, i) => Math.abs(d.y - yy) < Math.abs(DOTS[b].y - yy) ? i : b, 0);
const HI = [-0.72, -0.42, -0.12, 0.18, 0.46, 0.74].map(pick);

let uid = 0;
// the stimulus: dark disc, N identical dots; update(theta, k): k = size cue (+1 front big, -1 back big, 0 none)
function dotBall(parent, { x, y, r = R, tracks = false }) {
  const id = 'db' + (uid++);
  const s = svg('svg', { width: 2 * r, height: 2 * r, viewBox: `${-R} ${-R} ${2 * R} ${2 * R}` });
  s.style.overflow = 'visible';
  s.appendChild(svg('circle', { cx: 0, cy: 0, r: R + 110, fill: 'url(#halo)' }));
  s.appendChild(svg('circle', { cx: 0, cy: 0, r: R + 40, fill: DARK }));
  s.appendChild(svg('circle', { cx: 0, cy: 0, r: R + 40, fill: 'none', stroke: C.line, 'stroke-width': 5 }));
  const trackG = svg('g', { stroke: C.sun, 'stroke-width': 4, 'stroke-linecap': 'round', opacity: 0.75 });
  const trk = [];
  if (tracks) for (const i of HI) {
    const d = DOTS[i], ln = svg('line', { x1: -R * d.rr, y1: R * d.y, x2: R * d.rr, y2: R * d.y });
    trackG.appendChild(ln); trk.push(ln);
  }
  s.appendChild(trackG);
  const g = svg('g', { fill: C.paper });
  const nodes = DOTS.map(() => { const c = svg('circle', { r: DOT }); g.appendChild(c); return c; });
  s.appendChild(g);
  const hiG = svg('g', { fill: C.sun, opacity: 0 });
  const hiNodes = HI.map(() => { const c = svg('circle', { r: DOT * 1.35 }); hiG.appendChild(c); return c; });
  s.appendChild(hiG);
  parent.appendChild(s); place(s, x, y);
  let lastOrder = 0;
  s.update = (theta, k = 0) => {
    const zs = new Array(N);
    for (let i = 0; i < N; i++) {
      const d = DOTS[i], a = theta + d.lon;
      const X = R * d.rr * Math.sin(a), z = d.rr * Math.cos(a), sz = k * z;
      zs[i] = sz;
      const n = nodes[i];
      n.setAttribute('cx', X.toFixed(2)); n.setAttribute('cy', (R * d.y).toFixed(2));
      n.setAttribute('r', (DOT * (1 + 0.85 * sz)).toFixed(2));
      n.setAttribute('opacity', (1 - 0.55 * (Math.abs(k) - sz) / 2).toFixed(3));
    }
    HI.forEach((i, j) => {
      const d = DOTS[i], a = theta + d.lon;
      hiNodes[j].setAttribute('cx', (R * d.rr * Math.sin(a)).toFixed(2)); hiNodes[j].setAttribute('cy', (R * d.y).toFixed(2));
    });
    // with a size cue, the big dots are drawn on top (they read as nearer)
    if (Math.abs(k) > 0.01) {
      const ord = nodes.map((n, i) => i).sort((a, b) => zs[a] - zs[b]);
      for (const i of ord) g.appendChild(nodes[i]);
      lastOrder = 1;
    } else if (lastOrder) { nodes.forEach((n) => g.appendChild(n)); lastOrder = 0; }
  };
  s.dotsG = g; s.hiG = hiG; s.trackG = trackG; s.tracks = trk;
  return s;
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  const END = ctx.dur + tail;
  document.body.appendChild(svg('svg', { width: 0, height: 0, style: 'position:absolute' }, [svg('defs', {}, [
    svg('radialGradient', { id: 'halo' }, [svg('stop', { offset: '78%', 'stop-color': '#5468FF', 'stop-opacity': 0.3 }), svg('stop', { offset: '100%', 'stop-color': '#5468FF', 'stop-opacity': 0 })]),
    svg('radialGradient', { id: 'solid', cx: '38%', cy: '34%', r: '70%' }, [svg('stop', { offset: '0%', 'stop-color': C.paper }), svg('stop', { offset: '100%', 'stop-color': '#5468FF' })]),
  ])]));
  background(ctx, { glowA: C.violet, glowB: C.cyan });
  const L = ctx.layer('main', 10);
  const over = canvas(ctx.layer('overlay', 20));

  // ---------------------------------------------------------- rotation and size cue
  const tLoop = cue('loop');
  const theta = (t) => t < tLoop - 0.05 ? OMEGA * t : OMEGA * (t - END);
  const tF = cue('front:bigger') - 0.35, tB = cue('back:bigger') - 0.35, tN = cue('name');
  const kCue = (t) => {
    if (t < tF) return 0;
    if (t < tB) return smooth((t - tF) / 0.6);
    if (t < tN) return 1 - 2 * smooth((t - tB) / 0.8);
    return -1 + smooth((t - tN) / 0.5);
  };

  // ---------------------------------------------------------- phase 1: hook (frame 0)
  const stim = dotBall(L, { x: CX, y: CY, tracks: true });
  const h0 = headline(L, "YOUR BRAIN MAY FLIP\nTHIS BALL'S *SPIN*", { y: 262, size: 84 });
  const h1 = headline(L, 'FRONT: *LEFT* OR *RIGHT*?', { y: 262, size: 88 });
  gsap.set(h1, { autoAlpha: 0 });
  gsap.set(stim.trackG, { autoAlpha: 0 });

  // progress arc around the aperture while the viewer watches
  const PR = R + 62, circ = 2 * Math.PI * PR;
  const arc = svg('circle', { cx: CX, cy: CY, r: PR, fill: 'none', stroke: C.paper, 'stroke-width': 6, 'stroke-linecap': 'round', 'stroke-dasharray': circ, 'stroke-dashoffset': circ, opacity: 0, transform: `rotate(-90 ${CX} ${CY})` });
  over.appendChild(arc);
  const tArc0 = cue('ask:Watch'), tArc1 = cue('noball') - 0.1;

  let mini = null, miniK = () => 0, strip = null;
  ctx.onFrame((t) => {
    arc.setAttribute('stroke-dashoffset', (circ * (1 - clamp((t - tArc0) / (tArc1 - tArc0)))).toFixed(1));
    arc.setAttribute('opacity', (0.5 * clamp((t - tArc0) * 4) * clamp((tArc1 + 0.25 - t) * 4)).toFixed(3));
    stim.update(theta(t), kCue(t));
    if (mini) mini.update(OMEGA * t, miniK(t));
    if (strip) strip(t);
  });

  const tAsk = cue('ask') - 0.1;
  fx.out(tl, h0, tAsk - 0.12);
  fx.words(tl, h1, tAsk);
  ctx.sfx('pop', cue('ask:front') - 0.1, { gain: 0.5 });
  ctx.sfx('rise', tArc1 - 2.6, { gain: 0.6 });

  // ---------------------------------------------------------- phase 2: there is no ball
  const tNo = cue('noball');
  fx.out(tl, h1, tNo - 0.2);
  const hNo = headline(L, 'THERE IS *NO* BALL.', { y: 262, size: 98 });
  gsap.set(hNo, { autoAlpha: 0 });
  fx.words(tl, hNo, tNo - 0.08, { stagger: 0.09 });
  ctx.sfx('thud', cue('noball:ball') - 0.05, { gain: 0.75 });

  // ---------------------------------------------------------- phase 3: each dot only slides left and right
  const tFl = cue('flat:dot') - 0.1;
  tl.to(stim.dotsG, { opacity: 0.3, duration: 0.3 }, tFl);
  tl.to(stim.hiG, { opacity: 1, duration: 0.25 }, tFl);
  ctx.sfx('shimmer', tFl, { gain: 0.55 });
  stim.tracks.forEach((ln, j) => fx.draw(tl, ln, cue('flat:slides') - 0.1 + j * 0.06, 0.4));
  tl.set(stim.trackG, { autoAlpha: 1 }, cue('flat:slides') - 0.12);
  ctx.sfx('swish', cue('flat:left') - 0.05, { gain: 0.45, pan: -0.4 });
  ctx.sfx('swish', cue('flat:right') - 0.05, { gain: 0.45, pan: 0.4 });

  // ---------------------------------------------------------- phase 4: nothing says which dots are in front
  const tNc = cue('nocue');
  fx.out(tl, hNo, tNc - 0.2);
  tl.to(stim.dotsG, { opacity: 1, duration: 0.3 }, tNc - 0.1);
  tl.to([stim.hiG, stim.trackG], { opacity: 0, duration: 0.3 }, tNc - 0.1);
  const hNc = headline(L, 'WHICH DOTS ARE\nIN *FRONT*?', { y: 262, size: 90 });
  gsap.set(hNc, { autoAlpha: 0 });
  fx.words(tl, hNc, tNc - 0.08);
  ctx.sfx('pop', cue('nocue:front') - 0.1, { gain: 0.5 });

  // ---------------------------------------------------------- phase 5: size cue, the spin locks, then reverses
  const kF = label(L, 'BIG DOTS = FRONT', { y: 262, size: 70, color: C.sun, cls: 't-display' });
  gsap.set(kF, { autoAlpha: 0 });
  fx.out(tl, hNc, tF - 0.15);
  fx.in(tl, kF, tF);
  ctx.sfx('rise', tF - 0.1, { gain: 0.5 });
  const AY = CY + R + 58;
  const arR = arrow(over, CX - 230, AY, CX + 230, AY, { color: C.sun, width: 11, bend: 0.12 });
  const arL = arrow(over, CX + 230, AY, CX - 230, AY, { color: C.sun, width: 11, bend: -0.12 });
  gsap.set([arR, arL], { autoAlpha: 0 });
  const tLock = cue('front:locks') - 0.1;
  tl.set(arR, { autoAlpha: 1 }, tLock);
  fx.draw(tl, arR.path, tLock, 0.35);
  ctx.sfx('thud', cue('front:locks') - 0.05, { gain: 0.7 });
  fx.fadeOut(tl, arR, tB, 0.2);
  fx.pulse(tl, kF, tB + 0.05, { scale: 1.1 });
  const tRev = cue('back:reverses') - 0.1;
  tl.set(arL, { autoAlpha: 1 }, tRev);
  fx.draw(tl, arL.path, tRev, 0.35);
  ctx.sfx('ding', tRev, { gain: 0.65 });

  // ---------------------------------------------------------- phase 6: the name
  fx.out(tl, kF, tN - 0.2);
  fx.fadeOut(tl, arL, tN - 0.2, 0.2);
  tl.to(stim, { scale: 0.52, y: 560, duration: 0.65, ease: ctx.EASE.move }, tN - 0.15);
  ctx.sfx('whoosh', tN - 0.15, { gain: 0.7 });
  const k1 = kicker(L, 'IT HAS A NAME', { y: 866 });
  const h3 = headline(L, 'KINETIC\n*DEPTH* EFFECT', { y: 1000, size: 118 });
  fx.in(tl, k1, cue('name:called') - 0.1);
  fx.words(tl, h3, cue('name:kinetic') - 0.1, { stagger: 0.14 });
  ctx.sfx('thud', cue('name:effect') - 0.05, { gain: 0.6 });

  // ---------------------------------------------------------- phase 7: dots -> a solid shape
  const tBu = cue('builds');
  for (const n of [k1, h3, stim]) fx.out(tl, n, tBu - 0.22);
  ctx.sfx('swish', tBu - 0.2, { gain: 0.6 });
  const lobe = Lobe(L, { x: 540, y: 1100, size: 220 });
  lobe.idle(ctx);
  fx.in(tl, lobe, tBu + 0.05, { from: 0.4 });
  ctx.sfx('pop', tBu + 0.05, { gain: 0.6 });
  lobe.look(0, -0.8);

  const TW = 380, TH = 420, TY = 620;
  const tile = (x) => {
    const s = svg('svg', { width: TW, height: TH, viewBox: `${-TW / 2} ${-TH / 2} ${TW} ${TH}` });
    s.style.overflow = 'visible';
    s.appendChild(svg('rect', { x: -TW / 2, y: -TH / 2, width: TW, height: TH, rx: 44, fill: C.ink3, stroke: C.line, 'stroke-width': 4 }));
    L.appendChild(s); place(s, x, TY); return s;
  };
  const tL = tile(290), tR = tile(790);
  // left: flat dots sliding on lines, fast in the middle, slow at the edges
  const rows = [-120, -60, 0, 60, 120].map((yy, j) => {
    tL.appendChild(svg('line', { x1: -140, y1: yy, x2: 140, y2: yy, stroke: C.line, 'stroke-width': 4, 'stroke-linecap': 'round' }));
    const c = svg('circle', { cx: 0, cy: yy, r: 15, fill: C.paper }); tL.appendChild(c);
    return { c, a: 140 * Math.sqrt(1 - (yy / 160) ** 2), ph: j * 1.3 };
  });
  strip = (t) => { for (const r of rows) r.c.setAttribute('cx', (r.a * Math.sin(OMEGA * 1.4 * t + r.ph)).toFixed(1)); };
  // right: a solid shaded sphere
  tR.appendChild(svg('circle', { cx: 0, cy: 0, r: 140, fill: 'url(#solid)' }));
  const lbL = label(L, 'FLAT DOTS', { x: 290, y: 370, size: 48, cls: 't-display' });
  const lbR = label(L, 'SOLID SHAPE', { x: 790, y: 370, size: 48, color: C.sun, cls: 't-display' });
  const mid = arrow(over, 492, TY, 588, TY, { color: C.coral, width: 11, bend: 0 });
  gsap.set(mid, { autoAlpha: 0 });
  fx.in(tl, tL, tBu + 0.1, { from: 0.85 });
  fx.in(tl, lbL, tBu + 0.15);
  lobe.lookTo(tl, tBu + 0.2, -0.9, -0.8, 0.3);
  fx.fadeIn(tl, mid, cue('builds:solid') - 0.2, 0.15);
  fx.in(tl, tR, cue('builds:solid') - 0.1, { from: 0.85 });
  fx.in(tl, lbR, cue('builds:shape') - 0.1);
  ctx.sfx('pop', cue('builds:solid') - 0.1, { gain: 0.6, pitch: 3 });
  lobe.lookTo(tl, cue('builds:solid'), 0.9, -0.8, 0.3);
  fx.pulse(tl, tL, cue('builds:speed') - 0.1, { scale: 1.06 });
  lobe.lookTo(tl, cue('builds:speed') - 0.1, -0.9, -0.8, 0.3);
  lobe.blink(tl, cue('builds:down') + 0.1);

  // ---------------------------------------------------------- phase 8: no clue to front or back, it guesses
  const tG = cue('guess');
  for (const n of [tL, tR, lbL, lbR]) fx.out(tl, n, tG - 0.22);
  fx.fadeOut(tl, mid, tG - 0.22, 0.2);
  ctx.sfx('whoosh', tG - 0.2, { gain: 0.55 });
  mini = dotBall(L, { x: 540, y: 610, r: 250 });
  const gR = arrow(over, 380, 935, 700, 935, { color: C.mute, width: 11, bend: 0.12 });
  const gL = arrow(over, 700, 935, 380, 935, { color: C.mute, width: 11, bend: -0.12 });
  const gR2 = arrow(over, 380, 935, 700, 935, { color: C.sun, width: 11, bend: 0.12 });
  const gL2 = arrow(over, 700, 935, 380, 935, { color: C.sun, width: 11, bend: -0.12 });
  const q = headline(L, '?', { x: 540, y: 300, size: 110, color: C.sun });
  gsap.set([gR2, gL2, q], { autoAlpha: 0 });
  fx.in(tl, mini, tG - 0.05, { from: 0.85 });
  fx.fadeIn(tl, gR, cue('guess:front') - 0.1, 0.2);
  fx.fadeIn(tl, gL, cue('guess:back') - 0.1, 0.2);
  lobe.lookTo(tl, cue('guess:front') - 0.1, 0.8, -0.7, 0.25);
  lobe.lookTo(tl, cue('guess:back') - 0.1, -0.8, -0.7, 0.25);
  fx.in(tl, q, cue('guess:guess') - 0.12);
  ctx.sfx('pop', cue('guess:guess') - 0.12, { gain: 0.6 });
  lobe.squint(tl, cue('guess:guess'), 0.6);

  // ---------------------------------------------------------- phase 9: it changes its mind
  const tM = cue('mind');
  fx.out(tl, q, tM - 0.15);
  fx.fadeIn(tl, gR2, tM, 0.15);
  ctx.sfx('tick', tM, { gain: 0.6 });
  lobe.lookTo(tl, tM, 0.8, -0.5, 0.2);
  const tCh = cue('mind:changes') - 0.1;
  fx.fadeOut(tl, gR2, tCh, 0.12);
  fx.fadeIn(tl, gL2, tCh, 0.12);
  ctx.sfx('ding', tCh, { gain: 0.65 });
  lobe.lookTo(tl, tCh, -0.8, -0.5, 0.2);
  lobe.surprise(tl, tCh + 0.05, 0.4);
  // the small ball takes the size cue as the arrows light, so its spin really follows the guess
  miniK = (t) => t < tM ? 0 : t < tCh ? smooth((t - tM) / 0.3) : 1 - 2 * smooth((t - tCh) / 0.4);

  // ---------------------------------------------------------- phase 10: the line
  const tLi = cue('line');
  fx.out(tl, mini, tLi - 0.22);
  fx.fadeOut(tl, [gR, gL, gR2, gL2], tLi - 0.22, 0.2);
  tl.to(lobe, { x: 540, y: 520, scale: 1.25, duration: 0.55, ease: ctx.EASE.move }, tLi - 0.2);
  lobe.lookTo(tl, tLi, 0, 0.7, 0.3);
  ctx.sfx('swish', tLi - 0.2, { gain: 0.6 });
  const h4 = headline(L, "YOU DON'T\nSEE THE BALL.", { y: 800, size: 100, color: C.mute });
  const h5 = headline(L, "YOU SEE YOUR\nBRAIN'S *GUESS.*", { y: 1060, size: 100 });
  fx.words(tl, h4, tLi, { stagger: 0.08 });
  fx.words(tl, h5, cue('line:You#2') - 0.08, { stagger: 0.08 });
  ctx.sfx('thud', cue('line:guess') - 0.05, { gain: 0.9 });
  lobe.blink(tl, cue('line:guess') + 0.3);

  // ---------------------------------------------------------- loop back to frame 0
  for (const n of [h4, h5, lobe]) fx.out(tl, n, tLoop - 0.1);
  tl.set(stim, { x: CX, y: CY, scale: 0.6 }, tLoop - 0.05);
  tl.to(stim, { autoAlpha: 1, scale: 1, duration: 0.5, ease: 'power3.out' }, tLoop);
  tl.to(h0, { autoAlpha: 1, scale: 1, y: 262, duration: 0.3 }, tLoop + 0.2);
  ctx.sfx('whoosh', tLoop - 0.05, { gain: 0.6 });
}
