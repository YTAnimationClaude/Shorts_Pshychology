// Track the dots: multiple object tracking.
// Format "try-it": the viewer tracks four marked dots among ten identical moving dots, then six.
//
// Storyboard
//   hook/promise   box of 10 dots, 4 yellow, headline "TRACK THE 4 YELLOW DOTS" (frame 0 = thumbnail)
//   go/track       the yellow dots turn white, all 10 bounce around; progress line under the box
//   stop           dots freeze, a coral ring on one dot, "ONE OF YOURS?"
//   ans            the 4 targets light up again (the ringed one is among them), "IT WAS. 4 FEELS EASY."
//   six            6 dots light up, "NOW TRACK 6"
//   go2/track2     white, moving again
//   stop2/ans2     ring on a dot, the 6 targets light up and the ringed one is not one of them
//   name           box shrinks up and keeps moving, "MULTIPLE OBJECT TRACKING"
//   study          a row of 8 dots: 1-5 light up ("EASY"), 6-8 drop away ("LOST")
//   idea/slip      Lobe under a crowd of drifting dots, 4 yellow pointer lines stick to 4 dots;
//                  2 extra dots light up with no pointer and blend back into the crowd
//   line           Lobe up top, "YOUR EYES SEE EVERY DOT. / YOUR ATTENTION HOLDS ABOUT FOUR."
//   loop           the box returns, dots land on their frame-0 positions, 4 yellow
import { background, headline, label, kicker, fx, canvas, Lobe, place, C, svg, clamp, ease } from '/engine/js/kit.js';

export const tail = 0.7;
export const thumbAt = 0;
export const thumb = { line: 'CAN YOU\nTRACK *4*?' };
export const captionPos = { y: 1300, yQuiet: 1290 };

const BX = 540, BY = 770, BW = 900, BH = 840;
const R = 34;
const XL = BW / 2 - R - 8, YL = BH / 2 - R - 8;
// [x0, y0, vx, vy] in box coordinates, px and px/s (all about 230 px/s)
const DOTS = [
  [-300, -280, 170, 152], [-40, -300, -158, 168], [260, -250, 150, -175], [-320, -30, 186, -122], [-80, 40, -176, -142],
  [190, -40, -140, 182], [330, 120, -166, -156], [-250, 250, 160, -168], [40, 290, -186, 124], [280, 300, 176, 146],
];
const T1 = [0, 4, 6, 8];
const T2 = [0, 2, 3, 5, 7, 9];

const tri = (u, L) => { const m = ((u + L) % (4 * L) + 4 * L) % (4 * L); return m <= 2 * L ? m - L : 3 * L - m; };
const posAt = (i, s) => { const [x0, y0, vx, vy] = DOTS[i]; return [tri(x0 + vx * s, XL), tri(y0 + vy * s, YL)]; };
const mix = (a, b, k) => {
  const pa = [1, 3, 5].map((j) => parseInt(a.slice(j, j + 2), 16)), pb = [1, 3, 5].map((j) => parseInt(b.slice(j, j + 2), 16));
  return '#' + pa.map((v, j) => Math.round(v + (pb[j] - v) * k).toString(16).padStart(2, '0')).join('');
};
// the dot that stands most clearly apart from the others at time s
const loneliest = (cands, s) => {
  let best = cands[0], bd = -1;
  for (const i of cands) {
    const [x, y] = posAt(i, s);
    let d = 1e9;
    DOTS.forEach((_, j) => { if (j !== i) { const [u, v] = posAt(j, s); d = Math.min(d, Math.hypot(x - u, y - v)); } });
    const edge = Math.min(XL - Math.abs(x), YL - Math.abs(y));
    const score = Math.min(d, 2 * edge + 120);
    if (score > bd) { bd = score; best = i; }
  }
  return best;
};

