// Chapter 5 (Test 5 / 6 pens, Test 6 / 6 mug): stopping too early, scene guidance.
// m1 setup card (a pen, FIND EVERY PEN, "DONE!"); y1 the desk on the still panel + stopwatch; m2 rings on both pens, "2".
// m3 a pawn at an X-ray light box, "Satisfaction of search", the second spot dims; m4 two targets, QUIT EARLY / STILL BUSY.
// m5 the mug card; z1 kitchen 1 (mug on the counter); m6/z2 kitchen 2 (the same mug on the wall); m7 SAME MUG / SAME SIZE,
// ring on the wall mug; m8 the kitchen dims, the counter glows, gaze dots, an eye; m9 five icons; m10 funnel -> eye, MISSED.
import { C, el, svg, clamp } from '/engine/js/core.js';
import { background, label, keyPhrase, tag, card, fx, svgLayer, arrow, canvas2d, figure, bigNumber } from '/engine/js/kit.js';
import { drawField, drawClock } from './lib/search.js';
import { scene, stillPanel, drawDesk, drawPenLocal, PEN1_RING, PEN2_RING, drawKitchen, drawMug, MUG, MUG1, MUG2, drawLightBox, SPOT1, SPOT2 } from './lib/c56_draw.js';
import { group, ringAt, check, cross, eyeIcon, target, doorIcon, gearIcon, bubble, pill } from './lib/c56_icons.js';

