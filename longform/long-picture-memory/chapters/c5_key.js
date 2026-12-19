// Chapter 5: recall vs recognition, and the picture-memory studies.
// f1 three task tiles under "RECALL", a search beam that finds nothing. f2 "RECOGNITION": the thing itself (an abstract
// card) becomes the bow of a sun key that opens a lock; "Seen this?" with a sun tick. f3 a fan of card backs,
// "Recognition is huge". f4 a riffling stack, 612 PICTURES, an old/new pair of abstract landscapes, 97%. f5 a wall of
// tiny cards, 10,000 / 5 s each / 5 days, 83%. f6 14 pawns, a conveyor of abstract tiles, 2,500 objects / 3 s each /
// 5½ hours; three pair types drawn with boxes (never an object of the test), 87%. f7 a magnifier over a detailed mini
// picture, "One look. Detail." f8 the 40 card backs slide in; Lobe looks at them.
import { C, el, svg } from '/engine/js/core.js';
import { background, label, keyPhrase, card, Lobe, fx, svgLayer, figure, bigNumber } from '/engine/js/kit.js';

// ---- the numbers (change here if the narration changes after a fact check; each has the cue of its spoken word) ----
const S1 = { pics: '612 pictures', picsAt: 'f4:six', pct: 97, pctAt: 'f4:ninety-seven' };
const S2 = { pics: '10,000', picsAt: 'f5:ten', each: '5 s each', eachAt: 'f5:five', days: '5 days', daysAt: 'f5:five#2', pct: 83, pctAt: 'f5:eighty-three' };
const S3 = { people: 14, peopleText: '14 people', peopleAt: 'f6:fourteen', objs: '2,500 objects', objsAt: 'f6:two', each: '3 s each', eachAt: 'f6:three', hours: '5½ hours', hoursAt: 'f6:five', pct: 87, pctAt: 'f6:eighty-seven' };
const STREAM_N = 40, STREAM_AT = 'f8:forty';

const RIM = 'rgba(120,140,255,.35)';

