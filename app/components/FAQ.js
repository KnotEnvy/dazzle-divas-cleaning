import FAQAccordion from './home/FAQAccordion';

// Q&A pairs used for BOTH the visible accordion and the FAQPage JSON-LD.
// Keep answers short, keyword-rich, and location-aware so Google can pull
// them into featured snippets and AI assistants can quote them directly.
export const faqs = [
  {
    q: "What areas of Volusia County do you serve?",
    a: "Dazzle Divas Cleaning serves all of Volusia County, Florida, including Daytona Beach, Daytona Beach Shores, Ormond Beach, Ormond-by-the-Sea, New Smyrna Beach, Port Orange, and Ponce Inlet. If you're in the greater Daytona Beach area, we've got you covered.",
  },
  {
    q: "Do you clean Airbnb and VRBO vacation rentals?",
    a: "Yes — vacation rental turnover is our specialty. We work with Airbnb Superhosts, VRBO hosts, and property managers across Volusia County. Our average turnover is 2–4 hours, with photo verification, guest amenity checks, and review-protection cleaning standards built in.",
  },
  {
    q: "How much does a cleaning service cost?",
    a: "Pricing depends on the size of your property, the type of cleaning (turnover, deep clean, move-in/move-out), and your scheduling needs. Vacation rental turnovers start at $100, and deep cleans start at $200 (twice a standard clean). We price per job, never by the hour. Call (386) 301-5775 or request a free quote for a custom price tailored to your property.",
  },
  {
    q: "Are you licensed and insured?",
    a: "Yes. Dazzle Divas Cleaning LLC is fully licensed and insured in the State of Florida. We've been serving Volusia County homeowners, Airbnb hosts, and property managers since 2018.",
  },
  {
    q: "Do you offer same-day or emergency cleaning service?",
    a: "Yes. We offer same-day and emergency turnover service throughout Volusia County, with a typical 2-hour response window. Call (386) 301-5775 for urgent last-minute turnovers, guest arrival prep, or back-to-back booking cleans.",
  },
  {
    q: "Do you use eco-friendly cleaning products?",
    a: "Yes. On request, we clean with non-toxic, eco-friendly products that are safe for families, guests, and pets. Just let us know when you book and we'll use our green cleaning kit.",
  },
  {
    q: "How do I book a cleaning?",
    a: "The fastest way is to call (386) 301-5775. You can also email info@dazzledivascleaning.com or use the contact form on our website — we respond within 24 hours with a custom quote.",
  },
  {
    q: "What payment methods do you accept?",
    a: "Zelle is our preferred payment method. We also accept cash, check, Venmo, and credit cards (a 3% convenience fee applies to card payments). For recurring property managers and Airbnb hosts, we can set up monthly invoicing.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: {
      "@type": "Answer",
      text: a,
    },
  })),
};

export default function FAQ() {
  return (
    <section id="faq" className="py-12 bg-white md:py-28" aria-labelledby="faq-heading">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="container mx-auto grid items-start gap-6 sm:gap-10 px-6 lg:grid-cols-[2fr_3fr] lg:gap-20">
        <div className="contents lg:sticky lg:top-28 lg:block">
          <div>
            <p className="eyebrow">Frequently asked questions</p>
            <h2 id="faq-heading" className="section-title mt-3">Cleaning questions, answered</h2>
            <p className="mt-5 text-lead text-slate-600">
              Everything you need to know about booking Dazzle Divas Cleaning for
              your Volusia County home or vacation rental.
            </p>
          </div>
          <div className="order-last lg:mt-10">
            <p className="mb-4 text-slate-600">
              Don&apos;t see your question? Give us a call — we&apos;re happy to
              talk through your property.
            </p>
            <a href="tel:+13863015775" className="quote-link">Call (386) 301-5775</a>
          </div>
        </div>
        <FAQAccordion faqs={faqs} />
      </div>
    </section>
  );
}
