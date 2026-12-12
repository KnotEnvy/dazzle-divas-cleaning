import { ArrowRight, Star } from 'lucide-react';
import ReviewCarousel from './ReviewCarousel';

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="bg-diva-sand-100 px-6 py-20 text-center md:py-28">
      <h2 className="section-title mx-auto max-w-3xl">What Vacation Rental Owners Say About Us</h2>
      <p className="mb-8 mt-5 text-lead text-slate-600">
        Real reviews from property managers, hosts, and guests across Volusia County.
      </p>
      <ReviewCarousel />
      <div className="mt-10">
        <p className="mb-5 text-slate-600">Ready to join the hosts we clean for across Volusia County?</p>
        <a href="#contact" className="quote-link">Get Started Today</a>
        {/* Review short links (app/reviews/route.js, app/review/route.js).
            Plain <a> so Next does not prefetch a cross-origin redirect.
            Clicks are tracked by the delegated listener in Analytics.js. */}
        <div className="mt-6 flex flex-col items-center justify-center gap-2 sm:flex-row sm:gap-8">
          <a
            href="/reviews"
            className="inline-flex min-h-[44px] items-center gap-2 rounded font-semibold text-pink-700 underline-offset-4 transition-colors duration-300 hover:text-pink-800 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
          >
            <Star className="w-4 h-4 text-yellow-500 fill-current" aria-hidden="true" />
            Read all our Google reviews
          </a>
          <a
            href="/review"
            className="inline-flex min-h-[44px] items-center gap-2 rounded font-semibold text-pink-700 underline-offset-4 transition-colors duration-300 hover:text-pink-800 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
          >
            Leave us a review
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
