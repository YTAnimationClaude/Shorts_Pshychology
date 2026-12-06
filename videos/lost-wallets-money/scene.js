// Lost wallets: more money inside, more often reported to the owner. Format "experiment".
// Storyboard (stage x 70–1010, y 290–1200; captions ~1310):
//  1 hook    frame 0: "YOU FIND A WALLET / $100 AND AN EMAIL"; a big violet wallet with a yellow $100 note and
//            a white business card with "@" sticking out. Rings on the card at "email". (captions off)
//  2 ask     headline "DO YOU EMAIL THE OWNER?"; an envelope with "?" pops beside the wallet; Lobe peeks in,
//            looks at the wallet, then at the envelope during the silent think beat. (captions off)
//  3 setup   the wallet shrinks away; "17,000" counts up with a grid of small wallets; "40 COUNTRIES";
//            three building icons on "banks", "hotels", "post offices".
//  4 said    a counter: researcher (cyan) slides a wallet to a clerk (paper); speech bubble
//            "I FOUND THIS. CAN YOU TAKE CARE OF IT?" (captions off)
//  5 conds   two wallets: empty / $13, labels "NO MONEY" and "ABOUT $13".
//  6 guess   "MOST ECONOMISTS' GUESS": envelope stacks over the two wallets, 3 vs 1 (dashed, ghosted),
//            a coral dashed arrow falling from left to right.
//  7 none/money  bars "GOT AN EMAIL": no money 40 %, $13 51 %; the guess arrow dims; a yellow arrow rises.
//  8 big     "US · UK · POLAND": three wallets $0, $13, $94 with envelope stacks 2, 3, 4; the 4th pops on "more".
//  9 all     40 country dots, 38 turn yellow; "38 / 40".
// 10 why     "ONE LEADING IDEA": Lobe looks into a mirror; the reflection gets a bandit mask on "thief".
// 11 line    the big wallet returns; its note counts $0 -> $100 while a coral "KEEPING IT" meter fills to a mask.
// 12 loop    "Now, back to you.": headline 1 returns, wallet at $100: frame 0.
import { background, headline, label, kicker, fx, canvas, arrow, rings, Lobe, place, figure, bars, bigNumber, C, svg, el, clamp } from '/engine/js/kit.js';

export const tail = 0.35;
export const thumbAt = 0;
export const thumb = { line: 'WOULD YOU\n*GIVE* *IT* *BACK?*' };
export const captionPos = { y: 1310, yQuiet: 1290 };

const WAL = '#5B4FD0', WAL2 = C.violet, WAL3 = '#3E3497';

