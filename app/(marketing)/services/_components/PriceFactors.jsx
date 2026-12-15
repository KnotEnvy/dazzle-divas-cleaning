import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { StaggerGroup, StaggerItem } from '../../../components/motion/Reveal';
import Perch from '../../../components/butterfly/Perch';
import SectionIntro from '../../../components/inner/SectionIntro';

/**
 * What moves the price. One ruled column, so any number of factors sits evenly,
 * with the closing note and the quote button under the heading on desktop.
 */
export default function PriceFactors({ title, lead, factors, note, quoteHref = '/#contact' }) {
  return (
    <section className="overflow-hidden bg-white py-20 md:py-28">
      <div className="container mx-auto px-6 lg:grid lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-20">
        <SectionIntro eyebrow="How pricing works" title={title} lead={lead} className="mb-10 lg:col-span-5" />
        <StaggerGroup className="border-slate-300 lg:col-span-7 lg:border-b lg:col-start-6 lg:row-span-2 lg:row-start-1">
          {factors.map(({ icon: Icon, title: name, description }) => (
            <StaggerItem key={name} className="relative flex gap-5 border-t border-slate-300 py-6 md:gap-7">
              <Perch size={0.8} className="right-4 top-0" />
              <Icon size={26} strokeWidth={1.5} aria-hidden className="mt-0.5 shrink-0 text-diva-pink-700" />
              <div>
                <h3 className="font-display text-2xl leading-tight text-slate-900">{name}</h3>
                <p className="mt-2 max-w-xl leading-relaxed text-slate-700">{description}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
        <div className="self-start border-t-2 border-slate-900 pt-6 lg:col-span-5 lg:row-start-2 lg:mt-2">
          <p className="max-w-2xl leading-relaxed text-slate-700">{note}</p>
          <Link href={quoteHref} className="quote-link mt-6">
            Get a free quote
            <ArrowRight size={18} aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
