// hooks/useSmoothScroll.js

import { useEffect } from 'react';
import { prefersReducedMotion } from '../components/motion/engine';

export function scrollBehavior() {
  return prefersReducedMotion() ? 'instant' : 'smooth';
}

// Keyboard focus follows the jump, as it would without preventDefault. Otherwise
// the next Tab starts from the link and throws the page back to it. At the quote
// form it lands on the card heading, so the next Tab is the first field.
function moveFocus(target) {
  const card = target.querySelector('[data-quote-card] h3[tabindex]');
  const el = card || target;
  el.focus({ preventScroll: true });
  if (document.activeElement === el) return;
  el.tabIndex = -1;
  el.style.outline = 'none';
  el.addEventListener('blur', () => {
    el.removeAttribute('tabindex');
    el.style.outline = '';
  }, { once: true });
  el.focus({ preventScroll: true });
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
      moveFocus(target);
    }

    document.addEventListener('click', smoothScroll);
    return () => document.removeEventListener('click', smoothScroll);
  }, []);
}
