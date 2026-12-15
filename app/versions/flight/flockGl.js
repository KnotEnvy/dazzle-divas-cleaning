// A flock of mascots on one WebGL2 canvas. Every butterfly is an instance of four
// triangles hinged on the body axis, so wings beat in the vertex shader and the
// CPU only uploads uniforms. Loaded on demand by FlockFigures.js and DuskFlock.js.
import { INK, WINGS } from '../../components/butterfly/wings';

const CELL = 256; // px per butterfly in the 2x2 colour atlas
const BODY = '#0a2240';
// [upper and lower wing, upper inner, lower inner]: the mascot first, then kin.
const COLOURS = [
  [['#f9a8d4', '#ec4899', '#be185d'], ['#a5f3fc', '#22d3ee', '#0891b2'], ['#fde68a', '#f59e0b', '#f59e0b']],
  [['#f9a8d4', '#ec4899', '#db2777'], ['#fdf2f8', '#f9a8d4', '#ec4899'], ['#fde68a', '#fbbf24', '#f59e0b']],
  [['#22d3ee', '#0891b2', '#155e75'], ['#f9a8d4', '#ec4899', '#be185d'], ['#fde68a', '#fbbf24', '#f59e0b']],
  [['#f472b6', '#db2777', '#9d174d'], ['#fbcfe8', '#f472b6', '#db2777'], ['#fbcfe8', '#f472b6', '#db2777']],
];

function drawAtlas() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = CELL * 2;
  const g = canvas.getContext('2d');
  const paint = (stops, x0, y0, x1, y1) => {
    const fill = g.createLinearGradient(x0, y0, x1, y1);
    stops.forEach((colour, i) => fill.addColorStop(i / (stops.length - 1), colour));
    return fill;
  };
  COLOURS.forEach(([wing, inner, gold], i) => {
    g.save();
    g.translate((i % 2) * CELL, Math.floor(i / 2) * CELL);
    g.scale(CELL / 172, CELL / 172);
    g.translate(6, 12);
    for (const side of ['left', 'right']) {
      const w = WINGS[side];
      const x = side === 'left' ? 0 : 80;
      const shape = (d, fill, line) => {
        const path = new Path2D(d);
        g.fillStyle = fill;
        g.fill(path);
        if (line) {
          g.strokeStyle = INK;
          g.lineWidth = line;
          g.lineJoin = 'round';
          g.stroke(path);
        }
      };
      shape(w.lower, paint(wing, x, 76, x + 80, 122), 2);
      shape(w.lowerInner, paint(gold, x, 80, x + 80, 116));
      shape(w.upper, paint(wing, x, 4, x + 80, 76), 2);
      shape(w.upperInner, paint(inner, x, 14, x + 80, 72));
      shape(w.sheen, paint(['rgba(255,255,255,.45)', 'rgba(255,255,255,0)'], 0, 18, 0, 68));
    }
    g.fillStyle = BODY;
    g.beginPath();
    g.ellipse(80, 72, 4.5, 22, 0, 0, 7);
    g.fill();
    g.strokeStyle = INK;
    g.lineWidth = 2;
    g.lineCap = 'round';
    g.stroke(new Path2D('M77,52 C71,36 56,18 46,10 M83,52 C89,36 104,18 114,10'));
    g.restore();
  });
  return canvas;
}

