// Chapter c3_coin, READ 3 / 7: "be a coin". The viewer says heads or tails for 20 boxes that light up one at a time,
// the narrator guesses their longest streak (three or fewer), a real coin's 20 flips (five tails in a row), people
// switch too often (2 in 3 vs 1 in 2), the brain as a pattern detector, and its picture of "random" is a pattern too.
import { C, el, svg, clamp } from '/engine/js/core.js';
import { background, place, label, keyPhrase, tag, card, thinkRing, Lobe, fx, svgLayer, camera, figure, arrow, headline } from '/engine/js/kit.js';
import { readsTally } from './lib/cards.js';

const REAL = 'HTHHTTTTTHTHHTHTTHHT'.split('');     // the real coin: one run of five tails at positions 5-9
const HUMAN = 'HTTHHTHTTHHTHTTHHTHT'.split('');    // a typical "random" human sequence: longest run 2, 13 switches of 19
const SUN_D = '#D9A514', SUN_L = '#FFE38A';

// ------------------------------------------------------------------ a flat sun coin (H / T faces) that flips about its horizontal axis
function coinFace(letter, showLetter = true) {
  const s = svg('svg', { width: '100%', height: '100%', viewBox: '0 0 200 200', style: 'position:absolute;left:0;top:0;overflow:visible' });
  s.appendChild(svg('circle', { cx: 100, cy: 100, r: 99, fill: SUN_D }));
  s.appendChild(svg('circle', { cx: 98.5, cy: 98.5, r: 96, fill: SUN_L }));
  s.appendChild(svg('circle', { cx: 100, cy: 100, r: 92, fill: C.sun }));
  s.appendChild(svg('circle', { cx: 100, cy: 100, r: 76, fill: 'none', stroke: SUN_D, 'stroke-width': 5 }));
  s.appendChild(svg('path', { d: 'M38 70 A70 70 0 0 1 70 38', fill: 'none', stroke: SUN_L, 'stroke-width': 5, 'stroke-linecap': 'round' }));
  const g = svg('g', {});
  const mk = (fill, d) => { const t = svg('text', { x: 100 + d, y: 140 + d, 'text-anchor': 'middle', 'font-family': 'Bricolage', 'font-weight': 800, 'font-size': 112, fill }); t.textContent = letter; return t; };
  g.append(mk(SUN_L, -2.5), mk(SUN_D, 0));
  s.appendChild(g); s.letter = g; if (!showLetter) g.setAttribute('opacity', 0);
  return s;
}
function coin(ctx, parent, { x, y, size, thick = null }) {
  const th = thick ?? size * 0.06;
  const w = el('div', '', { width: size + 'px', height: size + 'px' });
  const sh = el('div', 'abs', { left: size * 0.12 + 'px', top: size * 0.92 + 'px', width: size * 0.76 + 'px', height: size * 0.16 + 'px', borderRadius: '50%', background: 'radial-gradient(closest-side, rgba(2,4,14,.6), rgba(2,4,14,.22) 60%, rgba(2,4,14,0))' });
  const body = el('div', 'abs', { width: size + 'px', height: size + 'px' });
  const edgeDisc = el('div', 'abs', { width: size + 'px', height: size + 'px', borderRadius: '50%', background: '#B98A0E' });
  const edgeRect = el('div', 'abs', { width: size + 'px', height: '0px', background: 'repeating-linear-gradient(90deg, #C99A12 0 7px, #A97D0A 7px 10px)' });
  const fH = el('div', 'abs', { width: size + 'px', height: size + 'px' }); fH.appendChild(coinFace('H'));
  const fT = el('div', 'abs', { width: size + 'px', height: size + 'px' }); fT.appendChild(coinFace('T'));
  body.append(edgeDisc, edgeRect, fT, fH); w.append(sh, body); parent.appendChild(w); place(w, x, y);
  const st = { a: 0, lift: 0, letters: 1 };
  ctx.onFrame(() => {
    const c = Math.cos(st.a), s = Math.max(Math.abs(c), 0.04), off = th * Math.sin(st.a) * (c < 0 ? -1 : 1);
    fH.style.transform = fT.style.transform = `scaleY(${s.toFixed(4)})`;
    fH.style.visibility = c >= 0 ? 'visible' : 'hidden'; fT.style.visibility = c >= 0 ? 'hidden' : 'visible';
    fH.firstChild.letter.setAttribute('opacity', st.letters.toFixed(3)); fT.firstChild.letter.setAttribute('opacity', st.letters.toFixed(3));
    edgeDisc.style.transform = `translateY(${off.toFixed(2)}px) scaleY(${s.toFixed(4)})`;
    edgeRect.style.height = Math.abs(off).toFixed(2) + 'px'; edgeRect.style.top = (size / 2 + Math.min(0, off)).toFixed(2) + 'px';
    body.style.transform = `translateY(${(-st.lift).toFixed(2)}px)`;
    const h = clamp(st.lift / 500);
    sh.style.transform = `scale(${(1 - 0.5 * h).toFixed(3)}, ${(1 - 0.4 * h).toFixed(3)})`; sh.style.opacity = (1 - 0.7 * h).toFixed(3);
  });
  w.st = st;
  return w;
}

