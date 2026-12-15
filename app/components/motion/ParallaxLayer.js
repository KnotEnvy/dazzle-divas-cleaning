'use client';

import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from './engine';

export default function ParallaxLayer({
  children,
  speed = 0.3,
  className,
  style: styleProp,
}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    const container = el?.parentElement;
    if (!el || !container) return;
    if (prefersReducedMotion()) return;
    // Skip scroll parallax on coarse-pointer mobile devices to keep scrolling silky smooth.
    if (window.matchMedia?.('(pointer: coarse)').matches) return;

    // Keep displacement within the hero wrapper's 10% bleed (h-[120%] -translate-y-[10%])
    // and measure the untransformed parent container to avoid transform feedback loops.
    const maxOffset = Math.min(10, Math.max(0, speed) * 25);
    const initialTop = container.getBoundingClientRect().top;
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const rect = container.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const delta = (initialTop - rect.top) / Math.max(vh, rect.height || 1);
      const offset = Math.max(-maxOffset, Math.min(maxOffset, delta * maxOffset));
      el.style.transform = `translate3d(0, ${offset.toFixed(2)}%, 0)`;
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [speed]);

  return (
    <div ref={ref} style={styleProp} className={className}>
      {children}
    </div>
  );
}
