// The Japanese hands illusion: arms crossed, palms together, fingers laced, hands rolled up to the chest; asked to
// wiggle a finger that is shown but not touched, many people move the matching finger of the other hand.
// Format "try-it". Flat schematic arms seen from the viewer's own eyes (first person). No references on screen.
// Storyboard (stage x 70–1010, y 290–1200; captions ~1310):
//  1 hook    frame 0: "YOUR BRAIN IS ABOUT TO / MOVE THE WRONG FINGER" + the twisted, clasped hands seen from above
//            (both hands the same blue, so you can't tell them apart), one finger lit yellow. Rings on "wrong".
//  2 cross   the clasp pops away; both arms reach up and cross at the wrists, open hands pop in. "STEP 1".
//  3 clasp   the open hands pop out and a small clasp (palms together, fingers laced) pops in on top. "STEP 2".
//  4 roll    a looping arrow (down, in, up); the clasp rides it, turning over and growing, the arms shorten:
//            we are back at the twisted view of frame 0, with no finger lit. "STEP 3".
//  5 test    on "this" one finger lights yellow, rings; the hold keeps a slow pulse on it (captions quiet).
//  6 result  a finger on the other hand twitches coral, "?"; "most": it twitches again, rings.
//  7 name    kicker "IT'S CALLED" + "THE JAPANESE HANDS ILLUSION" (captions off).
//  8 look    the right arm, its hand and its fingers turn violet: the arm comes in from the right, its fingers sit
//            on the left. Labels "RIGHT HAND" / "LEFT HAND". Rings on the left side on "left".
//  9 why     Lobe pops in (top left) and looks at the lit finger; a dashed sight line; "LEFT SIDE = LEFT HAND?".
// 10 send    a coral signal runs from Lobe down the LEFT arm to the left hand; the wrong finger twitches coral,
//            "WRONG HAND" label.
// 11 touch   a cyan touch dot lands on the lit finger; that finger wiggles; a mint check mark.
// 12 line    labels out, colours back to plain; "YOUR BRAIN DOESN'T JUST / FEEL YOUR FINGERS. / IT LOOKS FOR THEM."
// 13 loop    Lobe out; the hook headline returns; the lit finger is back: the last frame equals frame 0.
import { background, headline, label, kicker, fx, canvas, Lobe, C, svg } from '/engine/js/kit.js';

export const tail = 0.35;
export const thumbAt = 0;
export const thumb = { line: 'WIGGLE THE\n*YELLOW* FINGER' };
export const captionPos = { y: 1310, yQuiet: 1290 };

const SKIN = '#4A58A8', SHADE = '#1C2550', RIGHT = C.violet;
const CLASP = [540, 735], S = 1.22;             // frame-0 position and scale of the twisted clasp
const ARM_R = { x1: 860, y1: 1230, tw: [462, 905], up: [448, 650] };   // the RIGHT arm comes in from the right
const ARM_L = { x1: 220, y1: 1230, tw: [618, 905], up: [632, 650] };   // the LEFT arm comes in from the left
const FY = (i) => -126 + i * 36;                // finger rows (local clasp coordinates); even = right hand, odd = left
const TARGET = 2, WRONG = 3;                    // right middle finger (lit), left middle finger (the one that moves)

