// app/sitemap.js
//
// Every URL carries a constant lastModified date: the day its content last
// changed. Google uses <lastmod> only when it is consistently accurate, so
// never use new Date() or the build date here. Change a route's date only in
// the commit that changes that page's copy, links, title or description.
// Guides keep their date in app/components/guides/guides.js (lastModified).
//
// Google ignores priority and changeFrequency, so they are not emitted.
// /review and /reviews are redirect route handlers, not pages, and stay out.

import { GUIDES, GUIDES_PATH } from './components/guides/guides';

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://www.dazzledivascleaning.com';

// [path, ISO date of the last content change]
const ROUTES = [
  ['', '2026-12-15'],
  ['/services', '2026-12-15'],
  ['/services/vacation-rental-turnover', '2026-12-15'],
  ['/services/emergency-cleaning', '2026-12-15'],
  ['/services/property-management', '2026-12-15'],
  ['/services/residential-house-cleaning', '2026-12-15'],
  ['/services/deep-cleaning', '2026-12-15'],
  ['/services/eco-friendly-cleaning', '2026-12-15'],
  ['/services/move-in-move-out-cleaning', '2026-12-15'],
  ['/cleaning', '2026-12-15'],
  ['/cleaning/ormond-beach', '2026-12-15'],
  ['/cleaning/daytona-beach', '2026-12-15'],
  ['/cleaning/new-smyrna-beach', '2026-12-15'],
  ['/cleaning/port-orange', '2026-12-15'],
  ['/cleaning/ponce-inlet', '2026-12-15'],
  ['/cleaning/daytona-beach-shores', '2026-12-15'],
  ['/cleaning/ormond-by-the-sea', '2026-12-15'],
  ['/pricing', '2026-12-15'],
  ['/about', '2026-12-12'],
  ['/faq', '2026-12-15'],
  [GUIDES_PATH, '2026-12-15'],
  ['/privacy-policy', '2026-12-15'],
  ['/terms-of-service', '2026-12-15'],
];

export default function sitemap() {
  return [
    ...ROUTES.map(([path, date]) => ({
      // No trailing slash on the home URL: it matches the root canonical.
      url: `${SITE_URL}${path}`,
      lastModified: date,
    })),
    ...GUIDES.map((guide) => ({
      url: `${SITE_URL}${GUIDES_PATH}/${guide.slug}`,
      lastModified: guide.lastModified || guide.lastReviewed,
    })),
  ];
}
