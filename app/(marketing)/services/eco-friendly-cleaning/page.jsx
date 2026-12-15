import Link from 'next/link';
import {
  Leaf,
  Wind,
  PawPrint,
  Clock,
  MessageSquare,
  HeartHandshake,
  SprayCan,
  Camera,
  Home,
  Sparkles,
  Truck,
  Layers,
  Ruler,
  Droplets,
  Repeat,
  Check,
} from 'lucide-react';
import ServiceHero from '../../../components/service/ServiceHero';
import AtAGlance from '../../../components/service/AtAGlance';
import ProcessSteps from '../../../components/service/ProcessSteps';
import IncludedChecklist from '../../../components/service/IncludedChecklist';
import ServiceFAQ from '../../../components/service/ServiceFAQ';
import CrossSell from '../../../components/service/CrossSell';
import CTABand from '../../../components/service/CTABand';
import { BUSINESS_REF, AREA_SERVED, webPageNode, graph } from '../../../lib/seo';
import SectionIntro from '../../../components/inner/SectionIntro';
import PriceFactors from '../_components/PriceFactors';
import RoomPhoto from '../_components/RoomPhoto';

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://www.dazzledivascleaning.com';
const PATH = '/services/eco-friendly-cleaning';

export const metadata = {
  title: 'Eco-Friendly Cleaning in Volusia County, FL',
  description:
    'Non-toxic, fragrance-conscious products on request for vacation rentals and homes in Volusia County. Same checklist and photo verification. Quote in 24 hours.',
  alternates: { canonical: PATH, types: { 'text/markdown': `${PATH}.md` } },
  openGraph: {
    title: 'Eco-Friendly Cleaning in Volusia County, FL',
    description:
      'Green products on any service we offer, from turnovers to deep cleans. Same checklist, same finish, gentler chemistry.',
    url: `${SITE_URL}${PATH}`,
  },
};

const breadcrumbs = [
  { name: 'Home', href: '/' },
  { name: 'Services', href: '/services' },
  { name: 'Eco-Friendly Cleaning' },
];

const stats = [
  { icon: Leaf, value: 'Opt-in', label: 'Green kit on any service' },
  { icon: Wind, value: 'Low-scent', label: 'Fragrance-conscious options' },
  { icon: PawPrint, value: 'Pet-aware', label: 'Picked with kids and pets in mind' },
  { icon: Clock, value: '24 hr', label: 'Custom quote turnaround' },
];

const steps = [
  {
    icon: MessageSquare,
    title: 'Ask when you book',
    description:
      'Mention it on the quote form or by phone, for one visit or as your default.',
  },
  {
    icon: HeartHandshake,
    title: 'Tell us who it is for',
    description:
      'Allergies, fragrance sensitivity, a crawling baby, a dog that naps on the tile: the details shape which products we reach for.',
  },
  {
    icon: SprayCan,
    title: 'We bring the green kit',
    description:
      'The crew arrives with our eco-friendly cleaning kit, so there is nothing for you to buy or store.',
  },
  {
    icon: Camera,
    title: 'Same scope, same proof',
    description:
      'Nothing drops off the checklist. Turnovers still end with photo verification sent to your phone before the crew leaves.',
  },
];

const categories = [
  {
    icon: Camera,
    name: 'Rental turnovers',
    items: [
      'Gentler products between stays',
      'Fragrance-conscious for sensitive guests',
      'Suited to pet-friendly listings',
      'Linens and restock as usual',
      '30-point photo verification kept',
    ],
  },
  {
    icon: Home,
    name: 'Residential visits',
    items: [
      'Weekly, bi-weekly, or monthly',
      'Counters where food is prepped',
      'Floors where kids crawl and pets nap',
      'Low-odor bathroom cleaning',
      'Nursery and playroom surfaces',
    ],
  },
  {
    icon: Sparkles,
    name: 'Deep cleans',
    items: [
      'Grout and scale, given more dwell time',
      'Appliance interiors near food',
      'Baseboards, fans, and fixtures',
      'Cabinet interiors and shelves',
      'Post-renovation dust removal',
    ],
  },
  {
    icon: Truck,
    name: 'One-time jobs',
    items: [
      'Move-in and move-out cleans',
      'Owner-arrival cleans',
      'Pre-listing cleans',
      'Same-day and emergency requests',
      'New-baby or new-pet homecomings',
    ],
  },
];

