'use client';

import { createContext, useContext, useLayoutEffect, useMemo, useRef } from 'react';
import { addScene, compileKeys, prefersReducedMotion, sampleKeys } from './engine';

const SceneContext = createContext(null);

/**
 * A scroll-driven scene.
 *
 * mode 'pin':  the stage sticks for `length` extra screens. Progress is 0 when it
 *              pins and 1 when it lets go.
 * mode 'view': normal flow. Progress is 0 as the top enters the viewport and 1 as
 *              the bottom leaves it.
 *
 * Author the CSS layout as the FINISHED composition. Keyframes are offsets away
 * from it, so visitors without JavaScript or with reduced motion get the finished
 * layout, unpinned (see .scene in globals.css).
 *
 * onProgress(p, scene) runs inside the rAF loop: write to the DOM through refs and
 * never set React state from it. Keep it referentially stable.
 *
 * narrowWhen: media query for narrowKeys and `scene.narrow`. Match it to the CSS
 * breakpoint where the layout itself changes.
 */
export function Scene({
  as: Tag = 'section',
  mode = 'pin',
  length = 2,
  damping,
  onProgress,
  narrowWhen = '(max-width: 767.98px)',
  className = '',
  stageClassName = '',
  style,
  children,
  ...rest
}) {
  const ref = useRef(null);
  const stageRef = useRef(null);
  const pieces = useMemo(() => new Set(), []);

  // Layout effects unregister during the commit that removes the scene, before
  // React detaches the refs its onProgress reads, so no frame can run after unmount.
  useLayoutEffect(() => {
    if (prefersReducedMotion()) return undefined;
    return addScene({ el: ref.current, stage: stageRef.current, mode, damping, onProgress, narrowWhen, pieces });
  }, [mode, damping, onProgress, narrowWhen, pieces]);

  return (
    <SceneContext.Provider value={pieces}>
      <Tag ref={ref} className={`scene scene-${mode} ${className}`} style={{ '--scene-length': length, ...style }} {...rest}>
        <div ref={stageRef} className={`scene-stage ${stageClassName}`}>{children}</div>
      </Tag>
    </SceneContext.Provider>
  );
}

/**
 * One moving element inside a Scene.
 *
 * keys:       [[progress, { x, y, z, s, r, rx, ry, o, e }], ...]
 *             x and y are % of the stage, s is scale, r/rx/ry are degrees, o is
 *             opacity, and e is the easing INTO that key: linear, in, out, io, back.
 *             A property left out carries over from the previous key.
 * narrowKeys: optional replacement while the scene's narrowWhen matches (below 768px).
 */
export function Piece({ as: Tag = 'div', keys, narrowKeys, className = '', style, children, ...rest }) {
  const pieces = useContext(SceneContext);
  const ref = useRef(null);
  // Keyframes are authored as literals, so compare by value, not identity.
  const signature = JSON.stringify([keys, narrowKeys]);
  const tracks = useMemo(() => {
    const [wide, narrow] = JSON.parse(signature);
    return { track: compileKeys(wide), narrowTrack: narrow && compileKeys(narrow) };
  }, [signature]);

  useLayoutEffect(() => {
    if (!pieces) return undefined;
    const piece = { el: ref.current, ...tracks };
    pieces.add(piece);
    return () => pieces.delete(piece);
  }, [pieces, tracks]);

  // Match the engine's first frame in the server HTML so nothing jumps.
  const first = sampleKeys(tracks.track, 0);
  return (
    <Tag
      ref={ref}
      className={`piece ${className}`}
      style={{
        transform: `translate3d(${first.x}vw, ${first.y}svh, ${first.z}px) rotateX(${first.rx}deg) rotateY(${first.ry}deg) rotate(${first.r}deg) scale(${first.s})`,
        opacity: first.o,
        ...style,
      }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
