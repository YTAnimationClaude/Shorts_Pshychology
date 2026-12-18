// Chapter 3 (Experiment 2 / 5): sine-wave speech, then the innocent break (picture A in colour, never named).
// e1: the "player" panel (three tone lines from SWS). sws1: still panel, the clip plays once, a playhead draws the
// lines in behind it. e2: bird? robot? e3: the sentence word by word. sws2: the clip again, each word lights as the
// playhead passes its share of the voiced part. e5-e8b: the whistles talk, ears vary, the 1981 groups, same sound,
// the misheard lyric. e9 + brk: Lobe yawns, then picture A in colour as a calm postcard with NO text anywhere.
import { C, el, svg, clamp } from '/engine/js/core.js';
import { background, place, headline, label, keyPhrase, tag, card, Lobe, fx, figure, canvas2d, stageColors, stageProgress } from '/engine/js/kit.js';
import { drawColour } from './lib/twotone.js';
import { SWS } from './lib/sws_tracks.js';

// ---------------------------------------------------------------- the player (card + tone lines)
const PW = 1500, PH = 540;                       // card size (card px)
const PX0 = 100, PX1 = 1400, PY0 = 70, PY1 = 470; // plot area inside the card
const FMIN = 170, FMAX = 3700;
const COLS = [C.sun, C.coral, C.cyan];
// x spans the voiced part of the clip (the last half second is silent), so the lines fill the panel
let XMAX = 0;
SWS.t.forEach((t, i) => { if (SWS.a[0][i] + SWS.a[1][i] + SWS.a[2][i] > 0.03) XMAX = t; });
XMAX = Math.min(2.0, XMAX + 0.06);
const xOf = (s) => PX0 + (PX1 - PX0) * Math.min(1, s / XMAX);
const yOf = (f) => PY1 - (PY1 - PY0) * (Math.log(f / FMIN) / Math.log(FMAX / FMIN));

function drawTones(g, upto, alpha) {
  if (alpha <= 0.002 || upto <= 0) return;
  g.save(); g.globalAlpha = alpha; g.lineCap = 'round'; g.lineJoin = 'round';
  for (let k = 2; k >= 0; k--) {
    const F = SWS.f[k], A = SWS.a[k]; g.strokeStyle = COLS[k];
    for (let i = 0; i < SWS.t.length - 1; i++) {
      if (SWS.t[i] > upto) break;
      const a = (A[i] + A[i + 1]) / 2; if (A[i] < 0.03 || A[i + 1] < 0.03) continue;
      const t1 = Math.min(SWS.t[i + 1], upto);
      const f1 = F[i] + (F[i + 1] - F[i]) * ((t1 - SWS.t[i]) / (SWS.t[i + 1] - SWS.t[i]));
      g.lineWidth = 4 + 22 * a;
      g.beginPath(); g.moveTo(xOf(SWS.t[i]), yOf(F[i])); g.lineTo(xOf(t1), yOf(f1)); g.stroke();
    }
  }
  g.restore();
}

