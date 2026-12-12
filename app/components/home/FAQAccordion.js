'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function FAQAccordion({ faqs }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="divide-y divide-diva-sand-200 border-y border-diva-sand-200">
      {faqs.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div key={item.q}>
            <button
              type="button"
              id={`faq-question-${index}`}
              onClick={() => setOpenIndex(isOpen ? -1 : index)}
              aria-expanded={isOpen}
              aria-controls={`faq-panel-${index}`}
              className="w-full flex items-center justify-between text-left py-3 sm:py-5 group"
            >
              <span className="text-base sm:text-lg font-medium text-slate-900 pr-4 group-hover:text-pink-700 transition-colors">
                {item.q}
              </span>
              <ChevronDown
                className={`w-5 h-5 flex-shrink-0 text-pink-600 transition-transform duration-300 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* Answer stays mounted in the DOM at all times so search
                engines and AI crawlers can read it without a click.
                The open/closed state is a pure CSS grid-row transition. */}
            <div
              id={`faq-panel-${index}`}
              role="region"
              aria-labelledby={`faq-question-${index}`}
              className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <div className="overflow-hidden">
                <div className="pb-4 sm:pb-6 text-sm sm:text-base [overflow-wrap:anywhere] text-slate-700 leading-relaxed">
                  {item.a}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
