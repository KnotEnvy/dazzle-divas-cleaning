// app/lib/business-facts.mjs
//
// The single source of business facts for every machine-readable output:
// JSON-LD (app/lib/structured-data.mjs), robots.txt, llms.txt, llms-full.txt,
// the Markdown pages (app/lib/agent-markdown.mjs), the WebMCP tools and the
// remote MCP server (app/lib/agent-tools.mjs), and the /faq page.
//
// Plain data with no React or Next imports, so node --test, route handlers
// and client code can all import it.
//
// Rules (enforced by app/lib/business-facts.test.mjs):
// - Add nothing here that is not already owner-confirmed. handoff.json
//   invariants win over page copy wherever the two disagree.
// - The phone line is voice-only. Never "call or text".
// - Priced per job, never hourly. A card payment carries a 3% CONVENIENCE fee.
//   PayPal is not accepted. There is no same-day surcharge and no fixed
//   emergency fee. Never write "no rush fees".
// - The address stays locality-only. No street address, anywhere.
// - No personal details of the owners. Reviewer names appear only in the
//   Review JSON-LD (owner-approved), never in agent tool output.

import { SITE_URL, areaIndex, quote } from './business-facts-core.mjs';

export { SITE_URL, areaIndex, quote };

export const LAST_REVIEWED = '2026-12-15';

// Content-Signal (contentsignals.org) for robots.txt and Markdown responses.
// Owner decision recorded 2026-12-15: matches the robots policy, which
// welcomes search, AI answers and training crawlers.
export const CONTENT_SIGNAL = 'search=yes, ai-input=yes, ai-train=yes';

export const business = {
  name: 'Dazzle Divas Cleaning',
  legalName: 'Dazzle Divas Cleaning LLC',
  founded: 2018,
  url: SITE_URL,
  logo: `${SITE_URL}/images/Divas_logo-pink.jpg`,
  description:
    'Professional vacation rental turnover and residential cleaning service based in Volusia County, Florida. Licensed, insured, and family-operated since 2018.',
  audience:
    'Airbnb hosts, VRBO owners, property managers, and homeowners across Daytona Beach, Ormond Beach, Ormond-by-the-Sea, New Smyrna Beach, Port Orange, Daytona Beach Shores, and Ponce Inlet.',
  // Service-area business: locality only (owner decision 2026-09-26).
  locality: { city: 'Daytona Beach', region: 'FL', country: 'US' },
  serviceRegion: 'Volusia County, Florida (USA)',
  phone: { display: '(386) 301-5775', e164: '+13863015775', voiceOnly: true, sms: false },
  email: 'info@dazzledivascleaning.com',
  licensedInsured: true,
  priceRange: '$$',
  languages: ['English'],
  hours: {
    days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    opens: '08:00',
    closes: '18:00',
    timeZone: 'America/New_York',
    display: 'Monday–Sunday, 8:00 AM – 6:00 PM ET for scheduled turnovers and quotes',
  },
  emergency: {
    phone24x7: true,
    display: '24/7 phone line for emergency dispatch',
    dispatchGoal: '2 hours during business hours',
  },
  social: {
    facebook: 'https://facebook.com/dazzledivascleaning',
    instagram: 'https://instagram.com/dazzledivascleaning',
  },
  slogan: "Volusia County's premier cleaning service",
  knowsAbout: [
    'Vacation Rental Cleaning',
    'Airbnb Turnover Service',
    'VRBO Cleaning',
    'Residential House Cleaning',
    'Deep Cleaning',
    'Move-In / Move-Out Cleaning',
    'Eco-Friendly Cleaning',
    'Property Management Cleaning',
  ],
};

// Live Google Business Profile (verified 2026-09-26). The Place ID is the
// stable identifier; /review and /reviews redirect to the same place.
export const google = {
  placeId: 'ChIJI7fTrsScs64RTY0NoDuFenI',
  mapsUrl: 'https://www.google.com/maps/place/?q=place_id:ChIJI7fTrsScs64RTY0NoDuFenI',
  // Mirrors the live profile exactly. When Google's count changes, update
  // rating, count, asOf AND the reviews array together: the drift test fails
  // if the markup would claim more than Google shows.
  rating: '5.0',
  count: 5,
  asOf: '2026-12-12',
};

