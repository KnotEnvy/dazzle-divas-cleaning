'use client';

import { useEffect, useState } from 'react';
import Perch from '../butterfly/Perch';
import { wakeEngine } from '../motion/engine';

/**
 * The guide's table of contents. The butterfly is the bookmark: she sits beside
 * the section being read and moves down the list with the reader.
 */
export default function ReadingTrail({ items }) {
  const [active, setActive] = useState(null);
  const ids = items.map((item) => item.id).join(' ');

  useEffect(() => {
    const sections = ids.split(' ').map((id) => document.getElementById(id)).filter(Boolean);
    // A thin band across the upper third of the screen is "where they are reading".
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
    }, { rootMargin: '-30% 0px -65% 0px' });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [ids]);

  useEffect(() => { if (active) wakeEngine(); }, [active]);

  return (
    <ol className="border-l border-slate-300">
      {items.map(({ id, title }) => (
        <li key={id} className="relative">
          {id === active && <Perch size={0.55} className="left-0 top-1/2" />}
          <a
            href={`#${id}`}
            aria-current={id === active ? 'location' : undefined}
            className={`block py-2 pl-7 pr-2 text-sm leading-snug hover:text-diva-pink-700 ${
              id === active ? 'font-semibold text-slate-900' : 'text-slate-600'
            }`}
          >
            {title}
          </a>
        </li>
      ))}
    </ol>
  );
}
