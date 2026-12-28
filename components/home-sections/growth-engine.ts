/* Drawing for the growth section: one small tea brand, printed on a tin and on nine posts. The film is in growth-film.ts.
   Plain 2D canvas, no libraries. */

/** tin, on, pop: the brand's colors. lid: metal. set: the photo backdrop. ground: the page behind. */
export type Way = { name: string; tin: string; on: string; pop: string; lid: string; ground: string; text: string; set: string };
export type Brand = { name: string; way: Way; mark: number };
export type Ctx = CanvasRenderingContext2D;
export const WAYS: Way[] = [
  { name: 'Pine', tin: '#003c33', on: '#d9ebe6', pop: '#ff7759', lid: '#ff8a68', ground: '#d9ebe6', text: '#f6f1e8', set: '#ffae95' },
  { name: 'Coral', tin: '#ff7759', on: '#17171c', pop: '#17171c', lid: '#e9e4da', ground: '#dfdcd5', text: '#17171c', set: '#d9ebe6' },
  { name: 'Ink', tin: '#17171c', on: '#eeece7', pop: '#ff7759', lid: '#ff8a68', ground: '#dfdcd5', text: '#f6f1e8', set: '#e9dfcf' },
  { name: 'Rust', tin: '#b84229', on: '#eeece7', pop: '#ffc4b4', lid: '#ffd2c2', ground: '#eeece7', text: '#fff6ee', set: '#f2d3c6' },
];
const f2 = (n: number) => +n.toFixed(2);
/** A pointed tea leaf that grows from (cx, cy) along an angle in degrees. */
const leaf = (cx: number, cy: number, deg: number, r0: number, r1: number, w: number) => {
  const a = (deg * Math.PI) / 180, m = r0 + (r1 - r0) * 0.42, q = (r: number, s: number) => `${f2(cx + Math.cos(a) * r - Math.sin(a) * s)} ${f2(cy + Math.sin(a) * r + Math.cos(a) * s)}`;
  return `M${q(r0, 0)}C${q(r0 + (m - r0) * 0.35, w * 0.95)} ${q(m + (r1 - m) * 0.1, w * 1.15)} ${q(r1, 0)}C${q(m + (r1 - m) * 0.1, -w * 1.15)} ${q(r0 + (m - r0) * 0.35, -w * 0.95)} ${q(r0, 0)}Z`;
};
export const MARKS = [
  { name: 'Sundown', d: ['M-30 8H30C30 26 19 37 0 37S-30 26 -30 8Z', 'M34 11.5H37A10 10 0 0 1 28 31.500L30.5 27A5.5 5.5 0 0 0 36.5 16.500L33 16.500Z', 'M-14 41.500H14L17.5 46.500H-17.500Z', 'M-17 3.500A17 17 0 0 1 17 3.500Z', ...Array.from({ length: 9 }, (_, i) => leaf(0, 3.5, -172 + i * 20.5, 21.5, i % 2 ? 42 : 50, 4.3))] },
  { name: 'First pick', d: [leaf(0, 32, -90, 22, 78, 7.5), leaf(-1.5, 32, -140, 2, 62, 15), leaf(1.5, 32, -40, 2, 62, 15), 'M-2.6 50C-1.8 43 -1.4 40 0 35C1.4 40 1.8 43 2.6 50Z'] },
  { name: 'Moonrise', d: ['M14 -46A46 46 0 1 0 44 20A38 38 0 1 1 14 -46Z', leaf(-6, 18, -52, 0, 58, 11)] },
];
export const mixHex = (a: string, b: string, t: number) => { const v = (h: string, i: number) => parseInt(h.slice(i, i + 2), 16); return `rgb(${[1, 3, 5].map(i => Math.round(v(a, i) + (v(b, i) - v(a, i)) * t)).join()})`; };
const cache = new Map<string, Path2D>();
export const path = (d: string) => { let p = cache.get(d); if (!p) cache.set(d, (p = new Path2D(d))); return p; };
export function mark(c: Ctx, m: number, x: number, y: number, size: number, color: string, turn = 0) {
  c.save(); c.translate(x, y); c.rotate(turn); c.scale(size / 100, size / 100); c.fillStyle = color; for (const d of MARKS[m].d) c.fill(path(d)); c.restore();
}
const SANS = '"Mona Sans Wide","Helvetica Neue",Arial,sans-serif';
export const serif = (px: number) => `900 ${px}px "Dusk Display",Georgia,serif`;
const LW = 3072, LH = 842;