const changes = [
  'The chemistry: non-toxic formulas take the place of harsher conventional cleaners.',
  'The scent: fragrance-conscious products, so a room smells clean rather than perfumed.',
  'The residue: fewer harsh chemicals left on surfaces that small hands, paws, and bare feet touch.',
  'Sometimes the time: heavy soap scum or hard-water scale may need longer contact and more scrubbing.',
];

const staysSame = [
  'The checklist: every item in your turnover, residential, or deep-clean scope still gets done.',
  'The finish: streak-free glass, clear grout lines, beds made with care.',
  'The proof: turnovers still close out with 30-point photo verification.',
  'The guarantee: report an issue within 24 hours and we come back at no charge.',
];

const pricingFactors = [
  {
    icon: Layers,
    title: 'Which service you book',
    description:
      'Turnovers start at $100 by bedroom count and deep cleans at $200; residential cleans are quoted individually.',
  },
  {
    icon: Ruler,
    title: 'Size of the property',
    description:
      'Square footage and the number of bedrooms and bathrooms drive the time on site.',
  },
  {
    icon: Droplets,
    title: 'Condition and buildup',
    description:
      'Heavy scale or grease can need extra dwell time when the products are gentler.',
  },
  {
    icon: Repeat,
    title: 'How often we come',
    description:
      'Recurring visits stay lighter than one-time resets, with or without the green kit.',
  },
  {
    icon: Leaf,
    title: 'Product preference',
    description:
      'If a specific brand or product line you request changes the cost, your quote says so plainly.',
  },
];

const faqs = [
  {
    question: 'Can I get eco-friendly cleaning on any service?',
    answer:
      'Yes. Turnovers, residential visits, deep cleans, move-outs, and emergency jobs can all be booked with our eco-friendly kit. Ask when you request a quote, or tell us once and we make it the default for your property.',
  },
  {
    question: 'Does green cleaning work as well as regular cleaning?',
    answer:
      'For everyday dirt and grease, yes: the checklist and finish do not change. The honest exception is heavy buildup such as hard-water scale, which can take more contact time with gentler products.',
  },
  {
    question: 'Are the products safe around kids and pets?',
    answer:
      'They are chosen with kids and pets in mind. Our terms still ask that pets be secured while we work, mainly because doors are opening and closing, and little ones should stay off freshly mopped floors until they dry.',
  },
  {
    question: 'Can you use fragrance-conscious products for guests with allergies?',
    answer:
      'Yes, on request. Hosts with allergy-aware or pet-friendly listings can mention it in the listing so guests know before they book.',
  },
  {
    question: 'Does eco-friendly cleaning cost more?',
    answer:
      'It depends on the service, the property, and the products you want. Your quote, returned within 24 hours, shows whether your product choice changes the price.',
  },
  {
    question: 'Do I need to supply the products?',
    answer:
      'No. The crew brings our green cleaning kit. If you already use a brand you trust, tell us, and if we can work with it we note it for every visit.',
  },
];

const crossSell = [
  {
    icon: Camera,
    title: 'Vacation rental turnover',
    description:
      'Between-guest cleans with photo verification. Ask for the green kit on every checkout.',
    href: '/services/vacation-rental-turnover',
  },
  {
    icon: Home,
    title: 'Residential house cleaning',
    description:
      'Recurring or one-time cleans for the home you live in, with non-toxic products as your default.',
    href: '/services/residential-house-cleaning',
  },
  {
    icon: Sparkles,
    title: 'Deep cleaning',
    description:
      'Fans, grout, baseboards, and appliance interiors, cleaned top to bottom with gentler products.',
    href: '/services/deep-cleaning',
  },
];

const serviceNode = {
  '@type': 'Service',
  '@id': `${SITE_URL}${PATH}#service`,
  name: 'Eco-Friendly Cleaning',
  serviceType: 'Eco-Friendly Cleaning',
  description:
    'Green cleaning using eco-friendly, non-toxic products safe for guests, families, and pets.',
  provider: BUSINESS_REF,
  areaServed: AREA_SERVED,
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Eco-Friendly Cleaning Options',
    itemListElement: [
      {
        '@type': 'Offer',
        name: 'Eco-friendly vacation rental turnover',
        description:
          'Standard turnover scope and photo verification with non-toxic products.',
      },
      {
        '@type': 'Offer',
        name: 'Eco-friendly residential cleaning',
        description:
          'Recurring or one-time home cleaning with fragrance-conscious products.',
      },
      {
        '@type': 'Offer',
        name: 'Eco-friendly deep cleaning',
        description:
          'Top-to-bottom deep clean using gentler, non-toxic products.',
      },
    ],
  },
  url: `${SITE_URL}${PATH}`,
};