export default function build(ctx) {
  const { tl, cue } = ctx;
  const B = (id) => ctx.beat(id);
  background(ctx);
  const world = ctx.layer('world', 10), top = ctx.layer('top', 20);
  for (const l of [world, top]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);

  const lobe = Lobe(top, { x: 1720, y: 830, size: 300 }); lobe.idle(ctx);
  gsap.set(lobe, { scale: 0.55 }); fx.in(tl, lobe, 0.2, { dur: 0.4 }); lobe.look(-1, -0.4);

  // ------------------------------------------------------------ f1: recall
  const f1 = el('div', 'layer'); world.appendChild(f1);
  const tileAt = ['f1:Naming', 'f1:drawing', 'f1:finding'];
  const tiles = [listIcon, bikeIcon, slotsIcon].map((fn, i) => {
    const c = card(f1, { x: 560 + i * 400, y: 400, w: 330, h: 250, fill: C.ink3, radius: 30, rim: RIM });
    const s = svgLayer(c, { w: 330, h: 250 }); fn(s, 165, 125, 1.8);
    fx.in(tl, c, cue(tileAt[i]) - 0.12); ctx.sfx('pop', cue(tileAt[i]) - 0.1, { gain: 0.4, pitch: i * 2 });
    return c;
  });
  const lRecall = label(f1, 'RECALL', { x: 960, y: 170, size: 64, color: C.cyan, cls: 't-mono', weight: 700 });
  fx.in(tl, lRecall, cue('f1:recall') - 0.12);
  tl.to(tiles, { y: '-=10', duration: 0.14, yoyo: true, repeat: 1, stagger: 0.08 }, cue('f1:recall'));
  // the search beam: a torch sweeping a dark field; nothing lights up
  const beam = svgLayer(f1);
  const field = svg('rect', { x: 260, y: 600, width: 1240, height: 300, rx: 30, fill: 'rgba(5,8,26,.55)' });
  const cone = svg('path', { d: 'M0 0 L900 -120 A900 900 0 0 1 900 120 Z', fill: 'rgba(255,210,63,.20)' });
  const coneG = svg('g', { transform: 'translate(360 750)' }, [cone]);
  const torch = svg('g', { transform: 'translate(360 750)' }, [
    svg('rect', { x: -96, y: -22, width: 90, height: 44, rx: 10, fill: '#5B6B9A' }), svg('rect', { x: -96, y: 4, width: 90, height: 18, rx: 6, fill: '#46557F' }),
    svg('path', { d: 'M-10 -30 L20 -40 L20 40 L-10 30 Z', fill: '#8D9AC4' }),
  ]);
  const specks = []; const R = ctx.rng('specks');
  for (let i = 0; i < 26; i++) { const c = svg('circle', { cx: 480 + R() * 960, cy: 625 + R() * 250, r: 4 + R() * 5, fill: 'rgba(244,241,234,.12)' }); specks.push(c); }
  const coneClip = svg('clipPath', { id: 'c5field' }, [svg('rect', { x: 260, y: 600, width: 1240, height: 300, rx: 30 })]);
  const coneWrap = svg('g', { 'clip-path': 'url(#c5field)' }, [coneG]);
  beam.append(coneClip, field, ...specks, coneWrap, torch);
  gsap.set(beam, { autoAlpha: 0 });
  tl.to(beam, { autoAlpha: 1, duration: 0.35 }, cue('f1:find') - 0.2);
  const BEAM0 = cue('f1:find');
  ctx.onFrame((t) => {
    if (t < BEAM0 - 0.3 || t > cue('f2')) return;
    const a = 9 * Math.sin((t - BEAM0) * 1.5);
    coneG.setAttribute('transform', `translate(360 750) rotate(${a.toFixed(2)})`);
  });
  ctx.sfx('whoosh', cue('f1:find'), { gain: 0.3 });
  lobe.lookTo(tl, cue('f1:Naming'), -1, -0.6); lobe.blink(tl, cue('f1:recall') + 0.4); lobe.squint(tl, cue('f1:nothing') - 0.2, 0.9, 0.4);
  fx.out(tl, f1, cue('f2') - 0.3, { y: 0 });

  // ------------------------------------------------------------ f2: recognition works like a key
  const f2 = el('div', 'layer'); world.appendChild(f2);
  const lRecog = label(f2, 'RECOGNITION', { x: 960, y: 170, size: 64, color: C.cyan, cls: 't-mono', weight: 700 });
  fx.in(tl, lRecog, cue('f2') - 0.12); ctx.sfx('swish', cue('f2') - 0.1, { gain: 0.4 });
  // the lock
  const lockS = svgLayer(f2);
  const LX = 600, LY = 540;
  const shackle = svg('path', { d: `M${LX - 90} ${LY - 90} V${LY - 170} A90 90 0 0 1 ${LX + 90} ${LY - 170} V${LY - 90}`, fill: 'none', stroke: '#AEB8D6', 'stroke-width': 38 });
  const shackleG = svg('g', {}, [shackle]);
  const body = svg('g', {}, [
    svg('ellipse', { cx: LX, cy: LY + 150, rx: 170, ry: 16, fill: 'rgba(3,5,16,.45)' }),
    svg('rect', { x: LX - 160, y: LY - 100, width: 320, height: 240, rx: 34, fill: '#5B6B9A' }),
    svg('rect', { x: LX - 160, y: LY + 60, width: 320, height: 80, rx: 30, fill: '#46557F' }),
    svg('path', { d: `M${LX - 136} ${LY - 70} H${LX + 100}`, stroke: '#8D9AC4', 'stroke-width': 8, 'stroke-linecap': 'round' }),
    svg('circle', { cx: LX, cy: LY + 10, r: 26, fill: '#0A0F24' }), svg('rect', { x: LX - 10, y: LY + 14, width: 20, height: 56, rx: 6, fill: '#0A0F24' }),
  ]);
  lockS.append(shackleG, body);
  gsap.set(lockS, { autoAlpha: 0 });
  tl.fromTo(lockS, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.4, ease: 'back.out(1.6)', immediateRender: false }, cue('f2:different') - 0.1);
  // the thing itself: an abstract picture on a paper card (not an object of the test)
  const thing = card(f2, { x: 1300, y: 500, w: 340, h: 340, fill: C.paper, radius: 28 });
  const ts = svgLayer(thing, { w: 340, h: 340 }); abstractShape(ts, 170, 170, 1);
  fx.in(tl, thing, cue('f2:thing') - 0.12); ctx.sfx('pop', cue('f2:thing') - 0.1, { gain: 0.45 });
  tl.to(thing, { scale: 1.08, duration: 0.2, yoyo: true, repeat: 1 }, cue('f2:front') - 0.05);
  // it becomes the key's bow: the card shrinks, a sun blade slides into the side of the lock (behind its body)
  const keyS = svgLayer(f2); f2.insertBefore(keyS, lockS);
  const KL = 380, KX0 = LX + 40, KOFF = 300, BOWX = KX0 + KL + 105;
  const shaft = svg('g', {}, [
    svg('rect', { x: KX0, y: LY + 2, width: KL, height: 34, rx: 10, fill: C.sun }),
    svg('rect', { x: KX0, y: LY + 22, width: KL, height: 14, rx: 6, fill: '#D9A514' }),
    svg('path', { d: `M${KX0 + 20} ${LY + 36} V${LY + 76} H${KX0 + 52} V${LY + 56} H${KX0 + 80} V${LY + 80} H${KX0 + 110} V${LY + 36} Z`, fill: C.sun }),
  ]);
  keyS.appendChild(shaft);
  const KEY = cue('f2:key');
  gsap.set(shaft, { autoAlpha: 0, x: KOFF, svgOrigin: `${KX0 + KL / 2} ${LY + 19}` });
  tl.to(thing, { x: BOWX + KOFF, y: LY + 19, scale: 0.62, duration: 0.5, ease: 'power3.inOut' }, KEY - 0.45);
  tl.to(thing, { boxShadow: `0 20px 40px rgba(2,4,14,.5), 0 0 0 14px ${C.sun}`, duration: 0.3 }, KEY - 0.2);
  tl.to(shaft, { autoAlpha: 1, duration: 0.15 }, KEY - 0.2);
  tl.to(shaft, { x: 0, duration: 0.7, ease: 'power3.inOut' }, KEY);
  tl.to(thing, { x: BOWX, duration: 0.7, ease: 'power3.inOut' }, KEY);
  ctx.sfx('swish', KEY, { gain: 0.4 });
  // the turn: the key flattens (seen edge on) and comes back; the shackle springs up
  const TURN = cue('f2:answer') - 0.2;
  tl.to([shaft, thing], { scaleY: 0.25, duration: 0.18, ease: 'power2.in' }, TURN);
  tl.to([shaft, thing], { scaleY: (i) => (i === 1 ? 0.62 : 1), duration: 0.22, ease: 'back.out(2)' }, TURN + 0.18);
  tl.to(shackleG, { y: -50, duration: 0.3, ease: 'back.out(2.5)' }, TURN + 0.32); ctx.sfx('ding', TURN + 0.32, { gain: 0.45 });
  // "have I seen this?"
  const tick = svgLayer(f2);
  const tickG = svg('g', {}, [svg('circle', { cx: 1180, cy: 290, r: 46, fill: C.sun }), svg('path', { d: 'M1158 290 L1174 306 L1204 274', fill: 'none', stroke: C.ink, 'stroke-width': 11, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })]);
  tick.appendChild(tickG); gsap.set(tickG, { autoAlpha: 0, svgOrigin: '1180 290' });
  const lSeen = label(f2, 'Seen this?', { x: 960, y: 860, size: 60, color: C.paper });
  fx.in(tl, lSeen, cue('f2:have') - 0.1);
  tl.fromTo(tickG, { autoAlpha: 0, scale: 0.3 }, { autoAlpha: 1, scale: 1, duration: 0.3, ease: 'back.out(2.4)', immediateRender: false }, cue('f2:seen') - 0.05);
  ctx.sfx('pop', cue('f2:seen'), { gain: 0.45, pitch: 4 });
  lobe.lookTo(tl, cue('f2'), -1, -0.4); lobe.lookTo(tl, cue('f2:key'), -1, -0.1); lobe.surprise(tl, TURN + 0.35, 0.6);
  fx.out(tl, f2, cue('f3') - 0.3, { y: 0 });

  // ------------------------------------------------------------ f3: recognition is huge (a fan of card backs)
  const f3 = el('div', 'layer'); world.appendChild(f3);
  const fan = [-2, -1, 0, 1, 2].map((k) => { const c = cardBack(f3, { x: 900 + k * 120, y: 430 + Math.abs(k) * 22, w: 230, h: 290, rotate: k * 9 }); return c; });
  fan.forEach((c, i) => fx.in(tl, c, cue('f3:pictures') - 0.15 + i * 0.06, { dur: 0.32 }));
  ctx.sfx('swish', cue('f3:pictures') - 0.15, { gain: 0.4 });
  const kHuge = keyPhrase(f3, 'Recognition is *huge*', { x: 900, y: 820, size: 104 });
  fx.in(tl, kHuge, cue('f3:recognition') - 0.1);
  tl.to(fan, { scale: 1.08, duration: 0.25, yoyo: true, repeat: 1, stagger: 0.04 }, cue('f3:huge') - 0.05);
  lobe.surprise(tl, cue('f3:huge'), 0.6); lobe.lookTo(tl, cue('f3'), -1, -0.5);
  fx.out(tl, kHuge, cue('f4') - 0.25);
  // the fan gathers into one stack for f4
  fan.forEach((c, i) => tl.to(c, { x: 700, y: 440, rotation: (i - 2) * 1.5, duration: 0.6, ease: 'power3.inOut' }, cue('f4') - 0.2 + i * 0.03));

  // ------------------------------------------------------------ f4: 612 pictures, then a pair, 97%
  // the riffle: the top card flies off every 0.36 s (under 3 per second), from "looked" to "time"
  const RIF0 = cue('f4:looked'), RIF1 = cue('f4:time') + 0.3, STEP = 0.36;
  const flyers = [];
  for (let k = 0; k * STEP < RIF1 - RIF0; k++) {
    const c = cardBack(f3, { x: 700, y: 440, w: 230, h: 290, rotate: 0 }); gsap.set(c, { autoAlpha: 0 }); flyers.push(c);
    const at = RIF0 + k * STEP;
    tl.set(c, { autoAlpha: 1 }, at);
    tl.to(c, { x: 1060, y: 380, rotation: 14, duration: 0.3, ease: 'power2.in' }, at + 0.02);
    tl.to(c, { autoAlpha: 0, duration: 0.12 }, at + 0.22);
  }
  const lPics = label(f3, S1.pics.toUpperCase(), { x: 700, y: 700, size: 72, color: C.cyan, cls: 't-display' });
  fx.in(tl, lPics, cue(S1.picsAt) - 0.12); ctx.sfx('pop', cue(S1.picsAt) - 0.1, { gain: 0.4 });
  lobe.lookTo(tl, cue('f4:looked'), -1, -0.5);
  fx.out(tl, f3, cue('f4:pairs') - 0.35, { y: 0 });
  // the pair (abstract landscapes): old on the left, new on the right
  const f4 = el('div', 'layer'); world.appendChild(f4);
  const pA = card(f4, { x: 520, y: 460, w: 340, h: 340, fill: C.paper, radius: 28 }), pB = card(f4, { x: 920, y: 460, w: 340, h: 340, fill: C.paper, radius: 28 });
  landscape(svgLayer(pA, { w: 340, h: 340 }), 0); landscape(svgLayer(pB, { w: 340, h: 340 }), 1);
  fx.in(tl, pA, cue('f4:pairs') - 0.1); fx.in(tl, pB, cue('f4:pairs') + 0.05); ctx.sfx('swish', cue('f4:pairs') - 0.1, { gain: 0.4 });
  const lSeen4 = label(f4, 'SEEN', { x: 520, y: 690, size: 52, color: C.cyan, cls: 't-mono', weight: 700 }), lNew4 = label(f4, 'NEW', { x: 920, y: 690, size: 52, color: C.cyan, cls: 't-mono', weight: 700 });
  fx.in(tl, lSeen4, cue('f4:seen') - 0.1); fx.in(tl, lNew4, cue("f4:hadn't") - 0.1);
  tl.to(pA, { boxShadow: `0 34px 60px rgba(2,4,14,.5), 0 0 0 10px ${C.sun}`, duration: 0.25 }, cue('f4:right') - 0.1);
  tl.to(pB, { opacity: 0.4, duration: 0.25 }, cue('f4:right') - 0.1); ctx.sfx('ding', cue('f4:right'), { gain: 0.4 });
  const n97 = bigNumber(f4, { x: 1380, y: 460, size: 230, from: S1.pct, to: S1.pct, suffix: '%' });
  fx.in(tl, n97, cue(S1.pctAt) - 0.12); ctx.sfx('pop', cue(S1.pctAt) - 0.1, { gain: 0.5, pitch: 3 });
  lobe.lookTo(tl, cue('f4:pairs'), -1, -0.3); lobe.lookTo(tl, cue(S1.pctAt), -0.7, -0.5); lobe.surprise(tl, cue(S1.pctAt) + 0.1, 0.6);
  fx.out(tl, f4, cue('f5') - 0.3, { y: 0 });

  // ------------------------------------------------------------ f5: 10,000 pictures, 5 s each, 5 days, 83%
  const f5 = el('div', 'layer'); world.appendChild(f5);
  const wall = el('div', 'layer'); f5.appendChild(wall);
  const COLS = 22, ROWS = 12, CW = 40, CH = 34, GX = 46, GY = 40, WX = 760 - (COLS * GX) / 2, WY = 170;
  const cells = [];
  const Rw = ctx.rng('wall');
  const tint = ['#F4F1EA', '#E9E3D6', '#DDD6C7'];
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    const d = el('div', 'abs', { left: WX + c * GX + 'px', top: WY + r * GY + 'px', width: CW + 'px', height: CH + 'px', borderRadius: '6px', background: tint[Math.floor(Rw() * 3)], boxShadow: '0 4px 0 rgba(2,4,14,.35)' });
    wall.appendChild(d); cells.push({ d, k: c + r * 0.6 + Rw() * 2 });
  }
  const W0 = cue(S2.picsAt) - 0.3;
  cells.forEach(({ d, k }) => { gsap.set(d, { autoAlpha: 0 }); tl.fromTo(d, { autoAlpha: 0, scale: 0.4 }, { autoAlpha: 1, scale: 1, duration: 0.25, ease: 'back.out(2)', immediateRender: false }, W0 + k * 0.035); });
  ctx.sfx('rise', W0, { gain: 0.35 });
  const l10k = label(f5, S2.pics, { x: 1430, y: 260, size: 120, color: C.cyan, cls: 't-display' });
  fx.in(tl, l10k, cue(S2.picsAt) - 0.1);
  const lEach = label(f5, S2.each, { x: 1430, y: 420, size: 60, color: C.paper }), lDays = label(f5, S2.days, { x: 1430, y: 520, size: 60, color: C.paper });
  fx.in(tl, lEach, cue(S2.eachAt) - 0.1); fx.in(tl, lDays, cue(S2.daysAt) - 0.1);
  ctx.sfx('tick', cue(S2.eachAt) - 0.1, { gain: 0.35 }); ctx.sfx('tick', cue(S2.daysAt) - 0.1, { gain: 0.35 });
  // "days later": the wall dims and drifts back, 83% over it
  tl.to(wall, { opacity: 0.22, scale: 0.94, duration: 0.6, ease: 'power2.inOut' }, cue('f5:afterwards') - 0.2);
  const n83 = bigNumber(f5, { x: 760, y: 430, size: 240, from: S2.pct, to: S2.pct, suffix: '%' });
  fx.in(tl, n83, cue(S2.pctAt) - 0.12); ctx.sfx('pop', cue(S2.pctAt) - 0.1, { gain: 0.5, pitch: 2 });
  lobe.lookTo(tl, cue('f5'), -1, -0.4); lobe.blink(tl, cue('f5:afterwards')); lobe.surprise(tl, cue(S2.pctAt) + 0.1, 0.6);
  fx.out(tl, f5, cue('f6') - 0.3, { y: 0 });

  // ------------------------------------------------------------ f6 (a): 14 people, 2,500 objects, 3 s each, 5½ hours
  const f6a = el('div', 'layer'); world.appendChild(f6a);
  const pw = [];
  for (let i = 0; i < S3.people; i++) pw.push(figure(f6a, { x: 900 + (i - (S3.people - 1) / 2) * 92, y: 300, size: 92, color: C.paper }));
  pw.forEach((p, i) => fx.in(tl, p, cue(S3.peopleAt) - 0.2 + i * 0.03, { dur: 0.28 }));
  ctx.sfx('pop', cue(S3.peopleAt) - 0.1, { gain: 0.4 });
  const lPeople = label(f6a, S3.peopleText, { x: 900, y: 420, size: 60, color: C.cyan });
  fx.in(tl, lPeople, cue(S3.peopleAt) - 0.05); fx.out(tl, lPeople, cue(S3.eachAt) - 0.25);
  // the conveyor of small abstract tiles (pure function of time)
  const belt = el('div', 'abs', { left: '200px', top: '520px', width: '1400px', height: '140px', overflow: 'hidden', borderRadius: '24px', background: 'rgba(5,8,26,.45)' });
  f6a.appendChild(belt);
  const strip = el('div', 'abs', { left: 0, top: '15px', width: '4000px', height: '110px' }); belt.appendChild(strip);
  const Rt = ctx.rng('tiles');
  for (let i = 0; i < 30; i++) {
    const tc = el('div', 'abs', { left: i * 130 + 'px', top: 0, width: '110px', height: '110px', borderRadius: '16px', background: C.paper });
    const s = svgLayer(tc, { w: 110, h: 110 }); miniShape(s, 55, 55, Rt);
    strip.appendChild(tc);
  }
  gsap.set(belt, { autoAlpha: 0 });
  tl.to(belt, { autoAlpha: 1, duration: 0.35 }, cue('f6:watched') - 0.2);
  const BELT0 = cue('f6:watched') - 0.2;
  ctx.onFrame((t) => { if (t < BELT0 || t > cue('f6:Some') + 0.2) return; strip.style.transform = `translateX(${(-((t - BELT0) * 260) % 1300).toFixed(1)}px)`; });
  const lObjs = label(f6a, S3.objs, { x: 520, y: 760, size: 60, color: C.cyan }), lEach3 = label(f6a, S3.each, { x: 960, y: 760, size: 60, color: C.cyan }), lHours = label(f6a, S3.hours, { x: 1360, y: 760, size: 60, color: C.cyan });
  fx.in(tl, lObjs, cue(S3.objsAt) - 0.1); fx.in(tl, lEach3, cue(S3.eachAt) - 0.1); fx.in(tl, lHours, cue(S3.hoursAt) - 0.1);
  ctx.sfx('tick', cue(S3.eachAt) - 0.1, { gain: 0.35 }); ctx.sfx('tick', cue(S3.hoursAt) - 0.1, { gain: 0.35 });
  lobe.lookTo(tl, cue('f6'), -1, -0.6); lobe.lookTo(tl, cue('f6:watched'), -1, -0.1); lobe.blink(tl, cue(S3.hoursAt) + 0.4);
  fx.out(tl, f6a, cue('f6:Some') - 0.3, { y: 0 });

  // ------------------------------------------------------------ f6 (b): three kinds of test pair (boxes, not test objects)
  const f6b = el('div', 'layer'); world.appendChild(f6b);
  const pairCol = (cx, l, r, text) => {
    const g = el('div', 'layer'); f6b.appendChild(g);
    const a = card(g, { x: cx - 92, y: 470, w: 170, h: 170, fill: C.paper, radius: 22 }), b = card(g, { x: cx + 92, y: 470, w: 170, h: 170, fill: C.paper, radius: 22 });
    l(svgLayer(a, { w: 170, h: 170 })); r(svgLayer(b, { w: 170, h: 170 }));
    const lb = label(g, text, { x: cx, y: 640, size: 48, color: C.cyan, cls: 't-mono', weight: 700, width: 430 });
    return { g, a, b, lb };
  };
  const PX = [440, 920, 1400];
  const p1 = pairCol(PX[0], (s) => box(s, 85, 92, { color: 'brown' }), (s) => ball(s, 85, 88), 'NEW OBJECT');
  const p2 = pairCol(PX[1], (s) => box(s, 85, 92, { color: 'brown' }), (s) => box(s, 85, 96, { color: 'blue', tall: true }), 'SAME KIND');
  const p3 = pairCol(PX[2], (s) => box(s, 85, 92, { color: 'brown' }), (s) => box(s, 85, 92, { color: 'brown', open: true }), 'SAME OBJECT,\nNEW STATE');
  fx.in(tl, p1.g, cue('f6:new') - 0.15); ctx.sfx('pop', cue('f6:new') - 0.1, { gain: 0.4 });
  fx.in(tl, p2.g, cue('f6:different') - 0.15); ctx.sfx('pop', cue('f6:different') - 0.1, { gain: 0.4, pitch: 2 });
  fx.in(tl, p3.g, cue('f6:exact') - 0.15); ctx.sfx('pop', cue('f6:exact') - 0.1, { gain: 0.4, pitch: 4 });
  fx.pulse(tl, p3.b, cue('f6:open') - 0.05); fx.pulse(tl, p3.a, cue('f6:closed') - 0.05);
  // "even those": the first two dim, the third is ringed sun, 87% above it
  tl.to([p1.g, p2.g], { opacity: 0.35, duration: 0.3 }, cue('f6:Even') - 0.1);
  tl.to([p3.a, p3.b], { boxShadow: `0 34px 60px rgba(2,4,14,.5), 0 0 0 8px ${C.sun}`, duration: 0.3 }, cue('f6:right') - 0.1);
  const n87 = bigNumber(f6b, { x: PX[2], y: 250, size: 180, from: S3.pct, to: S3.pct, suffix: '%' });
  fx.in(tl, n87, cue(S3.pctAt) - 0.12); ctx.sfx('ding', cue(S3.pctAt) - 0.05, { gain: 0.5 });
  lobe.lookTo(tl, cue('f6:Some'), -1, -0.3); lobe.lookTo(tl, cue('f6:exact'), -0.6, -0.6); lobe.blink(tl, cue('f6:versus')); lobe.surprise(tl, cue(S3.pctAt) + 0.1, 0.6);
  fx.out(tl, f6b, cue('f7') - 0.3, { y: 0 });

  // ------------------------------------------------------------ f7: one look, detail (a magnifier over a mini picture)
  const f7 = el('div', 'layer'); world.appendChild(f7);
  const MC = { x: 860, y: 440, w: 520, h: 520 };
  const mini = card(f7, { ...MC, fill: C.paper, radius: 28 });
  const msvg = svgLayer(f7);   // stage coordinates: the picture + its magnified copy
  const ox = MC.x - MC.w / 2, oy = MC.y - MC.h / 2;
  const vague = svg('g', {}), sharp = svg('g', {});
  msvg.append(vague, sharp);
  detailPicture(vague, ox, oy, false); detailPicture(sharp, ox, oy, true);
  const lensClip = svg('clipPath', { id: 'c5lens' }, [svg('circle', { cx: 0, cy: 0, r: 120 })]);
  const zoom = svg('g', {}); detailPicture(zoom, ox, oy, true);
  const zoomWrap = svg('g', { 'clip-path': 'url(#c5lens)' }, [svg('circle', { cx: 0, cy: 0, r: 120, fill: C.paper }), zoom]);
  const lensRim = svg('g', {}, [
    svg('line', { x1: 86, y1: 86, x2: 190, y2: 190, stroke: '#3A2A22', 'stroke-width': 34, 'stroke-linecap': 'round' }),
    svg('circle', { cx: 0, cy: 0, r: 124, fill: 'none', stroke: '#5B6B9A', 'stroke-width': 22 }),
    svg('path', { d: 'M-86 -40 A96 96 0 0 1 -40 -86', fill: 'none', stroke: 'rgba(255,255,255,.7)', 'stroke-width': 9, 'stroke-linecap': 'round' }),
  ]);
  const lens = svg('g', {}, [lensClip, zoomWrap, lensRim]); msvg.appendChild(lens);
  gsap.set(msvg, { autoAlpha: 0 }); gsap.set(sharp, { opacity: 0 }); gsap.set(lens, { autoAlpha: 0 });
  fx.in(tl, mini, cue('f7:vague') - 0.15); tl.to(msvg, { autoAlpha: 1, duration: 0.3 }, cue('f7:vague') - 0.1);
  tl.to(sharp, { opacity: 1, duration: 0.35 }, cue('f7:detail') - 0.15); ctx.sfx('shimmer', cue('f7:detail') - 0.1, { gain: 0.4 });
  tl.to(lens, { autoAlpha: 1, duration: 0.25 }, cue('f7:detail') + 0.2);
  const L0 = cue('f7:detail') + 0.2;
  const path = [[ox + 150, oy + 330], [ox + 360, oy + 200], [ox + 380, oy + 400], [ox + 200, oy + 160]];
  ctx.onFrame((t) => {
    if (t < L0 - 0.1 || t > ctx.dur) return;
    const u = Math.max(0, t - L0) / 1.6, i = Math.min(path.length - 2, Math.floor(u)), f = Math.min(1, u - i);
    const e = f < 0.5 ? 4 * f * f * f : 1 - Math.pow(-2 * f + 2, 3) / 2;
    const x = path[i][0] + (path[i + 1][0] - path[i][0]) * e, y = path[i][1] + (path[i + 1][1] - path[i][1]) * e;
    lens.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
    zoom.setAttribute('transform', `scale(2) translate(${(-x).toFixed(1)} ${(-y).toFixed(1)})`);
  });
  const kDetail = keyPhrase(f7, 'One look. *Detail.*', { x: 860, y: 860, size: 96 });
  fx.in(tl, kDetail, cue('f7:detail') - 0.1);
  tl.to(kDetail.words.slice(0, 2), { color: C.paper, duration: 0.01 }, 0);
  lobe.lookTo(tl, cue('f7'), -1, -0.5); lobe.squint(tl, cue('f7:vague'), 0.7, 0.4); lobe.surprise(tl, cue('f7:detail'), 0.5); lobe.blink(tl, cue('f7:seconds'));
  fx.out(tl, f7, cue('f8') - 0.35, { y: 0 });

  // ------------------------------------------------------------ f8: your forty pictures
  const f8 = el('div', 'layer'); world.appendChild(f8);
  const stack = el('div', 'layer'); f8.appendChild(stack);
  const Rs = ctx.rng('stack');
  for (let i = 0; i < STREAM_N; i++) { const cb = cardBack(stack, { x: 840 + i * 1.5 + (Rs() - 0.5) * 8, y: 540 - i * 3.5, w: 260, h: 320, rotate: (Rs() - 0.5) * 5, shadow: i === 0 }); if (i) cb.style.boxShadow = '0 3px 0 #B9B1A2'; }
  gsap.set(stack, { x: 900, autoAlpha: 0 });
  tl.to(stack, { x: 0, autoAlpha: 1, duration: 0.75, ease: 'power3.out' }, cue('f8') - 0.1); ctx.sfx('whoosh', cue('f8') - 0.1, { gain: 0.45 });
  const l40 = label(f8, String(STREAM_N), { x: 1180, y: 330, size: 110, color: C.cyan, cls: 't-display' });
  fx.in(tl, l40, cue(STREAM_AT) - 0.1); ctx.sfx('pop', cue(STREAM_AT) - 0.05, { gain: 0.4 });
  lobe.lookTo(tl, cue('f8'), -1, -0.5); lobe.blink(tl, cue('f8:back'));
}