export const clamp = (n: number, a = 0, b = 1) => Math.min(b, Math.max(a, n));
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const span = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
export const inOut = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
export const out = (t: number) => 1 - (1 - t) ** 4;

/** Two layers: what is printed in ink, and what is stamped in foil. */
function drawLabel(b: Brand, ink: HTMLCanvasElement, foil: HTMLCanvasElement) {
  const { tin, on, pop, text } = b.way, X = LW / 2;
  ink.width = foil.width = LW; ink.height = foil.height = LH;
  const c = ink.getContext('2d')!, f = foil.getContext('2d')!;
  c.fillStyle = tin; c.fillRect(0, 0, LW, LH);
  // Rays of tea leaves, tone on tone, fanning out from behind the mark
  const ray = path(leaf(0, 0, 0, 30, 100, 5.2)), tone = mixHex(tin, '#ffffff', tin === '#ff7759' ? 0.2 : 0.09);
  c.save(); c.beginPath(); c.rect(X - 772, 0, 1544, LH); c.clip();
  for (let i = 0; i < 32; i++) { c.save(); c.translate(X, 270); c.rotate((i / 32) * Math.PI * 2); c.scale(i % 2 ? 9.6 : 7.4, 8); c.fillStyle = tone; c.fill(ray); c.restore(); }
  c.restore();
  // Sides: a band of leaves, then the panels every real tin carries
  const cell = 118, cream = mixHex(tin, on, tin === '#ff7759' ? 1 : 0.94), print = tin === '#ff7759' ? '#f6f1e8' : tin;
  c.fillStyle = cream; c.fillRect(0, 0, X - 772, LH); c.fillRect(X + 772, 0, LW, LH);
  for (const x0 of [X - 772 - BAND, X + 772]) {
    c.save(); c.beginPath(); c.rect(x0, 0, BAND, LH); c.clip();
    const leafShape = path(leaf(0, 50, -90, 0, 100, 17)); c.fillStyle = tin;
    for (let j = -1; j < 9; j++) for (let i = 0; i < 4; i++) { c.save(); c.translate(x0 + (i + (j % 2 ? 0.5 : 0)) * cell, 40 + j * cell * 0.86); for (const r of [-0.62, 0, 0.62]) { c.save(); c.translate(0, cell * 0.42); c.rotate(r); c.translate(0, -cell * 0.42); c.scale(cell / 128, cell / 128); c.fill(leafShape); c.restore(); } c.restore(); }
    c.restore();
  }
  smallPrint(c, b, print, cream);
  // Foil: the mark, the rules and the edges
  mark(f, b.mark, X, 262, 352, pop);
  f.fillStyle = pop; f.fillRect(X - 778, 0, 8, LH); f.fillRect(X + 770, 0, 8, LH); f.fillRect(0, LH - 30, LW, 12); f.fillRect(0, 18, LW, 6);
  // Name
  const name = b.name || 'Your name', words = name.split(' '), two = name.length > 10 && words.length > 1, h = Math.ceil(words.length / 2);
  const lines = two ? [words.slice(0, h).join(' '), words.slice(h).join(' ')] : [name];
  c.textAlign = 'center'; c.fillStyle = text; c.font = serif(100); c.letterSpacing = '-2.5px';
  const px = Math.min(two ? 118 : 190, (760 / Math.max(...lines.map(l => c.measureText(l).width))) * 100);
  c.font = serif(px); c.letterSpacing = `${-0.025 * px}px`;
  const base = two ? 560 : 618; lines.forEach((l, i) => c.fillText(l, X, base + i * px * 0.95)); c.letterSpacing = '0px';
  c.font = `600 33px ${SANS}`; c.fillText('Loose leaf black tea', X, 722); c.font = `600 27px ${SANS}`; c.fillText('Net weight 100 g (3.5 oz)', X, 766);
  f.fillRect(X - 330, 708, 130, 4); f.fillRect(X + 200, 708, 130, 4);
  // The paper seal that runs down from the lid, and the welded seam at the back
  const sx = X + (SEAL / (Math.PI * 2)) * LW, sw = 74;
  f.clearRect(sx - sw, 0, sw * 2, 250);
  c.fillStyle = 'rgba(0,0,0,.22)'; c.beginPath(); c.roundRect(sx - sw + 3, 0, sw * 2 + 3, 253, [0, 0, 30, 30]); c.fill();
  c.fillStyle = PAPER; c.beginPath(); c.roundRect(sx - sw, 0, sw * 2, 248, [0, 0, 28, 28]); c.fill();
  c.fillStyle = tin === '#ff7759' ? '#17171c' : tin; c.fillRect(sx - sw + 12, 0, 4, 214); c.fillRect(sx + sw - 16, 0, 4, 214);
  mark(c, b.mark, sx, 150, 84, tin === '#ff7759' ? '#17171c' : tin); c.font = `700 17px ${SANS}`; c.fillText('SEALED', sx, 226);
  const seam = c.createLinearGradient(0, 0, 16, 0); seam.addColorStop(0, 'rgba(0,0,0,.34)'); seam.addColorStop(0.35, 'rgba(255,255,255,.4)'); seam.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = seam; c.fillRect(0, 0, 16, LH);
}

