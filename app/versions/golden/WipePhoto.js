'use client';

import { useCallback, useRef } from 'react';
import { lerp, span } from '../../components/motion/engine';
import { Scene } from '../../components/motion/Scene';
import Perch from '../../components/butterfly/Perch';
import css from './Opening.module.css';

const SLANT = 8; // degrees, matches .cover and .edge in the stylesheet
const LEAN = Math.tan((SLANT * Math.PI) / 180) / 2;

/**
 * Two photographs in one frame. The clean one sits in a slanted box that slides
 * across while its contents slide back, so the picture stays put and only the edge
 * moves. Without motion the stylesheet shows the two side by side.
 */
export default function WipePhoto({ before, after, className = '' }) {
  const coverRef = useRef(null);
  const cleanRef = useRef(null);
  const edgeRef = useRef(null);
  const ridingRef = useRef(null);
  const restingRef = useRef(null);

  const paint = useCallback((p, { w, h }) => {
    const t = span(p, 0.28, 0.62);
    const eased = t * t * (3 - 2 * t);
    const margin = h * LEAN + 4;
    const at = lerp(-margin, w + margin, eased);
    const x = at.toFixed(1);
    coverRef.current.style.transform = `translate3d(${x}px, 0, 0) rotate(${SLANT}deg)`;
    cleanRef.current.style.transform = `rotate(${-SLANT}deg) translate3d(${-x}px, 0, 0)`;
    edgeRef.current.style.transform = `translate3d(${x}px, 0, 0) rotate(${SLANT}deg)`;

    const done = t > 0.94;
    ridingRef.current.style.opacity = done ? '0' : '1';
    restingRef.current.style.opacity = done ? '1' : '0';
  }, []);

  return (
    <Scene as="div" mode="view" damping={9} onProgress={paint} className={className} stageClassName={`${css.frame} h-full bg-slate-300`}>
      <figure className={css.layer}>{before}</figure>
      <div ref={coverRef} className={css.cover}>
        <figure ref={cleanRef} className={css.layer}>{after}</figure>
        <span aria-hidden className={css.gleam} />
      </div>
      <span ref={edgeRef} aria-hidden className={css.edge}>
        <span ref={ridingRef} className="piece absolute left-1/2 top-[44%]" style={{ transform: `rotate(${-SLANT}deg)` }}><Perch size={1.5} /></span>
      </span>
      <span ref={restingRef} aria-hidden className="piece absolute left-[74%] top-[13%]" style={{ opacity: 0 }}><Perch size={1.3} /></span>
    </Scene>
  );
}
