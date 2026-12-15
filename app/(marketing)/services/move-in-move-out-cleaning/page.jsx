import Link from 'next/link';
import {
  Clock,
  Receipt,
  CalendarCheck,
  KeyRound,
  Home,
  Sparkles,
  Camera,
} from 'lucide-react';
import ServiceHero from '../../../components/service/ServiceHero';
import AtAGlance from '../../../components/service/AtAGlance';
import ServiceFAQ from '../../../components/service/ServiceFAQ';
import CrossSell from '../../../components/service/CrossSell';
import CTABand from '../../../components/service/CTABand';
import InfoGrid from '../../../components/pricing/InfoGrid';
import SectionIntro from '../../../components/inner/SectionIntro';
import WhoItsFor from '../_components/WhoItsFor';
import { BUSINESS_REF, AREA_SERVED, webPageNode, graph } from '../../../lib/seo';

// Facts on this page are limited to what the site already states: the
// residential page (one-time jobs, empty-home focus areas, scheduling around
// a closing or lease date), the pricing page (custom quote within 24 hours,
// its three quote factors) and the billing policy in handoff.json. No price,
// no scope beyond those, and no claims about landlords or realtors until
// the owner confirms them.

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://www.dazzledivascleaning.com';
const PATH = '/services/move-in-move-out-cleaning';
const QUOTE_HREF = '/?service=residential#contact';
const HERO_IMAGE = '/images/gallery/turnover-29-kitchen.jpg';
const HERO_ALT = 'Kitchen after a Dazzle Divas turnover: wiped refrigerator front and clear countertops';

const LINK_CLASS =
  'font-semibold text-diva-pink-700 hover:text-diva-pink-800 underline underline-offset-2';

export const metadata = {
  title: 'Move-In & Move-Out Cleaning in Volusia County',
  description:
    'Move-in and move-out cleaning for homes and rentals across Volusia County: empty-home detail, inside cabinets and appliances. Custom quote within 24 hours.',
  alternates: { canonical: PATH },
  openGraph: {
    title: 'Move-In & Move-Out Cleaning in Volusia County',
    description:
      'An empty-home clean timed to your lease end or closing date, quoted within 24 hours.',
    url: `${SITE_URL}${PATH}`,
  },
};

const breadcrumbs = [
  { name: 'Home', href: '/' },
  { name: 'Services', href: '/services' },
  { name: 'Move-In & Move-Out Cleaning' },
];

const stats = [
  { icon: Clock, value: '24 hr', label: 'Custom quote turnaround' },
  { icon: Receipt, value: 'Per job', label: 'Never billed by the hour' },
  { icon: CalendarCheck, value: 'One-time', label: 'Booked around your move date' },
  { icon: Home, value: '550+', label: 'Properties cleaned a year' },
];

const audiences = [
  {
    title: 'Moving out',
    description:
      'Leave the place clean at the end of a lease or before the new owners take the keys. Give us the date and we schedule around it.',
  },
  {
    title: 'Moving in',
    description:
      'Have the house cleaned while it is still empty, so the cabinets and closets are clean before your boxes go in.',
  },
  {
    title: 'Between occupants',
    description:
      'A full clean between one tenant and the next, or before a new listing goes live.',
  },
];

const focusAreas = [
  {
    title: 'Cabinet and drawer interiors',
    body: 'Inside the kitchen and bathroom cabinets and drawers, once they are empty.',
  },
  {
    title: 'Closet shelves',
    body: 'The shelves and corners that only show once the clothes and boxes are gone.',
  },
  {
    title: 'Baseboards',
    body: 'Along every wall, including the stretches that furniture used to hide.',
  },
  {
    title: 'Appliance interiors',
    body: 'Inside the oven, the fridge, and the other appliances that stay with the home.',
  },
];

const quoteFactors = [
  'Size of the home',
  'Empty or furnished',
  'Appliance and cabinet interiors',
];

const faqs = [
  {
    question: 'What does a move-out clean include?',
    answer:
      'It is a one-time clean that focuses on what an empty home reveals: cabinet and drawer interiors, closet shelves, baseboards, and appliance interiors. Tell us anything specific your landlord or buyer has asked for when you request the quote.',
  },
  {
    question: 'How much does move-in or move-out cleaning cost?',
    answer:
      'It is custom-quoted, free, within 24 hours. The quote depends on the size of the home, whether it is empty or furnished, and the appliance and cabinet interiors. We price per job, never by the hour.',
  },
  {
    question: 'Does the home need to be empty?',
    answer:
      'No, but an empty home cleans faster than one full of furniture to work around, and the quote reflects which one you have.',
  },
  {
    question: 'Can you work around my closing or lease date?',
    answer:
      'Yes. Give us the date when you ask for a quote and we schedule the clean around it. If the date moves, give us 48 hours’ notice. There is no cancellation fee.',
  },
  {
    question: 'Do I need to be there?',
    answer:
      'No. A door code or lockbox works fine. Please send any access change at least 24 hours before the clean.',
  },
  {
    question: 'How do I pay?',
    answer:
      'Zelle is preferred. We also take cash, check, Venmo, and credit cards, which carry a 3% convenience fee.',
  },
];

const crossSell = [
  {
    icon: Home,
    title: 'House cleaning',
    description:
      'Settled in? Keep the new place on a weekly, bi-weekly, or monthly routine.',
    href: '/services/residential-house-cleaning',
  },
  {
    icon: Sparkles,
    title: 'Deep cleaning',
    description:
      'Ceiling fans, grout, and inside every cabinet and appliance, for a home that is lived in.',
    href: '/services/deep-cleaning',
  },
  {
    icon: Camera,
    title: 'Vacation rental turnover',
    description:
      'Turning the place into an Airbnb or VRBO? Photo-verified turnovers between every guest.',
    href: '/services/vacation-rental-turnover',
  },
];

