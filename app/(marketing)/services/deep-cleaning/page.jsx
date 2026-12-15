import Link from 'next/link';
import {
  ArrowDownToLine,
  Refrigerator,
  Star,
  ClipboardList,
  Fan,
  Camera,
  CookingPot,
  ShowerHead,
  Blinds,
  Sun,
  Hammer,
  Hourglass,
  Ruler,
  DoorOpen,
  Leaf,
  Home,
  Tag,
} from 'lucide-react';
import ServiceHero from '../../../components/service/ServiceHero';
import AtAGlance from '../../../components/service/AtAGlance';
import ProcessSteps from '../../../components/service/ProcessSteps';
import IncludedChecklist from '../../../components/service/IncludedChecklist';
import BeforeAfter from '../../../components/service/BeforeAfter';
import ServiceFAQ from '../../../components/service/ServiceFAQ';
import CrossSell from '../../../components/service/CrossSell';
import CTABand from '../../../components/service/CTABand';
import { BUSINESS_REF, AREA_SERVED, webPageNode, graph } from '../../../lib/seo';
import InfoGrid from '../../../components/pricing/InfoGrid';
import SectionIntro from '../../../components/inner/SectionIntro';
import PriceFactors from '../_components/PriceFactors';

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://www.dazzledivascleaning.com';
const PATH = '/services/deep-cleaning';
const QUOTE_HREF = '/?service=residential#contact';

export const metadata = {
  title: 'Deep Cleaning Service in Volusia County, FL',
  description:
    'Deep cleaning in Daytona Beach and across Volusia County: baseboards, fans, grout, inside cabinets and appliances. Twice a standard clean, $200 minimum.',
  alternates: { canonical: PATH, types: { 'text/markdown': `${PATH}.md` } },
  openGraph: {
    title: 'Deep Cleaning Service in Volusia County, FL',
    description:
      'Season openings, post-renovation dust, long-stay wear, listing photos. A top-to-bottom reset for Volusia County properties.',
    url: `${SITE_URL}${PATH}`,
  },
};

const breadcrumbs = [
  { name: 'Home', href: '/' },
  { name: 'Services', href: '/services' },
  { name: 'Deep Cleaning' },
];

const stats = [
  { icon: ArrowDownToLine, value: 'Top-down', label: 'Fans and fixtures first, floors last' },
  { icon: Refrigerator, value: 'Inside', label: 'Cabinets, oven, and fridge' },
  { icon: Tag, value: '$200', label: 'Minimum, 2× a standard clean' },
  { icon: Star, value: '98%', label: 'Guest satisfaction reported by hosts' },
];

const comparison = [
  {
    label: 'Goal',
    turnover: 'Ready for the next guest',
    deep: 'Remove built-up grime everywhere',
  },
  {
    label: 'Reaches',
    turnover: 'Surfaces guests see and touch',
    deep: 'Inside, under, above, and behind',
  },
  {
    label: 'Time on site',
    turnover: '2-4 hours on average',
    deep: 'Longer; estimated in your quote',
  },
  {
    label: 'How often',
    turnover: 'Every checkout',
    deep: 'Seasonally, or after a trigger',
  },
  {
    label: 'Pricing',
    turnover: 'From $100, by bedroom count',
    deep: '2× a standard clean, $200 minimum',
  },
];

const steps = [
  {
    icon: ClipboardList,
    title: 'Scope the job',
    description:
      'Tell us what prompted it and send a few photos if you can. The quote, with a time estimate, comes back within 24 hours.',
  },
  {
    icon: Fan,
    title: 'High work first',
    description:
      'Ceiling fans, light fixtures, vents, and cabinet tops are cleared before anything beneath them.',
  },
  {
    icon: Refrigerator,
    title: 'Inside everything',
    description:
      'Cabinet and drawer interiors wiped, oven and fridge degreased, grout scrubbed, window sills and slider tracks detailed.',
  },
  {
    icon: Camera,
    title: 'Walkthrough and report',
    description:
      'Floors go last. Anything that needs a repair rather than a cleaner, like cracked grout, is flagged with a photo.',
  },
];