// ---------------------------------------------------------------- small flat icons (svg, placed by centre)
function icon(parent, w, h, kids, x, y) {
  const s = svg('svg', { width: w, height: h, viewBox: `0 0 ${w} ${h}` }); s.style.overflow = 'visible';
  for (const k of kids) s.appendChild(k); parent.appendChild(s); place(s, x, y); return s;
}
const qMark = (x, y, size = 110) => { const t = svg('text', { x, y, 'font-family': 'Bricolage', 'font-weight': 800, 'font-size': size, fill: C.sun, 'text-anchor': 'middle' }); t.textContent = '?'; return t; };
const shadowE = (cx, cy, rx) => svg('ellipse', { cx, cy, rx, ry: rx * 0.12, fill: 'rgba(3,5,16,.45)' });
function bird(parent, x, y) {
  return icon(parent, 260, 200, [
    shadowE(110, 190, 70),
    svg('path', { d: 'M40 120 C40 70 90 50 130 62 C150 30 200 30 210 62 L240 70 L208 86 C214 140 170 175 120 172 C80 170 40 155 40 120 Z', fill: C.paper }),
    svg('path', { d: 'M208 62 L246 72 L208 84 Z', fill: C.sun }),
    svg('path', { d: 'M70 110 C100 90 140 96 160 120 C130 140 96 140 70 110 Z', fill: '#CFC9BC' }),
    svg('circle', { cx: 180, cy: 64, r: 8, fill: C.ink }),
    svg('path', { d: 'M40 120 L8 104 L20 132 Z', fill: '#CFC9BC' }),
    qMark(250, 30, 120),
  ], x, y);
}
function robot(parent, x, y) {
  return icon(parent, 240, 230, [
    shadowE(110, 222, 80),
    svg('rect', { x: 104, y: 6, width: 12, height: 36, rx: 6, fill: '#CFC9BC' }),
    svg('circle', { cx: 110, cy: 10, r: 12, fill: C.sun }),
    svg('rect', { x: 20, y: 40, width: 180, height: 170, rx: 34, fill: C.paper }),
    svg('rect', { x: 20, y: 150, width: 180, height: 60, rx: 0, fill: '#CFC9BC', opacity: 0.5 }),
    svg('circle', { cx: 74, cy: 110, r: 22, fill: C.ink }),
    svg('circle', { cx: 146, cy: 110, r: 22, fill: C.ink }),
    svg('circle', { cx: 146, cy: 110, r: 8, fill: C.coral }),
    svg('rect', { x: 62, y: 158, width: 96, height: 16, rx: 8, fill: C.ink }),
    svg('path', { d: 'M150 40 L134 76 L156 92 L140 124', fill: 'none', stroke: C.ink, 'stroke-width': 6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }),
    qMark(240, 40, 120),
  ], x, y);
}
function phone(parent, x, y) {
  return icon(parent, 200, 320, [
    shadowE(100, 314, 80),
    svg('rect', { x: 20, y: 0, width: 160, height: 300, rx: 30, fill: C.paper }),
    svg('rect', { x: 34, y: 34, width: 132, height: 210, rx: 12, fill: C.ink3 }),
    svg('rect', { x: 76, y: 14, width: 48, height: 9, rx: 4.5, fill: '#CFC9BC' }),
    svg('circle', { cx: 100, cy: 272, r: 13, fill: '#CFC9BC' }),
    svg('path', { d: 'M64 140 L64 160 M82 118 L82 182 M100 100 L100 200 M118 124 L118 176 M136 146 L136 154', stroke: C.sun, 'stroke-width': 10, 'stroke-linecap': 'round' }),
  ], x, y);
}
function headphones(parent, x, y) {
  return icon(parent, 300, 300, [
    shadowE(150, 294, 110),
    svg('path', { d: 'M40 190 C40 60 260 60 260 190', fill: 'none', stroke: C.paper, 'stroke-width': 26, 'stroke-linecap': 'round' }),
    svg('rect', { x: 14, y: 170, width: 70, height: 110, rx: 30, fill: C.paper }),
    svg('rect', { x: 216, y: 170, width: 70, height: 110, rx: 30, fill: C.paper }),
    svg('rect', { x: 56, y: 184, width: 28, height: 82, rx: 12, fill: '#CFC9BC' }),
    svg('rect', { x: 216, y: 184, width: 28, height: 82, rx: 12, fill: '#CFC9BC' }),
  ], x, y);
}
function note(parent, x, y) {
  return icon(parent, 260, 300, [
    shadowE(130, 294, 90),
    svg('path', { d: 'M80 70 L230 30 L230 70 L80 110 Z', fill: C.sun }),
    svg('rect', { x: 70, y: 76, width: 18, height: 170, fill: C.sun }),
    svg('rect', { x: 216, y: 36, width: 18, height: 170, fill: C.sun }),
    svg('ellipse', { cx: 54, cy: 248, rx: 44, ry: 32, fill: C.sun, transform: 'rotate(-20 54 248)' }),
    svg('ellipse', { cx: 200, cy: 208, rx: 44, ry: 32, fill: C.sun, transform: 'rotate(-20 200 208)' }),
    svg('ellipse', { cx: 40, cy: 240, rx: 14, ry: 8, fill: '#FFE38A', transform: 'rotate(-20 40 240)' }),
  ], x, y);
}
// a small speech bubble of three tone squiggles (no words)
function toneBubble(parent, x, y) {
  const sq = (yy, c) => svg('path', { d: `M40 ${yy} C70 ${yy - 22} 90 ${yy + 22} 120 ${yy} S170 ${yy - 22} 200 ${yy}`, fill: 'none', stroke: c, 'stroke-width': 9, 'stroke-linecap': 'round' });
  return icon(parent, 240, 170, [
    svg('path', { d: 'M30 0 L210 0 Q240 0 240 30 L240 110 Q240 140 210 140 L90 140 L60 170 L64 140 L30 140 Q0 140 0 110 L0 30 Q0 0 30 0 Z', fill: C.ink3 }),
    sq(40, C.cyan), sq(72, C.coral), sq(104, C.sun),
  ], x, y);
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx);
  const calm = ctx.layer('calm', 5), world = ctx.layer('world', 10), ui = ctx.layer('ui', 20);
  for (const l of [world, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);

  const S1 = cue('sws1') + 0.6, S2 = cue('sws2') + 0.6, CLIP = 2.0;
  const E2 = cue('e2'), E4 = cue('e4'), E5 = cue('e5'), E6 = cue('e6'), E7 = cue('e7'), E8 = cue('e8'), E8B = cue('e8b'), E9 = cue('e9');
  const BRK = cue('brk'), BRK_END = ctx.beat('brk').e;
  ctx.sfx('clip:sws', cue('sws1') + 0.6, { gain: 1 });
  ctx.sfx('clip:sws', cue('sws2') + 0.6, { gain: 1 });

  // voiced part of the clip (for the word lighting in sws2)
  let v0 = SWS.dur, v1 = 0;
  SWS.t.forEach((t, i) => { if (SWS.a[0][i] + SWS.a[1][i] + SWS.a[2][i] > 0.08) { v0 = Math.min(v0, t); v1 = Math.max(v1, t); } });

  // ------------------------------------------------------------ still panel (sws1 .. sws2, covers grid / motes / glows)
  const sc = stageColors(stageProgress(ctx, ctx.T0 + cue('sws1')));
  const still = el('div', 'layer', { background: `radial-gradient(1500px 1000px at 50% 42%, ${sc.ink3} 0%, ${sc.ink2} 40%, ${sc.ink} 80%)` });
  still.appendChild(el('div', 'layer', { background: `radial-gradient(95% 95% at 50% 46%, transparent 52%, color-mix(in srgb, ${sc.ink0} 78%, transparent) 100%)` }));
  calm.appendChild(still); gsap.set(still, { autoAlpha: 0 });
  tl.to(still, { autoAlpha: 1, duration: 0.7, ease: 'none' }, cue('sws1') - 0.75);
  tl.to(still, { autoAlpha: 0, duration: 0.8, ease: 'none' }, E5 + 0.1);

  // ------------------------------------------------------------ tag (hidden during the two listens and the break)
  const tg = tag(ui, 'Experiment 2 / 5');
  fx.fadeIn(tl, tg, 0.2, 0.4); fx.fadeOut(tl, tg, cue('sws1') - 0.5, 0.3);
  tl.to(tg, { autoAlpha: 1, duration: 0.3, ease: 'none' }, E2 + 0.1); fx.fadeOut(tl, tg, cue('sws2') - 0.5, 0.3);
  tl.to(tg, { autoAlpha: 1, duration: 0.3, ease: 'none' }, E5 + 0.3); fx.fadeOut(tl, tg, E9 - 0.3, 0.3);

  // ------------------------------------------------------------ player group (card + sentence)
  const grp = el('div', 'layer'); world.appendChild(grp);
  gsap.set(grp, { transformOrigin: '960px 480px' });
  const pc = card(grp, { x: 960, y: 400, w: PW, h: PH, fill: C.ink3, rim: 'rgba(120,140,255,.35)', radius: 40 });
  const { g } = canvas2d(pc, { w: PW, h: PH });
  const full = new OffscreenCanvas(PW, PH); drawTones(full.getContext('2d'), 2.1, 1);   // the whole sound, drawn once (dimmed copy in sws2)
  const P = { draw1: 0, base: 1, head: -1, headA: 0, play: 1, prev: 0, prevA: 0, wob: 0 };
  // play triangle (e1) and the three-tone preview
  ctx.onFrame((t) => {
    g.clearRect(0, 0, PW, PH);
    // faint frequency grid
    g.strokeStyle = 'rgba(244,241,234,.07)'; g.lineWidth = 3;
    for (const f of [250, 500, 1000, 2000]) { g.beginPath(); g.moveTo(PX0 - 30, yOf(f)); g.lineTo(PX1 + 30, yOf(f)); g.stroke(); }
    // play icon
    if (P.play > 0.002) {
      g.save(); g.globalAlpha = P.play; g.fillStyle = C.sun; g.beginPath(); g.moveTo(690, 190); g.lineTo(690, 350); g.lineTo(830, 270); g.closePath(); g.fill(); g.restore();
    }
    // e1 preview: three short sliding tones (not the clip), wobbling up and down on "sliding"
    if (P.prevA > 0.002) {
      g.save(); g.globalAlpha = P.prevA; g.lineCap = 'round';
      [C.cyan, C.coral, C.sun].forEach((c, k) => {
        g.strokeStyle = c; g.lineWidth = 14; g.beginPath();
        const yy = 150 + k * 120, w = Math.min(1, P.prev * 3 - k * 0.6);
        if (w <= 0) return;
        for (let x = 0; x <= 420 * w; x += 6) { const ph = x / 60 + t * 3 * P.wob + k; g[x ? 'lineTo' : 'moveTo'](540 + x, yy + Math.sin(ph) * (10 + 26 * P.wob)); }
        g.stroke();
      });
      g.restore();
    }
    // tone lines: sws1 draws them in behind the playhead; sws2 replays over a dimmed copy
    const p1 = clamp((t - S1) / CLIP) * CLIP, p2 = clamp((t - S2) / CLIP) * CLIP;
    if (t < S2 - 0.5) drawTones(g, t < S1 ? 0 : p1, P.base);
    else { g.save(); g.globalAlpha = P.base * 0.32; g.drawImage(full, 0, 0); g.restore(); drawTones(g, p2, P.base); }
    // playhead
    if (P.headA > 0.002) {
      const ph = t < S2 - 0.5 ? (t < S1 ? 0 : p1) : (t < S2 ? 0 : p2);
      const x = xOf(ph);
      g.save(); g.globalAlpha = P.headA * clamp((XMAX + 0.15 - ph) / 0.15); g.fillStyle = C.paper;
      g.fillRect(x - 3, PY0 - 40, 6, PY1 - PY0 + 80); g.beginPath(); g.arc(x, PY0 - 40, 12, 0, Math.PI * 2); g.fill(); g.restore();
    }
  });
  fx.in(tl, pc, 0.25); ctx.sfx('swish', 0.25, { gain: 0.45 });
  tl.to(P, { play: 0, duration: 0.25 }, cue('e1:three') - 0.3);
  tl.to(P, { prevA: 1, duration: 0.2 }, cue('e1:three') - 0.2); tl.to(P, { prev: 1, duration: 0.7, ease: 'power2.out' }, cue('e1:three') - 0.2);
  tl.to(P, { wob: 1, duration: 0.5 }, cue('e1:sliding') - 0.1);
  tl.to(P, { prevA: 0, duration: 0.35 }, cue('e1:Listen') - 0.1);
  tl.to(P, { headA: 1, duration: 0.3 }, cue('e1:Listen') + 0.1);
  ctx.sfx('pop', cue('e1:three') - 0.15, { gain: 0.4 });

  // Lobe (e1 only, then back from e5)
  const lobe = Lobe(world, { x: 1700, y: 840, size: 170 }); lobe.idle(ctx, { amp: 6 }); lobe.look(-0.8, -0.5);
  fx.in(tl, lobe, 0.6); lobe.blink(tl, 2.0); lobe.squint(tl, cue('e1:Listen'), 0.5, 0.3);
  tl.to(lobe, { autoAlpha: 0, duration: 0.3 }, cue('sws1') - 0.75);

  // sws2 prep: lines dim, playhead back at the start (e4)
  tl.to(P, { base: 0.32, duration: 0.01 }, S2 - 0.5);
  tl.set(P, { base: 1 }, S2 - 0.49);

  // ------------------------------------------------------------ e2: birds? robot?
  const b1 = bird(world, 690, 820), r1 = robot(world, 1230, 815);
  fx.in(tl, b1, cue('e2:Birds') - 0.15); ctx.sfx('pop', cue('e2:Birds') - 0.12, { gain: 0.4 });
  fx.in(tl, r1, cue('e2:robot') - 0.2); ctx.sfx('pop', cue('e2:robot') - 0.15, { gain: 0.4, pitch: 3 });
  fx.out(tl, b1, cue('e2:Most') - 0.2); fx.out(tl, r1, cue('e2:Most') - 0.2);
  const hear = keyPhrase(world, 'Just *whistles*', { x: 960, y: 820, size: 96 });
  fx.in(tl, hear, cue('e2:whistles') - 0.15); fx.out(tl, hear, cue('e3') - 0.15);

  // ------------------------------------------------------------ e3: the sentence, word by word
  const sent0 = keyPhrase(world, 'A *sentence*', { x: 960, y: 820, size: 96 });
  fx.in(tl, sent0, cue('e3:sentence') - 0.15); fx.out(tl, sent0, cue('e3:Where') - 0.3);
  const sent = headline(grp, 'Where were you a year ago?', { x: 960, y: 820, size: 104, width: 1700 });
  gsap.set(sent.words, { autoAlpha: 0 });
  const wcue = ['e3:Where', 'e3:were', 'e3:you', 'e3:a#2', 'e3:year', 'e3:ago'];
  sent.words.forEach((w, i) => tl.fromTo(w, { autoAlpha: 0, y: 30, scale: 0.8 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.25, ease: 'back.out(1.6)', immediateRender: false }, cue(wcue[i]) - 0.08));
  // sws2: each word lights sun while the playhead passes its share of the voiced part
  const share = (v1 - v0) / 6;
  sent.words.forEach((w, i) => {
    const at = S2 + v0 + share * i;
    tl.to(w, { color: C.sun, scale: 1.1, duration: 0.08, ease: 'power2.out' }, at);
    tl.to(w, { color: C.paper, scale: 1, duration: 0.18, ease: 'power2.out' }, at + share);
  });

  // ------------------------------------------------------------ e5: the whistles talk
  tl.to(grp, { scale: 0.66, x: -300, y: -60, duration: 0.7, ease: 'power3.inOut' }, E5 + 0.1);
  tl.to(P, { headA: 0, duration: 0.3 }, E5 + 0.1);
  tl.set(lobe, { x: 1500, y: 450, scale: 300 / 170 }, E5);
  tl.to(lobe, { autoAlpha: 1, duration: 0.35 }, E5 + 0.3); lobe.lookTo(tl, E5 + 0.3, -0.9, -0.1);
  lobe.surprise(tl, cue('e5:suddenly'), 0.9); lobe.blink(tl, cue('e5:once') + 0.2); lobe.squint(tl, cue('e5:stop') - 0.1, 0.6, 0.4);
  const talk = keyPhrase(world, 'The whistles *talk*', { x: 960, y: 860, size: 96 });
  fx.in(tl, talk, cue('e5:whistles') - 0.15); fx.out(tl, talk, E6 - 0.25); ctx.sfx('ding', cue('e5:say'), { gain: 0.4 });
  tl.to(grp, { autoAlpha: 0, duration: 0.3 }, E6 - 0.3);

  // ------------------------------------------------------------ e6: both, never, normal; ears and speakers vary
  tl.to(lobe, { x: 1560, y: 520, scale: 260 / 170, duration: 0.6, ease: 'power3.inOut' }, E6 - 0.2);
  const lb1 = label(world, 'BOTH TIMES', { x: 760, y: 360, size: 56, color: C.cyan, cls: 't-mono' });
  const lb2 = label(world, 'NEVER', { x: 760, y: 480, size: 56, color: C.cyan, cls: 't-mono' });
  fx.in(tl, lb1, cue('e6:both') - 0.15); fx.in(tl, lb2, cue('e6:never') - 0.15);
  lobe.lookTo(tl, cue('e6:both'), -0.9, -0.3);
  const norm = keyPhrase(world, "That's *normal*", { x: 760, y: 860, size: 96 });
  fx.in(tl, norm, cue('e6:normal') - 0.15); lobe.blink(tl, cue('e6:normal') + 0.1);
  fx.out(tl, lb1, cue('e6:Ears') - 0.3); fx.out(tl, lb2, cue('e6:Ears') - 0.3);
  const ph = phone(world, 600, 430), hp = headphones(world, 960, 430);
  fx.in(tl, ph, cue('e6:Ears') - 0.15); fx.in(tl, hp, cue('e6:speakers') - 0.15);
  ctx.sfx('pop', cue('e6:Ears') - 0.1, { gain: 0.35 }); ctx.sfx('pop', cue('e6:speakers') - 0.1, { gain: 0.35, pitch: 3 });
  const vary = label(world, 'VARIES', { x: 780, y: 680, size: 56, color: C.cyan, cls: 't-mono' });
  fx.in(tl, vary, cue('e6:vary') - 0.15);
  for (const n of [ph, hp, vary, norm]) fx.out(tl, n, E7 - 0.25);
  tl.to(lobe, { autoAlpha: 0, duration: 0.25 }, E7 - 0.25);

  // ------------------------------------------------------------ e7: 1981, two groups
  const yr = headline(world, '*1981*', { x: 960, y: 170, size: 130, width: 800 });
  fx.in(tl, yr, cue('e7:nineteen') - 0.15); ctx.sfx('pop', cue('e7:nineteen') - 0.1, { gain: 0.4 });
  fx.out(tl, yr, cue('e7:Told') - 0.3);
  const group = (cx, labelText, at, figColor) => {
    const lab = label(world, labelText, { x: cx, y: 330, size: 52, color: C.cyan, cls: 't-mono' });
    const figs = [-1.5, -0.5, 0.5, 1.5].map((k) => figure(world, { x: cx + k * 120, y: 500, size: 120, color: figColor }));
    fx.in(tl, lab, at); figs.forEach((f, i) => fx.in(tl, f, at + 0.05 + i * 0.06, { dur: 0.3 }));
    ctx.sfx('pop', at + 0.05, { gain: 0.35 });
    return [lab, ...figs];
  };
  const gA = group(540, 'TOLD NOTHING', cue('e7:Listeners') - 0.1, C.paper);
  const bub = toneBubble(world, 540, 680); fx.in(tl, bub, cue('e7:science') - 0.15);
  const resA = headline(world, 'Whistles, bleeps', { x: 540, y: 840, size: 72, width: 760 });
  fx.in(tl, resA, cue('e7:bleeps') - 0.2);
  const gB = group(1380, "TOLD: IT'S SPEECH", cue('e7:Told') - 0.1, C.paper);
  const noteB = el('div', 'abs', { width: '200px', height: '150px', borderRadius: '18px', background: C.paper, boxShadow: '0 14px 24px rgba(2,4,14,.45)' });
  [0, 1, 2].forEach((i) => noteB.appendChild(el('div', 'abs', { left: '28px', top: 34 + i * 34 + 'px', width: (i === 2 ? 90 : 144) + 'px', height: '12px', borderRadius: '6px', background: C.ink3 })));
  world.appendChild(noteB); place(noteB, 1380, 680, { rotation: 3 }); fx.in(tl, noteB, cue('e7:write') - 0.25);
  const resB = headline(world, '*Words*', { x: 1380, y: 845, size: 100, width: 700 });
  fx.in(tl, resB, cue('e7:write') - 0.1); ctx.sfx('ding', cue('e7:write') - 0.1, { gain: 0.4 });
  const div = el('div', 'abs', { left: '958px', top: '300px', width: '4px', height: '600px', borderRadius: '2px', background: 'rgba(244,241,234,.14)' }); world.appendChild(div);
  fx.fadeIn(tl, div, cue('e7:Told') - 0.1, 0.3);
  for (const n of [...gA, ...gB, bub, resA, noteB, resB, div]) fx.out(tl, n, E8 - 0.3);

  // ------------------------------------------------------------ e8: the same sound (static lines)
  tl.set(sent, { autoAlpha: 0 }, E8 - 0.3);
  tl.set(grp, { scale: 0.85, x: 0, y: 40 }, E8 - 0.3);
  tl.to(grp, { autoAlpha: 1, duration: 0.35 }, E8 - 0.05); ctx.sfx('swish', E8 - 0.05, { gain: 0.4 });
  const same = label(world, 'SAME SOUND', { x: 960, y: 760, size: 56, color: C.cyan, cls: 't-mono' });
  fx.in(tl, same, cue('e8:never') - 0.15);
  tl.set(lobe, { x: 1660, y: 830, scale: 200 / 170 }, E8 - 0.3);
  tl.to(lobe, { autoAlpha: 1, duration: 0.3 }, cue('e8:What') - 0.1); lobe.lookTo(tl, cue('e8:What') - 0.1, -0.8, -0.8);
  lobe.surprise(tl, cue('e8:brain') - 0.05, 0.8); ctx.sfx('pop', cue('e8:What') - 0.1, { gain: 0.35 });
  const lis = keyPhrase(world, '_Your_ _brain_ listened', { x: 820, y: 880, size: 80 });
  fx.in(tl, lis, cue('e8:listening') - 0.2);
  fx.out(tl, same, E8B - 0.3); fx.out(tl, lis, E8B - 0.3); tl.to(grp, { autoAlpha: 0, duration: 0.3 }, E8B - 0.3);

  // ------------------------------------------------------------ e8b: a misheard song lyric
  const nt = note(world, 470, 470); fx.in(tl, nt, cue('e8b:song') - 0.2); ctx.sfx('pop', cue('e8b:song') - 0.15, { gain: 0.4 });
  const LX = 820, LW = 640;
  const lyr = [330, 470, 610].map((y, i) => {
    const b = el('div', 'abs', { left: LX + 'px', top: y - 22 + 'px', width: (i === 1 ? LW : LW - 120 + i * 40) + 'px', height: '44px', borderRadius: '22px', background: 'rgba(244,241,234,.55)' });
    world.appendChild(b); fx.in(tl, b, cue('e8b:lyric') - 0.15 + i * 0.08, { dur: 0.3, y: 10 }); return b;
  });
  tl.to(lyr[1], { background: C.coral, duration: 0.25 }, cue('e8b:misheard') - 0.1);
  tl.to(lyr[1], { x: '+=10', duration: 0.07, yoyo: true, repeat: 3, ease: 'sine.inOut' }, cue('e8b:misheard'));
  const mis = label(world, 'MISHEARD', { x: LX + LW / 2, y: 410, size: 52, color: C.coral, cls: 't-mono' });
  fx.in(tl, mis, cue('e8b:misheard') - 0.1);
  const strike = el('div', 'abs', { left: LX - 20 + 'px', top: '466px', width: LW + 40 + 'px', height: '10px', borderRadius: '5px', background: C.paper, transformOrigin: '0 50%' });
  world.appendChild(strike); gsap.set(strike, { scaleX: 0, autoAlpha: 0 });
  tl.to(strike, { autoAlpha: 1, scaleX: 1, duration: 0.3, ease: 'power2.out' }, cue('e8b:read') - 0.1);
  // the misheard line (and its strike) leave, the real line takes its place
  fx.out(tl, mis, cue('e8b:real') - 0.25); tl.to([lyr[1], strike], { autoAlpha: 0, duration: 0.2 }, cue('e8b:real') - 0.2);
  const fixd = el('div', 'abs', { left: LX + 'px', top: 448 + 'px', width: LW + 'px', height: '44px', borderRadius: '22px', background: C.mint }); world.appendChild(fixd);
  fx.in(tl, fixd, cue('e8b:real') - 0.02, { dur: 0.3, y: 10 });
  const realL = label(world, 'REAL WORDS', { x: LX + LW / 2, y: 410, size: 52, color: C.cyan, cls: 't-mono' });
  fx.in(tl, realL, cue('e8b:words') - 0.1); ctx.sfx('ding', cue('e8b:words') - 0.05, { gain: 0.35 });
  tl.to(nt, { scale: 1.12, duration: 0.18, yoyo: true, repeat: 1, ease: 'power2.out' }, cue('e8b:never') - 0.1);
  tl.set(lobe, { x: 1640, y: 820, scale: 200 / 170 }, E8B - 0.3); lobe.lookTo(tl, E8B, -0.9, -0.5);
  lobe.blink(tl, cue('e8b:never') + 0.2);
  for (const n of [nt, ...lyr, strike, fixd, realL]) fx.out(tl, n, E9 - 0.3);

  // ------------------------------------------------------------ e9: a short break (Lobe stretches and yawns)
  tl.to(lobe, { x: 960, y: 520, scale: 340 / 170, duration: 0.7, ease: 'power3.inOut' }, E9 - 0.2);
  lobe.lookTo(tl, E9, 0, 0);
  tl.to(lobe, { scaleY: (340 / 170) * 1.14, scaleX: (340 / 170) * 0.9, duration: 0.5, ease: 'power2.out' }, cue('e9:short') - 0.2);
  tl.to(lobe.state, { lid: 0.85, dy: -0.4, duration: 0.4, onUpdate: lobe.apply }, cue('e9:short') - 0.2);
  tl.to(lobe, { scaleY: 340 / 170, scaleX: 340 / 170, duration: 0.5, ease: 'back.out(2)' }, cue('e9:before'));
  tl.to(lobe.state, { lid: 0, dy: 0, duration: 0.3, onUpdate: lobe.apply }, cue('e9:next'));
  ctx.sfx('swish', cue('e9:short') - 0.2, { gain: 0.3, pitch: -4 });
  // Lobe moves aside, small, and looks happily at the postcard (smiling eyes)
  tl.to(lobe, { x: 1620, y: 760, scale: 210 / 170, duration: 0.6, ease: 'power3.inOut' }, BRK - 0.9);
  lobe.lookTo(tl, BRK - 0.5, -0.95, -0.35, 0.3);
  tl.to(lobe.state, { lid: 0.32, duration: 0.3, onUpdate: lobe.apply }, BRK + 0.2);
  lobe.blink(tl, BRK + 2.4);

  // ------------------------------------------------------------ brk: picture A in colour, a calm postcard. NO text.
  const post = el('div', 'abs', { left: '574px', top: '134px', width: '772px', height: '772px', borderRadius: '22px', background: '#CFC9BC', overflow: 'hidden',
    boxShadow: '0 34px 60px rgba(2,4,14,.5), 0 6px 0 rgba(2,4,14,.35)' });
  const pcv = document.createElement('canvas'); pcv.width = 760; pcv.height = 760; Object.assign(pcv.style, { position: 'absolute', left: '6px', top: '6px', borderRadius: '16px' });
  post.appendChild(pcv); world.appendChild(post);
  drawColour(pcv.getContext('2d'), 'A', { x: 0, y: 0, size: 760 });
  gsap.set(post, { rotation: -2, autoAlpha: 0, scale: 0.97, transformOrigin: '50% 50%' });
  tl.to(post, { autoAlpha: 1, scale: 1, duration: 0.6, ease: 'power2.out' }, BRK - 0.4);
  ctx.sfx('shimmer', BRK - 0.4, { gain: 0.2 });
  void BRK_END;
}
