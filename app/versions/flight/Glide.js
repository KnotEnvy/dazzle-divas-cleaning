'use client';

import { useCallback, useEffect, useRef } from 'react';
import { Scene } from '../../components/motion/Scene';
import styles from './Glide.module.css';

/** A Scene whose butterflies beat their wings only while the visitor is scrolling. */
export default function Glide({ className = '', stageClassName = '', ...props }) {
  const timer = useRef(0);
  const onProgress = useCallback((p, scene) => {
    const stage = scene.stage;
    if (!timer.current) stage.setAttribute('data-moving', '');
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      timer.current = 0;
      stage.removeAttribute('data-moving');
    }, 500);
  }, []);
  useEffect(() => () => clearTimeout(timer.current), []);
  return <Scene onProgress={onProgress} className={className} stageClassName={`${styles.stage} ${stageClassName}`} {...props} />;
}
