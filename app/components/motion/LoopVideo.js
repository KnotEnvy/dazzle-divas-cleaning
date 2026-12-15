'use client';

import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { prefersReducedMotion } from './engine';

/**
 * A silent, looping, decorative film with a visible pause control (WCAG 2.2.2).
 * The poster is a plain CSS background, so pass a real <Image> as children when
 * the frame is the LCP. Nothing downloads until the film is near the viewport,
 * and it never downloads for reduced motion or Save-Data.
 *
 * sources: [{ src, type, media? }]
 */
export default function LoopVideo({ sources, poster, className = '', videoClassName = '', label = 'background film', controlClassName = 'bottom-4 right-4', children }) {
  const ref = useRef(null);
  const [load, setLoad] = useState(false);
  const [paused, setPaused] = useState(false);
  const wantsPlay = useRef(true);

  useEffect(() => {
    const el = ref.current;
    if (prefersReducedMotion() || navigator.connection?.saveData) return undefined;
    const observer = new IntersectionObserver(([entry]) => {
      const video = el.querySelector('video');
      if (entry.isIntersecting) {
        setLoad(true);
        if (wantsPlay.current) video?.play().catch(() => setPaused(true));
      } else {
        video?.pause();
      }
    }, { rootMargin: '25% 0px' });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const toggle = () => {
    const video = ref.current.querySelector('video');
    wantsPlay.current = video.paused;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
    setPaused(video.paused);
  };

  return (
    <div ref={ref} className={`overflow-hidden bg-cover bg-center ${className}`} style={poster ? { backgroundImage: `url(${poster})` } : undefined}>
      {children}
      {load && (
        <>
          <video
            className={`absolute inset-0 h-full w-full object-cover ${videoClassName}`}
            muted
            loop
            playsInline
            autoPlay
            preload="metadata"
            poster={poster}
            aria-hidden="true"
            tabIndex={-1}
          >
            {sources.map((source) => <source key={source.src} {...source} />)}
          </video>
          <button
            type="button"
            onClick={toggle}
            aria-label={`${paused ? 'Play' : 'Pause'} ${label}`}
            className={`absolute z-10 grid size-11 place-items-center rounded-full bg-slate-900/60 text-white hover:bg-slate-900/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${controlClassName}`}
          >
            {paused ? <Play size={16} aria-hidden /> : <Pause size={16} aria-hidden />}
          </button>
        </>
      )}
    </div>
  );
}
