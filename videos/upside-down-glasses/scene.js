// Upside-down glasses. Format "experiment".
// Storyboard (stage x 70–1010, y 290–1200; captions ~1310).
//  1 hook    frame 0 (captions off): "YOUR BRAIN CAN GET USED TO / A WORLD TURNED" + "UPSIDE DOWN" in sun, itself
//            upside down; below, a round lens view of a little world (house, tree, sun, ground) turned upside down.
//  2 lens    headline out; kicker "ONE PSYCHOLOGIST"; a big paper figure lower left; the world returns small and
//            upright at upper right; on "lens" a cyan lens tube pops onto the figure's head; rings on "eye";
//            an arrow from the lens to the world.
//  3 flip    on "flipped" the world turns 180°; tags "UPSIDE DOWN" and "BACK TO FRONT".
//  4 days    kicker out; "8 DAYS" headline; a row of 8 day squares under the figure.
//  5 first   day 1 lights; a cup appears to the figure's right; on "left" a coral arrow goes the wrong way (left);
//            rings on the cup on "right".
//  6 sick    the figure wobbles; coral swirl dashes circle its head.
//  7 later   days 2–5 light one by one; on "moved" a sun arrow goes right, to the cup; "ALMOST NORMAL" tag.
//  8 story   lab clears; kicker "THE FAMOUS STORY"; the world grows to centre, upside down; on "flipped" it turns
//            upright with two curved arrows around it; ring on "upright".
//  9 again   world out; kicker "TRIED AGAIN"; four paper figures; cyan goggles pop on "goggles".
// 10 adapt   the figures hop on "movements"; sun checks over them on "adapted".
// 11 never   checks out; a small upside-down world bubble over each figure; on "never" coral "STILL UPSIDE DOWN";
//            the bubbles pulse one by one on "anyone".
// 12 why     kicker "ONE LEADING IDEA"; Lobe centre-low looks up at an upside-down world; on "fix" a curved flip
//            arrow, on "picture" a coral cross over it, Lobe squints.
// 13 move    a sun figure walks across the world's ground (upside down, on the "ceiling"); Lobe's eyes follow;
//            "MOVES RELEARNED" tag.
// 14 line    (captions off) "THE PICTURE NEVER / FLIPPED BACK"; the world returns to its hook place, upside down.
// 15 loop    (captions off) "Your brain just learned to live in it": the little figure walks in the upside-down
//            world, then fades; the hook headline returns: frame 0.
import { background, headline, label, kicker, fx, canvas, arrow, rings, Lobe, place, C, svg, el } from '/engine/js/kit.js';

export const tail = 0.4;
export const thumbAt = 0;
export const thumb = { line: 'COULD YOU LIVE\nLIKE *THIS*?', lobe: false };
export const captionPos = { y: 1310, yQuiet: 1290 };

const BLUE = '#5468FF', DEEP = '#3846C9';
const inOut = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const clamp01 = (v) => Math.max(0, Math.min(1, v));

// small pill tag (display type on ink)
function tag(parent, text, { x, y, color, size = 44 }) {
  const n = el('div', 't-display', { padding: '8px 20px', borderRadius: '18px', background: C.ink, color, fontSize: size + 'px', whiteSpace: 'nowrap' }, text);
  parent.appendChild(n); place(n, x, y); return n;
}

// a pawn (the kit's figure shape) drawn straight into an SVG group; bottom of the body at y + 48 s
function pawn(parent, x, y, s, color) {
  const g = svg('g', { transform: `translate(${x - 50 * s} ${y - 50 * s}) scale(${s})` });
  const body = svg('path', { d: 'M12 98 C12 66 28 50 50 50 C72 50 88 66 88 98 Z', fill: color });
  const head = svg('circle', { cx: 50, cy: 27, r: 19, fill: color });
  g.appendChild(svg('ellipse', { cx: 50, cy: 99, rx: 34, ry: 4.5, fill: 'rgba(3,5,16,.45)' }));
  g.append(body, head);
  parent.appendChild(g);
  g.parts = [body, head];
  return g;
}