// ---------------------------------------------------------------- drawings
function cardBack(parent, { x, y, w, h, rotate = 0, shadow = true }) {
  const c = card(parent, { x, y, w, h, fill: C.paper, radius: Math.round(w * 0.11), rotate, shadow });
  c.appendChild(el('div', 'abs', { left: w * 0.09 + 'px', top: w * 0.09 + 'px', width: w * 0.82 + 'px', height: h - w * 0.18 + 'px', borderRadius: Math.round(w * 0.07) + 'px', border: `${Math.max(3, Math.round(w * 0.025))}px solid ${C.cyan}`, boxSizing: 'border-box' }));
  c.appendChild(el('div', 't-display abs', { left: 0, top: h / 2 - w * 0.25 + 'px', width: w + 'px', textAlign: 'center', fontSize: Math.round(w * 0.42) + 'px', lineHeight: 1.2, color: '#1C9CC4' }, '?'));
  return c;
}
function listIcon(s, cx, cy, k = 1) {
  const g = svg('g', { transform: `translate(${cx} ${cy}) scale(${k})` }); s.appendChild(g);
  g.append(svg('rect', { x: -52, y: -56, width: 90, height: 112, rx: 10, fill: C.paper }));
  [-30, -8, 14, 36].forEach((y, i) => g.appendChild(svg('path', { d: `M-38 ${y} q10 -8 20 0 t20 0 t${i % 2 ? 10 : 20} 0`, fill: 'none', stroke: '#6E7690', 'stroke-width': 5, 'stroke-linecap': 'round' })));
  g.append(svg('path', { d: 'M40 40 L66 -40 L78 -36 L52 44 L42 50 Z', fill: C.sun }), svg('path', { d: 'M40 40 L52 44 L42 50 Z', fill: C.ink }));
}
function bikeIcon(s, cx, cy, k = 1) {
  const g = svg('g', { transform: `translate(${cx} ${cy}) scale(${k})` }); s.appendChild(g);
  const st = { fill: 'none', stroke: C.paper, 'stroke-width': 6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' };
  g.append(svg('circle', { cx: -46, cy: 18, r: 30, ...st }), svg('circle', { cx: 46, cy: 18, r: 30, ...st }),
    svg('path', { d: 'M-46 18 L-14 -22 L34 -22 L0 18 Z M0 18 L-20 -34 M46 18 L30 -34 L42 -40', ...st, stroke: C.cyan }),
    svg('path', { d: 'M-30 -36 L-8 -36', ...st, 'stroke-width': 8 }));
}
function slotsIcon(s, cx, cy, k = 1) {
  const g = svg('g', { transform: `translate(${cx} ${cy}) scale(${k})` }); s.appendChild(g);
  for (let i = 0; i < 5; i++) g.appendChild(svg('rect', { x: -78 + i * 32, y: 22, width: 24, height: 7, rx: 3, fill: C.paper, opacity: 0.8 }));
  const q = svg('text', { x: -66, y: 14, 'text-anchor': 'middle', 'font-family': 'Bricolage', 'font-weight': 800, 'font-size': 52, fill: C.sun }); q.textContent = '?'; g.appendChild(q);
}
// an abstract composition (not an object): a violet triangle, a green disc, a coral-free orange bar
function abstractShape(s, cx, cy, k = 1) {
  const g = svg('g', { transform: `translate(${cx} ${cy}) scale(${k})` }); s.appendChild(g);
  g.append(
    svg('ellipse', { cx: 0, cy: 112, rx: 110, ry: 12, fill: 'rgba(10,15,36,.16)' }),
    svg('circle', { cx: 34, cy: 10, r: 78, fill: '#3E9E6A' }), svg('path', { d: 'M34 88 A78 78 0 0 0 112 10 L80 10 A46 46 0 0 1 34 56 Z', fill: '#2E7A51' }),
    svg('path', { d: 'M-104 96 L-30 -96 L44 96 Z', fill: '#6A4FC4' }), svg('path', { d: 'M-30 -96 L44 96 L10 96 Z', fill: '#523AA0' }),
    svg('rect', { x: -60, y: 50, width: 150, height: 34, rx: 10, fill: '#E39A2D' }),
  );
}
// two abstract landscapes for the old / new pair
function landscape(s, v) {
  if (v === 0) {
    s.append(svg('rect', { x: 0, y: 0, width: 340, height: 340, fill: '#BFD9EE', rx: 28 }),
      svg('circle', { cx: 250, cy: 90, r: 34, fill: '#F2B33D' }),
      svg('path', { d: 'M0 250 L90 120 L160 210 L230 140 L340 260 L340 340 L0 340 Z', fill: '#5E6F8E' }),
      svg('path', { d: 'M90 120 L114 154 L70 150 Z M230 140 L254 166 L210 164 Z', fill: '#F4F1EA' }),
      svg('path', { d: 'M0 280 C100 250 220 300 340 270 L340 340 L0 340 Z', fill: '#4E8A4A' }));
  } else {
    s.append(svg('rect', { x: 0, y: 0, width: 340, height: 340, fill: '#F2D6B8', rx: 28 }),
      svg('circle', { cx: 90, cy: 100, r: 40, fill: '#E76F3C' }),
      svg('path', { d: 'M0 230 C80 190 180 200 340 220 L340 340 L0 340 Z', fill: '#C79A52' }),
      svg('ellipse', { cx: 210, cy: 280, rx: 100, ry: 26, fill: '#3F8FB0' }),
      svg('path', { d: 'M0 300 C60 290 90 320 130 340 L0 340 Z', fill: '#9C7438' }));
  }
}
// small abstract tiles for the conveyor
function miniShape(s, cx, cy, R) {
  const cols = ['#3E9E6A', '#6A4FC4', '#E39A2D', '#3F8FB0', '#B5482F', '#8A6A3A'];
  const c1 = cols[Math.floor(R() * cols.length)], c2 = cols[Math.floor(R() * cols.length)];
  const kind = Math.floor(R() * 4);
  if (kind === 0) s.append(svg('circle', { cx, cy, r: 30, fill: c1 }), svg('rect', { x: cx - 10, y: cy + 4, width: 34, height: 22, rx: 5, fill: c2 }));
  else if (kind === 1) s.append(svg('path', { d: `M${cx - 32} ${cy + 28} L${cx} ${cy - 32} L${cx + 32} ${cy + 28} Z`, fill: c1 }), svg('circle', { cx: cx + 16, cy: cy - 14, r: 12, fill: c2 }));
  else if (kind === 2) s.append(svg('rect', { x: cx - 30, y: cy - 26, width: 60, height: 52, rx: 12, fill: c1 }), svg('rect', { x: cx - 14, y: cy - 10, width: 28, height: 20, rx: 6, fill: c2 }));
  else s.append(svg('path', { d: `M${cx - 32} ${cy} Q${cx} ${cy - 44} ${cx + 32} ${cy} Q${cx} ${cy + 44} ${cx - 32} ${cy} Z`, fill: c1 }), svg('circle', { cx, cy, r: 10, fill: c2 }));
}
// a flat box (cardboard brown or blue), closed or with its lid open
function box(s, cx, cy, { color = 'brown', tall = false, open = false } = {}) {
  const P = color === 'brown' ? { front: '#B98A52', side: '#8E6537', top: '#D4A76C', in: '#5A3E22' } : { front: '#4F78B8', side: '#365A92', top: '#7FA2D6', in: '#22385E' };
  const w = tall ? 74 : 92, h = tall ? 92 : 64, d = 24;
  const x0 = cx - (w + d) / 2, y0 = cy - (h - d) / 2 + 6;
  const g = svg('g', {}); s.appendChild(g);
  g.append(svg('ellipse', { cx, cy: y0 + h + 6, rx: (w + d) / 2 + 8, ry: 7, fill: 'rgba(10,15,36,.18)' }));
  g.append(svg('path', { d: `M${x0 + w} ${y0} L${x0 + w + d} ${y0 - d} L${x0 + w + d} ${y0 + h - d} L${x0 + w} ${y0 + h} Z`, fill: P.side }));
  if (open) {
    g.append(svg('path', { d: `M${x0} ${y0} L${x0 + d} ${y0 - d} L${x0 + w + d} ${y0 - d} L${x0 + w} ${y0} Z`, fill: P.in }));
    g.append(svg('path', { d: `M${x0 + d} ${y0 - d} L${x0 + w + d} ${y0 - d} L${x0 + w + d - 8} ${y0 - d - 46} L${x0 + d - 8} ${y0 - d - 46} Z`, fill: P.top }));
  } else {
    g.append(svg('path', { d: `M${x0} ${y0} L${x0 + d} ${y0 - d} L${x0 + w + d} ${y0 - d} L${x0 + w} ${y0} Z`, fill: P.top }));
    g.append(svg('path', { d: `M${x0 + w / 2 - 6} ${y0} L${x0 + w / 2 + d - 6} ${y0 - d} L${x0 + w / 2 + d + 6} ${y0 - d} L${x0 + w / 2 + 6} ${y0} Z`, fill: 'rgba(255,255,255,.35)' }));
  }
  g.append(svg('rect', { x: x0, y: y0, width: w, height: h, fill: P.front }));
  g.append(svg('rect', { x: x0, y: y0, width: w, height: 6, fill: 'rgba(255,255,255,.25)' }));
}
function ball(s, cx, cy) {
  s.append(svg('ellipse', { cx, cy: cy + 46, rx: 46, ry: 7, fill: 'rgba(10,15,36,.18)' }),
    svg('circle', { cx, cy, r: 44, fill: '#3E9E6A' }), svg('path', { d: `M${cx + 44} ${cy} A44 44 0 0 1 ${cx} ${cy + 44} A60 60 0 0 0 ${cx + 44} ${cy} Z`, fill: '#2E7A51' }),
    svg('circle', { cx: cx - 16, cy: cy - 16, r: 10, fill: 'rgba(255,255,255,.45)' }));
}
// a little landscape full of small parts; sharp = false gives only the big shapes (a vague impression)
function detailPicture(g, ox, oy, sharp) {
  const A = (tag, at) => { g.appendChild(svg(tag, at)); };
  const P = (d, fill) => A('path', { d, fill, transform: `translate(${ox} ${oy})` });
  const R = (x, y, w, h, fill, rx = 0) => A('rect', { x: ox + x, y: oy + y, width: w, height: h, rx, fill });
  const O = (x, y, r, fill) => A('circle', { cx: ox + x, cy: oy + y, r, fill });
  if (!sharp) {
    R(0, 0, 520, 520, '#CFE0EE', 28); P('M0 340 C120 300 300 330 520 310 L520 520 L0 520 Z', '#7FAF6A');
    O(150, 250, 90, '#5E8F4E'); R(270, 230, 170, 140, '#C98E5A'); P('M250 240 L355 160 L460 240 Z', '#8E5A3A');
    return;
  }
  // sky, hills
  R(0, 0, 520, 520, '#CFE0EE', 28); O(440, 80, 30, '#F2B33D');
  P('M0 340 C120 300 300 330 520 310 L520 520 L0 520 Z', '#7FAF6A'); P('M0 420 C150 400 330 430 520 410 L520 520 L0 520 Z', '#6A9A58');
  // tree with fruit
  R(140, 290, 22, 90, '#7A4A2A'); O(150, 250, 90, '#5E8F4E'); O(120, 220, 40, '#6FA35C');
  [[110, 270], [170, 220], [190, 280], [130, 300], [200, 240], [90, 235]].forEach(([x, y]) => O(x, y, 9, '#C9452F'));
  // house with windows, a door and a chimney
  R(270, 230, 170, 140, '#C98E5A'); R(270, 330, 170, 40, '#B07A4A'); P('M250 240 L355 160 L460 240 Z', '#8E5A3A'); R(400, 170, 22, 50, '#6E4630');
  [[290, 255], [390, 255]].forEach(([x, y]) => { R(x, y, 40, 36, '#3F6E9A', 4); R(x + 18, y, 4, 36, '#E9E3D6'); R(x, y + 16, 40, 4, '#E9E3D6'); });
  R(338, 300, 34, 70, '#5A3A2A', 4); O(366, 336, 3.5, '#F2B33D');
  // fence
  for (let i = 0; i < 9; i++) R(30 + i * 28, 400, 12, 46, '#E9E3D6', 3); R(24, 414, 250, 8, '#D8CFBD'); R(24, 432, 250, 8, '#D8CFBD');
  // birds and flowers
  [[90, 90], [140, 70], [300, 60]].forEach(([x, y]) => P(`M${x - 14} ${y} Q${x - 7} ${y - 10} ${x} ${y} Q${x + 7} ${y - 10} ${x + 14} ${y} Q${x + 7} ${y - 4} ${x} ${y + 3} Q${x - 7} ${y - 4} ${x - 14} ${y} Z`, '#3A4150'));
  [[320, 460, '#E39A2D'], [350, 470, '#6A4FC4'], [380, 458, '#C9452F'], [410, 472, '#E39A2D'], [440, 462, '#6A4FC4']].forEach(([x, y, c]) => { R(x - 1.5, y, 3, 18, '#4E7A3E'); O(x, y, 7, c); });
}
