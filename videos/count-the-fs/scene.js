// The missing-letter effect (count the Fs). Format "try-it".
// Storyboard (stage x 70–1010, y 290–1200; captions ~1300):
//  1 hook        frame 0: hook headline (two lines) + a dark card holding the classic sentence
//                (FINISHED FILES ARE THE / RESULT OF YEARS OF / SCIENTIFIC STUDY / COMBINED WITH THE /
//                EXPERIENCE OF YEARS.) + an empty 7-second ring under it.
//  2 count/stare headline becomes "COUNT EVERY F"; on "Go" the ring runs down 7 s; nothing else moves.
//  3 ask/six     headline "HOW MANY? THREE? FOUR?" -> "THERE ARE SIX."; six empty tally slots replace the ring.
//  4 easy        the F in FINISHED, FILES, SCIENTIFIC turns sun on each spoken word; slots 1-3 fill sun.
//  5 of          the three OFs light up (coral pill, sun F); slots 4-6 fill coral; on "skip" they pulse.
//  6 name        card out; kicker IT'S CALLED THE + MISSING LETTER EFFECT (captions off).
//  7 eyes        a word row RESULT · OF · YEARS; fixation dots on RESULT and YEARS, an eye-hop arc skips OF;
//                Lobe below watches.
//  8 unit        OF shrinks into one grey shape: "ONE SHAPE"; Lobe squints.
//  9 frame       kicker ONE LEADING IDEA; a cyan beam under OF "SCAFFOLDING"; RESULT and YEARS turn sun "MEANING".
// 10 line        Lobe up top; "YOUR BRAIN READS THE MEANING, NOT THE LETTERS." (captions off).
// 11 loop        back to frame 0.
import { background, headline, label, kicker, fx, canvas, arrow, ring, Lobe, place, C, el, svg, clamp } from '/engine/js/kit.js';

export const tail = 0.3;
export const thumbAt = 0;
export const thumb = { line: 'COUNT THE *F\'S*' };
export const captionPos = { y: 1300, yQuiet: 1285 };

const LINES = ['FINISHED FILES ARE THE', 'RESULT OF YEARS OF', 'SCIENTIFIC STUDY', 'COMBINED WITH THE', 'EXPERIENCE OF YEARS.'];
const CW = 940, CH = 640, CY = 715;      // the sentence card
const FS = 88;                           // sentence type size
const RY = 1122;                         // ring / tally row
const PILL = 'rgba(255,90,78,.85)';

