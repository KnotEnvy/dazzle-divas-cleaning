import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Phone } from 'lucide-react';
import HeroStage from './HeroStage';
import css from './Opening.module.css';

const ROOM = '/images/swan_divas.jpg';

// The LCP text and photo are plain server HTML. HeroStage only moves them.
export default function Hero() {
  return (
    <HeroStage
      copy={
        <>
          <p className="eyebrow flex items-center gap-3 text-diva-pink-300">
            <span className="h-px w-8 bg-current" /> Vacation rental experts
          </p>
          <h1 className="display-title mt-3 sm:mt-5 sm:text-[min(7.6vw,9svh)] lg:text-[clamp(3.25rem,min(5.7vw,10.4svh),6rem)] lg:leading-[0.98]">
            Volusia County&apos;s{' '}
            <span className="block"><em className="text-diva-pink-300">#1</em> vacation rental{' '}</span>
            cleaning service
          </h1>
          <p className="mt-3 text-balance text-base leading-relaxed sm:mt-6 sm:text-lead">
            Guaranteed guest-ready properties in <span className="whitespace-nowrap">2–4 hours.</span>
          </p>
          <p className="mt-1 flex flex-wrap items-center gap-x-2 text-xs text-slate-300 sm:mt-2 sm:text-sm [&_a]:inline-flex [&_a]:min-h-8 [&_a]:items-center [&_a]:underline [&_a]:decoration-diva-pink-300/70 [&_a]:underline-offset-4 hover:[&_a]:decoration-white">
            <Link href="/services/vacation-rental-turnover" prefetch={false}>Photo-verified<span className="sr-only sm:not-sr-only">&nbsp;after every turnover</span></Link>
            <span aria-hidden className="inline">·</span>
            <Link href="/services/property-management" prefetch={false}>Monthly owner reports</Link>
          </p>
          <div id="hero-actions" className="mt-3 flex flex-col items-stretch gap-2 sm:mt-8 sm:flex-row sm:items-start sm:gap-4">
            <div className="text-center">
              <a href="#contact" className="quote-link w-full">
                Get a free quote <ArrowRight size={18} aria-hidden />
              </a>
              <p className="mt-1.5 text-xs text-slate-300">Quote back within 24 hours</p>
            </div>
            <a href="tel:+13863015775" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/40 px-5 font-semibold hover:bg-white/10">
              <Phone size={17} aria-hidden /> Call (386) 301-5775
            </a>
          </div>
        </>
      }
      photo={
        <>
          <Image
            src={ROOM}
            alt="Folded towel swans on a freshly made bed beside the balcony of a Volusia County rental"
            fill
            sizes="(min-width: 1024px) 46vw, (min-width: 640px) 90vw, 92vw"
            preload
            fetchPriority="high"
            quality={70}
            className="object-cover"
          />
          {/* The same photo at full-screen size, for when the window has opened. */}
          <Image src={ROOM} alt="" fill sizes="(min-width: 640px) 105vw, 165vw" quality={70} loading="lazy" fetchPriority="low" className="hidden object-cover motion-safe:block" />
        </>
      }
      swans={
        <Image
          src="/images/story/pieces/real-swans.webp"
          alt=""
          width={1000}
          height={623}
          sizes="(min-width: 1024px) 40vw, (min-width: 640px) 65vw, 90vw"
          className="h-auto w-full"
        />
      }
      caption={
        <a href="#portfolio" className="inline-flex min-h-11 items-center gap-1 text-slate-300 hover:text-white">
          Real Volusia County turnover · see the prints <ArrowRight size={16} aria-hidden />
        </a>
      }
      clock={
        <>
          {/* Only the still layout shows this copy. In motion the window has opened on it. */}
          <div className={css.room}>
            <Image src={ROOM} alt="" fill sizes="(min-width: 768px) 100vw, 110vw" quality={70} className="object-cover" />
          </div>
          <div className="container mx-auto px-6 pt-28 lg:pt-32">
            <p className="display-title lg:text-[clamp(3.5rem,6.8vw,7.5rem)] lg:leading-none">
              <span className="stat-number">11:00 AM,</span> checkout
            </p>
            <p className="mt-3 max-w-md text-base leading-relaxed sm:text-lead">
              The next guests check in at 4:00 PM. By then, the room looks like this.
            </p>
          </div>
        </>
      }
    />
  );
}