const serviceNode = {
  '@type': 'Service',
  '@id': `${SITE_URL}${PATH}#service`,
  name: 'Move-In & Move-Out Cleaning',
  serviceType: 'Move-In and Move-Out Cleaning',
  description:
    'One-time empty-home cleaning timed to a lease end or closing date, including cabinet, drawer, closet, and appliance interiors and baseboards. Custom quote within 24 hours.',
  provider: BUSINESS_REF,
  areaServed: AREA_SERVED,
  url: `${SITE_URL}${PATH}`,
};

const pageLd = graph(
  serviceNode,
  webPageNode({
    path: PATH,
    name: metadata.title,
    description: metadata.description,
    image: HERO_IMAGE,
    imageAlt: HERO_ALT,
    about: { '@id': serviceNode['@id'] },
  }),
);

const schedule = [
  {
    icon: CalendarCheck,
    text: 'Send your closing or lease date with the quote request, and we book the clean around it.',
  },
  {
    icon: KeyRound,
    text: 'You do not need to be there. A door code or lockbox works; send any access change at least 24 hours ahead.',
  },
  {
    icon: Clock,
    text: 'Dates slip. Give us 48 hours’ notice to move the clean. There is no cancellation fee.',
  },
];

function PricingAndScheduling({ factors }) {
  return (
    <section className="bg-slate-900 py-20 text-white md:py-28">
      <div className="container mx-auto grid gap-x-20 gap-y-20 px-6 lg:grid-cols-2">
        <div>
          <SectionIntro
            dark
            eyebrow="How pricing works"
            title="A custom quote within 24 hours"
            lead="Every home is different, so we quote each one on its details and send the number within 24 hours. We price per job, never by the hour. Three things move the quote most:"
            className="mb-8"
          />
          <ul className="divide-y divide-white/25 border-y border-white/25">
            {factors.map((factor) => (
              <li key={factor} className="py-4 font-display text-2xl leading-tight">{factor}</li>
            ))}
          </ul>
          <p className="mt-6 leading-relaxed text-white/80">
            Our published rates and billing policy are on the{' '}
            <Link href="/pricing" className="font-semibold text-diva-pink-300 underline underline-offset-2 hover:text-diva-pink-200">
              pricing page
            </Link>
            .
          </p>
        </div>
        <div>
          <SectionIntro dark eyebrow="Scheduling" title="Built around your move date" className="mb-8" />
          <ul className="divide-y divide-white/25 border-y border-white/25">
            {schedule.map(({ icon: Icon, text }) => (
              <li key={text} className="flex gap-5 py-6 text-lg leading-relaxed text-white/85">
                <Icon size={26} strokeWidth={1.5} aria-hidden className="mt-0.5 shrink-0 text-diva-gold-200" />
                {text}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default function MoveInMoveOutCleaningPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageLd) }}
      />
      <ServiceHero
        quoteHref={QUOTE_HREF}
        eyebrow="One-time empty-home cleaning"
        title="Move-in and move-out cleaning"
        subtitle="Inside the cabinets, drawers, closets, and appliances, timed to your lease end or closing date. Custom quote within 24 hours."
        image={HERO_IMAGE}
        imageAlt={HERO_ALT}
        breadcrumbs={breadcrumbs}
      />
      <AtAGlance items={stats} />
      <WhoItsFor
        title="Anyone handing over or taking the keys"
        lead={
          <>
            A move clean is booked once, for a date that usually cannot slip. We clean homes in{' '}
            <Link href="/cleaning/daytona-beach" className={LINK_CLASS}>Daytona Beach</Link>,{' '}
            <Link href="/cleaning/ormond-beach" className={LINK_CLASS}>Ormond Beach</Link>,{' '}
            <Link href="/cleaning/port-orange" className={LINK_CLASS}>Port Orange</Link>,{' '}
            <Link href="/cleaning/new-smyrna-beach" className={LINK_CLASS}>New Smyrna Beach</Link>,
            and the rest of our{' '}
            <Link href="/cleaning" className={LINK_CLASS}>service areas</Link>.
          </>
        }
        items={audiences}
        photo={{
          src: '/images/kitchen_divas.jpg',
          alt: 'Galley kitchen with a white stove, clean tile floor, and teal accent wall in a Volusia County vacation rental',
          tool: 'clean-brush',
        }}
      />
      <InfoGrid
        eyebrow="What&apos;s included"
        title="The places an empty home gives away"
        lead={
          <>
            Furniture and boxes hide a lot. Once they are gone, these are the spots a landlord, a
            buyer, or you will notice first. Want the same products we use on{' '}
            <Link href="/services/eco-friendly-cleaning" className={LINK_CLASS}>eco-friendly cleans</Link>?
            Ask when you request the quote.
          </>
        }
        items={focusAreas}
        columns={4}
        art="clean-bucket"
      />
      <PricingAndScheduling factors={quoteFactors} />
      <ServiceFAQ
        eyebrow="Common questions"
        title="What people ask before a move clean"
        items={faqs}
      />
      <CrossSell title="Before or after the move" items={crossSell} />
      <CTABand
        quoteHref={QUOTE_HREF}
        title="Got a move date?"
        subtitle="Tell us the size of the home, whether it will be empty, and the date. Your custom quote arrives within 24 hours."
      />
    </>
  );
}
