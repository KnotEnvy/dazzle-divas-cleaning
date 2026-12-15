import Link from 'next/link';
import { BookOpen, Check } from 'lucide-react';
import GuideHeader from './GuideHeader';
import ReadingTrail from '../inner-local/ReadingTrail';
import ServiceFAQ from '../service/ServiceFAQ';
import CrossSell from '../service/CrossSell';
import CTABand from '../service/CTABand';
import {
  SITE_URL,
  GUIDES_PATH,
  getGuide,
  guidePath,
  formatMonthYear,
} from './guides';

// Server component. Keep 'use client' off: pages pass lucide icons in
// `services`, and those must stay on the server side of the RSC boundary
// until CrossSell (also a server component) renders them.
//
// Props:
//   slug       registry key in ./guides.js (title, dates, reading time)
//   takeaways  array of strings or nodes for the "Key takeaways" box
//   intro      optional node rendered between the takeaways and section 1
//   sections   [{ id, title, content }] rendered as <h2> sections; the
//              table of contents is built from this, so it can't drift.
//              Each section's first <p> is the one-sentence answer.
//   sources    optional [{ title, publisher, href }] for the Sources list
//   faqs       [{ question, answer }] plain strings (feeds FAQPage JSON-LD)
//   related    guide slugs for the "keep reading" cards
//   services   [{ icon, title, description, href }] service/city cards
//   cta        optional { title, subtitle } for the closing CTABand

const PROSE = [
  'mt-4 text-lg leading-relaxed text-slate-700',
  '[&_p]:mt-5',
  '[&>p:first-child]:mt-4 [&>p:first-child]:font-medium [&>p:first-child]:text-slate-900',
  '[&_ul]:mt-5 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6',
  '[&_ol]:mt-5 [&_ol]:list-decimal [&_ol]:space-y-3 [&_ol]:pl-6',
  '[&_li]:pl-1 [&_li::marker]:text-diva-pink-500',
  '[&_h3]:mt-10 [&_h3]:font-display [&_h3]:text-2xl [&_h3]:leading-tight [&_h3]:text-slate-900',
  '[&_strong]:font-semibold [&_strong]:text-slate-900',
  '[&_a]:font-medium [&_a]:text-diva-pink-700 [&_a]:underline [&_a]:decoration-diva-pink-300 [&_a]:underline-offset-2',
  '[&_a:hover]:text-diva-pink-800 [&_a:hover]:decoration-diva-pink-600',
].join(' ');

