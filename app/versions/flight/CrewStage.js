'use client';

import { useCallback, useEffect, useRef } from 'react';
import { clamp, lerp, span } from '../../components/motion/engine';
import { Scene } from '../../components/motion/Scene';

const TURN = Math.PI / 2; // four tools, a quarter turn apart
const RING = [0.05, 0.56]; // each tool holds at the front, then the ring steps on
const GROW = [0.56, 0.68]; // the sink photo grows from the hub to the full screen
const WIPE = [0.73, 0.93]; // the squeegee crosses
const HUB = 0.3; // the photo's size while the tools circle it

const smooth = (t) => t * t * (3 - 2 * t);

/**
 * Moves the crew chapter: tools on a 3D ring around the real dirty sink, then the
 * squeegee wipe. The perspective is worked out here, so a tool passes behind or in
 * front of the photo by z-index and nothing needs a nested 3D context.
 */
export default function CrewStage({ children, ...props }) {
  const root = useRef(null);
  const parts = useRef(null);

  useEffect(() => {
    const all = (name) => [...root.current.querySelectorAll(`[data-crew="${name}"]`)];
    parts.current = {
      tools: all('tool'),
      lines: all('line'),
      title: all('title')[0],
      hub: all('hub')[0],
      clip: all('clip')[0],
      clean: all('clean')[0],
      blade: all('blade')[0],
      caption: all('caption')[0],
      label: root.current.querySelector('[data-crew="hub"] figcaption'),
      bubbles: all('bubble').map((bubble) => [bubble, Number(bubble.dataset.rise)]),
    };
  }, []);

  const onProgress = useCallback((p, { w, h, narrow }) => {
    const el = parts.current;
    if (!el) return;

    // Ring position in quarter turns. Hold, then ease on to the next tool.
    const steps = span(p, ...RING) * 4;
    const k = Math.min(3, Math.floor(steps));
    const turn = k + (k < 3 ? smooth(clamp((steps - k - 0.5) / 0.5)) : 0);
    const arrive = 1 - smooth(span(p, 0, 0.05));
    const grow = smooth(span(p, ...GROW));
    const radius = (narrow ? 0.44 : 0.36) * w * (1 + grow * 2.6 + arrive * 0.5);

    el.tools.forEach((tool, i) => {
      const a = (i - turn) * TURN;
      const near = Math.cos(a); // 1 at the front, -1 at the back
      const depth = 1 / (1.75 - near * 0.75); // 0.4 at the back, 1 at the front
      const x = Math.sin(a) * radius * (0.55 + depth * 0.45) + Math.max(0, near) * grow * w;
      const y = (near * 0.035 + grow * 0.9 * (near > 0.5 ? 1 : -0.35)) * h;
      tool.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${(Math.sin(a) * 24 + grow * 80).toFixed(2)}deg) scale(${(depth * (1 + grow * 0.7)).toFixed(4)})`;
      tool.style.zIndex = near > 0 ? 3 : 1;
      tool.style.opacity = grow >= 1 ? 0 : 1;
    });
    el.lines.forEach((line, i) => {
      const a = i - turn;
      line.style.transform = `translate3d(${(a * w * 0.5).toFixed(1)}px, 0, 0)`;
      line.style.opacity = (clamp(1 - Math.abs(a) * 2.4) * (1 - span(p, 0.55, 0.59))).toFixed(3);
    });
    const leave = smooth(span(p, GROW[0] - 0.01, GROW[0] + 0.07));
    el.title.style.transform = `translate3d(0, ${(-leave * h * 0.75).toFixed(1)}px, 0)`;

    const size = lerp(narrow ? 0.4 : HUB, 1, grow);
    el.hub.style.transform = `translate3d(0, ${((1 - grow) * h * (narrow ? -0.015 : 0.01)).toFixed(1)}px, 0) rotate(${((1 - grow) * -4).toFixed(2)}deg) scale(${size.toFixed(4)})`;

    el.label.style.opacity = smooth(span(grow, 0.5, 1)).toFixed(3);
    el.bubbles.forEach(([bubble, rise]) => {
      bubble.style.transform = `translate3d(0, ${(((0.5 - p) * rise - grow * rise * 0.4) * h).toFixed(1)}px, 0) rotate(${(p * rise * 40).toFixed(1)}deg)`;
    });

    // The wipe. The window slides and leans, and the photo inside it does exactly
    // the opposite, so only the edge moves and it stays under the rubber.
    const t = span(p, ...WIPE);
    const lean = lerp(narrow ? 5 : 9, narrow ? -4 : -7, t);
    const travel = narrow
      ? lerp(-h / 2 - w * 1.25, h / 2 + w * 0.2, t)
      : lerp(-w / 2 - h * 1.2, w / 2 + h * 0.25, t);
    const move = narrow ? `translate3d(0, ${travel.toFixed(1)}px, 0)` : `translate3d(${travel.toFixed(1)}px, 0, 0)`;
    const back = narrow ? `translate3d(0, ${(-travel).toFixed(1)}px, 0)` : `translate3d(${(-travel).toFixed(1)}px, 0, 0)`;
    el.clip.style.transform = `${move} rotate(${lean.toFixed(3)}deg)`;
    el.clean.style.transform = `rotate(${(-lean).toFixed(3)}deg) ${back}`;
    el.blade.style.transform = `${move} rotate(${lean.toFixed(3)}deg)`;
    el.blade.style.opacity = t > 0 && t < 1 ? 1 : 0;
    el.caption.style.opacity = span(p, 0.67, 0.71).toFixed(3);
  }, []);

  return (
    <Scene as="div" length={4} onProgress={onProgress} {...props}>
      <div ref={root} className="relative min-h-full">{children}</div>
    </Scene>
  );
}
