// What each coast town looks like on its page: which shoreline, which light,
// and which of our own job photos.
//
// Pages may pass `town="ormond-beach"`. Without it the town is recognised from the
// section's own title, so every city page works unchanged.
//
// coast:    'dune', 'beach', 'window', 'lighthouse' or 'river' (see city/Shoreline.js)
// facing:   one plain line about what you are looking at
// rooms:    two photos beside the local context text
// pile:     photos dealt beside the list of streets
// match:    recognises the town in an existing title

export const TOWNS = {
  'ormond-by-the-sea': {
    match: /ormond-by-the-sea|north peninsula/i,
    coast: 'dune',
    light: 'mist',
    flip: true,
    facing: 'Looking east from the dune: north is to your left, with A1A and the Halifax River behind you.',
    rooms: ['turnover-37', 'turnover-35'],
    pile: ['turnover-11', 'turnover-39', 'round-mirror', 'blue-bed'],
  },
  'daytona-beach-shores': {
    match: /shores|condo towers/i,
    coast: 'window',
    light: 'dawn',
    facing: 'Looking east from the window: north is to your left, with A1A and the Halifax River behind you.',
    rooms: ['turnover-14', 'turnover-18'],
    pile: ['turnover-07', 'turnover-32', 'turnover-23', 'turnover-01'],
  },
  'ormond-beach': {
    match: /ormond/i,
    coast: 'dune',
    light: 'dawn',
    palm: true,
    facing: 'Looking east from the dune: north is to your left, with A1A and the Halifax River behind you.',
    rooms: ['turnover-04', 'turnover-20'],
    pile: ['turnover-02', 'turnover-13', 'turnover-17', 'swans'],
  },
  'daytona-beach': {
    match: /daytona/i,
    coast: 'beach',
    light: 'dawn',
    palm: true,
    facing: 'Looking east from the sand: north is to your left, with A1A and the Halifax River behind you.',
    rooms: ['turnover-03', 'swan-room'],
    pile: ['turnover-06', 'turnover-40', 'turnover-12', 'turnover-26'],
  },
  'new-smyrna-beach': {
    match: /smyrna/i,
    coast: 'beach',
    light: 'gold',
    flip: true,
    facing: 'Looking east from the sand: north is to your left, with A1A and the Indian River behind you.',
    rooms: ['turnover-19', 'turnover-16'],
    pile: ['turnover-29', 'crabs', 'turnover-36', 'turnover-21'],
  },
  'ponce-inlet': {
    match: /ponce|southern tip/i,
    coast: 'lighthouse',
    light: 'dusk',
    facing: 'Looking east from the dune: north is to your left, with the Halifax River behind you.',
    rooms: ['turnover-05', 'turnover-08'],
    pile: ['turnover-15', 'turnover-38', 'turnover-25', 'swans'],
  },
  'port-orange': {
    match: /port orange/i,
    coast: 'river',
    light: 'dawn',
    palm: true,
    facing: 'Looking east over the water: north is to your left, and Spruce Creek is off to your right.',
    rooms: ['turnover-28', 'turnover-21'],
    pile: ['turnover-38', 'turnover-30', 'turnover-27', 'round-mirror'],
  },
};

/** Find a town by slug, or by whatever text the page already passes. */
export function findTown(slug, text = '') {
  if (slug) {
    if (!TOWNS[slug]) throw new Error(`Unknown town: ${slug}`);
    return TOWNS[slug];
  }
  return Object.values(TOWNS).find((town) => town.match.test(text));
}

