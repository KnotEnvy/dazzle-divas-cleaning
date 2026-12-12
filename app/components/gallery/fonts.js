import { Caveat } from 'next/font/google';

/**
 * Handwritten-style display font used for Polaroid captions and back-of-photo notes.
 * Loaded via next/font/google so it is self-hosted at build time with zero layout shift
 * and requires no changes to app/layout.js or app/globals.css.
 */
export const polaroidHandwriting = Caveat({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  display: 'swap',
  fallback: ['Bradley Hand', 'Segoe Print', 'Chalkboard SE', 'cursive'],
});
