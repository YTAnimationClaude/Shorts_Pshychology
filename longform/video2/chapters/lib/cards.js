// Shared props for video 2 ("This Video Will Read Your Mind"): playing cards, the sealed envelope, the reads tally.
//
//   const c = playingCard(world, { rank: 'A', suit: 'S', x: 960, y: 540, w: 240 });   // face up; faceUp:false shows the back
//   c.flip(tl, at, 0.36)          // turn over (seekable: tl.set + scaleX), c.face / c.back are the two sides
//   const env = envelope(world, { x: 1560, y: 560, w: 360, note: 'YOUR CARD\nIS GONE.' });
//   env.open(tl, at)              // flap opens, seal pops, note slides up; env.note is the note node (paper card)
//   const reads = readsTally(ui, { x: 1824, y: 96 }); reads.mark(tl, at, 3)   // 7 slots top-right, slot 3 lights up
//
// Court cards never have faces (channel rule): a big rank letter, a crown motif, suit pips. Red suits use coral, black
// suits use ink. Everything is flat vector with the channel's light from the top-left (rim top-left, shade bottom-right).
import { C, el, svg } from '/engine/js/core.js';
import { place } from '/engine/js/kit.js';
let CLIP_N = 0;

export const SUIT_PATH = {
  H: 'M50 90 C22 68 4 50 4 31 C4 16 16 6 29 6 C39 6 46 12 50 21 C54 12 61 6 71 6 C84 6 96 16 96 31 C96 50 78 68 50 90 Z',
  D: 'M50 3 L86 50 L50 97 L14 50 Z',
  S: 'M50 4 C78 30 96 45 96 62 C96 76 85 85 73 85 C64 85 57 81 53 75 C55 85 59 91 66 97 L34 97 C41 91 45 85 47 75 C43 81 36 85 27 85 C15 85 4 76 4 62 C4 45 22 30 50 4 Z',
  C: 'M50 6 A21 21 0 0 1 66 41 A21 21 0 1 1 55 72 C56 84 60 91 67 97 L33 97 C40 91 44 84 45 72 A21 21 0 1 1 34 41 A21 21 0 0 1 50 6 Z',
};
export const SUIT_NAME = { H: 'hearts', D: 'diamonds', S: 'spades', C: 'clubs' };
const INK = '#151B38';
export const suitColor = (s) => (s === 'H' || s === 'D' ? C.coral : INK);

function pip(g, suit, cx, cy, size, rot = 0) {
  const s = size / 100;
  g.appendChild(svg('path', { d: SUIT_PATH[suit], fill: suitColor(suit), transform: `translate(${cx} ${cy}) rotate(${rot}) scale(${s}) translate(-50 -50)` }));
}

// pip layouts for 2..10 in a 100 x 140 box (x, y, flipped)
const L = { l: 28, c: 50, r: 72 }, T = [24, 40, 52, 70, 88, 100, 116];
const LAYOUT = {
  2: [[L.c, T[0]], [L.c, T[6], 1]], 3: [[L.c, T[0]], [L.c, 70], [L.c, T[6], 1]],
  4: [[L.l, T[0]], [L.r, T[0]], [L.l, T[6], 1], [L.r, T[6], 1]],
  5: [[L.l, T[0]], [L.r, T[0]], [L.c, 70], [L.l, T[6], 1], [L.r, T[6], 1]],
  6: [[L.l, T[0]], [L.r, T[0]], [L.l, 70], [L.r, 70], [L.l, T[6], 1], [L.r, T[6], 1]],
  7: [[L.l, T[0]], [L.r, T[0]], [L.c, 47], [L.l, 70], [L.r, 70], [L.l, T[6], 1], [L.r, T[6], 1]],
  8: [[L.l, T[0]], [L.r, T[0]], [L.c, 47], [L.l, 70], [L.r, 70], [L.c, 93, 1], [L.l, T[6], 1], [L.r, T[6], 1]],
  9: [[L.l, T[0]], [L.r, T[0]], [L.l, 54], [L.r, 54], [L.c, 70], [L.l, 86, 1], [L.r, 86, 1], [L.l, T[6], 1], [L.r, T[6], 1]],
  10: [[L.l, T[0]], [L.r, T[0]], [L.c, 40], [L.l, 54], [L.r, 54], [L.l, 86, 1], [L.r, 86, 1], [L.c, 100, 1], [L.l, T[6], 1], [L.r, T[6], 1]],
};

