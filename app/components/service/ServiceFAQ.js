'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';
import Perch from '../butterfly/Perch';
import SectionIntro from '../inner/SectionIntro';

export default function ServiceFAQ({ eyebrow, title, items }) {
  const [openIndex, setOpenIndex] = useState(0);

  const ldJson = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <section className="bg-white py-20 md:py-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ldJson) }}
      />
      <div className="container mx-auto px-6 lg:grid lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <div className="relative lg:sticky lg:top-32">
            <SectionIntro eyebrow={eyebrow} title={title} className="mb-10 pr-14 lg:pr-0" />
            <Perch size={1.2} className="right-6 top-4 lg:-bottom-16 lg:left-10 lg:right-auto lg:top-auto" />
          </div>
        </div>

        <div className="border-b border-slate-300 lg:col-span-8">
          {items.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <div key={item.question} className="relative border-t border-slate-300">
                {/* On phones the heading scrolls away, so the mascot hops down the rules. */}
                <Perch size={0.75} className="right-20 top-0 lg:hidden" />
                <h3>
                  <button
                    type="button"
                    id={`service-faq-trigger-${i}`}
                    className="group flex w-full items-start justify-between gap-6 py-6 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-diva-pink-700"
                    onClick={() => setOpenIndex(isOpen ? -1 : i)}
                    aria-expanded={isOpen}
                    aria-controls={`service-faq-panel-${i}`}
                  >
                    <span className="font-display text-xl leading-snug text-slate-900 group-hover:text-diva-pink-700 md:text-2xl">
                      {item.question}
                    </span>
                    <Plus
                      size={24}
                      strokeWidth={1.5}
                      aria-hidden
                      className={`mt-0.5 shrink-0 text-diva-pink-700 transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`}
                    />
                  </button>
                </h3>
                {/* Answer stays mounted so crawlers and AI assistants can
                    read it without a click. CSS-only open/close. */}
                <div
                  id={`service-faq-panel-${i}`}
                  role="region"
                  aria-labelledby={`service-faq-trigger-${i}`}
                  className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${
                    isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-2xl pb-7 pr-10 text-lg leading-relaxed text-slate-700">{item.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
