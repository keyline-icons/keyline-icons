/**
 * Two panes of ribbed glass with the apps' icons behind them.
 *
 * Only the panes are drawn. The icon in the gap between them is the page's own
 * link, so it is as sharp as the rest of the page, and this has to put the
 * others exactly where the links are: `PITCH` is shared with `AppGlass`.
 *
 * All lengths are in the pixels of an icon 128 wide, whatever its real size.
 */

/** From one icon's middle to the next one's, in icons. */
export const PITCH = 1.375

const VERTEX = `#version 300 es
in vec2 at;
uniform vec2 half_;
out vec2 place;
void main() {
  place = vec2(at.x, -at.y) * half_;
  gl_Position = vec4(at, 0.0, 1.0);
}`

const fragment = (count: number) => `#version 300 es
precision highp float;
uniform sampler2D icons;
uniform float passed;
/* Where each pane starts, ends, and half its height. */
uniform vec3 pane_;
uniform vec3 paper;
uniform float light;
in vec2 place;
out vec4 ink;

const float SIZE = 128.0;
const float ROUND = SIZE * 0.23;
const float RIB = 16.0;
const int LOOKS = 14;

float box(vec2 p, vec2 reach, float round_) {
  vec2 q = abs(p) - reach + round_;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - round_;
}

/* What the glass has behind it: the icons, their shadows, and the page. */
vec3 behind(vec2 p) {
  float along = p.x / (SIZE * ${PITCH}) + passed;
  float one = floor(along + 0.5);
  vec2 here = vec2((along - one) * SIZE * ${PITCH}, p.y);
  float edge = box(here, vec2(SIZE * 0.5), ROUND);
  float below = box(here - vec2(0.0, 9.0), vec2(SIZE * 0.5), ROUND);
  vec3 ground = paper * (1.0 - mix(0.5, 0.17, light) * exp(-max(below, 0.0) / 11.0));

  vec2 uv = clamp(here / SIZE + 0.5, 0.006, 0.994);
  float which = mod(one, ${count.toFixed(1)});
  vec3 icon = textureLod(icons, vec2((which + uv.x) / ${count.toFixed(1)}, uv.y), 0.0).rgb;
  float rim = smoothstep(-1.4, -0.2, edge);
  icon = mix(icon, mix(vec3(1.0), icon * 0.86, light), rim * mix(0.14, 1.0, light));

  vec3 seen = mix(ground, icon, 1.0 - smoothstep(-0.4, 0.4, edge));
  /* Gone before the pane ends, so nothing is ever cut off by its outer edge. */
  float fade = min(126.0, (pane_.y - pane_.x) * 0.5);
  return mix(seen, paper, smoothstep(pane_.y - fade, pane_.y - 10.0, abs(p.x)));
}

float pane(vec2 p) {
  vec2 middle = vec2((pane_.x + pane_.y) * 0.5, 0.0);
  return box(vec2(abs(p.x), p.y) - middle, vec2((pane_.y - pane_.x) * 0.5, pane_.z), 26.0);
}

void main() {
  float edge = pane(place);
  float glass = 1.0 - smoothstep(-0.5, 0.5, edge);
  float shadow = mix(0.3, 0.075, light) * exp(-max(pane(place - vec2(0.0, 8.0)), 0.0) / 9.0);
  if (glass <= 0.0) {
    ink = vec4(0.0, 0.0, 0.0, shadow);
    return;
  }

  /* Each rib is a lens: it shows a strip wider than itself, bent at its sides. */
  float side = sign(place.x);
  float rib = (abs(place.x) - pane_.x) / RIB;
  float across = (fract(rib) - 0.5) * 2.0 * side;
  float middle = (pane_.x + (floor(rib) + 0.5) * RIB) * side;
  float rim = smoothstep(-13.0, -1.0, edge);
  float bent = middle + across * (0.6 + 0.4 * across * across) * RIB * 1.9;
  vec3 seen = vec3(0.0);
  for (int i = 0; i < LOOKS; i++) {
    float off = (float(i) - 6.5) / 6.5;
    seen += behind(vec2(bent + off * 6.5 + rim * 6.0 * side, place.y * (1.0 + rim * 0.1) + off * 2.6));
  }
  seen /= float(LOOKS);

  /* The ribs' own shading: dark in the grooves, a line of daylight on each. */
  float groove = pow(abs(across), 6.0);
  seen *= 1.0 - (0.085 * groove + 0.03 * smoothstep(0.0, 1.0, across) + 0.022);
  seen += (1.0 - light) * 0.035 * (1.0 - groove);
  float shine = exp(-pow((across + 0.45) * 3.6, 2.0));
  seen = mix(seen, vec3(1.0), mix(0.07, 0.26, light) * shine);

  /* And the pane's cut edge: lit from above, in shade below. */
  float cut = smoothstep(-1.6, -0.6, edge);
  seen = mix(seen, vec3(1.0), cut * mix(0.24, 0.75, light) * smoothstep(60.0, -104.0, place.y));
  seen *= 1.0 - cut * 0.16 * smoothstep(-40.0, 104.0, place.y);
  ink = vec4(seen * glass, mix(shadow, 1.0, glass));
}`

export type GlassDrawing = {
  /** Fits the drawing to the canvas. Lengths in the page's pixels. */
  fit: (size: {
    width: number
    height: number
    icon: number
    inner: number
    outer: number
    high: number
  }) => void
  /** The page's own colour, each part from 0 to 1. */
  colour: (paper: readonly [number, number, number]) => void
  /** Draws with `passed` icons gone by the middle. */
  draw: (passed: number) => void
}

/** Null where there is no graphics chip to draw on. */
export function glassDrawing(
  canvas: HTMLCanvasElement,
  icons: HTMLCanvasElement,
  count: number
): GlassDrawing | null {
  const gl = canvas.getContext("webgl2", { antialias: false })
  const program = gl?.createProgram()
  if (!gl || !program) return null
  for (const [kind, code] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, fragment(count)],
  ] as const) {
    const shader = gl.createShader(kind)
    if (!shader) return null
    gl.shaderSource(shader, code)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
  }
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null
  gl.useProgram(program)

  // One triangle that covers the canvas.
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 3, -1, -1, 3]),
    gl.STATIC_DRAW
  )
  const at = gl.getAttribLocation(program, "at")
  gl.enableVertexAttribArray(at)
  gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0)

  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture())
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, icons)
  for (const [name, value] of [
    [gl.TEXTURE_MIN_FILTER, gl.LINEAR],
    [gl.TEXTURE_MAG_FILTER, gl.LINEAR],
    [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
    [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
  ] as const)
    gl.texParameteri(gl.TEXTURE_2D, name, value)

  const [half, passed, pane, paper, light] = [
    "half_",
    "passed",
    "pane_",
    "paper",
    "light",
  ].map((name) => gl.getUniformLocation(program, name))

  return {
    fit({ width, height, icon, inner, outer, high }) {
      gl.viewport(0, 0, canvas.width, canvas.height)
      const by = 128 / icon
      gl.uniform2f(half!, (width / 2) * by, (height / 2) * by)
      gl.uniform3f(pane!, inner * by, outer * by, (high / 2) * by)
    },
    colour(rgb) {
      gl.uniform3f(paper!, ...rgb)
      gl.uniform1f(light!, rgb[1] > 0.5 ? 1 : 0)
    },
    draw(at) {
      gl.uniform1f(passed!, at)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    },
  }
}