// One card as an absolutely positioned div holding two SVG sides. Size: w x 1.4w.
export function playingCard(parent, { rank = 'A', suit = 'S', x = 960, y = 540, w = 240, faceUp = true, rotate = 0, shadow = true } = {}) {
  const h = Math.round(w * 1.4);
  const n = el('div', '', { width: w + 'px', height: h + 'px' });
  const mk = () => svg('svg', { width: w, height: h, viewBox: '0 0 100 140', style: 'position:absolute;left:0;top:0;overflow:visible' });
  // ---- face
  const face = mk();
  if (shadow) face.appendChild(svg('rect', { x: 3, y: 5, width: 100, height: 140, rx: 9, fill: 'rgba(2,4,14,.42)' }));
  face.appendChild(svg('rect', { x: 0, y: 0, width: 100, height: 140, rx: 9, fill: C.paper }));
  face.appendChild(svg('path', { d: 'M9 0.9 H91 M0.9 9 V131', stroke: '#FFFFFF', 'stroke-width': 1.8, fill: 'none', opacity: 0.9 }));   // rim light
  face.appendChild(svg('path', { d: 'M99.2 12 V131 Q99.2 139.2 91 139.2 H12', stroke: '#CFC9BC', 'stroke-width': 2, fill: 'none' }));     // shade edge
  const col = suitColor(suit);
  const idx = (cx, cy, rot) => {
    const g = svg('g', { transform: `translate(${cx} ${cy}) rotate(${rot})` });
    const t = svg('text', { x: 0, y: 0, 'text-anchor': 'middle', 'font-family': 'Bricolage', 'font-weight': 800, 'font-size': rank === '10' ? 16 : 19, fill: col });
    t.textContent = rank; g.appendChild(t); pip(g, suit, 0, 12, 12); face.appendChild(g);
  };
  idx(11.5, 20, 0); idx(88.5, 120, 180);
  if (rank === 'A') {
    pip(face, suit, 50, 70, suit === 'S' ? 46 : 38);
    if (suit === 'S') face.appendChild(svg('circle', { cx: 50, cy: 66, r: 4.2, fill: C.sun }));      // the decorated ace
  } else if (LAYOUT[rank]) {
    for (const [px, py, fl] of LAYOUT[rank]) pip(face, suit, px, py, 17, fl ? 180 : 0);
  } else {                                                                                         // J Q K: no faces
    face.appendChild(svg('rect', { x: 19, y: 25, width: 62, height: 90, rx: 6, fill: suit === 'H' || suit === 'D' ? '#FFE3DF' : '#E3E4EE' }));
    const crown = { K: 'M30 56 L30 38 L40 48 L50 33 L60 48 L70 38 L70 56 Z', Q: 'M32 56 L36 40 L44 50 L50 38 L56 50 L64 40 L68 56 Z', J: 'M34 56 L34 44 Q50 34 66 44 L66 56 Z' }[rank];
    face.appendChild(svg('path', { d: crown, fill: C.sun }));
    face.appendChild(svg('rect', { x: crown ? 30 : 30, y: 55, width: 40, height: 5, rx: 2, fill: '#D9A514' }));
    const t = svg('text', { x: 50, y: 101, 'text-anchor': 'middle', 'font-family': 'Bricolage', 'font-weight': 800, 'font-size': 40, fill: col }); t.textContent = rank; face.appendChild(t);
  }
  // ---- back
  const back = mk();
  if (shadow) back.appendChild(svg('rect', { x: 3, y: 5, width: 100, height: 140, rx: 9, fill: 'rgba(2,4,14,.42)' }));
  back.appendChild(svg('rect', { x: 0, y: 0, width: 100, height: 140, rx: 9, fill: C.paper }));
  back.appendChild(svg('rect', { x: 6, y: 6, width: 88, height: 128, rx: 6, fill: '#C93A31' }));
  const pat = svg('g', { opacity: 0.45 });
  for (let i = -6; i < 12; i++) pat.appendChild(svg('path', { d: `M${6 + i * 14} 6 L${6 + i * 14 + 128} 134 M${6 + i * 14} 134 L${6 + i * 14 + 128} 6`, stroke: '#FF8F85', 'stroke-width': 1.6 }));
  const clip = svg('clipPath', { id: 'cb' + (++CLIP_N) }); clip.appendChild(svg('rect', { x: 6, y: 6, width: 88, height: 128, rx: 6 }));
  back.appendChild(clip); pat.setAttribute('clip-path', `url(#${clip.id})`); back.appendChild(pat);
  back.appendChild(svg('circle', { cx: 50, cy: 70, r: 15, fill: C.paper })); back.appendChild(svg('circle', { cx: 50, cy: 70, r: 9, fill: C.sun }));
  n.append(back, face);
  gsap.set(faceUp ? back : face, { display: 'none' });
  parent.appendChild(n); place(n, x, y, { rotation: rotate });
  n.face = face; n.back = back; n.rank = rank; n.suit = suit; n.w = w; n.h = h;
  n.flip = (tl, at, dur = 0.36, toFace = null) => {
    const showFace = toFace === null ? !faceUp : toFace;
    tl.to(n, { scaleX: 0, duration: dur / 2, ease: 'power2.in' }, at);
    tl.set(showFace ? back : face, { display: 'none' }, at + dur / 2);
    tl.set(showFace ? face : back, { display: 'block' }, at + dur / 2);
    tl.to(n, { scaleX: 1, duration: dur / 2, ease: 'power2.out' }, at + dur / 2);
    return tl;
  };
  return n;
}

