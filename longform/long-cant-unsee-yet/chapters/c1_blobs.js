// Chapter 1: cold open on picture A (never named), then picture B (the teddy bear) solved on the spot.
// Frame 0 = the thumbnail moment: picture A two-tone on its card at (1000, 150), "WHAT IS THIS?" left, Lobe squinting.
// a3: "NOT YET" stamp, picture A shrinks away. b1: still panel, picture B centred; bhold: only a quiet thinkRing.
// b2: cross-fade to colour; b3: back to two-tone; b4: "TEDDY BEAR" beside it; b5: not one pixel changed, Lobe;
// b6: bars 4% / 83%; b7: three icons (ears, a card, a song) and a small picture A with a "?".
import { C, el, svg } from '/engine/js/core.js';
import { background, headline, label, keyPhrase, tag, thinkRing, Lobe, fx, stamp, stageColors, stageProgress, figure, svgLayer } from '/engine/js/kit.js';
import { drawTwoTone, drawMix } from './lib/twotone.js';

const SHADE = '#CFC9BC';

// A 760 px picture on a card with a 6 px paper-shade rim and a soft shadow; (x, y) = the picture's top-left.
function picCard(parent, x, y, { rotate = 0 } = {}) {
  const wrap = el('div', 'abs', { left: x - 6 + 'px', top: y - 6 + 'px', width: '772px', height: '772px', background: SHADE, borderRadius: '12px',
    boxShadow: '0 34px 60px rgba(2,4,14,.5), 0 6px 0 rgba(2,4,14,.35)' });
  const cv = document.createElement('canvas'); cv.width = 760; cv.height = 760;
  Object.assign(cv.style, { position: 'absolute', left: '6px', top: '6px', display: 'block', borderRadius: '6px' });
  wrap.appendChild(cv); parent.appendChild(wrap);
  gsap.set(wrap, { transformOrigin: '50% 50%', rotation: rotate });
  return { wrap, g: cv.getContext('2d') };
}

