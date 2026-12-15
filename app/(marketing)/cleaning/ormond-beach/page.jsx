import { Fragment } from 'react';
import Link from 'next/link';
import {
  Sun,
  Home,
  Calendar,
  Anchor,
  Camera,
  Zap,
  Building,
} from 'lucide-react';
import ServiceHero from '../../../components/service/ServiceHero';
import LocalContext from '../../../components/city/LocalContext';
import ServiceAreaMap from '../../../components/city/ServiceAreaMap';
import NeighborhoodGrid from '../../../components/city/NeighborhoodGrid';
import CrossSell from '../../../components/service/CrossSell';
import ServiceFAQ from '../../../components/service/ServiceFAQ';
import CTABand from '../../../components/service/CTABand';
import { BUSINESS_REF, townArea, webPageNode, graph } from '../../../lib/seo';

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://www.dazzledivascleaning.com';
const PATH = '/cleaning/ormond-beach';
const CITY = 'Ormond Beach';

export const metadata = {
  title: 'Airbnb & VRBO Cleaning in Ormond Beach, FL',
  description:
    'Airbnb and vacation rental cleaning in Ormond Beach, from Ocean Shore Blvd condos to Halifax Plantation homes. Photo-verified turnovers, quotes in 24 hours.',
  alternates: { canonical: PATH, types: { 'text/markdown': `${PATH}.md` } },
  openGraph: {
    title: 'Airbnb & VRBO Cleaning in Ormond Beach, FL',
    description:
      'Hospitality-grade vacation rental turnovers across Ormond Beach and Ormond-by-the-Sea.',
    url: `${SITE_URL}${PATH}`,
  },
};

const breadcrumbs = [
  { name: 'Home', href: '/' },
  { name: 'Service Areas', href: '/cleaning' },
  { name: CITY },
];

const highlights = [
  {
    icon: Sun,
    label: 'Snowbird-season specialty',
    detail: 'Long-stay turnovers with deep-clean protocol Oct–Apr.',
  },
  {
    icon: Home,
    label: 'HOA-aware crews',
    detail: 'Ocean Shore, Hammock Beach, Plantation Bay protocols documented.',
  },
  {
    icon: Anchor,
    label: 'Both sides of the Granada',
    detail: 'Beachside and mainland properties on the same dispatch grid.',
  },
  {
    icon: Calendar,
    label: 'Same-day available',
    detail: 'Including weekends and holidays. No same-day surcharge.',
  },
];

const neighborhoods = [
  'Ocean Shore Blvd',
  'Granada Blvd',
  'Halifax Plantation',
  'The Trails',
  'Tomoka Estates',
  'Plantation Pines',
  'Riverside Drive',
  'Ormond-by-the-Sea',
];

const mapPins = [
  { name: 'Ocean Shore', x: 65, y: 30 },
  { name: 'Granada', x: 45, y: 50 },
  { name: 'Halifax Plantation', x: 20, y: 25 },
  { name: 'The Trails', x: 25, y: 65 },
  { name: 'Tomoka Estates', x: 35, y: 80 },
  { name: 'Riverside', x: 18, y: 50 },
  { name: 'Ormond-by-the-Sea', x: 55, y: 12 },
];

const services = [
  {
    icon: Camera,
    title: 'Vacation rental turnover',
    description:
      'Guest-ready in 2–4 hours. Photo-verified. Same hospitality standards across every Ormond Beach property.',
    href: '/services/vacation-rental-turnover',
  },
  {
    icon: Zap,
    title: 'Emergency & same-day',
    description:
      'Surprise bookings, no-show cleaners, hurricane recovery. 24/7 dispatch across Ormond Beach and Ormond-by-the-Sea.',
    href: '/services/emergency-cleaning',
  },
  {
    icon: Building,
    title: 'Property management',
    description:
      'Built for Ormond hosts running 3+ rentals. Volume pricing, dedicated manager, calendar sync, monthly reporting.',
    href: '/services/property-management',
  },
];

const faqs = [
  {
    question: 'Do you serve oceanfront condos with HOA cleaning requirements?',
    answer:
      'Yes — we work with Ocean Shore Boulevard, Hammock Beach, and Plantation Bay HOAs. We follow association-specific protocols (parking rules, key drop procedures, after-hours noise restrictions) and document compliance per turnover.',
  },
  {
    question: 'How do you handle snowbird-season turnovers in Ormond Beach?',
    answer:
      'Long-stay (30+ day) snowbird turnovers get extra deep-clean attention: oven, fridge interior, baseboards, ceiling fans, and full linen rotation. We schedule snowbird departures in our peak-week capacity reservation so you never lose a turn between guests.',
  },
  {
    question: 'Can you handle properties on the barrier island and the mainland?',
    answer:
      'Yes — both. Our crews route between Ocean Shore Boulevard, A1A, and the Granada Bridge corridor daily. Mainland Ormond properties (Tomoka Estates, Halifax Plantation, The Trails) are on the same dispatch grid as beachside units, so response times are similar.',
  },
  {
    question: 'Do you cover Ormond-by-the-Sea?',
    answer:
      'Yes. Ormond-by-the-Sea (north of the Granada Bridge along A1A) is part of our standard Ormond Beach service area — same rates, same response times, same crews.',
  },
  {
    question: 'Do you handle race-week and Bike-Week traffic in north Ormond?',
    answer:
      "Yes. Race weeks and Bike Week increase dispatch traffic across A1A — we plan crew routes accordingly and reserve capacity in advance for clients who book through the year. We've handled multiple Speedweeks and Biketoberfest seasons in the Ormond beachside corridor.",
  },
];

