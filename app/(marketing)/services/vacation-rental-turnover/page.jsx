import Link from 'next/link';
import {
  Clock,
  Camera,
  Zap,
  Shield,
  CalendarCheck,
  Sparkles,
  Package,
  Bed,
  ShowerHead,
  UtensilsCrossed,
  Sofa,
  Building,
  Home,
} from 'lucide-react';
import ServiceHero from '../../../components/service/ServiceHero';
import AtAGlance from '../../../components/service/AtAGlance';
import ProcessSteps from '../../../components/service/ProcessSteps';
import IncludedChecklist from '../../../components/service/IncludedChecklist';
import PricingGrid from '../../../components/service/PricingGrid';
import BeforeAfter from '../../../components/service/BeforeAfter';
import ServiceFAQ from '../../../components/service/ServiceFAQ';
import CrossSell from '../../../components/service/CrossSell';
import CTABand from '../../../components/service/CTABand';
import { BUSINESS_REF, AREA_SERVED, webPageNode, graph } from '../../../lib/seo';

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://www.dazzledivascleaning.com';
const PATH = '/services/vacation-rental-turnover';

export const metadata = {
  title: 'Airbnb Turnover Cleaning in Volusia County, FL',
  description:
    'Airbnb and VRBO turnover cleaning in Volusia County: 2–4 hour turnaround, 30-point photo verification, linens and restock. From $100. Quotes within 24 hours.',
  alternates: { canonical: PATH, types: { 'text/markdown': `${PATH}.md` } },
  openGraph: {
    title: 'Airbnb Turnover Cleaning in Volusia County, FL',
    description:
      'Photo-verified, guest-ready turnovers in 2-4 hours. 550+ vacation rentals cleaned a year across Volusia County.',
    url: `${SITE_URL}${PATH}`,
  },
};

const breadcrumbs = [
  { name: 'Home', href: '/' },
  { name: 'Services', href: '/services' },
  { name: 'Vacation Rental Turnover' },
];

const stats = [
  { icon: Clock, value: '2-4 hr', label: 'Average turnover' },
  { icon: Camera, value: '30+ pt', label: 'Photo checklist' },
  { icon: Zap, value: 'Same-day', label: 'Booking available' },
  { icon: Shield, value: '5-star', label: 'Review protection' },
];

const steps = [
  {
    icon: CalendarCheck,
    title: 'Pre-arrival check',
    description:
      'We confirm your checkout time, sync our crew schedule, and review property-specific notes before we ever set foot in your rental.',
  },
  {
    icon: Sparkles,
    title: 'Full clean & laundry',
    description:
      'Every surface wiped, beds stripped and remade, towels rotated, floors vacuumed and mopped. Hospitality-grade, not house-cleaning grade.',
  },
  {
    icon: Package,
    title: 'Restock & stage',
    description:
      'Toilet paper, hand soap, coffee, paper towels — all replenished. Welcome touches reset to your standard, ready for the next 5-star review.',
  },
  {
    icon: Camera,
    title: 'Photo verification',
    description:
      "30-point photo checklist sent to your phone before we leave. If anything's missed, we return at no charge.",
  },
];

const categories = [
  {
    icon: Bed,
    name: 'Bedrooms',
    items: [
      'Linens stripped & remade',
      'All surfaces wiped & sanitized',
      'Carpets vacuumed, hard floors mopped',
      'Mirrors & glass cleaned',
      'Trash removed',
    ],
  },
  {
    icon: ShowerHead,
    name: 'Bathrooms',
    items: [
      'Toilets, showers, tubs scrubbed',
      'Sinks & faucets polished',
      'Mirrors streak-free',
      'Fresh towels staged',
      'Toiletries restocked',
    ],
  },
  {
    icon: UtensilsCrossed,
    name: 'Kitchen',
    items: [
      'Dishes loaded & run',
      'Counters, stove, microwave wiped',
      'Fridge interior checked & wiped',
      'Trash & recycling out',
      'Coffee, paper towels restocked',
    ],
  },
  {
    icon: Sofa,
    name: 'Living & outdoor',
    items: [
      'Floors vacuumed & mopped',
      'Dust & surface wipe-down',
      'Sliding doors & glass cleaned',
      'Patio swept, grill checked',
      'AC reset to guest-ready temp',
    ],
  },
];

