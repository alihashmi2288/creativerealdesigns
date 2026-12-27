/**
 * Draws the hero gallery as panels bent around the inside of a cylinder, with
 * soft light, shadows and a reflective floor. Plain WebGL 2, no library.
 *
 * Lengths are in tile heights. x runs right, y up, z toward the viewer, and the
 * middle of the wall is at 0,0,0. The projection is the same as CSS
 * `perspective`, so the real links in the page line up with what is drawn.
 */

export interface WallView {
  /** Radius of the curve. */
  radius: number;
  /** Distance from the camera to the middle of the wall. */
  distance: number;
  cameraX: number;
  cameraY: number;
  /** CSS pixels: size of one tile height, and of the canvas. */
  unit: number;
  width: number;
  height: number;
  /** CSS pixels from the top of the canvas to the middle of the wall. */
  middle: number;
}

export interface WallPanel {
  /** Position along the wall, from the middle. */
  arc: number;
  y: number;
  width: number;
  height: number;
  /** 0 to 1: how far the panel has risen toward the viewer. */
  lift: number;
  focused: boolean;
}

const SEGMENTS = 40;
const FLOOR = -0.56;

const VERTEX = `#version 300 es
layout(location=0) in vec2 corner;
uniform vec4 uPanel;   // arc, y, width, height
uniform vec4 uCamera;  // x, y, distance, radius
uniform vec4 uScreen;  // unit/halfWidth, unit/halfHeight, middle offset, lift
uniform int uPass;     // 0 floor shadow, 1 reflection, 2 shadow, 3 panel
uniform float uFloor;
uniform float uSpread;
out vec2 vPoint;       // tile heights from the panel's own middle
out float vAngle;
out float vBelow;
void main() {
  vec2 size = uPanel.zw + (uPass == 3 || uPass == 1 ? 0.02 : uSpread * 2.0);
  vPoint = (corner - 0.5) * size;
  float r = uCamera.w;
  float angle = (uPanel.x + vPoint.x) / r;
  float reach = r - uScreen.w;
  float y = uPanel.y + vPoint.y;
  vBelow = 0.0;
  if (uPass == 0) { reach = r + (corner.y - 0.5) * 0.62; y = uFloor; }
  if (uPass == 1) { y = 2.0 * uFloor - y; vBelow = uFloor - y; }
  vec3 p = vec3(reach * sin(angle), y, r - reach * cos(angle));
  float w = (uCamera.z - p.z) / uCamera.z;
  vec2 at = uCamera.xy * w + (p.xy - uCamera.xy);
  gl_Position = vec4(at.x * uScreen.x, at.y * uScreen.y + uScreen.z * w, 0.0, w);
  vAngle = angle;
}`;

const FRAGMENT = `#version 300 es
precision highp float;
precision highp int;
in vec2 vPoint;
in float vAngle;
in float vBelow;
uniform vec4 uPanel;
uniform int uPass;
uniform float uSpread;
uniform float uCornerRadius;
uniform float uOpacity;
uniform float uFocus;
uniform float uLift;
uniform float uFade;
uniform sampler2D uImage;
out vec4 color;
float box(vec2 p, vec2 halfSize, float r) {
  vec2 q = abs(p) - halfSize + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
void main() {
  vec2 halfSize = uPanel.zw * 0.5;
  if (uPass == 0) {
    float along = 1.0 - smoothstep(halfSize.x - 0.1, halfSize.x + uSpread, abs(vPoint.x));
    float across = vPoint.y / (halfSize.y + uSpread);
    color = vec4(vec3(0.09, 0.07, 0.07), 1.0) * along * exp(-across * across * 6.0) * 0.2 * uOpacity;
    return;
  }
  if (uPass == 2) {
    float d = box(vPoint - vec2(0.0, 0.0), halfSize, uCornerRadius);
    float s = 1.0 - smoothstep(-0.02, uSpread, d);
    color = vec4(vec3(0.09, 0.07, 0.07), 1.0) * s * s * s * (0.17 + uLift * 0.13) * uOpacity;
    return;
  }
  float d = box(vPoint, halfSize, uCornerRadius);
  float px = fwidth(d);
  float shape = 1.0 - smoothstep(-px, px * 0.25, d);
  vec2 uv = vPoint / uPanel.zw + 0.5;
  uv.y = 1.0 - uv.y;
  if (uPass == 1) {
    vec3 c = texture(uImage, uv, 2.0 + vBelow * 3.0).rgb;
    float fade = 1.0 - smoothstep(0.0, 0.62, vBelow);
    float a = shape * fade * fade * 0.38 * smoothstep(0.0, uFade, gl_FragCoord.y) * uOpacity;
    color = vec4(c * a, a);
    return;
  }
  vec3 c = texture(uImage, uv, -0.35).rgb;
  // Window light from the upper left: panels turn darker as they face away.
  float facing = cos(vAngle - 0.35);
  c *= mix(0.8, 1.0, smoothstep(0.35, 0.95, facing)) * mix(0.95, 1.02, clamp(vPoint.y + uPanel.y + 0.5, 0.0, 1.0));
  // A still reflection in the room that panels slide through.
  float streak = vAngle + 0.52 - (vPoint.y + uPanel.y) * 0.16;
  c += (exp(-streak * streak * 70.0) * 0.13 + exp(-pow(streak - 0.2, 2.0) * 900.0) * 0.05);
  // Lit top edge and a thin outline, so pale designs keep their shape.
  float rim = smoothstep(-0.012, -0.002, d);
  c = mix(c, vec3(1.0), rim * 0.35 * smoothstep(0.0, halfSize.y, vPoint.y));
  c *= 1.0 - rim * 0.12 * (1.0 - smoothstep(-halfSize.y, 0.0, vPoint.y));
  c = mix(c, vec3(1.0, 0.467, 0.349), uFocus * smoothstep(-0.026, -0.022, d));
  float a = shape * uOpacity;
  color = vec4(min(c, 1.0) * a, a);
}`;

