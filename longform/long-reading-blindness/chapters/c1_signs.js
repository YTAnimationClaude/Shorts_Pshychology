// Chapter 1 (Test 1 / 6): the hook. Frame 0 = still panel + "CAN YOU READ THIS?" + three triangle signs (doubled words).
// h2 signs pulse as read; h3 doubled pairs turn coral; h4 the open loop (six hidden mistakes, Lobe); h5 the study
// (51 pawns, blank word blocks, pies, E1); h6 E2 + "5 MORE TESTS".
import { C, el, svg, clamp } from '/engine/js/core.js';
import { background, label, keyPhrase, tag, headline, Lobe, fx, svgLayer, canvas2d, bigNumber } from '/engine/js/kit.js';
import { stillPanel, signs, HEAD0, errHead, blockStrip, chip, drawRing } from './lib/parts.js';

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx, { fixed: 0 });
  const world = ctx.layer('world', 10), lobeL = ctx.layer('lobe', 15), calm = ctx.layer('calm', 25), stim = ctx.layer('stim', 30), ui = ctx.layer('ui', 40);
  for (const l of [world, lobeL, calm, stim, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);

  // ------------------------------------------------------------ frame 0: the signs (complete at t = 0)
  const panel = stillPanel(calm, { visible: true });
  const S = el('div', 'layer'); stim.appendChild(S);
  const head = headline(S, HEAD0.text, { x: HEAD0.x, y: HEAD0.y, size: HEAD0.size, width: HEAD0.width });
  const sg = signs(S);
  // h2: each sign pulses as it is read
  [['h2:paris', 0], ['h2:once', 1], ['h2:bird', 2]].forEach(([at, i]) => { fx.pulse(tl, sg[i], cue(at) - 0.08, { scale: 1.06, dur: 0.4 }); });
  // h3: doubled pairs turn coral, one sign at a time; the second copies pulse on "start"
  [['h3:the', 0], ['h3:a', 1], ['h3:the#3', 2]].forEach(([at, i]) => {
    const w = sg[i].words, pair = [w[1][w[1].length - 1], w[2][0]];
    tl.to(pair, { color: C.coral, duration: 0.25, ease: 'none' }, cue(at) - 0.1);
    tl.to(pair, { scale: 1.18, duration: 0.18, yoyo: true, repeat: 1, ease: 'power2.out' }, cue(at) - 0.1);
    ctx.sfx('pop', cue(at) - 0.1, { gain: 0.4, pitch: i * 2 });
  });
  tl.to(sg.map((s) => s.words[2][0]), { y: -10, duration: 0.2, yoyo: true, repeat: 1, ease: 'power2.out', stagger: 0.08 }, cue('h3:start') - 0.1);
  tl.to(panel, { autoAlpha: 0, duration: 0.5, ease: 'none' }, cue('h3:nothing') - 0.2);
  const tag1 = tag(ui, 'Test 1 / 6'); fx.fadeIn(tl, tag1, cue('h3:nothing'), 0.3); fx.fadeOut(tl, tag1, cue('h4') - 0.4);
  const OUT = cue('h4') - 0.45;
  fx.out(tl, head, OUT); sg.forEach((s, i) => fx.out(tl, s, OUT + i * 0.05));
  ctx.sfx('whoosh', OUT, { gain: 0.35 });

  // ------------------------------------------------------------ h4: the open loop
  const lobe = Lobe(lobeL, { x: 1560, y: 610, size: 320 }); lobe.idle(ctx); lobe.look(-0.7, -0.2);
  fx.in(tl, lobe, cue('h4') - 0.2, { dur: 0.45 });
  const kBg = keyPhrase(world, 'A *background* test', { x: 760, y: 470, size: 110 });
  fx.in(tl, kBg, cue('h4:test') - 0.15); fx.out(tl, kBg, cue('h4:six') - 0.45);
  lobe.blink(tl, cue('h4:background'));
  const six = bigNumber(world, { x: 560, y: 360, size: 300, from: 6, to: 6 });
  const mis = label(world, 'MISTAKES', { x: 560, y: 560, size: 80, color: C.paper, cls: 't-display' });
  const scr = label(world, 'IN THE TEXT ON SCREEN', { x: 560, y: 640, size: 48, color: C.cyan, cls: 't-mono' });
  fx.in(tl, six, cue('h4:six') - 0.15, { from: 0.4 }); fx.in(tl, mis, cue('h4:mistakes') - 0.1); fx.in(tl, scr, cue('h4:mistakes') + 0.3);
  ctx.sfx('thud', cue('h4:six') - 0.15, { gain: 0.5 });
  lobe.lookTo(tl, cue('h4:six') - 0.1, -1, -0.4); lobe.surprise(tl, cue('h4:six'), 0.5);
  // five "doubled" chips + one "missing" chip in a column at the right of the 6
  const dbl = []; for (let i = 0; i < 5; i++) {
    const c = chip(world, '×2', { x: 980 + (i % 3) * 150, y: 300 + Math.floor(i / 3) * 140, w: 130, h: 110, size: 64, color: C.sun });
    fx.in(tl, c, cue('h4:five') - 0.15 + i * 0.09); dbl.push(c);
  }
  const miss = card(world, 1130, 580, 130, 110);
  function card(parent, x, y, w, h) { const n = el('div', 'abs', { width: w + 'px', height: h + 'px', border: `6px dashed ${C.coral}`, borderRadius: h / 2 + 'px' }); parent.appendChild(n); gsap.set(n, { x, y, xPercent: -50, yPercent: -50 }); return n; }
  const lDbl = label(world, 'DOUBLED', { x: 1130, y: 180, size: 48, color: C.cyan, cls: 't-mono' });
  const lMis = label(world, 'MISSING', { x: 1130, y: 680, size: 48, color: C.cyan, cls: 't-mono' });
  fx.in(tl, lDbl, cue('h4:doubled') - 0.1); fx.in(tl, miss, cue('h4:missing') - 0.15); fx.in(tl, lMis, cue('h4:missing') - 0.05);
  for (let i = 0; i < 5; i++) ctx.sfx('pop', cue('h4:five') - 0.15 + i * 0.09, { gain: 0.25, pitch: i });
  ctx.sfx('pop', cue('h4:missing') - 0.15, { gain: 0.35, pitch: 7 });
  // "I won't point at them. Keep count." -> a tally; "At the end" -> cyan label
  const tally = chip(world, 'KEEP COUNT', { x: 760, y: 820, w: 560, h: 120, size: 68, color: C.sun });
  fx.in(tl, tally, cue('h4:keep') - 0.15); ctx.sfx('tick', cue('h4:keep') - 0.1, { gain: 0.4 });
  const atEnd = label(world, 'AT THE END', { x: 1560, y: 860, size: 52, color: C.cyan, cls: 't-mono' });
  fx.in(tl, atEnd, cue('h4:end') - 0.1);
  lobe.lookTo(tl, cue('h4:point') - 0.1, 0, 0); lobe.squint(tl, cue('h4:point'), 0.5, 0.35); lobe.lookTo(tl, cue('h4:keep'), -0.8, 0.6);
  const H4OUT = cue('h5') - 0.35;
  [six, mis, scr, ...dbl, miss, lDbl, lMis, tally, atEnd].forEach((n, i) => fx.out(tl, n, H4OUT + (i % 4) * 0.03));
  tl.to(lobe, { x: 1700, y: 820, scale: 0.55, duration: 0.6, ease: 'power3.inOut' }, H4OUT);

  // ------------------------------------------------------------ h5: the study
  // 51 pawns (17 x 3)
  const pw = svgLayer(world); const pawns = svg('g', {}); pw.appendChild(pawns);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 17; c++) {
    const x = 400 + c * 66 + (r % 2) * 20, y = 250 + r * 100;
    pawns.appendChild(svg('g', { transform: `translate(${x} ${y})` }, [svg('circle', { cx: 0, cy: -30, r: 15, fill: C.paper }), svg('path', { d: 'M-27 22 C-27 -4 -14 -12 0 -12 C14 -12 27 -4 27 22 Z', fill: C.paper })]));
  }
  gsap.set(pawns, { opacity: 0 });
  tl.to(pawns, { opacity: 1, duration: 0.35, ease: 'none' }, cue('h5:eyetracking') - 0.2);
  const l51 = label(world, '51 STUDENTS', { x: 960, y: 560, size: 64, color: C.cyan, cls: 't-display' });
  fx.in(tl, l51, cue('h5:fiftyone') - 0.1); ctx.sfx('swish', cue('h5:fiftyone') - 0.2, { gain: 0.3 });
  const ey = label(world, 'EYE TRACKING', { x: 960, y: 120, size: 52, color: C.cyan, cls: 't-mono' });
  fx.in(tl, ey, cue('h5:eyetracking') - 0.1);
  const kNot = keyPhrase(world, 'Not just *signs*', { x: 860, y: 470, size: 120 });
  fx.in(tl, kNot, cue('h5') - 0.1); fx.out(tl, kNot, cue('h5:eyetracking') - 0.4);
  const P1 = cue('h5:when') - 0.3;
  tl.to(pawns, { opacity: 0, duration: 0.25, ease: 'none' }, P1); fx.out(tl, l51, P1); fx.out(tl, ey, P1);
  // a sentence as blank blocks, with two small sun blocks side by side
  const st = blockStrip(world, [170, 120, 220, 70, 70, 190, 150, 110], { x: 960, y: 720, sun: [3, 4] });
  fx.in(tl, st.node, cue('h5:read') - 0.15, { from: 0.9 }); tl.to(st.node, { y: 520, duration: 0.5, ease: 'power3.inOut' }, P1); ctx.sfx('pop', cue('h5:read') - 0.15, { gain: 0.3 });
  const lSmall = label(world, 'SMALL WORD ×2', { x: 960, y: 610, size: 48, color: C.sun, cls: 't-mono' });
  fx.in(tl, lSmall, cue('h5:small') - 0.1); fx.out(tl, lSmall, cue('h5:missed') - 0.3);
  // E1 (hidden mistake 1)
  const e1 = errHead(world, 'E1');
  fx.in(tl, e1, cue('h5:missed') - 0.2); fx.out(tl, e1, cue('h5:even') - 0.3);
  // pies: small word ~ half missed, big word mostly caught
  const pies = svgLayer(world);
  const pie = (cx, cy, frac, col) => {
    const g = svg('g', {}); const r = 95;
    g.appendChild(svg('circle', { cx, cy, r, fill: C.ink3 }));
    const a = frac * Math.PI * 2, x2 = cx + r * Math.sin(a), y2 = cy - r * Math.cos(a);
    g.appendChild(svg('path', { d: `M${cx} ${cy} L${cx} ${cy - r} A${r} ${r} 0 ${frac > 0.5 ? 1 : 0} 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z`, fill: col }));
    pies.appendChild(g); gsap.set(g, { opacity: 0, svgOrigin: `${cx} ${cy}` }); return g;
  };
  const pA = pie(640, 760, 0.5, C.coral), pB = pie(1280, 760, 0.1, C.coral);
  const lA = label(world, 'SMALL WORD', { x: 640, y: 900, size: 52, color: C.paper, cls: 't-display' });
  const lB = label(world, 'BIG WORD', { x: 1280, y: 900, size: 52, color: C.paper, cls: 't-display' });
  const lMissed = label(world, 'MISSED', { x: 960, y: 760, size: 52, color: C.coral, cls: 't-mono' });
  tl.fromTo(pA, { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.35, ease: 'back.out(1.6)', immediateRender: false }, cue('h5:half') - 0.15);
  fx.in(tl, lA, cue('h5:half') - 0.1); fx.in(tl, lMissed, cue('h5:half') + 0.1);
  tl.fromTo(pB, { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.35, ease: 'back.out(1.6)', immediateRender: false }, cue('h5:bigger') - 0.15);
  fx.in(tl, lB, cue('h5:bigger') - 0.1);
  ctx.sfx('pop', cue('h5:half') - 0.15, { gain: 0.4 }); ctx.sfx('pop', cue('h5:bigger') - 0.15, { gain: 0.4, pitch: 4 });
  const P2 = cue('h5:even') - 0.3;
  [pA, pB].forEach((p) => tl.to(p, { opacity: 0, duration: 0.25 }, P2)); [lA, lB, lMissed].forEach((n) => fx.out(tl, n, P2));
  // eyes landed on both copies: gaze dots (cyan) hop along the strip and land on both sun blocks
  tl.to(st.node, { y: 420, duration: 0.5, ease: 'power3.inOut' }, P2);
  const gz = canvas2d(world); const B = st.blocks;
  const G0 = cue('h5:landed') - 0.3, seq = [0, 2, 3, 4, 5, 7];
  ctx.onFrame((t) => {
    const g = gz.g; g.clearRect(0, 0, 1920, 1080);
    if (t < G0 || t > cue('h6') - 0.3) return;
    const k = Math.min(seq.length - 1, Math.floor((t - G0) / 0.34));
    for (let i = 0; i <= k; i++) {
      const b = B[seq[i]]; const hot = seq[i] === 3 || seq[i] === 4;
      g.fillStyle = hot ? C.cyan : 'rgba(61,220,255,.45)'; g.beginPath(); g.arc(b.x, 420 + 70, hot ? 16 : 11, 0, Math.PI * 2); g.fill();
      if (i > 0) { const a = B[seq[i - 1]]; g.strokeStyle = 'rgba(61,220,255,.45)'; g.lineWidth = 4; g.beginPath(); g.moveTo(a.x, 490); g.quadraticCurveTo((a.x + b.x) / 2, 450, b.x, 490); g.stroke(); }
    }
    for (const j of [3, 4]) drawRing(g, B[j].x, 420, t, G0 + 0.34 * seq.indexOf(j), { r: 52, color: C.cyan, w: 6, t1: cue('h5:often') - 0.1 });
  });
  const lBoth = label(world, 'EYES ON BOTH', { x: 960, y: 620, size: 56, color: C.cyan, cls: 't-mono' });
  fx.in(tl, lBoth, cue('h5:both') - 0.1);
  const kOft = keyPhrase(world, 'Still _missed_', { x: 960, y: 790, size: 110 });
  fx.in(tl, kOft, cue('h5:often') - 0.15); ctx.sfx('thud', cue('h5:often') - 0.1, { gain: 0.35 });
  const H5OUT = cue('h6') - 0.3;
  fx.out(tl, st.node, H5OUT); fx.out(tl, lBoth, H5OUT); fx.out(tl, kOft, H5OUT);

  // ------------------------------------------------------------ h6: E2 (hidden mistake 2) + five more tests
  tl.to(lobe, { x: 1560, y: 640, scale: 1, duration: 0.6, ease: 'power3.inOut' }, H5OUT);
  lobe.lookTo(tl, cue('h6') , -0.8, -0.5);
  const kNo = keyPhrase(world, 'Not every *word*', { x: 820, y: 470, size: 130 });
  fx.in(tl, kNo, cue('h6') - 0.1); fx.out(tl, kNo, cue('h6:reads') - 0.45);
  const e2 = errHead(world, 'E2', { x: 820, y: 330, width: 1400, size: 100 });
  fx.in(tl, e2, cue('h6:reads') - 0.2); ctx.sfx('pop', cue('h6:reads') - 0.2, { gain: 0.35 });
  lobe.blink(tl, cue('h6:expects'));
  const dots = []; for (let i = 0; i < 5; i++) {
    const c = chip(world, String(i + 2), { x: 420 + i * 200, y: 700, w: 140, h: 140, size: 84, color: C.sun });
    fx.in(tl, c, cue('h6:five') - 0.2 + i * 0.08); dots.push(c);
  }
  const lMore = label(world, 'MORE TESTS', { x: 820, y: 840, size: 60, color: C.cyan, cls: 't-display' });
  fx.in(tl, lMore, cue('h6:ways') - 0.1);
  ctx.sfx('rise', cue('h6:five') - 0.2, { gain: 0.3 });
  lobe.lookTo(tl, cue('h6:five') - 0.1, -1, 0.3); lobe.surprise(tl, cue('h6:prove'), 0.4);
}
