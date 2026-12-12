/**
 * Polaroid gallery dataset for Dazzle Divas Cleaning.
 *
 * Item shape:
 * {
 *   id: string,                                                     // Unique stable slug (seeds scatter)
 *   after: { src: string, alt: string, objectPosition?: string },   // Required "after" photo (<=2560px)
 *   before?: { src: string, alt: string, objectPosition?: string } | null, // Optional matching "before" photo
 *   caption: string,                                                // Cleaner's handwritten note on front chin
 *   checklist?: string[],                                           // Standard room-type turnover checklist (shown on no-before backs)
 *   note: {
 *     city: string | null,                                          // Volusia County city (e.g. 'Ormond Beach, FL')
 *     room: string | null,                                          // Room or area photographed
 *     duration: string | null,                                      // Time taken (e.g. '3 hrs turnover')
 *   },
 * }
 *
 * Adding a new job photo or before/after pair:
 * 1. Drop the optimized JPEG/WebP (<=2560px longest side) into public/images/.
 * 2. Append an object matching the shape above to GALLERY_ITEMS.
 * 3. Any null fields in `before` or `note` are omitted gracefully in the UI.
 */

export const GALLERY_ITEMS = [
  {
    id: 'beach-house-swans',
    after: {
      src: '/images/swans_divas.jpg',
      alt: 'Beach house guest bed staged with crisp pillows, folded white towel swans forming a heart, and welcome chocolates',
      objectPosition: '50% 50%',
    },
    before: null, // PLACEHOLDER: owner to add matching before photo when available
    caption: 'Towel swans, ready for check-in',
    checklist: [
      'Fresh linens fitted & pressed',
      'Pillows fluffed & staged',
      'Towel swans & welcome touch set',
      'Nightstands & lamps dusted',
      'Floors vacuumed edge to edge',
    ],
    note: {
      city: null, // PLACEHOLDER: owner to fill in Volusia County city
      room: 'Guest bedroom',
      duration: null, // PLACEHOLDER: owner to fill in job duration
    },
  },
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
    caption: 'Sink shined to a mirror',
    note: {
      city: null, // PLACEHOLDER: owner to fill in Volusia County city (e.g. 'Daytona Beach, FL')
      room: 'Kitchen sink',
      duration: null, // PLACEHOLDER: owner to fill in job duration (e.g. '2.5 hrs')
    },
  },
  {
    id: 'oceanfront-stairs',
    after: {
      src: '/images/stairsOcean_divas.jpg',
      alt: 'Spotless oceanfront rental staircase looking through sunlit windows onto the deck and Atlantic shoreline',
      objectPosition: '50% 45%',
    },
    before: null, // PLACEHOLDER: owner to add matching before photo when available
    caption: 'Ocean view, windows done',
    checklist: [
      'Glass & sliding doors wiped clear',
      'Handrails & switches sanitized',
      'Stair treads vacuumed & wiped',
      'Baseboards & trim dusted',
      'Entryway checked for arrival',
    ],
    note: {
      city: null, // PLACEHOLDER: owner to fill in Volusia County city
      room: 'Stairway & foyer',
      duration: null, // PLACEHOLDER: owner to fill in job duration
    },
  },
  {
    id: 'primary-suite-linens',
    after: {
      src: '/images/master_divas.jpg',
      alt: 'Primary bedroom finished with crisp white navy-trimmed linens, blue accent pillows, and a rolled towel fan',
      objectPosition: '50% 52%',
    },
    before: null, // PLACEHOLDER: owner to add matching before photo when available
    caption: 'Fresh linens & rolled towels',
    checklist: [
      'Linens changed & duvet squared',
      'Pillows fluffed & staged',
      'Rolled bath towels placed',
      'Lamps, tables & fan dusted',
      'Floors vacuumed & inspected',
    ],
    note: {
      city: null, // PLACEHOLDER: owner to fill in Volusia County city
      room: 'Primary bedroom',
      duration: null, // PLACEHOLDER: owner to fill in job duration
    },
  },
  {
    id: 'coastal-kitchen',
    after: {
      src: '/images/kitchen_divas.jpg',
      alt: 'Bright turquoise coastal vacation rental kitchen with spotless stove, corner sink, dishwasher, and mopped tile floor',
      objectPosition: '50% 50%',
    },
    before: null, // PLACEHOLDER: owner to add matching before photo when available
    caption: 'Counters, stove & tile done',
    checklist: [
      'Counters & cabinets wiped down',
      'Stovetop, oven front & fridge cleaned',
      'Sink & faucet polished dry',
      'Dishwasher checked & emptied',
      'Tile floor swept & mopped',
    ],
    note: {
      city: null, // PLACEHOLDER: owner to fill in Volusia County city
      room: 'Kitchen',
      duration: null, // PLACEHOLDER: owner to fill in job duration
    },
  },
  {
    id: 'guest-bathroom',
    after: {
      src: '/images/bath_divas.jpg',
      alt: 'Sanitized guest bathroom with folded white towels on the glass shower door, fresh toiletries, and clean tile',
      objectPosition: '50% 48%',
    },
    before: null, // PLACEHOLDER: owner to add matching before photo when available
    caption: 'Bath sanitized, towels folded',
    checklist: [
      'Shower glass & tile scrubbed',
      'Mirror, vanity & chrome polished',
      'Toilet sanitized & sealed',
      'Towels folded & amenities restocked',
      'Tile floor mopped dry',
    ],
    note: {
      city: null, // PLACEHOLDER: owner to fill in Volusia County city
      room: 'Guest bathroom',
      duration: null, // PLACEHOLDER: owner to fill in job duration
    },
  },
  {
    id: 'glass-dining-room',
    after: {
      src: '/images/diningRoom_divas.jpg',
      alt: 'Streak-free glass dining table with woven coastal chairs staged beneath a beaded chandelier',
      objectPosition: '50% 52%',
    },
    before: null, // PLACEHOLDER: owner to add matching before photo when available
    caption: 'Glass table, no streaks',
    checklist: [
      'Glass tabletop polished streak-free',
      'Chairs dusted & evenly squared',
      'Shutters & ledges wiped down',
      'Chandelier checked for dust',
      'Rug & corners vacuumed',
    ],
    note: {
      city: null, // PLACEHOLDER: owner to fill in Volusia County city
      room: 'Dining room',
      duration: null, // PLACEHOLDER: owner to fill in job duration
    },
  },
  {
    id: 'coastal-living-room',
    after: {
      src: '/images/livingroom_divas.jpg',
      alt: 'Freshly vacuumed coastal living room with tidy plaid sofas, polished wood coffee table, and staged pillows',
      objectPosition: '50% 52%',
    },
    before: null, // PLACEHOLDER: owner to add matching before photo when available
    caption: 'Vacuumed & pillows staged',
    checklist: [
      'Sofa cushions & pillows staged',
      'Coffee table & console dusted',
      'Remotes & high-touch spots wiped',
      'Ceiling fan & vents checked',
      'Carpet vacuumed edge to edge',
    ],
    note: {
      city: null, // PLACEHOLDER: owner to fill in Volusia County city
      room: 'Living room',
      duration: null, // PLACEHOLDER: owner to fill in job duration
    },
  },
];

export default GALLERY_ITEMS;
