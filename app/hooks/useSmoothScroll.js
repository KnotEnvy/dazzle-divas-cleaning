// hooks/useSmoothScroll.js

import { useEffect } from 'react';
import { prefersReducedMotion } from '../components/motion/engine';

export function scrollBehavior() {
  return prefersReducedMotion() ? 'instant' : 'smooth';
}

export function useSmoothScroll() {
  useEffect(() => {
    function smoothScroll(event) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey ||
          event.ctrlKey || event.shiftKey || event.altKey) return;

      const link = event.target.closest('a[href^="#"]');
      if (!link || link.target || link.hasAttribute('download')) return;

      const target = document.getElementById(link.hash.slice(1));
      if (!target) return;

      event.preventDefault();
      target.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
    }

    document.addEventListener('click', smoothScroll);
    return () => document.removeEventListener('click', smoothScroll);
  }, []);
}
