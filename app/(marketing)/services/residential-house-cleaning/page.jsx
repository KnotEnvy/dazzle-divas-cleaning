import Link from 'next/link';
import {
  Repeat,
  Clock,
  Home,
  MapPin,
  MessageSquare,
  Sparkles,
  ClipboardList,
  CalendarRange,
  UtensilsCrossed,
  Bath,
  BedDouble,
  Sofa,
  Ruler,
  Refrigerator,
  Leaf,
  Camera,
} from 'lucide-react';
import ServiceHero from '../../../components/service/ServiceHero';
import AtAGlance from '../../../components/service/AtAGlance';
import ProcessSteps from '../../../components/service/ProcessSteps';
import IncludedChecklist from '../../../components/service/IncludedChecklist';
import ServiceFAQ from '../../../components/service/ServiceFAQ';
import CrossSell from '../../../components/service/CrossSell';
import CTABand from '../../../components/service/CTABand';
import { BUSINESS_REF, AREA_SERVED, webPageNode, graph } from '../../../lib/seo';
import { photo } from '../../../components/inner/subjects';
import PriceFactors from '../_components/PriceFactors';
import WhoItsFor from '../_components/WhoItsFor';

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://www.dazzledivascleaning.com';
const PATH = '/services/residential-house-cleaning';
const QUOTE_HREF = '/?service=residential#contact';

export const metadata = {
  title: 'House Cleaning Service in Volusia County, FL',
  description:
    'Weekly, bi-weekly, monthly and one-time house cleaning in Ormond Beach, Port Orange, New Smyrna Beach and across Volusia County. Quotes within 24 hours.',
  alternates: { canonical: PATH, types: { 'text/markdown': `${PATH}.md` } },
  openGraph: {
    title: 'House Cleaning Service in Volusia County, FL',
    description:
      'Recurring and one-time house cleaning for homeowners, second-home owners, and snowbirds, held to a vacation-rental standard.',
    url: `${SITE_URL}${PATH}`,
  },
};

const breadcrumbs = [
  { name: 'Home', href: '/' },
  { name: 'Services', href: '/services' },
  { name: 'Residential House Cleaning' },
];

const stats = [
  { icon: Repeat, value: 'Recurring', label: 'Weekly, bi-weekly, or monthly' },
  { icon: Clock, value: '24 hr', label: 'Custom quote turnaround' },
  { icon: Home, value: '550+', label: 'Properties cleaned a year' },
  { icon: MapPin, value: '15+', label: 'Cities served' },
];

const steps = [
  {
    icon: MessageSquare,
    title: 'Describe your home',
    description:
      'Share square footage, bedroom and bathroom count, pets, and the rooms that matter most. A custom quote comes back within 24 hours.',
  },
  {
    icon: Sparkles,
    title: 'Reset visit',
    description:
      'The first clean brings the whole house up to standard, corners and edges included, so later visits maintain it instead of catching up.',
  },
  {
    icon: ClipboardList,
    title: 'A written routine',
    description:
      'Your preferences become notes the crew follows every time: which products, which rooms first, where the dog waits.',
  },
  {
    icon: CalendarRange,
    title: 'Adjust as life changes',
    description:
      "Switch cadence, add a deep clean before the holidays, or move a visit around travel with 48 hours' notice.",
  },
];

const categories = [
  {
    icon: UtensilsCrossed,
    name: 'Kitchen',
    items: [
      'Counters and backsplash degreased',
      'Stovetop and range hood wiped',
      'Microwave cleaned inside and out',
      'Sink scrubbed, faucet shined',
      'Cabinet fronts and pulls wiped',
    ],
  },
  {
    icon: Bath,
    name: 'Bathrooms',
    items: [
      'Tub, shower, and glass descaled',
      'Toilet cleaned from base to tank',
      'Vanity and mirror streak-free',
      'Towels folded or hung neatly',
      'Floors washed, edges included',
    ],
  },
  {
    icon: BedDouble,
    name: 'Bedrooms',
    items: [
      'Beds made; linens changed on request',
      'Nightstands and dressers dusted',
      'Mirrors and glass polished',
      'Carpet vacuumed, hard floors mopped',
      'Wastebaskets emptied',
    ],
  },
  {
    icon: Sofa,
    name: 'Living areas',
    items: [
      'Shelves and decor dusted',
      'Glass tables and sliders cleaned',
      'Remotes, switches, and handles wiped',
      'Cushions straightened, throws folded',
      'Floors vacuumed and mopped',
    ],
  },
];

