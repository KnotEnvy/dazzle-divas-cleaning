// app/lib/structured-data.mjs
//
// Site-wide JSON-LD, built from app/lib/business-facts.mjs and rendered as a
// plain <script> by app/layout.js (never next/script).
//
// One entity graph. The business is a single node, `${SITE_URL}/#business`,
// typed LocalBusiness (a schema.org Organization subtype). It is the
// publisher of the WebSite node, the provider of every service page's
// Service node, and the parentOrganization of the city pages' LocalBusiness
// nodes. There is no separate Organization node: `/#organization` used to be
// a second, unconnected node for the same company.

import {
  SITE_URL,
  business,
  google,
  googleReviews,
  pricing,
  services,
  areas,
} from './business-facts.mjs';

export const BUSINESS_ID = `${SITE_URL}/#business`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

const turnoverPriceSpecification = pricing.turnover.map((tier) => ({
  '@type': 'PriceSpecification',
  name: `${tier.label} turnover`,
  minPrice: tier.min,
  maxPrice: tier.max,
  priceCurrency: pricing.currency,
}));

export function businessNode() {
  return {
    '@type': ['LocalBusiness', 'ProfessionalService'],
    '@id': BUSINESS_ID,
    name: business.legalName,
    alternateName: business.name,
    legalName: business.legalName,
    description:
      'Professional vacation rental turnover, Airbnb, and residential cleaning services throughout Volusia County, Florida. Licensed, insured, and trusted by homeowners and short-term rental hosts since 2018.',
    url: SITE_URL,
    logo: { '@type': 'ImageObject', url: business.logo },
    image: business.logo,
    telephone: business.phone.e164,
    email: business.email,
    foundingDate: String(business.founded),
    priceRange: business.priceRange,
    currenciesAccepted: pricing.currency,
    paymentAccepted: 'Zelle, Cash, Check, Credit Card, Venmo',
    // Locality only: service-area business, street address hidden on GBP.
    address: {
      '@type': 'PostalAddress',
      addressLocality: business.locality.city,
      addressRegion: business.locality.region,
      addressCountry: business.locality.country,
    },
    areaServed: [
      { '@type': 'AdministrativeArea', name: 'Volusia County' },
      ...areas.map((area) => ({ '@type': 'City', name: area.name })),
    ],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: business.hours.days,
        opens: business.hours.opens,
        closes: business.hours.closes,
      },
    ],
    hasMap: google.mapsUrl,
    sameAs: [business.social.facebook, business.social.instagram, google.mapsUrl],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: business.phone.e164,
        email: business.email,
        contactType: 'customer service',
        areaServed: 'US-FL',
        availableLanguage: business.languages,
      },
    ],
    knowsAbout: business.knowsAbout,
    slogan: business.slogan,
    // Mirrors the live Google Business Profile exactly. The rating, count and
    // the review array all come from business-facts.mjs and the drift test
    // keeps them in step, so the markup never claims more than Google shows.
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: google.rating,
      bestRating: '5',
      worstRating: '1',
      ratingCount: String(google.count),
      reviewCount: String(google.count),
    },
    review: googleReviews.map((review) => ({
      '@type': 'Review',
      author: { '@type': 'Person', name: review.author },
      datePublished: review.datePublished,
      reviewRating: { '@type': 'Rating', ratingValue: String(review.rating), bestRating: '5' },
      reviewBody: review.body,
    })),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Cleaning Services',
      itemListElement: services.map((service) => ({
        '@type': 'Offer',
        ...(service.id === 'vacation-rental-turnover'
          ? { priceSpecification: turnoverPriceSpecification }
          : {}),
        itemOffered: {
          '@type': 'Service',
          '@id': `${SITE_URL}${service.path}#service`,
          name: service.name,
          description: service.summary,
          serviceType: service.schemaType,
          url: `${SITE_URL}${service.path}`,
          areaServed: 'Volusia County, FL',
          provider: { '@id': BUSINESS_ID },
        },
      })),
    },
  };
}

export function websiteNode() {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: SITE_URL,
    name: business.legalName,
    publisher: { '@id': BUSINESS_ID },
    inLanguage: 'en-US',
  };
}

export function siteGraph() {
  return {
    '@context': 'https://schema.org',
    '@graph': [businessNode(), websiteNode()],
  };
}
