'use client';

import { Phone, ArrowRight } from 'lucide-react';
import Reveal from '../motion/Reveal';
import MagneticButton from '../motion/MagneticButton';

export default function CTABand({ title, subtitle }) {
  return (
    <section className="bg-slate-900 py-20 text-white md:py-28">
      <div className="relative container mx-auto px-6 text-center max-w-3xl">
        <Reveal>
          <h2 className="section-title">{title}</h2>
        </Reveal>
        {subtitle && (
          <Reveal delay={0.1}>
            <p className="mt-5 text-lg md:text-xl text-white/90 leading-relaxed">
              {subtitle}
            </p>
          </Reveal>
        )}
        <Reveal delay={0.2}>
          <div className="mt-10 flex flex-wrap gap-4 justify-center">
            <MagneticButton
              href="/#contact"
              className="quote-link"
            >
              Get a free quote
              <ArrowRight size={18} aria-hidden />
            </MagneticButton>
            <MagneticButton
              href="tel:+13863015775"
              strength={0.18}
              className="inline-flex items-center gap-2 border border-white/40 bg-white/10 backdrop-blur-sm text-white px-7 py-3.5 rounded-full font-semibold hover:bg-white/20 transition-colors"
            >
              <Phone size={18} aria-hidden />
              Call (386) 301-5775
            </MagneticButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
