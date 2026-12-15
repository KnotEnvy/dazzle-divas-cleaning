import ServiceHero from '../../components/service/ServiceHero';
import FAQAccordion from '../../components/faq/FAQAccordion';
import CTABand from '../../components/service/CTABand';
import { faq, faqCategories } from '../../lib/business-facts.mjs';

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://www.dazzledivascleaning.com';
const PATH = '/faq';

export const metadata = {
  title: 'Vacation Rental Cleaning FAQ',
  description:
    'Answers on vacation rental cleaning in Volusia County: booking, service scope, pricing, response times, and race-week capacity.',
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
        title="Frequently asked questions"
        subtitle="Everything Volusia County hosts ask about vacation rental cleaning — booking, scope, pricing, local quirks, and 24/7 dispatch. Search or filter by category below."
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