const categories = [
  {
    icon: Fan,
    name: 'Overhead',
    items: [
      'Ceiling fan blades and housings',
      'Light fixtures and globes',
      'Air vents and return grilles',
      'Tops of cabinets, shelves, and frames',
      'Cobwebs cleared from corners',
    ],
  },
  {
    icon: CookingPot,
    name: 'Kitchen interiors',
    items: [
      'Inside the oven, racks included',
      'Inside the fridge and freezer',
      'Dishwasher door, seals, and filter',
      'Cabinet and drawer interiors',
      'Range hood filter degreased',
    ],
  },
  {
    icon: ShowerHead,
    name: 'Bathrooms and grout',
    items: [
      'Grout lines scrubbed',
      'Soap scum and hard-water scale removed',
      'Around and behind the toilet base',
      'Exhaust fan cover cleaned',
      'Vanity drawers wiped inside',
    ],
  },
  {
    icon: Blinds,
    name: 'Edges and openings',
    items: [
      'Baseboards wiped room by room',
      'Window sills and slider tracks',
      'Blinds and shutters, slat by slat',
      'Doors, frames, and switch plates',
      'Under and behind movable furniture',
    ],
  },
];

const triggers = [
  {
    icon: Sun,
    title: 'Opening for the season',
    body:
      'Weeks shut up let dust settle everywhere and humidity mark the bathrooms. Start the season clean, not catching up.',
  },
  {
    icon: Hammer,
    title: 'After a renovation',
    body:
      'Drywall dust drifts into vents, fixtures, and cabinets and takes repeated passes to clear. Book it after the last trade leaves.',
  },
  {
    icon: Hourglass,
    title: 'After a long stay',
    body:
      <>
        A monthly guest or snowbird season leaves oven residue, shower scale, and overhead dust
        that a turnover is not built to reverse. Our{' '}
        <Link href="/guides/snowbird-season-cleaning-volusia" className="font-semibold text-diva-pink-700 hover:text-diva-pink-800 underline underline-offset-2">snowbird season guide</Link> covers long-stay
        cleans.
      </>,
  },
  {
    icon: Camera,
    title: 'Before listing photos',
    body:
      'A camera catches what guests half notice: dusty fan blades, dull grout, smudged glass. Deep clean first, then shoot.',
  },
];

const pricingFactors = [
  {
    icon: Ruler,
    title: 'Size of the property',
    description:
      'Square footage plus bedroom and bathroom count set the baseline.',
  },
  {
    icon: Hourglass,
    title: 'Time since the last one',
    description:
      'A home deep-cleaned last spring takes less work than one that never has been. Renovation dust adds passes.',
  },
  {
    icon: Refrigerator,
    title: 'Appliances and cabinets',
    description:
      'The number of appliances, and whether cabinets are empty or full, changes the time inside them.',
  },
  {
    icon: DoorOpen,
    title: 'Furnished or empty',
    description:
      'A vacant home, like a move-out, cleans faster than one full of furniture to work around.',
  },
  {
    icon: Leaf,
    title: 'Product preference',
    description:
      'Non-toxic or fragrance-conscious products are available; mention them up front.',
  },
];

const faqs = [
  {
    question: 'How is a deep clean different from a turnover or regular clean?',
    answer:
      'A deep clean goes inside, under, and above: appliance and cabinet interiors, grout, baseboards, fans, and fixtures. Turnovers and routine visits keep visible surfaces fresh; a deep clean removes the buildup they leave behind.',
  },
  {
    question: 'When should a vacation rental get a deep clean?',
    answer:
      'At minimum, before the season opens. Also book one after a renovation, after a long-term or snowbird stay, and before new listing photos.',
  },
  {
    question: 'How long does a deep clean take?',
    answer:
      'Longer than a turnover; how much longer depends on size and condition. Your quote includes a time estimate so you can block the calendar.',
  },
  {
    question: 'Are the inside of the oven and fridge included?',
    answer:
      'Yes. Appliance interiors are part of every deep clean; on a standard clean they are optional add-ons.',
  },
  {
    question: 'Can I get a deep clean with eco-friendly products?',
    answer:
      'Yes. Non-toxic, fragrance-conscious products are available on every service; just mention it when you request the quote.',
  },
];

