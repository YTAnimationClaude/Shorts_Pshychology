// The "Cambridge study" scrambled-words myth. Format "myth-or-real".
// Storyboard (stage x 70–1010, y 290–1200; captions ~1300):
//  1 hook     frame 0: headline "YOUR BRAIN DOESN'T CARE WHAT / ORDER LETTERS ARE IN"; a panel with the easy jumbled
//             sentence ("Yuor biran can raed tihs ..."); Lobe bottom-left looking at it. Pulse on "letters".
//  2 claim    headline swaps to "“A FAMOUS CAMBRIDGE STUDY”" (the meme's own claim, in quotes).
//  3 read     headline "READ IT FAST" (captions off); a sun underline runs word by word through the sentence (hold).
//  4 easy     a mint tick pops on the panel, ding; Lobe blinks.
//  5 guess    headline "REAL OR MYTH?"; countdown ring under the panel during the 1 s hold.
//  6 test     the sentence turns into the hard version (first two letters swapped), first letters flash coral;
//             headline "FIRST LETTERS MOVED" (captions off); the underline crawls, stalls and jumps back (hold).
//  7 hard     the panel shudders, a coral "HARDER" tag; Lobe squints.
//  8 verdict  the panel dims; MYTH stamp; Lobe widens.
//  9 origin   a card "CAMBRIDGE STUDY" with a document icon; a coral strike on "never".
// 10 meme     an envelope, then copies multiplying across the stage on "chain", "email", "viral".
// 11 study    an eye-tracking panel: three rows of word blocks, a sun fixation dot hopping quickly along them.
// 12 slowed   the blocks turn coral (jumbled), the dot hops slowly, grows, jumps back; "SLOWER" label.
// 13 middle   bars "MIDDLE LETTERS" 11 % on "11"; 14 first: "FIRST LETTERS" 36 % growing into "third".
// 15 why      Lobe moves up the middle; a big jumbled word "wrods" pops; on "guesses" rings and question marks.
// 16 fill     first and last letters turn sun, the sentence around the word fades in, the word settles into "words"
//             on "rest".
// 17 loop1    headline "THE ORDER MATTERS" (captions off); 18 loop2: back to frame 0.
import { background, headline, label, kicker, fx, canvas, ring, Lobe, stamp, panel, bars, place, C, svg, el, clamp } from '/engine/js/kit.js';

export const tail = 0.45;
export const thumbAt = 0;
export const thumb = { line: 'LETTER ORDER\nDOESN\'T *MATTER*' };
export const captionPos = { y: 1300, yQuiet: 1285 };

const EASY = 'Yuor biran can raed tihs eevn wehn the wrods are mxied up.'.split(' ');
const HARD = 'oyur rbain nca erad htis veen hwen hte rwods rae imxed pu.'.split(' ');
const PANEL_Y = 760;

// a sentence as word spans inside one block of body text, plus a sun underline that can sit under any word
function sentence(parent, words, { firstLetters = 0 } = {}) {
  const html = words.map((w) => {
    if (!firstLetters) return `<span class="sw">${w}</span>`;
    return `<span class="sw"><span class="fl">${w.slice(0, firstLetters)}</span>${w.slice(firstLetters)}</span>`;
  }).join(' ');
  const n = el('div', 't-body', { fontSize: '84px', width: '860px', textAlign: 'center', lineHeight: '1.34', color: C.paper, letterSpacing: '0' }, html);
  parent.appendChild(n); place(n, 540, PANEL_Y);
  const ul = el('div', '', { position: 'absolute', left: '0px', top: '0px', width: '0px', height: '9px', background: C.sun, borderRadius: '5px', opacity: 0 });
  n.appendChild(ul);
  n.spans = [...n.querySelectorAll('.sw')];
  n.fl = [...n.querySelectorAll('.fl')];
  n.box = n.spans.map((s) => ({ x: s.offsetLeft, y: s.offsetTop + s.offsetHeight - 6, w: s.offsetWidth }));
  // drive(t, schedule): schedule = [[t, wordIndex], ...] (sorted); the underline slides between words in 0.1 s
  n.drive = (t, sched, t0, t1) => {
    if (t < t0 || t > t1 || !sched.length) { ul.style.opacity = 0; return; }
    let k = 0;
    while (k + 1 < sched.length && sched[k + 1][0] <= t) k++;
    const cur = n.box[sched[k][1]], prev = n.box[sched[Math.max(0, k - 1)][1]];
    const p = k === 0 ? 1 : clamp((t - sched[k][0]) / 0.1);
    const e = p * p * (3 - 2 * p);
    const same = Math.abs(cur.y - prev.y) < 2;
    const x = same ? prev.x + (cur.x - prev.x) * e : cur.x, y = cur.y, w = same ? prev.w + (cur.w - prev.w) * e : cur.w;
    ul.style.left = x.toFixed(1) + 'px'; ul.style.top = y.toFixed(1) + 'px'; ul.style.width = w.toFixed(1) + 'px';
    ul.style.opacity = Math.min(1, (t - t0) / 0.12, (t1 - t) / 0.12).toFixed(2);
  };
  return n;
}