// The five Google reviews, verbatim (owner approved their use on the site).
// Dates are approximate: Google shows relative ages ("2 months ago").
// Used only for the Review JSON-LD in app/layout.js. Never put reviewer names
// in agent tool output.
export const googleReviews = [
  {
    author: 'KBS',
    datePublished: '2026-10-05',
    rating: 5,
    body: 'We have had great experience with Dazzle Divas. Jay and Vikki are prompt, professional and pay special attention to detail. They go above and beyond and are open to whatever your needs might be. We appreciate their flexibility and thoroughness. We highly recommend them.',
  },
  {
    author: 'Delaney W',
    datePublished: '2026-10-01',
    rating: 5,
    body: 'Our experience with Dazzle Divas has been absolutely spectacular. The first time we used them was because our prior house cleaners canceled on us last minute. They stepped in and did a wonderful job and has ever since. We love Dazzle Divas for our condo in New Smyrna and would highly recommend them!',
  },
  {
    author: 'Jeff Thompson',
    datePublished: '2026-09-23',
    rating: 5,
    body: 'They do a wonderful job. They focus on detail And really go above and beyond I would recommend them everyone',
  },
  {
    author: 'Darnell Hatcher',
    datePublished: '2026-09-19',
    rating: 5,
    body: "Dazzle Divas is absolutely everything you need and want with a cleaning company. They have addressed biohazard situations beyond normal cleaning to prepping areas for photo shoots. From new construction to ultra luxury they have come through for me as a property manager. I highly recommend them and they are local boots on the ground and you actually talk to the owners! I couldn't recommend a better cleaning company.",
  },
  {
    author: 'Sue Ann Eidson',
    datePublished: '2026-09-19',
    rating: 5,
    body: 'I have used the Dazzle Divas Cleaning service over the past three years while renting beach houses in New Smyrna Beach, Florida. I liked the fact that they were very professional and trustworthy. This year, I did not rent a house that used their cleaning services. I received permission from the owner of the house to have the Dazzle Divas clean my three bedroom/three bath beach home over the past month. It is just a habit now and I plan on hiring them to keep up with the rental cleanings in the near future. I also appreciated the extra help that they always gave me—helping me fix drapes/shades, cleaning the grill, and making beds! I am in my 70s and have problems with my back so I really appreciated their extra help. They were always glad to help me in any way during my stay. I wholeheartedly recommend using the Dazzle Divas team during your stay in Volusia County, Florida. They are wonderful people and will leave your rental in immaculate condition! Sue Ann Eidson',
  },
];

// Owner-confirmed pricing and billing policy (handoff.json, 2026-09-28).
// Publish nothing outside it.
export const pricing = {
  currency: 'USD',
  basis: 'per job, never hourly',
  turnover: [
    { id: 'studio-1br', label: 'Studio & 1 bedroom', short: 'studio/1BR', bedrooms: [0, 1], baths: 'Up to 1', min: 100, max: 140 },
    { id: '2br', label: '2 bedrooms', short: '2BR', bedrooms: [2, 2], baths: '1–2', min: 140, max: 200 },
    { id: '3br-plus', label: '3 bedrooms+', short: '3BR+', bedrooms: [3, 3], baths: '2+', min: 200, max: 280 },
  ],
  turnoverCustom: '4+ bedroom and luxury properties are custom-quoted',
  deepClean: { rule: 'twice the standard clean for the home', minimum: 200 },
  propertyManagement: [
    { tier: 'Starter', properties: '3–5', discount: '10% off' },
    { tier: 'Pro', properties: '6–15', discount: '15% off', extra: 'dedicated manager' },
    { tier: 'Enterprise', properties: '16+', discount: 'custom' },
  ],
  pmBilling: 'Property-management clients are invoiced monthly, net-15.',
  customQuoted: ['residential', 'eco-friendly', 'move-in/move-out'],
  customQuoteTurnaround: 'within 24 hours',
  sameDaySurcharge: false,
  emergencyFee:
    'True emergencies may carry an emergency fee based on time of day and current workload, always quoted before dispatch.',
  weekendHolidaySame: true,
  cancellation: { fee: false, notice: "48 hours' notice requested" },
  payment: {
    preferred: 'Zelle',
    accepted: ['Zelle', 'cash', 'check', 'Venmo', 'credit card'],
    cardFee: '3% convenience fee on card payments',
    notAccepted: ['PayPal'],
  },
};

