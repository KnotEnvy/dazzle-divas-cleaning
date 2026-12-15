// One dial for the inner pages. Golden keeps every move small. Flight runs the
// same keyframes with more travel and a few extra pieces, so no component forks.
export const FLIGHT = process.env.NEXT_PUBLIC_SITE_VERSION === 'flight';

const TRAVEL = FLIGHT ? 1.8 : 1;
const SCALE = FLIGHT ? 1.6 : 1;

/**
 * Turn keyframes up for flight. Offsets (x, y, z, r, rx, ry) grow with TRAVEL and
 * scale grows away from 1. Opacity, easing and timing stay as authored.
 */
export function tune(keys) {
  if (!FLIGHT) return keys;
  return keys.map(([at, values]) => [at, Object.fromEntries(Object.entries(values).map(([prop, value]) => {
    if (prop === 's') return [prop, Math.max(0.1, 1 + (value - 1) * SCALE)];
    return ['x', 'y', 'z', 'r', 'rx', 'ry'].includes(prop) ? [prop, value * TRAVEL] : [prop, value];
  }))]);
}

/** Pick a value for the version being built. */
export const perVersion = (golden, flight) => (FLIGHT ? flight : golden);
