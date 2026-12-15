// Shared JSON-LD helpers for the marketing pages.
//
// There is one business entity on the site: the LocalBusiness node with
// @id `${SITE_URL}/#business`, declared once in app/layout.js. Pages never
// declare another business. They describe a Service or a page and point at
// that node by @id.

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://www.dazzledivascleaning.com';

export const BUSINESS_REF = { '@id': `${SITE_URL}/#business` };
export const WEBSITE_REF = { '@id': `${SITE_URL}/#website` };

const VOLUSIA = { '@type': 'AdministrativeArea', name: 'Volusia County, FL' };

// The seven towns with their own pages under /cleaning.
export const TOWNS = [
  'Daytona Beach',
  'Daytona Beach Shores',
  'Ormond Beach',
  'Ormond-by-the-Sea',
  'New Smyrna Beach',
  'Port Orange',
  'Ponce Inlet',
];

// Same list as /pricing: the county plus every town with a page.
export const AREA_SERVED = [
  VOLUSIA,
  ...TOWNS.map((name) => ({ '@type': 'City', name })),
];

// One town, placed inside the county, for a city page's Service node.
export function townArea(name) {
  return { '@type': 'City', name, containedInPlace: VOLUSIA };
}

// A WebPage node that names the page's own job photo as its preferred image
// (primaryImageOfPage). The dynamic OG card is left alone.
export function webPageNode({ path, name, description, image, imageAlt, about }) {
  const url = `${SITE_URL}${path}`;
  return {
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name,
    ...(description ? { description } : {}),
    inLanguage: 'en-US',
    isPartOf: WEBSITE_REF,
    ...(about ? { about } : {}),
    ...(image
      ? {
          primaryImageOfPage: {
            '@type': 'ImageObject',
            url: `${SITE_URL}${image}`,
            ...(imageAlt ? { caption: imageAlt } : {}),
          },
        }
      : {}),
  };
}

// Wraps nodes in one @graph so a page emits a single JSON-LD block.
export function graph(...nodes) {
  return { '@context': 'https://schema.org', '@graph': nodes };
}
