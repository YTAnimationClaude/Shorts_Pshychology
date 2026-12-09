// The word you never saw (Deese 1959; Roediger & McDermott 1995; Gallo 2010 review). Format "try-it".
// Storyboard (stage x 70–1010, y 290–1200; captions ~1300):
//  1 hook        frame 0: "READ. REMEMBER." + "12 words · one at a time"; a dark card showing the first
//                word BED; a row of 12 progress dots (first lit). Captions quiet.
//  2 list        the 11 other words flash one by one (~0.65 s each), a dot lights per word, soft tick.
//  3 test/think  card out; headline "WHICH WERE ON THE LIST?"; three tiles NAP / SLEEP / DOOR; countdown ring.
//  4 reveal      NAP gets a mint check ("on the list"), DOOR a coral cross and dims, SLEEP pulses with rings.
//  5 never       tiles out; headline "SLEEP WAS NEVER SHOWN."; the whole list in a grid, no SLEEP in it.
//  6 sure        Lobe pops under the grid, surprised, looking up at it.
//  7 study       two meters "said yes to": words on the list vs SLEEP (never shown), nearly equal, no numbers.
//  8 name        "A FALSE MEMORY, / MADE IN SECONDS." (captions off), Lobe blinks.
//  9 why         network: 8 list words around a faint SLEEP; lines draw from each word to it.
// 10 gist        kicker "ONE LEADING IDEA"; words dim; "STORED: THE GIST".
// 11 lit         each line flashes in turn, SLEEP brightens step by step; "FAMILIAR".
// 12 tag         stamp "SEEN" on SLEEP.
// 13 line        Lobe centre; "YOUR MEMORY KEPT THE MEANING, / THEN FILLED IN THE WORD." (captions off).
// 14 loop        back to frame 0.
import { background, headline, label, kicker, fx, canvas, ring, rings, stamp, Lobe, place, C, el, svg, clamp } from '/engine/js/kit.js';

export const tail = 0.35;
export const thumbAt = 0;
export const thumb = { line: "I'LL TEST YOU\nIN *10* *SECONDS*" };
export const captionPos = { y: 1300, yQuiet: 1285 };

const WORDS = ['BED', 'REST', 'AWAKE', 'TIRED', 'DREAM', 'SNOOZE', 'BLANKET', 'DOZE', 'SLUMBER', 'SNORE', 'NAP', 'YAWN'];
const CY = 700, CW = 900, CH = 500;        // word card
const DY = 1035;                           // progress dots

