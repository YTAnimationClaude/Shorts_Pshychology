// Chapter 8: the envelope (READ 7 / 7) and the ending.
// Six court cards, a calm stare, the cards turn over, one is taken away, five come back (all different from the first
// six: that is the trick), "your card is gone", the envelope opens (read 7 lights), the two rows side by side (not one
// repeats), why it works (a spotlight on your card, a blur of the rest, one check: "is my card there?"), the door study
// (7 of 15 noticed), the score, "I can't read minds", a recap of every read, and an abrupt end that echoes the opening.
import { C, el, svg, clamp } from '/engine/js/core.js';
import { background, label, keyPhrase, tag, card, thinkRing, Lobe, fx, svgLayer, figure, headline } from '/engine/js/kit.js';
import { playingCard, envelope, readsTally } from './lib/cards.js';
import { portrait, bubble } from './c7_swap.js';

// A playing card in a 0-size wrapper at its centre: move / scale the wrapper, flip the card (.c).
function cardAt(parent, rank, suit, x, y, w, faceUp = true) {
  const wrap = el('div', 'abs', { width: '0px', height: '0px' }); parent.appendChild(wrap); gsap.set(wrap, { x, y });
  wrap.c = playingCard(wrap, { rank, suit, x: 0, y: 0, w, faceUp }); return wrap;
}
const FIRST = [['K', 'S'], ['Q', 'H'], ['J', 'C'], ['K', 'D'], ['Q', 'S'], ['J', 'H']];
const LEFT = [['K', 'C'], ['Q', 'D'], ['J', 'S'], ['K', 'H'], ['J', 'D']];

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx);
  const world = ctx.layer('world', 10), lobeL = ctx.layer('lobe', 15), ui = ctx.layer('ui', 20);
  for (const l of [world, lobeL, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);

  const reads = readsTally(ui); reads.set(6);
  const t7 = tag(ui, 'Read 7 / 7'); fx.fadeIn(tl, t7, 0.2, 0.4); fx.fadeOut(tl, t7, cue('v11') - 0.1, 0.3);
  const study = tag(ui, 'A real study'); fx.fadeIn(tl, study, cue('v11:In') - 0.2, 0.4); fx.fadeOut(tl, study, cue('e1') - 0.4, 0.3);

  // ------------------------------------------------------------ Lobe: own idle, frozen during the stare
  const lobe = Lobe(lobeL, { x: 1740, y: 880, size: 300 }); gsap.set(lobe, { scale: 0.5 }); lobe.look(-0.7, -0.6);
  fx.in(tl, lobe, 0.25, { dur: 0.4 });
  const holdA = cue('v2:looking') + 0.3, holdB = cue('v3') - 0.1;
  ctx.onFrame((t) => {
    const env = t < holdA ? 1 : t > holdB ? clamp((t - holdB) / 0.4) : clamp(1 - (t - holdA) / 0.3);
    const k = Math.sin(t * 1.6) * env;
    lobe.inner.setAttribute('transform', `translate(0 ${(k * 7).toFixed(2)})`);
    lobe.shadow.setAttribute('rx', (58 - k * 4).toFixed(2));
  });
  [1.5, 5.2, 13.6, 16.8, 20.3, 23.3, 26.4, 33.4, 36.6, 39.3, 47.2, 49.6, 54.0, 57.6, 62.0, 66.0, 70.8, 75.5, 79.6, 83.2, 88.0, 92.2].forEach((b) => lobe.blink(tl, b));

  // ------------------------------------------------------------ the envelope waits in a corner, sealed
  const env = envelope(world, { x: 240, y: 850, w: 480, note: 'YOUR CARD\nIS GONE.', noteSize: 78 }); gsap.set(env, { scale: 0.42 });
  fx.in(tl, env, 0.6, { dur: 0.4 });

  // ------------------------------------------------------------ v1: six cards
  const last = keyPhrase(world, 'Last *read*', { x: 960, y: 470, size: 170 });
  fx.in(tl, last, cue('v1:Last') - 0.15); fx.out(tl, last, cue('v1:Here') - 0.25);
  ctx.sfx('pop', cue('v1:Last') - 0.1, { gain: 0.45 });
  const RX = (i, n, gap) => 960 + (i - (n - 1) / 2) * gap;
  const RY = 470;
  const row = FIRST.map(([r, s], i) => cardAt(world, r, s, RX(i, 6, 260), RY, 210));
  row.forEach((c, i) => {
    const at = cue('v1:six') - 0.25 + i * 0.09;
    gsap.set(c, { autoAlpha: 0 });
    tl.fromTo(c, { autoAlpha: 0, x: 960, y: RY + 80, scale: 0.6, rotation: -8 }, { autoAlpha: 1, x: RX(i, 6, 260), y: RY, scale: 1, rotation: 0, duration: 0.45, ease: 'back.out(1.4)', immediateRender: false }, at);
    ctx.sfx('tick', at + 0.05, { gain: 0.3, pitch: i });
  });
  lobe.lookTo(tl, cue('v1:six'), -0.8, -0.7);

  // ------------------------------------------------------------ v2 + stare: pick one, keep looking
  row.forEach((c, i) => tl.to(c, { y: RY - 22, duration: 0.14, yoyo: true, repeat: 1, ease: 'power2.out' }, cue('v2:Pick') - 0.05 + i * 0.07));
  const pick = keyPhrase(world, 'Pick *one*', { x: 960, y: 820, size: 88 }); fx.in(tl, pick, cue('v2:Pick') - 0.15); fx.out(tl, pick, cue('v2:Don\'t') - 0.15);
  const dont = keyPhrase(world, "Don't *say* it", { x: 960, y: 820, size: 88 }); fx.in(tl, dont, cue('v2:Don\'t') - 0.05); fx.out(tl, dont, cue('v2:Just') - 0.15);
  const keep = keyPhrase(world, 'Keep *looking*', { x: 960, y: 820, size: 88 }); fx.in(tl, keep, cue('v2:look') - 0.15); fx.out(tl, keep, holdA - 0.1);
  const ring = thinkRing(world, { x: 960, y: 820, r: 40, width: 10 }); gsap.set(ring, { autoAlpha: 0 });
  const rA = holdA + 0.15, rB = holdB - 0.1;
  tl.to(ring, { autoAlpha: 1, duration: 0.25 }, rA - 0.2); ring.run(tl, rA, rB - rA); tl.to(ring, { autoAlpha: 0, duration: 0.2 }, rB);
  tl.to(lobe.state, { lid: 0.5, dx: -0.6, dy: -0.7, duration: 0.3, onUpdate: lobe.apply }, holdA - 0.2);   // reading
  tl.to(lobe.state, { lid: 0, duration: 0.2, onUpdate: lobe.apply }, cue('v3') - 0.1);

  // ------------------------------------------------------------ v3: say it three times; the cards turn over
  row.forEach((c, i) => c.c.flip(tl, cue('v3:say') - 0.1 + i * 0.1, 0.36, false));
  ctx.sfx('swish', cue('v3:say') - 0.1, { gain: 0.35 });
  const head = keyPhrase(world, 'In your *head*', { x: 960, y: 820, size: 88 }); fx.in(tl, head, cue('v3:head') - 0.25); fx.out(tl, head, cue('v3:Three') - 0.15);
  const three = keyPhrase(world, '*Three* times', { x: 900, y: 820, size: 88 }); fx.in(tl, three, cue('v3:Three') - 0.1); fx.out(tl, three, cue('v4') - 0.3);
  const pipL = svgLayer(world);
  const pips = [0, 1, 2].map((i) => { const p = svg('circle', { cx: 1180 + i * 56, cy: 820, r: 18, fill: 'rgba(244,241,234,.18)' }); pipL.appendChild(p); return p; });
  gsap.set(pipL, { autoAlpha: 0 }); tl.to(pipL, { autoAlpha: 1, duration: 0.2 }, cue('v3:Three')); tl.to(pipL, { autoAlpha: 0, duration: 0.2 }, cue('v4') - 0.3);
  const p0 = cue('v3.end') + 0.15;
  pips.forEach((p, i) => { tl.to(p, { attr: { fill: C.sun }, duration: 0.15 }, p0 + i * 0.8); ctx.sfx('tick', p0 + i * 0.8, { gain: 0.25, pitch: i * 2 }); });
  lobe.lookTo(tl, cue('v3'), -0.3, -0.5); lobe.lookTo(tl, p0, -0.6, -0.6);

  // ------------------------------------------------------------ v4: I'm going to take your card away
  const v4 = cue('v4');
  const PX = 960, PY = 470;
  const pileAt = v4 - 0.1;
  row.forEach((c, i) => tl.to(c, { x: PX - 10 + i * 3, y: PY + 8 - i * 3, rotation: (i % 2 ? 2 : -2) * (i / 3), duration: 0.55, ease: 'power3.inOut' }, pileAt + i * 0.04));
  ctx.sfx('swish', pileAt, { gain: 0.4 });
  tl.to(lobe, { x: 1690, y: 840, scale: 0.62, duration: 0.5, ease: 'power3.inOut' }, v4);
  tl.to(lobe.state, { lid: 0.62, dx: -0.9, dy: -0.6, duration: 0.25, onUpdate: lobe.apply }, v4 + 0.1);   // concentrating
  tl.to(lobe.state, { lid: 0, duration: 0.2, onUpdate: lobe.apply }, cue('v4:away') + 0.2);
  const take = cue('v4:away') - 0.15;
  tl.to(row[5], { x: 2300, y: PY - 120, rotation: 24, duration: 0.6, ease: 'power3.in' }, take);
  ctx.sfx('whoosh', take + 0.1, { gain: 0.55 });
  tl.to(lobe, { x: 1740, y: 880, scale: 0.5, duration: 0.5, ease: 'power3.inOut' }, cue('v5') - 0.4);

  // ------------------------------------------------------------ v5: here are the cards that are left (all new)
  const v5 = cue('v5');
  const left = LEFT.map(([r, s], i) => { const c = cardAt(world, r, s, PX - 10 + i * 3, PY + 8 - i * 3, 210, false); gsap.set(c, { autoAlpha: 0, rotation: (i % 2 ? 2 : -2) * (i / 3) }); return c; });
  const swapAt = v5 - 0.1;
  row.slice(0, 5).forEach((c) => tl.set(c, { autoAlpha: 0 }, swapAt));
  left.forEach((c) => tl.set(c, { autoAlpha: 1 }, swapAt));
  left.forEach((c, i) => {
    const at = v5 + 0.05 + (4 - i) * 0.12;
    tl.to(c, { x: RX(i, 5, 260), y: RY, rotation: 0, duration: 0.45, ease: 'power3.out' }, at);
    ctx.sfx('tick', at, { gain: 0.3, pitch: i });
  });
  left.forEach((c, i) => c.c.flip(tl, cue('v5:left') - 0.2 + i * 0.12, 0.36, true));
  ctx.sfx('swish', cue('v5:left') - 0.2, { gain: 0.35 });
  lobe.lookTo(tl, v5, -0.7, -0.6);

  // ------------------------------------------------------------ v6: your card is gone
  const gone = keyPhrase(world, 'Your card is *gone*', { x: 960, y: 820, size: 96 });
  fx.in(tl, gone, cue('v6:Your') - 0.15); fx.out(tl, gone, cue('v7') - 0.25);
  ctx.sfx('thud', cue('v6:gone'), { gain: 0.4 });
  lobe.lookTo(tl, cue('v6'), 0, 0); lobe.squint(tl, cue('v6:gone'), 1.0, 0.3);

  // ------------------------------------------------------------ v7: open the envelope
  const v7 = cue('v7');
  left.forEach((c, i) => tl.to(c, { x: 960 + (i - 2) * 150, y: 175, scale: 0.5, duration: 0.6, ease: 'power3.inOut' }, v7 - 0.15 + i * 0.03));
  const EY = 660;
  tl.to(env, { x: 960, y: EY, scale: 1, duration: 0.7, ease: 'power3.inOut' }, v7 - 0.05);
  ctx.sfx('whoosh', v7, { gain: 0.45 });
  const openAt = cue('v7:envelope') + 0.1;
  env.open(tl, openAt); ctx.sfx('wipe', openAt, { gain: 0.4 }); ctx.sfx('rise', openAt + 0.3, { gain: 0.3 });
  lobe.lookTo(tl, v7 + 0.2, -1, -0.3);

  // ------------------------------------------------------------ v8: your card is gone. count one (read 7)
  const v8 = cue('v8');
  reads.mark(tl, v8, 7);
  const glow = el('div', '', { width: '900px', height: '700px', borderRadius: '50%', background: 'radial-gradient(closest-side, rgba(255,210,63,.4), rgba(255,210,63,.1) 60%, rgba(255,210,63,0))' });
  world.insertBefore(glow, env); glow.classList.add('abs'); gsap.set(glow, { x: 960, y: 520, xPercent: -50, yPercent: -50, autoAlpha: 0, scale: 0.6 });
  tl.to(glow, { autoAlpha: 1, scale: 1, duration: 0.6, ease: 'power2.out' }, v8 - 0.05);
  fx.pulse(tl, env.note, v8, { scale: 1.06, dur: 0.4 });
  ctx.sfx('ding', v8, { gain: 0.5 }); ctx.sfx('shimmer', v8 + 0.05, { gain: 0.45 });
  lobe.surprise(tl, v8, 0.8); lobe.lookTo(tl, v8, -0.2, -0.2);
  const one = keyPhrase(world, 'Count *one*', { x: 1520, y: 560, size: 88 }); fx.in(tl, one, cue('v8:Count') - 0.15); fx.out(tl, one, cue('v9') - 0.2);
  ctx.sfx('pop', cue('v8:Count') - 0.1, { gain: 0.4, pitch: 4 });
  lobe.lookTo(tl, cue('v8:Count'), 0, 0);

  // ------------------------------------------------------------ v9: look again: I took all of them
  const v9 = cue('v9');
  tl.to([env, glow], { autoAlpha: 0, y: '+=60', duration: 0.35, ease: 'power2.in' }, v9 - 0.25);
  const TY = 250, BY = 655;
  left.forEach((c, i) => tl.to(c, { x: RX(i, 5, 190), y: BY, scale: 150 / 210, duration: 0.6, ease: 'power3.inOut' }, v9 - 0.1 + i * 0.03));
  const orig = FIRST.map(([r, s], i) => { const c = cardAt(world, r, s, RX(i, 6, 190), TY, 150); return c; });
  orig.forEach((c, i) => { gsap.set(c, { autoAlpha: 0 }); tl.fromTo(c, { autoAlpha: 0, y: TY - 30 }, { autoAlpha: 0.6, y: TY, duration: 0.35, ease: 'power2.out', immediateRender: false }, cue('v9:look') - 0.05 + i * 0.06); });
  ctx.sfx('swish', v9, { gain: 0.4 });
  const fr = label(world, 'First row', { x: 225, y: TY, size: 52, color: C.cyan, cls: 't-display' }); fx.in(tl, fr, cue('v9:again') - 0.1);
  const t5 = label(world, 'These five', { x: 300, y: BY, size: 52, color: C.cyan, cls: 't-display' }); fx.in(tl, t5, cue('v9:these') - 0.2);
  lobe.lookTo(tl, cue('v9:look'), -0.7, -0.9); lobe.lookTo(tl, cue('v9:didn\'t'), 0, 0);
  tl.to(lobe.state, { dx: -0.4, duration: 0.12, yoyo: true, repeat: 3, onUpdate: lobe.apply }, cue('v9:didn\'t'));
  // all of them: every card of the first row is marked as taken
  const allAt = cue('v9:all') - 0.1;
  const taken = orig.map((c, i) => { const o = el('div', 'abs', { left: '-85px', top: '-115px', width: '170px', height: '230px', borderRadius: '18px', border: `7px solid ${C.coral}` }); c.appendChild(o); gsap.set(o, { autoAlpha: 0 });
    tl.to(c, { autoAlpha: 1, duration: 0.15 }, allAt + i * 0.07); tl.fromTo(o, { autoAlpha: 0, scale: 1.25 }, { autoAlpha: 1, scale: 1, duration: 0.25, ease: 'back.out(2)', immediateRender: false }, allAt + i * 0.07); return o; });
  ctx.sfx('tick', allAt, { gain: 0.35 }); ctx.sfx('tick', allAt + 0.2, { gain: 0.3, pitch: 3 }); ctx.sfx('tick', allAt + 0.4, { gain: 0.3, pitch: 6 });
  const allK = keyPhrase(world, '*All* of them', { x: 960, y: 880, size: 92 }); fx.in(tl, allK, cue('v9:all') - 0.2); fx.out(tl, allK, cue('v10') - 0.2);
  lobe.surprise(tl, cue('v9:all'), 0.6); lobe.lookTo(tl, cue('v9:all'), -0.6, -0.9);
  // not one of these five was in the first row: a coral ✕ between the rows over each of the five
  const xs = svgLayer(world);
  const MY = (TY + 105 + BY - 105) / 2;
  const xMarks = left.map((c, i) => { const x = RX(i, 5, 190); const g = svg('g', { transform: `translate(${x} ${MY})` }, [svg('circle', { r: 34, fill: '#2A1430', opacity: 0.85 }), svg('path', { d: 'M-15 -15 L15 15 M15 -15 L-15 15', stroke: C.coral, 'stroke-width': 9, 'stroke-linecap': 'round' })]); xs.appendChild(g); gsap.set(g, { autoAlpha: 0 }); return g; });
  const scanLines = svg('path', { d: left.map((c, i) => `M${RX(i, 5, 190)} ${BY - 112} V${TY + 112}`).join(' '), stroke: C.cyan, 'stroke-width': 4, 'stroke-dasharray': '3 12', 'stroke-linecap': 'round', fill: 'none', opacity: 0.7 });
  xs.insertBefore(scanLines, xs.firstChild); gsap.set(scanLines, { autoAlpha: 0 });
  tl.to(scanLines, { autoAlpha: 0.7, duration: 0.25 }, cue('v9:Not') - 0.1);
  xMarks.forEach((g, i) => { const at = cue('v9:Not') + 0.15 + i * 0.22; tl.fromTo(g, { autoAlpha: 0, scale: 1.6 }, { autoAlpha: 1, scale: 1, duration: 0.22, ease: 'back.out(2)', immediateRender: false }, at); ctx.sfx('tick', at, { gain: 0.3, pitch: 2 + i }); });
  lobe.lookTo(tl, cue('v9:Not'), -0.6, -0.5);

  // ------------------------------------------------------------ v10: watching one card, a blur of the rest
  const v10 = cue('v10');
  tl.to([xs, fr, t5], { autoAlpha: 0, duration: 0.25 }, v10 - 0.15);
  taken.forEach((o) => tl.to(o, { autoAlpha: 0, duration: 0.25 }, v10 - 0.15));
  const SPOT = 1;
  const sx = RX(SPOT, 6, 190);
  const spotGlow = el('div', '', { width: '420px', height: '420px', borderRadius: '50%', background: 'radial-gradient(closest-side, rgba(255,210,63,.5), rgba(255,210,63,.12) 60%, rgba(255,210,63,0))' });
  world.insertBefore(spotGlow, orig[0]); spotGlow.classList.add('abs'); gsap.set(spotGlow, { x: sx, y: TY + 20, xPercent: -50, yPercent: -50, autoAlpha: 0 });
  const watchAt = cue('v10:watching') - 0.1;
  tl.to(spotGlow, { autoAlpha: 1, duration: 0.4 }, watchAt);
  tl.to(orig[SPOT], { autoAlpha: 1, scale: 1.25, y: TY + 20, duration: 0.45, ease: 'back.out(1.6)' }, watchAt);
  tl.to(left, { autoAlpha: 0.12, duration: 0.4 }, watchAt);
  ctx.sfx('shimmer', watchAt, { gain: 0.35 });
  const haze = orig.map((c, i) => { if (i === SPOT) return null; const h = el('div', 'abs', { left: '-75px', top: '-105px', width: '150px', height: '210px', borderRadius: '13px', background: 'rgba(120,118,150,.82)' }); c.appendChild(h); gsap.set(h, { autoAlpha: 0 }); return h; }).filter(Boolean);
  const othersAt = cue('v10:others') - 0.1;
  orig.forEach((c, i) => { if (i !== SPOT) tl.to(c, { autoAlpha: 0.4, duration: 0.5 }, othersAt); });
  tl.to(haze, { autoAlpha: 0.7, duration: 0.6 }, othersAt);
  const blurAt = cue('v10:blur') - 0.15;
  tl.to(haze, { autoAlpha: 1, duration: 0.5 }, blurAt);
  orig.forEach((c, i) => { if (i !== SPOT) tl.to(c, { y: TY + (i % 2 ? 8 : -8), rotation: i % 2 ? 3 : -3, duration: 0.6, ease: 'sine.inOut' }, blurAt); });
  const blur = keyPhrase(world, 'A *blur*', { x: 960, y: 880, size: 96 }); fx.in(tl, blur, cue('v10:blur') - 0.2); fx.out(tl, blur, cue('v10:When') - 0.2);
  ctx.sfx('wipe', blurAt, { gain: 0.3 });
  lobe.lookTo(tl, watchAt, -0.9, -0.9); tl.to(lobe.state, { lid: 0.4, duration: 0.2, onUpdate: lobe.apply }, watchAt + 0.1); tl.to(lobe.state, { lid: 0, duration: 0.2, onUpdate: lobe.apply }, cue('v10:When') - 0.2);
  // the row comes back; one check
  const backAt = cue('v10:When') - 0.1;
  tl.to(left, { autoAlpha: 1, duration: 0.35 }, backAt);
  left.forEach((c, i) => tl.fromTo(c, { y: BY + 30 }, { y: BY, duration: 0.35, ease: 'back.out(2)', immediateRender: false }, backAt + i * 0.05));
  ctx.sfx('pop', backAt + 0.05, { gain: 0.4 });
  lobe.lookTo(tl, backAt, -0.7, -0.4);
  const scan = el('div', 'abs', { width: '0px', height: '0px' }); world.appendChild(scan);
  const box = el('div', 'abs', { left: '-92px', top: '-122px', width: '184px', height: '244px', borderRadius: '20px', border: `8px solid ${C.sun}` }); scan.appendChild(box);
  const mini = cardAt(scan, 'Q', 'H', 0, -190, 70);
  const q = el('div', 't-display abs', { left: '44px', top: '-228px', fontSize: '64px', color: C.sun }, '?'); scan.appendChild(q);
  gsap.set(scan, { x: RX(0, 5, 190), y: BY, autoAlpha: 0 });
  const checkAt = cue('v10:checked') - 0.2;
  tl.fromTo(mini, { x: sx - RX(0, 5, 190), y: TY + 20 - BY, scale: 2.4 }, { x: 0, y: -190, scale: 1, duration: 0.7, ease: 'power3.inOut', immediateRender: false }, checkAt);
  tl.to(scan, { autoAlpha: 1, duration: 0.25 }, checkAt);
  tl.to(orig[SPOT], { autoAlpha: 0.4, scale: 1, y: TY, duration: 0.4 }, checkAt); tl.to(spotGlow, { autoAlpha: 0, duration: 0.4 }, checkAt);
  const scanAt = cue('v10:Is') - 0.1;
  for (let i = 1; i < 5; i++) { tl.to(scan, { x: RX(i, 5, 190), duration: 0.22, ease: 'power2.inOut' }, scanAt + (i - 1) * 0.3); ctx.sfx('tick', scanAt + (i - 1) * 0.3 + 0.15, { gain: 0.3, pitch: i * 2 }); }
  const there = keyPhrase(world, 'Is my card *there?*', { x: 960, y: 880, size: 88 }); fx.in(tl, there, cue('v10:Is') - 0.2); fx.out(tl, there, cue('v10:It') - 0.15);
  const noAt = cue('v10:wasn\'t') - 0.1;
  tl.to(box, { borderColor: C.coral, duration: 0.15 }, noAt); tl.to(q, { color: C.coral, duration: 0.15 }, noAt);
  const wasnt = keyPhrase(world, 'It _wasn\'t_', { x: 960, y: 880, size: 96 }); fx.in(tl, wasnt, cue('v10:It') - 0.05);
  ctx.sfx('thud', noAt + 0.05, { gain: 0.4 });
  lobe.lookTo(tl, scanAt, -0.8, -0.5); lobe.squint(tl, noAt, 0.5, 0.35);
  const v10out = cue('v11') - 0.25;
  [...orig, ...left, scan, wasnt].forEach((n) => fx.out(tl, n, v10out));

  // ------------------------------------------------------------ v11: the door study (7 of 15 noticed)
  const v11 = cue('v11');
  const street = svgLayer(world);
  const R = ctx.rng('city');
  [[120, 330, 230], [370, 250, 200], [590, 380, 240], [1240, 300, 210], [1470, 220, 250], [1730, 360, 170]].forEach(([x, top, w]) => {
    const g = svg('g', {}); g.appendChild(svg('rect', { x, y: top, width: w, height: 760 - top, fill: '#1A2148' }));
    for (let yy = top + 30; yy < 720; yy += 62) for (let xx = x + 24; xx < x + w - 30; xx += 52) g.appendChild(svg('rect', { x: xx, y: yy, width: 26, height: 34, rx: 3, fill: R() < 0.3 ? 'rgba(255,210,63,.35)' : '#252E5E' }));
    street.appendChild(g);
  });
  street.appendChild(svg('rect', { x: 0, y: 756, width: 1920, height: 8, fill: '#2A3468' }));
  gsap.set(street, { autoAlpha: 0 }); tl.to(street, { autoAlpha: 0.8, duration: 0.5 }, v11 + 0.05);
  ctx.sfx('swish', v11 + 0.05, { gain: 0.35 });
  const outside = keyPhrase(world, 'Outside a *video*', { x: 960, y: 880, size: 88 }); fx.in(tl, outside, cue('v11:outside') - 0.15); fx.out(tl, outside, cue('v11:stranger') - 0.2);
  const ASK = { x: 760, y: 605 }, PASS = { x: 1170, y: 605 };
  const ask1 = figure(world, { ...ASK, size: 300, color: '#A3EFFF' }), ask2 = figure(world, { ...ASK, size: 300, color: '#FF8F85' });
  const passer = figure(world, { ...PASS, size: 300, color: C.paper });
  gsap.set([ask1, ask2, passer], { autoAlpha: 0 });
  fx.in(tl, ask1, cue('v11:stranger') - 0.15); fx.in(tl, passer, cue('v11:asking') - 0.1);
  const map = card(world, { x: 965, y: 610, w: 170, h: 120, fill: C.paper, radius: 10, rotate: -4 });
  const msv = svg('svg', { width: 170, height: 120, viewBox: '0 0 170 120', style: 'position:absolute;left:0;top:0' });
  msv.append(svg('path', { d: 'M20 96 C50 70 70 90 96 56 S140 30 150 24', stroke: C.cyan, 'stroke-width': 7, fill: 'none', 'stroke-linecap': 'round' }), svg('path', { d: 'M20 30 H90 M60 10 V110', stroke: '#CFC9BC', 'stroke-width': 6 }), svg('circle', { cx: 150, cy: 24, r: 10, fill: C.sun }));
  map.appendChild(msv); fx.in(tl, map, cue('v11:directions') - 0.15);
  const askB = bubble(world, '?', { x: 700, y: 360, size: 60, tx: 0.5 }); fx.in(tl, askB, cue('v11:directions') - 0.05, { y: 10 }); fx.out(tl, askB, cue('v11:was') - 0.1);
  ctx.sfx('pop', cue('v11:stranger') - 0.1, { gain: 0.4 }); ctx.sfx('pop', cue('v11:asking'), { gain: 0.4, pitch: 3 }); ctx.sfx('pop', cue('v11:directions'), { gain: 0.35, pitch: 6 });
  // the door: two carriers, a door between them, passing in front of the asker
  const doorG = el('div', 'abs', { width: '0px', height: '0px' }); world.appendChild(doorG);
  const c1 = figure(doorG, { x: -235, y: 30, size: 250, color: '#8D94B8' }), c2 = figure(doorG, { x: 235, y: 30, size: 250, color: '#8D94B8' });
  const door = svg('svg', { width: 320, height: 470, viewBox: '0 0 320 470', style: 'position:absolute;left:-160px;top:-245px;overflow:visible' });
  door.append(svg('rect', { x: 8, y: 12, width: 320, height: 470, rx: 10, fill: 'rgba(2,4,14,.4)' }), svg('rect', { x: 0, y: 0, width: 320, height: 470, rx: 10, fill: '#9A6A44' }),
    svg('rect', { x: 34, y: 34, width: 252, height: 170, rx: 8, fill: '#86583A' }), svg('rect', { x: 34, y: 236, width: 252, height: 200, rx: 8, fill: '#86583A' }),
    svg('path', { d: 'M4 4 H316', stroke: '#B88560', 'stroke-width': 6 }), svg('circle', { cx: 272, cy: 230, r: 14, fill: '#D9A514' }));
  doorG.appendChild(door);
  gsap.set(doorG, { x: -600, y: ASK.y });
  const doorIn = cue('v11:swapped') - 0.45, doorMid = cue('v11:different') - 0.1;
  tl.to(doorG, { x: ASK.x, duration: doorMid - doorIn, ease: 'power2.out' }, doorIn);
  tl.to(doorG, { x: 2600, duration: 1.3, ease: 'power2.in' }, doorMid + 0.35);
  ctx.sfx('whoosh', doorIn, { gain: 0.4 }); ctx.sfx('whoosh', doorMid + 0.4, { gain: 0.4 });
  tl.to([c1, c2], { y: '-=10', duration: 0.18, yoyo: true, repeat: 9, ease: 'sine.inOut' }, doorIn);
  tl.set(ask1, { autoAlpha: 0 }, doorMid + 0.15); tl.set(ask2, { autoAlpha: 1 }, doorMid + 0.15);
  const diff = label(world, 'Different person', { x: ASK.x, y: 360, size: 56, color: C.coral, cls: 't-display' }); fx.in(tl, diff, doorMid + 0.6);
  const talk = bubble(world, '…', { x: 1240, y: 370, size: 60, tx: 0.35 }); fx.in(tl, talk, cue('v11:conversation') - 0.15, { y: 10 });
  ctx.sfx('pop', cue('v11:conversation'), { gain: 0.35, pitch: 4 });
  lobe.lookTo(tl, cue('v11:stranger'), -1, -0.5); lobe.lookTo(tl, doorMid, -1, -0.4); lobe.surprise(tl, doorMid + 0.6, 0.6);
  const crowdAt = cue('v11:Only') - 0.2;
  [street, ask2, passer, map, diff, talk].forEach((n) => tl.to(n, { autoAlpha: 0, duration: 0.3 }, crowdAt - 0.1));
  const crowd = Array.from({ length: 15 }, (_, i) => { const f = figure(world, { x: 960 + (i - 7) * 104, y: 520, size: 112, color: C.paper }); gsap.set(f, { autoAlpha: 0 }); fx.in(tl, f, crowdAt + 0.1 + Math.abs(i - 7) * 0.03, { dur: 0.3 }); return f; });
  ctx.sfx('pop', crowdAt + 0.1, { gain: 0.35 });
  const LIT = [0, 2, 5, 7, 9, 12, 13];
  const litAt = cue('v11:seven') - 0.05;
  LIT.forEach((i, k) => { tl.to([crowd[i].children[1], crowd[i].children[2]], { attr: { fill: C.sun }, duration: 0.2 }, litAt + k * 0.07); tl.to(crowd[i], { y: 505, duration: 0.15, yoyo: true, repeat: 1 }, litAt + k * 0.07); });
  crowd.forEach((f, i) => { if (!LIT.includes(i)) tl.to(f, { opacity: 0.35, duration: 0.3 }, cue('v11:fifteen')); });
  ctx.sfx('rise', litAt, { gain: 0.3 });
  const n715 = keyPhrase(world, '*7* of 15 noticed', { x: 960, y: 740, size: 96 }); fx.in(tl, n715, cue('v11:seven') - 0.15);
  lobe.lookTo(tl, crowdAt, -0.8, -0.7);
  const v11out = cue('e1') - 0.25;
  [...crowd, n715].forEach((n) => fx.out(tl, n, v11out));

  // ------------------------------------------------------------ e1: so, what's your score?
  const e1 = cue('e1');
  gsap.set(reads, { transformOrigin: '1610px 96px' });
  tl.to(reads, { x: 960 - 1610, y: 430 - 96, scale: 2.5, duration: 0.7, ease: 'power3.inOut' }, e1 - 0.2);
  ctx.sfx('whoosh', e1 - 0.1, { gain: 0.4 });
  const score = keyPhrase(world, 'Your *score?*', { x: 960, y: 640, size: 110 }); fx.in(tl, score, cue('e1:score') - 0.2); fx.out(tl, score, cue('e2') - 0.2);
  const ring2 = thinkRing(world, { x: 960, y: 800, r: 34, width: 9 }); gsap.set(ring2, { autoAlpha: 0 });
  const r2A = cue('e1.end') + 0.05, r2B = cue('e2') - 0.15;
  tl.to(ring2, { autoAlpha: 1, duration: 0.15 }, r2A - 0.15); ring2.run(tl, r2A, r2B - r2A); tl.to(ring2, { autoAlpha: 0, duration: 0.15 }, r2B);
  lobe.lookTo(tl, e1, -0.9, -0.9); lobe.lookTo(tl, cue('e1:score'), 0, 0);
  tl.to(reads, { x: 0, y: 0, scale: 1, duration: 0.6, ease: 'power3.inOut' }, cue('e2') - 0.1);

  // ------------------------------------------------------------ e2: I can't read minds
  const e2 = cue('e2');
  tl.to(lobe, { x: 960, y: 470, scale: 1.4, duration: 0.8, ease: 'power3.inOut' }, e2 - 0.05);
  lobe.lookTo(tl, e2 + 0.3, 0, 0.05);
  tl.to(lobe.state, { wide: 0.25, duration: 0.3, onUpdate: lobe.apply }, cue('e2:honest') - 0.1);
  const cant = keyPhrase(world, "I can't read *minds*", { x: 960, y: 850, size: 96 }); fx.in(tl, cant, cue('e2:can\'t') - 0.2); fx.out(tl, cant, cue('e2:don\'t') - 0.15);
  lobe.lookTo(tl, cue('e2:minds') - 0.05, -0.3, 0.6, 0.3); lobe.lookTo(tl, cue('e2:minds') + 0.6, 0, 0, 0.3);
  const nothing = keyPhrase(world, 'Not a *thing*', { x: 960, y: 850, size: 96 }); fx.in(tl, nothing, cue('e2:thing') - 0.2); fx.out(tl, nothing, cue('e3') - 0.1);
  tl.to(lobe, { rotation: -7, duration: 0.3, ease: 'power2.inOut' }, cue('e2:don\'t')).to(lobe, { rotation: 6, duration: 0.35, ease: 'power2.inOut' }, '>').to(lobe, { rotation: 0, duration: 0.3, ease: 'power2.inOut' }, '>');
  tl.to(lobe.state, { wide: 0, duration: 0.3, onUpdate: lobe.apply }, cue('e2:you') + 0.2);
  ctx.sfx('pop', cue('e2:can\'t') - 0.15, { gain: 0.35 });

  // ------------------------------------------------------------ e3: recap of every read
  const e3 = cue('e3');
  tl.to(lobe, { x: 1740, y: 880, scale: 0.5, duration: 0.7, ease: 'power3.inOut' }, cue('e3:need') - 0.1);
  const need = keyPhrase(world, "I didn't *need* to", { x: 960, y: 470, size: 120 }); fx.in(tl, need, cue('e3:didn\'t') - 0.15); fx.out(tl, need, cue('e3:easiest') - 0.45);
  ctx.sfx('pop', cue('e3:need') - 0.1, { gain: 0.35, pitch: 2 });
  const QX = [300, 630, 960, 1290, 1610], QY = 430;
  const items = [];
  // 1 the ace of spades
  items.push(cardAt(world, 'A', 'S', QX[0], QY, 190));
  // 2 the seven
  const seven = card(world, { x: QX[1], y: QY, w: 220, h: 240, fill: C.ink3, rim: 'rgba(120,140,255,.4)', radius: 30 });
  seven.appendChild(el('div', 't-display abs', { left: '0px', top: '18px', width: '220px', textAlign: 'center', fontSize: '200px', color: C.sun }, '7'));
  items.push(seven);
  // 3 ten cents
  const ten = card(world, { x: QX[2], y: QY, w: 250, h: 170, fill: C.paper, radius: 24, rotate: -4 });
  ten.appendChild(el('div', 't-display abs', { left: '0px', top: '30px', width: '250px', textAlign: 'center', fontSize: '112px', color: C.coral }, '10¢'));
  items.push(ten);
  // 4 the profile ("vague reading")
  const prof = card(world, { x: QX[3], y: QY, w: 210, h: 270, fill: C.paper, radius: 22, rotate: 3 });
  prof.appendChild(el('div', 't-mono abs', { left: '26px', top: '22px', fontSize: '48px', fontWeight: 700, color: C.ink, letterSpacing: '.1em' }, 'YOU'));
  const psv = svg('svg', { width: 210, height: 270, viewBox: '0 0 210 270', style: 'position:absolute;left:0;top:0' });
  [[96, 150], [130, 120], [164, 156], [198, 100], [232, 136]].forEach(([y, l]) => psv.appendChild(svg('path', { d: `M28 ${y} H${28 + l}`, stroke: '#8D94B8', 'stroke-width': 11, 'stroke-linecap': 'round' })));
  prof.appendChild(psv); items.push(prof);
  // 5 the two portraits (the one handed over keeps its coral dot)
  const pair = el('div', 'abs', { width: '0px', height: '0px' }); world.appendChild(pair); gsap.set(pair, { x: QX[4], y: QY });
  portrait(pair, { kind: 'A', x: -64, y: 0, w: 120 }); const pb = portrait(pair, { kind: 'B', x: 64, y: 0, w: 120 });
  pb.appendChild(el('div', 'abs', { left: '-68px', top: '-86px', width: '136px', height: '172px', borderRadius: '14px', border: `6px solid ${C.coral}` }));
  items.push(pair);
  const ITEM = [['e3:easiest', 'Easiest *card*'], ['e3:number', 'Feels *random*'], ['e3:answer', 'Feels *right*'], ['e3:vague', 'Vague *reading*'], ['e3:choices', 'Never *made*']];
  ITEM.forEach(([c, text], i) => {
    const at = cue(c) - 0.2;
    fx.in(tl, items[i], at, { dur: 0.4 }); ctx.sfx('pop', at + 0.05, { gain: 0.45, pitch: i * 2 });
    const k = keyPhrase(world, text, { x: QX[i], y: 700, size: 64 });
    fx.in(tl, k, at + 0.05);
    const next = i < 4 ? cue(ITEM[i + 1][0]) - 0.3 : cue('e4') - 0.25;
    fx.out(tl, k, next);
    lobe.lookTo(tl, at, i < 3 ? -1 : -0.6, -0.8);
  });

  // ------------------------------------------------------------ e4: every one of those felt like you, choosing freely
  const e4 = cue('e4');
  const warm = el('div', '', { width: '760px', height: '760px', borderRadius: '50%', background: 'radial-gradient(closest-side, rgba(255,210,63,.42), rgba(255,210,63,.1) 60%, rgba(255,210,63,0))' });
  world.insertBefore(warm, items[0]); warm.classList.add('abs'); gsap.set(warm, { x: 960, y: 560, xPercent: -50, yPercent: -50, autoAlpha: 0, scale: 0.5 });
  const you = figure(world, { x: 960, y: 560, size: 230, color: C.paper }); gsap.set(you, { autoAlpha: 0 });
  fx.in(tl, you, e4 + 0.1); tl.to(warm, { autoAlpha: 1, scale: 1, duration: 0.8, ease: 'power2.out' }, e4 + 0.1);
  const ARC = [[420, 560], [600, 300], [960, 225], [1320, 300], [1500, 560]];
  items.forEach((n, i) => tl.to(n, { x: ARC[i][0], y: ARC[i][1], scale: 0.68, duration: 0.9, ease: 'power3.inOut' }, e4 - 0.1 + i * 0.05));
  ctx.sfx('swish', e4, { gain: 0.4 }); ctx.sfx('rise', e4 + 0.2, { gain: 0.3 });
  fx.pulse(tl, you, cue('e4:felt') - 0.1, { scale: 1.08, dur: 0.45 });
  tl.to([you.children[1], you.children[2]], { attr: { fill: '#FFE38A' }, duration: 0.5 }, cue('e4:you') - 0.2);
  items.forEach((n, i) => tl.to(n, { y: ARC[i][1] - 12, duration: 0.5, yoyo: true, repeat: 1, ease: 'sine.inOut' }, cue('e4:every') + i * 0.12));
  const free = keyPhrase(world, 'Choosing *freely*', { x: 960, y: 860, size: 92 }); fx.in(tl, free, cue('e4:choosing') - 0.2);
  ctx.sfx('shimmer', cue('e4:freely'), { gain: 0.35 });
  lobe.lookTo(tl, e4, -0.9, -0.6);

  // ------------------------------------------------------------ e5: that's what makes your mind so easy to read
  const e5 = cue('e5');
  [...items, you, free].forEach((n) => fx.out(tl, n, e5 - 0.2, { dur: 0.25 }));
  tl.to(warm, { autoAlpha: 0, duration: 0.4 }, e5 - 0.2);
  tl.to(lobe, { x: 1380, y: 500, scale: 1.45, duration: 0.8, ease: 'power3.inOut' }, e5 - 0.1);
  lobe.lookTo(tl, e5 + 0.4, -0.15, 0.05);
  const fin = headline(world, 'So *easy*\nto *read*', { x: 640, y: 500, size: 200, width: 1000 });
  gsap.set(fin, { autoAlpha: 1 }); gsap.set(fin.words, { autoAlpha: 0, y: 40, scale: 0.8 });
  ['e5:so', 'e5:easy', 'e5:to', 'e5:read'].forEach((c, i) => tl.to(fin.words[i], { autoAlpha: 1, y: 0, scale: 1, duration: 0.32, ease: 'back.out(1.6)' }, cue(c) - 0.12));
  ctx.sfx('pop', cue('e5:easy') - 0.1, { gain: 0.45, pitch: 3 }); ctx.sfx('thud', cue('e5:read') - 0.05, { gain: 0.5 });
  tl.to(lobe.state, { lid: 0.42, duration: 0.25, onUpdate: lobe.apply }, cue('e5:read') + 0.05);   // reading you, and holding
}