// the little world inside a round lens, drawn around (0, 0) with radius R; transform driven per frame
let worldId = 0;
function world(parent, R = 260, { walker = false } = {}) {
  const id = 'wclip' + (worldId++);
  const outer = svg('g', {});               // opacity lives here
  const g = svg('g', {});                   // transform lives here
  outer.appendChild(g);
  g.appendChild(svg('defs', {}, [svg('clipPath', { id }, [svg('circle', { cx: 0, cy: 0, r: R - 2 })])]));
  const k = R / 260;
  const inner = svg('g', { 'clip-path': `url(#${id})` });
  const sc = svg('g', { transform: `scale(${k})` });
  inner.appendChild(sc);
  sc.appendChild(svg('rect', { x: -270, y: -270, width: 540, height: 540, fill: C.ink3 }));
  sc.appendChild(svg('circle', { cx: 140, cy: -140, r: 46, fill: C.sun }));
  for (const [cx, cy, r] of [[-170, -150, 26], [-140, -162, 32], [-108, -150, 24]]) sc.appendChild(svg('circle', { cx, cy, r, fill: C.paper, opacity: 0.9 }));
  sc.appendChild(svg('rect', { x: -270, y: 90, width: 540, height: 200, fill: BLUE }));
  sc.appendChild(svg('path', { d: 'M-20 90 L20 90 L60 270 L-60 270 Z', fill: DEEP }));
  // house
  sc.appendChild(svg('rect', { x: -190, y: -10, width: 150, height: 100, fill: C.paper }));
  sc.appendChild(svg('path', { d: 'M-210 -8 L-115 -88 L-20 -8 Z', fill: C.ink }));
  sc.appendChild(svg('rect', { x: -132, y: 30, width: 34, height: 60, rx: 4, fill: C.ink2 }));
  sc.appendChild(svg('rect', { x: -176, y: 8, width: 32, height: 30, rx: 4, fill: C.sun }));
  // tree
  sc.appendChild(svg('rect', { x: 104, y: 10, width: 22, height: 82, rx: 6, fill: C.mute }));
  sc.appendChild(svg('circle', { cx: 115, cy: -20, r: 58, fill: DEEP }));
  sc.appendChild(svg('circle', { cx: 92, cy: -40, r: 18, fill: BLUE, opacity: 0.7 }));
  let man = null;
  if (walker) { man = pawn(sc, 0, 90 - 48 * 0.75, 0.75, C.sun); gsap.set(man, { autoAlpha: 0 }); }
  g.appendChild(inner);
  g.appendChild(svg('circle', { cx: 0, cy: 0, r: R, fill: 'none', stroke: C.paper, 'stroke-width': 12 }));
  g.appendChild(svg('path', { d: `M${-R * 0.62} ${-R * 0.62} A${R * 0.88} ${R * 0.88} 0 0 1 ${-R * 0.05} ${-R * 0.87}`, fill: 'none', stroke: C.paper, 'stroke-width': 7, 'stroke-linecap': 'round', opacity: 0.35 }));
  parent.appendChild(outer);
  outer.g = g; outer.man = man;
  // moves: [{ at, d, x, y, s, r }] in time order; state before the first move = start
  outer.drive = (ctx, start, moves) => ctx.onFrame((t) => {
    let st = { ...start };
    for (const m of moves) {
      if (t < m.at) break;
      const p = inOut(clamp01((t - m.at) / m.d));
      const nx = {};
      for (const key of ['x', 'y', 's', 'r']) nx[key] = m[key] === undefined ? st[key] : st[key] + (m[key] - st[key]) * p;
      st = nx;
    }
    g.setAttribute('transform', `translate(${st.x.toFixed(2)} ${st.y.toFixed(2)}) rotate(${st.r.toFixed(2)}) scale(${st.s.toFixed(4)})`);
  });
  return outer;
}

