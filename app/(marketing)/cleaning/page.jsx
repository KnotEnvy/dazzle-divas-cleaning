import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import ServiceHero from '../../components/service/ServiceHero';
import ServiceAreaMap from '../../components/city/ServiceAreaMap';
import CTABand from '../../components/service/CTABand';
import Reveal, { StaggerGroup, StaggerItem } from '../../components/motion/Reveal';
import { SITE_URL, BUSINESS_REF, WEBSITE_REF, graph } from '../../lib/seo';

const PATH = '/cleaning';

export const metadata = {
  title: 'Service Areas: Cleaning Across Volusia County',
  description:
    'Airbnb, vacation rental and house cleaning in Daytona Beach, Daytona Beach Shores, Ormond Beach, Ormond-by-the-Sea, New Smyrna Beach, Port Orange and Ponce Inlet.',
  alternates: { canonical: PATH },
  openGraph: {
    title: 'Service Areas: Cleaning Across Volusia County',
    description:
      'The seven Volusia County towns we clean in, and what a turnover involves in each one.',
    url: `${SITE_URL}${PATH}`,
  },
};

const breadcrumbs = [{ name: 'Home', href: '/' }, { name: 'Service Areas' }];

const LINK_CLASS =
  'font-semibold text-diva-pink-600 hover:text-diva-pink-700 underline underline-offset-2';

// North to south. Each line restates the town's own page.
const towns = [
  {
    name: 'Ormond-by-the-Sea',
    href: '/cleaning/ormond-by-the-sea',
    image: '/images/backtard_divas.jpg',
    alt: 'Ground-floor patio with outdoor seating at a Volusia County beach rental',
    line: 'Beach houses and small condos along Ocean Shore Boulevard, from the Ormond Beach line north to Flagler County.',
    note: 'Unincorporated, so county zoning applies.',
  },
  {
    name: 'Ormond Beach',
    href: '/cleaning/ormond-beach',
    image: '/images/stairsOcean_divas.jpg',
    alt: 'Ocean view from a Volusia County coastal vacation rental',
    line: 'Oceanfront condos on Ocean Shore Boulevard and mainland homes in Halifax Plantation and The Trails.',
    note: 'Snowbird season, October to April, means longer stays and deeper turnovers.',
  },
  {
    name: 'Daytona Beach',
    href: '/cleaning/daytona-beach',
    image: '/images/livingroom_divas.jpg',
    alt: 'Living area in a Daytona Beach vacation rental',
    line: 'High-rise condos along North Atlantic Avenue, homes on the South Peninsula, and family rentals inland.',
    note: 'Race weeks and Bike Week compress a month of bookings into a few days, so we reserve capacity ahead.',
  },
  {
    name: 'Daytona Beach Shores',
    href: '/cleaning/daytona-beach-shores',
    image: '/images/master2_divas.jpg',
    alt: 'Oceanfront condo bedroom with a balcony view of the Atlantic',
    line: 'Condo towers along South Atlantic Avenue.',
    note: 'Front-desk keys, elevator timing, and parking are worked out before turnover day.',
  },
  {
    name: 'Port Orange',
    href: '/cleaning/port-orange',
    image: '/images/diningRoom_divas.jpg',
    alt: 'Dining room with plantation shutters in a Volusia County rental home',
    line: 'Mainland rentals and second homes, from Spruce Creek and Cypress Head to the Halifax riverfront.',
    note: 'Longer stays and single-family homes, plus house cleaning for owners who live here.',
  },
  {
    name: 'Ponce Inlet',
    href: '/cleaning/ponce-inlet',
    image: '/images/master_divas.jpg',
    alt: 'Bed made with fresh linens and staged towels in a Volusia County vacation rental',
    line: 'Oceanfront condos on South Atlantic Avenue and riverfront homes near Inlet Harbor.',
    note: 'A small rental market where short stays are limited to named condo buildings.',
  },
  {
    name: 'New Smyrna Beach',
    href: '/cleaning/new-smyrna-beach',
    image: '/images/livingroom2_divas.jpg',
    alt: 'Bright living space in a New Smyrna Beach vacation rental',
    line: 'Flagler Avenue beachside condos, canal-front houses on the Indian River, Coronado Island, and Bethune Beach.',
    note: 'Sand and salt come standard, so patios and porches get the same care as the inside.',
  },
];