// One business entity lives in app/layout.js (/#business). This page
// describes the service in this town and points at that node; it never declares
// a second business, address or map pin.
const serviceNode = {
  '@type': 'Service',
  '@id': `${SITE_URL}${PATH}#service`,
  name: `Vacation rental cleaning in ${CITY}`,
  serviceType: 'Vacation Rental Cleaning',
  provider: BUSINESS_REF,
  areaServed: townArea(CITY),
  url: `${SITE_URL}${PATH}`,
};

const pageLd = graph(
  serviceNode,
  webPageNode({
    path: PATH,
    name: metadata.title,
    description: metadata.description,
    image: '/images/gallery/turnover-14-living-room.jpg',
    imageAlt: 'Living room after a Dazzle Divas turnover: folded throws on the seating overlooking an ocean view',
    about: { '@id': serviceNode['@id'] },
  }),
);

export default function OrmondBeachPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageLd) }}
      />
      <ServiceHero
        quoteHref="/?service=vacationTurnover&city=ormond-beach#contact"
        eyebrow="Service Area"
        title="Vacation rental cleaning in Ormond Beach"
        subtitle="From oceanfront condos along Ocean Shore Boulevard to mainland homes in Halifax Plantation. Hospitality-grade turnovers, photo-verified, same-day available."
        image="/images/gallery/turnover-14-living-room.jpg"
        imageAlt="Living room after a Dazzle Divas turnover: folded throws on the seating overlooking an ocean view"
        breadcrumbs={breadcrumbs}
      />
      <LocalContext
        town="ormond-beach"
        eyebrow="Local context"
        title="Cleaning Ormond Beach's vacation rentals"
        body={[
          "Ormond Beach sits at the north end of Volusia's vacation rental coast — quieter than Daytona to the south, with a higher concentration of long-stay guests, snowbird rentals, and oceanfront condos. We turnover everything from compact 1BR units along Ocean Shore Boulevard to multi-bedroom homes in Halifax Plantation and The Trails.",
          <Fragment key="ormond-by-the-sea-link">
            {'Peak season runs October through April for snowbird inflows and overlaps with race weeks and Bike Week traffic on A1A. Summer brings family vacations and surf-tourism guests across the Granada corridor and '}
            <Link
              href="/cleaning/ormond-by-the-sea"
              className="font-semibold text-diva-pink-700 hover:text-diva-pink-800 underline underline-offset-2"
            >
              Ormond-by-the-Sea
            </Link>
            {'. Our dispatch routes Ormond as a single service area: barrier island and mainland properties get the same response times.'}
          </Fragment>,
          "Most of our Ormond clients are owner-managed rentals or small portfolios — and we've built protocols around that: HOA-aware crews, documented property briefs, photo verification per turnover, and snowbird-season deep cleans baked into our standard scope.",
          <Fragment key="planning-links">
            {'Not every Ormond client rents. Owners who live here year-round book '}
            <Link href="/services/residential-house-cleaning" className="font-semibold text-diva-pink-700 hover:text-diva-pink-800 underline underline-offset-2">
              house cleaning
            </Link>
            {' on a weekly or monthly routine. Hosts should read two guides before the season: '}
            <Link href="/guides/snowbird-season-cleaning-volusia" className="font-semibold text-diva-pink-700 hover:text-diva-pink-800 underline underline-offset-2">
              snowbird season cleaning
            </Link>
            {' for the October to April long stays, and the '}
            <Link href="/guides/volusia-county-short-term-rental-rules" className="font-semibold text-diva-pink-700 hover:text-diva-pink-800 underline underline-offset-2">
              Volusia County short-term rental rules
            </Link>
            {' for licensing and zoning. Turnover prices are on our '}
            <Link href="/pricing" className="font-semibold text-diva-pink-700 hover:text-diva-pink-800 underline underline-offset-2">
              pricing page
            </Link>
            {', and we also clean just south in '}
            <Link href="/cleaning/daytona-beach" className="font-semibold text-diva-pink-700 hover:text-diva-pink-800 underline underline-offset-2">
              Daytona Beach
            </Link>
            {'.'}
          </Fragment>,
        ]}
        highlights={highlights}
      />
      <ServiceAreaMap
        town="ormond-beach"
        title="Where we clean in Ormond Beach"
        subtitle="Coverage across Ormond Beach and Ormond-by-the-Sea, both sides of the Granada Bridge."
        cityLabel="Ormond Beach"
        neighborhoods={mapPins}
        showRiver
        riverLabel="Halifax River"
      />
      <NeighborhoodGrid
        town="ormond-beach"
        eyebrow="Neighborhoods served"
        title="Across Ormond Beach"
        subtitle="If you don't see your neighborhood listed, ask — these are our most-served areas, not our coverage limit."
        neighborhoods={neighborhoods}
      />
      <CrossSell title="Airbnb and vacation rental cleaning services in Ormond Beach" items={services} />
      <ServiceFAQ
        eyebrow="Common questions"
        title="What Ormond hosts ask before booking"
        items={faqs}
      />
      <CTABand
        quoteHref="/?service=vacationTurnover&city=ormond-beach#contact"
        title="Cleaning your Ormond Beach rental?"
        subtitle="Free quote, no commitment. Most Ormond quotes returned within 24 hours."
      />
    </>
  );
}