export default function build(ctx) {
  const { tl, cue } = ctx;
  const END = ctx.dur + tail;
  background(ctx, { glowA: C.violet, glowB: C.cyan });
  const stage = canvas(ctx.layer('main', 10));
  const M = ctx.layer('mid', 15);
  const over = canvas(ctx.layer('overlay', 20));
  const T = ctx.layer('text', 25);

  // ------------------------------------------------------------ the arms (fade out toward the bottom)
  const defs = svg('defs', {}, [
    svg('linearGradient', { id: 'armfade', x1: 0, y1: 0, x2: 0, y2: 1920, gradientUnits: 'userSpaceOnUse' }, [
      svg('stop', { offset: 0.56, 'stop-color': '#fff' }), svg('stop', { offset: 0.63, 'stop-color': '#000' }),
    ]),
    svg('mask', { id: 'armmask', maskUnits: 'userSpaceOnUse', x: 0, y: 0, width: 1080, height: 1920 }, [
      svg('rect', { x: 0, y: 0, width: 1080, height: 1920, fill: 'url(#armfade)' }),
    ]),
  ]);
  stage.appendChild(defs);
  const arms = svg('g', { mask: 'url(#armmask)' }); stage.appendChild(arms);
  const mkArm = (A) => svg('line', { x1: A.x1, y1: A.y1, x2: A.tw[0], y2: A.tw[1], stroke: SKIN, 'stroke-width': 118, 'stroke-linecap': 'round' });
  const armL = mkArm(ARM_L), armR = mkArm(ARM_R);
  const armRshade = svg('line', { x1: ARM_R.x1, y1: ARM_R.y1, x2: ARM_R.tw[0], y2: ARM_R.tw[1], stroke: SHADE, 'stroke-width': 134, 'stroke-linecap': 'round' });
  arms.append(armL, armRshade, armR);                   // right over left
  const setArmEnd = (at, A, pt, dur, ease = 'power2.inOut') => {
    for (const n of A === ARM_R ? [armR, armRshade] : [armL]) tl.to(n, { attr: { x2: pt[0], y2: pt[1] }, duration: dur, ease }, at);
  };

  // ------------------------------------------------------------ the clasp (backs of hands, laced fingers, thumbs)
  const clasp = svg('g', {}); stage.appendChild(clasp);
  const backR = svg('rect', { x: -205, y: -150, width: 190, height: 300, rx: 76, fill: SKIN });
  const backL = svg('rect', { x: 15, y: -150, width: 190, height: 300, rx: 76, fill: SKIN });
  const thumbR = svg('line', { x1: -62, y1: -132, x2: -34, y2: -236, stroke: SKIN, 'stroke-width': 46, 'stroke-linecap': 'round' });
  const thumbL = svg('line', { x1: 62, y1: -132, x2: 34, y2: -236, stroke: SKIN, 'stroke-width': 46, 'stroke-linecap': 'round' });
  clasp.append(backR, backL, thumbR, thumbL);
  const fingers = [];
  for (let i = 0; i < 8; i++) {
    const right = i % 2 === 0, k = Math.floor(i / 2);            // k: 0 index … 3 pinky
    const len = [262, 282, 268, 222][k];
    const x1 = right ? -118 : 118, x2 = right ? x1 + len : x1 - len, y = FY(i);
    const g = svg('g', {});
    const sh = svg('line', { x1, y1: y + 3, x2, y2: y + 3, stroke: SHADE, 'stroke-width': 36, 'stroke-linecap': 'round' });
    const top = svg('line', { x1, y1: y, x2, y2: y, stroke: SKIN, 'stroke-width': 28, 'stroke-linecap': 'round' });
    g.append(sh, top); clasp.appendChild(g);
    fingers.push({ g, top, right, x1, x2, y });
  }
  gsap.set(clasp, { svgOrigin: '0 0', x: CLASP[0], y: CLASP[1], scale: S, rotation: 0 });
  gsap.set(fingers.map((f) => f.g), { svgOrigin: '0 0' });
  const tgt = fingers[TARGET], wrg = fingers[WRONG];
  const toStage = (f, u = 0.3) => [CLASP[0] + S * (f.x1 + (f.x2 - f.x1) * u), CLASP[1] + S * f.y];
  const TGT = toStage(tgt, 0.25), WRG = toStage(wrg, 0.25);
  gsap.set(tgt.top, { attr: { stroke: C.sun } });                 // lit at frame 0

  const ringAt = (x, y, color = C.sun) => { const c = svg('circle', { cx: x, cy: y, r: 20, fill: 'none', stroke: color, 'stroke-width': 7, opacity: 0 }); over.appendChild(c); return c; };
  const ringPulse = (c, at, { r1 = 30, r2 = 110, dur = 0.55 } = {}) => tl.fromTo(c, { attr: { r: r1 }, opacity: 0.95 }, { attr: { r: r2 }, opacity: 0, duration: dur, ease: 'power2.out', immediateRender: false }, at);
  const wiggle = (f, at, n = 5, amp = 9) => { tl.to(f.g, { y: -amp, duration: 0.07, yoyo: true, repeat: n, ease: 'sine.inOut' }, at); tl.set(f.g, { y: 0 }, at + 0.07 * (n + 1)); };
  const lightOn = (f, color, at, dur = 0.12) => tl.to(f.top, { attr: { stroke: color }, duration: dur }, at);

  const h1 = headline(T, 'YOUR BRAIN IS ABOUT TO\nMOVE THE *WRONG* *FINGER*', { y: 262, size: 86 });

  // ------------------------------------------------------------ 1 hook
  ringPulse(ringAt(...TGT), cue('hook:wrong') - 0.12, { r1: 30, r2: 120 });
  ctx.sfx('tick', cue('hook:wrong') - 0.12, { gain: 0.5 });
  wiggle(tgt, cue('hook:finger') - 0.05, 3, 7);

  // ------------------------------------------------------------ 2 cross: arms out, crossed at the wrists
  const tC = cue('cross');
  fx.out(tl, h1, tC - 0.2);
  tl.to(clasp, { scale: 0.2, autoAlpha: 0, duration: 0.25, ease: 'power2.in' }, tC - 0.15);
  lightOn(tgt, SKIN, tC + 0.1, 0.01);
  const step = (n) => headline(T, `STEP *${n}*`, { y: 300, size: 96, color: C.cyan });
  const s1 = step(1), s2 = step(2), s3 = step(3);
  gsap.set([s1, s2, s3], { autoAlpha: 0 });
  fx.in(tl, s1, tC + 0.05);
  const tOut = cue('cross:Arms') - 0.15;
  setArmEnd(tOut, ARM_R, ARM_R.up, 0.5, 'back.out(1.4)');
  setArmEnd(tOut, ARM_L, ARM_L.up, 0.5, 'back.out(1.4)');
  ctx.sfx('whoosh', tOut, { gain: 0.5 });
  // open hands at the ends of the raised arms (the right hand is on the left: the arms are crossed)
  const openHand = (cx, cy, mirror) => {
    const g = svg('g', {});
    g.appendChild(svg('circle', { cx: 0, cy: -40, r: 62, fill: SKIN }));
    for (const [dx, len] of [[-36, 104], [-12, 122], [12, 118], [36, 96]]) g.appendChild(svg('line', { x1: dx, y1: -70, x2: dx, y2: -70 - len, stroke: SKIN, 'stroke-width': 26, 'stroke-linecap': 'round' }));
    g.appendChild(svg('line', { x1: 50 * mirror, y1: -30, x2: 96 * mirror, y2: -96, stroke: SKIN, 'stroke-width': 30, 'stroke-linecap': 'round' }));
    stage.appendChild(g); gsap.set(g, { svgOrigin: '0 0', x: cx, y: cy, scale: 1, autoAlpha: 0 });
    return g;
  };
  const openR = openHand(ARM_R.up[0], ARM_R.up[1], -1), openL = openHand(ARM_L.up[0], ARM_L.up[1], 1);
  tl.fromTo([openR, openL], { autoAlpha: 0, scale: 0.5 }, { autoAlpha: 1, scale: 1, duration: 0.35, ease: 'back.out(2)', immediateRender: false }, tOut + 0.3);
  const tWr = cue('cross:wrists') - 0.12;
  const rW = ringAt(540, 770, C.sun);
  ringPulse(rW, tWr, { r1: 40, r2: 150 });
  ctx.sfx('pop', tWr, { gain: 0.5 });
  tl.to(openR, { rotation: -8, duration: 0.2, yoyo: true, repeat: 1, ease: 'sine.inOut' }, tWr);
  tl.to(openL, { rotation: 8, duration: 0.2, yoyo: true, repeat: 1, ease: 'sine.inOut' }, tWr);

  // ------------------------------------------------------------ 3 clasp: palms together, fingers laced
  const tK = cue('clasp');
  fx.out(tl, s1, tK - 0.15); fx.in(tl, s2, tK);
  tl.to(openR, { x: 520, autoAlpha: 0, duration: 0.3, ease: 'power2.in' }, tK - 0.05);
  tl.to(openL, { x: 560, autoAlpha: 0, duration: 0.3, ease: 'power2.in' }, tK - 0.05);
  setArmEnd(tK - 0.05, ARM_R, [500, 660], 0.35);
  setArmEnd(tK - 0.05, ARM_L, [580, 660], 0.35);
  const UP = [540, 540];
  tl.set(clasp, { x: UP[0], y: UP[1] }, tK);
  tl.fromTo(clasp, { scale: 0.2, autoAlpha: 0 }, { scale: 0.62, autoAlpha: 1, duration: 0.35, ease: 'back.out(1.8)', immediateRender: false }, tK + 0.15);
  ctx.sfx('pop', tK + 0.15, { gain: 0.55 });
  const tLace = cue('clasp:Lace') - 0.1;
  fx.pulse(tl, clasp, tLace, { scale: 0.7 });
  ringPulse(ringAt(...UP), tLace, { r1: 60, r2: 180 });
  ctx.sfx('tick', tLace, { gain: 0.5 });

  // ------------------------------------------------------------ 4 roll: down, in, up to the chest
  const tR = cue('roll');
  fx.out(tl, s2, tR - 0.15); fx.in(tl, s3, tR);
  const loopPath = svg('path', { d: 'M760 470 C900 700 900 1060 720 1080 C610 1092 580 1000 596 905', fill: 'none', stroke: C.sun, 'stroke-width': 10, 'stroke-linecap': 'round', opacity: 0 });
  const loopHead = svg('path', { d: 'M566 935 L598 898 L626 940', fill: 'none', stroke: C.sun, 'stroke-width': 10, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', opacity: 0 });
  over.append(loopPath, loopHead);
  const tDown = cue('roll:down') - 0.15, tChest = cue('roll:chest');
  const rollDur = Math.max(1.4, tChest - tDown + 0.2);
  tl.set(loopPath, { opacity: 1 }, tDown);
  fx.draw(tl, loopPath, tDown, rollDur * 0.8);
  tl.to(loopHead, { opacity: 1, duration: 0.1 }, tDown + rollDur * 0.8);
  ctx.sfx('swish', tDown, { gain: 0.5 });
  // the clasp rides down, turns over, comes back up and closer (bigger)
  tl.to(clasp, { y: 820, rotation: 180, scale: 0.9, duration: rollDur * 0.5, ease: 'power2.inOut' }, tDown);
  tl.to(clasp, { y: CLASP[1], rotation: 360, scale: S, duration: rollDur * 0.5, ease: 'power2.inOut' }, tDown + rollDur * 0.5);
  tl.set(clasp, { rotation: 0 }, tDown + rollDur + 0.01);
  setArmEnd(tDown, ARM_R, ARM_R.tw, rollDur);
  setArmEnd(tDown, ARM_L, ARM_L.tw, rollDur);
  ctx.sfx('pop', tDown + rollDur, { gain: 0.5 });
  const tTw = cue('twist');
  tl.to([loopPath, loopHead], { opacity: 0, duration: 0.3 }, Math.max(tTw, tDown + rollDur + 0.05));
  fx.out(tl, s3, Math.max(tTw, tDown + rollDur + 0.05));

  // ------------------------------------------------------------ 5 test: wiggle this finger
  const tThis = cue('test:this') - 0.12;
  lightOn(tgt, C.sun, tThis);
  ringPulse(ringAt(...TGT), tThis, { r1: 30, r2: 130 });
  ringPulse(ringAt(...TGT), tThis + 0.2, { r1: 30, r2: 130 });
  ctx.sfx('ding', tThis, { gain: 0.6 });
  const tTry = cue('try');
  for (let k = 0; k < 2; k++) ringPulse(ringAt(...TGT), tTry + 0.2 + k * 0.7, { r1: 40, r2: 110, dur: 0.6 });

  // ------------------------------------------------------------ 6 result / most: the other hand moves
  const tRes = cue('result:wrong') - 0.1;
  const q = headline(T, '_?_', { x: WRG[0] + 300, y: WRG[1] - 40, size: 150 });
  gsap.set(q, { autoAlpha: 0 });
  lightOn(wrg, C.coral, tRes);
  wiggle(wrg, tRes + 0.05, 5, 9);
  fx.in(tl, q, cue('result:twitch') - 0.1);
  ctx.sfx('pop', tRes, { gain: 0.5, pitch: -2 });
  const tMost = cue('most:other') - 0.1;
  fx.out(tl, q, cue('most') - 0.1);
  wiggle(wrg, tMost, 5, 9);
  ringPulse(ringAt(...WRG, C.coral), tMost, { r1: 30, r2: 130 });
  ctx.sfx('thud', tMost, { gain: 0.6 });

  // ------------------------------------------------------------ 7 name
  const tN = cue('name');
  const kN = kicker(T, "IT'S CALLED", { y: 196 });
  const hN = headline(T, 'THE *JAPANESE*\n*HANDS* ILLUSION', { y: 300, size: 92 });
  gsap.set([kN, hN], { autoAlpha: 0 });
  fx.in(tl, kN, tN - 0.05);
  fx.words(tl, hN, cue('name:Japanese') - 0.1, { stagger: 0.1 });
  ctx.sfx('whoosh', tN - 0.05, { gain: 0.45 });
  lightOn(wrg, SKIN, tN + 0.2, 0.3);

  // ------------------------------------------------------------ 8 look: your right hand's fingers are on your left
  const tLk = cue('look');
  fx.out(tl, kN, tLk - 0.2); fx.out(tl, hN, tLk - 0.2);
  const tRight = cue('look:right') - 0.1;
  const rightParts = [armR, thumbR, ...fingers.filter((f, i) => f.right && i !== TARGET).map((f) => f.top)];
  tl.to(rightParts, { attr: { stroke: RIGHT }, duration: 0.25 }, tRight);
  tl.to([backR], { attr: { fill: RIGHT }, duration: 0.25 }, tRight);
  ctx.sfx('shimmer', tRight, { gain: 0.5 });
  const lR = label(T, 'RIGHT\nHAND', { x: 905, y: 1080, size: 54, color: RIGHT, cls: 't-display' });
  const lL = label(T, 'LEFT\nHAND', { x: 175, y: 1080, size: 54, color: C.paper, cls: 't-display' });
  gsap.set([lR, lL], { autoAlpha: 0 });
  fx.in(tl, lR, tRight); fx.in(tl, lL, tRight + 0.15);
  const tLeft = cue('look:left') - 0.1;
  ringPulse(ringAt(CLASP[0] - 110 * S, CLASP[1], RIGHT), tLeft, { r1: 60, r2: 200 });
  ringPulse(ringAt(CLASP[0] - 110 * S, CLASP[1], RIGHT), tLeft + 0.18, { r1: 60, r2: 200 });
  ctx.sfx('tick', tLeft, { gain: 0.5 });
  const lOn = headline(T, 'ITS FINGERS ARE\nON YOUR _LEFT_', { y: 300, size: 78 });
  gsap.set(lOn, { autoAlpha: 0 });   // shown after the spoken words, while the caption has moved on
  fx.in(tl, lOn, cue('look.end') + 0.02);

  // ------------------------------------------------------------ 9 why: picked by where it is seen
  const tW = cue('why');
  fx.out(tl, lOn, tW - 0.1);
  const lobe = Lobe(M, { x: 170, y: 470, size: 150, shadow: false });
  lobe.idle(ctx, { amp: 4, speed: 1.4 });
  gsap.set(lobe, { autoAlpha: 0 });
  fx.in(tl, lobe, tW + 0.05, { from: 0.4, y: 0 });
  ctx.sfx('pop', tW + 0.05, { gain: 0.6 });
  const tWhere = cue('why:where') - 0.1;
  lobe.lookTo(tl, tW + 0.3, 1, 0.8, 0.25);
  const sight = svg('path', { d: `M235 500 Q330 560 ${TGT[0] - 30} ${TGT[1] - 18}`, fill: 'none', stroke: C.sun, 'stroke-width': 7, 'stroke-linecap': 'round', 'stroke-dasharray': '4 18', opacity: 0 });
  over.appendChild(sight);
  tl.to(sight, { opacity: 1, duration: 0.25 }, tWhere);
  ringPulse(ringAt(...TGT), tWhere, { r1: 30, r2: 120 });
  ctx.sfx('tick', tWhere, { gain: 0.5 });
  const lQ = headline(T, 'LEFT SIDE =\n_LEFT_ HAND?', { y: 300, size: 80, x: 600 });
  gsap.set(lQ, { autoAlpha: 0 });
  fx.in(tl, lQ, cue('why:sees') - 0.05);
  lobe.squint(tl, cue('why:sees'), 0.5);

  // ------------------------------------------------------------ 10 send: the order goes to the wrong hand
  const tS = cue('send');
  tl.to(sight, { opacity: 0, duration: 0.2 }, tS);
  const sigPath = svg('path', { d: `M175 545 C180 760 250 1080 330 1100 L${ARM_L.tw[0]} ${ARM_L.tw[1]} L${WRG[0]} ${WRG[1]}`, fill: 'none', stroke: 'none' });
  over.appendChild(sigPath);
  const sLen = sigPath.getTotalLength();
  const dots = [0, 1, 2].map(() => { const c = svg('circle', { r: 14, fill: C.coral, opacity: 0 }); over.appendChild(c); return c; });
  const t0 = cue('send:order') - 0.1, t1 = Math.max(t0 + 0.9, cue('send:wrong') - 0.1);
  ctx.onFrame((t) => dots.forEach((d, i) => {
    const u = (t - t0 - i * 0.1) / (t1 - t0);
    if (u < 0 || u > 1) { d.setAttribute('opacity', 0); return; }
    const p = sigPath.getPointAtLength(u * sLen);
    d.setAttribute('cx', p.x.toFixed(1)); d.setAttribute('cy', p.y.toFixed(1));
    d.setAttribute('opacity', Math.min(1, u * 10, (1 - u) * 10).toFixed(3));
  }));
  ctx.sfx('swish', t0, { gain: 0.5 });
  lobe.lookTo(tl, t0, -0.1, 1, 0.3);
  lobe.lookTo(tl, t1 - 0.3, 1, 0.9, 0.25);
  lightOn(wrg, C.coral, t1);
  wiggle(wrg, t1 + 0.02, 5, 9);
  ringPulse(ringAt(...WRG, C.coral), t1, { r1: 30, r2: 130 });
  ctx.sfx('thud', t1, { gain: 0.7 });
  fx.out(tl, lQ, t1 - 0.15);
  const lWrong = headline(T, '_WRONG_ HAND', { y: 300, size: 96, x: 600 });
  gsap.set(lWrong, { autoAlpha: 0 });
  fx.in(tl, lWrong, cue('send.end') + 0.02);
  lobe.surprise(tl, t1 + 0.05, 0.5);

  // ------------------------------------------------------------ 11 touch: a touch first fixes it
  const tT = cue('touch');
  fx.out(tl, lWrong, tT - 0.1);
  lightOn(wrg, SKIN, tT, 0.25);
  const touch = svg('circle', { cx: TGT[0], cy: TGT[1], r: 30, fill: C.cyan, opacity: 0 });
  over.appendChild(touch);
  const tTo = cue('touch:Touch') - 0.1;
  tl.fromTo(touch, { opacity: 0, attr: { cy: TGT[1] - 140 } }, { opacity: 1, attr: { cy: TGT[1] }, duration: 0.3, ease: 'power3.out', immediateRender: false }, tTo);
  ringPulse(ringAt(...TGT, C.cyan), tTo + 0.3, { r1: 25, r2: 100 });
  ctx.sfx('tick', tTo + 0.3, { gain: 0.6 });
  lobe.lookTo(tl, tTo, 1, 0.8, 0.25);
  const tGet = cue('touch:right') - 0.1;
  wiggle(tgt, tGet, 5, 9);
  const check = svg('path', { d: `M${TGT[0] - 150} ${TGT[1] - 150} l26 28 l52 -62`, fill: 'none', stroke: C.mint, 'stroke-width': 14, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', opacity: 0 });
  over.appendChild(check);
  tl.set(check, { opacity: 1 }, tGet);
  fx.draw(tl, check, tGet, 0.3);
  ctx.sfx('ding', tGet, { gain: 0.6 });
  lobe.blink(tl, tGet + 0.2);

  // ------------------------------------------------------------ 12 line
  const tL = cue('line');
  tl.to([touch, check], { opacity: 0, duration: 0.2 }, tL - 0.15);
  fx.out(tl, lR, tL - 0.15); fx.out(tl, lL, tL - 0.15);
  tl.to(rightParts, { attr: { stroke: SKIN }, duration: 0.35 }, tL);
  tl.to(backR, { attr: { fill: SKIN }, duration: 0.35 }, tL);
  const hL = headline(T, "YOUR BRAIN DOESN'T JUST\nFEEL YOUR FINGERS.\nIT *LOOKS* FOR THEM.", { y: 262, size: 74 });
  gsap.set(hL, { autoAlpha: 0 });
  fx.words(tl, hL, tL - 0.05, { stagger: 0.06 });
  ctx.sfx('whoosh', tL - 0.1, { gain: 0.45 });
  lobe.lookTo(tl, tL + 0.2, 0.2, -0.4, 0.3);
  lobe.lookTo(tl, cue('line:looks') - 0.1, 1, 0.8, 0.25);

  // ------------------------------------------------------------ 13 loop back to frame 0
  const tLp = cue('loop');
  fx.out(tl, hL, tLp - 0.15);
  fx.out(tl, lobe, tLp);
  ctx.sfx('whoosh', tLp - 0.1, { gain: 0.45 });
  const tBack = Math.min(cue('loop:right') - 0.1, END - 0.7);
  tl.fromTo(h1, { autoAlpha: 0, scale: 0.92 }, { autoAlpha: 1, scale: 1, y: 262, duration: 0.35, ease: 'power3.out', immediateRender: false }, Math.min(tLp + 0.15, END - 0.5));
  ringPulse(ringAt(...TGT), tBack, { r1: 30, r2: 120 });
  ctx.sfx('tick', tBack, { gain: 0.5 });
}