const BAND = 230, SEAL = 1.2, PAPER = '#f3ead9';
/** Brewing guide on one side; ingredients, dates and barcode on the other. */
function smallPrint(c: Ctx, b: Brand, ink: string, cream: string) {
  const T = (s: string, x: number, y: number, px: number, w = 600, align: CanvasTextAlign = 'left') => { c.font = `${w} ${px}px ${SANS}`; c.textAlign = align; c.fillText(s, x, y); };
  const dark = ink === '#f6f1e8' ? '#f6f1e8' : ink; c.save(); c.textBaseline = 'alphabetic'; c.fillStyle = dark;
  // How to brew
  let x = LW / 2 + 772 + BAND + 44; const w = LW - x - 40;
  c.font = serif(62); c.letterSpacing = '-1.5px'; c.textAlign = 'left'; c.fillText('How to brew', x, 126); c.letterSpacing = '0px'; c.fillRect(x, 152, w, 4);
  [['2 g', 'One teaspoon for each cup'], ['95°C', 'Water just off the boil'], ['3 min', 'Four if you add milk']].forEach(([a, t], i) => {
    const y = 236 + i * 118; c.font = serif(58); c.fillText(a, x, y); T(t, x, y + 38, 24); c.fillRect(x, y + 58, w, 2);
  });
  T('Tasting notes', x, 600, 24, 750); T('Malt, dark honey, orange peel', x, 634, 24);
  T('Caffeine', x, 690, 24, 750); for (let i = 0; i < 5; i++) { c.beginPath(); c.arc(x + 160 + i * 34, 682, 11, 0, 7); c.globalAlpha = i < 4 ? 1 : 0.25; c.fill(); c.globalAlpha = 1; }
  T('Keep dry, cool and closed.', x, 752, 22);
  // Ingredients, dates, barcode
  x = 48;
  c.font = serif(44); c.letterSpacing = '-1px'; c.textAlign = 'left'; c.fillText(b.name || 'Your name', x, 112, w); c.letterSpacing = '0px'; T('Evening blend', x, 148, 26); c.fillRect(x, 170, w, 4);
  T('Ingredients', x, 214, 23, 750); T('Black tea, orange peel (4%),', x, 246, 23); T('cornflower petals.', x, 276, 23);
  T('Blended and packed by hand', x, 326, 23); T('in small batches.', x, 356, 23);
  c.strokeStyle = dark; c.lineWidth = 3; c.strokeRect(x, 388, w, 84); T('Best before', x + 16, 420, 20, 750); T('Batch', x + w * 0.58, 420, 20, 750);
  c.font = '600 27px "Courier New",monospace'; c.fillText('11 / 2028', x + 16, 454); c.fillText('L2611A', x + w * 0.58, 454);
  c.fillStyle = '#ffffff'; c.fillRect(x, 502, 318, 190); c.fillStyle = '#111114';
  const bits = '10100011010011001001100101000110100110110011010100100111010110011011011001100101000010100110101'; let bx = x + 20;
  for (const [i, d] of [...bits].entries()) { if (d === '1') c.fillRect(bx, 516, 3, i < 3 || i > 91 || (i > 44 && i < 50) ? 156 : 140); bx += 2.93; }
  T('0 12345 67890 5', x + 159, 684, 20, 600, 'center');
  c.fillStyle = dark; const rx = x + 390; // recycling loop
  c.lineWidth = 7; for (let i = 0; i < 3; i++) { const a = (i * Math.PI * 2) / 3 - 1.1; c.beginPath(); c.arc(rx, 560, 36, a, a + 1.45); c.stroke(); const e = a + 1.62, ex = rx + Math.cos(e) * 36, ey = 560 + Math.sin(e) * 36; c.save(); c.translate(ex, ey); c.rotate(e + Math.PI / 2); c.beginPath(); c.moveTo(8, 0); c.lineTo(-10, -13); c.lineTo(-10, 13); c.fill(); c.restore(); }
  T('Tin', rx, 632, 20, 700, 'center'); T('Recycle me', rx, 658, 20, 600, 'center');
  T('Net weight 100 g (3.5 oz)', x, 740, 23, 750); T('Makes about 50 cups', x, 770, 22);
  c.restore(); void cream;
}

