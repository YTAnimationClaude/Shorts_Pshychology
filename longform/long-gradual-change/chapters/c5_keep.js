// Chapter 5: the mechanism. w1 five mini tiles recap the tests. w2-w3 the shelf (state from shelfP, default placement)
// with Lobe: a camera bracket ("full, sharp picture"), then everything but the mug dims to a gist (boxes over all the
// other objects equally); the dim lifts on "the world is right there". w2b the coin trick (23 of 26 missed it).
// w4 compare: before -> attention -> after; miss one and the change slips through. w4b the flood of input, a gate,
// "Check what matters". w5 motion grabs attention; blink / splash / cut / slow. w5b the dropped cigarette (2 of 20).
// w6 detail on demand: a blurred café that is sharp wherever the gaze lands. w7 the shelf again, to the end.
import { C, el, svg, clamp } from '/engine/js/core.js';
import { background, place, label, keyPhrase, card, Lobe, fx, svgLayer, figure, arrow, canvas2d } from '/engine/js/kit.js';
import { drawShelf, shelfP, SHELF, mugAt } from './lib/shelf.js';
import { drawCafe, offscreen, sm, rr } from './lib/c35_common.js';

const lab = (parent, text, x, y, { size = 56, color = C.cyan, cls = 't-display' } = {}) => label(parent, text, { x, y, size, color, cls });
function ringEl(root, x, y, r, color = C.sun, width = 9) {
  const c = svg('circle', { cx: x, cy: y, r, fill: 'none', stroke: color, 'stroke-width': width, 'stroke-linecap': 'round', transform: `rotate(-90 ${x} ${y})` });
  root.appendChild(c); return c;
}
// a small canvas card (w x h) drawn once by fn(g)
function canvasCard(parent, x, y, w, h, fn, { fill = '#2A3463', radius = 22 } = {}) {
  const c = card(parent, { x, y, w, h, fill, radius, rim: 'rgba(255,255,255,.25)' }); c.style.overflow = 'hidden';
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h; cv.className = 'abs'; c.appendChild(cv); fn(cv.getContext('2d'), w, h);
  return c;
}
// flat hand (svg group), palm centred on (0, 0), fingers up; skin tone, shade on the right
function handG(skin = '#D9A27C', shade = '#B9825E') {
  const g = svg('g');
  g.appendChild(svg('rect', { x: -95, y: -70, width: 190, height: 170, rx: 70, fill: shade }));
  g.appendChild(svg('rect', { x: -95, y: -70, width: 175, height: 165, rx: 70, fill: skin }));
  [-66, -24, 18, 58].forEach((fx0, i) => g.appendChild(svg('rect', { x: fx0, y: -170 + Math.abs(i - 1.5) * 18, width: 38, height: 140, rx: 19, fill: skin })));
  g.appendChild(svg('rect', { x: -150, y: -30, width: 110, height: 40, rx: 20, fill: skin, transform: 'rotate(-35 -95 -10)' }));
  return g;
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx, { fixed: 0 });
  const shelfL = ctx.layer('shelf', 8), world = ctx.layer('world', 10), ui = ctx.layer('ui', 40);
  for (const l of [shelfL, world, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);
  const E = (id) => ctx.beat(id).e;

  // ============================================================ the shelf (w2-w3 and w7), drawn every frame from shelfP
  const { g: sg } = canvas2d(shelfL);
  const S = { a: 0, dim: 0 };
  const M = mugAt(SHELF);
  ctx.onFrame((t) => {
    sg.clearRect(0, 0, 1920, 1080);
    if (S.a <= 0.001) return;
    const p = shelfP(ctx, t);
    drawShelf(sg, p, { alpha: S.a });
    if (S.dim > 0.001) {
      // the gist: everything dims equally except the attended mug; plain boxes over the other objects
      sg.save(); sg.globalAlpha = S.dim * S.a;
      sg.fillStyle = 'rgba(6,9,28,0.62)'; sg.beginPath(); sg.roundRect(820, 220, 940, 600, 40); sg.arc(M.x, M.y, M.r * 1.25, 0, Math.PI * 2, true); sg.fill('evenodd');
      const X = SHELF.X, Y = SHELF.Y, stem = 100 + 150 * sm(p);
      const boxes = [[X - 250, Y - 450, 350, 260], [X - 420, Y - 104 - stem - 50, 160, stem + 160], [X - 160, Y - 215, 166, 225]];
      sg.setLineDash([16, 12]); sg.lineWidth = 5; sg.strokeStyle = 'rgba(244,241,234,.75)'; sg.fillStyle = 'rgba(244,241,234,.16)';
      for (const [bx, by, bw, bh] of boxes) { rr(sg, bx, by, bw, bh, 14); sg.fill(); sg.stroke(); }
      sg.restore();
    }
  });
  const lobe = Lobe(world, { x: 520, y: 600, size: 300 }); lobe.idle(ctx, { amp: 8 }); lobe.look(1, 0.15); gsap.set(lobe, { autoAlpha: 0 });
  const shelfIn = (at, d = 0.5) => { tl.to(S, { a: 1, duration: d, ease: 'none' }, at); tl.to(lobe, { autoAlpha: 1, duration: d, ease: 'none' }, at); };
  const shelfOut = (at, d = 0.5) => { tl.to(S, { a: 0, duration: d, ease: 'none' }, at); tl.to(lobe, { autoAlpha: 0, duration: d, ease: 'none' }, at); };

  // ============================================================ w1: five tests recap
  const tileFns = [
    (g, w, h) => { g.fillStyle = '#9CCBDF'; g.fillRect(0, 0, w, h); g.fillStyle = '#FFF6D8'; g.beginPath(); g.arc(230, 52, 22, 0, 7); g.fill();
      const gr = g.createLinearGradient(0, 0, w, 0); gr.addColorStop(0.3, '#4E9A5E'); gr.addColorStop(0.7, '#8A5BB0'); g.fillStyle = gr;
      g.beginPath(); g.moveTo(0, 150); g.quadraticCurveTo(150, 20, 300, 140); g.lineTo(300, h); g.lineTo(0, h); g.fill(); g.fillStyle = '#5A8F6A'; g.fillRect(0, 170, w, 40); },
    (g, w, h) => { g.fillStyle = '#9CCBDF'; g.fillRect(0, 0, w, h); g.fillStyle = '#3E7A50'; g.beginPath(); g.arc(220, 80, 60, 0, 7); g.fill(); g.fillStyle = '#5A4131'; g.fillRect(212, 120, 16, 60);
      for (const [x, c] of [[30, '#C98E6A'], [110, '#E4DED2'], [190, '#8C9BB0']]) { g.fillStyle = c; g.fillRect(x, 110, 70, 80); g.fillStyle = '#5A4131'; g.beginPath(); g.moveTo(x - 6, 112); g.lineTo(x + 35, 80); g.lineTo(x + 76, 112); g.fill(); }
      g.fillStyle = '#6A7F5A'; g.fillRect(0, 190, w, 20); },
    (g, w, h) => { g.fillStyle = '#C9B79A'; g.fillRect(0, 0, w, h); g.fillStyle = '#5A4131'; g.fillRect(170, 90, 70, 110); g.fillStyle = '#9CCBDF'; g.fillRect(40, 60, 90, 80); g.fillStyle = '#5A4131'; g.fillRect(82, 60, 6, 80); g.fillRect(40, 97, 90, 6); g.fillStyle = '#8A6A50'; g.fillRect(0, 196, w, 14); },
    (g, w, h) => { g.drawImage(offscreen(1280, 720, (q) => drawCafe(q, 'A', {})), 0, 0, 1280, 720, -28, -10, 373, 210); },
    (g, w, h) => { g.fillStyle = '#141A38'; g.fillRect(0, 0, w, h);
      for (const [x, y] of [[50, 50], [210, 150], [240, 40]]) { g.fillStyle = C.sun; rr(g, x - 20, y - 20, 40, 40, 7); g.fill(); }
      for (const [x, y] of [[90, 160], [170, 60]]) { g.fillStyle = C.cyan; g.beginPath(); g.arc(x, y, 20, 0, 7); g.fill(); }
      g.fillStyle = C.cyan; g.fillRect(105, 98, 90, 24); g.fillRect(138, 65, 24, 90); },
  ];
  const tiles = tileFns.map((fn, i) => canvasCard(world, 960 + (i - 2) * 340, 500, 300, 210, fn));
  tiles.forEach((c, i) => { fx.in(tl, c, 0.2 + i * 0.08); tl.to(c, { boxShadow: `0 34px 60px rgba(2,4,14,.5), 0 0 0 8px ${C.sun}`, duration: 0.2 }, cue('v1:five') - 0.15 + i * 0.12); });
  ctx.sfx('pop', cue('v1:five') - 0.1, { gain: 0.45 });
  const whatQ = keyPhrase(world, "What's going *on?*", { x: 960, y: 780, size: 96 }); fx.in(tl, whatQ, cue('v1:going') - 0.15);
  const w1out = cue('v2') - 0.4; tiles.forEach((c) => fx.out(tl, c, w1out)); fx.out(tl, whatQ, w1out);

  // ============================================================ w2-w3: the shelf, a full picture?, the gist
  shelfIn(cue('v2') - 0.45);
  const br = svgLayer(world);
  const bx0 = 300, by0 = 200, bx1 = 1790, by1 = 850, L = 90;
  const brP = svg('path', { d: `M${bx0} ${by0 + L} V${by0} H${bx0 + L} M${bx1 - L} ${by0} H${bx1} V${by0 + L} M${bx1} ${by1 - L} V${by1} H${bx1 - L} M${bx0 + L} ${by1} H${bx0} V${by1 - L}`, fill: 'none', stroke: C.paper, 'stroke-width': 10, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  br.appendChild(brP); gsap.set(br, { autoAlpha: 0 });
  tl.fromTo(br, { autoAlpha: 0, scale: 1.06, transformOrigin: '50% 50%' }, { autoAlpha: 1, scale: 1, duration: 0.4, ease: 'power3.out', immediateRender: false }, cue('v2:full') - 0.15);
  ctx.sfx('swish', cue('v2:full') - 0.1, { gain: 0.4 });
  const sharp = keyPhrase(world, 'Full and *sharp?*', { x: 1045, y: 890, size: 80 }); fx.in(tl, sharp, cue('v2:sharp') - 0.1);
  fx.out(tl, sharp, cue('v2:But') - 0.2); tl.to(br, { autoAlpha: 0, duration: 0.3 }, cue('v2:But') - 0.15);
  lobe.blink(tl, cue('v2:everything')); lobe.squint(tl, cue('v2:leading'), 0.6, 0.3);
  // the dim + gist boxes
  tl.to(S, { dim: 1, duration: 0.6, ease: 'power2.inOut' }, cue('v2:keeps') - 0.1); ctx.sfx('drop', cue('v2:keeps'), { gain: 0.35 });
  const gist = lab(world, 'GIST', 520, 250), layout = lab(world, 'LAYOUT', 520, 340);
  const attend = lab(world, 'WHAT YOU ATTEND', M.x, 872, { size: 56, color: C.sun });
  const mr = svgLayer(world); const mugRing = ringEl(mr, M.x, M.y, M.r * 1.25);
  fx.in(tl, gist, cue('v2:gist') - 0.1); fx.in(tl, layout, cue('v2:layout') - 0.1);
  fx.in(tl, attend, cue('v2:few') - 0.1); fx.draw(tl, mugRing, cue('v2:attention') - 0.25, 0.45); ctx.sfx('ding', cue('v2:attention'), { gain: 0.35 });
  lobe.lookTo(tl, cue('v2:attention') - 0.2, 1, 0.2);
  // the world is right there: the dim lifts
  tl.to(S, { dim: 0, duration: 0.5, ease: 'power2.inOut' }, cue('v3:world') - 0.1);
  for (const n of [gist, layout, attend]) fx.out(tl, n, cue('v3:world') - 0.05);
  tl.to(mugRing, { opacity: 0, duration: 0.3 }, cue('v3:world'));
  const there = keyPhrase(world, 'Right *there*', { x: 1045, y: 890, size: 80 }); fx.in(tl, there, cue('v3:right') - 0.1); fx.out(tl, there, cue('v3:Want') - 0.2);
  const det = keyPhrase(world, 'Want a *detail?*', { x: 1045, y: 890, size: 80 }); fx.in(tl, det, cue('v3:Want') - 0.05); fx.out(tl, det, cue('v3:go') - 0.25);
  lobe.surprise(tl, cue('v3:detail') - 0.05, 0.5);
  const look = keyPhrase(world, 'Go and *look*', { x: 1045, y: 890, size: 80 }); fx.in(tl, look, cue('v3:go') - 0.1); fx.out(tl, look, E('v3') + 0.1);
  shelfOut(E('v3') - 0.5);

  // ============================================================ w2b: the coin trick
  const lk = keyPhrase(world, "Looking isn't *checking*", { x: 960, y: 200, size: 96 });
  fx.in(tl, lk, cue('v2b:looking') - 0.1); fx.out(tl, lk, cue('v2b:In') - 0.25);
  const coinL = el('div', 'layer'); world.appendChild(coinL);
  const HX = 600, HY = 560;
  const ch = canvasCard(coinL, HX, 520, 820, 560, (g, w, h) => { g.fillStyle = '#3B2F4F'; g.fillRect(0, 0, w, h); g.fillStyle = '#4A3B62'; g.fillRect(0, 380, w, 180); }, { fill: '#3B2F4F' });
  const cs = svgLayer(coinL);
  const hand1 = handG(); hand1.setAttribute('transform', `translate(${HX} ${HY + 60})`); cs.appendChild(hand1);
  const coinA = svg('g', {}, [svg('circle', { cx: HX, cy: HY + 50, r: 40, fill: '#CFC9BC' }), svg('circle', { cx: HX, cy: HY + 50, r: 28, fill: 'none', stroke: '#F4F1EA', 'stroke-width': 6 })]);
  const coinB = svg('g', { opacity: 0 }, [svg('circle', { cx: HX, cy: HY + 50, r: 50, fill: '#C07A3A' }), svg('circle', { cx: HX, cy: HY + 50, r: 36, fill: 'none', stroke: '#E0A060', 'stroke-width': 7 })]);
  cs.append(coinA, coinB);
  const hand2 = handG('#C98E6A', '#A8724E'); cs.appendChild(hand2);
  const h2 = { x: HX + 520 };
  const setH2 = () => hand2.setAttribute('transform', `translate(${h2.x.toFixed(1)} ${HY - 10}) rotate(180)`);
  setH2(); gsap.set(hand2, { opacity: 0 });
  const gaze = svg('g', {}, [svg('circle', { cx: HX, cy: HY + 50, r: 70, fill: 'none', stroke: C.sun, 'stroke-width': 7, 'stroke-dasharray': '10 10' }), svg('circle', { cx: HX, cy: HY + 50, r: 9, fill: C.sun })]);
  cs.appendChild(gaze); gsap.set(gaze, { opacity: 0 });
  gsap.set(coinL, { autoAlpha: 0 });
  tl.to(coinL, { autoAlpha: 1, duration: 0.3 }, cue('v2b:In') - 0.2); ctx.sfx('swish', cue('v2b:In') - 0.2, { gain: 0.35 });
  tl.to(gaze, { opacity: 1, duration: 0.25 }, cue('v2b:eyes') - 0.1);
  const eyesOn = lab(coinL, 'EYES ON THE COIN', HX, 170, { size: 52, color: C.sun }); fx.in(tl, eyesOn, cue('v2b:eyes') - 0.05);
  // the swap: the other hand passes over, the coin is a different one after
  tl.to(hand2, { opacity: 1, duration: 0.1 }, cue('v2b:When') - 0.2);
  tl.to(h2, { x: HX - 560, duration: 0.9, ease: 'power1.inOut', onUpdate: setH2 }, cue('v2b:When') - 0.2);
  tl.set(coinA, { opacity: 0 }, cue('v2b:When') + 0.25); tl.set(coinB, { opacity: 1 }, cue('v2b:When') + 0.25);
  tl.to(hand2, { opacity: 0, duration: 0.15 }, cue('v2b:When') + 0.6);
  ctx.sfx('swish', cue('v2b:When'), { gain: 0.4 });
  const swp = lab(coinL, 'SWAPPED', HX, 870, { size: 56, color: C.coral }); fx.in(tl, swp, cue('v2b:swapped') - 0.05);
  // 26 viewers, 23 missed it
  const crowd = []; const rowsC = [9, 9, 8];
  rowsC.forEach((n, r) => { for (let i = 0; i < n; i++) crowd.push(figure(world, { x: 1400 + (i - (n - 1) / 2) * 84, y: 330 + r * 100, size: 74, color: C.paper })); });
  crowd.forEach((f, i) => fx.in(tl, f, cue('v2b:twenty-three') - 0.4 + i * 0.015, { dur: 0.28 }));
  const lit3 = new Set([4, 12, 21]);
  crowd.forEach((f, i) => { if (lit3.has(i)) tl.to(f.querySelectorAll('path, circle'), { fill: C.sun, duration: 0.2 }, cue('v2b:missed') - 0.1); else tl.to(f, { opacity: 0.3, duration: 0.3 }, cue('v2b:missed') - 0.1); });
  const n23 = lab(world, '23 of 26 missed it', 1400, 700, { size: 64, color: C.paper }); fx.in(tl, n23, cue('v2b:twenty-three') - 0.1);
  ctx.sfx('pop', cue('v2b:twenty-three'), { gain: 0.45 }); ctx.sfx('thud', cue('v2b:missed'), { gain: 0.45 });
  const w2bout = cue('v4') - 0.3;
  for (const n of [coinL, ...crowd, n23]) fx.out(tl, n, w2bout);

  // ============================================================ w4: compare before / after
  const house = (g, w, h, roof) => {
    g.fillStyle = '#9CCBDF'; g.fillRect(0, 0, w, h); g.fillStyle = '#6A8F5A'; g.fillRect(0, h - 70, w, 70);
    g.fillStyle = '#E4DED2'; g.fillRect(w / 2 - 110, h - 230, 220, 170); g.fillStyle = roof; g.beginPath(); g.moveTo(w / 2 - 140, h - 226); g.lineTo(w / 2, h - 330); g.lineTo(w / 2 + 140, h - 226); g.fill();
    g.fillStyle = '#5A4131'; g.fillRect(w / 2 - 25, h - 140, 50, 80); g.fillStyle = '#4F7FA0'; g.fillRect(w / 2 - 90, h - 190, 44, 40); g.fillRect(w / 2 + 46, h - 190, 44, 40);
  };
  const CBX = 520, CAX = 1400, CY4 = 470;
  const before = canvasCard(world, CBX, CY4, 500, 360, (g, w, h) => house(g, w, h, '#2F8F83'));
  const after = canvasCard(world, CAX, CY4, 500, 360, (g, w, h) => house(g, w, h, '#8A5BB0'));
  const lB = lab(world, 'BEFORE', CBX, 240), lA = lab(world, 'AFTER', CAX, 240);
  const eqq = lab(world, '=?', 960, CY4, { size: 120, color: C.paper });
  fx.in(tl, before, cue('v4') - 0.1); fx.in(tl, lB, cue('v4') - 0.05);
  fx.in(tl, after, cue('v4:change') - 0.1); fx.in(tl, lA, cue('v4:change') - 0.05);
  fx.in(tl, eqq, cue('v4:compare') - 0.12); ctx.sfx('pop', cue('v4:compare') - 0.1, { gain: 0.45 });
  const cmp = keyPhrase(world, 'It has to *compare*', { x: 960, y: 870, size: 88 }); fx.in(tl, cmp, cue('v4:compare') - 0.05); fx.out(tl, cmp, cue('v4:Miss') - 0.25);
  const r4 = svgLayer(world);
  const rB = ringEl(r4, CBX, CY4 - 30, 150), rA = ringEl(r4, CAX, CY4 - 30, 150);
  fx.draw(tl, rB, cue('v4:before') - 0.2, 0.4); fx.draw(tl, rA, cue('v4:after') - 0.2, 0.4);
  ctx.sfx('ding', cue('v4:before') - 0.05, { gain: 0.3 }); ctx.sfx('ding', cue('v4:after') - 0.05, { gain: 0.3, pitch: 3 });
  tl.to(rB, { opacity: 0, duration: 0.3 }, cue('v4:Miss') - 0.05);
  const rBd = svg('circle', { cx: CBX, cy: CY4 - 30, r: 150, fill: 'none', stroke: C.coral, 'stroke-width': 6, 'stroke-dasharray': '14 14', opacity: 0 }); r4.appendChild(rBd);
  tl.to(rBd, { opacity: 0.8, duration: 0.3 }, cue('v4:Miss') + 0.05);
  const slip = arrow(r4, 300, 740, 1640, 740, { color: C.coral, width: 11, bend: 0.06 });
  gsap.set(slip, { opacity: 0 }); tl.to(slip, { opacity: 1, duration: 0.01 }, cue('v4:slips') - 0.15); fx.draw(tl, slip.path, cue('v4:slips') - 0.15, 0.6);
  gsap.set(slip.head, { opacity: 0 }); tl.to(slip.head, { opacity: 1, duration: 0.1 }, cue('v4:slips') + 0.4);
  ctx.sfx('whoosh', cue('v4:slips') - 0.1, { gain: 0.45 });
  const slipL = lab(world, 'SLIPS THROUGH', 960, 860, { size: 64, color: C.coral }); fx.in(tl, slipL, cue('v4:straight') - 0.1);
  const w4out = cue('v4b') - 0.3;
  for (const n of [before, after, lB, lA, eqq, r4, slipL]) fx.out(tl, n, w4out);

  // ============================================================ w4b: the flood, the gate, one gets through
  const flawQ = keyPhrase(world, 'A *flaw?*', { x: 960, y: 200, size: 110 }); fx.in(tl, flawQ, cue('v4b:flaw') - 0.15); fx.out(tl, flawQ, cue('v4b:think') - 0.2);
  const costQ = keyPhrase(world, 'Think of the *cost*', { x: 960, y: 200, size: 96 }); fx.in(tl, costQ, cue('v4b:cost') - 0.15); fx.out(tl, costQ, cue('v4b:Your') - 0.15);
  const EYX = 330, EYY = 520;
  const eyeS = svgLayer(world);
  const eye = svg('g', {}, [svg('path', { d: `M${EYX - 130} ${EYY} Q${EYX} ${EYY - 120} ${EYX + 130} ${EYY} Q${EYX} ${EYY + 120} ${EYX - 130} ${EYY} Z`, fill: C.paper }),
    svg('circle', { cx: EYX + 10, cy: EYY, r: 52, fill: C.cyan }), svg('circle', { cx: EYX + 10, cy: EYY, r: 26, fill: C.ink }), svg('circle', { cx: EYX + 24, cy: EYY - 14, r: 9, fill: C.paper })]);
  eyeS.appendChild(eye); gsap.set(eyeS, { autoAlpha: 0 });
  tl.to(eyeS, { autoAlpha: 1, duration: 0.3 }, cue('v4b:Your') - 0.2);
  const lobe2 = Lobe(world, { x: 1520, y: 520, size: 330 }); lobe2.idle(ctx, { amp: 8, phase: 1 }); gsap.set(lobe2, { autoAlpha: 0 }); lobe2.look(-1, 0);
  fx.in(tl, lobe2, cue('v4b:Your') - 0.1);
  const { g: ag } = canvas2d(world); world.insertBefore(ag.canvas, lobe2);
  const F0 = cue('v4b:Your') + 0.1, GATE = cue('v4b:bets') - 0.2, ONE = cue('v4b:checks') - 0.2, FEND = cue('v5') - 0.3;
  const GX = 1250, X0 = EYX + 150, X1 = 1370;
  const lanes = []; { const R = ctx.rng('lanes'); for (let i = 0; i < 30; i++) lanes.push({ y0: EYY + (R() - 0.5) * 60, y1: 380 + R() * 290, ph: R(), v: 0.55 + R() * 0.35, born: F0 + i * 0.13 }); }
  const AST = { a: 1 };
  ctx.onFrame((t) => {
    ag.clearRect(0, 0, 1920, 1080);
    if (t < F0 || t > FEND + 0.4) return;
    ag.save(); ag.globalAlpha = AST.a; ag.lineCap = 'round';
    for (const ln of lanes) {
      if (t < ln.born) continue;
      for (let k = 0; k < 2; k++) {
        const s0 = (t - ln.born) * ln.v - k * 0.5;                // arrows leave the eye one after another
        if (s0 < 0) continue;
        const u = s0 % 1, x = X0 + (X1 - X0) * u, y = ln.y0 + (ln.y1 - ln.y0) * u;
        let a = Math.min(1, u * 8) * Math.min(1, (1 - u) * 6);
        if (t > GATE) { const gk = sm((t - GATE) / 0.6); if (x > GX - 10) a *= 1 - gk; else if (x > GX - 110) a *= 1 - gk * (x - (GX - 110)) / 100; }
        if (a <= 0.01) continue;
        const dx = (X1 - X0) * 0.05, dy = (ln.y1 - ln.y0) * 0.05, ang = Math.atan2(dy, dx);
        ag.strokeStyle = `rgba(244,241,234,${(0.55 * a).toFixed(3)})`; ag.lineWidth = 6;
        ag.beginPath(); ag.moveTo(x - dx, y - dy); ag.lineTo(x, y); ag.stroke();
        ag.beginPath(); ag.moveTo(x - 14 * Math.cos(ang - 0.5), y - 14 * Math.sin(ang - 0.5)); ag.lineTo(x, y); ag.lineTo(x - 14 * Math.cos(ang + 0.5), y - 14 * Math.sin(ang + 0.5)); ag.stroke();
      }
    }
    // the one that matters: a sun arrow through the gate, one every 0.9 s
    if (t > ONE) {
      const u = ((t - ONE) / 0.9) % 1, x = X0 + (X1 - X0) * u, y = EYY + (520 - EYY) * u;
      const a = Math.min(1, u * 8) * Math.min(1, (1 - u) * 6);
      ag.strokeStyle = `rgba(255,210,63,${a.toFixed(3)})`; ag.lineWidth = 10;
      ag.beginPath(); ag.moveTo(x - 80, y); ag.lineTo(x, y); ag.stroke();
      ag.beginPath(); ag.moveTo(x - 22, y - 16); ag.lineTo(x, y); ag.lineTo(x - 22, y + 16); ag.stroke();
    }
    ag.restore();
  });
  const swamp = keyPhrase(world, 'It would *swamp* it', { x: 960, y: 880, size: 88 }); fx.in(tl, swamp, cue('v4b:swamp') - 0.15); fx.out(tl, swamp, cue('v4b:So') - 0.2);
  lobe2.squint(tl, cue('v4b:far') + 0.2, 0.6, 0.3); lobe2.surprise(tl, cue('v4b:swamp') - 0.05, 0.9);
  tl.to(lobe2, { rotation: 4, duration: 0.12, yoyo: true, repeat: 5, ease: 'sine.inOut' }, cue('v4b:swamp') - 0.05); tl.set(lobe2, { rotation: 0 }, cue('v4b:swamp') + 0.7);
  // the gate
  const gateS = svgLayer(world);
  const gate = svg('g', {}, [svg('rect', { x: GX - 16, y: 330, width: 32, height: 155, rx: 12, fill: C.cyan }), svg('rect', { x: GX - 16, y: 555, width: 32, height: 170, rx: 12, fill: C.cyan }),
    svg('rect', { x: GX - 30, y: 480, width: 60, height: 12, rx: 6, fill: '#1C9CC4' }), svg('rect', { x: GX - 30, y: 548, width: 60, height: 12, rx: 6, fill: '#1C9CC4' })]);
  gateS.appendChild(gate); gsap.set(gateS, { autoAlpha: 0 });
  tl.fromTo(gateS, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.4, ease: 'back.out(1.6)', immediateRender: false }, GATE); ctx.sfx('thud', GATE + 0.1, { gain: 0.45 });
  const bets = keyPhrase(world, 'The world stays *put*', { x: 960, y: 880, size: 88 }); fx.in(tl, bets, cue('v4b:world') - 0.1); fx.out(tl, bets, cue('v4b:checks') - 0.25);
  const cwm = keyPhrase(world, 'Check what *matters*', { x: 960, y: 880, size: 96 }); fx.in(tl, cwm, cue('v4b:checks') - 0.1); ctx.sfx('ding', cue('v4b:matters'), { gain: 0.4 });
  lobe2.lookTo(tl, cue('v4b:checks'), -1, 0, 0.3);
  const w4bout = cue('v5') - 0.3;
  tl.to(AST, { a: 0, duration: 0.3 }, w4bout);
  for (const n of [eyeS, gateS, cwm]) fx.out(tl, n, w4bout);
  tl.to(lobe2, { x: 1600, y: 600, scale: 0.7, duration: 0.6, ease: 'power3.inOut' }, w4bout);

  // ============================================================ w5: motion grabs attention; four ways to hide it
  const never = keyPhrase(world, 'You never *find* *out*', { x: 860, y: 470, size: 110 }); fx.in(tl, never, cue('v5:never') - 0.15); fx.out(tl, never, cue('v5:Real') - 0.25);
  lobe2.lookTo(tl, cue('v5:never'), -0.8, -0.2);
  const mv = el('div', 'layer'); world.appendChild(mv); const ms = svgLayer(mv);
  const ball = svg('circle', { cx: 520, cy: 520, r: 60, fill: C.sun }); ms.appendChild(ball);
  const lines = svg('g', { opacity: 0 }); for (const [dy, len] of [[-40, 120], [0, 170], [40, 120]]) lines.appendChild(svg('line', { x1: 430, y1: 520 + dy, x2: 430 - len, y2: 520 + dy, stroke: C.paper, 'stroke-width': 10, 'stroke-linecap': 'round' }));
  ms.appendChild(lines);
  gsap.set(mv, { autoAlpha: 0 }); tl.to(mv, { autoAlpha: 1, duration: 0.2 }, cue('v5:changes') - 0.2);
  tl.fromTo(ball, { attr: { cx: 300 } }, { attr: { cx: 720 }, duration: 0.5, ease: 'power2.out', immediateRender: false }, cue('v5:motion') - 0.15);
  tl.fromTo(lines, { opacity: 0, x: -220 }, { opacity: 1, x: 200, duration: 0.5, ease: 'power2.out', immediateRender: false }, cue('v5:motion') - 0.15);
  tl.to(lines, { opacity: 0.7, duration: 0.2 }, cue('v5:motion') + 0.4);
  const grab = arrow(ms, 1440, 560, 820, 530, { color: C.sun, width: 10, bend: 0.12 });
  gsap.set(grab, { opacity: 0 }); tl.to(grab, { opacity: 1, duration: 0.01 }, cue('v5:grabs') - 0.1); fx.draw(tl, grab.path, cue('v5:grabs') - 0.1, 0.25);
  gsap.set(grab.head, { opacity: 0 }); tl.to(grab.head, { opacity: 1, duration: 0.05 }, cue('v5:grabs') + 0.12);
  lobe2.lookTo(tl, cue('v5:grabs') - 0.1, -1, -0.1, 0.08); lobe2.surprise(tl, cue('v5:grabs') - 0.05, 0.5);
  ctx.sfx('pop', cue('v5:grabs'), { gain: 0.45 });
  const free = keyPhrase(mv, 'For *free*', { x: 1120, y: 300, size: 96 }); fx.in(tl, free, cue('v5:free') - 0.15);
  const mvOut = cue('v5:Hide') - 0.25; fx.out(tl, mv, mvOut, { y: 0 });
  // four tiles
  tl.to(lobe2, { x: 1700, y: 820, scale: 0.5, duration: 0.5, ease: 'power3.inOut' }, mvOut);
  const tileX = [405, 775, 1145, 1515];
  const icons = [
    (g, w, h) => { g.fillStyle = '#34407A'; rr(g, 26, 60, 70, 50, 6); g.fill(); rr(g, 194, 60, 70, 50, 6); g.fill(); g.fillStyle = '#5E6577'; rr(g, 110, 60, 70, 50, 6); g.fill(); },
    (g, w, h) => { g.fillStyle = '#34407A'; rr(g, 60, 40, 170, 96, 8); g.fill(); g.fillStyle = '#141A38'; for (const [x, y, r] of [[100, 70, 14], [190, 100, 12], [150, 60, 10]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } g.fillStyle = '#E4DED2'; for (const [x, y, r] of [[120, 112, 11], [205, 58, 9]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } },
    (g, w, h) => { g.fillStyle = '#34407A'; rr(g, 26, 60, 100, 56, 6); g.fill(); rr(g, 164, 60, 100, 56, 6); g.fill(); g.strokeStyle = C.sun; g.lineWidth = 6; g.setLineDash([10, 8]); g.beginPath(); g.moveTo(145, 40); g.lineTo(145, 136); g.stroke(); },
    (g, w, h) => { const gr = g.createLinearGradient(40, 0, 250, 0); gr.addColorStop(0, '#4E9A5E'); gr.addColorStop(1, '#8A5BB0'); g.fillStyle = gr; rr(g, 40, 70, 210, 40, 20); g.fill(); },
  ];
  const names = ['BLINK', 'SPLASH', 'CUT', 'SLOW'], words = ['blink', 'splash', 'cut', 'slow'];
  const ftiles = icons.map((fn, i) => {
    const c = canvasCard(world, tileX[i], 470, 290, 260, (g, w, h) => { g.fillStyle = C.ink3; g.fillRect(0, 0, w, h); fn(g, w, h); }, { fill: C.ink3 });
    c.appendChild(el('div', 't-display abs', { left: 0, top: '168px', width: '290px', textAlign: 'center', fontSize: '60px', color: C.paper }, names[i]));
    return c;
  });
  ftiles.forEach((c, i) => {
    fx.in(tl, c, cue('v5:' + words[i]) - 0.2);
    tl.to(c, { boxShadow: `0 34px 60px rgba(2,4,14,.5), 0 0 0 8px ${C.sun}`, duration: 0.2 }, cue('v5:' + words[i]) - 0.05);
    ctx.sfx('pop', cue('v5:' + words[i]) - 0.1, { gain: 0.45, pitch: i * 2 });
  });
  const noM = lab(world, 'NO MOTION', 960, 230, { size: 60, color: C.cyan }); fx.in(tl, noM, cue('v5:Hide') - 0.1);
  const own = keyPhrase(world, "You're on your *own*", { x: 960, y: 780, size: 96 }); fx.in(tl, own, cue('v5:own') - 0.3);
  lobe2.lookTo(tl, cue('v5:Hide'), -1, -0.3); lobe2.squint(tl, cue('v5:own') - 0.2, 0.8, 0.35);
  const w5out = cue('v5b') - 0.3;
  for (const n of [...ftiles, noM, own, lobe2]) fx.out(tl, n, w5out);

  // ============================================================ w5b: the dropped cigarette
  const mag = el('div', 'layer'); world.appendChild(mag);
  const TX = 640;
  canvasCard(mag, TX, 470, 860, 560, (g, w, h) => {
    g.fillStyle = '#2B2F5A'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#5A2E3E'; rr(g, 60, 330, 740, 70, 18); g.fill(); g.fillStyle = '#47222F'; g.fillRect(80, 390, 700, 170);
    g.fillStyle = 'rgba(255,255,255,.12)'; g.fillRect(80, 336, 700, 8);
    g.fillStyle = '#141A38'; g.fillRect(150, 230, 120, 110); g.beginPath(); g.ellipse(210, 336, 100, 16, 0, 0, 7); g.fill(); g.fillStyle = '#8A2E3A'; g.fillRect(150, 300, 120, 18);
  }, { fill: '#2B2F5A' });
  const mgs = svgLayer(mag);
  const mh = handG(); mh.setAttribute('transform', `translate(${TX + 230} 330) rotate(-150) scale(0.8)`);
  const cig = svg('g', {}, [svg('rect', { x: -60, y: -9, width: 120, height: 18, rx: 6, fill: C.paper }), svg('rect', { x: 38, y: -9, width: 22, height: 18, rx: 5, fill: '#E0892F' })]);
  const CG = { x: TX + 150, y: 400, r: -20 };
  const setCig = () => cig.setAttribute('transform', `translate(${CG.x.toFixed(1)} ${CG.y.toFixed(1)}) rotate(${CG.r.toFixed(1)})`);
  setCig(); mgs.append(cig, mh);
  gsap.set([mag, cig, mh], { autoAlpha: 0 });
  tl.to(mag, { autoAlpha: 1, duration: 0.3 }, cue('v5b') - 0.15); ctx.sfx('swish', cue('v5b') - 0.1, { gain: 0.35 });
  const magi = keyPhrase(mag, 'Magicians *know*', { x: TX, y: 120, size: 80 }); fx.in(tl, magi, cue('v5b:live') - 0.1); fx.out(tl, magi, cue('v5b:In') - 0.2);
  tl.to([cig, mh], { autoAlpha: 1, duration: 0.3 }, cue('v5b:magician') - 0.2);
  tl.to(CG, { y: 560, r: 70, x: TX + 110, duration: 0.55, ease: 'power2.in', onUpdate: setCig }, cue('v5b:dropping') - 0.05);
  tl.to(CG, { y: 548, duration: 0.12, ease: 'power2.out', yoyo: true, repeat: 1, onUpdate: setCig }, cue('v5b:dropping') + 0.5);
  ctx.sfx('drop', cue('v5b:dropping') + 0.45, { gain: 0.4 });
  const plain = lab(mag, 'IN PLAIN VIEW', TX, 820, { size: 56, color: C.cyan }); fx.in(tl, plain, cue('v5b:plain') - 0.15); fx.out(tl, plain, cue('v5b:And') - 0.25);
  const twenty = []; for (let r = 0; r < 4; r++) for (let i = 0; i < 5; i++) twenty.push(figure(world, { x: 1450 + (i - 2) * 92, y: 300 + r * 100, size: 76, color: C.paper }));
  twenty.forEach((f, i) => fx.in(tl, f, cue('v5b:twenty') - 0.3 + i * 0.02, { dur: 0.28 }));
  const lit2 = new Set([6, 13]);
  twenty.forEach((f, i) => { if (lit2.has(i)) tl.to(f.querySelectorAll('path, circle'), { fill: C.sun, duration: 0.2 }, cue('v5b:two') - 0.1); else tl.to(f, { opacity: 0.3, duration: 0.3 }, cue('v5b:two') - 0.1); });
  const n2 = lab(world, '2 of 20 saw it', 1450, 720, { size: 64, color: C.paper }); fx.in(tl, n2, cue('v5b:two') - 0.1); ctx.sfx('pop', cue('v5b:two'), { gain: 0.45 });
  // the gaze wanders: seeing it did not depend on where the eyes pointed
  const gz = svg('g', { opacity: 0 }, [svg('circle', { cx: 0, cy: 0, r: 46, fill: 'none', stroke: C.sun, 'stroke-width': 6, 'stroke-dasharray': '9 9' }), svg('circle', { cx: 0, cy: 0, r: 8, fill: C.sun })]);
  mgs.appendChild(gz);
  const GZ0 = cue('v5b:And') - 0.1;
  ctx.onFrame((t) => { const u = t - GZ0; gz.setAttribute('transform', `translate(${(TX + 230 * Math.sin(u * 1.3) + 60 * Math.sin(u * 3.1)).toFixed(1)} ${(450 + 110 * Math.sin(u * 0.9 + 1) + 30 * Math.cos(u * 2.3)).toFixed(1)})`); });
  tl.to(gz, { opacity: 1, duration: 0.3 }, GZ0);
  const notW = lab(mag, 'NOT ABOUT WHERE EYES POINTED', TX, 820, { size: 52, color: C.cyan }); fx.in(tl, notW, cue('v5b:depend') - 0.15);
  const w5bout = cue('v6') - 0.3;
  for (const n of [mag, ...twenty, n2]) fx.out(tl, n, w5bout);

  // ============================================================ w6: detail on demand
  const SHP = offscreen(1280, 720, (g) => drawCafe(g, 'A', {}));
  const BLR = offscreen(1280, 720, (g) => { g.filter = 'blur(16px)'; g.drawImage(SHP, -30, -30, 1340, 780); g.filter = 'none'; });
  const dc = card(world, { x: 960, y: 470, w: 1280, h: 720, fill: '#2A3463', radius: 24, rim: 'rgba(255,255,255,.25)' }); dc.style.overflow = 'hidden'; gsap.set(dc, { scale: 0.82 });
  const dcv = document.createElement('canvas'); dcv.width = 1280; dcv.height = 720; dcv.className = 'abs'; dc.appendChild(dcv); const dg = dcv.getContext('2d');
  gsap.set(dc, { autoAlpha: 0 }); fx.in(tl, dc, cue('v6') - 0.1);
  const W60 = cue('v6:Wherever') - 0.15;
  const spots = [[330, 340], [930, 250], [640, 420], [930, 420], [500, 520]];
  const GS = { all: 0 };
  ctx.onFrame((t) => {
    if (t < cue('v6') - 0.2 || t > ctx.dur) return;
    dg.drawImage(BLR, 0, 0);
    let gx = null, gy = null;
    if (t >= W60) {
      const k = (t - W60) / 0.62, i = Math.min(spots.length - 1, Math.floor(k)), f = sm(((k - i) - 0) / 0.2);
      const a = spots[Math.max(0, i - 1)], b = spots[i];
      gx = i === 0 ? b[0] : a[0] + (b[0] - a[0]) * f; gy = i === 0 ? b[1] : a[1] + (b[1] - a[1]) * f;
      dg.save(); dg.beginPath(); dg.arc(gx, gy, 150, 0, Math.PI * 2); dg.clip(); dg.drawImage(SHP, 0, 0); dg.restore();
    }
    if (GS.all > 0) { dg.save(); dg.globalAlpha = GS.all; dg.drawImage(SHP, 0, 0); dg.restore(); }
    if (gx != null && GS.all < 1) {
      dg.save(); dg.globalAlpha = 1 - GS.all; dg.strokeStyle = C.sun; dg.lineWidth = 8; dg.setLineDash([14, 12]);
      dg.beginPath(); dg.arc(gx, gy, 150, 0, Math.PI * 2); dg.stroke(); dg.setLineDash([]); dg.fillStyle = C.sun; dg.beginPath(); dg.arc(gx, gy, 12, 0, Math.PI * 2); dg.fill(); dg.restore();
    }
  });
  const gaps = keyPhrase(world, 'Never feel the *gaps*', { x: 960, y: 880, size: 88 }); fx.in(tl, gaps, cue('v6:feel') - 0.15); fx.out(tl, gaps, W60 - 0.1);
  const dem = lab(world, 'DETAIL ON DEMAND', 960, 880, { size: 64, color: C.cyan }); fx.in(tl, dem, W60 + 0.05);
  tl.to(GS, { all: 1, duration: 0.6, ease: 'power2.inOut' }, cue('v6:there#2') - 0.1); ctx.sfx('shimmer', cue('v6:there#2'), { gain: 0.35 });
  fx.out(tl, dem, cue('v6:all') - 0.1);
  const along = keyPhrase(world, 'There all *along*', { x: 960, y: 880, size: 88 }); fx.in(tl, along, cue('v6:all') - 0.05);
  const w6out = E('v6') + 0.05;
  fx.out(tl, dc, w6out); fx.out(tl, along, w6out);

  // ============================================================ w7: back to the shelf, to the end of the chapter
  shelfIn(cue('v7') - 0.55, 0.5); lobe.look(1, 0.15);
  lobe.blink(tl, cue('v7:back')); lobe.lookTo(tl, cue('v7:shelf') - 0.2, 1, 0.2);
}