function KeyTakeaways({ items }) {
  return (
    <aside aria-labelledby="key-takeaways-heading" className="bg-diva-sand-50 p-6 md:p-9">
      <h2 id="key-takeaways-heading" className="font-display text-3xl text-slate-900">Key takeaways</h2>
      <ul className="mt-5 divide-y divide-diva-sand-200 border-t border-diva-sand-200">
        {items.map((item, i) => (
          <li key={i} className="flex gap-4 py-4 leading-relaxed text-slate-700">
            <Check size={20} strokeWidth={2.4} className="mt-1 flex-none text-diva-pink-700" aria-hidden />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </aside>
  );
}

function Sources({ items, reviewed }) {
  return (
    <section
      id="sources"
      aria-labelledby="sources-heading"
      className="mt-16 scroll-mt-28 border-t border-slate-200 pt-10"
    >
      <h2 id="sources-heading" className="section-title text-slate-900">
        Sources
      </h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        We checked each source when we last reviewed this guide ({reviewed}). Rules, rates, and
        event dates change, so confirm with the agency or organizer before you rely on them.
      </p>
      <ol className="mt-6 list-decimal space-y-3 pl-6 text-slate-700 marker:text-slate-400">
        {items.map((source) => (
          <li key={source.href} className="pl-1 leading-relaxed">
            <a
              href={source.href}
              className="break-words font-medium text-diva-pink-700 underline decoration-diva-pink-300 underline-offset-2 hover:text-diva-pink-800"
            >
              {source.title}
            </a>
            <span className="text-slate-500"> &mdash; {source.publisher}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default function GuideLayout({
  slug,
  takeaways = [],
  intro,
  sections = [],
  sources = [],
  faqs = [],
  related = [],
  services = [],
  cta,
}) {
  const guide = getGuide(slug);
  if (!guide) throw new Error(`Unknown guide slug: ${slug}`);

  const path = guidePath(slug);
  const url = `${SITE_URL}${path}`;
  const reviewed = formatMonthYear(guide.lastReviewed);

  const toc = [
    ...sections.map(({ id, title }) => ({ id, title })),
    ...(sources.length ? [{ id: 'sources', title: 'Sources' }] : []),
    ...(faqs.length ? [{ id: 'faq', title: 'FAQ' }] : []),
  ];

  const breadcrumbs = [
    { name: 'Home', href: '/' },
    { name: 'Guides', href: GUIDES_PATH },
    { name: guide.title },
  ];

  const relatedCards = related
    .map(getGuide)
    .filter(Boolean)
    .map((g) => ({
      icon: BookOpen,
      title: g.headline,
      description: g.summary,
      href: guidePath(g.slug),
    }));

  const articleLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${url}#article`,
    headline: guide.headline,
    description: guide.description,
    image: [`${SITE_URL}${guide.image}`],
    datePublished: guide.published,
    dateModified: guide.lastModified || guide.lastReviewed,
    inLanguage: 'en-US',
    articleSection: 'Host guides',
    author: {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#business`,
      name: 'Dazzle Divas Cleaning',
      url: `${SITE_URL}/about`,
    },
    publisher: {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#business`,
      name: 'Dazzle Divas Cleaning LLC',
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/images/Divas_logo-pink.jpg`,
      },
    },
    isPartOf: { '@id': `${SITE_URL}/#website` },
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    url,
    ...(sources.length
      ? {
          citation: sources.map((source) => ({
            '@type': 'CreativeWork',
            name: source.title,
            publisher: source.publisher,
            url: source.href,
          })),
        }
      : {}),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }}
      />
      <article>
        <GuideHeader
          eyebrow={`Host guide · ${guide.category}`}
          title={guide.headline}
          dek={guide.dek}
          breadcrumbs={breadcrumbs}
          slug={slug}
        >
          <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-600">
            <span>
              By{' '}
              <Link
                href="/about"
                className="font-semibold text-slate-900 underline decoration-slate-400 underline-offset-2 hover:decoration-slate-900"
              >
                Dazzle Divas Cleaning
              </Link>
            </span>
            <span aria-hidden="true">&middot;</span>
            <span>
              Last reviewed <time dateTime={guide.lastReviewed}>{reviewed}</time>
            </span>
            <span aria-hidden="true">&middot;</span>
            <span>{guide.readingMinutes} min read</span>
          </p>
        </GuideHeader>

        <div className="container mx-auto px-6 pb-14 pt-20 md:pb-20">
          <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-12 xl:gap-16">
            {/* Starts below the header photo, which hangs into this column. */}
            <aside className="hidden lg:col-start-2 lg:row-start-1 lg:block lg:pt-32">
              <nav aria-label="On this page" className="sticky top-28">
                <p className="mb-4 font-display text-xl text-slate-900">On this page</p>
                <ReadingTrail items={toc} />
              </nav>
            </aside>

            <div className="min-w-0 max-w-3xl lg:col-start-1 lg:row-start-1">
              {takeaways.length > 0 && <KeyTakeaways items={takeaways} />}

              <details className="group mt-8 border-y border-slate-300 lg:hidden">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between font-semibold text-slate-900 [&::-webkit-details-marker]:hidden">
                  On this page
                  <span aria-hidden className="text-2xl font-normal text-diva-pink-700 transition-transform group-open:rotate-45">+</span>
                </summary>
                <nav aria-label="On this page" className="pb-4">
                  <ol>
                    {toc.map(({ id, title }) => (
                      <li key={id}>
                        <a href={`#${id}`} className="flex min-h-11 items-center py-1.5 leading-snug text-slate-700">{title}</a>
                      </li>
                    ))}
                  </ol>
                </nav>
              </details>

              {intro}

              {sections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  aria-labelledby={`${section.id}-heading`}
                  className="mt-14 scroll-mt-28"
                >
                  <h2
                    id={`${section.id}-heading`}
                    className="section-title text-slate-900"
                  >
                    {section.title}
                  </h2>
                  <div className={PROSE}>{section.content}</div>
                </section>
              ))}

              {sources.length > 0 && <Sources items={sources} reviewed={reviewed} />}
            </div>
          </div>
        </div>

        {faqs.length > 0 && (
          <div id="faq" className="scroll-mt-24 border-t border-slate-100">
            <ServiceFAQ eyebrow="Quick answers" title="Frequently asked questions" items={faqs} />
          </div>
        )}
      </article>

      {relatedCards.length + services.length > 0 && (
        // Every guide lists four, so they run two by two, then four across.
        <div className="md:[&_ul]:grid-cols-2 xl:[&_ul]:grid-cols-4">
          <CrossSell title="Related guides and services" items={[...relatedCards, ...services]} />
        </div>
      )}

      <CTABand
        title={cta?.title || 'Want turnovers you never have to double-check?'}
        subtitle={
          cta?.subtitle ||
          'Tell us about your property and booking calendar. Free quote, no commitment, and a reply within 24 hours.'
        }
      />
    </>
  );
}
