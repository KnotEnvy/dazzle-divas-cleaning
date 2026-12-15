'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Butterfly from '../butterfly/Butterfly';
import Perch from '../butterfly/Perch';
import { wakeEngine } from '../motion/engine';
import s from './lost.module.css';

const DROPS = [10, 62, 118, 171, 229, 287, 334];

/**
 * The missing zero of the 404 page is a soap bubble with the site's butterfly
 * inside. Pop it and she flies out to show the way home. `children` is the heading.
 */
export default function LostButterfly({ children }) {
  const [popped, setPopped] = useState(false);
  useEffect(() => { wakeEngine(); }, [popped]);

  const pop = () => {
    if (popped) return;
    setPopped(true);
    window.dispatchEvent(new Event('dazzle:celebrate'));
  };

  return (
    <>
      <div className="container relative z-10 mx-auto px-6 pt-10 md:pt-14">
        {children}
        <div role="status" className="relative mt-5 min-h-11 font-medium text-slate-900">
          {popped ? (
            <span className="inline-flex min-h-11 flex-wrap items-center gap-x-2">
              Thanks. She knows the way home.
              <span className="relative">
                <Link href="/" className="inline-flex min-h-11 items-center text-diva-pink-900 underline decoration-2 underline-offset-4">
                  Follow her
                </Link>
                <Perch size={0.8} className="left-[calc(100%+2.25rem)] top-1/2" />
              </span>
            </span>
          ) : (
            <span className="inline-flex min-h-11 items-center">She found a bubble instead. Pop it to let her out.</span>
          )}
        </div>
      </div>

      <button
        type="button"
        onClick={pop}
        aria-label="Pop the bubble and let the butterfly out"
        aria-disabled={popped}
        className={`z-10 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-diva-pink-700 ${s.bubble} ${popped ? `${s.popped} pointer-events-none` : 'cursor-pointer'}`}
      >
        <span className={`relative block h-full w-full ${s.float}`}>
          <Image
            src="/images/story/pieces/bubble-1.webp"
            alt=""
            fill
            preload
            fetchPriority="high"
            sizes="(max-width: 767px) 36vw, 24vw"
            className={`object-contain ${s.film}`}
          />
          <span className={`absolute inset-0 place-items-center ${s.still}`}>
            <Butterfly state="still" size="46%" />
          </span>
          {!popped && <Perch size={1.9} className="left-1/2 top-1/2" />}
        </span>
        {DROPS.map((angle) => (
          <Image
            key={angle}
            src="/images/story/pieces/droplet.webp"
            alt=""
            width={345}
            height={500}
            sizes="2vw"
            className={`h-auto ${s.drop}`}
            style={{ '--a': `${angle}deg` }}
          />
        ))}
      </button>
    </>
  );
}