export function createCurvedWall(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl2", {
    alpha: true,
    antialias: true,
    depth: false,
    premultipliedAlpha: true,
  });
  if (!gl) return null;

  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.warn("Hero gallery: using the simple version.", gl.getProgramInfoLog(program));
    return null;
  }
  gl.useProgram(program);

  const strip = new Float32Array((SEGMENTS + 1) * 4);
  for (let i = 0; i <= SEGMENTS; i++) strip.set([i / SEGMENTS, 0, i / SEGMENTS, 1], i * 4);
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, strip, gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  const uniform = (name: string) => gl.getUniformLocation(program, name);
  const u = {
    panel: uniform("uPanel"),
    camera: uniform("uCamera"),
    screen: uniform("uScreen"),
    pass: uniform("uPass"),
    floor: uniform("uFloor"),
    spread: uniform("uSpread"),
    corner: uniform("uCornerRadius"),
    opacity: uniform("uOpacity"),
    focus: uniform("uFocus"),
    lift: uniform("uLift"),
    fade: uniform("uFade"),
  };
  gl.uniform1f(u.floor, FLOOR);

  const sharper = gl.getExtension("EXT_texture_filter_anisotropic");
  const textures = new Map<number, WebGLTexture>();

  return {
    setImage(index: number, source: HTMLCanvasElement) {
      const texture = textures.get(index) ?? gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      if (sharper) gl.texParameterf(gl.TEXTURE_2D, sharper.TEXTURE_MAX_ANISOTROPY_EXT, 8);
      textures.set(index, texture);
    },

    draw(view: WallView, panels: (WallPanel | null)[], pixelRatio: number) {
      const width = Math.round(view.width * pixelRatio);
      const height = Math.round(view.height * pixelRatio);
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      gl.viewport(0, 0, width, height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform4f(u.camera, view.cameraX, view.cameraY, view.distance, view.radius);
      gl.uniform1f(u.corner, Math.min(14, view.unit * 0.066) / view.unit);
      gl.uniform1f(u.opacity, 1);
      gl.uniform1f(u.fade, view.unit * 0.42 * pixelRatio);

      for (let pass = 0; pass < 4; pass++) {
        gl.uniform1i(u.pass, pass);
        gl.uniform1f(u.spread, pass === 0 ? 0.12 : 0.13);
        panels.forEach((panel, i) => {
          const texture = textures.get(i);
          if (!panel || !texture) return;
          // Only the lower panel of a stack stands over the floor.
          if (pass === 0 && panel.y > 0.1) return;
          gl.uniform4f(u.panel, panel.arc, pass === 2 ? panel.y - 0.035 : panel.y, panel.width, panel.height);
          gl.uniform4f(
            u.screen,
            view.unit / (view.width / 2),
            view.unit / (view.height / 2),
            1 - view.middle / (view.height / 2),
            panel.lift * 0.09
          );
          gl.uniform1f(u.lift, panel.lift);
          gl.uniform1f(u.focus, panel.focused ? 1 : 0);
          gl.bindTexture(gl.TEXTURE_2D, texture);
          gl.drawArrays(gl.TRIANGLE_STRIP, 0, (SEGMENTS + 1) * 2);
        });
      }
    },

    dispose() {
      textures.forEach((texture) => gl.deleteTexture(texture));
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    },
  };
}

export type CurvedWall = NonNullable<ReturnType<typeof createCurvedWall>>;