const pricingFactors = [
  {
    icon: Ruler,
    title: 'Square footage',
    description:
      'More floor means more time. Many small rooms also take longer than one open plan.',
  },
  {
    icon: Bath,
    title: 'Bedrooms and bathrooms',
    description:
      'Bathrooms carry the most detail work per square foot, so the count matters as much as size.',
  },
  {
    icon: Repeat,
    title: 'Visit frequency',
    description:
      'Weekly service stays ahead of buildup, so each visit is lighter than a monthly one.',
  },
  {
    icon: Sparkles,
    title: 'Current condition',
    description:
      'If it has been a while, the first visit is a reset and is priced on its own.',
  },
  {
    icon: Refrigerator,
    title: 'Add-ons',
    description:
      'Inside the oven, inside the fridge, and interior windows can be added to any visit.',
  },
  {
    icon: Leaf,
    title: 'Product preference',
    description:
      'Want non-toxic or fragrance-conscious products? Say so up front and your quote reflects it.',
  },
];

const audiences = [
  {
    title: 'Year-round homeowners',
    description:
      'Weekly or bi-weekly visits keep kitchens and bathrooms from ever reaching scrub-day territory.',
  },
  {
    title: 'Second-home owners',
    description:
      'We clean before you arrive and after you leave, so the house is ready the moment you pull in.',
  },
  {
    title: 'Snowbirds',
    description: (
      <>
        Open the house in the fall with a thorough clean, keep a monthly routine through the
        season, and close it out in spring before summer humidity sets in. Our{' '}
        <Link href="/guides/snowbird-season-cleaning-volusia" className="font-semibold text-diva-pink-700 hover:text-diva-pink-800 underline underline-offset-2">snowbird season guide</Link> covers the details.
      </>
    ),
  },
  {
    title: 'Moving in or out',
    description: (
      <>
        Empty-home cleans timed around your lease end or closing date. See{' '}
        <Link href="/services/move-in-move-out-cleaning" className="font-semibold text-diva-pink-700 hover:text-diva-pink-800 underline underline-offset-2">move-in and move-out cleaning</Link>.
      </>
    ),
  },
];

const faqs = [
  {
    question: 'Do you clean homes that are not vacation rentals?',
    answer:
      'Yes. We are vacation-rental specialists first, and that is the point: the habits that earn hosts five-star reviews, like streak-free glass and neatly made beds, carry straight into a home you live in.',
  },
  {
    question: 'How often should I schedule a house cleaning?',
    answer:
      'Bi-weekly suits most households that tidy up between visits. Weekly fits homes with young kids, pets, or a lot of cooking, and monthly fits light-use homes and second homes. You can change cadence whenever your needs change.',
  },
  {
    question: 'Do you offer move-in and move-out cleaning?',
    answer:
      'Yes. They are booked as one-time jobs and focus on what an empty home reveals: cabinet and drawer interiors, closet shelves, baseboards, and appliance interiors. Give us your closing or lease date and we schedule around it.',
  },
  {
    question: 'Can you look after a second home or snowbird residence?',
    answer:
      'Yes. A common setup is an arrival clean, a departure clean, and a monthly visit in between. Departure cleans take out the trash and, on request, clear perishables so nothing greets you next time.',
  },
  {
    question: 'Do I need to be home during the clean?',
    answer:
      'No. A door code or lockbox works fine. Please send any access change at least 24 hours before the visit, secure pets and valuables, and point out anything fragile.',
  },
  {
    question: 'What happens if something is missed?',
    answer:
      'Tell us within 24 hours and we come back to fix it at no charge. That satisfaction guarantee is written into our terms of service and covers anything within the standard scope.',
  },
];

const crossSell = [
  {
    icon: Sparkles,
    title: 'Deep cleaning',
    description:
      'Book one before recurring service starts, or seasonally, to reach baseboards, ceiling fans, grout, and the inside of every cabinet.',
    href: '/services/deep-cleaning',
  },
  {
    icon: Leaf,
    title: 'Eco-friendly cleaning',
    description:
      'Non-toxic, fragrance-conscious products on request for households with kids, pets, or sensitivities.',
    href: '/services/eco-friendly-cleaning',
  },
  {
    icon: Camera,
    title: 'Vacation rental turnover',
    description:
      'Renting the place out between your own stays? Photo-verified turnovers keep guests and reviews happy.',
    href: '/services/vacation-rental-turnover',
  },
];

