// Chapter c4_force, A REAL STUDY: magicians decide what you'll pick. Jay Olson's riffle force, shown as a slow-motion
// filmstrip (cards slide past a window, one lingers), 118 people, 98% chose that card, 91% felt completely free,
// the eyes came first and the feeling of choosing took the credit; bridge to the next two reads (thinking).
import { C, el, svg, clamp } from '/engine/js/core.js';
import { background, place, label, keyPhrase, tag, card, Lobe, fx, svgLayer, camera, figure, arrow, bigNumber, stamp } from '/engine/js/kit.js';
import { readsTally, playingCard } from './lib/cards.js';

// A cyan pawn with a flat top hat (the magician); hat in the figure's 100 x 100 box, light from the top-left.
function magician(parent, { x, y, size }) {
  const f = figure(parent, { x, y, size, color: C.cyan });
  f.append(
    svg('ellipse', { cx: 51, cy: 11.5, rx: 25, ry: 4.5, fill: '#151B38' }),
    svg('rect', { x: 36, y: -24, width: 28, height: 34, rx: 3, fill: '#2A3468' }),
    svg('rect', { x: 36, y: -24, width: 4.5, height: 34, rx: 2, fill: '#46529A' }),
    svg('rect', { x: 36, y: 1, width: 28, height: 5.5, fill: C.sun }),
    svg('ellipse', { cx: 50, cy: 10, rx: 25, ry: 4.2, fill: '#2A3468' }),
    svg('path', { d: 'M26 9.5 Q30 6.2 38 6', stroke: '#46529A', 'stroke-width': 1.6, fill: 'none', 'stroke-linecap': 'round' }),
  );
  return f;
}
// a flat eye icon (not a face): almond white, cyan iris, ink pupil looking right
function eyeIcon(parent, { x, y, w = 260 }) {
  const s = svg('svg', { width: w, height: w * 0.62, viewBox: '-130 -80 260 160' }); s.style.overflow = 'visible';
  const shape = 'M-120 0 C-74 -70 74 -70 120 0 C74 70 -74 70 -120 0 Z';
  const cid = 'forceEye';
  s.append(svg('defs', {}, [svg('clipPath', { id: cid }, [svg('path', { d: shape })])]),
    svg('ellipse', { cx: 0, cy: 78, rx: 96, ry: 10, fill: 'rgba(3,5,16,.4)' }),
    svg('g', { 'clip-path': `url(#${cid})` }, [svg('path', { d: shape, fill: '#CFC9BC', transform: 'translate(6 8)' }), svg('path', { d: shape, fill: C.paper, transform: 'translate(0 -4)' }),
      svg('circle', { cx: 34, cy: 2, r: 46, fill: '#1C9CC4' }), svg('circle', { cx: 32, cy: 0, r: 44, fill: C.cyan }),
      svg('circle', { cx: 40, cy: 2, r: 22, fill: C.ink }), svg('circle', { cx: 52, cy: -12, r: 8, fill: C.paper })]));
  parent.appendChild(s); place(s, x, y); return s;
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx);
  const scene = ctx.layer('scene', 5), world = ctx.layer('world', 10), ui = ctx.layer('ui', 20);
  const scam = camera(scene);
  for (const L of [scene, world, ui]) tl.to(L, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);

  const study = tag(ui, 'A real study'); fx.fadeIn(tl, study, cue('f2') - 0.3, 0.4); fx.fadeOut(tl, study, cue('f8') - 0.2, 0.3);
  const reads = readsTally(ui); reads.set(3);

  // ------------------------------------------------------------ Lobe
  const lobe = Lobe(world, { x: 520, y: 500, size: 380 }); lobe.idle(ctx); gsap.set(lobe, { scale: 0.85 }); lobe.look(0.7, 0.1);
  fx.in(tl, lobe, 0.2, { dur: 0.45, from: 0.6 });
  [1.6, 5.2, 9.0, 13.0, 17.2, 20.4, 24.0, 28.0, 31.0, 35.0, 40.4, 44.0, 47.8, 51.0].forEach((b) => lobe.blink(tl, b));

  // ------------------------------------------------------------ f1: betting on what's most likely
  const odds = svgLayer(world);
  const BARS = [[1080, 170], [1300, 400], [1520, 250]];
  const barEls = BARS.map(([x, h], i) => {
    const g = svg('g', {}, [svg('rect', { x: x - 76, y: 700 - h + 8, width: 160, height: h, rx: 18, fill: 'rgba(2,4,14,.35)' }),
      svg('rect', { x: x - 80, y: 700 - h, width: 160, height: h, rx: 18, fill: i === 1 ? C.sun : '#2A3468' }),
      svg('rect', { x: x - 80, y: 700 - h, width: 8, height: h - 20, rx: 4, fill: i === 1 ? '#FFE38A' : '#3B4785', transform: 'translate(6 10)' })]);
    odds.appendChild(g); gsap.set(g, { scaleY: 0, svgOrigin: `${x} 700` });
    tl.to(g, { scaleY: 1, duration: 0.5, ease: 'back.out(1.4)' }, cue('f1:betting') - 0.3 + i * 0.1);
    return g;
  });
  const base = svg('rect', { x: 960, y: 700, width: 680, height: 6, rx: 3, fill: C.line }); odds.appendChild(base);
  gsap.set(base, { opacity: 0 }); tl.to(base, { opacity: 1, duration: 0.3 }, cue('f1:betting') - 0.4);
  tl.to(reads.dots.slice(0, 3), { scale: 1.35, duration: 0.18, ease: 'power2.out', yoyo: true, repeat: 1, stagger: 0.1 }, cue('f1:far') - 0.1);
  lobe.lookTo(tl, cue('f1:far') - 0.2, 0.9, -0.9); ctx.sfx('tick', cue('f1:far'), { gain: 0.35 });
  ctx.sfx('rise', cue('f1:betting') - 0.3, { gain: 0.3 });
  // a stack of three chips drops onto the tall bar
  const chips = [0, 1, 2].map((k) => { const g = svg('g', {}, [svg('ellipse', { cx: 1300, cy: 292 - k * 16, rx: 52, ry: 16, fill: '#D9A514' }), svg('rect', { x: 1248, y: 276 - k * 16, width: 104, height: 16, fill: '#D9A514' }), svg('ellipse', { cx: 1300, cy: 276 - k * 16, rx: 52, ry: 16, fill: k === 2 ? C.coral : '#FF8F85' }), svg('ellipse', { cx: 1300, cy: 276 - k * 16, rx: 24, ry: 7, fill: C.paper, opacity: 0.85 })]);
    odds.appendChild(g); gsap.set(g, { opacity: 0 });
    tl.fromTo(g, { opacity: 1, y: -260 }, { y: 0, duration: 0.35, ease: 'power2.in', immediateRender: false }, cue('f1:most') - 0.2 + k * 0.12);
    ctx.sfx('tick', cue('f1:most') + 0.15 + k * 0.12, { gain: 0.4, pitch: k * 2 });
    return g; });
  const likely = keyPhrase(world, "What's *most* likely", { x: 1300, y: 860, size: 92 });
  fx.in(tl, likely, cue('f1:what\'s') - 0.15); fx.out(tl, likely, cue('f1:Magicians') - 0.25);
  lobe.lookTo(tl, cue('f1:betting'), 1, -0.2); lobe.lookTo(tl, cue('f1:most'), 1, -0.6);
  const m0 = cue('f1:Magicians') - 0.3;
  tl.to(odds, { autoAlpha: 0, y: 30, duration: 0.3, ease: 'power2.in' }, m0);
  tl.to(lobe, { x: 1745, y: 905, scale: 0.45, duration: 0.6, ease: 'power3.inOut' }, m0);

  // ------------------------------------------------------------ f1: magicians go one step further; they decide first
  const mag = magician(world, { x: 720, y: 560, size: 330 });
  fx.in(tl, mag, cue('f1:Magicians') - 0.1, { dur: 0.45 }); ctx.sfx('pop', cue('f1:Magicians') - 0.05, { gain: 0.5 });
  const deck = el('div', 'abs', { left: 0, top: 0 }); world.appendChild(deck);
  const deckCards = [0, 1, 2, 3].map((k) => playingCard(deck, { faceUp: false, x: 900 + k * 3, y: 640 - k * 4, w: 100, rotate: -8 }));
  gsap.set(deck, { autoAlpha: 0 }); tl.to(deck, { autoAlpha: 1, duration: 0.25 }, cue('f1:go') - 0.1);
  const further = keyPhrase(world, 'One step *further*', { x: 960, y: 880, size: 92 });
  fx.in(tl, further, cue('f1:step') - 0.2); fx.out(tl, further, cue('f1:They') - 0.15);
  lobe.lookTo(tl, cue('f1:Magicians'), -1, -0.3);
  // the decided card leaves the deck before anyone picks
  const decided = playingCard(world, { rank: '4', suit: 'H', faceUp: false, x: 900, y: 630, w: 170, rotate: -8 });
  gsap.set(decided, { autoAlpha: 0 });
  const dAt = cue('f1:decide') - 0.25;
  tl.set(decided, { autoAlpha: 1 }, dAt);
  tl.to(decided, { x: 1010, y: 300, rotation: 0, duration: 0.5, ease: 'power3.out' }, dAt);
  decided.flip(tl, dAt + 0.45, 0.36); ctx.sfx('whoosh', dAt, { gain: 0.4 }); ctx.sfx('swish', dAt + 0.5, { gain: 0.4 });
  const glow = svgLayer(world); world.insertBefore(glow, decided);
  const gRing = svg('rect', { x: 1010 - 105, y: 300 - 135, width: 210, height: 270, rx: 20, fill: 'none', stroke: C.sun, 'stroke-width': 8 }); glow.appendChild(gRing);
  fx.draw(tl, gRing, dAt + 0.75, 0.4); ctx.sfx('ding', dAt + 0.8, { gain: 0.4 });
  const viewer = figure(world, { x: 1400, y: 600, size: 250, color: C.paper }); gsap.set(viewer, { autoAlpha: 0 });
  fx.in(tl, viewer, cue("f1:you'll") - 0.15); ctx.sfx('pop', cue("f1:you'll") - 0.1, { gain: 0.4, pitch: 3 });
  const aa = svgLayer(world); const da = arrow(aa, 1130, 320, 1380, 450, { color: C.sun, width: 9, bend: -0.2 });
  da.path.setAttribute('stroke-dasharray', '1'); fx.draw(tl, da.path, cue('f1:before') - 0.05, 0.4); fx.draw(tl, da.head, cue('f1:before') + 0.3, 0.12);
  const before = keyPhrase(world, 'Decided *before* you pick', { x: 960, y: 880, size: 92 });
  fx.in(tl, before, cue('f1:before') - 0.2); fx.out(tl, before, cue('f2') - 0.3);
  lobe.lookTo(tl, dAt, -0.6, -0.9); lobe.lookTo(tl, cue('f1:before'), -0.4, -0.6);
  const f2o = cue('f2') - 0.35;
  [decided, viewer].forEach((n) => fx.out(tl, n, f2o)); tl.to([glow, aa, deck], { autoAlpha: 0, duration: 0.2 }, f2o);

  // ------------------------------------------------------------ f2: Jay Olson, streets and college campuses
  const bd = svgLayer(scene);
  bd.append(svg('rect', { x: -200, y: 790, width: 2320, height: 400, fill: '#131A3A' }), svg('rect', { x: -200, y: 790, width: 2320, height: 6, fill: '#2A3468' }),
    svg('rect', { x: -200, y: 900, width: 2320, height: 10, fill: '#1C2550' }));
  for (let i = 0; i < 14; i++) bd.appendChild(svg('rect', { x: -100 + i * 160, y: 902, width: 80, height: 6, rx: 3, fill: '#3B4785' }));
  // city block (left)
  const blds = [[60, 330, 190], [270, 220, 160], [450, 380, 210], [680, 280, 150]];
  blds.forEach(([x, top, w], k) => {
    bd.appendChild(svg('rect', { x: x + 10, y: top + 12, width: w, height: 790 - top, fill: 'rgba(2,4,14,.35)' }));
    bd.appendChild(svg('rect', { x, y: top, width: w, height: 790 - top, fill: k % 2 ? '#1C2550' : '#232D5E' }));
    bd.appendChild(svg('rect', { x, y: top, width: 8, height: 790 - top, fill: '#2E3A78' }));
    for (let r = 0; r < 8; r++) for (let c = 0; c < Math.floor((w - 30) / 42); c++) {
      const wy = top + 30 + r * 56; if (wy > 740) continue;
      bd.appendChild(svg('rect', { x: x + 22 + c * 42, y: wy, width: 22, height: 30, rx: 4, fill: (r * 7 + c * 3 + k) % 5 === 0 ? '#8A7A3A' : '#2E3A78' }));
    }
  });
  // lamppost
  bd.append(svg('rect', { x: 905, y: 520, width: 10, height: 270, fill: '#3B4785' }), svg('path', { d: 'M910 524 Q910 498 940 498 L960 498', stroke: '#3B4785', 'stroke-width': 10, fill: 'none' }), svg('ellipse', { cx: 966, cy: 506, rx: 22, ry: 10, fill: '#8A7A3A' }));
  // campus hall (right): pediment, columns, steps, two trees
  const HX = 1180, HW = 560;
  bd.append(svg('rect', { x: HX + 10, y: 470, width: HW, height: 320, fill: 'rgba(2,4,14,.35)' }), svg('rect', { x: HX, y: 460, width: HW, height: 330, fill: '#232D5E' }),
    svg('path', { d: `M${HX - 30} 462 L${HX + HW / 2} 340 L${HX + HW + 30} 462 Z`, fill: '#2E3A78' }), svg('path', { d: `M${HX + 40} 446 L${HX + HW / 2} 368 L${HX + HW - 40} 446 Z`, fill: '#232D5E' }),
    svg('rect', { x: HX - 30, y: 462, width: HW + 60, height: 18, fill: '#3B4785' }));
  for (let i = 0; i < 6; i++) bd.append(svg('rect', { x: HX + 40 + i * 92, y: 480, width: 34, height: 270, fill: '#3B4785' }), svg('rect', { x: HX + 40 + i * 92, y: 480, width: 8, height: 270, fill: '#4D5AA6' }));
  bd.append(svg('rect', { x: HX - 20, y: 750, width: HW + 40, height: 20, fill: '#2E3A78' }), svg('rect', { x: HX - 40, y: 770, width: HW + 80, height: 20, fill: '#2A3468' }));
  for (const tx of [1110, 1800]) bd.append(svg('rect', { x: tx - 7, y: 680, width: 14, height: 110, fill: '#2A3468' }), svg('circle', { cx: tx, cy: 640, r: 62, fill: '#1C2550' }), svg('circle', { cx: tx - 14, cy: 626, r: 30, fill: '#232D5E' }));
  gsap.set(bd, { autoAlpha: 0 });
  const f2 = cue('f2');
  tl.fromTo(bd, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.6, ease: 'power3.out', immediateRender: false }, f2 - 0.3);
  ctx.sfx('whoosh', f2 - 0.3, { gain: 0.4 });
  scam.to(tl, f2 - 0.3, { scale: 1.0 }, 0.01); scam.to(tl, f2 + 0.3, { x: 1060, scale: 1.05 }, 5.6, 'power1.inOut');
  // the magician walks into the street, people walk up
  tl.to(mag, { x: 560, y: 680, scale: 220 / 330, duration: 0.8, ease: 'power3.inOut' }, f2 - 0.3);
  const olson = label(world, 'Jay Olson', { x: 560, y: 846, size: 56, color: C.cyan, cls: 't-display' });
  fx.in(tl, olson, cue('f2:Jay') - 0.15); fx.out(tl, olson, cue('f3') - 0.35);
  const walkers = [[1180, 0], [1360, 1], [1540, 2]].map(([x, k]) => { const f = figure(world, { x: 2100, y: 715, size: 150, color: k === 1 ? C.paper : '#CFC9BC' }); f.tx = x; f.k = k; return f; });
  walkers.forEach((f) => {
    const at = cue('f2:out') - 0.3 + f.k * 0.3, d = 1.4;
    tl.fromTo(f, { x: 2100 }, { x: f.tx, duration: d, ease: 'power2.out', immediateRender: false }, at);
    ctx.onFrame((t) => { const u = clamp((t - at) / d); const b = Math.abs(Math.sin((t - at) * 9)) * 10 * (1 - u) * (u > 0 ? 1 : 0); f.firstChild.nextSibling.setAttribute('transform', `translate(0 ${(-b).toFixed(2)})`); f.lastChild.setAttribute('transform', `translate(0 ${(-b).toFixed(2)})`); });
  });
  ctx.sfx('swish', cue('f2:out') - 0.2, { gain: 0.35 });
  const camp = keyPhrase(world, 'Streets and *campuses*', { x: 1190, y: 960, size: 84 });
  gsap.set(camp, { y: 900 });
  fx.in(tl, camp, cue('f2:streets') - 0.2); fx.out(tl, camp, cue('f3') - 0.3);
  lobe.lookTo(tl, f2, -1, -0.5); lobe.lookTo(tl, cue('f2:out'), -0.6, -0.3);
  const f3o = cue('f3') - 0.35;
  tl.to(bd, { autoAlpha: 0, duration: 0.35 }, f3o); [mag, ...walkers].forEach((n) => fx.out(tl, n, f3o));

  // ------------------------------------------------------------ f3-f4: the riffle as a slow-motion filmstrip
  const D = 290, K = 10, DW = 45;
  const t0 = cue('f3:flipped') - 0.05, tA = cue('f4:card') - 0.05, TD = 1.5;
  const v = (K * D - DW) / (tA - t0), vs = (2 * DW) / TD, tB = tA + TD;
  const sAt = (t) => (t <= t0 ? 0 : t <= tA ? (t - t0) * v : t <= tB ? K * D - DW + (t - tA) * vs : K * D + DW + (t - tB) * v);
  const tAt = (sv) => (sv <= 0 ? t0 : sv <= K * D - DW ? t0 + sv / v : sv <= K * D + DW ? tA + (sv - (K * D - DW)) / vs : tB + (sv - K * D - DW) / v);
  const R = ctx.rng('deck'); const RANKS = ['A', '2', '3', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', '4']; const SUITS = ['S', 'C', 'D', 'H'];
  const strip = el('div', 'abs', { left: '140px', top: '270px', width: '1640px', height: '360px', overflow: 'hidden' }); world.appendChild(strip);
  const glowT = el('div', 'abs', { width: '232px', height: '312px', borderRadius: '24px', background: 'rgba(255,210,63,.32)' }); strip.appendChild(glowT);
  const sc = [];
  let prev = '';
  for (let k = -3; k <= 18; k++) {
    let rank, suit;
    if (k === K) { rank = '4'; suit = 'H'; } else { do { rank = RANKS[Math.floor(R() * 12)]; suit = SUITS[Math.floor(R() * 4)]; } while (rank + suit === prev); }
    prev = rank + suit;
    const c = playingCard(strip, { rank, suit, x: 0, y: 180, w: 190 }); sc.push({ c, k });
  }
  const win = el('div', '', { width: '244px', height: '330px', border: `8px solid ${C.sun}`, borderRadius: '26px' }); world.appendChild(win); place(win, 960, 450);
  const stripOn = cue('f3') - 0.2, stripOff = cue('f5') - 0.3;
  ctx.onFrame((t) => {
    const s = sAt(t);
    glowT.style.opacity = '0';
    for (const { c, k } of sc) {
      const X = 960 + k * D - s, d = Math.abs(X - 960);
      if (X < -200 || X > 2100) { c.style.visibility = 'hidden'; continue; }
      c.style.visibility = 'visible';
      gsap.set(c, { x: X - 140 });
      const op = clamp((800 - d) / 160) * 0.34 + clamp((190 - d) / 60) * 0.66;
      c.style.opacity = op.toFixed(3);
      if (k === K) { gsap.set(glowT, { x: X - 140 - 116, y: 180 - 156 }); glowT.style.opacity = clamp((190 - d) / 60).toFixed(3); }
    }
  });
  gsap.set([strip, win], { autoAlpha: 0 });
  tl.to(strip, { autoAlpha: 1, duration: 0.35 }, stripOn); fx.in(tl, win, stripOn + 0.1);
  tl.to([strip, win], { autoAlpha: 0, duration: 0.3 }, stripOff);
  ctx.sfx('swish', stripOn, { gain: 0.4 });
  for (let k = 1; k <= 12; k++) if (k !== K) ctx.sfx('tick', tAt(k * D - D / 2) + 0.02, { gain: 0.18, pitch: k % 3 });
  const slow = label(world, 'SLOW MOTION', { x: 960, y: 218, size: 48, color: C.cyan, cls: 't-mono' });
  gsap.set(slow, { letterSpacing: '.2em' });
  fx.in(tl, slow, stripOn + 0.2); fx.out(tl, slow, stripOff);
  // time each card spends in the window, drawn as it happens
  const tb = svgLayer(world);
  const BK = []; let bx = 0; const PXS = 110;
  for (let k = 1; k <= 12; k++) { const a = tAt(k * D - D / 2), b = tAt(k * D + D / 2); const w = (b - a) * PXS; BK.push({ k, a, b, w, x: bx }); bx += w + 8; }
  const bx0 = 960 - (bx - 8) / 2;
  tb.appendChild(svg('rect', { x: bx0 - 14, y: 738, width: bx + 20, height: 52, rx: 14, fill: 'rgba(244,241,234,.07)' }));
  const bEls = BK.map((B) => { const r = svg('rect', { x: bx0 + B.x, y: 750, width: 0, height: 28, rx: 8, fill: B.k === K ? C.sun : '#1C9CC4' }); tb.appendChild(r); return r; });
  ctx.onFrame((t) => BK.forEach((B, i) => bEls[i].setAttribute('width', (clamp((t - B.a) / (B.b - B.a)) * B.w).toFixed(1))));
  const tos = label(world, 'Time in the window', { x: 960, y: 690, size: 48, color: C.cyan });
  gsap.set(tb, { autoAlpha: 0 }); tl.to(tb, { autoAlpha: 1, duration: 0.3 }, t0 - 0.2); fx.in(tl, tos, t0 - 0.2);
  tl.to(tb, { autoAlpha: 0, duration: 0.3 }, stripOff); fx.out(tl, tos, stripOff);
  const halfS = keyPhrase(world, 'Half a *second*', { x: 960, y: 885, size: 88 });
  fx.in(tl, halfS, cue('f3:half') - 0.15); fx.out(tl, halfS, cue('f3:asked') - 0.1);
  const anyC = keyPhrase(world, 'Choose *any* card', { x: 960, y: 885, size: 88 });
  fx.in(tl, anyC, cue('f3:choose') - 0.15); fx.out(tl, anyC, cue('f4') - 0.15);
  const longer = keyPhrase(world, 'Shown a bit *longer*', { x: 960, y: 885, size: 88 });
  fx.in(tl, longer, cue('f4:shown') - 0.15); fx.out(tl, longer, stripOff);
  tl.to(win, { scale: 1.06, duration: 0.25, ease: 'power2.out', yoyo: true, repeat: 1 }, tA + 0.1); ctx.sfx('ding', tA + 0.15, { gain: 0.4 });
  lobe.lookTo(tl, stripOn, -1, -0.6); lobe.squint(tl, tA, TD - 0.2, 0.3);

  // ------------------------------------------------------------ f5: 118 people, 98% chose that card
  const f5 = cue('f5');
  const target = playingCard(world, { rank: '4', suit: 'H', x: 1560, y: 290, w: 140 }); gsap.set(target, { autoAlpha: 0 });
  fx.in(tl, target, f5 - 0.15); ctx.sfx('pop', f5 - 0.1, { gain: 0.4 });
  const PG = []; const GXp = (c) => 170 + c * 58, GYp = (r) => 330 + r * 74;
  for (let i = 0; i < 118; i++) {
    const r = Math.floor(i / 20), c = i % 20 + (r === 5 ? 1 : 0);
    const f = figure(world, { x: GXp(c), y: GYp(r), size: 50, color: '#8D94B8' }); PG.push({ f, r, c });
    gsap.set(f, { autoAlpha: 0 });
    tl.fromTo(f, { autoAlpha: 0, scale: 0.4 }, { autoAlpha: 1, scale: 1, duration: 0.25, ease: 'back.out(2)', immediateRender: false }, cue('f5:hundred') - 0.2 + (c + r) * 0.025);
  }
  ctx.sfx('pop', cue('f5:hundred') - 0.15, { gain: 0.35 }); ctx.sfx('pop', cue('f5:hundred') + 0.15, { gain: 0.3, pitch: 3 }); ctx.sfx('pop', cue('f5:hundred') + 0.45, { gain: 0.3, pitch: 5 });
  const l118 = label(world, '118 people', { x: GXp(9.5), y: 790, size: 56, color: C.cyan, cls: 't-display' }); fx.in(tl, l118, cue('f5:eighteen') - 0.1);
  const NOT = new Set([47, 101]);
  const choseAt = cue('f5:chose') - 0.15;
  PG.forEach(({ f, r, c }, i) => {
    if (NOT.has(i)) return;
    tl.to([f.children[1], f.children[2]], { attr: { fill: C.sun }, duration: 0.2 }, choseAt + (c + r) * 0.022);
  });
  ctx.sfx('rise', choseAt - 0.2, { gain: 0.3 }); ctx.sfx('shimmer', choseAt + 0.1, { gain: 0.35 });
  const n98 = bigNumber(world, { x: 1560, y: 545, size: 220, to: 98, suffix: '%' }); gsap.set(n98, { autoAlpha: 0 });
  tl.to(n98, { autoAlpha: 1, duration: 0.2 }, cue('f5:ninety-eight') - 0.2); n98.count(tl, cue('f5:ninety-eight') - 0.2, 0.8);
  ctx.sfx('thud', cue('f5:percent'), { gain: 0.45 });
  lobe.lookTo(tl, cue('f5:hundred'), -1, -0.6); lobe.lookTo(tl, cue('f5:ninety-eight'), -0.4, -0.9); lobe.surprise(tl, cue('f5:chose'), 0.6);

  // ------------------------------------------------------------ f6: 91% said it was completely free
  PG.forEach(({ f }, i) => { if (NOT.has(i)) tl.to(f, { opacity: 0.15, duration: 0.3 }, cue('f6:those') - 0.1); });
  const f6n = cue('f6:ninety-one') - 0.35;
  tl.to(target, { x: 1440, y: 280, scale: 0.8, duration: 0.45, ease: 'power3.inOut' }, f6n);
  tl.to(n98, { x: 1650, y: 280, scale: 0.46, duration: 0.45, ease: 'power3.inOut' }, f6n);
  const n91 = bigNumber(world, { x: 1560, y: 560, size: 220, to: 91, suffix: '%' }); gsap.set(n91, { autoAlpha: 0 });
  tl.to(n91, { autoAlpha: 1, duration: 0.2 }, f6n + 0.2); n91.count(tl, f6n + 0.2, 0.8); ctx.sfx('thud', cue('f6:percent'), { gain: 0.45 });
  const freeL = label(world, 'Completely free', { x: 1560, y: 715, size: 56, color: C.paper, cls: 't-display' }); fx.in(tl, freeL, cue('f6:completely') - 0.15);
  const lit = PG.map((p, i) => i).filter((i) => !NOT.has(i));
  const R2 = ctx.rng('free'); const skip = new Set(); while (skip.size < 10) skip.add(lit[Math.floor(R2() * lit.length)]);
  const tiny = [];
  lit.forEach((i) => { if (skip.has(i)) return; const { r, c } = PG[i];
    const b = el('div', 'abs', { width: '30px', height: '21px', borderRadius: '10px', background: C.paper, boxShadow: '0 3px 0 rgba(2,4,14,.35)' }); world.appendChild(b);
    b.appendChild(el('div', 'abs', { left: '5px', top: '16px', width: 0, height: 0, borderLeft: '5px solid transparent', borderRight: '7px solid transparent', borderTop: '9px solid ' + C.paper, transform: 'none' })); place(b, GXp(c) + 10, GYp(r) - 40);
    gsap.set(b, { autoAlpha: 0 }); tl.fromTo(b, { autoAlpha: 0, scale: 0.3 }, { autoAlpha: 1, scale: 1, duration: 0.22, ease: 'back.out(2.5)', immediateRender: false }, cue('f6:said') - 0.1 + (c + r) * 0.02); tiny.push(b); });
  ctx.sfx('pop', cue('f6:said') - 0.05, { gain: 0.35 }); ctx.sfx('pop', cue('f6:said') + 0.25, { gain: 0.3, pitch: 4 });
  const bubble = el('div', 't-display', { padding: '22px 44px 14px', background: C.paper, color: C.ink, borderRadius: '40px', fontSize: '64px', whiteSpace: 'nowrap', boxShadow: '0 14px 0 rgba(2,4,14,.35), inset 3px 3px 0 #fff' }, 'I chose <span style="color:#C93A31">freely</span>');
  const tail = svg('svg', { width: 60, height: 40, viewBox: '0 0 60 40', style: 'position:absolute;left:90px;bottom:-34px;overflow:visible' }); tail.appendChild(svg('path', { d: 'M0 0 L60 0 L8 40 Z', fill: C.paper })); bubble.appendChild(tail);
  world.appendChild(bubble); place(bubble, 700, 178);
  fx.in(tl, bubble, cue('f6:choice') - 0.2); ctx.sfx('swish', cue('f6:choice') - 0.2, { gain: 0.4 });
  lobe.lookTo(tl, f6n, -0.6, -0.9); lobe.lookTo(tl, cue('f6:choice'), -1, -0.9);
  const f7o = cue('f7') - 0.35;
  PG.forEach(({ f }) => tl.to(f, { autoAlpha: 0, duration: 0.2 }, f7o)); tiny.forEach((b) => tl.to(b, { autoAlpha: 0, duration: 0.2 }, f7o));
  [bubble, n98, n91, freeL, l118].forEach((n) => fx.out(tl, n, f7o));

  // ------------------------------------------------------------ f7: the eyes first, the feeling of choosing later
  const f7 = cue('f7');
  tl.to(target, { x: 1000, y: 400, scale: 1.45, duration: 0.6, ease: 'power3.inOut' }, f7o);
  const eye = eyeIcon(world, { x: 400, y: 400, w: 280 }); gsap.set(eye, { autoAlpha: 0 }); fx.in(tl, eye, cue('f7:eyes') - 0.2); ctx.sfx('pop', cue('f7:eyes') - 0.15, { gain: 0.4 });
  const sight = svgLayer(world);
  const sl = svg('path', { d: 'M560 400 L880 400', stroke: C.sun, 'stroke-width': 10, 'stroke-linecap': 'round', 'stroke-dasharray': '2 26', fill: 'none' }); sight.appendChild(sl);
  gsap.set(sl, { opacity: 0 }); tl.to(sl, { opacity: 1, duration: 0.3 }, cue('f7:caught') - 0.1);
  tl.fromTo(sl, { attr: { 'stroke-dashoffset': 0 } }, { attr: { 'stroke-dashoffset': -280 }, duration: 7, ease: 'none', immediateRender: false }, cue('f7:caught') - 0.1);
  const hold = svg('rect', { x: 1000 - 116, y: 400 - 152, width: 232, height: 304, rx: 22, fill: 'none', stroke: C.sun, 'stroke-width': 9 }); sight.appendChild(hold);
  fx.draw(tl, hold, cue('f7:card') - 0.1, 1.6); ctx.sfx('rise', cue('f7:card') - 0.1, { gain: 0.25 });
  // a little timeline: eyes first, the choice feeling second
  const TLX0 = 420, TLX1 = 1500, TLY = 690;
  const tlg = svgLayer(world);
  tlg.append(svg('rect', { x: TLX0, y: TLY - 4, width: TLX1 - TLX0, height: 8, rx: 4, fill: C.line }));
  const cursor = svg('circle', { cx: TLX0, cy: TLY, r: 10, fill: C.paper }); const trail = svg('rect', { x: TLX0, y: TLY - 4, width: 0, height: 8, rx: 4, fill: 'rgba(244,241,234,.5)' });
  tlg.append(trail, cursor);
  const tl0 = cue('f7:eyes') - 0.1, tl1 = cue('f7:credit') + 0.3;
  ctx.onFrame((t) => { const u = clamp((t - tl0) / (tl1 - tl0)); const x = TLX0 + u * (TLX1 - TLX0); cursor.setAttribute('cx', x.toFixed(1)); trail.setAttribute('width', (x - TLX0).toFixed(1)); });
  gsap.set(tlg, { autoAlpha: 0 }); tl.to(tlg, { autoAlpha: 1, duration: 0.3 }, tl0 - 0.2);
  const xAt = (t) => TLX0 + clamp((t - tl0) / (tl1 - tl0)) * (TLX1 - TLX0);
  const mk1 = svg('circle', { cx: xAt(cue('f7:caught')), cy: TLY, r: 18, fill: C.sun }); tlg.appendChild(mk1);
  const mk2 = svg('circle', { cx: xAt(cue('f7:sense')), cy: TLY, r: 18, fill: C.coral }); tlg.appendChild(mk2);
  [mk1, mk2].forEach((m) => { m.style.transformBox = 'fill-box'; m.style.transformOrigin = '50% 50%'; gsap.set(m, { scale: 0 }); });
  tl.to(mk1, { scale: 1, duration: 0.3, ease: 'back.out(3)' }, cue('f7:caught'));
  tl.to(mk2, { scale: 1, duration: 0.3, ease: 'back.out(3)' }, cue('f7:sense'));
  const lEyes = label(world, 'Eyes', { x: xAt(cue('f7:caught')), y: 755, size: 52, color: C.sun, cls: 't-display' }); fx.in(tl, lEyes, cue('f7:caught'));
  const lFeel = label(world, 'Feeling of choice', { x: xAt(cue('f7:sense')), y: 755, size: 52, color: C.coral, cls: 't-display' }); fx.in(tl, lFeel, cue('f7:sense') + 0.05);
  ctx.sfx('tick', cue('f7:caught'), { gain: 0.45 }); ctx.sfx('tick', cue('f7:sense'), { gain: 0.45, pitch: 4 });
  const all = keyPhrase(world, "That's *all*", { x: 960, y: 885, size: 92 });
  fx.in(tl, all, cue("f7:That's") - 0.15); fx.out(tl, all, cue('f7:Then') - 0.15);
  // the badge arrives late and sits on the card
  const badge = stamp(world, 'I chose', { x: 1215, y: 238, size: 76, color: C.coral, rotate: -9 });
  gsap.set(badge, { autoAlpha: 0, backgroundColor: '#131A3A' });
  const bAt = cue('f7:showed') - 0.1;
  tl.fromTo(badge, { autoAlpha: 1, x: 2150 }, { x: 1215, duration: 0.55, ease: 'power3.out', immediateRender: false }, bAt);
  ctx.sfx('whoosh', bAt, { gain: 0.45 }); ctx.sfx('thud', bAt + 0.5, { gain: 0.5 });
  fx.pulse(tl, badge, cue('f7:credit') - 0.1, { scale: 1.12, dur: 0.36 });
  const credit = keyPhrase(world, 'Took the *credit*', { x: 960, y: 885, size: 92 });
  fx.in(tl, credit, cue('f7:took') - 0.15); fx.out(tl, credit, cue('f8') - 0.15);
  lobe.lookTo(tl, cue('f7:eyes'), -1, -0.7); lobe.lookTo(tl, cue('f7:card'), -0.7, -0.8); lobe.lookTo(tl, bAt, -0.2, -0.9); lobe.squint(tl, cue('f7:credit'), 0.6, 0.35);

  // ------------------------------------------------------------ f8: remember that; the next two reads are about thinking
  const rem = keyPhrase(world, 'Remember *that*', { x: 960, y: 885, size: 92 });
  fx.in(tl, rem, cue('f8:Remember') - 0.1); fx.out(tl, rem, cue('f8:Because') - 0.1);
  fx.pulse(tl, target, cue('f8:Remember'), { scale: 1.05, dur: 0.36 });
  // the next two reads: slots 4 and 5 of the tally nudge
  tl.to(reads.dots.slice(3, 5), { scale: 1.45, background: 'rgba(255,210,63,.45)', duration: 0.2, ease: 'power2.out', yoyo: true, repeat: 1, stagger: 0.15 }, cue('f8:two') - 0.05);
  ctx.sfx('tick', cue('f8:two'), { gain: 0.4 }); ctx.sfx('tick', cue('f8:two') + 0.15, { gain: 0.4, pitch: 3 });
  const sweepAt = cue('f8:cards') - 0.1;
  [target, badge, eye, lEyes, lFeel].forEach((n, i) => tl.to(n, { x: '-=1700', duration: 0.5, ease: 'power3.in' }, sweepAt + i * 0.03));
  tl.to([sight, tlg], { x: -1700, duration: 0.5, ease: 'power3.in' }, sweepAt);
  ctx.sfx('whoosh', sweepAt, { gain: 0.5 });
  const notCards = keyPhrase(world, 'Not about *cards*', { x: 960, y: 885, size: 92 });
  fx.in(tl, notCards, cue("f8:aren't") - 0.15); fx.out(tl, notCards, cue("f8:They're") - 0.15);
  tl.to(lobe, { x: 860, y: 470, scale: 0.9, duration: 0.7, ease: 'power3.inOut' }, sweepAt + 0.1);
  // a thought bubble with a lightbulb
  const tb2 = svgLayer(world);
  [[1080, 380, 14], [1130, 335, 20], [1195, 295, 26]].forEach(([x, y, r], i) => { const c = svg('circle', { cx: x, cy: y, r, fill: C.ink3 }); tb2.appendChild(c); gsap.set(c, { opacity: 0 }); tl.to(c, { opacity: 1, duration: 0.15 }, cue('f8:thinking') - 0.4 + i * 0.08); });
  const think = card(world, { x: 1420, y: 300, w: 330, h: 250, fill: C.ink3, rim: 'rgba(120,140,255,.35)', radius: 125 });
  const bulb = svg('svg', { width: 160, height: 200, viewBox: '-80 -100 160 200', style: 'position:absolute;left:85px;top:25px;overflow:visible' });
  bulb.append(svg('circle', { cx: 4, cy: -18, r: 58, fill: '#D9A514' }), svg('circle', { cx: 0, cy: -22, r: 58, fill: C.sun }), svg('path', { d: 'M-34 -46 A40 40 0 0 1 -6 -66', stroke: '#FFE38A', 'stroke-width': 9, fill: 'none', 'stroke-linecap': 'round' }),
    svg('rect', { x: -26, y: 34, width: 52, height: 16, rx: 5, fill: C.paper }), svg('rect', { x: -26, y: 54, width: 52, height: 16, rx: 5, fill: '#CFC9BC' }), svg('rect', { x: -14, y: 72, width: 28, height: 10, rx: 4, fill: '#8D94B8' }),
    svg('path', { d: 'M-14 -20 L-4 10 L4 -14 L14 10', stroke: '#D9A514', 'stroke-width': 6, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
  think.appendChild(bulb);
  fx.in(tl, think, cue('f8:thinking') - 0.2); ctx.sfx('ding', cue('f8:thinking'), { gain: 0.45 });
  const thinkK = keyPhrase(world, 'About *thinking*', { x: 960, y: 885, size: 92 });
  fx.in(tl, thinkK, cue("f8:They're") - 0.1); fx.out(tl, thinkK, cue('f8:almost') - 0.2);
  lobe.lookTo(tl, cue('f8:thinking') - 0.3, 0.9, -0.9); lobe.squint(tl, cue('f8:thinking') + 0.2, 0.7, 0.3);
  // almost everyone
  const crowd = [];
  for (let i = 0; i < 10; i++) { const x = 230 + i * 162; const f = figure(world, { x, y: 735, size: 105, color: i % 3 === 1 ? '#CFC9BC' : C.paper }); gsap.set(f, { autoAlpha: 0 }); fx.in(tl, f, cue('f8:work') - 0.1 + Math.abs(i - 4.5) * 0.06, { dur: 0.3 }); crowd.push(f); }
  world.insertBefore(lobe, null);
  ctx.sfx('pop', cue('f8:work'), { gain: 0.35 }); ctx.sfx('pop', cue('f8:work') + 0.2, { gain: 0.3, pitch: 4 });
  const every = keyPhrase(world, 'Almost *everyone*', { x: 960, y: 885, size: 92 });
  fx.in(tl, every, cue('f8:almost') - 0.15);
  lobe.lookTo(tl, cue('f8:work'), 0, 0.3); lobe.surprise(tl, cue('f8:everyone'), 0.6);
}
