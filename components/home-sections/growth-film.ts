/* The seven second film. The tin opens, real tea leaves fly out and gather into the brand's mark,
   and a sweep of light presses it into paper as metal foil. Drawn live, so it works for any name, color, mark and frame shape. */
import { MARKS, clamp, drawSet, inOut, mark, mix, mixHex, out, path, pics, serif, sheet, span, type Brand, type Ctx, type Kit } from './growth-engine';

export const FILM = 7;
export const BOARD = [{ t: 0, name: 'Rest' }, { t: 1.42, name: 'Open' }, { t: 3.2, name: 'Gather' }, { t: 4.72, name: 'Foil' }, { t: 7, name: 'Name' }];
const SLANT = 0.57735; // the slant of the Creative Realm R

/* ---------- Tea leaves: six rendered leaves, each in twelve positions of a tumble ---------- */
const N = 128;
let soft: HTMLCanvasElement | null = null, shade: HTMLCanvasElement | null = null, lean: number[] = [], long: number[] = [];
/** Shrinking a picture and growing it back in small steps blurs it, in every browser. */
const blur = (src: HTMLCanvasElement, steps: number) => {
  let a = src; const sizes = Array.from({ length: steps }, (_, i) => 2 ** (i + 1));
  for (const k of [...sizes, ...sizes.slice(0, -1).reverse(), 1]) { const b = sheet(Math.round(src.width / k), Math.round(src.height / k)), d = b.getContext('2d')!; d.imageSmoothingQuality = 'high'; d.drawImage(a, 0, 0, b.width, b.height); a = b; }
  return a;
};
function prepare() {
  if (soft) return;
  const src = pics.leaves, w = N * 12, h = N * 6, el = sheet(w, h), c = el.getContext('2d', { willReadFrequently: true })!;
  c.drawImage(src, 0, 0, w, h); const px = c.getImageData(0, 0, w, h).data; lean = []; long = [];
  for (let r = 0; r < 6; r++) for (let q = 0; q < 12; q++) { // which way each picture points, and how straight it is
    let n = 0, sx = 0, sy = 0, xx = 0, yy = 0, xy = 0;
    for (let y = 0; y < N; y += 3) for (let x = 0; x < N; x += 3) if (px[((r * N + y) * w + q * N + x) * 4 + 3] > 90) { n++; sx += x; sy += y; xx += x * x; yy += y * y; xy += x * y; }
    const mx = sx / n, my = sy / n, a = xx / n - mx * mx, b = yy / n - my * my, d = xy / n - mx * my, root = Math.hypot(a - b, 2 * d);
    lean.push(0.5 * Math.atan2(2 * d, a - b)); long.push((a + b + root) / Math.max(1, a + b - root));
  }
  // Out of focus: a little smaller in its cell, so the blur has room
  const wide = sheet(w, h), d = wide.getContext('2d')!; for (let r = 0; r < 6; r++) for (let q = 0; q < 12; q++) d.drawImage(el, q * N, r * N, N, N, q * N + N * 0.17, r * N + N * 0.17, N * 0.66, N * 0.66);
  soft = blur(wide, 3);
  c.globalCompositeOperation = 'source-in'; c.fillStyle = '#0b0705'; c.fillRect(0, 0, w, h); shade = blur(el, 2);
}
const leaf = (c: Ctx, src: CanvasImageSource, id: number, x: number, y: number, size: number, turn: number) => {
  c.save(); c.translate(x, y); c.rotate(turn); c.drawImage(src, (id % 12) * N, Math.floor(id / 12) * N, N, N, -size / 2, -size / 2, size, size); c.restore();
};
const rnd = (i: number, k: number) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); };

