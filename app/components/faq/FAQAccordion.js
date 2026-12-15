'use client';

import { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import { Plus, Search } from 'lucide-react';
import Perch from '../butterfly/Perch';
import { wakeEngine } from '../motion/engine';

const ALL = 'All';
const slugify = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export default function FAQAccordion({ items, categories }) {
  const [activeCategory, setActiveCategory] = useState(ALL);
  const [query, setQuery] = useState('');
  const [openKey, setOpenKey] = useState(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (activeCategory !== ALL && item.category !== activeCategory) return false;
      return !q || item.question.toLowerCase().includes(q) || item.answer.toLowerCase().includes(q);
    });
  }, [items, activeCategory, query]);

  // The butterfly flies to whichever answer is open.
  useEffect(() => { wakeEngine(); }, [openKey]);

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
    <section className="bg-white py-14 md:py-20 lg:py-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ldJson) }}
      />
      <div className="container mx-auto grid gap-x-16 px-6 lg:grid-cols-[21rem_minmax(0,1fr)] xl:gap-x-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div className="relative">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" aria-hidden />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search frequently asked questions..."
              className="quote-field min-h-12 border-slate-400 pl-11"
              aria-label="Search FAQ"
            />
          </div>

          <div role="group" aria-label="Filter by topic" className="mt-5 flex flex-wrap gap-x-6 gap-y-1 lg:mt-8 lg:block">
            {[ALL, ...categories].map((cat) => {
              const active = cat === activeCategory;
              const count = cat === ALL ? items.length : items.filter((item) => item.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  aria-pressed={active}
                  className={`flex min-h-11 items-center gap-2 lg:w-full lg:justify-between lg:border-b lg:border-slate-200 ${
                    active ? 'font-semibold text-diva-pink-700' : 'text-slate-700 hover:text-slate-900'
                  }`}
                >
                  <span className={active ? 'underline decoration-2 underline-offset-[6px]' : ''}>{cat}</span>
                  <span aria-hidden className={`text-sm tabular-nums ${active ? 'text-diva-pink-700' : 'text-slate-500'}`}>{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 lg:mt-0">
          <p role="status" className="sr-only">
            {filtered.length} {filtered.length === 1 ? 'question' : 'questions'} shown
          </p>
          {filtered.length === 0 && (
            <div className="py-10 text-center text-slate-700">
              <Image
                src="/images/story/pieces/real-crab-solo.webp"
                alt=""
                width={1000}
                height={507}
                sizes="220px"
                className="mx-auto h-auto w-[220px]"
              />
              <p className="mt-6">No questions match your search. Try a different term or category.</p>
            </div>
          )}
          {filtered.map((item, i) => {
            const key = item.question;
            const isOpen = openKey === key;
            const slug = slugify(key);
            const newTopic = item.category && item.category !== filtered[i - 1]?.category;
            return (
              <div key={key}>
                {newTopic && <p className={`eyebrow pb-3 ${i ? 'pt-12' : ''}`}>{item.category}</p>}
                <div id={slug} className={`scroll-mt-28 border-t border-slate-200 ${newTopic ? 'border-slate-400' : ''}`}>
                  <button
                    type="button"
                    id={`${slug}-trigger`}
                    className="group flex w-full items-start justify-between gap-5 py-5 text-left md:py-6"
                    onClick={() => setOpenKey(isOpen ? null : key)}
                    aria-expanded={isOpen}
                    aria-controls={`${slug}-panel`}
                  >
                    <span className="font-display text-xl leading-snug text-slate-900 group-hover:text-diva-pink-700 md:text-2xl">
                      {item.question}
                    </span>
                    <Plus
                      size={24}
                      strokeWidth={1.6}
                      aria-hidden
                      className={`mt-0.5 flex-none text-diva-pink-700 transition-transform duration-300 md:mt-1 ${isOpen ? 'rotate-45' : ''}`}
                    />
                  </button>
                  {/* Answer stays mounted so crawlers and AI assistants can
                      read it without a click. CSS-only open/close. */}
                  <div
                    id={`${slug}-panel`}
                    role="region"
                    aria-labelledby={`${slug}-trigger`}
                    className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${
                      isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                    }`}
                  >
                    <div className="overflow-hidden">
                      {/* The right margin is kept clear for the butterfly. */}
                      <div className="relative pb-7 pr-16 text-lg leading-relaxed text-slate-700 md:pr-28">
                        <p className="max-w-2xl">{item.answer}</p>
                        {isOpen && <Perch size={0.95} className="right-6 top-8 md:bottom-12 md:right-10 md:top-auto" />}
                      </div>
                    </div>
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