function stimBox(parent) {
  const s = svg('svg', { width: BW, height: BH, viewBox: `${-BW / 2} ${-BH / 2} ${BW} ${BH}` });
  s.style.overflow = 'visible';
  s.appendChild(svg('rect', { x: -BW / 2 - 14, y: -BH / 2 - 14, width: BW + 28, height: BH + 28, rx: 46, fill: C.ink3 }));
  s.appendChild(svg('rect', { x: -BW / 2, y: -BH / 2, width: BW, height: BH, rx: 34, fill: '#060915' }));
  const ring = svg('circle', { r: R + 22, fill: 'none', stroke: C.coral, 'stroke-width': 9, opacity: 0 });
  s.appendChild(ring);
  const dots = DOTS.map(() => { const c = svg('circle', { r: R, fill: C.paper }); s.appendChild(c); return c; });
  parent.appendChild(s); place(s, BX, BY);
  s.dots = dots; s.ring = ring;
  return s;
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  const END = ctx.dur + tail;
  background(ctx, { glowA: C.violet, glowB: C.cyan });
  const L = ctx.layer('main', 10);
  const over = canvas(ctx.layer('overlay', 20));

  // ---------------------------------------------------------- timing of the dots' motion s(t)
  const tGo1 = cue('go') - 0.02, tStop1 = cue('stop') - 0.02;
  const tGo2 = cue('go2') - 0.02, tStop2 = cue('stop2') - 0.02;
  const tName = cue('name'), tHide = cue('study') - 0.22, tLoop = cue('line:four.end') + 0.05;
  const S1 = tStop1 - tGo1, S2 = S1 + (tStop2 - tGo2);
  const sOf = (t) => {
    if (t < tGo1) return 0;
    if (t < tStop1) return t - tGo1;
    if (t < tGo2) return S1;
    if (t < tStop2) return S1 + (t - tGo2);
    if (t < tName) return S2;
    if (t < tLoop - 0.1) return S2 + 0.6 * (t - tName);
    return t - END;
  };
  const P1 = loneliest(T1, S1);
  const P2 = loneliest(DOTS.map((_, i) => i).filter((i) => !T2.includes(i)), S2);

  // timing of the yellow marks
  const tAns1 = cue('ans') - 0.05, tSix = cue('six:six') - 0.1, tAns2 = cue('ans2') - 0.05;
  const up = (t, a) => clamp((t - a) / 0.18), down = (t, a) => 1 - clamp((t - a) / 0.15);
  const yellowAt = (i, t) => {
    if (t >= tHide) return T1.includes(i) ? 1 : 0;                                   // box hidden; ready for the loop
    if (t < tGo1 + 0.2) return T1.includes(i) ? down(t, tGo1) : 0;
    if (t < tSix - 0.3) return T1.includes(i) ? up(t, tAns1) : 0;
    if (t < tSix) return T1.includes(i) ? down(t, tSix - 0.3) : 0;
    if (t < tGo2 + 0.2) return T2.includes(i) ? Math.min(up(t, tSix), down(t, tGo2)) : 0;
    return T2.includes(i) ? up(t, tAns2) : 0;
  };

  // ---------------------------------------------------------- phase 1: round one
  const box = stimBox(L);
  const h1 = headline(L, 'TRACK THE *4* *YELLOW* DOTS', { y: 262, size: 86 });
  const PY = BY + BH / 2 + 34, PW = BW - 40;
  const prog = svg('path', { d: `M${BX - PW / 2} ${PY} H${BX + PW / 2}`, stroke: C.paper, 'stroke-width': 7, 'stroke-linecap': 'round', fill: 'none', opacity: 0 });
  prog.setAttribute('pathLength', 1); prog.style.strokeDasharray = 1;
  over.appendChild(prog);

  const ringOn = (t) => {
    if (t >= tStop1 && t < tSix - 0.3) return [P1, t < tAns1 ? C.coral : C.sun, clamp((t - tStop1 - 0.05) * 6) * clamp((tSix - 0.3 - t) * 6)];
    if (t >= tStop2 && t < tName - 0.1) return [P2, C.coral, clamp((t - tStop2 - 0.05) * 6) * clamp((tName - 0.1 - t) * 6)];
    return null;
  };

  ctx.onFrame((t) => {
    const s = sOf(t);
    box.dots.forEach((c, i) => {
      const [x, y] = posAt(i, s);
      c.setAttribute('cx', x.toFixed(2)); c.setAttribute('cy', y.toFixed(2));
      c.setAttribute('fill', mix(C.paper, C.sun, yellowAt(i, t)));
    });
    const r = ringOn(t);
    if (!r) box.ring.setAttribute('opacity', 0);
    else {
      const [x, y] = posAt(r[0], s);
      const pulse = 1 + 0.06 * Math.sin((t - tStop1) * 7);
      box.ring.setAttribute('cx', x.toFixed(2)); box.ring.setAttribute('cy', y.toFixed(2));
      box.ring.setAttribute('r', ((R + 22) * pulse).toFixed(2));
      box.ring.setAttribute('stroke', r[1]); box.ring.setAttribute('opacity', r[2].toFixed(3));
    }
    let p = 0, o = 0;
    if (t < tStop1 + 0.5) { p = clamp((t - tGo1) / (tStop1 - tGo1)); o = clamp((t - tGo1 + 0.3) * 4) * clamp((tStop1 + 0.4 - t) * 3); }
    else { p = clamp((t - tGo2) / (tStop2 - tGo2)); o = clamp((t - tGo2 + 0.3) * 4) * clamp((tStop2 + 0.4 - t) * 3); }
    prog.style.strokeDashoffset = (1 - p).toFixed(4);
    prog.setAttribute('opacity', (0.5 * o).toFixed(3));
  });

  // point out the four, then the go
  tl.fromTo(T1.map((i) => box.dots[i]), { attr: { r: R } }, { attr: { r: R * 1.3 }, duration: 0.16, yoyo: true, repeat: 1, ease: 'power2.out', immediateRender: false, stagger: 0.07 }, cue('hook:yellow') - 0.05);
  ctx.sfx('pop', cue('hook:yellow') - 0.05, { gain: 0.5 });
  ctx.sfx('pop', tGo1, { gain: 0.7, pitch: 4 });
  ctx.sfx('rise', tStop1 - 2.6, { gain: 0.6 });
  ctx.sfx('brake', tStop1, { gain: 0.7 });

  // stop: one of yours?
  const hQ1 = headline(L, 'ONE OF *YOURS?*', { y: 262, size: 104 });
  const hA1 = headline(L, 'IT WAS. 4 FEELS *EASY*', { y: 262, size: 92 });
  const hSix = headline(L, 'NOW TRACK *6*', { y: 262, size: 110 });
  for (const n of [hQ1, hA1, hSix]) gsap.set(n, { autoAlpha: 0 });
  fx.out(tl, h1, tStop1 - 0.05);
  fx.words(tl, hQ1, cue('stop:Was') - 0.1);
  ctx.sfx('pop', cue('stop:Was') - 0.1, { gain: 0.6 });
  fx.out(tl, hQ1, tAns1 - 0.15);
  fx.words(tl, hA1, tAns1);
  ctx.sfx('ding', tAns1, { gain: 0.7 });

  // ---------------------------------------------------------- phase 2: round two
  fx.out(tl, hA1, tSix - 0.25);
  fx.words(tl, hSix, tSix - 0.15);
  tl.fromTo(T2.map((i) => box.dots[i]), { attr: { r: R } }, { attr: { r: R * 1.3 }, duration: 0.16, yoyo: true, repeat: 1, ease: 'power2.out', immediateRender: false, stagger: 0.06 }, tSix);
  ctx.sfx('pop', tSix, { gain: 0.6, pitch: 2 });
  ctx.sfx('pop', tGo2, { gain: 0.7, pitch: 4 });
  ctx.sfx('rise', tStop2 - 2.6, { gain: 0.6 });
  ctx.sfx('brake', tStop2, { gain: 0.7 });
  const hQ2 = headline(L, 'THIS *ONE?*', { y: 262, size: 110 });
  const hA2 = headline(L, 'NOT ONE OF THE _6_', { y: 262, size: 96 });
  for (const n of [hQ2, hA2]) gsap.set(n, { autoAlpha: 0 });
  fx.out(tl, hSix, tStop2 - 0.05);
  fx.words(tl, hQ2, cue('stop2:This') - 0.1);
  ctx.sfx('pop', cue('stop2:This') - 0.1, { gain: 0.6 });
  fx.out(tl, hQ2, tAns2 - 0.15);
  fx.words(tl, hA2, tAns2);
  ctx.sfx('thud', tAns2 + 0.05, { gain: 0.8 });

  // ---------------------------------------------------------- phase 3: the name
  fx.out(tl, hA2, tName - 0.2);
  tl.to(box, { scale: 0.5, y: 560, duration: 0.65, ease: ctx.EASE.move }, tName - 0.15);
  ctx.sfx('whoosh', tName - 0.15, { gain: 0.7 });
  const k1 = kicker(L, 'IT HAS A NAME', { y: 846 });
  const hName = headline(L, 'MULTIPLE OBJECT\n*TRACKING*', { y: 990, size: 112 });
  gsap.set([k1, hName], { autoAlpha: 0 });
  fx.in(tl, k1, cue('name:called') - 0.1);
  fx.words(tl, hName, cue('name:multiple') - 0.1, { stagger: 0.16 });
  ctx.sfx('pop', cue('name:multiple') - 0.1, { gain: 0.6 });
  ctx.sfx('thud', cue('name:tracking') - 0.05, { gain: 0.6 });

  // ---------------------------------------------------------- phase 4: the study
  const tStudy = cue('study');
  for (const n of [k1, hName, box]) fx.out(tl, n, tHide);
  ctx.sfx('swish', tHide, { gain: 0.6 });
  const k2 = kicker(L, 'IN ONE CLASSIC STUDY', { y: 380 });
  const hS = headline(L, 'HOW MANY CAN\nYOU *TRACK?*', { y: 560, size: 96 });
  const row = canvas(ctx.layer('row', 11));
  const RX0 = 150, RDX = 111, RY = 820;
  const rdots = Array.from({ length: 8 }, (_, i) => {
    const c = svg('circle', { cx: RX0 + i * RDX, cy: RY, r: 36, fill: C.paper, opacity: 0 });
    row.appendChild(c); return c;
  });
  const nums = rdots.map((_, i) => label(L, String(i + 1), { x: RX0 + i * RDX, y: RY + 78, size: 40, cls: 't-display', color: C.mute }));
  const brace = svg('path', { d: `M${RX0 - 40} ${RY + 130} H${RX0 + 4 * RDX + 40}`, stroke: C.sun, 'stroke-width': 9, 'stroke-linecap': 'round', fill: 'none', opacity: 0 });
  const brace2 = svg('path', { d: `M${RX0 + 5 * RDX - 40} ${RY + 130} H${RX0 + 7 * RDX + 40}`, stroke: C.coral, 'stroke-width': 9, 'stroke-linecap': 'round', fill: 'none', opacity: 0 });
  row.appendChild(brace); row.appendChild(brace2);
  const lEasy = label(L, 'TRACKED WELL', { x: RX0 + 2 * RDX, y: RY + 190, size: 56, cls: 't-display', color: C.sun });
  const lLost = label(L, 'SLIPPED', { x: RX0 + 6 * RDX, y: RY + 190, size: 56, cls: 't-display', color: C.coral });
  for (const n of [k2, hS, ...nums, lEasy, lLost]) gsap.set(n, { autoAlpha: 0 });
  fx.in(tl, k2, tStudy + 0.05);
  fx.words(tl, hS, tStudy + 0.25, { stagger: 0.06 });
  rdots.forEach((c, i) => {
    tl.fromTo(c, { opacity: 0, attr: { r: 16 } }, { opacity: 1, attr: { r: 36 }, duration: 0.3, ease: 'back.out(2)', immediateRender: false }, tStudy + 0.3 + i * 0.06);
    fx.in(tl, nums[i], tStudy + 0.35 + i * 0.06, { y: 10 });
  });
  ctx.sfx('pop', tStudy + 0.3, { gain: 0.6 });
  const tFour = cue('study:four') - 0.1;
  [0, 1, 2, 3].forEach((i) => tl.to(rdots[i], { attr: { fill: C.sun }, duration: 0.15 }, tFour + i * 0.08));
  tl.to(rdots[4], { attr: { fill: C.sun }, duration: 0.15 }, cue('study:five') - 0.1);
  ctx.sfx('ding', cue('study:five') - 0.05, { gain: 0.6 });
  tl.to(brace, { opacity: 1, duration: 0.25 }, cue('study:dots') - 0.1);
  fx.in(tl, lEasy, cue('study:well') - 0.1);
  const tBeyond = cue('study:Beyond') - 0.1;
  tl.to(brace2, { opacity: 1, duration: 0.25 }, tBeyond);
  [5, 6, 7].forEach((i) => tl.to(rdots[i], { attr: { fill: C.coral }, duration: 0.15 }, tBeyond + (i - 5) * 0.08));
  const tFell = cue('study:fell') - 0.1;
  [5, 6, 7].forEach((i) => tl.to(rdots[i], { attr: { cy: RY + 60 }, opacity: 0.25, duration: 0.45, ease: 'power2.in' }, tFell + (i - 5) * 0.07));
  fx.in(tl, lLost, tFell + 0.15);
  ctx.sfx('drop', tFell, { gain: 0.6 });

  // ---------------------------------------------------------- phase 5: pointers
  const tIdea = cue('idea'), tOut4 = tIdea - 0.22;
  for (const n of [k2, hS, ...nums, lEasy, lLost]) fx.out(tl, n, tOut4);
  fx.fadeOut(tl, row, tOut4, 0.22);
  ctx.sfx('whoosh', tOut4, { gain: 0.6 });
  const PL = ctx.layer('pointers', 12);
  const pg = canvas(PL);
  const k3 = kicker(L, 'ONE IDEA', { y: 330 });
  const hP = headline(L, 'A FEW *POINTERS*', { y: 420, size: 92 });
  const lobe = Lobe(L, { x: 540, y: 1110, size: 230 });
  lobe.idle(ctx);
  const CX0 = 120, CX1 = 960, CY0 = 520, CY1 = 900;
  const crowd = Array.from({ length: 12 }, (_, i) => {
    const r = ctx.rng(100 + i);
    return { x0: CX0 + 40 + r() * (CX1 - CX0 - 80), y0: CY0 + 30 + r() * (CY1 - CY0 - 60), ax: 40 + r() * 50, ay: 20 + r() * 30, fx: 0.6 + r() * 0.6, fy: 0.5 + r() * 0.6, ph: r() * 6.28 };
  });
  // the four with pointers, and the two extras
  const PT = [1, 4, 7, 10], EX = [2, 9];
  const lines = PT.map(() => { const p = svg('line', { stroke: C.sun, 'stroke-width': 6, 'stroke-linecap': 'round', opacity: 0 }); pg.appendChild(p); return p; });
  const cdots = crowd.map(() => { const c = svg('circle', { r: 26, fill: C.paper }); pg.appendChild(c); return c; });
  const qs = EX.map(() => { const q = label(PL, '?', { x: 0, y: 0, size: 60, cls: 't-display', color: C.coral }); gsap.set(q, { autoAlpha: 0 }); return q; });
  const lNo = headline(L, '_NO_ POINTER LEFT', { y: 420, size: 92 });
  for (const n of [k3, hP, lobe, lNo]) gsap.set(n, { autoAlpha: 0 });
  gsap.set(PL, { autoAlpha: 0 });
  fx.fadeIn(tl, PL, tIdea - 0.05, 0.3);
  fx.in(tl, k3, tIdea);
  fx.in(tl, lobe, tIdea + 0.1, { from: 0.5 });
  ctx.sfx('pop', tIdea + 0.1, { gain: 0.6 });
  lobe.look(0, -0.9);
  const tPoint = cue('idea:pointers') - 0.15;
  fx.words(tl, hP, cue('idea:few') - 0.1, { stagger: 0.08 });
  const tSlip = cue('slip'), tBlend = cue('slip:blend') - 0.1;
  const pos = (c, t) => [c.x0 + c.ax * Math.sin(t * c.fx + c.ph), c.y0 + c.ay * Math.sin(t * c.fy * 1.3 + c.ph * 0.7)];
  ctx.onFrame((t) => {
    crowd.forEach((c, i) => {
      const [x, y] = pos(c, t);
      cdots[i].setAttribute('cx', x.toFixed(2)); cdots[i].setAttribute('cy', y.toFixed(2));
      let k = 0;
      const j = PT.indexOf(i);
      if (j >= 0) k = clamp((t - tPoint - j * 0.12) / 0.15);
      const e = EX.indexOf(i);
      if (e >= 0) {
        k = clamp((t - tSlip - 0.1 - e * 0.15) / 0.15) * (1 - clamp((t - tBlend - e * 0.12) / 0.5));
        const q = qs[e];
        gsap.set(q, { x, y: y - 64, autoAlpha: k });
      }
      cdots[i].setAttribute('fill', mix(C.paper, C.sun, k));
      if (j >= 0) {
        const ln = lines[j], d = clamp((t - tPoint - j * 0.12) / 0.3);
        const sx = 540 + (j - 1.5) * 34, sy = 1000;
        ln.setAttribute('x1', sx); ln.setAttribute('y1', sy);
        ln.setAttribute('x2', (sx + (x - sx) * d).toFixed(2)); ln.setAttribute('y2', (sy + (y - sy) * d).toFixed(2));
        ln.setAttribute('opacity', d > 0 ? 0.9 : 0);
      }
    });
  });
  PT.forEach((_, j) => ctx.sfx('pop', tPoint + j * 0.12, { gain: 0.4, pitch: j }));
  lobe.lookTo(tl, tPoint, -0.4, -1, 0.3);
  lobe.lookTo(tl, tPoint + 0.7, 0.4, -1, 0.4);
  ctx.sfx('pop', tSlip + 0.1, { gain: 0.6, pitch: -2 });
  fx.out(tl, hP, cue('slip:pointers') - 0.2);
  fx.words(tl, lNo, cue('slip:pointers') - 0.05, { stagger: 0.07 });
  lobe.surprise(tl, tSlip + 0.15, 0.5);
  lobe.lookTo(tl, tSlip + 0.3, 0.8, -0.5, 0.25);
  lobe.lookTo(tl, tBlend, -0.8, -0.6, 0.3);
  lobe.squint(tl, tBlend + 0.2, 0.6, 0.4);
  ctx.sfx('swish', tBlend, { gain: 0.5 });

  // ---------------------------------------------------------- phase 6: the line
  const tLine = cue('line');
  fx.fadeOut(tl, PL, tLine - 0.22, 0.22);
  for (const n of [k3, hP, lNo]) fx.out(tl, n, tLine - 0.22);
  tl.to(lobe, { y: 520, scale: 1.05, duration: 0.55, ease: ctx.EASE.move }, tLine - 0.2);
  lobe.lookTo(tl, tLine, 0, 0.7, 0.3);
  ctx.sfx('swish', tLine - 0.2, { gain: 0.6 });
  const h4 = headline(L, 'YOUR EYES SEE\nEVERY DOT.', { y: 820, size: 92, color: C.mute });
  const h5 = headline(L, 'YOUR ATTENTION HOLDS\nABOUT *FOUR.*', { y: 1070, size: 100 });
  gsap.set([h4, h5], { autoAlpha: 0 });
  fx.words(tl, h4, tLine, { stagger: 0.08 });
  fx.words(tl, h5, cue('line:Your#2') - 0.08, { stagger: 0.08 });
  ctx.sfx('thud', cue('line:four') - 0.05, { gain: 0.9 });

  // ---------------------------------------------------------- loop back to frame 0
  for (const n of [h4, h5, lobe]) fx.out(tl, n, tLoop - 0.12, { dur: 0.18 });
  tl.set(box, { x: BX, y: BY, scale: 0.7 }, tLoop - 0.11);
  tl.to(box, { autoAlpha: 1, scale: 1, duration: 0.45, ease: 'power3.out' }, tLoop - 0.1);
  tl.to(h1, { autoAlpha: 1, scale: 1, y: 262, duration: 0.3 }, tLoop + 0.05);
  ctx.sfx('whoosh', tLoop - 0.1, { gain: 0.6 });
}
