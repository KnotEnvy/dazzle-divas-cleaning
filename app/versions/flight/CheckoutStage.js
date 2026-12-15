'use client';

import { useCallback, useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../../components/motion/engine';
import { Scene } from '../../components/motion/Scene';
import GustCanvas from './GustCanvas';
import { GUST } from './gustPath';
import { flapWhileMoving, pointerDrift } from './drift';

export default function CheckoutStage({ children, ...props }) {
  const root = useRef(null);
  const gust = useRef(null);
  const flap = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    flap.current = flapWhileMoving(root.current.querySelectorAll('[data-leader] .bf'));
    return pointerDrift(root.current);
  }, []);

  const onProgress = useCallback((p) => {
    gust.current?.draw(p);
    if (p > GUST[0] && p < GUST[1]) flap.current?.();
  }, []);

  return (
    <Scene length={3} onProgress={onProgress} {...props}>
      <div ref={root} className="relative min-h-full">{children}</div>
      <GustCanvas ref={gust} className="z-[4]" />
    </Scene>
  );
}