/** Places for leaves that together fill the mark, each lying along the shape so the edge stays crisp. */
type Spot = { x: number; y: number; a: number; id: number };
const spots: Record<number, Spot[]> = {};
function fill(m: number) {
  if (spots[m]) return spots[m];
  const s = 300, el = sheet(s), c = el.getContext('2d', { willReadFrequently: true })!; mark(c, m, s / 2, s / 2, s, '#000');
  const d = c.getImageData(0, 0, s, s).data, inside = (x: number, y: number) => x >= 0 && y >= 0 && x < s && y < s && d[((y | 0) * s + (x | 0)) * 4 + 3] > 120;
  const straight = long.map((v, i) => [v, i]).sort((a, b) => b[0] - a[0]).slice(0, 30).map(v => v[1]), list: Spot[] = [], used: [number, number][] = [];
  for (let i = 0; i < 9000 && list.length < 560; i++) {
    const x = rnd(i, 1) * s, y = rnd(i, 2) * s, near = i < 5000 ? 8.5 : 6; if (!inside(x, y) || used.some(u => Math.hypot(u[0] - x, u[1] - y) < near)) continue;
    let best = 0, a = 0;
    for (let q = 0; q < 12; q++) { const r = (q / 12) * Math.PI + rnd(i, 3) * 0.26; let n = 0; for (let e = 3; e <= 13; e += 2) { if (!inside(x + Math.cos(r) * e, y + Math.sin(r) * e)) break; n++; } let o = 0; for (let e = 3; e <= 13; e += 2) { if (!inside(x - Math.cos(r) * e, y - Math.sin(r) * e)) break; o++; } const v = Math.min(n, o) + rnd(i * 13 + q, 4) * 1.4; if (v > best) { best = v; a = r; } }
    if (best < 2) continue;
    used.push([x, y]); list.push({ x: (x / s - 0.5) * 100, y: (y / s - 0.5) * 100, a, id: straight[Math.floor(rnd(i, 5) * straight.length)] });
  }
  return (spots[m] = list);
}

/* ---------- Paper and foil, lit in a small shader ---------- */
const FRAG = `precision highp float;
uniform vec2 R;uniform sampler2D M;uniform vec3 paper,back,foil,ink;uniform float edge,streak,T;varying vec2 v;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float g(vec2 p){return n(p)*.5+n(p*2.1+7.)*.3+n(p*4.3+3.)*.2;}
void main(){vec2 px=vec2(v.x,1.-v.y)*R;float u=min(R.x,R.y);vec2 q=px/u;
 float s=px.x+px.y*${SLANT};bool on=s<edge;
 float fr=1050.;vec2 grain=vec2(g(q*fr*.5+vec2(.7,0))-g(q*fr*.5-vec2(.7,0)),g(q*fr*.5+vec2(0,.7))-g(q*fr*.5-vec2(0,.7)));
 vec3 m=texture2D(M,v).rgb;vec2 b=vec2(0);float sh=0.;
 for(int i=0;i<12;i++){float a=float(i)*.5236;vec2 d=vec2(cos(a),sin(a));for(int k=0;k<2;k++){float r=(k==0?.0022:.0055)*u;vec3 t=texture2D(M,v+vec2(d.x,-d.y)*r/R).rgb;b-=d*max(t.r,t.g)/(k==0?1.:1.6);}
  vec3 w=texture2D(M,v+(vec2(-.0075,.0095)*u+vec2(d.x,-d.y)*.006*u)/R).rgb;sh+=max(w.r,w.g)/12.;}
 vec2 L=vec2(.12+.1*sin(T*.5),-.05);float far=length((px/R-L)*vec2(1.05,1.));
 float lit=1.16-.62*smoothstep(0.,1.35,far);
 vec3 base=on?paper:back;float up=dot(grain,vec2(-.6,-.8)),lum=dot(base,vec3(.3,.6,.1));
 vec3 c=base*(lit+up*mix(1.2,.3,smoothstep(.05,.6,lum)))+up*.025;
 if(on){c*=1.-.5*sh*(1.-max(m.r,m.g));
  vec2 nn=b*.2+grain*.35;float rim=dot(nn,vec2(-.6,-.8));
  // foil mirrors a studio: two softboxes and a dark gap, sliding as the light moves
  float e=dot(q+nn*.55,vec2(.86,.5))*2.6-T*.42;float box=smoothstep(.25,.5,abs(fract(e)-.5)*2.)*.62+smoothstep(.75,.98,sin(e*6.283+1.2)*.5+.5)*.55;
  float f=.42+box+rim*1.1;vec3 F=foil*foil*f*1.05+foil*f*.32+vec3(1.,.94,.86)*pow(clamp(f-.72,0.,1.),2.)*.55;
  c=mix(c,F,m.r);
  c=mix(c,ink*(.5+lit*.5+rim*.5+up*.25),m.g);
 }
 float d=(s-streak)/u,gl=exp(-d*d*90.);c+=gl*(m.r*vec3(1.,.9,.78)*.85+m.g*.22+.05)*step(0.,float(on));
 float w=(s-edge)/u;c+=vec3(1.,.93,.84)*exp(-abs(w)*(w>0.?26.:60.))*step(-.3*u,edge)*step(edge,R.x+R.y*${SLANT}+.2*u)*.75;
 gl_FragColor=vec4(c+(h(px)-.5)*.012,1);}`;