// small flat icons (SVG, viewBox 0 0 200 200)
function iconSvg(parent, x, y, size, children) {
  const s = svg('svg', { width: size, height: size, viewBox: '0 0 200 200' }); s.style.overflow = 'visible';
  for (const c of children) s.appendChild(c);
  const w = el('div', 'abs', { width: size + 'px', height: size + 'px' }); w.appendChild(s); parent.appendChild(w);
  gsap.set(w, { x: x - size / 2, y: y - size / 2, transformOrigin: '50% 50%' });
  return w;
}
const earIcon = () => [svg('g', { transform: 'translate(-6 8) scale(0.88)' }, [
  svg('path', { d: 'M96 26 C50 26 34 64 38 98 C41 124 62 134 66 154 C70 176 92 182 106 172 C116 165 114 148 122 138 C142 114 156 94 152 68 C147 42 126 26 96 26 Z', fill: C.paper }),
  svg('path', { d: 'M74 92 C70 66 88 52 106 56 C124 60 130 80 120 96 C112 108 98 106 96 120', fill: 'none', stroke: SHADE, 'stroke-width': 11, 'stroke-linecap': 'round' }),
  svg('path', { d: 'M150 150 C138 168 126 176 112 178', fill: 'none', stroke: 'rgba(2,4,14,.25)', 'stroke-width': 8, 'stroke-linecap': 'round' }),
  ...[0, 1, 2].map((i) => svg('path', { d: `M${168 + i * 16} ${70 - i * 12} C${186 + i * 20} ${92} ${186 + i * 20} ${118} ${168 + i * 16} ${140 + i * 12}`, fill: 'none', stroke: C.sun, 'stroke-width': 9, 'stroke-linecap': 'round', opacity: 1 - i * 0.25 })),
])];
const cardIcon = () => {
  const lat = [];
  for (let i = -4; i <= 4; i++) {
    lat.push(svg('line', { x1: 100 + i * 22 - 70, y1: 30, x2: 100 + i * 22 + 70, y2: 170, stroke: C.cyan, 'stroke-width': 5, opacity: 0.55 }));
    lat.push(svg('line', { x1: 100 + i * 22 + 70, y1: 30, x2: 100 + i * 22 - 70, y2: 170, stroke: C.cyan, 'stroke-width': 5, opacity: 0.55 }));
  }
  const clip = svg('clipPath', { id: 'cardback' }, [svg('rect', { x: 52, y: 28, width: 96, height: 144, rx: 8 })]);
  return [
    svg('rect', { x: 46, y: 26, width: 120, height: 166, rx: 14, fill: 'rgba(2,4,14,.35)' }),
    svg('rect', { x: 38, y: 14, width: 124, height: 170, rx: 14, fill: C.paper, transform: 'rotate(-6 100 100)' }),
    svg('g', { transform: 'rotate(-6 100 100)' }, [clip, svg('rect', { x: 52, y: 28, width: 96, height: 144, rx: 8, fill: C.ink3 }), svg('g', { 'clip-path': 'url(#cardback)' }, lat)]),
  ];
};
const songIcon = () => [
  svg('rect', { x: 18, y: 150, width: 164, height: 22, rx: 6, fill: SHADE }),
  svg('rect', { x: 18, y: 168, width: 164, height: 10, rx: 4, fill: 'rgba(2,4,14,.35)' }),
  svg('path', { d: 'M54 146 C50 118 58 96 84 94 L124 94 C140 94 146 108 142 122 L136 146 Z', fill: C.paper }),
  svg('path', { d: 'M62 146 L68 128 M84 146 L88 126 M106 146 L108 126', stroke: SHADE, 'stroke-width': 6, 'stroke-linecap': 'round' }),
  svg('path', { d: 'M34 154 C26 154 20 158 18 162 M166 154 C174 154 180 158 182 162', stroke: C.sun, 'stroke-width': 6, 'stroke-linecap': 'round', fill: 'none' }),
  svg('ellipse', { cx: 132, cy: 66, rx: 18, ry: 14, fill: C.sun, transform: 'rotate(-20 132 66)' }),
  svg('rect', { x: 144, y: 8, width: 9, height: 60, rx: 4, fill: C.sun }),
  svg('path', { d: 'M150 10 C168 16 176 28 172 44 C166 34 158 30 150 30 Z', fill: C.sun }),
];

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx);
  const calm = ctx.layer('calm', 5), pic = ctx.layer('pic', 8), world = ctx.layer('world', 10), ui = ctx.layer('ui', 20);
  for (const l of [pic, world, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);

  const B1 = cue('b1'), BH = ctx.beat('bhold'), B5 = cue('b5'), B6 = cue('b6'), B7 = cue('b7');
  const PANEL_IN = cue('b1:different') - 0.4, PANEL_OUT = cue('b5:pixel') - 0.2;

  // ------------------------------------------------------------ still panel (covers grid, motes, glows during the test)
  const sc = stageColors(stageProgress(ctx, ctx.T0 + PANEL_IN));
  const still = el('div', 'layer', { background: `radial-gradient(1500px 1000px at 50% 42%, ${sc.ink3} 0%, ${sc.ink2} 40%, ${sc.ink} 80%)` });
  still.appendChild(el('div', 'layer', { background: `radial-gradient(95% 95% at 50% 46%, transparent 52%, color-mix(in srgb, ${sc.ink0} 78%, transparent) 100%)` }));
  calm.appendChild(still); gsap.set(still, { autoAlpha: 0 });
  tl.to(still, { autoAlpha: 1, duration: 0.7, ease: 'none' }, PANEL_IN);
  tl.to(still, { autoAlpha: 0, duration: 0.8, ease: 'none' }, PANEL_OUT);

  // ------------------------------------------------------------ hook: picture A (frame 0 complete, no entrance)
  const A = picCard(pic, 1000, 150);
  drawTwoTone(A.g, 'A', { x: 0, y: 0, size: 760 });
  const h0 = headline(world, 'What is\n*this*?', { x: 520, y: 360, size: 190, width: 840, align: 'left' });
  const lobe = Lobe(world, { x: 300, y: 760, size: 230 }); lobe.idle(ctx, { amp: 6 }); lobe.look(0.95, -0.25); lobe.lid(0.42);
  // eyes only on frame 0; then look, open, squint again
  tl.to(lobe.state, { lid: 0, dx: 1, dy: -0.35, duration: 0.25, onUpdate: lobe.apply }, cue('a1:picture') - 0.1);
  fx.pulse(tl, A.wrap, cue('a1:picture') - 0.05, { scale: 1.025, dur: 0.4 });
  lobe.squint(tl, cue('a1:What') - 0.05, 1.1, 0.5);
  lobe.blink(tl, cue('a2:If') - 0.1);
  fx.out(tl, h0, cue('a2:blobs') - 0.45);
  const just = headline(world, 'Just\n*blobs*?', { x: 520, y: 360, size: 190, width: 840, align: 'left' });
  fx.words(tl, just, cue('a2:blobs') - 0.3, { stagger: 0.1 }); ctx.sfx('pop', cue('a2:blobs') - 0.2, { gain: 0.45 });
  lobe.squint(tl, cue('a2:blobs'), 0.7, 0.45);
  // "Most people do": a small crowd, all squinting at it too
  const crowd = [0, 1, 2, 3, 4].map((i) => {
    const f = figure(world, { x: 150 + i * 92, y: 590, size: 84, color: C.paper }); fx.in(tl, f, cue('a2:Most') - 0.15 + i * 0.07, { dur: 0.3 });
    return f;
  });
  ctx.sfx('pop', cue('a2:Most') - 0.1, { gain: 0.35, pitch: 2 });
  fx.out(tl, just, cue('a3') - 0.2); crowd.forEach((f) => fx.out(tl, f, cue('a3') - 0.2));
  // "Keep it in mind ... not going to tell you": a big sun "?" where the headline was, Lobe looks at the viewer
  const q = headline(world, '*?*', { x: 330, y: 360, size: 320, width: 400 });
  fx.in(tl, q, cue('a3:Keep') - 0.1); ctx.sfx('pop', cue('a3:Keep') - 0.05, { gain: 0.4, pitch: -2 });
  lobe.lookTo(tl, cue("a3:I'm") - 0.1, 0, 0);
  lobe.blink(tl, cue('a3:tell') + 0.1);
  // "Not yet": coral stamp on the picture's top-right corner (rides with the card)
  const ny = stamp(A.wrap, 'Not yet', { x: 600, y: 96, size: 104, color: C.coral, rotate: 8 });
  fx.stamp(tl, ny, cue('a3:Not') - 0.05); ctx.sfx('thud', cue('a3:Not') + 0.15, { gain: 0.5 });
  lobe.lookTo(tl, cue('a3:Not'), 0.9, -0.3);
  // "By the end of this video": picture A shrinks away and leaves
  const AW = cue('a3:end') - 0.1;
  tl.to(A.wrap, { scale: 0.18, x: 520, y: -420, rotation: 12, duration: 0.8, ease: 'power3.in' }, AW);
  tl.to(A.wrap, { autoAlpha: 0, duration: 0.3, ease: 'none' }, AW + 0.5);
  ctx.sfx('whoosh', AW + 0.1, { gain: 0.45 });
  fx.out(tl, q, AW);
  lobe.lookTo(tl, AW + 0.1, 0.8, -0.9, 0.4);
  // Lobe to the centre; "you won't be able to stop seeing it": wide eyes
  tl.to(lobe, { x: 960, y: 460, scale: 1.45, duration: 0.8, ease: 'power3.inOut' }, cue('a3:see') - 0.3);
  lobe.lookTo(tl, cue('a3:see'), 0, 0);
  lobe.surprise(tl, cue('a3:stop') - 0.1, 1.3);
  const stop = keyPhrase(world, "Can't *stop* seeing it", { x: 960, y: 830, size: 92 });
  fx.in(tl, stop, cue('a3:stop') - 0.15); ctx.sfx('pop', cue('a3:stop') - 0.1, { gain: 0.45, pitch: 3 });
  fx.out(tl, stop, B1 - 0.2);
  // b1 "Let me show you": Lobe to the lower left, looks where the picture will come, then leaves before the panel
  tl.to(lobe, { x: 300, y: 790, scale: 0.9, duration: 0.6, ease: 'power3.inOut' }, B1 - 0.1);
  lobe.lookTo(tl, B1 + 0.3, 0.9, -0.4);
  fx.out(tl, lobe, PANEL_IN);

  // ------------------------------------------------------------ b1: picture B, the test
  const PB = { x: 580, y: 140 };
  const Bp = picCard(pic, PB.x, PB.y);
  const M = { mix: 0 };
  ctx.onFrame(() => { drawMix(Bp.g, 'B', { x: 0, y: 0, size: 760, mix: M.mix }); });
  gsap.set(Bp.wrap, { autoAlpha: 0 });
  const BIN = cue('b1:picture') + 0.05;
  tl.to(Bp.wrap, { autoAlpha: 1, duration: 0.5, ease: 'none' }, BIN);
  const t1 = tag(ui, 'Experiment 1 / 5'); fx.fadeIn(tl, t1, PANEL_IN + 0.3, 0.4); fx.fadeOut(tl, t1, BH.s - 0.4, 0.4);
  // bhold: a quiet timer far from the picture
  const ring1 = thinkRing(ui, { x: 1600, y: 520, r: 44, width: 10 }); gsap.set(ring1, { autoAlpha: 0 });
  tl.to(ring1, { autoAlpha: 1, duration: 0.3, ease: 'none' }, BH.s - 0.3); ring1.run(tl, BH.s, BH.e - BH.s);
  tl.to(ring1, { autoAlpha: 0, duration: 0.3, ease: 'none' }, BH.e);

  // ------------------------------------------------------------ b2/b3: original in colour, then the same blobs again
  const C1 = cue('b2:original') - 0.1, C2 = cue('b3:blobs') - 0.2;
  tl.to(M, { mix: 1, duration: 0.6, ease: 'power1.inOut' }, C1);
  tl.to(M, { mix: 0, duration: 0.6, ease: 'power1.inOut' }, C2);
  const lOrig = label(ui, 'ORIGINAL', { x: 1600, y: 520, size: 56, color: C.cyan, cls: 't-mono' });
  fx.in(tl, lOrig, C1); fx.out(tl, lOrig, C2 - 0.25);
  const lSame = label(ui, 'SAME\nBLOBS', { x: 1600, y: 520, size: 56, color: C.cyan, cls: 't-mono' });
  fx.in(tl, lSame, C2 + 0.05); fx.out(tl, lSame, cue('b4:teddy') - 0.4);
  ctx.sfx('swish', C1, { gain: 0.3 }); ctx.sfx('swish', C2, { gain: 0.3 });
  // b4: TEDDY BEAR beside the picture, then the picture alone ("try to see only blobs") with a quiet timer
  const lBear = label(ui, 'TEDDY\nBEAR', { x: 1600, y: 520, size: 64, color: C.cyan, cls: 't-mono' });
  fx.in(tl, lBear, cue('b4:teddy') - 0.15); ctx.sfx('ding', cue('b4:teddy'), { gain: 0.4 });
  fx.out(tl, lBear, cue('b4:Now') - 0.2);
  const ring2 = thinkRing(ui, { x: 1600, y: 520, r: 44, width: 10 }); gsap.set(ring2, { autoAlpha: 0 });
  const R2 = cue('b4:blobs'), R2E = B5 - 0.1;
  tl.to(ring2, { autoAlpha: 1, duration: 0.3, ease: 'none' }, R2 - 0.3); ring2.run(tl, R2, R2E - R2);
  tl.to(ring2, { autoAlpha: 0, duration: 0.25, ease: 'none' }, R2E);

  // ------------------------------------------------------------ b5: not one pixel changed; your brain
  tl.to(Bp.wrap, { x: -370, scale: 0.88, duration: 0.8, ease: 'power3.inOut' }, cue('b5:Not') - 0.35);
  const npc = headline(world, 'Not one\n*pixel*\nchanged', { x: 1420, y: 400, size: 140, width: 760 });
  fx.words(tl, npc, cue('b5:Not') - 0.1, { stagger: 0.12 }); ctx.sfx('pop', cue('b5:pixel') - 0.1, { gain: 0.4 });
  // black is still black, white is still white
  const sw = (x, fill, txt, at) => {
    const s = el('div', 'abs', { width: '110px', height: '110px', borderRadius: '18px', background: fill, boxShadow: `0 14px 26px rgba(2,4,14,.45), inset 0 0 0 4px ${SHADE}` });
    world.appendChild(s); gsap.set(s, { x: x - 55, y: 700 - 55 });
    const l = label(world, txt, { x, y: 800, size: 48, color: C.cyan, cls: 't-mono' });
    fx.in(tl, s, at - 0.12); fx.in(tl, l, at - 0.08); ctx.sfx('tick', at - 0.1, { gain: 0.4 });
    return [s, l];
  };
  const sws = [...sw(1240, '#070B1C', 'BLACK', cue('b5:Black')), ...sw(1600, C.paper, 'WHITE', cue('b5:white'))];
  fx.out(tl, npc, cue('b5:The') - 0.2); sws.forEach((n) => fx.out(tl, n, cue('b5:The') - 0.2));
  const lobe2 = Lobe(world, { x: 1420, y: 470, size: 300 }); lobe2.idle(ctx, { amp: 7, phase: 1 }); lobe2.look(-0.95, 0);
  fx.in(tl, lobe2, cue('b5:only') - 0.1); ctx.sfx('pop', cue('b5:only') - 0.05, { gain: 0.45 });
  lobe2.blink(tl, cue('b5:changed#2') + 0.1);
  const yb = keyPhrase(world, 'Only _your_ _brain_', { x: 1420, y: 800, size: 88 });
  fx.in(tl, yb, cue('b5:your') - 0.15);
  lobe2.lookTo(tl, cue('b5:brain'), 0, 0.2); lobe2.surprise(tl, cue('b5:brain') + 0.05, 0.6);
  fx.out(tl, yb, B6 - 0.2);
  // b6 start: "if you saw the bear straight away": Lobe looks back at it, "lucky few"
  lobe2.lookTo(tl, cue('b6:saw') - 0.1, -0.95, -0.1);
  const lucky = keyPhrase(world, 'The *lucky* few', { x: 1420, y: 800, size: 88 });
  fx.in(tl, lucky, cue('b6:lucky') - 0.15); ctx.sfx('ding', cue('b6:lucky'), { gain: 0.35 });
  lobe2.blink(tl, cue('b6:few') + 0.2);
  const ST = cue('b6:in#2') - 0.15;
  fx.out(tl, lucky, ST); fx.out(tl, lobe2, ST);

  // ------------------------------------------------------------ b6: bars BEFORE 4% / AFTER 83%
  tl.to(Bp.wrap, { x: -580, y: 10, scale: 0.5, duration: 0.8, ease: 'power3.inOut' }, ST);
  ctx.sfx('whoosh', ST, { gain: 0.3 });
  const BASE = 790, HMAX = 560, BW = 210;
  const bars = el('div', 'layer'); world.appendChild(bars);
  const baseLine = el('div', 'abs', { left: '700px', top: BASE + 'px', width: '660px', height: '6px', borderRadius: '3px', background: 'rgba(244,241,234,.3)' });
  bars.appendChild(baseLine); fx.fadeIn(tl, baseLine, cue('b6:people') - 0.2, 0.3);
  const mkBar = (cx, pct, color, name, at, labAt) => {
    const b = el('div', 'abs', { left: cx - BW / 2 + 'px', top: BASE - HMAX + 'px', width: BW + 'px', height: HMAX + 'px', background: color, borderRadius: '16px 16px 0 0', transformOrigin: '50% 100%', boxShadow: 'inset 6px 6px 0 rgba(255,255,255,.28)' });
    bars.appendChild(b); gsap.set(b, { scaleY: 0 });
    const v = el('div', 't-display abs', { left: cx - 200 + 'px', top: '0px', width: '400px', textAlign: 'center', fontSize: '110px', color: C.paper }, pct + '%');
    bars.appendChild(v); gsap.set(v, { y: BASE - 120, autoAlpha: 0 });
    const n = label(bars, name, { x: cx, y: BASE + 52, size: 52, color: C.cyan, cls: 't-mono' });
    fx.in(tl, n, labAt);
    const h = HMAX * pct / 100;
    tl.to(b, { scaleY: pct / 100, duration: 0.7, ease: 'power3.out' }, at);
    tl.to(v, { autoAlpha: 1, y: BASE - h - 120, duration: 0.7, ease: 'power3.out' }, at);
    ctx.sfx('rise', at, { gain: 0.3 });
    return b;
  };
  mkBar(860, 4, C.coral, 'BEFORE', cue('b6:four') - 0.15, cue('b6:people') - 0.1);
  mkBar(1200, 83, C.sun, 'AFTER', cue('b6:eighty-three') - 0.15, cue('b6:After') - 0.1);
  const afterL = label(bars, 'after a look or two\nat the original', { x: 1580, y: 470, size: 48, color: C.paper, cls: 't-body', width: 420 });
  fx.in(tl, afterL, cue('b6:look') - 0.15);
  fx.out(tl, bars, B7 - 0.3, { y: 0 }); fx.out(tl, Bp.wrap, B7 - 0.3);

  // ------------------------------------------------------------ b7: ears, a card, a song ... and the first picture
  const IY = 470, XS = [360, 760, 1160];
  const tiles = [[earIcon, 'b7:ears', 'EARS'], [cardIcon, 'b7:playing', 'CARD'], [songIcon, 'b7:song', 'SONG']].map(([mk, c, name], i) => {
    const tile = el('div', 'abs', { width: '300px', height: '300px', borderRadius: '34px', background: C.ink3, boxShadow: '0 30px 50px rgba(2,4,14,.5), inset 3px 3px 0 rgba(120,140,255,.35)' });
    world.appendChild(tile); gsap.set(tile, { x: XS[i] - 150, y: IY - 150 });
    iconSvg(tile, 150, 150, 230, mk());
    const n = label(world, name, { x: XS[i], y: IY + 210, size: 52, color: C.cyan, cls: 't-mono' });
    const at = cue(c) - 0.15;
    fx.in(tl, tile, at); fx.in(tl, n, at + 0.08); ctx.sfx('pop', at, { gain: 0.45, pitch: i * 2 });
    return [tile, n];
  });
  // the first picture, small, with a "?" above it
  const A2 = picCard(world, 1560 - 380, IY - 380);
  drawTwoTone(A2.g, 'A', { x: 0, y: 0, size: 760 });
  gsap.set(A2.wrap, { scale: 0.4 });
  const AIN = cue('b7:first') - 0.2;
  fx.in(tl, A2.wrap, AIN, { from: 0.8, y: 20 }); ctx.sfx('swish', AIN, { gain: 0.4 });
  const qA = headline(world, '*?*', { x: 1560, y: 190, size: 150, width: 200 });
  fx.in(tl, qA, cue('b7:picture') - 0.1); ctx.sfx('pop', cue('b7:picture') - 0.05, { gain: 0.4, pitch: 4 });
}
