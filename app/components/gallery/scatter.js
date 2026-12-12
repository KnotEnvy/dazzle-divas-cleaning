/**
 * Deterministic tabletop layout seeded from each item's stable `id`.
 * Never uses Math.random() so SSR and client hydration match byte-for-byte.
 *
 * Produces an authentic scattered-table composition (varied positive/negative
 * angles, one near-straight anchor print, 10-25% natural overlaps, and 1-2 prints
 * gently clipped by the tabletop boundary with zero page overflow).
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
  const next = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return [next / 4294967296, next];
}

function round2(value) {
  return Math.round(value * 100) / 100;
}

// Curated art-directed anchor zones for Desktop (>=1024px) on a 640px-tall tabletop.
// Card width is ~20-21% of tabletop width; negative left or >80% left lets edge prints
// hang gently over the tabletop frame (clipped by tabletop overflow-hidden).
const DESKTOP_ZONES = [
  { left: 19.5, top: 4.5, rot: 0.8, z: 9, anchor: true },   // 0: Hero hospitality anchor (near-straight)
  { left: 38.8, top: 8.5, rot: -5.4, z: 8, anchor: false }, // 1: Prominent before/after pair
  { left: -2.0, top: 9.5, rot: 6.4, z: 4, anchor: false },  // 2: Left tabletop overhang
  { left: 81.2, top: 4.5, rot: -6.9, z: 5, anchor: false }, // 3: Right tabletop overhang
  { left: 58.5, top: 12.0, rot: 5.1, z: 6, anchor: false }, // 4: Mid-right overlapping sink & primary
  { left: 8.5, top: 50.0, rot: -7.2, z: 7, anchor: false }, // 5: Lower-left overlapping stairs & anchor
  { left: 32.0, top: 48.0, rot: 4.5, z: 6, anchor: false }, // 6: Lower-center overlapping anchor & sink
  { left: 69.5, top: 50.5, rot: -4.1, z: 8, anchor: false },// 7: Lower-right overlapping kitchen & primary
];

// Curated art-directed anchor zones for Tablet (768px-1023px) on a 780px-tall tabletop.
// Card width is ~28% of tabletop width.
const TABLET_ZONES = [
  { left: 32.0, top: 3.5, rot: 0.9, z: 9, anchor: true },   // 0: Anchor
  { left: 59.5, top: 8.5, rot: -5.4, z: 8, anchor: false }, // 1: Prominent before/after
  { left: -2.8, top: 7.5, rot: 6.2, z: 5, anchor: false },  // 2: Left overhang
  { left: 74.5, top: 34.5, rot: -6.8, z: 6, anchor: false },// 3: Right overhang
  { left: 7.5, top: 34.0, rot: 5.2, z: 7, anchor: false },  // 4: Mid-left
  { left: 38.5, top: 37.0, rot: -4.6, z: 6, anchor: false },// 5: Center
  { left: 15.0, top: 63.0, rot: 4.4, z: 8, anchor: false }, // 6: Lower-left
  { left: 51.0, top: 64.0, rot: -5.8, z: 7, anchor: false },// 7: Lower-right
];

function getOverflowZone(index, isTablet) {
  const cols = isTablet ? 3 : 4;
  const extraIndex = index - 8;
  const row = Math.floor(extraIndex / cols);
  const col = extraIndex % cols;
  const stepX = isTablet ? 30 : 23;
  const baseLeft = 4 + col * stepX;
  const baseTop = (isTablet ? 90 : 88) + row * 36;
  const sign = index % 2 === 0 ? 1 : -1;
  return {
    left: baseLeft,
    top: baseTop,
    rot: sign * (3.2 + (index % 4) * 1.1),
    z: 4 + (index % 5),
    anchor: false,
  };
}

/**
 * Returns deterministic tabletop coordinates, rotation, z-layer, and mobile stack
 * peek values seeded strictly from `item.id`.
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

  const dZone =
    index < DESKTOP_ZONES.length
      ? DESKTOP_ZONES[index]
      : getOverflowZone(index, false);
  const tZone =
    index < TABLET_ZONES.length
      ? TABLET_ZONES[index]
      : getOverflowZone(index, true);

  // Subtle deterministic micro-jitter seeded from id so reordering/adding items stays organic
  const jitterX = (u1 * 2 - 1) * 1.1;
  const jitterY = (u2 * 2 - 1) * 1.2;
  const jitterRot = dZone.anchor ? (u3 * 2 - 1) * 0.25 : (u3 * 2 - 1) * 0.65;

  const desktopRotation = round2(dZone.rot + jitterRot);
  const tabletRotation = round2(tZone.rot + jitterRot);

  // Mobile stack peek values for cards resting behind the top card
  const stackSign = index % 2 === 0 ? 1 : -1;
  const stackRotation = round2(stackSign * (2.6 + u4 * 2.8));
  const stackOffsetX = round2((u1 * 2 - 1) * 7);

  return {
    desktop: {
      left: round2(dZone.left + (dZone.left < 0 || dZone.left > 78 ? 0 : jitterX)),
      top: round2(dZone.top + jitterY),
      rotation: desktopRotation,
      zIndex: dZone.z,
    },
    tablet: {
      left: round2(tZone.left + (tZone.left < 0 || tZone.left > 72 ? 0 : jitterX)),
      top: round2(tZone.top + jitterY),
      rotation: tabletRotation,
      zIndex: tZone.z,
    },
    rotation: desktopRotation,
    stackRotation,
    stackOffsetX,
  };
}

/**
 * Computes responsive tabletop height so added items beyond 8 never clip vertically.
 */
export function getTabletopHeights(count) {
  if (count <= 4) {
    return { tablet: 440, desktop: 390 };
  }
  const extraDesktopRows = count > 8 ? Math.ceil((count - 8) / 4) : 0;
  const extraTabletRows = count > 8 ? Math.ceil((count - 8) / 3) : 0;
  return {
    tablet: 790 + extraTabletRows * 270,
    desktop: 650 + extraDesktopRows * 280,
  };
}
