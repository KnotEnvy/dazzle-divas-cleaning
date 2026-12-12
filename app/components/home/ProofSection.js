import Image from 'next/image';
import { ShieldCheck, Star } from 'lucide-react';

export default function ProofSection() {
  return (
    <section className="bg-diva-sand-100">
      <div className="container mx-auto px-6">
        <div className="flex flex-wrap items-center gap-x-8 gap-y-4 border-b border-diva-sand-200 py-7 text-sm font-semibold lg:gap-x-12 lg:text-base">
          <span className="inline-flex items-center gap-2">
            <Star className="fill-current text-diva-gold-500" size={20} aria-hidden /> 5.0 Stars
          </span>
          <span className="inline-flex items-center gap-2">
            <ShieldCheck className="text-diva-pink-700" size={20} aria-hidden /> Licensed &amp; Insured
          </span>
          <p className="lg:ml-auto">
            <span className="mr-4 block text-diva-pink-700 sm:inline">Available Today</span>
            <strong>Same-day service</strong> - Emergency turnovers available
          </p>
        </div>

        <div className="grid items-center gap-10 py-16 lg:grid-cols-2 lg:gap-20 lg:py-24">
          <div className="grid grid-cols-2 gap-3 sm:gap-5">
            {['Before', 'After'].map((label) => (
              <figure key={label} className="relative aspect-[3/4] overflow-hidden rounded-2xl">
                <Image
                  src={label === 'Before' ? '/images/dirtySink_divas.jpg' : '/images/cleanSink_divas.jpg'}
                  alt={`Kitchen sink ${label.toLowerCase()} Dazzle Divas turnover`}
                  fill
                  sizes="(min-width: 1024px) 22vw, 45vw"
                  className="object-cover"
                />
                <figcaption className="absolute bottom-3 left-3 rounded-full bg-white px-4 py-1 text-sm font-semibold">
                  {label}
                </figcaption>
              </figure>
            ))}
          </div>
          <div>
            <h2 className="eyebrow">550+ Properties Cleaned a Year</h2>
            <blockquote className="mt-5 text-2xl font-semibold leading-snug tracking-tight md:text-3xl md:leading-snug">
              &ldquo;The only cleaning service that truly understands vacation rentals. My guest reviews improved dramatically!&rdquo;
            </blockquote>
            <p className="mt-4 text-slate-600">- Sarah M., Airbnb Superhost</p>
            <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 border-t border-diva-sand-200 pt-6 text-sm text-slate-600">
              <p><strong className="block text-xl text-slate-900">98%</strong> Guest Satisfaction</p>
              <p><strong className="block text-xl text-slate-900">2-4hr</strong> Average Turnover</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
