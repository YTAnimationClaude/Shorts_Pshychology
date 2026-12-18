// Chapter 1: the hook + puzzle 1 (Jack, Anne and George).
// Frame 0 (complete, no entrance): the title headline, three dim pawns, Lobe squinting at them.
// h2 "your brain is fast", seven puzzle cards, "answer out loud". m1-m4 the puzzle (row of three pawns, arrows,
// badges, question, chips, think1). m5-m8 "try both": two rows (Anne married / not), each finds a married -> unmarried
// look (mint). m9 fast answer vs checking it.
import { C, el, svg } from '/engine/js/core.js';
import { background, place, headline, label, keyPhrase, tag, thinkRing, Lobe, fx, svgLayer, arrow, figure, stamp, card } from '/engine/js/kit.js';

const XS = [480, 960, 1440], PY = 560, PS = 200;
const NAMES = ['JACK', 'ANNE', 'GEORGE'];

// a pill badge (paper, ink Bricolage), optional ring icon
function badge(parent, text, { x, y, size = 64, ring = false, fill = C.paper, color = C.ink } = {}) {
  const icon = ring ? `<svg width="${size * 0.8}" height="${size * 0.8}" viewBox="0 0 40 40" style="margin-right:${size * 0.2}px;vertical-align:-0.08em"><circle cx="20" cy="24" r="12" fill="none" stroke="${C.sun}" stroke-width="6"/><path d="M14 6 L20 12 L26 6 Z" fill="#3DDCFF"/></svg>` : '';
  const n = el('div', 't-display', { fontSize: size + 'px', color, background: fill, borderRadius: '999px', padding: `${size * 0.2}px ${size * 0.42}px ${size * 0.12}px`, whiteSpace: 'nowrap', display: 'flex', alignItems: 'center',
    boxShadow: '0 10px 18px rgba(2,4,14,.45), inset 2px 2px 0 rgba(255,255,255,.6)' }, icon + `<span>${text}</span>`);
  parent.appendChild(n); place(n, x, y); return n;
}