/** Sets brand text as large as the box allows. Returns the block height. */
function fit(c: Ctx, lines: string[], x: number, y: number, w: number, max: number, color: string) {
  c.font = serif(100); c.letterSpacing = '-2.5px';
  const px = Math.min(max, (w / Math.max(1, ...lines.map(l => c.measureText(l).width))) * 100);
  c.font = serif(px); c.letterSpacing = `${-0.025 * px}px`;
  c.textAlign = 'left'; c.textBaseline = 'alphabetic'; c.fillStyle = color;
  lines.forEach((l, i) => c.fillText(l, x, y + px * (0.74 + i * 0.96)));
  c.letterSpacing = '0px';
}
function pattern(c: Ctx, m: number, x: number, y: number, w: number, h: number, cell: number, a: string, b: string) {
  c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip();
  for (let j = 0; j * cell < h; j++) for (let i = 0; i * cell < w; i++) mark(c, m, x + (i + 0.5) * cell, y + (j + 0.5) * cell, cell * 0.8, (i + j) % 2 ? a : b);
  c.restore();
}

/* ---------- The tin ----------
   A photographed-looking tin, rendered once with neutral materials. The visitor's label is wrapped around it strip by
   strip, then lit with the light that was captured in the render, so any name and color looks printed on. */
const SHOTS = ['tin-light', 'tin-foil', 'tin-spec', 'tin-lid', 'tin-base', 'tin-open', 'lids', 'leaves', 'set', 'set-empty', 'set-mask', 'photo-top', 'photo-top-mask', 'photo-leaves', 'photo-leaves-mask', 'photo-cup', 'photo-cup-mask'] as const;
export const pics = {} as Record<(typeof SHOTS)[number], HTMLImageElement>;
let loading: Promise<unknown> | null = null;
export const loadArt = () => (loading ??= Promise.all([
  document.fonts.load(serif(40)), document.fonts.load(`600 40px ${SANS}`),
  ...SHOTS.map(n => new Promise<void>((ok, no) => { const i = new Image(); i.onload = () => { pics[n] = i; ok(); }; i.onerror = no; i.src = `/home-sections/growth/${n}.webp`; })),
]));

