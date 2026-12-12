/**
 * Deterministic tabletop layout, hand partitioning, and handwriting variation
 * seeded strictly from each item's stable `id`. Never uses Math.random() so SSR
 * and client hydration match byte-for-byte.
 *
 * Composition & non-covering caption invariant:
 * - Prints overlap organically around photo edges and corners, while EVERY print's
 *   bottom caption chin stays uncovered across all hands at 768px, 1024px, 1280px,
 *   and 1366px+ viewports.
 * - Z-layers decrease strictly from upper rows to lower rows (and from higher
 *   staggered prints to adjacent lower prints), so an upper print may tuck over
 *   the top photo margin of a lower print without any lower print covering an
 *   upper print's bottom caption.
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

// Desktop (>=1024px) 9-print spread on an 820px-tall tabletop.
// Upper wave: 5 prints alternating high (top ~2.8%, z 13-14) and mid (top ~17.5%, z 9-10).
// Lower row: 4 prints evenly spread (top ~57-59%, z 5-7), strictly beneath upper row.
const DESKTOP_ZONES_9 = [
  { left: 21.0, top: 2.8, rot: 1.0, z: 14, anchor: true },   // 0: Hero anchor (upper center-left)
  { left: 40.4, top: 17.8, rot: -4.2, z: 10, anchor: false }, // 1: Center (before/after pair / portrait)
  { left: 2.0, top: 17.2, rot: -4.8, z: 9, anchor: false },  // 2: Upper-left
  { left: 59.6, top: 2.8, rot: 4.2, z: 13, anchor: false },  // 3: Upper center-right
  { left: 78.2, top: 18.0, rot: 4.8, z: 9, anchor: false },  // 4: Upper-right
  { left: 5.0, top: 57.5, rot: -4.5, z: 6, anchor: false },  // 5: Lower-left
  { left: 28.8, top: 59.0, rot: 3.8, z: 5, anchor: false },  // 6: Lower center-left
  { left: 52.6, top: 56.8, rot: -3.9, z: 7, anchor: false }, // 7: Lower center-right
  { left: 75.8, top: 58.5, rot: 4.4, z: 5, anchor: false },  // 8: Lower-right
];

// Desktop (>=1024px) 8-print spread on the same 820px-tall tabletop (4 upper + 4 lower)
// so dealing from a 9-print hand to an 8-print hand keeps tabletop height stable with zero gap.
const DESKTOP_ZONES_8 = [
  { left: 27.5, top: 4.5, rot: 1.0, z: 14, anchor: true },   // 0: Upper center-left anchor
  { left: 51.8, top: 10.5, rot: -4.4, z: 11, anchor: false }, // 1: Upper center-right
  { left: 3.2, top: 9.5, rot: -5.0, z: 10, anchor: false },  // 2: Upper-left
  { left: 75.5, top: 5.2, rot: 5.0, z: 12, anchor: false },  // 3: Upper-right
  { left: 5.5, top: 54.0, rot: 4.2, z: 7, anchor: false },   // 4: Lower-left
  { left: 29.5, top: 56.5, rot: -4.0, z: 6, anchor: false }, // 5: Lower center-left
  { left: 53.2, top: 53.5, rot: 3.9, z: 7, anchor: false },  // 6: Lower center-right
  { left: 75.6, top: 56.0, rot: -4.6, z: 5, anchor: false }, // 7: Lower-right
];

// Tablet (768px-1023px) 9-print spread on a 960px-tall tabletop (3 rows of 3).
// Z-order steps down row by row (11-13 -> 8-10 -> 5-7) so captions never get covered.
const TABLET_ZONES_9 = [
  { left: 36.2, top: 2.8, rot: 1.0, z: 13, anchor: true },   // 0: Top-center anchor
  { left: 67.5, top: 5.2, rot: 4.8, z: 11, anchor: false },  // 1: Top-right
  { left: 4.5, top: 5.0, rot: -4.8, z: 12, anchor: false },  // 2: Top-left
  { left: 67.8, top: 35.5, rot: -4.5, z: 8, anchor: false }, // 3: Mid-right
  { left: 4.2, top: 34.5, rot: 4.4, z: 9, anchor: false },   // 4: Mid-left
  { left: 36.0, top: 36.2, rot: -3.6, z: 10, anchor: false },// 5: Mid-center
  { left: 4.8, top: 66.5, rot: -4.2, z: 6, anchor: false },  // 6: Bottom-left
  { left: 36.4, top: 67.8, rot: 3.9, z: 7, anchor: false },  // 7: Bottom-center
  { left: 67.4, top: 66.0, rot: 4.6, z: 5, anchor: false },  // 8: Bottom-right
];

// Tablet (768px-1023px) 8-print spread on the same 960px-tall tabletop (3 top, 2 mid, 3 bottom).
const TABLET_ZONES_8 = [
  { left: 36.2, top: 3.0, rot: 1.0, z: 13, anchor: true },   // 0: Top-center anchor
  { left: 67.5, top: 5.5, rot: 4.8, z: 11, anchor: false },  // 1: Top-right
  { left: 4.5, top: 5.0, rot: -4.8, z: 12, anchor: false },  // 2: Top-left
  { left: 18.0, top: 35.5, rot: 4.2, z: 9, anchor: false },  // 3: Mid-left
  { left: 53.5, top: 36.0, rot: -4.1, z: 8, anchor: false }, // 4: Mid-right
  { left: 4.8, top: 66.5, rot: -4.4, z: 6, anchor: false },  // 5: Bottom-left
  { left: 36.4, top: 67.5, rot: 3.8, z: 7, anchor: false },  // 6: Bottom-center
  { left: 67.4, top: 66.0, rot: 4.6, z: 5, anchor: false },  // 7: Bottom-right
];

function getOverflowZone(index, isTablet) {
  const cols = isTablet ? 3 : 4;
  const extraIndex = index - 9;
  const row = Math.floor(extraIndex / cols);
  const col = extraIndex % cols;
  const stepX = isTablet ? 31 : 23;
  const baseLeft = 4 + col * stepX;
  const baseTop = (isTablet ? 96 : 94) + row * 34;
  const sign = index % 2 === 0 ? 1 : -1;
  return {
    left: baseLeft,
    top: baseTop,
    rot: sign * (3.2 + (index % 4) * 0.8),
    z: Math.max(2, 5 - row),
    anchor: false,
  };
}

/**
 * Splits a flat gallery array into balanced desktop/tablet hands (default 8–9 prints per hand).
 * For 43 items this yields 5 hands of 9, 9, 9, 8, 8 prints so Hand 1 always opens with
 * the 9 strongest heroes and no hand feels sparse.
 *
 * @param {Array} items
 * @param {number} targetHandSize
 */
