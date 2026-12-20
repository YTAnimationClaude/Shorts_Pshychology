// Chapter 2 (Test 2 / 6): count the T's (missing-letter effect), how the eyes move. Hidden mistakes E3, E4, E6, E5.
import { C, el, svg, clamp } from '/engine/js/core.js';
import { background, label, keyPhrase, tag, Lobe, fx, svgLayer, canvas2d, bigNumber, thinkRing, card } from '/engine/js/kit.js';
import { stillPanel, errHead, textCard, PASSAGE, chip, drawRing, sstep } from './lib/parts.js';

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx, { fixed: 0 });
  const world = ctx.layer('world', 10), lobeL = ctx.layer('lobe', 15), calm = ctx.layer('calm', 25), stim = ctx.layer('stim', 30), ui = ctx.layer('ui', 40);
  for (const l of [world, lobeL, calm, stim, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);
  const Q0 = cue('q1'), Q1 = ctx.beat('q1').e;

  // ------------------------------------------------------------ t1: setup (E3)
  const tg = tag(ui, 'Test 2 / 6'); fx.fadeIn(tl, tg, 0.1, 0.3); fx.fadeOut(tl, tg, Q0 - 0.5);
  tl.to(tg, { autoAlpha: 1, duration: 0.3 }, cue('t4') - 0.2); fx.fadeOut(tl, tg, cue('t5') - 0.4);
  const e3 = errHead(world, 'E3');
  fx.in(tl, e3, 0.15); fx.out(tl, e3, Q0 - 0.45);
  const cT = chip(world, 'T', { x: 820, y: 620, w: 170, h: 170, size: 120, color: C.sun });
  const ct = chip(world, 't', { x: 1100, y: 620, w: 170, h: 170, size: 120, color: C.sun });
  ct.lastChild.style.textTransform = 'none'; ct.lastChild.style.fontFamily = 'InterV'; ct.lastChild.style.fontWeight = 700;
  fx.in(tl, cT, cue('t1:capital') - 0.15); fx.in(tl, ct, cue('t1:small') - 0.15);
  ctx.sfx('pop', cue('t1:capital') - 0.15, { gain: 0.4 }); ctx.sfx('pop', cue('t1:small') - 0.15, { gain: 0.4, pitch: 4 });
  const l20 = label(world, '20 SECONDS', { x: 960, y: 820, size: 60, color: C.cyan, cls: 't-mono' });
  fx.in(tl, l20, cue('t1:twenty') - 0.1);
  [cT, ct, l20].forEach((n) => fx.out(tl, n, Q0 - 0.45));

  // ------------------------------------------------------------ q1: the passage (still panel), countdown
  const panel = stillPanel(calm);
  tl.to(panel, { autoAlpha: 1, duration: 0.4, ease: 'none' }, Q0 - 0.45);
  const S = el('div', 'layer'); stim.appendChild(S);
  const pc = textCard(S, PASSAGE, { x: 960, y: 560, w: 1640, h: 520, size: 60, markT: true });
  gsap.set(pc, { autoAlpha: 0 }); tl.to(pc, { autoAlpha: 1, duration: 0.2, ease: 'none' }, Q0 - 0.1);
  const ring = thinkRing(S, { x: 1740, y: 150, r: 46, color: C.cyan, width: 12 });
  gsap.set(ring, { autoAlpha: 0 }); tl.to(ring, { autoAlpha: 1, duration: 0.2 }, Q0 - 0.1); ring.run(tl, Q0, Q1 - Q0);
  tl.to(ring, { autoAlpha: 0, duration: 0.3 }, cue('t3') - 0.2);
  ctx.sfx('tick', Q0, { gain: 0.35 }); ctx.sfx('ding', Q1, { gain: 0.4 });
  const stop = label(S, 'STOP', { x: 1740, y: 150, size: 56, color: C.coral, cls: 't-display' }); fx.in(tl, stop, cue('t2') - 0.05); fx.out(tl, stop, cue('t3') - 0.2);
  // t3: every T turns sun; the 12 in "the" coral
  const n33 = bigNumber(S, { x: 960, y: 140, size: 150, from: 33, to: 33 });
  fx.in(tl, n33, cue('t3:thirtythree') - 0.15, { from: 0.5 }); ctx.sfx('pop', cue('t3:thirtythree') - 0.15, { gain: 0.5 });
  tl.to(pc.tees, { backgroundColor: C.sun, duration: 0.3, ease: 'none', stagger: 0.012 }, cue('t3:thirtythree') - 0.2);
  tl.to(pc.theTees, { backgroundColor: C.coral, duration: 0.3, ease: 'none' }, cue('t3:the#2') - 0.15);
  const theWords = pc.wordSpans.filter((w) => w.isThe);
  tl.to(theWords, { y: -6, duration: 0.18, yoyo: true, repeat: 1, ease: 'power2.out', stagger: 0.03 }, cue('t3:the#2') - 0.1);
  gsap.set(theWords, { display: 'inline-block' });
  ctx.sfx('shimmer', cue('t3:the#2') - 0.15, { gain: 0.4 });
  const T4 = cue('t4') - 0.35;
  tl.to(panel, { autoAlpha: 0, duration: 0.4, ease: 'none' }, T4); fx.out(tl, pc, T4); fx.out(tl, n33, T4);

  // ------------------------------------------------------------ t4: Healy (E4)
  const kMis = keyPhrase(world, 'Missing-letter *effect*', { x: 960, y: 230, size: 116 });
  fx.in(tl, kMis, cue('t4:missingletter') - 0.15); fx.out(tl, kMis, cue('t4:later') - 0.4);
  const lHealy = label(world, 'ALICE HEALY', { x: 560, y: 380, size: 52, color: C.cyan, cls: 't-mono' });
  fx.in(tl, lHealy, cue('t4:alice') - 0.1);
  // a page of prose with circled T's
  const page = card(world, { x: 560, y: 650, w: 380, h: 440, fill: C.paper, radius: 22 });
  const ps = svgLayer(page, { w: 380, h: 440 });
  const R = ctx.rng('page'); const circles = [];
  for (let i = 0; i < 9; i++) {
    const y = 50 + i * 42, w = 300 - (i === 8 ? 140 : 0);
    ps.appendChild(svg('rect', { x: 40, y, width: w, height: 14, rx: 7, fill: '#CFC9BC' }));
    if (i % 2 === 0) { const c = svg('circle', { cx: 60 + R() * 240, cy: y + 7, r: 17, fill: 'none', stroke: C.coral, 'stroke-width': 5 }); ps.appendChild(c); circles.push(c); }
  }
  gsap.set(circles, { opacity: 0 });
  fx.in(tl, page, cue('t4:page') - 0.2); tl.to(circles, { opacity: 1, duration: 0.15, stagger: 0.12 }, cue('t4:circle') - 0.1);
  ctx.sfx('pop', cue('t4:page') - 0.2, { gain: 0.35 });
  // bars: THE vs OTHER WORDS (missed)
  const bars = el('div', 'layer'); world.appendChild(bars);
  const BASE = 860, mk = (x, h, col, name, at) => {
    const b = el('div', 'abs', { left: x - 90 + 'px', top: BASE - h + 'px', width: '180px', height: h + 'px', background: col, borderRadius: '16px 16px 0 0', transformOrigin: '50% 100%' });
    bars.appendChild(b); gsap.set(b, { scaleY: 0 }); tl.to(b, { scaleY: 1, duration: 0.6, ease: 'power3.out' }, at);
    const l = label(bars, name, { x, y: BASE + 50, size: 52, color: C.paper, cls: 't-display' }); fx.in(tl, l, at); return b;
  };
  const ax = el('div', 'abs', { left: '1040px', top: BASE + 'px', width: '640px', height: '6px', background: C.line, borderRadius: '3px' }); bars.appendChild(ax);
  fx.fadeIn(tl, ax, cue('t4:missed') - 0.2);
  mk(1220, 330, C.coral, 'THE', cue('t4:word') - 0.1); mk(1520, 130, C.cyan, 'OTHER WORDS', cue('t4:other') - 0.1);
  const lM = label(bars, 'MISSED', { x: 1360, y: 440, size: 52, color: C.coral, cls: 't-mono' }); fx.in(tl, lM, cue('t4:missed') - 0.1);
  ctx.sfx('rise', cue('t4:word') - 0.1, { gain: 0.3 });
  const T4b = cue('t4:later') - 0.35;
  [lHealy, page, bars].forEach((n) => fx.out(tl, n, T4b));
  // E4 + "more common -> more missed" chart
  const e4 = errHead(world, 'E4');
  fx.in(tl, e4, cue('t4:later') - 0.1); fx.out(tl, e4, cue('t5') - 0.3);
  const ch = svgLayer(world);
  const axes = svg('path', { d: 'M560 880 L560 520 M560 880 L1360 880', stroke: C.line, 'stroke-width': 8, fill: 'none', 'stroke-linecap': 'round' });
  const line = svg('path', { d: 'M600 840 C800 820 1000 700 1320 560', stroke: C.coral, 'stroke-width': 12, fill: 'none', 'stroke-linecap': 'round' });
  ch.append(axes, line); gsap.set([axes], { opacity: 0 }); gsap.set(line, { opacity: 1 });
  tl.to(axes, { opacity: 1, duration: 0.25 }, cue('t4:later') - 0.1); fx.draw(tl, line, cue('t4:common') - 0.2, 1.0);
  const lx = label(world, 'MORE COMMON →', { x: 1150, y: 908, size: 48, color: C.cyan, cls: 't-mono' });
  const ly = label(world, 'MISSED MORE', { x: 1530, y: 560, size: 48, color: C.coral, cls: 't-mono' });
  fx.in(tl, lx, cue('t4:common') - 0.1); fx.in(tl, ly, cue('t4:slipped') - 0.1);
  [ch, lx, ly].forEach((n) => fx.out(tl, n, cue('t5') - 0.3));
  ctx.sfx('wipe', cue('t4:common') - 0.2, { gain: 0.3 });

  // ------------------------------------------------------------ t5: eye jumps (E6, E5)
  const e6 = errHead(world, 'E6');
  fx.in(tl, e6, cue('t5:jump') - 0.25); fx.out(tl, e6, cue('t5:short') - 0.3);
  // the line: word blocks drawn on a canvas; small blocks are "the", "of", "a" (labelled)
  const W = [170, 110, 140, 200, 80, 150, 180, 110, 130, 150], LAB = { 1: 'THE', 4: 'OF', 7: 'THE' };
  const GAP = 28, tot = W.reduce((a, b) => a + b, 0) + GAP * (W.length - 1), X0 = 960 - tot / 2, LY = 540;
  const BX = []; { let x = X0; for (const w of W) { BX.push(x + w / 2); x += w + GAP; } }
  const FIX = [0, 2, 3, 5, 6, 8, 9];   // fixations skip the small blocks
  const lc = canvas2d(world);
  const L0 = cue('t5:glide') - 0.2, J0 = cue('t5:jump') - 0.05, SK = cue('t5:skipped') - 0.15, LEND = cue('t6') - 0.35;
  const grab = cue('t5:grabs') - 0.1;
  ctx.onFrame((t) => {
    const g = lc.g; g.clearRect(0, 0, 1920, 1080);
    if (t < L0 || t > LEND + 0.3) return;
    const a = clamp((t - L0) / 0.3) * (1 - clamp((t - LEND) / 0.3));
    g.save(); g.globalAlpha = a;
    W.forEach((w, i) => {
      const small = LAB[i] != null, hot = small && t > grab;
      g.fillStyle = hot ? C.sun : small ? 'rgba(244,241,234,.55)' : 'rgba(244,241,234,.85)';
      g.beginPath(); g.roundRect(BX[i] - w / 2, LY - 30, w, 60, 30); g.fill();
      if (small) { g.fillStyle = C.ink; g.font = '800 48px Bricolage'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(LAB[i], BX[i], LY + 2); }
    });
    // "glide" (wrong): a smooth cyan bar sweeping, crossed out at "jump"
    if (t < J0 + 0.3) {
      const u = clamp((t - L0) / Math.max(0.5, J0 - L0)); g.strokeStyle = 'rgba(61,220,255,.6)'; g.lineWidth = 6; g.lineCap = 'round';
      g.beginPath(); g.moveTo(X0, LY + 60); g.lineTo(X0 + tot * u, LY + 60); g.stroke();
    }
    // jumps: one fixation every 0.4 s from "jump", arcs between them
    if (t >= J0) {
      const k = Math.min(FIX.length - 1, Math.floor((t - J0) / 0.4));
      for (let i = 0; i <= k; i++) {
        const x = BX[FIX[i]];
        if (i > 0) { const xp = BX[FIX[i - 1]]; g.strokeStyle = 'rgba(61,220,255,.7)'; g.lineWidth = 5; g.beginPath(); g.moveTo(xp, LY - 40); g.quadraticCurveTo((xp + x) / 2, LY - 120, x, LY - 40); g.stroke(); }
        g.fillStyle = i === k ? C.cyan : 'rgba(61,220,255,.5)'; g.beginPath(); g.arc(x, LY - 40, i === k ? 15 : 10, 0, Math.PI * 2); g.fill();
      }
    }
    for (const j of [1, 4, 7]) drawRing(g, BX[j], LY, t, SK + (j === 1 ? 0 : j === 4 ? 0.15 : 0.3), { rx: 70, ry: 46, color: C.coral, w: 6, t1: grab - 0.1 });
    g.restore();
  });
  const l79 = label(world, '7 TO 9 LETTERS', { x: 960, y: 700, size: 56, color: C.cyan, cls: 't-mono' });
  const lq = label(world, 'A QUARTER OF A SECOND', { x: 960, y: 790, size: 56, color: C.cyan, cls: 't-mono' });
  fx.in(tl, l79, cue('t5:seven') - 0.1); fx.in(tl, lq, cue('t5:quarter') - 0.1);
  fx.out(tl, l79, cue('t5:short') - 0.3); fx.out(tl, lq, cue('t5:short') - 0.3);
  const kSk = keyPhrase(world, '*Skipped*', { x: 960, y: 760, size: 130 });
  fx.in(tl, kSk, cue('t5:skipped') - 0.15); fx.out(tl, kSk, cue('t5:picks') - 0.3);
  ctx.sfx('swish', cue('t5:skipped') - 0.15, { gain: 0.35 });
  const e5 = errHead(world, 'E5');
  fx.in(tl, e5, cue('t5:picks') - 0.2); fx.out(tl, e5, cue('t6') - 0.35);
  const kShape = keyPhrase(world, 'One *shape*', { x: 960, y: 780, size: 120 });
  fx.in(tl, kShape, cue('t5:shape') - 0.15); fx.out(tl, kShape, cue('t6') - 0.35);
  ctx.sfx('pop', grab, { gain: 0.4, pitch: 5 });

  // ------------------------------------------------------------ t6: THE skipped whether it fits or not
  const strip = (y, order, wrong) => {
    const n = el('div', 'abs', {}); world.appendChild(n);
    const Ws = [200, 80, 230, 190, 170], lab = order;
    const tot2 = Ws.reduce((a, b) => a + b, 0) + 28 * 4; let x = 960 - tot2 / 2 - 200;
    const theX = [];
    Ws.forEach((w, i) => {
      const isThe = lab[i] === 'THE';
      const b = el('div', 'abs', { left: x + 'px', top: y - 30 + 'px', width: (isThe ? 110 : w) + 'px', height: '60px', borderRadius: '30px', background: isThe ? (wrong ? C.coral : C.sun) : 'rgba(244,241,234,.85)' });
      if (isThe) { b.appendChild(el('div', 't-display abs', { left: 0, top: '7px', width: '110px', textAlign: 'center', fontSize: '48px', color: C.ink }, 'THE')); theX.push(x + 55); }
      n.appendChild(b); x += (isThe ? 110 : w) + 28;
    });
    n.theX = theX[0]; return n;
  };
  const sA = strip(420, ['', 'THE', '', '', ''], false), sB = strip(640, ['', '', 'THE', '', ''], true);
  const lFit = label(world, 'FITS', { x: 1500, y: 420, size: 56, color: C.mint, cls: 't-display' });
  const lNo = label(world, 'MAKES NO SENSE', { x: 1500, y: 640, size: 52, color: C.coral, cls: 't-display' });
  fx.in(tl, sA, cue('t6') - 0.15); fx.in(tl, lFit, cue('t6:did') - 0.15);
  fx.in(tl, sB, cue('t6:no') - 0.2); fx.in(tl, lNo, cue('t6:no') - 0.1);
  const arcs = svgLayer(world);
  const arc = (x, y, at) => { const p = svg('path', { d: `M${x - 120} ${y - 34} Q${x} ${y - 150} ${x + 120} ${y - 34}`, fill: 'none', stroke: C.cyan, 'stroke-width': 7, 'stroke-linecap': 'round' }); arcs.appendChild(p); fx.draw(tl, p, at, 0.4); return p; };
  arc(sA.theX, 420, cue('t6:skipped') - 0.1); arc(sB.theX, 640, cue('t6:sense') - 0.1);
  const lEither = keyPhrase(world, 'Skipped *either* way', { x: 960, y: 850, size: 100 });
  fx.in(tl, lEither, cue('t6:your') - 0.15);
  ctx.sfx('swish', cue('t6:skipped') - 0.1, { gain: 0.3 }); ctx.sfx('swish', cue('t6:sense') - 0.1, { gain: 0.3, pitch: 3 });
  const T7 = cue('t7') - 0.35;
  [sA, sB, lFit, lNo, arcs, lEither].forEach((n) => fx.out(tl, n, T7));

  // ------------------------------------------------------------ t7: the big words? -> the famous paragraph
  const lobe = Lobe(lobeL, { x: 1580, y: 620, size: 300 }); lobe.idle(ctx); lobe.look(-0.8, -0.2);
  fx.in(tl, lobe, cue('t7') - 0.2, { dur: 0.45 });
  const kSkim = keyPhrase(world, 'Skims the *little* words', { x: 760, y: 460, size: 110 });
  fx.in(tl, kSkim, cue('t7') - 0.1); fx.out(tl, kSkim, cue('t7:big') - 0.4);
  const word = 'IMPORTANT'.split(''); const tiles = [];
  word.forEach((ch, i) => {
    const c = chip(world, ch, { x: 300 + i * 110, y: 460, w: 96, h: 120, size: 84, color: C.paper });
    c.style.borderRadius = '18px'; tiles.push(c);
    fx.in(tl, c, cue('t7:big') - 0.2 + i * 0.07);
  });
  const qm = label(world, '?', { x: 1290, y: 450, size: 170, color: C.sun, cls: 't-display' }); fx.in(tl, qm, cue('t7:letter#2') - 0.05);
  ctx.sfx('tick', cue('t7:letter') - 0.2, { gain: 0.3 });
  lobe.lookTo(tl, cue('t7:big') - 0.1, -1, -0.3); lobe.squint(tl, cue('t7:surely'), 0.5, 0.35);
  const T7b = cue('t7:famous') - 0.45;
  [...tiles, qm].forEach((n, i) => fx.out(tl, n, T7b + (i % 3) * 0.03));
  const pg = card(world, { x: 760, y: 520, w: 900, h: 420, fill: C.paper, radius: 26 });
  const pgs = svgLayer(pg, { w: 900, h: 420 });
  for (let i = 0; i < 6; i++) pgs.appendChild(svg('rect', { x: 60, y: 60 + i * 52, width: i === 5 ? 420 : 780, height: 22, rx: 11, fill: '#CFC9BC' }));
  fx.in(tl, pg, cue('t7:famous') - 0.2, { from: 0.8 }); ctx.sfx('whoosh', cue('t7:famous') - 0.2, { gain: 0.35 });
  const kFam = label(world, 'THE MOST FAMOUS PARAGRAPH', { x: 760, y: 820, size: 52, color: C.cyan, cls: 't-mono' });
  fx.in(tl, kFam, cue('t7:paragraph') - 0.1);
  lobe.lookTo(tl, cue('t7:famous'), -1, 0); lobe.surprise(tl, cue('t7:internet'), 0.4);
}
