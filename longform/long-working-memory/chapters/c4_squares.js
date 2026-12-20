// Chapter 4 (Test 3 / 4): change detection with colored squares (the real limit, about four).
// q1 the rules (no words, no rhythm; half a second; blank; same or different?). Four trials sq2/sq4/sq6/sq8, each a
// 2.0 s hold: memory array 0.5 s, blank 1.0 s, then the test array stays until the next trial; the changed square gets
// a sun ring at the reveal. Flash-safe: one onset, one offset, one onset per 1.5 s, small squares, gentle 0.08 s fades.
// q11 the original (0.1 SECONDS) and an accuracy curve; q12 about four, 3 TO 5 CHUNKS, not 7.
import { C, el, svg } from '/engine/js/core.js';
import { background, headline, label, keyPhrase, tag, stamp, card, Lobe, fx, svgLayer, canvas2d } from '/engine/js/kit.js';
import { kit, places, chip, cross, check } from './lib/wm.js';

const S = 110;
const PAL = { coral: '#FF5A4E', sun: '#FFD23F', cyan: '#3DDCFF', mint: '#35E0A1', violet: '#8B7BFF', paper: '#F4F1EA', blue: '#2F6BFF', orange: '#FF9A2E' };
const TRIALS = [
  { hold: 'sq2', next: 'q4:Now', pos: [[760, 500], [1160, 500]], mem: ['cyan', 'sun'], test: ['orange', 'sun'], ch: 0, reveal: 'q4' },
  { hold: 'sq4', next: 'q6:Six', pos: [[780, 380], [1150, 410], [800, 650], [1130, 640]], mem: ['coral', 'cyan', 'violet', 'sun'], test: ['coral', 'cyan', 'violet', 'sun'], ch: -1, reveal: 'q6' },
  { hold: 'sq6', next: 'q8:Now', pos: [[700, 360], [980, 320], [1240, 400], [690, 640], [960, 600], [1230, 680]], mem: ['sun', 'mint', 'coral', 'cyan', 'violet', 'paper'], test: ['sun', 'mint', 'blue', 'cyan', 'violet', 'paper'], ch: 2, reveal: 'q8' },
  { hold: 'sq8', next: 'q11', pos: [[660, 330], [920, 290], [1210, 340], [600, 540], [1300, 520], [700, 740], [980, 700], [1240, 760]], mem: ['violet', 'sun', 'cyan', 'mint', 'coral', 'paper', 'orange', 'blue'], test: ['violet', 'sun', 'cyan', 'mint', 'coral', 'paper', 'orange', 'coral'], ch: 7, reveal: 'q10' },
];

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx);
  const calm = ctx.layer('calm', 5), stim = ctx.layer('stim', 8), world = ctx.layer('world', 10), top = ctx.layer('top', 14), ui = ctx.layer('ui', 20);
  for (const l of [calm, stim, world, top, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);
  const { show, hide, still } = kit(ctx);

  const tg = tag(ui, 'Test 3 / 4 · Colors'); gsap.set(tg, { autoAlpha: 0 });
  show(tg, cue('q1:Test') - 0.1, 0.3); hide(tg, cue('q11') - 0.3, 0.2);

  // ------------------------------------------------------------ q1: the rules
  const lobe = Lobe(world, { x: 960, y: 470, size: 260 }); lobe.idle(ctx, { amp: 6 }); lobe.look(0, 0.3);
  fx.in(tl, lobe, cue('q1') - 0.2); lobe.squint(tl, cue('q1:cheat') - 0.1, 0.7, 0.5);
  const wl = keyPhrase(top, "What's left when you *can't* *cheat*?", { x: 960, y: 820, size: 84 });
  fx.in(tl, wl, cue('q1') - 0.1); fx.out(tl, wl, cue('q1:Test') - 0.3);
  fx.out(tl, lobe, cue('q1:Test') - 0.3);
  const t3 = headline(top, 'Test *3*', { x: 960, y: 300, size: 190, width: 1200 });
  fx.in(tl, t3, cue('q1:Test') - 0.15); fx.out(tl, t3, cue('q1:Colored') - 0.3); ctx.sfx('whoosh', cue('q1:Test') - 0.2, { gain: 0.35 });
  const xs = svgLayer(top);
  const nw = chip(top, 'NO WORDS', { x: 700, y: 560, size: 64, color: C.paper }), nr = chip(top, 'NO RHYTHM', { x: 1220, y: 560, size: 64, color: C.paper });
  fx.in(tl, nw, cue('q1:words') - 0.2); fx.in(tl, nr, cue('q1:rhythm') - 0.2);
  for (const n of [nw, nr]) fx.out(tl, n, cue('q1:Colored') - 0.3);
  // demo strip: memory card -> blank -> test card -> same/different
  const demo = el('div', 'layer'); world.appendChild(demo);
  const mini = (x, cols, txt) => {
    const cd = card(demo, { x, y: 470, w: 380, h: 300, fill: C.ink3, rim: 'rgba(120,140,255,.35)', radius: 28 });
    const s = svgLayer(cd, { w: 380, h: 300 });
    cols.forEach((c, i) => s.appendChild(svg('rect', { x: 60 + (i % 3) * 95, y: 70 + Math.floor(i / 3) * 95, width: 70, height: 70, rx: 10, fill: PAL[c] })));
    const l = label(demo, txt, { x, y: 680, size: 42, color: C.cyan, weight: 800 });
    return [cd, l];
  };
  const d1 = mini(470, ['sun', 'cyan', 'coral', 'mint', 'violet'], '0.5 SECONDS');
  const d2 = mini(960, [], 'A SHORT BLANK');
  const d3 = mini(1450, ['sun', 'cyan', 'blue', 'mint', 'violet'], 'SAME OR DIFFERENT?');
  d1.forEach((n) => fx.in(tl, n, cue('q1:Colored') - 0.15)); ctx.sfx('pop', cue('q1:Colored') - 0.1, { gain: 0.4 });
  d2.forEach((n) => fx.in(tl, n, cue('q1:blank') - 0.2)); ctx.sfx('pop', cue('q1:blank') - 0.15, { gain: 0.4, pitch: 2 });
  d3.forEach((n) => fx.in(tl, n, cue('q1:back') - 0.2)); ctx.sfx('pop', cue('q1:back') - 0.15, { gain: 0.4, pitch: 4 });
  const dq = keyPhrase(top, 'Did one *change* color?', { x: 960, y: 860, size: 88 });
  fx.in(tl, dq, cue('q1:Did') - 0.2); fx.out(tl, dq, cue('q2') - 0.3);
  hide(demo, cue('q2') - 0.3, 0.25);

  // ------------------------------------------------------------ the trials (canvas, pure function of t)
  still(calm, cue('q2') - 0.3, cue('q11') - 0.2, 0.4, 0.5);
  const { g } = canvas2d(stim);
  const T = TRIALS.map((tr) => { const H = ctx.beat(tr.hold); return { ...tr, s: H.s, e: H.e, end: cue(tr.next) - 0.3, rv: cue(tr.reveal) }; });
  const sq = (x, y, col, a) => { if (a <= 0) return; g.globalAlpha = a * 0.45; g.fillStyle = '#02040E'; g.beginPath(); g.roundRect(x - S / 2 + 6, y - S / 2 + 12, S, S, 16); g.fill(); g.globalAlpha = a; g.fillStyle = PAL[col]; g.beginPath(); g.roundRect(x - S / 2, y - S / 2, S, S, 16); g.fill(); g.globalAlpha = 1; };
  const ramp = (t, a, b, d = 0.08) => Math.max(0, Math.min(1, (t - a) / d, (b - t) / d));
  ctx.onFrame((t) => {
    g.clearRect(0, 0, 1920, 1080);
    for (const tr of T) {
      const m0 = tr.s + 0.1, m1 = m0 + 0.5, t0 = m1 + 1.0;
      const am = ramp(t, m0, m1), at = ramp(t, t0, tr.end, 0.08);
      tr.pos.forEach(([x, y], i) => { sq(x, y, tr.mem[i], am); sq(x, y, tr.test[i], at); });
      // reveal ring on the changed square
      if (tr.ch >= 0) {
        const ar = ramp(t, tr.rv + 0.05, tr.end, 0.2);
        if (ar > 0) { const [x, y] = tr.pos[tr.ch]; g.globalAlpha = ar; g.strokeStyle = C.sun; g.lineWidth = 10; g.beginPath(); g.roundRect(x - S / 2 - 22, y - S / 2 - 22, S + 44, S + 44, 26); g.stroke(); g.globalAlpha = 1; }
      }
    }
  });
  T.forEach((tr, i) => {
    ctx.sfx('tick', tr.s + 0.1, { gain: 0.3 }); ctx.sfx('tick', tr.s + 1.6, { gain: 0.3, pitch: 3 });
    // count chip, before the hold
    const n = tr.pos.length;
    const nc = chip(top, `${n} SQUARES`, { x: 960, y: 540, size: 80, color: C.sun });
    const intro = i === 0 ? cue('q2') : cue(['q4:Now', 'q6:Six', 'q8:Now'][i - 1]);
    fx.in(tl, nc, intro - 0.15); fx.out(tl, nc, tr.s - 0.05, { dur: 0.15 });
    // the question under the test array
    const qn = ['q3', 'q5', 'q7', 'q9'][i];
    const q = label(top, 'SAME, OR DIFFERENT?', { x: 960, y: 920, size: 56, color: C.paper, weight: 800 });
    fx.in(tl, q, cue(qn) - 0.1); fx.out(tl, q, tr.rv - 0.2);
    // the answer
    const ans = tr.ch >= 0 ? 'DIFFERENT' : 'SAME';
    const a = label(top, ans, { x: 960, y: 920, size: 80, color: tr.ch >= 0 ? C.sun : C.mint, cls: 't-display' });
    fx.in(tl, a, tr.rv - 0.1); fx.out(tl, a, tr.end); ctx.sfx('ding', tr.rv, { gain: 0.35 });
  });

  // ------------------------------------------------------------ q10: well done, most aren't
  const lobe2 = Lobe(world, { x: 1680, y: 760, size: 190 }); lobe2.idle(ctx, { amp: 5 }); lobe2.look(-1, -0.4);
  fx.in(tl, lobe2, cue('q10:If') - 0.2); lobe2.blink(tl, cue('q10:sure')); lobe2.squint(tl, cue('q10:Most'), 0.6, 0.4);
  fx.out(tl, lobe2, cue('q11') - 0.3);

  // ------------------------------------------------------------ q11: the original; the accuracy curve
  const lobe3 = Lobe(world, { x: 960, y: 520, size: 260 }); lobe3.idle(ctx, { amp: 6 }); lobe3.look(0, -0.5);
  fx.in(tl, lobe3, cue('q11') - 0.2); lobe3.blink(tl, cue('q11:original')); lobe3.surprise(tl, cue('q11:tenth'), 0.5); fx.out(tl, lobe3, cue('q11:With') - 0.35);
  const re = label(top, 'A REAL EXPERIMENT', { x: 960, y: 140, size: 60, color: C.cyan, weight: 800 });
  fx.in(tl, re, cue('q11') - 0.1); fx.out(tl, re, cue('q11:original') - 0.3);
  const tenth = chip(top, 'SHOWN FOR 0.1 SECONDS', { x: 960, y: 140, size: 60, color: C.sun });
  fx.in(tl, tenth, cue('q11:tenth') - 0.2); fx.out(tl, tenth, cue('q11:With') - 0.3);
  const CH = el('div', 'layer'); world.appendChild(CH);
  const cs = svgLayer(CH);
  const X0 = 420, X1 = 1500, Y0 = 790, YT = 260, YG = 560;     // YT = always right, YG = guessing
  const xs8 = (n) => X0 + ((n - 1) / 7) * (X1 - X0);
  cs.appendChild(svg('path', { d: `M${X0} ${YT - 50} L${X0} ${Y0} L${X1 + 40} ${Y0}`, fill: 'none', stroke: 'rgba(244,241,234,.55)', 'stroke-width': 6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
  const gl = svg('line', { x1: X0, y1: YG, x2: X1 + 20, y2: YG, stroke: C.coral, 'stroke-width': 6, 'stroke-dasharray': '18 14', 'stroke-linecap': 'round' }); cs.appendChild(gl);
  const acc = (n) => (n <= 3 ? 0.97 - 0.01 * (n - 1) : 0.95 - 0.30 * (1 - Math.exp(-(n - 3) / 2.2)));
  let d = ''; for (let i = 0; i <= 70; i++) { const n = 1 + (i / 70) * 7; const y = YG - (acc(n) - 0.5) * 2 * (YG - YT); d += (i ? 'L' : 'M') + xs8(n).toFixed(1) + ' ' + y.toFixed(1); }
  const cv = svg('path', { d, fill: 'none', stroke: C.sun, 'stroke-width': 12, 'stroke-linecap': 'round' }); cs.appendChild(cv);
  for (const n of [1, 2, 3, 4, 6, 8]) { cs.appendChild(svg('rect', { x: xs8(n) - 4, y: Y0 - 14, width: 8, height: 28, rx: 4, fill: C.paper })); label(CH, String(n), { x: xs8(n), y: Y0 + 56, size: 52, color: C.paper, weight: 800 }); }
  label(CH, 'NUMBER OF SQUARES', { x: (X0 + X1) / 2, y: Y0 + 125, size: 50, color: C.cyan, weight: 800 });
  const ar = label(CH, 'ALMOST ALWAYS RIGHT', { x: 700, y: YT - 70, size: 52, color: C.sun, weight: 800 });
  const gs = label(CH, 'GUESSING', { x: X1 - 60, y: YG + 50, size: 52, color: C.coral, weight: 800 });
  gsap.set(CH, { autoAlpha: 0 }); show(CH, cue('q11:With') - 0.3, 0.3);
  gsap.set([ar, gs, gl], { autoAlpha: 0 });
  // draw the curve in parts: 1-3, then onward
  cv.setAttribute('pathLength', 1); cv.style.strokeDasharray = 1; gsap.set(cv, { strokeDashoffset: 1 });
  tl.to(cv, { strokeDashoffset: 0.72, duration: 0.8, ease: 'power2.out' }, cue('q11:one') - 0.1);
  fx.in(tl, ar, cue('q11:almost') - 0.15); ctx.sfx('ding', cue('q11:right'), { gain: 0.35 });
  tl.to(cv, { strokeDashoffset: 0, duration: 1.6, ease: 'power1.inOut' }, cue('q11:From') - 0.1); ctx.sfx('swish', cue('q11:From'), { gain: 0.35 });
  const r4 = svg('circle', { cx: xs8(4), cy: YG - (acc(4) - 0.5) * 2 * (YG - YT), r: 26, fill: 'none', stroke: C.cyan, 'stroke-width': 8 }); cs.appendChild(r4);
  gsap.set(r4, { autoAlpha: 0 }); tl.to(r4, { autoAlpha: 1, duration: 0.2 }, cue('q11:four') - 0.1);
  tl.to(gl, { autoAlpha: 1, duration: 0.3 }, cue('q11:guessing') - 0.3); fx.in(tl, gs, cue('q11:guessing') - 0.15);
  hide(CH, cue('q12:near') - 0.45, 0.25);
  const cw = label(top, 'WHAT PEOPLE ACTUALLY HOLD', { x: 960, y: 140, size: 56, color: C.cyan, weight: 800 });
  fx.out(tl, ar, cue('q12:count') - 0.4);
  fx.in(tl, cw, cue('q12:count') - 0.15); fx.out(tl, cw, cue('q12:near') - 0.45);

  // ------------------------------------------------------------ q12: about four; 3 to 5 chunks; not seven
  const P = places(world, { cx: 960, cy: 470, s: 220, gap: 46 });
  gsap.set(P.root, { autoAlpha: 0 }); show(P.root, cue('q12:near') - 0.4, 0.3);
  const n4 = keyPhrase(top, 'Near *4*', { x: 960, y: 200, size: 130 });
  fx.in(tl, n4, cue('q12:four') - 0.15); fx.out(tl, n4, cue('q12:One') - 0.3); ctx.sfx('ding', cue('q12:four'), { gain: 0.4 });
  P.frames.forEach((f, i) => tl.to(f, { attr: { stroke: C.sun }, duration: 0.15 }, cue('q12:four') - 0.1 + i * 0.1));
  const le = label(top, 'ONE LEADING ESTIMATE', { x: 960, y: 170, size: 56, color: C.cyan, weight: 800 });
  fx.in(tl, le, cue('q12:One') - 0.15); fx.out(tl, le, cue('q12:when') - 0.3);
  const c35 = chip(top, '3 TO 5 CHUNKS', { x: 960, y: 720, size: 84, color: C.sun });
  fx.in(tl, c35, cue('q12:three') - 0.15); ctx.sfx('pop', cue('q12:three'), { gain: 0.4 });
  const nrh = chip(top, 'NO REHEARSING', { x: 680, y: 870, size: 54, color: C.coral }), ngr = chip(top, 'NO GROUPING', { x: 1240, y: 870, size: 54, color: C.coral });
  fx.in(tl, nrh, cue('q12:rehearse') - 0.15); fx.in(tl, ngr, cue('q12:group') - 0.15);
  for (const n of [c35, nrh, ngr]) fx.out(tl, n, cue('q12:Not') - 0.3);
  const n7 = keyPhrase(top, 'Not _7_. About *4*.', { x: 960, y: 800, size: 130 });
  fx.in(tl, n7, cue('q12:Not') - 0.15); ctx.sfx('thud', cue('q12:Not') + 0.1, { gain: 0.4 });
  fx.pulse(tl, n7.words[3], cue('q12:About#2') - 0.05, { scale: 1.2, dur: 0.4 });
}
