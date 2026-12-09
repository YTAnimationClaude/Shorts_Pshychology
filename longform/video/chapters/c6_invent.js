// Chapter 6: building a memory from nothing. Lost in the mall (24 people), the replication (123 people,
// about 1 in 3), the doctored balloon photo (10 of 20), the recipe, the four-step recap, Lobe uneasy.
import { C, el, svg } from '/engine/js/core.js';
import { background, place, headline, label, keyPhrase, tag, card, Lobe, fx, stamp, camera, figure, rings, svgLayer } from '/engine/js/kit.js';

const PS = '#CFC9BC';                       // paper shade
const COPPER = '#D9824A', COPPER2 = '#B0643A', COPPER3 = '#F2AB7C';
const RIM = 'rgba(120,140,255,.35)';

// ---------------------------------------------------------------- small builders
function mk(parent, w, h, x, y, kids = [], vb = null) {
  const s = svg('svg', { width: w, height: h, viewBox: vb || `0 0 ${w} ${h}` }); s.style.overflow = 'visible';
  kids.forEach((k) => s.appendChild(k)); parent.appendChild(s); place(s, x, y); return s;
}
function abs(node, left, top) { node.style.position = 'absolute'; node.style.left = left + 'px'; node.style.top = top + 'px'; return node; }
const paint = (tl, fig, color, at, dur = 0.3) => tl.to([fig.children[1], fig.children[2]], { attr: { fill: color }, duration: dur, ease: 'power1.out' }, at);
// pop to an explicit state (safe for re-entrances: never reads build-time values)
function pop(tl, node, at, to, { dur = 0.38, from = 0.6, dy = 24, ease = 'back.out(1.6)' } = {}) {
  const s = to.scale ?? 1;
  return tl.fromTo(node, { autoAlpha: 0, x: to.x, y: to.y + dy, scale: s * from }, { autoAlpha: to.alpha ?? 1, x: to.x, y: to.y, scale: s, duration: dur, ease, immediateRender: false }, at);
}
function hide(nodes) { gsap.set(nodes, { autoAlpha: 0 }); return nodes; }
function chip(parent, text, x, y, color = C.cyan) {
  const n = el('div', 't-body', { fontSize: '50px', color, background: 'rgba(10,15,36,.9)', padding: '8px 32px 12px', borderRadius: '44px', whiteSpace: 'nowrap', boxShadow: '0 16px 30px rgba(2,4,14,.45), inset 2px 2px 0 rgba(120,140,255,.3)' }, text);
  parent.appendChild(n); place(n, x, y); hide(n); return n;
}
// a pawn with a cane (the elderly stranger)
function elder(parent, x, y, size) {
  const s = mk(parent, size, size, x, y, [
    svg('ellipse', { cx: 50, cy: 99, rx: 40, ry: 4.5, fill: 'rgba(3,5,16,.45)' }),
    svg('path', { d: 'M12 98 C12 68 26 52 48 52 C70 52 86 68 86 98 Z', fill: PS }),
    svg('circle', { cx: 54, cy: 30, r: 18, fill: PS }),
    svg('path', { d: 'M86 70 C86 60 98 60 98 68 L98 98', fill: 'none', stroke: '#8D94B8', 'stroke-width': 4.5, 'stroke-linecap': 'round' }),
  ], '0 0 100 100');
  return s;
}
// tiny storefront, centred on 0,0, about 70 x 60 at s = 1
function mallIcon(s = 1) {
  const g = svg('g', { transform: `scale(${s})` });
  g.appendChild(svg('rect', { x: -32, y: -14, width: 64, height: 42, rx: 3, fill: C.ink3 }));
  g.appendChild(svg('rect', { x: -24, y: -4, width: 20, height: 16, rx: 2, fill: '#A3EFFF' }));
  g.appendChild(svg('rect', { x: 6, y: -4, width: 16, height: 32, rx: 2, fill: '#0F1533' }));
  for (let i = 0; i < 6; i++) g.appendChild(svg('path', { d: `M${-36 + i * 12} -28 h12 v12 a6 6 0 0 1 -12 0 Z`, fill: i % 2 ? C.paper : C.coral }));
  return g;
}
// small thought bubble with a storefront, tail pointing down-left
function thought(parent, x, y) {
  const s = mk(parent, 120, 120, x, y, [
    svg('circle', { cx: 14, cy: 112, r: 6, fill: C.paper }),
    svg('circle', { cx: 28, cy: 94, r: 10, fill: C.paper }),
    svg('circle', { cx: 66, cy: 50, r: 46, fill: C.paper }),
  ], '0 0 120 120');
  const ic = svg('g', { transform: 'translate(66 54)' }, [mallIcon(0.82)]); s.appendChild(ic);
  hide(s); return s;
}
// the memory card (paper, picture block, text lines)
function memoryCard(parent, x, y, { w = 440, h = 300, rotate = -4 } = {}) {
  const c = card(parent, { x, y, w, h, fill: C.paper, radius: 28, rotate });
  const s = abs(svg('svg', { width: w, height: h, viewBox: `0 0 ${w} ${h}` }), 0, 0);
  const pw = w * 0.42;
  s.append(svg('rect', { x: 28, y: 28, width: pw, height: h - 56, rx: 16, fill: PS }),
    svg('circle', { cx: 28 + pw * 0.72, cy: 28 + (h - 56) * 0.28, r: h * 0.07, fill: C.sun }),
    svg('path', { d: `M28 ${h - 90} Q${28 + pw * 0.35} ${h - 150} ${28 + pw * 0.62} ${h - 104} T${28 + pw} ${h - 116} L${28 + pw} ${h - 44} Q${28 + pw} ${h - 28} ${12 + pw} ${h - 28} L44 ${h - 28} Q28 ${h - 28} 28 ${h - 44} Z`, fill: '#8D94B8' }));
  const lx = 28 + pw + 30, lw = w - lx - 30;
  [1, 0.8, 0.95, 0.55].forEach((f, i) => s.append(svg('rect', { x: lx, y: 44 + i * (h - 100) / 3.2, width: lw * f, height: 16, rx: 8, fill: PS })));
  c.appendChild(s); return c;
}
// one story card from the booklet
function storyCard(parent, x, y, n, rot) {
  const c = card(parent, { x, y, w: 260, h: 320, fill: C.paper, radius: 26, rotate: rot });
  c.append(abs(el('div', 't-display', { fontSize: '64px', color: C.ink }, String(n)), 26, 20));
  const s = abs(svg('svg', { width: 120, height: 120, viewBox: '0 0 100 100' }), 70, 70);
  s.append(svg('path', { d: 'M24 98 C24 72 35 62 50 62 C65 62 76 72 76 98 Z', fill: PS }), svg('circle', { cx: 50, cy: 42, r: 15, fill: PS }));
  c.appendChild(s);
  [190, 150, 175].forEach((w, i) => c.appendChild(abs(el('div', '', { width: w + 'px', height: '13px', borderRadius: '7px', background: PS }), 34, 212 + i * 30)));
  return c;
}
function tick(parent, x, y) {
  return hide(mk(parent, 84, 84, x, y, [
    svg('circle', { cx: 42, cy: 46, r: 38, fill: 'rgba(3,5,16,.35)' }),
    svg('circle', { cx: 42, cy: 42, r: 38, fill: C.mint }),
    svg('path', { d: 'M24 43 L37 56 L61 30', fill: 'none', stroke: C.ink, 'stroke-width': 9, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }),
  ]));
}
// interview speech bubble with a tick
function interview(parent, x, y) {
  return hide(mk(parent, 84, 74, x, y, [
    svg('path', { d: 'M10 4 H74 Q82 4 82 12 V48 Q82 56 74 56 H34 L18 70 L20 56 H10 Q2 56 2 48 V12 Q2 4 10 4 Z', fill: C.cyan }),
    svg('path', { d: 'M26 30 L38 41 L58 20', fill: 'none', stroke: C.ink, 'stroke-width': 7, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }),
  ]));
}
function booklet(parent, x, y) {
  return hide(mk(parent, 40, 52, x, y, [
    svg('rect', { x: 4, y: 3, width: 36, height: 48, rx: 4, fill: C.paper }),
    svg('rect', { x: 0, y: 0, width: 36, height: 48, rx: 4, fill: C.cyan }),
    svg('rect', { x: 0, y: 0, width: 8, height: 48, rx: 3, fill: '#1C9CC4' }),
    svg('rect', { x: 14, y: 12, width: 16, height: 5, rx: 2.5, fill: '#A3EFFF' }),
  ]));
}

