import Link from 'next/link';
import ServiceHero from '../../components/service/ServiceHero';
import FAQAccordion from '../../components/faq/FAQAccordion';
import CTABand from '../../components/service/CTABand';
import { faq, faqCategories } from '../../lib/business-facts.mjs';

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://www.dazzledivascleaning.com';
const PATH = '/faq';

export const metadata = {
  title: 'Airbnb & Vacation Rental Cleaning FAQ',
  description:
    'Answers for Airbnb and VRBO hosts in Volusia County: booking, what a turnover includes, prices, payment, emergency response and race-week capacity.',
  alternates: { canonical: PATH, types: { 'text/markdown': `${PATH}.md` } },
  openGraph: {
    title: 'FAQ — Dazzle Divas Cleaning',
    description:
      'Vacation rental cleaning FAQ for Volusia County hosts and property managers.',
    url: `${SITE_URL}${PATH}`,
  },
};

const breadcrumbs = [
  { name: 'Home', href: '/' },
  { name: 'FAQ' },
];

// Questions live in app/lib/business-facts.mjs so the page, its FAQPage
// JSON-LD, the Markdown version and the agent tools share one copy.
const categories = faqCategories;
const items = faq;

export default function FAQPage() {
  return (
    <>
      <ServiceHero
        eyebrow="Help Center"
        title="Vacation rental cleaning FAQ"
        subtitle={
          <>
            Everything Volusia County hosts ask about vacation rental cleaning: booking, scope,
            pricing, local quirks, and 24/7 dispatch. Search or filter by category below. Prices
            are on our <Link href="/pricing" className="font-semibold text-diva-pink-700 underline underline-offset-2 hover:text-diva-pink-800">pricing page</Link>, the{' '}
            <Link href="/services/vacation-rental-turnover" className="font-semibold text-diva-pink-700 underline underline-offset-2 hover:text-diva-pink-800">turnover service</Link>{' '}
            and <Link href="/services/emergency-cleaning" className="font-semibold text-diva-pink-700 underline underline-offset-2 hover:text-diva-pink-800">same-day cleaning</Link>{' '}
            pages cover each service in full, and the towns we serve are on our{' '}
            <Link href="/cleaning" className="font-semibold text-diva-pink-700 underline underline-offset-2 hover:text-diva-pink-800">service areas</Link> page. Hiring a cleaner for the
            first time? Start with{' '}
            <Link href="/guides/how-to-hire-vacation-rental-cleaner-volusia" className="font-semibold text-diva-pink-700 underline underline-offset-2 hover:text-diva-pink-800">
              how to hire a vacation rental cleaner
            </Link>
            .
          </>
        }
        image="/images/cleanSink_divas.jpg"
        imageAlt="Clean kitchen sink in a vacation rental"
        breadcrumbs={breadcrumbs}
      />
      <FAQAccordion items={items} categories={categories} />
      <CTABand
        title="Still have a question?"
        subtitle="Call (386) 301-5775 — we answer 24/7. Or use the contact form on the home page for a free quote."
      />
    </>
  );
}
