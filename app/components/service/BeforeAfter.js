'use client';

import { useState } from 'react';
import Image from 'next/image';
import Reveal from '../motion/Reveal';

export default function BeforeAfter({
  beforeSrc,
  afterSrc,
  beforeAlt = 'Before cleaning',
  afterAlt = 'After cleaning',
  caption,
}) {
  const [percent, setPercent] = useState(50);

  return (
    <section className="py-20 md:py-28 bg-diva-sand-100">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mb-12">
          <Reveal>
            <span className="eyebrow">
              See the difference
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="section-title mt-3 text-slate-900">
              Real before &amp; after
            </h2>
          </Reveal>
          {caption && (
            <Reveal delay={0.2}>
              <p className="mt-5 text-lg text-slate-600 leading-relaxed">{caption}</p>
            </Reveal>
          )}
        </div>

        <Reveal delay={0.15}>
          <div
            className="relative aspect-[4/3] md:aspect-[16/10] w-full max-w-5xl mx-auto rounded-3xl overflow-hidden shadow-2xl bg-slate-200 select-none"
          >
            <Image
              src={afterSrc}
              alt={afterAlt}
              fill
              quality={70}
              sizes="(max-width: 1024px) 100vw, 80vw"
              className="object-cover"
            />
            <span className="absolute top-4 right-4 z-10 px-3 py-1 rounded-full bg-slate-900 text-white text-xs font-bold tracking-wide uppercase">
              After
            </span>
            <div
              className="absolute inset-0"
              style={{ clipPath: `inset(0 ${100 - percent}% 0 0)` }}
            >
              <div className="relative w-full h-full">
                <Image
                  src={beforeSrc}
                  alt={beforeAlt}
                  fill
                  quality={70}
                  sizes="(max-width: 1024px) 100vw, 80vw"
                  className="object-cover"
                />
                <span className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full bg-slate-900 text-white text-xs font-bold tracking-wide uppercase">
                  Before
                </span>
              </div>
            </div>
            <input
              type="range"
              aria-label="Compare before and after"
              aria-valuetext={`${percent}% before, ${100 - percent}% after`}
              value={percent}
              onChange={(event) => setPercent(Number(event.target.value))}
              className="peer absolute inset-0 z-20 h-full w-full cursor-ew-resize opacity-0"
            />
            <div
              aria-hidden
              style={{ left: `${percent}%` }}
              className="pointer-events-none absolute inset-y-0 -ml-6 flex w-12 items-center justify-center peer-focus-visible:[&>div]:ring-4 peer-focus-visible:[&>div]:ring-diva-pink-700"
            >
              <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-0.5 bg-white" />
              <div className="relative w-12 h-12 rounded-full bg-white shadow-xl flex items-center justify-center">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  aria-hidden
                  className="text-slate-700"
                >
                  <path
                    fill="currentColor"
                    d="M7 4l-5 6 5 6V4zm6 0v12l5-6-5-6z"
                  />
                </svg>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
