'use client';

import { useEffect, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import Link from 'next/link';
import { ArrowRight, Phone } from 'lucide-react';

export default function StickyQuotePill() {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (prefersReduced) return;
    const onScroll = () => {
      const next = window.scrollY > 450;
      setVisible((prev) => (prev === next ? prev : next));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [prefersReduced]);

  if (prefersReduced) {
    return (
      <div className="fixed bottom-6 right-6 z-40 hidden md:flex flex-col gap-2 items-end">
        <Link
          href="/#contact"
          className="inline-flex items-center gap-2 bg-diva-pink-700 text-white px-5 py-3 rounded-full font-semibold shadow-glow-pink"
        >
          Get a free quote
          <ArrowRight size={16} aria-hidden />
        </Link>
      </div>
    );
  }

  return (
    <div
      inert={!visible}
      className={`fixed bottom-6 right-6 z-40 flex flex-col gap-2 items-end transition-[opacity,transform] duration-300 ease-out ${
        visible
          ? 'opacity-100 translate-y-0 visible pointer-events-auto'
          : 'opacity-0 translate-y-14 invisible pointer-events-none'
      }`}
    >
      <Link
        href="/#contact"
        prefetch={false}
        tabIndex={visible ? undefined : -1}
        className="hidden md:inline-flex items-center gap-2 bg-diva-pink-700 text-white px-5 py-3 rounded-full font-semibold shadow-glow-pink hover:shadow-2xl transition-shadow"
      >
        Get a free quote
        <ArrowRight size={16} aria-hidden />
      </Link>
      <a
        href="tel:+13863015775"
        tabIndex={visible ? undefined : -1}
        aria-label="Call (386) 301-5775"
        className="inline-flex items-center justify-center w-14 h-14 md:w-12 md:h-12 bg-white text-diva-pink-600 rounded-full shadow-xl border border-diva-pink-200 hover:bg-diva-pink-50 transition-colors"
      >
        <Phone size={22} aria-hidden />
      </a>
    </div>
  );
}