// A wallet seen from the front: back pocket, a cash note and a business card sticking out, front flap.
// Local box 400 x 330 (origin top-left, contents from y -60). Returns the <svg>; .note, .noteText, .card.
function wallet(parent, { x = 540, y = 760, w = 400, cash = '$100', card = true } = {}) {
  const s = svg('svg', { width: w, height: w * 400 / 440, viewBox: '-20 -90 440 400' });
  s.style.overflow = 'visible';
  s.appendChild(svg('rect', { x: 0, y: 40, width: 400, height: 260, rx: 34, fill: WAL3 }));
  const note = svg('g', { transform: 'rotate(-7 150 60)' });
  note.appendChild(svg('rect', { x: 40, y: -50, width: 230, height: 180, rx: 12, fill: C.sun }));
  note.appendChild(svg('rect', { x: 56, y: -34, width: 198, height: 148, rx: 8, fill: 'none', stroke: '#C99A12', 'stroke-width': 5 }));
  const noteText = svg('text', { x: 140, y: 34, 'text-anchor': 'middle', 'dominant-baseline': 'middle', fill: C.ink, 'font-family': 'Bricolage', 'font-weight': 800, 'font-size': 70 });
  noteText.textContent = cash || '';
  note.appendChild(noteText);
  if (!cash) note.setAttribute('opacity', 0);
  s.appendChild(note);
  const cardG = svg('g', { transform: 'translate(40 10) rotate(8 290 50)' });
  cardG.appendChild(svg('rect', { x: 200, y: -30, width: 180, height: 120, rx: 12, fill: C.paper }));
  const at = svg('text', { x: 246, y: 22, 'text-anchor': 'middle', 'dominant-baseline': 'middle', fill: C.coral, 'font-family': 'Bricolage', 'font-weight': 800, 'font-size': 64 });
  at.textContent = '@'; cardG.appendChild(at);
  cardG.appendChild(svg('rect', { x: 282, y: 2, width: 78, height: 12, rx: 6, fill: C.mute }));
  cardG.appendChild(svg('rect', { x: 282, y: 28, width: 56, height: 12, rx: 6, fill: C.mute }));
  if (!card) cardG.setAttribute('opacity', 0);
  s.appendChild(cardG);
  s.appendChild(svg('path', { d: 'M0 130 H400 V266 Q400 300 366 300 H34 Q0 300 0 266 Z', fill: WAL }));
  s.appendChild(svg('path', { d: 'M18 148 H382', stroke: WAL2, 'stroke-width': 5, 'stroke-dasharray': '14 10', 'stroke-linecap': 'round' }));
  s.appendChild(svg('rect', { x: 300, y: 176, width: 70, height: 54, rx: 16, fill: WAL2 }));
  s.appendChild(svg('circle', { cx: 335, cy: 203, r: 11, fill: C.sun }));
  parent.appendChild(s); place(s, x, y);
  s.note = note; s.noteText = noteText; s.card = cardG;
  return s;
}

function envelope(parent, { x, y, size = 120, color = C.paper, ghost = false } = {}) {
  const s = svg('svg', { width: size, height: size * 0.72, viewBox: '0 0 100 72' });
  s.style.overflow = 'visible';
  const st = ghost ? { fill: 'none', stroke: C.coral, 'stroke-width': 5, 'stroke-dasharray': '9 7' } : { fill: color };
  s.appendChild(svg('rect', { x: 2, y: 2, width: 96, height: 68, rx: 8, ...st }));
  s.appendChild(svg('path', { d: 'M6 8 L50 42 L94 8', fill: 'none', stroke: ghost ? C.coral : C.ink, 'stroke-width': 6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...(ghost ? { 'stroke-dasharray': '9 7' } : {}) }));
  parent.appendChild(s); place(s, x, y); return s;
}

