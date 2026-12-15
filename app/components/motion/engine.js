// One scroll engine for the whole site.
//
// Native scrolling is never intercepted. Scenes measure themselves once per
// layout change, then a single rAF loop eases each scene toward the real scroll
// position and writes transform and opacity only. The loop sleeps when idle.

const EASE = {
  linear: (t) => t,
  in: (t) => t * t * t,
  out: (t) => 1 - (1 - t) ** 3,
  io: (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2),
  back: (t) => 1 + 2.4 * (t - 1) ** 3 + 1.4 * (t - 1) ** 2,
};

export const clamp = (v, lo = 0, hi = 1) => (v < lo ? lo : v > hi ? hi : v);
export const lerp = (a, b, t) => a + (b - a) * t;
/** Remap v from [a, b] to 0..1, clamped. */
export const span = (v, a, b) => clamp((v - a) / (b - a || 1));

const DEFAULTS = { x: 0, y: 0, z: 0, s: 1, r: 0, rx: 0, ry: 0, o: 1 };
const PROPS = Object.keys(DEFAULTS);

/** Fill gaps so every keyframe carries every property. */
export function compileKeys(keys) {
  let previous = DEFAULTS;
  return [...keys]
    .sort((a, b) => a[0] - b[0])
    .map(([at, values]) => {
      const full = { ...previous, e: 'linear', ...values };
      previous = full;
      return { at, ...full };
    });
}

export function sampleKeys(track, p) {
  if (p <= track[0].at) return track[0];
  const end = track[track.length - 1];
  if (p >= end.at) return end;
  let i = 1;
  while (track[i].at < p) i += 1;
  const a = track[i - 1];
  const b = track[i];
  const t = (EASE[b.e] || EASE.linear)((p - a.at) / (b.at - a.at || 1));
  const out = {};
  for (const k of PROPS) out[k] = a[k] === b[k] ? a[k] : lerp(a[k], b[k], t);
  return out;
}

/** x is % of stage width, y is % of stage height, z is px, rotations are degrees. */
export function toTransform(v, w, h) {
  const spin = `${v.rx ? ` rotateX(${v.rx.toFixed(2)}deg)` : ''}${v.ry ? ` rotateY(${v.ry.toFixed(2)}deg)` : ''}`;
  return `translate3d(${((v.x * w) / 100).toFixed(1)}px, ${((v.y * h) / 100).toFixed(1)}px, ${v.z.toFixed(1)}px)${spin} rotate(${v.r.toFixed(2)}deg) scale(${v.s.toFixed(4)})`;
}

export function prefersReducedMotion() {
  return typeof window !== 'undefined' && (
    document.documentElement.dataset.motion === 'off' ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

const scenes = new Set();
const tickers = new Set();
let frame = 0;
let lastTime = 0;
let measureNeeded = true;
let bodyObserver;

function wake() {
  if (!frame) {
    lastTime = 0;
    frame = window.requestAnimationFrame(loop);
  }
}

function remeasure() {
  measureNeeded = true;
  wake();
}

// A scene whose element left the page (a client-side navigation, say) is
// dropped before anything reads it or calls its onProgress.
function dropDisconnected() {
  for (const scene of scenes) if (!scene.el.isConnected) scenes.delete(scene);
}

function measure() {
  measureNeeded = false;
  const scroll = window.scrollY;
  for (const scene of scenes) {
    const rect = scene.el.getBoundingClientRect();
    scene.top = rect.top + scroll;
    scene.height = rect.height;
    const stage = scene.stage || scene.el;
    scene.w = stage.clientWidth;
    scene.h = stage.clientHeight;
    scene.narrow = window.matchMedia(scene.narrowWhen).matches;
  }
}

function targetProgress(scene, scroll, vh) {
  if (scene.mode === 'pin') {
    // The stage is sticky, so travel is the part of the scene taller than it.
    return clamp((scroll - scene.top) / Math.max(1, scene.height - scene.h));
  }
  return clamp((scroll + vh - scene.top) / Math.max(1, scene.height + vh));
}

function paint(scene) {
  for (const piece of scene.pieces) {
    const track = scene.narrow && piece.narrowTrack ? piece.narrowTrack : piece.track;
    const v = sampleKeys(track, scene.p);
    piece.el.style.transform = toTransform(v, scene.w, scene.h);
    piece.el.style.opacity = v.o >= 0.999 ? '1' : v.o.toFixed(3);
  }
  scene.onProgress?.(scene.p, scene);
}

function loop(time) {
  frame = 0;
  const dt = lastTime ? Math.min(0.05, (time - lastTime) / 1000) : 1 / 60;
  lastTime = time;
  dropDisconnected();
  if (measureNeeded) {
    measure();
    for (const scene of scenes) scene.dirty = true;
  }

  const scroll = window.scrollY;
  const vh = window.innerHeight;
  let busy = false;

  for (const scene of scenes) {
    const near = scroll + vh * 1.25 > scene.top && scroll - vh * 0.25 < scene.top + scene.height;
    if (near !== scene.near) {
      scene.near = near;
      scene.el.toggleAttribute('data-near', near);
    }
    const target = targetProgress(scene, scroll, vh);
    // Jump straight there when off screen or on the first paint.
    const next = !near || scene.p === undefined
      ? target
      : lerp(scene.p, target, 1 - Math.exp(-dt * scene.damping));
    const settled = Math.abs(next - target) < 0.0002;
    const p = settled ? target : next;
    if (p !== scene.p || scene.dirty) {
      scene.p = p;
      scene.dirty = false;
      paint(scene);
    }
    if (near && !settled) busy = true;
  }

  for (const tick of tickers) if (tick(dt, scroll, vh)) busy = true;
  if (busy) frame = window.requestAnimationFrame(loop);
}

function connect() {
  if (bodyObserver) return;
  window.addEventListener('scroll', wake, { passive: true });
  window.addEventListener('resize', remeasure, { passive: true });
  // Late images, fonts and opened accordions move everything below them.
  bodyObserver = new ResizeObserver(remeasure);
  bodyObserver.observe(document.body);
}

function disconnectIfIdle() {
  if (scenes.size || tickers.size || !bodyObserver) return;
  window.removeEventListener('scroll', wake);
  window.removeEventListener('resize', remeasure);
  bodyObserver.disconnect();
  bodyObserver = undefined;
}

/** Register a scene. Returns an unsubscribe function. */
export function addScene(scene) {
  scene.damping ??= 11;
  scenes.add(scene);
  connect();
  remeasure();
  return () => {
    scenes.delete(scene);
    disconnectIfIdle();
  };
}

/** Run fn(dt, scrollY, vh) inside the shared loop. Return true to keep it awake. */
export function addTicker(fn) {
  tickers.add(fn);
  connect();
  wake();
  return () => {
    tickers.delete(fn);
    disconnectIfIdle();
  };
}

export { wake as wakeEngine };
