// Chapter 1 (Test 1 / 6): the hook, pop-out, the key promise. Frame 0 is the hook.
// h1-h3: still panel, the field + DOTS10 (then DOTS150) under C1_VIEW, the headline, the stopwatch from "Go" through p1
// and from "here" through p2; reveal rings. h4: Lobe and three icon cards. h5: the gold key promise. h6-h7: a mini
// DOTS10, a coral one-by-one hop (crossed out), a cyan all-at-once scan, the dot pops; two mini panels + equal bars.
// h8: Lobe, "COLOR" + "SHAPE".
import { C, el, svg, clamp } from '/engine/js/core.js';
import { background, label, keyPhrase, tag, card, headline, Lobe, fx, svgLayer, canvas2d } from '/engine/js/kit.js';
import { FIELD, FIELD_IN, DOTS10, DOTS150, drawField, drawItem, drawKey, drawClock, positions, prng } from './lib/search.js';
import { FC, withView, toScreen, stillPanel, sstep, outBack, fadeTo, drawRing, box, hopAt } from './lib/c12_parts.js';

// ---------------------------------------------------------------- the frame-0 look (c6 ends on it)
// Canvas transform for the field and DOTS10 at c1's frame 0: scale `scale` about the field centre (960, 510), then
// offset by (dx, dy). Field card on screen: x 358-1562, y 223-877. Apply with:
//   g.translate(960 + dx, 510 + dy); g.scale(scale, scale); g.translate(-960, -510); drawField(g); drawDisplay(g, DOTS10);
// Frame 0 shows: the still panel, the field, DOTS10 and the headline C1_HEAD (a kit `headline`). No stopwatch, no labels.
export const C1_VIEW = { scale: 0.86, dx: 0, dy: 40 };
export const C1_HEAD = { text: 'Find the *odd* *one* out', x: 960, y: 122, size: 96, width: 1700 };

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx, { fixed: 0 });
  const world = ctx.layer('world', 10), lobeL = ctx.layer('lobe', 15), calm = ctx.layer('calm', 25), stim = ctx.layer('stim', 30), ui = ctx.layer('ui', 40);
  for (const l of [world, lobeL, calm, stim, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);

  // ------------------------------------------------------------ h1-h3: the test (complete at t = 0)
  const V = C1_VIEW;
  const GO = cue('h1:Go'), P1E = ctx.beat('p1').e, SW = cue('h2:here') - 0.1, C2S = cue('h2:here'), P2E = ctx.beat('p2').e;
  const R1 = cue('h2') - 0.1, R2 = cue('h3') - 0.1, PULSE = cue('h3:found') - 0.05, OUT = cue('h4') - 0.55;
  const panel = stillPanel(calm, { visible: true });
  tl.to(panel, { autoAlpha: 0, duration: 0.4, ease: 'none' }, OUT);
  const S = el('div', 'layer'); stim.appendChild(S);
  tl.to(S, { autoAlpha: 0, duration: 0.35, ease: 'none' }, OUT);
  const head = headline(S, C1_HEAD.text, { x: C1_HEAD.x, y: C1_HEAD.y, size: C1_HEAD.size, width: C1_HEAD.width });
  const sv = canvas2d(S);
  const t10 = DOTS10.find((d) => d.target), t150 = DOTS150.find((d) => d.target);
  const p10 = toScreen(V, t10.x, t10.y), p150 = toScreen(V, t150.x, t150.y);
  ctx.onFrame((t) => {
    const g = sv.g; g.clearRect(0, 0, 1920, 1080);
    if (t > OUT + 0.5) return;
    const x = sstep((t - SW) / 0.2);      // cross-fade 10 -> 150
    withView(g, V, () => {
      drawField(g);
      if (x < 1) { const dim = fadeTo(t, R1); for (const it of DOTS10) drawItem(g, it, { alpha: (it.target ? 1 : dim) * (1 - x) }); }
      if (x > 0) {
        const dim = fadeTo(t, R2), pu = t > PULSE ? Math.sin(Math.PI * clamp((t - PULSE) / 0.45)) : 0;
        for (const it of DOTS150) drawItem(g, it, { alpha: (it.target ? 1 : dim) * x, scale: it.target ? 1 + 0.2 * pu : 1 });
      }
    });
    drawRing(g, p10.x, p10.y, t, R1, { r: 60, t1: SW - 0.05 });
    drawRing(g, p150.x, p150.y, t, R2, { r: 58 });
    // stopwatch: appears at "Go" - 0.15 reading 0.0; run 1 from Go through p1, run 2 from "here" through p2
    if (t >= GO - 0.15) {
      const secs = t < C2S ? Math.min(t, P1E) - GO : Math.min(t, P2E) - C2S;
      drawClock(g, secs, { alpha: clamp((t - (GO - 0.15)) / 0.15) * (1 - clamp((t - (R2 + 0.2)) / 0.3)) });
    }
  });
  const n10 = label(S, '10', { x: 395, y: 186, size: 48, color: C.cyan, cls: 't-mono' });
  const n150 = label(S, '150', { x: 405, y: 186, size: 48, color: C.cyan, cls: 't-mono' });
  fx.fadeIn(tl, n10, GO - 0.15, 0.15); fx.fadeOut(tl, n10, SW, 0.2); fx.fadeIn(tl, n150, SW, 0.2);
  fx.pulse(tl, n150, cue('h3:Fifteen') - 0.05, { scale: 1.3, dur: 0.4 });
  const under = label(S, '< 1 s', { x: 1715, y: 430, size: 56, color: C.cyan, cls: 't-mono' });
  fx.in(tl, under, cue('h3:Under') - 0.1);
  ctx.sfx('tick', GO, { gain: 0.35 }); ctx.sfx('ding', R1 + 0.05, { gain: 0.4 }); ctx.sfx('swish', SW, { gain: 0.3 });
  ctx.sfx('ding', R2 + 0.05, { gain: 0.4, pitch: 3 }); ctx.sfx('pop', PULSE, { gain: 0.4, pitch: 5 });

  // ------------------------------------------------------------ h4: Lobe, three kinds of finding
  const lobe = Lobe(lobeL, { x: 1500, y: 620, size: 300 }); lobe.idle(ctx); lobe.look(-0.6, 0);
  fx.in(tl, lobe, cue('h4') - 0.15, { dur: 0.45 });
  lobe.lookTo(tl, cue('h4:eyes') - 0.1, 0.7, -0.5); lobe.lookTo(tl, cue('h4:eyes') + 0.35, -0.7, -0.5); lobe.blink(tl, cue('h4:eyes') + 0.8);
  const ICON = [
    ['h4:instantly', 'INSTANT', 330, (s) => { s.append(svg('circle', { cx: 150, cy: 140, r: 82, fill: C.sun }), svg('path', { d: 'M164 78 L114 150 L146 150 L132 206 L188 126 L156 126 L172 78 Z', fill: C.ink })); }],
    ['h4:slowly', 'SLOW', 690, (s) => { s.append(svg('rect', { x: 136, y: 44, width: 28, height: 22, rx: 6, fill: C.cyan }), svg('circle', { cx: 150, cy: 150, r: 76, fill: 'none', stroke: C.cyan, 'stroke-width': 14 }), svg('line', { x1: 150, y1: 150, x2: 150, y2: 98, stroke: C.cyan, 'stroke-width': 12, 'stroke-linecap': 'round' }), svg('line', { x1: 150, y1: 150, x2: 188, y2: 168, stroke: C.cyan, 'stroke-width': 10, 'stroke-linecap': 'round' }), svg('circle', { cx: 150, cy: 150, r: 10, fill: C.cyan })); }],
    ['h4:look', 'MISSED', 1050, (s) => { s.append(svg('path', { d: 'M46 150 Q150 62 254 150 Q150 238 46 150 Z', fill: C.paper }), svg('circle', { cx: 150, cy: 150, r: 40, fill: '#1C9CC4' }), svg('circle', { cx: 150, cy: 150, r: 17, fill: C.ink }), svg('line', { x1: 74, y1: 74, x2: 226, y2: 226, stroke: C.coral, 'stroke-width': 18, 'stroke-linecap': 'round' }), svg('line', { x1: 226, y1: 74, x2: 74, y2: 226, stroke: C.coral, 'stroke-width': 18, 'stroke-linecap': 'round' })); }],
  ];
  const cards = [];
  ICON.forEach(([at, name, x, draw], i) => {
    const c = card(world, { x, y: 480, w: 300, h: 300, fill: C.ink3, rim: 'rgba(120,140,255,.35)', radius: 30 });
    draw(svgLayer(c, { w: 300, h: 300 }));
    const l = label(world, name, { x, y: 700, size: 64, color: C.paper, cls: 't-display' });
    fx.in(tl, c, cue(at) - 0.15); fx.in(tl, l, cue(at) - 0.05); ctx.sfx('pop', cue(at) - 0.12, { gain: 0.45, pitch: i * 2 });
    lobe.lookTo(tl, cue(at) - 0.1, -1, -0.3);
    cards.push(c, l);
  });
  cards.forEach((n, i) => fx.out(tl, n, cue('h5') - 0.3 + (i >> 1) * 0.04));

  // ------------------------------------------------------------ h5: the key promise
  const kWhole = keyPhrase(world, 'The *whole* time', { x: 700, y: 500, size: 110 });
  fx.in(tl, kWhole, cue('h5:whole') - 0.15); fx.out(tl, kWhole, cue('h5:small') - 0.35);
  lobe.lookTo(tl, cue('h5:whole') - 0.1, -0.8, 0);
  const keyBox = box(world, 700, 450, 560, 360);
  const kc = canvas2d(keyBox, { w: 560, h: 360 });
  drawKey(kc.g, 280 - 12, 180, 3.6, -24);
  fx.in(tl, keyBox, cue('h5:small') - 0.15, { dur: 0.45, from: 0.4 }); ctx.sfx('shimmer', cue('h5:small') - 0.15, { gain: 0.5 });
  tl.to(keyBox, { rotation: 6, duration: 0.5, ease: 'power2.inOut', yoyo: true, repeat: 3 }, cue('h5:small') + 0.6);
  lobe.lookTo(tl, cue('h5:small') - 0.1, -1, -0.4); lobe.surprise(tl, cue('h5:key'), 0.6);
  const once = label(world, 'ONCE', { x: 700, y: 690, size: 96, color: C.paper, cls: 't-display' });
  fx.in(tl, once, cue('h5:once') - 0.1); ctx.sfx('pop', cue('h5:once') - 0.1, { gain: 0.4, pitch: 4 });
  const bub = box(world, 1270, 300, 380, 230);
  const bs = svgLayer(bub, { w: 380, h: 230 });
  bs.append(svg('path', { d: 'M40 10 H340 Q370 10 370 40 V150 Q370 180 340 180 H300 L330 222 L250 180 H40 Q10 180 10 150 V40 Q10 10 40 10 Z', fill: '#060A1A' }));
  bub.appendChild(el('div', 't-display abs', { left: 0, top: '42px', width: '380px', textAlign: 'center', fontSize: '104px', color: C.sun }, 'STOP!'));
  fx.in(tl, bub, cue('h5:say') - 0.1); ctx.sfx('pop', cue('h5:stop') - 0.05, { gain: 0.5, pitch: 6 });
  lobe.lookTo(tl, cue('h5:say') - 0.1, 0, 0); lobe.squint(tl, cue('h5:loud'), 0.5, 0.3);
  const atEnd = label(world, 'AT THE END', { x: 700, y: 800, size: 52, color: C.cyan, cls: 't-mono' });
  fx.in(tl, atEnd, cue('h5:show#2') - 0.1); lobe.lookTo(tl, cue('h5:show#2'), -1, 0.2);
  fx.out(tl, bub, ctx.beat('h5').e + 0.05);
  const FLY = ctx.beat('h5').e + 0.05;
  tl.to(keyBox, { x: -420, y: 300, rotation: -40, duration: 0.45, ease: 'power3.in' }, FLY); ctx.sfx('whoosh', FLY, { gain: 0.5 });
  lobe.lookTo(tl, FLY + 0.1, -1, -0.3, 0.3);
  fx.out(tl, once, FLY); fx.out(tl, atEnd, FLY + 0.04);

  // ------------------------------------------------------------ h6-h7: why it was easy (a mini DOTS10)
  tl.to(lobe, { x: 1640, y: 660, scale: 0.75, duration: 0.6, ease: 'power3.inOut' }, cue('h6') - 0.3);
  lobe.lookTo(tl, cue('h6:dot') - 0.1, -1, -0.2); lobe.blink(tl, cue('h6:simple'));
  fx.out(tl, lobe, cue('h7:lab') - 0.55);
  const M = { scale: 0.6, dx: -170, dy: -20 };
  const mini = el('div', 'layer'); world.appendChild(mini);
  const mv = canvas2d(mini);
  const tIn = cue('h6') - 0.25, tOut = cue('h7:lab') - 0.5;
  gsap.set(mini, { autoAlpha: 0 }); tl.to(mini, { autoAlpha: 1, duration: 0.3, ease: 'none' }, tIn); tl.to(mini, { autoAlpha: 0, duration: 0.25, ease: 'none' }, tOut);
  const m10 = toScreen(M, t10.x, t10.y);
  const HOP = DOTS10.filter((d) => !d.target).slice(0, 5).map((d) => toScreen(M, d.x, d.y));
  const tR = cue('h6:dot') - 0.1, tHop = cue('h7:check') - 0.15, tX = cue('h7:one#2') + 0.25, tSc = cue('h7:everywhere') - 0.15, tPop = cue('h7:pops') - 0.1;
  ctx.onFrame((t) => {
    const g = mv.g; g.clearRect(0, 0, 1920, 1080);
    if (t < tIn - 0.05 || t > tOut + 0.3) return;
    const pop = t > tPop ? outBack((t - tPop) / 0.4, 2.2) : 0;
    withView(g, M, () => {
      drawField(g);
      for (const it of DOTS10) drawItem(g, it, { scale: it.target ? 1 + 0.4 * pop : 1 });
    });
    drawRing(g, m10.x, m10.y, t, tR, { r: 44, t1: cue('h7') - 0.3 });
    // one by one: a coral spotlight hopping dot to dot, then crossed out
    if (t > tHop && t < tX + 0.6) {
      const p = hopAt(HOP, t, tHop, 0.34, 0.14), a = 1 - clamp((t - tX - 0.3) / 0.3);
      g.save(); g.globalAlpha = a; g.strokeStyle = C.coral; g.lineWidth = 7; g.beginPath(); g.arc(p.x, p.y, 38, 0, Math.PI * 2); g.stroke();
      if (t > tX) { const u = clamp((t - tX) / 0.15); g.lineWidth = 10; g.lineCap = 'round'; g.beginPath(); g.moveTo(p.x - 34 * u, p.y - 34 * u); g.lineTo(p.x + 34 * u, p.y + 34 * u); g.moveTo(p.x + 34 * u, p.y - 34 * u); g.lineTo(p.x - 34 * u, p.y + 34 * u); g.stroke(); }
      g.restore();
    }
    // everywhere at once: one smooth cyan scan over the whole field + a halo on every dot at the same time
    if (t > tSc && t < tSc + 1.6) {
      const u = (t - tSc) / 1.6, a = Math.sin(Math.PI * u);
      const top = M.dy + FC.y - FIELD.h * M.scale / 2, left = FC.x + M.dx - FIELD.w * M.scale / 2, W2 = FIELD.w * M.scale, H2 = FIELD.h * M.scale;
      g.save(); g.beginPath(); g.roundRect(left, top, W2, H2, 18); g.clip();
      g.strokeStyle = C.cyan; g.lineWidth = 3; g.globalAlpha = 0.45 * a;
      const sp = 38, off = u * sp * 2;
      for (let y = top - sp * 2 + off; y < top + H2; y += sp) { g.beginPath(); g.moveTo(left, y); g.lineTo(left + W2, y); g.stroke(); }
      g.restore();
      g.save(); g.strokeStyle = C.cyan; g.lineWidth = 5; g.globalAlpha = 0.8 * a;
      for (const it of DOTS10) { const p = toScreen(M, it.x, it.y); g.beginPath(); g.arc(p.x, p.y, 26 + 14 * sstep(u * 2), 0, Math.PI * 2); g.stroke(); }
      g.restore();
    }
    drawRing(g, m10.x, m10.y, t, tPop + 0.05, { r: 50, w: 9 });
  });
  const lCol = label(world, 'COLOR', { x: 790, y: 790, size: 56, color: C.cyan, cls: 't-mono' });
  fx.in(tl, lCol, cue('h6:color') - 0.1); fx.out(tl, lCol, cue('h7:pop-out') - 0.4);
  ctx.sfx('pop', cue('h6:color') - 0.1, { gain: 0.35 });
  ctx.sfx('tick', tHop, { gain: 0.3 }); ctx.sfx('wipe', tSc, { gain: 0.4 }); ctx.sfx('pop', tPop, { gain: 0.55, pitch: 6 });
  const kPop = keyPhrase(world, '*Pop-out*', { x: 790, y: 830, size: 120 });
  fx.in(tl, kPop, cue('h7:pop-out') - 0.15); fx.out(tl, kPop, cue('h7:target') - 0.35);

  // few vs many: two mini panels + two equal bars
  const panelDots = (x, n, seed, at) => {
    const c = card(world, { x, y: 420, w: 400, h: 300, fill: '#141B38', rim: 'rgba(120,140,255,.25)', radius: 24 });
    const cv = canvas2d(c, { w: 400, h: 300 });
    const P = positions(seed, n, { x: 40, y: 40, w: 320, h: 220 });
    const R = prng(seed + ':y'); const yi = Math.floor(R() * n);
    P.forEach((p, i) => { cv.g.fillStyle = i === yi ? C.sun : C.cyan; cv.g.beginPath(); cv.g.arc(p.x, p.y, n > 10 ? 14 : 20, 0, Math.PI * 2); cv.g.fill(); });
    const s = svgLayer(c, { w: 400, h: 300 }); const r = svg('circle', { cx: P[yi].x, cy: P[yi].y, r: 34, fill: 'none', stroke: C.sun, 'stroke-width': 7 }); s.appendChild(r);
    gsap.set(r, { opacity: 0 }); tl.fromTo(r, { opacity: 0, attr: { r: 56 } }, { opacity: 1, attr: { r: 34 }, duration: 0.3, immediateRender: false }, cue('h7:color#3') - 0.1);
    fx.in(tl, c, at); ctx.sfx('pop', at, { gain: 0.35, pitch: n > 10 ? 3 : 0 });
    return c;
  };
  const pA = panelDots(370, 5, 'few5', cue('h7:target') - 0.15), pB = panelDots(820, 30, 'many30', cue('h7:feature') - 0.15);
  const chart = el('div', 'layer'); world.appendChild(chart);
  const BX = [1330, 1590], BASE = 640, BH = 300;
  const axis = el('div', 'abs', { left: '1190px', top: BASE + 'px', width: '540px', height: '6px', background: C.line, borderRadius: '3px' });
  chart.appendChild(axis); fx.fadeIn(tl, axis, cue('h7:found') - 0.2, 0.3);
  const barEls = BX.map((x, i) => {
    const b = el('div', 'abs', { left: x - 80 + 'px', top: BASE - BH + 'px', width: '160px', height: BH + 'px', background: C.sun, borderRadius: '18px 18px 0 0', transformOrigin: '50% 100%' });
    chart.appendChild(b); gsap.set(b, { scaleY: 0 });
    tl.to(b, { scaleY: 1, duration: 0.7, ease: 'power3.out' }, cue('h7:same') - 0.2 + i * 0.12); return b;
  });
  const sv2 = svgLayer(chart); const dash = svg('line', { x1: 1230, y1: BASE - BH - 22, x2: 1690, y2: BASE - BH - 22, stroke: C.paper, 'stroke-width': 5, 'stroke-dasharray': '14 12', opacity: 0 }); sv2.appendChild(dash);
  tl.to(dash, { opacity: 0.7, duration: 0.3 }, cue('h7:same') + 0.5);
  const lSame = label(chart, 'SAME TIME', { x: 1460, y: 268, size: 52, color: C.cyan, cls: 't-mono' }); fx.in(tl, lSame, cue('h7:same') - 0.1);
  const lFew = label(chart, 'FEW', { x: BX[0], y: BASE + 60, size: 52, color: C.paper, cls: 't-display' }); fx.in(tl, lFew, cue('h7:few') - 0.1);
  const lMany = label(chart, 'MANY', { x: BX[1], y: BASE + 60, size: 52, color: C.paper, cls: 't-display' }); fx.in(tl, lMany, cue('h7:many') - 0.1);
  ctx.sfx('rise', cue('h7:same') - 0.2, { gain: 0.3 });
  for (const n of [pA, pB, chart]) fx.out(tl, n, cue('h8') - 0.3, { y: 0 });

  // ------------------------------------------------------------ h8: two ways at once
  const lobe8 = Lobe(lobeL, { x: 1480, y: 600, size: 300 }); lobe8.idle(ctx, { phase: 1 }); lobe8.look(-0.5, -0.4);
  fx.in(tl, lobe8, cue('h8') - 0.15, { dur: 0.45 });
  const q = label(world, '?', { x: 1640, y: 360, size: 170, color: C.sun, cls: 't-display' }); fx.in(tl, q, cue('h8:what') - 0.1);
  const chip = (text, x) => { const c = card(world, { x, y: 560, w: 330, h: 130, fill: C.ink3, rim: 'rgba(120,140,255,.35)', radius: 65 }); c.appendChild(el('div', 't-display abs', { left: 0, top: '30px', width: '330px', textAlign: 'center', fontSize: '76px', color: C.cyan }, text)); return c; };
  const cCol = chip('COLOR', 400), cShp = chip('SHAPE', 1000);
  const plus = label(world, '+', { x: 700, y: 556, size: 130, color: C.paper, cls: 't-display' });
  fx.in(tl, cCol, cue('h8:different') - 0.15); fx.in(tl, plus, cue('h8:two') - 0.1); fx.in(tl, cShp, cue('h8:ways') - 0.15);
  ctx.sfx('pop', cue('h8:different') - 0.15, { gain: 0.4 }); ctx.sfx('pop', cue('h8:ways') - 0.15, { gain: 0.4, pitch: 4 });
  tl.to(cCol, { x: 460, duration: 0.4, ease: 'power3.inOut' }, cue('h8:once') - 0.15); tl.to(cShp, { x: 940, duration: 0.4, ease: 'power3.inOut' }, cue('h8:once') - 0.15);
  lobe8.lookTo(tl, cue('h8:different'), -1, 0); lobe8.squint(tl, cue('h8:once'), 0.6, 0.35);
}
