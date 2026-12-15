'use client';

import { useCallback, useRef } from 'react';
import { Scene } from '../../components/motion/Scene';
import { span } from '../../components/motion/engine';

// Everyone stops waddling for the photo.
const HALT = [0.62, 0.68];

/** Adds the waddle: each [data-waddle="steps,lean,lift"] rocks and hops as it travels. */
export default function ParadeScene({ children, ...rest }) {
  const walkers = useRef(null);
  const onProgress = useCallback((p, scene) => {
    walkers.current ??= [...scene.el.querySelectorAll('[data-waddle]')].map((el) => {
      const [steps, lean, lift] = el.dataset.waddle.split(',').map(Number);
      return { el, steps, lean, lift };
    });
    const energy = 1 - span(p, HALT[0], HALT[1]);
    for (const { el, steps, lean, lift } of walkers.current) {
      const beat = Math.sin(p * steps * Math.PI * 2);
      el.style.transform = `translateY(${(-Math.abs(beat) * lift * energy).toFixed(2)}%) rotate(${(beat * lean * energy).toFixed(2)}deg)`;
    }
  }, []);
  return <Scene onProgress={onProgress} {...rest}>{children}</Scene>;
}
