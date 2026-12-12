/**
 * Deterministic tabletop layout and handwriting variation seeded strictly from
 * each item's stable `id`. Never uses Math.random() so SSR and client hydration
 * match byte-for-byte.
 *
 * Composition goals:
 * - Organic overlapping spread across a 720px desktop tabletop (balanced positive/
 *   negative tilts, one near-straight anchor print, no large holes in the bottom row).
 * - Edge prints may kiss/clip the tabletop's photo edge, while EVERY print's bottom
 *   caption stays safely >= 24px inside the tabletop boundaries at both 768px and 1366px.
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

// Desktop (>=1024px) zones on a 720px-tall tabletop.
// Left overhang uses a negative tilt so the top-left photo corner approaches the edge
// while the bottom-left caption swings inward (>= 24px inside). Right overhang uses a
// positive tilt for the same reason. Bottom row is evenly balanced with zero gap.
const DESKTOP_ZONES = [
  { left: 20.5, top: 4.5, rot: 0.9, z: 9, anchor: true },   // 0: Hero hospitality anchor (near-straight)
  { left: 40.5, top: 8.5, rot: -4.9, z: 8, anchor: false }, // 1: Prominent before/after pair
  { left: 2.2, top: 10.5, rot: -5.8, z: 5, anchor: false }, // 2: Left edge (photo grazes edge, caption >= 24px in)
  { left: 77.2, top: 10.5, rot: 6.2, z: 7, anchor: false }, // 3: Right edge (photo grazes edge, caption >= 24px in)
  { left: 58.2, top: 4.5, rot: 4.6, z: 6, anchor: false },  // 4: Upper-right-center bridging sink & primary
  { left: 10.5, top: 51.0, rot: -6.4, z: 7, anchor: false },// 5: Lower-left overlapping stairs & swans
  { left: 36.8, top: 52.5, rot: 4.1, z: 8, anchor: false }, // 6: Lower-center overlapping swans & sink
  { left: 62.5, top: 49.5, rot: -4.4, z: 7, anchor: false },// 7: Lower-right closing bottom gap smoothly
];

// Tablet (768px-1023px) zones on an 810px-tall tabletop (card width 200px ~= 27.8%).
// Every print's caption remains >= 24px inside the tabletop boundaries.
const TABLET_ZONES = [
  { left: 35.5, top: 3.5, rot: 0.9, z: 9, anchor: true },   // 0: Anchor
  { left: 63.5, top: 7.5, rot: -5.0, z: 8, anchor: false }, // 1: Before/after pair
  { left: 4.8, top: 7.0, rot: -5.4, z: 5, anchor: false },  // 2: Upper-left (caption >= 24px in)
  { left: 65.5, top: 36.5, rot: 5.6, z: 6, anchor: false }, // 3: Mid-right (caption >= 24px in)
  { left: 6.5, top: 35.0, rot: 5.1, z: 7, anchor: false },  // 4: Mid-left
  { left: 36.5, top: 37.5, rot: -4.4, z: 6, anchor: false },// 5: Center
  { left: 16.0, top: 64.5, rot: 4.2, z: 8, anchor: false }, // 6: Lower-left
  { left: 49.5, top: 65.0, rot: -5.4, z: 7, anchor: false },// 7: Lower-right
];

function getOverflowZone(index, isTablet) {
  const cols = isTablet ? 3 : 4;
  const extraIndex = index - 8;
  const row = Math.floor(extraIndex / cols);
  const col = extraIndex % cols;
  const stepX = isTablet ? 28 : 22;
  const baseLeft = 6 + col * stepX;
  const baseTop = (isTablet ? 92 : 90) + row * 36;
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
 * Returns deterministic tabletop coordinates, rotation, z-layer, picked-up hand tilt,
 * caption handwriting micro-variations (±1.5deg, ±2px), and mobile stack fan offsets.
 *
 * @param {string} id
 * @param {number} index
 */
export function getPolaroidScatter(id, index = 0) {
  const seed0 = hashString(id);
  const [u1, seed1] = nextUnit(seed0);
  const [u2, seed2] = nextUnit(seed1);
  const [u3, seed3] = nextUnit(seed2);
  const [u4, seed4] = nextUnit(seed3);
  const [u5] = nextUnit(seed4);

  const dZone =
    index < DESKTOP_ZONES.length
      ? DESKTOP_ZONES[index]
      : getOverflowZone(index, false);
  const tZone =
    index < TABLET_ZONES.length
      ? TABLET_ZONES[index]
      : getOverflowZone(index, true);

  // Subtle deterministic micro-jitter seeded from id (skip X jitter on edge prints to protect caption margin)
  const jitterX = (u1 * 2 - 1) * 0.9;
  const jitterY = (u2 * 2 - 1) * 1.1;
  const jitterRot = dZone.anchor ? (u3 * 2 - 1) * 0.25 : (u3 * 2 - 1) * 0.6;

  const desktopRotation = round2(dZone.rot + jitterRot);
  const tabletRotation = round2(tZone.rot + jitterRot);

  // Picked-up modal holds a natural 1.0-1.5deg hand tilt matching the print's lean direction
  const modalTiltSign = desktopRotation >= 0 ? 1 : -1;
  const modalRotation = round2(modalTiltSign * (1.05 + u4 * 0.45));

  // Deterministic handwriting baseline variation: ±1.5deg rotation, ±2px size delta
  const captionRotation = round2((u4 * 2 - 1) * 1.5);
  const captionSizeDelta = Math.round((u5 * 2 - 1) * 2);

  return {
    desktop: {
      left: round2(dZone.left + (dZone.left < 5 || dZone.left > 74 ? 0 : jitterX)),
      top: round2(dZone.top + jitterY),
      rotation: desktopRotation,
      zIndex: dZone.z,
    },
    tablet: {
      left: round2(tZone.left + (tZone.left < 8 || tZone.left > 62 ? 0 : jitterX)),
      top: round2(tZone.top + jitterY),
      rotation: tabletRotation,
      zIndex: tZone.z,
    },
    rotation: desktopRotation,
    modalRotation,
    captionRotation,
    captionSizeDelta,
  };
}

/**
 * Computes responsive tabletop height so added items beyond 8 never clip vertically.
 */
export function getTabletopHeights(count) {
  if (count <= 4) {
    return { tablet: 440, desktop: 410 };
  }
  const extraDesktopRows = count > 8 ? Math.ceil((count - 8) / 4) : 0;
  const extraTabletRows = count > 8 ? Math.ceil((count - 8) / 3) : 0;
  return {
    tablet: 810 + extraTabletRows * 270,
    desktop: 720 + extraDesktopRows * 280,
  };
}