// The sealed envelope (the open loop). Width w, height 0.66w. open(tl, at) lifts the flap and slides the note out.
export function envelope(parent, { x = 1560, y = 560, w = 360, note = 'YOUR CARD\nIS GONE.', noteSize = null } = {}) {
  const h = Math.round(w * 0.66);
  const n = el('div', '', { width: w + 'px', height: h + 'px' });
  const back = svg('svg', { width: w, height: h, viewBox: '0 0 100 66', style: 'position:absolute;left:0;top:0;overflow:visible' });
  back.appendChild(svg('rect', { x: 2.5, y: 4, width: 100, height: 66, rx: 3, fill: 'rgba(2,4,14,.45)' }));
  back.appendChild(svg('rect', { x: 0, y: 0, width: 100, height: 66, rx: 3, fill: '#CFC9BC' }));
  // the note (inside, slides up when opened)
  const noteN = el('div', 't-display', { position: 'absolute', left: (w * 0.07) + 'px', top: (h * 0.08) + 'px', width: (w * 0.86) + 'px', height: (h * 0.9) + 'px', background: C.paper, borderRadius: '10px',
    boxShadow: 'inset 2px 2px 0 #fff, 0 10px 24px rgba(2,4,14,.35)', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', whiteSpace: 'pre-line',
    color: C.ink, fontSize: (noteSize || Math.round(w * 0.12)) + 'px', lineHeight: 0.95 }, note.replace(/\n/g, '<br>'));
  const front = svg('svg', { width: w, height: h, viewBox: '0 0 100 66', style: 'position:absolute;left:0;top:0;overflow:visible' });
  front.appendChild(svg('path', { d: 'M0 0.5 L50 40 L100 0.5 L100 63 Q100 66 97 66 L3 66 Q0 66 0 63 Z', fill: C.paper }));
  front.appendChild(svg('path', { d: 'M0 66 L38 38 M100 66 L62 38', stroke: '#CFC9BC', 'stroke-width': 1.2 }));
  front.appendChild(svg('path', { d: 'M1 1.5 H99', stroke: '#fff', 'stroke-width': 1, opacity: 0.8 }));
  const flapWrap = svg('g', {});
  const flap = svg('path', { d: 'M0 0 L100 0 L52 38 Q50 39.5 48 38 Z', fill: '#E6E1D6' });
  flapWrap.appendChild(flap); front.appendChild(flapWrap);
  const seal = svg('g', { transform: 'translate(50 37)' });
  seal.appendChild(svg('circle', { r: 8.5, fill: C.coral })); seal.appendChild(svg('circle', { r: 8.5, fill: 'none', stroke: '#C93A31', 'stroke-width': 1.6 }));
  seal.appendChild(svg('circle', { cx: -2.6, cy: -1, r: 1.4, fill: C.paper })); seal.appendChild(svg('circle', { cx: 2.6, cy: -1, r: 1.4, fill: C.paper }));   // Lobe's eyes on the wax
  front.appendChild(seal);
  // the open flap (drawn above the back, behind the note when lifted)
  const openFlap = svg('svg', { width: w, height: h, viewBox: '0 0 100 66', style: 'position:absolute;left:0;top:0;overflow:visible' });
  const of = svg('path', { d: 'M0 0 L100 0 L52 -36 Q50 -37.5 48 -36 Z', fill: '#E6E1D6' }); openFlap.appendChild(of);
  n.append(back, openFlap, noteN, front);
  gsap.set(openFlap, { autoAlpha: 0 }); gsap.set(noteN, { y: 0 });
  parent.appendChild(n); place(n, x, y);
  n.note = noteN; n.seal = seal; n.w = w; n.h = h;
  n.open = (tl, at) => {
    tl.to(seal, { scale: 1.3, opacity: 0, duration: 0.25, ease: 'power2.in', transformOrigin: '50% 50%' }, at);
    tl.to(flapWrap, { scaleY: 0, duration: 0.2, ease: 'power2.in', transformOrigin: '50% 0%' }, at + 0.1);
    tl.set(openFlap, { autoAlpha: 1 }, at + 0.3);
    tl.fromTo(openFlap, { scaleY: 0 }, { scaleY: 1, duration: 0.22, ease: 'power2.out', transformOrigin: '50% 0%', immediateRender: false }, at + 0.3);
    tl.to(noteN, { y: -h * 0.8, duration: 0.6, ease: 'power3.out' }, at + 0.45);
    return tl;
  };
  return n;
}

