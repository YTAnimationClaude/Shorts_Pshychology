// Chapter 4 (Test 4 / 6): X-ray bags, prevalence, Airport Scanner.
// b1 setup (belt, a bag, COUNT THE SCISSORS, 1 / SEC); x1 10 bags (scissors in 1, 3, 4, 7, 9); b2 the 10 as thumbnails,
// 5 ringed, "5"; x2 20 bags (scissors only in 14); b3 20 thumbnails, bag 14 enlarged, its scissors ringed, Lobe peeks;
// b4 "You knew it was a test"; b5 a screener, 1 IN 2 vs 1 IN 100 rows of 100 bags (7 / 30 missed); b6 the NO button
// pressed sooner and sooner, fine bags, one coral; b7 TOO FAST -> TAKE IT BACK, misses go back, a cluttered bag;
// b8 the phone game, two bars; b9 Lobe, a found check and a "?". The stream itself lives in lib/bags.js.
import { C, el, svg, clamp } from '/engine/js/core.js';
import { background, stageColors, label, keyPhrase, tag, card, Lobe, fx, svgLayer, canvas2d, stamp, bigNumber, figure, arrow } from '/engine/js/kit.js';
import { prng } from './lib/search.js';
import { BAG, BAGS_X1, BAGS_X2, X1, X2, makeBag, drawBag, drawStream, drawBelt, drawScissors, scissorsAt, XRAY } from './lib/bags.js';

const win = (t, a, b, fi = 0.2, fo = 0.2) => (t < a || t > b + fo ? 0 : Math.min(clamp((t - a) / fi), clamp((b + fo - t) / fo)));
const backOut = (u) => 1 + 2.70158 * Math.pow(u - 1, 3) + 1.70158 * Math.pow(u - 1, 2);
const pop = (t, at, d = 0.3) => (t < at ? 0 : 0.6 + 0.4 * backOut(clamp((t - at) / d)));
const p3 = (u) => { u = clamp(u); return u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2; };

