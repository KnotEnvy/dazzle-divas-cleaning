'use client';

import { useEffect, useRef } from 'react';
import Butterfly from '../../components/butterfly/Butterfly';
import { addTicker, clamp, prefersReducedMotion, span, wakeEngine } from '../../components/motion/engine';
import { UNIT, shoreCurve, shoreLayout } from './shore';
import styles from './Coast.module.css';

const GROUND = 0.82; // the ground slides slower than the words above it

/**
 * The view from the air: a sticky canvas of the shoreline with the butterfly
 * leading down it, behind city names that scroll in normal flow. North is up, so
 * scrolling down flies south. Without WebGL2 a still of the same coast stays.
 */
export default function CoastFlight({ children }) {
  const ref = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const flight = ref.current;
    const sky = flight.firstElementChild;
    const [canvas, shadow, leader, friend] = sky.children;
    const wings = leader.firstElementChild;
    let coast;
    let stop;
    let observer;
    let cancelled = false;
    let top = 0;
    let height = 1;
    let width = 0;
    let vh = 1;
    let time = 0;
    let energy = 1;
    let last = 0;
    let quality = 1;
    let slow = 0; // frames in a row that missed 30 a second
    const at = { x: 0, turn: 180 };

    const measure = () => {
      const rect = flight.getBoundingClientRect();
      top = rect.top + window.scrollY;
      height = rect.height;
      if (sky.clientWidth !== width || Math.abs(sky.clientHeight - vh) > 1) {
        width = sky.clientWidth;
        vh = sky.clientHeight;
        coast.resize(width, vh, quality);
        at.x = 0;
      }
      energy = Math.max(energy, 0.3);
      wakeEngine();
    };

    const lost = (event) => {
      event.preventDefault();
      stop?.();
      delete flight.dataset.live;
      flight.dataset.still = '';
    };

    const start = async () => {
      const gl = await import('./coastGl');
      if (cancelled) return;
      coast = gl.createCoast(canvas);
      if (!coast) {
        flight.dataset.still = '';
        return;
      }
      canvas.addEventListener('webglcontextlost', lost);
      measure();
      observer = new ResizeObserver(measure);
      observer.observe(document.body);
      flight.dataset.live = '';

      stop = addTicker((dt, scroll) => {
        const into = scroll - top;
        if (into < -vh * 1.05 || into > height) return false;
        slow = dt > 0.036 ? slow + 1 : 0;
        if (slow > 14 && quality > 0.5) {
          slow = 0;
          quality *= 0.7;
          coast.resize(width, vh, quality);
        }
        energy = Math.max(energy * Math.exp(-dt * 0.8), clamp(Math.abs(scroll - last) / 20));
        last = scroll;
        if (energy < 0.03) energy = 0;
        time += dt * energy * 1.6;
        const ground = (into * GROUND) / UNIT + 10;
        const haze = span(into, height - vh * 1.75, height - vh * 1.02);
        // Until it sticks, the canvas moves with the page, so the ground must not.
        coast.draw(into < 0 ? 10 + (into * (GROUND - 1)) / UNIT : ground, haze, time);

        // The butterfly keeps to the water's edge, heading south.
        const spot = 0.4 + 0.06 * Math.sin(scroll / 420);
        const y = vh * spot;
        const { base, sway } = shoreLayout(width);
        const edge = (wy) => width * (base + sway * shoreCurve(wy));
        const here = ground + y / UNIT;
        const want = edge(here) + Math.sin(scroll / 190) * width * 0.02;
        const slope = (edge(here + 0.12) - edge(here - 0.12)) / (0.24 * UNIT);
        if (!at.x) at.x = want;
        const ease = 1 - Math.exp(-dt * 6);
        at.x += (want - at.x) * ease;
        at.turn += (180 - Math.atan(slope) * 57.3 + Math.sin(scroll / 190) * 9 - at.turn) * ease;
        const show = (1 - haze).toFixed(3);
        leader.style.transform = `translate3d(${at.x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${at.turn.toFixed(1)}deg)`;
        shadow.style.transform = `translate3d(${(at.x - 46).toFixed(1)}px, ${(y + 62).toFixed(1)}px, 0) rotate(${at.turn.toFixed(1)}deg) scale(0.82)`;
        // The companion flies wing to wing, a little behind and offshore.
        friend.style.transform = `translate3d(${Math.min(width - 26, at.x + width * 0.11).toFixed(1)}px, ${(y - vh * 0.13).toFixed(1)}px, 0)`;
        leader.style.opacity = show;
        shadow.style.opacity = show;
        const state = energy > 0.12 ? 'fly' : 'still';
        if (wings.dataset.state !== state) {
          wings.dataset.state = state;
          shadow.firstElementChild.dataset.state = state;
        }
        return energy > 0;
      });
    };

    const near = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      near.disconnect();
      start().catch(() => {});
    }, { rootMargin: '120% 0px' });
    near.observe(flight);
    return () => {
      cancelled = true;
      near.disconnect();
      observer?.disconnect();
      stop?.();
      canvas.removeEventListener('webglcontextlost', lost);
      coast?.destroy();
    };
  }, []);

  return (
    <div ref={ref} className={styles.flight}>
      <div aria-hidden="true" className={styles.air}>
        <canvas className={styles.canvas} />
        <div className={`${styles.flyer} ${styles.shadow}`}><Butterfly state="still" size="var(--span)" /></div>
        <div className={styles.flyer}><Butterfly state="still" size="var(--span)" /></div>
        <span data-perch="0.62" className="absolute left-0 top-0 block h-px w-px" />
      </div>
      <div className={styles.over}>{children}</div>
    </div>
  );
}