const VERTEX = `#version 300 es
precision highp float;
layout(location=0) in vec2 corner;   // x -1..1 across the wings, y -1..1
layout(location=1) in vec4 seed;
layout(location=2) in vec2 spotA;
layout(location=3) in vec2 spotB;
layout(location=4) in vec2 spotC;
uniform vec2 res;        // CSS px
uniform vec3 size;       // half width at each spot, CSS px
uniform vec2 leg;        // from, to: 0 enters, 1..3 spots, 4 leaves
uniform float t, time, energy, pass;
uniform vec3 pointer;    // x, y, strength
out vec2 uv;
out float light;
out float alpha;

float ease(float x) { return x * x * (3. - 2. * x); }

vec2 spot(float i) {
  float low = min(res.x, res.y);
  if (i < .5) return vec2(-res.x * (.62 + seed.x * .7), res.y * (.1 + (seed.y - .3) * .9));
  if (i < 1.5) return spotA;
  if (i < 2.5) return spotB;
  if (i < 3.5) return spotC;
  return vec2(res.x * (.25 + seed.x * .75) , -res.y * (.62 + seed.y * .8));
}
float spotSize(float i) {
  if (i < .5) return size.x * 1.2;
  if (i < 1.5) return size.x;
  if (i < 2.5) return size.y;
  if (i < 3.5) return size.z;
  return size.z * 1.2;
}
// xy in CSS px from the centre, z is how close the butterfly is to the lens
vec3 place(float raw) {
  float q = ease(clamp(raw * 1.55 - seed.z * .55, 0., 1.));
  vec2 a = spot(leg.x), b = spot(leg.y);
  float air = sin(q * 3.14159);
  float low = min(res.x, res.y);
  float turn = seed.w * 6.283 + q * mix(2.4, 5., seed.x);
  vec2 loop = vec2(cos(turn), sin(turn) * .7) * low * (.1 + .3 * seed.y);
  vec2 d = b - a;
  vec2 side = vec2(-d.y, d.x) * (seed.x - .5) * .5;
  vec2 p = mix(a, b, q) + (loop + side) * air;
  float lens = seed.y * seed.y * seed.y;
  return vec3(p, air * (.15 + lens * 3.4));
}

void main() {
  vec3 p = place(t);
  vec3 ahead = place(t + .012);
  vec2 v = ahead.xy - p.xy;
  float q = ease(clamp(t * 1.55 - seed.z * .55, 0., 1.));
  float air = sin(q * 3.14159);

  // Anyone near the pointer moves over.
  vec2 away = p.xy - pointer.xy;
  float reach = 120.;
  float push = pointer.z * smoothstep(reach, 0., length(away));
  p.xy += normalize(away + .001) * push * 70.;
  float up = clamp(max(air, push), 0., 1.);

  p.xy += vec2(sin(time * 2.1 + seed.w * 40.), cos(time * 1.7 + seed.x * 40.)) * energy * mix(.8, 7., up);

  float speed = length(v);
  float heading = speed > .01 ? atan(v.x, -v.y) : 0.;
  float angle = mix((seed.x - .5) * 1.1, heading, smoothstep(0., .3, air));
  float beat = .5 + .5 * sin(time * mix(13., 19., seed.y) + seed.w * 40.);
  float flap = mix(.12 + .34 * seed.z + energy * beat * .55, .05 + beat * 1.25, up * energy);
  float pitch = mix(.15, .75, up);

  float half_ = mix(spotSize(leg.x), spotSize(leg.y), q) * mix(.86, 1.2, seed.y) * (1. + p.z);
  vec3 w = vec3(corner.x * cos(flap), corner.y, abs(corner.x) * sin(flap));
  w.yz = mat2(cos(pitch), sin(pitch), -sin(pitch), cos(pitch)) * w.yz;
  w.xy *= 1. + w.z * .22;
  float c = cos(angle), s = sin(angle);
  vec2 at = p.xy + mat2(c, s, -s, c) * w.xy * half_;

  // The first pass draws soft shadows on the wall behind.
  if (pass < .5) at += vec2(.5, 1.) * (half_ * .34 + up * half_ * 1.6);

  gl_Position = vec4(at.x / res.x * 2., -at.y / res.y * 2., 0., 1.);
  // Pinks carry the figures; the mascot's own colours and the blue ones sparkle.
  float cell = seed.w < .34 ? 0. : seed.w < .7 ? 1. : seed.w < .8 ? 2. : 3.;
  vec2 local = vec2(corner.x * .5 + .5, corner.y * .5 + .5);
  uv = (local * .98 + .01 + vec2(mod(cell, 2.), floor(cell / 2.))) * .5;
  light = mix(1.08, .72, sin(flap)) + (corner.x > 0. ? -.07 : .04);
  alpha = pass < .5 ? mix(.3, .12, up) : 1.;
}`;

const FRAGMENT = `#version 300 es
precision mediump float;
in vec2 uv;
in float light;
in float alpha;
uniform sampler2D art;
uniform highp float pass;
uniform vec4 shade;      // shadow colour and strength
uniform vec3 tint;       // the light they are in
out vec4 colour;
void main() {
  if (pass < .5) {
    float a = texture(art, uv, 2.2).a * alpha * shade.a;
    colour = vec4(shade.rgb * a, a);
  } else {
    vec4 c = texture(art, uv, -.4);
    colour = vec4(c.rgb * light * tint, c.a);
  }
}`;

const CORNERS = new Float32Array([
  -1, -1, 0, -1, -1, 1, 0, -1, 0, 1, -1, 1,
  0, -1, 1, -1, 0, 1, 1, -1, 1, 1, 0, 1,
]);

/** Deterministic noise, so a rebuilt flock keeps its character. */
export function rng(seed = 7) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
}

/**
 * Spread `count` landing spots evenly over some text (\n breaks a line). Returns points in CSS
 * px measured from the centre of `box`, sorted left to right, and their spacing.
 */
