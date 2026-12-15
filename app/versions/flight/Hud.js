'use client';

import { useEffect, useRef } from 'react';
import { ArrowDown } from 'lucide-react';
import { addTicker, clamp, lerp, prefersReducedMotion, wakeEngine } from '../../components/motion/engine';

/** "11:30 AM" to minutes after midnight, or null when a chapter has no clock time. */
function minutes(label) {
  const match = /^(\d{1,2}):(\d{2})\s*(AM|PM)$/i.exec(label?.trim() || '');
  if (!match) return null;
  return (Number(match[1]) % 12) * 60 + Number(match[2]) + (/pm/i.test(match[3]) ? 720 : 0);
}

function label(total) {
  const hour = Math.floor(total / 60);
  return `${hour % 12 || 12}:${String(total % 60).padStart(2, '0')} ${hour < 12 ? 'AM' : 'PM'}`;
}

/**
 * The story clock and the way out of the story.
 *
 * Any element with data-chapter="Name" and data-clock="11:00 AM" is a chapter.
 * The clock runs between neighbouring chapter times as the visitor scrolls. It is
 * decorative: the same times are in the page text. The link is not decorative. It
 * stays until the quote section is on screen. Below 1024px it waits until the hero's
 * own quote button has gone. Phones have the action bar for that, so there only the
 * clock shows, as a tab on top of the bar.
 */
export default function Hud() {
  const ref = useRef(null);

  useEffect(() => {
    const root = ref.current;
    const part = (name) => root.querySelector(`[data-hud="${name}"]`);
    const [time, name, hourHand, minuteHand] = ['time', 'name', 'hour', 'minute'].map(part);
    const still = prefersReducedMotion();
    let chapters = [];
    let quoteTop = Infinity;
    let measured = false;
    let shown = {};

    const write = (key, value, apply) => {
      if (shown[key] === value) return;
      shown[key] = value;
      apply(value);
    };

    const measure = () => {
      const scroll = window.scrollY;
      let clock = null;
      chapters = [...document.querySelectorAll('[data-chapter]')]
        .map((el) => ({ el, top: el.getBoundingClientRect().top + scroll }))
        .sort((a, b) => a.top - b.top)
        .map(({ el, top }) => {
          clock = minutes(el.dataset.clock) ?? clock; // no time given: hold the last one
          return { top, name: el.dataset.chapter, clock };
        });
      const quote = document.getElementById('contact');
      quoteTop = quote ? quote.getBoundingClientRect().top + scroll : Infinity;
      measured = true;
    };

    const stop = addTicker((dt, scroll, vh) => {
      if (!measured) measure();
      if (!chapters.length) return false;
      const line = scroll + vh * 0.3;
      let i = 0;
      while (i < chapters.length - 1 && chapters[i + 1].top <= line) i += 1;
      const here = chapters[i];
      const next = chapters[i + 1];
      let now = here.clock;
      if (!still && now !== null && next?.clock > now) {
        now = lerp(now, next.clock, clamp((line - here.top) / (next.top - here.top)));
      }
      if (i === 0 && scroll < 4) now = here.clock;
      write('name', here.name, (v) => { name.textContent = v; });
      if (now !== null) {
        write('time', label(Math.floor(now / 5) * 5), (v) => { time.textContent = v; });
        write('minute', (now * 6).toFixed(1), (v) => { minuteHand.style.transform = `rotate(${v}deg)`; });
        write('hour', (now / 2).toFixed(1), (v) => { hourHand.style.transform = `rotate(${v}deg)`; });
      }
      write('away', scroll + vh * 0.75 > quoteTop, (v) => { root.inert = v; root.toggleAttribute('data-away', v); });
      return false;
    });

    const remeasure = () => { measured = false; wakeEngine(); };
    const body = new ResizeObserver(remeasure);
    body.observe(document.body);
    window.addEventListener('resize', remeasure, { passive: true });

    const actions = document.getElementById('hero-actions');
    const hero = new IntersectionObserver(([entry]) => {
      root.toggleAttribute('data-hero', entry.isIntersecting || entry.boundingClientRect.top > 0);
    });
    if (actions) hero.observe(actions);

    return () => {
      stop();
      body.disconnect();
      hero.disconnect();
      window.removeEventListener('resize', remeasure);
    };
  }, []);

  return (
    <div
      ref={ref}
      data-hero=""
      className="fixed bottom-[calc(58px+max(0.625rem,env(safe-area-inset-bottom)))] left-3 z-40 flex h-8 items-center rounded-t-xl bg-slate-900 px-2.5 text-white transition-[opacity,visibility] duration-300 data-[away]:invisible data-[away]:opacity-0 max-lg:data-[hero]:invisible max-lg:data-[hero]:opacity-0 md:bottom-6 md:left-6 md:h-14 md:rounded-full md:bg-[#071426] md:pl-2 md:pr-0 md:ring-1 md:ring-white/20 md:[@media(max-height:520px)]:bottom-3 md:[@media(max-height:520px)]:h-11 max-md:[@media(max-height:520px)]:hidden print:hidden"
    >
      <span aria-hidden="true" className="flex items-center gap-2 md:gap-3">
        <svg viewBox="0 0 40 40" className="size-5 md:size-10 md:[@media(max-height:520px)]:size-8">
          <circle cx="20" cy="20" r="18.5" fill="#fff" stroke="#f472b6" strokeWidth="3" />
          <path d="M20 5v3M20 32v3M5 20h3M32 20h3" stroke="#0f2b47" strokeWidth="1.6" strokeLinecap="round" />
          <path data-hud="hour" d="M20 20V12.5" stroke="#0f2b47" strokeWidth="3" strokeLinecap="round" style={{ transformOrigin: '20px 20px', transform: 'rotate(210deg)' }} />
          <path data-hud="minute" d="M20 20V8" stroke="#be185d" strokeWidth="2" strokeLinecap="round" style={{ transformOrigin: '20px 20px' }} />
          <circle cx="20" cy="20" r="1.8" fill="#be185d" />
        </svg>
        <span className="leading-none">
          <span data-hud="time" className="block min-w-[3.6rem] whitespace-nowrap font-display text-sm leading-none tabular-nums md:min-w-[5.6rem] md:text-xl md:leading-none">7:00 AM</span>
          <span data-hud="name" className="mt-0.5 hidden max-w-[10rem] truncate text-xs text-slate-200 md:block">Dawn</span>
        </span>
      </span>
      <a
        href="#contact"
        className="ml-3 hidden h-full items-center gap-1.5 rounded-r-full border-l border-white/20 pl-4 pr-5 text-sm font-semibold hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-diva-pink-300 md:inline-flex"
      >
        Skip to a quote <ArrowDown size={15} aria-hidden />
      </a>
    </div>
  );
}
