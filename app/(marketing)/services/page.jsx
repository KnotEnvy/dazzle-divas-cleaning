import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import ServiceHero from '../../components/service/ServiceHero';
import CTABand from '../../components/service/CTABand';
import Reveal from '../../components/motion/Reveal';
import { SITE_URL, BUSINESS_REF, WEBSITE_REF, graph } from '../../lib/seo';

const PATH = '/services';

export const metadata = {
  title: 'Cleaning Services for Hosts & Homes, Volusia',
  description:
    'Airbnb and vacation rental turnovers, same-day cleaning, property management, house cleaning, deep cleans and move-outs across Volusia County. Quotes in 24 hours.',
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
  'font-semibold text-diva-pink-600 hover:text-diva-pink-700 underline underline-offset-2';

// Every line below restates what the service's own page already says.
const hostServices = [
  {
    href: '/services/vacation-rental-turnover',
    name: 'Airbnb & vacation rental turnover',
    image: '/images/master_divas.jpg',
    alt: 'Pristine staged bedroom in a Volusia County vacation rental',
    what: 'The clean between checkout and check-in. Guest-ready in 2–4 hours, with linens and laundry, restocking, and a 30-point photo checklist sent to your phone before we leave.',
    who: 'Airbnb and VRBO hosts with back-to-back bookings and tight checkout-to-check-in windows.',
    price: 'From $100 for a studio or 1 bedroom, set by bedroom count.',
  },
  {
    href: '/services/emergency-cleaning',
    name: 'Emergency & same-day cleaning',
    image: '/images/livingroom_divas.jpg',
    alt: 'Clean, staged living room ready for vacation rental guests',
    what: 'For a surprise booking, a cleaner who did not show, or a property after a storm. We answer the phone 24/7 and aim to respond within 2 hours.',
    who: 'Hosts whose plans changed today.',
    price: 'No same-day surcharge. Any emergency fee is quoted before we dispatch.',
  },
  {
    href: '/services/property-management',
    name: 'Property management cleaning',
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
    image: '/images/diningRoom_divas.jpg',
    alt: 'Dining room with a spotless glass table, woven chairs, and white plantation shutters',
    what: 'Weekly, bi-weekly, monthly, or one-time cleaning of the home you live in, held to the standard we use on rentals.',
    who: 'Year-round homeowners, second-home owners, and snowbirds.',
    price: 'Custom quote within 24 hours.',
  },
  {
    href: '/services/deep-cleaning',
    name: 'Deep cleaning',
    image: '/images/kitchen_divas.jpg',
    alt: 'Bright kitchen with a white range, dishwasher, and wiped-down cabinets in a Volusia County rental',
    what: 'The work regular cleans skip: ceiling fans, baseboards, grout, and the inside of cabinets and appliances.',
    who: 'Homes and rentals opening for the season, after a renovation or a long stay, or before listing photos.',
    price: 'Twice the standard clean for the home, with a $200 minimum.',
  },
  {
    href: '/services/move-in-move-out-cleaning',
    name: 'Move-in & move-out cleaning',
    image: '/images/bath2_divas.jpg',
    alt: 'Tiled walk-in shower and wood vanity with a round mirror, cleaned and staged for guests',
    what: 'An empty-home clean that reaches inside cabinets, drawers, closets, and appliances, timed to your lease end or closing date.',
    who: 'Tenants at the end of a lease, and owners before or after a closing.',
    price: 'Custom quote within 24 hours.',
  },
  {
    href: '/services/eco-friendly-cleaning',
    name: 'Eco-friendly cleaning',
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
    <Reveal>
      <article className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-12">
        <div
          className={`relative aspect-[4/3] overflow-hidden rounded-3xl bg-slate-200 shadow-xl ${
            flip ? 'md:order-2' : ''
          }`}
        >
          <Image
            src={service.image}
            alt={service.alt}
            fill
            sizes="(min-width: 1536px) 720px, (min-width: 1280px) 592px, (min-width: 1024px) 464px, (min-width: 768px) 336px, calc(100vw - 48px)"
            className="object-cover"
          />
        </div>
        <div>
          <h3 className="text-2xl font-bold text-slate-900">
            <Link href={service.href} className="hover:text-diva-pink-700">
              {service.name}
            </Link>
          </h3>
          <p className="mt-4 text-lg leading-relaxed text-slate-700">{service.what}</p>
          <dl className="mt-5 space-y-3 text-slate-600">
            <div>
              <dt className="eyebrow text-slate-600">Who it suits</dt>
              <dd className="mt-1 leading-relaxed">{service.who}</dd>
            </div>
            <div>
              <dt className="eyebrow text-slate-600">Price</dt>
              <dd className="mt-1 leading-relaxed">{service.price}</dd>
            </div>
          </dl>
          <Link
            href={service.href}
            className="mt-6 inline-flex items-center gap-1 font-semibold text-diva-pink-600 transition-all hover:gap-2"
          >
            More on {service.name.toLowerCase()}
            <ArrowRight size={16} aria-hidden />
          </Link>
        </div>
      </article>
    </Reveal>
  );
}

function ServiceBand({ eyebrow, title, intro, items, tone }) {
  return (
    <section className={`py-20 md:py-28 ${tone === 'sand' ? 'bg-diva-sand-100' : 'bg-white'}`}>
      <div className="container mx-auto px-6">
        <div className="mb-14 max-w-3xl">
          <Reveal>
            <span className="eyebrow">{eyebrow}</span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="section-title mt-3 text-slate-900">{title}</h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-5 text-lg leading-relaxed text-slate-600">{intro}</p>
          </Reveal>
        </div>
        <div className="space-y-16 md:space-y-20">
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
