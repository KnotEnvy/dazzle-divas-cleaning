'use client';

import { useEffect, useRef } from 'react';

/**
 * Put one inside a Scene whose images start outside the clipped stage. Native lazy
 * loading only notices those once they slide into view, so they would pop in. This
 * starts them when the scene is a screen and a half away. Images hidden at the
 * current width stay unloaded.
 */
export default function WarmImages() {
  const ref = useRef(null);
  useEffect(() => {
    const scene = ref.current.closest('.scene');
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      for (const image of scene.querySelectorAll('img[loading="lazy"]')) {
        if (image.getClientRects().length) image.loading = 'eager';
      }
    }, { rootMargin: '150% 0px' });
    observer.observe(scene);
    return () => observer.disconnect();
  }, []);
  return <span ref={ref} hidden />;
}