export function buildGalleryHands(items, targetHandSize = 9) {
  if (!Array.isArray(items) || items.length === 0) return [];
  if (items.length <= targetHandSize + 1) {
    return [
      items.map((item, globalIndex) => ({
        item,
        globalIndex,
        slotIndex: globalIndex,
        scatter: getPolaroidScatter(item.id, globalIndex, items.length),
      })),
    ];
  }

  const numHands = Math.ceil(items.length / targetHandSize);
  const baseSize = Math.floor(items.length / numHands);
  const remainder = items.length % numHands;

  const hands = [];
  let cursor = 0;

  for (let h = 0; h < numHands; h += 1) {
    const size = baseSize + (h < remainder ? 1 : 0);
    const slice = [];
    for (let slotIndex = 0; slotIndex < size; slotIndex += 1) {
      const globalIndex = cursor + slotIndex;
      const item = items[globalIndex];
      slice.push({
        item,
        globalIndex,
        slotIndex,
        scatter: getPolaroidScatter(item.id, slotIndex, size),
      });
    }
    hands.push(slice);
    cursor += size;
  }

  return hands;
}

/**
 * Returns deterministic tabletop coordinates, rotation, z-layer, picked-up hand tilt,
 * and caption handwriting micro-variations (±1.5deg, ±2px).
 *
 * @param {string} id
 * @param {number} index
 * @param {number} handSize
 */
export function getPolaroidScatter(id, index = 0, handSize = 9) {
  const seed0 = hashString(id);
  const [u1, seed1] = nextUnit(seed0);
  const [u2, seed2] = nextUnit(seed1);
  const [u3, seed3] = nextUnit(seed2);
  const [u4, seed4] = nextUnit(seed3);
  const [u5] = nextUnit(seed4);

  const desktopZones = handSize <= 8 ? DESKTOP_ZONES_8 : DESKTOP_ZONES_9;
  const tabletZones = handSize <= 8 ? TABLET_ZONES_8 : TABLET_ZONES_9;

  const dZone =
    index < desktopZones.length
      ? desktopZones[index]
      : getOverflowZone(index, false);
  const tZone =
    index < tabletZones.length
      ? tabletZones[index]
      : getOverflowZone(index, true);

  // Subtle deterministic micro-jitter seeded from id (skip X jitter on outer edges to protect margins)
  const jitterX = (u1 * 2 - 1) * 0.7;
  const jitterY = (u2 * 2 - 1) * 0.8;
  const jitterRot = dZone.anchor ? (u3 * 2 - 1) * 0.25 : (u3 * 2 - 1) * 0.5;

  const desktopRotation = round2(dZone.rot + jitterRot);
  const tabletRotation = round2(tZone.rot + jitterRot);

  // Picked-up modal holds a natural 1.05-1.5deg hand tilt matching the print's lean direction
  const modalTiltSign = desktopRotation >= 0 ? 1 : -1;
  const modalRotation = round2(modalTiltSign * (1.05 + u4 * 0.45));

  // Deterministic handwriting baseline variation: ±1.5deg rotation, ±2px size delta
  const captionRotation = round2((u4 * 2 - 1) * 1.5);
  const captionSizeDelta = Math.round((u5 * 2 - 1) * 2);

  return {
    desktop: {
      left: round2(dZone.left + (dZone.left < 6 || dZone.left > 72 ? 0 : jitterX)),
      top: round2(dZone.top + jitterY),
      rotation: desktopRotation,
      zIndex: dZone.z,
    },
    tablet: {
      left: round2(tZone.left + (tZone.left < 6 || tZone.left > 64 ? 0 : jitterX)),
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
 * Computes responsive tabletop height for a hand of `count` prints.
 * Keeps 8- and 9-print hands at the same height so dealing never jumps vertically.
 */
export function getTabletopHeights(count) {
  if (count <= 4) {
    return { tablet: 440, desktop: 410 };
  }
  const extraDesktopRows = count > 9 ? Math.ceil((count - 9) / 4) : 0;
  const extraTabletRows = count > 9 ? Math.ceil((count - 9) / 3) : 0;
  return {
    tablet: 960 + extraTabletRows * 290,
    desktop: 820 + extraDesktopRows * 280,
  };
}
