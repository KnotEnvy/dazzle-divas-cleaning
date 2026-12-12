import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Camera, ClipboardList, Phone, Sparkles } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="bg-slate-900 bg-gradient-to-b from-diva-navy-midnight from-[5rem] to-slate-900 to-[16rem] text-white">
      <div className="container mx-auto grid items-center gap-7 px-6 pb-12 pt-24 sm:gap-10 sm:pt-28 lg:grid-cols-[1.2fr_1fr] lg:gap-16 lg:pb-16 lg:pt-32">
        <div>
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-widest text-diva-pink-300 sm:text-sm">
            <span className="h-px w-8 bg-current" />
            Vacation Rental Experts
          </p>
          <h1 className="mt-4 text-display font-bold">
            Volusia County&apos;s{' '}
            <span className="block"><span className="text-diva-pink-300">#1</span> Vacation Rental{' '}</span>
            Cleaning Service
          </h1>
          <p className="mt-4 text-balance text-lead font-semibold sm:mt-6">
            Guaranteed guest-ready properties in <span className="whitespace-nowrap">2-4 hours.</span>
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-200 sm:gap-x-8 sm:text-base">
            <Link href="/services/vacation-rental-turnover" prefetch={false} className="group flex min-h-11 flex-col justify-center gap-1">
              <span className="flex items-center gap-2 font-semibold underline decoration-diva-pink-300/70 underline-offset-4 group-hover:decoration-white">
                <Camera className="text-diva-pink-300" size={18} aria-hidden /> Photo verification
              </span>
              <span className="text-xs text-slate-300 sm:text-sm">Vacation Rental Turnover</span>
            </Link>
            <Link href="/services/property-management" prefetch={false} className="group flex min-h-11 flex-col justify-center gap-1">
              <span className="flex items-center gap-2 font-semibold underline decoration-diva-pink-300/70 underline-offset-4 group-hover:decoration-white">
                <ClipboardList className="text-diva-pink-300" size={18} aria-hidden /> Monthly reports
              </span>
              <span className="text-xs text-slate-300 sm:text-sm">Property Management</span>
            </Link>
          </div>
          <div id="hero-actions" className="mt-4 flex flex-col gap-2 sm:mt-7 sm:flex-row sm:flex-wrap sm:gap-3 lg:text-sm xl:text-base">
            <a href="#contact" className="quote-link">
              Get Free Quote (24 Hours) <ArrowRight size={18} aria-hidden />
            </a>
            <a href="tel:+13863015775" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/40 px-5 font-semibold hover:bg-white/10">
              <Phone size={17} aria-hidden /> Call: (386) 301-5775
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-xl lg:pl-4">
          <div className="relative aspect-[4/3] rounded-[50%_50%_1.5rem_1.5rem] border border-diva-sand-200/50 p-2 lg:aspect-square lg:p-3">
            <div className="relative h-full overflow-hidden rounded-[50%_50%_1rem_1rem]">
              <Image
                src="/images/swans_divas.jpg"
                alt="Oceanfront vacation rental in Volusia County, cleaned and ready for guests by Dazzle Divas Cleaning"
                fill
                sizes="(min-width: 1536px) 534px, (min-width: 1280px) 489px, (min-width: 1024px) 373px, (min-width: 640px) 558px, calc(100vw - 66px)"
                preload
                className="object-cover"
              />
              <a href="#portfolio" className="absolute bottom-4 left-1/2 inline-flex min-h-11 -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-slate-900/90 px-5 text-sm font-semibold hover:bg-slate-900">
                <Camera size={16} aria-hidden /> Portfolio <ArrowRight size={16} aria-hidden />
              </a>
            </div>
          </div>
          <Sparkles aria-hidden className="absolute right-[5%] top-[3%] size-9 text-diva-pink-300 motion-safe:animate-float-gentle lg:size-12" strokeWidth={1.25} />
        </div>
      </div>
    </section>
  );
}