function box(parent, w, h, x, y) {
  const s = svg('svg', { width: w, height: h, viewBox: `${-w / 2} ${-h / 2} ${w} ${h}` });
  s.style.overflow = 'visible';
  parent.appendChild(s); place(s, x, y);
  return s;
}

function envelope(parent, x, y, s = 1) {
  const g = box(parent, 160, 120, x, y);
  g.appendChild(svg('rect', { x: -66, y: -46, width: 132, height: 92, rx: 12, fill: C.paper }));
  g.appendChild(svg('path', { d: 'M-60 -40 L0 8 L60 -40', fill: 'none', stroke: C.ink3, 'stroke-width': 9, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
  gsap.set(g, { scale: s });
  return g;
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  const END = ctx.dur + tail;
  background(ctx);
  const L = ctx.layer('main', 10);

  // ---------------------------------------------------------- 1 hook (frame 0)
  const pn = panel(L, { y: PANEL_Y, w: 940, h: 600 });
  const easy = sentence(L, EASY);
  const hard = sentence(L, HARD, { firstLetters: 2 });
  gsap.set(hard, { autoAlpha: 0 });
  const h1 = headline(L, 'YOUR BRAIN DOESN\'T CARE\nWHAT ORDER *LETTERS* ARE IN', { y: 262, size: 86, width: 1000 });
  const lobe = Lobe(L, { x: 150, y: 1130, size: 150 });
  lobe.idle(ctx, { amp: 5 });
  lobe.look(1, -0.5);
  fx.pulse(tl, h1.words[6], cue('hook:letters') - 0.1, { scale: 1.15 });
  tl.to(easy.spans, { color: C.sun, duration: 0.12, stagger: 0.03, yoyo: true, repeat: 1 }, cue('hook:order') - 0.05);
  ctx.sfx('pop', cue('hook:letters') - 0.1, { gain: 0.35 });

  // ---------------------------------------------------------- 2 claim: "a famous Cambridge study"
  const tC = cue('claim');
  fx.out(tl, h1, tC - 0.2);
  const hC = headline(L, '“A FAMOUS *CAMBRIDGE*\nSTUDY”', { y: 262, size: 86, width: 1000 });
  gsap.set(hC, { autoAlpha: 0 });
  fx.words(tl, hC, tC - 0.05, { stagger: 0.1 });
  ctx.sfx('whoosh', tC - 0.15, { gain: 0.5 });
  fx.pulse(tl, hC.words[2], cue('claim:Cambridge') + 0.05, { scale: 1.12 });
  lobe.lookTo(tl, tC, 0.6, -1, 0.2);

  // ---------------------------------------------------------- 3 read it fast (the underline runs through)
  const tR = cue('read');
  fx.out(tl, hC, tR - 0.2);
  const hR = headline(L, 'READ IT *FAST*', { y: 270, size: 110 });
  gsap.set(hR, { autoAlpha: 0 });
  fx.in(tl, hR, tR - 0.08);
  ctx.sfx('swish', tR - 0.1, { gain: 0.45 });
  tl.to(pn, { scale: 1.03, duration: 0.4, ease: 'power2.out' }, tR);
  const eT0 = cue('read:fast') + 0.05, eT1 = cue('readhold.end') - 0.1;
  const eSched = EASY.map((_, i) => [eT0 + (i * (eT1 - eT0 - 0.25)) / EASY.length, i]);
  lobe.lookTo(tl, tR, 0.9, -0.3, 0.2);

  // ---------------------------------------------------------- 4 easy, right?
  const tE = cue('easy');
  const tickG = box(L, 140, 140, 940, 470);
  tickG.appendChild(svg('circle', { cx: 0, cy: 0, r: 56, fill: C.mint }));
  tickG.appendChild(svg('path', { d: 'M-26 2 L-8 20 L28 -18', fill: 'none', stroke: C.ink, 'stroke-width': 14, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
  gsap.set(tickG, { autoAlpha: 0 });
  fx.in(tl, tickG, tE - 0.08);
  ctx.sfx('ding', tE - 0.05, { gain: 0.5 });
  lobe.blink(tl, tE + 0.1);
  tl.to(pn, { scale: 1, duration: 0.35, ease: 'power2.inOut' }, tE);

  // ---------------------------------------------------------- 5 real or myth?
  const tG = cue('guess');
  fx.out(tl, hR, tG - 0.2);
  fx.out(tl, tickG, tG - 0.2);
  const hG = headline(L, 'REAL OR *MYTH?*', { y: 270, size: 112 });
  gsap.set(hG, { autoAlpha: 0 });
  fx.words(tl, hG, tG - 0.06, { stagger: 0.12 });
  ctx.sfx('whoosh', tG - 0.1, { gain: 0.55 });
  const cd = box(L, 200, 200, 540, 1150);
  cd.appendChild(svg('circle', { cx: 0, cy: 0, r: 72, fill: C.ink2 }));
  const cdr = ring(cd, 0, 0, 54, { width: 11 });
  const qm = label(L, '?', { x: 540, y: 1154, size: 78, color: C.sun, cls: 't-display' });
  fx.in(tl, cd, tG + 0.05); fx.in(tl, qm, tG + 0.05);
  const tTh0 = cue('think'), tTh1 = cue('think.end');
  ctx.sfx('rise', tTh0, { gain: 0.42 });
  lobe.lookTo(tl, tG + 0.1, 1, 0.2, 0.25);

  // ---------------------------------------------------------- 6 test: the first letters moved
  const tT = cue('test');
  for (const n of [hG, cd, qm]) fx.out(tl, n, tT - 0.2);
  const hT = headline(L, 'FIRST LETTERS *MOVED*', { y: 270, size: 96, width: 1000 });
  gsap.set(hT, { autoAlpha: 0 });
  fx.words(tl, hT, cue('test:first') - 0.12, { stagger: 0.1 });
  const tSwap = cue('test:same') - 0.1;
  tl.to(easy, { autoAlpha: 0, duration: 0.2 }, tSwap);
  tl.to(hard, { autoAlpha: 1, duration: 0.2 }, tSwap + 0.05);
  ctx.sfx('wipe', tSwap, { gain: 0.45 });
  tl.fromTo(hard.fl, { color: C.coral }, { color: C.paper, duration: 0.5, immediateRender: false }, cue('test:moved') + 0.2);
  tl.set(hard.fl, { color: C.coral }, cue('test:first') - 0.1);
  ctx.sfx('pop', cue('test:first') - 0.1, { gain: 0.4, pitch: 3 });
  const hT0 = cue('test:moved') + 0.6, hT1 = cue('hard') - 0.05;
  const steps = [[0, 1.3], [1, 1.7], [2, 1.0], [1, 0.9], [2, 1.2], [3, 1.6], [4, 1.5], [5, 1.0]];
  const tot = steps.reduce((a, s) => a + s[1], 0);
  let acc = 0;
  const hSched = steps.map(([w, d]) => { const s = [hT0 + (acc / tot) * (hT1 - hT0), w]; acc += d; return s; });
  lobe.lookTo(tl, tT + 0.2, 0.9, -0.3, 0.2);
  lobe.squint(tl, hT0 + 0.8);

  ctx.onFrame((t) => {
    cdr.set((t - tTh0) / (tTh1 - tTh0));
    easy.drive(t, eSched, eT0, eT1);
    hard.drive(t, hSched, hT0, hT1);
  });

  // ---------------------------------------------------------- 7 much harder
  const tH = cue('hard');
  const shk = cue('hard:harder') - 0.1;
  tl.to([pn, hard], { x: '+=14', duration: 0.05, yoyo: true, repeat: 5, ease: 'sine.inOut' }, shk);
  ctx.sfx('brake', shk, { gain: 0.5 });
  const tag = label(L, 'HARDER', { x: 540, y: 1140, size: 72, color: C.coral, cls: 't-display' });
  gsap.set(tag, { autoAlpha: 0 });
  fx.in(tl, tag, shk);
  lobe.surprise(tl, tH + 0.2, 0.3);

  // ---------------------------------------------------------- 8 verdict: myth
  const tV = cue('verdict');
  fx.out(tl, hT, tV - 0.2); fx.out(tl, tag, tV - 0.2);
  tl.to([pn, hard], { autoAlpha: 0.25, duration: 0.25 }, tV - 0.1);
  const st = stamp(L, 'MYTH', { y: PANEL_Y, size: 200 });
  fx.stamp(tl, st, cue('verdict:myth') - 0.12);
  ctx.sfx('thud', cue('verdict:myth') - 0.02, { gain: 1 });
  lobe.surprise(tl, cue('verdict:myth'), 0.5);

  // ---------------------------------------------------------- 9 origin: there was never a Cambridge study
  const tO = cue('origin');
  fx.out(tl, st, tO - 0.22);
  tl.to([pn, hard], { autoAlpha: 0, duration: 0.2 }, tO - 0.22);
  ctx.sfx('whoosh', tO - 0.2, { gain: 0.5 });
  const card = panel(L, { y: 700, w: 760, h: 470 });
  gsap.set(card, { autoAlpha: 0 });
  fx.in(tl, card, tO - 0.05);
  const doc = box(L, 160, 200, 540, 580);
  doc.appendChild(svg('path', { d: 'M-56 -76 H26 L56 -46 V76 H-56 Z', fill: C.paper }));
  doc.appendChild(svg('path', { d: 'M26 -76 V-46 H56', fill: C.mute }));
  [-30, -6, 18, 42].forEach((y, i) => doc.appendChild(svg('rect', { x: -36, y, width: i === 3 ? 44 : 72, height: 9, rx: 4, fill: C.ink3 })));
  gsap.set(doc, { autoAlpha: 0 });
  fx.in(tl, doc, tO + 0.05);
  const cam = headline(L, 'CAMBRIDGE STUDY', { y: 800, size: 92, width: 900 });
  gsap.set(cam, { autoAlpha: 0 });
  fx.in(tl, cam, cue('origin:Cambridge') - 0.15);
  const strikeC = canvas(L);
  const strike = svg('line', { x1: 170, y1: 790, x2: 910, y2: 810, stroke: C.coral, 'stroke-width': 20, 'stroke-linecap': 'round' });
  strikeC.appendChild(strike);
  fx.draw(tl, strike, cue('origin:study') - 0.05, 0.3);
  ctx.sfx('thud', cue('origin:study') + 0.1, { gain: 0.6 });
  tl.to(doc, { autoAlpha: 0.35, duration: 0.2 }, cue('origin:never') - 0.1);
  lobe.lookTo(tl, tO, 1, -0.6, 0.25);
  lobe.squint(tl, cue('origin:never'));

  // ---------------------------------------------------------- 10 meme: a chain email that went viral
  const tM = cue('meme');
  for (const n of [card, doc, cam, strikeC]) fx.out(tl, n, tM - 0.2);
  const env = [];
  const GX = [215, 375, 540, 705, 865], GY = [450, 610, 770, 930, 1090];
  const order = [];
  for (const y of GY) for (const x of GX) order.push([x, y]);
  // the first envelope sits in the middle; the rest spread out from it
  order.sort((a, b) => Math.hypot(a[0] - 540, a[1] - 770) - Math.hypot(b[0] - 540, b[1] - 770));
  order.forEach(([x, y], i) => {
    if (x < 300 && y > 1000) return; // keep Lobe's corner clear
    const g = envelope(L, x, y, i === 0 ? 1.4 : 0.9);
    gsap.set(g, { autoAlpha: 0 });
    env.push(g);
  });
  const tChain = cue('meme:chain') - 0.12, tMail = cue('meme:email') - 0.1, tVir = cue('meme:viral') - 0.15;
  fx.in(tl, env[0], tChain);
  ctx.sfx('pop', tChain, { gain: 0.45 });
  env.slice(1, 5).forEach((g, i) => fx.in(tl, g, tMail + i * 0.05, { dur: 0.3 }));
  ctx.sfx('pop', tMail, { gain: 0.42, pitch: 2 });
  env.slice(5).forEach((g, i) => fx.in(tl, g, tVir + i * 0.025, { dur: 0.28 }));
  ctx.sfx('shimmer', tVir, { gain: 0.45 });
  lobe.lookTo(tl, tVir, 0.4, -1, 0.25);

  // ---------------------------------------------------------- 11 study: eye tracking, normal reading
  const tS = cue('study');
  tl.to(env, { autoAlpha: 0, scale: 0.6, duration: 0.22, ease: 'power2.in', stagger: 0.008 }, tS - 0.25);
  ctx.sfx('whoosh', tS - 0.2, { gain: 0.45 });
  const ep = panel(L, { y: 730, w: 930, h: 560 });
  gsap.set(ep, { autoAlpha: 0 });
  fx.in(tl, ep, tS - 0.05);
  const kE = kicker(L, 'EYE TRACKING', { y: 395 });
  gsap.set(kE, { autoAlpha: 0 });
  fx.in(tl, kE, cue('study:eyes') - 0.15);
  const eg = canvas(L);
  gsap.set(eg, { autoAlpha: 0 });
  tl.to(eg, { autoAlpha: 1, duration: 0.2 }, tS + 0.05);
  const rnd = ctx.rng(11);
  const ROWS = [570, 700, 830, 960];
  const blocks = [];
  ROWS.forEach((y) => {
    let x = 130;
    while (x < 900) {
      const w = Math.min(60 + rnd() * 130, 950 - x);
      if (w < 50) break;
      const r = svg('rect', { x, y: y - 22, width: w, height: 44, rx: 10, fill: C.mute, opacity: 0.55 });
      eg.appendChild(r); blocks.push({ r, cx: x + w / 2, cy: y, w });
      x += w + 28;
    }
  });
  const sacc = svg('path', { d: '', fill: 'none', stroke: C.sun, 'stroke-width': 4, opacity: 0.6, 'stroke-dasharray': '4 10' });
  const fix = svg('circle', { cx: 0, cy: 0, r: 20, fill: C.sun, opacity: 0 });
  eg.appendChild(sacc); eg.appendChild(fix);
  // fast reading: one block every 0.2 s; jumbled: slow, long fixations, a regression
  const fT0 = cue('study:tracked') - 0.05, fT1 = cue('slowed') - 0.05, sT1 = cue('middle') - 0.25;
  const fastN = Math.max(4, Math.floor((fT1 - fT0) / 0.2));
  const slowSeq = [];
  {
    const base = Math.min(fastN, blocks.length - 6);
    const seq = [0, 1, 0, 2, 3, 2, 4];
    const n = seq.length;
    seq.forEach((d, i) => slowSeq.push([fT1 + (i * (sT1 - fT1)) / n, Math.min(blocks.length - 1, base + d)]));
  }
  tl.to(blocks.map((b) => b.r), { attr: { fill: C.coral, opacity: 0.6 }, duration: 0.25, stagger: 0.01 }, cue('slowed:Jumbled') - 0.15);
  ctx.sfx('crunch', cue('slowed:Jumbled') - 0.1, { gain: 0.3, pitch: -2 });
  const slow = label(L, 'SLOWER', { x: 540, y: 1095, size: 76, color: C.coral, cls: 't-display' });
  gsap.set(slow, { autoAlpha: 0 });
  fx.in(tl, slow, cue('slowed:slowed') - 0.1);
  ctx.sfx('brake', cue('slowed:slowed') - 0.05, { gain: 0.45 });
  lobe.lookTo(tl, tS + 0.1, 1, -0.4, 0.25);
  lobe.squint(tl, cue('slowed:slowed'));
  ctx.onFrame((t) => {
    if (t < fT0 || t > sT1 + 0.1) { fix.setAttribute('opacity', 0); sacc.setAttribute('opacity', 0); return; }
    let idx, prev, r;
    if (t < fT1) {
      const k = Math.min(fastN - 1, Math.floor((t - fT0) / 0.2));
      idx = Math.min(blocks.length - 1, k); prev = Math.max(0, idx - 1); r = 16;
    } else {
      let k = 0;
      while (k + 1 < slowSeq.length && slowSeq[k + 1][0] <= t) k++;
      idx = slowSeq[k][1]; prev = k ? slowSeq[k - 1][1] : idx;
      r = 18 + Math.min(18, (t - slowSeq[k][0]) * 30);
    }
    const b = blocks[idx], p = blocks[prev];
    fix.setAttribute('cx', b.cx.toFixed(1)); fix.setAttribute('cy', b.cy.toFixed(1)); fix.setAttribute('r', r.toFixed(1));
    fix.setAttribute('opacity', 0.9);
    sacc.setAttribute('d', `M${p.cx} ${p.cy} L${b.cx} ${b.cy}`);
    sacc.setAttribute('opacity', 0.6);
  });

  // ---------------------------------------------------------- 13–14 bars: how much slower
  const tMid = cue('middle');
  for (const n of [ep, eg, kE, slow]) fx.out(tl, n, tMid - 0.22);
  ctx.sfx('swish', tMid - 0.2, { gain: 0.45 });
  const kB = kicker(L, 'READING SLOWED BY', { y: 385 });
  gsap.set(kB, { autoAlpha: 0 });
  fx.in(tl, kB, tMid - 0.05);
  const br = bars(L, { y: 800, w: 760, h: 640, max: 40, unit: '%', items: [
    { label: 'MIDDLE\nLETTERS', value: 11, color: C.sun },
    { label: 'FIRST\nLETTERS', value: 36, color: C.coral },
  ] });
  gsap.set(br, { autoAlpha: 0 });
  tl.to(br, { autoAlpha: 1, duration: 0.2 }, tMid - 0.05);
  br.growOne(tl, 0, cue('middle:middle') - 0.1, 0.6);
  ctx.sfx('pop', cue('middle:middle') - 0.1, { gain: 0.42 });
  br.growOne(tl, 1, cue('first:first') - 0.1, 1.1);
  ctx.sfx('rise', cue('first:first') - 0.1, { gain: 0.4 });
  ctx.sfx('thud', cue('first:third') - 0.05, { gain: 0.6 });
  lobe.lookTo(tl, tMid, 1, -0.3, 0.25);
  lobe.surprise(tl, cue('first:third'), 0.35);

  // ---------------------------------------------------------- 15 why: your brain guesses
  const tW = cue('why');
  fx.out(tl, br, tW - 0.22); fx.out(tl, kB, tW - 0.22);
  ctx.sfx('whoosh', tW - 0.2, { gain: 0.45 });
  tl.to(lobe, { x: 540, y: 470, scale: 1.5, duration: 0.55, ease: 'power3.inOut' }, tW - 0.2);
  lobe.lookTo(tl, tW + 0.3, 0, 1, 0.25);
  const WJ = 'wrods', WR = 'words';
  const word = el('div', 't-body', { fontSize: '200px', color: C.paper, letterSpacing: '0.01em', whiteSpace: 'nowrap' },
    WJ.split('').map((c) => `<span class="lt" style="display:inline-block">${c}</span>`).join(''));
  L.appendChild(word); place(word, 540, 900);
  const lts = [...word.querySelectorAll('.lt')];
  const wordR = el('div', 't-body', { fontSize: '200px', color: C.paper, letterSpacing: '0.01em', whiteSpace: 'nowrap' },
    WR.split('').map((c, i) => `<span style="color:${i === 0 || i === WR.length - 1 ? C.sun : C.mint}">${c}</span>`).join(''));
  L.appendChild(wordR); place(wordR, 540, 900);
  gsap.set(wordR, { autoAlpha: 0 });
  gsap.set(word, { autoAlpha: 0 });
  fx.in(tl, word, cue('why:easy') - 0.1);
  ctx.sfx('pop', cue('why:easy') - 0.1, { gain: 0.42 });
  const qs = [[330, 400], [760, 380], [790, 560]].map(([x, y], i) => {
    const q = label(L, '?', { x, y, size: 96, color: C.sun, cls: 't-display' });
    gsap.set(q, { autoAlpha: 0, rotation: i === 1 ? 12 : -10 });
    fx.in(tl, q, cue('why:guesses') - 0.12 + i * 0.08);
    return q;
  });
  const rc = canvas(L);
  const rr = [[540, 470]].map(([x, y]) => { const c = svg('circle', { cx: x, cy: y, r: 20, fill: 'none', stroke: C.sun, 'stroke-width': 8, opacity: 0 }); rc.appendChild(c); return c; });
  fx.rings(tl, rr, cue('why:guesses') - 0.1, { r1: 140, r2: 240 });
  ctx.sfx('ding', cue('why:guesses') - 0.1, { gain: 0.5 });

  // ---------------------------------------------------------- 16 fill: first and last letters, then the sentence fills in
  const tF = cue('fill');
  qs.forEach((q) => fx.out(tl, q, tF - 0.15));
  tl.to(lts[0], { color: C.sun, duration: 0.15 }, cue('fill:first') - 0.1);
  fx.pulse(tl, lts[0], cue('fill:first') - 0.1, { scale: 1.25 });
  tl.to(lts[lts.length - 1], { color: C.sun, duration: 0.15 }, cue('fill:last') - 0.1);
  fx.pulse(tl, lts[lts.length - 1], cue('fill:last') - 0.1, { scale: 1.25 });
  ctx.sfx('pop', cue('fill:first') - 0.1, { gain: 0.4, pitch: 2 });
  ctx.sfx('pop', cue('fill:last') - 0.1, { gain: 0.4, pitch: 4 });
  tl.to(lts.slice(1, -1), { color: C.mute, duration: 0.2 }, cue('fill:last') + 0.1);
  const ctxA = label(L, '…even when the', { x: 540, y: 720, size: 58, color: C.cyan });
  const ctxB = label(L, 'are mixed up.', { x: 540, y: 1085, size: 58, color: C.cyan });
  for (const n of [ctxA, ctxB]) { gsap.set(n, { autoAlpha: 0 }); fx.in(tl, n, cue('fill:sentence') - 0.12); }
  ctx.sfx('swish', cue('fill:sentence') - 0.1, { gain: 0.4 });
  const tRest = cue('fill:rest') - 0.1;
  tl.to(word, { autoAlpha: 0, duration: 0.2 }, tRest);
  tl.fromTo(wordR, { autoAlpha: 0, scale: 0.9 }, { autoAlpha: 1, scale: 1, duration: 0.3, ease: ctx.EASE.in, immediateRender: false }, tRest);
  ctx.sfx('ding', tRest, { gain: 0.5 });
  lobe.blink(tl, tRest + 0.15);

  // ---------------------------------------------------------- 17 loop1: the order matters
  const tL1 = cue('loop1');
  const hL = headline(L, 'THE ORDER *MATTERS*', { y: 255, size: 100, width: 1000 });
  gsap.set(hL, { autoAlpha: 0 });
  fx.words(tl, hL, tL1 - 0.05, { stagger: 0.1 });
  ctx.sfx('thud', cue('loop1:matters') - 0.05, { gain: 0.6 });
  tl.to(lobe, { y: 520, duration: 0.4, ease: 'power2.out' }, tL1 - 0.2);

  // ---------------------------------------------------------- 18 loop2: back to frame 0
  const tL2 = cue('loop2');
  for (const n of [wordR, ctxA, ctxB]) fx.out(tl, n, tL2 - 0.1);
  tl.to(lobe, { x: 150, y: 1130, scale: 1, duration: 0.55, ease: 'power3.inOut' }, tL2 - 0.05);
  lobe.lookTo(tl, tL2 + 0.4, 1, -0.5, 0.25);
  ctx.sfx('swish', tL2 - 0.1, { gain: 0.4 });
  const tBack = Math.max(tL2 + 0.4, END - 0.75);
  fx.out(tl, hL, tBack - 0.25);
  tl.set(easy, { autoAlpha: 0 }, tBack - 0.3);
  tl.set(hard, { autoAlpha: 0 }, tBack - 0.3);
  tl.set(pn, { x: 540, scale: 0.9 }, tBack - 0.3);
  tl.set(easy, { x: 540, scale: 0.9 }, tBack - 0.3);
  tl.to([pn, easy], { autoAlpha: 1, scale: 1, duration: 0.35, ease: ctx.EASE.in }, tBack);
  tl.set(h1, { y: 262, scale: 0.9 }, tBack - 0.3);
  tl.to(h1, { autoAlpha: 1, scale: 1, duration: 0.35, ease: ctx.EASE.in }, tBack + 0.05);
}
