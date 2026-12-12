/**
 * Polaroid gallery dataset for Dazzle Divas Cleaning.
 *
 * Item shape:
 * {
 *   id: string,                                                     // Unique stable slug (seeds scatter)
 *   after: { src: string, alt: string, objectPosition?: string },   // Required "after" photo
 *   before?: { src: string, alt: string, objectPosition?: string } | null, // Optional matching "before" photo
 *   orientation?: 'landscape' | 'portrait',                         // Optional framing hint (portrait for vertical prints)
 *   caption: string,                                                // Cleaner's handwritten note on front chin
 *   checklist?: string[],                                           // Standard room-type turnover checklist (shown on no-before backs)
 *   note: {
 *     city: string | null,                                          // Volusia County city when verified, otherwise null
 *     room: string | null,                                          // Room or area photographed
 *     context?: string | null,                                      // Neutral turnover label (e.g. 'Volusia County turnover')
 *     duration: string | null,                                      // Job duration when verified, otherwise null
 *   },
 * }
 *
 * Ordering:
 * - Hand 1 (first 9 items): top turnover heroes (turnover-01..07, 09) plus the real before/after sink pair.
 * - Hands 2–5: remaining 32 new turnovers plus two standout legacy rooms (oceanfront stairs, coastal dining room),
 *   interleaved by room type so every hand shows a balanced mix of spaces.
 */

export const ROOM_CHECKLISTS = {
  Bedroom: [
    'Fresh linens fitted & duvet smoothed',
    'Pillows fluffed & throws staged',
    'Nightstands, lamps & sills dusted',
    'Mirrors & glass wiped streak-free',
    'Floors vacuumed & swept edge to edge',
  ],
  Kitchen: [
    'Counters & island wiped & sanitized',
    'Appliances & stainless polished dry',
    'Sink & faucet scrubbed & shined',
    'Cabinet fronts & pulls wiped down',
    'Floors swept & mopped clean',
  ],
  'Living Room': [
    'Sofa cushions, throws & pillows staged',
    'Tables, consoles & shutters dusted',
    'Glass doors & windows wiped clear',
    'Remotes & switches sanitized',
    'Floors & rugs vacuumed & mopped',
  ],
  Bathroom: [
    'Shower glass, tile & fixtures scrubbed',
    'Vanity, mirror & sink polished dry',
    'Toilet sanitized top to base',
    'Fresh towels folded & staged',
    'Tile floor swept & mopped dry',
  ],
};

const ROOM_SLUG = {
  Bedroom: 'bedroom',
  Kitchen: 'kitchen',
  'Living Room': 'living-room',
  Bathroom: 'bathroom',
};

function makeTurnoverItem({
  id,
  room,
  objectPosition,
  caption,
  alt,
  orientation = 'landscape',
}) {
  return {
    id,
    after: {
      src: `/images/gallery/${id}-${ROOM_SLUG[room]}.jpg`,
      alt,
      objectPosition,
    },
    before: null,
    orientation,
    caption,
    checklist: ROOM_CHECKLISTS[room],
    note: {
      city: null,
      room,
      context: 'Volusia County turnover',
      duration: null,
    },
  };
}

