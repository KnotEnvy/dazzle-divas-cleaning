'use client';

import { useCallback, useRef } from 'react';
import { Scene } from '../../components/motion/Scene';
import { lerp, span } from '../../components/motion/engine';
import SheetFilm from './SheetFilm';

const ease = (t) => t * t * (3 - 2 * t);

/** Scrubs the sheet film. `behind` stands in the room, behind the cloth. */
export default function BedScene({ behind, filmClassName, children, ...rest }) {
  const film = useRef(null);
  const onProgress = useCallback((p) => {
    // Up, a long drift at full white while the line is read, then down.
    const at = span(p, 0.08, 0.32) * 0.4 + span(p, 0.32, 0.5) * 0.05 + span(p, 0.5, 0.69) * 0.55;
    const dive = ease(span(p, 0.14, 0.33)) - ease(span(p, 0.5, 0.64));
    film.current?.draw(at, lerp(1, 1.7, dive));
  }, []);
  return (
    <Scene onProgress={onProgress} {...rest}>
      <div className={filmClassName}>
        <SheetFilm ref={film}>{behind}</SheetFilm>
      </div>
      {children}
    </Scene>
  );
}
