// app/lib/business-facts-core.mjs
//
// The part of the business facts that client components need (the quote
// form's handoff prefill). Kept apart so the browser bundle does not carry
// the whole facts module. app/lib/business-facts.mjs re-exports all of it:
// import from there everywhere else.

export const SITE_URL = 'https://www.dazzledivascleaning.com';

// How a person requests a quote. There is no remote submission path for
// agents: every quote goes through the website form and POST /api/quote.
export const quote = {
  turnaround: 'within 24 hours',
  formUrl: `${SITE_URL}/#contact`,
  channels: ['the quote form on the website', 'phone (voice only)', 'email'],
  isBooking: false,
  realTimeAvailability: false,
  // The subset of the form's service options that agent tools may offer.
  // The form also lists "commercial" (no published commercial service; owner
  // to confirm) and "joinTeam" (not a quote). Agents never offer either.
  serviceTypes: ['vacationTurnover', 'residential'],
  serviceTypeLabels: {
    vacationTurnover: 'vacation rental turnover',
    residential: 'residential cleaning',
  },
};

// The seven communities with their own page, in display order. Their text
// (summary, neighborhoods) lives in business-facts.mjs.
export const areaIndex = [
  { slug: 'ormond-beach', path: '/cleaning/ormond-beach', name: 'Ormond Beach' },
  { slug: 'ormond-by-the-sea', path: '/cleaning/ormond-by-the-sea', name: 'Ormond-by-the-Sea' },
  { slug: 'daytona-beach', path: '/cleaning/daytona-beach', name: 'Daytona Beach' },
  { slug: 'daytona-beach-shores', path: '/cleaning/daytona-beach-shores', name: 'Daytona Beach Shores' },
  { slug: 'new-smyrna-beach', path: '/cleaning/new-smyrna-beach', name: 'New Smyrna Beach' },
  { slug: 'port-orange', path: '/cleaning/port-orange', name: 'Port Orange' },
  { slug: 'ponce-inlet', path: '/cleaning/ponce-inlet', name: 'Ponce Inlet' },
];