export type Kit = { ink: HTMLCanvasElement; foil: HTMLCanvasElement; lid: HTMLCanvasElement; lids: HTMLCanvasElement; shine: HTMLCanvasElement; set: HTMLCanvasElement; bare: HTMLCanvasElement; shots: HTMLCanvasElement[] };
export const sheet = (w: number, h = w) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
/** Colors a neutral picture and keeps its light. */
const tint = (pic: HTMLImageElement, color: string, cut: HTMLImageElement = pic) => {
  const w = pic.naturalWidth, h = pic.naturalHeight, el = sheet(w, h), c = el.getContext('2d')!;
  c.fillStyle = color; c.fillRect(0, 0, w, h);
  c.globalCompositeOperation = 'multiply'; c.drawImage(pic, 0, 0);
  c.globalCompositeOperation = 'destination-in'; c.drawImage(cut, 0, 0, w, h);
  return el;
};
export function makeKit(b: Brand, old?: Kit | null, sameColors = false): Kit {
  const ink = old?.ink ?? sheet(1), foil = old?.foil ?? sheet(1);
  drawLabel(b, ink, foil);
  if (old && sameColors) return old;
  const photo = (pic: HTMLImageElement, cut: HTMLImageElement) => { const el = sheet(pic.naturalWidth), c = el.getContext('2d')!; c.drawImage(pic, 0, 0); c.drawImage(tint(pic, b.way.set, cut), 0, 0); return el; };
  return {
    ink, foil, set: photo(pics.set, pics['set-mask']), bare: photo(pics['set-empty'], pics['set-mask']), lid: tint(pics['tin-lid'], b.way.lid), lids: tint(pics.lids, b.way.lid),
    shine: tint(pics['tin-foil'], b.way.pop === '#17171c' ? '#3a3a42' : b.way.lid),
    shots: [photo(pics['photo-top'], pics['photo-top-mask']), photo(pics['photo-leaves'], pics['photo-leaves-mask']), photo(pics['photo-cup'], pics['photo-cup-mask'])],
  };
}