// ------------------------------------------------------------------ a box (flat card cell) with stacked text layers
function box(parent, { x, y, s, r = 20 }) {
  const n = el('div', '', { width: s + 'px', height: s + 'px', background: C.ink3, borderRadius: r + 'px',
    boxShadow: `0 ${Math.round(s * 0.08)}px ${Math.round(s * 0.16)}px rgba(2,4,14,.45), inset 3px 3px 0 rgba(120,140,255,.32)` });
  parent.appendChild(n); place(n, x, y);
  n.text = (txt, color = C.paper, size = 0.62) => {
    const t = el('div', 't-display abs', { left: 0, top: Math.round(s * 0.05) + 'px', width: s + 'px', height: s + 'px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: Math.round(s * size) + 'px', color, lineHeight: 1 }, txt);
    n.appendChild(t); gsap.set(t, { autoAlpha: 0 }); return t;
  };
  n.s = s;
  return n;
}
const runs = (seq) => { const out = []; let a = 0; for (let i = 1; i <= seq.length; i++) if (i === seq.length || seq[i] !== seq[a]) { out.push([a, i - 1]); a = i; } return out; };

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx);
  const world = ctx.layer('world', 10), ui = ctx.layer('ui', 20);
  const cam = camera(world);
  tl.to(world, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3); tl.to(ui, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);

  const t3 = tag(ui, 'Read 3 / 7'); fx.fadeIn(tl, t3, 0.3, 0.4);
  const reads = readsTally(ui); reads.set(2); reads.mark(tl, cue('c5'), 3);

  // ------------------------------------------------------------ Lobe
  const lobe = Lobe(world, { x: 1330, y: 500, size: 380 }); lobe.idle(ctx); gsap.set(lobe, { scale: 0.8 }); lobe.look(-0.8, 0);
  fx.in(tl, lobe, 0.25, { dur: 0.45, from: 0.6 });
  [1.5, 4.7, 8.1, 10.7, 16.3, 21.2, 27.3, 31.6, 37.4, 42.1, 47.6, 50.6, 54.9, 58.5, 62.9, 66.1, 70.7, 73.1, 77.1, 80.5, 83.1, 87.7, 91.1].forEach((b) => lobe.blink(tl, b));

  // ------------------------------------------------------------ c1: you're a coin now (toss, two turns, lands on H)
  const big = coin(ctx, world, { x: 760, y: 480, size: 380 });
  gsap.set(big, { autoAlpha: 0 });
  tl.to(big, { autoAlpha: 1, duration: 0.15 }, 0.45);
  tl.fromTo(big.st, { lift: -620 }, { lift: 330, duration: 0.62, ease: 'power2.out', immediateRender: false }, 0.45)
    .to(big.st, { lift: 0, duration: 0.55, ease: 'power2.in' }, '>')
    .to(big.st, { lift: 34, duration: 0.14, ease: 'power2.out' }, '>').to(big.st, { lift: 0, duration: 0.16, ease: 'power2.in' }, '>');
  gsap.set(big.st, { letters: 0 });
  tl.fromTo(big.st, { a: 0 }, { a: 4 * Math.PI, duration: 1.35, ease: 'power2.out', immediateRender: false }, 0.45);
  tl.to(big.st, { letters: 1, duration: 0.3 }, 1.5);
  ctx.sfx('whoosh', 0.45, { gain: 0.5 }); ctx.sfx('tick', 1.62, { gain: 0.6 }); ctx.sfx('tick', 1.92, { gain: 0.35, pitch: 3 });
  lobe.lookTo(tl, 0.6, -0.9, -0.7, 0.2); lobe.lookTo(tl, 1.3, -0.9, 0.1, 0.25);
  const youCoin = keyPhrase(world, "You're a *coin* now", { x: 960, y: 860, size: 92 });
  fx.in(tl, youCoin, cue('c1:You\'re') - 0.12); fx.out(tl, youCoin, cue('c2') - 0.3);
  tl.to(lobe, { x: 1120, y: 470, duration: 0.45, ease: 'power3.inOut' }, cue('c1:coin') - 0.35);
  lobe.surprise(tl, cue('c1:coin'), 0.5); fx.pulse(tl, big, cue('c1:coin') - 0.05, { scale: 1.06, dur: 0.36 });
  ctx.sfx('pop', cue('c1:coin') - 0.05, { gain: 0.5 });

  // ------------------------------------------------------------ c2: twenty boxes
  const c2 = cue('c2');
  tl.to(big, { scale: 0.3, autoAlpha: 0, duration: 0.3, ease: 'power2.in' }, c2 - 0.25);
  tl.to(lobe, { x: 1710, y: 835, scale: 0.55, duration: 0.6, ease: 'power3.inOut' }, c2 - 0.3);
  const GX = (c) => 960 + (c - 4.5) * 146, GY = (r) => 370 + r * 160, BS = 120;
  const boxes = []; const qs = []; const lets = [];
  for (let i = 0; i < 20; i++) {
    const b = box(world, { x: GX(i % 10), y: GY(Math.floor(i / 10)), s: BS, r: 24 });
    boxes.push(b); qs.push(b.text('?', C.sun, 0.6)); lets.push(b.text(REAL[i], C.paper, 0.66));
    fx.in(tl, b, cue('c2:Twenty') - 0.15 + (i % 10) * 0.04 + Math.floor(i / 10) * 0.08, { dur: 0.32, y: 18 });
  }
  ctx.sfx('pop', cue('c2:Twenty') - 0.1, { gain: 0.45 }); ctx.sfx('pop', cue('c2:Twenty') + 0.18, { gain: 0.4, pitch: 3 }); ctx.sfx('pop', cue('c2:Twenty') + 0.4, { gain: 0.35, pitch: 5 });
  lobe.lookTo(tl, c2, -0.8, -0.6);
  const k20 = keyPhrase(world, '*20* boxes', { x: 960, y: 860, size: 92 });
  fx.in(tl, k20, cue('c2:Twenty') + 0.1); fx.out(tl, k20, cue('c2:one') - 0.22, { dur: 0.18 });
  const oneAt = keyPhrase(world, 'One at a *time*', { x: 960, y: 860, size: 92 });
  fx.in(tl, oneAt, cue('c2:one') - 0.02); fx.out(tl, oneAt, cue('c2:say') - 0.1);
  const hort = label(world, 'H or T?', { x: 960, y: 222, size: 64, color: C.cyan, cls: 't-display' });
  fx.in(tl, hort, cue('c2:heads') - 0.15); ctx.sfx('swish', cue('c2:heads') - 0.15, { gain: 0.35 });
  const loud = keyPhrase(world, 'Say it *out* *loud*', { x: 960, y: 860, size: 92 });
  fx.in(tl, loud, cue('c2:out') - 0.15); fx.out(tl, loud, cue('c2:As') - 0.12);
  const rnd = keyPhrase(world, 'As *random* as you can', { x: 960, y: 860, size: 92 });
  fx.in(tl, rnd, cue('c2:random') - 0.15); fx.out(tl, rnd, cue('c3') - 0.15);
  lobe.lookTo(tl, cue('c2:out'), -0.3, 0.2); lobe.lookTo(tl, cue('c2:random'), -0.8, -0.5);

  // ------------------------------------------------------------ c3: ready? go.
  const ready = keyPhrase(world, '*Ready?*', { x: 960, y: 860, size: 110 });
  fx.in(tl, ready, cue('c3:Ready') - 0.1); fx.out(tl, ready, cue('c3:Go') - 0.12, { dur: 0.15 });
  const go = keyPhrase(world, '*Go!*', { x: 960, y: 860, size: 120 });
  fx.in(tl, go, cue('c3:Go') - 0.05, { dur: 0.3 }); fx.out(tl, go, ctx.beat('flips').s + 0.5);
  ctx.sfx('ding', cue('c3:Go'), { gain: 0.4 });

  // ------------------------------------------------------------ flips: one box every 0.68 s, nothing else moves much
  const F0 = ctx.beat('flips').s, FD = ctx.beat('flips').e - F0, STEP = FD / 20;
  const bar = svgLayer(world);
  const barX0 = GX(0) - BS / 2, barX1 = GX(9) + BS / 2, barY = 648;
  bar.appendChild(svg('rect', { x: barX0, y: barY - 5, width: barX1 - barX0, height: 10, rx: 5, fill: 'rgba(244,241,234,.14)' }));
  const barFg = svg('rect', { x: barX0, y: barY - 5, width: 0, height: 10, rx: 5, fill: C.sun }); bar.appendChild(barFg);
  gsap.set(bar, { autoAlpha: 0 }); tl.to(bar, { autoAlpha: 1, duration: 0.3 }, F0 - 0.4);
  tl.fromTo(barFg, { attr: { width: 0 } }, { attr: { width: barX1 - barX0 }, duration: FD, ease: 'none', immediateRender: false }, F0);
  tl.to(bar, { autoAlpha: 0, duration: 0.3 }, cue('c4:think'));
  boxes.forEach((b, i) => {
    const at = F0 + i * STEP;
    tl.to(b, { backgroundColor: C.sun, scale: 1.1, duration: 0.12, ease: 'power2.out' }, at);
    tl.set(qs[i], { autoAlpha: 1, color: C.ink }, at);
    tl.fromTo(qs[i], { scale: 0.5 }, { scale: 1, duration: 0.25, ease: 'back.out(2)', immediateRender: false }, at);
    tl.to(b, { backgroundColor: C.ink3, scale: 1, duration: 0.28, ease: 'power2.inOut' }, at + STEP * 0.62);
    tl.to(qs[i], { color: C.sun, opacity: 0.55, duration: 0.28 }, at + STEP * 0.62);
    ctx.sfx('tick', at, { gain: 0.42, pitch: (i % 2) * 2 });
    const col = i % 10;
    lobe.lookTo(tl, at - 0.05, -1 + col * 0.06, i < 10 ? -0.75 : -0.45, 0.15);
  });
  tl.to(lobe.state, { lid: 0.28, duration: 0.25, onUpdate: lobe.apply }, F0 - 0.1);
  tl.to(lobe.state, { lid: 0, duration: 0.2, onUpdate: lobe.apply }, cue('c4') - 0.1);
  tl.to(hort, { opacity: 0.45, duration: 0.4 }, F0);

  // ------------------------------------------------------------ c4: what was your longest streak? (think hold)
  const done = keyPhrase(world, '*Done*', { x: 960, y: 860, size: 110 });
  fx.in(tl, done, cue('c4:Done') - 0.1); fx.out(tl, done, cue('c4:What') - 0.15); ctx.sfx('ding', cue('c4:Done'), { gain: 0.45, pitch: 3 });
  fx.out(tl, hort, cue('c4:think'));
  tl.to(boxes, { opacity: 0.75, duration: 0.4 }, cue('c4:think'));
  const longest = keyPhrase(world, 'Longest *streak?*', { x: 900, y: 860, size: 96 });
  fx.in(tl, longest, cue('c4:longest') - 0.15);
  const chip = (txt, x) => {
    const c = card(world, { x, y: 712, w: 330, h: 104, fill: C.ink3, rim: 'rgba(120,140,255,.35)', radius: 26 });
    c.appendChild(el('div', 't-display abs', { left: 0, top: '20px', width: '330px', textAlign: 'center', fontSize: '68px', color: C.paper, letterSpacing: '.12em' }, txt));
    return c;
  };
  const chH = chip('H H H …', 700), chT = chip('T T T …', 1220);
  fx.in(tl, chH, cue('c4:heads') - 0.15); fx.in(tl, chT, cue('c4:tails') - 0.15);
  ctx.sfx('pop', cue('c4:heads') - 0.1, { gain: 0.35 }); ctx.sfx('pop', cue('c4:tails') - 0.1, { gain: 0.35, pitch: 3 });
  const qEnd = ctx.beat('c4').e, thinkEnd = cue('c5') - 0.15;
  const ring = thinkRing(world, { x: 1440, y: 860, r: 40, width: 11 }); gsap.set(ring, { autoAlpha: 0 });
  tl.to(ring, { autoAlpha: 1, duration: 0.15 }, qEnd); ring.run(tl, qEnd + 0.05, thinkEnd - qEnd - 0.05); tl.to(ring, { autoAlpha: 0, duration: 0.15 }, thinkEnd);
  lobe.lookTo(tl, cue('c4:longest'), -0.6, -0.6);
  lobe.squint(tl, qEnd + 0.1, thinkEnd - qEnd - 0.3, 0.5);
  fx.out(tl, longest, thinkEnd); fx.out(tl, chH, thinkEnd); fx.out(tl, chT, thinkEnd + 0.04);

  // ------------------------------------------------------------ c5: my guess: three or fewer, never four
  const c5 = cue('c5');
  tl.to(boxes, { opacity: 0.06, duration: 0.3 }, c5 - 0.2);
  const guess = card(world, { x: 900, y: 470, w: 700, h: 470, fill: C.ink3, rim: 'rgba(120,140,255,.35)' });
  guess.append(el('div', 't-mono abs', { left: 0, top: '40px', width: '700px', textAlign: 'center', fontSize: '48px', letterSpacing: '.16em', color: C.cyan }, 'MY GUESS'),
    el('div', 't-display abs', { left: 0, top: '128px', width: '700px', textAlign: 'center', fontSize: '250px', color: C.sun, whiteSpace: 'nowrap' }, '≤&thinsp;3'),
    el('div', 't-mono abs', { left: 0, top: '384px', width: '700px', textAlign: 'center', fontSize: '48px', letterSpacing: '.12em', color: C.paper }, 'IN A ROW'));
  fx.in(tl, guess, c5 - 0.1, { from: 0.85 }); ctx.sfx('swish', c5 - 0.1, { gain: 0.4 });
  fx.pulse(tl, guess, cue('c5:three') - 0.05, { scale: 1.05, dur: 0.34 }); ctx.sfx('thud', cue('c5:three'), { gain: 0.5 });
  const four = el('div', 't-display', { fontSize: '200px', color: C.coral, lineHeight: 1 }, '4'); world.appendChild(four); place(four, 1460, 470);
  const strike = svgLayer(world); const sl = svg('path', { d: 'M1385 560 L1535 380', stroke: C.coral, 'stroke-width': 16, 'stroke-linecap': 'round', fill: 'none' }); strike.appendChild(sl);
  fx.in(tl, four, cue('c5:run') - 0.1); fx.draw(tl, sl, cue('c5:four') - 0.05, 0.25); ctx.sfx('swish', cue('c5:four'), { gain: 0.45 });
  lobe.lookTo(tl, c5, -0.9, -0.5); lobe.lookTo(tl, cue('c5:never'), -0.4, -0.6); lobe.squint(tl, cue('c5:four') + 0.1, 0.5, 0.3);
  const c6 = cue('c6');
  fx.out(tl, guess, c6 - 0.35); fx.out(tl, four, c6 - 0.35); tl.to(strike, { autoAlpha: 0, duration: 0.2 }, c6 - 0.35);

  // ------------------------------------------------------------ c6: a real coin, flipped twenty times
  tl.to(boxes, { opacity: 1, duration: 0.35 }, c6 - 0.15);
  qs.forEach((q) => tl.to(q, { autoAlpha: 0, duration: 0.2 }, c6 - 0.15));
  const small = coin(ctx, world, { x: 790, y: 210, size: 96 }); gsap.set(small, { autoAlpha: 0 });
  const realLab = label(world, 'Real coin', { x: 1010, y: 216, size: 64, color: C.cyan, cls: 't-display' });
  fx.in(tl, small, cue('c6:real') - 0.2, { dur: 0.3 }); fx.in(tl, realLab, cue('c6:real') - 0.12);
  tl.fromTo(small.st, { a: 0, lift: 0 }, { a: 4 * Math.PI, duration: 1.6, ease: 'power2.out', immediateRender: false }, cue('c6:flipped') - 0.3);
  tl.to(small.st, { lift: 60, duration: 0.35, ease: 'power2.out' }, cue('c6:flipped') - 0.3).to(small.st, { lift: 0, duration: 0.45, ease: 'power2.in' }, '>');
  const fill0 = cue('c6:flipped') - 0.1;
  lets.forEach((L, i) => {
    const at = fill0 + i * 0.055;
    tl.set(L, { autoAlpha: 1 }, at); tl.fromTo(L, { scale: 1.5 }, { scale: 1, duration: 0.22, ease: 'back.out(2)', immediateRender: false }, at);
    if (i % 4 === 0) ctx.sfx('tick', at, { gain: 0.35, pitch: i / 4 });
  });
  const flips20 = keyPhrase(world, '*20* flips', { x: 960, y: 860, size: 92 });
  fx.in(tl, flips20, cue('c6:twenty') - 0.15); fx.out(tl, flips20, cue('c7') - 0.15);
  lobe.lookTo(tl, c6, -0.7, -0.8); lobe.lookTo(tl, fill0, -0.9, -0.6, 1.2);

  // ------------------------------------------------------------ c7: five tails in a row; 3 in 4
  const c7 = cue('c7');
  for (let i = 4; i <= 8; i++) {
    const at = c7 - 0.1 + (i - 4) * 0.09;
    tl.to(boxes[i], { backgroundColor: C.sun, duration: 0.18 }, at); tl.to(lets[i], { color: C.ink, duration: 0.18 }, at);
    tl.to(boxes[i], { y: '-=14', duration: 0.14, ease: 'power2.out', yoyo: true, repeat: 1 }, at);
  }
  ctx.sfx('rise', c7 - 0.2, { gain: 0.35 }); ctx.sfx('ding', cue('c7:row'), { gain: 0.45 });
  const brk = svgLayer(world);
  const bx0 = GX(4) - BS / 2 + 6, bx1 = GX(8) + BS / 2 - 6, by = GY(0) + BS / 2 + 18;
  const bp = svg('path', { d: `M${bx0} ${by - 8} L${bx0} ${by} L${bx1} ${by} L${bx1} ${by - 8}`, stroke: C.sun, 'stroke-width': 7, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  brk.appendChild(bp); fx.draw(tl, bp, c7 + 0.25, 0.35);
  const five = keyPhrase(world, '*Five* in a row', { x: 960, y: 860, size: 96 });
  fx.in(tl, five, c7 - 0.05); fx.out(tl, five, cue('c7:Real') - 0.15);
  const allTime = keyPhrase(world, 'All the *time*', { x: 960, y: 860, size: 96 });
  fx.in(tl, allTime, cue('c7:all') - 0.15); fx.out(tl, allTime, cue('c7:In#2') - 0.2);
  lobe.lookTo(tl, c7, -0.8, -0.8); lobe.surprise(tl, cue('c7:Real') - 0.05, 0.7);
  // four sets of twenty flips; three of them hold a streak of four or more
  const sOut = cue('c7:In#2') - 0.25;
  boxes.forEach((b, i) => tl.to(b, { autoAlpha: 0, y: '+=30', duration: 0.25, ease: 'power2.in' }, sOut + (i % 10) * 0.012));
  fx.out(tl, small, sOut); fx.out(tl, realLab, sOut); tl.to(brk, { autoAlpha: 0, duration: 0.2 }, sOut);
  const SETS = ['HTTHHHHTHTTHTHHTTHTH', 'THTTHTHHTTTTTHHTHTTH', 'HTTHTHHHTHTTHTTHHTHT', 'TTHTHHTHHHHTTHTHTTHH'].map((s) => s.split(''));
  const sets = SETS.map((seq, k) => {
    const cx = 960 + (k - 1.5) * 420, cy = 450;
    const c = card(world, { x: cx, y: cy, w: 370, h: 190, fill: C.ink3, rim: 'rgba(120,140,255,.35)', radius: 28 });
    const cells = seq.map((v, i) => { const d = el('div', 'abs', { left: (13 + (i % 10) * 35) + 'px', top: (50 + Math.floor(i / 10) * 50) + 'px', width: '30px', height: '42px', borderRadius: '8px', background: v === 'H' ? C.paper : '#5B6496' }); c.appendChild(d); return d; });
    const long = runs(seq).filter(([a, b]) => b - a >= 3);
    fx.in(tl, c, cue('c7:twenty') - 0.15 + k * 0.1, { dur: 0.35 }); ctx.sfx('pop', cue('c7:twenty') - 0.1 + k * 0.1, { gain: 0.35, pitch: k * 2 });
    return { c, cells, long };
  });
  const four4 = label(world, '4 or more in a row', { x: 960, y: 262, size: 60, color: C.cyan, cls: 't-display' });
  fx.in(tl, four4, cue('c7:streak') - 0.15);
  sets.forEach((s, k) => s.long.forEach(([a, b]) => { for (let i = a; i <= b; i++) tl.to(s.cells[i], { background: C.sun, y: -6, duration: 0.2 }, cue('c7:four') - 0.05 + k * 0.12 + (i - a) * 0.04); }));
  ctx.sfx('shimmer', cue('c7:four') - 0.05, { gain: 0.35 });
  const lit = sets.filter((s) => s.long.length), unlit = sets.filter((s) => !s.long.length);
  const ok = svgLayer(world);
  lit.forEach((s, j) => {
    const k = sets.indexOf(s); const cx = 960 + (k - 1.5) * 420;
    const rr = svg('rect', { x: cx - 195, y: 345, width: 390, height: 210, rx: 34, fill: 'none', stroke: C.sun, 'stroke-width': 7 }); ok.appendChild(rr);
    fx.draw(tl, rr, cue('c7:three') - 0.1 + j * 0.14, 0.35);
  });
  unlit.forEach((s) => tl.to(s.c, { opacity: 0.4, duration: 0.3 }, cue('c7:three')));
  const three4 = keyPhrase(world, '*3* in 4', { x: 960, y: 750, size: 140 });
  fx.in(tl, three4, cue('c7:three') - 0.1); ctx.sfx('ding', cue('c7:three'), { gain: 0.45, pitch: 2 });
  lobe.lookTo(tl, cue('c7:twenty'), -0.9, -0.7); lobe.lookTo(tl, cue('c7:three'), -0.8, -0.2);
  const s8 = cue('c8') - 0.3;
  sets.forEach((s, k) => fx.out(tl, s.c, s8 + k * 0.04)); fx.out(tl, four4, s8); fx.out(tl, three4, s8); tl.to(ok, { autoAlpha: 0, duration: 0.2 }, s8);

  // ------------------------------------------------------------ c8-c9: people switch too often
  const RX = (i) => 160 + i * 67, RS = 60, HY = 450, CY = 700;
  const mkRow = (seq, y, color, at) => seq.map((v, i) => {
    const b = box(world, { x: RX(i), y, s: RS, r: 14 }); const t = b.text(v, C.paper, 0.78); gsap.set(t, { autoAlpha: 1 });
    fx.in(tl, b, at + i * 0.025, { dur: 0.28, y: 12 }); return b;
  });
  const people = el('div', 't-display abs', { left: '130px', top: (HY - 112) + 'px', fontSize: '60px', color: C.coral, whiteSpace: 'nowrap' }, 'People'); world.appendChild(people);
  const realT = el('div', 't-display abs', { left: '130px', top: (CY - 112) + 'px', fontSize: '60px', color: C.cyan, whiteSpace: 'nowrap' }, 'Real coin'); world.appendChild(realT);
  const hRow = mkRow(HUMAN, HY, C.coral, cue('c8:people') - 0.15);
  fx.in(tl, people, cue('c8:people') - 0.2);
  const rRow = mkRow(REAL, CY, C.cyan, cue('c8:random') - 0.1);
  fx.in(tl, realT, cue('c8:random') - 0.15);
  ctx.sfx('swish', cue('c8:people') - 0.15, { gain: 0.4 }); ctx.sfx('swish', cue('c8:random') - 0.1, { gain: 0.4, pitch: 3 });
  tl.to(lobe, { x: 1745, y: 905, scale: 0.45, duration: 0.5, ease: 'power3.inOut' }, cue('c8') - 0.3);
  lobe.lookTo(tl, cue('c8:people'), -0.9, -0.5); lobe.lookTo(tl, cue('c8:random'), -0.9, -0.1);
  // the real run of five lights up; the human rows have none
  for (let i = 4; i <= 8; i++) { const at = cue('c8:streaks') - 0.1 + (i - 4) * 0.06; tl.to(rRow[i], { backgroundColor: C.sun, duration: 0.2 }, at); tl.to(rRow[i].lastChild, { color: C.ink, duration: 0.2 }, at); }
  const avoid = keyPhrase(world, 'Avoid *streaks*', { x: 900, y: 880, size: 92 });
  fx.in(tl, avoid, cue('c8:avoid') - 0.15); fx.out(tl, avoid, cue('c8:So') - 0.15);
  const patQ = label(world, 'Pattern?', { x: (RX(4) + RX(8)) / 2, y: CY - 78, size: 56, color: C.coral, cls: 't-display' });
  fx.in(tl, patQ, cue('c8:pattern') - 0.2); ctx.sfx('pop', cue('c8:pattern') - 0.15, { gain: 0.4 });
  lobe.lookTo(tl, cue('c8:Streaks#2'), -0.9, 0.1);
  // switch markers: a small arc under every change of side
  const marks = svgLayer(world);
  const arcs = (seq, y, color, at) => { let n = 0; for (let i = 0; i < seq.length - 1; i++) if (seq[i] !== seq[i + 1]) {
    const x1 = RX(i) + 4, x2 = RX(i + 1) - 4; const p = svg('path', { d: `M${x1} ${y} Q${(x1 + x2) / 2} ${y + 30} ${x2} ${y}`, stroke: color, 'stroke-width': 6, fill: 'none', 'stroke-linecap': 'round' });
    marks.appendChild(p); fx.draw(tl, p, at + n * 0.05, 0.2); n++; } };
  arcs(HUMAN, HY + RS / 2 + 10, C.coral, cue('c8:switch') - 0.1);
  arcs(REAL, CY + RS / 2 + 10, C.cyan, cue('c8:switch') + 0.35);
  ctx.sfx('tick', cue('c8:switch') - 0.1, { gain: 0.35 }); ctx.sfx('tick', cue('c8:switch') + 0.2, { gain: 0.3, pitch: 2 }); ctx.sfx('tick', cue('c8:switch') + 0.5, { gain: 0.3, pitch: 4 });
  const often = keyPhrase(world, 'Switch too *often*', { x: 900, y: 880, size: 92 });
  fx.in(tl, often, cue('c8:switch') - 0.15); fx.out(tl, often, cue('c9:judge') - 0.2);
  fx.out(tl, patQ, cue('c9') - 0.1);
  // c9: in studies (a few judges), the most random-looking: 2 in 3; the real coin: 1 in 2
  const judges = [0, 1, 2].map((j) => { const f = figure(world, { x: 380 + j * 62, y: HY - 82, size: 62, color: j === 1 ? C.paper : '#CFC9BC' }); gsap.set(f, { autoAlpha: 0 }); fx.in(tl, f, cue('c9:studies') - 0.1 + j * 0.08, { dur: 0.3 }); return f; });
  ctx.sfx('pop', cue('c9:studies'), { gain: 0.35 });
  hRow.forEach((b, i) => tl.to(b, { y: '-=12', duration: 0.14, ease: 'power2.out', yoyo: true, repeat: 1 }, cue('c9:judge') + i * 0.04));
  const judged = keyPhrase(world, 'Judged most *random*', { x: 900, y: 880, size: 92 });
  fx.in(tl, judged, cue('c9:judge') - 0.15); fx.out(tl, judged, cue('c9:A') - 0.2);
  const rate = (y, num, color) => {
    const n = el('div', 'abs', { width: '330px', textAlign: 'center' });
    n.append(el('div', 't-mono', { fontSize: '48px', letterSpacing: '.14em', color: C.cyan }, 'SWITCH'), el('div', 't-display', { fontSize: '100px', color, whiteSpace: 'nowrap', marginTop: '4px' }, num));
    world.appendChild(n); place(n, 1650, y); return n;
  };
  const r23 = rate(HY, '2 in 3', C.coral), r12 = rate(CY, '1 in 2', C.cyan);
  fx.in(tl, r23, cue('c9:two') - 0.15); ctx.sfx('thud', cue('c9:two'), { gain: 0.45 });
  fx.in(tl, r12, cue('c9:half') - 0.15); ctx.sfx('ding', cue('c9:half'), { gain: 0.45 });
  const half = keyPhrase(world, 'Half the *time*', { x: 900, y: 880, size: 92 });
  fx.in(tl, half, cue('c9:switches') - 0.1); fx.out(tl, half, cue('c10') - 0.3);
  lobe.lookTo(tl, cue('c9:two'), 0.2, -0.9); lobe.lookTo(tl, cue('c9:half'), 0.2, -0.4);
  const o10 = cue('c10') - 0.35;
  [...hRow, ...rRow].forEach((b, i) => tl.to(b, { autoAlpha: 0, duration: 0.2 }, o10 + (i % 20) * 0.008));
  [people, realT, r23, r12, ...judges].forEach((n) => fx.out(tl, n, o10)); tl.to(marks, { autoAlpha: 0, duration: 0.2 }, o10);

  // ------------------------------------------------------------ c10: a pattern detector
  const c10 = cue('c10');
  tl.to(lobe, { x: 520, y: 450, scale: 1, duration: 0.7, ease: 'power3.inOut' }, c10 - 0.35);
  const scan = svgLayer(world);
  const sweep = [0, 1, 2].map(() => { const c = svg('circle', { cx: 520, cy: 440, r: 200, fill: 'none', stroke: C.sun, 'stroke-width': 8, opacity: 0 }); scan.appendChild(c); return c; });
  sweep.forEach((c, k) => tl.fromTo(c, { attr: { r: 210 }, opacity: 0.85 }, { attr: { r: 420 }, opacity: 0, duration: 1.0, ease: 'power2.out', immediateRender: false }, cue('c10:pattern') - 0.1 + k * 0.28));
  ctx.sfx('shimmer', cue('c10:pattern') - 0.1, { gain: 0.4 });
  const det = keyPhrase(world, 'Pattern *detector*', { x: 960, y: 870, size: 96 });
  fx.in(tl, det, cue('c10:pattern') - 0.15); fx.out(tl, det, cue('c10:notice') - 0.2);
  // a streak, scanned and locked
  const streak = [0, 1, 2, 3, 4].map((i) => { const b = box(world, { x: 1080 + i * 108, y: 330, s: 92, r: 20 }); gsap.set(b, { backgroundColor: C.sun }); const t = b.text('T', C.ink, 0.66); gsap.set(t, { autoAlpha: 1 }); fx.in(tl, b, cue('c10:notice') - 0.2 + i * 0.07, { dur: 0.3 }); return b; });
  const lens = svg('circle', { cx: 0, cy: 330, r: 70, fill: 'rgba(255,210,63,.10)', stroke: C.sun, 'stroke-width': 9 }); scan.appendChild(lens);
  gsap.set(lens, { autoAlpha: 0, attr: { cx: 1000 } });
  const lockAt = cue('c10:streaks') + 0.05;
  tl.to(lens, { autoAlpha: 1, duration: 0.15 }, cue('c10:notice'));
  tl.fromTo(lens, { attr: { cx: 1000 } }, { attr: { cx: 1512 }, duration: lockAt - cue('c10:notice') - 0.05, ease: 'power1.inOut', immediateRender: false }, cue('c10:notice'));
  const lock = svg('rect', { x: 1010, y: 266, width: 572, height: 128, rx: 30, fill: 'none', stroke: C.sun, 'stroke-width': 9 }); scan.appendChild(lock);
  tl.to(lens, { autoAlpha: 0, duration: 0.15 }, lockAt); fx.draw(tl, lock, lockAt, 0.35); ctx.sfx('ding', lockAt + 0.1, { gain: 0.45 });
  lobe.lookTo(tl, cue('c10:notice'), 0.8, -0.5); tl.to(lobe.state, { dx: 1, duration: 0.6, onUpdate: lobe.apply }, cue('c10:notice') + 0.2);
  lobe.squint(tl, lockAt, 0.5, 0.35);
  // in the real world: footprints in a row, clouds before rain
  const world2 = svgLayer(world); gsap.set(world2, { autoAlpha: 1 });
  const prints = [];
  for (let i = 0; i < 6; i++) {
    const x = 1030 + i * 56, y = 640 - i * 22 + (i % 2 ? 18 : -18);
    const g = svg('g', { transform: `translate(${x} ${y}) rotate(-22)` }, [svg('ellipse', { cx: 0, cy: 4, rx: 15, ry: 24, fill: '#CFC9BC' }), svg('ellipse', { cx: 0, cy: 0, rx: 15, ry: 24, fill: C.paper }), svg('circle', { cx: 0, cy: 30, r: 9, fill: C.paper })]);
    world2.appendChild(g); prints.push(g); gsap.set(g, { opacity: 0 });
    tl.to(g, { opacity: 1, duration: 0.15 }, cue('c10:real') - 0.1 + i * 0.12);
  }
  ctx.sfx('tick', cue('c10:real'), { gain: 0.3 }); ctx.sfx('tick', cue('c10:real') + 0.24, { gain: 0.3, pitch: 2 }); ctx.sfx('tick', cue('c10:real') + 0.48, { gain: 0.3, pitch: 4 });
  const cloud = (x, y, s, fill) => svg('g', { transform: `translate(${x} ${y}) scale(${s})` }, [svg('ellipse', { cx: 4, cy: 8, rx: 62, ry: 26, fill: 'rgba(2,4,14,.35)' }), svg('path', { d: 'M-60 10 C-66 -14 -40 -26 -24 -16 C-18 -42 22 -44 30 -18 C50 -26 70 -8 60 10 Z', fill })]);
  const clouds = [cloud(1440, 520, 0.8, '#CFC9BC'), cloud(1560, 500, 0.95, C.mute), cloud(1690, 480, 1.1, '#5B6496')];
  clouds.forEach((c, i) => { world2.appendChild(c); gsap.set(c, { opacity: 0 }); tl.to(c, { opacity: 1, duration: 0.2 }, cue('c10:world') - 0.05 + i * 0.16); });
  const drops = []; const R = ctx.rng('drops');
  for (let i = 0; i < 9; i++) { const d = svg('path', { d: 'M0 -12 C5 -2 8 3 8 7 A8 8 0 0 1 -8 7 C-8 3 -5 -2 0 -12 Z', fill: C.cyan, opacity: 0 }); world2.appendChild(d); drops.push({ d, x: 1640 + (i % 5) * 26 - 10 + R() * 8, ph: R() }); }
  const rain0 = cue('c10:streak') - 0.1, rainOff = cue('c11') - 0.25;
  ctx.onFrame((t) => {
    for (const { d, x, ph } of drops) {
      if (t < rain0 || t > rainOff + 0.3) { d.setAttribute('opacity', 0); continue; }
      const u = ((t - rain0) * 1.4 + ph) % 1; const y = 530 + u * 150;
      d.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`); d.setAttribute('opacity', (Math.min(1, (t - rain0) * 3) * (1 - u) * 0.95).toFixed(3));
    }
  });
  ctx.sfx('drop', rain0 + 0.1, { gain: 0.35 });
  const means = keyPhrase(world, 'Means *something*', { x: 960, y: 870, size: 96 });
  fx.in(tl, means, cue('c10:means') - 0.15); fx.out(tl, means, cue('c11') - 0.25);
  lobe.lookTo(tl, cue('c10:real'), 0.9, 0.5);
  [...streak].forEach((b) => fx.out(tl, b, rainOff)); tl.to(lock, { opacity: 0, duration: 0.2 }, rainOff); tl.to(world2, { autoAlpha: 0, duration: 0.25 }, rainOff);

  // ------------------------------------------------------------ c11: its picture of random. Mixed. Even. Fair.
  const c11 = cue('c11');
  tl.to(lobe, { x: 330, y: 640, scale: 0.68, duration: 0.6, ease: 'power3.inOut' }, c11 - 0.25);
  const bub = svgLayer(world);
  const bdots = [[470, 520, 14], [530, 470, 20], [605, 420, 26]].map(([x, y, r]) => { const c = svg('circle', { cx: x, cy: y, r, fill: C.ink3 }); bub.appendChild(c); return c; });
  bdots.forEach((c, i) => { gsap.set(c, { opacity: 0 }); tl.to(c, { opacity: 1, duration: 0.15 }, cue('c11:picture') - 0.3 + i * 0.08); });
  const frame = card(world, { x: 1160, y: 400, w: 980, h: 360, fill: C.ink3, rim: 'rgba(120,140,255,.35)' });
  frame.appendChild(el('div', 't-mono abs', { left: '46px', top: '30px', fontSize: '48px', letterSpacing: '.16em', color: C.cyan }, 'RANDOM'));
  fx.in(tl, frame, cue('c11:picture') - 0.15, { from: 0.85 }); ctx.sfx('swish', cue('c11:picture') - 0.15, { gain: 0.4 });
  const PX = (i) => 1160 - 490 + 98 + (i % 10) * 87, PY = (i) => 400 - 180 + 160 + Math.floor(i / 10) * 92;
  const pic = HUMAN.map((v, i) => {
    const b = box(world, { x: PX(i), y: PY(i), s: 76, r: 18 }); const a = b.text(v, C.paper, 0.72); gsap.set(a, { autoAlpha: 1 });
    const alt = i % 2 ? 'T' : 'H'; const nb = b.text(i >= 16 ? '?' : alt, i >= 16 ? C.mute : C.paper, 0.72); const pr = b.text(alt, C.ink, 0.72);
    fx.in(tl, b, cue('c11:random') - 0.2 + (i % 10) * 0.03 + Math.floor(i / 10) * 0.06, { dur: 0.28, y: 10 });
    return { b, a, nb, pr, alt, same: v === alt && i < 16 };
  });
  ctx.sfx('pop', cue('c11:random') - 0.1, { gain: 0.35 }); ctx.sfx('pop', cue('c11:random') + 0.15, { gain: 0.3, pitch: 3 });
  const mef = headline(world, 'Mixed. Even. *Fair.*', { x: 1160, y: 730, size: 130, width: 1300 });
  gsap.set(mef, { autoAlpha: 1 }); gsap.set(mef.words, { autoAlpha: 0 });
  ['Mixed', 'Even', 'Fair'].forEach((w, i) => { const at = cue('c11:' + w) - 0.12; tl.fromTo(mef.words[i], { autoAlpha: 0, y: 40, scale: 0.8 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.34, ease: 'back.out(1.6)', immediateRender: false }, at); ctx.sfx('pop', at + 0.05, { gain: 0.4, pitch: i * 2 }); });
  lobe.lookTo(tl, cue('c11:picture'), 0.9, -0.7); lobe.lookTo(tl, cue('c11:Mixed'), 0.9, 0.1);
  fx.out(tl, mef, cue('c12:just') - 0.25);

  // ------------------------------------------------------------ c12: that picture is just another pattern; patterns can be predicted
  const mor = cue('c12:just') - 0.05;
  pic.forEach((p, i) => {
    if (p.same) return;
    const at = mor + (i % 10) * 0.035 + Math.floor(i / 10) * 0.05;
    tl.to(p.b, { scaleY: 0, duration: 0.11, ease: 'power2.in' }, at);
    tl.set(p.a, { autoAlpha: 0 }, at + 0.11); tl.set(p.nb, { autoAlpha: 1 }, at + 0.11);
    if (i >= 16) tl.set(p.b, { backgroundColor: C.ink2 }, at + 0.11);
    tl.to(p.b, { scaleY: 1, duration: 0.14, ease: 'power2.out' }, at + 0.11);
  });
  ctx.sfx('swish', mor, { gain: 0.4 });
  const rhythm = svgLayer(world);
  for (let i = 0; i < 16; i += 2) { const r0 = Math.floor(i / 10); const x1 = PX(i) - 34, x2 = PX(i + 1) + 34, y = PY(i) + 46;
    const p = svg('path', { d: `M${x1} ${y} L${x2} ${y}`, stroke: C.coral, 'stroke-width': 6, 'stroke-linecap': 'round' }); rhythm.appendChild(p); fx.draw(tl, p, cue('c12:pattern') - 0.1 + (i / 2) * 0.06, 0.18); }
  const another = keyPhrase(world, 'Just another *pattern*', { x: 1160, y: 760, size: 96 });
  fx.in(tl, another, cue('c12:another') - 0.15); fx.out(tl, another, cue('c12:Patterns') - 0.2);
  // predicted: the four question marks fill in
  pic.slice(16).forEach((p, j) => {
    const at = cue('c12:predicted') - 0.25 + j * 0.13;
    tl.to(p.b, { backgroundColor: C.sun, duration: 0.18 }, at); tl.set(p.nb, { autoAlpha: 0 }, at); tl.set(p.pr, { autoAlpha: 1 }, at);
    tl.fromTo(p.pr, { scale: 1.5 }, { scale: 1, duration: 0.22, ease: 'back.out(2)', immediateRender: false }, at);
  });
  ctx.sfx('ding', cue('c12:predicted') - 0.2, { gain: 0.4 }); ctx.sfx('ding', cue('c12:predicted') + 0.15, { gain: 0.35, pitch: 4 });
  const pred = keyPhrase(world, 'Can be *predicted*', { x: 1160, y: 760, size: 96 });
  fx.in(tl, pred, cue('c12:Patterns') - 0.1); fx.out(tl, pred, cue('c13') - 0.25);
  lobe.lookTo(tl, cue('c12:just'), 0.9, -0.6); lobe.squint(tl, cue('c12:Patterns'), 0.9, 0.42);
  const o13 = cue('c13') - 0.3;
  fx.out(tl, frame, o13); pic.forEach((p) => tl.to(p.b, { autoAlpha: 0, duration: 0.2 }, o13)); tl.to([bub, rhythm], { autoAlpha: 0, duration: 0.2 }, o13);

  // ------------------------------------------------------------ c13: that's three reads; check your score
  tl.to(lobe, { x: 960, y: 470, scale: 0.95, duration: 0.6, ease: 'power3.inOut' }, o13);
  lobe.lookTo(tl, cue('c13:three'), 0.9, -0.9);
  const reads3 = keyPhrase(world, "That's *3* reads", { x: 960, y: 840, size: 100 });
  fx.in(tl, reads3, cue('c13') - 0.05); fx.out(tl, reads3, cue('c13:Check') - 0.15);
  const pointer = svgLayer(world); const pa = arrow(pointer, 1230, 330, 1580, 150, { color: C.sun, width: 10, bend: -0.2 });
  fx.draw(tl, pa.path, cue('c13:three') - 0.1, 0.35); fx.draw(tl, pa.head, cue('c13:three') + 0.2, 0.12);
  tl.to(reads.dots.slice(0, 3), { scale: 1.45, duration: 0.18, ease: 'power2.out', yoyo: true, repeat: 1, stagger: 0.12 }, cue('c13:reads') - 0.05);
  tl.to(reads.dots.slice(0, 3), { scale: 1.3, duration: 0.18, ease: 'power2.out', yoyo: true, repeat: 1, stagger: 0.08 }, cue('c13:score') - 0.05);
  ctx.sfx('ding', cue('c13:reads') - 0.05, { gain: 0.45 });
  const score = keyPhrase(world, 'Check your *score*', { x: 960, y: 840, size: 100 });
  fx.in(tl, score, cue('c13:Check') - 0.1);
  lobe.blink(tl, cue('c13:score') + 0.3);
  cam.drift(tl, cue('c10'), ctx.dur - cue('c10'), 0.02);
}
