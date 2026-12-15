// The Volusia shoreline from above, painted by one fragment shader: sand, wet sand,
// swash, breakers and deepening water. Loaded on demand by CoastFlight.js.
import { SHORE_GLSL, UNIT, shoreLayout } from './shore';

const VERTEX = `#version 300 es
void main() { gl_Position = vec4(vec2((gl_VertexID << 1) & 2, gl_VertexID & 2) * 2. - 1., 0., 1.); }`;

const CELLS = 32; // lattice cells across the baked noise, so it tiles

// Layered noise is the expensive part, so it is drawn once into a tiling texture:
// red is four octaves, green is one. The coast then samples instead of computing.
const BAKE = `#version 300 es
precision highp float;
uniform float side;
out vec4 colour;
float hash(ivec2 p) {
  uvec2 v = uvec2(p) * uvec2(1664525u, 1013904223u) + 1013904223u;
  v.x += v.y * 1664525u; v.y += v.x * 1664525u;
  v ^= v >> 16u;
  v.x += v.y * 1664525u;
  return float((v.x ^ (v.x >> 16u)) & 0xffffu) / 65535.;
}
float noise(vec2 p, int period, int seed) {
  ivec2 i = ivec2(floor(p));
  vec2 f = fract(p);
  f = f * f * (3. - 2. * f);
  ivec2 a = ((i % period) + period) % period, b = (a + 1) % period;
  int k = seed * 977;
  return mix(mix(hash(a + k), hash(ivec2(b.x, a.y) + k), f.x), mix(hash(ivec2(a.x, b.y) + k), hash(b + k), f.x), f.y);
}
void main() {
  vec2 p = gl_FragCoord.xy / side * ${CELLS}.;
  float sum = 0., amp = .5;
  for (int o = 0; o < 4; o++) {
    sum += amp * noise(p * float(1 << o) + float(o) * .37, ${CELLS} << o, o + 1);
    amp *= .5;
  }
  colour = vec4(sum, noise(p * 2., ${CELLS * 2}, 9), 0., 1.);
}`;

