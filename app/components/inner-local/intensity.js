// Inner pages are shared by both site versions. Full Flight turns the same
// keyframes up instead of shipping a second copy of each component.
export const FLIGHT = process.env.NEXT_PUBLIC_SITE_VERSION === 'flight';

const GAIN = FLIGHT ? 1.6 : 1;

/** Scale travel, rotation and zoom away from the finished layout. Opacity is untouched. */
export function boost(keys) {
  if (GAIN === 1) return keys;
  return keys.map(([at, v]) => {
    const out = { ...v };
    for (const k of ['x', 'y', 'r', 'rx', 'ry']) if (k in v) out[k] = v[k] * GAIN;
    if ('s' in v) out.s = 1 + (v.s - 1) * GAIN;
    return [at, out];
  });
}
