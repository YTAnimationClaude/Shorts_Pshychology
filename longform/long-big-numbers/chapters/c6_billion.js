// Chapter 6: why a brain is built like this, the birds, the answer (one billion seconds), the ending.
// b1: Lobe asks why; ONE LEADING IDEA; 2 lions or 4, 5 berries or 10. b2: 2 -> 3 lions (big) vs 300 -> 301 berries
// (tiny); a ratio scale (small numbers get room, big ones squashed). b3: writing, money, science; the number line with
// the three word-rungs evenly spaced (coral) vs their true places (sun). b3b: the bird survey ($80, $78, $88).
// b4: the question card returns, a think ring in the silence. b5: 31 YEARS 8 MONTHS on a lifeline with a cake.
// b6: far off either way; no ruler; 1,000 -> 1,000,000 -> 1,000,000,000, true scale (sun) vs one more step (coral).
// b7: a pawn walks past the marker (32); an ordinary day; Lobe looks up. b8: c1 frame 0 again; the sun pin drops;
// the coral "?" keeps bobbing in the middle.
import { C, el, svg } from '/engine/js/core.js';
import { background, headline, label, keyPhrase, card, figure, Lobe, fx, svgLayer, arrow, stamp, thinkRing, rings } from '/engine/js/kit.js';
import { LINE, X_MILLION, numberLine, pin, askPin, bobPin, millionPin } from './lib/line.js';

