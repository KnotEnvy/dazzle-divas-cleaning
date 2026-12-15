import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import ServiceHero from '../../components/service/ServiceHero';
import ServiceAreaMap from '../../components/city/ServiceAreaMap';
import CTABand from '../../components/service/CTABand';
import Perch from '../../components/butterfly/Perch';
import SectionIntro from '../../components/inner/SectionIntro';
import { StaggerGroup, StaggerItem } from '../../components/motion/Reveal';
import { SITE_URL, BUSINESS_REF, WEBSITE_REF, graph } from '../../lib/seo';

const PATH = '/cleaning';

export const metadata = {
  title: 'Service Areas: Cleaning Across Volusia County',
  description:
    'Airbnb, vacation rental and house cleaning in Daytona Beach, Daytona Beach Shores, Ormond Beach, Ormond-by-the-Sea, New Smyrna Beach, Port Orange, Ponce Inlet.',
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
  'font-semibold text-diva-pink-700 hover:text-diva-pink-800 underline underline-offset-2';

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
    image: '/images/gallery/turnover-20-living-room.jpg',
    alt: 'Living room after a Dazzle Divas turnover: freshly vacuumed rug facing wide-open windows',
    line: 'Oceanfront condos on Ocean Shore Boulevard and mainland homes in Halifax Plantation and The Trails.',
    note: 'Snowbird season, October to April, means longer stays and deeper turnovers.',
  },
  {
    name: 'Daytona Beach',
    href: '/cleaning/daytona-beach',
    image: '/images/livingroom_divas.jpg',
    alt: 'Living area in a Volusia County vacation rental',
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
    alt: 'Bright living space in a Volusia County vacation rental',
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

// Seven towns without a gap: rows of 2, 3 and 2 on desktop. On a tablet the
// third town takes a full row, so the pairs around it come out even.
const spanOf = (i) => [
  i > 1 && i < 5 ? 'lg:col-span-2' : 'lg:col-span-3',
  i === 2 ? 'md:col-span-2' : '',
].join(' ');
const frameOf = (i) => [
  i > 1 && i < 5 ? 'lg:aspect-[4/5]' : 'lg:aspect-[3/2]',
  i === 2 ? 'md:aspect-[2/1]' : '',
].join(' ');

function TownCard({ town, frame }) {
  return (
    <Link href={town.href} className="group block">
      <div className={`relative aspect-[4/3] overflow-hidden bg-slate-200 ${frame}`}>
        <Image
          src={town.image}
          alt={town.alt}
          fill
          sizes="(min-width: 1024px) 46vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      </div>
      <h3 className="mt-5 border-b border-slate-300 pb-4 font-display text-3xl leading-tight text-slate-900 group-hover:text-diva-pink-700">
        {town.name}
      </h3>
      <p className="mt-4 leading-relaxed text-slate-700">{town.line}</p>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">{town.note}</p>
      <span className="mt-4 inline-flex items-center gap-1.5 font-semibold text-diva-pink-700">
        Cleaning in {town.name}
        <ArrowRight size={16} aria-hidden className="transition-transform group-hover:translate-x-1" />
      </span>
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
      <section className="overflow-hidden bg-white py-20 md:py-28">
        <div className="container mx-auto px-6">
          <SectionIntro
            eyebrow="North to south"
            title="Airbnb and vacation rental cleaning, town by town"
            lead={
              <>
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
              </>
            }
          />
          <StaggerGroup
            stagger={0.06}
            className="grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-6 lg:gap-y-20"
          >
            {towns.map((town, i) => (
              <StaggerItem key={town.href} className={`relative ${spanOf(i)}`}>
                <Perch size={0.9} className="right-12 top-0" />
                <TownCard town={town} frame={frameOf(i)} />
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
