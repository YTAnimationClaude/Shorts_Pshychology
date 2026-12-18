// Chapter 3 (Test 4 / 5): the café swap, then the films (classroom, lunch) and change blindness blindness.
// s1 a film strip: shot 1 with a person, a cut, a "?" person. s2 the poll (YES rises, no numbers). s3-s4 TEST on a
// still panel: the café, three shots with hard cuts on the words (wide A / menu close-up / wide B), speech bubbles keep
// going. s5 shot 1 and shot 3 side by side, rings on the shirt and the hair. s5b frame | cut | frame = frame | gray |
// frame, no jolt. s6 Lobe. s7 the classroom film (40 viewers, 13 lit = a third). s8 the lunch film (plates, scarf,
// 0 of 10). s9 the big class: ~9 in 10 said yes vs 0 of 10; "Change blindness blindness". s10 Lobe squints.
import { C, el, svg } from '/engine/js/core.js';
import { background, place, label, keyPhrase, tag, card, Lobe, fx, svgLayer, figure, arrow } from '/engine/js/kit.js';
import { stillPanel, drawCafe, drawMenu, drawClass, drawLunch, offscreen, pawnSvg, sm, backOut, CAFE, LUNCH, DESK_X } from './lib/c35_common.js';

const PW = 1280, PH = 720;
// a picture card (DOM card + a 1280 x 720 canvas inside), centred at (x, y), shown at `scale`
function picCard(parent, x, y, scale = 1) {
  const c = card(parent, { x, y, w: PW, h: PH, fill: '#2A3463', radius: 24, rim: 'rgba(255,255,255,.25)' });
  c.style.overflow = 'hidden'; gsap.set(c, { scale });
  const cv = document.createElement('canvas'); cv.width = PW; cv.height = PH; cv.className = 'abs'; c.appendChild(cv);
  c.cv = cv; c.g = cv.getContext('2d'); return c;
}
// stage position of a picture point (lx, ly) on a card at (cx, cy, s)
const at = (cx, cy, s, [lx, ly]) => [cx + (lx - PW / 2) * s, cy + (ly - PH / 2) * s];
function ringEl(root, x, y, r, color = C.sun, width = 9) {
  const c = svg('circle', { cx: x, cy: y, r, fill: 'none', stroke: color, 'stroke-width': width, 'stroke-linecap': 'round', transform: `rotate(-90 ${x} ${y})` });
  root.appendChild(c); return c;
}
function lab(parent, text, x, y, { size = 56, color = C.cyan, cls = 't-display' } = {}) { return label(parent, text, { x, y, size, color, cls }); }

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx, { fixed: 0 });
  const calm = ctx.layer('calm', 5), world = ctx.layer('world', 10), stim = ctx.layer('stim', 30), ui = ctx.layer('ui', 40);
  for (const l of [world, stim, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);
  const E = (id) => ctx.beat(id).e;

  // ------------------------------------------------------------ test window + tag
  const T_IN = cue('s3') - 0.75, T_OUT = cue('s5b') - 0.45;
  stillPanel(ctx, calm, T_IN, T_OUT, { fadeIn: 0.5, fadeOut: 0.5 });
  const tg = tag(ui, 'Test 4 / 5'); gsap.set(tg, { autoAlpha: 0 });
  tl.to(tg, { autoAlpha: 1, duration: 0.3 }, cue('s2:test') - 0.15); tl.to(tg, { autoAlpha: 0, duration: 0.25 }, T_IN - 0.1);
  tl.to(tg, { autoAlpha: 1, duration: 0.3 }, cue('s5') + 0.4); tl.to(tg, { autoAlpha: 0, duration: 0.3 }, cue('s6') - 0.3);

  // ============================================================ s1: a film strip, one person, a cut, "?"
  const lobe = Lobe(world, { x: 1690, y: 790, size: 220 }); lobe.idle(ctx, { amp: 7 }); gsap.set(lobe, { autoAlpha: 0 });
  fx.in(tl, lobe, 0.25); lobe.lookTo(tl, 0.4, -0.9, -0.4);
  const strip = el('div', 'layer'); world.appendChild(strip);
  const fs = svgLayer(strip);
  const FR = [[560, 420], [1360, 420]];
  const frames = FR.map(([x, y], i) => {
    const g = svg('g', { opacity: 0 });
    g.appendChild(svg('rect', { x: x - 330, y: y - 230, width: 660, height: 460, rx: 22, fill: '#141A38' }));
    for (let k = 0; k < 9; k++) for (const yy of [y - 208, y + 192]) g.appendChild(svg('rect', { x: x - 300 + k * 68, y: yy, width: 34, height: 18, rx: 5, fill: 'rgba(244,241,234,.28)' }));
    g.appendChild(svg('rect', { x: x - 300, y: y - 172, width: 600, height: 344, rx: 12, fill: i ? '#3A4680' : '#34407A' }));
    g.appendChild(svg('rect', { x: x - 300, y: y + 92, width: 600, height: 80, fill: 'rgba(10,15,36,.25)' }));
    fs.appendChild(g); return g;
  });
  const play = svg('path', { d: `M${FR[0][0] + 170} ${FR[0][1] - 130} l46 28 l-46 28 Z`, fill: C.paper, opacity: 0 }); fs.appendChild(play);
  const p1 = figure(strip, { x: FR[0][0], y: FR[0][1] + 10, size: 230, color: C.paper });
  const p2 = figure(strip, { x: FR[1][0], y: FR[1][1] + 10, size: 230, color: C.coral });
  const qm = el('div', 't-display', { fontSize: '120px', color: C.ink }, '?'); strip.appendChild(qm); place(qm, FR[1][0], FR[1][1] + 50);
  const cutLine = svg('line', { x1: 960, y1: 170, x2: 960, y2: 670, stroke: C.sun, 'stroke-width': 8, 'stroke-dasharray': '18 16', 'stroke-linecap': 'round', opacity: 0 }); fs.appendChild(cutLine);
  const cutL = lab(strip, 'CUT', 960, 120, { size: 60, color: C.sun });
  gsap.set([p1, p2, qm, cutL], { autoAlpha: 0 });
  tl.to(frames[0], { opacity: 1, duration: 0.3 }, cue('s1:first') - 0.3);
  tl.to(play, { opacity: 1, duration: 0.2 }, cue('s1:film') - 0.1); ctx.sfx('pop', cue('s1:film') - 0.1, { gain: 0.4 });
  fx.in(tl, p1, cue('s1:following') - 0.1); lobe.lookTo(tl, cue('s1:following'), -1, -0.5);
  tl.to(frames[1], { opacity: 1, duration: 0.3 }, cue('s1:Between') - 0.15);
  tl.to(cutLine, { opacity: 1, duration: 0.2 }, cue('s1:shots') - 0.15); fx.in(tl, cutL, cue('s1:shots') - 0.1); ctx.sfx('swish', cue('s1:shots') - 0.1, { gain: 0.45 });
  fx.in(tl, p2, cue('s1:replaced') - 0.1); fx.in(tl, qm, cue('s1:different') - 0.1); ctx.sfx('pop', cue('s1:different') - 0.05, { gain: 0.5, pitch: 3 });
  lobe.lookTo(tl, cue('s1:replaced'), -0.6, -0.4); lobe.blink(tl, cue('s1:actor') + 0.2);
  const notice = keyPhrase(world, 'Would you *notice?*', { x: 900, y: 860, size: 92 });
  fx.in(tl, notice, cue('s1:Would') - 0.12); lobe.lookTo(tl, cue('s1:Would'), 0, 0); lobe.surprise(tl, cue('s1:notice'), 0.6);
  const s1out = cue('s2') - 0.3;
  fx.out(tl, strip, s1out, { y: 0 }); fx.out(tl, notice, s1out);

  // ============================================================ s2: the poll
  const poll = svgLayer(world);
  const base = 720, bx = [760, 1160];
  poll.appendChild(svg('rect', { x: 560, y: base, width: 800, height: 6, rx: 3, fill: C.line }));
  const yesBar = svg('rect', { x: bx[0] - 95, y: base - 430, width: 190, height: 430, rx: 18, fill: C.sun }); poll.appendChild(yesBar);
  const noBar = svg('rect', { x: bx[1] - 95, y: base - 46, width: 190, height: 46, rx: 14, fill: C.mute }); poll.appendChild(noBar);
  for (const b of [yesBar, noBar]) { b.style.transformBox = 'fill-box'; b.style.transformOrigin = '50% 100%'; gsap.set(b, { scaleY: 0 }); }
  const tick = svg('path', { d: `M${bx[0] - 34} 790 l24 26 l46 -52`, fill: 'none', stroke: C.sun, 'stroke-width': 14, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }); poll.appendChild(tick);
  const crossP = svg('path', { d: `M${bx[1] - 26} 764 l52 52 M${bx[1] + 26} 764 l-52 52`, fill: 'none', stroke: C.mute, 'stroke-width': 14, 'stroke-linecap': 'round' }); poll.appendChild(crossP);
  const yesL = lab(world, 'YES', bx[0], 870, { size: 64, color: C.sun }), noL = lab(world, 'NO', bx[1], 870, { size: 64, color: C.mute });
  gsap.set([poll, yesL, noL], { autoAlpha: 0 });
  tl.to(poll, { autoAlpha: 1, duration: 0.25 }, cue('s2') - 0.2); fx.in(tl, yesL, cue('s2') - 0.15); fx.in(tl, noL, cue('s2') - 0.1);
  tl.to(yesBar, { scaleY: 1, duration: 1.2, ease: 'power3.out' }, cue('s2:Most')); tl.to(noBar, { scaleY: 1, duration: 0.6, ease: 'power3.out' }, cue('s2:Most') + 0.2);
  ctx.sfx('rise', cue('s2:Most'), { gain: 0.35 });
  tl.to(lobe, { x: 1620, y: 560, duration: 0.6, ease: 'power3.inOut' }, cue('s2') - 0.3); lobe.lookTo(tl, cue('s2:Most'), -1, 0.3);
  const sure = keyPhrase(world, '*Sure* they would', { x: 960, y: 170, size: 84 }); fx.in(tl, sure, cue('s2:sure') - 0.1);
  lobe.squint(tl, cue('s2:Let\'s'), 0.5, 0.35);
  const s2out = T_IN - 0.1;
  for (const n of [poll, yesL, noL, sure, lobe]) fx.out(tl, n, s2out);

  // ============================================================ s3-s4 TEST: the café, three shots, hard cuts
  const CX = 960, CY = 500;
  const main = picCard(stim, CX, CY, 1); gsap.set(main, { autoAlpha: 0 });
  const S1 = cue('s3'), S2 = cue('s3:menu') - 0.1, S3 = cue('s3:And'), S5 = cue('s5');
  tl.to(main, { autoAlpha: 1, duration: 0.12, ease: 'none' }, S1 - 0.12);
  ctx.sfx('swish', S2, { gain: 0.3 }); ctx.sfx('swish', S3, { gain: 0.3 });
  // speech bubbles: who (L = Lobe, R = the person), icon, start, end
  const B = [
    ['L', 'wave', cue('s3:hello') - 0.1, S2], ['R', 'wave', cue('s3:hello') + 0.35, S2],
    ['R', 'cup', S3 + 0.15, S3 + 1.35], ['L', 'dots', S3 + 0.95, S3 + 2.25], ['R', 'sun', S3 + 1.95, cue('s4:Same') + 0.4],
    ['L', 'note', cue('s4:Same') + 0.1, cue('s4:time') + 0.3], ['R', 'dots', cue('s4:whole') + 0.1, S5 - 0.05],
  ];
  const BPOS = { L: { x: 440, y: 205, side: -1 }, R: { x: 820, y: 175, side: 1 } };
  const bubblesAt = (t) => B.filter((b) => t >= b[2] && t < b[3] + 0.2).map(([w, icon, t0, t1]) => ({ ...BPOS[w], icon, k: backOut((t - t0) / 0.22), a: 1 - sm((t - t1) / 0.2) }));
  const BLINKS = [S1 + 0.9, S3 + 0.6, cue('s4') + 0.5];
  const lidAt = (t) => { for (const b of BLINKS) { const d = t - b; if (d >= 0 && d < 0.17) return d < 0.07 ? d / 0.07 : 1 - (d - 0.07) / 0.1; } return 0; };
  let lastKey = '';
  ctx.onFrame((t) => {
    if (t < S1 - 0.2 || t > cue('s6')) return;
    const shot = t < S2 ? 'A' : t < S3 ? 'M' : 'B';
    const bl = t < S5 ? bubblesAt(t) : [];
    const lid = lidAt(t);
    const key = shot + bl.map((b) => b.icon + b.k.toFixed(3) + b.a.toFixed(3)).join() + lid.toFixed(3);
    if (key === lastKey) return; lastKey = key;
    const g = main.g; g.clearRect(0, 0, PW, PH);
    if (shot === 'M') drawMenu(g); else drawCafe(g, shot, { bubbles: bl, lobeLid: lid });
  });

  // ============================================================ s5: the two shots side by side
  const SB = 0.594, LX = 540, RX = 1380, SY = 480;
  const left = picCard(stim, LX, SY, SB); drawCafe(left.g, 'A', {}); gsap.set(left, { autoAlpha: 0 });
  tl.to(main, { x: RX, y: SY, scale: SB, duration: 0.7, ease: 'power3.inOut' }, S5 - 0.15);
  fx.in(tl, left, cue('s5:two') - 0.1); ctx.sfx('whoosh', S5 - 0.1, { gain: 0.4 });
  const capA = lab(stim, 'BEFORE THE CUT', LX, 214), capB = lab(stim, 'AFTER THE CUT', RX, 214);
  fx.in(tl, capA, cue('s5:side') - 0.1); fx.in(tl, capB, cue('s5:side') + 0.05);
  const rs = svgLayer(stim);
  const shirtR = [at(LX, SY, SB, CAFE.shirtAt.A), at(RX, SY, SB, CAFE.shirtAt.B)].map(([x, y]) => ringEl(rs, x, y, 82));
  const hairR = [at(LX, SY, SB, CAFE.hairAt.A), at(RX, SY, SB, CAFE.hairAt.B)].map(([x, y]) => ringEl(rs, x, y, 50));
  shirtR.forEach((r, i) => fx.draw(tl, r, cue('s5:shirt') - 0.15 + i * 0.15, 0.4));
  hairR.forEach((r, i) => fx.draw(tl, r, cue('s5:hair') - 0.15 + i * 0.15, 0.4));
  ctx.sfx('pop', cue('s5:shirt') - 0.05, { gain: 0.5 }); ctx.sfx('pop', cue('s5:hair') - 0.05, { gain: 0.5, pitch: 3 });
  const diff = keyPhrase(stim, 'A different *person*', { x: 960, y: 850, size: 92 }); fx.in(tl, diff, cue('s5:different') - 0.15);
  const s5out = cue('s5b') - 0.3;
  for (const n of [capA, capB, rs, diff]) fx.out(tl, n, s5out);

  // ============================================================ s5b: frame | cut | frame  =  frame | gray | frame
  const DS = 0.36, DY = 360;
  tl.to(left, { x: 470, y: DY, scale: DS, duration: 0.6, ease: 'power3.inOut' }, s5out);
  tl.to(main, { x: 1450, y: DY, scale: DS, duration: 0.6, ease: 'power3.inOut' }, s5out);
  const dg = svgLayer(stim);
  const dcut = svg('line', { x1: 960, y1: 250, x2: 960, y2: 470, stroke: C.sun, 'stroke-width': 8, 'stroke-dasharray': '14 12', 'stroke-linecap': 'round' });
  dg.append(dcut);
  const cutD = lab(stim, 'CUT', 960, 196, { size: 64, color: C.sun });
  gsap.set([dg, cutD], { autoAlpha: 0 }); tl.to(dg, { autoAlpha: 1, duration: 0.25 }, cue('s5b:cut') - 0.1); fx.in(tl, cutD, cue('s5b:cut') - 0.1);
  // row 2: the gray blink of test 2 (two small frames and a gray card)
  const row2 = el('div', 'layer'); stim.appendChild(row2);
  const miniPic = offscreen(PW, PH, (g) => drawCafe(g, 'A', {}));
  const mk = (x, fill, img) => {
    const c = card(row2, { x, y: 700, w: 340, h: 191, fill, radius: 16, rim: 'rgba(255,255,255,.2)' }); c.style.overflow = 'hidden';
    if (img) { const cv = document.createElement('canvas'); cv.width = 340; cv.height = 191; cv.className = 'abs'; cv.getContext('2d').drawImage(img, 0, 0, 340, 191); c.appendChild(cv); }
    return c;
  };
  const m1 = mk(570, '#2A3463', miniPic), mg = mk(960, '#5E6577'), m2 = mk(1350, '#2A3463', miniPic);
  const blinkL = lab(row2, 'GRAY BLINK', 960, 700, { size: 48, color: C.paper });
  const eq = lab(stim, '=', 960, 568, { size: 80, color: C.paper });
  gsap.set([row2, eq], { autoAlpha: 0 });
  tl.to(row2, { autoAlpha: 1, duration: 0.3 }, cue('s5b:gray') - 0.25); fx.in(tl, eq, cue('s5b:same') - 0.1);
  for (const [n, d] of [[m1, 0], [mg, 0.1], [m2, 0.2]]) fx.in(tl, n, cue('s5b:gray') - 0.2 + d);
  ctx.sfx('pop', cue('s5b:gray') - 0.1, { gain: 0.45 });
  fx.pulse(tl, cutD, cue('s5b:job') - 0.1); fx.pulse(tl, mg, cue('s5b:blink') - 0.1, { scale: 1.06 });
  // the jolt: motion lines at the cut, crossed out
  const jolt = svg('g', { opacity: 0 });
  for (const [dx, r] of [[-1, 60], [-1, 90], [1, 60], [1, 90]]) jolt.appendChild(svg('path', { d: `M${960 + dx * r * 0.5} ${DY - r * 0.75} Q${960 + dx * r} ${DY} ${960 + dx * r * 0.5} ${DY + r * 0.75}`, fill: 'none', stroke: C.sun, 'stroke-width': 7, 'stroke-linecap': 'round' }));
  const jx = svg('path', { d: `M${960 - 80} ${DY - 80} L${960 + 80} ${DY + 80} M${960 + 80} ${DY - 80} L${960 - 80} ${DY + 80}`, fill: 'none', stroke: C.coral, 'stroke-width': 14, 'stroke-linecap': 'round', opacity: 0 });
  dg.append(jolt, jx);
  tl.to(jolt, { opacity: 1, duration: 0.15 }, cue('s5b:jolt') - 0.15);
  tl.to(jx, { opacity: 1, duration: 0.15 }, cue('s5b:jolt') + 0.3); ctx.sfx('thud', cue('s5b:jolt') + 0.3, { gain: 0.5 });
  const noJ = keyPhrase(stim, 'No *jolt*', { x: 960, y: 880, size: 92 }); fx.in(tl, noJ, cue('s5b:jolt') + 0.25);
  // nothing pulls the eyes: Lobe drifts its gaze, never to the changed frame
  const lobe2 = Lobe(stim, { x: 1690, y: 720, size: 300 }); lobe2.idle(ctx, { amp: 6, phase: 2 }); gsap.set(lobe2, { autoAlpha: 0, scale: 0.42 });
  fx.in(tl, lobe2, cue('s5b:nothing') - 0.2); lobe2.lookTo(tl, cue('s5b:nothing'), -0.9, 0.2, 0.5); lobe2.lookTo(tl, cue('s5b:eyes') + 0.1, -0.5, -0.9, 0.5); lobe2.lookTo(tl, cue('s5b:change') + 0.2, -1, 0.5, 0.5);
  const s5bout = cue('s6') - 0.3;
  for (const n of [left, main, dg, cutD, row2, eq, noJ]) fx.out(tl, n, s5bout);

  // ============================================================ s6: Lobe nods
  tl.to(lobe2, { x: 960, y: 470, scale: 1, duration: 0.6, ease: 'power3.inOut' }, s5bout);
  lobe2.lookTo(tl, cue('s6'), 0, 0.1);
  tl.to(lobe2, { y: '+=22', duration: 0.16, ease: 'power2.out', yoyo: true, repeat: 1 }, cue('s6:good') - 0.05);
  const chk = svgLayer(stim); const ck = svg('path', { d: 'M1200 360 l30 32 l60 -70', fill: 'none', stroke: C.mint, 'stroke-width': 16, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }); chk.appendChild(ck);
  fx.draw(tl, ck, cue('s6:good') - 0.1, 0.3); ctx.sfx('ding', cue('s6:good'), { gain: 0.4 });
  lobe2.squint(tl, cue('s6:knew'), 0.7, 0.4); lobe2.lookTo(tl, cue('s6:video') - 0.1, 0.6, -0.4); lobe2.lookTo(tl, cue('s6:Now') - 0.1, 0, 0);
  tl.to(ck, { opacity: 0, duration: 0.2 }, cue('s6:Now') - 0.3);
  const imag = keyPhrase(stim, "Now imagine you *didn't*", { x: 960, y: 850, size: 92 }); fx.in(tl, imag, cue('s6:Now') - 0.1);
  lobe2.blink(tl, cue('s6:didn\'t') + 0.2);
  const s6out = cue('s7') - 0.3;
  fx.out(tl, imag, s6out); fx.out(tl, lobe2, s6out); fx.out(tl, chk, s6out);

  // ============================================================ s7: the classroom film, 40 viewers, a third noticed
  const SCX = 960, SCY = 390, SS = 0.8125;
  const screen = picCard(world, SCX, SCY, SS); gsap.set(screen, { autoAlpha: 0 });
  fx.in(tl, screen, cue('s7') - 0.1); ctx.sfx('swish', cue('s7') - 0.1, { gain: 0.4 });
  const WALK0 = cue('s7:walks') - 0.3, WALK1 = cue('s7:starts') + 0.1, SIT0 = cue('s7:sit') - 0.15, CUT = cue('s7:cuts'), FIN0 = cue('s7:finishes') - 0.05, FIN1 = cue('s7:down#2') + 0.35;
  let lastC = '';
  ctx.onFrame((t) => {
    if (t < cue('s7') - 0.3 || t > cue('s8')) return;
    let o;
    if (t < WALK0) o = { who: null };
    else if (t < CUT) {
      const k = Math.min(1, (t - WALK0) / (WALK1 - WALK0));
      o = { who: 'A', px: 1105 + (DESK_X - 1105) * sm(k) , step: k < 1 ? (t - WALK0) * 2.4 : 0, sit: 0.45 * sm((t - SIT0) / 0.7) };
    } else o = { who: 'B', px: DESK_X, zoom: 1.7, sit: 0.45 + 0.55 * sm((t - FIN0) / (FIN1 - FIN0)) };
    const key = JSON.stringify(o) ; if (key === lastC) return; lastC = key;
    const g = screen.g; g.clearRect(0, 0, PW, PH);
    if (!o.who) { drawClass(g, { who: 'A', px: -400 }); return; }
    drawClass(g, o);
  });
  const cutS = lab(world, 'CUT', 1650, 390, { size: 72, color: C.sun });
  fx.in(tl, cutS, CUT - 0.1); fx.out(tl, cutS, CUT + 1.4); ctx.sfx('swish', CUT, { gain: 0.5 });
  // the audience: 40 people in two rows
  const aud = []; const AN = 20, ASP = 82;
  for (let r = 0; r < 2; r++) for (let i = 0; i < AN; i++) aud.push(figure(world, { x: 960 + (i - (AN - 1) / 2) * ASP, y: 790 + r * 82, size: 66, color: C.paper }));
  aud.forEach((f, i) => fx.in(tl, f, cue('s7:forty') - 0.3 + (i % AN) * 0.02 + Math.floor(i / AN) * 0.08, { dur: 0.3 }));
  ctx.sfx('pop', cue('s7:forty') - 0.25, { gain: 0.5 });
  const n40 = lab(world, '40', 250, 330, { size: 170, color: C.sun }), n40l = lab(world, 'people', 250, 460, { size: 56, color: C.cyan, cls: 't-body' });
  fx.in(tl, n40, cue('s7:forty') - 0.12); fx.in(tl, n40l, cue('s7:people') - 0.1);
  // a third noticed: 13 of the 40 lit
  const third = keyPhrase(world, '1 in 3 *noticed*', { x: 960, y: 400, size: 120 });
  fx.out(tl, screen, cue('s7:Only') - 0.3, { y: 0 });
  const lit = new Set(); for (let k = 0; k < 13; k++) lit.add(Math.floor((k + 0.5) * 40 / 13));
  aud.forEach((f, i) => { if (lit.has(i)) tl.to(f.querySelectorAll('path, circle'), { fill: C.sun, duration: 0.2 }, cue('s7:third') - 0.1 + (i % 7) * 0.015); else tl.to(f, { opacity: 0.32, duration: 0.3 }, cue('s7:third') - 0.1); });
  fx.in(tl, third, cue('s7:third') - 0.12); ctx.sfx('pop', cue('s7:third'), { gain: 0.5, pitch: 2 });
  const s7out = cue('s8') - 0.3;
  for (const n of [...aud, n40, n40l, third]) fx.out(tl, n, s7out);

  // ============================================================ s8: the lunch film; plates, a scarf; 0 of 10
  const LS = 0.531, L1 = 545, L2 = 1375, LY = 380;
  const lun1 = picCard(world, L1, LY, LS), lun2 = picCard(world, L2, LY, LS);
  drawLunch(lun1.g, 1); drawLunch(lun2.g, 2);
  gsap.set([lun1, lun2], { autoAlpha: 0 });
  fx.in(tl, lun1, cue('s8') - 0.1); fx.in(tl, lun2, cue('s8:between') - 0.1);
  const lg = svgLayer(world);
  const lc1 = svg('line', { x1: 960, y1: 200, x2: 960, y2: 330, stroke: C.sun, 'stroke-width': 8, 'stroke-dasharray': '14 12', 'stroke-linecap': 'round' });
  const lc2 = svg('line', { x1: 960, y1: 430, x2: 960, y2: 560, stroke: C.sun, 'stroke-width': 8, 'stroke-dasharray': '14 12', 'stroke-linecap': 'round' });
  lg.append(lc1, lc2); gsap.set(lg, { autoAlpha: 0 }); tl.to(lg, { autoAlpha: 1, duration: 0.2 }, cue('s8:between') - 0.15);
  const cutL2 = lab(world, 'CUT', 960, LY, { size: 56, color: C.sun }); fx.in(tl, cutL2, cue('s8:between') - 0.1); ctx.sfx('swish', cue('s8:between'), { gain: 0.45 });
  const plR = [], scR = [];
  for (const cx of [L1, L2]) {
    for (const p of LUNCH.plates) { const [x, y] = at(cx, LY, LS, [p[0], p[1] + 10]); plR.push(ringEl(lg, x, y, 62)); }
    const [sx, sy] = at(cx, LY, LS, LUNCH.scarf); scR.push(ringEl(lg, sx, sy, 50));
  }
  plR.forEach((r, i) => fx.draw(tl, r, cue('s8:Plates') - 0.1 + (i % 2) * 0.08 + Math.floor(i / 2) * 0.15, 0.35));
  scR.forEach((r, i) => fx.draw(tl, r, cue('s8:scarf') - 0.1 + i * 0.15, 0.35));
  ctx.sfx('pop', cue('s8:Plates'), { gain: 0.5 }); ctx.sfx('pop', cue('s8:scarf'), { gain: 0.5, pitch: 3 });
  tl.to(plR, { opacity: 0.35, duration: 0.3 }, cue('s8:scarf') - 0.2);
  const ten = []; for (let i = 0; i < 10; i++) ten.push(figure(world, { x: 960 + (i - 4.5) * 112, y: 745, size: 84, color: C.paper }));
  ten.forEach((f, i) => fx.in(tl, f, cue('s8:ten') - 0.25 + i * 0.03, { dur: 0.3 }));
  tl.to(ten, { opacity: 0.4, duration: 0.3 }, cue('s8:not') - 0.05);
  const zero = lab(world, '0 of 10', 960, 880, { size: 80, color: C.sun }); fx.in(tl, zero, cue('s8:not') - 0.05); ctx.sfx('thud', cue('s8:one'), { gain: 0.5 });
  const s8out = cue('s9') - 0.3;
  for (const n of [lun1, lun2, lg, cutL2, ...ten, zero]) fx.out(tl, n, s8out);

  // ============================================================ s9: the big class, then the two bars
  const hall = el('div', 'layer'); world.appendChild(hall);
  const hs = svgLayer(hall);
  const rowsN = [11, 13, 15, 17];
  const hands = [];
  rowsN.forEach((n, r) => {
    const y = 250 + r * 130, sz = 64 + r * 12, sp = sz * 0.98;
    hs.appendChild(svg('rect', { x: 960 - (n * sp) / 2 - 20, y: y + sz * 0.44, width: n * sp + 40, height: 18, rx: 9, fill: '#2A3463' }));
    for (let i = 0; i < n; i++) {
      const x = 960 + (i - (n - 1) / 2) * sp;
      const f = figure(hall, { x, y, size: sz, color: C.paper });
      const ay = y + sz * 0.16, top = y - sz * 0.5;
      const hand = svg('rect', { x: x + sz * 0.27, y: ay, width: sz * 0.13, height: 0, rx: sz * 0.065, fill: C.paper });
      hands.push({ hand, ay, top });
    }
  });
  const handS = svgLayer(hall); hands.forEach((h) => handS.appendChild(h.hand));
  gsap.set(hall, { autoAlpha: 0 }); tl.to(hall, { autoAlpha: 1, duration: 0.35 }, cue('s9:described') - 0.2);
  ctx.sfx('whoosh', cue('s9:described') - 0.2, { gain: 0.4 });
  const R9 = ctx.rng('hands');
  hands.forEach(({ hand, ay, top }) => tl.to(hand, { attr: { y: top, height: ay - top }, duration: 0.25, ease: 'back.out(2)' }, cue('s9:asked') + R9() * 0.6));
  const wyn = keyPhrase(world, 'Would you *notice?*', { x: 960, y: 110, size: 76 }); fx.in(tl, wyn, cue('s9:would') - 0.12);
  const hOut = cue('s9:For') - 0.25; fx.out(tl, hall, hOut, { y: 0 }); fx.out(tl, wyn, hOut);
  // bars
  const X0 = 230, PX = 1000;
  const bs = svgLayer(world);
  const track1 = svg('rect', { x: X0, y: 330, width: PX, height: 80, rx: 16, fill: 'rgba(244,241,234,.1)' });
  const track2 = svg('rect', { x: X0, y: 590, width: PX, height: 80, rx: 16, fill: 'rgba(244,241,234,.1)' });
  const bar1 = svg('rect', { x: X0, y: 330, width: PX * 0.9, height: 80, rx: 16, fill: C.sun });
  const bar2 = svg('rect', { x: X0, y: 590, width: 12, height: 80, rx: 6, fill: C.coral });
  bs.append(track1, track2, bar1, bar2);
  bar1.style.transformBox = 'fill-box'; bar1.style.transformOrigin = '0% 50%'; gsap.set(bar1, { scaleX: 0 });
  gsap.set([bs], { autoAlpha: 0 }); gsap.set(bar2, { opacity: 0 });
  const lb1 = label(world, "SAID THEY'D NOTICE", { x: X0, y: 270, size: 56, color: C.cyan, cls: 't-display' }); gsap.set(lb1, { xPercent: 0 });
  const lb2 = label(world, 'NOTICED', { x: X0, y: 530, size: 56, color: C.coral, cls: 't-display' }); gsap.set(lb2, { xPercent: 0 });
  const v1 = label(world, '~9 in 10', { x: X0 + PX * 0.9 + 30, y: 370, size: 80, color: C.paper, cls: 't-display' }); gsap.set(v1, { xPercent: 0 });
  const v2 = label(world, '0 of 10', { x: X0 + 40, y: 630, size: 80, color: C.coral, cls: 't-display' }); gsap.set(v2, { xPercent: 0 });
  tl.to(bs, { autoAlpha: 1, duration: 0.3 }, cue('s9:For') - 0.1); fx.in(tl, lb1, cue('s9:scarf') - 0.15);
  tl.to(bar1, { scaleX: 1, duration: 0.9, ease: 'power3.out' }, cue('s9:about') - 0.1); fx.in(tl, v1, cue('s9:nine') - 0.1); ctx.sfx('pop', cue('s9:nine'), { gain: 0.5 });
  fx.in(tl, lb2, cue('s9:yes') + 0.15); tl.to(bar2, { opacity: 1, duration: 0.2 }, cue('s9:yes') + 0.3); fx.in(tl, v2, cue('s9:yes') + 0.35); ctx.sfx('thud', cue('s9:yes') + 0.4, { gain: 0.5 });
  const cbb = keyPhrase(world, 'Change blindness *blindness*', { x: 900, y: 850, size: 96 });
  fx.in(tl, cbb, cue('s9:change') - 0.15); ctx.sfx('ding', cue('s9:blindness#2'), { gain: 0.4 });
  tl.to(cbb.words[2], { scale: 1.1, duration: 0.15, yoyo: true, repeat: 1 }, cue('s9:blindness#2') - 0.05);
  // Lobe joins: squints at the end
  const lobe3 = Lobe(world, { x: 1640, y: 560, size: 250 }); lobe3.idle(ctx, { amp: 7, phase: 1 }); gsap.set(lobe3, { autoAlpha: 0 });
  fx.in(tl, lobe3, cue("s9:We're") - 0.2); lobe3.lookTo(tl, cue("s9:We're"), -0.9, -0.3); lobe3.lookTo(tl, cue('s9:how') , 0, 0);
  lobe3.blink(tl, cue('s9:are') + 0.2);
  lobe3.lookTo(tl, cue('s10') - 0.1, 0.1, -0.2); lobe3.squint(tl, cue('s10:makes'), 1.0, 0.5);
  tl.to(lobe3, { rotation: -6, duration: 0.3, ease: 'power2.out' }, cue('s10:makes')); lobe3.lookTo(tl, cue('s10:fair'), 0, 0);
  const s10out = cue('s10') - 0.25;
  fx.out(tl, cbb, s10out);
  const next = keyPhrase(world, 'Fair *game*', { x: 860, y: 850, size: 96 }); fx.in(tl, next, cue('s10:fair') - 0.1);
}