const serviceNode = {
  '@type': 'Service',
  '@id': `${SITE_URL}${PATH}#service`,
  name: 'Residential House Cleaning',
  serviceType: 'House Cleaning',
  description:
    'Recurring and one-time residential cleaning for homeowners throughout Volusia County.',
  provider: BUSINESS_REF,
  areaServed: AREA_SERVED,
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Residential Cleaning Options',
    itemListElement: [
      {
        '@type': 'Offer',
        name: 'Recurring house cleaning',
        description:
          'Weekly, bi-weekly, or monthly visits. Custom quote within 24 hours.',
      },
      {
        '@type': 'Offer',
        name: 'One-time house cleaning',
        description:
          'A single full-home clean for owner arrivals, departures, or special occasions.',
      },
      {
        '@type': 'Offer',
        name: 'Move-in / move-out cleaning',
        description:
          'Empty-home clean including cabinet, drawer, closet, and appliance interiors.',
      },
    ],
  },
  url: `${SITE_URL}${PATH}`,
};

const pageLd = graph(
  serviceNode,
  webPageNode({
    path: PATH,
    name: metadata.title,
    description: metadata.description,
    image: '/images/diningRoom_divas.jpg',
    imageAlt: 'Streak-free glass dining table with woven coastal chairs staged beneath a beaded chandelier',
    about: { '@id': serviceNode['@id'] },
  }),
);

export default function ResidentialHouseCleaningPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageLd) }}
      />
      <ServiceHero
        quoteHref={QUOTE_HREF}
        subject="residential"
        eyebrow="Hospitality-grade home cleaning"
        title="House cleaning in Volusia County"
        subtitle="Recurring and one-time cleaning for Volusia County homes, finished to the standard we hold for five-star vacation rentals. Weekly, bi-weekly, monthly, or just once."
        image="/images/diningRoom_divas.jpg"
        imageAlt="Streak-free glass dining table with woven coastal chairs staged beneath a beaded chandelier"
        breadcrumbs={breadcrumbs}
      />
      <AtAGlance items={stats} />
      <ProcessSteps
        subject="residential"
        eyebrow="From first call to routine"
        title="Four steps to a home that stays clean"
        subtitle="Recurring cleaning works when the first visit sets a baseline and every visit after protects it. Here is how we set that up."
        steps={steps}
      />
      <IncludedChecklist
        subject="residential"
        eyebrow="Every visit"
        title="What a residential clean covers"
        subtitle="Each visit covers kitchen, bathrooms, bedrooms, and living areas, finished with a hotel housekeeper's eye rather than a quick once-over."
        categories={categories}
      />
      <PriceFactors
        quoteHref={QUOTE_HREF}
        title="A custom quote within 24 hours"
        lead="House cleaning has no one-size price, so we quote each home on its details and send the number within 24 hours. Six factors move it most."
        factors={pricingFactors}
        note={
          <>
            <strong className="text-slate-900">Why no price list?</strong> Vacation-rental turnovers{' '}
            <Link href="/services/vacation-rental-turnover" className="font-semibold text-diva-pink-700 hover:text-diva-pink-800 underline underline-offset-2">start at $100</Link>{' '}
            because their scope is fixed and repeatable. A lived-in home varies far more, so a quote
            built on your details is more honest than a range.
          </>
        }
      />
      <WhoItsFor
        tone="sand"
        title="Residents, second-home owners, and snowbirds"
        lead={
          <>
            Residential service fits anyone who owns a home in Volusia County, and the schedule is
            shaped around how often you are actually in it. We clean homes in{' '}
            <Link href="/cleaning/ormond-beach" className="font-semibold text-diva-pink-700 hover:text-diva-pink-800 underline underline-offset-2">Ormond Beach</Link>,{' '}
            <Link href="/cleaning/port-orange" className="font-semibold text-diva-pink-700 hover:text-diva-pink-800 underline underline-offset-2">Port Orange</Link>,{' '}
            <Link href="/cleaning/new-smyrna-beach" className="font-semibold text-diva-pink-700 hover:text-diva-pink-800 underline underline-offset-2">New Smyrna Beach</Link>, and across the county.
          </>
        }
        items={audiences}
        photo={{ ...photo('turnover-21'), tool: 'clean-squeegee' }}
      />
      <ServiceFAQ
        eyebrow="Common questions"
        title="What homeowners ask before booking"
        items={faqs}
      />
      <CrossSell title="Pair it with" items={crossSell} />
      <CTABand
        quoteHref={QUOTE_HREF}
        title="Come home to a hotel-clean house"
        subtitle="Tell us about your home and how often you want us there. Your custom quote arrives within 24 hours."
      />
    </>
  );
}
