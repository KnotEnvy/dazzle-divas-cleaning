import Image from 'next/image';
import { Heart, ShieldCheck, Star, Zap } from 'lucide-react';

export default function ProofSection() {
  return (
    <section className="bg-diva-sand-100">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 gap-3 border-b border-diva-sand-200 py-5 text-sm font-medium text-slate-600 md:flex md:justify-between">
          <span className="inline-flex items-center gap-2">
            <Star className="shrink-0 text-diva-pink-700" size={16} aria-hidden /> 5.0 stars
          </span>
          <span className="inline-flex items-center gap-2">
            <ShieldCheck className="shrink-0 text-diva-pink-700" size={16} aria-hidden /> Licensed &amp; insured
          </span>
          <span className="inline-flex items-center gap-2">
            <Zap className="shrink-0 text-diva-pink-700" size={16} aria-hidden /> Same-day service
          </span>
          <span className="inline-flex items-center gap-2">
            <Heart className="shrink-0 text-diva-pink-700" size={16} aria-hidden /> 98% guest satisfaction
          </span>
        </div>

        <div className="grid items-center gap-6 py-9 lg:grid-cols-2 lg:gap-20 lg:py-24">
          <div className="lg:order-last">
            <p className="eyebrow"><span className="stat-number text-2xl">550+</span> properties cleaned a year</p>
            <blockquote className="pull-quote mt-3 text-2xl italic leading-snug md:text-4xl md:leading-tight">
              &ldquo;From new construction to ultra luxury they have come through for me as a property manager.&rdquo;
            </blockquote>
            <p className="mt-4 text-sm text-slate-600">
              Darnell Hatcher, Property Manager ·{' '}
              <a href="/reviews" className="whitespace-nowrap font-medium text-diva-pink-700 hover:underline">Google review</a>
            </p>
            <div className="mt-5 border-t border-diva-sand-200 pt-4 text-sm text-slate-600 sm:flex sm:flex-wrap sm:items-center sm:gap-x-6">
              <p><span className="stat-number text-2xl text-slate-900">2–4 hr</span> average turnover</p>
              <p>Available today · Emergency turnovers available</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:gap-5">
            {['Before', 'After'].map((label) => (
              <figure key={label} className="relative aspect-square sm:aspect-[3/4] overflow-hidden rounded-2xl">
                <Image
                  src={label === 'Before' ? '/images/dirtySink_divas.jpg' : '/images/cleanSink_divas.jpg'}
                  alt={`Kitchen sink ${label.toLowerCase()} Dazzle Divas turnover`}
                  fill
                  quality={70}
                  sizes="(min-width: 1024px) 22vw, 45vw"
                  className="object-cover"
                />
                <figcaption className="absolute bottom-3 left-3 rounded-full bg-white px-4 py-1 text-sm font-semibold">
                  {label}
                </figcaption>
              </figure>
            ))}
            <p className="col-span-2 text-center text-xs text-slate-600 sm:text-sm">
              Real turnover, Volusia County — before and after.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