const tiers = [
  {
    name: 'Studio & 1 bedroom',
    tagline: 'Compact rentals, condos, in-laws',
    price: '$100–$140',
    priceSuffix: 'per turnover',
    priceNote: 'Price varies by square footage and condition.',
    features: [
      'Up to 1 bathroom',
      'Linens & laundry included',
      '30-point photo verification',
      'Restock of guest essentials',
      'Same-day availability',
    ],
  },
  {
    name: '2 bedroom',
    tagline: 'Most-booked tier — typical Volusia rental',
    price: '$140–$200',
    priceSuffix: 'per turnover',
    priceNote: 'Includes up to 2 bathrooms and standard outdoor area.',
    featured: true,
    features: [
      '1–2 bathrooms',
      'Linens & laundry included',
      '30-point photo verification',
      'Restock of guest essentials',
      'Patio & outdoor area',
      'Same-day availability',
    ],
  },
  {
    name: '3 bedroom+',
    tagline: 'Larger homes & oceanfront properties',
    price: '$200–$280',
    priceSuffix: 'per turnover',
    priceNote: '4+ BR and luxury properties get a custom quote.',
    features: [
      '2+ bathrooms',
      'Linens & laundry included',
      '30-point photo verification',
      'Restock of guest essentials',
      'Patio, grill & outdoor checks',
      'Priority same-day booking',
    ],
  },
];

const faqs = [
  {
    question: 'How long does a vacation rental turnover take?',
    answer:
      'Most 1–2 bedroom turnovers take 2–3 hours. Larger properties (3+ BR) take 3–4 hours. We guarantee guest-ready within your booking window — typically the gap between a 10am checkout and a 4pm check-in.',
  },
  {
    question: "What's included in a guest-ready turnover?",
    answer:
      "A full clean of every room, linen change and laundry, restock of essentials (toilet paper, soap, coffee, paper towels), trash removal, a 30-point photo verification sent to your phone before we leave, and a guest amenity check.",
  },
  {
    question: 'Can you turn over a rental in the same-day check-out / check-in window?',
    answer:
      'Yes — we specialize in tight same-day turnover windows. Many of our properties run 10am checkout / 4pm check-in, and we coordinate around your booking calendar so you never miss a turn.',
  },
  {
    question: 'Do you supply cleaning products and linens?',
    answer:
      'We bring all cleaning products and equipment. Linens and towels are typically owner-supplied, but we handle laundry on-site or via our linen service when requested.',
  },
  {
    question: 'What happens if a guest leaves the property in unusually bad condition?',
    answer:
      "We document with photos before cleaning and notify you immediately. We price per job, never by the hour: if the damage needs work well beyond a standard turnover, we quote the extra job and get your approval before we start.",
  },
  {
    question: 'How do you protect against missed details?',
    answer:
      "Every turnover ends with a 30-point photo checklist sent to your phone before we leave. If anything's missed, we return at no charge. That's how we protect your reviews.",
  },
];

const crossSell = [
  {
    icon: Zap,
    title: 'Emergency & same-day cleaning',
    description:
      'Surprise bookings, no-show cleaners, post-storm cleanup. 2-hour response goal, 24/7 phone line, emergency fees quoted upfront.',
    href: '/services/emergency-cleaning',
  },
  {
    icon: Building,
    title: 'Property management service',
    description:
      'Multi-property hosts get a dedicated manager, calendar sync, monthly reporting, and up to 15% volume pricing.',
    href: '/services/property-management',
  },
  {
    icon: Home,
    title: 'Residential house cleaning',
    description:
      'Recurring or one-time cleaning for the home you live in, or for your second home between owner stays.',
    href: '/services/residential-house-cleaning',
  },
];

const serviceNode = {
  '@type': 'Service',
  '@id': `${SITE_URL}${PATH}#service`,
  name: 'Vacation Rental Turnover Cleaning',
  serviceType: 'Vacation Rental Cleaning',
  description:
    'Guest-ready vacation rental turnovers with 2-4 hour turnaround, 30-point photo verification, and hospitality-trained crews.',
  provider: BUSINESS_REF,
  areaServed: AREA_SERVED,
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Turnover Pricing by Bedroom Count',
    itemListElement: [
      {
        '@type': 'Offer',
        name: 'Studio / 1 Bedroom Turnover',
        priceSpecification: {
          '@type': 'PriceSpecification',
          minPrice: 100,
          maxPrice: 140,
          priceCurrency: 'USD',
        },
      },
      {
        '@type': 'Offer',
        name: '2 Bedroom Turnover',
        priceSpecification: {
          '@type': 'PriceSpecification',
          minPrice: 140,
          maxPrice: 200,
          priceCurrency: 'USD',
        },
      },
      {
        '@type': 'Offer',
        name: '3 Bedroom+ Turnover',
        priceSpecification: {
          '@type': 'PriceSpecification',
          minPrice: 200,
          maxPrice: 280,
          priceCurrency: 'USD',
        },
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
    image: '/images/master_divas.jpg',
    imageAlt: 'Pristine staged bedroom in a Volusia County vacation rental',
    about: { '@id': serviceNode['@id'] },
  }),
);

