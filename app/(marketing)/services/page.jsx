import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import ServiceHero from '../../components/service/ServiceHero';
import CTABand from '../../components/service/CTABand';
import SectionIntro from '../../components/inner/SectionIntro';
import RoomPhoto from './_components/RoomPhoto';
import { SITE_URL, BUSINESS_REF, WEBSITE_REF, graph } from '../../lib/seo';

const PATH = '/services';

export const metadata = {
  title: 'Cleaning Services for Hosts & Homes, Volusia',
  description:
    'Airbnb and vacation rental turnovers, same-day cleaning, property management, house cleaning, deep cleans and move-outs in Volusia County. Quotes in 24 hours.',
  alternates: { canonical: PATH },
  openGraph: {
    title: 'Cleaning Services for Hosts & Homes, Volusia',
    description:
      'What each service covers, who it suits, and how it is priced, for rental hosts and homeowners in Volusia County.',
    url: `${SITE_URL}${PATH}`,
  },
};

const breadcrumbs = [{ name: 'Home', href: '/' }, { name: 'Services' }];

const LINK_CLASS =
  'font-semibold text-diva-pink-700 hover:text-diva-pink-800 underline underline-offset-2';

// Every line below restates what the service's own page already says.
const hostServices = [
  {
    href: '/services/vacation-rental-turnover',
    name: 'Airbnb & vacation rental turnover',
    linkName: 'Airbnb & vacation rental turnover',
    image: '/images/master_divas.jpg',
    alt: 'Pristine staged bedroom in a Volusia County vacation rental',
    what: 'The clean between checkout and check-in. Guest-ready in 2–4 hours, with linens and laundry, restocking, and a 30-point photo checklist sent to your phone before we leave.',
    who: 'Airbnb and VRBO hosts with back-to-back bookings and tight checkout-to-check-in windows.',
    price: 'From $100 for a studio or 1 bedroom, set by bedroom count.',
  },
  {
    href: '/services/emergency-cleaning',
    name: 'Emergency & same-day cleaning',
    linkName: 'emergency & same-day cleaning',
    image: '/images/livingroom_divas.jpg',
    alt: 'Clean, staged living room ready for vacation rental guests',
    what: 'For a surprise booking, a cleaner who did not show, or a property after a storm. We answer the phone 24/7 and aim to respond within 2 hours.',
    who: 'Hosts whose plans changed today.',
    price: 'No same-day surcharge. Any emergency fee is quoted before we dispatch.',
  },
  {
    href: '/services/property-management',
    name: 'Property management cleaning',
    linkName: 'property management cleaning',
    image: '/images/livingroom2_divas.jpg',
    alt: 'Spacious living area in a managed Volusia County vacation rental',
    what: 'One point of contact for every unit, calendar sync, monthly reporting, and reserved capacity in peak weeks.',
    who: 'Hosts and managers running 3 to 50+ rentals.',
    price: 'Volume pricing: 10% off for 3–5 properties, 15% off for 6–15, custom above that.',
  },
];

const homeServices = [
  {
    href: '/services/residential-house-cleaning',
    name: 'House cleaning',
    linkName: 'house cleaning',
    image: '/images/diningRoom_divas.jpg',
    alt: 'Dining room with a spotless glass table, woven chairs, and white plantation shutters',
    what: 'Weekly, bi-weekly, monthly, or one-time cleaning of the home you live in, held to the standard we use on rentals.',
    who: 'Year-round homeowners, second-home owners, and snowbirds.',
    price: 'Custom quote within 24 hours.',
  },
  {
    href: '/services/deep-cleaning',
    name: 'Deep cleaning',
    linkName: 'deep cleaning',
    image: '/images/kitchen_divas.jpg',
    alt: 'Bright kitchen with a white range, dishwasher, and wiped-down cabinets in a Volusia County rental',
    what: 'The work regular cleans skip: ceiling fans, baseboards, grout, and the inside of cabinets and appliances.',
    who: 'Homes and rentals opening for the season, after a renovation or a long stay, or before listing photos.',
    price: 'Twice the standard clean for the home, with a $200 minimum.',
  },
  {
    href: '/services/move-in-move-out-cleaning',
    name: 'Move-in & move-out cleaning',
    linkName: 'move-in & move-out cleaning',
    image: '/images/bath2_divas.jpg',
    alt: 'Tiled walk-in shower and wood vanity with a round mirror, cleaned and staged for guests',
    what: 'An empty-home clean that reaches inside cabinets, drawers, closets, and appliances, timed to your lease end or closing date.',
    who: 'Tenants at the end of a lease, and owners before or after a closing.',
    price: 'Custom quote within 24 hours.',
  },
  {
    href: '/services/eco-friendly-cleaning',
    name: 'Eco-friendly cleaning',
    linkName: 'eco-friendly cleaning',
    image: '/images/twinBed_divas.jpg',
    alt: 'Bright bedroom with two made twin beds in seashell quilts and a ceiling fan',
    what: 'Non-toxic, fragrance-conscious products on any service above, with the same checklist and photo verification.',
    who: 'Households with kids, pets, or sensitivities, and rentals that want gentler products for guests.',
    price: 'Custom quote within 24 hours.',
  },
];

