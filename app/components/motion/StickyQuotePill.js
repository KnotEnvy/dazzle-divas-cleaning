'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Phone } from 'lucide-react';

const CALL = 'tel:+13863015775';

/**
 * The quote and call links that stay in reach once the hero's own have scrolled
 * away. They step aside while the closing band or the footer is on screen.
 */
export default function StickyQuotePill() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Any other quote-and-call pair on screen makes this one a duplicate.
    const pairs = [...document.querySelectorAll(`main a[href="${CALL}"]`)].filter((link) => link.parentElement.querySelector('a[href="/#contact"]'));
    const onScreen = new Set();
    let past = false;
    const update = () => setVisible(past && onScreen.size === 0);
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (isIntersecting) onScreen.add(target);
        else onScreen.delete(target);
      }
      update();
    });
    pairs.forEach((link) => observer.observe(link));
    // The footer lists the same contacts, and its legal links sit in this corner.
    const footer = document.querySelector('footer');
    if (footer) observer.observe(footer);
    const onScroll = () => {
      const next = window.scrollY > 450;
      if (next === past) return;
      past = next;
      update();
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <div
      inert={!visible}
      className={`fixed bottom-4 right-4 z-40 flex items-center gap-1 rounded-full bg-slate-900 p-1.5 shadow-2xl transition-[opacity,transform,visibility] duration-300 ease-out md:bottom-6 md:right-6 ${
        visible ? 'visible translate-y-0 opacity-100' : 'invisible translate-y-14 opacity-0'
      }`}
    >
      <Link
        href="/#contact"
        prefetch={false}
        className="inline-flex min-h-12 items-center gap-2 rounded-full bg-diva-pink-700 px-5 font-semibold text-white transition-colors hover:bg-diva-pink-800"
      >
        Get a free quote
        <ArrowRight size={17} aria-hidden />
      </Link>
      <a
        href={CALL}
        aria-label="Call (386) 301-5775"
        className="grid size-12 place-items-center rounded-full text-white transition-colors hover:bg-white/15"
      >
        <Phone size={20} aria-hidden />
      </a>
    </div>
  );
}
