'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Phone } from 'lucide-react';

// The call / quote bar below lg. It shows once the hero buttons have scrolled
// away and hides while the quote form card is on screen, so it never covers
// the form or competes with its submit button.
export default function MobileActions() {
  const bar = useRef(null);
  const [pastHero, setPastHero] = useState(false);
  const [atForm, setAtForm] = useState(false);

  useEffect(() => {
    const actions = document.getElementById('hero-actions');
    const card = document.querySelector('[data-quote-card]');
    // The root reaches far below the screen, so the hero buttons count as
    // "past" only once they are above it, even after a jump that skips them.
    const hero = new IntersectionObserver(([entry]) => setPastHero(!entry.isIntersecting), {
      rootMargin: '0px 0px 100000px 0px',
    });
    const form = new IntersectionObserver(([entry]) => {
      // Removing the bar while it has focus would drop keyboard and screen
      // reader users at the top of the page, so hand focus to the form first.
      if (entry.isIntersecting && bar.current?.contains(document.activeElement)) {
        card.querySelector('h3')?.focus({ preventScroll: true });
      }
      setAtForm(entry.isIntersecting);
    });
    if (actions) hero.observe(actions);
    if (card) form.observe(card);
    return () => {
      hero.disconnect();
      form.disconnect();
    };
  }, []);

  if (!pastHero || atForm) return null;

  return (
    <div ref={bar} className="fixed bottom-0 left-0 right-0 z-40 lg:hidden border-t border-white/10 bg-slate-900">
      <div className="flex items-stretch gap-2 px-3 py-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))]">
        <a
          href="tel:+13863015775"
          className="flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl bg-white/10 px-4 font-semibold text-white active:bg-white/20"
        >
          <Phone className="w-4 h-4" aria-hidden="true" />
          Call now
        </a>
        <a
          href="#contact"
          className="flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl bg-diva-pink-700 px-4 font-semibold text-white"
        >
          Free quote
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
