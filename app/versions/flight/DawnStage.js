'use client';

import { useCallback, useEffect, useRef } from 'react';
import { prefersReducedMotion, span } from '../../components/motion/engine';
import { Scene } from '../../components/motion/Scene';
import Iris from './Iris';
import { flapWhileMoving, pointerDrift } from './drift';
import { HOVER, IRIS_FROM } from './dawnPath';
import styles from './acts.module.css';

export default function DawnStage({ children, ...props }) {
  const world = useRef(null);
  const iris = useRef(null);
  const flap = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    flap.current = flapWhileMoving(world.current.querySelectorAll('[data-hero-butterfly] .bf'));
    return pointerDrift(world.current);
  }, []);

  const onProgress = useCallback((p, scene) => {
    if (!iris.current) return; // a last frame while the page is being left
    if (p > 0.004 && p < IRIS_FROM) flap.current?.();
    const t = span(p, IRIS_FROM, 0.985);
    const hover = scene.narrow ? HOVER.narrow : HOVER.wide;
    iris.current.draw(t, {
      x: scene.w * 0.5,
      y: scene.h * (hover.meetY / 100),
      size: Math.min((scene.w * hover.vw) / 100, (scene.h * hover.svh) / 100) * hover.meetScale,
      tilt: hover.tilt + hover.meetTilt,
    });
    // Once the pink wing covers everything, drop the beach so the next chapter,
    // which already sits underneath, shows through the hole.
    world.current.style.opacity = t >= 0.48 ? '0' : '1';
    world.current.style.pointerEvents = t >= 0.48 ? 'none' : '';
  }, []);

  // Tabbing back to the quote button after it has scrolled away brings it back.
  const onFocus = (event) => {
    const box = event.target.getBoundingClientRect();
    if (box.bottom < 70 || event.target.closest('[style*="opacity: 0"]')) window.scrollTo({ top: 0, behavior: 'instant' });
  };

  return (
    <Scene length={3} onProgress={onProgress} {...props}>
      <div ref={world} onFocus={onFocus} className={styles.world}>{children}</div>
      <Iris ref={iris} className="z-[30]" />
    </Scene>
  );
}