export default function VacationRentalTurnoverPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageLd) }}
      />
      <ServiceHero
        subject="turnover"
        eyebrow="Vacation Rental Specialists"
        title="Airbnb & vacation rental turnover cleaning"
        subtitle="Guest-ready in 2–4 hours. Photo-verified. Hospitality-trained crews who think like hotel housekeepers, not house cleaners."
        image="/images/master_divas.jpg"
        imageAlt="Pristine staged bedroom in a Volusia County vacation rental"
        breadcrumbs={breadcrumbs}
      />
      <AtAGlance items={stats} />
      <ProcessSteps
        subject="turnover"
        eyebrow="How it works"
        title="A turnover, end to end"
        subtitle={
          <>
            Every booking ends with a guest who feels they walked into a hotel, not a rented house.
            Here&apos;s how we get there, every time. Hosts book it for{' '}
            <Link href="/cleaning/daytona-beach" className="font-semibold text-diva-pink-700 hover:text-diva-pink-800 underline underline-offset-2">Airbnb cleaning in Daytona Beach</Link>, condo towers in{' '}
            <Link href="/cleaning/daytona-beach-shores" className="font-semibold text-diva-pink-700 hover:text-diva-pink-800 underline underline-offset-2">Daytona Beach Shores</Link>, beach houses in{' '}
            <Link href="/cleaning/ormond-by-the-sea" className="font-semibold text-diva-pink-700 hover:text-diva-pink-800 underline underline-offset-2">Ormond-by-the-Sea</Link> and{' '}
            <Link href="/cleaning/ponce-inlet" className="font-semibold text-diva-pink-700 hover:text-diva-pink-800 underline underline-offset-2">Ponce Inlet</Link>, and rentals in{' '}
            <Link href="/cleaning/ormond-beach" className="font-semibold text-diva-pink-700 hover:text-diva-pink-800 underline underline-offset-2">Ormond Beach</Link>,{' '}
            <Link href="/cleaning/port-orange" className="font-semibold text-diva-pink-700 hover:text-diva-pink-800 underline underline-offset-2">Port Orange</Link>, and{' '}
            <Link href="/cleaning/new-smyrna-beach" className="font-semibold text-diva-pink-700 hover:text-diva-pink-800 underline underline-offset-2">New Smyrna Beach</Link>.
          </>
        }
        steps={steps}
      />
      <IncludedChecklist
        subject="turnover"
        eyebrow="Standard inclusions"
        title="What every Airbnb and VRBO turnover covers"
        subtitle={
          <>
            No upsells, no surprise add-ons. Every turnover includes the full scope below, adjusted
            for your property&apos;s size and condition. Want to run it yourself or check a
            cleaner&apos;s work? Use our{' '}
            <Link href="/guides/vacation-rental-turnover-checklist" className="font-semibold text-diva-pink-700 hover:text-diva-pink-800 underline underline-offset-2">room-by-room turnover checklist</Link>.
          </>
        }
        categories={categories}
      />
      <PricingGrid
        eyebrow="Transparent pricing"
        title="Turnover pricing by property size"
        subtitle="All tiers include linens & laundry, photo verification, and review protection. Final price varies by square footage and condition; quotes are free and itemized."
        tiers={tiers}
        footnote={
          <>
            4+ bedroom and luxury properties receive a custom quote. Every tier, discount, and fee
            policy is on our <Link href="/pricing" className="font-semibold text-diva-pink-700 hover:text-diva-pink-800 underline underline-offset-2">pricing page</Link>. Volusia County hosts managing multiple
            rentals: see our <Link href="/services/property-management" className="font-semibold text-diva-pink-700 hover:text-diva-pink-800 underline underline-offset-2">property management</Link> tier for
            volume pricing.
          </>
        }
      />
      <BeforeAfter
        beforeSrc="/images/dirtySink_divas.jpg"
        afterSrc="/images/cleanSink_divas.jpg"
        beforeAlt="Kitchen sink before Dazzle Divas turnover"
        afterAlt="Kitchen sink after Dazzle Divas turnover"
        caption="A real turnover from a Volusia County rental. Drag the slider to compare."
      />
      <ServiceFAQ
        eyebrow="Common questions"
        title="What hosts ask before they book"
        items={faqs}
      />
      <CrossSell title="Other services hosts use with us" items={crossSell} />
      <CTABand
        title="Ready for guest-ready turnovers?"
        subtitle={
          <>
            Free quote, no commitment. Most quotes returned within 24 hours. Comparing cleaners
            first? Read{' '}
            <Link href="/guides/how-to-hire-vacation-rental-cleaner-volusia" className="font-semibold text-white underline underline-offset-2 hover:text-diva-pink-200">how to hire a vacation rental cleaner</Link>.
          </>
        }
      />
    </>
  );
}
