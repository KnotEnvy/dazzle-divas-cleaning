'use client';

import { useCallback, useRef } from 'react';
import { Scene } from '../../components/motion/Scene';
import { clamp, span } from '../../components/motion/engine';

const LENS = 900; // px, matches the CSS perspective
const GAP = { wide: 470, narrow: 420 }; // px between photographs along the tunnel
const FAR = { wide: 4300, narrow: 2700 }; // where a photograph starts to come out of the dark
const FLIGHT = [0.04, 0.84];
const GOLDEN = 2.39996; // radians, so no two neighbours line up

/**
 * Flies the camera through the [data-frame] photographs. They sit on a spiral around
 * the line of flight, each turned towards it, and stay upright while the spiral turns.
 */
export default function TunnelScene({ children, ...rest }) {
  const frames = useRef(null);
  const onProgress = useCallback((p, { el, w, h, narrow }) => {
    frames.current ??= [...el.querySelectorAll('[data-frame]')].map((node) => ({ node, shown: true }));
    const list = frames.current.filter(({ node }) => !narrow || node.dataset.frame !== 'wide');
    const shape = narrow ? 'narrow' : 'wide';
    const gap = GAP[shape];
    const far = FAR[shape];
    const camera = -far * 0.45 + span(p, FLIGHT[0], FLIGHT[1]) * (list.length * gap + far * 0.45 + LENS);
    const across = w * (narrow ? 0.5 : 0.43);
    const down = h * (narrow ? 0.4 : 0.39);
    list.forEach((frame, i) => {
      const depth = i * gap - camera; // distance in front of the lens
      const opacity = clamp((far - depth) / 1300) * clamp((depth + LENS * 0.74) / (LENS * 0.2));
      const shown = opacity > 0.01;
      if (shown !== frame.shown) {
        frame.shown = shown;
        if (!shown) frame.node.style.opacity = '0';
      }
      if (!shown) return;
      const angle = i * GOLDEN + 0.5 + p * 1.1;
      const c = Math.cos(angle);
      const s = Math.sin(angle);
      frame.node.style.opacity = opacity.toFixed(3);
      frame.node.style.transform = `translate3d(${(c * across).toFixed(1)}px, ${(s * down).toFixed(1)}px, ${(-depth).toFixed(1)}px) rotateY(${(-c * 42).toFixed(2)}deg) rotateX(${(s * 34).toFixed(2)}deg)`;
    });
  }, []);
  return <Scene onProgress={onProgress} {...rest}>{children}</Scene>;
}
