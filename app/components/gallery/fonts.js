import { Caveat } from 'next/font/google';

/**
 * Handwritten-style display font used for Polaroid captions and back-of-photo notes.
 * `preload: false` prevents the decorative gallery font from competing with above-the-fold
 * hero LCP assets on initial page load.
 */
export const polaroidHandwriting = Caveat({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  display: 'swap',
  preload: false,
  fallback: ['Bradley Hand', 'Segoe Print', 'Chalkboard SE', 'cursive'],
});