// The notes every pricing answer carries.
export const pricingNotes = [
  'Priced per job, never hourly.',
  'No same-day surcharge.',
  pricing.emergencyFee,
  'Scheduled turnovers cost the same on weekends and holidays.',
  "No cancellation fee; 48 hours' notice requested.",
  'Card payments carry a 3% convenience fee. Zelle is preferred; cash, check and Venmo are also accepted. PayPal is not accepted.',
];

// Owner-confirmed claims (handoff.json "Stat claims" and "Existing marketing
// claims" invariants). Machine outputs label them as business-reported.
export const claims = [
  '550+ vacation rental properties cleaned every year, three years running',
  '98% guest satisfaction rating reported by hosts',
  '2–4 hour average turnover window for short-term rentals',
  '30-point photo verification on every turnover',
];

// Text from the "Services" section of the former public/llms.txt.
export const services = [
  {
    id: 'vacation-rental-turnover',
    path: '/services/vacation-rental-turnover',
    name: 'Vacation Rental Turnover Cleaning',
    shortName: 'Vacation Rental Turnover',
    schemaType: 'Vacation Rental Cleaning',
    summary:
      'Fast, reliable turnover cleaning for Airbnb, VRBO, and short-term rental hosts. 2–4 hour average turnover. 30-point photo verification. 550+ properties cleaned a year.',
    pricing: { kind: 'range' },
  },
  {
    id: 'emergency-cleaning',
    path: '/services/emergency-cleaning',
    name: 'Emergency / Same-Day Cleaning',
    shortName: 'Emergency & Same-Day Cleaning',
    schemaType: 'Emergency Cleaning',
    summary:
      '24/7 emergency response for vacation rentals. 2-hour dispatch goal during business hours. Handles surprise bookings, no-show cleaners, post-storm recovery, inspection prep.',
    pricing: { kind: 'rule', rule: `No same-day surcharge. ${pricing.emergencyFee}` },
  },
  {
    id: 'property-management',
    path: '/services/property-management',
    name: 'Property Management Cleaning',
    shortName: 'Property Management',
    schemaType: 'Property Management Cleaning',
    summary:
      'Multi-property cleaning service for hosts and managers running 3 to 50+ vacation rentals. Includes calendar sync (Airbnb, VRBO, Hospitable, Guesty, Vacasa) and monthly reporting.',
    pricing: {
      kind: 'rule',
      rule: 'Volume pricing tiers: 10% off (Starter, 3–5 properties), 15% off + dedicated manager (Pro, 6–15 properties), Custom (Enterprise, 16+).',
    },
  },
  {
    id: 'residential-house-cleaning',
    path: '/services/residential-house-cleaning',
    name: 'Residential House Cleaning',
    shortName: 'Residential House Cleaning',
    schemaType: 'House Cleaning',
    summary:
      'Weekly, bi-weekly, monthly, and one-time cleaning for Volusia County homeowners, second-home owners, and snowbirds, plus move-in/move-out.',
    pricing: { kind: 'custom', rule: 'Custom quote within 24 hours.' },
  },
  {
    id: 'deep-cleaning',
    path: '/services/deep-cleaning',
    name: 'Deep Cleaning',
    shortName: 'Deep Cleaning',
    schemaType: 'Deep Cleaning',
    summary:
      'Top-to-bottom detailed clean: baseboards, ceiling fans, grout, inside cabinets and appliances. For season openings, post-renovation, after long stays, and before listing photos.',
    pricing: { kind: 'rule', rule: 'Priced at twice the standard clean for the home, with a $200 minimum.' },
  },
  {
    id: 'eco-friendly-cleaning',
    path: '/services/eco-friendly-cleaning',
    name: 'Eco-Friendly Cleaning',
    shortName: 'Eco-Friendly Cleaning',
    schemaType: 'Eco-Friendly Cleaning',
    summary:
      'Non-toxic, fragrance-conscious products on request with any service, chosen with guests, kids, and pets in mind. Same checklist and photo verification.',
    pricing: { kind: 'custom', rule: 'Custom quote within 24 hours.' },
  },
  {
    id: 'move-in-move-out-cleaning',
    path: '/services/move-in-move-out-cleaning',
    name: 'Move-In & Move-Out Cleaning',
    shortName: 'Move-In & Move-Out Cleaning',
    schemaType: 'Move-In and Move-Out Cleaning',
    summary:
      'One-time empty-home cleaning timed to a lease end or closing date, including cabinet, drawer, closet, and appliance interiors and baseboards.',
    pricing: { kind: 'custom', rule: 'Custom quote within 24 hours.' },
  },
];

