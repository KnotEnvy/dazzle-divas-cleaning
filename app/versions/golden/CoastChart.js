'use client';

import { useCallback, useRef } from 'react';
import { Scene } from '../../components/motion/Scene';
import { clamp } from '../../components/motion/engine';

const TIP = 0.62; // Share of the viewport height where the drawn line ends.

/**
 * Draws the shoreline in step with the scroll. The finished line is uncovered by
 * two opposite translations (a moving window over a still drawing), so nothing
 * repaints. Each [data-stop="narrow wide"] wakes up as the tip
 * passes that share of the height.
 */
export default function CoastChart({ line, className = '', style, children }) {
  const windowRef = useRef(null);
  const drawingRef = useRef(null);
  const stops = useRef(null);
  const draw = useCallback((p, scene) => {
    const vh = window.innerHeight;
    const tip = Math.round(clamp(p * (scene.height + vh) - vh * (1 - TIP), 0, scene.height));
    const hidden = scene.height - tip;
    windowRef.current.style.transform = `translate3d(0, ${-hidden}px, 0)`;
    drawingRef.current.style.transform = `translate3d(0, ${hidden}px, 0)`;
    stops.current ??= [...scene.el.querySelectorAll('[data-stop]')].map((el) => ({ el, at: el.dataset.stop.split(' ').map(Number) }));
    const view = window.innerWidth < 1024 ? 0 : 1;
    for (const stop of stops.current) {
      const ahead = tip < stop.at[view] * scene.height;
      if (ahead !== stop.ahead) {
        stop.ahead = ahead;
        stop.el.toggleAttribute('data-ahead', ahead);
      }
    }
  }, []);

  return (
    <Scene as="div" mode="view" onProgress={draw} className={className} style={style}>
      {children}
      <div ref={windowRef} aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
        <div ref={drawingRef} className="absolute inset-0">{line}</div>
      </div>
    </Scene>
  );
}