// a lens tube on a pawn's head (pawn centre x, y, scale s)
function lensTube(parent, x, y, s) {
  const hy = y - 23 * s;
  return svg('g', {}, [
    svg('rect', { x: x - 19 * s, y: hy - 5 * s, width: 30 * s, height: 10 * s, rx: 4 * s, fill: C.ink2 }),
    svg('rect', { x: x + 6 * s, y: hy - 10 * s, width: 34 * s, height: 20 * s, rx: 5 * s, fill: C.cyan }),
    svg('rect', { x: x + 36 * s, y: hy - 12 * s, width: 8 * s, height: 24 * s, rx: 3 * s, fill: C.ink }),
  ]);
}
// goggles across a pawn's head
function goggles(parent, x, y, s) {
  const hy = y - 23 * s;
  return svg('g', {}, [
    svg('rect', { x: x - 22 * s, y: hy - 7 * s, width: 44 * s, height: 14 * s, rx: 7 * s, fill: C.cyan }),
    svg('rect', { x: x - 2 * s, y: hy - 7 * s, width: 4 * s, height: 14 * s, fill: C.ink }),
  ]);
}
function check(parent, x, y, s = 1, color = C.sun) {
  const p = svg('path', { d: `M${x - 22 * s} ${y} L${x - 6 * s} ${y + 16 * s} L${x + 24 * s} ${y - 18 * s}`, fill: 'none', stroke: color, 'stroke-width': 11 * s, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  parent.appendChild(p); return p;
}
function cross(parent, x, y, r, color = C.coral, w = 14) {
  const g = svg('g', { stroke: color, 'stroke-width': w, 'stroke-linecap': 'round' }, [
    svg('path', { d: `M${x - r} ${y - r} L${x + r} ${y + r}` }), svg('path', { d: `M${x + r} ${y - r} L${x - r} ${y + r}` }),
  ]);
  parent.appendChild(g); return g;
}
// a curved arrow on a circle around (cx, cy), from angle a0 to a1 (degrees, clockwise)
function arcArrow(parent, cx, cy, r, a0, a1, color = C.sun, w = 10) {
  const P = (a) => [cx + r * Math.cos((a * Math.PI) / 180), cy + r * Math.sin((a * Math.PI) / 180)];
  const [x0, y0] = P(a0), [x1, y1] = P(a1);
  const large = Math.abs(a1 - a0) > 180 ? 1 : 0;
  const path = svg('path', { d: `M${x0.toFixed(1)} ${y0.toFixed(1)} A${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`, fill: 'none', stroke: color, 'stroke-width': w, 'stroke-linecap': 'round' });
  const tang = ((a1 + 90) * Math.PI) / 180, L = 30, sp = 0.55;
  const head = svg('path', { d: `M${(x1 - L * Math.cos(tang - sp)).toFixed(1)} ${(y1 - L * Math.sin(tang - sp)).toFixed(1)} L${x1.toFixed(1)} ${y1.toFixed(1)} L${(x1 - L * Math.cos(tang + sp)).toFixed(1)} ${(y1 - L * Math.sin(tang + sp)).toFixed(1)}`, fill: 'none', stroke: color, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  const g = svg('g', {}, [path, head]);
  parent.appendChild(g); return g;
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx, { glowA: C.violet, glowB: C.cyan });
  const back = canvas(ctx.layer('back', 5));
  const L = ctx.layer('main', 10);
  const over = canvas(ctx.layer('overlay', 20));
  const popIn = (n, at, ox, oy, dur = 0.32) => { gsap.set(n, { autoAlpha: 0 }); return tl.fromTo(n, { autoAlpha: 0, scale: 0.6, svgOrigin: `${ox} ${oy}` }, { autoAlpha: 1, scale: 1, svgOrigin: `${ox} ${oy}`, duration: dur, ease: ctx.EASE.in, immediateRender: false }, at); };

  const tLens = cue('lens'), tFlip = cue('flip'), tDays = cue('days'), tFirst = cue('first'), tSick = cue('sick');
  const tLater = cue('later'), tStory = cue('story'), tAgain = cue('again'), tAdapt = cue('adapt'), tNever = cue('never');
  const tWhy = cue('why'), tMove = cue('move'), tLine = cue('line'), tLoop = cue('loop'), END = ctx.dur + tail;

  // ---------------------------------------------------------- the world (frame 0: big, upside down)
  const HOOK = { x: 540, y: 905, s: 1, r: 180 };
  const W1 = world(back, 260, { walker: true });
  const tFl = cue('flip:flipped') - 0.15, tSf = cue('story:flipped') - 0.1;
  W1.drive(ctx, HOOK, [
    { at: tLens - 0.2, d: 0.01, x: 700, y: 560, s: 0.62, r: 0 },          // jumps while hidden
    { at: tFl, d: 0.6, r: 180 },                                           // he puts the lens on: flipped
    { at: tStory - 0.15, d: 0.6, x: 540, y: 760, s: 1 },                   // the famous story: centre stage
    { at: tSf, d: 0.7, r: 360 },                                           // "flipped the world back upright"
    { at: tAgain + 0.1, d: 0.01, x: HOOK.x, y: HOOK.y, s: 1, r: 180 },    // hidden until the line beat
  ]);
  const h1 = headline(L, 'YOUR BRAIN CAN GET USED TO\nA WORLD TURNED', { y: 382, size: 84 });
  const ud = label(L, 'UPSIDE DOWN', { x: 540, y: 548, size: 128, color: C.sun, cls: 't-display' });
  gsap.set(ud, { rotation: 180 });

  // ---------------------------------------------------------- 2 lens: a psychologist, a lens over one eye
  fx.out(tl, h1, tLens - 0.22); fx.out(tl, ud, tLens - 0.22);
  tl.to(W1, { autoAlpha: 0, duration: 0.15, ease: 'none' }, tLens - 0.36);
  ctx.sfx('swish', tLens - 0.2, { gain: 0.45 });
  const kPsy = kicker(L, 'ONE PSYCHOLOGIST', { y: 340 });
  fx.in(tl, kPsy, cue('lens:psychologist') - 0.15);
  const PX = 360, PY = 930, PS = 2.6;
  const man = svg('g', {}); over.appendChild(man);
  pawn(man, PX, PY, PS, C.paper);
  gsap.set(man, { autoAlpha: 0 });
  tl.fromTo(man, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.35, ease: ctx.EASE.in, immediateRender: false }, tLens - 0.05);
  ctx.sfx('pop', tLens - 0.05, { gain: 0.45 });
  tl.to(W1, { autoAlpha: 1, duration: 0.3, ease: 'none' }, cue('lens:psychologist') - 0.05);
  const tube = lensTube(over, PX, PY, PS); over.appendChild(tube);
  const tLn = cue('lens:lens') - 0.12;
  popIn(tube, tLn, PX + 20 * PS, PY - 23 * PS);
  ctx.sfx('pop', tLn, { gain: 0.55, pitch: 3 });
  fx.rings(tl, rings(over, [[PX + 30 * PS, PY - 23 * PS]]), cue('lens:eye') - 0.1, { r2: 90 });
  const sight = arrow(over, PX + 50 * PS, PY - 30 * PS, 560, 660, { color: C.cyan, width: 8, bend: -0.2 });
  gsap.set(sight, { autoAlpha: 0 });
  tl.set(sight, { autoAlpha: 1 }, cue('lens:eye') + 0.1);
  fx.draw(tl, sight.path, cue('lens:eye') + 0.1, 0.4);

  // ---------------------------------------------------------- 3 flip: upside down and back to front
  ctx.sfx('whoosh', tFl, { gain: 0.5 });
  fx.rings(tl, rings(over, [[700, 560]]), tFl + 0.5, { r2: 200 });
  const tUp = tag(L, 'UPSIDE DOWN', { x: 720, y: 790, color: C.sun });
  const tBk = tag(L, 'BACK TO FRONT', { x: 720, y: 862, color: C.sun });
  fx.in(tl, tUp, cue('flip:upside') - 0.1);
  fx.in(tl, tBk, cue('flip:back') - 0.1);
  ctx.sfx('pop', cue('flip:upside') - 0.1, { gain: 0.45 });
  ctx.sfx('pop', cue('flip:back') - 0.1, { gain: 0.45, pitch: 2 });

  // ---------------------------------------------------------- 4 days: 8 days
  fx.out(tl, kPsy, tDays - 0.2);
  fx.out(tl, tUp, tDays - 0.2); fx.out(tl, tBk, tDays - 0.2);
  tl.to(sight, { autoAlpha: 0, duration: 0.2 }, tDays - 0.2);
  const h8 = headline(L, '*8* DAYS', { x: 290, y: 450, size: 120 });
  gsap.set(h8, { autoAlpha: 0 });
  fx.in(tl, h8, cue('days:8') - 0.12);
  ctx.sfx('thud', cue('days:8') - 0.08, { gain: 0.55 });
  const dayG = svg('g', {}); over.appendChild(dayG);
  const days = Array.from({ length: 8 }, (_, i) => {
    const sq = svg('rect', { x: 197 + i * 88, y: 1112, width: 70, height: 70, rx: 14, fill: C.ink3, stroke: C.line, 'stroke-width': 4 });
    dayG.appendChild(sq); return sq;
  });
  gsap.set(days, { autoAlpha: 0 });
  days.forEach((d, i) => tl.fromTo(d, { autoAlpha: 0, scale: 0.5, svgOrigin: `${232 + i * 88} 1147` }, { autoAlpha: 1, scale: 1, svgOrigin: `${232 + i * 88} 1147`, duration: 0.25, ease: ctx.EASE.in, immediateRender: false }, cue('days:8') + i * 0.05));
  const dayOn = (i, at) => tl.to(days[i], { attr: { fill: C.sun, stroke: C.sun }, duration: 0.15 }, at);

  // ---------------------------------------------------------- 5 first: he reached the wrong way
  dayOn(0, tFirst - 0.05);
  ctx.sfx('tick', tFirst - 0.05, { gain: 0.4 });
  const CUPX = 760, CUPY = 990;
  const cupG = svg('g', {}, [
    svg('rect', { x: CUPX - 120, y: CUPY + 40, width: 240, height: 20, rx: 8, fill: C.mute }),
    svg('rect', { x: CUPX - 10, y: CUPY + 58, width: 20, height: 40, fill: C.mute }),
    svg('path', { d: `M${CUPX - 38} ${CUPY - 40} H${CUPX + 38} L${CUPX + 30} ${CUPY + 40} H${CUPX - 30} Z`, fill: C.sun }),
    svg('path', { d: `M${CUPX + 36} ${CUPY - 22} C${CUPX + 70} ${CUPY - 22} ${CUPX + 70} ${CUPY + 18} ${CUPX + 33} ${CUPY + 18}`, fill: 'none', stroke: C.sun, 'stroke-width': 10 }),
  ]);
  over.appendChild(cupG);
  popIn(cupG, tFirst + 0.05, CUPX, CUPY + 40);
  ctx.sfx('pop', tFirst + 0.05, { gain: 0.45 });
  const wrong = arrow(over, PX - 40, PY - 10, 100, PY - 10, { color: C.coral, width: 11, bend: 0.12 });
  gsap.set(wrong, { autoAlpha: 0 });
  const tLeft = cue('first:left') - 0.12;
  tl.set(wrong, { autoAlpha: 1 }, tLeft);
  fx.draw(tl, wrong.path, tLeft, 0.35);
  tl.to(man, { x: -14, duration: 0.25, ease: 'power2.out', yoyo: true, repeat: 1 }, tLeft);
  ctx.sfx('swish', tLeft, { gain: 0.4 });
  fx.rings(tl, rings(over, [[CUPX, CUPY], [CUPX, CUPY]]), cue('first:right') - 0.1, { r2: 120 });
  ctx.sfx('ding', cue('first:right') - 0.1, { gain: 0.4 });

  // ---------------------------------------------------------- 6 sick: walking made him feel sick
  tl.to(wrong, { autoAlpha: 0, duration: 0.2 }, tSick - 0.15);
  const ox = PX, oy = PY + 48 * PS;
  tl.to(man, { rotation: -7, svgOrigin: `${ox} ${oy}`, duration: 0.28, ease: 'sine.inOut', yoyo: true, repeat: 3 }, tSick - 0.05);
  const swirl = svg('g', {}); over.appendChild(swirl);
  const SWX = PX, SWY = PY - 23 * PS - 80;
  for (let i = 0; i < 3; i++) swirl.appendChild(svg('path', { d: `M${SWX + 70 * Math.cos(i * 2.09)} ${SWY + 24 * Math.sin(i * 2.09)} A70 24 0 0 1 ${SWX + 70 * Math.cos(i * 2.09 + 1.2)} ${SWY + 24 * Math.sin(i * 2.09 + 1.2)}`, fill: 'none', stroke: C.coral, 'stroke-width': 9, 'stroke-linecap': 'round' }));
  gsap.set(swirl, { autoAlpha: 0 });
  tl.to(swirl, { autoAlpha: 1, duration: 0.2 }, cue('sick:sick') - 0.25);
  tl.to(swirl, { rotation: 360, svgOrigin: `${SWX} ${SWY}`, duration: 1.6, ease: 'none' }, cue('sick:sick') - 0.25);
  ctx.sfx('brake', cue('sick:sick') - 0.1, { gain: 0.3, pitch: -3 });

  // ---------------------------------------------------------- 7 later: within days, almost normal
  tl.to(swirl, { autoAlpha: 0, duration: 0.2 }, tLater - 0.15);
  const tWd = cue('later:within') - 0.1;
  for (let i = 1; i < 5; i++) dayOn(i, tWd + (i - 1) * 0.18);
  ctx.sfx('rise', tWd, { gain: 0.35 });
  const right = arrow(over, PX + 60, PY + 10, CUPX - 70, CUPY + 5, { color: C.sun, width: 11, bend: 0.15 });
  gsap.set(right, { autoAlpha: 0 });
  const tMv = cue('later:moved') - 0.12;
  tl.set(right, { autoAlpha: 1 }, tMv);
  fx.draw(tl, right.path, tMv, 0.35);
  tl.to(man, { x: 16, duration: 0.25, ease: 'power2.out', yoyo: true, repeat: 1 }, tMv);
  const ok = check(over, CUPX, CUPY - 110, 1.4);
  popIn(ok, tMv + 0.35, CUPX, CUPY - 110);
  const norm = tag(L, 'ALMOST NORMAL', { x: 300, y: 450, color: C.sun, size: 56 });
  fx.out(tl, h8, cue('later:normally') - 0.3);
  fx.in(tl, norm, cue('later:normally') - 0.12);
  ctx.sfx('ding', cue('later:normally') - 0.1, { gain: 0.5 });

  // ---------------------------------------------------------- 8 story: the famous story
  for (const n of [man, tube, cupG, right, ok, dayG]) tl.to(n, { autoAlpha: 0, duration: 0.2, ease: 'none' }, tStory - 0.25);
  fx.out(tl, norm, tStory - 0.25);
  ctx.sfx('whoosh', tStory - 0.2, { gain: 0.45 });
  const kSt = kicker(L, 'THE FAMOUS STORY', { y: 340 });
  fx.in(tl, kSt, tStory - 0.05);
  const arcs = svg('g', {}); over.appendChild(arcs);
  arcArrow(arcs, 540, 760, 320, 200, 300);
  arcArrow(arcs, 540, 760, 320, 20, 120);
  gsap.set(arcs, { autoAlpha: 0 });
  tl.to(arcs, { autoAlpha: 1, duration: 0.15 }, tSf - 0.05);
  tl.to(arcs, { rotation: 180, svgOrigin: '540 760', duration: 0.7, ease: 'power3.inOut' }, tSf);
  ctx.sfx('whoosh', tSf, { gain: 0.5, pitch: 2 });
  const upTag = tag(L, 'BACK UPRIGHT?', { x: 540, y: 1150, color: C.paper, size: 60 });
  fx.in(tl, upTag, cue('story:upright') - 0.1);
  ctx.sfx('ding', cue('story:upright') - 0.05, { gain: 0.5 });

  // ---------------------------------------------------------- 9 again: modern goggles
  fx.out(tl, kSt, tAgain - 0.22); fx.out(tl, upTag, tAgain - 0.22);
  tl.to(arcs, { autoAlpha: 0, duration: 0.2 }, tAgain - 0.22);
  tl.to(W1, { autoAlpha: 0, duration: 0.2, ease: 'none' }, tAgain - 0.22);
  ctx.sfx('swish', tAgain - 0.2, { gain: 0.45 });
  const kAg = kicker(L, 'TRIED AGAIN', { y: 340 });
  fx.in(tl, kAg, tAgain - 0.05);
  const FS = 1.6, FY = 1000, FX = [262, 447, 632, 817];
  const crowd = FX.map((x) => { const g = svg('g', {}); over.appendChild(g); pawn(g, x, FY, FS, C.paper); return g; });
  gsap.set(crowd, { autoAlpha: 0 });
  crowd.forEach((g, i) => tl.fromTo(g, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.3, ease: ctx.EASE.in, immediateRender: false }, cue('again:researchers') - 0.1 + i * 0.08));
  ctx.sfx('pop', cue('again:researchers') - 0.1, { gain: 0.45 });
  const gogs = FX.map((x, i) => { const g = goggles(over, x, FY, FS); crowd[i].appendChild(g); return g; });
  const tGg = cue('again:goggles') - 0.12;
  gogs.forEach((g, i) => popIn(g, tGg + i * 0.06, FX[i], FY - 23 * FS, 0.28));
  ctx.sfx('pop', tGg, { gain: 0.5, pitch: 4 });

  // ---------------------------------------------------------- 10 adapt: their movements adapted
  const tMov = cue('adapt:movements') - 0.1;
  crowd.forEach((g, i) => tl.to(g, { y: -36, duration: 0.18, ease: 'power2.out', yoyo: true, repeat: 1 }, tMov + i * 0.1));
  ctx.sfx('tick', tMov, { gain: 0.4 });
  const checks = FX.map((x) => check(over, x, FY - 150, 1.1));
  const tAd = cue('adapt:adapted') - 0.12;
  checks.forEach((c, i) => popIn(c, tAd + i * 0.07, FX[i], FY - 150, 0.28));
  ctx.sfx('ding', tAd, { gain: 0.45 });

  // ---------------------------------------------------------- 11 never: the world never turned upright
  for (const c of checks) tl.to(c, { autoAlpha: 0, duration: 0.2 }, tNever - 0.2);
  fx.out(tl, kAg, tNever - 0.2);
  const bubbles = FX.map((x, i) => {
    const b = world(over, 88);
    b.drive(ctx, { x, y: 700, s: 1, r: 180 }, []);
    gsap.set(b, { autoAlpha: 0 });
    return b;
  });
  const tNb = cue('never:world') - 0.1;
  bubbles.forEach((b, i) => tl.fromTo(b, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.25, ease: 'none', immediateRender: false }, tNb + i * 0.08));
  ctx.sfx('shimmer', tNb, { gain: 0.35 });
  const still = headline(L, '_STILL_ _UPSIDE_ _DOWN_', { y: 430, size: 92 });
  gsap.set(still, { autoAlpha: 0 });
  fx.in(tl, still, cue('never:never') - 0.12);
  ctx.sfx('thud', cue('never:never') - 0.08, { gain: 0.6 });
  const tAny = cue('never:anyone') - 0.15;
  bubbles.forEach((b, i) => tl.to(b, { scale: 1.12, svgOrigin: `${FX[i]} 700`, duration: 0.14, yoyo: true, repeat: 1, ease: 'power2.out' }, tAny + i * 0.12));
  ctx.sfx('pop', tAny, { gain: 0.4 });

  // ---------------------------------------------------------- 12 why: your brain doesn't fix the picture
  fx.out(tl, still, tWhy - 0.22);
  for (const n of [...crowd, ...bubbles]) tl.to(n, { autoAlpha: 0, duration: 0.2, ease: 'none' }, tWhy - 0.22);
  ctx.sfx('whoosh', tWhy - 0.2, { gain: 0.45 });
  const kW = kicker(L, 'ONE LEADING IDEA', { y: 340 });
  fx.in(tl, kW, tWhy - 0.05);
  const W2 = world(over, 190, { walker: true });
  W2.drive(ctx, { x: 540, y: 610, s: 1, r: 180 }, []);
  gsap.set(W2, { autoAlpha: 0 });
  tl.fromTo(W2, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, ease: 'none', immediateRender: false }, tWhy + 0.05);
  const lobe = Lobe(L, { x: 540, y: 1062, size: 215 });
  lobe.idle(ctx);
  gsap.set(lobe, { autoAlpha: 0 });
  tl.fromTo(lobe, { autoAlpha: 0, scale: 0.7 }, { autoAlpha: 1, scale: 1, duration: 0.38, ease: ctx.EASE.in, immediateRender: false }, tWhy + 0.15);
  lobe.lookTo(tl, tWhy + 0.3, 0, -1, 0.2);
  const flipArr = svg('g', {}); over.appendChild(flipArr);
  arcArrow(flipArr, 540, 610, 232, 200, 330, C.sun, 11);
  gsap.set(flipArr, { autoAlpha: 0 });
  const tFix = cue('why:fix') - 0.12;
  tl.to(flipArr, { autoAlpha: 1, duration: 0.15 }, tFix);
  fx.draw(tl, flipArr.firstChild, tFix, 0.35);
  const noFix = cross(over, 540, 395, 46);
  popIn(noFix, cue('why:picture') - 0.12, 540, 395);
  ctx.sfx('thud', cue('why:picture') - 0.08, { gain: 0.55 });
  lobe.squint(tl, cue('why:picture') - 0.1, 0.6, 0.45);

  // ---------------------------------------------------------- 13 move: it relearns how to move inside it
  tl.to([flipArr, noFix], { autoAlpha: 0, duration: 0.2 }, tMove - 0.15);
  const walk = (W, at, dur, x0, x1, scale) => {
    tl.set(W.man, { autoAlpha: 1, x: x0 }, at);
    tl.to(W.man, { x: x1, duration: dur, ease: 'none' }, at);
    const steps = Math.max(2, Math.round(dur / 0.25));
    tl.to(W.man, { y: -10 * scale, duration: dur / steps / 2, ease: 'sine.out', yoyo: true, repeat: steps * 2 - 1 }, at);
  };
  const tWk = cue('move:relearns') - 0.1;
  walk(W2, tWk, Math.max(1.2, tLine - 0.3 - tWk), -150, 150, 1);
  ctx.sfx('pop', tWk, { gain: 0.4 });
  // Lobe's eyes follow the walker (upside down: the world's left-right is mirrored)
  lobe.lookTo(tl, tWk, 0.8, -1, 0.3);
  lobe.lookTo(tl, tWk + 0.8, -0.8, -1, 0.8);
  const mvTag = tag(L, 'MOVES RELEARNED', { x: 540, y: 870, color: C.cyan });
  fx.in(tl, mvTag, cue('move:move') - 0.12);
  ctx.sfx('ding', cue('move:move') - 0.1, { gain: 0.45 });

  // ---------------------------------------------------------- 14 line (captions off)
  for (const n of [kW, mvTag]) fx.out(tl, n, tLine - 0.22);
  tl.to([W2, lobe], { autoAlpha: 0, duration: 0.2, ease: 'none' }, tLine - 0.22);
  ctx.sfx('whoosh', tLine - 0.2, { gain: 0.45 });
  tl.to(W1, { autoAlpha: 1, duration: 0.3, ease: 'none' }, tLine - 0.05);
  const hL = headline(L, 'THE PICTURE NEVER\n*FLIPPED* *BACK*', { y: 420, size: 104 });
  gsap.set(hL, { autoAlpha: 0 });
  fx.words(tl, hL, tLine - 0.05, { stagger: 0.09 });
  ctx.sfx('ding', cue('line:flipped') - 0.05, { gain: 0.5 });

  // ---------------------------------------------------------- 15 loop back to frame 0 (captions off)
  const tLive = cue('loop:learned') - 0.1;
  fx.out(tl, hL, tLoop - 0.22);
  const hLive = headline(L, 'YOUR BRAIN JUST LEARNED\nTO *LIVE* *IN* *IT*', { y: 420, size: 92 });
  gsap.set(hLive, { autoAlpha: 0 });
  fx.words(tl, hLive, tLoop - 0.05, { stagger: 0.07 });
  walk(W1, tLive, Math.max(0.9, ctx.dur - 0.25 - tLive), -150, 120, 1);
  ctx.sfx('pop', tLive, { gain: 0.35 });
  tl.to(W1.man, { autoAlpha: 0, duration: 0.2, ease: 'none' }, ctx.dur - 0.2);
  tl.to(hLive, { autoAlpha: 0, duration: 0.18, ease: 'none' }, ctx.dur - 0.2);
  tl.set(h1, { y: 382, scale: 1 }, ctx.dur - 0.25);
  tl.set(ud, { y: 548, scale: 1, rotation: 180 }, ctx.dur - 0.25);
  tl.to([h1, ud], { autoAlpha: 1, duration: 0.2, ease: 'none' }, ctx.dur - 0.05);
}
