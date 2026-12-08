// Chapter 2: the scene. Instruction, the 9-second silent clip (lib/crash.js), then the clip is "stored" in a memory folder.
import { C, el, svg, clamp } from '/engine/js/core.js';
import { background, headline, keyPhrase, tag, card, Lobe, fx, svgLayer, place } from '/engine/js/kit.js';
import { makeCrash, CLIP } from './lib/crash.js';

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx);
  const world = ctx.layer('world', 10), ui = ctx.layer('ui', 20);
  tl.to(world, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3); tl.to(ui, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);
  const T_CLIP = cue('clip');

  const t1 = tag(ui, 'Experiment 2 / 5'); fx.fadeIn(tl, t1, 0.35, 0.4);

  // ------------------------------------------------------------ the folder the clip is stored in (built first: it sits behind the card)
  const fBack = el('div', '', { width: '380px', height: '270px' }); world.appendChild(fBack); place(fBack, 900, 480);
  fBack.append(el('div', 'abs', { left: '0', top: '-34px', width: '150px', height: '60px', background: '#C93A31', borderRadius: '18px 18px 0 0' }),
    el('div', 'abs', { left: 0, top: 0, width: '380px', height: '270px', background: '#C93A31', borderRadius: '6px 24px 24px 24px', boxShadow: '0 30px 50px rgba(2,4,14,.45)' }));

  // ------------------------------------------------------------ the screen card (small, beside the instruction)
  const crash = makeCrash(world, { x: 960, y: 500, w: 1380, h: 736 });
  gsap.set(crash.node, { x: 1265, y: 470, scale: 0.6 });
  ctx.onFrame((t) => crash.draw(clamp(t - T_CLIP, 0, CLIP.dur)));
  // play button on the paused clip
  const play = svgLayer(crash.overlay, { w: 1380, h: 736 });
  const pb = svg('g', { transform: 'translate(690 368)' }, [
    svg('circle', { r: 96, fill: 'rgba(4,7,20,.45)', cx: 6, cy: 10 }),
    svg('circle', { r: 92, fill: '#F4F1EA' }),
    svg('path', { d: 'M-26 -40 L44 0 L-26 40 Z', fill: C.ink, 'stroke-linejoin': 'round', stroke: C.ink, 'stroke-width': 10 }),
  ]);
  play.appendChild(pb);
  const fFront = card(world, { x: 900, y: 545, w: 400, h: 190, fill: C.coral, rim: 'rgba(255,176,168,.75)', radius: 24 });
  fFront.appendChild(el('div', 't-display abs', { left: 0, top: '58px', width: '400px', textAlign: 'center', fontSize: '64px', color: C.paper }, 'Memory'));
  gsap.set([fBack, fFront], { autoAlpha: 0 });

  fx.in(tl, crash.node, cue('s1:Watch') - 0.35, { from: 0.8 }); ctx.sfx('swish', cue('s1:Watch') - 0.35, { gain: 0.45 });

  const lobe = Lobe(world, { x: 470, y: 790, size: 190 }); lobe.idle(ctx, { amp: 8 }); lobe.look(0.9, -0.5);
  fx.in(tl, lobe, 0.45);
  const h1 = headline(world, 'Watch\n*carefully*', { x: 470, y: 430, size: 150, width: 760 });
  fx.words(tl, h1, cue('s1:Watch') - 0.15, { stagger: 0.22 });
  lobe.blink(tl, cue('s1:scene')); lobe.lookTo(tl, cue('s1:carefully'), 1, -0.35, 0.3);

  const kp1 = keyPhrase(world, 'Questions *later*', { x: 1265, y: 805, size: 84 });
  fx.in(tl, kp1, cue("s1:I'll") - 0.1); lobe.lookTo(tl, cue("s1:I'll"), 0, 0.1); lobe.lookTo(tl, cue('s1:later') + 0.3, 1, -0.4);
  fx.out(tl, kp1, cue('s1b') - 0.1);
  // "you don't need to memorize anything": Lobe relaxes its eyes
  tl.to(lobe.state, { lid: 0.35, duration: 0.25, onUpdate: lobe.apply }, cue('s1b:memorize'));
  tl.to(lobe.state, { lid: 0, duration: 0.2, onUpdate: lobe.apply }, cue('s1b:Just') - 0.2);
  tl.to(h1, { scale: 0.94, duration: 2, ease: 'power1.inOut' }, cue('s1b'));
  const kp2 = keyPhrase(world, 'Just *watch*', { x: 1265, y: 805, size: 92 });
  fx.in(tl, kp2, cue('s1b:Just') - 0.12); lobe.lookTo(tl, cue('s1b:watch'), 1, -0.4);

  // ------------------------------------------------------------ the clip: card to centre, everything else leaves, then nothing moves
  const go = cue('s1b.end') + 0.02;
  fx.out(tl, h1, go - 0.05); fx.out(tl, kp2, go); tl.to(lobe, { autoAlpha: 0, y: '+=60', duration: 0.3, ease: 'power2.in' }, go);
  tl.to(crash.node, { x: 960, y: 500, scale: 1, duration: 0.62, ease: 'power3.inOut' }, go);
  ctx.sfx('whoosh', go, { gain: 0.4 });
  tl.to(pb, { opacity: 0, duration: 0.22, ease: 'power2.in' }, T_CLIP - 0.25);
  ctx.sfx('tick', T_CLIP - 0.2, { gain: 0.4 });
  ctx.sfx('brake', T_CLIP + CLIP.brake - 0.25, { gain: 0.35 });
  ctx.sfx('thud', T_CLIP + CLIP.impact, { gain: 0.45, pitch: -3 });

  // a quiet progress bar under the card (the only other thing that changes during the clip)
  const bar = el('div', '', { width: '1220px', height: '60px' }); ui.appendChild(bar); place(bar, 880, 912);
  const track = el('div', 'abs', { left: 0, top: '26px', width: '1220px', height: '8px', borderRadius: '4px', background: 'rgba(244,241,234,.16)' });
  const fill = el('div', 'abs', { left: 0, top: '26px', width: '0px', height: '8px', borderRadius: '4px', background: 'rgba(244,241,234,.7)' });
  bar.append(track, fill);
  const tc = el('div', 't-mono', { fontSize: '48px', color: C.mute, whiteSpace: 'nowrap' }, '0:00'); ui.appendChild(tc); place(tc, 1600, 908);
  ctx.onFrame((t) => {
    const p = clamp((t - T_CLIP) / CLIP.dur);
    fill.style.width = (1220 * p).toFixed(1) + 'px';
    tc.textContent = '0:0' + Math.min(9, Math.floor(clamp(t - T_CLIP, 0, 9)));
  });
  gsap.set([bar, tc], { autoAlpha: 0 });
  tl.to([bar, tc], { autoAlpha: 1, duration: 0.3, ease: 'none' }, T_CLIP - 0.4);
  tl.to([bar, tc], { autoAlpha: 0, duration: 0.25, ease: 'none' }, cue('s2') - 0.05);

  // ------------------------------------------------------------ "Got it? Good. Hold on to that." the clip is filed away
  const s2 = cue('s2');
  const lobe2 = Lobe(world, { x: 1470, y: 560, size: 250 }); lobe2.idle(ctx, { amp: 8, phase: 1 }); lobe2.look(-0.2, 0);
  fx.in(tl, lobe2, s2 + 0.05); ctx.sfx('pop', s2 + 0.05, { gain: 0.4, pitch: 3 });
  fx.in(tl, fBack, s2 + 0.2, { from: 0.8 });
  tl.to(crash.node, { x: 900, y: 430, scale: 0.21, rotation: -3, duration: 0.66, ease: 'power3.inOut' }, s2 + 0.12);
  ctx.sfx('swish', s2 + 0.15, { gain: 0.45 });
  lobe2.lookTo(tl, s2 + 0.3, -0.9, -0.2, 0.3);
  fx.in(tl, fFront, s2 + 0.55, { from: 0.85, y: 40 });
  tl.to(crash.node, { y: 455, duration: 0.3, ease: 'power2.in' }, s2 + 0.8);
  ctx.sfx('drop', s2 + 1.0, { gain: 0.45 });
  tl.to([fBack, fFront], { y: '+=8', duration: 0.08, yoyo: true, repeat: 1, ease: 'power1.out' }, s2 + 1.1);
  const kp3 = keyPhrase(world, 'Hold on to *that*', { x: 960, y: 830, size: 92 });
  fx.in(tl, kp3, cue('s2:Hold') - 0.12);
  lobe2.blink(tl, cue('s2:Good')); lobe2.lookTo(tl, cue('s2:that') + 0.1, -0.2, 0.05);
  lobe2.blink(tl, cue('s2:that') + 0.6);
}