function Tradeoffs({ title, items, icon: Icon }) {
  return (
    <div className="border-t border-slate-900/20 pt-6">
      <h3 className="font-display text-2xl leading-tight text-slate-900">{title}</h3>
      <ul className="mt-5 space-y-4">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2.5 leading-snug text-slate-700">
            <Icon size={17} aria-hidden className="mt-0.5 shrink-0 text-diva-pink-600" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function GreenTradeoffs({ changeItems, sameItems }) {
  return (
    <section className="overflow-hidden bg-diva-sand-100 py-20 md:py-28">
      <div className="container mx-auto px-6 lg:grid lg:grid-cols-12 lg:items-center lg:gap-20">
        <div className="lg:col-span-7">
          <SectionIntro
            eyebrow="Straight answers"
            title="What going green changes, and what it does not"
            lead="The products change; the standard does not. Here is exactly where you will notice a difference."
            className="mb-10"
          />
          <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
            <Tradeoffs title="What changes" items={changeItems} icon={Leaf} />
            <Tradeoffs title="What stays the same" items={sameItems} icon={Check} />
          </div>
          <p className="mt-10 border-t-2 border-slate-900 pt-6 leading-relaxed text-slate-700">
            <strong className="text-slate-900">One honest caveat:</strong>{' '}
            cleaning and disinfecting are different jobs. If a surface truly
            needs disinfecting, for example after a guest was sick, we will
            tell you and agree on the product with you first.
          </p>
        </div>
        <RoomPhoto
          src="/images/bath2_divas.jpg"
          alt="Tiled walk-in shower and wood vanity with a round mirror, cleaned and staged for guests"
          sizes="(min-width: 1024px) 40vw, 100vw"
          tool="clean-spray"
          className="-mr-6 mt-14 aspect-[4/3] lg:order-first lg:col-span-5 lg:mr-0 lg:mt-0 lg:aspect-[4/5]"
        />
      </div>
    </section>
  );
}

const pageLd = graph(
  serviceNode,
  webPageNode({
    path: PATH,
    name: metadata.title,
    description: metadata.description,
    image: '/images/gallery/turnover-20-living-room.jpg',
    imageAlt: 'Living room after a Dazzle Divas turnover: freshly vacuumed rug facing wide-open windows',
    about: { '@id': serviceNode['@id'] },
  }),
);

export default function EcoFriendlyCleaningPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageLd) }}
      />
      <ServiceHero
        subject="eco"
        eyebrow="Green cleaning on request"
        title="Eco-friendly cleaning"
        subtitle="Non-toxic, fragrance-conscious products on any service we offer, from a same-day turnover to a deep clean. Chosen with guests, kids, and pets in mind."
        image="/images/gallery/turnover-20-living-room.jpg"
        imageAlt="Living room after a Dazzle Divas turnover: freshly vacuumed rug facing wide-open windows"
        breadcrumbs={breadcrumbs}
      />
      <AtAGlance items={stats} />
      <ProcessSteps
        subject="eco"
        eyebrow="Booking it"
        title="Going green takes one sentence"
        subtitle="Ask for eco-friendly products when you request a quote, and we switch kits for that visit or for every visit after."
        steps={steps}
      />
      <IncludedChecklist
        subject="eco"
        eyebrow="Available on every service"
        title="Book any service the green way"
        subtitle="Eco-friendly products are an option on everything we do, not a separate, stripped-down clean."
        categories={categories}
      />
      <PriceFactors
        title="Priced with your service, quoted in 24 hours"
        lead="Eco-friendly is a product choice layered onto the service you pick, so it is priced inside that quote, returned within 24 hours."
        factors={pricingFactors}
        note={
          <>
            <strong className="text-slate-900">Nothing buried in the price.</strong> If your product
            choice changes the price, the quote tells you, and the published{' '}
            <Link href="/pricing" className="font-semibold text-diva-pink-700 hover:text-diva-pink-800 underline underline-offset-2">turnover rates</Link>{' '}
            stay the starting point for rentals.
          </>
        }
      />
      <GreenTradeoffs changeItems={changes} sameItems={staysSame} />
      <ServiceFAQ
        eyebrow="Common questions"
        title="What families and hosts ask about green cleaning"
        items={faqs}
      />
      <CrossSell title="Book any of these the green way" items={crossSell} />
      <CTABand
        title="Want a greener clean?"
        subtitle="Mention eco-friendly products when you ask for a quote. We will price it within 24 hours."
      />
    </>
  );
}