function stillPanel(layer) {
  const sc = stageColors(0);
  const still = el('div', 'layer', { background: `radial-gradient(1500px 1000px at 50% 42%, ${sc.ink3} 0%, ${sc.ink2} 40%, ${sc.ink} 80%)` });
  still.appendChild(el('div', 'layer', { background: `radial-gradient(95% 95% at 50% 46%, transparent 52%, color-mix(in srgb, ${sc.ink0} 78%, transparent) 100%)` }));
  layer.appendChild(still); gsap.set(still, { autoAlpha: 0 }); return still;
}
// A small flat bag icon (SVG), centred on (x, y), w wide.
function bagIcon(root, x, y, w, fill) {
  const h = w * 0.66;
  const g = svg('g', {}, [
    svg('path', { d: `M${x - w * 0.16} ${y - h / 2} L${x - w * 0.16} ${y - h / 2 - w * 0.14} L${x + w * 0.16} ${y - h / 2 - w * 0.14} L${x + w * 0.16} ${y - h / 2}`, fill: 'none', stroke: fill, 'stroke-width': Math.max(3, w * 0.07), 'stroke-linejoin': 'round' }),
    svg('rect', { x: x - w / 2, y: y - h / 2, width: w, height: h, rx: w * 0.14, fill }),
  ]);
  gsap.set(g, { svgOrigin: `${x} ${y}` }); root.appendChild(g); g.parts = [...g.children]; return g;
}
const setIconColor = (tl, g, color, at, dur = 0.2) => { tl.to(g.children[0], { attr: { stroke: color }, duration: dur }, at); tl.to(g.children[1], { attr: { fill: color }, duration: dur }, at); };
function checkBadge(root, x, y, r, color = C.mint) {
  const g = svg('g', {}, [svg('circle', { cx: x, cy: y, r, fill: color }), svg('path', { d: `M${x - r * 0.45} ${y + r * 0.02} L${x - r * 0.12} ${y + r * 0.34} L${x + r * 0.48} ${y - r * 0.34}`, fill: 'none', stroke: C.ink, 'stroke-width': r * 0.22, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })]);
  gsap.set(g, { svgOrigin: `${x} ${y}` }); root.appendChild(g); return g;
}
function scissorsCard(parent) {
  const c = card(parent, { x: 640, y: 470, w: 640, h: 440, fill: '#141B38', rim: 'rgba(120,140,255,.35)', radius: 34 });
  c.appendChild(el('div', 't-mono abs', { left: 0, top: '40px', width: '640px', textAlign: 'center', fontSize: '50px', color: C.cyan, letterSpacing: '.04em' }, 'COUNT THE SCISSORS'));
  const cv = canvas2d(c, { w: 640, h: 440 }); const g = cv.g;
  g.translate(320, 260); g.scale(2.1, 2.1); g.rotate(-0.35); drawScissors(g, XRAY.MET);
  return c;
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx, { fixed: 0 });
  const world = ctx.layer('world', 10), lobeL = ctx.layer('lobe', 15), calm = ctx.layer('calm', 25), stim = ctx.layer('stim', 30), top = ctx.layer('top', 35), ui = ctx.layer('ui', 40);
  for (const l of [world, lobeL, calm, stim, top, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);

  // ------------------------------------------------------------ anchors
  const X1S = cue('x1'), X1E = X1S + X1.n, X2S = cue('x2'), X2E = X2S + X2.n;
  const G1a = cue('b2') - 0.05, G1b = cue('b2:Now') - 0.15;             // thumbnails of x1
  const G2a = cue('b3') - 0.05, G2b = cue('b4') - 0.35;                 // thumbnails of x2
  const B14 = cue('b3:fourteen') - 0.15;

  // ------------------------------------------------------------ tag
  const tg = tag(ui, 'Test 4 / 6'); gsap.set(tg, { autoAlpha: 0 });
  tl.to(tg, { autoAlpha: 1, duration: 0.3 }, 0.2); tl.to(tg, { autoAlpha: 0, duration: 0.2 }, X1S - 0.5);
  tl.to(tg, { autoAlpha: 1, duration: 0.3 }, cue('b2')); tl.to(tg, { autoAlpha: 0, duration: 0.2 }, X2S - 0.5);
  tl.to(tg, { autoAlpha: 1, duration: 0.3 }, cue('b3')); tl.to(tg, { autoAlpha: 0, duration: 0.3 }, cue('b5') - 0.3);

  // ------------------------------------------------------------ b1: setup
  const sample = makeBag('sample', false, { count: 6 });
  const tBag = cue('b1:airport') - 0.25;
  const card1 = scissorsCard(top); fx.in(tl, card1, cue('b1:Count') - 0.15); fx.out(tl, card1, X1S - 0.5);
  ctx.sfx('pop', cue('b1:Count') - 0.1, { gain: 0.5 });
  const lSec = label(top, '1 / SEC', { x: 1340, y: 250, size: 60, color: C.cyan, cls: 't-mono' }); fx.in(tl, lSec, cue('b1:One') - 0.1); fx.out(tl, lSec, X1S - 0.5);
  ctx.sfx('whoosh', tBag, { gain: 0.4 });
  const card2 = scissorsCard(top); fx.in(tl, card2, cue('b2:Count') - 0.15); fx.out(tl, card2, X2S - 0.45);
  ctx.sfx('pop', cue('b2:Count') - 0.1, { gain: 0.5 });

  // ------------------------------------------------------------ still panel: x1 through the b3 reveal
  const still = stillPanel(calm);
  tl.to(still, { autoAlpha: 1, duration: 0.3, ease: 'none' }, X1S - 0.5);
  tl.to(still, { autoAlpha: 0, duration: 0.5, ease: 'none' }, G2b + 0.1);

  // ------------------------------------------------------------ the canvas: belt, stream, thumbnails
  const cv = canvas2d(stim); const g = cv.g;
  const xcard = (x, y, s) => { g.fillStyle = '#141B38'; g.beginPath(); g.roundRect(x - 400 * s, y - 290 * s, 800 * s, 560 * s, 40 * s); g.fill(); };
  const sunRect = (x, y, w, h, a = 1, lw = 6) => { g.save(); g.globalAlpha *= a; g.strokeStyle = C.sun; g.lineWidth = lw; g.beginPath(); g.roundRect(x - w / 2, y - h / 2, w, h, 14); g.stroke(); g.restore(); };
  const sunRing = (x, y, r, a = 1, lw = 7) => { g.save(); g.globalAlpha *= a; g.strokeStyle = C.sun; g.lineWidth = lw; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.stroke(); g.restore(); };
  // grid of x1 (5 x 2) and of x2 (10 x 2)
  const G1 = BAGS_X1.map((b, i) => ({ b, x: 960 + ((i % 5) - 2) * 270, y: 330 + Math.floor(i / 5) * 200, s: 0.3 }));
  const G2 = BAGS_X2.map((b, i) => ({ b, x: 960 + ((i % 10) - 4.5) * 150, y: 240 + Math.floor(i / 10) * 120, s: 0.17 }));
  const BIG = { x: 960, y: 640, s: 0.64 };
  ctx.onFrame((t) => {
    g.clearRect(0, 0, 1920, 1080);
    // b1: belt + one bag sliding on it
    const a1 = win(t, cue('b1:You\'re') - 0.2, X1S - 0.5, 0.3, 0.25);
    if (a1) {
      g.save(); g.globalAlpha = a1; g.translate(0, 70); drawBelt(g, { shift: 0 }); g.restore();
      const u = p3((t - tBag) / 0.9), x = 2200 + (1340 - 2200) * u;
      if (t > tBag) { g.save(); g.globalAlpha = a1; drawBag(g, sample, x, 650, 0.42); g.restore(); }
    }
    // the streams (field, belt, bag, counter)
    const s1 = win(t, X1S - 0.2, X1E, 0.15, 0.2); if (s1) drawStream(g, t, X1S, BAGS_X1, { alpha: s1 });
    const s2 = win(t, X2S - 0.2, X2E, 0.15, 0.2); if (s2) drawStream(g, t, X2S, BAGS_X2, { alpha: s2 });
    // b2: thumbnails of x1, the five with scissors ringed
    const ga = win(t, G1a, G1b, 0.25, 0.25);
    if (ga) {
      const tr = cue('b2:Five') - 0.15;
      G1.forEach((it, i) => {
        const k = pop(t, G1a + i * 0.04, 0.3); if (!k) return;
        const sc = it.b.scissors, dim = sc ? 1 : 1 - 0.55 * clamp((t - tr) / 0.25);
        g.save(); g.globalAlpha = ga * dim; xcard(it.x, it.y, it.s * k); drawBag(g, it.b, it.x, it.y, it.s * k); g.restore();
        if (sc && t >= tr) { const q = clamp((t - tr - i * 0.03) / 0.2); sunRect(it.x, it.y - 6, 250, 170, ga * q); }
      });
    }
    // b3: thumbnails of x2, bag 14 ringed and enlarged with its scissors ringed
    const gb = win(t, G2a, G2b, 0.25, 0.25);
    if (gb) {
      G2.forEach((it, i) => {
        const k = pop(t, G2a + i * 0.025, 0.3); if (!k) return;
        const dim = i === 13 ? 1 : 1 - 0.5 * clamp((t - B14) / 0.25);
        g.save(); g.globalAlpha = gb * dim; xcard(it.x, it.y, it.s * k); drawBag(g, it.b, it.x, it.y, it.s * k); g.restore();
      });
      const it = G2[13];
      if (t >= B14) {
        sunRect(it.x, it.y - 4, 142, 100, gb * clamp((t - B14) / 0.2), 5);
        const u = p3((t - B14) / 0.5), x = it.x + (BIG.x - it.x) * u, y = it.y + (BIG.y - it.y) * u, s = it.s + (BIG.s - it.s) * u;
        g.save(); g.globalAlpha = gb; xcard(x, y, s); drawBag(g, it.b, x, y, s); g.restore();
        const tr2 = B14 + 0.55;
        if (t >= tr2) { const p = scissorsAt(it.b, BIG.x, BIG.y, BIG.s), q = clamp((t - tr2) / 0.25); sunRing(p.x, p.y, 70 * (1.3 - 0.3 * q), gb * q, 8); }
      }
    }
  });
  // a soft swish per bag (no flashing: bags slide)
  for (let i = 0; i < X1.n; i++) ctx.sfx('swish', X1S + i, { gain: 0.12, pan: 0.3 });
  for (let i = 0; i < X2.n; i++) ctx.sfx('swish', X2S + i, { gain: 0.12, pan: 0.3 });

  // b2 / b3 labels
  const n5 = bigNumber(top, { x: 960, y: 760, size: 200, from: 5, to: 5, color: C.sun }); fx.in(tl, n5, cue('b2:Five') - 0.15); fx.out(tl, n5, G1b);
  ctx.sfx('ding', cue('b2:Five') - 0.1, { gain: 0.5 });
  const l14 = label(top, 'BAG 14', { x: 960, y: 885, size: 56, color: C.cyan, cls: 't-mono' }); fx.in(tl, l14, B14 + 0.1); fx.out(tl, l14, G2b);
  ctx.sfx('ding', B14 + 0.55, { gain: 0.5 });

  // ------------------------------------------------------------ b3-b4: Lobe peeks, nods
  const lobe = Lobe(lobeL, { x: 0, y: 0, size: 240 }); lobe.idle(ctx); lobe.look(-0.9, -0.3);
  gsap.set(lobe, { x: 2100, y: 720, autoAlpha: 0 });
  tl.set(lobe, { autoAlpha: 1 }, cue('b3:Did') - 0.3);
  tl.to(lobe, { x: 1660, duration: 0.45, ease: 'back.out(1.4)' }, cue('b3:Did') - 0.3);
  lobe.lookTo(tl, cue('b3:Did'), -1, -0.3); lobe.blink(tl, cue('b3:it') + 0.1);
  tl.to(lobe, { x: 960, y: 470, scale: 1.25, duration: 0.6, ease: 'power3.inOut' }, cue('b4') - 0.3);
  lobe.lookTo(tl, cue('b4'), 0, 0.2);
  tl.to(lobe, { y: 495, duration: 0.14, ease: 'power2.out', yoyo: true, repeat: 3 }, cue('b4:nice') - 0.1);
  const kKnew = keyPhrase(world, 'You *knew* it was a test', { x: 960, y: 830, size: 88 }); fx.in(tl, kKnew, cue('b4:knew') - 0.15); fx.out(tl, kKnew, cue('b4:But') - 0.2);
  const pawn = figure(world, { x: 640, y: 600, size: 260, color: C.paper });
  fx.in(tl, pawn, cue('b4:real') - 0.15);
  tl.to(lobe, { x: 1380, scale: 1, duration: 0.5, ease: 'power3.inOut' }, cue('b4:real') - 0.3);
  lobe.lookTo(tl, cue('b4:real'), -1, 0.3); lobe.surprise(tl, cue('b4:slip') - 0.05, 0.5);
  tl.to(lobe, { x: 2100, duration: 0.4, ease: 'power3.in' }, cue('b5') - 0.2);

  // ------------------------------------------------------------ b5: the screener; 1 IN 2 vs 1 IN 100
  tl.to(pawn, { x: 560, y: 640, duration: 0.5, ease: 'power3.inOut' }, cue('b5') - 0.1);
  const mon = card(world, { x: 1150, y: 470, w: 640, h: 420, fill: '#141B38', rim: 'rgba(120,140,255,.35)', radius: 26 });
  const monStand = el('div', 'abs', { left: '1110px', top: '690px', width: '80px', height: '90px', background: C.ink3, borderRadius: '8px' }); world.insertBefore(monStand, mon);
  const mcv = canvas2d(mon, { w: 640, h: 420 });
  const monBag = makeBag('monitor', true, { count: 6 });
  drawBag(mcv.g, monBag, 320, 220, 0.72);
  fx.in(tl, mon, cue('b5:searched') - 0.2); fx.fadeIn(tl, monStand, cue('b5:searched') - 0.1, 0.2);
  const ms = svgLayer(world); const sp = scissorsAt(monBag, 1150, 470, 0.72);
  const monRing = svg('circle', { cx: sp.x, cy: sp.y, r: 52, fill: 'none', stroke: C.sun, 'stroke-width': 7 }); ms.appendChild(monRing);
  gsap.set(monRing, { svgOrigin: `${sp.x} ${sp.y}` }); fx.in(tl, monRing, cue('b5:tools') - 0.1, { y: 0 });
  ctx.sfx('pop', cue('b5:tools') - 0.05, { gain: 0.4 });
  const sOut = cue('b5:When') - 0.35;
  for (const n of [mon, monRing, pawn]) fx.out(tl, n, sOut); fx.fadeOut(tl, monStand, sOut, 0.2);

  const RW = el('div', 'layer'); world.appendChild(RW);
  const rs = svgLayer(RW);
  const rowBlock = (y, top1, bot1, cTop) => {
    const n = el('div', 't-mono abs', { left: '120px', top: y - 66 + 'px', width: '520px', fontSize: '50px', lineHeight: '1.3', whiteSpace: 'pre' });
    const a = el('div', '', { color: cTop }, top1), b = el('div', '', { color: C.coral, opacity: 0 }, bot1); n.append(a, b); RW.appendChild(n);
    n.a = a; n.b = b; return n;
  };
  const icons = (y, seed, nMiss) => {
    const R = prng(seed); const idx = [...Array(100).keys()].map((i) => ({ i, k: R() })).sort((p, q) => p.k - q.k).slice(0, nMiss).map((o) => o.i);
    const list = [];
    for (let i = 0; i < 100; i++) list.push(bagIcon(rs, 700 + (i % 20) * 52, y - 80 + Math.floor(i / 20) * 40, 34, 'rgba(244,241,234,.38)'));
    return { list, miss: idx };
  };
  const YA = 300, YB = 690;
  const rA = rowBlock(YA, '1 IN 2 BAGS', '7 IN 100 MISSED', C.cyan), rB = rowBlock(YB, '1 IN 100 BAGS', '30 IN 100 MISSED', C.cyan);
  const iA = icons(YA, 'miss7', 7), iB = icons(YB, 'miss30', 30);
  const tA = cue('b5:tool') - 0.15, tB = cue('b5:When#2') - 0.1;
  fx.in(tl, rA, tA, { y: 0 }); iA.list.forEach((n, i) => fx.in(tl, n, tA + (i % 20) * 0.02, { y: 0, dur: 0.25 }));
  fx.in(tl, rB, cue('b5:one#2') - 0.15, { y: 0 }); iB.list.forEach((n, i) => fx.in(tl, n, tB + (i % 20) * 0.02, { y: 0, dur: 0.25 }));
  const t7 = cue('b5:seven') - 0.1, t30 = cue('b5:thirty') - 0.1;
  iA.miss.forEach((i, k) => setIconColor(tl, iA.list[i], C.coral, t7 + k * 0.05));
  iB.miss.forEach((i, k) => setIconColor(tl, iB.list[i], C.coral, t30 + k * 0.02));
  tl.to(rA.b, { opacity: 1, duration: 0.25 }, t7); tl.to(rB.b, { opacity: 1, duration: 0.25 }, t30);
  ctx.sfx('drop', t7, { gain: 0.35 }); ctx.sfx('drop', t30, { gain: 0.45 });
  // b6 start: same tool, same bags (both grids pulse); only how often changed (the two "1 IN" lines turn sun)
  const all = [...iA.list, ...iB.list];
  tl.to(all, { scale: 1.18, duration: 0.15, ease: 'power2.out', yoyo: true, repeat: 1 }, cue('b6:same#2') - 0.05);
  tl.to([rA.a, rB.a], { color: C.sun, duration: 0.25 }, cue('b6:often') - 0.15);
  ctx.sfx('tick', cue('b6:often') - 0.1, { gain: 0.35 });
  fx.out(tl, RW, cue('b6:When') - 0.3, { y: 0 });

  // ------------------------------------------------------------ b6: NO, sooner and sooner; fine bags
  const NB = el('div', 'layer'); world.appendChild(NB);
  const ns = svgLayer(NB);
  const lSearch = label(NB, 'SEARCHING', { x: 560, y: 220, size: 50, color: C.cyan, cls: 't-mono' });
  const btn = svg('g', {}, [svg('circle', { cx: 1420, cy: 470, r: 150, fill: '#9E2E27' }), svg('circle', { cx: 1420, cy: 455, r: 150, fill: C.coral })]);
  ns.appendChild(btn); gsap.set(btn, { svgOrigin: '1420 470' });
  const no = label(NB, 'NO', { x: 1420, y: 462, size: 130, color: C.paper, cls: 't-display' });
  const T0 = cue('b6:answer') - 0.15; fx.in(tl, lSearch, T0 - 0.1); fx.in(tl, btn, T0 - 0.1, { y: 0 }); fx.in(tl, no, T0 - 0.05, { y: 0 });
  const D = [1.0, 0.8, 0.6, 0.45, 0.3]; let tt = T0 + 0.15;
  D.forEach((d, i) => {
    const y = 320 + i * 90;
    const track = svg('rect', { x: 210, y: y - 18, width: 700, height: 36, rx: 18, fill: 'rgba(244,241,234,.1)' });
    const bar = svg('rect', { x: 210, y: y - 18, width: 0, height: 36, rx: 18, fill: C.cyan }); ns.append(track, bar);
    gsap.set(track, { opacity: 0 }); tl.to(track, { opacity: 1, duration: 0.15 }, tt - 0.1);
    tl.to(bar, { attr: { width: 700 * d }, duration: d, ease: 'none' }, tt);
    tl.to([btn, no], { scale: 0.88, duration: 0.1, ease: 'power2.out', yoyo: true, repeat: 1 }, tt + d);
    ctx.sfx('tick', tt + d, { gain: 0.45, pitch: i });
    tt += d + 0.2;
  });
  const lQuit = label(NB, 'QUITS SOONER', { x: 560, y: 790, size: 50, color: C.coral, cls: 't-mono' }); fx.in(tl, lQuit, cue('b6:stop') - 0.1);
  const payCk = checkBadge(ns, 1420, 730, 52); fx.in(tl, payCk, cue('b6:pays') - 0.1, { y: 0 });
  ctx.sfx('ding', cue('b6:pays') - 0.05, { gain: 0.35 });
  fx.out(tl, NB, cue('b6:Most#2') - 0.35, { y: 0 });

  const FB = el('div', 'layer'); world.appendChild(FB);
  const fs = svgLayer(FB);
  const tF = cue('b6:bags#2') - 0.25;
  for (let i = 0; i < 8; i++) {
    const x = 960 + (i - 4) * 170;
    const b = bagIcon(fs, x, 430, 120, 'rgba(244,241,234,.3)'); fx.in(tl, b, tF + i * 0.08, { y: 0, dur: 0.3 });
    const c = checkBadge(fs, x + 44, 470, 28); fx.in(tl, c, tF + 0.25 + i * 0.08, { y: 0, dur: 0.3 });
  }
  const last = bagIcon(fs, 960 + 4 * 170, 430, 120, C.coral); fx.in(tl, last, cue('b6:usually#2') - 0.1, { y: 0 });
  ctx.sfx('thud', cue('b6:usually#2'), { gain: 0.5 });
  const srch = figure(FB, { x: 960, y: 740, size: 190 }); fx.in(tl, srch, cue('b6:searcher') - 0.15);
  const rightCk = checkBadge(fs, 1050, 660, 34); fx.in(tl, rightCk, cue('b6:right') - 0.1, { y: 0 });
  fx.out(tl, FB, cue('b7') - 0.3, { y: 0 });

  // ------------------------------------------------------------ b7: a no that comes too fast; take it back
  const B7 = el('div', 'layer'); world.appendChild(B7);
  const noSt = stamp(B7, 'NO', { x: 560, y: 430, size: 170, color: C.coral, rotate: -6 }); fx.stamp(tl, noSt, cue('b7:no') - 0.1);
  ctx.sfx('thud', cue('b7:no'), { gain: 0.5 });
  const lFast = label(B7, 'TOO FAST', { x: 560, y: 640, size: 52, color: C.coral, cls: 't-mono' }); fx.in(tl, lFast, cue('b7:fast') - 0.1);
  const s7 = svgLayer(B7);
  const tBack = cue('b7:take') - 0.15;
  const undo = arrow(s7, 760, 300, 380, 300, { color: C.cyan, width: 11, bend: 0.45 });
  gsap.set(undo, { autoAlpha: 0 }); tl.to(undo, { autoAlpha: 1, duration: 0.1 }, tBack); fx.draw(tl, undo.path, tBack, 0.45);
  gsap.set(undo.head, { opacity: 0 }); tl.to(undo.head, { opacity: 1, duration: 0.1 }, tBack + 0.4);
  tl.to(noSt, { autoAlpha: 0.25, scale: 0.85, duration: 0.3 }, tBack + 0.35);
  fx.out(tl, lFast, tBack); const lBack = label(B7, 'TAKE IT BACK', { x: 560, y: 640, size: 52, color: C.cyan, cls: 't-mono' }); fx.in(tl, lBack, tBack + 0.1);
  ctx.sfx('swish', tBack, { gain: 0.4 });
  // 20 bags, 8 missed (coral); most go back to mint when answers can be taken back
  const R7 = prng('b7'); const miss = [2, 5, 7, 9, 12, 14, 17, 18];
  const grid = [];
  for (let i = 0; i < 20; i++) {
    const x = 1150 + (i % 5) * 130, y = 290 + Math.floor(i / 5) * 120;
    const b = bagIcon(s7, x, y, 90, miss.includes(i) ? C.coral : 'rgba(244,241,234,.32)'); grid.push(b);
    fx.in(tl, b, cue('b7:follow-up') - 0.1 + (i % 5) * 0.04 + R7() * 0.05, { y: 0, dur: 0.3 });
  }
  miss.slice(0, 6).forEach((i, k) => setIconColor(tl, grid[i], C.mint, cue('b7:away') - 0.3 + k * 0.1));
  ctx.sfx('shimmer', cue('b7:away') - 0.3, { gain: 0.35 });
  fx.out(tl, B7, cue('b7:But') - 0.3, { y: 0 });
  // a harder, more cluttered bag: one rare thing still missed
  const hard = makeBag('hard', true, { count: 13, clutter: true });
  const hcv = canvas2d(world);
  { const hg = hcv.g; drawBag(hg, hard, 960, 520, 1.0); }
  gsap.set(hcv.cv, { autoAlpha: 0 }); tl.to(hcv.cv, { autoAlpha: 1, duration: 0.3 }, cue('b7:harder') - 0.15);
  const lHard = label(world, 'HARDER BAGS', { x: 960, y: 140, size: 52, color: C.cyan, cls: 't-mono' }); fx.in(tl, lHard, cue('b7:harder') - 0.1);
  const hp = scissorsAt(hard, 960, 520, 1.0); const hs = svgLayer(world);
  const missRing = svg('circle', { cx: hp.x, cy: hp.y, r: 92, fill: 'none', stroke: C.coral, 'stroke-width': 8, 'stroke-dasharray': '16 12' }); hs.appendChild(missRing);
  gsap.set(missRing, { svgOrigin: `${hp.x} ${hp.y}` }); fx.in(tl, missRing, cue('b7:missed') - 0.1, { y: 0 });
  const lMiss = label(world, 'STILL MISSED', { x: 960, y: 885, size: 52, color: C.coral, cls: 't-mono' }); fx.in(tl, lMiss, cue('b7:missed') - 0.05);
  ctx.sfx('drop', cue('b7:missed'), { gain: 0.4 });
  for (const n of [lHard, missRing, lMiss]) fx.out(tl, n, cue('b8') - 0.3); fx.fadeOut(tl, hcv.cv, cue('b8') - 0.3, 0.25);

  // ------------------------------------------------------------ b8: the phone game; two bars
  const B8 = el('div', 'layer'); world.appendChild(B8);
  const phone = el('div', 'abs', { left: '330px', top: '210px', width: '300px', height: '560px', borderRadius: '46px', background: '#2A3468', boxShadow: '0 34px 60px rgba(2,4,14,.5), inset 3px 3px 0 rgba(120,140,255,.35)' });
  const scr = el('div', 'abs', { left: '18px', top: '40px', width: '264px', height: '480px', borderRadius: '24px', background: '#0D1330', overflow: 'hidden' });
  phone.appendChild(scr); B8.appendChild(phone);
  const pcv = canvas2d(scr, { w: 264, h: 480 });
  const phoneBag = makeBag('phone', true, { count: 6 });
  { const pg = pcv.g; pg.translate(132, 240); pg.rotate(Math.PI / 2); drawBag(pg, phoneBag, 0, 0, 0.5); }
  fx.in(tl, phone, cue('b8:phone') - 0.3);
  const lMil = label(B8, 'MILLIONS OF SEARCHES', { x: 1240, y: 250, size: 52, color: C.cyan, cls: 't-mono' }); fx.in(tl, lMil, cue('b8:millions') - 0.1);
  const mm = svgLayer(B8); const many = [];
  for (let i = 0; i < 60; i++) { const b = bagIcon(mm, 870 + (i % 12) * 66, 380 + Math.floor(i / 12) * 66, 42, 'rgba(244,241,234,.3)'); many.push(b); fx.in(tl, b, cue('b8:millions') + (i % 12) * 0.025 + Math.floor(i / 12) * 0.05, { y: 0, dur: 0.25 }); }
  const lAS = label(B8, 'AIRPORT SCANNER', { x: 480, y: 850, size: 50, color: C.cyan, cls: 't-mono' }); fx.in(tl, lAS, cue('b8:Airport') - 0.1);
  // taps on the phone screen (players hunting)
  const taps = svgLayer(B8);
  [[430, 380, 'b8:hunted'], [520, 520, 'b8:forbidden'], [450, 600, 'b8:drawn']].forEach(([x, y, c], i) => {
    const r = svg('circle', { cx: x, cy: y, r: 20, fill: 'none', stroke: C.sun, 'stroke-width': 7, opacity: 0 }); taps.appendChild(r);
    tl.fromTo(r, { attr: { r: 18 }, opacity: 0.95 }, { attr: { r: 64 }, opacity: 0, duration: 0.55, ease: 'power2.out', immediateRender: false }, cue(c) - 0.05);
    ctx.sfx('tick', cue(c) - 0.05, { gain: 0.35, pitch: i * 2 });
  });
  const tRare = cue('b8:rarest') - 0.35;
  fx.out(tl, lMil, tRare); fx.out(tl, mm, tRare, { y: 0 }); fx.out(tl, lAS, tRare);
  const bar = (y, title, sub, res, color, frac, tIn, tGrow) => {
    const lt = el('div', 't-mono abs', { left: '860px', top: y - 110 + 'px', fontSize: '50px', color: C.paper, whiteSpace: 'pre' }, title);
    B8.appendChild(lt); fx.in(tl, lt, tIn, { y: 0 });
    let ls = null;
    if (sub) { ls = el('div', 't-mono abs', { left: '1280px', top: y - 108 + 'px', width: '460px', textAlign: 'right', fontSize: '48px', color: C.mute, whiteSpace: 'pre' }, sub); B8.appendChild(ls); }
    const track = el('div', 'abs', { left: '860px', top: y - 30 + 'px', width: '880px', height: '60px', borderRadius: '30px', background: 'rgba(244,241,234,.12)' });
    const fill = el('div', 'abs', { left: '0px', top: '0px', width: '0px', height: '60px', borderRadius: '30px', background: color });
    track.appendChild(fill); B8.appendChild(track); fx.fadeIn(tl, track, tIn + 0.1, 0.25);
    tl.to(fill, { width: 880 * frac + 'px', duration: 0.7, ease: 'power3.out' }, tGrow);
    const lr = el('div', 't-mono abs', { left: '860px', top: y + 50 + 'px', fontSize: '50px', color, whiteSpace: 'pre' }, res); B8.appendChild(lr); fx.in(tl, lr, tGrow + 0.1, { y: 0 });
    return ls;
  };
  const subA = bar(440, 'RAREST ITEMS', '< 1 IN 600 BAGS', 'ABOUT 1 IN 4 FOUND', C.coral, 0.27, cue('b8:rarest') - 0.1, cue('b8:quarter') - 0.4);
  fx.in(tl, subA, cue('b8:six') - 0.1, { y: 0 });
  bar(760, '> 1 IN 100 BAGS', null, 'OVER 9 IN 10 FOUND', C.sun, 0.92, cue('b8:turned') - 0.6, cue('b8:nine') - 0.45);
  ctx.sfx('drop', cue('b8:quarter') - 0.3, { gain: 0.35 }); ctx.sfx('rise', cue('b8:nine') - 0.45, { gain: 0.3 });
  fx.out(tl, B8, cue('b9') - 0.4, { y: 0 });

  // ------------------------------------------------------------ b9: Lobe; a found thing, and a "?"
  const lobe9 = Lobe(lobeL, { x: 0, y: 0, size: 300 }); gsap.set(lobe9, { x: 1280, y: 520 }); lobe9.idle(ctx, { phase: 1.3 }); lobe9.look(-0.6, 0.6);
  fx.in(tl, lobe9, cue('b9') - 0.25, { dur: 0.4 });
  const s9 = svgLayer(world);
  const slip = bagIcon(s9, 0, 0, 120, 'rgba(244,241,234,.35)'); gsap.set(slip, { x: -200, y: 800 });
  tl.to(slip, { x: 2100, duration: 1.4, ease: 'power3.inOut' }, cue('b9:rare') - 0.1);
  lobe9.lookTo(tl, cue('b9:rare'), -0.8, 0.8); lobe9.lookTo(tl, cue('b9:slip'), 0.8, 0.8, 0.4);
  ctx.sfx('whoosh', cue('b9:rare'), { gain: 0.35 });
  const found = checkBadge(s9, 680, 470, 70, C.sun); fx.in(tl, found, cue('b9:find') - 0.25, { y: 0 });
  const q = label(world, '?', { x: 860, y: 380, size: 170, color: C.paper, cls: 't-display' }); fx.in(tl, q, cue('b9:something') - 0.1);
  tl.to(q, { y: '-=30', duration: 1.2, ease: 'sine.inOut' }, cue('b9:something') + 0.3);
  lobe9.lookTo(tl, cue('b9:find') - 0.2, -1, -0.2); lobe9.lookTo(tl, cue('b9:something'), -0.9, -0.6);
  ctx.sfx('pop', cue('b9:find') - 0.2, { gain: 0.45 });
}
