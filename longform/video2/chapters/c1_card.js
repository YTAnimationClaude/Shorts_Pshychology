// Chapter 1: think of a card. The promise (seven reads, the sealed envelope, keep score), read 1 (the ace of
// spades), the study (a quarter said the ace, the queen of hearts second at 14%, over half named one of four cards
// out of 52), why (the easiest cards to bring to mind), and the thesis: free and predictable, the gap between them.
import { C, el, svg, clamp, lerp } from '/engine/js/core.js';
import { background, place, headline, label, keyPhrase, tag, card, thinkRing, Lobe, fx, svgLayer, camera, figure } from '/engine/js/kit.js';
import { playingCard, envelope, readsTally } from './lib/cards.js';

const RANKS = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
const SUITS = ['S', 'H', 'D', 'C'];
// the four most-named cards in the study, by [row (suit), col (rank)]
const SPECIAL = { AS: [0, 0], QH: [1, 11], AH: [1, 0], KH: [1, 12] };

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx);
  const world = ctx.layer('world', 10), ui = ctx.layer('ui', 20);
  const cam = camera(world);
  tl.to(world, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3); tl.to(ui, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);

  // ------------------------------------------------------------ continuity: reads tally (appears at "Keep score"), tag
  const reads = readsTally(ui); reads.set(0); gsap.set(reads, { autoAlpha: 0 });
  tl.fromTo(reads, { autoAlpha: 0, y: -24 }, { autoAlpha: 1, y: 0, duration: 0.4, ease: 'back.out(1.6)', immediateRender: false }, cue('h4') - 0.25);
  reads.mark(tl, cue('k4'), 1);
  const t1 = tag(ui, 'Read 1 / 7'); fx.fadeIn(tl, t1, cue('k1') - 0.1, 0.4); fx.fadeOut(tl, t1, cue('k11') - 0.3);

  // ------------------------------------------------------------ Lobe + "reading" ripples
  const ripples = svgLayer(world);
  const lobe = Lobe(world, { x: 500, y: 560, size: 440 }); lobe.idle(ctx);
  lobe.look(0, 0.05); lobe.lid(0.32);
  const RN = 3, rip = Array.from({ length: RN }, () => { const c = svg('circle', { cx: 0, cy: 0, r: 10, fill: 'none', stroke: C.sun, 'stroke-width': 6, opacity: 0 }); ripples.appendChild(c); return c; });
  const RIPW = [[-1, cue('h2') - 0.2], [cue('k2.end') + 0.1, cue('k3') - 0.1], [cue('k3.end') + 0.1, cue('k4') - 0.1]];
  ctx.onFrame((t) => {
    let env = 0;
    for (const [a, b] of RIPW) env = Math.max(env, clamp((t - a) / 0.5) * clamp((b - t) / 0.5));
    const lx = +gsap.getProperty(lobe, 'x'), ly = +gsap.getProperty(lobe, 'y'), ls = +gsap.getProperty(lobe, 'scale');
    rip.forEach((c, k) => {
      const ph = ((t * 0.5 + k / RN) % 1 + 1) % 1;
      c.setAttribute('cx', lx); c.setAttribute('cy', ly - 10 * ls);
      c.setAttribute('r', ((230 + ph * 420) * ls).toFixed(1));
      c.setAttribute('opacity', (env * 0.32 * Math.sin(Math.PI * ph)).toFixed(3));
    });
  });
  [6.1, 10.3, 13.1, 17.0, 19.8, 22.9, 32.3, 36.6, 40.0, 45.2, 48.5, 53.3, 56.4, 61.7, 65.0, 67.3, 70.8, 74.0].forEach((b) => lobe.blink(tl, b));

  // ------------------------------------------------------------ h1: "I'm going to read your mind" (on screen at frame 0), "7 times"
  const hA = headline(world, "I'm going to\n*read* your\nmind", { x: 1250, y: 470, size: 150, width: 1000, align: 'left' });
  tl.fromTo(hA, { scale: 1 }, { scale: 1.04, duration: 3.1, ease: 'none', immediateRender: false }, 0);
  tl.to(hA.words[3], { scale: 1.12, duration: 0.18, ease: 'power2.out', yoyo: true, repeat: 1 }, cue('h1:read') - 0.05);
  tl.to(lobe.state, { lid: 0.52, dx: 0, dy: 0, duration: 0.3, onUpdate: lobe.apply }, cue('h1:read') - 0.1);
  fx.out(tl, hA, cue('h1:Seven') - 0.2);
  const h7 = headline(world, '*7* times', { x: 1250, y: 470, size: 300, width: 1000, align: 'left' });
  gsap.set(h7, { autoAlpha: 1 }); gsap.set(h7.words, { autoAlpha: 0 });
  tl.fromTo(h7.words[0], { autoAlpha: 0, scale: 0.4, y: 40 }, { autoAlpha: 1, scale: 1, y: 0, duration: 0.42, ease: 'back.out(2)', immediateRender: false }, cue('h1:Seven') - 0.12);
  tl.fromTo(h7.words[1], { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.34, ease: 'back.out(1.6)', immediateRender: false }, cue('h1:times') - 0.12);
  ctx.sfx('pop', cue('h1:Seven') - 0.08, { gain: 0.6 }); ctx.sfx('whoosh', cue('h1:read') - 0.2, { gain: 0.35 });
  tl.to(lobe.state, { lid: 0, duration: 0.2, onUpdate: lobe.apply }, cue('h1:Seven') - 0.15);
  lobe.surprise(tl, cue('h1:Seven') - 0.1, 0.5); lobe.lookTo(tl, cue('h1:Seven'), 0.8, -0.2);
  fx.out(tl, h7, cue('h2') - 0.15);

  // ------------------------------------------------------------ h2: seven slots, the last one is already written: the envelope
  const dotsL = svgLayer(world);
  const DOTX = (i) => 880 + i * 112, DOTY = 300;
  const dots = Array.from({ length: 7 }, (_, i) => { const d = svg('circle', { cx: DOTX(i), cy: DOTY, r: 40, fill: 'rgba(244,241,234,.2)' }); dotsL.appendChild(d); return d; });
  const d7ring = svg('circle', { cx: DOTX(6), cy: DOTY, r: 62, fill: 'none', stroke: C.sun, 'stroke-width': 7, opacity: 0 }); dotsL.appendChild(d7ring);
  dots.forEach((d, i) => { tl.fromTo(d, { opacity: 0, attr: { r: 10 } }, { opacity: 1, attr: { r: 40 }, duration: 0.3, ease: 'back.out(2)', immediateRender: false }, cue('h2') - 0.05 + i * 0.05); gsap.set(d, { opacity: 0 }); });
  ctx.sfx('tick', cue('h2'), { gain: 0.35 }); ctx.sfx('tick', cue('h2') + 0.15, { gain: 0.3, pitch: 3 });
  tl.to(dots[6], { attr: { fill: C.sun, r: 46 }, duration: 0.25, ease: 'back.out(2)' }, cue('h2:last') - 0.05);
  tl.fromTo(d7ring, { opacity: 0.9, attr: { r: 46 } }, { opacity: 0.0, attr: { r: 110 }, duration: 0.7, ease: 'power2.out', immediateRender: false }, cue('h2:last'));
  ctx.sfx('pop', cue('h2:last'), { gain: 0.5, pitch: 5 });
  lobe.lookTo(tl, cue('h2:last'), 0.9, -0.7);
  const written = keyPhrase(world, 'Already *written*', { x: 1210, y: 600, size: 96 });
  fx.in(tl, written, cue('h2:already') - 0.15); fx.out(tl, written, cue("h2:It's") - 0.3);
  const env = envelope(world, { x: 1210, y: 610, w: 520, note: 'YOUR CARD\nIS GONE.' });
  fx.in(tl, env, cue('h2:envelope') - 0.3, { from: 0.5, y: 40 });
  ctx.sfx('swish', cue('h2:envelope') - 0.3, { gain: 0.5 }); ctx.sfx('pop', cue('h2:envelope') - 0.12, { gain: 0.5 });
  lobe.lookTo(tl, cue('h2:envelope') - 0.2, 0.95, 0.15, 0.2);

  // ------------------------------------------------------------ h3: sealed until the very end (dot 7 goes into the seal)
  const sealX = 1210, sealY = 610 - env.h / 2 + env.h * (37 / 66);
  dots.slice(0, 6).forEach((d, i) => tl.to(d, { opacity: 0, attr: { r: 10 }, duration: 0.25, ease: 'power2.in' }, cue('h3') - 0.1 + i * 0.03));
  tl.to(dots[6], { attr: { cx: sealX, cy: sealY, r: 14 }, duration: 0.5, ease: 'power3.inOut' }, cue('h3:sealed') - 0.45);
  tl.to(dots[6], { opacity: 0, duration: 0.1 }, cue('h3:sealed') + 0.03);
  tl.to(env.seal, { scale: 1.45, duration: 0.14, ease: 'power2.out', yoyo: true, repeat: 1, transformOrigin: '50% 50%' }, cue('h3:sealed') + 0.02);
  ctx.sfx('thud', cue('h3:sealed') + 0.02, { gain: 0.5 });
  const sealed = keyPhrase(world, 'Sealed until *the* *end*', { x: 1210, y: 870, size: 88 });
  fx.in(tl, sealed, cue('h3:sealed') - 0.1); fx.out(tl, sealed, cue('h4') - 0.25);
  lobe.lookTo(tl, cue('h3:sealed'), 0.9, 0.3); lobe.lookTo(tl, cue('h3:very'), 0, 0.05);
  tl.to(env, { rotation: -3, duration: 0.2, yoyo: true, repeat: 3, ease: 'sine.inOut' }, cue('h3:end') - 0.1);

  // ------------------------------------------------------------ h4: keep score (tally top-right); envelope waits in the corner
  tl.to(env, { x: 1700, y: 830, scale: 0.4, rotation: -6, duration: 0.7, ease: 'power3.inOut' }, cue('h4') - 0.35);
  ctx.sfx('swish', cue('h4') - 0.3, { gain: 0.4 });
  const score = keyPhrase(world, 'Keep *score*', { x: 1120, y: 470, size: 130 });
  fx.in(tl, score, cue('h4:Keep') - 0.15);
  const arr = svgLayer(ui);
  const arPath = svg('path', { d: 'M1420 400 Q1560 330 1600 170', fill: 'none', stroke: C.sun, 'stroke-width': 10, 'stroke-linecap': 'round' });
  const arHead = svg('path', { d: 'M1568 196 L1600 162 L1622 204', fill: 'none', stroke: C.sun, 'stroke-width': 10, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  arr.append(arPath, arHead);
  fx.draw(tl, arPath, cue('h4:score') + 0.1, 0.4); fx.draw(tl, arHead, cue('h4:score') + 0.45, 0.15);
  lobe.lookTo(tl, cue('h4:Keep'), 0.9, -0.9);
  tl.to(lobe.state, { lid: 0.4, duration: 0.15, onUpdate: lobe.apply }, cue('h4:get') - 0.1).to(lobe.state, { lid: 0, duration: 0.2, onUpdate: lobe.apply }, cue('h4:get') + 0.5);
  lobe.lookTo(tl, cue('h4:Every'), 0, 0.05);
  // "count one": the first slot is where the point goes
  const s1 = svgLayer(ui); const s1r = svg('circle', { cx: 1824 - 7 * 44 + 22, cy: 96, r: 18, fill: 'none', stroke: C.sun, 'stroke-width': 5, opacity: 0 }); s1.appendChild(s1r);
  tl.fromTo(s1r, { opacity: 0.95, attr: { r: 18 } }, { opacity: 0, attr: { r: 56 }, duration: 0.6, ease: 'power2.out', immediateRender: false }, cue('h4:count'));
  tl.to(reads.dots[0], { scale: 1.35, duration: 0.15, yoyo: true, repeat: 1, ease: 'power2.out' }, cue('h4:one'));
  ctx.sfx('tick', cue('h4:one'), { gain: 0.5, pitch: 6 });
  lobe.lookTo(tl, cue('h4:count'), 0.9, -0.9);
  fx.out(tl, score, cue('k1') - 0.3); tl.to(arr, { autoAlpha: 0, duration: 0.2 }, cue('k1') - 0.3);
  fx.out(tl, env, cue('k1') - 0.2);

  // ------------------------------------------------------------ the deck: 52 cards, posed by onFrame (stack -> fan, or grid)
  const deckL = el('div', 'layer'); world.insertBefore(deckL, ripples);
  const FX = 960, FPY = 1260, FR = 780, FA = 56, CW = 104, GW = 92;
  const deck = [];
  SUITS.forEach((s, r) => RANKS.forEach((rk, c) => {
    const wrap = el('div', 'abs'); deckL.appendChild(wrap);
    const cd = playingCard(wrap, { rank: rk, suit: s, x: 0, y: 0, w: CW, faceUp: false });
    deck.push({ wrap, cd, r, c, j: r * 13 + c, g: { v: 0 }, lift: { v: 0 }, key: rk + s });
  }));
  const DS = { spread: 0 };
  ctx.onFrame(() => {
    for (const d of deck) {
      const a = (d.j / 51 - 0.5) * 2 * FA * DS.spread, rad = a * Math.PI / 180, R = FR + d.lift.v;
      const fx0 = FX + R * Math.sin(rad), fy0 = FPY - R * Math.cos(rad) - (1 - DS.spread) * d.j * 0.35;
      const gx = 960 + (d.c - 6) * 118, gy = 250 + d.r * 145, g = d.g.v;
      d.wrap.style.transform = `translate(${lerp(fx0, gx, g).toFixed(2)}px, ${lerp(fy0, gy, g).toFixed(2)}px) rotate(${(a * (1 - g)).toFixed(3)}deg) scale(${lerp(1, GW / CW, g).toFixed(4)})`;
    }
  });
  gsap.set(deckL, { autoAlpha: 0 });

  // ------------------------------------------------------------ k1: think of a card. Any card in the whole deck.
  tl.to(lobe, { x: 230, y: 360, scale: 0.5, duration: 0.8, ease: 'power3.inOut' }, cue('k1') - 0.3);
  lobe.lookTo(tl, cue('k1') + 0.3, 0.8, 0.6);
  tl.fromTo(deckL, { autoAlpha: 0, y: 60, scale: 0.9 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.45, ease: 'back.out(1.6)', immediateRender: false }, cue('k1:start') - 0.1);
  ctx.sfx('pop', cue('k1:start') - 0.05, { gain: 0.5 });
  // a small riffle on "think of a playing card"
  deck.forEach((d) => tl.to(d.lift, { v: 26, duration: 0.12, ease: 'power2.out', yoyo: true, repeat: 1 }, cue('k1:playing') - 0.2 + d.j * 0.008));
  ctx.sfx('swish', cue('k1:playing') - 0.2, { gain: 0.3 });
  tl.to(DS, { spread: 1, duration: 1.3, ease: 'power3.inOut' }, cue('k1:Any') - 0.15);
  ctx.sfx('whoosh', cue('k1:Any') - 0.1, { gain: 0.45 }); ctx.sfx('swish', cue('k1:deck') - 0.2, { gain: 0.3 });
  const anyC = keyPhrase(world, '*Any* card', { x: 960, y: 190, size: 96 });
  fx.in(tl, anyC, cue('k1:Any') - 0.15); fx.out(tl, anyC, cue('k2') - 0.15);
  lobe.lookTo(tl, cue('k1:Any'), 0.9, 0.5); lobe.lookTo(tl, cue('k1:deck'), 0.6, 0.7, 0.5);

  // ------------------------------------------------------------ k2: not the first one, the one you really want (calm)
  const first = keyPhrase(world, 'Not the *first* one', { x: 960, y: 190, size: 96 });
  fx.in(tl, first, cue('k2') - 0.05); fx.out(tl, first, cue('k2:Pick') - 0.2);
  deck.forEach((d) => tl.to(d.lift, { v: 34, duration: 0.25, ease: 'power2.out', yoyo: true, repeat: 1 }, cue('k2:first') - 0.1 + d.j * 0.014));
  ctx.sfx('swish', cue('k2:first') - 0.1, { gain: 0.3 });
  const want = keyPhrase(world, 'One you *really* want', { x: 960, y: 190, size: 96 });
  fx.in(tl, want, cue('k2:Pick') - 0.1); fx.out(tl, want, cue('k2.end') - 0.1);
  lobe.lookTo(tl, cue('k2:first') - 0.1, -0.2, 0.7, 0.6); lobe.lookTo(tl, cue('k2:first') + 0.5, 0.9, 0.7, 0.6);
  lobe.lookTo(tl, cue('k2:really'), 0.7, 0);
  // "see it clearly": the stage settles, a slow push in
  tl.to(deckL, { opacity: 0.55, duration: 0.8, ease: 'power2.inOut' }, cue('k2:See') - 0.1);
  cam.to(tl, cue('k2:See') - 0.1, { x: 960, y: 560, scale: 1.05 }, 3.2, 'power1.inOut');
  // think pause 1, then 2 after "hold it there": thinkRing + Lobe squinting (reading)
  const ring = thinkRing(ui, { x: 960, y: 190, r: 46, width: 12 }); gsap.set(ring, { autoAlpha: 0 });
  const rA = cue('k2.end') + 0.1, rB = cue('k3') - 0.15;
  tl.to(ring, { autoAlpha: 1, duration: 0.15 }, rA - 0.1); ring.run(tl, rA, rB - rA); tl.to(ring, { autoAlpha: 0, duration: 0.15 }, rB);
  tl.to(lobe.state, { lid: 0.55, dx: 0, dy: 0.1, duration: 0.3, onUpdate: lobe.apply }, rA);
  tl.to(lobe.state, { lid: 0.2, duration: 0.2, onUpdate: lobe.apply }, rB);
  ctx.sfx('rise', rB - 1.6, { gain: 0.2 });

  // ------------------------------------------------------------ k3: hold it there (the fan closes)
  const hold = keyPhrase(world, 'Hold it *there*', { x: 960, y: 190, size: 96 });
  fx.in(tl, hold, cue('k3:Hold') - 0.15); fx.out(tl, hold, cue('k3.end') + 0.05);
  tl.to(DS, { spread: 0, duration: 0.9, ease: 'power3.inOut' }, cue('k3:Hold') - 0.1);
  tl.to(deckL, { opacity: 1, duration: 0.5 }, cue('k3:Hold'));
  cam.to(tl, cue('k3:Hold') - 0.1, { x: 960, y: 540, scale: 1 }, 1.0, 'power2.inOut');
  ctx.sfx('swish', cue('k3:Hold') - 0.05, { gain: 0.35 });
  lobe.lookTo(tl, cue('k3:Hold'), 0.8, 0.3);
  const ring2 = thinkRing(ui, { x: 960, y: 190, r: 46, width: 12 }); gsap.set(ring2, { autoAlpha: 0 });
  const r2A = cue('k3.end') + 0.2, r2B = cue('k4') - 0.15;
  tl.to(ring2, { autoAlpha: 1, duration: 0.15 }, r2A - 0.1); ring2.run(tl, r2A, r2B - r2A); tl.to(ring2, { autoAlpha: 0, duration: 0.15 }, r2B);
  tl.to(lobe.state, { lid: 0.62, dx: 0.1, dy: 0.1, duration: 0.3, onUpdate: lobe.apply }, r2A);
  tl.to(lobe.state, { lid: 0, duration: 0.15, onUpdate: lobe.apply }, cue('k4:ace') - 0.1);

  // ------------------------------------------------------------ the four special cards (separate, face-up, wrapped for scaling)
  const mkW = (rank, suit, faceUp, x, y, s) => {
    const wrap = el('div', 'abs'); world.appendChild(wrap);
    const cd = playingCard(wrap, { rank, suit, x: 0, y: 0, w: 270, faceUp });
    gsap.set(wrap, { x, y, scale: s }); wrap.cd = cd; return wrap;
  };
  const glow = el('div', 'abs', { left: '0px', top: '0px', width: '760px', height: '760px', borderRadius: '50%', background: 'radial-gradient(closest-side, rgba(255,210,63,.42), rgba(255,210,63,.12) 55%, rgba(255,210,63,0))' });
  world.appendChild(glow); place(glow, 960, 470); gsap.set(glow, { autoAlpha: 0 });
  const stackTop = 480 - 51 * 0.35;
  const ace = mkW('A', 'S', false, 960, stackTop, CW / 270); gsap.set(ace, { autoAlpha: 0 });

  // ------------------------------------------------------------ k4: was it the ace of spades?
  const aceAt = cue('k4:ace') - 0.25;
  tl.set(ace, { autoAlpha: 1 }, aceAt);
  tl.to(ace, { x: 960, y: 470, scale: 1, duration: 0.5, ease: 'back.out(1.3)' }, aceAt);
  tl.to(deckL, { autoAlpha: 0, y: 90, duration: 0.4, ease: 'power2.in' }, aceAt + 0.05);
  ace.cd.flip(tl, cue('k4:spades') - 0.12, 0.4, true);
  tl.to(glow, { autoAlpha: 1, duration: 0.4 }, cue('k4:spades') + 0.05);
  const burst = svgLayer(world); world.insertBefore(burst, ace);
  const bursts = [0, 1].map(() => { const c = svg('circle', { cx: 960, cy: 470, r: 200, fill: 'none', stroke: C.sun, 'stroke-width': 9, opacity: 0 }); burst.appendChild(c); return c; });
  bursts.forEach((c, i) => tl.fromTo(c, { opacity: 0.85, attr: { r: 210 } }, { opacity: 0, attr: { r: 480 }, duration: 0.9, ease: 'power2.out', immediateRender: false }, cue('k4:spades') + 0.1 + i * 0.18));
  ctx.sfx('whoosh', aceAt, { gain: 0.45 }); ctx.sfx('swish', cue('k4:spades') - 0.12, { gain: 0.4 });
  ctx.sfx('ding', cue('k4:spades') + 0.1, { gain: 0.55 }); ctx.sfx('shimmer', cue('k4:spades') + 0.12, { gain: 0.35 });
  lobe.lookTo(tl, aceAt, 0.9, 0.3); lobe.surprise(tl, cue('k4:spades') + 0.1, 1.0);
  tl.to(ace, { y: 455, duration: 1.2, ease: 'sine.inOut', yoyo: true, repeat: 1 }, cue('k4.end') + 0.1);

  // ------------------------------------------------------------ k5: if it was, count one. You're in a big club.
  const plus = label(ui, '+1', { x: 1824 - 7 * 44 + 22, y: 170, size: 64, cls: 't-display', color: C.sun });
  gsap.set(plus, { autoAlpha: 0 });
  tl.fromTo(plus, { autoAlpha: 0, y: 200, scale: 0.6 }, { autoAlpha: 1, y: 170, scale: 1, duration: 0.35, ease: 'back.out(2)', immediateRender: false }, cue('k5:count') - 0.1);
  tl.to(plus, { autoAlpha: 0, y: 150, duration: 0.3 }, cue('k5:count') + 1.0);
  tl.to(reads.dots[0], { scale: 1.4, duration: 0.15, yoyo: true, repeat: 1, ease: 'power2.out' }, cue('k5:one'));
  ctx.sfx('tick', cue('k5:count'), { gain: 0.5, pitch: 7 });
  lobe.lookTo(tl, cue('k5:count') - 0.1, 0.9, -0.9);
  const club = el('div', 'layer'); world.insertBefore(club, glow);
  const clubF = [];
  for (let i = 0; i < 10; i++) {
    const side = i < 5 ? -1 : 1, k = i % 5;
    const f = figure(club, { x: 960 + side * (270 + k * 112), y: 735 + (k % 2) * 34, size: 128 - k * 6, color: k % 2 ? C.paper : '#CFC9BC' });
    gsap.set(f, { autoAlpha: 0 }); fx.in(tl, f, cue('k5:big') - 0.2 + k * 0.05, { dur: 0.3 }); clubF.push(f);
  }
  ctx.sfx('pop', cue('k5:big') - 0.15, { gain: 0.4 }); ctx.sfx('pop', cue('k5:big') + 0.05, { gain: 0.35, pitch: 3 });
  const bigClub = keyPhrase(world, 'A *big* club', { x: 960, y: 885, size: 88 });
  fx.in(tl, bigClub, cue('k5:big') - 0.15); fx.out(tl, bigClub, cue('k6') - 0.25);
  tl.to(club, { autoAlpha: 0, duration: 0.25 }, cue('k6') - 0.25);
  lobe.lookTo(tl, cue('k5:big'), 0.8, 0.6);

  // ------------------------------------------------------------ k6: over a thousand students; a quarter said the ace
  const k6 = cue('k6');
  tl.to(glow, { autoAlpha: 0, duration: 0.3 }, k6 - 0.2);
  tl.to(ace, { x: 330, y: 330, scale: 150 / 270, duration: 0.7, ease: 'power3.inOut' }, k6 - 0.1);
  tl.to(lobe, { x: 1720, y: 850, scale: 0.4, duration: 0.7, ease: 'power3.inOut' }, k6 - 0.1);
  ctx.sfx('swish', k6 - 0.1, { gain: 0.4 });
  const crowd = el('div', 'layer'); world.appendChild(crowd);
  const pawns = [];
  const pawnAt = cue('k6:thousand') - 0.25;
  for (let r = 0; r < 5; r++) for (let c = 0; c < 20; c++) {
    const py = 300 + r * 78;
    const f = figure(crowd, { x: 640 + c * 58, y: py, size: 58, color: C.paper }); pawns.push({ f, r, c });
    gsap.set(f, { autoAlpha: 0 });
    tl.fromTo(f, { autoAlpha: 0, scale: 0.5, y: py + 18 }, { autoAlpha: 1, scale: 1, y: py, duration: 0.3, ease: 'back.out(2)', immediateRender: false }, pawnAt + (c + r) * 0.022);
  }
  ctx.sfx('pop', pawnAt, { gain: 0.4 }); ctx.sfx('pop', pawnAt + 0.25, { gain: 0.35, pitch: 3 }); ctx.sfx('pop', pawnAt + 0.5, { gain: 0.3, pitch: 5 });
  const lStud = label(world, 'Over 1,000 students', { x: 1191, y: 700, size: 56, color: C.cyan });
  fx.in(tl, lStud, cue('k6:students') - 0.15);
  lobe.lookTo(tl, pawnAt, -0.9, -0.6);
  const qAt = cue('k6:quarter') - 0.15;
  pawns.forEach(({ f, r, c }) => { if (c < 5) { const at = qAt + (r * 5 + c) * 0.012; tl.to([f.children[1], f.children[2]], { attr: { fill: C.sun }, duration: 0.2 }, at); tl.to(f, { y: '-=12', duration: 0.15, yoyo: true, repeat: 1, ease: 'power2.out' }, at); } });
  const qBrk = svgLayer(crowd); const qB = svg('path', { d: 'M612 650 L612 668 L900 668 L900 650', fill: 'none', stroke: C.sun, 'stroke-width': 7, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }); qBrk.appendChild(qB);
  fx.draw(tl, qB, qAt + 0.15, 0.35);
  ctx.sfx('rise', qAt - 0.1, { gain: 0.3 });
  tl.to(lStud, { x: 1340, duration: 0.4, ease: 'power3.inOut' }, qAt);
  const quarter = keyPhrase(world, 'A *quarter*', { x: 756, y: 790, size: 96 });
  fx.in(tl, quarter, cue('k6:quarter') - 0.1);
  tl.to(ace, { scale: 0.62, duration: 0.18, yoyo: true, repeat: 1, ease: 'power2.out' }, cue('k6:ace') - 0.05);
  lobe.lookTo(tl, cue('k6:ace'), -1, -0.9);
  const k7 = cue('k7');
  [quarter, lStud].forEach((n) => fx.out(tl, n, k7 - 0.3)); tl.to(crowd, { autoAlpha: 0, duration: 0.25 }, k7 - 0.3);

  // ------------------------------------------------------------ k7: the queen of hearts came second, 14%
  const BX = 460, BW = 900;
  const mkBar = (y, color) => { const b = el('div', 'abs', { left: BX + 'px', top: (y - 46) + 'px', width: '0px', height: '92px', background: color, borderRadius: '0 18px 18px 0', boxShadow: 'inset 0 4px 0 rgba(255,255,255,.35), 0 10px 0 rgba(2,4,14,.3)' }); world.appendChild(b); return b; };
  const barA = mkBar(330, C.sun), barQ = mkBar(640, C.paper);
  tl.to(barA, { width: BW, duration: 0.8, ease: 'power3.out' }, k7 - 0.2);
  const lA = label(world, 'A quarter', { x: BX + BW + 30, y: 330, size: 72, cls: 't-display', color: C.sun }); gsap.set(lA, { xPercent: 0 });
  fx.in(tl, lA, k7 + 0.4);
  ctx.sfx('rise', k7 - 0.2, { gain: 0.3 });
  const queen = mkW('Q', 'H', true, 330, 640, 150 / 270); fx.in(tl, queen, cue('k7:queen') - 0.2);
  ctx.sfx('pop', cue('k7:queen') - 0.15, { gain: 0.5 });
  const second = label(world, '2nd', { x: 175, y: 640, size: 56, cls: 't-mono', color: C.cyan }); fx.in(tl, second, cue('k7:second') - 0.15);
  const first1 = label(world, '1st', { x: 175, y: 330, size: 56, cls: 't-mono', color: C.cyan }); fx.in(tl, first1, cue('k7:second') - 0.05);
  tl.to(barQ, { width: BW * 14 / 25, duration: 0.7, ease: 'power3.out' }, cue('k7:fourteen') - 0.25);
  const lQ = label(world, '14%', { x: BX + BW * 14 / 25 + 30, y: 640, size: 96, cls: 't-display', color: C.paper }); gsap.set(lQ, { xPercent: 0 });
  fx.in(tl, lQ, cue('k7:fourteen') - 0.1); ctx.sfx('pop', cue('k7:fourteen') - 0.1, { gain: 0.45, pitch: 3 });
  lobe.lookTo(tl, cue('k7:queen'), -1, -0.3); lobe.lookTo(tl, cue('k7:fourteen'), -0.7, -0.4);

  // ------------------------------------------------------------ k8: more than half named one of just four cards, out of 52
  const k8 = cue('k8');
  [barA, barQ, lA, lQ, second, first1].forEach((n) => fx.out(tl, n, k8 - 0.35));
  const slot = (key) => { const [r, c] = SPECIAL[key]; return { x: 960 + (c - 6) * 118, y: 250 + r * 145 }; };
  const sc = GW / 270;
  tl.to(ace, { ...slot('AS'), scale: sc, duration: 0.7, ease: 'power3.inOut' }, k8 - 0.25);
  tl.to(queen, { ...slot('QH'), scale: sc, duration: 0.7, ease: 'power3.inOut' }, k8 - 0.25);
  const aH = mkW('A', 'H', true, slot('AH').x, slot('AH').y, sc), kH = mkW('K', 'H', true, slot('KH').x, slot('KH').y, sc);
  // deal the deck into a 13 x 4 grid, face up (the specials are the separate cards above)
  tl.set(DS, { spread: 0 }, k8 - 0.4); tl.set(deckL, { autoAlpha: 1, y: 0, opacity: 1 }, k8 - 0.3);
  deck.forEach((d) => tl.set(d.wrap, { autoAlpha: 0 }, k8 - 0.3));
  const dealAt = (d) => k8 - 0.2 + d.j * 0.013;
  deck.forEach((d) => {
    if (SPECIAL[d.key]) return;
    const at = dealAt(d);
    tl.set(d.wrap, { autoAlpha: 1 }, at);
    tl.fromTo(d.g, { v: 0 }, { v: 1, duration: 0.5, ease: 'power3.out', immediateRender: false }, at);
    d.cd.flip(tl, at + 0.12, 0.3, true);
  });
  [[aH, 'AH'], [kH, 'KH']].forEach(([w, k]) => { const [r, c] = SPECIAL[k]; fx.in(tl, w, k8 - 0.2 + (r * 13 + c) * 0.013 + 0.3, { dur: 0.3, y: 0 }); });
  ctx.sfx('whoosh', k8 - 0.2, { gain: 0.4 }); [0, 0.2, 0.4, 0.6].forEach((o, i) => ctx.sfx('tick', k8 - 0.1 + o, { gain: 0.25, pitch: i * 2 }));
  tl.to(lobe, { x: 1735, y: 870, scale: 0.36, duration: 0.6, ease: 'power3.inOut' }, k8 - 0.3);
  lobe.lookTo(tl, k8, -0.9, -0.7);
  // the share bar: more than half
  const shareL = el('div', 'layer'); world.appendChild(shareL);
  const SX = 480, SW = 960, SY = 805;
  shareL.append(el('div', 'abs', { left: SX + 'px', top: (SY - 22) + 'px', width: SW + 'px', height: '44px', borderRadius: '22px', background: 'rgba(244,241,234,.16)' }));
  const shareF = el('div', 'abs', { left: SX + 'px', top: (SY - 22) + 'px', width: '0px', height: '44px', borderRadius: '22px', background: C.sun }); shareL.appendChild(shareF);
  shareL.append(el('div', 'abs', { left: (SX + SW / 2 - 3) + 'px', top: (SY - 40) + 'px', width: '6px', height: '80px', borderRadius: '3px', background: C.paper }));
  gsap.set(shareL, { autoAlpha: 0 });
  tl.to(shareL, { autoAlpha: 1, duration: 0.2 }, cue('k8:more') - 0.1);
  tl.to(shareF, { width: SW * 0.57, duration: 0.8, ease: 'power3.out' }, cue('k8:half') - 0.2);
  ctx.sfx('rise', cue('k8:half') - 0.2, { gain: 0.3 });
  const half = keyPhrase(world, 'More than *half*', { x: 960, y: 900, size: 80 });
  fx.in(tl, half, cue('k8:more') - 0.05); fx.out(tl, half, cue('k8:Out') - 0.2);
  // the four light up
  const fourAt = cue('k8:four') - 0.1;
  const outl = ['AS', 'QH', 'AH', 'KH'].map((k, i) => {
    const p = slot(k);
    const o = el('div', 'abs', { width: (GW + 26) + 'px', height: (GW * 1.4 + 26) + 'px', borderRadius: '16px', border: `7px solid ${C.sun}` });
    world.insertBefore(o, ace); place(o, p.x, p.y); fx.in(tl, o, fourAt + i * 0.08, { dur: 0.3, y: 0, from: 1.3 });
    ctx.sfx('pop', fourAt + i * 0.08, { gain: 0.4, pitch: 2 + i * 2 });
    return o;
  });
  const four = [ace, queen, aH, kH];
  four.forEach((w, i) => tl.to(w, { scale: sc * 1.12, duration: 0.25, ease: 'back.out(2)' }, fourAt + i * 0.08));
  const dimAt = cue('k8:fifty-two') - 0.15;
  deck.forEach((d) => { if (!SPECIAL[d.key]) tl.to(d.wrap, { opacity: 0.25, duration: 0.4 }, dimAt + (d.c + d.r) * 0.012); });
  const of52 = keyPhrase(world, '*4* out of 52', { x: 960, y: 900, size: 80 });
  fx.in(tl, of52, cue('k8:Out') - 0.15);
  lobe.lookTo(tl, fourAt, -0.6, -0.9);

  // ------------------------------------------------------------ k9: the easiest to bring to mind; first to mind feels like your own idea
  const k9 = cue('k9');
  fx.out(tl, of52, k9 - 0.3); tl.to(shareL, { autoAlpha: 0, duration: 0.25 }, k9 - 0.3);
  const rowAt = cue('k9:these') - 0.3;
  tl.to(deckL, { autoAlpha: 0, duration: 0.35 }, rowAt);
  outl.forEach((o) => tl.to(o, { autoAlpha: 0, duration: 0.2 }, rowAt));
  const RX = [540, 820, 1100, 1380];
  four.forEach((w, i) => tl.to(w, { x: RX[i], y: 450, scale: 0.72, duration: 0.8, ease: 'power3.inOut' }, rowAt + i * 0.05));
  ctx.sfx('swish', rowAt, { gain: 0.4 });
  tl.to(lobe, { x: 1660, y: 460, scale: 0.42, duration: 0.7, ease: 'power3.inOut' }, rowAt);
  lobe.lookTo(tl, rowAt + 0.4, -1, 0);
  const glow4 = el('div', 'abs', { left: '0px', top: '0px', width: '1400px', height: '620px', borderRadius: '50%', background: 'radial-gradient(closest-side, rgba(255,210,63,.30), rgba(255,210,63,.08) 60%, rgba(255,210,63,0))' });
  world.insertBefore(glow4, ace); place(glow4, 960, 450); gsap.set(glow4, { autoAlpha: 0 });
  tl.to(glow4, { autoAlpha: 1, duration: 0.6 }, cue('k9:easiest') - 0.2);
  four.forEach((w, i) => tl.to(w, { y: 420, duration: 0.3, ease: 'power2.out', yoyo: true, repeat: 1 }, cue('k9:easiest') - 0.1 + i * 0.1));
  const easiest = keyPhrase(world, '*Easiest* to recall', { x: 960, y: 690, size: 92 });
  fx.in(tl, easiest, cue('k9:easiest') - 0.15); fx.out(tl, easiest, cue('k9:And') - 0.25);
  ctx.sfx('shimmer', cue('k9:easiest') - 0.1, { gain: 0.3 });
  // Lobe thinks it: the ace goes into a thought bubble
  const thinkAt = cue('k9:And') - 0.2;
  tl.to(glow4, { autoAlpha: 0, duration: 0.3 }, thinkAt);
  [queen, aH, kH].forEach((w, i) => fx.out(tl, w, thinkAt + i * 0.04, { dur: 0.25 }));
  tl.to(lobe, { x: 470, scale: 0.95, duration: 0.8, ease: 'power3.inOut' }, thinkAt);
  tl.to(lobe, { y: 860, duration: 0.4, ease: 'power2.out' }, thinkAt).to(lobe, { y: 620, duration: 0.45, ease: 'power2.inOut' }, thinkAt + 0.4);
  const bubble = el('div', 'layer'); world.insertBefore(bubble, ace);
  card(bubble, { x: 1220, y: 410, w: 600, h: 480, fill: C.ink3, radius: 220, rim: 'rgba(120,140,255,.35)' });
  [[810, 560, 36], [900, 500, 52]].forEach(([x, y, r]) => card(bubble, { x, y, w: r * 2, h: r * 2, fill: C.ink3, radius: r, rim: 'rgba(120,140,255,.35)' }));
  gsap.set(bubble, { autoAlpha: 0 });
  tl.fromTo(bubble, { autoAlpha: 0, scale: 0.85 }, { autoAlpha: 1, scale: 1, duration: 0.4, ease: 'back.out(1.6)', immediateRender: false, transformOrigin: '900px 560px' }, cue('k9:comes') - 0.25);
  tl.to(ace, { x: 1220, y: 410, scale: 0.88, duration: 0.7, ease: 'power3.inOut' }, thinkAt + 0.05);
  ctx.sfx('pop', cue('k9:comes') - 0.2, { gain: 0.45 }); ctx.sfx('swish', cue('k9:first') - 0.3, { gain: 0.35 });
  lobe.lookTo(tl, cue('k9:comes'), 0.9, -0.8);
  const own = keyPhrase(world, 'Feels like *your* idea', { x: 1220, y: 800, size: 88 });
  fx.in(tl, own, cue('k9:feels') - 0.15);
  tl.to(lobe.state, { lid: 0.3, duration: 0.25, onUpdate: lobe.apply }, cue('k9:own') - 0.1).to(lobe.state, { lid: 0, duration: 0.2, onUpdate: lobe.apply }, cue('k10') - 0.3);
  tl.to(ace, { rotation: -4, duration: 0.5, ease: 'sine.inOut', yoyo: true, repeat: 1 }, cue('k9:own') - 0.2);

  // ------------------------------------------------------------ k10: if I missed you, you're in the majority. You chose freely.
  const k10 = cue('k10');
  [own].forEach((n) => fx.out(tl, n, k10 - 0.3));
  tl.to([bubble, ace], { autoAlpha: 0, scale: '-=0.1', duration: 0.3, ease: 'power2.in' }, k10 - 0.3);
  tl.to(lobe, { x: 1640, y: 560, scale: 0.6, duration: 0.7, ease: 'power3.inOut' }, k10 - 0.3);
  const four4 = el('div', 'layer'); world.appendChild(four4);
  const PXs = [420, 700, 980, 1260];
  const fig4 = PXs.map((x, i) => { const f = figure(four4, { x, y: 520, size: 240, color: i === 0 ? '#CFC9BC' : C.paper }); gsap.set(f, { autoAlpha: 0 }); fx.in(tl, f, cue('k10:missed') - 0.2 + i * 0.07, { dur: 0.35 }); return f; });
  const mini = mkW('A', 'S', true, 420, 300, 0.3); gsap.set(mini, { autoAlpha: 0 }); fx.in(tl, mini, cue('k10:missed') - 0.05, { dur: 0.3 });
  ctx.sfx('pop', cue('k10:missed') - 0.15, { gain: 0.45 });
  const mBrk = svgLayer(four4); const mB = svg('path', { d: 'M580 690 L580 712 L1380 712 L1380 690', fill: 'none', stroke: C.sun, 'stroke-width': 8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }); mBrk.appendChild(mB);
  fx.draw(tl, mB, cue('k10:majority') - 0.2, 0.4);
  fig4.slice(1).forEach((f, i) => tl.to(f, { y: '-=16', duration: 0.18, yoyo: true, repeat: 1, ease: 'power2.out' }, cue('k10:majority') - 0.15 + i * 0.07));
  tl.to(fig4[0], { opacity: 0.45, duration: 0.3 }, cue('k10:majority') - 0.2); tl.to(mini, { opacity: 0.45, duration: 0.3 }, cue('k10:majority') - 0.2);
  const maj = keyPhrase(world, 'The *majority*', { x: 980, y: 820, size: 92 });
  fx.in(tl, maj, cue('k10:majority') - 0.15); fx.out(tl, maj, cue('k10:But') - 0.2);
  ctx.sfx('rise', cue('k10:majority') - 0.25, { gain: 0.25 });
  lobe.lookTo(tl, cue('k10:missed'), -0.9, 0.1);
  // "notice how it felt": the fan comes back, face down
  const fanAt = cue('k10:But') - 0.15;
  tl.to(four4, { autoAlpha: 0, duration: 0.3 }, fanAt - 0.1); tl.to(mini, { autoAlpha: 0, duration: 0.3 }, fanAt - 0.1);
  deck.forEach((d) => { tl.set(d.wrap, { autoAlpha: 1, opacity: 1 }, fanAt - 0.05); tl.set(d.g, { v: 0 }, fanAt - 0.05); d.cd.flip(tl, fanAt - 0.05, 0.002, false); });
  tl.set(DS, { spread: 0 }, fanAt - 0.05);
  tl.fromTo(deckL, { autoAlpha: 0, y: 60, scale: 0.92 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.4, ease: 'back.out(1.6)', immediateRender: false }, fanAt);
  tl.to(DS, { spread: 1, duration: 1.2, ease: 'power3.inOut' }, fanAt + 0.25);
  tl.to(lobe, { x: 230, y: 360, scale: 0.5, duration: 0.7, ease: 'power3.inOut' }, fanAt);
  ctx.sfx('whoosh', fanAt + 0.25, { gain: 0.4 });
  lobe.lookTo(tl, fanAt + 0.5, 0.8, 0.6);
  const felt = keyPhrase(world, 'How it *felt*', { x: 960, y: 190, size: 96 });
  fx.in(tl, felt, cue('k10:felt') - 0.25); fx.out(tl, felt, cue('k10:chose') - 0.35);
  const freely = keyPhrase(world, 'You chose *freely*', { x: 960, y: 190, size: 96 });
  fx.in(tl, freely, cue('k10:chose') - 0.2); fx.out(tl, freely, cue('k11') - 0.3);
  // one card slides out of the fan (a free pick, never shown)
  const pick = deck[33];
  tl.to(pick.lift, { v: 90, duration: 0.45, ease: 'back.out(1.8)' }, cue('k10:chose') - 0.1);
  ctx.sfx('swish', cue('k10:chose') - 0.1, { gain: 0.35 });
  // "any card": a wave through the whole fan; the pick drops back in
  tl.to(pick.lift, { v: 0, duration: 0.35, ease: 'power2.inOut' }, cue('k10:picked') - 0.3);
  deck.forEach((d) => tl.to(d.lift, { v: 34, duration: 0.22, ease: 'power2.out', yoyo: true, repeat: 1 }, cue('k10:any') - 0.15 + d.j * 0.012));
  ctx.sfx('swish', cue('k10:any') - 0.1, { gain: 0.3 });
  lobe.lookTo(tl, cue('k10:any'), 0.3, 0.7, 0.6);

  // ------------------------------------------------------------ k11: free vs predictable; the gap between them
  const k11 = cue('k11');
  tl.to(DS, { spread: 0, duration: 0.6, ease: 'power3.in' }, k11 - 0.55);
  tl.to(deckL, { autoAlpha: 0, y: 80, duration: 0.3, ease: 'power2.in' }, k11 - 0.1);
  tl.to(lobe, { x: 830, y: 790, scale: 0.6, duration: 0.8, ease: 'power3.inOut' }, k11 - 0.2);
  const FREE = headline(world, 'Free', { x: 520, y: 440, size: 190, width: 700 });
  const PRED = headline(world, '_Predictable_', { x: 1300, y: 440, size: 135, width: 1000 });
  fx.in(tl, FREE, cue('k11:free') - 0.2); ctx.sfx('pop', cue('k11:free') - 0.15, { gain: 0.5 });
  fx.in(tl, PRED, cue('k11:predictable') - 0.2); ctx.sfx('thud', cue('k11:predictable') - 0.1, { gain: 0.5 });
  lobe.lookTo(tl, cue('k11:free') - 0.2, -0.9, -0.6); lobe.lookTo(tl, cue('k11:predictable') - 0.2, 0.9, -0.6);
  const both = keyPhrase(world, 'Both *true*', { x: 960, y: 200, size: 96 });
  fx.in(tl, both, cue('k11:Both') - 0.15); fx.out(tl, both, cue('k11:This') - 0.2);
  [FREE, PRED].forEach((n, i) => fx.pulse(tl, n, cue('k11:true') - 0.1 + i * 0.12, { scale: 1.08, dur: 0.36 }));
  ctx.sfx('ding', cue('k11:true') - 0.05, { gain: 0.35 });
  lobe.lookTo(tl, cue('k11:Both'), 0, -0.3);
  // the gap
  const gapL = svgLayer(world);
  const gx = 830;
  const gTop = svg('path', { d: `M${gx - 40} 300 L${gx} 330 L${gx + 40} 300`, fill: 'none', stroke: C.sun, 'stroke-width': 10, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  const gBot = svg('path', { d: `M${gx - 40} 580 L${gx} 550 L${gx + 40} 580`, fill: 'none', stroke: C.sun, 'stroke-width': 10, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  const gLine = svg('line', { x1: gx, y1: 352, x2: gx, y2: 528, stroke: C.sun, 'stroke-width': 8, 'stroke-linecap': 'round', 'stroke-dasharray': '4 22' });
  gapL.append(gLine, gTop, gBot); gsap.set(gapL, { autoAlpha: 0 });
  const gapAt = cue('k11:gap') - 0.2;
  tl.fromTo(gapL, { autoAlpha: 0, scale: 0.6, transformOrigin: `${gx}px 440px` }, { autoAlpha: 1, scale: 1, duration: 0.35, ease: 'back.out(2)', immediateRender: false }, gapAt);
  tl.to(FREE, { x: 470, duration: 0.6, ease: 'power3.inOut' }, gapAt); tl.to(PRED, { x: 1350, duration: 0.6, ease: 'power3.inOut' }, gapAt);
  const gapK = keyPhrase(world, 'The *gap*', { x: 960, y: 200, size: 96 });
  fx.in(tl, gapK, gapAt);
  ctx.sfx('shimmer', gapAt, { gain: 0.35 });
  lobe.lookTo(tl, cue('k11:lives'), 0.05, -1); lobe.surprise(tl, cue('k11:gap'), 0.4);
  cam.to(tl, cue('k11:This') - 0.2, { x: 950, y: 520, scale: 1.05 }, ctx.dur - cue('k11:This'), 'power1.inOut');
}