// Stylized positions on the shared 0–100 map grid: beachside towns sit
// near the coast on the right, mainland towns to the left of the river.
const mapPins = [
  { name: 'Ormond-by-the-Sea', x: 66, y: 8 },
  { name: 'Ormond Beach', x: 50, y: 22 },
  { name: 'Daytona Beach', x: 52, y: 40 },
  { name: 'Daytona Beach Shores', x: 64, y: 54 },
  { name: 'Port Orange', x: 38, y: 62 },
  { name: 'Ponce Inlet', x: 66, y: 72 },
  { name: 'New Smyrna Beach', x: 56, y: 88 },
];

const pageLd = graph({
  '@type': 'CollectionPage',
  '@id': `${SITE_URL}${PATH}#webpage`,
  url: `${SITE_URL}${PATH}`,
  name: 'Where we clean in Volusia County',
  description: metadata.description,
  inLanguage: 'en-US',
  isPartOf: WEBSITE_REF,
  about: BUSINESS_REF,
  primaryImageOfPage: {
    '@type': 'ImageObject',
    url: `${SITE_URL}/images/stairsOcean_divas.jpg`,
  },
  mainEntity: {
    '@type': 'ItemList',
    numberOfItems: towns.length,
    itemListElement: towns.map((town, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: `Vacation rental cleaning in ${town.name}`,
      url: `${SITE_URL}${town.href}`,
    })),
  },
});

function TownCard({ town }) {
  return (
    <Link
      href={town.href}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all hover:border-diva-pink-300 hover:shadow-colored-pink"
    >
      <div className="relative aspect-[4/3] bg-slate-200">
        <Image
          src={town.image}
          alt={town.alt}
          fill
          sizes="(min-width: 1536px) 459px, (min-width: 1280px) 384px, (min-width: 1024px) 299px, (min-width: 768px) 336px, calc(100vw - 48px)"
          className="object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-bold text-slate-900 transition-colors group-hover:text-diva-pink-700">
          {town.name}
        </h3>
        <p className="mt-3 leading-relaxed text-slate-700">{town.line}</p>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">{town.note}</p>
        <span className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-semibold text-diva-pink-600 transition-all group-hover:gap-2">
          Cleaning in {town.name}
          <ArrowRight size={14} aria-hidden />
        </span>
      </div>
    </Link>
  );
}

export default function ServiceAreasPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageLd) }}
      />
      <ServiceHero
        eyebrow="Service areas"
        title="Where we clean in Volusia County"
        subtitle="Seven towns on the coast, from Ormond-by-the-Sea down to New Smyrna Beach. Each has its own buildings, rules, and busy weeks, and each page below covers what a turnover involves there."
        image="/images/stairsOcean_divas.jpg"
        imageAlt="Ocean view from a Volusia County coastal vacation rental"
        breadcrumbs={breadcrumbs}
      />
      <section className="bg-white py-20 md:py-28">
        <div className="container mx-auto px-6">
          <div className="mb-12 max-w-3xl">
            <Reveal>
              <span className="eyebrow">North to south</span>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="section-title mt-3 text-slate-900">
                Airbnb and vacation rental cleaning, town by town
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-5 text-lg leading-relaxed text-slate-600">
                Turnover prices are the same published rates in every town, set by bedroom count on
                our{' '}
                <Link href="/pricing" className={LINK_CLASS}>
                  pricing page
                </Link>
                . The{' '}
                <Link href="/services" className={LINK_CLASS}>
                  services
                </Link>{' '}
                are the same too: turnovers, same-day cleaning, house cleaning, deep cleans, and
                move-outs.
              </p>
            </Reveal>
          </div>
          <StaggerGroup
            stagger={0.06}
            className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
          >
            {towns.map((town) => (
              <StaggerItem key={town.href} className="h-full">
                <TownCard town={town} />
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>
      <ServiceAreaMap
        title="The coast we cover"
        subtitle={
          <>
            Beachside and mainland, on both sides of the Halifax River. Rental rules change from one
            town to the next; our{' '}
            <Link href="/guides/volusia-county-short-term-rental-rules" className={LINK_CLASS}>
              Volusia County short-term rental rules
            </Link>{' '}
            guide covers each one and links the official zoning maps.
          </>
        }
        cityLabel="Volusia County"
        neighborhoods={mapPins}
        showRiver
        riverLabel="Halifax River"
      />
      <CTABand
        title="Renting out a place on the coast?"
        subtitle="Tell us the town, the bedroom count, and your booking calendar. A free quote comes back within 24 hours."
      />
    </>
  );
}
