import { ArrowRight, ChevronDown, Star } from 'lucide-react';
import Perch from '../../components/butterfly/Perch';
import { testimonials } from '../../components/home/TestimonialsSection';
import ReadingQuote from './ReadingQuote';

function Stars({ label, size = 16 }) {
  return (
    <span className="inline-flex gap-0.5 text-diva-gold-400">
      {label && <span className="sr-only">{label}</span>}
      {[0, 1, 2, 3, 4].map((i) => <Star key={i} size={size} className="fill-current" strokeWidth={0} aria-hidden />)}
    </span>
  );
}

function Attribution({ review: { name, role, rating, source }, className = '' }) {
  return (
    <figcaption className={`flex flex-wrap items-center gap-x-4 gap-y-1 text-base text-slate-300 ${className}`}>
      <Stars label={`${rating} out of 5 stars`} />
      <span><span className="font-semibold text-white">{name}</span> · {role}</span>
      {source === 'google' && (
        <a href="/reviews" className="inline-flex min-h-11 items-center text-sm font-medium text-diva-pink-300 hover:underline">
          Google review
        </a>
      )}
    </figcaption>
  );
}

function Review({ review, perch, className = '' }) {
  return (
    <figure className={`relative ${className}`}>
      {perch && <Perch className={`-top-8 right-6 lg:-top-10 ${perch}`} />}
      <blockquote className="pull-quote text-xl leading-snug text-slate-100 sm:text-2xl sm:leading-snug">
        &ldquo;{review.text}&rdquo;
      </blockquote>
      <Attribution review={review} className="mt-4" />
    </figure>
  );
}

export default function Reviews() {
  const [darnell, sueAnn, delaney, kbs, jeff, sarah, mike, jennifer] = testimonials;

  return (
    <section id="testimonials" className="bg-slate-900 py-16 text-white md:py-28">
      <div className="container mx-auto px-6">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4 border-b border-white/20 pb-6">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">What vacation rental owners say about us</h2>
            <p className="mt-3 text-base leading-relaxed text-slate-300 sm:text-lg">
              Real reviews from property managers, hosts, and guests across Volusia County.
            </p>
          </div>
          <a href="/reviews" className="inline-flex min-h-11 items-center gap-3 font-semibold hover:underline">
            <Stars size={20} />
            5.0 on Google
          </a>
        </div>

        <figure className="mt-12 md:mt-20 lg:pl-28 xl:pl-32">
          <ReadingQuote
            text={darnell.text}
            className="max-lg:pr-10 text-[clamp(1.625rem,4.35vw,4rem)] leading-[1.28] tracking-[-0.015em] lg:leading-[1.17]"
            perchClassName="right-1 sm:right-5 lg:-left-16 lg:right-auto"
          />
          <Attribution review={darnell} className="mt-8 md:mt-12 md:text-lg" />
        </figure>

        <div className="mt-16 grid gap-16 border-t border-white/20 pt-16 md:mt-24 md:pt-16 lg:grid-cols-2 lg:gap-20">
          <Review review={delaney} perch="block" />
          <Review review={kbs} perch="block" className="lg:mt-20" />
        </div>

        <details className="group mt-14 border-y border-white/20">
          <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-3 text-lg font-semibold hover:text-diva-pink-200 [&::-webkit-details-marker]:hidden">
            More reviews
            <ChevronDown aria-hidden className="shrink-0 text-diva-pink-300 group-open:rotate-180" />
          </summary>
          <div className="grid gap-x-16 gap-y-16 pb-12 pt-14 lg:grid-cols-2">
            {[sueAnn, jeff, sarah, mike, jennifer].map((review) => <Review key={review.name} review={review} perch="hidden group-open:block" />)}
          </div>
        </details>

        <div className="mt-10 flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
          <div>
            <p className="mb-4 text-base text-slate-200 sm:text-lg">Ready to join the hosts we clean for across Volusia County?</p>
            <div className="relative">
              <a href="#contact" className="quote-link">Get a free quote</a>
              <Perch className="left-[17rem] top-6" />
            </div>
          </div>
          {/* Plain anchors avoid prefetching the cross-origin Google redirects. */}
          <div className="flex flex-wrap gap-x-6 text-sm font-semibold text-diva-pink-300">
            <a href="/reviews" className="inline-flex min-h-11 items-center gap-2 hover:underline">
              <Star size={16} className="fill-current text-diva-gold-400" aria-hidden />
              Read all our Google reviews
            </a>
            <a href="/review" className="inline-flex min-h-11 items-center gap-2 hover:underline">
              Leave us a review <ArrowRight size={16} aria-hidden />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