const OCH = '#D9A514', SUNL = '#FFE38A';

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx);
  const world = ctx.layer('world', 10), top = ctx.layer('top', 14), ui = ctx.layer('ui', 20);
  for (const l of [world, top, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);
  const B = {}; for (const b of ['b1', 'b2', 'b3', 'b3b', 'b4', 'b5', 'b6', 'b7', 'b8']) B[b] = cue(b);
  const kp = (text, a, b, { y = 250, size = 100, x = 960 } = {}) => { const n = keyPhrase(top, text, { x, y, size }); fx.in(tl, n, a); if (b != null) fx.out(tl, n, b); return n; };
  const lab = (text, x, y, a, b, { color = C.cyan, size = 52, cls = 't-body' } = {}) => { const n = label(top, text, { x, y, size, color, cls }); fx.in(tl, n, a); if (b != null) fx.out(tl, n, b); return n; };
  const grp = () => { const g = el('div', 'layer'); world.appendChild(g); return g; };

  // ---------------------------------------------------------------- small flat icons
  const lion = (parent, x, y, s = 1) => {
    const o = svg('g'), g = svg('g', { transform: `translate(${x} ${y}) scale(${s})` }); o.appendChild(g);
    g.appendChild(svg('ellipse', { cx: 6, cy: 74, rx: 58, ry: 9, fill: 'rgba(2,4,14,.4)' }));
    for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; g.appendChild(svg('circle', { cx: 54 * Math.cos(a), cy: 54 * Math.sin(a), r: 20, fill: OCH })); }
    g.appendChild(svg('circle', { r: 56, fill: OCH }));
    for (const sx of [-1, 1]) { g.appendChild(svg('circle', { cx: 32 * sx, cy: -36, r: 13, fill: C.sun })); g.appendChild(svg('circle', { cx: 32 * sx, cy: -36, r: 6, fill: OCH })); }
    g.appendChild(svg('circle', { r: 42, fill: C.sun }));
    g.appendChild(svg('ellipse', { cx: 0, cy: 16, rx: 21, ry: 14, fill: SUNL }));
    g.appendChild(svg('path', { d: 'M-8 6 L8 6 L0 15 Z', fill: C.ink }));
    for (const sx of [-1, 1]) g.appendChild(svg('circle', { cx: 15 * sx, cy: -8, r: 5.5, fill: C.ink }));
    parent.appendChild(o); return o;
  };
  const berry = (parent, x, y, s = 1, fill = C.coral) => {
    const g = svg('g', { transform: `translate(${x} ${y}) scale(${s})` });
    g.appendChild(svg('circle', { cx: 3, cy: 5, r: 22, fill: 'rgba(2,4,14,.35)' }));
    g.appendChild(svg('circle', { r: 22, fill }));
    g.appendChild(svg('circle', { cx: -7, cy: -7, r: 6, fill: '#FF8F85' }));
    g.appendChild(svg('rect', { x: -2, y: -32, width: 4, height: 12, rx: 2, fill: OCH }));
    parent.appendChild(g); return g;
  };
  const bird = (parent, x, y, s = 1, color = C.paper) => {
    const g = svg('path', { d: 'M-22 2 Q-11 -12 0 2 Q11 -12 22 2', transform: `translate(${x} ${y}) scale(${s})`, fill: 'none', stroke: color, 'stroke-width': 5.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
    parent.appendChild(g); return g;
  };

  // ================================================================ b1: why? one leading idea; lions, berries
  const lobe = Lobe(world, { x: 1500, y: 640, size: 300 }); lobe.idle(ctx, { amp: 7 }); lobe.look(-0.5, -0.8);
  fx.in(tl, lobe, 0.1); lobe.blink(tl, cue('b1:built')); lobe.lookTo(tl, cue('b1:this'), -0.9, -0.3); fx.out(tl, lobe, cue('b1:One') - 0.2);
  const why = headline(top, 'Why build\na brain\n*like* *this*?', { x: 700, y: 520, size: 140, width: 1000, align: 'left' });
  fx.words(tl, why, B.b1 + 0.1, { stagger: 0.08 }); fx.out(tl, why, cue('b1:One') - 0.25);
  const idea = lab('ONE LEADING IDEA', 960, 140, cue('b1:One') - 0.1, cue('b3:Your') - 0.3, { cls: 't-mono', size: 52 });
  ctx.sfx('pop', cue('b1:One') - 0.05, { gain: 0.4 });
  // savanna strip
  const sav = svgLayer(grp());
  const ground = svg('g', {}, [
    svg('rect', { x: 0, y: 740, width: 1920, height: 340, fill: 'rgba(217,165,20,.16)' }),
    svg('rect', { x: 0, y: 736, width: 1920, height: 8, fill: 'rgba(255,227,138,.28)' }),
  ]);
  sav.appendChild(ground); gsap.set(ground, { autoAlpha: 0 });
  tl.to(ground, { autoAlpha: 1, duration: 0.5 }, cue('b1:for') - 0.2); tl.to(ground, { autoAlpha: 0, duration: 0.4 }, B.b2 - 0.3);
  kp('Small numbers *mattered*', cue('b1:numbers') - 0.15, cue('b1:Two') - 0.3, { y: 520, size: 110 });
  const gL = svgLayer(grp()), gR = svgLayer(grp());
  const L2 = [lion(gL, 470, 610), lion(gL, 650, 610)];
  const L4 = [lion(gR, 1170, 610), lion(gR, 1310, 590, 0.95), lion(gR, 1450, 610), lion(gR, 1590, 590, 0.95)];
  [...L2, ...L4].forEach((n, i) => { gsap.set(n, { autoAlpha: 0 }); const at = (i < 2 ? cue('b1:Two') : cue('b1:four')) - 0.15 + (i % 4) * 0.06; tl.fromTo(n, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.3, ease: 'back.out(2)', immediateRender: false }, at); });
  ctx.sfx('pop', cue('b1:Two') - 0.1, { gain: 0.4 }); ctx.sfx('pop', cue('b1:four') - 0.1, { gain: 0.4, pitch: 3 });
  const n2 = lab('2', 560, 830, cue('b1:Two') - 0.05, cue('b1:Five') - 0.3, { cls: 't-display', size: 110 });
  const orL = lab('OR', 960, 600, cue('b1:or') - 0.1, B.b2 - 0.3, { color: 'rgba(244,241,234,.7)', size: 56 });
  const n4 = lab('4', 1380, 830, cue('b1:four') - 0.05, cue('b1:Five') - 0.3, { cls: 't-display', size: 110 });
  for (const n of [...L2, ...L4]) tl.to(n, { autoAlpha: 0, duration: 0.25 }, cue('b1:Five') - 0.35);
  const bL = svgLayer(grp()), bR = svgLayer(grp());
  const B5 = [0, 1, 2, 3, 4].map((i) => berry(bL, 420 + i * 72, 600 + (i % 2) * 30));
  const B10 = Array.from({ length: 10 }, (_, i) => berry(bR, 1150 + (i % 5) * 76, 570 + Math.floor(i / 5) * 70 + (i % 2) * 14));
  [...B5, ...B10].forEach((n, i) => { gsap.set(n, { autoAlpha: 0 }); const at = (i < 5 ? cue('b1:Five') : cue('b1:ten')) - 0.15 + (i < 5 ? i : i - 5) * 0.035; tl.fromTo(n, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2, immediateRender: false }, at); tl.to(n, { autoAlpha: 0, duration: 0.25 }, B.b2 - 0.3); });
  ctx.sfx('pop', cue('b1:Five') - 0.1, { gain: 0.35, pitch: 5 }); ctx.sfx('pop', cue('b1:ten') - 0.1, { gain: 0.35, pitch: 7 });
  lab('5', 560, 830, cue('b1:Five') - 0.05, B.b2 - 0.3, { cls: 't-display', size: 110 });
  lab('10', 1380, 830, cue('b1:ten') - 0.05, B.b2 - 0.3, { cls: 't-display', size: 110 });

  // ================================================================ b2: ratio; 2 -> 3 lions vs 300 -> 301 berries; ratio scale
  kp('A *ratio* is what you need', cue('b2:ratio') - 0.2, cue('b2:One') - 0.3, { y: 540, size: 110 });
  const pL = grp(), pR = grp();
  const cL = card(pL, { x: 560, y: 560, w: 720, h: 420, fill: C.ink3, rim: 'rgba(120,140,255,.35)' });
  const cR = card(pR, { x: 1360, y: 560, w: 720, h: 420, fill: C.ink3, rim: 'rgba(120,140,255,.35)' });
  const sL = svgLayer(pL), sR = svgLayer(pR);
  lion(sL, 390, 520, 0.9); lion(sL, 560, 520, 0.9); const l3 = lion(sL, 730, 520, 0.9);
  gsap.set(l3, { autoAlpha: 0 });
  fx.in(tl, pL, cue('b2:One') - 0.15);
  tl.fromTo(l3, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.35, ease: 'back.out(2.2)', immediateRender: false }, cue('b2:lion') - 0.1);
  ctx.sfx('pop', cue('b2:lion') - 0.05, { gain: 0.5 });
  const t23 = label(pL, '2 → 3 LIONS', { x: 560, y: 690, size: 72, color: C.mint, cls: 't-display' });
  fx.in(tl, t23, cue('b2:lot') - 0.15); ctx.sfx('ding', cue('b2:lot'), { gain: 0.4 });
  // 300 berries (tiny dots) + 1
  const R = ctx.rng('berries300'); const pts = [];
  let gd = 0; while (pts.length < 300 && gd++ < 20000) { const x = 1050 + R() * 620, y = 400 + R() * 230; if (pts.every(([a, b]) => (a - x) ** 2 + (b - y) ** 2 > 196)) pts.push([x, y]); }
  if (pts.length !== 300) throw new Error('300 berries: got ' + pts.length);
  const bg = svg('g', {}); for (const [x, y] of pts) bg.appendChild(svg('circle', { cx: x, cy: y, r: 6.5, fill: C.coral, opacity: 0.85 })); sR.appendChild(bg);
  const one = svg('circle', { cx: 1640, cy: 520, r: 6.5, fill: '#FF8F85' }); sR.appendChild(one); gsap.set(one, { autoAlpha: 0 });
  fx.in(tl, pR, cue('b2:One#2') - 0.15);
  tl.to(one, { autoAlpha: 1, duration: 0.2 }, cue('b2:berry') - 0.1);
  const t300 = label(pR, '300 → 301 BERRIES', { x: 1360, y: 690, size: 72, color: 'rgba(244,241,234,.45)', cls: 't-display' });
  fx.in(tl, t300, cue('b2:hardly') - 0.1); ctx.sfx('tick', cue('b2:hundred'), { gain: 0.3 });
  fx.out(tl, pL, cue('b2:ratio#2') - 0.4); fx.out(tl, pR, cue('b2:ratio#2') - 0.35);
  // the ratio scale: ticks for 1..10 move from even spacing to log spacing; the right end squashes
  const rs = grp(); const rsv = svgLayer(rs);
  const RY = 600, RX0 = 260, RX1 = 1660, RL = RX1 - RX0;
  rsv.appendChild(svg('rect', { x: RX0 + 6, y: RY + 6, width: RL, height: 16, rx: 8, fill: 'rgba(2,4,14,.4)' }));
  rsv.appendChild(svg('rect', { x: RX0, y: RY - 7, width: RL, height: 14, rx: 7, fill: 'rgba(244,241,234,.86)' }));
  const ticks = []; const TK = { p: 0, hot: 0 };
  for (let n = 1; n <= 10; n++) { const t = svg('rect', { x: 0, y: RY - 34, width: 8, height: 68, rx: 4, fill: C.sun }); rsv.appendChild(t); ticks.push(t); }
  const placeTicks = () => ticks.forEach((t, i) => {
    const n = i + 1, lin = (n - 1) / 9, lg = Math.log10(n);
    const x = RX0 + RL * (lin + (lg - lin) * TK.p);
    t.setAttribute('x', (x - 4).toFixed(1));
    t.setAttribute('fill', n >= 6 && TK.hot > 0.5 ? C.coral : C.sun);
  });
  placeTicks();
  const sqz = svg('g', { opacity: 0 }, [
    svg('path', { d: `M1450 470 L1530 470 M1514 452 L1532 470 L1514 488`, stroke: C.coral, 'stroke-width': 9, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }),
    svg('path', { d: `M1790 470 L1710 470 M1726 452 L1708 470 L1726 488`, stroke: C.coral, 'stroke-width': 9, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }),
  ]);
  rsv.appendChild(sqz);
  fx.in(tl, rs, cue('b2:ratio#2') - 0.2, { y: 0 }); ctx.sfx('swish', cue('b2:ratio#2') - 0.2, { gain: 0.35 });
  tl.to(TK, { p: 1, duration: 1.1, ease: 'power3.inOut', onUpdate: placeTicks }, cue('b2:gives') - 0.1);
  tl.to(TK, { hot: 1, duration: 0.01, onUpdate: placeTicks }, cue('b2:squashes') - 0.1);
  tl.to(sqz, { opacity: 1, duration: 0.25 }, cue('b2:squashes') - 0.1);
  ctx.sfx('wipe', cue('b2:gives'), { gain: 0.3 }); ctx.sfx('thud', cue('b2:squashes'), { gain: 0.35 });
  lab('SMALL', RX0 + 40, RY + 90, cue('b2:ratio#2') - 0.05, B.b3 - 0.3);
  lab('BIG', RX1 - 20, RY + 90, cue('b2:ratio#2') + 0.05, B.b3 - 0.3);
  kp('Small numbers get *room*', cue('b2:room') - 0.3, cue('b2:squashes') - 0.25, { y: 330, size: 96 });
  kp('Big ones get _squashed_', cue('b2:squashes') - 0.15, B.b3 - 0.3, { y: 330, size: 96 });
  fx.out(tl, rs, B.b3 - 0.3);

  // ================================================================ b3: new; words, not a feel; word-rungs vs true places
  const nw = headline(top, 'Millions and billions\nare *new*', { x: 960, y: 340, size: 120, width: 1700 });
  fx.words(tl, nw, B.b3 - 0.05, { stagger: 0.08 }); fx.out(tl, nw, cue('b3:Your') - 0.3);
  const icons = grp(); const isv = svgLayer(icons);
  // scroll
  const scroll = svg('g', { transform: 'translate(500 640)' }, [
    svg('rect', { x: -100, y: -112, width: 200, height: 230, rx: 10, fill: 'rgba(2,4,14,.35)', transform: 'translate(10 12)' }),
    svg('rect', { x: -100, y: -112, width: 200, height: 230, rx: 10, fill: C.paper }),
    svg('rect', { x: -116, y: -128, width: 232, height: 34, rx: 17, fill: '#CFC9BC' }),
    svg('rect', { x: -116, y: 100, width: 232, height: 34, rx: 17, fill: '#CFC9BC' }),
    ...[0, 1, 2, 3].map((i) => svg('rect', { x: -66, y: -68 + i * 40, width: i === 3 ? 80 : 132, height: 10, rx: 5, fill: '#8D94B8' })),
  ]);
  const coin = svg('g', { transform: 'translate(960 640)' }, [
    svg('circle', { cx: 10, cy: 12, r: 110, fill: 'rgba(2,4,14,.35)' }),
    svg('circle', { r: 110, fill: OCH }), svg('circle', { cx: -6, cy: -6, r: 104, fill: C.sun }),
    svg('circle', { cx: -6, cy: -6, r: 74, fill: 'none', stroke: OCH, 'stroke-width': 10 }),
  ]);
  const flask = svg('g', { transform: 'translate(1420 640)' }, [
    svg('path', { d: 'M-36 -120 L36 -120 L36 -40 L104 96 Q110 118 88 118 L-88 118 Q-110 118 -104 96 L-36 -40 Z', fill: 'rgba(2,4,14,.35)', transform: 'translate(10 12)' }),
    svg('path', { d: 'M-36 -120 L36 -120 L36 -40 L104 96 Q110 118 88 118 L-88 118 Q-110 118 -104 96 L-36 -40 Z', fill: 'rgba(163,239,255,.3)' }),
    svg('path', { d: 'M-70 30 L70 30 L104 96 Q110 118 88 118 L-88 118 Q-110 118 -104 96 Z', fill: C.cyan }),
    svg('rect', { x: -50, y: -134, width: 100, height: 22, rx: 11, fill: '#A3EFFF' }),
  ]);
  for (const n of [scroll, coin, flask]) { const w = svg('g'); w.appendChild(n); isv.appendChild(w); }
  for (const [n0, w, x] of [[scroll, 'b3:writing', 500], [coin, 'b3:money', 960], [flask, 'b3:science', 1420]]) {
    const n = n0.parentNode;
    gsap.set(n, { autoAlpha: 0 });
    tl.fromTo(n, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.35, ease: 'back.out(2)', immediateRender: false }, cue(w) - 0.2);
    ctx.sfx('pop', cue(w) - 0.15, { gain: 0.4 });
  }
  lab('WRITING', 500, 850, cue('b3:writing') - 0.1, cue('b3:Your') - 0.3);
  lab('MONEY', 960, 850, cue('b3:money') - 0.1, cue('b3:Your') - 0.3);
  lab('SCIENCE', 1420, 850, cue('b3:science') - 0.1, cue('b3:Your') - 0.3);
  fx.out(tl, icons, cue('b3:Your') - 0.3);
  kp('*Words*, not a feel', cue('b3:words') - 0.2, B.b3b - 0.3, { y: 200, size: 110 });
  // the number line with the three word-rungs, evenly spaced (how it feels)
  const nl = numberLine(grp());
  fx.in(tl, nl.root, cue('b3:words#2') - 0.6, { y: 0, from: 0.96 });
  const rsvg = svgLayer(nl.root);
  const RUNG = [['THOUSAND', 330], ['MILLION', 960], ['BILLION', 1590]];
  RUNG.forEach(([w, x], i) => {
    const tk = svg('rect', { x: x - 5, y: 470, width: 10, height: 84, rx: 5, fill: C.coral }); rsvg.appendChild(tk);
    const t = label(nl.root, w, { x, y: 430, size: 76, color: C.coral, cls: 't-display' });
    const at = cue('b3:words#2') - 0.2 + i * 0.22;
    gsap.set(tk, { autoAlpha: 0 });
    tl.fromTo(tk, { autoAlpha: 0, y: -30 }, { autoAlpha: 1, y: 0, duration: 0.3, ease: 'back.out(2)', immediateRender: false }, at);
    fx.in(tl, t, at);
    ctx.sfx('pop', at + 0.05, { gain: 0.35, pitch: i * 2 });
    tl.to(t, { scale: 1.12, duration: 0.16, yoyo: true, repeat: 1 }, cue('b3:feel#2') - 0.1 + i * 0.12);
  });
  // their true places (sun): thousand and million both at the left end, billion at the right end
  const tp1 = pin(nl.root, { x: LINE.x0 + 6, tipY: LINE.y + 9, color: C.sun, shade: SUNL, size: 30 });
  const tp2 = pin(nl.root, { x: LINE.x1, tipY: LINE.y + 9, color: C.sun, shade: SUNL, size: 30 });
  // flip them so they point UP onto the bar from below
  for (const p of [tp1, tp2]) gsap.set(p, { y: LINE.y + 9, rotation: 180, transformOrigin: '50% 50%', autoAlpha: 0 });
  const tpL = label(nl.root, 'THOUSAND, MILLION', { x: 96, y: 730, size: 52, color: C.sun }); gsap.set(tpL, { xPercent: 0 });
  const tpR = label(nl.root, 'BILLION', { x: 1790, y: 730, size: 52, color: C.sun }); gsap.set(tpR, { xPercent: -100 });
  gsap.set([tpL, tpR], { autoAlpha: 0 });
  const TT = cue('b3:even') - 0.1;
  tl.to(nl.labL, { autoAlpha: 0, duration: 0.2 }, TT - 0.2); tl.to(nl.labR, { autoAlpha: 0, duration: 0.2 }, TT - 0.2);
  for (const p of [tp1, tp2]) tl.to(p, { autoAlpha: 1, duration: 0.25 }, TT);
  fx.in(tl, tpL, TT + 0.05); fx.in(tl, tpR, TT + 0.2); ctx.sfx('ding', TT + 0.1, { gain: 0.4 });
  const arr = svgLayer(nl.root);
  const ar = arrow(arr, 330, 830, 1590, 830, { color: C.sun, width: 9, bend: 0 }); gsap.set(ar, { autoAlpha: 0 });
  const x1k = label(nl.root, '×1,000', { x: 960, y: 790, size: 72, color: C.sun, cls: 't-display' }); gsap.set(x1k, { autoAlpha: 0 });
  tl.to(ar, { autoAlpha: 1, duration: 0.01 }, cue('b3:thousand') - 0.25); fx.draw(tl, ar.path, cue('b3:thousand') - 0.25, 0.45);
  fx.in(tl, x1k, cue('b3:times') - 0.25); ctx.sfx('whoosh', cue('b3:thousand') - 0.2, { gain: 0.35 });
  fx.out(tl, nl.root, B.b3b - 0.3, { y: 0 });

  // ================================================================ b3b: the bird survey
  const fam = lab('ONE FAMOUS SURVEY', 960, 140, cue('b3b:famous') - 0.15, cue('b3b:hundred#2') - 0.35, { cls: 't-mono', size: 52 });
  ctx.sfx('pop', cue('b3b:famous') - 0.1, { gain: 0.35 });
  const pond = grp(); const psv = svgLayer(pond);
  psv.appendChild(svg('ellipse', { cx: 970, cy: 700, rx: 520, ry: 120, fill: 'rgba(2,4,14,.45)' }));
  psv.appendChild(svg('ellipse', { cx: 960, cy: 690, rx: 520, ry: 120, fill: '#0B0D18' }));
  psv.appendChild(svg('ellipse', { cx: 880, cy: 670, rx: 260, ry: 36, fill: 'none', stroke: 'rgba(139,123,255,.45)', 'stroke-width': 8 }));
  psv.appendChild(svg('ellipse', { cx: 1080, cy: 715, rx: 170, ry: 22, fill: 'none', stroke: 'rgba(61,220,255,.35)', 'stroke-width': 7 }));
  const pondBirds = [[760, 430, 1.6], [960, 380, 1.9], [1160, 440, 1.5]].map(([x, y, s]) => bird(psv, x, y, s));
  fx.in(tl, pond, cue('b3b:people') - 0.2, { y: 0 });
  lab('OIL POND', 960, 870, cue('b3b:oil') - 0.15, cue('b3b:For') - 0.3);
  const pq = label(pond, 'PAY TO SAVE THEM?', { x: 960, y: 270, size: 64, color: C.paper, cls: 't-display' });
  fx.in(tl, pq, cue('b3b:pay') - 0.15);
  fx.out(tl, pond, cue('b3b:For') - 0.3, { y: 0 });
  const CARDS = [
    { x: 400, t: '2,000 BIRDS', n: 3, a: 'b3b:two', ans: '$80', aw: 'b3b:eighty' },
    { x: 960, t: '20,000 BIRDS', n: 14, a: 'b3b:twenty', ans: '$78', aw: 'b3b:seventy' },
    { x: 1520, t: '200,000 BIRDS', n: 70, a: 'b3b:two#2', ans: '$88', aw: 'b3b:eighty#2' },
  ];
  const cardsG = grp(); const ansNodes = [];
  CARDS.forEach((c, i) => {
    const cd = card(cardsG, { x: c.x, y: 560, w: 480, h: 440, fill: C.ink3, rim: 'rgba(120,140,255,.35)' });
    cd.appendChild(el('div', 't-display abs', { left: 0, top: '30px', width: '480px', textAlign: 'center', fontSize: '60px', color: C.paper }, c.t));
    const s = svgLayer(cd, { w: 480, h: 440 });
    const r = ctx.rng('flock' + i); const placed = [];
    const sc = c.n <= 3 ? 1.5 : c.n <= 14 ? 1.05 : 0.62;
    let guard = 0;
    while (placed.length < c.n && guard++ < 5000) {
      const x = 50 + r() * 380, y = 140 + r() * 250, d = 58 * sc;
      if (placed.every(([a, b]) => (a - x) ** 2 + ((b - y) * 1.6) ** 2 > d * d)) placed.push([x, y]);
    }
    for (const [x, y] of placed) bird(s, x, y, sc);
    fx.in(tl, cd, cue(c.a) - 0.2); ctx.sfx('swish', cue(c.a) - 0.15, { gain: 0.35 });
    const an = label(cardsG, c.ans, { x: c.x, y: 862, size: 96, color: C.sun, cls: 't-display' });
    fx.in(tl, an, cue(c.aw) - 0.15); ctx.sfx('pop', cue(c.aw) - 0.1, { gain: 0.45, pitch: i * 2 });
    ansNodes.push(an);
  });
  // bracket over the three cards: 100x more birds
  const br = svgLayer(cardsG);
  const brk = svg('path', { d: 'M180 300 L180 270 L1740 270 L1740 300', fill: 'none', stroke: C.cyan, 'stroke-width': 7, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  br.appendChild(brk); gsap.set(brk, { autoAlpha: 0 });
  const hx = label(cardsG, '100× MORE BIRDS', { x: 960, y: 200, size: 60, color: C.cyan, cls: 't-display' });
  tl.to(brk, { autoAlpha: 1, duration: 0.01 }, cue('b3b:hundred#2') - 0.2); fx.draw(tl, brk, cue('b3b:hundred#2') - 0.2, 0.5);
  fx.in(tl, hx, cue('b3b:hundred#2') - 0.1); ctx.sfx('whoosh', cue('b3b:hundred#2') - 0.2, { gain: 0.35 });
  const same = stamp(cardsG, '≈ SAME', { x: 960, y: 600, size: 130, color: C.coral, rotate: -8 });
  fx.stamp(tl, same, cue('b3b:felt') - 0.05); ctx.sfx('thud', cue('b3b:felt') + 0.12, { gain: 0.5 });
  ansNodes.forEach((a, i) => tl.to(a, { color: C.coral, duration: 0.2 }, cue('b3b:same') - 0.1 + i * 0.05));
  fx.out(tl, cardsG, B.b4 - 0.3, { y: 0 });

  // ================================================================ b4: the question card returns; silence
  const q = headline(top, 'How old after\n*1,000,000,000* seconds?', { x: 960, y: 250, size: 116, width: 1700 });
  fx.words(tl, q, cue('b4:How') - 0.15, { stagger: 0.07 }); fx.out(tl, q, B.b5 - 0.25);
  kp('The guess you *made*', cue('b4:guess') - 0.2, cue('b4:How') - 0.3, { y: 250, size: 110 });
  const ac = card(world, { x: 960, y: 640, w: 640, h: 230, fill: C.ink3, rim: 'rgba(120,140,255,.35)', rotate: 2 });
  const as = svgLayer(ac, { w: 640, h: 230 });
  as.appendChild(svg('rect', { x: 50, y: 150, width: 250, height: 8, rx: 4, fill: C.sun }));
  as.appendChild(svg('path', { d: 'M70 125 C90 70 110 70 120 120 C130 60 160 60 165 118 C180 70 205 70 215 120 C228 80 250 76 270 112', fill: 'none', stroke: C.paper, 'stroke-width': 9, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
  ac.appendChild(el('div', 't-display abs', { left: '330px', top: '62px', fontSize: '104px', color: C.paper }, 'years'));
  fx.in(tl, ac, cue('b4:guess') - 0.1); fx.out(tl, ac, B.b5 - 0.25); ctx.sfx('swish', cue('b4:guess') - 0.1, { gain: 0.35 });
  const b4e = ctx.beat('b4').e;
  const ring = thinkRing(world, { x: 960, y: 870, r: 40, width: 10 }); gsap.set(ring, { autoAlpha: 0 });
  tl.to(ring, { autoAlpha: 1, duration: 0.15 }, b4e); ring.run(tl, b4e + 0.05, B.b5 - b4e - 0.15); tl.to(ring, { autoAlpha: 0, duration: 0.12 }, B.b5 - 0.12);

  // ================================================================ b5: the answer + the lifeline
  const LY = 720, LX0 = 200, LX1 = 1720, MX = 200 + 1520 * (31 + 8 / 12) / 40;   // 0..40 years
  const life = grp(); const lsv = svgLayer(life);
  lsv.appendChild(svg('rect', { x: LX0 + 6, y: LY + 6, width: LX1 - LX0, height: 18, rx: 9, fill: 'rgba(2,4,14,.4)' }));
  lsv.appendChild(svg('rect', { x: LX0, y: LY - 9, width: LX1 - LX0, height: 18, rx: 9, fill: 'rgba(244,241,234,.22)' }));
  const lfill = svg('rect', { x: LX0, y: LY - 9, width: MX - LX0, height: 18, rx: 9, fill: C.sun }); lsv.appendChild(lfill);
  gsap.set(lfill, { scaleX: 0, svgOrigin: `${LX0} ${LY}` });
  lsv.appendChild(svg('rect', { x: LX0 - 4, y: LY - 30, width: 8, height: 60, rx: 4, fill: C.paper }));
  const birth = label(life, 'BIRTH', { x: LX0, y: LY + 80, size: 52, color: C.cyan });
  const mk = svg('rect', { x: MX - 4, y: LY - 34, width: 8, height: 68, rx: 4, fill: C.sun }); lsv.appendChild(mk);
  const cake = svg('g', { transform: `translate(${MX} ${LY - 120})` }, [
    svg('ellipse', { cx: 4, cy: 70, rx: 80, ry: 10, fill: 'rgba(2,4,14,.4)' }),
    svg('rect', { x: -70, y: 0, width: 140, height: 66, rx: 12, fill: C.paper }),
    svg('rect', { x: -70, y: 40, width: 140, height: 26, rx: 10, fill: '#CFC9BC' }),
    svg('path', { d: 'M-70 12 Q-70 0 -58 0 L58 0 Q70 0 70 12 L70 22 Q58 34 46 22 Q34 34 22 22 Q10 34 -2 22 Q-14 34 -26 22 Q-38 34 -50 22 Q-62 34 -70 22 Z', fill: C.coral }),
    svg('rect', { x: -6, y: -40, width: 12, height: 40, rx: 4, fill: C.cyan }),
    svg('path', { d: 'M0 -70 Q14 -52 0 -42 Q-14 -52 0 -70 Z', fill: C.sun }),
  ]);
  const cakeW = svg('g'); cakeW.appendChild(cake); lsv.appendChild(cakeW); gsap.set(cakeW, { autoAlpha: 0 });
  const ans = headline(top, '*31* *years* *8* *months*', { x: 960, y: 330, size: 160, width: 1700 });
  gsap.set(ans, { autoAlpha: 0 });
  tl.set(ans, { autoAlpha: 1 }, cue('b5:thirty') - 0.25);
  gsap.set(ans.words, { autoAlpha: 0, y: 40, scale: 0.8 });
  [['b5:thirty', 0], ['b5:years', 1], ['b5:eight', 2], ['b5:months', 3]].forEach(([w, i]) => tl.to(ans.words[i], { autoAlpha: 1, y: 0, scale: 1, duration: 0.34, ease: 'back.out(1.6)' }, cue(w) - 0.2));
  ctx.sfx('ding', cue('b5:thirty') - 0.1, { gain: 0.5 }); ctx.sfx('pop', cue('b5:eight') - 0.1, { gain: 0.45 });
  fx.in(tl, life, B.b5 - 0.05, { y: 0 });
  tl.to(lfill, { scaleX: 1, duration: cue('b5:months') - B.b5 + 0.3, ease: 'power2.inOut' }, B.b5);
  tl.fromTo(cakeW, { autoAlpha: 0, y: -30 }, { autoAlpha: 1, y: 0, duration: 0.35, ease: 'back.out(2.4)', immediateRender: false }, cue('b5:months') + 0.1);
  ctx.sfx('pop', cue('b5:months') + 0.15, { gain: 0.45, pitch: 5 });
  // b6: far off, either direction
  const guesses = [[620, 'b6:far'], [1690, 'b6:either']].map(([x, w]) => {
    const p = pin(life, { x, tipY: LY - 12, color: C.coral, shade: '#FF8F85', size: 50 }); gsap.set(p, { autoAlpha: 0 });
    tl.fromTo(p, { autoAlpha: 0, y: p.baseY - 160 }, { autoAlpha: 0.75, y: p.baseY, duration: 0.45, ease: 'bounce.out', immediateRender: false }, cue(w) - 0.2);
    ctx.sfx('tick', cue(w), { gain: 0.3 });
    return p;
  });
  kp('You *felt* it', cue('b6:felt') - 0.2, cue('b6:Your#2') - 0.3, { y: 880, size: 96 });
  fx.out(tl, ans, cue('b6:Your#2') - 0.3); fx.out(tl, life, cue('b6:Your#2') - 0.3, { y: 0 });

  // ruler with a coral strike
  const rl = grp(); const rlv = svgLayer(rl);
  rlv.appendChild(svg('rect', { x: 420, y: 500, width: 1100, height: 150, rx: 14, fill: 'rgba(2,4,14,.4)', transform: 'translate(10 14)' }));
  rlv.appendChild(svg('rect', { x: 420, y: 500, width: 1100, height: 150, rx: 14, fill: C.sun }));
  rlv.appendChild(svg('rect', { x: 420, y: 610, width: 1100, height: 40, rx: 12, fill: OCH }));
  for (let i = 1; i < 22; i++) rlv.appendChild(svg('rect', { x: 420 + i * 50 - 3, y: 500, width: 6, height: i % 2 ? 40 : 70, rx: 3, fill: C.ink }));
  const strike = svg('line', { x1: 380, y1: 690, x2: 1560, y2: 460, stroke: C.coral, 'stroke-width': 22, 'stroke-linecap': 'round' }); rlv.appendChild(strike);
  gsap.set(strike, { autoAlpha: 0 });
  fx.in(tl, rl, cue('b6:Your#2') - 0.15, { y: 0 }); ctx.sfx('swish', cue('b6:Your#2') - 0.15, { gain: 0.35 });
  tl.to(strike, { autoAlpha: 1, duration: 0.01 }, cue('b6:no') - 0.1); fx.draw(tl, strike, cue('b6:no') - 0.1, 0.3); ctx.sfx('thud', cue('b6:no') + 0.15, { gain: 0.45 });
  kp('No *ruler* in _your_ _gut_', cue('b6:gut') - 0.15, cue('b6:Each') - 0.3, { y: 250, size: 110 });
  fx.out(tl, rl, cue('b6:Each') - 0.3, { y: 0 });

  // the staircase: 1,000 -> 1,000,000 -> 1,000,000,000; true scale (sun) vs one more step (coral)
  const st = grp(); const ssv = svgLayer(st);
  const NX = [330, 900, 1500], NY = 870, BASE = 770;
  const nums = ['1,000', '1,000,000', '1,000,000,000'].map((t, i) => label(st, t, { x: NX[i], y: NY, size: 72, color: C.sun, cls: 't-display' }));
  const nw2 = ['b6:thousand', 'b6:million', 'b6:billion#2'];
  nums.forEach((n, i) => { fx.in(tl, n, cue(nw2[i]) - 0.2); ctx.sfx('pop', cue(nw2[i]) - 0.15, { gain: 0.4, pitch: i * 3 }); });
  const xa = [[450, 715], [1080, 1255]].map(([a, b], i) => {
    const g = arrow(ssv, a, NY, b, NY, { color: C.sun, width: 8, bend: 0 }); gsap.set(g, { autoAlpha: 0 });
    tl.to(g, { autoAlpha: 1, duration: 0.01 }, cue(nw2[i + 1]) - 0.3); fx.draw(tl, g.path, cue(nw2[i + 1]) - 0.3, 0.3);
    const l = label(st, '×1,000', { x: (a + b) / 2, y: NY - 64, size: 52, color: C.sun, cls: 't-display' });
    fx.in(tl, l, cue('b6:thousand#2') - 0.2 + i * 0.15);
    return g;
  });
  // true scale columns (sun): 1,000 and 1,000,000 are a hair, 1,000,000,000 fills the frame
  const TH = [3, 4, 620];
  const cols = TH.map((h, i) => { const r = svg('rect', { x: NX[i] + 10, y: BASE - h, width: 140, height: h, rx: h > 10 ? 10 : 1.5, fill: C.sun }); ssv.appendChild(r); gsap.set(r, { scaleY: 0, svgOrigin: `${NX[i]} ${BASE}` }); return r; });
  cols.forEach((r, i) => tl.to(r, { scaleY: 1, duration: i === 2 ? 0.8 : 0.3, ease: i === 2 ? 'power3.out' : 'power2.out' }, cue('b6:bigger') - 0.35 + i * 0.1));
  ctx.sfx('rise', cue('b6:bigger') - 0.3, { gain: 0.35 });
  // how it feels (coral): three equal steps
  const FH = [150, 300, 450];
  const fcols = FH.map((h, i) => { const r = svg('rect', { x: NX[i] - 150, y: BASE - h, width: 140, height: h, rx: 10, fill: C.coral, opacity: 0.9 }); ssv.appendChild(r); gsap.set(r, { scaleY: 0, svgOrigin: `${NX[i]} ${BASE}` }); return r; });
  fcols.forEach((r, i) => tl.to(r, { scaleY: 1, duration: 0.35, ease: 'back.out(1.6)' }, cue('b6:feels') - 0.2 + i * 0.12));
  ctx.sfx('pop', cue('b6:feels') - 0.1, { gain: 0.35 });
  const oms = label(st, 'ONE MORE STEP', { x: 560, y: 260, size: 64, color: C.coral, cls: 't-display' }); fx.in(tl, oms, cue('b6:one') - 0.15);
  fx.out(tl, st, B.b7 - 0.3, { y: 0 });

  // ================================================================ b7: past 32; an ordinary day; Lobe
  const life2 = grp(); const l2v = svgLayer(life2);
  l2v.appendChild(svg('rect', { x: LX0 + 6, y: LY + 6, width: LX1 - LX0, height: 18, rx: 9, fill: 'rgba(2,4,14,.4)' }));
  l2v.appendChild(svg('rect', { x: LX0, y: LY - 9, width: LX1 - LX0, height: 18, rx: 9, fill: 'rgba(244,241,234,.22)' }));
  l2v.appendChild(svg('rect', { x: LX0, y: LY - 9, width: MX - LX0, height: 18, rx: 9, fill: C.sun }));
  l2v.appendChild(svg('rect', { x: LX0 - 4, y: LY - 30, width: 8, height: 60, rx: 4, fill: C.paper }));
  l2v.appendChild(svg('rect', { x: MX - 4, y: LY - 34, width: 8, height: 68, rx: 4, fill: C.sun }));
  l2v.appendChild(cake.cloneNode(true));
  label(life2, 'BIRTH', { x: LX0, y: LY + 80, size: 52, color: C.cyan });
  const n32 = label(life2, '32', { x: MX + 10, y: LY + 90, size: 84, color: C.paper, cls: 't-display' }); gsap.set(n32, { autoAlpha: 0 });
  const walker = figure(life2, { x: 1100, y: LY - 62, size: 110, color: C.paper });
  const WK = { x: 1100 };
  const pf = el('div', 'layer'); life2.appendChild(pf);
  fx.in(tl, life2, B.b7 - 0.1, { y: 0 });
  tl.fromTo(walker, { x: 1100 }, { x: 1600, duration: cue('b7:already') - cue('b7:older') + 0.4, ease: 'none', immediateRender: false }, cue('b7:older'));
  ctx.onFrame((t) => { const a = cue('b7:older'), b = cue('b7:already') + 0.4; if (t > a && t < b) walker.style.marginTop = (-Math.abs(Math.sin((t - a) * 9)) * 10).toFixed(1) + 'px'; else walker.style.marginTop = '0px'; });
  fx.in(tl, n32, cue('b7:thirty') - 0.15); ctx.sfx('pop', cue('b7:thirty') - 0.1, { gain: 0.4 });
  const lrv = svgLayer(life2); const lr = rings(lrv, [[MX, LY]], { color: C.sun, width: 7 });
  fx.rings(tl, lr, cue('b7:passed') - 0.05, { r2: 110, dur: 0.7 }); ctx.sfx('ding', cue('b7:passed'), { gain: 0.45 });
  kp('Already *passed*', cue('b7:passed') - 0.15, B.b7 + (cue('b7:It') - B.b7) - 0.3, { y: 300, size: 110 });
  fx.out(tl, life2, cue('b7:It') - 0.3, { y: 0 });
  // an ordinary day: a plain calendar card with nothing on it
  const cal = grp(); const csv = svgLayer(cal);
  csv.appendChild(svg('rect', { x: 760, y: 330, width: 400, height: 440, rx: 30, fill: 'rgba(2,4,14,.4)', transform: 'translate(12 16)' }));
  csv.appendChild(svg('rect', { x: 760, y: 330, width: 400, height: 440, rx: 30, fill: C.paper }));
  csv.appendChild(svg('path', { d: 'M760 360 Q760 330 790 330 L1130 330 Q1160 330 1160 360 L1160 430 L760 430 Z', fill: C.cyan }));
  for (const x of [860, 1060]) csv.appendChild(svg('rect', { x: x - 10, y: 300, width: 20, height: 64, rx: 10, fill: '#CFC9BC' }));
  fx.in(tl, cal, cue('b7:It') - 0.15); ctx.sfx('swish', cue('b7:It') - 0.1, { gain: 0.35 });
  kp('An *ordinary* day', cue('b7:ordinary') - 0.2, cue('b7:Nobody') - 0.3, { y: 880, size: 96 });
  kp('Nobody noticed', cue('b7:Nobody') - 0.15, cue('b7:Not') - 0.3, { y: 880, size: 96 });
  kp('Not even _your_ _brain_', cue('b7:Not') - 0.15, B.b8 - 0.3, { y: 880, size: 96 });
  tl.to(cal, { x: -300, duration: 0.5, ease: 'power3.inOut' }, cue('b7:Not') - 0.3);
  const lobe7 = Lobe(world, { x: 1260, y: 540, size: 280 }); lobe7.idle(ctx, { amp: 6, phase: 2 }); lobe7.look(-0.2, -0.9);
  fx.in(tl, lobe7, cue('b7:Not') - 0.1); lobe7.lookTo(tl, cue('b7:brain') - 0.1, 0.3, -1, 0.5); lobe7.blink(tl, cue('b7:brain') + 0.5);
  fx.out(tl, cal, B.b8 - 0.3); fx.out(tl, lobe7, B.b8 - 0.3);

  // ================================================================ b8: the ending echoes c1 frame 0
  const fin = grp();
  const nl2 = numberLine(fin);
  const ask = askPin(fin); bobPin(ctx, ask, { amp: 9, speed: 2.1 });
  fx.in(tl, fin, B.b8 - 0.15, { y: 0, from: 0.97 }); ctx.sfx('whoosh', B.b8 - 0.2, { gain: 0.35 });
  fx.pulse(tl, nl2.labL, cue('b8:thousand') - 0.1, { scale: 1.2 }); fx.pulse(tl, nl2.labR, cue('b8:billion') - 0.1, { scale: 1.15 });
  const lobe8 = Lobe(fin, { x: 1700, y: 880, size: 170 }); lobe8.idle(ctx, { amp: 5 }); lobe8.look(-0.9, -0.5); lobe8.lid(0.2);
  lobe8.blink(tl, cue('b8:again'));
  const HX = 96 + 800, HY = 230;
  const e1 = headline(top, "You can't imagine\na *billion*", { x: HX, y: HY, size: 150, width: 1600, align: 'left' });
  fx.words(tl, e1, B.b8 - 0.1, { stagger: 0.06 }); fx.out(tl, e1, cue('b8:Where') - 0.3);
  const e2 = headline(top, 'Where is *1* *million*?', { x: HX, y: HY, size: 150, width: 1600, align: 'left' });
  fx.words(tl, e2, cue('b8:Where') - 0.15, { stagger: 0.06 }); fx.out(tl, e2, cue('b8:Your') - 0.3);
  const e3 = headline(top, '_Your_ _brain_\nstill _doesn\'t_', { x: HX, y: HY - 10, size: 130, width: 1600, align: 'left' });
  fx.words(tl, e3, cue('b8:Your') - 0.15, { stagger: 0.08 });
  const mp = millionPin(fin, { labelX: 400, labelY: 400 });
  const lead = mp.leader.parentNode; gsap.set([mp.label, lead], { autoAlpha: 0 });
  gsap.set(mp.pin, { autoAlpha: 0 });
  tl.fromTo(mp.pin, { autoAlpha: 1, y: mp.pin.baseY - 420 }, { autoAlpha: 1, y: mp.pin.baseY, duration: 0.55, ease: 'bounce.out', immediateRender: false }, cue('b8:Now') - 0.3);
  tl.to(lead, { autoAlpha: 1, duration: 0.01 }, cue('b8:know') - 0.1); fx.draw(tl, mp.leader, cue('b8:know') - 0.1, 0.3); fx.in(tl, mp.label, cue('b8:know'));
  ctx.sfx('drop', cue('b8:Now') - 0.05, { gain: 0.5 }); ctx.sfx('ding', cue('b8:know'), { gain: 0.45 });
  lobe8.lookTo(tl, cue('b8:Now'), -1, -0.3); lobe8.lookTo(tl, cue('b8:Your') - 0.1, -0.9, -0.5);
  tl.to(lobe8.state, { lid: 0.5, duration: 0.2, onUpdate: lobe8.apply }, cue('b8:still') - 0.1);
}