type Lab = { el: HTMLCanvasElement; gl: WebGLRenderingContext; u: Record<string, WebGLUniformLocation | null>; mask: HTMLCanvasElement };
let lab: Lab | null | undefined;
function press(): Lab | null {
  if (lab !== undefined) return lab;
  const el = sheet(2), gl = el.getContext('webgl', { alpha: false, preserveDrawingBuffer: true }); if (!gl) return (lab = null);
  const p = gl.createProgram()!;
  for (const [type, code] of [[gl.VERTEX_SHADER, 'attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0,1);}'], [gl.FRAGMENT_SHADER, FRAG]] as const) { const s = gl.createShader(type)!; gl.shaderSource(s, code); gl.compileShader(s); gl.attachShader(p, s); }
  gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return (lab = null);
  gl.useProgram(p); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(p, 0, 'p'); gl.vertexAttribPointer(gl.getAttribLocation(p, 'p'), 2, gl.FLOAT, false, 0, 0);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  el.addEventListener('webglcontextlost', () => { lab = null; });
  const u = Object.fromEntries(['R', 'paper', 'back', 'foil', 'ink', 'edge', 'streak', 'T'].map(n => [n, gl.getUniformLocation(p, n)]));
  return (lab = { el, gl, u, mask: sheet(2) });
}
/** On a slow device the paper is drawn smaller, so the film keeps its pace. */
let detail = 1, slow = 0, seen = 0, lastT = 0, moving = false;
const pace = (t: number, W: number) => { if (W < 400) return; const now = performance.now(), gap = now - seen; moving = t > lastT && t < FILM && t - lastT < 0.5 && gap < 500; if (moving) slow = gap > 42 ? slow + 1 : 0; if (slow > 3 && detail > 0.4) { detail *= 0.7; slow = 0; } seen = now; lastT = t; };
const rgb = (h: string) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255) as [number, number, number];

