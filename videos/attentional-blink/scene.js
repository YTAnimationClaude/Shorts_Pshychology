// Attentional blink. Format "try-it".
// Storyboard (stage x 70–1010, y 290–1200; captions ~1300):
//  1 hook     frame 0: "YOUR BRAIN GOES BLIND RIGHT AFTER IT SPOTS SOMETHING"; a dark square box in the centre
//             holding one big yellow letter K (the thing to look at). Captions off.
//  2 rule     "CATCH BOTH YELLOW LETTERS" (captions off).
//  3 ready    "EYES ON THE CENTER": the box shows a small fixation cross (captions quiet).
//  4 stream   silent hold: 18 letters replace each other in the box at 10 per second (no blank frames, small
//             area); letters 8 (K) and 11 (M) are yellow, 0.3 s apart. Nothing else moves. Then a grey "?".
//  5 ask      "WHAT WERE THEY?" (captions off).
//  6 first    two answer slots under the box: 1ST = yellow K with a tick, 2ND = coral "?" (pulses on "never").
//  7 slow     "SLOWED DOWN": the stream replays at about 3 per second from two letters before K to one after M;
//             each letter drops into a film strip under the box as it shows.
//  8 there    a bracket from K to M in the strip, "0.3 S", rings on M (captions quiet).
//  9 name     box and strip go; kicker + "ATTENTIONAL BLINK" (captions off).
// 10 work     Lobe; a time-line panel: K at 0 s on an axis to 1 s.
// 11 lock     a coral "BRAIN BUSY" window grows over the first half second; Lobe squints.
// 12 gap      M drops in at 0.3 s inside the window and fades ("barely").
// 13 study    Lobe steps aside; "UP TO 50% MISSED" counts up.
// 14 apart    M slides to 1 s, outside the window, turns solid, "CAUGHT" tick; Lobe looks at it.
// 15 line     Lobe + "YOUR EYES SAW IT. / YOUR BRAIN WAS BUSY." (captions off).
// 16 loop     back to frame 0: the box with the yellow K, the hook headline.
import { background, headline, label, kicker, fx, canvas, panel, Lobe, place, C, svg, bigNumber } from '/engine/js/kit.js';

export const tail = 0.3;
export const thumbAt = 0;
export const thumb = { line: 'YOUR BRAIN\nGOES *BLIND*' };
export const captionPos = { y: 1300, yQuiet: 1292 };

