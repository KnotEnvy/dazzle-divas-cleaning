'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowRight, Phone } from 'lucide-react';

const CALL = 'tel:+13863015775';
const HOME_CLEANING = /^\/services\/(residential-house|deep|move-in-move-out)-cleaning$/;

/** Open the form on the service this page is about. */
function quoteHref(path) {
  const city = path.match(/^\/cleaning\/([a-z-]+)$/)?.[1];
  if (city) return `/?service=vacationTurnover&city=${city}#contact`;
  return HOME_CLEANING.test(path) ? '/?service=residential#contact' : '/#contact';
}

/**
 * The quote and call links that stay in reach once the hero's own have scrolled
 * away: a docked bar on phones (the same one as home/MobileActions.js), a pill
 * from md up. They step aside while the page shows a quote button of its own.
 */
export default function StickyQuotePill() {
  const path = usePathname();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const quotes = document.querySelectorAll('main a[href^="/"][href$="#contact"]');
    const footer = document.querySelector('footer');
    const wide = window.matchMedia('(min-width: 768px)');
    const onScreen = new Set();
    let past = false;
    const update = () => {
      // The footer lists the same contacts and its links run under the pill. The
      // docked bar can stay: PageShell leaves room for it below the footer.
      const blocked = [...onScreen].some((el) => el !== footer || wide.matches);
      setVisible(past && !blocked);
    };
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (isIntersecting) onScreen.add(target);
        else onScreen.delete(target);
      }
      update();
    }, { rootMargin: '-80px 0px 0px' }); // behind the header is out of sight
    quotes.forEach((link) => observer.observe(link));
    if (footer) observer.observe(footer);
    const onScroll = () => {
      const next = window.scrollY > 450;
      if (next === past) return;
      past = next;
      update();
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    wide.addEventListener('change', update);
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
      wide.removeEventListener('change', update);
    };
  }, [path]);

  return (
    <div
      inert={!visible}
      className={`fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-white/10 bg-slate-900 px-3 pb-[max(0.625rem,env(safe-area-inset-bottom))] pt-2.5 transition-[opacity,transform,visibility] duration-300 ease-out print:hidden md:inset-x-auto md:bottom-6 md:right-6 md:gap-1 md:rounded-full md:border-0 md:p-1.5 md:shadow-2xl ${
        visible ? 'visible translate-y-0 opacity-100' : 'invisible translate-y-full opacity-0'
      }`}
    >
      <a
        href={CALL}
        aria-label="Call (386) 301-5775"
        className="flex min-h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-white/10 px-4 font-semibold text-white transition-colors active:bg-white/20 md:order-last md:size-12 md:flex-none md:rounded-full md:bg-transparent md:p-0 md:hover:bg-white/15"
      >
        <Phone aria-hidden className="size-4 md:size-5" />
        <span className="md:hidden">Call now</span>
      </a>
      <Link
        href={quoteHref(path)}
        prefetch={false}
        className="flex min-h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-diva-pink-700 px-4 font-semibold text-white transition-colors hover:bg-diva-pink-800 md:flex-none md:rounded-full md:px-5"
      >
        <span className="md:hidden">Free quote</span>
        <span className="hidden md:inline">Get a free quote</span>
        <ArrowRight size={17} aria-hidden />
      </Link>
    </div>
  );
}