// one row of the puzzle, drawn at native size (pawns y 560, size 200); a group with a transform origin at the row centre
function makeRow(parent) {
  const g = el('div', 'abs', { left: 0, top: 0, width: '1920px', height: '1080px', transformOrigin: `960px ${PY}px` });
  parent.appendChild(g);
  const s = svgLayer(g);
  const pawns = XS.map((x) => figure(g, { x, y: PY, size: PS, color: C.paper }));
  const names = NAMES.map((n, i) => label(g, n, { x: XS[i], y: PY + 165, size: 64, color: C.cyan, cls: 't-display' }));
  const hy = PY - 0.23 * PS;   // head centre
  const a1 = arrow(s, XS[0] + 52, hy, XS[1] - 52, hy, { color: C.sun, width: 10, bend: -0.16 });
  const a2 = arrow(s, XS[1] + 52, hy, XS[2] - 52, hy, { color: C.sun, width: 10, bend: -0.16 });
  return { g, s, pawns, names, a1, a2 };
}
const recolor = (tl, a, color, at) => tl.to([a.path, a.head], { attr: { stroke: color }, duration: 0.25 }, at);

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx);
  const world = ctx.layer('world', 10), lobeL = ctx.layer('lobe', 15), ui = ctx.layer('ui', 20);
  for (const l of [world, lobeL, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);

  // ================================================================ frame 0: complete, no entrance
  const lobe = Lobe(lobeL, { x: 0, y: 0, size: 260 }); gsap.set(lobe, { x: 1650, y: 760 }); lobe.idle(ctx);
  lobe.look(-0.9, -0.2); lobe.lid(0.42);
  const title = headline(world, 'Your first answer\nwill be _wrong_', { x: 900, y: 230, size: 134, width: 1500 });
  const dim = el('div', 'abs', { left: 0, top: 0, width: '1920px', height: '1080px', opacity: 0.6 }); world.appendChild(dim);
  const dimPawns = [760, 960, 1160].map((x) => figure(dim, { x, y: 640, size: 150, color: C.paper }));
  tl.to(lobe.state, { lid: 0, duration: 0.2, onUpdate: lobe.apply }, cue('h1:wrong') - 0.05);
  gsap.set(title.words[title.words.length - 1], { transformOrigin: '0% 60%' });
  tl.to(title.words[title.words.length - 1], { scale: 1.08, duration: 0.18, yoyo: true, repeat: 1, ease: 'power2.out' }, cue('h1:wrong'));
  lobe.surprise(tl, cue('h1:wrong'), 0.5);
  ctx.sfx('thud', cue('h1:wrong'), { gain: 0.5 });

  // ================================================================ h2: fast, seven puzzles, out loud
  fx.out(tl, dim, cue('h2:Because') - 0.2);
  const fast = keyPhrase(world, 'Your brain is *fast*', { x: 900, y: 620, size: 110 });
  fx.in(tl, fast, cue('h2:brain') - 0.2); fx.pulse(tl, fast.words[3], cue('h2:fast') - 0.05, { scale: 1.2 }); ctx.sfx('whoosh', cue('h2:brain') - 0.25, { gain: 0.5 });
  lobe.lookTo(tl, cue('h2:fast') - 0.2, -0.8, -0.1); lobe.blink(tl, cue('h2:Because') + 0.3);
  fx.out(tl, fast, cue('h2:Seven') - 0.25);
  fx.out(tl, title, cue('h2:Seven') - 0.2);
  const seven = headline(world, '*7* puzzles', { x: 880, y: 250, size: 150, width: 1200 });
  fx.in(tl, seven, cue('h2:Seven') - 0.1);
  const minis = Array.from({ length: 7 }, (_, i) => {
    const c = card(world, { x: 880 + (i - 3) * 175, y: 540, w: 140, h: 190, radius: 18 });
    c.append(el('div', 't-display abs', { left: 0, top: 0, width: '140px', height: '190px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '96px', color: C.ink }, String(i + 1)));
    gsap.set(c, { autoAlpha: 0 });
    tl.fromTo(c, { autoAlpha: 0, y: -180, rotation: -14 }, { autoAlpha: 1, y: 540, rotation: (i - 3) * 1.5, duration: 0.4, ease: 'back.out(1.4)', immediateRender: false }, cue('h2:Seven') + i * 0.09);
    ctx.sfx('swish', cue('h2:Seven') + i * 0.09, { gain: 0.25, pitch: i });
    return c;
  });
  lobe.lookTo(tl, cue('h2:Seven'), -0.9, -0.4);
  const loud = label(world, 'ANSWER OUT LOUD', { x: 880, y: 790, size: 64, color: C.cyan, cls: 't-display' });
  fx.in(tl, loud, cue('h2:loud') - 0.3);
  const score = label(world, '+ KEEP SCORE', { x: 880, y: 870, size: 48, color: C.paper, cls: 't-body' });
  fx.in(tl, score, cue('h2:score') - 0.2);
  const outH2 = cue('m1') - 0.3;
  fx.out(tl, seven, outH2); fx.out(tl, loud, outH2); fx.out(tl, score, outH2);
  minis.forEach((c, i) => tl.to(c, { autoAlpha: 0, y: 700, duration: 0.25, ease: 'power2.in' }, outH2 + i * 0.03));

  // ================================================================ m1-m4: the puzzle
  const t1 = tag(ui, 'Puzzle 1 / 7'); fx.fadeIn(tl, t1, cue('m1'), 0.4); fx.fadeOut(tl, t1, cue('m9') - 0.3);
  tl.to(lobe, { x: 1735, y: 330, scale: 0.62, duration: 0.6, ease: 'power3.inOut' }, cue('m1') - 0.3);
  lobe.lookTo(tl, cue('m1:Jack'), -1, 0.4);

  const row = makeRow(world);
  row.pawns.forEach((p, i) => fx.in(tl, p, cue('m1:' + ['Jack', 'Anne', 'George'][i]) - 0.15));
  row.names.forEach((n, i) => fx.in(tl, n, cue('m1:' + ['Jack', 'Anne', 'George'][i]) - 0.1));
  ['Jack', 'Anne', 'George'].forEach((w, i) => ctx.sfx('pop', cue('m1:' + w) - 0.12, { gain: 0.45, pitch: i * 2 }));
  fx.draw(tl, row.a1.path, cue('m1:looking') - 0.05, 0.45); gsap.set(row.a1.head, { opacity: 0 }); tl.to(row.a1.head, { opacity: 1, duration: 0.1 }, cue('m1:looking') + 0.35);
  fx.draw(tl, row.a2.path, cue('m1:looking#2') - 0.05, 0.45); gsap.set(row.a2.head, { opacity: 0 }); tl.to(row.a2.head, { opacity: 1, duration: 0.1 }, cue('m1:looking#2') + 0.35);

  const bJack = badge(row.g, 'MARRIED', { x: XS[0], y: 395, ring: true });
  const bGeo = badge(row.g, 'NOT MARRIED', { x: XS[2], y: 395 });
  fx.in(tl, bJack, cue('m2:married') - 0.15); fx.in(tl, bGeo, cue('m2:not') - 0.15);
  ctx.sfx('pop', cue('m2:married') - 0.1, { gain: 0.5 }); ctx.sfx('pop', cue('m2:not') - 0.1, { gain: 0.5, pitch: -2 });
  lobe.lookTo(tl, cue('m2'), -1, 0.2);
  const qmark = label(row.g, '?', { x: XS[1], y: 380, size: 150, color: C.sun, cls: 't-display' });
  fx.in(tl, qmark, cue('m3') + 0.2);

  // question card and chips
  const q = card(world, { x: 900, y: 192, w: 1360, h: 130, radius: 30 });
  q.append(el('div', 't-body abs', { left: 0, top: 0, width: '1360px', height: '130px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '52px', color: C.ink, whiteSpace: 'nowrap' },
    '<span>Is a <b style="font-weight:800">married</b> person looking at an <b style="font-weight:800">unmarried</b> person?</span>'));
  fx.in(tl, q, cue('m3') - 0.15); ctx.sfx('swish', cue('m3') - 0.15, { gain: 0.45 });
  const CH = [['YES', 400, 'Yes'], ['NO', 660, 'no'], ["CAN'T TELL", 990, "can't"]];
  const chips = CH.map(([t, x, w]) => { const c = badge(world, t, { x, y: 880, size: 60 }); fx.in(tl, c, cue('m3:' + w) - 0.12); ctx.sfx('tick', cue('m3:' + w) - 0.1, { gain: 0.5 }); return c; });

  // think1
  const th = ctx.beat('think1');
  const ring1 = thinkRing(ui, { x: 1730, y: 875, r: 54 }); gsap.set(ring1, { autoAlpha: 0 });
  const askLoud = label(ui, 'ANSWER OUT LOUD', { x: 1390, y: 875, size: 48, color: C.paper, cls: 't-body' });
  gsap.set(askLoud, { autoAlpha: 0 });
  tl.to([ring1, askLoud], { autoAlpha: 1, duration: 0.2 }, th.s - 0.1); ring1.run(tl, th.s, th.e - th.s);
  tl.to([ring1, askLoud], { autoAlpha: 0, duration: 0.2 }, th.e + 0.02);
  lobe.lookTo(tl, th.s, -1, 0.3); lobe.squint(tl, th.s + 0.3, 4.6, 0.4); lobe.blink(tl, th.s + 2.6);

  // m4: most people say can't tell
  const most = label(world, 'MOST PEOPLE', { x: 990, y: 800, size: 48, color: C.coral, cls: 't-display' });
  tl.to(chips[2], { backgroundColor: C.coral, color: C.paper, duration: 0.2 }, cue('m4:say') - 0.05);
  fx.pulse(tl, chips[2], cue('m4:say') - 0.05);
  fx.in(tl, most, cue('m4:Most') - 0.1); ctx.sfx('pop', cue('m4:say'), { gain: 0.5 });
  fx.pulse(tl, qmark, cue('m4:Anne') - 0.05, { scale: 1.25, dur: 0.4 });
  lobe.lookTo(tl, cue('m4'), -1, 0.9); lobe.lookTo(tl, cue('m4:Anne'), -1, 0.1);

  // ================================================================ m5-m8: try both
  const outM5 = cue('m5') - 0.1;
  fx.out(tl, q, outM5); fx.out(tl, most, outM5); chips.forEach((c, i) => fx.out(tl, c, outM5 + i * 0.04));
  // the row moves up and shrinks; a copy appears below it
  const rowB = makeRow(world);
  const bJackB = badge(rowB.g, 'MARRIED', { x: XS[0], y: 395, ring: true });
  const bGeoB = badge(rowB.g, 'NOT MARRIED', { x: XS[2], y: 395 });
  gsap.set(rowB.g, { autoAlpha: 0, scale: 0.75, y: -260 });
  const split = cue('m5:either') - 0.35;
  tl.to(row.g, { scale: 0.75, y: -260, duration: 0.6, ease: 'power3.inOut' }, split);
  tl.set(rowB.g, { autoAlpha: 1 }, split + 0.6);
  tl.to(rowB.g, { y: 100, duration: 0.6, ease: 'power3.inOut' }, split + 0.6);
  ctx.sfx('whoosh', split + 0.6, { gain: 0.45 });
  tl.to(lobe, { x: 1755, y: 515, scale: 0.52, duration: 0.6, ease: 'power3.inOut' }, split);
  // Anne's two possibilities
  fx.out(tl, qmark, cue('m5:married') - 0.3);
  const aTop = badge(row.g, 'MARRIED', { x: XS[1], y: 395, ring: true });
  const aBot = badge(rowB.g, 'NOT MARRIED', { x: XS[1], y: 395 });
  fx.in(tl, aTop, cue('m5:married') - 0.12); fx.in(tl, aBot, cue("m5:isn't") - 0.12);
  ctx.sfx('pop', cue('m5:married') - 0.1, { gain: 0.5 }); ctx.sfx('pop', cue("m5:isn't") - 0.1, { gain: 0.5, pitch: -2 });
  lobe.lookTo(tl, cue('m5:married'), -1, -0.6); lobe.lookTo(tl, cue("m5:isn't"), -1, 0.6);
  const both = keyPhrase(world, 'Try *both*', { x: 900, y: 880, size: 84 });
  fx.in(tl, both, cue('m5:both') - 0.25); fx.out(tl, both, cue('m6') - 0.2);

  // m6: top row, Anne (married) -> George (not): YES
  tl.to([row.pawns[1], row.pawns[2]], { scale: 1.08, duration: 0.25, yoyo: true, repeat: 1 }, cue('m6:looking') - 0.1);
  recolor(tl, row.a2, C.mint, cue('m6:looking') - 0.05);
  tl.to(row.a1.path, { opacity: 0.3, duration: 0.25 }, cue('m6:looking') - 0.05); tl.to(row.a1.head, { opacity: 0.3, duration: 0.25 }, cue('m6:looking') - 0.05);
  const yesTop = label(world, 'YES', { x: 1565, y: 290, size: 96, color: C.mint, cls: 't-display' });
  fx.in(tl, yesTop, cue('m6:Yes') - 0.12); ctx.sfx('ding', cue('m6:Yes') - 0.05, { gain: 0.5 });
  lobe.lookTo(tl, cue('m6'), -0.6, -0.8);

  // m7: bottom row, Jack (married) -> Anne (not): YES
  recolor(tl, rowB.a1, C.mint, cue('m7:looking') - 0.05);
  tl.to(rowB.a2.path, { opacity: 0.3, duration: 0.25 }, cue('m7:looking') - 0.05); tl.to(rowB.a2.head, { opacity: 0.3, duration: 0.25 }, cue('m7:looking') - 0.05);
  tl.to([rowB.pawns[0], rowB.pawns[1]], { scale: 1.08, duration: 0.25, yoyo: true, repeat: 1 }, cue('m7:looking') - 0.1);
  const yesBot = label(world, 'YES', { x: 1565, y: 650, size: 96, color: C.mint, cls: 't-display' });
  fx.in(tl, yesBot, cue('m7:Yes') - 0.12); ctx.sfx('ding', cue('m7:Yes') - 0.05, { gain: 0.5, pitch: 2 });
  lobe.lookTo(tl, cue('m7'), -0.6, 0.8);

  // m8: yes either way, the brain stopped, try the two possibilities
  const yesStamp = stamp(world, 'Yes, either way', { x: 900, y: 878, size: 76, color: C.mint, rotate: -4 });
  tl.to([row.g, rowB.g], { opacity: 0.55, duration: 0.25 }, cue('m8:yes') - 0.2);
  fx.stamp(tl, yesStamp, cue('m8:yes') - 0.05); ctx.sfx('thud', cue('m8:yes') + 0.12, { gain: 0.55 });
  lobe.surprise(tl, cue('m8:yes'), 0.6);
  fx.out(tl, yesStamp, cue('m8:spotted') - 0.3);
  tl.to([row.g, rowB.g], { opacity: 1, duration: 0.3 }, cue('m8:spotted') - 0.3);
  const stop = label(world, 'MISSING FACT? STOP.', { x: 900, y: 880, size: 64, color: C.coral, cls: 't-display' });
  fx.in(tl, stop, cue('m8:missing') - 0.15); fx.out(tl, stop, cue('m8:never') - 0.25);
  lobe.squint(tl, cue('m8:stopped'), 0.6, 0.5);
  const both2 = keyPhrase(world, 'Try *both*', { x: 900, y: 880, size: 84 });
  fx.in(tl, both2, cue('m8:never') - 0.1);
  fx.pulse(tl, aTop, cue('m8:two') - 0.05, { scale: 1.15, dur: 0.4 }); fx.pulse(tl, aBot, cue('m8:two') + 0.1, { scale: 1.15, dur: 0.4 });
  fx.pulse(tl, aTop, cue('m8:one') - 0.05, { scale: 1.15, dur: 0.4 }); fx.pulse(tl, aBot, cue('m8:time') - 0.05, { scale: 1.15, dur: 0.4 });
  lobe.lookTo(tl, cue('m8:one'), -0.9, -0.6, 0.2); lobe.lookTo(tl, cue('m8:time'), -0.9, 0.6, 0.2);

  // ================================================================ m9: fast answer vs checking it
  const outM9 = cue('m9') - 0.35;
  for (const n of [row.g, rowB.g, yesTop, yesBot, both2]) fx.out(tl, n, outM9);
  tl.to(lobe, { x: 420, y: 560, scale: 1.15, duration: 0.7, ease: 'power3.inOut' }, outM9 + 0.1);
  lobe.lookTo(tl, cue('m9'), 0.9, 0);
  const trap = label(world, 'THE TRAP IN EVERY PUZZLE', { x: 1180, y: 200, size: 56, color: C.cyan, cls: 't-display' });
  fx.in(tl, trap, cue('m9:trap') - 0.15);
  const fastC = card(world, { x: 950, y: 560, w: 440, h: 300, fill: C.sun, radius: 34 });
  fastC.append(el('div', 't-display abs', { left: 0, top: 0, width: '440px', height: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', fontSize: '84px', color: C.ink }, 'FAST<br>ANSWER'));
  fx.in(tl, fastC, cue('m9:shows') - 0.15, { from: 0.4, y: 60 }); ctx.sfx('pop', cue('m9:shows') - 0.1, { gain: 0.6 });
  lobe.lookTo(tl, cue('m9:shows'), 0.8, 0);
  const chkC = card(world, { x: 1460, y: 560, w: 440, h: 300, radius: 34 });
  chkC.append(el('div', 'abs', { left: 0, top: '28px', width: '440px', textAlign: 'center' },
    `<svg width="96" height="84" viewBox="0 0 48 42"><circle cx="24" cy="7" r="5" fill="none" stroke="${C.ink}" stroke-width="4"/><path d="M9 14 H39 L46 40 H2 Z" fill="${C.ink}"/><text x="24" y="34" text-anchor="middle" font-size="12" font-family="Bricolage" font-weight="800" fill="${C.paper}">KG</text></svg>`),
    el('div', 't-display abs', { left: 0, top: '130px', width: '440px', textAlign: 'center', fontSize: '84px', color: C.ink }, 'CHECK IT'));
  fx.in(tl, chkC, cue('m9:effort') - 0.3); ctx.sfx('thud', cue('m9:effort') - 0.1, { gain: 0.4 });
  lobe.lookTo(tl, cue('m9:Checking'), 1, 0.1); lobe.squint(tl, cue('m9:effort'), 0.5, 0.35);
  // "we don't check": the check card dims and is crossed out
  const xs = svgLayer(world);
  const x1 = svg('line', { x1: 1270, y1: 430, x2: 1650, y2: 690, stroke: C.coral, 'stroke-width': 16, 'stroke-linecap': 'round' });
  const x2 = svg('line', { x1: 1650, y1: 430, x2: 1270, y2: 690, stroke: C.coral, 'stroke-width': 16, 'stroke-linecap': 'round' });
  xs.append(x1, x2);
  const dc = cue("m9:don't") - 0.05;
  tl.to(chkC, { opacity: 0.45, duration: 0.3 }, dc);
  fx.draw(tl, x1, dc + 0.1, 0.25); fx.draw(tl, x2, dc + 0.3, 0.25); ctx.sfx('swish', dc + 0.1, { gain: 0.4 });
  lobe.lookTo(tl, dc, 0.3, 0.2); lobe.blink(tl, dc + 0.9);
}