const BX = 540, BY = 740, BS = 460;              // the letter box
const BLACK = '#04060F';
const SEQ = 'RTPXBNFKLSMVGCHYDJ'.split('');      // the stream
const T1 = 7, T2 = 10;                           // K and M: lag 3 = 0.3 s at 10 per second
const ITEM = 0.1;                                // seconds per letter in the stream
const R0 = 5, R1 = 11;                           // the slow replay: letters R0..R1
const DT = 0.36;                                 // seconds per letter in the replay
const SY = 1075, TW = 100, STEP = 112;           // film strip
const sx = (k) => BX - ((R1 - R0) * STEP) / 2 + k * STEP;

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx);
  const L = ctx.layer('main', 10);
  const over = canvas(ctx.layer('overlay', 20));

  // ---------------------------------------------------------- the box (frame 0)
  const box = document.createElement('div');
  Object.assign(box.style, { width: BS + 'px', height: BS + 'px', background: BLACK, border: `6px solid ${C.line}`, borderRadius: '40px', boxShadow: '0 0 0 18px rgba(84,104,255,.16)' });
  const glyph = document.createElement('div');
  glyph.className = 't-display';
  Object.assign(glyph.style, { width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '330px', lineHeight: '1', paddingTop: '18px', boxSizing: 'border-box', color: C.sun });
  glyph.textContent = 'K';
  box.appendChild(glyph);
  L.appendChild(box); place(box, BX, BY);

  const h0 = headline(L, 'YOUR BRAIN GOES *BLIND*\nRIGHT AFTER IT\nSPOTS SOMETHING', { y: 300, size: 82 });
  const h0x = gsap.getProperty(h0, 'x'), h0y = gsap.getProperty(h0, 'y');

  const swapHead = (from, to, at, opts = {}) => { fx.out(tl, from, at - 0.12); fx.words(tl, to, at, opts); };
  const H = (text, size = 96, y = 330) => { const h = headline(L, text, { y, size }); gsap.set(h, { autoAlpha: 0 }); return h; };

  // ---------------------------------------------------------- phase 2: the rule
  const h1 = H('CATCH *BOTH*\nYELLOW LETTERS', 92, 330);
  swapHead(h0, h1, cue('rule') - 0.1, { stagger: 0.08 });
  ctx.sfx('pop', cue('rule:both') - 0.05, { gain: 0.45 });

  // ---------------------------------------------------------- phase 3: ready
  const h2 = H('EYES ON THE *CENTER*', 84, 360);
  swapHead(h1, h2, cue('ready') - 0.1);
  ctx.sfx('tick', cue('ready:center') - 0.05, { gain: 0.45 });

  // ---------------------------------------------------------- phase 4/5: the stream, then the question
  const tS = cue('stream') + 0.25, tSe = tS + SEQ.length * ITEM;
  const h3 = H('WHAT WERE *THEY?*', 100, 340);
  swapHead(h2, h3, cue('ask') - 0.1);
  ctx.sfx('pop', cue('ask') - 0.05, { gain: 0.45 });

  // ---------------------------------------------------------- phase 6: the answer slots
  const tile = (ch, x, y, color, { w = TW, size = 76, bg = C.ink3 } = {}) => {
    const n = document.createElement('div');
    n.className = 't-display';
    Object.assign(n.style, { width: w + 'px', height: w + 'px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: size + 'px', lineHeight: '1', paddingTop: Math.round(size * 0.06) + 'px', boxSizing: 'border-box', color, background: bg, border: `4px solid ${C.line}`, borderRadius: Math.round(w * 0.2) + 'px' });
    n.textContent = ch;
    L.appendChild(n); place(n, x, y); return n;
  };
  const tF = cue('first');
  const AY = 1090;
  const a1 = tile('K', 400, AY, C.sun, { w: 130, size: 98 });
  const a2 = tile('?', 680, AY, C.coral, { w: 130, size: 98 });
  const l1 = label(L, '1ST', { x: 400, y: AY - 102, size: 30, color: C.cyan, cls: 'kicker' });
  const l2 = label(L, '2ND', { x: 680, y: AY - 102, size: 30, color: C.cyan, cls: 'kicker' });
  const ok1 = label(L, '✓', { x: 488, y: AY - 52, size: 64, color: C.sun, cls: 't-display' });
  gsap.set([a1, a2, l1, l2, ok1], { autoAlpha: 0 });
  fx.out(tl, h3, tF - 0.1);
  fx.in(tl, l1, tF - 0.05); fx.in(tl, a1, tF);
  fx.in(tl, ok1, cue('first:easy') - 0.05, { from: 0.4 });
  fx.in(tl, l2, cue('first:second') - 0.15); fx.in(tl, a2, cue('first:second') - 0.1);
  fx.pulse(tl, a2, cue('first:never') - 0.08, { scale: 1.15 });
  ctx.sfx('tick', cue('first:easy') - 0.05, { gain: 0.5 });
  ctx.sfx('pop', cue('first:second') - 0.1, { gain: 0.45, pitch: 0.9 });
  ctx.sfx('thud', cue('first:never') - 0.05, { gain: 0.7 });

  // ---------------------------------------------------------- phase 7: the slow replay into a film strip
  const tSl = cue('slow');
  const tR = cue('slow:down') + 0.2;
  for (const n of [a1, a2, l1, l2, ok1]) fx.out(tl, n, tSl - 0.15);
  const h4 = H('SLOWED *DOWN*', 104, 360);
  fx.words(tl, h4, tSl);
  ctx.sfx('swish', tSl - 0.1, { gain: 0.5, pitch: 0.8 });
  const strip = [];
  for (let k = 0; k <= R1 - R0; k++) {
    const i = R0 + k, yel = i === T1 || i === T2;
    const n = tile(SEQ[i], sx(k), SY, yel ? C.sun : C.paper);
    gsap.set(n, { autoAlpha: 0 });
    fx.in(tl, n, tR + k * DT + 0.05, { from: 0.6, y: -40, dur: 0.3 });
    ctx.sfx('tick', tR + k * DT, { gain: yel ? 0.55 : 0.25, pitch: yel ? 1.25 : 1 });
    strip.push(n);
  }
  const tRe = tR + (R1 - R0 + 1) * DT;

  // ---------------------------------------------------------- phase 8: right there
  const tTh = cue('there');
  const xK = sx(T1 - R0), xM = sx(T2 - R0), BRY = SY + TW / 2 + 26;
  const br = svg('path', { d: `M${xK} ${BRY - 14} L${xK} ${BRY} L${xM} ${BRY} L${xM} ${BRY - 14}`, fill: 'none', stroke: C.cyan, 'stroke-width': 7, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  over.appendChild(br);
  const brl = label(L, '0.3 S', { x: (xK + xM) / 2, y: BRY + 40, size: 40, color: C.cyan, cls: 't-display' });
  gsap.set(brl, { autoAlpha: 0 });
  fx.draw(tl, br, tTh - 0.05, 0.45);
  fx.in(tl, brl, tTh + 0.2);
  const rg = [0, 1].map(() => { const c = svg('circle', { cx: xM, cy: SY, r: 60, fill: 'none', stroke: C.sun, 'stroke-width': 7, opacity: 0 }); over.appendChild(c); return c; });
  rg.forEach((c, i) => tl.fromTo(c, { attr: { r: 64 }, opacity: 0.95 }, { attr: { r: 120 }, opacity: 0, duration: 0.6, ease: 'power2.out', immediateRender: false }, cue('there:second') - 0.1 + i * 0.15));
  fx.pulse(tl, strip[T2 - R0], cue('there:second') - 0.1, { scale: 1.18 });
  const h5 = H('RIGHT *THERE*', 104, 360);
  swapHead(h4, h5, tTh);
  ctx.sfx('ding', cue('there:second') - 0.05, { gain: 0.6 });

  // ---------------------------------------------------------- phase 9: the name
  const tN = cue('name');
  for (const n of [h5, brl, ...strip]) fx.out(tl, n, tN - 0.2);
  tl.to(br, { opacity: 0, duration: 0.2 }, tN - 0.2);
  tl.to(box, { autoAlpha: 0, scale: 0.6, duration: 0.3, ease: 'power2.in' }, tN - 0.22);
  ctx.sfx('whoosh', tN - 0.15, { gain: 0.65 });
  const k1 = kicker(L, 'IT HAS A NAME', { y: 600 });
  const hN = headline(L, 'ATTENTIONAL\n*BLINK*', { y: 780, size: 132 });
  gsap.set([k1, hN], { autoAlpha: 0 });
  fx.in(tl, k1, cue('name:called') - 0.1);
  fx.words(tl, hN, cue('name:attentional') - 0.1, { stagger: 0.16 });
  ctx.sfx('thud', cue('name:blink') - 0.05, { gain: 0.7 });

  // ---------------------------------------------------------- phase 10: the time line
  const tW = cue('work');
  fx.out(tl, k1, tW - 0.22); fx.out(tl, hN, tW - 0.22);
  const PY = 880, AXY = 990;
  const xt = (s) => 190 + 700 * s;
  const pan = panel(L, { x: 540, y: PY, w: 920, h: 440, radius: 40 });
  gsap.set(pan, { autoAlpha: 0 });
  fx.in(tl, pan, tW - 0.05);
  const axis = svg('g', { opacity: 0 });
  over.appendChild(axis);
  axis.appendChild(svg('line', { x1: xt(0) - 40, y1: AXY, x2: xt(1) + 50, y2: AXY, stroke: C.mute, 'stroke-width': 5, 'stroke-linecap': 'round' }));
  for (const s of [0, 0.5, 1]) axis.appendChild(svg('line', { x1: xt(s), y1: AXY - 14, x2: xt(s), y2: AXY + 14, stroke: C.mute, 'stroke-width': 5, 'stroke-linecap': 'round' }));
  tl.to(axis, { opacity: 1, duration: 0.25 }, tW + 0.1);
  const ticks = [['0 S', 0], ['0.5 S', 0.5], ['1 S', 1]].map(([t, s]) => label(L, t, { x: xt(s), y: AXY + 48, size: 30, color: C.mute, cls: 'kicker' }));
  gsap.set(ticks, { autoAlpha: 0 });
  ticks.forEach((n, i) => fx.in(tl, n, tW + 0.15 + i * 0.08));
  // the busy window (drawn before the tiles so they sit on top)
  const win = svg('rect', { x: xt(0), y: PY - 150, width: 0, height: 250, rx: 22, fill: 'rgba(255,90,78,.22)', stroke: C.coral, 'stroke-width': 4 });
  over.appendChild(win);
  gsap.set(win, { opacity: 0 });
  const kT = tile('K', xt(0), PY - 25, C.sun, { w: 120, size: 90 });
  gsap.set(kT, { autoAlpha: 0 });
  fx.in(tl, kT, cue('work:first') - 0.1);
  ctx.sfx('pop', cue('work:first') - 0.1, { gain: 0.5 });
  const lobe = Lobe(L, { x: 540, y: 480, size: 220 });
  gsap.set(lobe, { autoAlpha: 0 });
  lobe.idle(ctx);
  lobe.look(-0.7, 0.7);
  fx.in(tl, lobe, tW + 0.05, { from: 0.4 });
  fx.pulse(tl, kT, cue('work:work') - 0.08, { scale: 1.12 });

  // ---------------------------------------------------------- phase 11: locking it in
  const tLk = cue('lock');
  tl.to(win, { opacity: 1, duration: 0.15 }, cue('lock:half') - 0.15);
  tl.to(win, { attr: { width: xt(0.5) - xt(0) }, duration: 0.7, ease: 'power2.out' }, cue('lock:half') - 0.1);
  const busy = label(L, 'BRAIN BUSY', { x: (xt(0) + xt(0.5)) / 2 + 30, y: PY - 185, size: 44, color: C.ink, cls: 't-display' });
  Object.assign(busy.style, { background: C.coral, padding: '4px 24px 8px', borderRadius: '28px' });
  gsap.set(busy, { autoAlpha: 0 });
  fx.in(tl, busy, cue('lock:brain') - 0.1);
  lobe.squint(tl, cue('lock:brain') - 0.05, 1.4, 0.5);
  ctx.sfx('rise', cue('lock:half') - 0.15, { gain: 0.4 });
  ctx.sfx('pop', cue('lock:brain') - 0.1, { gain: 0.45 });
  fx.pulse(tl, kT, cue('lock:memory') - 0.08, { scale: 1.1 });

  // ---------------------------------------------------------- phase 12: anything new barely gets in
  const mT = tile('M', xt(0.3), PY - 25, C.sun, { w: 120, size: 90 });
  gsap.set(mT, { autoAlpha: 0 });
  fx.in(tl, mT, cue('gap:new') - 0.1, { y: -60 });
  tl.to(mT, { opacity: 0.22, duration: 0.45, ease: 'power2.out' }, cue('gap:barely') - 0.05);
  lobe.lookTo(tl, cue('gap:new') - 0.1, -0.2, 0.8, 0.25);
  ctx.sfx('pop', cue('gap:new') - 0.1, { gain: 0.45, pitch: 1.1 });
  ctx.sfx('drop', cue('gap:barely') - 0.05, { gain: 0.45 });

  // ---------------------------------------------------------- phase 13: the study
  const tSt = cue('study');
  tl.to(lobe, { x: 250, duration: 0.55, ease: ctx.EASE.move }, tSt - 0.1);
  lobe.lookTo(tl, tSt + 0.2, 1, 0, 0.25);
  const kU = kicker(L, 'UP TO', { x: 680, y: 370 });
  const big = bigNumber(L, { x: 680, y: 480, size: 170, to: 50, suffix: '%' });
  const lM = label(L, 'MISSED', { x: 680, y: 600, size: 52, color: C.coral, cls: 't-display' });
  gsap.set([kU, big, lM], { autoAlpha: 0 });
  fx.in(tl, kU, cue('study:missed') - 0.15);
  fx.in(tl, big, cue('study:missed') - 0.1);
  big.count(tl, cue('study:missed'), 1.0);
  fx.in(tl, lM, cue('study:half') - 0.1);
  ctx.sfx('thud', cue('study:half') - 0.05, { gain: 0.7 });

  // ---------------------------------------------------------- phase 14: a full second apart
  const tAp = cue('apart');
  for (const n of [kU, big, lM]) fx.out(tl, n, tAp - 0.15);
  tl.to(lobe, { x: 540, duration: 0.55, ease: ctx.EASE.move }, tAp - 0.1);
  tl.to(mT, { x: xt(1), duration: 0.7, ease: ctx.EASE.move }, cue('apart:full') - 0.15);
  tl.to(mT, { opacity: 1, duration: 0.3 }, cue('apart:second') - 0.05);
  lobe.lookTo(tl, cue('apart:full'), 0.8, 0.7, 0.4);
  const caught = label(L, 'CAUGHT ✓', { x: xt(1) - 20, y: PY - 185, size: 44, color: C.ink, cls: 't-display' });
  Object.assign(caught.style, { background: C.sun, padding: '4px 24px 8px', borderRadius: '28px' });
  gsap.set(caught, { autoAlpha: 0 });
  fx.in(tl, caught, cue('apart:both') - 0.1);
  lobe.surprise(tl, cue('apart:both'), 0.5);
  ctx.sfx('swish', cue('apart:full') - 0.15, { gain: 0.5 });
  ctx.sfx('ding', cue('apart:both') - 0.05, { gain: 0.6 });

  // ---------------------------------------------------------- phase 15: the line
  const tLn = cue('line');
  for (const n of [pan, kT, mT, busy, caught, ...ticks]) fx.out(tl, n, tLn - 0.22);
  tl.to([axis, win], { opacity: 0, duration: 0.2 }, tLn - 0.22);
  tl.to(lobe, { x: 540, y: 560, scale: 1.6, duration: 0.55, ease: ctx.EASE.move }, tLn - 0.2);
  lobe.lookTo(tl, tLn, 0, 0.7, 0.3);
  ctx.sfx('swish', tLn - 0.2, { gain: 0.55 });
  const hL1 = headline(L, 'YOUR EYES *SAW* IT.', { y: 860, size: 100 });
  const hL2 = headline(L, 'YOUR BRAIN\nWAS _BUSY._', { y: 1060, size: 112 });
  gsap.set([hL1, hL2], { autoAlpha: 0 });
  fx.words(tl, hL1, tLn, { stagger: 0.08 });
  fx.words(tl, hL2, cue('line:your#2') - 0.08, { stagger: 0.09 });
  ctx.sfx('thud', cue('line:busy') - 0.05, { gain: 0.85 });
  lobe.blink(tl, cue('line:busy') + 0.3);

  // ---------------------------------------------------------- loop back to frame 0
  const tLoop = cue('loop');
  for (const n of [hL1, hL2, lobe]) fx.out(tl, n, tLoop - 0.1);
  tl.set(box, { scale: 0.6 }, tLoop - 0.05);
  tl.to(box, { autoAlpha: 1, scale: 1, duration: 0.5, ease: 'power3.out' }, tLoop);
  tl.fromTo(h0, { autoAlpha: 0, scale: 0.9, x: h0x, y: h0y }, { autoAlpha: 1, scale: 1, x: h0x, y: h0y, duration: 0.35, immediateRender: false }, tLoop + 0.2);
  ctx.sfx('whoosh', tLoop - 0.05, { gain: 0.6 });

  // ---------------------------------------------------------- per-frame: what the box shows
  const tFix = cue('ready') - 0.05, tLoopBox = tLoop - 0.1;
  const show = (ch, color, size = 330) => {
    if (glyph.textContent !== ch) glyph.textContent = ch;
    glyph.style.color = color; glyph.style.fontSize = size + 'px';
  };
  ctx.onFrame((t) => {
    if (t < tFix || t >= tLoopBox) return show('K', C.sun);
    if (t < tS) return show('+', C.paper, 200);
    if (t < tSe) { const i = Math.floor((t - tS) / ITEM + 1e-6); return show(SEQ[i], i === T1 || i === T2 ? C.sun : C.paper); }
    if (t < tR) return show('?', C.mute);
    if (t < tRe) { const i = R0 + Math.floor((t - tR) / DT + 1e-6); return show(SEQ[i], i === T1 || i === T2 ? C.sun : C.paper); }
    return show(SEQ[R1], C.paper);
  });
}
