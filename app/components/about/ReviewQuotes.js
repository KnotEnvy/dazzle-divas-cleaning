import { ArrowRight, ExternalLink, Star } from 'lucide-react';
import { Scene, Piece } from '../motion/Scene';
import Perch from '../butterfly/Perch';
import SectionIntro from '../inner/SectionIntro';
import { tune } from '../inner/intensity';

// Server component. Quotes real Google reviews verbatim (or trimmed with an
// ellipsis). Never paraphrase a review or attach a quote to the wrong person.
export default function ReviewQuotes({ id, eyebrow, title, lead, reviews, primaryLink, secondaryLink }) {
  const headingId = id ? `${id}-heading` : undefined;

  return (
    <section id={id} aria-labelledby={headingId} className="overflow-hidden bg-diva-sand-100 py-20 md:py-28">
      <div className="container mx-auto px-6">
        <SectionIntro id={headingId} eyebrow={eyebrow} title={title} lead={lead} />

        <Scene as="div" mode="view" stageClassName="space-y-14 md:space-y-20">
          {reviews.map((review, i) => (
            <Piece
              key={review.author}
              keys={tune([[0.05 + i * 0.16, { x: i % 2 ? 7 : -5 }], [0.4 + i * 0.16, { x: 0, e: 'out' }]])}
              narrowKeys={[[0, {}]]}
              className={`relative max-w-4xl ${i % 2 ? 'lg:ml-auto' : ''}`}
            >
              <Perch size={1.1} className={`right-4 top-2 ${i % 2 ? 'lg:-left-16 lg:right-auto lg:top-8' : 'lg:-right-16 lg:top-8'}`} />
              <figure className="border-l-4 border-diva-pink-600 pl-6 md:pl-10">
                <div role="img" aria-label={`Rated ${review.rating} out of 5 stars`} className="flex gap-1 text-diva-gold-600">
                  {Array.from({ length: review.rating }).map((_, s) => (
                    <Star key={s} size={18} fill="currentColor" aria-hidden />
                  ))}
                </div>
                <blockquote className="pull-quote mt-5 text-2xl leading-snug text-slate-900 md:text-4xl md:leading-[1.25]">
                  <p>&ldquo;{review.quote}&rdquo;</p>
                </blockquote>
                <figcaption className="mt-6">
                  <span className="block font-semibold text-slate-900">{review.author}</span>
                  <span className="block text-slate-600">{review.context}</span>
                </figcaption>
              </figure>
            </Piece>
          ))}
        </Scene>

        {(primaryLink || secondaryLink) && (
          <div className="mt-14 flex flex-wrap items-center gap-3">
            {/* /reviews redirects to Google, so a plain link: next/link would prefetch it. */}
            {primaryLink && (
              <a href={primaryLink.href} className="quote-link">
                {primaryLink.label}
                <ArrowRight size={16} aria-hidden />
              </a>
            )}
            {secondaryLink && (
              <a
                href={secondaryLink.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-slate-400 px-6 py-3 font-semibold text-slate-900 transition-colors hover:border-slate-900"
              >
                {secondaryLink.label}
                <ExternalLink size={16} aria-hidden />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
