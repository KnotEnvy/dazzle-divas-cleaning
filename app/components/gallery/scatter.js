/**
 * Deterministic scatter layout seeded purely from each item's stable `id`.
 * Never uses Math.random() so SSR and client hydration match byte-for-byte.
 */

function hashString(str) {
  let hash = 2166136261;
  const input = String(str ?? '');
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function nextUnit(seed) {
  // Pure LCG step producing a repeatable [0, 1) float and next seed.
  const next = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return [next / 4294967296, next];
}

function round2(value) {
  return Math.round(value * 100) / 100;
}

/**
 * Returns deterministic rotation and gentle pixel offsets for a polaroid print.
 * Bounds are intentionally conservative so tilted prints feel hand-scattered
 * without clipping or causing horizontal overflow at 768px or 1366px.
 *
 * @param {string} id
 * @param {number} index
 */
export function getPolaroidScatter(id, index = 0) {
  const seed0 = hashString(id);
  const [u1, seed1] = nextUnit(seed0);
  const [u2, seed2] = nextUnit(seed1);
  const [u3, seed3] = nextUnit(seed2);
  const [u4] = nextUnit(seed3);

  // Alternate lean direction gently while keeping magnitude varied (2.2deg..6.2deg)
  // so no print looks accidentally crooked at ~0.5deg.
  const sign = (index + (seed0 & 1)) % 2 === 0 ? 1 : -1;
  const magnitude = 2.2 + u1 * 3.8;
  const rotation = round2(sign * magnitude);

  // Subtle organic nudge inside the grid cell (bounded <= 8px X, <= 12px Y)
  const offsetX = round2((u2 * 2 - 1) * 7);
  const waveY = index % 2 === 0 ? -4 : 6;
  const offsetY = round2(waveY + (u3 * 2 - 1) * 6);

  // Mobile stack peek values for cards resting behind the top card
  const stackRotation = round2((sign * -1) * (2.4 + u4 * 2.8));
  const stackOffsetX = round2((u2 * 2 - 1) * 8);

  return {
    rotation,
    offsetX,
    offsetY,
    stackRotation,
    stackOffsetX,
  };
}