const FRAGMENT = `#version 300 es
precision highp float;
uniform vec2 res;      // CSS px
uniform float ratio;
uniform vec2 ground;   // world y at the top of the view, haze 0..1
uniform float time;
uniform vec2 shore;    // base, sway
uniform sampler2D baked;
out vec4 colour;

const mat2 TURN = mat2(.8, .6, -.6, .8); // hides the tiling
float fbm(vec2 p) { return texture(baked, TURN * p / ${CELLS}.).r; }
float noise(vec2 p) { return texture(baked, TURN * p / ${CELLS * 2}.).g; }
// For lookups that jump between rows, where automatic mip levels would leave seams.
float strip(vec2 p) { return textureLod(baked, p / ${CELLS}., 0.).r; }
float hash(vec2 p) { p = fract(p * vec2(.1031, .11369)); p += dot(p, p.yx + 19.19); return fract((p.x + p.y) * p.x); }
${SHORE_GLSL}

void main() {
  vec2 px = vec2(gl_FragCoord.x, res.y * ratio - gl_FragCoord.y) / ratio;
  vec2 q = vec2(px.x, px.y) / ${UNIT}. + vec2(0., ground.x);
  float edge = res.x * (shore.x + shore.y * shoreCurve(q.y)) / ${UNIT}.;
  float ragged = (fbm(q * 5.) - .5) * .07 + (noise(q * 22.) - .5) * .012;
  float breath = .016 * sin(time * .55 + q.y * 1.7) + .008 * sin(time * .9 + q.y * 5.);
  float d = q.x - edge + ragged;      // positive is water
  float wash = d + breath;

  // Dry sand: soft drifts, footprints worn into dimples, fine grain, tyre tracks.
  float drift = fbm(q * 3.4 + 8.);
  float dimple = fbm(q * 34. + 17.) - fbm(q * 34. + 17. + vec2(.22, .3));
  vec3 sand = mix(vec3(.925, .88, .8), vec3(.865, .8, .695), smoothstep(.25, .75, drift));
  sand *= 1. + dimple * .3 * smoothstep(-.06, -.2, d);
  sand *= .972 + hash(floor(px * 1.5) + 50.) * .04 + noise(q * 260.) * .025;
  for (int i = 0; i < 3; i++) {
    float lane = d + .2 + float(i) * .1 + (noise(vec2(q.y * 1.1, float(i) * 9.)) - .5) * .09;
    float pair = min(abs(lane), abs(lane - .034));
    float tread = .6 + .4 * noise(vec2(q.y * 160., 3.));
    sand *= 1. - .09 * smoothstep(.0062, .0025, pair) * tread * smoothstep(.3, .62, noise(q * vec2(2., 2.4) + 20. * float(i)));
  }
  // Sea oats on the dune side: small clumps, each with its own shade.
  float where = smoothstep(-.6, -1.02, d) * smoothstep(.36, .62, fbm(q * 3.2 + 30.));
  float clump = fbm(q * 42. + 60.) + where * .34;
  float lee = fbm(q * 42. + 60. + vec2(.34, -.42)) + where * .34;
  sand *= 1. - .2 * smoothstep(.7, .82, lee) * step(.01, where);
  vec3 grass = mix(vec3(.5, .52, .36), vec3(.75, .72, .52), noise(q * 130.));
  sand = mix(sand, grass, smoothstep(.7, .8, clump) * step(.01, where) * .8);

  // Wet sand has a hard upper line and shines towards the water.
  float tide = wash + .03 * (fbm(q * 7. + 3.) - .5);
  float wet = smoothstep(-.1, -.088, tide);
  float film = smoothstep(-.07, -.01, tide);
  sand = mix(sand, sand * vec3(.84, .815, .79), wet * .85);
  sand = mix(sand, vec3(.7, .74, .74), film * .42);

  // Water deepens offshore, over bars that run with the beach.
  float depth = max(0., d + (fbm(vec2(q.x * 4., q.y * 1.6) + 4.) - .5) * .16);
  vec3 sea = mix(vec3(.74, .81, .73), vec3(.47, .71, .69), smoothstep(0., .1, depth));
  sea = mix(sea, vec3(.2, .5, .56), smoothstep(.07, .3, depth));
  sea = mix(sea, vec3(.075, .31, .41), smoothstep(.24, .62, depth));
  float swell = d * 40. + fbm(q * vec2(2.4, 3.)) * 9. - time * .55;
  float face = sin(swell);
  sea *= 1. + .085 * face * smoothstep(.02, .12, d);
  float chop = fbm(q * vec2(52., 30.) + vec2(time * .1, 0.));
  float chopEast = fbm(q * vec2(52., 30.) + vec2(time * .1 + .4, .12));
  sea *= 1. + (chop - chopEast) * .85;
  sea += .16 * smoothstep(.68, .84, fbm(q * vec2(95., 70.) + time * .12)) * smoothstep(.04, .2, d);

  // Foam: breakers in broken rows, lace behind them, and the swash line.
  vec2 warp = q * 26. + vec2(fbm(q * 9.), fbm(q * 9. + 5.)) * 5.;
  float lace = 1. - abs(noise(warp) * 2. - 1.);
  lace = max(lace, 1. - abs(noise(warp * 2.1 + 7.) * 2. - 1.) * 1.08);
  lace = max(lace, 1. - abs(noise(warp * 4.3 + 2.) * 2. - 1.) * 1.16);
  float froth = fbm(q * 58.);
  float row = floor((swell + 1.57) / 6.283);
  float broken = smoothstep(.42, .6, strip(vec2(q.y * 2.6, row * 3.7)));
  float crest = smoothstep(.45, 1., face) * broken * smoothstep(.012, .05, d) * smoothstep(.42, .16, d);
  float trail = smoothstep(-.9, .8, sin(swell + 1.1)) * broken * smoothstep(0., .03, d) * smoothstep(.36, .08, d);
  float foam = crest * smoothstep(.3, .56, froth + crest * .24);
  foam = max(foam, trail * smoothstep(.82, .97, lace + froth * .08) * .72);
  float lip = .006 + .02 * smoothstep(.35, .7, fbm(vec2(q.y * 6., 2.)));
  foam = max(foam, smoothstep(lip, lip * .3, abs(wash - lip * .5)) * smoothstep(.34, .52, froth + .1));
  foam = max(foam, smoothstep(.075, .0, wash) * step(0., wash) * smoothstep(.84, .97, lace) * .85);

  vec3 c = mix(sand, sea, smoothstep(-.004, .02, wash) * mix(.66, 1., smoothstep(.0, .08, wash)));
  c *= 1. - .12 * smoothstep(.0, -.012, wash) * smoothstep(-.024, -.006, wash); // the lip of the foam casts a line
  c = mix(c, vec3(.975, .98, .97) * (.9 + froth * .16), clamp(foam, 0., 1.) * .94);

  // Thin cloud shadow, warm afternoon light, then mist as the camera climbs out.
  c *= 1. - .085 * smoothstep(.5, .72, fbm(q * .9 + vec2(time * .004, 11.)));
  c *= vec3(1.02, 1., .975);
  float mist = smoothstep(1.25 - ground.y * 1.5, 2.1 - ground.y * 1.5, px.y / res.y + fbm(q * 2.6 + 40.) * .55);
  c = mix(c, vec3(.937, .945, .95), mist * step(.001, ground.y));
  colour = vec4(c, 1.);
}`;

