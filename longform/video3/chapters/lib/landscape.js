// The c1 landscape ("a gray picture"): one flat vector picture, three paint sets.
//
//   const pic = landscapeCanvas('true' | 'adapt' | 'gray', { w: 1500, h: 830, radius: 36 })  -> <canvas> (w x h px)
//   PIC_W, PIC_H, DOT  (picture size and the fixation dot's position, in picture px)
//   grayOf('sky') -> the exact gray value (0-255) of a region in the test picture
//   drawDot(g, x, y)   the video's fixation dot (white 22 px disc, 5 px ink ring)
//
// Regions: sky, sun, far hill, mid hill, lake, near hill. Large flat shapes only, no thin lines.
// TRUE colors are blue / yellow / green. ADAPT is each region's saturated complement. GRAY is, per region, the
// Rec.709 luma of the TRUE color (R = G = B exactly). The three versions share the same paths, so the edges are
// identical; anti-aliased edge pixels blend two grays, which is still gray (R = G = B).
// Used by c1_paint (the experiment), c2_tired (diagrams) and the ending / thumbnail.

export const PIC_W = 1500, PIC_H = 830;
export const DOT = { x: PIC_W / 2, y: PIC_H / 2 };

export const TRUE = {
  sky: '#4A8FE0', sun: '#FFD23F', far: '#6CCB7A', mid: '#3DAA5C', near: '#2E8F4E', lake: '#9BD3F5',
};
export const ADAPT = {
  sky: '#FF9A1F', sun: '#2E5BFF', far: '#F05FD8', mid: '#E03CC8', near: '#C2309F', lake: '#FFB45A',
};
const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
export const luma = (hex) => { const [r, g, b] = rgb(hex); return Math.round(0.2126 * r + 0.7152 * g + 0.0722 * b); };
const grayHex = (v) => '#' + v.toString(16).padStart(2, '0').repeat(3);
export const GRAY = Object.fromEntries(Object.entries(TRUE).map(([k, v]) => [k, grayHex(luma(v))]));
export const grayOf = (region) => luma(TRUE[region]);
export const PAINT = { true: TRUE, adapt: ADAPT, gray: GRAY };

// Paths in picture px (1500 x 830).
function paths() {
  const sun = new Path2D(); sun.arc(1130, 200, 104, 0, Math.PI * 2);
  const far = new Path2D();
  far.moveTo(460, 830); far.bezierCurveTo(660, 600, 880, 360, 1110, 368); far.bezierCurveTo(1300, 368, 1420, 440, 1500, 470);
  far.lineTo(1500, 830); far.closePath();
  const mid = new Path2D();
  mid.moveTo(0, 470); mid.bezierCurveTo(150, 380, 300, 350, 440, 400); mid.bezierCurveTo(600, 462, 780, 640, 950, 830);
  mid.lineTo(0, 830); mid.closePath();
  const lake = new Path2D(); lake.ellipse(900, 742, 330, 62, 0, 0, Math.PI * 2);
  const near = new Path2D();
  near.moveTo(0, 640); near.bezierCurveTo(200, 600, 420, 640, 600, 760); near.bezierCurveTo(660, 800, 690, 815, 720, 830);
  near.lineTo(0, 830); near.closePath();
  near.moveTo(1500, 690); near.bezierCurveTo(1380, 680, 1220, 720, 1120, 830); near.lineTo(1500, 830); near.closePath();
  return { sun, far, mid, lake, near };
}

// Draw the picture into g at (0,0), size PIC_W x PIC_H (apply your own transform for other sizes).
export function drawLandscape(g, kind = 'true', { radius = 36 } = {}) {
  const P = PAINT[kind], p = paths();
  g.save();
  g.beginPath(); g.roundRect(0, 0, PIC_W, PIC_H, radius); g.clip();
  g.fillStyle = P.sky; g.fillRect(0, 0, PIC_W, PIC_H);
  g.fillStyle = P.sun; g.fill(p.sun);
  g.fillStyle = P.far; g.fill(p.far);
  g.fillStyle = P.mid; g.fill(p.mid);
  g.fillStyle = P.lake; g.fill(p.lake);
  g.fillStyle = P.near; g.fill(p.near);
  g.restore();
}
export function landscapePaths() { return paths(); }

export function landscapeCanvas(kind = 'true', { w = PIC_W, h = PIC_H, radius = 36 } = {}) {
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  const g = cv.getContext('2d'); g.scale(w / PIC_W, h / PIC_H); drawLandscape(g, kind, { radius: radius * PIC_W / w });
  return cv;
}

export function drawDot(g, x, y) {
  g.beginPath(); g.arc(x, y, 11 + 5, 0, Math.PI * 2); g.fillStyle = '#0A0F24'; g.fill();
  g.beginPath(); g.arc(x, y, 11, 0, Math.PI * 2); g.fillStyle = '#FFFFFF'; g.fill();
}