// ---------------------------------------------------------------- the chapter
export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx);
  const world = ctx.layer('world', 10), ui = ctx.layer('ui', 20);
  const cam = camera(world);
  tl.to(world, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3); tl.to(ui, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);
  const R = ctx.rng('c6');

  // Lobe sits bottom-right, out of the way, reacting with its eyes
  const lobe = Lobe(ui, { x: 1700, y: 800, size: 200 }); lobe.idle(ctx, { amp: 8 }); lobe.look(-0.9, -0.2);
  fx.in(tl, lobe, 0.05, { dur: 0.4 });
  [4.3, 12.9, 19.0, 27.2, 34.6, 39.2, 46.4, 53.9, 62.9, 66.9].forEach((t) => lobe.blink(tl, t));

  // ============================================================ m1: edited card -> empty card
  const mem = memoryCard(world, 620, 600, { w: 460, h: 320, rotate: -4 });
  fx.in(tl, mem, 0, { dur: 0.35, from: 0.9, y: 10 });
  const edited = stamp(world, 'Edited', { x: 760, y: 720, size: 72, color: C.coral, rotate: -10 });
  fx.stamp(tl, edited, cue('m1:edit') - 0.08); ctx.sfx('thud', cue('m1:edit') + 0.1, { gain: 0.55 });
  const dashed = el('div', '', { width: '460px', height: '320px', borderRadius: '28px', border: `7px dashed rgba(244,241,234,.55)` });
  world.appendChild(dashed); place(dashed, 1300, 600, { rotation: 3 });
  const q = headline(world, 'Can they *build*\none from nothing?', { x: 960, y: 230, size: 124, width: 1500 });
  fx.words(tl, q, cue('m1:Can#2') - 0.15, { stagger: 0.09 });
  fx.in(tl, dashed, cue('m1:build') - 0.15, { from: 0.85 }); ctx.sfx('swish', cue('m1:build') - 0.15, { gain: 0.5 });
  tl.to(dashed, { borderColor: 'rgba(255,210,63,.85)', duration: 0.3 }, cue('m1:nothing'));
  lobe.lookTo(tl, cue('m1:Can#2'), -0.6, -0.5); lobe.lookTo(tl, cue('m1:build'), -0.2, -0.2);
  const m2 = cue('m2');
  fx.out(tl, q, m2 - 0.25); fx.out(tl, mem, m2 - 0.2); fx.out(tl, edited, m2 - 0.2); fx.out(tl, dashed, m2 - 0.15);

  // ============================================================ m2: 24 volunteers, booklets, four stories
  const kick = tag(ui, 'A real study'); fx.fadeIn(tl, kick, m2, 0.4); fx.fadeOut(tl, kick, cue('m9') - 0.3);
  const doc = figure(world, { x: 800, y: 560, size: 170, color: C.cyan }); hide(doc);
  pop(tl, doc, m2 + 0.05, { x: 800, y: 560 }); ctx.sfx('pop', m2 + 0.05, { gain: 0.5 });
  const stack = mk(world, 70, 60, 0, 0, [
    svg('rect', { x: 4, y: 26, width: 62, height: 14, rx: 4, fill: '#1C9CC4' }), svg('rect', { x: 0, y: 12, width: 62, height: 14, rx: 4, fill: C.cyan }), svg('rect', { x: 6, y: 0, width: 62, height: 14, rx: 4, fill: '#A3EFFF' }),
  ]); hide(stack); pop(tl, stack, m2 + 0.35, { x: 870, y: 600 });
  lobe.lookTo(tl, m2, -1, -0.3);
  const t24 = cue('m2:twenty-four');
  tl.to(doc, { x: 180, y: 600, scale: 0.7, duration: 0.6, ease: 'power3.inOut' }, t24 - 0.45);
  tl.to(stack, { x: 228, y: 628, scale: 0.7, duration: 0.6, ease: 'power3.inOut' }, t24 - 0.45);
  const GX2 = (i) => 330 + (i % 12) * 100, GY2 = (i) => (i < 12 ? 430 : 620);
  const crowd = [];
  for (let i = 0; i < 24; i++) {
    const f = figure(world, { x: GX2(i), y: GY2(i), size: 88 }); hide(f); crowd.push(f);
    pop(tl, f, t24 - 0.1 + i * 0.025, { x: GX2(i), y: GY2(i) }, { dur: 0.32 });
  }
  ctx.sfx('pop', t24 - 0.05, { gain: 0.45 }); ctx.sfx('pop', t24 + 0.25, { gain: 0.4, pitch: 3 });
  const lab24 = label(world, '24 volunteers', { x: 880, y: 765, size: 54, color: C.cyan }); fx.in(tl, lab24, t24 + 0.3);
  const tBook = cue('m2:each') - 0.15;
  const books = crowd.map((f, i) => {
    const b = booklet(world, 0, 0);
    tl.fromTo(b, { autoAlpha: 0, x: 228, y: 628, scale: 0.5 }, { autoAlpha: 1, x: GX2(i) + 10, y: GY2(i) + 24, scale: 1, duration: 0.4, ease: 'power3.out', immediateRender: false }, tBook + i * 0.016);
    return b;
  });
  ctx.sfx('swish', tBook, { gain: 0.45 }); ctx.sfx('tick', tBook + 0.4, { gain: 0.3 });
  lobe.lookTo(tl, t24, -0.4, -0.4);
  // one booklet comes forward and opens; the crowd steps down into a strip
  const tFour = cue('m2:four');
  fx.out(tl, lab24, tFour - 0.5); fx.out(tl, doc, tFour - 0.5); fx.out(tl, stack, tFour - 0.5);
  const SX = (i) => 800 + (i - 11.5) * 56;
  crowd.forEach((f, i) => tl.to(f, { x: SX(i), y: 885, scale: 0.5, duration: 0.6, ease: 'power3.inOut' }, tFour - 0.45 + i * 0.008));
  const star = books[5];
  books.forEach((b, i) => { if (i !== 5) tl.to(b, { autoAlpha: 0, scale: 0.3, duration: 0.25 }, tFour - 0.45 + i * 0.008); });
  tl.to(star, { x: 800, y: 470, scale: 4.2, duration: 0.5, ease: 'power3.inOut' }, tFour - 0.45);
  tl.to(star, { scaleX: 0, duration: 0.14, ease: 'power2.in' }, tFour + 0.08);
  const spread = mk(world, 480, 300, 800, 470, [
    svg('rect', { x: -10, y: -10, width: 500, height: 320, rx: 22, fill: '#1C9CC4' }),
    svg('rect', { x: 6, y: 6, width: 228, height: 288, rx: 10, fill: C.paper }), svg('rect', { x: 246, y: 6, width: 228, height: 288, rx: 10, fill: C.paper }),
    ...[0, 1, 2, 3, 4].flatMap((k) => [svg('rect', { x: 30, y: 40 + k * 46, width: 170 - (k % 2) * 40, height: 12, rx: 6, fill: PS }), svg('rect', { x: 270, y: 40 + k * 46, width: 160 - (k % 3) * 30, height: 12, rx: 6, fill: PS })]),
  ]); hide(spread);
  tl.fromTo(spread, { autoAlpha: 0, scaleX: 0.1, scaleY: 0.9 }, { autoAlpha: 1, scaleX: 1, scaleY: 1, duration: 0.3, ease: 'back.out(1.4)', immediateRender: false }, tFour + 0.2);
  ctx.sfx('wipe', tFour + 0.15, { gain: 0.5 });
  const tSt = cue('m2:stories');
  const SCX = (i) => 800 + (i - 1.5) * 310, ROT = [-4, 2, -2, 4];
  const stories = [0, 1, 2, 3].map((i) => {
    const c = storyCard(world, SCX(i), 470, i + 1, ROT[i]); hide(c);
    tl.fromTo(c, { autoAlpha: 0, x: 800, y: 470, scale: 0.4, rotation: 0 }, { autoAlpha: 1, x: SCX(i), y: 470, scale: 1, rotation: ROT[i], duration: 0.5, ease: 'back.out(1.3)', immediateRender: false }, tSt + 0.05 + i * 0.12);
    ctx.sfx('swish', tSt + 0.05 + i * 0.12, { gain: 0.3, pitch: i * 2 });
    return c;
  });
  tl.to(spread, { autoAlpha: 0, scale: 0.8, duration: 0.3 }, tSt + 0.3);
  // childhood: the little child icons on each card pulse
  stories.forEach((c, i) => fx.pulse(tl, c.children[1], cue('m2:childhood') - 0.1 + i * 0.08, { scale: 1.15 }));
  // supplied by a relative
  const rel = el('div', '', { display: 'flex', alignItems: 'center', gap: '18px' });
  const relIcon = svg('svg', { width: 64, height: 64, viewBox: '0 0 100 100' });
  relIcon.append(svg('path', { d: 'M12 98 C12 66 28 50 50 50 C72 50 88 66 88 98 Z', fill: PS }), svg('circle', { cx: 50, cy: 27, r: 19, fill: PS }));
  rel.append(relIcon, el('div', 't-body', { fontSize: '52px', color: C.cyan, whiteSpace: 'nowrap' }, 'from a relative'));
  world.appendChild(rel); place(rel, 800, 732); hide(rel);
  fx.in(tl, rel, cue('m2:supplied') - 0.1);
  lobe.lookTo(tl, tSt, -0.6, -0.3);

  // ============================================================ m3: three true, one invented -> the mall
  const ticks = [0, 1, 2].map((i) => tick(world, SCX(i) + 112, 330));
  const tTrue = cue('m3:true') - 0.25;
  ticks.forEach((tk, i) => { pop(tl, tk, tTrue + i * 0.13, { x: SCX(i) + 112, y: 330 }, { from: 0.3, dy: 0 }); ctx.sfx('tick', tTrue + i * 0.13, { gain: 0.5, pitch: i * 2 }); });
  const inv = stamp(world, 'Invented', { x: SCX(3), y: 520, size: 58, color: C.coral, rotate: -12 });
  fx.stamp(tl, inv, cue('m3:invented') - 0.1); ctx.sfx('thud', cue('m3:invented') + 0.08, { gain: 0.6 });
  lobe.lookTo(tl, cue('m3:invented') - 0.1, -0.5, -0.3); lobe.surprise(tl, cue('m3:invented'), 0.6);
  fx.out(tl, rel, cue('m3:invented') + 0.3);
  // card 4 grows into the scene; the true ones slide away
  const tScene = cue('m3:The') - 0.25;
  [0, 1, 2].forEach((i) => { tl.to([stories[i], ticks[i]], { x: '-=160', autoAlpha: 0, duration: 0.35, ease: 'power2.in' }, tScene + i * 0.04); });
  tl.to([stories[3], inv], { x: 780, y: 470, scale: 2.6, rotation: 0, autoAlpha: 0, duration: 0.5, ease: 'power3.in' }, tScene);
  crowd.forEach((f, i) => tl.to(f, { autoAlpha: 0, y: 905, duration: 0.3 }, tScene + i * 0.01));
  const SW = 1180, SH = 600, SXc = 780, SYc = 470;
  const scene = card(world, { x: SXc, y: SYc, w: SW, h: SH, fill: '#243066', radius: 34, rim: RIM }); hide(scene);
  {
    const s = abs(svg('svg', { width: SW, height: SH, viewBox: `0 0 ${SW} ${SH}` }), 0, 0);
    const clip = svg('clipPath', { id: 'c6mall' }, [svg('rect', { x: 0, y: 0, width: SW, height: SH, rx: 34 })]);
    const g = svg('g', { 'clip-path': 'url(#c6mall)' });
    g.append(svg('rect', { x: 0, y: 0, width: SW, height: SH, fill: '#243066' }));
    for (let k = 0; k < 7; k++) g.append(svg('ellipse', { cx: 90 + k * 170, cy: 34, rx: 46, ry: 9, fill: 'rgba(244,241,234,.22)' }));
    const floorY = 420;
    g.append(svg('rect', { x: 0, y: floorY, width: SW, height: SH - floorY, fill: '#2E3A7A' }));
    g.append(svg('rect', { x: 0, y: floorY, width: SW, height: 10, fill: '#3A4891' }));
    for (let k = 0; k < 9; k++) g.append(svg('path', { d: `M${590 + (k - 4) * 60} ${floorY + 10} L${590 + (k - 4) * 260} ${SH}`, stroke: 'rgba(10,15,36,.25)', 'stroke-width': 3 }));
    const aw = [C.sun, C.coral, C.cyan, C.sun], fac = ['#1C2550', '#19214A', '#1C2550', '#19214A'];
    for (let k = 0; k < 4; k++) {
      const x0 = 40 + k * 280, w = 260;
      g.append(svg('rect', { x: x0, y: 110, width: w, height: floorY - 110, fill: fac[k] }));
      g.append(svg('rect', { x: x0 + 22, y: 190, width: 130, height: 150, rx: 8, fill: 'rgba(163,239,255,.28)' }));
      g.append(svg('rect', { x: x0 + 22, y: 190, width: 40, height: 150, rx: 8, fill: 'rgba(163,239,255,.14)' }));
      g.append(svg('rect', { x: x0 + 172, y: 220, width: 66, height: floorY - 220, rx: 6, fill: '#0F1533' }));
      for (let j = 0; j < 8; j++) g.append(svg('path', { d: `M${x0 - 6 + j * 34} 96 h34 v42 a17 17 0 0 1 -34 0 Z`, fill: j % 2 ? C.paper : aw[k] }));
      g.append(svg('rect', { x: x0 - 8, y: 86, width: w + 16, height: 14, rx: 7, fill: 'rgba(10,15,36,.55)' }));
    }
    // a bench and a planter, flat
    g.append(svg('rect', { x: 1030, y: 470, width: 110, height: 16, rx: 8, fill: '#8D94B8' }), svg('rect', { x: 1040, y: 486, width: 10, height: 30, fill: '#8D94B8' }), svg('rect', { x: 1120, y: 486, width: 10, height: 30, fill: '#8D94B8' }));
    s.append(clip, g); scene.appendChild(s);
  }
  tl.fromTo(scene, { autoAlpha: 0, x: SCX(3), y: 470, scale: 0.24 }, { autoAlpha: 1, x: SXc, y: SYc, scale: 1, duration: 0.6, ease: 'power3.out', immediateRender: false }, tScene + 0.2);
  ctx.sfx('whoosh', tScene + 0.15, { gain: 0.6 });
  const kid = figure(world, { x: 700, y: 586, size: 120 }); hide(kid);
  pop(tl, kid, cue('m3:lost') - 0.25, { x: 700, y: 586 }); ctx.sfx('pop', cue('m3:lost') - 0.2, { gain: 0.5 });
  // the kid turns, looking around (a little sway)
  tl.to(kid, { rotation: -6, duration: 0.5, ease: 'sine.inOut', yoyo: true, repeat: 3 }, cue('m3:lost') + 0.3);
  const cLost = chip(world, 'Lost in a mall', 470, 172); pop(tl, cLost, cue('m3:lost') - 0.1, { x: 470, y: 172 });
  const cAge = chip(world, 'Age 5', 700, 440, C.sun); pop(tl, cAge, cue('m3:five') - 0.15, { x: 700, y: 440 });
  ctx.sfx('pop', cue('m3:five') - 0.12, { gain: 0.4, pitch: 5 });
  const tears = [[676, 556], [726, 562]].map(([x, y], i) => {
    const d = mk(world, 18, 26, x, y, [svg('path', { d: 'M9 0 C14 8 18 13 18 17 A9 9 0 0 1 0 17 C0 13 4 8 9 0 Z', fill: C.cyan })]); hide(d);
    const at = cue('m3:cried') - 0.1 + i * 0.45;
    tl.fromTo(d, { autoAlpha: 0, y, scale: 0.4 }, { autoAlpha: 1, y: y + 6, scale: 1, duration: 0.2, immediateRender: false }, at)
      .to(d, { y: y + 46, autoAlpha: 0, duration: 0.7, ease: 'power2.in' }, at + 0.3);
    return d;
  });
  const old = elder(world, 1300, 558, 170); hide(old);
  const tHelp = cue('m3:helped') - 0.25;
  tl.fromTo(old, { autoAlpha: 0, x: 1300, y: 558 }, { autoAlpha: 1, x: 900, y: 558, duration: 1.0, ease: 'power3.out', immediateRender: false }, tHelp);
  tl.to(old, { y: 548, duration: 0.17, ease: 'sine.inOut', yoyo: true, repeat: 5 }, tHelp);
  ctx.sfx('swish', tHelp, { gain: 0.35 });
  const cHelp = chip(world, 'Helped by a stranger', 900, 842); pop(tl, cHelp, cue('m3:stranger') - 0.25, { x: 900, y: 842 });
  tl.to(kid, { y: 566, duration: 0.18, ease: 'power2.out', yoyo: true, repeat: 1 }, cue('m3:stranger') + 0.2);
  lobe.lookTo(tl, cue('m3:lost'), -0.7, -0.2); lobe.lookTo(tl, cue('m3:helped'), -0.5, -0.1);
  const m4 = cue('m4');
  fx.out(tl, cLost, m4 - 0.3); fx.out(tl, cAge, m4 - 0.28); fx.out(tl, cHelp, m4 - 0.26);
  tl.to([scene, kid, old], { autoAlpha: 0, scale: 0.85, duration: 0.3, ease: 'power2.in' }, m4 - 0.25);

  // ============================================================ m4: 6 of the 24, details nobody gave them
  const ints2 = [0, 1].map((i) => interview(world, 0, 0));
  ints2.forEach((b, i) => { pop(tl, b, cue('m4:two') - 0.1 + i * 0.18, { x: 1310 + i * 96, y: 175 }); ctx.sfx('tick', cue('m4:two') - 0.08 + i * 0.18, { gain: 0.45, pitch: i * 3 }); });
  const intLab2 = label(world, '2 interviews', { x: 1640, y: 178, size: 50, color: C.cyan }); fx.in(tl, intLab2, cue('m4:interviews') - 0.05);
  const GX4 = (i) => 250 + (i % 12) * 100, GY4 = (i) => (i < 12 ? 470 : 720);
  const tSix = cue('m4:six');
  crowd.forEach((f, i) => pop(tl, f, tSix - 0.35 + i * 0.02, { x: GX4(i), y: GY4(i), scale: 1 }, { dur: 0.3 }));
  ctx.sfx('pop', tSix - 0.3, { gain: 0.4 });
  const h6 = headline(world, '*6* of the 24', { x: 760, y: 178, size: 130, width: 900 });
  fx.words(tl, h6, tSix - 0.12, { stagger: 0.12 });
  const CORAL4 = [1, 5, 9, 14, 18, 22];
  const tRem = cue('m4:remembered') - 0.2;
  const bubbles4 = CORAL4.map((i, k) => {
    paint(tl, crowd[i], C.coral, tRem + k * 0.09);
    tl.to(crowd[i], { y: GY4(i) - 14, duration: 0.15, yoyo: true, repeat: 1, ease: 'power2.out' }, tRem + k * 0.09);
    const b = thought(world, GX4(i) + 50, GY4(i) - 112);
    pop(tl, b, cue('m4:mall') - 0.25 + k * 0.07, { x: GX4(i) + 50, y: GY4(i) - 112 }, { from: 0.3, dy: 10 });
    return b;
  });
  ctx.sfx('pop', tRem, { gain: 0.5, pitch: 2 }); ctx.sfx('shimmer', cue('m4:mall') - 0.2, { gain: 0.35 });
  lobe.lookTo(tl, tSix, -0.6, -0.4); lobe.surprise(tl, tRem, 0.5);
  // details: the grid dims, one bubble grows
  const tAdd = cue('m4:Some') - 0.15, CH = 22;
  const dimmed = [...crowd.filter((_, i) => i !== CH), ...bubbles4];
  tl.to(dimmed, { autoAlpha: 0.18, duration: 0.35 }, tAdd);
  tl.to([h6, ints2[0], ints2[1], intLab2], { autoAlpha: 0.35, duration: 0.35 }, tAdd);
  const big = mk(world, 720, 440, 740, 552, [
    svg('ellipse', { cx: 300, cy: 380, rx: 260, ry: 18, fill: 'rgba(2,4,14,.35)' }),
    svg('circle', { cx: 730, cy: 420, r: 10, fill: C.paper }), svg('circle', { cx: 690, cy: 400, r: 16, fill: C.paper }), svg('circle', { cx: 640, cy: 372, r: 24, fill: C.paper }),
    svg('rect', { x: 0, y: 0, width: 620, height: 360, rx: 160, fill: C.paper }),
  ]); hide(big);
  const bMall = svg('g', { transform: 'translate(150 185)' }, [mallIcon(2.3)]);
  const jacket = svg('g', { transform: 'translate(330 182)' }, [
    svg('path', { d: 'M-34 -44 L-12 -52 L0 -38 L12 -52 L34 -44 L56 18 L36 24 L30 -8 L30 52 L-30 52 L-30 -8 L-36 24 L-56 18 Z', fill: C.cyan }),
    svg('path', { d: 'M0 -36 L0 50', stroke: '#1C9CC4', 'stroke-width': 5 }), svg('path', { d: 'M-34 -44 L-30 -8 M34 -44 L30 -8', stroke: '#1C9CC4', 'stroke-width': 4 }),
  ]);
  const cone = svg('g', { transform: 'translate(478 176)' }, [
    svg('path', { d: 'M-24 0 L24 0 L0 64 Z', fill: '#D9A514' }), svg('path', { d: 'M-14 10 L10 40 M14 10 L-6 46', stroke: '#B5862A', 'stroke-width': 4 }),
    svg('circle', { cx: 0, cy: -16, r: 28, fill: '#FF8F85' }), svg('circle', { cx: -9, cy: -24, r: 7, fill: '#FFC2BC' }),
  ]);
  const plus = (x, y) => svg('path', { d: `M${x - 13} ${y} H${x + 13} M${x} ${y - 13} V${y + 13}`, stroke: C.sun, 'stroke-width': 7, 'stroke-linecap': 'round' });
  const p1 = plus(258, 98), p2 = plus(420, 98);
  big.append(bMall, jacket, cone, p1, p2);
  tl.fromTo(big, { autoAlpha: 0, x: 1150, y: 690, scale: 0.15 }, { autoAlpha: 1, x: 740, y: 552, scale: 1, duration: 0.5, ease: 'back.out(1.3)', immediateRender: false }, tAdd + 0.05);
  ctx.sfx('whoosh', tAdd, { gain: 0.45 });
  gsap.set([jacket, cone, p1, p2], { opacity: 0 });
  tl.fromTo(jacket, { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, transformOrigin: '50% 50%', duration: 0.35, ease: 'back.out(2)', immediateRender: false }, cue('m4:details') - 0.1);
  tl.fromTo(cone, { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, transformOrigin: '50% 50%', duration: 0.35, ease: 'back.out(2)', immediateRender: false }, cue('m4:details') + 0.25);
  tl.to([p1, p2], { opacity: 1, duration: 0.2 }, cue('m4:details') + 0.05);
  ctx.sfx('pop', cue('m4:details') - 0.08, { gain: 0.5, pitch: 4 }); ctx.sfx('pop', cue('m4:details') + 0.27, { gain: 0.5, pitch: 7 });
  const nob = label(world, 'details nobody gave them', { x: 740, y: 872, size: 54, color: C.cyan }); fx.in(tl, nob, cue('m4:nobody') - 0.15);
  lobe.lookTo(tl, tAdd + 0.1, -0.9, -0.1); lobe.squint(tl, cue('m4:nobody'), 0.7, 0.35);

  // ============================================================ m5: small study, replication: about 1 in 3
  const m5 = cue('m5');
  fx.out(tl, big, m5 - 0.25); fx.out(tl, nob, m5 - 0.25);
  tl.to([h6, intLab2, ...ints2], { autoAlpha: 0, duration: 0.25 }, m5 - 0.25);
  tl.to(bubbles4, { autoAlpha: 0, scale: 0.5, duration: 0.25 }, m5 - 0.25);
  const MX = (i) => 190 + (i % 6) * 56, MY = (i) => 560 + Math.floor(i / 6) * 62;
  crowd.forEach((f, i) => tl.to(f, { autoAlpha: 1, x: MX(i), y: MY(i), scale: 0.55, duration: 0.6, ease: 'power3.inOut' }, m5 - 0.15 + i * 0.006));
  const note = card(world, { x: 330, y: 380, w: 340, h: 130, fill: C.sun, radius: 12, rotate: -4, rim: 'rgba(255,255,255,.6)' }); hide(note);
  note.appendChild(el('div', 't-display', { position: 'absolute', left: 0, top: '36px', width: '340px', textAlign: 'center', fontSize: '60px', color: C.ink }, 'Small study'));
  tl.fromTo(note, { autoAlpha: 0, x: 330, y: 340, scale: 0.6 }, { autoAlpha: 1, x: 330, y: 380, scale: 1, duration: 0.4, ease: 'back.out(1.6)', immediateRender: false }, cue('m5:small') - 0.15);
  ctx.sfx('pop', cue('m5:small') - 0.12, { gain: 0.5 });
  const argue = [['?', 560, 320, C.cyan], ['!', 590, 470, C.coral]].map(([t, x, y, col], i) => {
    const b = mk(world, 96, 90, x, y, [
      svg('path', { d: i ? 'M10 4 H86 Q94 4 94 12 V62 Q94 70 86 70 H40 L22 86 L26 70 H10 Q2 70 2 62 V12 Q2 4 10 4 Z' : 'M10 4 H86 Q94 4 94 12 V62 Q94 70 86 70 H70 L74 86 L56 70 H10 Q2 70 2 62 V12 Q2 4 10 4 Z', fill: col }),
    ]); hide(b);
    const tx = svg('text', { x: 48, y: 58, 'text-anchor': 'middle', 'font-family': 'Bricolage', 'font-weight': 800, 'font-size': 58, fill: C.ink }); tx.textContent = t; b.appendChild(tx);
    pop(tl, b, cue('m5:argued') - 0.15 + i * 0.35, { x, y }, { from: 0.3, dy: 8 });
    tl.to(b, { rotation: i ? 8 : -8, duration: 0.3, ease: 'sine.inOut', yoyo: true, repeat: 3 }, cue('m5:argued') + 0.3 + i * 0.35);
    return b;
  });
  ctx.sfx('tick', cue('m5:argued') - 0.12, { gain: 0.45 }); ctx.sfx('tick', cue('m5:argued') + 0.23, { gain: 0.45, pitch: 4 });
  lobe.lookTo(tl, m5, -1, -0.3); lobe.squint(tl, cue('m5:argued'), 1.2, 0.4);
  tl.to(argue, { autoAlpha: 0, scale: 0.6, duration: 0.2 }, cue('m5:But') - 0.1);
  // the replication: 123 people
  const BX = (i) => 680 + (i % 16) * 48, BY = (i) => 392 + Math.floor(i / 16) * 52;
  const tRep = cue('m5:replication') - 0.1;
  const block = [];
  for (let i = 0; i < 123; i++) {
    const f = figure(world, { x: BX(i), y: BY(i), size: 44 }); hide(f); block.push(f);
    const col = i % 16, row = Math.floor(i / 16);
    pop(tl, f, tRep + (col + row) * 0.03, { x: BX(i), y: BY(i) }, { dur: 0.3, dy: 14 });
  }
  ctx.sfx('rise', tRep - 0.1, { gain: 0.35 }); ctx.sfx('pop', tRep + 0.2, { gain: 0.35 }); ctx.sfx('pop', tRep + 0.45, { gain: 0.35, pitch: 3 });
  const l123 = label(world, '123 people', { x: 1040, y: 815, size: 54, color: C.cyan }); fx.in(tl, l123, tRep + 0.5);
  const l5x = label(world, '5x the size', { x: 1040, y: 300, size: 56, color: C.sun, cls: 't-display' }); fx.in(tl, l5x, cue('m5:five') - 0.15);
  ctx.sfx('pop', cue('m5:five') - 0.12, { gain: 0.5, pitch: 5 });
  lobe.lookTo(tl, tRep, -0.6, -0.4);
  const tThird = cue('m5:about#2') - 0.1;
  fx.out(tl, l5x, tThird - 0.2);
  const h13 = headline(world, 'About *1* *in* *3*', { x: 1040, y: 196, size: 120, width: 1000 });
  fx.words(tl, h13, tThird, { stagger: 0.16 });
  const order = [...Array(123).keys()].map((i) => [i, R()]).sort((a, b) => a[1] - b[1]).map((a) => a[0]);
  const third = order.slice(0, 43);
  third.sort((a, b) => a - b).forEach((i, k) => paint(tl, block[i], C.coral, cue('m5:one') - 0.15 + k * 0.012, 0.2));
  ctx.sfx('shimmer', cue('m5:one') - 0.15, { gain: 0.4 });
  lobe.lookTo(tl, cue('m5:one'), -0.5, -0.6);

  // ============================================================ m6: the doctored balloon photo
  const m6 = cue('m6');
  tl.to([...crowd, note, h13, l123], { autoAlpha: 0, duration: 0.25 }, m6 - 0.3);
  tl.to(block, { autoAlpha: 0, scale: 0.6, duration: 0.25, stagger: 0.002 }, m6 - 0.35);
  cam.drift(tl, 0, m6 - 0.4, 0.025); cam.to(tl, m6 - 0.4, { scale: 1 }, 0.4, 'power2.inOut');
  const PW = 580, PH = 560, PXc = 560, PYc = 556;
  const photo = card(world, { x: PXc, y: PYc, w: PW, h: PH, fill: C.paper, radius: 16, rotate: -3 }); hide(photo);
  const pS = abs(svg('svg', { width: 520, height: 420, viewBox: '0 0 520 420' }), 30, 30); pS.style.overflow = 'visible';
  const pclip = svg('clipPath', { id: 'c6photo' }, [svg('rect', { x: 0, y: 0, width: 520, height: 420, rx: 6 })]);
  const scenery = svg('g', { 'clip-path': 'url(#c6photo)' });
  scenery.append(svg('rect', { x: 0, y: 0, width: 520, height: 420, fill: '#A3EFFF' }));
  const clouds = svg('g', {}, [
    svg('ellipse', { cx: 90, cy: 90, rx: 60, ry: 18, fill: C.paper }), svg('ellipse', { cx: 115, cy: 76, rx: 32, ry: 18, fill: C.paper }),
    svg('ellipse', { cx: 440, cy: 150, rx: 54, ry: 15, fill: C.paper }), svg('ellipse', { cx: 460, cy: 138, rx: 26, ry: 15, fill: C.paper }),
  ]);
  scenery.append(clouds,
    svg('path', { d: 'M0 330 Q130 260 260 320 T520 300 L520 420 L0 420 Z', fill: '#3DDCFF' }),
    svg('path', { d: 'M0 370 Q160 320 320 372 T520 360 L520 420 L0 420 Z', fill: '#1C9CC4' }));
  // balloon (envelope with vertical stripes, ropes, basket)
  const bal = svg('g', {});
  const envClip = svg('clipPath', { id: 'c6env' }, [svg('path', { d: 'M260 40 C330 40 372 92 368 148 C364 196 300 226 284 250 L236 250 C220 226 156 196 152 148 C148 92 190 40 260 40 Z' })]);
  const env = svg('g', { 'clip-path': 'url(#c6env)' });
  const stripes = [C.sun, '#1C9CC4', C.sun, '#1C9CC4', C.sun, '#1C9CC4', C.sun];
  stripes.forEach((c, k) => env.append(svg('rect', { x: 150 + k * 32, y: 30, width: 32, height: 230, fill: c })));
  env.append(svg('path', { d: 'M310 40 C350 60 372 100 368 148 C364 196 300 226 284 250 L300 250 L380 250 L380 30 Z', fill: 'rgba(10,15,36,.18)' }));
  env.append(svg('path', { d: 'M196 82 C210 64 230 54 250 50', fill: 'none', stroke: 'rgba(255,255,255,.55)', 'stroke-width': 8, 'stroke-linecap': 'round' }));
  bal.append(envClip, env,
    svg('path', { d: 'M238 250 L240 282 M282 250 L280 282', stroke: '#0A0F24', 'stroke-width': 3 }));
  const basket = svg('g', {}, [svg('rect', { x: 232, y: 280, width: 56, height: 40, rx: 6, fill: '#D9A514' }), svg('rect', { x: 232, y: 280, width: 56, height: 9, rx: 4, fill: '#B5862A' })]);
  // the pasted-in child (coral = the false thing) on a cut-out with a dashed edge
  const cut = svg('g', {});
  const cutIn = svg('g', { transform: 'translate(260 258) scale(1.2)' }, [
    svg('rect', { x: -30, y: -52, width: 60, height: 70, rx: 3, fill: 'rgba(244,241,234,.92)' }),
    svg('path', { d: 'M-15 18 C-15 2 -8 -8 0 -8 C8 -8 15 2 15 18 Z', fill: C.coral }),
    svg('circle', { cx: 0, cy: -24, r: 12, fill: C.coral }),
    svg('rect', { x: -30, y: -52, width: 60, height: 70, rx: 3, fill: 'none', stroke: C.ink, 'stroke-width': 3, 'stroke-dasharray': '8 6' }),
  ]);
  cut.append(cutIn);
  bal.append(basket, cut);
  scenery.append(bal);
  pS.append(pclip, scenery); photo.appendChild(pS);
  // the cut-out lives in the clipped photo while placed; while flying it is a separate sticker
  const sticker = mk(world, 70, 80, 0, 0, [
    svg('rect', { x: 5, y: 5, width: 60, height: 70, rx: 3, fill: 'rgba(244,241,234,.95)' }),
    svg('path', { d: 'M20 75 C20 59 27 49 35 49 C43 49 50 59 50 75 Z', fill: C.coral }),
    svg('circle', { cx: 35, cy: 33, r: 12, fill: C.coral }),
    svg('rect', { x: 5, y: 5, width: 60, height: 70, rx: 3, fill: 'none', stroke: C.ink, 'stroke-width': 3, 'stroke-dasharray': '8 6' }),
  ], '0 0 70 80'); hide(sticker);
  gsap.set(cut, { opacity: 0 });
  pop(tl, photo, m6 - 0.05, { x: PXc, y: PYc }, { from: 0.8 }); ctx.sfx('swish', m6 - 0.05, { gain: 0.5 });
  // balloon bob + clouds drift (pure functions of t)
  ctx.onFrame((t) => {
    const by = Math.sin(t * 1.4) * 5 - Math.max(0, Math.min(1, (t - (cue('m6:riding') - 0.2)) / 1.6)) * 26;
    bal.setAttribute('transform', `translate(0 ${by.toFixed(2)})`);
    clouds.setAttribute('transform', `translate(${(-(t - m6) * 6).toFixed(2)} 0)`);
  });
  // 20 people
  const PX = (i) => 1150 + (i % 5) * 92, PY = (i) => 400 + Math.floor(i / 5) * 96;
  const twenty = [];
  for (let i = 0; i < 20; i++) { const f = figure(world, { x: PX(i), y: PY(i), size: 74 }); hide(f); twenty.push(f); pop(tl, f, cue('m6:twenty') - 0.2 + i * 0.025, { x: PX(i), y: PY(i) }, { dur: 0.3 }); }
  ctx.sfx('pop', cue('m6:twenty') - 0.15, { gain: 0.45 });
  const l20 = label(world, '20 people', { x: 1334, y: 760, size: 54, color: C.cyan }); fx.in(tl, l20, cue('m6:twenty') + 0.25);
  // the cut-out flies in and snaps into the basket
  const tCut = cue('m6:doctored') - 0.45;
  // photo coords -> stage: photo is rotated -3deg about its centre; compute basket point
  const a = -3 * Math.PI / 180, px = 30 + 260 - PW / 2, py = 30 + 241 - PH / 2;
  const snapX = PXc + px * Math.cos(a) - py * Math.sin(a), snapY = PYc + px * Math.sin(a) + py * Math.cos(a);
  tl.fromTo(sticker, { autoAlpha: 0, x: 1000, y: 200, rotation: 28, scale: 1.6 }, { autoAlpha: 1, x: snapX, y: snapY, rotation: -3, scale: 1.2, duration: 0.45, ease: 'power3.inOut', immediateRender: false }, tCut);
  tl.set(sticker, { autoAlpha: 0 }, tCut + 0.46); tl.set(cut, { opacity: 1 }, tCut + 0.46);
  ctx.sfx('whoosh', tCut, { gain: 0.45 }); ctx.sfx('thud', tCut + 0.45, { gain: 0.45, pitch: 4 });
  const doct = stamp(world, 'Doctored', { x: 640, y: 800, size: 62, color: C.coral, rotate: -9 });
  fx.stamp(tl, doct, cue('m6:doctored') + 0.12); ctx.sfx('thud', cue('m6:doctored') + 0.3, { gain: 0.55 });
  const rg = rings(svgLayer(world), [[snapX, snapY - 10]], { color: C.sun });
  fx.rings(tl, rg, cue('m6:kid') - 0.1, { r2: 90 });
  lobe.lookTo(tl, m6, -1, -0.3); lobe.surprise(tl, cue('m6:doctored'), 0.6);
  lobe.lookTo(tl, cue('m6:twenty'), -0.5, -0.4); lobe.lookTo(tl, cue('m6:doctored'), -1, -0.3); lobe.lookTo(tl, cue('m6:riding'), -1, -0.5);

  // ============================================================ m7: 10 of the 20
  const m7 = cue('m7');
  fx.out(tl, l20, m7 - 0.2);
  const ints3 = [0, 1, 2].map(() => interview(world, 0, 0));
  ints3.forEach((b, i) => { pop(tl, b, cue('m7:three') - 0.2 + i * 0.16, { x: 1150 + i * 92, y: 296 }); ctx.sfx('tick', cue('m7:three') - 0.18 + i * 0.16, { gain: 0.45, pitch: i * 3 }); });
  const intLab3 = label(world, '3 interviews', { x: 1545, y: 298, size: 50, color: C.cyan }); fx.in(tl, intLab3, cue('m7:interviews') - 0.05);
  const h10 = headline(world, '*10* of the 20', { x: 960, y: 170, size: 124, width: 1000 });
  fx.words(tl, h10, cue('m7:ten') - 0.12, { stagger: 0.12 });
  const pick10 = [...Array(20).keys()].map((i) => [i, R()]).sort((x, y) => x[1] - y[1]).slice(0, 10).map((x) => x[0]).sort((x, y) => x - y);
  pick10.forEach((i, k) => { paint(tl, twenty[i], C.coral, cue('m7:ten') + k * 0.06); tl.to(twenty[i], { y: PY(i) - 12, duration: 0.14, yoyo: true, repeat: 1, ease: 'power2.out' }, cue('m7:ten') + k * 0.06); });
  ctx.sfx('pop', cue('m7:ten'), { gain: 0.5, pitch: 2 }); ctx.sfx('shimmer', cue('m7:ten') + 0.1, { gain: 0.3 });
  const part = label(world, 'remembered at least part of the ride', { x: 1010, y: 905, size: 52, color: C.cyan }); fx.in(tl, part, cue('m7:remembered') - 0.15);
  lobe.lookTo(tl, cue('m7:ten'), -0.4, -0.5); lobe.surprise(tl, cue('m7:ten') + 0.05, 0.5);

  // ============================================================ m8: not everyone, not instantly; the recipe
  const m8 = cue('m8');
  fx.out(tl, part, m8 - 0.2);
  const calm = [...Array(20).keys()].filter((i) => !pick10.includes(i));
  calm.forEach((i, k) => tl.to(twenty[i], { scale: 1.14, duration: 0.2, yoyo: true, repeat: 1, ease: 'sine.inOut' }, cue('m8:everyone') - 0.1 + k * 0.05));
  const notK = keyPhrase(world, 'Not everyone.', { x: 1290, y: 830, size: 84 }); fx.in(tl, notK, cue('m8:Not') - 0.1);
  const notK2 = keyPhrase(world, 'Not *instantly.*', { x: 1290, y: 830, size: 84 });
  fx.out(tl, notK, cue('m8:not#2') - 0.2, { dur: 0.15 }); fx.in(tl, notK2, cue('m8:not#2') - 0.05);
  ints3.forEach((b, i) => fx.pulse(tl, b, cue('m8:instantly') + i * 0.25, { scale: 1.2 }));
  lobe.lookTo(tl, m8, -0.5, -0.2);
  const tBut = cue('m8:But') - 0.25;
  tl.to([photo, doct, h10, intLab3, ...ints3, notK2], { autoAlpha: 0, duration: 0.25 }, tBut);
  tl.to(twenty, { autoAlpha: 0, scale: 0.6, duration: 0.25, stagger: 0.008 }, tBut);
  const hEv = headline(world, 'A whole *event*', { x: 780, y: 200, size: 130, width: 1200 });
  fx.words(tl, hEv, cue('m8:whole') - 0.15, { stagger: 0.12 });
  const IX = [300, 780, 1260], tIng = [cue('m8:suggestion') - 0.2, cue('m8:imagination') - 0.2, cue('m8:time') - 0.2];
  const ing = ['A suggestion', 'Imagination', 'Time'].map((name, i) => {
    const c = card(world, { x: IX[i], y: 560, w: 380, h: 360, fill: C.ink3, rim: RIM, radius: 32 }); hide(c);
    const s = abs(svg('svg', { width: 220, height: 190, viewBox: '0 0 220 190' }), 80, 34); s.style.overflow = 'visible'; c.appendChild(s);
    if (i === 0) {
      s.append(svg('path', { d: 'M30 20 H190 Q206 20 206 36 V120 Q206 136 190 136 H90 L56 170 L62 136 H30 Q14 136 14 120 V36 Q14 20 30 20 Z', fill: C.cyan }),
        ...[70, 110, 150].map((x) => svg('circle', { cx: x, cy: 78, r: 11, fill: C.ink })));
    } else if (i === 1) {
      s.append(svg('circle', { cx: 40, cy: 178, r: 9, fill: C.sun }), svg('circle', { cx: 60, cy: 152, r: 14, fill: C.sun }),
        svg('path', { d: 'M70 132 C40 132 34 96 60 88 C56 52 100 40 116 64 C130 34 178 40 180 76 C210 80 212 126 182 130 Z', fill: C.sun }),
        svg('path', { d: 'M124 64 L132 86 L154 94 L132 102 L124 124 L116 102 L94 94 L116 86 Z', fill: C.paper }));
    } else {
      const hand = svg('path', { d: 'M110 95 L110 42', stroke: C.coral, 'stroke-width': 9, 'stroke-linecap': 'round' });
      s.append(svg('circle', { cx: 114, cy: 101, r: 76, fill: 'rgba(2,4,14,.35)' }), svg('circle', { cx: 110, cy: 95, r: 76, fill: C.paper }),
        ...[0, 1, 2, 3].map((k) => svg('rect', { x: 106, y: 26, width: 8, height: 16, rx: 4, fill: '#8D94B8', transform: `rotate(${k * 90} 110 95)` })),
        svg('path', { d: 'M110 95 L146 95', stroke: C.ink, 'stroke-width': 9, 'stroke-linecap': 'round' }), hand, svg('circle', { cx: 110, cy: 95, r: 9, fill: C.ink }));
      tl.fromTo(hand, { rotation: 0, svgOrigin: '110 95' }, { rotation: 300, svgOrigin: '110 95', duration: 1.0, ease: 'power2.inOut', immediateRender: false }, tIng[2] + 0.1);
    }
    c.appendChild(el('div', 't-display', { position: 'absolute', left: 0, top: '262px', width: '380px', textAlign: 'center', fontSize: '54px', color: C.paper }, name));
    pop(tl, c, tIng[i], { x: IX[i], y: 560 });
    ctx.sfx('pop', tIng[i] + 0.02, { gain: 0.5, pitch: i * 3 });
    return c;
  });
  const plusses = [540, 1020].map((x, i) => { const p = label(world, '+', { x, y: 556, size: 110, color: C.mute, cls: 't-display' }); hide(p); pop(tl, p, tIng[i + 1] - 0.1, { x, y: 556 }, { from: 0.3, dy: 0 }); return p; });
  ing.forEach((_, i) => lobe.lookTo(tl, tIng[i], i === 2 ? -0.4 : -0.8, -0.1));
  // combine into one memory card
  const tMix = cue('m8:time') + 0.42;
  tl.to(ing, { x: 780, y: 560, scale: 0.35, autoAlpha: 0, duration: 0.32, ease: 'power3.in' }, tMix);
  tl.to(plusses, { autoAlpha: 0, scale: 0.3, duration: 0.2 }, tMix);
  const built = memoryCard(world, 780, 570, { w: 460, h: 320, rotate: 2 }); hide(built);
  pop(tl, built, tMix + 0.22, { x: 780, y: 570 }, { from: 0.4, dy: 0, dur: 0.4 });
  ctx.sfx('shimmer', tMix + 0.25, { gain: 0.5 }); lobe.surprise(tl, tMix + 0.3, 0.4);

  // ============================================================ m9: recap strip
  const m9 = cue('m9');
  cam.drift(tl, m6, m9 - 0.45 - m6, 0.025); cam.to(tl, m9 - 0.45, { scale: 1 }, 0.45, 'power2.inOut'); cam.drift(tl, m9, ctx.dur - m9, 0.03);
  fx.out(tl, hEv, m9 - 0.3);
  tl.to(built, { x: 1380, y: 500, scale: 0.36, rotation: 0, autoAlpha: 0, duration: 0.5, ease: 'power3.inOut' }, m9 - 0.1);
  const TX = [300, 660, 1020, 1380];
  const cueT = [cue('m9:sketch'), cue('m9:drift'), cue('m9:edited'), cue('m9:built')];
  const tiles = ['Sketch', 'Drift', 'Edited', 'Built'].map((name, i) => {
    const c = card(world, { x: TX[i], y: 520, w: 300, h: 340, fill: C.ink3, rim: RIM, radius: 30 }); hide(c);
    const s = abs(svg('svg', { width: 220, height: 200, viewBox: '0 0 220 200' }), 40, 24); s.style.overflow = 'visible'; c.appendChild(s);
    const nm = el('div', 't-display', { position: 'absolute', left: 0, top: '246px', width: '300px', textAlign: 'center', fontSize: '64px', color: C.paper }, name);
    c.appendChild(nm); c.nm = nm; c.s = s;
    return c;
  });
  // sketch: a plain copper disc
  tiles[0].s.append(svg('circle', { cx: 114, cy: 106, r: 78, fill: 'rgba(2,4,14,.35)' }), svg('circle', { cx: 110, cy: 100, r: 78, fill: COPPER }),
    svg('circle', { cx: 110, cy: 100, r: 62, fill: 'none', stroke: COPPER2, 'stroke-width': 6 }),
    svg('path', { d: 'M58 74 C68 52 88 40 110 38', fill: 'none', stroke: COPPER3, 'stroke-width': 9, 'stroke-linecap': 'round' }));
  // drift: a small calendar and a wavy arrow
  const wave = svg('path', { d: 'M14 160 C44 120 70 190 104 150 S160 110 196 140', fill: 'none', stroke: C.cyan, 'stroke-width': 10, 'stroke-linecap': 'round' });
  const waveHead = svg('path', { d: 'M174 122 L198 140 L172 156', fill: 'none', stroke: C.cyan, 'stroke-width': 10, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  tiles[1].s.append(svg('rect', { x: 54, y: 10, width: 112, height: 104, rx: 12, fill: C.paper }), svg('rect', { x: 54, y: 10, width: 112, height: 28, rx: 12, fill: C.coral }), svg('rect', { x: 54, y: 26, width: 112, height: 12, fill: C.coral }),
    ...[0, 1, 2, 3, 4, 5].map((k) => svg('rect', { x: 68 + (k % 3) * 30, y: 50 + Math.floor(k / 3) * 28, width: 22, height: 18, rx: 4, fill: PS })), wave, waveHead);
  // edited: a memory card with the coral stamp
  const eStamp = svg('g', { transform: 'rotate(-10 110 104)' }, [svg('rect', { x: 34, y: 76, width: 152, height: 58, rx: 10, fill: 'none', stroke: C.coral, 'stroke-width': 7 })]);
  const eTxt = svg('text', { x: 110, y: 123, 'text-anchor': 'middle', 'font-family': 'Bricolage', 'font-weight': 800, 'font-stretch': '85%', 'font-size': 44, fill: C.coral }); eTxt.textContent = 'EDITED'; eStamp.appendChild(eTxt);
  tiles[2].s.append(svg('rect', { x: 22, y: 30, width: 176, height: 140, rx: 14, fill: C.paper }), svg('rect', { x: 36, y: 44, width: 60, height: 112, rx: 8, fill: PS }),
    ...[0, 1, 2].map((k) => svg('rect', { x: 108, y: 54 + k * 30, width: 74 - k * 14, height: 10, rx: 5, fill: PS })), eStamp);
  // built: the dashed card, then filled
  const fill4 = svg('g', {}, [svg('rect', { x: 22, y: 30, width: 176, height: 140, rx: 14, fill: C.paper }), svg('rect', { x: 36, y: 44, width: 60, height: 112, rx: 8, fill: PS }),
    svg('circle', { cx: 80, cy: 66, r: 9, fill: C.sun }), ...[0, 1, 2].map((k) => svg('rect', { x: 108, y: 54 + k * 30, width: 74 - k * 14, height: 10, rx: 5, fill: PS }))]);
  tiles[3].s.append(svg('rect', { x: 22, y: 30, width: 176, height: 140, rx: 14, fill: 'none', stroke: 'rgba(244,241,234,.6)', 'stroke-width': 6, 'stroke-dasharray': '14 10' }), fill4);
  gsap.set(fill4, { opacity: 0 });
  tiles.forEach((c, i) => tl.fromTo(c, { autoAlpha: 0, x: TX[i], y: 550, scale: 0.8 }, { autoAlpha: 0.38, x: TX[i], y: 520, scale: 1, duration: 0.4, ease: 'back.out(1.5)', immediateRender: false }, m9 + 0.05 + i * 0.08));
  ctx.sfx('swish', m9 + 0.05, { gain: 0.4 });
  tiles.forEach((c, i) => {
    const at = cueT[i] - 0.12;
    tl.to(c, { autoAlpha: 1, duration: 0.2 }, at);
    tl.to(c, { scale: 1.08, duration: 0.16, ease: 'power2.out', yoyo: true, repeat: 1 }, at);
    tl.to(c.nm, { color: C.sun, duration: 0.2 }, at);
    if (i > 0) tl.to(tiles[i - 1].nm, { color: C.paper, duration: 0.3 }, at);
    ctx.sfx('ding', at + 0.02, { gain: 0.35, pitch: i * 2 });
    lobe.lookTo(tl, at, -0.95 + i * 0.12, -0.3);
  });
  fx.draw(tl, wave, cueT[1] - 0.1, 0.6); gsap.set(waveHead, { opacity: 0 }); tl.to(waveHead, { opacity: 1, duration: 0.15 }, cueT[1] + 0.45);
  tl.fromTo(eStamp, { opacity: 0, scale: 2.2, svgOrigin: '110 104' }, { opacity: 1, scale: 1, svgOrigin: '110 104', duration: 0.2, ease: 'power4.in', immediateRender: false }, cueT[2] - 0.12);
  gsap.set(eStamp, { opacity: 0 });
  ctx.sfx('thud', cueT[2] + 0.08, { gain: 0.45 });
  tl.fromTo(fill4, { opacity: 0, scale: 0.6, svgOrigin: '110 100' }, { opacity: 1, scale: 1, svgOrigin: '110 100', duration: 0.35, ease: 'back.out(1.8)', immediateRender: false }, cueT[3] - 0.05);
  tl.to(tiles[0].s.children[1], { attr: { fill: '#E3935C' }, duration: 0.15, yoyo: true, repeat: 1 }, cueT[0]);

  // ============================================================ m10: what can you trust?
  const m10 = cue('m10');
  tl.to(tiles[3].nm, { color: C.paper, duration: 0.3 }, m10 - 0.5);
  const RX = [570, 830, 1090, 1350];
  tiles.forEach((c, i) => tl.to(c, { x: RX[i], y: 250, scale: 0.8, autoAlpha: 1, duration: 0.7, ease: 'power3.inOut' }, m10 - 0.4 + i * 0.04));
  tl.to(lobe, { x: 960, y: 640, scale: 1.7, duration: 0.8, ease: 'power3.inOut' }, m10 - 0.35);
  ctx.sfx('whoosh', m10 - 0.35, { gain: 0.4 });
  tl.to(lobe.state, { wide: 0.75, duration: 0.25, ease: 'back.out(2)', onUpdate: lobe.apply }, m10 + 0.2);
  lobe.lookTo(tl, m10 + 0.3, -0.8, -0.8, 0.3); lobe.lookTo(tl, m10 + 0.9, -0.25, -0.9, 0.25); lobe.lookTo(tl, m10 + 1.35, 0.3, -0.9, 0.25); lobe.lookTo(tl, m10 + 1.8, 0.8, -0.8, 0.25);
  lobe.lookTo(tl, cue('m10:wondering') + 0.1, 0, 0, 0.3);
  const trust = keyPhrase(world, 'What can you *trust?*', { x: 960, y: 905, size: 92 });
  fx.in(tl, trust, cue('m10:what') - 0.12);
  tl.to(tiles, { autoAlpha: 0, scale: 0.7, y: 230, duration: 0.35, ease: 'power2.in', stagger: 0.05 }, cue('m10:trust') + 0.1);
  tl.to(lobe.state, { wide: 1, duration: 0.15, onUpdate: lobe.apply }, cue('m10:trust') + 0.05);
  lobe.lookTo(tl, cue('m10:trust') + 0.7, -0.35, 0.05, 0.2); lobe.lookTo(tl, cue('m10:trust') + 1.1, 0, 0, 0.2);
  ctx.sfx('drop', cue('m10:trust') + 0.1, { gain: 0.4 });
}