function compile(gl, type, source) {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  return shader;
}

function link(gl, fragment) {
  const program = gl.createProgram();
  gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, VERTEX));
  gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, fragment));
  gl.linkProgram(program);
  if (gl.getProgramParameter(program, gl.LINK_STATUS)) return program;
  console.warn('Coast shader:', gl.getProgramInfoLog(program));
  return null;
}

function bakeNoise(gl, side) {
  const program = link(gl, BAKE);
  if (!program) return false;
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texStorage2D(gl.TEXTURE_2D, Math.log2(side) + 1, gl.RGBA8, side, side);
  const frame = gl.createFramebuffer();
  gl.bindFramebuffer(gl.FRAMEBUFFER, frame);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, gl.getParameter(gl.TEXTURE_BINDING_2D), 0);
  gl.viewport(0, 0, side, side);
  gl.useProgram(program);
  gl.uniform1f(gl.getUniformLocation(program, 'side'), side);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  gl.deleteFramebuffer(frame);
  gl.deleteProgram(program);
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  return true;
}

export function createCoast(canvas) {
  const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'low-power' });
  if (!gl || !bakeNoise(gl, 1024)) return null;
  const program = link(gl, FRAGMENT);
  if (!program) return null;
  gl.useProgram(program);
  const at = Object.fromEntries(['res', 'ratio', 'ground', 'time', 'shore'].map((n) => [n, gl.getUniformLocation(program, n)]));
  return {
    /** quality under 1 trades sharpness for speed on slow GPUs. */
    resize(width, height, quality = 1) {
      const ratio = Math.min(window.devicePixelRatio || 1, width < 768 ? 1.5 : 1) * quality;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      gl.viewport(0, 0, canvas.width, canvas.height);
      const { base, sway } = shoreLayout(width);
      gl.uniform2f(at.res, width, height);
      gl.uniform1f(at.ratio, ratio);
      gl.uniform2f(at.shore, base, sway);
    },
    draw(groundY, haze, time) {
      gl.uniform2f(at.ground, groundY, haze);
      gl.uniform1f(at.time, time);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    /** Browsers allow few live contexts, so give this one back. */
    destroy: () => gl.getExtension('WEBGL_lose_context')?.loseContext(),
  };
}
