// Chapter 1 (Test 1 / 6): the hook, the two counts, the sealed guess, then the first test: notice your skin.
// Frame 0 = the thumbnail moment: "This video will make you itch" on the left, the flat arm on the right with three
// ants walking slowly up it, Lobe small at the bottom right squinting at the ants.
// h2 the count card, h3 the sealed "MY GUESS" envelope, h4 -> feel1 the head with three slow glow points (still
// panel), h5 tickle / prickle, h6 the first "?" on the card, h7 eye -> arm ("your skin copies your eyes").
import { C, el, svg } from '/engine/js/core.js';
import { background, headline, label, keyPhrase, tag, card, figure, Lobe, fx, svgLayer, arrow, stageColors, stageProgress, canvas2d } from '/engine/js/kit.js';
import { drawArm, armPoint, drawAnt, drawHead, HEAD, drawGlow, countCard } from './lib/body.js';

const HOOKARM = { x: 1240, y: 560, s: 0.74, rot: -0.14 };

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx);
  const calm = ctx.layer('calm', 5), stim = ctx.layer('stim', 8), world = ctx.layer('world', 10), ui = ctx.layer('ui', 20);
  for (const l of [calm, stim, world, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);
  const show = (n, at, d = 0.3) => tl.fromTo(n, { autoAlpha: 0 }, { autoAlpha: 1, duration: d, ease: 'none', immediateRender: false }, at);
  const hide = (n, at, d = 0.3) => tl.fromTo(n, { autoAlpha: 1 }, { autoAlpha: 0, duration: d, ease: 'none', immediateRender: false }, at);
  const chip = (text, x, y, color = C.cyan) => {
    const n = el('div', 't-mono', { fontSize: '48px', fontWeight: 700, letterSpacing: '.06em', color, whiteSpace: 'nowrap', padding: '10px 26px 8px', borderRadius: '40px',
      background: 'rgba(10,15,36,.72)', boxShadow: `inset 0 0 0 3px ${color}55, 0 10px 22px rgba(2,4,14,.4)` }, text);
    world.appendChild(n); gsap.set(n, { x, y, xPercent: -50, yPercent: -50 }); n.classList.add('abs'); gsap.set(n, { autoAlpha: 0 }); return n;
  };

  // ------------------------------------------------------------ anchors
  const H2 = cue('h2'), H3 = cue('h3'), H4 = cue('h4'), H5 = cue('h5'), H6 = cue('h6'), H7 = cue('h7');
  const F1 = ctx.beat('feel1');
  const PIN = cue('h4:notice') - 0.5;            // the still panel comes in on "notice your skin"

  // ------------------------------------------------------------ still panel (h4 "notice" -> feel1) + progress bar
  {
    const sc = stageColors(stageProgress(ctx, ctx.T0 + PIN));
    const p = el('div', 'layer', { background: `radial-gradient(1500px 1000px at 50% 42%, ${sc.ink3} 0%, ${sc.ink2} 40%, ${sc.ink} 80%)` });
    p.appendChild(el('div', 'layer', { background: `radial-gradient(95% 95% at 50% 46%, transparent 52%, color-mix(in srgb, ${sc.ink0} 78%, transparent) 100%)` }));
    calm.appendChild(p); gsap.set(p, { autoAlpha: 0 }); show(p, PIN, 0.6); hide(p, H5 - 0.2, 0.5);
    const pb = el('div', 'abs', { left: '760px', top: '1004px', width: '400px', height: '6px', borderRadius: '3px', background: 'rgba(244,241,234,.12)' });
    const pf = el('div', 'abs', { left: 0, top: 0, width: '400px', height: '6px', borderRadius: '3px', background: 'rgba(255,210,63,.55)', transformOrigin: '0 50%' });
    pb.appendChild(pf); ui.appendChild(pb); gsap.set(pb, { autoAlpha: 0 }); gsap.set(pf, { scaleX: 0 });
    show(pb, F1.s - 0.3); tl.to(pf, { scaleX: 1, duration: F1.e - F1.s, ease: 'none' }, F1.s); hide(pb, F1.e + 0.1);
  }

  // ------------------------------------------------------------ canvas: arm + ants, head + glows
  const { g } = canvas2d(stim);
  const AR = { a: 1, x: HOOKARM.x, y: HOOKARM.y, s: HOOKARM.s, rot: HOOKARM.rot, ants: 1 };
  const HD = { a: 0, x: 960, y: 430, s: 1 };
  const GL = [{ a: 0 }, { a: 0 }, { a: 0 }];          // scalp, nose, neck
  const ANTS = [{ u0: 0.10, v: -0.30, sp: 46, ph: 0.0 }, { u0: 0.42, v: 0.22, sp: 40, ph: 1.7 }, { u0: 0.70, v: -0.05, sp: 44, ph: 3.1 }];
  const antAt = (A, t) => {
    const len = 760 * AR.s, span = 0.86;
    const raw = A.u0 + (A.sp * t) / len;
    const u = 0.06 + (((raw - 0.06) % span) + span) % span;            // loop from the wrist to near the elbow
    const fade = Math.min(1, (u - 0.06) / 0.06, (0.92 - u) / 0.06);
    const v = A.v + 0.16 * Math.sin(t * 0.9 + A.ph);
    const dv = 0.16 * 0.9 * Math.cos(t * 0.9 + A.ph);                   // wander direction
    const p = armPoint(AR.x, AR.y, u, { s: AR.s, rot: AR.rot, v });
    return { ...p, dir: AR.rot + Math.atan2(dv * 60 * AR.s, A.sp), a: Math.max(0, fade) };
  };
  ctx.onFrame((t) => {
    g.clearRect(0, 0, 1920, 1080);
    if (AR.a > 0.001) {
      drawArm(g, AR.x, AR.y, { s: AR.s, rot: AR.rot, alpha: AR.a });
      if (AR.ants > 0.001) for (const A of ANTS) { const p = antAt(A, t); drawAnt(g, p.x, p.y, { s: 1.3, dir: p.dir, t: t + A.ph, alpha: AR.a * AR.ants * p.a }); }
    }
    if (HD.a > 0.001) {
      drawHead(g, HD.x, HD.y, { s: HD.s, alpha: HD.a });
      ['scalp', 'nose', 'neck'].forEach((k, i) => {
        if (GL[i].a <= 0.001) return;
        const br = 0.78 + 0.22 * Math.sin((t - i * 0.7) * Math.PI * 2 * 0.4);          // 0.4 Hz breathing
        drawGlow(g, HD.x + HEAD[k].x * HD.s, HD.y + HEAD[k].y * HD.s, 74 * HD.s * (0.92 + 0.08 * br), { alpha: HD.a * GL[i].a * br });
      });
    }
  });

  // ------------------------------------------------------------ h1: the hook (frame 0 complete)
  const HX = 540, HY = 420;
  const hook = headline(world, 'This video\nwill make\nyou *itch*', { x: HX, y: HY, size: 165, width: 860, align: 'left' });
  const lobe = Lobe(world, { x: 1690, y: 820, size: 170 }); lobe.idle(ctx, { amp: 5 }); lobe.look(-0.75, -0.65); lobe.lid(0.42);
  ctx.onFrame((t) => { if (t < H2 - 0.3) { lobe.state.dx = -0.75 + 0.12 * Math.sin(t * 0.8); lobe.apply(); } });
  const c1 = chip('NO TOUCHING', 300, 760), c2 = chip('NOTHING GROSS', 760, 860, C.cyan);
  fx.in(tl, c1, cue('h1:touch') - 0.15); ctx.sfx('pop', cue('h1:touch') - 0.1, { gain: 0.4 });
  fx.in(tl, c2, cue('h1:gross') - 0.15); ctx.sfx('pop', cue('h1:gross') - 0.1, { gain: 0.4, pitch: 2 });
  const yb = label(world, 'YOUR BRAIN', { x: 1650, y: 690, size: 52, color: C.coral, cls: 't-mono', weight: 700 });
  fx.in(tl, yb, cue('h1:brain') - 0.15);
  tl.to(lobe.state, { lid: 0, duration: 0.15, onUpdate: lobe.apply }, cue('h1:brain') - 0.2);
  fx.pulse(tl, lobe, cue('h1:brain') - 0.05, { scale: 1.15, dur: 0.4 }); lobe.surprise(tl, cue('h1:brain'), 0.5);
  ctx.sfx('pop', cue('h1:brain') - 0.05, { gain: 0.45, pitch: -3 });
  lobe.blink(tl, cue('h1:work'));
  for (const n of [hook, c1, c2, yb, lobe]) fx.out(tl, n, H2 - 0.3);
  tl.to(AR, { a: 0, duration: 0.35, ease: 'power2.in' }, H2 - 0.3);

  // ------------------------------------------------------------ h2: keep count
  const kc = headline(world, 'Keep\n*count*', { x: 470, y: 330, size: 170, width: 700, align: 'left' });
  fx.words(tl, kc, cue('h2:keep') - 0.2, { stagger: 0.1 }); ctx.sfx('whoosh', cue('h2:keep') - 0.3, { gain: 0.3 });
  const cc = countCard(world, { x: 1300, y: 400, tl, scale: 1.15 });
  fx.in(tl, cc.node, cue('h2:count') - 0.1); ctx.sfx('pop', cue('h2:count') - 0.05, { gain: 0.45 });
  cc.highlight('scratches', cue('h2:scratch') - 0.1);
  const acts = [['SCRATCH', 'h2:scratch', 590], ['RUB', 'h2:rub', 680], ['TOUCH', 'h2:touch', 770]].map(([s, c, y]) => {
    const n = label(world, s, { x: 140, y, size: 56, color: C.cyan, cls: 't-mono', weight: 700 }); gsap.set(n, { xPercent: 0 });
    fx.in(tl, n, cue(c) - 0.12); ctx.sfx('tick', cue(c) - 0.05, { gain: 0.3 }); return n;
  });
  // fingers + pen icons under the card
  const ic = svgLayer(world);
  const fingers = svg('g', {}, [svg('g', { transform: 'translate(1110 720)' }, [
    svg('rect', { x: -66, y: -10, width: 132, height: 120, rx: 44, fill: 'rgba(2,4,14,.35)', transform: 'translate(8 10)' }),
    svg('rect', { x: -38, y: -128, width: 34, height: 140, rx: 17, fill: '#CFC9BC', transform: 'rotate(-8 -21 0)' }),
    svg('rect', { x: 4, y: -134, width: 34, height: 146, rx: 17, fill: '#CFC9BC', transform: 'rotate(8 21 0)' }),
    svg('rect', { x: -42, y: -132, width: 34, height: 140, rx: 17, fill: C.paper, transform: 'rotate(-8 -21 0)' }),
    svg('rect', { x: 0, y: -138, width: 34, height: 146, rx: 17, fill: C.paper, transform: 'rotate(8 21 0)' }),
    svg('rect', { x: -66, y: -16, width: 132, height: 120, rx: 44, fill: C.paper }),
    svg('ellipse', { cx: -60, cy: 34, rx: 20, ry: 40, fill: '#CFC9BC', transform: 'rotate(-30 -60 34)' }),
    svg('rect', { x: -50, y: 0, width: 100, height: 18, rx: 9, fill: '#CFC9BC' }),
  ])]);
  const pen = svg('g', {}, [svg('g', { transform: 'translate(1480 720) rotate(-38)' }, [
    svg('rect', { x: -140, y: -6, width: 250, height: 30, rx: 15, fill: 'rgba(2,4,14,.35)' }),
    svg('rect', { x: -150, y: -18, width: 250, height: 30, rx: 15, fill: C.cyan }),
    svg('rect', { x: -150, y: -3, width: 250, height: 15, rx: 7, fill: '#1C9CC4' }),
    svg('path', { d: 'M100 -18 L146 -3 L100 12 Z', fill: C.paper }),
    svg('path', { d: 'M134 -7 L146 -3 L134 1 Z', fill: C.ink }),
  ])]);
  ic.append(fingers, pen); gsap.set([fingers, pen], { autoAlpha: 0 });
  const orl = label(world, 'or', { x: 1300, y: 720, size: 52, color: C.mute });
  tl.fromTo(fingers, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.35, ease: 'back.out(1.8)', immediateRender: false }, cue('h2:fingers') - 0.15);
  fx.in(tl, orl, cue('h2:or#2') - 0.1);
  tl.fromTo(pen, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.35, ease: 'back.out(1.8)', immediateRender: false }, cue('h2:pen') - 0.15);
  ctx.sfx('swish', cue('h2:fingers') - 0.1, { gain: 0.35 }); ctx.sfx('swish', cue('h2:pen') - 0.1, { gain: 0.35 });
  for (const n of acts) fx.out(tl, n, cue('h2:second') - 0.3 - 0.25);
  tl.to([fingers, pen], { autoAlpha: 0, duration: 0.25 }, cue('h2:second') - 0.3 - 0.25); fx.out(tl, orl, cue('h2:second') - 0.3 - 0.25);
  const sec = keyPhrase(world, 'And *yawns*', { x: 470, y: 690, size: 96 });
  fx.in(tl, sec, cue('h2:second') - 0.15);
  cc.highlight('yawns', cue('h2:yawns') - 0.1); ctx.sfx('ding', cue('h2:yawns'), { gain: 0.3 });
  for (const n of [kc, sec, cc.node]) fx.out(tl, n, H3 - 0.3);

  // ------------------------------------------------------------ h3: the sealed guess + a whole room
  const env = card(world, { x: 620, y: 520, w: 560, h: 360, fill: C.paper, rotate: -4 });
  const es = svgLayer(env, { w: 560, h: 360 });
  es.append(
    svg('path', { d: 'M0 360 L280 170 L560 360 Z', fill: '#E6E1D6' }),
    svg('path', { d: 'M0 0 L280 210 L560 0 Z', fill: '#CFC9BC' }),
    svg('path', { d: 'M0 0 L280 196 L560 0 Z', fill: '#E9E4D9' }),
    svg('circle', { cx: 286, cy: 206, r: 50, fill: '#C93A31' }),
    svg('circle', { cx: 280, cy: 198, r: 50, fill: C.coral }),
    svg('circle', { cx: 280, cy: 198, r: 28, fill: '#FF8F85', opacity: 0.6 }),
  );
  const mg = label(world, 'MY GUESS', { x: 620, y: 800, size: 64, color: C.cyan, cls: 't-mono', weight: 700 });
  const ae = label(world, 'AT THE END', { x: 620, y: 230, size: 52, color: C.paper, cls: 't-mono' });
  fx.in(tl, env, cue('h3:guess') - 0.25); ctx.sfx('swish', cue('h3:guess') - 0.25, { gain: 0.4 });
  fx.in(tl, mg, cue('h3:guess') + 0.05);
  fx.in(tl, ae, cue('h3:end') - 0.15);
  tl.to(env, { rotation: 3, duration: 0.3, ease: 'back.out(3)' }, cue('h3:numbers'));
  const lobe2 = Lobe(world, { x: 1380, y: 500, size: 300 }); lobe2.idle(ctx, { amp: 6 }); lobe2.look(-0.9, 0.1);
  fx.in(tl, lobe2, H3 - 0.1); ctx.sfx('pop', H3, { gain: 0.4 });
  lobe2.squint(tl, cue('h3:guess'), 1.2, 0.5); lobe2.blink(tl, cue('h3:end') + 0.3);
  fx.out(tl, lobe2, cue('h3:real') - 0.35);
  const room = el('div', 'layer'); world.appendChild(room);
  const crowd = [];
  for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) {
    const k = 0.82 + r * 0.09, x = 1080 + i * 120 + (r % 2) * 60 - 40, y = 470 + r * 120;
    crowd.push(figure(room, { x, y, size: 130 * k, color: r === 2 ? C.paper : r === 1 ? '#E2DDD2' : '#CFC9BC' }));
  }
  const rx = label(world, 'A REAL EXPERIMENT', { x: 1330, y: 290, size: 52, color: C.cyan, cls: 't-mono', weight: 700 });
  gsap.set(crowd, { autoAlpha: 0 });
  tl.fromTo(crowd, { autoAlpha: 0, y: '+=30' }, { autoAlpha: 1, y: '-=30', duration: 0.3, ease: 'back.out(1.6)', stagger: 0.04, immediateRender: false }, cue('h3:room') - 0.6);
  fx.in(tl, rx, cue('h3:experiment') - 0.15); ctx.sfx('rise', cue('h3:room') - 0.6, { gain: 0.3 });
  for (const n of [env, mg, ae, rx, room]) fx.out(tl, n, H4 - 0.3);

  // ------------------------------------------------------------ h4: test 1 begins
  const t1 = tag(ui, 'Test 1 / 6'); gsap.set(t1, { autoAlpha: 0 });
  show(t1, H4 - 0.1, 0.4); hide(t1, PIN); show(t1, H5 + 0.2, 0.4);
  const lb = keyPhrase(world, "Let's *begin*", { x: 960, y: 420, size: 130 });
  fx.in(tl, lb, H4 - 0.1); fx.out(tl, lb, cue('h4:Sit') - 0.25); ctx.sfx('whoosh', H4 - 0.3, { gain: 0.35 });
  const ss = headline(world, 'Sit *still*', { x: 960, y: 360, size: 170, width: 1400 });
  fx.words(tl, ss, cue('h4:Sit') - 0.15, { stagger: 0.12 });
  const ds = keyPhrase(world, "Don't _scratch_", { x: 960, y: 580, size: 110 });
  fx.in(tl, ds, cue("h4:don't") - 0.15);
  fx.out(tl, ss, cue('h4:For') - 0.25); fx.out(tl, ds, cue('h4:For') - 0.25);
  const ten = headline(world, '*10* seconds', { x: 960, y: 420, size: 190, width: 1400 });
  fx.in(tl, ten, cue('h4:ten') - 0.15); ctx.sfx('tick', cue('h4:ten'), { gain: 0.35 });
  fx.out(tl, ten, PIN);
  // the head on the still panel, glow points on the words
  tl.fromTo(HD, { a: 0 }, { a: 1, duration: 0.7, ease: 'none', immediateRender: false }, PIN + 0.2);
  [['h4:scalp', 0], ['h4:nose', 1], ['h4:neck', 2]].forEach(([c, i]) => {
    tl.fromTo(GL[i], { a: 0 }, { a: 1, duration: 0.5, ease: 'power2.out', immediateRender: false }, cue(c) - 0.15);
    ctx.sfx('shimmer', cue(c) - 0.1, { gain: 0.18, pitch: i * 2 });
  });

  // ------------------------------------------------------------ h5: anything? nothing touched you
  tl.to(HD, { x: 520, y: 440, s: 0.88, duration: 0.8, ease: 'power3.inOut' }, H5 - 0.1);
  const lt = [['TICKLE', 'h5:tickle', 0], ['PRICKLE', 'h5:prickle', 1], ['WANTS A SCRATCH', 'h5:wants', 2]].map(([s, c, i]) => {
    const k = ['scalp', 'nose', 'neck'][i];
    const x = 520 + HEAD[k].x * 0.88, y = 440 + HEAD[k].y * 0.88;
    const pos = [[x - 210, y - 40], [x + 250, y - 10], [x + 270, y + 70]][i];
    const n = label(world, s, { x: pos[0], y: pos[1], size: 50, color: C.paper, cls: 't-mono', weight: 700 });
    fx.in(tl, n, cue(c) - 0.12); ctx.sfx('pop', cue(c) - 0.08, { gain: 0.3, pitch: i * 2 });
    tl.to(GL[i], { a: 1.25, duration: 0.25, yoyo: true, repeat: 1 }, cue(c) - 0.1);
    return n;
  });
  for (const n of lt) fx.out(tl, n, cue('h5:Nothing') - 0.3);
  tl.to(HD, { x: 420, s: 0.8, duration: 0.6, ease: 'power3.inOut' }, cue('h5:Nothing') - 0.4);
  const nt = keyPhrase(world, 'Nothing *touched* you', { x: 1190, y: 400, size: 104 });
  fx.in(tl, nt, cue('h5:Nothing') - 0.15); ctx.sfx('thud', cue('h5:touched'), { gain: 0.35 });
  const pa = keyPhrase(world, 'Only _attention_', { x: 1190, y: 580, size: 104 });
  fx.in(tl, pa, cue('h5:paid') - 0.15);
  for (const n of [nt, pa]) fx.out(tl, n, H6 - 0.3);
  tl.to(HD, { a: 0, duration: 0.3, ease: 'none' }, H6 - 0.3);
  for (const G of GL) tl.to(G, { a: 0, duration: 0.3, ease: 'none' }, H6 - 0.3);

  // ------------------------------------------------------------ h6: your first point
  const cc2 = countCard(world, { x: 1240, y: 470, tl, scale: 1.25 });
  fx.in(tl, cc2.node, H6 - 0.1); ctx.sfx('pop', H6, { gain: 0.4 });
  cc2.highlight('scratches', cue('h6:scratched') - 0.1);
  cc2.mark('scratches', cue('h6:first') - 0.05); ctx.sfx('ding', cue('h6:first'), { gain: 0.35 });
  const fp = keyPhrase(world, 'First *point*?', { x: 1240, y: 220, size: 96 });
  fx.in(tl, fp, cue('h6:first') - 0.15);
  const lobe3 = Lobe(world, { x: 560, y: 500, size: 320 }); lobe3.idle(ctx, { amp: 7 }); lobe3.look(0.9, -0.1);
  fx.in(tl, lobe3, H6 - 0.1);
  lobe3.squint(tl, cue('h6:point'), 0.25, 0.55);                 // a nod: squint -> open
  tl.to(lobe3, { y: '+=16', duration: 0.16, ease: 'power2.out', yoyo: true, repeat: 1 }, cue('h6:point'));
  lobe3.lookTo(tl, cue("h6:didn't") - 0.1, 0.2, 0.1); lobe3.squint(tl, cue('h6:hold'), 0.5, 0.35);
  lobe3.surprise(tl, cue('h6:started') - 0.1, 0.4);
  const go = keyPhrase(world, 'Hold *on*', { x: 1240, y: 760, size: 96 });
  fx.in(tl, go, cue('h6:hold') - 0.15);
  for (const n of [cc2.node, fp, go, lobe3]) fx.out(tl, n, H7 - 0.3);

  // ------------------------------------------------------------ h7: your skin copies your eyes
  const eyeL = svgLayer(world);
  const eye = svg('g', {}, [svg('g', { transform: 'translate(470 430)' }, [
    svg('path', { d: 'M-190 10 Q0 -150 190 10 Q0 170 -190 10 Z', fill: 'rgba(2,4,14,.35)', transform: 'translate(8 12)' }),
    svg('path', { d: 'M-190 0 Q0 -160 190 0 Q0 160 -190 0 Z', fill: C.paper }),
    svg('circle', { cx: 0, cy: 0, r: 70, fill: C.cyan }),
    svg('circle', { cx: 0, cy: 0, r: 34, fill: C.ink }),
    svg('circle', { cx: 18, cy: -20, r: 12, fill: C.paper }),
  ])]);
  eyeL.appendChild(eye); gsap.set(eye, { autoAlpha: 0 });
  tl.fromTo(eye, { autoAlpha: 0, scale: 0.6, svgOrigin: '470 430' }, { autoAlpha: 1, scale: 1, duration: 0.38, ease: 'back.out(1.8)', immediateRender: false }, H7 - 0.1);
  ctx.sfx('pop', H7, { gain: 0.4 });
  tl.to(eye, { x: 26, duration: 0.3, ease: 'power2.inOut' }, cue('h7:habit') - 0.1);
  const ar = arrow(eyeL, 720, 430, 1000, 430, { color: C.sun, width: 12, bend: 0 }); gsap.set(ar, { autoAlpha: 0 });
  tl.to(ar, { autoAlpha: 1, duration: 0.01 }, cue('h7:copies') - 0.2); fx.draw(tl, ar.path, cue('h7:copies') - 0.2, 0.4);
  ctx.sfx('swish', cue('h7:copies') - 0.2, { gain: 0.4 });
  tl.set(AR, { x: 1240, y: 440, s: 0.62, rot: 0, ants: 0 }, H7 - 0.4);
  tl.fromTo(AR, { a: 0 }, { a: 1, duration: 0.4, ease: 'none', immediateRender: false }, cue('h7:strange') - 0.2);
  const sk = keyPhrase(world, 'Your skin *copies* your eyes', { x: 960, y: 800, size: 100 });
  fx.in(tl, sk, cue('h7:copies') - 0.1);
}
