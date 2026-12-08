// Chapter 1: the word list (DRM). Hook, 15 words, three questions, the reveal, the promise.
// This chapter is the style reference for the others: read it before writing a chapter.
import { W, H, C, SAFE, el, svg } from '/engine/js/core.js';
import { background, place, headline, label, keyPhrase, tag, card, thinkRing, Lobe, fx, svgLayer, chapterFade, stamp, camera } from '/engine/js/kit.js';

const WORDS = ['Bed', 'Rest', 'Awake', 'Tired', 'Dream', 'Wake', 'Snooze', 'Blanket', 'Doze', 'Slumber', 'Snore', 'Nap', 'Peace', 'Yawn', 'Drowsy'];

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx);
  const world = ctx.layer('world', 10), ui = ctx.layer('ui', 20);
  const cam = camera(world);
  tl.to(world, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3); tl.to(ui, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);

  // ------------------------------------------------------------ hook
  const lobe = Lobe(world, { x: 1500, y: 600, size: 400 }); lobe.idle(ctx); lobe.look(-0.5, -0.1);
  const h1 = headline(world, "You'll remember\nsomething that\n*never* *happened*", { x: 700, y: 520, size: 150, width: 1100, align: 'left' });
  fx.words(tl, h1, cue('hook1:remember') - 0.25, { stagger: 0.16 });
  lobe.blink(tl, 0.9); lobe.surprise(tl, cue('hook1:never'), 0.9);
  fx.out(tl, h1, cue('hook2') - 0.1);
  const h2 = headline(world, 'It starts\n*right* *now*', { x: 700, y: 520, size: 190, width: 1100, align: 'left' });
  fx.words(tl, h2, cue('hook2:starts') - 0.2, { stagger: 0.1 }); fx.out(tl, h2, cue('hook3') - 0.12);
  ctx.sfx('whoosh', cue('hook2') - 0.15, { gain: 0.6 }); ctx.sfx('pop', cue('hook2:right'), { pitch: 4 });

  const t1 = tag(ui, 'Experiment 1 / 5'); fx.fadeIn(tl, t1, cue('hook3'), 0.4); fx.fadeOut(tl, t1, cue('p1') - 0.3);
  const n15 = headline(world, '*15* words', { x: 700, y: 430, size: 230, width: 1100, align: 'left' });
  fx.in(tl, n15, cue('hook3:fifteen') - 0.15); ctx.sfx('pop', cue('hook3:fifteen') - 0.1);
  const rule = keyPhrase(world, "Don't write. Just *listen.*", { x: 700, y: 660, size: 96 }); gsap.set(rule, { xPercent: 0, x: 150 });
  fx.in(tl, rule, cue('hook3:Don\'t') - 0.1);
  lobe.lookTo(tl, cue('hook3:listen'), 0, 0, 0.3);
  fx.out(tl, n15, cue('w1') - 0.95); fx.out(tl, rule, cue('w1') - 0.9);

  // ------------------------------------------------------------ the list: HEARD, not shown
  // Reading the words lowers the effect (research/06: .45 read vs .82 heard), so the words are never on screen
  // here: Lobe closes its eyes centre stage, a sound ring leaves it on every word, 15 pips fill underneath.
  tl.to(lobe, { x: 960, y: 470, scale: 0.9, duration: 0.7, ease: 'power3.inOut' }, cue('w1') - 0.75);
  tl.to(lobe.state, { lid: 0.82, dx: 0, dy: 0, duration: 0.3, onUpdate: lobe.apply }, cue('w1') - 0.3);
  const pips = svgLayer(world); const pipEls = [];
  world.insertBefore(pips, lobe);
  WORDS.forEach((w, i) => {
    const p = svg('circle', { cx: 960 - 7 * 56 + i * 56, cy: 860, r: 13, fill: 'rgba(244,241,234,.16)' }); pips.appendChild(p); pipEls.push(p);
    const a = cue(`w${i + 1}`);
    for (let k = 0; k < 2; k++) {
      const r = svg('circle', { cx: 960, cy: 470, r: 150, fill: 'none', stroke: C.sun, 'stroke-width': 8, opacity: 0 }); pips.appendChild(r);
      tl.fromTo(r, { attr: { r: 170 }, opacity: 0.8 - k * 0.3 }, { attr: { r: 420 + k * 60 }, opacity: 0, duration: 1.0, ease: 'power2.out', immediateRender: false }, a + k * 0.14);
    }
    tl.to(p, { attr: { fill: C.sun, r: 16 }, duration: 0.2 }, a);
    tl.to(lobe, { scale: 0.94, duration: 0.12, ease: 'power2.out', yoyo: true, repeat: 1 }, a);
  });
  const listen = keyPhrase(world, 'Just *listen*', { x: 960, y: 960, size: 64 }); fx.in(tl, listen, cue('w1') - 0.4); fx.out(tl, listen, cue('q0') - 0.3);
  gsap.set(pips, { autoAlpha: 0 }); tl.to(pips, { autoAlpha: 1, duration: 0.3 }, cue('w1') - 0.4); tl.to(pips, { autoAlpha: 0, duration: 0.3 }, cue('q0') - 0.2);

  // ------------------------------------------------------------ three questions
  tl.to(lobe.state, { lid: 0, duration: 0.2, onUpdate: lobe.apply }, cue('q0') - 0.1);
  tl.to(lobe, { x: 1560, y: 640, scale: 0.8, duration: 0.6, ease: 'power3.inOut' }, cue('q0') - 0.2);
  const q0 = headline(world, '*3* quick questions', { x: 800, y: 430, size: 150, width: 1200 });
  const q0b = keyPhrase(world, 'Answer *out* *loud*', { x: 800, y: 620, size: 92 });
  fx.in(tl, q0, cue('q0:Three') - 0.15); fx.in(tl, q0b, cue('q0:Answer') - 0.1);
  fx.out(tl, q0, cue('q1') - 0.3); fx.out(tl, q0b, cue('q1') - 0.26);

  const ask = (id, word, ansId, ansText, ansColor, think) => {
    const qEnd = ctx.beat(id).e;
    const c = card(world, { x: 800, y: 500, w: 1000, h: 440, fill: C.ink3, rim: 'rgba(120,140,255,.35)' });
    const k = el('div', 't-mono', { position: 'absolute', left: '56px', top: '44px', fontSize: '34px', letterSpacing: '.18em', color: C.cyan }, 'WAS THIS WORD ON THE LIST?');
    const wd = el('div', 't-display', { position: 'absolute', left: 0, top: '130px', width: '1000px', textAlign: 'center', fontSize: '210px', color: C.paper }, word + '<span style="color:' + C.sun + '">?</span>');
    c.append(k, wd);
    fx.in(tl, c, cue(id) - 0.15); ctx.sfx('swish', cue(id) - 0.15, { gain: 0.5 });
    const ring = thinkRing(world, { x: 800, y: 830, r: 40, width: 10 }); gsap.set(ring, { autoAlpha: 0 });
    tl.to(ring, { autoAlpha: 1, duration: 0.15 }, qEnd + 0.05); ring.run(tl, qEnd + 0.1, think); tl.to(ring, { autoAlpha: 0, duration: 0.15 }, qEnd + 0.1 + think);
    lobe.lookTo(tl, cue(id), -0.9, 0.1);
    return { c, wd, qEnd, think };
  };
  const mark = (q, at, text, color, outAt) => {
    const s = stamp(world, text, { x: 1130, y: 640, size: 120, color, rotate: -8 }); fx.stamp(tl, s, at); ctx.sfx('thud', at + 0.16, { gain: 0.55 });
    fx.out(tl, s, outAt); fx.out(tl, q.c, outAt);
  };
  const qa = ask('q1', 'Blanket', 'a1', 'YES', C.mint, 1.2); mark(qa, cue('a1:Yes') - 0.05, 'Yes', C.mint, cue('q2') - 0.3);
  const qb = ask('q2', 'Table', 'a2', 'NO', C.coral, 1.1); mark(qb, cue('a2:Nope') - 0.05, 'No', C.cyan, cue('q3') - 0.3);
  const qc = ask('q3', 'Sleep', null, '', C.sun, 1.9);
  lobe.squint(tl, qc.qEnd + 0.2, 1.4, 0.35);
  ctx.sfx('rise', cue('r3') - 3.1, { gain: 0.35 });

  // ------------------------------------------------------------ the reveal
  const most = keyPhrase(world, '*Most* people say yes', { x: 800, y: 850, size: 84 }); fx.in(tl, most, cue('r1:most') - 0.1); fx.out(tl, most, cue('r3') - 0.25);
  lobe.lookTo(tl, cue('r1'), -0.2, 0);
  tl.to(qc.wd, { color: C.coral, duration: 0.2 }, cue('r3:never'));
  const never = stamp(world, 'Never said', { x: 1100, y: 660, size: 110, color: C.coral, rotate: -8 }); fx.stamp(tl, never, cue('r3:never') + 0.05);
  ctx.sfx('thud', cue('r3:never') + 0.2); lobe.surprise(tl, cue('r3:never') + 0.1, 1.2);
  fx.out(tl, never, cue('r4') - 0.25); fx.out(tl, qc.c, cue('r4') - 0.3);
  tl.to(lobe, { x: 1690, y: 600, scale: 0.6, duration: 0.6, ease: 'power3.inOut' }, cue('r4') - 0.3);
  lobe.lookTo(tl, cue('r4'), -0.9, 0);

  // the list again: 5 x 3 grid, "sleep" is the hole in the middle that every word points at
  const grid = el('div', 'layer'); world.appendChild(grid);
  const lines = svgLayer(grid);
  const GX = (c) => 300 + c * 280, GY = (r) => 200 + r * 140; const cells = {};
  WORDS.forEach((w, i) => {
    const col = i % 5, row = Math.floor(i / 5); const yy = row === 2 ? 850 : GY(row);
    const n = label(grid, w, { x: GX(col), y: yy, size: 64, cls: 't-display' }); cells[w] = { n, x: GX(col), y: yy };
    fx.in(tl, n, cue('r4') - 0.1 + i * 0.035, { dur: 0.3 });
    const ln = svg('line', { x1: GX(col), y1: yy + (yy < 600 ? 44 : -44), x2: 860 + (col - 2) * 30, y2: yy < 600 ? 536 : 660, stroke: C.sun, 'stroke-width': 4, 'stroke-linecap': 'round', opacity: 0.0 }); lines.appendChild(ln); cells[w].ln = ln;
  });
  const hole = el('div', 't-display', { fontSize: '120px', color: C.coral, padding: '6px 54px 0', border: `7px dashed ${C.coral}`, borderRadius: '30px', whiteSpace: 'nowrap' }, 'Sleep');
  grid.appendChild(hole); place(hole, 860, 598);
  for (const w of ['Bed', 'Rest', 'Dream', 'Snooze']) {
    const at = cue('r4:' + w); tl.to(cells[w].n, { color: C.sun, scale: 1.18, duration: 0.2 }, at - 0.05); tl.to(cells[w].ln, { opacity: 0.9, duration: 0.25 }, at); ctx.sfx('pop', at - 0.03, { pitch: 2, gain: 0.6 });
  }
  fx.in(tl, hole, cue('r4:points') - 0.1);
  WORDS.forEach((w) => tl.to(cells[w].ln, { opacity: 0.55, duration: 0.3 }, cue('r4:points')));
  const holeText = { o: 1 };
  tl.to(hole, { color: 'rgba(255,90,78,0)', duration: 0.5 }, cue("r4:isn't") - 0.1); ctx.sfx('drop', cue("r4:isn't"));
  const from = keyPhrase(world, 'It came from *you*', { x: 860, y: 990, size: 84 }); fx.in(tl, from, cue('r5:came') - 0.15); lobe.lookTo(tl, cue('r5:you'), 0, 0);
  fx.out(tl, grid, cue('p1') - 0.35, { y: 0 }); fx.out(tl, from, cue('p1') - 0.3);

  // ------------------------------------------------------------ the promise: five experiments, one already running
  tl.to(lobe, { x: 960, y: 250, scale: 0.6, duration: 0.7, ease: 'power3.inOut' }, cue('p1') - 0.3);
  const tiles = ['Words', 'A scene', 'A penny', '?', '?'].map((name, i) => {
    const x = 960 + (i - 2) * 340;
    const c = card(world, { x, y: 610, w: 300, h: 290, fill: C.ink3, rim: 'rgba(120,140,255,.35)', radius: 30 });
    c.append(el('div', 't-mono', { position: 'absolute', left: '26px', top: '22px', fontSize: '30px', color: C.cyan, letterSpacing: '.1em' }, String(i + 1)),
      el('div', 't-display', { position: 'absolute', left: 0, top: '112px', width: '300px', textAlign: 'center', fontSize: name === '?' ? '130px' : '66px', lineHeight: name === '?' ? '0.8' : '1', color: name === '?' ? C.mute : C.paper }, name));
    return c;
  });
  fx.in(tl, tiles[0], cue('p1:minute') - 0.3);
  const done = stamp(world, 'Done', { x: 960 - 680, y: 700, size: 60, color: C.mint, rotate: -10 }); fx.stamp(tl, done, cue('p1:minute') + 0.1);
  const small = keyPhrase(world, 'The *smallest* trick', { x: 960, y: 880, size: 84 }); fx.in(tl, small, cue('p1:smallest') - 0.1); fx.out(tl, small, cue('p2') - 0.2);
  tiles.slice(1).forEach((c, i) => { fx.in(tl, c, cue('p2:four') - 0.25 + i * 0.12); ctx.sfx('pop', cue('p2:four') - 0.2 + i * 0.12, { pitch: i * 2, gain: 0.5 }); });
  tl.to(tiles[4], { scale: 1.12, duration: 0.3, ease: 'back.out(2)' }, cue('p3:already') - 0.1);
  tl.to(tiles[4].lastChild, { color: C.sun, duration: 0.2 }, cue('p3:already') - 0.1);
  const run = keyPhrase(world, 'Already *running*', { x: 960, y: 880, size: 84 }); fx.in(tl, run, cue('p3:already')); ctx.sfx('ding', cue('p3:already'), { gain: 0.5 });
  lobe.lookTo(tl, cue('p3'), 0.9, 0.6); lobe.lookTo(tl, cue('p4'), 0, 0);
  fx.out(tl, run, cue('p4') - 0.15);
  const why = keyPhrase(world, 'And *why* it does this', { x: 960, y: 880, size: 84 }); fx.in(tl, why, cue('p4:why') - 0.2);
  lobe.blink(tl, cue('p4:why') + 0.4);
  cam.drift(tl, cue('p1'), ctx.dur - cue('p1'), 0.03);
}
