// Chapter 4 (Test 4 / 5): how long is a million seconds?
// s1 question + three option chips; hold4 thinkRing only (chips dimmed); s2 a calendar fills 11 1/2 days, 11.5 DAYS and the
// exact 11 DAYS 13 H 46 MIN; s3 the AN AFTERNOON chip turns coral and shrinks into one calendar cell, "a lot" as a soft cloud;
// s4 the time ladder (1,000 s ~ 17 min, coffee; 1,000,000 s ~ 11.5 days, suitcase; a counting card with NO SLEEP; x1,000 arrow);
// s5 the third rung 1,000,000,000 SECONDS with its value hidden under a coral "?" (the open loop: never the answer here).
import { C, el, svg } from '/engine/js/core.js';
import { background, headline, label, keyPhrase, tag, card, thinkRing, Lobe, fx, svgLayer, arrow, figure } from '/engine/js/kit.js';
import { icon, dayNight } from './lib/c_icons.js';

const RIM = 'rgba(120,140,255,.35)';

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx);
  const back = ctx.layer('back', 8), world = ctx.layer('world', 10), ui = ctx.layer('ui', 20);
  for (const l of [back, world, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);
  const show = (n, at, d = 0.3) => tl.fromTo(n, { autoAlpha: 0 }, { autoAlpha: 1, duration: d, ease: 'none', immediateRender: false }, at);
  const hide = (n, at, d = 0.3) => tl.fromTo(n, { autoAlpha: 1 }, { autoAlpha: 0, duration: d, ease: 'none', immediateRender: false }, at);

  const H4 = ctx.beat('hold4'), S2 = cue('s2'), S3 = cue('s3'), S4 = cue('s4'), S5 = cue('s5');

  // ------------------------------------------------------------ tag (hidden during the hold)
  const tg = tag(ui, 'Test 4 / 5'); gsap.set(tg, { autoAlpha: 0 });
  show(tg, cue('s1') - 0.1, 0.4); hide(tg, H4.s - 0.35); show(tg, H4.e + 0.05, 0.4);

  // ------------------------------------------------------------ s1: the question and three chips
  const q = headline(world, '*1,000,000* seconds = ?', { x: 960, y: 300, size: 150, width: 1700 });
  gsap.set(q.words, { autoAlpha: 0 });
  tl.fromTo(q.words, { autoAlpha: 0, y: 40, scale: 0.8 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.34, ease: 'back.out(1.6)', stagger: 0.12, immediateRender: false }, cue('s1:million') - 0.2);
  ctx.sfx('whoosh', cue('s1:million') - 0.25, { gain: 0.4 });
  const clock = icon(world, 'clock', { x: 960, y: 560, size: 230 });
  fx.in(tl, clock, cue('s1') - 0.05); fx.out(tl, clock, cue('s1:An') - 0.35);
  ctx.onFrame((t) => clock.hand.setAttribute('transform', `rotate(${(t * 140).toFixed(1)} 50 50)`));

  const chip = (text, x, y, w = 440) => {
    const c = card(world, { x, y, w, h: 132, fill: C.paper, radius: 28 });
    c.appendChild(el('div', 't-display', { position: 'absolute', left: 0, top: '38px', width: w + 'px', textAlign: 'center', fontSize: '64px', color: C.ink }, text));
    return c;
  };
  const chips = [['AN AFTERNOON', 'An'], ['A WEEK', 'week'], ['A MONTH', 'month']].map(([txt, w], i) => {
    const c = chip(txt, 960 + (i - 1) * 490, 640);
    fx.in(tl, c, cue('s1:' + w) - 0.15); ctx.sfx('pop', cue('s1:' + w) - 0.1, { pitch: i * 2, gain: 0.5 });
    return c;
  });
  chips.forEach((c, i) => fx.pulse(tl, c, cue('s1:Pick') + i * 0.12, { scale: 1.06 }));
  tl.to(chips, { opacity: 0.4, duration: 0.3, ease: 'none' }, H4.s);
  const ring = thinkRing(world, { x: 960, y: 860, r: 44, width: 10 }); gsap.set(ring, { autoAlpha: 0 });
  show(ring, H4.s - 0.1, 0.2); ring.run(tl, H4.s, H4.e - H4.s); hide(ring, H4.e, 0.2);
  for (const n of [q, ...chips]) fx.out(tl, n, S2 - 0.3);
  ctx.sfx('rise', H4.e - 1.6, { gain: 0.3 });

  // ------------------------------------------------------------ s2: the calendar fills 11 1/2 days
  const CAL = { x: 600, y: 540, w: 700, h: 600 };
  const cal = card(world, { ...CAL, fill: C.paper, radius: 30 });
  cal.appendChild(el('div', 'abs', { left: 0, top: 0, width: CAL.w + 'px', height: '110px', background: C.cyan, borderRadius: '30px 30px 0 0' }));
  cal.appendChild(el('div', 'abs', { left: 0, top: '86px', width: CAL.w + 'px', height: '24px', background: '#1C9CC4' }));
  for (const bx of [170, 530]) cal.appendChild(el('div', 'abs', { left: bx - 14 + 'px', top: '-26px', width: '28px', height: '70px', borderRadius: '14px', background: C.ink3 }));
  const CW = 84, CH = 74, GAP = 8, GX = 32, GY = 140;
  const cells = [];
  for (let r = 0; r < 5; r++) for (let c = 0; c < 7; c++) {
    const cell = el('div', 'abs', { left: GX + c * (CW + GAP) + 'px', top: GY + r * (CH + GAP) + 'px', width: CW + 'px', height: CH + 'px', borderRadius: '12px', background: '#E2DCCE', overflow: 'hidden' });
    const fill = el('div', 'abs', { left: 0, top: 0, width: CW + 'px', height: CH + 'px', background: C.sun, transformOrigin: '0 50%' });
    cell.appendChild(fill); cal.appendChild(cell); gsap.set(fill, { scaleX: 0 }); cells.push({ cell, fill });
  }
  const cellXY = (i) => ({ x: CAL.x - CAL.w / 2 + GX + (i % 7) * (CW + GAP) + CW / 2, y: CAL.y - CAL.h / 2 + GY + Math.floor(i / 7) * (CH + GAP) + CH / 2 });
  fx.in(tl, cal, S2 - 0.15); ctx.sfx('swish', S2 - 0.15, { gain: 0.45 });
  const F0 = cue('s2:seconds') + 0.1, F1 = cue('s2:days') + 0.1, dd = (F1 - F0) / 11.5;
  for (let i = 0; i < 12; i++) {
    tl.to(cells[i].fill, { scaleX: i < 11 ? 1 : 0.5, duration: i < 11 ? 0.16 : 0.12, ease: 'power2.out' }, F0 + i * dd);
    if (i % 2 === 0) ctx.sfx('tick', F0 + i * dd, { gain: 0.3, pitch: i / 2 });
  }
  const big = headline(world, '*11.5* days', { x: 1370, y: 420, size: 200, width: 900 });
  fx.in(tl, big, cue('s2:eleven') - 0.15); ctx.sfx('ding', cue('s2:eleven') - 0.1, { gain: 0.45 });
  const exact = headline(world, '11 DAYS 13 H 46 MIN', { x: 1370, y: 620, size: 56, width: 900, cls: 't-body', color: C.cyan });
  gsap.set(exact.words, { autoAlpha: 0 });
  [[0, 2, 'Eleven'], [2, 4, 'thirteen'], [4, 6, 'forty']].forEach(([a, b, w]) =>
    tl.fromTo(exact.words.slice(a, b), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.25, ease: 'back.out(1.6)', stagger: 0.08, immediateRender: false }, cue('s2:' + w) - 0.12));
  fx.out(tl, exact, S3 - 0.2);

  // ------------------------------------------------------------ s3: the afternoon squash, "a lot" has no size
  const aft = chip('AN AFTERNOON', 1370, 680);
  fx.in(tl, aft, cue('s3:afternoon') - 0.2); ctx.sfx('pop', cue('s3:afternoon') - 0.15, { gain: 0.45 });
  const dayBox = el('div', 'abs', { left: GX - 7 + 'px', top: GY - 7 + 'px', width: CW + 14 + 'px', height: CH + 14 + 'px', borderRadius: '16px', border: `7px solid ${C.coral}` });
  cal.appendChild(dayBox); gsap.set(dayBox, { autoAlpha: 0 });
  show(dayBox, cue('s3:week') - 0.1, 0.15); fx.pulse(tl, dayBox, cue('s3:week'), { scale: 1.15 });
  tl.to(aft, { backgroundColor: C.coral, duration: 0.2 }, cue('s3:squash') - 0.15);
  const c0 = cellXY(0);
  tl.to(aft, { x: c0.x - 18, y: c0.y, scale: 0.08, duration: 0.75, ease: 'power3.inOut' }, cue('s3:squash') + 0.1);
  ctx.sfx('whoosh', cue('s3:squash') + 0.1, { gain: 0.4 });
  tl.to(aft.lastChild, { opacity: 0, duration: 0.3, ease: 'none' }, cue('s3:squash') + 0.15);
  const sq = keyPhrase(world, '_Squashed_ again', { x: 1370, y: 760, size: 96 });
  fx.in(tl, sq, cue('s3:squash') + 0.45);
  for (const n of [cal, big, sq, aft]) fx.out(tl, n, cue('s3:million') - 0.3);

  // "a lot": a soft coral cloud with no edge, breathing in size
  const cloud = el('div', 'abs', { left: 0, top: 0, width: '760px', height: '560px', borderRadius: '50%',
    background: 'radial-gradient(closest-side, rgba(255,90,78,.62) 0%, rgba(255,90,78,.42) 45%, rgba(255,90,78,.14) 78%, rgba(255,90,78,0) 100%)' });
  back.appendChild(cloud); gsap.set(cloud, { x: 700 - 380, y: 440 - 280, autoAlpha: 0 });
  const cloudT = label(world, '1 MILLION', { x: 700, y: 400, size: 110, color: C.sun, cls: 't-display' });
  const lot = label(world, '= A LOT', { x: 700, y: 520, size: 72, color: C.paper, cls: 't-display' });
  ctx.onFrame((t) => { const k = 1 + 0.07 * Math.sin(t * 2.2) + 0.04 * Math.sin(t * 3.7 + 1); cloud.style.transform = `translate(320px, 160px) scale(${k.toFixed(4)}, ${(2 - k).toFixed(4)})`; });
  show(cloud, cue('s3:million') - 0.2, 0.45);
  fx.in(tl, cloudT, cue('s3:million') - 0.15); fx.in(tl, lot, cue('s3:lot') - 0.15);
  const nosize = keyPhrase(world, 'A lot has *no* *size*', { x: 700, y: 840, size: 92 });
  fx.in(tl, nosize, cue('s3:and') - 0.1);
  const lobe = Lobe(world, { x: 1460, y: 540, size: 300 }); lobe.idle(ctx, { amp: 8 }); lobe.look(-0.9, -0.1);
  fx.in(tl, lobe, cue('s3:feels') - 0.2);
  lobe.squint(tl, cue('s3:size') - 0.2, 0.9, 0.45);
  hide(cloud, S4 - 0.35); for (const n of [cloudT, lot, nosize]) fx.out(tl, n, S4 - 0.3);

  // ------------------------------------------------------------ s4 intro: a trick, numbers into time
  tl.to(lobe, { x: 1560, y: 600, duration: 0.5, ease: 'power3.inOut' }, S4 - 0.3);
  lobe.lookTo(tl, S4, -0.9, -0.2); lobe.surprise(tl, cue('s4:trick'), 0.5);
  const trick = keyPhrase(world, 'A *trick*', { x: 760, y: 440, size: 150 });
  fx.in(tl, trick, S4 - 0.05); fx.out(tl, trick, cue('s4:Turn') - 0.5); ctx.sfx('pop', S4, { gain: 0.4 });
  const intoT = headline(world, 'Big numbers\ninto *time*', { x: 760, y: 330, size: 140, width: 1100 });
  fx.words(tl, intoT, cue('s4:Turn') - 0.12, { stagger: 0.1 });
  const clock2 = icon(world, 'clock', { x: 620, y: 700, size: 210 });
  ctx.onFrame((t) => clock2.hand.setAttribute('transform', `rotate(${(t * 90).toFixed(1)} 50 50)`));
  fx.in(tl, clock2, cue('s4:time') - 0.15);
  const pawn = figure(world, { x: 900, y: 700, size: 220, color: C.paper });
  fx.in(tl, pawn, cue('s4:body') - 0.15); ctx.sfx('pop', cue('s4:body') - 0.1, { gain: 0.35, pitch: 3 });
  const lived = label(world, 'LIVED THROUGH', { x: 900, y: 860, size: 52, color: C.cyan, cls: 't-body' });
  fx.in(tl, lived, cue('s4:lived') - 0.15);
  for (const n of [intoT, clock2, pawn, lived]) fx.out(tl, n, (cue('s4:thousand') - 0.15) - 0.35);
  fx.out(tl, lobe, (cue('s4:thousand') - 0.15) - 0.35);

  // ------------------------------------------------------------ the time ladder
  const LX = 860, LW = 1100, RY = [800, 540, 280];          // rung centres (bottom -> top)
  const lad = svgLayer(back);
  const rails = [LX - LW / 2 - 22, LX + LW / 2 + 22].map((x) => { const r = svg('line', { x1: x, y1: 940, x2: x, y2: 170, stroke: 'rgba(244,241,234,.28)', 'stroke-width': 16, 'stroke-linecap': 'round' }); lad.appendChild(r); return r; });
  rails.forEach((r, i) => fx.draw(tl, r, (cue('s4:thousand') - 0.15) - 0.2 + i * 0.08, 0.6));
  const rung = (y, left) => {
    const c = card(world, { x: LX, y, w: LW, h: 150, fill: C.ink3, rim: RIM, radius: 28 });
    c.appendChild(el('div', 't-display', { position: 'absolute', left: '40px', top: '42px', fontSize: '76px', color: C.paper, whiteSpace: 'nowrap' }, left));
    return c;
  };
  const val = (c, text, color = C.sun) => { const v = el('div', 't-display', { position: 'absolute', right: '200px', top: '42px', fontSize: '76px', color, whiteSpace: 'nowrap' }, text); c.appendChild(v); return v; };
  const R1 = rung(RY[0], '1,000 seconds');
  fx.in(tl, R1, cue('s4:thousand') - 0.25); ctx.sfx('pop', cue('s4:thousand') - 0.2, { gain: 0.45 });
  const v1 = val(R1, '≈ 17 MINUTES'); fx.in(tl, v1, cue('s4:seventeen') - 0.15);
  const cup = icon(R1, 'cup', { x: LW - 100, y: 70, size: 120 }); fx.in(tl, cup, cue('s4:coffee') - 0.15); ctx.sfx('pop', cue('s4:coffee') - 0.1, { pitch: 4, gain: 0.4 });
  const R2 = rung(RY[1], '1,000,000 seconds');
  fx.in(tl, R2, cue('s4:million') - 0.25); ctx.sfx('pop', cue('s4:million') - 0.2, { gain: 0.45, pitch: 2 });
  const v2 = val(R2, '≈ 11.5 DAYS'); fx.in(tl, v2, cue('s4:long') - 0.2);
  const suit = icon(R2, 'suitcase', { x: LW - 100, y: 72, size: 120 }); fx.in(tl, suit, cue('s4:holiday') - 0.1); ctx.sfx('pop', cue('s4:holiday'), { pitch: 6, gain: 0.4 });

  // counting card (sits where the third rung will come later)
  const CT = cue('s4:Counting') - 0.15, CEnd = cue('s4:one#2') - 0.3;
  const cnt = card(world, { x: LX, y: RY[2], w: LW, h: 150, fill: C.ink2, rim: RIM, radius: 28 });
  const dn = dayNight(cnt, { x: 90, y: 75, size: 110 });
  const num = el('div', 't-mono', { position: 'absolute', left: '480px', top: '30px', width: '260px', textAlign: 'center', fontSize: '84px', color: C.paper, lineHeight: '1' }, '1');
  const cntL = el('div', 't-display', { position: 'absolute', left: '180px', top: '42px', fontSize: '72px', color: C.paper, whiteSpace: 'nowrap' }, 'COUNTING');
  const sleep = el('div', 't-body', { position: 'absolute', right: '46px', top: '44px', fontSize: '56px', color: C.cyan, whiteSpace: 'nowrap' }, 'NO SLEEP');
  cnt.append(num, cntL, sleep);
  fx.in(tl, cnt, CT); fx.in(tl, sleep, cue('s4:no') - 0.15); fx.out(tl, cnt, CEnd);
  const C0 = cue('s4:one') - 0.05;
  ctx.onFrame((t) => {
    dn.set(t * 40);
    const n = t < C0 ? 1 : 1 + Math.floor(t - C0);
    if (num.textContent !== String(n)) num.textContent = String(n);
  });
  for (let k = 0; C0 + k < CEnd; k++) ctx.sfx('tick', C0 + k, { gain: 0.25 });
  tl.to([R1, R2], { opacity: 0.55, duration: 0.3 }, CT); tl.to(R2, { opacity: 1, duration: 0.25 }, cue('s4:eleven') - 0.3); tl.to(R1, { opacity: 1, duration: 0.3 }, CEnd);
  tl.to(v2, { scale: 1.12, duration: 0.2, yoyo: true, repeat: 1, ease: 'power2.out' }, cue('s4:eleven') - 0.05);

  // one step: x1,000 between the rungs
  const arr = svgLayer(world);
  const AX = LX + LW / 2 + 70;
  const a1 = arrow(arr, AX, RY[0] - 30, AX, RY[1] + 30, { color: C.sun, width: 10, bend: 0.35 });
  const a2 = arrow(arr, AX, RY[1] - 30, AX, RY[2] + 30, { color: C.sun, width: 10, bend: 0.35 });
  for (const a of [a1, a2]) gsap.set(a.head, { autoAlpha: 0 });
  const x1 = label(world, '×1,000', { x: AX + 200, y: (RY[0] + RY[1]) / 2, size: 72, color: C.sun, cls: 't-display' });
  const x2 = label(world, '×1,000', { x: AX + 200, y: (RY[1] + RY[2]) / 2, size: 72, color: C.sun, cls: 't-display' });
  fx.pulse(tl, R1, cue('s4:one#2') - 0.05, { scale: 1.03 }); fx.pulse(tl, R2, cue('s4:ladder') - 0.05, { scale: 1.03 });
  fx.draw(tl, a1.path, cue('s4:went') - 0.15, 0.5); tl.to(a1.head, { autoAlpha: 1, duration: 0.1 }, cue('s4:went') + 0.3);
  fx.in(tl, x1, cue('s4:minutes#2') - 0.15); ctx.sfx('swish', cue('s4:went') - 0.1, { gain: 0.4 });
  fx.pulse(tl, v1, cue('s4:minutes#2')); fx.pulse(tl, v2, cue('s4:weeks') - 0.05);

  // ------------------------------------------------------------ s5: the next rung, its value hidden
  const R3 = rung(RY[2], '1,000,000,000 seconds');
  const eq = el('div', 't-display', { position: 'absolute', right: '250px', top: '42px', fontSize: '76px', color: C.paper }, '≈');
  const qm = el('div', 't-display', { position: 'absolute', right: '40px', top: '18px', width: '180px', height: '114px', borderRadius: '22px', background: C.coral, color: C.paper, fontSize: '96px', textAlign: 'center', lineHeight: '124px', boxShadow: '0 10px 0 #C93A31' }, '?');
  R3.append(eq, qm);
  fx.in(tl, R3, cue('s5:billion') - 0.3); ctx.sfx('pop', cue('s5:billion') - 0.25, { gain: 0.45, pitch: 4 });
  fx.in(tl, qm, cue('s5:big') - 0.2); ctx.sfx('thud', cue('s5:big') - 0.05, { gain: 0.45 });
  fx.draw(tl, a2.path, cue('s5:Another') - 0.15, 0.5); tl.to(a2.head, { autoAlpha: 1, duration: 0.1 }, cue('s5:Another') + 0.3);
  fx.in(tl, x2, cue('s5:thousand') - 0.15); ctx.sfx('swish', cue('s5:Another') - 0.1, { gain: 0.4 });
  const guess = label(world, 'YOUR GUESS', { x: LX + LW / 2 - 200, y: 410, size: 52, color: C.cyan });
  fx.in(tl, guess, cue('s5:guess') - 0.15);
  tl.to(qm, { rotation: -6, duration: 0.25, ease: 'power2.inOut', yoyo: true, repeat: 3 }, cue('s5:guess') - 0.05);
  const lobe2 = Lobe(world, { x: 1735, y: 860, size: 150 }); lobe2.idle(ctx, { amp: 5 }); lobe2.look(-0.6, -0.9);
  fx.in(tl, lobe2, S5 - 0.1); lobe2.blink(tl, cue('s5:big'));
  lobe2.lookTo(tl, cue('s5:Hold') - 0.2, -0.95, -1);
  tl.to(lobe2.state, { lid: 0.62, duration: 0.15, onUpdate: lobe2.apply }, cue('s5:Hold')).to(lobe2.state, { lid: 0, duration: 0.2, onUpdate: lobe2.apply }, '>+0.45');
  fx.pulse(tl, qm, cue('s5:Hold') - 0.05, { scale: 1.12 });
}
