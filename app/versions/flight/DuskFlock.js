'use client';

import { useEffect, useRef } from 'react';
import { addTicker, prefersReducedMotion, wakeEngine } from '../../components/motion/engine';

// Where the flock sleeps, as % of the dune photograph: fence rails, then oat heads.
const RAILS = [
  [[0, 59.5], [14.5, 54], [32, 47], [41.5, 44], [48, 45.5]],
  [[0, 50], [14, 46.5], [26.5, 44.2], [34, 45]],
  [[0, 77], [14, 71.5], [32, 59.5], [41, 54]],
];
const HEADS = [[57, 10], [58.5, 20], [54, 14], [56, 17], [66, 11], [67.5, 14], [72.5, 11], [71.5, 22], [79, 15], [84, 17], [87, 22], [50, 14], [53, 22], [64, 21],
  [4, 25], [6, 25], [11, 22], [12.5, 25], [15, 20], [18, 23], [24, 25], [14.8, 46], [32, 41], [41.5, 39.5], [47.6, 42]];

function roost(random, box, count) {
  const points = [];
  const add = (x, y) => points.push([box.x + (x * box.w) / 100, box.y + (y * box.h) / 100]);
  while (points.length < count) {
    if (random() < 0.62) {
      const rail = RAILS[Math.floor(random() ** 1.6 * RAILS.length)];
      const i = Math.floor(random() * (rail.length - 1));
      const t = random();
      const x = rail[i][0] + (rail[i + 1][0] - rail[i][0]) * t;
      // They bunch up along the rail, as butterflies do.
      if (random() > 0.5 + 0.5 * Math.sin(x * 1.1)) continue;
      add(x, rail[i][1] + (rail[i + 1][1] - rail[i][1]) * t - 1.6 + random() * 3);
    } else {
      const [x, y] = HEADS[Math.floor(random() * HEADS.length)];
      add(x + (random() + random() - 1) * 1.6, y + (random() + random() - 1) * 9);
    }
  }
  return points;
}

/**
 * The flock settles along the dune once, as the section arrives, and then nothing
 * here moves: no loop runs while the visitor fills in the form. A sent quote
 * (dazzle:celebrate) sends every butterfly up past the card, and they settle again.
 */
export default function DuskFlock({ className = '' }) {
  const ref = useRef(null);

  useEffect(() => {
    const still = prefersReducedMotion(); // asleep on the dune from the start
    const canvas = ref.current;
    const section = canvas.parentElement;
    let flock;
    let stop;
    let sizes;
    let cancelled = false;
    let time = 0;
    let flying = 0; // seconds into the current flight
    let act = null; // 'land' | 'rise' | null
    let width = 0;
    let height = 0;

    const paint = (from, to, t, energy) => flock.draw({ from, to, t, time, energy });
    const rest = () => paint(1, 1, 1, 0);

    const start = async () => {
      const gl = await import('./flockGl');
      if (cancelled) return;
      const count = window.innerWidth < 768 ? 220 : 420;
      flock = gl.createFlock(canvas, { count, maxRatio: 1.5, shade: [0.01, 0.02, 0.06, 1], tint: [0.8, 0.74, 0.88] });
      if (!flock) return;
      const layout = () => {
        if (section.clientWidth === width && Math.abs(section.clientHeight - height) < 2) return;
        width = section.clientWidth;
        height = section.clientHeight;
        const outer = section.getBoundingClientRect();
        const dune = section.querySelector('[data-roost]').getBoundingClientRect();
        const box = { x: dune.left - outer.left - width / 2, y: dune.top - outer.top - height / 2, w: dune.width, h: dune.height };
        flock.resize(width, height);
        flock.setSpots(0, roost(gl.rng(91), box, count), width < 768 ? 6.5 : 9.5);
        if (act) wakeEngine();
        else rest();
      };
      act = still ? null : 'land';
      flying = 0;
      layout();
      sizes = new ResizeObserver(layout);
      sizes.observe(section);
      if (still) return;
      stop = addTicker((dt) => {
        if (!act) return false;
        time += dt;
        flying += dt;
        if (act === 'rise') {
          const t = Math.min(1, flying / 2.6);
          paint(1, 4, t, 1);
          if (t === 1) {
            act = 'land';
            flying = 0;
          }
          return true;
        }
        const t = Math.min(1, flying / 3.4);
        paint(0, 1, t, 1 - t * t);
        if (t < 1) return true;
        act = null;
        canvas.style.zIndex = '';
        rest();
        return false;
      });
    };

    const celebrate = () => {
      if (!flock || still) return;
      act = 'rise';
      flying = 0;
      canvas.style.zIndex = '20'; // in front of the card, for this flight only
      wakeEngine();
    };
    window.addEventListener('dazzle:celebrate', celebrate);

    const strip = section.querySelector('[data-roost]');
    const near = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      near.disconnect();
      start().catch(() => {});
    }, { rootMargin: '0px 0px -12% 0px' });
    near.observe(strip);
    return () => {
      cancelled = true;
      near.disconnect();
      sizes?.disconnect();
      stop?.();
      flock?.destroy();
      window.removeEventListener('dazzle:celebrate', celebrate);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />;
}