// Text from the "Service Area" section of the former public/llms.txt.
// Neighborhood lists exist only where llms.txt published them.
const AREA_DETAILS = {
  'ormond-beach': {
    summary:
      'Snowbird-season specialty (October–April).',
    neighborhoods: ['Ormond-by-the-Sea', 'Ocean Shore Boulevard corridor', 'Granada Boulevard', 'Halifax Plantation', 'The Trails', 'Tomoka Estates', 'Plantation Pines', 'Riverside Drive'],
  },
  'ormond-by-the-sea': {
    summary:
      'Unincorporated coastal community north of Ormond Beach along A1A to the Flagler County line. Beach houses and small condos, snowbird and family long stays, same crew grid as Ormond Beach.',
    neighborhoods: [],
  },
  'daytona-beach': {
    summary:
      'Race-week capacity reserved (Speedweeks, Bike Week, Biketoberfest, Daytona 500).',
    neighborhoods: ['North Atlantic Avenue', 'Daytona Beach Shores', 'South Peninsula', 'Beachside', 'Wilbur-by-the-Sea', 'Pelican Bay', 'Indigo Lakes', 'Halifax Plantation'],
  },
  'daytona-beach-shores': {
    summary:
      'Separate city on the barrier island south of Daytona Beach. Condo-tower turnovers planned around front-desk keys, elevators, and loading zones, from Frank Rendon Park to Sunglow Pier.',
    neighborhoods: [],
  },
  'new-smyrna-beach': {
    summary:
      'Boutique vacation rental focus, surf-tourism aware.',
    neighborhoods: ['Flagler Avenue', 'North Beach', 'Bethune Beach', 'Canal District', 'Coronado Island', 'Mary Avenue', 'Smyrna Dunes'],
  },
  'port-orange': {
    summary:
      'Mainland city south of Daytona Beach. Turnovers and home cleaning for rentals and second homes from the Spruce Creek Fly-In to the Halifax riverfront, by crews that also work the beachside.',
    neighborhoods: [],
  },
  'ponce-inlet': {
    summary:
      'Town at the southern tip of the peninsula. Oceanfront condos and riverfront homes near the lighthouse, Inlet Harbor, and Lighthouse Point Park.',
    neighborhoods: [],
  },
};

export const areas = areaIndex.map((area) => ({ ...area, ...AREA_DETAILS[area.slug] }));

export const areaPolicy =
  'All of Volusia County, Florida is served; surrounding Volusia County communities are served on request.';

export const raceWeek = {
  events: ['Speedweeks', 'Bike Week', 'Biketoberfest', 'Daytona 500'],
  policy: 'Crew capacity is reserved in advance for race weeks.',
};

export const about = {
  path: '/about',
  summary:
    'Locally owned Volusia County vacation rental specialists since 2018: standards, how the business works (calendar sync, hospitality-grade clean, 30-point photo verification, direct line to the owners), service area, and Google reviews.',
};

// /faq page content, moved verbatim from app/(marketing)/faq/page.jsx.
// The page renders it and emits FAQPage JSON-LD from it.
export const faqCategories = ['Booking', 'Service', 'Pricing', 'Local', 'Hours & Contact'];

