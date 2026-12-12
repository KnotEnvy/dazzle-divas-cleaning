import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Phone } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative bg-slate-900 text-white">
      {/* Keep the small pink subtitle readable through the untinted header. */}
      <div aria-hidden className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-black/95 from-50% to-transparent" />
      <div className="container relative mx-auto grid items-center gap-5 px-6 pb-7 pt-24 sm:gap-10 sm:pt-28 lg:grid-cols-[1.2fr_1fr] lg:gap-16 lg:pb-14 lg:pt-32">
        <div>
          <p className="eyebrow flex items-center gap-3 text-diva-pink-300">
            <span className="h-px w-8 bg-current" /> Vacation rental experts
          </p>
          <h1 className="display-title mt-4">
            Volusia County&apos;s{' '}
            <span className="block"><em className="text-diva-pink-300">#1</em> vacation rental{' '}</span>
            cleaning service
          </h1>
          <p className="mt-4 text-balance text-sm leading-relaxed sm:mt-6 sm:text-lead">
            Guaranteed guest-ready properties in <span className="whitespace-nowrap">2–4 hours.</span>
          </p>
          <p className="mt-2 flex flex-wrap items-center gap-x-2 text-xs text-slate-300 sm:text-sm [&_a]:inline-flex [&_a]:min-h-8 [&_a]:items-center [&_a]:underline [&_a]:decoration-diva-pink-300/70 [&_a]:underline-offset-4 hover:[&_a]:decoration-white">
            <Link href="/services/vacation-rental-turnover" prefetch={false}>Photo-verified<span className="sr-only sm:not-sr-only">&nbsp;after every turnover</span></Link>
            <span aria-hidden className="inline">·</span>
            <Link href="/services/property-management" prefetch={false}>Monthly owner reports</Link>
          </p>
          <div id="hero-actions" className="mt-3 flex flex-col items-stretch gap-2 sm:mt-8 sm:flex-row sm:items-start sm:gap-4">
            <div className="text-center">
              <a href="#contact" className="quote-link w-full">
                Get a free quote <ArrowRight size={18} aria-hidden />
              </a>
              <p className="mt-2 text-xs text-slate-400">Quote back within 24 hours</p>
            </div>
            <a href="tel:+13863015775" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/40 px-5 font-semibold hover:bg-white/10">
              <Phone size={17} aria-hidden /> Call (386) 301-5775
            </a>
          </div>
        </div>

        <figure className="mx-auto w-full max-w-xl lg:pl-4">
          <div className="aspect-[4/3] rounded-[50%_50%_1.5rem_1.5rem] border border-diva-sand-200/50 p-2 lg:aspect-square lg:p-3">
            <div className="relative h-full overflow-hidden rounded-[50%_50%_1rem_1rem]">
              <Image
                src="/images/swan_divas.jpg"
                alt="Folded towel swans on a freshly made bed beside the balcony of a Volusia County rental"
                fill
                sizes="(min-width: 1536px) 534px, (min-width: 1280px) 489px, (min-width: 1024px) 373px, (min-width: 640px) 558px, calc(100vw - 66px)"
                preload
                fetchPriority="high"
                quality={70}
                className="object-cover object-[center_68%] lg:object-[center_78%]"
              />
            </div>
          </div>
          <figcaption className="text-center text-sm text-slate-300">
            <a href="#portfolio" className="inline-flex min-h-11 items-center gap-1 hover:text-white">
              Real Volusia County turnover · see the prints <ArrowRight size={16} aria-hidden />
            </a>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
