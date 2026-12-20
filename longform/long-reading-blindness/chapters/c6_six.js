// Chapter 6 (Test 6 / 6): the open loop pays off. s1 back to the background test (Lobe, "6", "?", empty counter);
// s2 the six mistakes replayed in narration order (E1, E2, E3, E4, E6 missing word, E5), each doubled pair turning
// coral, a counter filling; s3 the summary and the four habits; s4 not a flaw (crawl vs bets, checks with one miss);
// s5 the frame-0 echo: still panel, "CAN YOU READ THIS?" and the three signs, held to the end.
import { C, el, svg } from '/engine/js/core.js';
import { background, label, keyPhrase, tag, headline, Lobe, fx, svgLayer, bigNumber } from '/engine/js/kit.js';
import { stillPanel, signs, HEAD0, errHead, chip, box } from './lib/parts.js';

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx, { fixed: 0 });
  const world = ctx.layer('world', 10), lobeL = ctx.layer('lobe', 15), calm = ctx.layer('calm', 25), stim = ctx.layer('stim', 30), ui = ctx.layer('ui', 40);
  for (const l of [world, lobeL, calm, stim, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);

  const tg = tag(ui, 'Test 6 / 6'); fx.fadeIn(tl, tg, 0.2, 0.3); fx.fadeOut(tl, tg, cue('s3') - 0.4);

  // ------------------------------------------------------------ s1: back to the background test
  const lobe = Lobe(lobeL, { x: 1560, y: 600, size: 300 }); lobe.idle(ctx); lobe.look(-0.7, 0);
  fx.in(tl, lobe, 0.3, { dur: 0.45 });
  const kBg = keyPhrase(world, 'The *background* test', { x: 760, y: 300, size: 110 });
  fx.in(tl, kBg, cue('s1:back') - 0.15); fx.out(tl, kBg, cue('s1:signs') - 0.35);
  // the three signs, small, as a reminder of where the test began
  const mini = el('div', 'layer'); world.appendChild(mini);
  signs(mini, { y: 560, scale: 0.55 }).forEach((s, i) => { gsap.set(s, { x: 560 + i * 330 }); });
  gsap.set(mini, { autoAlpha: 0 });
  tl.to(mini, { autoAlpha: 1, duration: 0.3 }, cue('s1:after') - 0.2); fx.out(tl, mini, cue('s1:words') - 0.25);
  const six = bigNumber(world, { x: 760, y: 400, size: 300, from: 6, to: 6 }); fx.in(tl, six, cue('s1:six') - 0.15);
  const lMis = label(world, 'MISTAKES', { x: 760, y: 590, size: 72, color: C.paper, cls: 't-display' }); fx.in(tl, lMis, cue('s1:mistakes') - 0.1);
  const q = label(world, '?', { x: 1010, y: 330, size: 200, color: C.coral, cls: 't-display' }); fx.in(tl, q, cue('s1:how') - 0.1);
  lobe.lookTo(tl, cue('s1:how'), -1, -0.2); lobe.blink(tl, cue('s1:find') + 0.3); lobe.squint(tl, cue('s1:find') + 0.8, 0.5, 0.3);
  ctx.sfx('rise', cue('s1:find') + 0.1, { gain: 0.3 });
  const S2 = cue('s2') - 0.4;
  [six, lMis, q].forEach((n) => fx.out(tl, n, S2));
  fx.out(tl, lobe, S2);

  // the counter: six empty rings that fill as each mistake is named
  const RX = (i) => 660 + i * 120, RY = 860;
  const rings = svgLayer(world);
  for (let i = 0; i < 6; i++) rings.appendChild(svg('circle', { cx: RX(i), cy: RY, r: 46, fill: 'none', stroke: 'rgba(244,241,234,.45)', 'stroke-width': 5, 'stroke-dasharray': '10 8' }));
  gsap.set(rings, { autoAlpha: 0 }); tl.to(rings, { autoAlpha: 1, duration: 0.3 }, cue('s1:how') - 0.1);
  const badges = [0, 1, 2, 3, 4, 5].map((i) => chip(world, String(i + 1), { x: RX(i), y: RY, w: 96, h: 96, size: 60, color: C.ink, fill: C.sun }));

  // ------------------------------------------------------------ s2: the six, in the order they were named
  const R = el('div', 'layer'); stim.appendChild(R);
  const items = [
    { key: 'E1', y: 430, in: 's2:one', hit: 's2:the#2', out: 's2:two' },
    { key: 'E2', y: 440, in: 's2:two', hit: 's2:it#2', out: 's2:three' },
    { key: 'E3', y: 440, in: 's2:three', hit: 's2:in#2', out: 's2:four' },
    { key: 'E4', y: 440, in: 's2:four', hit: 's2:a#2', out: 's2:five' },
    { key: 'E6', y: 380, in: 's2:five', hit: null, out: 's2:and' },
    { key: 'E5', y: 440, in: 's2:and', hit: 's2:of#2', out: 's3' },
  ];
  items.forEach((it, i) => {
    const h = errHead(R, it.key, { y: it.y });
    const tin = cue(it.in) - 0.15, tout = cue(it.out) - 0.3;
    fx.in(tl, h, tin, { dur: 0.3 }); fx.out(tl, h, tout);
    fx.in(tl, badges[i], cue(it.in) - 0.05, { dur: 0.3 });
    ctx.sfx('pop', cue(it.in) - 0.05, { gain: 0.35, pitch: i });
    if (it.hit) {
      const pair = h.spec.dup.map((k) => h.words[k]);
      tl.to(pair, { color: C.coral, duration: 0.2, ease: 'none' }, cue(it.hit) - 0.2);
      tl.to(pair, { scale: 1.15, duration: 0.16, yoyo: true, repeat: 1, ease: 'power2.out' }, cue(it.hit) - 0.2);
    }
    if (it.key === 'E6') {
      const lMiss = label(R, 'A MISSING WORD', { x: 960, y: 520, size: 64, color: C.coral, cls: 't-display' });
      fx.in(tl, lMiss, cue('s2:missing') - 0.1); fx.out(tl, lMiss, cue('s2:there') - 0.3);
      const fix = headline(R, 'Your eyes jump across *the* page', { x: 960, y: 560, size: 84, width: 1750 });
      fx.in(tl, fix, cue('s2:there') - 0.1); fx.out(tl, fix, tout);
      ctx.sfx('ding', cue('s2:the#3') - 0.05, { gain: 0.35 });
    }
  });

  // ------------------------------------------------------------ s3: the summary and the four habits
  const S3 = cue('s3') - 0.1;
  const sum = [['THE THE', 0], ['IT IT', 1], ['IN IN', 2], ['A A', 3], ['ACROSS _ PAGE', 4], ['OF OF', 5]];
  const sumN = sum.map(([t], i) => {
    const c = chip(world, t, { x: 420 + (i % 3) * 540, y: 340 + Math.floor(i / 3) * 170, w: 480, h: 120, size: 64, color: C.coral });
    fx.in(tl, c, S3 + i * 0.08, { dur: 0.3 }); return c;
  });
  tl.to(badges, { y: '-=10', duration: 0.2, yoyo: true, repeat: 1, stagger: 0.05 }, cue('s3:all') - 0.1);
  const kPr = keyPhrase(world, 'Like a *proofreader*', { x: 960, y: 640, size: 100 });
  fx.in(tl, kPr, cue('s3:like') - 0.15); fx.out(tl, kPr, cue('s3:fewer') - 0.3);
  const S3b = cue('s3:your') - 0.35;
  [...sumN, rings, ...badges].forEach((n) => fx.out(tl, n, S3b));
  const lobe2 = Lobe(lobeL, { x: 960, y: 560, size: 300 }); lobe2.idle(ctx); lobe2.look(0, 0);
  fx.in(tl, lobe2, cue('s3:your') - 0.1, { dur: 0.45 });
  const kVid = keyPhrase(world, 'What this video is *about*', { x: 960, y: 230, size: 96 });
  fx.in(tl, kVid, cue('s3:what') - 0.15); fx.out(tl, kVid, cue('s3:it') - 0.3);
  tl.to(lobe2, { x: 1560, duration: 0.5, ease: 'power3.inOut' }, cue('s3:it') - 0.3);
  lobe2.lookTo(tl, cue('s3:it') - 0.1, -0.8, 0);
  const habits = [['READ AHEAD', 's3:read#2', C.cyan], ['SKIPPED', 's3:skipped', C.cyan], ['FILLED GAPS', 's3:filled', C.cyan], ['GOOD ENOUGH', 's3:good', C.sun]];
  const hN = habits.map(([t, at, col], i) => {
    const c = chip(world, t, { x: 700, y: 260 + i * 150, w: 640, h: 120, size: 68, color: col });
    fx.in(tl, c, cue(at) - 0.15, { dur: 0.3 }); ctx.sfx('tick', cue(at) - 0.15, { gain: 0.35, pitch: i }); return c;
  });
  const S3c = cue('s3:not') - 0.3;
  hN.forEach((n) => fx.out(tl, n, S3c));
  const kScr = keyPhrase(world, 'Not the one on the *screen*', { x: 760, y: 520, size: 100 });
  fx.in(tl, kScr, cue('s3:not') - 0.05); fx.out(tl, kScr, cue('s4') - 0.35);
  lobe2.blink(tl, cue('s3:screen'));

  // ------------------------------------------------------------ s4: not a flaw
  const kFl = keyPhrase(world, 'Not a _flaw_', { x: 760, y: 200, size: 110 });
  fx.in(tl, kFl, cue('s4') - 0.05); fx.out(tl, kFl, cue('s4:almost') - 0.3);
  // two bars: every letter (crawls) vs your brain (bets)
  const BX = 300, BW = 900;
  const bar = (y, col, lab) => {
    const wrap = el('div', 'layer'); world.appendChild(wrap);
    const track = box(wrap, BX + BW / 2, y, BW, 50); Object.assign(track.style, { background: 'rgba(244,241,234,.12)', borderRadius: '25px' });
    const fill = box(wrap, BX + BW / 2, y, BW, 50); Object.assign(fill.style, { background: col, borderRadius: '25px', transformOrigin: '0% 50%' });
    gsap.set(fill, { scaleX: 0.02 });
    const l = label(wrap, lab, { x: BX, y: y - 70, size: 52, color: col, cls: 't-display', align: 'left' }); gsap.set(l, { xPercent: 0 });
    gsap.set(wrap, { autoAlpha: 0 }); return { wrap, fill };
  };
  const b1 = bar(430, '#8A90A8', 'EVERY LETTER'), b2 = bar(640, C.sun, 'YOUR BRAIN');
  tl.to(b1.wrap, { autoAlpha: 1, duration: 0.3 }, cue('s4:checked') - 0.2);
  tl.to(b1.fill, { scaleX: 0.16, duration: cue('s4:yours') - cue('s4:checked'), ease: 'none' }, cue('s4:checked'));
  const lCr = label(world, 'CRAWL', { x: 560, y: 500, size: 56, color: C.coral, cls: 't-display' }); fx.in(tl, lCr, cue('s4:crawl') - 0.1);
  tl.to(b2.wrap, { autoAlpha: 1, duration: 0.3 }, cue('s4:yours') - 0.2);
  tl.to(b2.fill, { scaleX: 1, duration: 0.9, ease: 'power3.out' }, cue('s4:bets') - 0.1);
  ctx.sfx('swish', cue('s4:bets') - 0.1, { gain: 0.35 });
  const S4b = cue('s4:and') - 0.3;
  [b1.wrap, b2.wrap, lCr].forEach((n) => fx.out(tl, n, S4b));
  // checks: twelve right, then one wrong on "Almost"
  const ck = svgLayer(world); gsap.set(ck, { autoAlpha: 0 });
  const marks = [];
  for (let i = 0; i < 12; i++) {
    const x = 240 + (i % 6) * 190, y = 430 + Math.floor(i / 6) * 190;
    const last = i === 11;
    const p = svg('path', { d: last ? `M${x - 34} ${y - 34} L${x + 34} ${y + 34} M${x + 34} ${y - 34} L${x - 34} ${y + 34}` : `M${x - 40} ${y} L${x - 10} ${y + 32} L${x + 42} ${y - 36}`, stroke: last ? C.coral : C.cyan, 'stroke-width': 16, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', fill: 'none' });
    ck.appendChild(p); marks.push(p);
  }
  tl.to(ck, { autoAlpha: 1, duration: 0.2 }, cue('s4:and') - 0.1);
  gsap.set(marks, { opacity: 0 });
  tl.to(marks.slice(0, 11), { opacity: 1, duration: 0.12, stagger: 0.12 }, cue('s4:and'));
  tl.to(marks[11], { opacity: 1, duration: 0.15 }, cue('s4:almost#2') - 0.1);
  ctx.sfx('thud', cue('s4:almost#2') - 0.1, { gain: 0.4 });
  const lAl = label(world, 'ALMOST', { x: 1290, y: 760, size: 64, color: C.coral, cls: 't-display' }); fx.in(tl, lAl, cue('s4:almost#2') - 0.05);
  lobe2.lookTo(tl, cue('s4:and'), -1, 0.2); lobe2.surprise(tl, cue('s4:almost#2'), 0.4);
  const S5 = cue('s5') - 0.5;
  [ck, lAl, lobe2].forEach((n) => fx.out(tl, n, S5));

  // ------------------------------------------------------------ s5: the frame-0 echo, held to the end
  const panel = stillPanel(calm);
  const E = el('div', 'layer'); stim.appendChild(E); gsap.set(E, { autoAlpha: 0 });
  headline(E, HEAD0.text, { x: HEAD0.x, y: HEAD0.y, size: HEAD0.size, width: HEAD0.width });
  signs(E);
  tl.to([panel, E], { autoAlpha: 1, duration: 0.35, ease: 'none' }, S5 + 0.1);
  ctx.sfx('whoosh', S5, { gain: 0.3 });
}