export const faq = [
  {
    category: 'Booking',
    question: 'How do I get a quote?',
    answer:
      'Use the contact form on the home page or call (386) 301-5775. Most quotes are returned within 24 hours. We need property address, bedroom count, and a rough idea of your booking calendar to spec accurately.',
  },
  {
    category: 'Booking',
    question: 'How far in advance should I book?',
    answer:
      'For standard turnovers we recommend booking 3–5 days ahead. Race weeks (Speedweeks, Bike Week, Biketoberfest, Daytona 500) and major holidays should be reserved 2–4 weeks in advance to lock capacity. Same-day and emergency bookings are accepted whenever capacity allows.',
  },
  {
    category: 'Booking',
    question: 'Do you require a contract or long-term commitment?',
    answer:
      "No. Standard per-turnover service has no commitment — pay per clean, schedule when you need us. Property Management plans (Starter/Pro/Enterprise) are month-to-month with no annual commitment, so you can scale up or down as your portfolio changes.",
  },
  {
    category: 'Booking',
    question: 'Can I book a recurring schedule?',
    answer:
      'Yes — most of our clients are on recurring schedules. We sync with your booking calendar (Airbnb, VRBO, Hospitable, Guesty, Vacasa) and auto-schedule turnovers around guest stays, or set fixed cadence cleans (weekly, bi-weekly) for owner-occupied properties.',
  },
  {
    category: 'Booking',
    question: 'What payment methods do you accept?',
    answer:
      'Zelle is our preferred payment method. We also accept cash, check, Venmo, and credit/debit cards; card payments carry a 3% convenience fee. Property Management clients are invoiced monthly with net-15 terms. Standard turnovers are paid on completion or via stored payment method on file.',
  },
  {
    category: 'Service',
    question: "What's included in a standard turnover?",
    answer:
      'A full clean of every room (bedrooms, bathrooms, kitchen, living, outdoor), linen change and laundry, restock of guest essentials (toilet paper, hand soap, paper towels, coffee), trash and recycling removal, and a 30-point photo verification sent to your phone before we leave.',
  },
  {
    category: 'Service',
    question: 'Do you bring your own supplies?',
    answer:
      'We bring all cleaning products, equipment, and consumables. Linens and towels are typically owner-supplied (we handle laundry on-site or via our linen service when requested). Toiletries (shampoo, conditioner, hand soap) are owner-supplied; we restock from your supply closet to your standards.',
  },
  {
    category: 'Service',
    question: 'How long does a typical turnover take?',
    answer:
      'Most 1–2 bedroom turnovers take 2–3 hours. Larger properties (3+ BR) take 3–4 hours. Same-day check-out / check-in windows (typical 11am out / 4pm in) are our specialty — we plan crew sizing around your booking schedule.',
  },
  {
    category: 'Service',
    question: 'Do you handle linens and laundry?',
    answer:
      'Yes. Standard scope includes stripping beds, laundering linens and towels on-site (when machines are available), and remaking the property to staged standards. For larger properties or back-to-back bookings, our linen service can rotate fresh inventory between turnovers.',
  },
  {
    category: 'Service',
    question: 'What if something is missed during a turnover?',
    answer:
      "Every turnover ends with a 30-point photo checklist sent to your phone before we leave. If anything's missed, we return at no charge. Photo verification is your insurance policy against missed details — we'd rather catch it before a guest does.",
  },
  {
    category: 'Pricing',
    question: 'How is pricing determined?',
    answer:
      'Pricing is based on property size (bedrooms and bathrooms), square footage, and condition. Our published ranges are: $100–140 for studios/1BR, $140–200 for 2BR, $200–280 for 3BR+. 4+ bedroom and luxury properties get a custom quote after a property review.',
  },
  {
    category: 'Pricing',
    question: 'Do you charge extra for weekends, holidays, or emergencies?',
    answer:
      'Scheduled and same-day turnovers cost the same any day of the week, including Saturdays, Sundays, and holidays such as Christmas, July 4th, and race weeks. There is no same-day surcharge. True emergency requests may carry an emergency fee that depends on the time of day and our current workload, and we quote it before we dispatch.',
  },
  {
    category: 'Pricing',
    question: 'Are there volume discounts for multi-property hosts?',
    answer:
      'Yes. Property Management Starter (3–5 properties) gets 10% off standard rates. Pro (6–15 properties) gets 15% off plus a dedicated manager. Enterprise (16+ properties) is custom-priced with reserved peak-season capacity. See our Property Management page for full details.',
  },
  {
    category: 'Pricing',
    question: "What's a typical price range for a Volusia County turnover?",
    answer:
      'For a typical 2BR vacation rental in Daytona Beach, Ormond Beach, or New Smyrna Beach, expect $140–200 per turnover including linens, laundry, restock, and photo verification. Same hospitality scope across all three cities.',
  },
  {
    category: 'Local',
    question: 'What areas of Volusia County do you serve?',
    answer:
      'All of Volusia County. We have crews working Ormond Beach (including Ormond-by-the-Sea), Daytona Beach (including Daytona Beach Shores and Wilbur-by-the-Sea), New Smyrna Beach (including Bethune Beach and Coronado Island), Port Orange, and Ponce Inlet. Somewhere else in the county? Ask when you request a quote.',
  },
  {
    category: 'Local',
    question: 'Do you serve oceanfront condos with HOA requirements?',
    answer:
      'Yes. We work with major Volusia HOAs including Ocean Shore Boulevard associations, Hammock Beach, Plantation Bay, and the Daytona Beach Shores condo corridor. We follow association-specific protocols (parking, key drops, after-hours noise) and document compliance per turnover.',
  },
  {
    category: 'Local',
    question: 'Can you handle race-week and Bike-Week traffic?',
    answer:
      "Yes — race weeks are our peak season. We reserve crew capacity in advance for Speedweeks, Bike Week, Biketoberfest, and Daytona 500 weeks. Property Management Pro and Enterprise clients get reserved peak-week capacity automatically; standalone hosts who book through the year get priority.",
  },
  {
    category: 'Local',
    question: 'Are you available on holidays?',
    answer:
      'Yes. Major holidays (Christmas, New Year, July 4th, Thanksgiving) are our busiest dispatch windows. We recommend booking ahead, but walk-in emergencies are accommodated whenever capacity allows. No holiday surcharge.',
  },
  {
    category: 'Hours & Contact',
    question: 'What are your business hours?',
    answer:
      'Monday through Sunday, 8am–6pm for scheduled turnovers and quotes. Emergency dispatch is 24/7 — call (386) 301-5775 anytime, including overnight and holidays. We answer the line around the clock and confirm scope within 30 minutes.',
  },
  {
    category: 'Hours & Contact',
    question: 'How do I reach you outside business hours?',
    answer:
      'Call (386) 301-5775. We answer 24/7 — including overnight, weekends, and holidays. Calls outside business hours route to our on-call dispatcher and we confirm scope within 30 minutes.',
  },
];