/* Where the label sits in the render, as shares of its width (orthographic camera, 13 degrees up) */
const G = { r: 0.3852, top: 0.225, h: 0.6465, dip: 0.0867, base: 0.8996, tall: 0.972 };
const A = { ink: null as HTMLCanvasElement | null, foil: null as HTMLCanvasElement | null };
function wrapLabel(c: Ctx, src: HTMLCanvasElement, S: number, rot: number) {
  const R = G.r * S, mid = S / 2, a0 = Math.ceil(mid - R), a1 = Math.floor(mid + R);
  // Wide strips in the middle, where the label is nearly flat to the eye, and single pixels at the edges, where it curves away
  for (let x = a0, step = 1; x < a1; x += step) {
    const p = clamp((x - mid) / R, -1, 1), q = Math.abs(p); step = Math.min(a1 - x, q < 0.55 ? 4 : q < 0.8 ? 2 : 1);
    const a = Math.asin(p), z = Math.asin(clamp((x + step - mid) / R, -1, 1));
    let u = (0.5 + (a - rot) / (Math.PI * 2)) % 1; if (u < 0) u += 1;
    const sx = Math.min(LW - 1, u * LW), sw = clamp(((z - a) / (Math.PI * 2)) * LW, 0.5, LW - sx);
    c.drawImage(src, sx, 0, sw, LH, x, G.top * S + G.dip * S * Math.cos(a), step, G.h * S);
  }
}
export type TinOpts = { x: number; y: number; h: number; rot?: number; shadow?: number; open?: boolean };
/** Where a point on the tin (radius and height in cm, angle from the front) lands in the picture. */
const at = (S: number, r: number, z: number, a: number): [number, number] => [S * (0.5 + (r * Math.sin(a)) / 10.4), S * (0.5 - ((z - 4.265) * 0.9744 - r * Math.cos(a) * 0.225) / 10.4)];
/** What is on the lid: the mark pressed into the top, and the paper seal folded over the edge. */
function drawLid(c: Ctx, k: Kit, b: Brand, S: number, rot: number) {
  c.drawImage(k.lid, 0, 0, S, S);
  const [mx, my] = at(S, 0, 8.4, 0), ink = b.way.tin === '#ff7759' ? '#17171c' : b.way.tin;
  for (const [d, color] of [[-1, 'rgba(0,0,0,.34)'], [1, 'rgba(255,255,255,.42)'], [0, b.way.lid]] as const) {
    c.save(); c.globalAlpha = d ? 1 : 0.55; c.translate(mx, my + (d * S) / 520); c.scale(1, 0.225); mark(c, b.mark, 0, 0, S * 0.4, color, -rot); c.restore();
  }
  let a = (SEAL + rot) % (Math.PI * 2); if (a > Math.PI) a -= Math.PI * 2; if (a < -Math.PI) a += Math.PI * 2;
  const half = 0.152, clip = (v: number) => clamp(v, -Math.PI / 2, Math.PI / 2), n = 6, run = (r: number, z: number, side: boolean, back = false) => Array.from({ length: n + 1 }, (_, i) => { const t = a - half + ((back ? n - i : i) / n) * half * 2; return at(S, r, z, side ? clip(t) : t); });
  const shape = (pts: [number, number][]) => { c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); };
  const paint = (pts: [number, number][], shade: number) => { c.save(); shape(pts); c.clip(); c.fillStyle = PAPER; c.fillRect(0, 0, S, S); c.globalCompositeOperation = 'multiply'; c.globalAlpha = shade; c.drawImage(pics['tin-lid'], 0, 0, S, S); c.restore(); };
  paint([...run(3.0, 8.4, false), ...run(4.02, 8.5, false, true)], 0.45);
  if (Math.abs(a) < Math.PI / 2 + half) {
    paint([...run(4.05, 8.46, true), ...run(4.115, 7.0, true, true)], 0.75);
    c.strokeStyle = ink; c.lineWidth = S / 420; c.globalAlpha = 0.85;
    for (const t of [a - half * 0.82, a + half * 0.82]) if (Math.abs(t) < Math.PI / 2) { c.beginPath(); c.moveTo(...at(S, 4.08, 8.4, t)); c.lineTo(...at(S, 4.115, 7.0, t)); c.stroke(); }
    c.globalAlpha = 1;
  }
}
export function drawTin(c: Ctx, k: Kit, b: Brand, { x, y, h, rot = 0, shadow = 0, open = false }: TinOpts) {
  const S = Math.max(40, Math.round(h / G.tall)), L = Math.round(x - S / 2), T = Math.round(y - S / 2);
  A.ink ??= sheet(1); A.foil ??= sheet(1);
  for (const el of [A.ink, A.foil]) if (el.width !== S) el.width = el.height = S;
  const i = A.ink.getContext('2d')!, f = A.foil.getContext('2d')!;
  i.globalCompositeOperation = 'source-over'; i.clearRect(0, 0, S, S); wrapLabel(i, k.ink, S, rot);
  i.globalCompositeOperation = 'multiply'; i.drawImage(pics['tin-light'], 0, 0, S, S);
  i.globalCompositeOperation = 'screen'; i.drawImage(pics['tin-spec'], 0, 0, S, S);
  i.globalCompositeOperation = 'destination-in'; i.drawImage(pics['tin-light'], 0, 0, S, S);
  f.globalCompositeOperation = 'source-over'; f.clearRect(0, 0, S, S); wrapLabel(f, k.foil, S, rot);
  f.globalCompositeOperation = 'source-in'; f.drawImage(k.shine, 0, 0, S, S);
  if (shadow > 0) {
    c.save(); c.translate(x + S * 0.05, T + G.base * S + S * 0.012); c.scale(1, 0.235); const g = c.createRadialGradient(0, 0, S * 0.2, 0, 0, S * 0.56);
    g.addColorStop(0, `rgba(12,14,16,${0.62 * shadow})`); g.addColorStop(0.5, `rgba(12,14,16,${0.26 * shadow})`); g.addColorStop(1, 'rgba(12,14,16,0)');
    c.fillStyle = g; c.fillRect(-S, -S, S * 2, S * 2); c.restore();
  }
  c.drawImage(A.ink, L, T); c.drawImage(A.foil, L, T); c.drawImage(pics['tin-base'], L, T, S, S);
  if (open) c.drawImage(pics['tin-open'], L, T, S, S);
  else { c.save(); c.translate(L, T); drawLid(c, k, b, S, rot); c.restore(); }
}
/** The photo: tin, cup and loose tea on a colored backdrop, 40 cm across, with the tin at its middle and 60% down.
    view: how many cm the frame shows, and where in it the tin stands, in shares.
    tin: true prints the tin into it, false leaves room for the travelling one with its shadow, 'bare' has no shadow yet. */