export const GALLERY_ITEMS = [
  // --- Hand 1 (9 prints): strongest turnover heroes + real before/after sink pair ---
  makeTurnoverItem({
    id: 'turnover-01',
    room: 'Bedroom',
    objectPosition: '50% 50%',
    caption: 'Towel swans, bed pulled tight',
    alt: 'Bedroom after a Dazzle Divas turnover: folded towel swans on a tightly made bed',
  }),
  {
    id: 'kitchen-sink-detail',
    after: {
      src: '/images/cleanSink_divas.jpg',
      alt: 'Chrome kitchen sink faucet plate polished to a mirror shine after a Dazzle Divas turnover clean',
      objectPosition: '50% 54%',
    },
    before: {
      src: '/images/dirtySink_divas.jpg',
      alt: 'Chrome kitchen sink faucet plate dull with hard-water film and streaks before cleaning',
      objectPosition: '50% 52%',
    },
    orientation: 'landscape',
    caption: 'Sink shined to a mirror',
    note: {
      city: null,
      room: 'Kitchen sink',
      context: 'Volusia County turnover',
      duration: null,
    },
  },
  makeTurnoverItem({
    id: 'turnover-03',
    room: 'Living Room',
    objectPosition: '35% 50%',
    caption: 'Ocean view, glass done',
    alt: 'Living room after a Dazzle Divas turnover: spotless floor-to-ceiling windows looking out to the ocean',
  }),
  makeTurnoverItem({
    id: 'turnover-02',
    room: 'Kitchen',
    objectPosition: '30% 50%',
    caption: 'Island wiped, orchid centered',
    alt: 'Kitchen after a Dazzle Divas turnover: wiped white island with a centered orchid and clean appliances',
  }),
  makeTurnoverItem({
    id: 'turnover-04',
    room: 'Bedroom',
    objectPosition: '40% 50%',
    caption: 'Towel art, ocean out front',
    alt: 'Bedroom after a Dazzle Divas turnover: folded towel art on a made bed facing oceanfront glass doors',
  }),
  makeTurnoverItem({
    id: 'turnover-06',
    room: 'Kitchen',
    objectPosition: '45% 50%',
    caption: 'Counters cleared, stainless polished',
    alt: 'Kitchen after a Dazzle Divas turnover: cleared counters, navy cabinetry, and polished stainless appliances',
  }),
  makeTurnoverItem({
    id: 'turnover-05',
    room: 'Bedroom',
    objectPosition: '55% 50%',
    caption: 'White linens, navy wall',
    alt: 'Bedroom after a Dazzle Divas turnover: crisp white linens staged against a navy accent wall',
  }),
  makeTurnoverItem({
    id: 'turnover-09',
    room: 'Bedroom',
    objectPosition: '40% 50%',
    caption: 'Navy throw, pillows staged',
    alt: 'Bedroom after a Dazzle Divas turnover: folded navy throw and staged pillows on a freshly made bed',
  }),
  makeTurnoverItem({
    id: 'turnover-07',
    room: 'Kitchen',
    objectPosition: '60% 50%',
    caption: 'Stainless shined, counters clear',
    alt: 'Kitchen after a Dazzle Divas turnover: shined stainless steel appliances and clear countertops',
  }),

  // --- Hand 2 (9 prints): includes portrait bathroom turnover-12 & oceanfront stairs ---
  makeTurnoverItem({
    id: 'turnover-14',
    room: 'Living Room',
    objectPosition: '65% 50%',
    caption: 'Throws folded, ocean view',
    alt: 'Living room after a Dazzle Divas turnover: folded throws on the seating overlooking an ocean view',
  }),
  makeTurnoverItem({
    id: 'turnover-12',
    room: 'Bathroom',
    objectPosition: '50% 40%',
    caption: 'Sink polished, towel folded',
    alt: 'Bathroom after a Dazzle Divas turnover: polished white sink, brass faucet, and folded white hand towel',
    orientation: 'portrait',
  }),
  makeTurnoverItem({
    id: 'turnover-10',
    room: 'Bedroom',
    objectPosition: '45% 50%',
    caption: 'Layered pillows, throw folded',
    alt: 'Bedroom after a Dazzle Divas turnover: layered pillows and neatly folded throw at the foot of the bed',
  }),
  makeTurnoverItem({
    id: 'turnover-29',
    room: 'Kitchen',
    objectPosition: '55% 50%',
    caption: 'Fridge wiped, counters clear',
    alt: 'Kitchen after a Dazzle Divas turnover: wiped refrigerator front and clear countertops',
  }),
  {
    id: 'oceanfront-stairs',
    after: {
      src: '/images/stairsOcean_divas.jpg',
      alt: 'Spotless oceanfront rental staircase looking through sunlit windows onto the deck and Atlantic shoreline',
      objectPosition: '50% 45%',
    },
    before: null,
    orientation: 'landscape',
    caption: 'Ocean view, windows done',
    checklist: [
      'Glass & sliding doors wiped clear',
      'Handrails & switches sanitized',
      'Stair treads vacuumed & wiped',
      'Baseboards & trim dusted',
      'Entryway checked for arrival',
    ],
    note: {
      city: null,
      room: 'Stairway & foyer',
      context: 'Volusia County turnover',
      duration: null,
    },
  },
  makeTurnoverItem({
    id: 'turnover-08',
    room: 'Living Room',
    objectPosition: '60% 50%',
    caption: 'Pillows fluffed, floors done',
    alt: 'Living room after a Dazzle Divas turnover: fluffed sofa pillows and freshly cleaned floors',
  }),
  makeTurnoverItem({
    id: 'turnover-11',
    room: 'Bedroom',
    objectPosition: '60% 50%',
    caption: 'Fresh duvet, navy pillows',
    alt: 'Bedroom after a Dazzle Divas turnover: smooth fresh duvet paired with staged navy pillows',
  }),
  makeTurnoverItem({
    id: 'turnover-16',
    room: 'Living Room',
    objectPosition: '60% 50%',
    caption: 'Pink pillows, sofa set',
    alt: 'Living room after a Dazzle Divas turnover: sofa neatly set with pink accent pillows',
  }),
  makeTurnoverItem({
    id: 'turnover-15',
    room: 'Bedroom',
    objectPosition: '45% 50%',
    caption: 'Quilt smooth, lamps on',
    alt: 'Bedroom after a Dazzle Divas turnover: smoothly pressed quilt with bedside lamps switched on',
  }),

  // --- Hand 3 (9 prints): ocean surf, modern bathroom, granite kitchen, glass dining room ---
  makeTurnoverItem({
    id: 'turnover-18',
    room: 'Living Room',
    objectPosition: '35% 50%',
    caption: 'Tile mopped, surf outside',
    alt: 'Living room after a Dazzle Divas turnover: freshly mopped tile floor with surf visible outside',
  }),
  makeTurnoverItem({
    id: 'turnover-13',
    room: 'Bathroom',
    objectPosition: '65% 50%',
    caption: 'Glass clear, tile scrubbed',
    alt: 'Bathroom after a Dazzle Divas turnover: clear glass shower enclosure and scrubbed tile floor and walls',
  }),
  makeTurnoverItem({
    id: 'turnover-22',
    room: 'Bedroom',
    objectPosition: '50% 50%',
    caption: 'Coral towels rolled and tied',
    alt: 'Bedroom after a Dazzle Divas turnover: rolled and tied coral towels arranged on the made bed',
  }),
  makeTurnoverItem({
    id: 'turnover-38',
    room: 'Kitchen',
    objectPosition: '45% 50%',
    caption: 'Granite polished, sink shining',
    alt: 'Kitchen after a Dazzle Divas turnover: polished granite countertops and shining sink',
  }),
  {
    id: 'glass-dining-room',
    after: {
      src: '/images/diningRoom_divas.jpg',
      alt: 'Streak-free glass dining table with woven coastal chairs staged beneath a beaded chandelier',
      objectPosition: '50% 52%',
    },
    before: null,
    orientation: 'landscape',
    caption: 'Glass table, no streaks',
    checklist: [
      'Glass tabletop polished streak-free',
      'Chairs dusted & evenly squared',
      'Shutters & ledges wiped down',
      'Chandelier checked for dust',
      'Rug & corners vacuumed',
    ],
    note: {
      city: null,
      room: 'Dining room',
      context: 'Volusia County turnover',
      duration: null,
    },
  },
  makeTurnoverItem({
    id: 'turnover-19',
    room: 'Living Room',
    objectPosition: '40% 50%',
    caption: 'Windows clear, pillows set',
    alt: 'Living room after a Dazzle Divas turnover: clear windows and evenly arranged sofa pillows',
  }),
  makeTurnoverItem({
    id: 'turnover-17',
    room: 'Bedroom',
    objectPosition: '60% 50%',
    caption: 'Throw draped, bed made',
    alt: 'Bedroom after a Dazzle Divas turnover: freshly made bed with a draped throw blanket',
  }),
  makeTurnoverItem({
    id: 'turnover-20',
    room: 'Living Room',
    objectPosition: '60% 50%',
    caption: 'Rug vacuumed, view wide open',
    alt: 'Living room after a Dazzle Divas turnover: freshly vacuumed rug facing wide-open windows',
  }),
  makeTurnoverItem({
    id: 'turnover-23',
    room: 'Bedroom',
    objectPosition: '50% 50%',
    caption: 'Blanket folded, welcome pillow out',
    alt: 'Bedroom after a Dazzle Divas turnover: folded blanket and welcome accent pillow staged on the bed',
  }),

  // --- Hand 4 (8 prints): glass coffee table, shower glass, coastal bedrooms & shutters ---
  makeTurnoverItem({
    id: 'turnover-26',
    room: 'Living Room',
    objectPosition: '20% 50%',
    caption: 'Glass table streak-free',
    alt: 'Living room after a Dazzle Divas turnover: streak-free glass coffee table in front of a blue sectional',
  }),
  makeTurnoverItem({
    id: 'turnover-32',
    room: 'Bathroom',
    objectPosition: '50% 50%',
    caption: 'Shower glass clear, towels fanned',
    alt: 'Bathroom after a Dazzle Divas turnover: spotless curved shower glass and fanned white towels',
  }),
  makeTurnoverItem({
    id: 'turnover-24',
    room: 'Bedroom',
    objectPosition: '50% 50%',
    caption: 'Quilt squared, anchor pillow',
    alt: 'Bedroom after a Dazzle Divas turnover: squared quilt topped with a coastal anchor pillow',
  }),
  makeTurnoverItem({
    id: 'turnover-21',
    room: 'Living Room',
    objectPosition: '30% 50%',
    caption: 'Pillows staged, tray set',
    alt: 'Living room after a Dazzle Divas turnover: staged pillows and neatly set coffee-table tray',
  }),
  makeTurnoverItem({
    id: 'turnover-35',
    room: 'Bedroom',
    objectPosition: '45% 50%',
    caption: 'Duvet smooth, palms outside',
    alt: 'Bedroom after a Dazzle Divas turnover: smooth duvet with palm trees visible through the window',
  }),
  makeTurnoverItem({
    id: 'turnover-27',
    room: 'Living Room',
    objectPosition: '55% 50%',
    caption: 'Shutters dusted, rug straight',
    alt: 'Living room after a Dazzle Divas turnover: dusted plantation shutters and straightened area rug',
  }),
  makeTurnoverItem({
    id: 'turnover-25',
    room: 'Bedroom',
    objectPosition: '55% 50%',
    caption: 'White quilt, one accent pillow',
    alt: 'Bedroom after a Dazzle Divas turnover: crisp white quilt styled with a single accent pillow',
  }),
  makeTurnoverItem({
    id: 'turnover-30',
    room: 'Bedroom',
    objectPosition: '40% 50%',
    caption: 'Bed made, shutters dusted',
    alt: 'Bedroom after a Dazzle Divas turnover: freshly made bed beside dusted window shutters',
  }),

  // --- Hand 5 (8 prints): hardwood floors, coastal views, tidy finishes ---
  makeTurnoverItem({
    id: 'turnover-28',
    room: 'Living Room',
    objectPosition: '60% 50%',
    caption: 'Hardwood shining, pillows lined up',
    alt: 'Living room after a Dazzle Divas turnover: shining hardwood floors and neatly lined-up sofa pillows',
  }),
  makeTurnoverItem({
    id: 'turnover-37',
    room: 'Bedroom',
    objectPosition: '55% 50%',
    caption: 'White quilt, ocean peeking',
    alt: 'Bedroom after a Dazzle Divas turnover: white quilt on a made bed with a glimpse of the ocean outside',
  }),
  makeTurnoverItem({
    id: 'turnover-34',
    room: 'Living Room',
    objectPosition: '60% 50%',
    caption: 'Cushions set, table styled',
    alt: 'Living room after a Dazzle Divas turnover: straightened sofa cushions and styled table',
  }),
  makeTurnoverItem({
    id: 'turnover-31',
    room: 'Bedroom',
    objectPosition: '45% 50%',
    caption: 'Pillows stacked, lamps on',
    alt: 'Bedroom after a Dazzle Divas turnover: neatly stacked pillows and lit bedside lamps',
  }),
  makeTurnoverItem({
    id: 'turnover-39',
    room: 'Living Room',
    objectPosition: '45% 50%',
    caption: 'Tray styled, sofa straightened',
    alt: 'Living room after a Dazzle Divas turnover: styled coffee-table tray and straightened sofa',
  }),
  makeTurnoverItem({
    id: 'turnover-33',
    room: 'Bedroom',
    objectPosition: '55% 50%',
    caption: 'Throw draped, floors swept',
    alt: 'Bedroom after a Dazzle Divas turnover: draped throw on a made bed and swept floors',
  }),
  makeTurnoverItem({
    id: 'turnover-36',
    room: 'Bedroom',
    objectPosition: '50% 50%',
    caption: 'Bed made, nightstands dusted',
    alt: 'Bedroom after a Dazzle Divas turnover: made bed flanked by freshly dusted nightstands',
  }),
  makeTurnoverItem({
    id: 'turnover-40',
    room: 'Bedroom',
    objectPosition: '50% 50%',
    caption: 'Towels rolled, blanket folded',
    alt: 'Bedroom after a Dazzle Divas turnover: rolled towels and folded blanket arranged on the bed',
  }),
];

export default GALLERY_ITEMS;