function building(parent, kind, { x, y, size = 190 } = {}) {
  const s = svg('svg', { width: size, height: size, viewBox: '0 0 100 100' }); s.style.overflow = 'visible';
  const P = C.paper, I = C.ink3;
  if (kind === 'bank') {
    s.appendChild(svg('path', { d: 'M8 34 L50 8 L92 34 Z', fill: P }));
    for (const cx of [20, 40, 60, 80]) s.appendChild(svg('rect', { x: cx - 5, y: 40, width: 10, height: 42, rx: 2, fill: P }));
    s.appendChild(svg('rect', { x: 6, y: 86, width: 88, height: 10, rx: 3, fill: P }));
  } else if (kind === 'hotel') {
    s.appendChild(svg('rect', { x: 18, y: 6, width: 64, height: 90, rx: 6, fill: P }));
    for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) s.appendChild(svg('rect', { x: 28 + c * 16, y: 16 + r * 16, width: 10, height: 10, rx: 2, fill: I }));
    s.appendChild(svg('rect', { x: 42, y: 80, width: 16, height: 16, rx: 2, fill: I }));
  } else {
    s.appendChild(svg('path', { d: 'M10 38 L50 12 L90 38 V96 H10 Z', fill: P }));
    s.appendChild(svg('rect', { x: 28, y: 48, width: 44, height: 30, rx: 4, fill: I }));
    s.appendChild(svg('path', { d: 'M30 51 L50 66 L70 51', fill: 'none', stroke: C.sun, 'stroke-width': 5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
  }
  parent.appendChild(s); place(s, x, y); return s;
}

// Bandit mask in Lobe's own viewBox (0 0 200 224), eyes at (72,100) and (128,100); the eyes show through.
function mask() {
  const g = svg('g', {});
  g.appendChild(svg('path', { d: 'M28 92 L4 80 L8 98 L28 102 Z M172 92 L196 80 L192 98 L172 102 Z', fill: C.ink }));
  g.appendChild(svg('path', {
    'fill-rule': 'evenodd', fill: C.ink,
    d: 'M24 86 C40 70 80 74 100 82 C120 74 160 70 176 86 C182 104 170 124 150 126 C130 128 112 120 100 112 C88 120 70 128 50 126 C30 124 18 104 24 86 Z ' +
       'M72 82 a17 19 0 1 0 0.1 0 Z M128 82 a17 19 0 1 0 0.1 0 Z',
  }));
  return g;
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  const END = ctx.dur + tail;
  background(ctx, { glowA: C.violet, glowB: C.cyan });
  const L = ctx.layer('main', 10);
  const over = canvas(ctx.layer('overlay', 20));

  // ---------------------------------------------------------- 1 hook (frame 0)
  const WX = 540, WY = 790;
  const W0 = wallet(L, { x: WX, y: WY, w: 640 });
  const h1 = headline(L, 'YOU FIND A WALLET\n*$100* AND AN *EMAIL*', { y: 360, size: 92 });
  const cardRing = rings(over, [[WX + 175, WY - 105]]);
  fx.rings(tl, cardRing, cue('hook:email') - 0.05);
  ctx.sfx('pop', cue('hook:email') - 0.05, { gain: 0.5 });
  const noteRing = rings(over, [[WX - 85, WY - 110]]);
  fx.rings(tl, noteRing, cue('hook:hundred') - 0.05);
  ctx.sfx('ding', cue('hook:hundred') - 0.05, { gain: 0.5 });

  // ---------------------------------------------------------- 2 ask + think
  const tAsk = cue('ask');
  fx.out(tl, h1, tAsk - 0.2);
  tl.to(W0, { x: 400, y: 760, scale: 0.8, duration: 0.5, ease: ctx.EASE.move }, tAsk - 0.15);
  ctx.sfx('swish', tAsk - 0.15, { gain: 0.5 });
  const h2 = headline(L, 'DO YOU *EMAIL*\nTHE OWNER?', { y: 360, size: 96 });
  gsap.set(h2, { autoAlpha: 0 });
  fx.words(tl, h2, tAsk - 0.05, { stagger: 0.07 });
  const env = envelope(L, { x: 840, y: 740, size: 200 });
  const q = label(L, '?', { x: 840, y: 590, size: 120, color: C.sun, cls: 't-display' });
  fx.in(tl, env, cue('ask:write') - 0.05);
  fx.in(tl, q, cue('ask:owner') - 0.05);
  ctx.sfx('pop', cue('ask:write') - 0.05, { gain: 0.6 });
  const tThink = cue('think');
  tl.to(env, { rotation: 6, duration: 0.25, ease: 'sine.inOut', yoyo: true, repeat: 3 }, tThink);
  const lobe = Lobe(L, { x: 620, y: 1100, size: 190 });
  lobe.idle(ctx);
  fx.in(tl, lobe, tAsk + 0.2, { from: 0.4 });
  lobe.look(-0.8, -0.8);
  lobe.lookTo(tl, tThink, 0.9, -0.8, 0.3);
  lobe.lookTo(tl, tThink + 0.6, 0, 0.2, 0.25);
  lobe.blink(tl, tThink + 0.8);

  // ---------------------------------------------------------- 3 setup: 17,000 wallets, 40 countries, 3 kinds of desk
  const tSet = cue('setup');
  for (const n of [h2, env, q]) fx.out(tl, n, tSet - 0.2);
  tl.to(W0, { autoAlpha: 0, scale: 0.3, x: 540, y: 700, duration: 0.3, ease: 'power2.in' }, tSet - 0.2);
  fx.out(tl, lobe, tSet - 0.2);
  ctx.sfx('whoosh', tSet - 0.2, { gain: 0.5 });
  const big = bigNumber(L, { x: 540, y: 390, size: 190, to: 17000, suffix: '' });
  big.style.letterSpacing = '0';
  const showK = (v) => { big.innerHTML = Math.round(v).toLocaleString('en-US'); };
  const kSt = { v: 0 }; showK(0);
  gsap.set(big, { autoAlpha: 0 });
  const tNum = cue('setup:handed') - 0.05;
  fx.in(tl, big, tNum - 0.1);
  tl.to(kSt, { v: 17000, duration: 1.0, ease: 'power2.out', onUpdate: () => showK(kSt.v) }, tNum);
  const wl = label(L, 'WALLETS', { x: 540, y: 505, size: 48, color: C.paper, cls: 't-display' });
  fx.in(tl, wl, tNum + 0.3);
  ctx.sfx('rise', tNum, { gain: 0.5 });
  const minis = [];
  for (let r = 0; r < 3; r++) for (let c = 0; c < 7; c++) {
    const m = wallet(L, { x: 180 + c * 120, y: 640 + r * 105, w: 96, cash: (r + c) % 3 === 0 ? null : ((r + c) % 3 === 1 ? '$13' : '$94') });
    gsap.set(m, { autoAlpha: 0 });
    tl.fromTo(m, { autoAlpha: 0, scale: 0.4 }, { autoAlpha: 1, scale: 1, duration: 0.25, ease: 'back.out(2)', immediateRender: false }, tNum + 0.05 + (r * 7 + c) * 0.035);
    minis.push(m);
  }
  const tC = cue('setup:countries') - 0.25;
  const cl = label(L, 'IN 40 COUNTRIES', { x: 540, y: 1120, size: 54, color: C.cyan, cls: 't-display' });
  // buildings first, countries last (the sentence order)
  const B = [['bank', 'BANK', 'setup:banks'], ['hotel', 'HOTEL', 'setup:hotels'], ['post', 'POST OFFICE', 'setup:post']].map(([k, t, c], i) => {
    const x = 220 + i * 320;
    const b = building(L, k, { x, y: 935, size: 150 });
    const lb = label(L, t, { x, y: 1040, size: 38, color: C.mute, cls: 't-display' });
    fx.in(tl, b, cue(c) - 0.12); fx.in(tl, lb, cue(c) - 0.05);
    ctx.sfx('pop', cue(c) - 0.12, { gain: 0.5, pitch: i * 2 });
    return [b, lb];
  }).flat();
  tl.to(minis, { y: '-=70', duration: 0.4, ease: ctx.EASE.move }, cue('setup:banks') - 0.3);
  fx.in(tl, cl, tC);
  ctx.sfx('ding', tC, { gain: 0.5 });

  // ---------------------------------------------------------- 4 said: the hand-over at the desk
  const tSaid = cue('said');
  for (const n of [big, wl, cl, ...minis, ...B]) fx.out(tl, n, tSaid - 0.22);
  ctx.sfx('whoosh', tSaid - 0.2, { gain: 0.5 });
    const desk = el('div', '', { width: '900px', height: '150px', background: C.ink3, border: `4px solid ${C.line}`, borderRadius: '28px' });
  L.appendChild(desk); place(desk, 540, 1110);
  const clerk = figure(L, { x: 760, y: 925, size: 230, color: C.paper });
  L.appendChild(desk);   // the desk sits in front of the clerk
  const res = figure(L, { x: 240, y: 1000, size: 260, color: C.cyan });
  const dw = wallet(L, { x: 330, y: 1060, w: 180 });
  for (const n of [desk, clerk, res]) fx.in(tl, n, tSaid - 0.08);
  fx.in(tl, dw, tSaid + 0.05);
  tl.to(dw, { x: 620, duration: 0.6, ease: ctx.EASE.move }, cue('said:take') - 0.3);
  ctx.sfx('swish', cue('said:take') - 0.3, { gain: 0.5 });
  const bub = el('div', 't-display', { width: '600px', padding: '30px 36px', background: C.paper, color: C.ink, borderRadius: '36px', fontSize: '62px', textAlign: 'center', lineHeight: 1.0 }, 'I FOUND THIS.<br><span style="color:#5B4FD0">CAN YOU TAKE<br>CARE OF IT?</span>');
  L.appendChild(bub); place(bub, 440, 520);
  const tail1 = svg('path', { d: 'M250 650 L230 735 L330 655 Z', fill: C.paper });
  over.appendChild(tail1);
  const bl1 = bub.querySelector('span');
  gsap.set(bl1, { autoAlpha: 0 });
  fx.in(tl, bub, cue('said:I') - 0.1); fx.fadeIn(tl, tail1, cue('said:I') - 0.1, 0.15);
  tl.to(bl1, { autoAlpha: 1, duration: 0.2 }, cue('said:Can') - 0.05);
  ctx.sfx('pop', cue('said:I') - 0.1, { gain: 0.6 });

  // ---------------------------------------------------------- 5 conds: no money vs about $13
  const tCo = cue('conds');
  for (const n of [desk, clerk, res, dw, bub, tail1]) fx.out(tl, n, tCo - 0.22);
  ctx.sfx('swish', tCo - 0.2, { gain: 0.5 });
  const wA = wallet(L, { x: 300, y: 820, w: 360, cash: null });
  const wB = wallet(L, { x: 780, y: 820, w: 360, cash: '$13' });
  const lA = label(L, 'NO MONEY', { x: 300, y: 1030, size: 52, color: C.paper, cls: 't-display' });
  const lB = label(L, 'ABOUT $13', { x: 780, y: 1030, size: 52, color: C.sun, cls: 't-display' });
  fx.in(tl, wA, tCo - 0.05); fx.in(tl, lA, cue('conds:no') - 0.05);
  fx.in(tl, wB, tCo + 0.1); fx.in(tl, lB, cue('conds:13') - 0.05);
  ctx.sfx('pop', tCo - 0.05, { gain: 0.5 });
  ctx.sfx('pop', tCo + 0.1, { gain: 0.5, pitch: 3 });

  // ---------------------------------------------------------- 6 guess: the experts' prediction
  const tG = cue('guess');
  const kG = kicker(L, "MOST ECONOMISTS' GUESS", { y: 330, color: C.coral });
  fx.in(tl, kG, tG - 0.05);
  const gA = [0, 1, 2].map((i) => envelope(L, { x: 300, y: 600 - i * 78, size: 120, ghost: true }));
  const gB = [envelope(L, { x: 780, y: 600, size: 120, ghost: true })];
  [...gA, ...gB].forEach((n, i) => fx.in(tl, n, cue('guess:predicted') - 0.1 + i * 0.08));
  ctx.sfx('pop', cue('guess:predicted') - 0.1, { gain: 0.5 });
  const gArr = arrow(over, 420, 420, 660, 560, { color: C.coral, width: 10, bend: -0.15 });
  gArr.path.setAttribute('stroke-dasharray', '22 16');
  gsap.set(gArr, { autoAlpha: 0 });
  tl.to(gArr, { autoAlpha: 1, duration: 0.25 }, cue('guess:fewer') - 0.1);
  ctx.sfx('drop', cue('guess:fewer') - 0.1, { gain: 0.6 });

  // ---------------------------------------------------------- 7 none / money: the result
  const tN = cue('none');
  for (const n of [kG, wA, wB, lA, lB, ...gA, ...gB, gArr]) fx.out(tl, n, tN - 0.22);
  ctx.sfx('whoosh', tN - 0.2, { gain: 0.5 });
  const kR = kicker(L, 'OWNER GOT AN EMAIL', { y: 330 });
  fx.in(tl, kR, tN - 0.05);
  const b = bars(L, { y: 790, h: 700, items: [{ label: 'NO\nMONEY', value: 40, color: C.cyan }, { label: 'ABOUT\n$13', value: 51, color: C.sun }], max: 60, unit: '%' });
  gsap.set(b, { autoAlpha: 0 });
  tl.set(b, { autoAlpha: 1 }, tN - 0.05);
  b.growOne(tl, 0, cue('none:wallets') - 0.1);
  b.growOne(tl, 1, cue('money:51') - 0.3);
  ctx.sfx('pop', cue('none:wallets') - 0.1, { gain: 0.6 });
  ctx.sfx('thud', cue('money:51') - 0.05, { gain: 0.8 });
  const gArr2 = arrow(over, 330, 470, 750, 640, { color: C.coral, width: 9, bend: -0.12 });
  gArr2.path.setAttribute('stroke-dasharray', '22 16');
  gsap.set(gArr2, { autoAlpha: 0 });
  tl.to(gArr2, { autoAlpha: 0.9, duration: 0.2 }, tN + 0.05);
  const gl = label(L, 'THE GUESS', { x: 560, y: 470, size: 40, color: C.coral, cls: 't-display' });
  fx.in(tl, gl, tN + 0.1);
  tl.to([gArr2, gl], { autoAlpha: 0.22, duration: 0.3 }, cue('money:51'));
  const upArr = arrow(over, 430, 700, 640, 520, { color: C.sun, width: 12, bend: 0.12 });
  gsap.set(upArr, { autoAlpha: 0 });
  tl.set(upArr, { autoAlpha: 1 }, cue('money:51') + 0.05);
  fx.draw(tl, upArr.path, cue('money:51') + 0.05, 0.35);
  tl.fromTo(upArr.head, { opacity: 0 }, { opacity: 1, duration: 0.1, immediateRender: false }, cue('money:51') + 0.35);

  // ---------------------------------------------------------- 8 big: nearly $100 in three countries
  const tB = cue('big');
  for (const n of [kR, b, gArr2, gl, upArr]) fx.out(tl, n, tB - 0.22);
  ctx.sfx('whoosh', tB - 0.2, { gain: 0.5 });
  const kB = kicker(L, 'US · UK · POLAND', { y: 330 });
  fx.in(tl, kB, tB - 0.05);
  const trio = [[null, 200, 2], ['$13', 540, 3], ['$94', 880, 4]].map(([cash, x, n], i) => {
    const w = wallet(L, { x, y: 1000, w: 270, cash });
    const lb = label(L, cash || '$0', { x, y: 1160, size: 54, color: cash === '$94' ? C.sun : C.paper, cls: 't-display' });
    const envs = Array.from({ length: n }, (_, j) => envelope(L, { x, y: 820 - j * 82, size: 110 }));
    return { w, lb, envs };
  });
  trio.forEach((p, i) => {
    const at = i === 2 ? cue('big:nearly') - 0.1 : tB + 0.05 + i * 0.15;
    fx.in(tl, p.w, at); fx.in(tl, p.lb, at + 0.05);
  });
  ctx.sfx('pop', cue('big:nearly') - 0.1, { gain: 0.6, pitch: 4 });
  const tMore = cue('big:Even') - 0.1;
  trio.forEach((p, i) => p.envs.forEach((e, j) => {
    const at = (i === 2 && j === 3) ? cue('big:more') - 0.05 : tMore + j * 0.07 + i * 0.05;
    fx.in(tl, e, at, { from: 0.5 });
  }));
  ctx.sfx('rise', tMore - 0.2, { gain: 0.45 });
  ctx.sfx('ding', cue('big:more') - 0.05, { gain: 0.7 });

  // ---------------------------------------------------------- 9 all: 38 of 40 countries
  const tA = cue('all');
  for (const n of [kB, ...trio.flatMap((p) => [p.w, p.lb, ...p.envs])]) fx.out(tl, n, tA - 0.22);
  ctx.sfx('whoosh', tA - 0.2, { gain: 0.5 });
  const kA = kicker(L, 'MORE CASH, MORE EMAILS', { y: 330 });
  fx.in(tl, kA, tA - 0.05);
  const dots = [];
  for (let r = 0; r < 5; r++) for (let c = 0; c < 8; c++) {
    const d = svg('circle', { cx: 190 + c * 100, cy: 470 + r * 95, r: 30, fill: C.paper, opacity: 0 });
    over.appendChild(d); dots.push(d);
  }
  const tDots = cue('all:raised') - 0.15;
  dots.forEach((d, i) => tl.fromTo(d, { opacity: 0, attr: { r: 6 } }, { opacity: 0.45, attr: { r: 30 }, duration: 0.22, ease: 'back.out(2)', immediateRender: false }, tDots + i * 0.012));
  const off = [13, 30];
  const t38 = cue('all:38') - 0.25;
  dots.forEach((d, i) => { if (!off.includes(i)) tl.to(d, { opacity: 1, attr: { fill: C.sun }, duration: 0.18 }, t38 + ((i % 8) + Math.floor(i / 8)) * 0.025); });
  ctx.sfx('rise', t38 - 0.1, { gain: 0.45 });
  const n38 = bigNumber(L, { x: 540, y: 1020, size: 200, to: 38, suffix: ' / 40' });
  gsap.set(n38, { autoAlpha: 0 });
  fx.in(tl, n38, t38);
  n38.count(tl, t38, 0.6);
  ctx.sfx('thud', cue('all:38') - 0.05, { gain: 0.8 });

  // ---------------------------------------------------------- 10 why: most people hate seeing themselves as a thief
  const tW = cue('why');
  for (const n of [kA, n38]) fx.out(tl, n, tW - 0.22);
  tl.to(dots, { opacity: 0, duration: 0.22 }, tW - 0.22);
  ctx.sfx('swish', tW - 0.2, { gain: 0.5 });
  const kW = kicker(L, 'ONE LEADING IDEA', { y: 330 });
  fx.in(tl, kW, tW - 0.05);
  const mir = el('div', '', { width: '400px', height: '560px', borderRadius: '50%', background: 'radial-gradient(ellipse at 40% 35%, #26306A 0%, #141B3D 70%)', border: `12px solid ${C.mute}` });
  L.appendChild(mir); place(mir, 760, 760);
  const refl = Lobe(L, { x: 760, y: 790, size: 250, shadow: false });
  gsap.set(refl, { scaleX: -1 });
  refl.look(-0.9, 0);  // looks back toward Lobe (mirrored)
  const mk = mask(); refl.inner.appendChild(mk);
  gsap.set(mk, { autoAlpha: 0, transformOrigin: '50% 50%' });
  tl.set(lobe, { x: 280, y: 860, scale: 1.5, autoAlpha: 0 }, tW - 0.1);
  fx.in(tl, mir, tW); fx.in(tl, refl, tW + 0.08);
  tl.to(lobe, { autoAlpha: 1, duration: 0.3 }, tW + 0.05);
  lobe.lookTo(tl, tW, 0.9, 0, 0.2);
  const tThief = cue('why:thief') - 0.12;
  tl.fromTo(mk, { autoAlpha: 0, y: -40, scale: 1.4 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.25, ease: 'back.out(2)', immediateRender: false }, tThief);
  ctx.sfx('thud', tThief + 0.05, { gain: 0.8 });
  lobe.surprise(tl, tThief + 0.15, 0.6);
  tl.to(lobe, { x: '-=14', duration: 0.07, yoyo: true, repeat: 5, ease: 'sine.inOut' }, tThief + 0.35);

  // ---------------------------------------------------------- 11 line: more cash, more like stealing
  const tLn = cue('line');
  for (const n of [kW, mir, refl]) fx.out(tl, n, tLn - 0.22);
  tl.to(lobe, { x: 905, y: 985, scale: 0.85, duration: 0.45, ease: ctx.EASE.move }, tLn - 0.2);
  ctx.sfx('swish', tLn - 0.2, { gain: 0.5 });
  // the hook wallet comes back, its note counting up
  tl.set(W0, { x: 540, y: 620, scale: 0.75 }, tLn - 0.15);
  tl.to(W0, { autoAlpha: 1, duration: 0.25 }, tLn - 0.1);
  const tCash0 = cue('line:more') - 0.1, tCash1 = cue('line:inside.end');
  const tFill0 = cue('line:keeping') - 0.1, tFill1 = cue('line:stealing.end');
  const tLoop = cue('loop');
  const amount = (t) => {
    if (t < tLn - 0.15 || t >= tLoop - 0.1) return 100;
    const p = clamp((t - tCash0) / (tCash1 - tCash0));
    return Math.round(100 * (1 - Math.pow(1 - p, 2)));
  };
  const meterBg = svg('rect', { x: 160, y: 960, width: 640, height: 56, rx: 28, fill: C.ink3, stroke: C.line, 'stroke-width': 4 });
  const meterFg = svg('rect', { x: 160, y: 960, width: 0, height: 56, rx: 28, fill: C.coral });
  const mtr = svg('g', {}, [meterBg, meterFg]); over.appendChild(mtr);
  const mLbl = label(L, 'HOW IT FEELS', { x: 310, y: 900, size: 44, color: C.paper, cls: 't-display' });
  gsap.set([mtr], { autoAlpha: 0 });
  fx.fadeIn(tl, mtr, tLn + 0.05, 0.2); fx.in(tl, mLbl, tLn + 0.1);
  const mk2 = mask(); lobe.inner.appendChild(mk2);
  gsap.set(mk2, { autoAlpha: 0, transformOrigin: '50% 50%' });
  ctx.onFrame((t) => {
    const a = amount(t);
    W0.noteText.textContent = '$' + a;
    W0.note.setAttribute('opacity', a === 0 && t > tLn ? 0.35 : 1);
    const p = clamp((t - tFill0) / (tFill1 - tFill0));
    meterFg.setAttribute('width', (640 * (1 - Math.pow(1 - p, 2))).toFixed(1));
  });
  ctx.sfx('rise', tCash0, { gain: 0.45 });
  tl.fromTo(mk2, { autoAlpha: 0, y: -40, scale: 1.4 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.25, ease: 'back.out(2)', immediateRender: false }, cue('line:stealing') - 0.1);
  ctx.sfx('thud', cue('line:stealing') - 0.05, { gain: 0.9 });
  lobe.lookTo(tl, tLn + 0.2, -1, -0.6, 0.3);
  lobe.lookTo(tl, cue('line:stealing') + 0.1, 0, 0.3, 0.2);

  // ---------------------------------------------------------- 12 loop back to frame 0
  for (const n of [mLbl, lobe]) fx.out(tl, n, tLoop - 0.12);
  fx.fadeOut(tl, mtr, tLoop - 0.12, 0.15);
  tl.to(W0, { x: WX, y: WY, scale: 1, duration: 0.55, ease: ctx.EASE.move }, tLoop - 0.05);
  tl.fromTo(h1, { autoAlpha: 0, scale: 0.9 }, { autoAlpha: 1, scale: 1, y: 360, duration: 0.3, immediateRender: false }, tLoop + 0.25);
  ctx.sfx('whoosh', tLoop - 0.05, { gain: 0.45 });
}