export type View = { cm: number; x: number; y: number };
export const TALL = 10.11; // the tin's height in cm
export const AD: View = { cm: 17.5, x: 0.38, y: 0.5187 }, TILE: View = { cm: 16, x: 0.36, y: 0.56 };
export function drawSet(c: Ctx, W: number, H: number, k: Kit, b: Brand, tin: boolean | 'bare', v: View, rot = 0, open = false) {
  const z = W / v.cm, x = v.x * W, y = v.y * H;
  c.drawImage(tin === 'bare' ? k.bare : k.set, x - 20 * z, y - 24 * z, 40 * z, 40 * z);
  if (tin === true) drawTin(c, k, b, { x, y, h: TALL * z, rot, open });
}

/* ---------- Nine posts, each with a second version ---------- */
const SAY = [['New in', 'this week'], ['Slow down.', 'Have a cup.'], ['See you', 'Sunday']];
const SAY2 = [['Fresh batch,', 'just landed'], ['Raining?', 'Kettle on.'], ['Open late', 'on Friday']];
/** Draws one post, s wide and four thirds as tall, like the tiles of a profile page. */
export function drawPost(c: Ctx, s: number, i: number, second: boolean, b: Brand, kit: Kit, tin: boolean | 'bare') {
  const { on, pop, text } = b.way, t = b.way.tin, m = b.mark, say = second ? SAY2 : SAY, H = (s * 4) / 3;
  const bg = (f: string) => { c.fillStyle = f; c.fillRect(0, 0, s, H); };
  const words = (n: number, color: string, y = 0.1) => fit(c, say[n], s * 0.09, s * y, s * 0.82, s * 0.2, color);
  const photo = (n: number, zoom: number, x: number, y: number) => { const p = kit.shots[n], w = p.width / zoom, h = (w * 4) / 3; c.drawImage(p, (p.width - w) * x, (p.height - h) * y, w, h, 0, 0, s, H); };
  c.save(); c.clearRect(0, 0, s, H); c.beginPath(); c.rect(0, 0, s, H); c.clip();
  if (i === 0) photo(0, second ? 2.2 : 1.36, second ? 0.7 : 0.62, second ? 0.3 : 0.4);
  if (i === 1) { bg(t); words(0, text); mark(c, m, s * 0.5, s * 0.92, s * (second ? 1.1 : 0.62), pop); }
  if (i === 2) drawSet(c, s, H, kit, b, true, second ? { cm: 9.4, x: 0.5, y: 0.47 } : { cm: 8.4, x: 0.42, y: 0.52 }, second ? 2.35 : -0.42);
  if (i === 3) { if (second) { bg(pop); pattern(c, m, 0, 0, s, H, s / 3, t, mixHex(pop, '#ffffff', pop === '#17171c' ? 0.25 : 0.55)); } else { bg('#ffffff'); mark(c, m, s * 0.5, s * 0.64, s * 0.72, t); } }
  if (i === 4) drawSet(c, s, H, kit, b, tin, TILE, second ? -2.3 : 0);
  if (i === 5) { photo(1, second ? 2 : 1.4, second ? 0.42 : 0.5, second ? 0.25 : 0.3); }
  if (i === 6) { bg('#17171c'); c.save(); c.translate(s * 0.5, H * 0.5); c.rotate(second ? 0.5236 : -0.5236); for (let k = -4; k < 5; k++) fit(c, [`${b.name || 'Your name'} `.repeat(4)], -s * 1.6 + (k % 2) * s * 0.22, k * s * 0.24 - s * 0.1, s * 40, s * 0.22, k % 2 ? pop : '#ffffff'); c.restore(); }
  if (i === 7) { photo(2, 1.34, 0.66, 1); words(1, t === '#ff7759' ? '#17171c' : t); }
  if (i === 8) { bg(second ? pop : on); const dark = second ? pop === '#17171c' : on === '#17171c'; mark(c, m, s * 0.2, s * 1.06, s * 1.05, second ? t : pop === '#17171c' ? t : pop); fit(c, say[2], s * 0.09, s * 0.1, s * 0.82, s * 0.2, dark ? '#ffffff' : t === '#ff7759' ? '#17171c' : t); }
  c.restore();
}