// Crawlers named in robots.txt. One group, so every rule and signal applies
// to each of them (RFC 9309 §2.2.1). Verified against vendor documentation
// 2026-12-15. Meta's names are not added until confirmed on Meta's own page.
export const crawlers = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended',
  'Applebot-Extended',
  'Amazonbot',
  'Amzn-SearchBot',
  'Amzn-User',
  'MistralAI-User',
  'MistralAI-Index',
  'DuckAssistBot',
  'CCBot',
  'Bytespider',
  'cohere-ai',
  'YouBot',
];

// The site's main pages, for llms.txt "Key Pages". A function, so client
// bundles that import other facts can drop it.
export const keyPages = () => [
  { name: 'Home', path: '/' },
  { name: 'FAQ', path: '/faq' },
  { name: 'All Services', path: '/services' },
  ...services.map((s) => ({ name: `Service: ${s.shortName}`, path: s.path })),
  { name: 'Pricing', path: '/pricing' },
  { name: 'About', path: '/about' },
  { name: 'Host Guides', path: '/guides' },
  { name: 'All Service Areas', path: '/cleaning' },
  ...areas.map((a) => ({ name: `Service Area: ${a.name}`, path: a.path })),
  { name: 'Privacy Policy', path: '/privacy-policy' },
  { name: 'Terms of Service', path: '/terms-of-service' },
];

// Absolute URL for a site path.
export const abs = (path) => (path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`);