// Seven slots, top-right: one lights (sun) as each read is done. Not a score (the viewer keeps their own).
export function readsTally(parent, { x = 1824, y = 96, n = 7 } = {}) {
  const wrap = el('div', 'abs', { left: '0px', top: '0px' });
  const lab = el('div', 't-mono abs', { left: (x - n * 44 - 8) + 'px', top: (y - 19) + 'px', transform: 'translateX(-100%)', fontSize: '30px', fontWeight: 700, letterSpacing: '.16em', color: C.cyan, whiteSpace: 'nowrap' }, 'READS');
  wrap.appendChild(lab);
  const dots = [];
  for (let i = 0; i < n; i++) {
    const d = el('div', 'abs', { left: (x - (n - i) * 44 + 6) + 'px', top: (y - 16) + 'px', width: '32px', height: '32px', borderRadius: '50%', background: 'rgba(244,241,234,.16)' });
    wrap.appendChild(d); dots.push(d);
  }
  parent.appendChild(wrap);
  wrap.dots = dots;
  wrap.set = (k) => dots.forEach((d, i) => gsap.set(d, { background: i < k ? C.sun : 'rgba(244,241,234,.16)' }));       // first k already lit
  wrap.mark = (tl, at, k) => { tl.to(dots[k - 1], { background: C.sun, duration: 0.15 }, at); tl.fromTo(dots[k - 1], { scale: 1.6 }, { scale: 1, duration: 0.4, ease: 'back.out(2)', immediateRender: false }, at); return tl; };
  return wrap;
}
