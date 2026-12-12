/**
 * Polaroid gallery dataset for Dazzle Divas Cleaning.
 *
 * Item shape:
 * {
 *   id: string,                            // Unique, stable slug (also seeds scatter tilt/position)
 *   after: { src: string, alt: string },   // Required "after" photo under /images/ (<=2560px)
 *   before?: { src: string, alt: string } | null, // Optional matching "before" photo
 *   caption: string,                       // Short handwritten caption shown on the front chin
 *   note: {
 *     city: string | null,                 // Volusia County city (e.g. 'Ormond Beach, FL')
 *     room: string | null,                 // Room or area photographed
 *     duration: string | null,             // Time taken (e.g. '3 hrs turnover')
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
    },
    before: null, // PLACEHOLDER: owner to add matching before photo when available
    caption: 'Beach house welcome',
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
    },
    before: {
      src: '/images/dirtySink_divas.jpg',
      alt: 'Chrome kitchen sink faucet plate dull with hard-water film and streaks before cleaning',
    },
    caption: 'Mirror-shine sink detail',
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
    },
    before: null, // PLACEHOLDER: owner to add matching before photo when available
    caption: 'Oceanfront check-in ready',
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
    },
    before: null, // PLACEHOLDER: owner to add matching before photo when available
    caption: 'Crisp hotel-style suite',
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
    },
    before: null, // PLACEHOLDER: owner to add matching before photo when available
    caption: 'Spotless coastal kitchen',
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
    },
    before: null, // PLACEHOLDER: owner to add matching before photo when available
    caption: 'Fresh & sanitized bath',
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
    },
    before: null, // PLACEHOLDER: owner to add matching before photo when available
    caption: 'Streak-free glass dining',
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
    },
    before: null, // PLACEHOLDER: owner to add matching before photo when available
    caption: 'Ready for five-star guests',
    note: {
      city: null, // PLACEHOLDER: owner to fill in Volusia County city
      room: 'Living room',
      duration: null, // PLACEHOLDER: owner to fill in job duration
    },
  },
];

export default GALLERY_ITEMS;