const offscreen = (fn) => { const cv = document.createElement('canvas'); cv.width = 1920; cv.height = 1080; fn(cv.getContext('2d')); return cv; };

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx, { fixed: 0 });
  const world = ctx.layer('world', 10), calm = ctx.layer('calm', 25), stim = ctx.layer('stim', 30), top = ctx.layer('top', 35), ui = ctx.layer('ui', 40);
  for (const l of [world, calm, stim, top, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);
  const still = stillPanel(calm);
  const topSvg = svgLayer(top);

  // ------------------------------------------------------------ timing anchors
  const Y1 = cue('y1'), Y1E = ctx.beat('y1').e, A_DESK = Y1 - 0.15;
  const Z1 = cue('z1'), Z1E = ctx.beat('z1').e, A_K1 = Z1 - 0.15;
  const Z2 = cue('z2'), Z2E = ctx.beat('z2').e, A_K2 = Z2 - 0.15;
  const M3 = cue('m3'), M8 = cue('m8'), M9 = cue('m9');

  // ------------------------------------------------------------ m1: setup
  const t5 = tag(ui, 'Test 5 / 6'); fx.fadeIn(tl, t5, 0.2, 0.3); fx.fadeOut(tl, t5, Y1 - 0.5, 0.25);
  const t5b = tag(ui, 'Test 5 / 6'); fx.fadeIn(tl, t5b, Y1E + 0.1, 0.3); fx.fadeOut(tl, t5b, M3 - 0.3, 0.25);
  const S1 = scene(world);
  const c1 = card(S1, { x: 960, y: 440, w: 760, h: 300, fill: C.ink3, rim: 'rgba(120,140,255,.35)', radius: 30 });
  const pcv = canvas2d(c1, { w: 760, h: 300 });
  pcv.g.save(); pcv.g.translate(380, 150); pcv.g.rotate(-0.2); drawPenLocal(pcv.g, 440, 38, { body: C.sun, dark: '#D9A514', clip: '#B88A0E' }); pcv.g.restore();
  fx.in(tl, c1, cue('m1:pen') - 0.25); ctx.sfx('pop', cue('m1:pen') - 0.2, { gain: 0.5 });
  const lFind = label(S1, 'FIND EVERY PEN', { x: 960, y: 700, size: 60, color: C.cyan, cls: 't-mono' }); fx.in(tl, lFind, cue('m1:Find') - 0.1);
  const bDone = bubble(S1, 'DONE!', { x: 1450, y: 250, size: 84 }); fx.in(tl, bDone, cue('m1:done') - 0.15); ctx.sfx('pop', cue('m1:done') - 0.1, { pitch: 4, gain: 0.5 });
  fx.out(tl, S1, Y1 - 0.45, { y: 0 });

  // ------------------------------------------------------------ y1 / m2: the desk on the still panel
  tl.to(still, { autoAlpha: 1, duration: 0.3, ease: 'none' }, Y1 - 0.45);
  tl.to(still, { autoAlpha: 0, duration: 0.3, ease: 'none' }, M3 - 0.3);
  const DESK = offscreen((g) => { drawField(g); drawDesk(g); });
  const K1 = offscreen((g) => { drawField(g); drawKitchen(g, 1); });
  const K2 = offscreen((g) => { drawField(g); drawKitchen(g, 2); });
  const sv = canvas2d(stim);
  const M8dim0 = M8 - 0.05, fadeK = (t) => 1 - 0.6 * clamp((t - M8dim0) / 0.5);
  ctx.onFrame((t) => {
    const g = sv.g; g.clearRect(0, 0, 1920, 1080);
    // the desk (y1 -> m3)
    if (t >= A_DESK && t < M3) {
      const a = clamp((t - A_DESK) / 0.2) * (1 - clamp((t - (M3 - 0.3)) / 0.3));
      g.globalAlpha = a; g.drawImage(DESK, 0, 0); g.globalAlpha = 1;
      drawClock(g, Math.min(t, Y1E) - A_DESK, { alpha: a });
    }
    // the kitchens (z1 -> m9)
    if (t >= A_K1 && t < M9) {
      const aIn = clamp((t - A_K1) / 0.2), aOut = 1 - clamp((t - (M9 - 0.3)) / 0.3);
      const x2 = clamp((t - A_K2) / 0.2);
      const k = fadeK(t);
      if (x2 < 1) { g.globalAlpha = aIn * (1 - x2); g.drawImage(K1, 0, 0); }
      if (x2 > 0) {
        g.globalAlpha = x2 * aOut * k; g.drawImage(K2, 0, 0);
        if (k < 1) { g.globalAlpha = x2 * aOut; drawMug(g, MUG2.x, MUG2.y); }   // m8: the mug stays bright, the kitchen dims
      }
      g.globalAlpha = 1;
      const secs = t < A_K2 ? Math.min(t, Z1E) - A_K1 : Math.min(t, Z2E) - A_K2;
      const ca = aIn * (1 - clamp((t - M8) / 0.3));
      if (ca > 0) drawClock(g, secs, { alpha: ca });
    }
  });

  const R2 = scene(top);
  const rs = svgLayer(R2);
  ringAt(tl, rs, PEN1_RING.x, PEN1_RING.y, PEN1_RING.r, cue('m2:yellow') - 0.1); ctx.sfx('ding', cue('m2:yellow') - 0.1, { gain: 0.4 });
  ringAt(tl, rs, PEN2_RING.x, PEN2_RING.y, PEN2_RING.r, cue('m2:this') - 0.1); ctx.sfx('ding', cue('m2:this') - 0.1, { gain: 0.4, pitch: 3 });
  const n2 = bigNumber(R2, { x: 1745, y: 560, size: 220, from: 2, to: 2 }); fx.in(tl, n2, cue('m2:two') - 0.15);
  const lPens = label(R2, 'PENS', { x: 1745, y: 700, size: 48, color: C.cyan, cls: 't-mono' }); fx.in(tl, lPens, cue('m2:two') - 0.05);
  ctx.sfx('pop', cue('m2:two') - 0.1, { gain: 0.5 });
  fx.fadeOut(tl, R2, M3 - 0.3, 0.3);

  // ------------------------------------------------------------ m3: satisfaction of search
  const S3 = scene(world);
  const p3 = [700, 960, 1220].map((x, i) => { const f = figure(S3, { x, y: 540, size: 230, color: C.paper }); fx.in(tl, f, cue('m3') + 0.1 + i * 0.15); return f; });
  const k3a = keyPhrase(S3, 'Good *company*', { x: 960, y: 820, size: 92 }); fx.in(tl, k3a, cue('m3:good') - 0.1);
  ctx.sfx('pop', cue('m3') + 0.1, { gain: 0.4 });
  for (const f of p3) fx.out(tl, f, cue('m3:Doctors') - 0.35); fx.out(tl, k3a, cue('m3:Doctors') - 0.35);
  const LB = { x: 800, y: 450 };
  const lbWrap = scene(S3); const lbc = canvas2d(lbWrap);
  const tLB = cue('m3:Doctors') - 0.1, tDim = cue('m3:next') - 0.1;
  gsap.set(lbWrap, { autoAlpha: 0 }); tl.fromTo(lbWrap, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.4, ease: 'power2.out', immediateRender: false }, tLB);
  let lastS2 = -1;
  ctx.onFrame((t) => {
    const s2 = +(1 - 0.78 * clamp((t - tDim) / 0.8)).toFixed(3);
    if (s2 === lastS2) return; lastS2 = s2;
    lbc.g.clearRect(0, 0, 1920, 1080); drawLightBox(lbc.g, LB.x, LB.y, { spot2: s2 });
  });
  const doc = figure(S3, { x: 1420, y: 640, size: 300, color: C.paper }); fx.in(tl, doc, tLB + 0.15);
  const lX = label(S3, 'X-RAY', { x: LB.x, y: 160, size: 48, color: C.cyan, cls: 't-mono' }); fx.in(tl, lX, cue('m3:X-rays') - 0.1);
  ctx.sfx('swish', tLB, { gain: 0.4 });
  const k3 = keyPhrase(S3, 'Satisfaction of *search*', { x: 960, y: 860, size: 92 }); fx.in(tl, k3, cue('m3:satisfaction') - 0.1);
  const s3svg = svgLayer(S3);
  const sp1 = SPOT1(LB.x, LB.y), sp2 = SPOT2(LB.x, LB.y);
  ringAt(tl, s3svg, sp1.x, sp1.y, 40, cue('m3:Find') - 0.1, { color: C.mint });
  const ck = check(sp1.x + 70, sp1.y - 40, 0.8); s3svg.appendChild(ck); gsap.set(ck, { opacity: 0 }); tl.to(ck, { opacity: 1, duration: 0.2 }, cue('m3:Find') + 0.1);
  ctx.sfx('ding', cue('m3:Find') - 0.05, { gain: 0.4 });
  ringAt(tl, s3svg, sp2.x, sp2.y, 40, tDim, { color: C.coral, dash: '12 10', width: 7 });
  fx.out(tl, S3, cue('m4') - 0.3, { y: 0 });

  // ------------------------------------------------------------ m4: lab studies, two targets
  const S4 = scene(world);
  const lLab = label(S4, 'LAB STUDIES', { x: 960, y: 150, size: 52, color: C.cyan, cls: 't-mono' }); fx.in(tl, lLab, cue('m4') - 0.1);
  const s4 = svgLayer(S4);
  const tg1 = target(s4, 620, 380, 62); fx.in(tl, tg1, cue('m4:find') - 0.15, { y: 0 });
  const ck1 = check(700, 300, 0.9); s4.appendChild(ck1); gsap.set(ck1, { opacity: 0 }); tl.to(ck1, { opacity: 1, duration: 0.2 }, cue('m4:target') - 0.05);
  ctx.sfx('ding', cue('m4:target') - 0.05, { gain: 0.35 });
  const a4 = arrow(s4, 720, 380, 1180, 380, { color: C.paper, width: 9, bend: 0.12 });
  gsap.set(a4, { autoAlpha: 0 }); tl.to(a4, { autoAlpha: 1, duration: 0.1 }, cue('m4:likely') - 0.3); fx.draw(tl, a4.path, cue('m4:likely') - 0.3, 0.45);
  const tg2 = target(s4, 1300, 380, 62, { alpha: 0.4 }); fx.in(tl, tg2, cue('m4:second') - 0.15, { y: 0 });
  const dr2 = svg('circle', { cx: 1300, cy: 380, r: 86, fill: 'none', stroke: C.coral, 'stroke-width': 7, 'stroke-dasharray': '12 10', opacity: 0 }); s4.appendChild(dr2);
  tl.to(dr2, { opacity: 1, duration: 0.25 }, cue('m4:miss') - 0.1);
  const lMiss = label(S4, 'MISSED MORE OFTEN', { x: 1300, y: 520, size: 48, color: C.coral, cls: 't-mono' }); fx.in(tl, lMiss, cue('m4:miss') - 0.1);
  const door = doorIcon(s4, 680, 720); fx.in(tl, door, cue('m4:quitting') - 0.15, { y: 0 });
  const lQuit = label(S4, 'QUIT EARLY', { x: 680, y: 870, size: 52, color: C.paper, cls: 't-mono' }); fx.in(tl, lQuit, cue('m4:quitting') - 0.05);
  const gearW = group(s4, 1260, 720); const gear = gearIcon(gearW, 1260, 720, 72); fx.in(tl, gearW, cue('m4:attention') - 0.15, { y: 0 });
  const tGear = cue('m4:attention') - 0.15;
  ctx.onFrame((t) => { gear.setAttribute('transform', `rotate(${(Math.max(0, t - tGear) * 50).toFixed(2)} 1260 720)`); });
  const lBusy = label(S4, 'STILL BUSY', { x: 1260, y: 870, size: 52, color: C.paper, cls: 't-mono' }); fx.in(tl, lBusy, cue('m4:busy') - 0.15);
  ctx.sfx('pop', cue('m4:quitting') - 0.1, { gain: 0.4 }); ctx.sfx('pop', cue('m4:attention') - 0.1, { gain: 0.4, pitch: 3 });
  fx.out(tl, S4, cue('m5') - 0.3, { y: 0 });

  // ------------------------------------------------------------ m5: the mug card
  const t6 = tag(ui, 'Test 6 / 6'); fx.fadeIn(tl, t6, cue('m5') - 0.1, 0.3); fx.fadeOut(tl, t6, Z1 - 0.5, 0.25);
  const t6b = tag(ui, 'Test 6 / 6'); fx.fadeIn(tl, t6b, Z2E + 0.1, 0.3); fx.fadeOut(tl, t6b, M8 - 0.1, 0.25);
  const S5 = scene(world);
  const c5 = card(S5, { x: 960, y: 430, w: 420, h: 340, fill: C.ink3, rim: 'rgba(120,140,255,.35)', radius: 30 });
  const mcv = canvas2d(c5, { w: 420, h: 340 }); drawMug(mcv.g, 200, 260, 2);
  fx.in(tl, c5, cue('m5:mug') - 0.35); ctx.sfx('pop', cue('m5:mug') - 0.3, { gain: 0.5 });
  const lMug = label(S5, 'FIND THE MUG', { x: 960, y: 700, size: 60, color: C.cyan, cls: 't-mono' }); fx.in(tl, lMug, cue('m5:Find') - 0.1);
  fx.out(tl, S5, Z1 - 0.45, { y: 0 });
  tl.to(still, { autoAlpha: 1, duration: 0.3, ease: 'none' }, Z1 - 0.45);
  tl.to(still, { autoAlpha: 0, duration: 0.6, ease: 'none' }, M8 + 0.3);

  // ------------------------------------------------------------ z1/m6/z2/m7: rings and labels
  const R7 = scene(top); const r7 = svgLayer(R7);
  const rk1 = ringAt(tl, r7, MUG1.x + 8, MUG1.y - MUG.h / 2, 72, Z1E + 0.1); tl.to(rk1, { opacity: 0, duration: 0.2 }, A_K2 - 0.25);
  ctx.sfx('ding', Z1E + 0.1, { gain: 0.35 });
  const pMug = pill(R7, 'SAME MUG', { x: 800, y: 780, size: 52 }); fx.in(tl, pMug, cue('m7:mug') - 0.15);
  const pSize = pill(R7, 'SAME SIZE', { x: 1150, y: 780, size: 52 }); fx.in(tl, pSize, cue('m7:size') - 0.15);
  ringAt(tl, r7, MUG2.x + 8, MUG2.y - MUG.h / 2, 72, cue('m7:wall') - 0.1); ctx.sfx('ding', cue('m7:wall') - 0.1, { gain: 0.45 });
  tl.to([pMug, pSize], { autoAlpha: 0, duration: 0.25 }, M8 - 0.2);

  // ------------------------------------------------------------ m8: where mugs live
  const S8 = scene(top); const s8 = svgLayer(S8);
  const pCol = pill(S8, 'COLOR', { x: 760, y: 300, size: 52 }); fx.in(tl, pCol, cue('m8:color') - 0.15); fx.out(tl, pCol, cue('m8:But') - 0.2);
  const pLive = pill(S8, 'WHERE MUGS LIVE', { x: 1060, y: 780, size: 52, color: C.sun }); fx.in(tl, pLive, cue('m8:where') - 0.1);
  const glow = svg('rect', { x: 460, y: 488, width: 1200, height: 124, rx: 20, fill: C.sun, opacity: 0 }); s8.appendChild(glow);
  const tC = cue('m8:counters') - 0.15;
  tl.to(glow, { opacity: 0.3, duration: 0.4 }, tC);
  ctx.sfx('shimmer', tC, { gain: 0.35 });
  const GZ = [[700, 560], [1000, 556], [1380, 560]];
  const gz = GZ.map(([x, y], i) => {
    const d = group(s8, x, y, [svg('circle', { cx: x, cy: y, r: 22, fill: 'none', stroke: C.cyan, 'stroke-width': 7 }), svg('circle', { cx: x, cy: y, r: 9, fill: C.cyan })]);
    gsap.set(d, { autoAlpha: 0 }); tl.fromTo(d, { autoAlpha: 0, scale: 0.4 }, { autoAlpha: 1, scale: 1, duration: 0.22, ease: 'back.out(2)', immediateRender: false }, tC + 0.35 + i * 0.45);
    ctx.sfx('tick', tC + 0.35 + i * 0.45, { gain: 0.3, pitch: i * 2 }); return d;
  });
  for (let i = 0; i < 2; i++) {
    const ln = svg('line', { x1: GZ[i][0] + 26, y1: GZ[i][1], x2: GZ[i + 1][0] - 26, y2: GZ[i + 1][1], stroke: C.cyan, 'stroke-width': 4, 'stroke-dasharray': '10 10', opacity: 0 }); s8.insertBefore(ln, gz[0]);
    tl.to(ln, { opacity: 0.7, duration: 0.2 }, tC + 0.6 + i * 0.45);
  }
  const eye8 = eyeIcon(s8, 1745, 560, 0.95); fx.in(tl, eye8, cue('m8:eye-tracking') - 0.15, { y: 0 }); ctx.sfx('pop', cue('m8:eye-tracking') - 0.1, { gain: 0.4 });
  const ck8 = check(1380, 470, 1.0); s8.appendChild(ck8); gsap.set(ck8, { opacity: 0 }); tl.to(ck8, { opacity: 1, duration: 0.2 }, cue('m8:faster') - 0.1);
  ctx.sfx('ding', cue('m8:faster') - 0.1, { gain: 0.35 });
  fx.fadeOut(tl, R7, M9 - 0.3, 0.3); fx.fadeOut(tl, S8, M9 - 0.3, 0.3);

  // ------------------------------------------------------------ m9: five things that steer your eyes
  const S9 = scene(world); const s9 = svgLayer(S9);
  const k9 = keyPhrase(S9, '*Five* things', { x: 960, y: 190, size: 100 }); fx.in(tl, k9, cue('m9:five') - 0.15);
  const IX = [300, 630, 960, 1290, 1620], IY = 470;
  const NAMES = ['STANDS\nOUT', 'WHAT YOU\nWANT', 'THE\nSCENE', 'FOUND\nBEFORE', 'WORTH\nFINDING'];
  const WORDS = ['m9:stands', 'm9:looking', 'm9:scene', 'm9:found', 'm9:worth'];
  const glyph = (i, x, y) => {
    if (i === 0) return [[-44, -30], [0, -44], [44, -26], [-40, 30], [42, 32]].map(([dx, dy]) => svg('circle', { cx: x + dx, cy: y + dy, r: 13, fill: C.cyan })).concat([svg('circle', { cx: x, cy: y + 6, r: 17, fill: C.sun })]);
    if (i === 1) return [svg('circle', { cx: x, cy: y, r: 40, fill: 'none', stroke: C.paper, 'stroke-width': 9 }), svg('path', { d: `M${x - 62} ${y} H${x - 22} M${x + 22} ${y} H${x + 62} M${x} ${y - 62} V${y - 22} M${x} ${y + 22} V${y + 62}`, stroke: C.paper, 'stroke-width': 9, 'stroke-linecap': 'round' }), svg('circle', { cx: x, cy: y, r: 9, fill: C.sun })];
    if (i === 2) return [svg('path', { d: `M${x - 56} ${y + 46} V${y - 8} L${x} ${y - 52} L${x + 56} ${y - 8} V${y + 46} Z`, fill: C.paper }), svg('rect', { x: x - 16, y: y + 8, width: 32, height: 38, fill: C.ink3 })];
    if (i === 3) return [svg('path', { d: `M${x + 44} ${y - 20} A 50 50 0 1 0 ${x + 48} ${y + 18}`, fill: 'none', stroke: C.paper, 'stroke-width': 9, 'stroke-linecap': 'round' }), svg('path', { d: `M${x + 22} ${y - 30} L${x + 46} ${y - 22} L${x + 52} ${y - 46}`, fill: 'none', stroke: C.paper, 'stroke-width': 9, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }), check(x - 2, y, 0.7)];
    return [svg('path', { d: `M${x - 52} ${y - 14} L${x - 26} ${y - 44} H${x + 26} L${x + 52} ${y - 14} L${x} ${y + 50} Z`, fill: C.sun }), svg('path', { d: `M${x - 52} ${y - 14} H${x + 52} M${x - 18} ${y - 14} L${x} ${y + 50} L${x + 18} ${y - 14}`, fill: 'none', stroke: '#D9A514', 'stroke-width': 5 })];
  };
  const icons = IX.map((x, i) => {
    const disc = svg('circle', { cx: x, cy: IY, r: 105, fill: C.ink3, stroke: C.line, 'stroke-width': 8 });
    const gl = svg('g', {}, glyph(i, x, IY));
    const g = group(s9, x, IY, [disc, gl]);
    gsap.set(g, { opacity: 0 }); tl.fromTo(g, { opacity: 0, scale: 0.6 }, { opacity: 0.35, scale: 1, duration: 0.3, ease: 'back.out(1.6)', immediateRender: false }, cue('m9:things') - 0.1 + i * 0.08);
    const at = cue(WORDS[i]) - 0.12;
    tl.to(g, { opacity: 1, duration: 0.2 }, at); tl.to(disc, { attr: { stroke: C.sun }, duration: 0.2 }, at); fx.pulse(tl, g, at, { scale: 1.12 });
    const lb = label(S9, NAMES[i], { x, y: 690, size: 48, color: C.paper, width: 300, cls: 't-body' }); fx.in(tl, lb, at + 0.02);
    ctx.sfx('pop', at, { gain: 0.4, pitch: i * 2 });
    return { g, lb };
  });

  // ------------------------------------------------------------ m10: everything funnels into the eye; what you'll miss
  const M10 = cue('m10');
  fx.out(tl, k9, M10 - 0.3);
  icons.forEach(({ g, lb }, i) => {
    fx.out(tl, lb, M10 - 0.3);
    tl.to(g, { x: 960 - IX[i], y: 300 - IY, scale: 0.32, opacity: 0, duration: 0.65, ease: 'power3.in' }, M10 - 0.1 + i * 0.06);
  });
  const funnel = svg('path', { d: 'M700 250 H1220 L1010 470 V530 H910 V470 Z', fill: C.cyan, opacity: 0 }); s9.insertBefore(funnel, s9.firstChild);
  tl.to(funnel, { opacity: 0.35, duration: 0.35 }, M10 - 0.1);
  ctx.sfx('whoosh', M10 - 0.1, { gain: 0.45 });
  const eye10 = eyeIcon(s9, 960, 650, 1.3); fx.in(tl, eye10, M10 + 0.55, { y: 0 });
  const k10 = keyPhrase(S9, 'Makes search *fast*', { x: 960, y: 870, size: 88 }); fx.in(tl, k10, cue('m10:fast') - 0.15); fx.out(tl, k10, cue('m10:decides') - 0.2);
  const zone = svg('rect', { x: 1340, y: 380, width: 440, height: 380, rx: 30, fill: 'rgba(10,15,36,.55)', stroke: C.coral, 'stroke-width': 7, 'stroke-dasharray': '16 12', opacity: 0 }); s9.appendChild(zone);
  const zoneDots = [[1420, 470], [1530, 440], [1680, 480], [1460, 600], [1610, 580], [1700, 680], [1400, 700]].map(([x, y]) => { const d = svg('circle', { cx: x, cy: y, r: 16, fill: C.mute, opacity: 0 }); s9.appendChild(d); return d; });
  const tZ = cue('m10:decides') - 0.1;
  tl.to(zone, { opacity: 1, duration: 0.35 }, tZ); tl.to(zoneDots, { opacity: 0.35, duration: 0.35, stagger: 0.05 }, tZ + 0.1);
  const lMissed = label(S9, 'MISSED', { x: 1560, y: 830, size: 60, color: C.coral, cls: 't-mono' }); fx.in(tl, lMissed, cue('m10:miss') - 0.15);
  const dash = svg('path', { d: 'M1060 650 Q1200 620 1330 580', fill: 'none', stroke: C.coral, 'stroke-width': 6, 'stroke-dasharray': '10 12', opacity: 0 }); s9.appendChild(dash);
  tl.to(dash, { opacity: 0.8, duration: 0.3 }, tZ + 0.2);
  ctx.sfx('drop', cue('m10:miss') - 0.1, { gain: 0.4 });
}