export default function build(ctx) {
  const { tl, cue } = ctx;
  const END = ctx.dur + tail;
  background(ctx, { glowA: C.violet, glowB: C.cyan });
  const L = ctx.layer('main', 10);
  const over = canvas(ctx.layer('overlay', 20));

  // ---------------------------------------------------------- phase 1: frame 0
  const h1 = headline(L, 'READ. *REMEMBER.*', { y: 250, size: 112 });
  const sub = label(L, '12 words · one at a time', { y: 356, size: 46, color: C.mute });
  const card = el('div', '', { width: CW + 'px', height: CH + 'px', background: '#04060F', border: `5px solid ${C.line}`, borderRadius: '44px', boxShadow: '0 0 0 14px rgba(84,104,255,.13)' });
  L.appendChild(card); place(card, 540, CY);
  const word = el('div', 't-display abs', { fontSize: '170px', color: C.paper, whiteSpace: 'nowrap', textAlign: 'center' }, WORDS[0]);
  card.appendChild(word); place(word, CW / 2, CH / 2 + 10);
  const dotsWrap = el('div', '', { width: '760px', height: '40px' });
  L.appendChild(dotsWrap); place(dotsWrap, 540, DY);
  const dots = WORDS.map((_, i) => {
    const d = el('div', 'abs', { left: i * 64 + 10 + 'px', top: '6px', width: '28px', height: '28px', borderRadius: '14px', background: C.line });
    dotsWrap.appendChild(d); return d;
  });

  // the list: word i shows from t0 + (i-1)*D (word 0 is up from frame 0)
  const t0 = cue('list'), tEnd = cue('list.end');
  const D = (tEnd - t0) / (WORDS.length - 1);
  const tLoop = cue('loop');
  const idxAt = (t) => (t < t0 || t >= tLoop) ? 0 : clamp(Math.floor((t - t0) / D) + 1, 0, WORDS.length - 1);
  let last = -1;
  ctx.onFrame((t) => {
    const i = idxAt(t);
    if (i !== last) { word.textContent = WORDS[i]; last = i; }
    const since = i === 0 ? 1 : (t - (t0 + (i - 1) * D));
    const s = since < 0.14 ? 0.86 + 0.14 * (since / 0.14) + Math.sin(Math.PI * since / 0.14) * 0.05 : 1;
    gsap.set(word, { scale: s });
    dots.forEach((d, k) => { d.style.background = k < i ? C.mute : (k === i ? C.sun : C.line); });
  });
  for (let i = 1; i < WORDS.length; i++) ctx.sfx('tick', t0 + (i - 1) * D, { gain: 0.45 });
  fx.out(tl, sub, t0 - 0.15);

  // ---------------------------------------------------------- phase 3: the test
  const tT = cue('test');
  for (const n of [h1, card, dotsWrap]) fx.out(tl, n, tT - 0.22);
  ctx.sfx('whoosh', tT - 0.2, { gain: 0.7 });
  const h2 = headline(L, 'WHICH WERE ON\n*THE* *LIST?*', { y: 330, size: 100 });
  gsap.set(h2, { autoAlpha: 0 });
  fx.words(tl, h2, tT - 0.05, { stagger: 0.1 });
  const TILE = [['NAP', 560], ['SLEEP', 760], ['DOOR', 960]];
  const tiles = TILE.map(([w, y]) => {
    const n = el('div', '', { width: '640px', height: '160px', background: '#04060F', border: `5px solid ${C.line}`, borderRadius: '34px' });
    L.appendChild(n); place(n, 540, y);
    const t = el('div', 't-display abs', { fontSize: '108px', color: C.paper, whiteSpace: 'nowrap' }, w);
    n.appendChild(t); place(t, 320, 88);
    n.word = t; n.cy = y;
    gsap.set(n, { autoAlpha: 0 });
    return n;
  });
  tiles.forEach((n, i) => { fx.in(tl, n, cue('test:these') - 0.1 + i * 0.14, { from: 0.85 }); ctx.sfx('pop', cue('test:these') - 0.1 + i * 0.14, { gain: 0.45 }); });
  // countdown ring during the think hold
  const cd = ring(over, 540, 1150, 46, { color: C.sun, width: 12 });
  gsap.set(cd, { autoAlpha: 0 });
  const tK0 = cue('think'), tK1 = cue('think.end');
  ctx.onFrame((t) => cd.set((t - tK0) / (tK1 - tK0)));
  tl.to(cd, { autoAlpha: 1, duration: 0.15 }, tK0 - 0.1);
  tl.to(cd, { autoAlpha: 0, duration: 0.15 }, tK1);
  ctx.sfx('rise', tK0, { gain: 0.45 });

  // ---------------------------------------------------------- phase 4: reveal
  const [tNap, tSleep, tDoor] = tiles;
  const mark = (txt, color, x, y) => { const m = el('div', 't-display', { fontSize: '96px', color }, txt); L.appendChild(m); place(m, x, y); gsap.set(m, { autoAlpha: 0 }); return m; };
  const chk = mark('✓', C.mint, 935, tNap.cy + 6);
  const crs = mark('✕', C.coral, 935, tDoor.cy + 6);
  const tN = cue('reveal:Nap') - 0.1;
  tl.to(tNap, { borderColor: C.mint, duration: 0.15 }, tN);
  tl.to(tNap.word, { color: C.mint, duration: 0.15 }, tN);
  fx.in(tl, chk, tN);
  ctx.sfx('ding', tN, { gain: 0.5 });
  const tD = cue('reveal:Door') - 0.1;
  fx.in(tl, crs, tD);
  tl.to(tDoor, { autoAlpha: 0.35, duration: 0.25 }, tD + 0.1);
  ctx.sfx('pop', tD, { gain: 0.5 });
  const tS = cue('reveal:sleep') - 0.1;
  tl.to(tSleep, { borderColor: C.sun, duration: 0.15 }, tS);
  tl.to(tSleep.word, { color: C.sun, duration: 0.15 }, tS);
  fx.pulse(tl, tSleep, tS, { scale: 1.08 });
  const rs = rings(over, [[540, 760]]);
  fx.rings(tl, rs, tS + 0.05);
  ctx.sfx('rise', tS, { gain: 0.5 });

  // ---------------------------------------------------------- phase 5: never shown + the list as proof
  const tV = cue('never');
  for (const n of [h2, tNap, tSleep, tDoor, chk, crs]) fx.out(tl, n, tV - 0.22);
  const h3 = headline(L, 'SLEEP WAS\n_NEVER_ SHOWN.', { y: 330, size: 104 });
  gsap.set(h3, { autoAlpha: 0 });
  fx.words(tl, h3, tV - 0.05, { stagger: 0.12 });
  ctx.sfx('thud', cue('never:never') - 0.05, { gain: 0.9 });
  const grid = el('div', '', { width: '900px', height: '470px', background: '#04060F', border: `5px solid ${C.line}`, borderRadius: '40px' });
  L.appendChild(grid); place(grid, 540, 730);
  WORDS.forEach((w, i) => {
    const t = el('div', 't-display abs', { fontSize: '68px', color: C.paper, whiteSpace: 'nowrap' }, w);
    grid.appendChild(t); place(t, 150 + (i % 3) * 300, 82 + Math.floor(i / 3) * 102);
  });
  gsap.set(grid, { autoAlpha: 0 });
  fx.in(tl, grid, cue('never:shown') - 0.15, { from: 0.9 });
  ctx.sfx('swish', cue('never:shown') - 0.15, { gain: 0.5 });

  // ---------------------------------------------------------- phase 6: you're not alone
  const lobe = Lobe(L, { x: 540, y: 1105, size: 210 });
  lobe.idle(ctx);
  lobe.look(0, -1);
  gsap.set(lobe, { autoAlpha: 0 });
  const tU = cue('sure');
  fx.in(tl, lobe, tU - 0.05, { from: 0.4 });
  ctx.sfx('pop', tU - 0.05, { gain: 0.6 });
  lobe.surprise(tl, cue('sure:alone') - 0.1, 0.5);

  // ---------------------------------------------------------- phase 7: the study
  const tY = cue('study');
  for (const n of [h3, grid, lobe]) fx.out(tl, n, tY - 0.22);
  ctx.sfx('whoosh', tY - 0.2, { gain: 0.6 });
  const k1 = kicker(L, 'IN ONE STUDY · SAID "YES" TO', { y: 420 });
  const meter = (txt, color, y, p) => {
    const lab = label(L, txt, { y: y - 78, size: 50, color, cls: 't-display' });
    const track = el('div', '', { width: '840px', height: '84px', background: C.ink3, borderRadius: '42px' });
    L.appendChild(track); place(track, 540, y);
    const fill = el('div', 'abs', { left: 0, top: 0, width: '840px', height: '84px', background: color, borderRadius: '42px', transformOrigin: '0% 50%' });
    track.appendChild(fill);
    gsap.set(fill, { scaleX: 0 });
    gsap.set([lab, track], { autoAlpha: 0 });
    return { lab, track, fill, p };
  };
  const mReal = meter('WORDS ON THE LIST', C.cyan, 640, 0.86);
  const mLure = meter('SLEEP · NEVER SHOWN', C.sun, 900, 0.82);
  fx.in(tl, k1, cue('study:one') - 0.1);
  const tM = cue('study:missing') - 0.15;
  fx.in(tl, mLure.lab, tM - 0.1); fx.in(tl, mLure.track, tM - 0.1, { from: 0.95 });
  tl.to(mLure.fill, { scaleX: mLure.p, duration: 0.8, ease: 'power3.out' }, tM + 0.05);
  ctx.sfx('rise', tM, { gain: 0.45 });
  const tR = cue('study:real') - 0.25;
  fx.in(tl, mReal.lab, tR - 0.1); fx.in(tl, mReal.track, tR - 0.1, { from: 0.95 });
  tl.to(mReal.fill, { scaleX: mReal.p, duration: 0.7, ease: 'power3.out' }, tR + 0.05);
  ctx.sfx('pop', tR, { gain: 0.5 });
  const alm = label(L, 'ALMOST THE SAME', { y: 1080, size: 56, color: C.paper, cls: 't-display' });
  gsap.set(alm, { autoAlpha: 0 });
  fx.in(tl, alm, cue('study:almost') - 0.1);

  // ---------------------------------------------------------- phase 8: the name
  const tNm = cue('name');
  for (const n of [k1, mReal.lab, mReal.track, mLure.lab, mLure.track, alm]) fx.out(tl, n, tNm - 0.22);
  ctx.sfx('swish', tNm - 0.2, { gain: 0.6 });
  const h4 = headline(L, 'A _FALSE_ MEMORY,', { y: 560, size: 118 });
  const h5 = headline(L, 'MADE IN *SECONDS.*', { y: 720, size: 118 });
  gsap.set([h4, h5], { autoAlpha: 0 });
  fx.words(tl, h4, tNm - 0.05, { stagger: 0.12 });
  fx.words(tl, h5, cue('name:made') - 0.1, { stagger: 0.12 });
  ctx.sfx('thud', cue('name:false') - 0.05, { gain: 0.8 });
  const lobeB = Lobe(L, { x: 540, y: 1000, size: 170 });
  lobeB.idle(ctx); lobeB.look(0, -0.9);
  gsap.set(lobeB, { autoAlpha: 0 });
  fx.in(tl, lobeB, cue('name:made') - 0.1, { from: 0.5 });
  lobeB.blink(tl, cue('name:seconds') + 0.15);

  // ---------------------------------------------------------- phase 9: the network
  const tW = cue('why');
  for (const n of [h4, h5, lobeB]) fx.out(tl, n, tW - 0.22);
  const NX = 540, NY = 740, RX = 350, RY = 330;
  const NET = ['BED', 'REST', 'TIRED', 'DREAM', 'SNOOZE', 'DOZE', 'NAP', 'YAWN'];
  const lines = svg('g', {}); over.appendChild(lines);
  const net = NET.map((w, i) => {
    const a = -Math.PI / 2 + i * (2 * Math.PI / NET.length);
    const x = NX + RX * Math.cos(a), y = NY + RY * Math.sin(a);
    const ln = svg('line', { x1: x, y1: y, x2: x, y2: y, stroke: C.line, 'stroke-width': 8, 'stroke-linecap': 'round' });
    lines.appendChild(ln);
    const t = el('div', 't-display', { fontSize: '60px', color: C.paper, whiteSpace: 'nowrap' }, w);
    L.appendChild(t); place(t, x, y);
    gsap.set(t, { autoAlpha: 0 });
    // line stops short of the word and of the centre
    const ex = NX + (RX - 0) * 0.34 * Math.cos(a), ey = NY + RY * 0.30 * Math.sin(a);
    const sx = NX + RX * 0.74 * Math.cos(a), sy = NY + RY * 0.74 * Math.sin(a);
    ln.setAttribute('x1', sx); ln.setAttribute('y1', sy); ln.setAttribute('x2', sx); ln.setAttribute('y2', sy);
    return { t, ln, sx, sy, ex, ey };
  });
  const core = el('div', 't-display', { fontSize: '92px', color: C.mute, whiteSpace: 'nowrap', border: `5px dashed ${C.line}`, borderRadius: '30px', padding: '14px 30px 4px' }, 'SLEEP');
  L.appendChild(core); place(core, NX, NY);
  gsap.set(core, { autoAlpha: 0 });
  net.forEach((n, i) => fx.in(tl, n.t, tW - 0.05 + i * 0.07, { from: 0.6 }));
  ctx.sfx('pop', tW, { gain: 0.5 });
  tl.to(core, { autoAlpha: 0.35, duration: 0.3 }, cue('why:points') - 0.2);
  const tPt = cue('why:points') - 0.1;
  net.forEach((n, i) => tl.to(n.ln, { attr: { x2: n.ex, y2: n.ey }, duration: 0.35, ease: 'power2.out' }, tPt + i * 0.04));
  ctx.sfx('whoosh', tPt, { gain: 0.5 });
  tl.to(core, { autoAlpha: 0.7, duration: 0.2 }, cue('why:sleep') - 0.1);

  // ---------------------------------------------------------- phase 10: the gist
  const tG = cue('gist');
  const k2 = kicker(L, 'ONE LEADING IDEA', { y: 330 });
  const gl = label(L, 'STORED: THE *GIST*', { y: 1160, size: 64, cls: 't-display' });
  gl.innerHTML = 'STORED: THE <span style="color:' + C.sun + '">GIST</span>';
  gsap.set(gl, { autoAlpha: 0 });
  fx.in(tl, k2, tG - 0.05);
  fx.in(tl, gl, cue('gist:gist') - 0.1);
  ctx.sfx('pop', cue('gist:gist') - 0.1, { gain: 0.5 });
  net.forEach((n) => tl.to(n.t, { autoAlpha: 0.35, duration: 0.3 }, cue('gist:not') - 0.05));

  // ---------------------------------------------------------- phase 11: each word nudges sleep
  const tLi = cue('lit:Each') - 0.05, tLe = cue('lit:familiar') - 0.2;
  const step = (tLe - tLi) / NET.length;
  net.forEach((n, i) => {
    const at = tLi + i * step;
    tl.to(n.ln, { attr: { stroke: C.sun }, duration: 0.1 }, at);
    tl.to(n.t, { autoAlpha: 1, color: C.sun, duration: 0.1 }, at);
    tl.to(n.ln, { attr: { stroke: C.line }, duration: 0.25 }, at + 0.18);
    tl.to(n.t, { autoAlpha: 0.35, color: C.paper, duration: 0.25 }, at + 0.18);
    tl.to(core, { autoAlpha: 0.7 + 0.3 * (i + 1) / NET.length, scale: 1 + 0.25 * (i + 1) / NET.length, duration: 0.12 }, at + 0.05);
  });
  tl.to(core, { color: C.sun, borderColor: C.sun, duration: 0.2 }, tLe);
  ctx.sfx('rise', tLi, { gain: 0.45 });
  const fam = label(L, 'FAMILIAR', { x: NX, y: NY + 120, size: 48, color: C.sun, cls: 't-mono' });
  gsap.set(fam, { autoAlpha: 0 });
  fx.in(tl, fam, cue('lit:familiar') - 0.1);
  fx.out(tl, gl, cue('lit:familiar') - 0.15);

  // ---------------------------------------------------------- phase 12: mistaken for seen
  const st = stamp(L, 'SEEN', { x: NX, y: NY - 150, size: 104, color: C.coral, rotate: -8 });
  gsap.set(st, { autoAlpha: 0 });
  fx.stamp(tl, st, cue('tag:seen') - 0.08);
  ctx.sfx('thud', cue('tag:seen') - 0.05, { gain: 0.9 });

  // ---------------------------------------------------------- phase 13: the line
  const tL = cue('line');
  for (const n of [k2, fam, st, core, ...net.map((n) => n.t)]) fx.out(tl, n, tL - 0.22);
  tl.to(lines, { autoAlpha: 0, duration: 0.2 }, tL - 0.22);
  ctx.sfx('swish', tL - 0.2, { gain: 0.6 });
  const lobeC = Lobe(L, { x: 540, y: 560, size: 260 });
  lobeC.idle(ctx); lobeC.look(0, 0.7);
  gsap.set(lobeC, { autoAlpha: 0 });
  fx.in(tl, lobeC, tL - 0.1, { from: 0.5 });
  const h6 = headline(L, 'YOUR MEMORY KEPT\nTHE *MEANING*,', { y: 860, size: 96 });
  const h7 = headline(L, 'THEN FILLED IN\n_THE_ _WORD._', { y: 1090, size: 96 });
  gsap.set([h6, h7], { autoAlpha: 0 });
  fx.words(tl, h6, tL, { stagger: 0.08 });
  fx.words(tl, h7, cue('line:then') - 0.08, { stagger: 0.09 });
  ctx.sfx('thud', cue('line:word') - 0.05, { gain: 0.8 });
  lobeC.blink(tl, cue('line:word') + 0.2);

  // ---------------------------------------------------------- loop back to frame 0
  for (const n of [h6, h7, lobeC]) fx.out(tl, n, tLoop - 0.1);
  tl.set(card, { autoAlpha: 0, scale: 0.85, x: 540, y: CY }, tLoop - 0.05);
  tl.set(dotsWrap, { autoAlpha: 0, scale: 1, x: 540, y: DY }, tLoop - 0.05);
  tl.to(card, { autoAlpha: 1, scale: 1, duration: 0.45, ease: 'power3.out' }, tLoop);
  tl.to(dotsWrap, { autoAlpha: 1, duration: 0.3 }, tLoop + 0.15);
  tl.to(h1, { autoAlpha: 1, scale: 1, y: 250, duration: 0.3 }, tLoop + 0.25);
  tl.to(sub, { autoAlpha: 1, scale: 1, y: 356, duration: 0.3 }, tLoop + 0.3);
  ctx.sfx('whoosh', tLoop - 0.05, { gain: 0.6 });
}
