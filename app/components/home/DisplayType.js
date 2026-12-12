'use client';

import { useEffect } from 'react';

// Leave the initial network window free for HTML, CSS, and the LCP hero image
// before downloading display serif fonts on slow connections. No-JS visitors use
// web fonts directly via the @media (scripting: enabled) guard in globals.css.
export default function DisplayType() {
  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      document.documentElement.classList.add('display-ready');
    });
    return () => window.cancelAnimationFrame(id);
  }, []);

  return null;
}
