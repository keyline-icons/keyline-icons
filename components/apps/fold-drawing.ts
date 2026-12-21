/**
 * The fold, drawn on the graphics chip.
 *
 * The icon's picture never moves. Each half of the tile is a pane of frosted
 * glass that turns in front of it: only its outline goes round, and the picture
 * behind is softer the further the pane is from it. The first version turned
 * the picture along with the pane, which squeezed the logo and broke it in two.
 *
 * Four panes take part. The front page goes from the left to the right, over
 * the top: its face is the old left half and its back the new right half. The
 * pane behind takes the old right half away and brings the new left half in.
 */

/** From the reader's eye to the icon, in half icons. */
const EYE = 3.65
/** How soft a pane is for each half icon it stands off the picture. */
const FROST = 0.15
/** The set's tiles and the stores' agree on this, as part of a half icon. */
const ROUND = 0.46

/** The canvas against the icon: room for the edge that comes forward. */
export const ROOM = 1.5

const VERTEX = `#version 300 es
in vec2 at;
out vec2 place;
void main() {
  place = vec2(at.x, -at.y) * ${ROOM.toFixed(2)};
  gl_Position = vec4(at, 0.0, 1.0);
}`

const FRAGMENT = `#version 300 es
precision highp float;
uniform sampler2D before;
uniform sampler2D after;
uniform float front;
uniform float back;
uniform float pixel;
in vec2 place;
out vec4 ink;

const float EYE = ${EYE.toFixed(2)};
const float ROUND = ${ROUND.toFixed(2)};

/* The picture where it stands, seen through glass this rough. */
vec3 through(sampler2D art, float rough) {
  vec2 at = place * 0.5 + 0.5;
  if (rough < 0.002) return textureLod(art, at, 0.0).rgb;
  float gap = rough * 0.75;
  float level = log2(max(1.0, gap * 0.5 * float(textureSize(art, 0).x)));
  vec3 sum = vec3(0.0);
  float all = 0.0;
  for (int y = -3; y <= 3; y++)
    for (int x = -3; x <= 3; x++) {
      vec2 off = vec2(x, y);
      float much = exp(-0.28 * dot(off, off));
      sum += much * textureLod(art, at + off * gap * 0.5, level).rgb;
      all += much;
    }
  return sum / all;
}

/* Half the height of a pane this far out on it, as the reader sees it. */
float height(float along, float s) {
  float q = max(along - 1.0 + ROUND, 0.0);
  float tall = 1.0 - ROUND + sqrt(max(ROUND * ROUND - q * q, 0.0));
  return tall * EYE / (EYE - along * s);
}

/* One pane, turned this far towards the reader, over what is behind it. */
void pane(sampler2D art, float turn, float frost, inout vec4 under) {
  float c = cos(turn);
  float s = sin(turn);
  float x = abs(place.x);
  /* Where its free edge is, and the part of this pixel that is short of it. */
  float reach = c * EYE / (EYE - s);
  float from = x - 0.5 * pixel;
  float wide = min(pixel, reach - from);
  if (wide <= 0.0) return;

  /* Worked out from the pane's own shape. Asking how fast the shape changes
     from one pixel to the next breaks down on a pane that is almost edge on,
     and drew a line the height of the canvas. */
  float here = 0.0;
  float along = 0.0;
  for (int k = 0; k < 6; k++) {
    float at = from + wide * (float(k) + 0.5) / 6.0;
    along = min(at * EYE / (EYE * c + at * s), 1.0);
    here += clamp((height(along, s) - abs(place.y)) / pixel + 0.5, 0.0, 1.0);
  }
  here *= wide / pixel / 6.0;
  /* On its edge the front page is a needle that sticks out over the icon, and
     reads as a stray line (his catch, 21 Dec 2026). It fades before that. */
  here *= smoothstep(0.02, 0.1, reach);
  if (here <= 0.0) return;
  along = min(x * EYE / (EYE * c + x * s), 1.0);

  float rough = frost * along * abs(s);
  vec3 seen = through(art, rough);
  /* Past the picture's own edge the glass has only daylight behind it. */
  float past = smoothstep(1.0 - rough, 1.0 + 2.0 * rough, abs(place.y));
  seen = mix(seen, vec3(1.0), 0.14 * past * step(0.002, rough));
  under = mix(under, vec4(seen, 1.0), here);
}

void main() {
  const float QUARTER = 1.57079632679;
  vec4 all = vec4(0.0);
  if (place.x < 0.0) {
    pane(after, back - QUARTER, ${FROST.toFixed(2)}, all);
    pane(before, min(front, QUARTER), ${FROST.toFixed(2)}, all);
  } else {
    pane(before, -back, 0.0, all);
    pane(after, min(2.0 * QUARTER - front, QUARTER), ${FROST.toFixed(2)}, all);
  }
  ink = all;
}`

/**
 * Slow, quick through the middle, slow: how far along at `t`, when half way is
 * at `mid` and what is left halves every `pace`. Both in milliseconds.
 */
function eased(t: number, mid: number, pace: number, reach: number) {
  const off = Math.min(Math.abs(t - mid), reach)
  const rest = 0.5 * 2 ** (-reach / pace)
  const left = (0.5 * 2 ** (-off / pace) - rest) / (1 - 2 * rest)
  return t < mid ? left : 1 - left
}

/** One fold, start to end. */
export const FOLD = 1300

/** Where the panes are `t` milliseconds in: the timing of Lepisov's logo. */
function turnsAt(t: number) {
  const up = eased(t, 360, 52, 360)
  const over = eased(t, 865, 55, 435)
  return {
    front: ((up + over) * Math.PI) / 2,
    back: (eased(t, 645, 115, 645) * Math.PI) / 2,
  }
}

export type FoldDrawing = {
  /** Draws `t` milliseconds into the fold from one picture to the other. */
  draw: (from: WebGLTexture, to: WebGLTexture, t: number) => void
  picture: (art: HTMLCanvasElement) => WebGLTexture
  drop: (picture: WebGLTexture) => void
}

/** Null where there is no graphics chip to draw on. */
export function foldDrawing(canvas: HTMLCanvasElement): FoldDrawing | null {
  const gl = canvas.getContext("webgl2", { antialias: false })
  const program = gl?.createProgram()
  if (!gl || !program) return null
  for (const [kind, code] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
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
  const where = (name: string) => gl.getUniformLocation(program, name)
  gl.uniform1i(where("before"), 0)
  gl.uniform1i(where("after"), 1)
  const [front, back, pixel] = ["front", "back", "pixel"].map(where)

  return {
    draw(from, to, t) {
      const turns = turnsAt(t)
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.activeTexture(gl.TEXTURE0)
      gl.bindTexture(gl.TEXTURE_2D, from)
      gl.activeTexture(gl.TEXTURE1)
      gl.bindTexture(gl.TEXTURE_2D, to)
      gl.uniform1f(front, turns.front)
      gl.uniform1f(back, turns.back)
      gl.uniform1f(pixel, (2 * ROOM) / canvas.width)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    },
    picture(art) {
      const texture = gl.createTexture()!
      gl.activeTexture(gl.TEXTURE0)
      gl.bindTexture(gl.TEXTURE_2D, texture)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, art)
      gl.generateMipmap(gl.TEXTURE_2D)
      for (const [name, value] of [
        [gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR],
        [gl.TEXTURE_MAG_FILTER, gl.LINEAR],
        [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
        [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
      ] as const)
        gl.texParameteri(gl.TEXTURE_2D, name, value)
      return texture
    },
    drop: (picture) => gl.deleteTexture(picture),
  }
}
