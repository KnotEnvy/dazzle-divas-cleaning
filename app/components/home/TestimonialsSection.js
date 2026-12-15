import { ArrowRight, ChevronDown, Star } from 'lucide-react';
import FeaturedReview from './FeaturedReview';

// Preserve review wording and Google attribution. Keep app/layout.js in sync.
export const testimonials = [
  {
    name: "Darnell Hatcher",
    role: "Property Manager, SkyRun Daytona",
    source: "google",
    rating: 5,
    text: "Dazzle Divas is absolutely everything you need and want with a cleaning company. They have addressed biohazard situations beyond normal cleaning to prepping areas for photo shoots. From new construction to ultra luxury they have come through for me as a property manager. I highly recommend them and they are local boots on the ground and you actually talk to the owners! I couldn't recommend a better cleaning company.",
  },
  {
    name: "Sue Ann Eidson",
    role: "Repeat guest, New Smyrna Beach",
    source: "google",
    rating: 5,
    text: "I have used the Dazzle Divas Cleaning service over the past three years while renting beach houses in New Smyrna Beach, Florida. I liked the fact that they were very professional and trustworthy. … I also appreciated the extra help that they always gave me—helping me fix drapes/shades, cleaning the grill, and making beds! … They are wonderful people and will leave your rental in immaculate condition!",
  },
  {
    name: "Delaney W",
    role: "Condo owner",
    source: "google",
    rating: 5,
    text: "Our experience with Dazzle Divas has been absolutely spectacular. The first time we used them was because our prior house cleaners canceled on us last minute. They stepped in and did a wonderful job and has ever since. We love Dazzle Divas for our condo in New Smyrna and would highly recommend them!",
  },
  {
    name: "KBS",
    role: "Client",
    source: "google",
    rating: 5,
    text: "We have had great experience with Dazzle Divas. Jay and Vikki are prompt, professional and pay special attention to detail. They go above and beyond and are open to whatever your needs might be. We appreciate their flexibility and thoroughness. We highly recommend them.",
  },
  {
    name: "Jeff Thompson",
    role: "Google review",
    source: "google",
    rating: 5,
    text: "They do a wonderful job. They focus on detail And really go above and beyond I would recommend them everyone",
  },
  {
    name: "Sarah Mitchell",
    role: "Airbnb Superhost",
    rating: 5,
    text: "Dazzle Divas transformed my Ormond Beach rental! My guest reviews improved dramatically, and I'm booking 20% higher rates. They understand vacation rentals like no other service.",
  },
  {
    name: "Mike Rodriguez",
    role: "Property Manager",
    rating: 5,
    text: "Managing 12 vacation rentals, I need reliability. Dazzle Divas delivers consistent, guest-ready properties every time. Their emergency service saved me during a hurricane cleanup.",
  },
  {
    name: "Jennifer Chen",
    role: "VRBO Host",
    rating: 5,
    text: "The attention to detail is incredible. Guests specifically mention how pristine and welcoming the space feels. My 5-star reviews increased 40% since switching to Dazzle Divas.",
  },
];

function FiveStars({ label }) {
  return (
    <span className="inline-flex items-center text-diva-gold-500">
      {label && <span className="sr-only">{label}</span>}
      <svg width="88" height="16" viewBox="0 0 88 16" fill="currentColor" aria-hidden="true">
        <path d="M8 1l2.1 4.3 4.7.7-3.4 3.3.8 4.7L8 11.8 3.8 14l.8-4.7L1.2 6l4.7-.7L8 1zm18 0l2.1 4.3 4.7.7-3.4 3.3.8 4.7-4.2-2.2-4.2 2.2.8-4.7-3.4-3.3 4.7-.7L26 1zm18 0l2.1 4.3 4.7.7-3.4 3.3.8 4.7-4.2-2.2-4.2 2.2.8-4.7-3.4-3.3 4.7-.7L44 1zm18 0l2.1 4.3 4.7.7-3.4 3.3.8 4.7-4.2-2.2-4.2 2.2.8-4.7-3.4-3.3 4.7-.7L62 1zm18 0l2.1 4.3 4.7.7-3.4 3.3.8 4.7-4.2-2.2-4.2 2.2.8-4.7-3.4-3.3 4.7-.7L80 1z" />
      </svg>
    </span>
  );
}

function Review({ review, featured = false }) {
  const { name, role, text, rating, source } = review;
  return (
    <figure className={featured
      ? 'flex flex-col justify-center rounded-3xl bg-diva-sand-100 p-5 sm:p-10 xl:p-12'
      : 'py-3 lg:py-7'}>
      <div className="flex items-center gap-3">
        <FiveStars label={`${rating} out of 5 stars`} />
        {source === 'google' && (
          <a href="/reviews" className="inline-flex min-h-8 items-center text-sm font-medium text-diva-pink-700 hover:underline">
            Google review
          </a>
        )}
      </div>
      {featured ? (
        <FeaturedReview text={text} />
      ) : (
        <blockquote className="pull-quote my-2 text-base leading-snug sm:my-3 sm:text-xl">
          &ldquo;{text}&rdquo;
        </blockquote>
      )}
      <figcaption className="text-sm text-slate-600">
        <span className="font-semibold text-slate-900">{name}</span> · {role}
      </figcaption>
    </figure>
  );
}

export default function TestimonialsSection() {
  const [darnell, sueAnn, delaney, kbs, jeff, sarah, mike, jennifer] = testimonials;

  return (
    <section id="testimonials" className="bg-white py-12 md:py-32">
      <div className="container mx-auto px-6">
        <h2 className="section-title max-w-3xl">What vacation rental owners say about us</h2>
        <p className="mt-4 text-lead text-slate-600">
          Real reviews from property managers, hosts, and guests across Volusia County.
        </p>
        <a href="/reviews" className="mb-3 mt-1 inline-flex min-h-11 items-center gap-2 font-semibold text-slate-900 hover:underline">
          <FiveStars />
          5.0 on Google
        </a>
        <div className="grid gap-x-12 lg:grid-cols-[1.2fr_1fr] xl:gap-x-20">
          <Review review={darnell} featured />
          <div className="grid divide-y divide-diva-sand-200">
            <Review review={delaney} />
            <Review review={kbs} />
          </div>
        </div>
        <details className="group mt-6 border-y border-diva-sand-200">
          <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-3 font-semibold text-diva-pink-700 [&::-webkit-details-marker]:hidden">
            More reviews
            <ChevronDown aria-hidden className="shrink-0 group-open:rotate-180" />
          </summary>
          <div className="grid gap-x-10 lg:grid-cols-3">
            {[sueAnn, jeff, sarah, mike, jennifer].map((review) => <Review key={review.name} review={review} />)}
          </div>
        </details>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="mb-3 text-sm text-slate-700 sm:text-base">Ready to join the hosts we clean for across Volusia County?</p>
            <a href="#contact" className="quote-link">Get a free quote</a>
          </div>
          {/* Plain anchors avoid prefetching the cross-origin Google redirects. */}
          <div className="flex flex-wrap gap-x-4 text-xs sm:text-sm font-semibold text-diva-pink-700">
            <a href="/reviews" className="inline-flex min-h-11 items-center gap-2 hover:underline">
              <Star size={16} className="fill-current text-diva-gold-500" aria-hidden />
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
