// Chapter 2 (Test 2 / 5 and Test 3 / 5): the flicker test, the hint test, the mudsplash test, a shelf check.
// f1 the rule as a small diagram (picture | gray | picture, abstract icons, no spoiler). fh1-fh2 (and f2's words): the
// street picture on a still panel, A 34 frames / blank 14 / A' 34 / blank 14 (whole 60 fps frames from cue('fh1') to the
// end of fh2; the blank is the card only, in the picture's mean colour). f3 stop on A, ring on the tree, A | B side by
// side. fh3 the same two alternate with no blank (48 / 48 frames). f5 frame | gray | frame, "The blink hides the jolt".
// f5b-fh4 the harbor: a sun arrow on "Watch the boat", then the same flicker cycle (sail paper <-> sun). f5c stop on A'.
// f6 a strip of flicker cycles + stopwatch (about 11 s, close to a minute, under a second). f7-m1 the house front: A and
// A' every 60 frames, no blank, 6 splashes (21 frames) away from the window at each switch. m2 A | B, m3 the splashes
// pull the eyes, 40 s. m4 the shelf (shelfP), sun ring on the mug, "Mug: same".
import { C, el, svg, clamp } from '/engine/js/core.js';
import { background, label, keyPhrase, tag, card, Lobe, fx, svgLayer, arrow, canvas2d } from '/engine/js/kit.js';
import { drawShelf, shelfP, mugAt } from './lib/shelf.js';
import {
  PW, PH, pics, picCard, toStage, stillPanel, drawStreet, drawHarbor, drawHouse, TREE, SAIL, WIN,
  splashSet, drawSplashes, splash, stopwatch, sunRing, ringIn, frameOf, flickState,
} from './lib/c24_pics.js';

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx, { fixed: 0 });
  const world = ctx.layer('world', 10), calm = ctx.layer('calm', 25), stim = ctx.layer('stim', 30), top = ctx.layer('top', 35), ui = ctx.layer('ui', 40);
  for (const l of [world, calm, stim, top, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);
  const B = (id) => ctx.beat(id);
  const STREET = pics(drawStreet), HARBOR = pics(drawHarbor), HOUSE = pics(drawHouse);
  const ov = svgLayer(top);   // rings, arrows, sparks (stage px)

  // tags: shown between the test windows only
  const tagSpan = (text, a, b) => { const n = tag(ui, text); fx.fadeIn(tl, n, a, 0.35); fx.fadeOut(tl, n, b, 0.3); return n; };
  tagSpan('Test 2 / 5', 0.3, cue('fh1') - 0.7);
  tagSpan('Test 2 / 5', cue('f3') + 0.3, cue('fh3') - 0.7);
  tagSpan('Test 2 / 5', B('fh3').e + 0.4, cue('f5b') - 0.3);
  tagSpan('Test 2 / 5', B('fh4').e + 0.4, cue('f7') - 0.35);
  tagSpan('Test 3 / 5', cue('f7') - 0.1, cue('mh') - 0.7);
  tagSpan('Test 3 / 5', B('m1').e + 0.4, cue('m4') - 0.3);

  // still panel windows (nothing moves behind the pictures)
  const still = stillPanel(calm);
  const panel = (a, b) => { tl.to(still, { autoAlpha: 1, duration: 0.5, ease: 'none' }, a); tl.to(still, { autoAlpha: 0, duration: 0.5, ease: 'none' }, b); };
  panel(cue('fh1') - 0.95, cue('f5:Without') - 0.4);
  panel(cue('f5b') - 0.25, cue('f6') - 0.35);
  panel(cue('mh') - 0.95, cue('m3') - 0.15);

  // ------------------------------------------------------------ f1: the rule (abstract icons, no spoiler)
  const lobe = Lobe(world, { x: 1650, y: 640, size: 250 }); lobe.idle(ctx); lobe.look(-0.9, -0.2);
  fx.in(tl, lobe, 0.25, { dur: 0.4 });
  const icon = (x, gray) => {
    const c = card(world, { x, y: 470, w: 380, h: 214, fill: gray ? STREET.avg : C.ink3, radius: 20, rim: 'rgba(120,140,255,.35)' });
    if (!gray) {
      const s = svgLayer(c, { w: 380, h: 214 });
      s.append(svg('circle', { cx: 290, cy: 62, r: 26, fill: C.paper, opacity: 0.85 }),
        svg('path', { d: 'M0 214 L0 150 L90 92 L170 150 L240 110 L380 180 L380 214 Z', fill: '#3D5276' }),
        svg('path', { d: 'M0 214 L0 182 L120 150 L220 196 L300 170 L380 200 L380 214 Z', fill: '#2E6A70' }));
    }
    return c;
  };
  const i1 = icon(420, false), i2 = icon(860, true), i3 = icon(1300, false);
  fx.in(tl, i1, cue('f1:Two') - 0.1); fx.in(tl, i3, cue('f1:versions') - 0.05);
  gsap.set(i1, { x: 640 }); gsap.set(i3, { x: 1080 });
  tl.to(i1, { x: 420, duration: 0.5, ease: 'power3.inOut' }, cue('f1:gray') - 0.4); tl.to(i3, { x: 1300, duration: 0.5, ease: 'power3.inOut' }, cue('f1:gray') - 0.4);
  fx.in(tl, i2, cue('f1:gray') - 0.1);
  ctx.sfx('swish', cue('f1:Two') - 0.1, { gain: 0.4 }); ctx.sfx('pop', cue('f1:gray') - 0.05, { gain: 0.4 });
  const lA = label(world, 'A', { x: 420, y: 640, size: 56, color: C.cyan, cls: 't-mono' }), lG = label(world, 'BLINK', { x: 860, y: 640, size: 48, color: C.cyan, cls: 't-mono' }), lB = label(world, 'B', { x: 1300, y: 640, size: 56, color: C.cyan, cls: 't-mono' });
  fx.in(tl, lA, cue('f1:gray') + 0.1); fx.in(tl, lG, cue('f1:blink') - 0.1); fx.in(tl, lB, cue('f1:gray') + 0.2);
  // "between them": a slow highlight walking A -> gray -> B
  [i1, i2, i3].forEach((c, k) => tl.to(c, { scale: 1.07, duration: 0.18, ease: 'power2.out', yoyo: true, repeat: 1 }, cue('f1:between') + k * 0.32));
  const k1 = keyPhrase(world, 'One big *change*', { x: 860, y: 820, size: 92 }); fx.in(tl, k1, cue('f1:One') - 0.1); fx.out(tl, k1, cue('f1:Find') - 0.2);
  const k2 = keyPhrase(world, '*Find* it', { x: 860, y: 820, size: 92 }); fx.in(tl, k2, cue('f1:Find') - 0.05);
  lobe.lookTo(tl, cue('f1:Two'), -1, -0.3); lobe.lookTo(tl, cue('f1:gray'), -0.6, -0.3); lobe.blink(tl, cue('f1:them'));
  lobe.surprise(tl, cue('f1:different') - 0.1, 0.6); lobe.lookTo(tl, cue('f1:Find'), 0, 0);
  for (const n of [i1, i2, i3, lA, lG, lB]) fx.out(tl, n, cue('fh1') - 0.95);
  fx.out(tl, k2, Math.max(cue('f1:Find') + 0.3, cue('fh1') - 0.95));   // the paid voice runs straight into the hold: never exit before entering
  fx.out(tl, lobe, cue('fh1') - 0.95);

  // ------------------------------------------------------------ fh1-fh2 (+f2), f3, f4-fh3: the street
  const st = picCard(stim, STREET);
  gsap.set(st, { autoAlpha: 0 }); tl.to(st, { autoAlpha: 1, duration: 0.3, ease: 'none' }, cue('fh1') - 0.4);
  const F0 = frameOf(ctx, cue('fh1')), FE = frameOf(ctx, B('fh2').e);
  const G0 = frameOf(ctx, cue('fh3')), GE = frameOf(ctx, B('fh3').e);
  ctx.onFrame((t) => {
    const f = frameOf(ctx, t);
    let s = 'A';
    if (f >= F0 && f < FE) s = flickState(f - F0);
    else if (f >= G0 && f < GE) s = (f - G0) % 96 < 48 ? 'A' : 'B';
    st.show(s);
  });
  // f3: ring on the tree, then A | B
  const SB = { x: 540, y: 480, s: 0.6 }, SB2 = { x: 1380, y: 480, s: 0.6 };
  const [tx, ty] = toStage(TREE.x, TREE.y);
  const rT = sunRing(ov, tx, ty, TREE.r); ringIn(tl, rT, cue('f3:tree') - 0.15); ctx.sfx('ding', cue('f3:tree') - 0.1, { gain: 0.45 });
  tl.to(rT, { opacity: 0, duration: 0.2 }, cue('f3:there') - 0.3);
  tl.to(st, { x: SB.x, y: SB.y, scale: SB.s, duration: 0.6, ease: 'power3.inOut' }, cue('f3:there') - 0.3);
  const st2 = picCard(stim, STREET, { x: SB2.x, y: SB2.y, scale: SB2.s }); st2.show('B');
  fx.in(tl, st2, cue('f3:gone') - 0.12); ctx.sfx('swish', cue('f3:gone') - 0.12, { gain: 0.4 });
  const lsA = label(top, 'A', { x: SB.x, y: SB.y - 270, size: 56, color: C.cyan, cls: 't-mono' }), lsB = label(top, 'B', { x: SB2.x, y: SB2.y - 270, size: 56, color: C.cyan, cls: 't-mono' });
  fx.in(tl, lsA, cue('f3:there')); fx.in(tl, lsB, cue('f3:gone'));
  const ra = sunRing(ov, ...toStage(TREE.x, TREE.y, SB), TREE.r * SB.s, { width: 7 }), rb = sunRing(ov, ...toStage(TREE.x, TREE.y, SB2), TREE.r * SB2.s, { width: 7 });
  ringIn(tl, ra, cue('f3:back') - 0.1); ringIn(tl, rb, cue('f3:back') + 0.05);
  tl.to([ra, rb], { opacity: 0.35, duration: 0.25, yoyo: true, repeat: 1 }, cue('f3:whole'));
  // f4: back to one big card, "no blink"
  tl.to([ra, rb], { opacity: 0, duration: 0.2 }, cue('f4') - 0.3); fx.out(tl, lsA, cue('f4') - 0.3); fx.out(tl, lsB, cue('f4') - 0.3);
  fx.out(tl, st2, cue('f4') - 0.25);
  tl.to(st, { x: 960, y: 500, scale: 1, duration: 0.7, ease: 'power3.inOut' }, cue('f4') - 0.1);
  const lNo = label(top, 'NO BLINK', { x: 960, y: 100, size: 48, color: C.cyan, cls: 't-mono' });
  fx.in(tl, lNo, cue('f4:without') - 0.1); fx.fadeOut(tl, lNo, cue('fh3') - 0.35, 0.25);
  // f5 "Instant": the card steps back, then out
  tl.to(st, { y: 420, scale: 0.62, duration: 0.45, ease: 'power3.inOut' }, cue('f5') - 0.05);
  const kI = keyPhrase(top, '*Instant*', { x: 960, y: 790, size: 110 }); fx.in(tl, kI, cue('f5') + 0.05);
  fx.out(tl, st, cue('f5:Without') - 0.3); fx.out(tl, kI, cue('f5:Without') - 0.3);

  // ------------------------------------------------------------ f5: frame | gray | frame
  const TS = 0.375;
  const tA = picCard(world, STREET, { x: 690, y: 420, scale: TS }), tB = picCard(world, STREET, { x: 1230, y: 420, scale: TS }); tB.show('B');
  const tG = card(world, { x: 960, y: 420, w: PW, h: PH, fill: STREET.avg, radius: 24, rim: 'rgba(255,255,255,.16)' }); gsap.set(tG, { scale: TS });
  fx.in(tl, tA, cue('f5:Without') - 0.1); fx.in(tl, tB, cue('f5:Without') + 0.05); ctx.sfx('swish', cue('f5:Without') - 0.1, { gain: 0.4 });
  const kJ = keyPhrase(world, '*Jumps* out', { x: 960, y: 800, size: 96 }); fx.in(tl, kJ, cue('f5:jumps') - 0.1); fx.out(tl, kJ, cue('f5:covers') - 0.35);
  // spark (motion lines) on the tree in B
  const sp = svg('g', {}); ov.appendChild(sp);
  const [sx, sy] = toStage(TREE.x, TREE.y, { x: 1230, y: 420, s: TS });
  for (let k = 0; k < 8; k++) { const a = (k / 8) * Math.PI * 2 + 0.2; sp.appendChild(svg('line', { x1: sx + 66 * Math.cos(a), y1: sy + 66 * Math.sin(a), x2: sx + 96 * Math.cos(a), y2: sy + 96 * Math.sin(a), stroke: C.sun, 'stroke-width': 8, 'stroke-linecap': 'round' })); }
  gsap.set(sp, { autoAlpha: 0, svgOrigin: `${sx} ${sy}` });
  for (const w of ['f5:jumps', 'f5:flicker']) { tl.fromTo(sp, { autoAlpha: 1, scale: 0.7 }, { autoAlpha: 0, scale: 1.25, duration: 0.5, ease: 'power2.out', immediateRender: false }, cue(w) - 0.05); ctx.sfx('pop', cue(w) - 0.05, { gain: 0.35, pitch: 3 }); }
  const lMo = label(world, 'MOTION', { x: 1230, y: 620, size: 48, color: C.sun, cls: 't-mono' }); fx.in(tl, lMo, cue('f5:motion') - 0.1); fx.out(tl, lMo, cue('f5:covers') - 0.3);
  // the blink slides in between
  tl.to(tA, { x: 480, duration: 0.5, ease: 'power3.inOut' }, cue('f5:covers') - 0.4); tl.to(tB, { x: 1440, duration: 0.5, ease: 'power3.inOut' }, cue('f5:covers') - 0.4);
  fx.in(tl, tG, cue('f5:covers') - 0.05); ctx.sfx('pop', cue('f5:covers'), { gain: 0.4 });
  const lf1 = label(world, 'FRAME', { x: 480, y: 600, size: 48, color: C.cyan, cls: 't-mono' }), lf2 = label(world, 'GRAY', { x: 960, y: 600, size: 48, color: C.cyan, cls: 't-mono' }), lf3 = label(world, 'FRAME', { x: 1440, y: 600, size: 48, color: C.cyan, cls: 't-mono' });
  fx.in(tl, lf1, cue('f5:covers')); fx.in(tl, lf2, cue('f5:covers') + 0.1); fx.in(tl, lf3, cue('f5:covers') + 0.2);
  const kH = keyPhrase(world, 'The blink hides the *jolt*', { x: 960, y: 800, size: 92 }); fx.in(tl, kH, cue('f5:flicker#2') - 0.1);
  // "piece by piece": a search box stepping over B (one step per 0.34 s)
  const scan = svg('rect', { x: -40, y: -34, width: 80, height: 68, rx: 8, fill: 'none', stroke: C.sun, 'stroke-width': 6 }); ov.appendChild(scan);
  const SC = [[-190, -90], [-60, -90], [70, -90], [190, -90], [190, 20], [60, 20], [-70, 20], [-190, 20], [-190, 100], [-60, 100]];
  gsap.set(scan, { autoAlpha: 0, x: 1440 + SC[0][0], y: 420 + SC[0][1] });
  tl.to(scan, { autoAlpha: 1, duration: 0.15 }, cue('f5:search') - 0.1);
  SC.forEach(([dx, dy], k) => { if (k) tl.to(scan, { x: 1440 + dx, y: 420 + dy, duration: 0.16, ease: 'power2.inOut' }, cue('f5:search') + k * 0.34 - 0.1); });
  for (const n of [tA, tB, tG, lf1, lf2, lf3, kH]) fx.out(tl, n, cue('f5b') - 0.35);
  tl.to(scan, { autoAlpha: 0, duration: 0.2 }, cue('f5b') - 0.35);

  // ------------------------------------------------------------ f5b-fh4-f5c: the harbor (with a hint)
  const hb = picCard(stim, HARBOR);
  gsap.set(hb, { autoAlpha: 0 }); tl.to(hb, { autoAlpha: 1, duration: 0.35, ease: 'none' }, cue('f5b:more') - 0.1);
  ctx.sfx('swish', cue('f5b:more') - 0.1, { gain: 0.35 });
  const lHint = label(top, 'HINT', { x: 960, y: 100, size: 48, color: C.cyan, cls: 't-mono' });
  fx.in(tl, lHint, cue('f5b:hint') - 0.1); fx.fadeOut(tl, lHint, cue('fh4') - 0.3, 0.25);
  const aw = svg('g', {}); ov.appendChild(aw);
  const aU = arrow(aw, 1010, 805, 735, 640, { color: '#070B1C', width: 22, bend: 0.18 }), aS = arrow(aw, 1010, 805, 735, 640, { color: C.sun, width: 11, bend: 0.18 });
  gsap.set(aw, { autoAlpha: 0 });
  tl.to(aw, { autoAlpha: 1, duration: 0.12 }, cue('f5b:Watch') - 0.1); fx.draw(tl, aS.path, cue('f5b:Watch') - 0.1, 0.35); fx.draw(tl, aU.path, cue('f5b:Watch') - 0.1, 0.35);
  tl.to(aw, { autoAlpha: 0, duration: 0.2 }, cue('fh4') - 0.3);
  ctx.sfx('pop', cue('f5b:boat') - 0.05, { gain: 0.4 });
  const H0 = frameOf(ctx, cue('fh4')), HE = frameOf(ctx, B('fh4').e);
  const TOG = [0, 0.5, 1.0, 1.5].map((d) => cue('f5c:the#2') - 0.2 + d);   // "the change is obvious": a few slow swaps, ending on B
  ctx.onFrame((t) => {
    const f = frameOf(ctx, t);
    let s = 'A';
    if (f >= H0 && f < HE) s = flickState(f - H0);
    else if (f >= HE) { s = 'B'; const n = TOG.filter((x) => t >= x).length; if (n > 0 && n < 4) s = n % 2 ? 'A' : 'B'; }
    hb.show(s);
  });
  const rS = sunRing(ov, ...toStage(SAIL.x, SAIL.y), SAIL.r); ringIn(tl, rS, cue('f5c:sail') - 0.15); ctx.sfx('ding', cue('f5c:sail') - 0.1, { gain: 0.45 });
  tl.to(rS, { opacity: 0, duration: 0.2 }, cue('f5c:When') - 0.3);
  const HS = { x: 960, y: 420, s: 0.72 };
  tl.to(hb, { x: HS.x, y: HS.y, scale: HS.s, duration: 0.6, ease: 'power3.inOut' }, cue('f5c:When') - 0.3);
  // attention already on the spot: a soft sun spotlight ring stays on the sail
  const rS2 = sunRing(ov, ...toStage(SAIL.x, SAIL.y, HS), SAIL.r * HS.s, { width: 8 }); ringIn(tl, rS2, cue('f5c:attention') - 0.1);
  const lSp = label(top, 'ATTENTION HERE', { x: toStage(SAIL.x, SAIL.y, HS)[0], y: 120, size: 48, color: C.sun, cls: 't-mono' }); fx.in(tl, lSp, cue('f5c:spot') - 0.15);
  const kC = keyPhrase(top, 'Attention *compares*', { x: 960, y: 820, size: 100 }); fx.in(tl, kC, cue('f5c:Attention#2') - 0.1);
  for (const n of [hb, kC, lSp]) fx.out(tl, n, cue('f6') - 0.4); tl.to(rS2, { opacity: 0, duration: 0.2 }, cue('f6') - 0.4);

  // ------------------------------------------------------------ f6: the classic numbers
  const STW = 104, STH = 58, SGW = 30, GAP = 6, NT = 11;
  const stripW = NT * STW + (NT - 1) * SGW + (2 * NT - 2) * GAP, sx0 = 960 - stripW / 2, SY = 240;
  const strip = canvas2d(world, { w: stripW, h: STH, x: sx0, y: SY - STH / 2 });
  {
    const g = strip.g; let x = 0;
    for (let i = 0; i < NT; i++) {
      g.save(); g.beginPath(); g.roundRect(x, 0, STW, STH, 6); g.clip(); g.drawImage(i % 2 ? STREET.B : STREET.A, x, 0, STW, STH); g.restore(); x += STW + GAP;
      if (i < NT - 1) { g.fillStyle = STREET.avg; g.beginPath(); g.roundRect(x, 0, SGW, STH, 4); g.fill(); x += SGW + GAP; }
    }
  }
  gsap.set(strip.cv, { autoAlpha: 0, clipPath: 'inset(0 100% 0 0)' });
  tl.to(strip.cv, { autoAlpha: 1, duration: 0.1 }, cue('f6:classic') - 0.1); tl.to(strip.cv, { clipPath: 'inset(0 0% 0 0)', duration: 0.9, ease: 'power2.out' }, cue('f6:classic') - 0.1);
  ctx.sfx('whoosh', cue('f6:classic') - 0.1, { gain: 0.35 });
  const ph = svg('rect', { x: -4, y: SY - 46, width: 8, height: 92, rx: 4, fill: C.sun }); ov.appendChild(ph);
  gsap.set(ph, { autoAlpha: 0, x: sx0 }); tl.to(ph, { autoAlpha: 1, duration: 0.2 }, cue('f6:changes') - 0.2);
  tl.to(ph, { x: sx0 + stripW, duration: cue('f6:Without') - cue('f6:changes'), ease: 'none' }, cue('f6:changes') - 0.2);
  tl.to(ph, { autoAlpha: 0, duration: 0.2 }, cue('f6:Without') - 0.3);
  const lNob = label(world, 'things nobody cared about', { x: 960, y: 350, size: 48, color: C.cyan }); fx.in(tl, lNob, cue('f6:nobody') - 0.1);
  const swL = svgLayer(world); const sw = stopwatch(swL, 640, 640, 120); gsap.set(sw, { autoAlpha: 0, svgOrigin: '640 640' });
  tl.fromTo(sw, { autoAlpha: 0, scale: 0.7 }, { autoAlpha: 1, scale: 1, duration: 0.38, ease: 'back.out(1.6)', immediateRender: false }, cue('f6:took') - 0.2);
  const wS = { p: 0 }; const wset = () => sw.set(wS.p);
  tl.to(wS, { p: 11 / 60, duration: 0.8, ease: 'power2.out', onUpdate: wset }, cue('f6:eleven') - 0.2);
  tl.to(wS, { p: 0.97, duration: 1.0, ease: 'power2.inOut', onUpdate: wset }, cue('f6:close') - 0.2);
  tl.to(wS, { p: 1 / 60, duration: 0.6, ease: 'power2.inOut', onUpdate: wset }, cue('f6:under') - 0.2);
  const n11 = label(world, '≈ 11 s', { x: 1200, y: 600, size: 150, color: C.sun, cls: 't-display' });
  const avg = label(world, 'on average', { x: 1200, y: 730, size: 48, color: C.paper });
  fx.in(tl, n11, cue('f6:eleven') - 0.1); fx.in(tl, avg, cue('f6:average') - 0.1);
  fx.out(tl, n11, cue('f6:close') - 0.3); fx.out(tl, avg, cue('f6:close') - 0.3);
  const n60 = label(world, 'up to ~1 min', { x: 1200, y: 600, size: 130, color: C.sun, cls: 't-display' });
  fx.in(tl, n60, cue('f6:close') - 0.1); fx.out(tl, n60, cue('f6:Without') - 0.25);
  // without the blink: the strip collapses to one frame pair, "< 1 s"
  fx.fadeOut(tl, strip.cv, cue('f6:Without') - 0.3, 0.25); fx.out(tl, lNob, cue('f6:Without') - 0.3);
  const one = canvas2d(world, { w: 2 * STW * 2 + GAP, h: STH * 2, x: 960 - (2 * STW * 2 + GAP) / 2, y: SY - STH });
  one.g.drawImage(STREET.A, 0, 0, STW * 2, STH * 2); one.g.drawImage(STREET.B, STW * 2 + GAP, 0, STW * 2, STH * 2);
  fx.in(tl, one.cv, cue('f6:blink') - 0.1);
  const lNb = label(world, 'no blink', { x: 960, y: 350, size: 48, color: C.cyan }); fx.in(tl, lNb, cue('f6:blink'));
  const n1 = label(world, '< 1 s', { x: 1200, y: 600, size: 150, color: C.sun, cls: 't-display' }); fx.in(tl, n1, cue('f6:under') - 0.1);
  ctx.sfx('pop', cue('f6:eleven') - 0.1, { gain: 0.45 }); ctx.sfx('pop', cue('f6:close') - 0.1, { gain: 0.45, pitch: -3 }); ctx.sfx('ding', cue('f6:under') - 0.1, { gain: 0.4 });
  for (const n of [one.cv, lNb, n1, sw]) fx.out(tl, n, cue('f7') - 0.35);

  // ------------------------------------------------------------ f7: no blink, just splashes
  const kNb = keyPhrase(world, 'No *blink*', { x: 960, y: 500, size: 130 }); fx.in(tl, kNb, cue('f7:No') - 0.1); fx.out(tl, kNb, cue('f7:Just') - 0.25);
  const kSp = keyPhrase(world, 'Just *splashes*', { x: 960, y: 500, size: 130 }); fx.in(tl, kSp, cue('f7:splashes') - 0.2);
  const splC = canvas2d(world); { const R = ctx.rng('f7'); [[520, 330, 40], [1420, 360, 34], [600, 700, 30], [1350, 690, 44], [960, 760, 26]].forEach(([x, y, r], k) => splash(splC.g, x, y, r, k % 2 ? 'rgba(228,222,210,.85)' : 'rgba(150,160,200,.85)', R)); }
  gsap.set(splC.cv, { autoAlpha: 0 }); tl.to(splC.cv, { autoAlpha: 1, duration: 0.2 }, cue('f7:few') - 0.1);
  ctx.sfx('drop', cue('f7:few') - 0.05, { gain: 0.35 });
  fx.out(tl, kSp, Math.max(cue('f7:splashes') + 0.35, cue('mh') - 0.95)); fx.fadeOut(tl, splC.cv, cue('mh') - 0.95, 0.25);

  // ------------------------------------------------------------ mh-m1: the house front, splashes at every switch
  const hs = picCard(stim, HOUSE);
  gsap.set(hs, { autoAlpha: 0 }); tl.to(hs, { autoAlpha: 1, duration: 0.3, ease: 'none' }, cue('mh') - 0.45);
  const M0 = frameOf(ctx, cue('mh')), ME = frameOf(ctx, B('m1').e);
  const SR = ctx.rng('splashes'), SETS = [];
  for (let k = 0; k < 40; k++) SETS.push(splashSet(SR, 6, WIN, 60));
  const m2Set = SETS[39];
  let drawn = -1;
  const T_LAND = cue('m2:splashes') - 0.1, T_M3 = cue('m3') - 0.15;
  ctx.onFrame((t) => {
    const f = frameOf(ctx, t);
    let s = 'A', set = -1;
    if (f >= M0 && f < ME) { const k = Math.floor((f - M0) / 60); s = k % 2 ? 'B' : 'A'; if (k >= 1 && (f - M0) % 60 < 21) set = k; }
    else if (t >= T_M3) set = 99;   // m3: one set of splashes stays on as a diagram
    hs.show(s);
    if (set !== drawn) { drawn = set; hs.over.clearRect(0, 0, PW, PH); if (set >= 0) drawSplashes(hs.over, set === 99 ? SETS[0] : SETS[set]); }
  });
  // m2: ring on the window, A | B
  const [wx, wy] = [WIN.x + WIN.w / 2, WIN.y + WIN.h / 2], wr = 205;
  const rW = sunRing(ov, ...toStage(wx, wy), wr); ringIn(tl, rW, cue('m2:window') - 0.15); ctx.sfx('ding', cue('m2:window') - 0.1, { gain: 0.45 });
  tl.to(rW, { opacity: 0, duration: 0.2 }, cue('m2:there') - 0.3);
  tl.to(hs, { x: SB.x, y: SB.y, scale: SB.s, duration: 0.6, ease: 'power3.inOut' }, cue('m2:there') - 0.3);
  const hs2 = picCard(stim, HOUSE, { x: SB2.x, y: SB2.y, scale: SB2.s }); hs2.show('B');
  fx.in(tl, hs2, cue('m2:gone') - 0.12); ctx.sfx('swish', cue('m2:gone') - 0.12, { gain: 0.4 });
  const lmA = label(top, 'A', { x: SB.x, y: SB.y - 270, size: 56, color: C.cyan, cls: 't-mono' }), lmB = label(top, 'B', { x: SB2.x, y: SB2.y - 270, size: 56, color: C.cyan, cls: 't-mono' });
  fx.in(tl, lmA, cue('m2:there')); fx.in(tl, lmB, cue('m2:gone'));
  const rwa = sunRing(ov, ...toStage(wx, wy, SB), wr * SB.s, { width: 7 }), rwb = sunRing(ov, ...toStage(wx, wy, SB2), wr * SB2.s, { width: 7 });
  ringIn(tl, rwa, cue('m2:back') - 0.1); ringIn(tl, rwb, cue('m2:back') + 0.05);
  // "every time the splashes landed": the splashes of one switch land on B
  gsap.set(hs2.over.canvas, { autoAlpha: 0 }); drawSplashes(hs2.over, m2Set);
  tl.to(hs2.over.canvas, { autoAlpha: 1, duration: 0.12 }, T_LAND); ctx.sfx('drop', T_LAND, { gain: 0.35 });
  // m3: back to one card (A + one set of splashes) as a diagram
  tl.to([rwa, rwb], { opacity: 0, duration: 0.2 }, cue('m3') - 0.35); fx.out(tl, lmA, cue('m3') - 0.35); fx.out(tl, lmB, cue('m3') - 0.35); fx.out(tl, hs2, cue('m3') - 0.3);
  const MS = { x: 760, y: 470, s: 0.62 };
  tl.to(hs, { x: MS.x, y: MS.y, scale: MS.s, duration: 0.6, ease: 'power3.inOut' }, cue('m3') - 0.15);
  const [w0x, w0y] = toStage(WIN.x, WIN.y, MS);
  const dash = svg('rect', { x: w0x - 10, y: w0y - 10, width: WIN.w * MS.s + 20, height: WIN.h * MS.s + 20, rx: 10, fill: 'none', stroke: C.paper, 'stroke-width': 5, 'stroke-dasharray': '14 10', opacity: 0 }); ov.appendChild(dash);
  tl.to(dash, { opacity: 1, duration: 0.3 }, cue('m3:never') - 0.1);
  const lNt = label(top, 'never touched the window', { x: 760, y: 790, size: 48, color: C.cyan }); fx.in(tl, lNt, cue('m3:touched') - 0.1);
  // the eye, pulled to the splashes
  const eye = svg('g', {}, [
    svg('path', { d: 'M1400 300 Q1500 220 1600 300 Q1500 380 1400 300 Z', fill: C.paper }),
    svg('circle', { cx: 1500, cy: 300, r: 30, fill: '#1C9CC4' }), svg('circle', { cx: 1500, cy: 300, r: 14, fill: C.ink }),
  ]);
  ov.appendChild(eye); gsap.set(eye, { autoAlpha: 0, svgOrigin: '1500 300' });
  tl.fromTo(eye, { autoAlpha: 0, scale: 0.6 }, { autoAlpha: 1, scale: 1, duration: 0.35, ease: 'back.out(1.6)', immediateRender: false }, cue('m3:eyes') - 0.2);
  const pulls = SETS[0].slice().sort((a, b) => b.x - a.x).slice(0, 3);
  const arrs = pulls.map((s, k) => { const [px, py] = toStage(s.x, s.y, MS); const a = arrow(ov, 1440, 330 + k * 20, px + 26, py - 10, { color: C.sun, width: 8, bend: 0.12 }); gsap.set(a, { autoAlpha: 0 }); return a; });
  arrs.forEach((a, k) => { const at = cue('m3:something') - 0.2 + k * 0.3; tl.to(a, { autoAlpha: 1, duration: 0.1 }, at); fx.draw(tl, a.path, at, 0.3); ctx.sfx('tick', at, { gain: 0.3, pitch: k * 2 }); });
  for (const n of [hs, lNt]) fx.out(tl, n, cue('m3:In') - 0.3);
  tl.to([dash, eye, ...arrs], { autoAlpha: 0, duration: 0.2 }, cue('m3:In') - 0.3);
  // the study: a small splashed house + a stopwatch running to 40 s
  const sw2L = svgLayer(world); const sw2 = stopwatch(sw2L, 640, 520, 150); gsap.set(sw2, { autoAlpha: 0, svgOrigin: '640 520' });
  tl.fromTo(sw2, { autoAlpha: 0, scale: 0.7 }, { autoAlpha: 1, scale: 1, duration: 0.38, ease: 'back.out(1.6)', immediateRender: false }, cue('m3:study') - 0.2);
  const w2 = { p: 0 }; tl.to(w2, { p: 40 / 60, duration: cue('m3:seconds') - cue('m3:splashes#2'), ease: 'none', onUpdate: () => sw2.set(w2.p) }, cue('m3:splashes#2'));
  const mini = picCard(world, HOUSE, { x: 1290, y: 470, scale: 0.36 }); drawSplashes(mini.over, SETS[3]);
  fx.in(tl, mini, cue('m3:splashes#2') - 0.1); ctx.sfx('swish', cue('m3:splashes#2') - 0.1, { gain: 0.35 });
  const lPv = label(world, 'in plain view', { x: 1290, y: 660, size: 48, color: C.cyan }); fx.in(tl, lPv, cue('m3:plain') - 0.1);
  fx.out(tl, mini, cue('m3:Some') - 0.25); fx.out(tl, lPv, cue('m3:Some') - 0.25);
  const lUn = label(world, 'still unseen', { x: 1290, y: 640, size: 56, color: C.coral }); fx.in(tl, lUn, cue('m3:unseen') - 0.1);
  const n40 = label(world, '40 s', { x: 1290, y: 470, size: 170, color: C.sun, cls: 't-display' }); fx.in(tl, n40, cue('m3:forty') - 0.1);
  ctx.sfx('pop', cue('m3:forty') - 0.1, { gain: 0.45 });
  for (const n of [sw2, lUn, n40]) fx.out(tl, n, cue('m4') - 0.35);

  // ------------------------------------------------------------ m4: the shelf check
  const shelfC = canvas2d(world); const SA = cue('m4') - 0.2;
  ctx.onFrame((t) => { const a = clamp((t - SA) / 0.5); shelfC.g.clearRect(0, 0, 1920, 1080); if (a > 0) drawShelf(shelfC.g, shelfP(ctx, t), { alpha: a }); });
  const lobe4 = Lobe(world, { x: 520, y: 600, size: 300 }); lobe4.idle(ctx, { phase: 1 }); lobe4.look(0.9, 0.2);
  fx.in(tl, lobe4, cue('m4') - 0.1, { dur: 0.45 });
  const mg = mugAt();
  const rM = sunRing(ov, mg.x, mg.y, mg.r + 26); ringIn(tl, rM, cue('m4:mug') - 0.15); ctx.sfx('ding', cue('m4:mug') - 0.1, { gain: 0.45 });
  lobe4.lookTo(tl, cue('m4:mug') - 0.2, 1, 0.15); lobe4.blink(tl, cue('m4:still') + 0.2);
  const kM = keyPhrase(top, 'Mug: *same*', { x: 520, y: 870, size: 92 }); fx.in(tl, kM, cue('m4:still#2') - 0.1);
  lobe4.lookTo(tl, cue('m4:Good') - 0.1, 0.1, 0.1); lobe4.blink(tl, cue('m4:Good') + 0.1); lobe4.lookTo(tl, cue('m4:watching'), 1, 0.15);
}