function sentenceCard(parent) {
  const n = el('div', '', { width: CW + 'px', height: CH + 'px', background: '#04060F', border: `5px solid ${C.line}`, borderRadius: '40px', boxShadow: '0 0 0 12px rgba(84,104,255,.14)' });
  parent.appendChild(n); place(n, 540, CY);
  const txt = el('div', 't-display abs', { fontSize: FS + 'px', lineHeight: '1.32', color: C.paper, textAlign: 'center', width: CW + 'px', whiteSpace: 'nowrap', letterSpacing: '0.02em' });
  n.appendChild(txt); place(txt, CW / 2, CH / 2 + 6);
  const content = [], ofs = [];
  LINES.forEach((ln, li) => {
    const row = el('div', '', { display: 'block' });
    ln.split(' ').forEach((w, wi) => {
      if (wi) row.appendChild(document.createTextNode(' '));
      const isOf = w === 'OF';
      const ws = el('span', '', { display: 'inline-block', padding: '0 8px', margin: '0 -3px', borderRadius: '16px', backgroundColor: 'rgba(255,90,78,0)' });
      for (const ch of w) {
        const s = el('span', '', { display: 'inline-block' }, ch);
        ws.appendChild(s);
        if (ch === 'F') (isOf ? ofs : content).push({ f: s, word: ws });
      }
      row.appendChild(ws);
    });
    txt.appendChild(row);
  });
  n.content = content; n.ofs = ofs;
  return n;
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx, { glowA: C.violet, glowB: C.cyan });
  const L = ctx.layer('main', 10);
  const over = canvas(ctx.layer('overlay', 20));

  // ---------------------------------------------------------- phase 1: frame 0
  const h1 = headline(L, "YOUR BRAIN WILL PROBABLY\nHIDE A FEW *F'S* FROM YOU", { y: 262, size: 80 });
  const card = sentenceCard(L);
  const ringSvg = canvas(L);
  const cd = ring(ringSvg, 540, RY, 58, { color: C.sun, width: 12 });
  const cdNum = label(L, '7', { x: 540, y: RY + 4, size: 60, color: C.paper, cls: 't-display' });

  const tGo = cue('count:Go') + 0.15, tAsk = cue('ask'), tLoop = cue('loop');
  const SPAN = tAsk - tGo;
  ctx.onFrame((t) => {
    let p = 0, n = 7;
    if (t >= tGo && t < tLoop) { p = clamp((t - tGo) / SPAN); n = Math.max(0, Math.ceil(7 * (1 - p))); }
    cd.set(p);
    cdNum.textContent = String(n);
  });

  // ---------------------------------------------------------- phase 2: count
  const h2 = headline(L, 'COUNT EVERY *F*', { y: 262, size: 104 });
  gsap.set(h2, { autoAlpha: 0 });
  const tC = cue('count');
  fx.out(tl, h1, tC - 0.15);
  fx.words(tl, h2, tC - 0.05, { stagger: 0.1 });
  ctx.sfx('pop', tC - 0.05, { gain: 0.5 });
  fx.pulse(tl, cdNum, tGo - 0.1, { scale: 1.25 });
  ctx.sfx('tick', tGo, { gain: 0.9 });
  ctx.sfx('rise', tAsk - 2.4, { gain: 0.6 });

  // ---------------------------------------------------------- phase 3: how many? there are six
  const h3 = headline(L, 'HOW MANY?\n*THREE?* *FOUR?*', { y: 262, size: 90 });
  const h4 = headline(L, 'THERE ARE *SIX.*', { y: 262, size: 108 });
  gsap.set([h3, h4], { autoAlpha: 0 });
  fx.out(tl, h2, tAsk - 0.2);
  fx.words(tl, h3, tAsk - 0.1, { stagger: 0.22 });
  ctx.sfx('brake', tAsk - 0.05, { gain: 0.5 });
  const tSix = cue('six');
  fx.out(tl, h3, tSix - 0.18);
  fx.words(tl, h4, tSix - 0.08, { stagger: 0.12 });
  ctx.sfx('thud', cue('six:six') - 0.05, { gain: 0.8 });
  // the tally: six slots replace the ring
  const slotsSvg = canvas(L);
  const SX = [-250, -150, -50, 50, 150, 250].map((d) => 540 + d);
  const slots = SX.map((x) => {
    const g = svg('g', {}, [
      svg('circle', { cx: x, cy: RY, r: 34, fill: 'none', stroke: C.line, 'stroke-width': 6 }),
      svg('circle', { cx: x, cy: RY, r: 34, fill: C.sun, opacity: 0 }),
    ]);
    slotsSvg.appendChild(g); return g;
  });
  const slotFill = slots.map((g) => g.lastChild);
  gsap.set(slotsSvg, { autoAlpha: 0 });
  tl.to([ringSvg, cdNum], { autoAlpha: 0, duration: 0.2 }, tSix - 0.15);
  tl.to(slotsSvg, { autoAlpha: 1, duration: 0.2 }, cue('six:six') - 0.1);
  slots.forEach((g, i) => tl.fromTo(g, { scale: 0.4, svgOrigin: `${SX[i]} ${RY}` }, { scale: 1, duration: 0.3, ease: 'back.out(2)', immediateRender: false }, cue('six:six') - 0.1 + i * 0.05));

  // ---------------------------------------------------------- phase 4: the easy three
  const easyWords = ['easy:Finished', 'easy:files', 'easy:scientific'];
  card.content.forEach((o, i) => {
    const at = cue(easyWords[i]) - 0.08;
    tl.to(o.f, { color: C.sun, duration: 0.12 }, at);
    tl.fromTo(o.f, { scale: 1 }, { scale: 1.45, duration: 0.14, ease: 'power2.out', yoyo: true, repeat: 1, immediateRender: false }, at);
    tl.to(slotFill[i], { opacity: 1, duration: 0.15 }, at);
    ctx.sfx('pop', at, { gain: 0.55, pitch: 1 + i * 0.12 });
  });
  fx.pulse(tl, slotsSvg, cue('easy:easy') - 0.05, { scale: 1.04 });

  // ---------------------------------------------------------- phase 5: the three in OF
  const tOf = cue('of:word.end') - 0.02;
  card.ofs.forEach((o, i) => {
    const at = tOf + i * 0.16;
    tl.to(o.word, { backgroundColor: PILL, duration: 0.15 }, at);
    tl.to(o.f, { color: C.sun, duration: 0.12 }, at);
    tl.fromTo(o.word, { scale: 1 }, { scale: 1.3, duration: 0.16, ease: 'power2.out', yoyo: true, repeat: 1, immediateRender: false }, at);
    tl.set(slotFill[3 + i], { attr: { fill: C.coral } }, at - 0.01);
    tl.to(slotFill[3 + i], { opacity: 1, duration: 0.15 }, at);
  });
  ctx.sfx('ding', tOf, { gain: 0.7 });
  const tSkip = cue('of:skip') - 0.08;
  card.ofs.forEach((o, i) => tl.fromTo(o.word, { scale: 1 }, { scale: 1.22, duration: 0.15, ease: 'power2.out', yoyo: true, repeat: 1, immediateRender: false }, tSkip + i * 0.1));
  ctx.sfx('swish', tSkip, { gain: 0.5 });

  // ---------------------------------------------------------- phase 6: the name
  const tN = cue('name');
  for (const n of [h4, card, slotsSvg]) fx.out(tl, n, tN - 0.22);
  ctx.sfx('whoosh', tN - 0.2, { gain: 0.7 });
  const k1 = kicker(L, "IT'S CALLED THE", { y: 520 });
  const h5 = headline(L, 'MISSING\n*LETTER*\nEFFECT', { y: 760, size: 150 });
  gsap.set(h5, { autoAlpha: 0 });
  fx.in(tl, k1, tN - 0.05);
  fx.words(tl, h5, cue('name:missing') - 0.1, { stagger: 0.16 });
  ctx.sfx('thud', cue('name:effect') - 0.05, { gain: 0.7 });

  // ---------------------------------------------------------- phase 7: the eyes hop over OF
  const tE = cue('eyes');
  for (const n of [k1, h5]) fx.out(tl, n, tE - 0.22);
  ctx.sfx('swish', tE - 0.2, { gain: 0.6 });
  const k2 = kicker(L, 'WHEN YOU READ', { y: 372 });
  const WY = 640;
  const wR = headline(L, 'RESULT', { x: 245, y: WY, size: 104, width: 360 });
  const wO = headline(L, 'OF', { x: 540, y: WY, size: 104, width: 200 });
  const wY = headline(L, 'YEARS', { x: 830, y: WY, size: 104, width: 340 });
  const dots = [svg('circle', { cx: 245, cy: WY + 88, r: 15, fill: C.sun, opacity: 0 }), svg('circle', { cx: 830, cy: WY + 88, r: 15, fill: C.sun, opacity: 0 })];
  dots.forEach((d) => over.appendChild(d));
  const hop = arrow(over, 265, WY - 80, 810, WY - 80, { color: C.sun, width: 9, bend: -0.22 });
  gsap.set(hop.head, { autoAlpha: 0 });
  gsap.set(hop, { autoAlpha: 0 });
  const lobe = Lobe(L, { x: 540, y: 1000, size: 240 });
  lobe.idle(ctx);
  lobe.look(-0.6, -0.8);
  gsap.set(lobe, { autoAlpha: 0 });
  fx.in(tl, k2, tE);
  fx.in(tl, wR, tE + 0.05, { from: 0.85 });
  fx.in(tl, wO, tE + 0.12, { from: 0.85 });
  fx.in(tl, wY, tE + 0.19, { from: 0.85 });
  fx.in(tl, lobe, tE + 0.25, { from: 0.4 });
  ctx.sfx('pop', tE + 0.2, { gain: 0.5 });
  const tEy = cue('eyes:eyes') - 0.1;
  tl.fromTo(dots[0], { attr: { r: 4 }, opacity: 0 }, { attr: { r: 15 }, opacity: 1, duration: 0.2, ease: 'back.out(3)', immediateRender: false }, tEy);
  ctx.sfx('tick', tEy, { gain: 0.6 });
  const tHop = cue('eyes:stop') - 0.1;
  tl.to(hop, { autoAlpha: 1, duration: 0.05 }, tHop);
  fx.draw(tl, hop.path, tHop, 0.35);
  tl.to(hop.head, { autoAlpha: 1, duration: 0.1 }, tHop + 0.3);
  tl.fromTo(dots[1], { attr: { r: 4 }, opacity: 0 }, { attr: { r: 15 }, opacity: 1, duration: 0.2, ease: 'back.out(3)', immediateRender: false }, tHop + 0.33);
  ctx.sfx('whoosh', tHop, { gain: 0.45 });
  lobe.lookTo(tl, tHop + 0.1, 0.7, -0.8, 0.3);
  tl.to(wO, { color: C.mute, duration: 0.25 }, cue('eyes:every') - 0.1);

  // ---------------------------------------------------------- phase 8: one shape, not letters
  const tU = cue('unit');
  fx.pulse(tl, wO, cue('unit:Short') - 0.05, { scale: 1.2 });
  lobe.lookTo(tl, cue('unit:Short'), 0, -1, 0.2);
  const blob = el('div', '', { width: '200px', height: '120px', borderRadius: '60px', background: C.mute });
  L.insertBefore(blob, wO); place(blob, 540, WY);
  gsap.set(blob, { autoAlpha: 0, scale: 0.5 });
  const shapeLbl = label(L, 'ONE SHAPE', { x: 540, y: WY + 120, size: 44, color: C.cyan, cls: 't-mono' });
  gsap.set(shapeLbl, { autoAlpha: 0 });
  const tSh = cue('unit:one') - 0.1;
  tl.to(blob, { autoAlpha: 1, scale: 1, duration: 0.3, ease: 'back.out(2)' }, tSh);
  tl.to(wO, { color: C.ink, duration: 0.25 }, tSh);
  fx.in(tl, shapeLbl, tSh + 0.1);
  ctx.sfx('pop', tSh, { gain: 0.6 });
  lobe.squint(tl, cue('unit:letters') - 0.1, 0.7);
  fx.pulse(tl, blob, cue('unit:letters') - 0.05, { scale: 1.1 });
  tl.to(dots, { opacity: 0, duration: 0.2 }, tU + 0.1);
  tl.to(hop, { autoAlpha: 0, duration: 0.2 }, tU + 0.1);

  // ---------------------------------------------------------- phase 9: scaffolding vs meaning
  const tF = cue('frame');
  const k3 = kicker(L, 'ONE LEADING IDEA', { y: 372 });
  gsap.set(k3, { autoAlpha: 0 });
  fx.out(tl, k2, tF - 0.15);
  fx.in(tl, k3, tF - 0.05);
  const beam = el('div', '', { width: '820px', height: '14px', borderRadius: '7px', background: C.cyan });
  L.appendChild(beam); place(beam, 540, WY + 92);
  gsap.set(beam, { autoAlpha: 0, scaleX: 0 });
  const scafLbl = label(L, 'SCAFFOLDING', { x: 540, y: WY + 150, size: 44, color: C.cyan, cls: 't-mono' });
  gsap.set(scafLbl, { autoAlpha: 0 });
  const tSc = cue('frame:scaffolding') - 0.15;
  fx.out(tl, shapeLbl, tSc - 0.1);
  tl.to([blob, wO], { y: WY + 40, scale: 0.75, duration: 0.35, ease: ctx.EASE.move }, tSc);
  tl.to(beam, { autoAlpha: 1, scaleX: 1, duration: 0.35, ease: 'power3.out' }, tSc);
  fx.in(tl, scafLbl, tSc + 0.15);
  ctx.sfx('wipe', tSc, { gain: 0.5 });
  lobe.lookTo(tl, cue('frame:rushes') - 0.1, -0.9, -0.7, 0.15);
  lobe.lookTo(tl, cue('frame:rushes') + 0.2, 0.9, -0.7, 0.3);
  const mean = label(L, 'MEANING', { x: 540, y: 470, size: 72, color: C.sun, cls: 't-display' });
  gsap.set(mean, { autoAlpha: 0 });
  const tM = cue('frame:meaning') - 0.1;
  tl.to([wR, wY], { color: C.sun, scale: 1.12, duration: 0.25, ease: 'back.out(2)' }, tM);
  fx.in(tl, mean, tM);
  ctx.sfx('ding', tM, { gain: 0.6 });
  lobe.surprise(tl, tM + 0.1, 0.5);

  // ---------------------------------------------------------- phase 10: the line
  const tL = cue('line');
  for (const n of [k3, wR, wO, wY, blob, beam, scafLbl, mean]) fx.out(tl, n, tL - 0.22);
  tl.to(lobe, { y: 560, scale: 1.15, duration: 0.55, ease: ctx.EASE.move }, tL - 0.2);
  lobe.lookTo(tl, tL, 0, 0.7, 0.3);
  ctx.sfx('swish', tL - 0.2, { gain: 0.6 });
  const h6 = headline(L, 'YOUR BRAIN READS', { y: 830, size: 92, color: C.mute });
  const h7 = headline(L, 'THE *MEANING*,\nNOT THE LETTERS.', { y: 1010, size: 112 });
  gsap.set([h6, h7], { autoAlpha: 0 });
  fx.words(tl, h6, tL, { stagger: 0.08 });
  fx.words(tl, h7, cue('line:the') - 0.08, { stagger: 0.1 });
  ctx.sfx('thud', cue('line:meaning') - 0.05, { gain: 0.9 });
  lobe.blink(tl, cue('line:letters') + 0.1);

  // ---------------------------------------------------------- loop back to frame 0
  for (const n of [h6, h7, lobe]) fx.out(tl, n, tLoop - 0.1);
  // reset the card's letters while it is hidden
  tl.set([...card.content, ...card.ofs].map((o) => o.f), { color: C.paper, scale: 1 }, tLoop - 0.06);
  tl.set(card.ofs.map((o) => o.word), { backgroundColor: 'rgba(255,90,78,0)', scale: 1 }, tLoop - 0.06);
  tl.set(card, { autoAlpha: 0, scale: 0.85, y: CY }, tLoop - 0.05);
  tl.set(h1, { scale: 1, y: 262 }, tLoop - 0.05);
  tl.set([ringSvg, cdNum], { scale: 1 }, tLoop - 0.05);
  tl.to(card, { autoAlpha: 1, scale: 1, duration: 0.45, ease: 'power3.out' }, tLoop);
  tl.to([ringSvg, cdNum], { autoAlpha: 1, duration: 0.3 }, tLoop + 0.2);
  tl.to(h1, { autoAlpha: 1, duration: 0.3 }, tLoop + 0.25);
  ctx.sfx('whoosh', tLoop - 0.05, { gain: 0.6 });
}
