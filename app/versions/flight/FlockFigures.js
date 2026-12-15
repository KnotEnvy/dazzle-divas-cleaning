'use client';

import { useEffect, useRef } from 'react';
import { Scene } from '../../components/motion/Scene';
import { addTicker, clamp, prefersReducedMotion, span, wakeEngine } from '../../components/motion/engine';
import styles from './Flock.module.css';

// Scroll positions, as a share of the pinned travel, where each leg is flown.
// The first starts before the pin and the last ends after it.
const LEGS = [[-0.24, 0.13], [0.29, 0.46], [0.6, 0.77], [0.91, 1.2]];

/**
 * The flock: flies in, spells each figure, then leaves. The captions in `children`
 * are real text. Without WebGL2 or with motion off, the stage keeps its static
 * three-column layout (see Flock.module.css).
 */
export default function FlockFigures({ figures, narrowFigures = figures, children }) {
  const ref = useRef(null);
  const signature = JSON.stringify([figures, narrowFigures]);

  useEffect(() => {
    const canvas = ref.current;
    const scene = canvas.closest('.scene');
    const giveUp = () => { scene.dataset.flock = 'off'; };
    if (prefersReducedMotion()) return undefined;

    const [wide, narrow] = JSON.parse(signature);
    const stage = canvas.parentElement;
    const target = stage.querySelector('[data-figure-box]');
    const pointer = [0, 0, 0];
    let flock;
    let stop;
    let cancelled = false;
    let top = 0;
    let travel = 1;
    let seen = 0; // smoothed progress
    let last = 0;
    let time = 0;
    let energy = 1;
    let width = 0;
    let observer;

    const layout = async (gl) => {
      const rect = stage.getBoundingClientRect();
      if (!rect.width) return; // the page is being left
      top = rect.top + window.scrollY - (parseFloat(getComputedStyle(stage).top) || 0);
      const outer = scene.getBoundingClientRect();
      top = outer.top + window.scrollY;
      travel = Math.max(1, outer.height - rect.height);
      if (rect.width === width && canvas.height > 1) return;
      width = rect.width;
      flock.resize(rect.width, rect.height);
      const box = target.getBoundingClientRect();
      const font = getComputedStyle(target).fontFamily;
      const texts = rect.width < rect.height ? narrow : wide;
      await document.fonts.load(`400 100px ${font}`, texts.join('')).catch(() => {});
      if (cancelled) return;
      texts.forEach((text, slot) => {
        const random = gl.rng(31 + slot * 17);
        const size = { x: box.left - rect.left - rect.width / 2, y: box.top - rect.top - rect.height / 2, width: box.width, height: box.height };
        const inFigure = Math.round(gl.count * 0.965);
        const { points, gap } = gl.textSpots(text, { ...size, font, stroke: 3 }, inFigure, random);
        // Spare butterflies loiter around the figure instead of doubling up.
        while (points.length < gl.count) {
          const a = (random() < 0.5 ? 0 : Math.PI) + (random() - 0.5) * 1.5; // beside the figure, clear of the words
          const r = 0.56 + random() * 0.2;
          points.push([
            size.x + box.width / 2 + Math.cos(a) * box.width * r,
            size.y + box.height * 0.6 + Math.sin(a) * box.height * (r + 0.16),
          ]);
        }
        // Shuffled, so neighbours in one figure part ways on the way to the next.
        for (let i = points.length - 1; i > 0; i -= 1) {
          const j = Math.floor(random() * (i + 1));
          [points[i], points[j]] = [points[j], points[i]];
        }
        flock.setSpots(slot, points, gap * 1.02);
      });
      energy = Math.max(energy, 0.6);
      wakeEngine();
    };

    const move = (event) => {
      if (event.pointerType !== 'mouse') return;
      const rect = stage.getBoundingClientRect();
      pointer[0] = event.clientX - rect.left - rect.width / 2;
      pointer[1] = event.clientY - rect.top - rect.height / 2;
      pointer[2] = 1;
      energy = Math.max(energy, 0.7);
      wakeEngine();
    };
    const leave = () => { pointer[2] = 0; };
    const lost = (event) => {
      event.preventDefault();
      stop?.();
      giveUp();
    };

    const start = async () => {
      const gl = await import('./flockGl');
      if (cancelled) return;
      // Enough to draw solid figures at this width, and no more.
      const count = Math.round(clamp(window.innerWidth * 1.06, 400, 1500));
      flock = gl.createFlock(canvas, { count, maxRatio: 1.5 });
      if (!flock) {
        giveUp();
        return;
      }
      const kit = { ...gl, count };
      await layout(kit);
      if (cancelled) return;
      const sizes = new ResizeObserver(() => layout(kit));
      sizes.observe(stage);
      const page = new ResizeObserver(() => layout(kit));
      page.observe(document.body);
      observer = { disconnect: () => { sizes.disconnect(); page.disconnect(); } };
      stage.addEventListener('pointermove', move, { passive: true });
      stage.addEventListener('pointerleave', leave, { passive: true });
      canvas.addEventListener('webglcontextlost', lost);

      stop = addTicker((dt, scroll, vh) => {
        if (scroll + vh < top || scroll > top + travel + vh) return false;
        const p = (scroll - top) / travel;
        if (Math.abs(p - seen) > 1) seen = p;
        seen += (p - seen) * (1 - Math.exp(-dt * 8));
        // Wings beat while the page moves and settle within a few seconds after.
        energy = Math.max(energy * Math.exp(-dt * 0.9), clamp(Math.abs(scroll - last) / 24));
        last = scroll;
        if (energy < 0.02) energy = 0;
        time += dt;
        let leg = LEGS.length - 1;
        while (leg > 0 && seen < LEGS[leg][0]) leg -= 1;
        flock.draw({ from: leg, to: leg + 1, t: span(seen, ...LEGS[leg]), time, energy, pointer });
        return energy > 0 || Math.abs(p - seen) > 0.0004;
      });
    };

    // Take the pinned layout now, while it is off screen, so nothing shifts in view.
    scene.dataset.flock = 'on';
    // Build it a screen and a half ahead, so the first wings are already up.
    const near = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      near.disconnect();
      start().catch(giveUp);
    }, { rootMargin: '150% 0px' });
    near.observe(scene);

    return () => {
      cancelled = true;
      near.disconnect();
      observer?.disconnect();
      stop?.();
      stage.removeEventListener('pointermove', move);
      stage.removeEventListener('pointerleave', leave);
      canvas.removeEventListener('webglcontextlost', lost);
      flock?.destroy();
    };
  }, [signature]);

  return (
    <Scene as="div" length={3} className={styles.scene} stageClassName={styles.stage}>
      <canvas ref={ref} aria-hidden="true" className={styles.canvas} />
      {children}
    </Scene>
  );
}
