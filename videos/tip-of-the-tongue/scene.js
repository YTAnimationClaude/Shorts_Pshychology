// Tip of the tongue (Brown & McNeill 1966; Burke, MacKay, Worthley & Wade 1991; Brown 1991). Format "why-you",
// with a live induction (the classic study's sextant clue).
// Storyboard (stage x 70–1010, y 290–1200; captions ~1310):
//  1 hook    frame 0: "YOUR BRAIN KNOWS THIS WORD / BUT WON'T *TELL* YOU." (captions off). A clue card: a sea horizon,
//            the sun, an angle arc; the clue "THE TOOL SAILORS USED TO MEASURE THE ANGLE OF THE SUN"; seven empty
//            letter tiles. Lobe bottom right, squinting at the tiles.
//  2 test    headline goes; the clue is read (captions off, the card shows the words); the arc and the sun pulse.
//  3 stuck   silent hold: a sun kicker "IT'S RIGHT THERE..." and a search shimmer running along the empty tiles.
//  4 feel    pill "ALMOST..."; the first tile lights: "S" (sun), rings, label "FIRST LETTER".
//  5 answer  the other six letters pop in: SEXTANT (captions off); Lobe surprised.
//  6 why     card out; headline "SO WHY DOES THIS *HAPPEN?*" (captions off); Lobe big in the middle.
//  7 twice   kicker "ONE WORD, TWO FILES"; two boxes: MEANING (the sun-angle icon) and SOUND (a speaker with waves).
//  8 meaning the MEANING box turns sun, a check mark pops.
//  9 bridge  kicker "ONE LEADING IDEA"; a dashed bridge from MEANING to SOUND draws, flickers, turns coral: pill "WEAK".
// 10 scraps  two scraps cross the bridge from SOUND to MEANING: an "S" tile and two syllable dots; labels under them.
// 11 study   kicker "IN ONE STUDY"; ten guessed first letters; on "half" the five S's light sun: "FIRST LETTER RIGHT".
// 12 name    headline "IT'S CALLED THE *TIP OF THE TONGUE*" (captions off); a mouth with the "S" tile on the tongue tip.
// 13 often   kicker "MOST PEOPLE"; a week of seven day tiles, one lit coral with the stuck "S".
// 14 line    headline "THE WORD ISN'T GONE. / ONLY ITS *SOUND* IS STUCK." (captions off); Lobe in the middle.
// 15 loop    back to the clue card with empty tiles, Lobe bottom right; the hook headline returns.
import { background, headline, label, kicker, fx, canvas, Lobe, place, rings, C, svg } from '/engine/js/kit.js';

export const tail = 0.35;
export const thumbAt = 0;
export const thumb = { line: 'YOU KNOW IT.\nYOU CAN\'T *SAY* IT.' };
export const captionPos = { y: 1310, yQuiet: 1290 };

const WORD = 'SEXTANT';
const TILE = { w: 92, h: 104, gap: 14, y: 985 };
const tileX = (i) => 540 + (i - 3) * (TILE.w + TILE.gap);
const LB = { x: 905, y: 1165, size: 165 };
const HY = 365;