const crossSell = [
  {
    icon: Camera,
    title: 'Vacation rental turnover',
    description:
      'Keep the reset going between guests with photo-verified turnovers that average 2-4 hours.',
    href: '/services/vacation-rental-turnover',
  },
  {
    icon: Home,
    title: 'Residential house cleaning',
    description:
      'Live in the home? A weekly, bi-weekly, or monthly routine holds the standard a deep clean sets.',
    href: '/services/residential-house-cleaning',
  },
  {
    icon: Leaf,
    title: 'Eco-friendly cleaning',
    description:
      'Ask for non-toxic, low-fragrance products on your deep clean or any other visit.',
    href: '/services/eco-friendly-cleaning',
  },
];

const serviceNode = {
  '@type': 'Service',
  '@id': `${SITE_URL}${PATH}#service`,
  name: 'Deep Cleaning Service',
  serviceType: 'Deep Cleaning',
  description:
    'Top-to-bottom deep clean for homes and rental properties, including baseboards, appliances, and detailed sanitization.',
  provider: BUSINESS_REF,
  areaServed: AREA_SERVED,
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Deep Cleaning Occasions',
    itemListElement: [
      {
        '@type': 'Offer',
        name: 'Season-opening deep clean',
        description: 'Full reset before the first booking of the season.',
      },
      {
        '@type': 'Offer',
        name: 'Post-renovation deep clean',
        description:
          'Multi-pass dust removal from vents, fixtures, sills, and cabinet interiors.',
      },
      {
        '@type': 'Offer',
        name: 'Post-long-stay deep clean',
        description:
          'Oven, shower scale, and overhead dust after a monthly or snowbird stay.',
      },
      {
        '@type': 'Offer',
        name: 'Pre-listing-photo deep clean',
        description: 'Camera-ready detail before new listing photography.',
      },
    ],
  },
  url: `${SITE_URL}${PATH}`,
};