export function textSpots(text, { x, y, width, height, font, stroke = 0 }, count, random) {
  const scale = Math.min(2, 1000 / width);
  const canvas = document.createElement('canvas');
  canvas.width = Math.ceil(width * scale);
  canvas.height = Math.ceil(height * scale);
  const g = canvas.getContext('2d', { willReadFrequently: true });
  g.scale(scale, scale);
  g.font = `400 100px ${font}`;
  const lines = text.split('\n').map((line) => ({ line, m: g.measureText(line) }));
  const widest = Math.max(...lines.map(({ m }) => m.width));
  const tall = lines.reduce((sum, { m }) => sum + m.actualBoundingBoxAscent + m.actualBoundingBoxDescent, (lines.length - 1) * 16);
  const fit = Math.min(width / widest, height / tall) * 0.97;
  g.font = `400 ${100 * fit}px ${font}`;
  g.lineWidth = stroke * fit;
  g.lineJoin = 'round';
  let base = (height - tall * fit) / 2;
  for (const { line, m } of lines) {
    const left = (width - m.width * fit) / 2;
    base += m.actualBoundingBoxAscent * fit;
    g.fillText(line, left, base);
    if (stroke) g.strokeText(line, left, base);
    base += (m.actualBoundingBoxDescent + 16) * fit;
  }
  const { data } = g.getImageData(0, 0, canvas.width, canvas.height);
  const inside = (px, py) => {
    const ix = Math.round(px * scale);
    const iy = Math.round(py * scale);
    return ix >= 0 && iy >= 0 && ix < canvas.width && iy < canvas.height
      && data[(iy * canvas.width + ix) * 4 + 3] > 120;
  };
  const fill = (gap) => {
    const found = [];
    let row = 0;
    for (let py = gap / 2; py < height; py += gap * 0.866, row += 1) {
      for (let px = (row % 2 ? gap : gap / 2); px < width; px += gap) {
        if (inside(px, py)) found.push([px, py]);
      }
    }
    return found;
  };
  let low = 1;
  let high = width / 4;
  for (let i = 0; i < 18; i += 1) {
    const mid = (low + high) / 2;
    if (fill(mid).length > count) low = mid;
    else high = mid;
  }
  const points = fill(high).map(([px, py]) => [
    x + px + (random() - 0.5) * high * 0.3,
    y + py + (random() - 0.5) * high * 0.3,
  ]);
  return { points, gap: high };
}

function compile(gl, type, source) {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  return shader;
}

/** Returns null when WebGL2 is missing, so callers can keep their static layout. */
export function createFlock(canvas, { count, maxRatio = 1.5, shade = [0.06, 0.12, 0.24, 1], tint = [1, 1, 1] }) {
  const gl = canvas.getContext('webgl2', {
    alpha: true, antialias: false, depth: false, stencil: false, premultipliedAlpha: true, powerPreference: 'low-power',
  });
  if (!gl) return null;

  const program = gl.createProgram();
  gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, VERTEX));
  gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, FRAGMENT));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.warn('Flock shader:', gl.getProgramInfoLog(program));
    return null;
  }
  gl.useProgram(program);
  const at = Object.fromEntries(['res', 'size', 'leg', 't', 'time', 'energy', 'pass', 'pointer', 'shade', 'tint']
    .map((name) => [name, gl.getUniformLocation(program, name)]));

  const attribute = (index, data, parts, divisor) => {
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(index);
    gl.vertexAttribPointer(index, parts, gl.FLOAT, false, 0, 0);
    gl.vertexAttribDivisor(index, divisor);
    return buffer;
  };
  const random = rng();
  const seeds = new Float32Array(count * 4).map(random);
  attribute(0, CORNERS, 2, 0);
  attribute(1, seeds, 4, 1);
  const spots = [2, 3, 4].map((index) => attribute(index, new Float32Array(count * 2), 2, 1));

  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, drawAtlas());
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  gl.uniform4fv(at.shade, shade);
  gl.uniform3fv(at.tint, tint);

  let width = 1;
  let height = 1;
  const sizes = [8, 8, 8];
  return {
    resize(w, h) {
      width = w;
      height = h;
      const ratio = Math.min(window.devicePixelRatio || 1, maxRatio);
      canvas.width = Math.round(w * ratio);
      canvas.height = Math.round(h * ratio);
      gl.viewport(0, 0, canvas.width, canvas.height);
    },
    /** points are CSS px from the canvas centre; `half` is half a wingspan. */
    setSpots(slot, points, half) {
      const data = new Float32Array(count * 2);
      for (let i = 0; i < count; i += 1) data.set(points[i % points.length], i * 2);
      sizes[slot] = half;
      gl.bindBuffer(gl.ARRAY_BUFFER, spots[slot]);
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    },
    draw({ from, to, t, time, energy, pointer = [0, 0, 0] }) {
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform2f(at.res, width, height);
      gl.uniform3fv(at.size, sizes);
      gl.uniform2f(at.leg, from, to);
      gl.uniform1f(at.t, t);
      gl.uniform1f(at.time, time);
      gl.uniform1f(at.energy, energy);
      gl.uniform3fv(at.pointer, pointer);
      for (const pass of [0, 1]) {
        gl.uniform1f(at.pass, pass);
        gl.drawArraysInstanced(gl.TRIANGLES, 0, 12, count);
      }
    },
    /** Browsers allow few live contexts, so give this one back. */
    destroy: () => gl.getExtension('WEBGL_lose_context')?.loseContext(),
  };
}