function box(parent, w, h, x, y) {      // an SVG centred on (x, y) with its origin in the middle
  const s = svg('svg', { width: w, height: h, viewBox: `${-w / 2} ${-h / 2} ${w} ${h}` });
  s.style.overflow = 'visible';
  parent.appendChild(s); place(s, x, y);
  return s;
}
const pill = (L, txt, color, x, y, size = 50) => {
  const n = label(L, txt, { x, y, size, color, cls: 't-display' });
  n.style.padding = '8px 30px'; n.style.borderRadius = '60px'; n.style.border = `5px solid ${color}`;
  gsap.set(n, { autoAlpha: 0 }); return n;
};
const text = (parent, s, x, y, size, fill) => {
  const n = svg('text', { x, y, 'text-anchor': 'middle', 'dominant-baseline': 'central', fill, class: 't-display', 'font-size': size });
  n.textContent = s; parent.appendChild(n); return n;
};
// the sun-over-the-sea icon with the angle arc, drawn round (0, 0)
function sunAngle(g, s = 1, arcStroke = C.sun) {
  const k = (v) => v * s;
  const sea = `M${k(-300)} ${k(80)} ` + Array.from({ length: 6 }, (_, i) => `q${k(25)} ${k(-14)} ${k(50)} 0 q${k(25)} ${k(14)} ${k(50)} 0`).join(' ');
  g.appendChild(svg('path', { d: sea, fill: 'none', stroke: C.cyan, 'stroke-width': k(8), 'stroke-linecap': 'round' }));
  const sun = svg('circle', { cx: k(190), cy: k(-60), r: k(40), fill: C.sun }); g.appendChild(sun);
  const ox = k(-240), oy = k(80), sx = k(190), sy = k(-60);
  g.appendChild(svg('line', { x1: ox, y1: oy, x2: sx - k(30), y2: sy + k(10), stroke: C.paper, 'stroke-width': k(6), 'stroke-dasharray': `${k(14)} ${k(12)}`, 'stroke-linecap': 'round', opacity: 0.8 }));
  const a = Math.atan2(oy - sy, sx - ox), R = k(170);
  const arc = svg('path', { d: `M${ox + R} ${oy} A${R} ${R} 0 0 0 ${(ox + R * Math.cos(a)).toFixed(1)} ${(oy - R * Math.sin(a)).toFixed(1)}`, fill: 'none', stroke: arcStroke, 'stroke-width': k(9), 'stroke-linecap': 'round' });
  g.appendChild(arc);
  return { sun, arc };
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  const END = ctx.dur + tail;
  background(ctx, { glowA: C.violet, glowB: C.cyan });
  const back = canvas(ctx.layer('back', 5));
  const L = ctx.layer('main', 10);
  const mid = canvas(ctx.layer('mid', 11));
  const T = ctx.layer('top', 14);
  const over = canvas(ctx.layer('overlay', 20));

  // ---------------------------------------------------------- phase 1: the clue card (frame 0)
  const card = svg('g', {}); back.appendChild(card);
  card.appendChild(svg('rect', { x: 100, y: 500, width: 880, height: 590, rx: 44, fill: C.ink3 }));
  const icon = svg('g', { transform: 'translate(540 620)' }); card.appendChild(icon);
  const ic = sunAngle(icon, 0.72);
  const clue = label(L, 'THE TOOL SAILORS USED TO\nMEASURE THE ANGLE OF THE SUN', { x: 540, y: 820, size: 50, color: C.paper, cls: 't-display' });
  const tiles = svg('g', {}); mid.appendChild(tiles);
  const tileR = [], tileHot = [], letters = [];
  for (let i = 0; i < 7; i++) {
    const x = tileX(i);
    const g = svg('g', { transform: `translate(${x} ${TILE.y})` }); tiles.appendChild(g);
    const r = svg('rect', { x: -TILE.w / 2, y: -TILE.h / 2, width: TILE.w, height: TILE.h, rx: 16, fill: C.ink2 }); g.appendChild(r);
    g.appendChild(svg('rect', { x: -26, y: TILE.h / 2 - 22, width: 52, height: 7, rx: 3.5, fill: C.line }));
    const hot = svg('rect', { x: -TILE.w / 2, y: -TILE.h / 2, width: TILE.w, height: TILE.h, rx: 16, fill: 'none', stroke: C.sun, 'stroke-width': 6, opacity: 0 });
    g.appendChild(hot);
    const t = text(g, WORD[i], 0, -4, 70, i === 0 ? C.sun : C.paper); t.setAttribute('opacity', 0);
    tileR.push(r); tileHot.push(hot); letters.push(t);
  }
  const cardSet = [card, clue, tiles];

  const lobe = Lobe(L, { x: LB.x, y: LB.y, size: LB.size, shadow: false });
  lobe.idle(ctx, { amp: 4, speed: 1.2 });
  lobe.look(-0.9, -0.6);

  const h1 = headline(T, "YOUR BRAIN KNOWS THIS WORD\nBUT WON'T *TELL* YOU.", { y: HY, size: 76 });

  // ---------------------------------------------------------- phase 2: the clue is read
  const tT = cue('test');
  fx.out(tl, h1, tT - 0.15);
  ctx.sfx('swish', tT - 0.12, { gain: 0.45 });
  fx.pulse(tl, clue, cue('test:tool') - 0.1, { scale: 1.05 });
  const tA = cue('test:angle') - 0.1;
  tl.fromTo(ic.arc, { attr: { 'stroke-width': 6.5 } }, { attr: { 'stroke-width': 13 }, duration: 0.25, yoyo: true, repeat: 1 }, tA);
  ctx.sfx('tick', tA, { gain: 0.5 });
  const tSun = cue('test:sun') - 0.1;
  tl.fromTo(ic.sun, { attr: { r: 28.8 } }, { attr: { r: 38 }, duration: 0.22, yoyo: true, repeat: 1 }, tSun);
  ctx.sfx('pop', tSun, { gain: 0.45 });
  lobe.lookTo(tl, tT + 0.2, -1, -0.9, 0.3);
  lobe.lookTo(tl, cue('test.end'), -1, -0.3, 0.3);

  // ---------------------------------------------------------- phase 3: silent hold, the search shimmer
  const tH0 = cue('stuck'), tH1 = cue('feel');
  const kThere = kicker(T, "IT'S RIGHT THERE...", { y: 400, color: C.sun });
  gsap.set(kThere, { autoAlpha: 0 });
  fx.in(tl, kThere, tH0 - 0.05);
  ctx.sfx('rise', tH0, { gain: 0.25 });
  lobe.squint(tl, tH0 + 0.1, 0.6, 1.4);
  ctx.onFrame((t) => {
    const on = t > tH0 && t < tH1 + 0.1;
    for (let i = 0; i < 7; i++) {
      let v = 0;
      if (on) { const ph = ((t - tH0) * 1.6 - i * 0.12); const c = ph - Math.floor(ph); v = Math.max(0, 1 - Math.abs(c - 0.5) * 5); }
      tileR[i].setAttribute('fill', v > 0.01 ? `rgba(61,220,255,${(0.08 + 0.3 * v).toFixed(3)})` : C.ink2);
    }
  });

  // ---------------------------------------------------------- phase 4: you can almost feel it, even the first letter
  const tF = cue('feel');
  fx.out(tl, kThere, tF - 0.1);
  const pAlm = pill(T, 'ALMOST...', C.sun, 540, 400, 52);
  fx.in(tl, pAlm, cue('feel:almost') - 0.1);
  ctx.sfx('pop', cue('feel:almost') - 0.1, { gain: 0.45 });
  const tS = cue('feel:first') - 0.12;
  tl.to(letters[0], { attr: { opacity: 1 }, duration: 0.15 }, tS);
  tl.to(tileHot[0], { attr: { opacity: 1 }, duration: 0.15 }, tS);
  const r1 = rings(over, [[tileX(0), TILE.y]], { color: C.sun, width: 7 });
  fx.rings(tl, r1, tS, { r1: 50, r2: 130, dur: 0.6 });
  ctx.sfx('ding', tS, { gain: 0.5 });
  const lFirst = label(T, 'FIRST LETTER', { x: tileX(0) + 70, y: TILE.y + 78, size: 34, color: C.sun, cls: 't-display' });
  gsap.set(lFirst, { autoAlpha: 0 });
  fx.in(tl, lFirst, tS + 0.05);
  lobe.lookTo(tl, tS, -1, -0.5, 0.25);

  // ---------------------------------------------------------- phase 5: it's a sextant
  const tAn = cue('answer:sextant') - 0.15;
  fx.out(tl, pAlm, cue('answer') - 0.1); fx.out(tl, lFirst, cue('answer') - 0.1);
  for (let i = 1; i < 7; i++) {
    tl.to(letters[i], { attr: { opacity: 1 }, duration: 0.1 }, tAn + i * 0.06);
    tl.to(tileHot[i], { attr: { opacity: 1 }, duration: 0.1 }, tAn + i * 0.06);
  }
  ctx.sfx('ding', tAn + 0.2, { gain: 0.55 });
  const pSx = pill(T, 'SEXTANT', C.sun, 540, 400, 60);
  fx.in(tl, pSx, tAn + 0.1);
  lobe.surprise(tl, tAn + 0.2, 0.6);

  // ---------------------------------------------------------- phase 6: so why does this happen?
  const tW = cue('why');
  fx.out(tl, pSx, tW - 0.18);
  for (const n of cardSet) tl.to(n, { autoAlpha: 0, duration: 0.22 }, tW - 0.18);
  ctx.sfx('whoosh', tW - 0.15, { gain: 0.55 });
  const h2 = headline(T, 'SO WHY DOES THIS\n*HAPPEN?*', { y: 400, size: 96 });
  gsap.set(h2, { autoAlpha: 0 });
  fx.words(tl, h2, tW - 0.05, { stagger: 0.09 });
  tl.to(lobe, { x: 540, y: 830, scale: 1.55, duration: 0.55, ease: ctx.EASE.move }, tW - 0.1);
  lobe.lookTo(tl, tW + 0.25, 0, -1, 0.3);

  // ---------------------------------------------------------- phase 7: a word is filed twice: meaning and sound
  const tTw = cue('twice');
  fx.out(tl, h2, tTw - 0.18);
  ctx.sfx('swish', tTw - 0.15, { gain: 0.5 });
  tl.to(lobe, { x: 540, y: 1125, scale: 0.8, duration: 0.55, ease: ctx.EASE.move }, tTw - 0.2);
  lobe.lookTo(tl, tTw + 0.3, -0.6, -1, 0.3);
  const k1 = kicker(T, 'ONE WORD, TWO FILES', { y: 400 });
  gsap.set(k1, { autoAlpha: 0 });
  fx.in(tl, k1, tTw);
  const BX = { l: 290, r: 790, y: 760, w: 320, h: 400 };
  const mkBox = (x, title, color) => {
    const b = box(L, BX.w, BX.h, x, BX.y);
    const bg = svg('rect', { x: -BX.w / 2, y: -BX.h / 2, width: BX.w, height: BX.h, rx: 36, fill: C.ink3 }); b.appendChild(bg);
    const edge = svg('rect', { x: -BX.w / 2 + 4, y: -BX.h / 2 + 4, width: BX.w - 8, height: BX.h - 8, rx: 32, fill: 'none', stroke: C.sun, 'stroke-width': 8, opacity: 0 }); b.appendChild(edge);
    text(b, title, 0, BX.h / 2 - 52, 44, color);
    gsap.set(b, { autoAlpha: 0 });
    return { b, edge };
  };
  const bM = mkBox(BX.l, 'MEANING', C.cyan);
  const mIcon = svg('g', { transform: 'translate(0 -40) ' }); bM.b.appendChild(mIcon);
  sunAngle(mIcon, 0.52);
  const bS = mkBox(BX.r, 'SOUND', C.cyan);
  const spk = svg('g', { transform: 'translate(-30 -45)' }); bS.b.appendChild(spk);
  spk.appendChild(svg('path', { d: 'M-70 -30 L-35 -30 L5 -70 L5 70 L-35 30 L-70 30 Z', fill: C.paper }));
  for (let i = 0; i < 3; i++) {
    const r = 38 + i * 30;
    spk.appendChild(svg('path', { d: `M${25 + r * Math.cos(-0.8)} ${r * Math.sin(-0.8)} A${r} ${r} 0 0 1 ${25 + r * Math.cos(0.8)} ${r * Math.sin(0.8)}`, fill: 'none', stroke: C.paper, 'stroke-width': 10, 'stroke-linecap': 'round', opacity: 1 - i * 0.25 }));
  }
  fx.in(tl, bM.b, cue('twice:means') - 0.15);
  ctx.sfx('pop', cue('twice:means') - 0.15, { gain: 0.5 });
  fx.in(tl, bS.b, cue('twice:sounds') - 0.15);
  ctx.sfx('pop', cue('twice:sounds') - 0.15, { gain: 0.5 });

  // ---------------------------------------------------------- phase 8: you found the meaning just fine
  const tMf = cue('meaning:meaning') - 0.12;
  tl.to(bM.edge, { attr: { opacity: 1 }, duration: 0.2 }, tMf);
  const check = svg('path', { d: `M${BX.l - 40} ${BX.y - 250} l30 30 l60 -64`, fill: 'none', stroke: C.sun, 'stroke-width': 14, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  over.appendChild(check);
  gsap.set(check, { opacity: 0 });
  tl.set(check, { opacity: 1 }, cue('meaning:fine') - 0.15);
  fx.draw(tl, check, cue('meaning:fine') - 0.15, 0.3);
  ctx.sfx('ding', cue('meaning:fine') - 0.12, { gain: 0.45 });
  lobe.lookTo(tl, tMf, -1, -0.5, 0.3);

  // ---------------------------------------------------------- phase 9: the bridge to its sound is weak
  const tB = cue('bridge');
  fx.out(tl, k1, tB - 0.12);
  const k2 = kicker(T, 'ONE LEADING IDEA', { y: 400 });
  gsap.set(k2, { autoAlpha: 0 });
  fx.in(tl, k2, tB);
  const bx0 = BX.l + BX.w / 2 - 6, bx1 = BX.r - BX.w / 2 + 6;
  const brG = svg('g', {}); back.appendChild(brG);
  const brCyan = svg('line', { x1: bx0, y1: BX.y, x2: bx1, y2: BX.y, stroke: C.cyan, 'stroke-width': 12, 'stroke-linecap': 'round' });
  const brWeak = svg('line', { x1: bx0, y1: BX.y, x2: bx1, y2: BX.y, stroke: C.coral, 'stroke-width': 8, 'stroke-dasharray': '10 22', 'stroke-linecap': 'round', opacity: 0 });
  brG.appendChild(brCyan); brG.appendChild(brWeak);
  gsap.set(brCyan, { opacity: 0 });
  tl.set(brCyan, { opacity: 1 }, cue('bridge:bridge') - 0.15);
  fx.draw(tl, brCyan, cue('bridge:bridge') - 0.15, 0.35);
  ctx.sfx('swish', cue('bridge:bridge') - 0.15, { gain: 0.4 });
  const tWk = cue('bridge:weak') - 0.15;
  tl.to(brCyan, { opacity: 0, duration: 0.08, repeat: 3, yoyo: true }, tWk - 0.35);
  tl.set(brCyan, { opacity: 0 }, tWk);
  tl.set(brWeak, { opacity: 1 }, tWk);
  ctx.sfx('crunch', tWk, { gain: 0.4, pitch: -3 });
  const pWeak = pill(T, 'WEAK', C.coral, 540, BX.y - 250, 44);
  fx.in(tl, pWeak, tWk + 0.05);
  lobe.squint(tl, tWk, 0.6, 0.4);

  // ---------------------------------------------------------- phase 10: only scraps get across
  const tSc = cue('scraps');
  fx.out(tl, pWeak, tSc - 0.1);
  const sTile = box(T, 100, 110, BX.r, BX.y);
  sTile.appendChild(svg('rect', { x: -44, y: -50, width: 88, height: 100, rx: 16, fill: C.ink2, stroke: C.sun, 'stroke-width': 6 }));
  text(sTile, 'S', 0, -2, 66, C.sun);
  gsap.set(sTile, { autoAlpha: 0, scale: 0.6 });
  const tS1 = cue('scraps:first') - 0.25;
  tl.to(sTile, { autoAlpha: 1, scale: 1, duration: 0.2 }, tS1);
  tl.to(sTile, { x: BX.l, y: BX.y + 290, duration: 0.6, ease: ctx.EASE.move }, tS1 + 0.15);
  ctx.sfx('whoosh', tS1 + 0.1, { gain: 0.4 });
  const lS = label(T, 'FIRST LETTER', { x: BX.l, y: BX.y + 380, size: 36, color: C.sun, cls: 't-display' });
  gsap.set(lS, { autoAlpha: 0 }); fx.in(tl, lS, tS1 + 0.6);
  const dots = box(T, 140, 60, BX.r, BX.y);
  dots.appendChild(svg('circle', { cx: -30, cy: 0, r: 22, fill: C.sun }));
  dots.appendChild(svg('circle', { cx: 30, cy: 0, r: 22, fill: C.sun }));
  gsap.set(dots, { autoAlpha: 0, scale: 0.6 });
  const tS2 = cue('scraps:syllables') - 0.3;
  tl.to(dots, { autoAlpha: 1, scale: 1, duration: 0.2 }, tS2);
  tl.to(dots, { x: BX.r, y: BX.y + 290, duration: 0.5, ease: ctx.EASE.move }, tS2 + 0.12);
  ctx.sfx('pop', tS2 + 0.5, { gain: 0.45 });
  const lD = label(T, '2 SYLLABLES', { x: BX.r, y: BX.y + 380, size: 36, color: C.sun, cls: 't-display' });
  gsap.set(lD, { autoAlpha: 0 }); fx.in(tl, lD, tS2 + 0.5);
  lobe.lookTo(tl, tS1 + 0.3, -1, -0.2, 0.3);

  // ---------------------------------------------------------- phase 11: in one study: the first letter about half the time
  const tSt = cue('study');
  const p10 = [k2, bM.b, bS.b, brG, check, sTile, dots, lS, lD];
  for (const n of p10) tl.to(n, { autoAlpha: 0, duration: 0.2 }, tSt - 0.2);
  ctx.sfx('whoosh', tSt - 0.18, { gain: 0.5 });
  const k3 = kicker(T, 'IN ONE STUDY', { y: 400 });
  gsap.set(k3, { autoAlpha: 0 });
  fx.in(tl, k3, tSt);
  const guesses = 'SBSMSCSTSP';
  const gG = [], gHot = [];
  for (let i = 0; i < 10; i++) {
    const x = 200 + (i % 5) * 170, y = i < 5 ? 640 : 840;
    const g = box(L, 140, 150, x, y);
    const r = svg('rect', { x: -62, y: -70, width: 124, height: 140, rx: 20, fill: C.ink3 }); g.appendChild(r);
    const isS = guesses[i] === 'S';
    const t = text(g, guesses[i], 0, -2, 84, C.mute);
    if (isS) gHot.push({ r, t });
    gsap.set(g, { autoAlpha: 0 });
    fx.in(tl, g, tSt + 0.05 + i * 0.04, { dur: 0.25 });
    gG.push(g);
  }
  const tHf = cue('study:half') - 0.2;
  gHot.forEach(({ r, t }, i) => {
    tl.to(r, { attr: { fill: C.sun }, duration: 0.12 }, tHf + i * 0.07);
    tl.to(t, { attr: { fill: C.ink }, duration: 0.12 }, tHf + i * 0.07);
  });
  ctx.sfx('rise', tHf - 0.1, { gain: 0.3 });
  const lRight = label(T, 'FIRST LETTER RIGHT', { x: 540, y: 1040, size: 52, color: C.sun, cls: 't-display' });
  gsap.set(lRight, { autoAlpha: 0 });
  fx.in(tl, lRight, tHf + 0.3);
  ctx.sfx('ding', tHf + 0.3, { gain: 0.45 });
  tl.to(lobe, { x: 905, y: 1170, scale: 0.85, duration: 0.5, ease: ctx.EASE.move }, tSt - 0.2);
  lobe.lookTo(tl, tSt + 0.2, -1, -0.5, 0.3);

  // ---------------------------------------------------------- phase 12: it's called the tip of the tongue
  const tN = cue('name');
  for (const n of [k3, lRight, ...gG]) fx.out(tl, n, tN - 0.2);
  ctx.sfx('swish', tN - 0.18, { gain: 0.5 });
  const h3 = headline(T, "IT'S CALLED THE\n*TIP* *OF* *THE* *TONGUE*", { y: 400, size: 90 });
  gsap.set(h3, { autoAlpha: 0 });
  fx.words(tl, h3, tN - 0.05, { stagger: 0.08 });
  const mouth = box(L, 600, 420, 540, 830);
  mouth.appendChild(svg('path', { d: 'M-290 -60 Q0 -185 290 -60 Q255 185 0 205 Q-255 185 -290 -60 Z', fill: '#C9443B' }));
  mouth.appendChild(svg('path', { d: 'M-260 -60 Q0 -150 260 -60 Q230 150 0 170 Q-230 150 -260 -60 Z', fill: '#05081A' }));
  mouth.appendChild(svg('path', { d: 'M-230 -70 Q0 -150 230 -70 L230 -40 Q0 -110 -230 -40 Z', fill: C.paper, opacity: 0.9 }));
  mouth.appendChild(svg('path', { d: 'M-170 150 Q-180 20 0 10 Q180 20 170 150 Q0 185 -170 150 Z', fill: '#FF8C7F' }));
  mouth.appendChild(svg('path', { d: 'M0 40 L0 140', stroke: '#D9443A', 'stroke-width': 8, 'stroke-linecap': 'round' }));
  const tip = box(L, 100, 110, 540, 830 + 18);
  tip.appendChild(svg('rect', { x: -44, y: -50, width: 88, height: 100, rx: 16, fill: C.ink2, stroke: C.sun, 'stroke-width': 6 }));
  text(tip, 'S', 0, -2, 66, C.sun);
  gsap.set([mouth, tip], { autoAlpha: 0 });
  fx.in(tl, mouth, tN + 0.05);
  const tTip = cue('name:tip') - 0.1;
  fx.in(tl, tip, tTip);
  ctx.sfx('pop', tTip, { gain: 0.5 });
  tl.to(tip, { y: '-=14', duration: 0.35, yoyo: true, repeat: 3, ease: 'sine.inOut' }, tTip + 0.3);
  lobe.lookTo(tl, tN + 0.2, -1, -0.6, 0.3);

  // ---------------------------------------------------------- phase 13: most people, about once a week
  const tO = cue('often');
  for (const n of [h3, mouth, tip]) fx.out(tl, n, tO - 0.18);
  ctx.sfx('swish', tO - 0.15, { gain: 0.45 });
  const k4 = kicker(T, 'MOST PEOPLE', { y: 400 });
  gsap.set(k4, { autoAlpha: 0 }); fx.in(tl, k4, tO);
  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  const week = [];
  let dayHot = null;
  days.forEach((d, i) => {
    const x = 540 + (i - 3) * 128;
    const g = box(L, 116, 200, x, 760);
    const lit = i === 3;
    const r = svg('rect', { x: -54, y: -90, width: 108, height: 180, rx: 20, fill: C.ink3 }); g.appendChild(r);
    text(g, d, 0, -45, 46, C.mute);
    const q = text(g, '?', 0, 35, 70, C.paper); q.setAttribute('opacity', 0);
    if (lit) dayHot = { r, q };
    gsap.set(g, { autoAlpha: 0 });
    fx.in(tl, g, tO + 0.05 + i * 0.05, { dur: 0.25 });
    week.push(g);
  });
  const tWeek = cue('often:once') - 0.12;
  tl.to(dayHot.r, { attr: { fill: C.coral }, duration: 0.15 }, tWeek);
  tl.to(dayHot.q, { attr: { opacity: 1 }, duration: 0.15 }, tWeek);
  ctx.sfx('thud', tWeek, { gain: 0.5 });
  const lWk = label(T, '1 STUCK WORD', { x: 540, y: 960, size: 50, color: C.coral, cls: 't-display' });
  gsap.set(lWk, { autoAlpha: 0 }); fx.in(tl, lWk, tWeek + 0.15);

  // ---------------------------------------------------------- phase 14: the word isn't gone, only its sound is stuck
  const tLn = cue('line');
  for (const n of [k4, lWk, ...week]) fx.out(tl, n, tLn - 0.18);
  const h4 = headline(T, "THE WORD ISN'T GONE.\nONLY ITS *SOUND* IS STUCK.", { y: 390, size: 80 });
  gsap.set(h4, { autoAlpha: 0 });
  fx.words(tl, h4, tLn - 0.05, { stagger: 0.07 });
  ctx.sfx('thud', cue('line:sound') - 0.05, { gain: 0.55 });
  tl.to(lobe, { x: 540, y: 840, scale: 1.6, duration: 0.6, ease: ctx.EASE.move }, tLn - 0.15);
  lobe.lookTo(tl, tLn + 0.3, 0, 0, 0.3);
  lobe.blink(tl, cue('line.end') - 0.2);

  // ---------------------------------------------------------- phase 15: loop back to the clue card
  const tL = cue('loop');
  fx.out(tl, h4, tL - 0.12);
  ctx.sfx('whoosh', tL - 0.08, { gain: 0.55 });
  tl.to(lobe, { autoAlpha: 0, duration: 0.15 }, tL - 0.12);
  for (let i = 0; i < 7; i++) { tl.set(letters[i], { attr: { opacity: 0 } }, tL - 0.1); tl.set(tileHot[i], { attr: { opacity: 0 } }, tL - 0.1); }
  for (const n of cardSet) tl.to(n, { autoAlpha: 1, duration: 0.4 }, tL + 0.05);
  tl.set(lobe, { x: LB.x, y: LB.y + 20, scale: 0.92, rotation: 0 }, tL + 0.08);
  tl.to(lobe, { autoAlpha: 1, y: LB.y, scale: 1, duration: 0.45, ease: 'power3.out' }, tL + 0.12);
  lobe.lookTo(tl, tL + 0.12, -0.9, -0.6, 0.3);
  tl.set(h1, { scale: 0.92, y: HY + 18 }, tL + 0.1);
  tl.to(h1, { autoAlpha: 1, scale: 1, y: HY, duration: 0.4, ease: 'power3.out' }, Math.min(tL + 0.35, END - 0.5));
}
