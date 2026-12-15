'use client';

import { useEffect, useRef } from 'react';
import { addScene, clamp, lerp, prefersReducedMotion, wakeEngine } from '../../components/motion/engine';

const DIM = 0.44; // White on slate-900 still clears 4.5:1 here.
const READING_LINE = 0.6; // Share of the viewport height where a line lights up.

/**
 * A quote whose lines light up as they climb to the reading line, and stay lit.
 * Lines are whatever the browser wrapped, so words are grouped after each layout.
 * The butterfly's perch runs down the margin beside the lit line.
 */
export default function ReadingQuote({ text, className = '', perchClassName = '' }) {
  const ref = useRef(null);
  const perchRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const el = ref.current;
    const perch = perchRef.current;
    const words = [...el.querySelectorAll('[data-word]')];
    let lines = [];
    let stale = true;

    const group = () => {
      stale = false;
      lines = [];
      for (const word of words) {
        const top = word.offsetTop;
        let line = lines[lines.length - 1];
        if (!line || Math.abs(line.top - top) > 4) {
          line = { top, height: word.offsetHeight, words: [], lit: -1 };
          lines.push(line);
        }
        line.words.push(word);
      }
    };

    const scene = {
      el,
      mode: 'view',
      pieces: new Set(),
      onProgress(p, { height }) {
        if (stale) group();
        const vh = window.innerHeight;
        const reading = p * (height + vh) - vh * (1 - READING_LINE);
        for (const line of lines) {
          const lit = Math.round(clamp((reading - line.top) / (line.height * 1.5)) * 50) / 50;
          if (lit === line.lit) continue;
          line.lit = lit;
          const opacity = lerp(DIM, 1, lit).toFixed(3);
          for (const word of line.words) word.style.opacity = opacity;
        }
        perch.style.transform = `translate3d(0, ${clamp(reading, 0, height).toFixed(1)}px, 0)`;
      },
    };
    const remove = addScene(scene);
    const regroup = () => {
      stale = true;
      scene.dirty = true;
      wakeEngine();
    };
    const observer = new ResizeObserver(regroup);
    observer.observe(el);
    document.fonts?.ready.then(regroup);
    return () => {
      observer.disconnect();
      remove();
      for (const word of words) word.style.opacity = '';
    };
  }, [text]);

  return (
    <div className="relative">
      <span ref={perchRef} aria-hidden="true" data-perch="1.2" className={`pointer-events-none absolute top-0 h-px w-px ${perchClassName}`} />
      <blockquote ref={ref} className={`pull-quote relative ${className}`}>
        {`“${text}”`.split(' ').flatMap((word, i) => [i ? ' ' : '', <span key={i} data-word="">{word}</span>])}
      </blockquote>
    </div>
  );
}