function TurnoverComparison({ rows }) {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="container mx-auto px-6">
        <SectionIntro
          eyebrow="Deep clean vs. turnover"
          title="How a deep clean differs from a turnover"
          lead="A turnover resets a rental for the next guest inside a tight window; a deep clean resets the property itself."
          className="mb-10 max-w-3xl"
        />
        <table className="w-full table-fixed text-left">
          <caption className="sr-only">Comparison of a vacation rental turnover and a deep clean</caption>
          <thead>
            <tr className="border-b-2 border-slate-900 align-bottom">
              <th scope="col" className="hidden w-1/5 py-4 md:table-cell">
                <span className="sr-only">Attribute</span>
              </th>
              <th scope="col" className="py-4 pr-4 text-base font-medium text-slate-600 md:text-lg">Turnover</th>
              <th scope="col" className="bg-diva-sand-100 px-4 py-4 text-base font-semibold text-diva-pink-700 md:px-8 md:text-lg">Deep clean</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-300">
            {rows.map((row) => (
              <tr key={row.label} className="align-top md:align-baseline">
                <th scope="row" className="hidden py-6 pr-4 font-medium text-slate-600 md:table-cell">{row.label}</th>
                <td className="py-5 pr-4 leading-snug text-slate-700 md:py-6 md:text-lg">
                  <span aria-hidden className="mb-1 block text-sm text-slate-600 md:hidden">{row.label}</span>
                  {row.turnover}
                </td>
                <td className="bg-diva-sand-100 px-4 py-5 font-display text-xl leading-tight text-slate-900 md:px-8 md:py-6 md:text-2xl">{row.deep}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-8 max-w-3xl leading-relaxed text-slate-600">
          Rentals run best with both, since a periodic deep clean keeps every turnover fast.{' '}
          <Link
            href="/services/vacation-rental-turnover"
            className="font-semibold text-diva-pink-700 hover:text-diva-pink-800 underline underline-offset-2"
          >
            See what a turnover includes
          </Link>
          .
        </p>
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
    image: '/images/gallery/turnover-06-kitchen.jpg',
    imageAlt: 'Kitchen after a Dazzle Divas turnover: cleared counters, navy cabinetry, and polished stainless appliances',
    about: { '@id': serviceNode['@id'] },
  }),
);

export default function DeepCleaningPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageLd) }}
      />
      <ServiceHero
        quoteHref={QUOTE_HREF}
        subject="deep"
        eyebrow="Top-to-bottom detail"
        title="Deep cleaning service"
        subtitle="The clean that reaches what turnovers and weekly visits skip: ceiling fans, baseboards, grout, and the inside of every cabinet and appliance."
        image="/images/gallery/turnover-06-kitchen.jpg"
        imageAlt="Kitchen after a Dazzle Divas turnover: cleared counters, navy cabinetry, and polished stainless appliances"
        breadcrumbs={breadcrumbs}
      />
      <AtAGlance items={stats} />
      <TurnoverComparison rows={comparison} />
      <InfoGrid
        eyebrow="When to book"
        title="Four moments a rental needs one"
        lead={
          <>
            Book a deep clean when the property has sat empty, been worked on, been lived in hard,
            or is about to be photographed. After a storm, start with our{' '}
            <Link href="/guides/hurricane-prep-vacation-rental-volusia" className="font-semibold text-diva-pink-700 hover:text-diva-pink-800 underline underline-offset-2">post-storm cleanup guide</Link>.
            We deep clean homes and rentals in{' '}
            <Link href="/cleaning/daytona-beach" className="font-semibold text-diva-pink-700 hover:text-diva-pink-800 underline underline-offset-2">Daytona Beach</Link>{' '}
            and across Volusia County.
          </>
        }
        items={triggers}
        columns={4}
        art="clean-duster"
      />
      <ProcessSteps
        subject="deep"
        eyebrow="Our method"
        title="Top to bottom, inside to out"
        subtitle="Deep cleaning follows gravity: we start at the ceiling so dust falls onto surfaces not yet cleaned, and finish at the floor."
        steps={steps}
      />
      <IncludedChecklist
        subject="deep"
        eyebrow="The deep-clean checklist"
        title="The detail work a regular clean skips"
        subtitle="On top of a standard clean, every deep clean adds the work below, room by room."
        categories={categories}
      />
      <PriceFactors
        quoteHref={QUOTE_HREF}
        title="Twice a standard clean, $200 minimum"
        lead="A deep clean is priced per job at twice the standard clean for your home, with a $200 minimum. The factors below set the standard clean, and your quote arrives within 24 hours."
        factors={pricingFactors}
        note={
          <>
            <strong className="text-slate-900">For reference:</strong> turnovers start at $100, so
            deep cleans start at $200. A deep clean is always twice the standard clean for the same
            home. Every rate is on our{' '}
            <Link href="/pricing" className="font-semibold text-diva-pink-700 hover:text-diva-pink-800 underline underline-offset-2">pricing page</Link>.
          </>
        }
      />
      <BeforeAfter
        beforeSrc="/images/dirtySink_divas.jpg"
        afterSrc="/images/cleanSink_divas.jpg"
        beforeAlt="Kitchen sink with residue and stains before cleaning"
        afterAlt="The same kitchen sink scrubbed clean and shining"
        caption="A real sink from a Volusia County rental, before and after our crew. Drag the slider to compare."
      />
      <ServiceFAQ
        eyebrow="Common questions"
        title="What owners ask about deep cleaning"
        items={faqs}
      />
      <CrossSell title="After the deep clean" items={crossSell} />
      <CTABand
        quoteHref={QUOTE_HREF}
        title="Ready to reset the whole property?"
        subtitle="New season, renovation, long stay, or photo shoot: tell us what changed and your custom quote arrives within 24 hours."
      />
    </>
  );
}