/** there: whether the tin already stands on the table, or is still on its way (see drawSet). */
export function drawFilm(c: Ctx, W: number, H: number, t: number, b: Brand, kit: Kit, there: boolean | 'bare' = true) {
  prepare(); pace(t, W);
  const { pop, text, set, lid } = b.way, tin = b.way.tin, u = Math.min(W, H), tall = H > W * 0.8, high = tall ? Math.min(1, 0.72 + (H / W - 1) * 0.5) : 1, cx = W / 2, cy = H / 2, slope = H * SLANT;
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H);

  /* Shot one: the tin on the table */
  if (t < 2.45) {
    const z = Math.min(H / 20.2, W / 22), push = 1 + 0.07 * inOut(span(t, 0, 2.3)), open = t > 0.92, ty = H * 0.6;
    const hop = Math.sin(span(t, 0.5, 0.72) * Math.PI) * 0.1 + Math.sin(span(t, 0.7, 0.92) * Math.PI) * 0.22;
    c.save(); c.translate(cx, ty); c.scale(push, push); c.translate(-cx, -ty);
    drawSet(c, W, H, kit, b, there, { cm: W / z, x: 0.5, y: 0.6 }, 0, open || hop > 0.02);
    // Steam over the cup
    for (let i = 0; i < 8; i++) { const k = (t * 0.32 + i / 8) % 1, x = cx + (6.6 + Math.sin(k * 5 + i * 2) * 0.7 * k + (i % 3 - 1) * 0.7) * z, y = ty - (0.6 + k * 7.5) * z, r = (0.9 + k * 2.1) * z, g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(255,255,255,${0.1 * Math.sin(k * Math.PI)})`); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); }
    const S = 10.4 * z, T = t - 0.92, lidAt = (f: number, x: number, y: number) => { const s = kit.lids.width / 5, i = clamp(Math.round(f), 0, 19); c.drawImage(kit.lids, (i % 5) * s, Math.floor(i / 5) * s, s, s, x - S / 2, y - S / 2, S, S); };
    if (!open && hop > 0.02) lidAt(0, cx, ty - 0.3265 * S - hop * z);
    if (open) {
      const ly = ty - 0.3265 * S - (30 * T - 6 * T * T) * z, lx = cx + 5.2 * T * z;
      if (T < 0.9) for (let g = 2; g >= 0; g--) { c.globalAlpha = g ? 0.16 : 1; const q = Math.max(0, T - g * 0.012); lidAt(q * 30, lx - 5.2 * g * 0.012 * z, ly + 30 * g * 0.012 * z); }
      c.globalAlpha = 1;
      // Leaves burst out in slow motion: gravity, tumble, and depth of field for the ones close to the lens
      for (let i = 0; i < 190; i++) {
        const q = T - rnd(i, 1) * 0.55; if (q < 0) continue;
        const near = (rnd(i, 2) - 0.35) * 34 * q, p = 1 / Math.max(0.16, 1 - near / 34), x = ((rnd(i, 3) - 0.5) * 5 + (rnd(i, 4) - 0.5) * 17 * q) * p, up = (13 + rnd(i, 5) * 21) * q - 12 * q * q, y = 3.6 + up * p;
        const id = (i % 6) * 12 + (Math.floor(rnd(i, 6) * 12 + q * (8 + rnd(i, 7) * 12)) % 12), size = 1.75 * z * p * (0.75 + rnd(i, 8) * 0.6);
        const far = p > 1.55 || p < 0.62; c.globalAlpha = clamp(q / 0.05); leaf(c, far ? soft! : pics.leaves, id, cx + x * z, ty - y * z, far ? size * 1.5 : size, i + q * (rnd(i, 9) - 0.5) * 7);
      }
      c.globalAlpha = 1;
    }
    c.restore();
  }

  /* Shot two: paper, leaves, foil */
  const cross = span(t, 2.12, 2.42);
  if (cross > 0) {
    const wipe = inOut(span(t, 4.2, 5.05)), edge = -0.25 * u + wipe * (W + slope + 0.5 * u), go = inOut(span(t, 5.0, 5.8)), name = b.name || 'Your name';
    const size = mix(u * (tall ? 0.72 : 0.66), tall ? u * 0.56 * high : u * 0.38, go), gap = u * 0.075;
    c.font = serif(100); c.letterSpacing = '-2.5px'; const nw = c.measureText(name).width; c.letterSpacing = '0px';
    const room = tall ? W * 0.82 : W * 0.84 - size - gap, px = Math.min(u * 0.27, (room / nw) * 100), full = (nw * px) / 100;
    const mx = mix(cx, tall ? cx : cx - (size + gap + full) / 2 + size / 2, go), my = mix(cy, tall ? cy - u * 0.23 * high : cy, go);
    const read = inOut(span(t, 5.35, 6.25)), streak = t < 5.3 ? edge - 0.1 * u : mix(-0.3 * u, W + slope + 0.3 * u, read);
    c.globalAlpha = cross;
    const L = press(), show = wipe > 0;
    const print = (k: Ctx, m: string | CanvasGradient, ink: string) => {
      k.save(); k.translate(mx, my); k.scale(size / 100, size / 100); k.fillStyle = m; for (const d of MARKS[b.mark].d) k.fill(path(d)); k.restore();
      if (read <= 0) return;
      k.save(); k.beginPath(); k.moveTo(-slope, 0); k.lineTo(streak, 0); k.lineTo(streak - slope, H); k.lineTo(-slope, H); k.clip();
      k.font = serif(px); k.letterSpacing = `${-0.025 * px}px`; k.textAlign = 'left'; k.textBaseline = 'alphabetic'; 
      const q = 1 + SLANT * SLANT, s0 = (streak - 0.16 * u) / q, s1 = streak / q, fade = k.createLinearGradient(s0, s0 * SLANT, s1, s1 * SLANT); fade.addColorStop(0, ink); fade.addColorStop(1, L ? '#000' : mixHex(tin, tin, 0)); k.fillStyle = fade;
      k.fillText(name, tall ? cx - full / 2 : mx + size / 2 + gap, tall ? cy + u * 0.4 * high : cy + px * 0.33); k.letterSpacing = '0px'; k.restore();
    };
    if (L) {
      const f = Math.min(1, 1500 / Math.max(W, H)) * (moving ? detail : 1), w = Math.round(W * f), h = Math.round(H * f), { gl } = L;
      for (const el of [L.el, L.mask]) if (el.width !== w || el.height !== h) { el.width = w; el.height = h; }
      const k = L.mask.getContext('2d')!; k.setTransform(1, 0, 0, 1, 0, 0); k.fillStyle = '#000'; k.fillRect(0, 0, w, h);
      if (show) { k.setTransform(w / W, 0, 0, h / H, 0, 0); print(k, '#f00', '#0f0'); }
      gl.viewport(0, 0, w, h); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, L.mask);
      gl.uniform2f(L.u.R, w, h); gl.uniform3f(L.u.paper, ...rgb(tin)); gl.uniform3f(L.u.back, ...rgb(set)); gl.uniform3f(L.u.foil, ...rgb(pop === '#17171c' ? '#4a4a55' : lid)); gl.uniform3f(L.u.ink, ...rgb(text));
      gl.uniform1f(L.u.edge, edge * f); gl.uniform1f(L.u.streak, streak * f); gl.uniform1f(L.u.T, t); gl.drawArrays(gl.TRIANGLES, 0, 3); c.drawImage(L.el, 0, 0, W, H);
    } else { // no WebGL: flat colors, same choreography
      c.fillStyle = set; c.fillRect(0, 0, W, H);
      if (show) { c.save(); c.beginPath(); c.moveTo(-slope, 0); c.lineTo(edge, 0); c.lineTo(edge - slope, H); c.lineTo(-slope, H); c.clip(); c.fillStyle = tin; c.fillRect(0, 0, W, H); const g = c.createLinearGradient(-50, -50, 50, 50); g.addColorStop(0, mixHex(pop, '#ffffff', 0.35)); g.addColorStop(0.5, pop); g.addColorStop(1, mixHex(pop, '#000000', 0.25)); print(c, g, text); c.restore(); }
    }
    // Leaves spiral in and settle into the mark; the sweep of light carries them off
    if (wipe < 1) fill(b.mark).forEach((s, i) => {
      const w = rnd(i, 11) * 0.95, k = span(t, 2.15 + w, 3.2 + w); if (k <= 0) return;
      const e = out(k), a = rnd(i, 12) * 6.283 + (1 - e) * 2.4, far = (1 - e) * Math.hypot(W, H) * (0.4 + rnd(i, 13) * 0.35), hx = mx + (s.x / 100) * size, hy = my + (s.y / 100) * size;
      const gone = Math.max(0, (edge + 0.02 * u - hx - hy * SLANT) / u) * 1.1, up = (1 - e) * 1.6 + gone * 2.2;
      const x = hx + Math.cos(a) * far + gone * gone * u * 1.6 + gone * u * 0.35, y = hy + Math.sin(a) * far * 0.8 - gone * u * (0.25 + rnd(i, 14) * 0.6), fade = 1 - span(gone, 0.25, 0.6); if (fade <= 0) return;
      const tumble = Math.round((1 - e) * 16 + gone * 26), id = Math.floor(s.id / 12) * 12 + ((s.id + tumble) % 12), big = size * 0.112 * (1 + up), turn = s.a - lean[s.id] + (1 - e) * 5 + gone * 6;
      c.globalAlpha = cross * fade * (0.5 / (1 + up)); leaf(c, shade!, id, x + u * (0.006 + up * 0.03), y + u * (0.008 + up * 0.045), big, turn);
      c.globalAlpha = cross * fade; leaf(c, up > 1.05 ? soft! : pics.leaves, id, x, y, up > 1.05 ? big * 1.5 : big, turn);
    });
    c.globalAlpha = 1;
  }
  // A rush of leaves past the lens hides the cut between the two shots
  if (t > 1.75 && t < 2.75) for (let i = 0; i < 34; i++) {
    const k = span(t, 1.75 + rnd(i, 21) * 0.4, 2.3 + rnd(i, 21) * 0.4); if (k <= 0 || k >= 1) continue;
    const size = u * (0.7 + rnd(i, 22) * 1.1), x = rnd(i, 23) * W + (k - 0.5) * u * 0.35 * (rnd(i, 24) - 0.5), y = mix(H + size * 0.5, -size * 0.5, k * (0.8 + 0.2 * k));
    leaf(c, soft!, (i % 6) * 12 + (Math.floor(rnd(i, 25) * 12 + k * 7) % 12), x, y, size, i * 1.7 + k * 1.4);
  }
  c.restore();
}