const allServices = [...hostServices, ...homeServices];

const pageLd = graph({
  '@type': 'CollectionPage',
  '@id': `${SITE_URL}${PATH}#webpage`,
  url: `${SITE_URL}${PATH}`,
  name: 'Cleaning services in Volusia County',
  description: metadata.description,
  inLanguage: 'en-US',
  isPartOf: WEBSITE_REF,
  about: BUSINESS_REF,
  primaryImageOfPage: {
    '@type': 'ImageObject',
    url: `${SITE_URL}/images/swans_divas.jpg`,
  },
  mainEntity: {
    '@type': 'ItemList',
    numberOfItems: allServices.length,
    itemListElement: allServices.map((service, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: service.name,
      url: `${SITE_URL}${service.href}`,
    })),
  },
});

function ServiceRow({ service, flip }) {
  return (
    <article className="grid items-center gap-x-16 gap-y-8 md:grid-cols-2 lg:grid-cols-12">
      <RoomPhoto
        src={service.image}
        alt={service.alt}
        sizes="(min-width: 1024px) 56vw, (min-width: 768px) 48vw, 100vw"
        className={`aspect-[4/3] md:aspect-square lg:col-span-7 lg:aspect-[3/2] ${flip ? '-mr-6 md:order-2 md:mr-0' : '-ml-6 md:ml-0'}`}
      />
      <div className="lg:col-span-5">
        <h3 className="font-display text-3xl leading-tight text-slate-900 lg:text-4xl">
          <Link href={service.href} className="hover:text-diva-pink-700">
            {service.name}
          </Link>
        </h3>
        <p className="mt-4 text-lg leading-relaxed text-slate-700">{service.what}</p>
        <dl className="mt-6 divide-y divide-slate-900/20 border-y border-slate-900/20">
          {[['Who it suits', service.who], ['Price', service.price]].map(([term, detail]) => (
            <div key={term} className="grid grid-cols-[6.5rem_1fr] gap-4 py-4 leading-relaxed md:max-lg:block">
              <dt className="text-sm font-semibold leading-relaxed text-slate-900">{term}</dt>
              <dd className="text-slate-700">{detail}</dd>
            </div>
          ))}
        </dl>
        <Link
          href={service.href}
          className="group mt-4 inline-block text-balance py-2.5 font-semibold text-diva-pink-700 hover:text-diva-pink-800"
        >
          More on {service.linkName}
          <ArrowRight size={16} aria-hidden className="ml-1.5 inline transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  );
}

function ServiceBand({ eyebrow, title, intro, items, tone }) {
  return (
    <section className={`overflow-hidden py-20 md:py-28 ${tone === 'sand' ? 'bg-diva-sand-100' : 'bg-white'}`}>
      <div className="container mx-auto px-6">
        <SectionIntro eyebrow={eyebrow} title={title} lead={intro} />
        <div className="space-y-16 md:space-y-24">
          {items.map((service, i) => (
            <ServiceRow key={service.href} service={service} flip={i % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default function ServicesHubPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageLd) }}
      />
      <ServiceHero
        eyebrow="What we do"
        title="Cleaning services in Volusia County"
        subtitle="Most of our work is vacation rental turnovers for Airbnb and VRBO hosts. We also clean the homes people live in, with the same checklist and the same crews."
        image="/images/swans_divas.jpg"
        imageAlt="Towel swans and a welcome treat staged on a freshly made bed in a beach rental"
        breadcrumbs={breadcrumbs}
      />
      <ServiceBand
        eyebrow="For rental hosts"
        title="Airbnb, VRBO, and vacation rental cleaning"
        intro={
          <>
            Turnovers are priced per job by bedroom count, never by the hour. Every rate is on our{' '}
            <Link href="/pricing" className={LINK_CLASS}>
              pricing page
            </Link>
            .
          </>
        }
        items={hostServices}
      />
      <ServiceBand
        eyebrow="For homeowners"
        title="House cleaning, deep cleans, and move-outs"
        intro={
          <>
            Homes vary more than rentals, so these are quoted on your details and the number comes
            back within 24 hours. We clean in every town on our{' '}
            <Link href="/cleaning" className={LINK_CLASS}>
              service areas
            </Link>{' '}
            page.
          </>
        }
        items={homeServices}
        tone="sand"
      />
      <CTABand
        title="Not sure which one you need?"
        subtitle="Tell us about the property and what changed. We will suggest the right service and send a free quote within 24 hours."
      />
    </>
  );
}
