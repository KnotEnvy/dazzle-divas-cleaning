'use client';

import { useCallback, useEffect, useRef } from 'react';
import Image from 'next/image';
import { Scene } from '../motion/Scene';
import { span } from '../motion/engine';
import Perch from '../butterfly/Perch';
import SectionIntro from '../inner/SectionIntro';

const TAG = 'absolute top-4 z-10 rounded-full bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white';
const SIZES = '(min-width: 1280px) 1230px, 100vw';

/**
 * The same wipe the crew does: scrolling pulls the squeegee across the real photo.
 * The first drag, tap or arrow key hands it to the visitor for good.
 * Everything is written through refs, and the wipe is two opposing transforms.
 */
export default function BeforeAfter({
  beforeSrc,
  afterSrc,
  beforeAlt = 'Before cleaning',
  afterAlt = 'After cleaning',
  caption,
}) {
  const sheet = useRef(null);
  const dirty = useRef(null);
  const blade = useRef(null);
  const input = useRef(null);
  const taken = useRef(false);

  const wipe = useCallback((percent) => {
    sheet.current.style.transform = `translate3d(${percent - 100}%, 0, 0)`;
    dirty.current.style.transform = `translate3d(${100 - percent}%, 0, 0)`;
    blade.current.style.transform = `translate3d(${percent}%, 0, 0)`;
    input.current.setAttribute('aria-valuetext', `${Math.round(percent)}% before, ${Math.round(100 - percent)}% after`);
  }, []);

  const follow = useCallback((p) => {
    if (taken.current) return;
    const percent = 86 - 56 * span(p, 0.3, 0.62);
    input.current.value = percent;
    wipe(percent);
  }, [wipe]);

  // A visitor can grab the slider before hydration. Respect where they left it.
  useEffect(() => {
    if (Number(input.current.value) !== 50) {
      taken.current = true;
      wipe(Number(input.current.value));
    }
  }, [wipe]);

  return (
    <section className="overflow-hidden bg-slate-900 py-20 md:py-28">
      <div className="container mx-auto px-6">
        <SectionIntro dark eyebrow="See the difference" title={<>Real before &amp; after</>} lead={caption} />

        <Scene as="div" mode="view" onProgress={follow} className="-mx-6 sm:mx-0">
          <div className="relative aspect-[4/5] select-none sm:aspect-[4/3] lg:aspect-[16/9]">
            <div className="absolute inset-0 overflow-hidden bg-slate-800">
              <Image src={afterSrc} alt={afterAlt} fill quality={70} sizes={SIZES} className="object-cover" />
              <span className={`${TAG} right-4`}>After</span>
              <div ref={sheet} className="absolute inset-0 overflow-hidden" style={{ transform: 'translate3d(-50%, 0, 0)' }}>
                <div ref={dirty} className="absolute inset-0" style={{ transform: 'translate3d(50%, 0, 0)' }}>
                  <Image src={beforeSrc} alt={beforeAlt} fill quality={70} sizes={SIZES} className="object-cover" />
                  <span className={`${TAG} left-4`}>Before</span>
                </div>
              </div>
            </div>
            <input
              ref={input}
              type="range"
              aria-label="Compare before and after"
              aria-valuetext="50% before, 50% after"
              defaultValue={50}
              onChange={(event) => {
                taken.current = true;
                wipe(Number(event.target.value));
              }}
              className="peer absolute inset-0 z-20 h-full w-full cursor-ew-resize touch-pan-y opacity-0"
            />
            <div
              ref={blade}
              aria-hidden
              className="pointer-events-none absolute inset-0 z-10 peer-focus-visible:[&_img]:outline peer-focus-visible:[&_img]:outline-2 peer-focus-visible:[&_img]:outline-offset-4 peer-focus-visible:[&_img]:outline-white"
              style={{ transform: 'translate3d(50%, 0, 0)' }}
            >
              <span className="absolute inset-y-0 left-0 -ml-px w-0.5 bg-white" />
              <div className="absolute left-0 top-1/2 w-[46%] max-w-72 -translate-x-[16%] -translate-y-1/2">
                <Image
                  src="/images/story/pieces/clean-squeegee.webp"
                  alt=""
                  width={841}
                  height={900}
                  sizes="18rem"
                  className="h-auto w-full -rotate-[65deg] drop-shadow-[0_18px_18px_rgb(0_0_0_/_0.45)]"
                />
                <Perch size={1} className="right-1/3 top-[42%]" />
              </div>
            </div>
          </div>
        </Scene>
      </div>
    </section>
  );
}
