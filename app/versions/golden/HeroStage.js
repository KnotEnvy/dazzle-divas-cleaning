'use client';

import { useCallback, useEffect, useRef } from 'react';
import { clamp, lerp, span } from '../../components/motion/engine';
import { Scene } from '../../components/motion/Scene';
import Perch from '../../components/butterfly/Perch';
import css from './Opening.module.css';

const smooth = (t) => t * t * (3 - 2 * t);
const unsmooth = (v) => 0.5 - Math.sin(Math.asin(1 - 2 * v) / 3);
const OPEN = [0.02, 0.43]; // scene progress over which the window opens
const DRAWN = 0.44; // where its left edge arrives beside the words
const HEADER = 80; // px of fixed header, where the words are out of sight
const LIFT = 1.15; // how much faster than the page the words leave beside it
const FOCUS = 0.5; // the height in the photo that ends up mid-screen

// Layout offset from an ancestor. Ignores transforms, unlike getBoundingClientRect.
function offsetWithin(el, root) {
  let x = 0;
  let y = 0;
  for (let node = el; node && node !== root; node = node.offsetParent) {
    x += node.offsetLeft;
    y += node.offsetTop;
  }
  return { x, y, w: el.offsetWidth, h: el.offsetHeight };
}

/**
 * The opening shot. The words scroll away while the arched window grows until the
 * photograph behind it fills the screen. The window and the photo scale separately,
 * so it reads as walking up to a window and not as a zoom.
 * Beside the words the window first grows away from them, then draws open like a
 * curtain as they go. It never covers the headline or a button.
 */
export default function HeroStage({ copy, photo, swans, caption, clock }) {
  const copyRef = useRef(null);
  const captionRef = useRef(null);
  const windowRef = useRef(null);
  const photoRef = useRef(null);
  const ringRef = useRef(null);
  const swansRef = useRef(null);
  const clockRef = useRef(null);
  const shadeRef = useRef(null);
  const crownRef = useRef(null);
  const bedRef = useRef(null);
  const geometry = useRef(null);
  const last = useRef(null);

  const paint = useCallback((p, scene) => {
    last.current = [p, scene];
    const g = geometry.current;
    if (!g || !windowRef.current) return;
    const travel = scene.height - scene.h;
    const moving = [copyRef, captionRef, windowRef, photoRef, ringRef, swansRef, clockRef];
    if (travel < 10) {
      // Too short to pin: the stylesheet shows the still layout.
      for (const ref of moving) { ref.current.style.transform = ''; ref.current.style.opacity = ''; }
      shadeRef.current.style.opacity = '0';
      return;
    }
    const { a, i, words } = g;
    const { w, h } = scene;
    const beside = w >= 1024;
    const lift = beside ? LIFT : 1;
    const gone = (words.bottom - HEADER) / travel / lift; // when the buttons are under the header

    // Window: grow until its straight-sided part covers the screen.
    const radius = a.w / 2;
    const body = a.h - radius;
    const grown = Math.max(w / a.w, h / body) * 1.02;
    // Under the words it waits on short screens, so its crown never catches up with the buttons.
    const opens = beside ? OPEN[0] : Math.max(OPEN[0], (gone - 0.46 * OPEN[1]) / 0.54);
    const t = smooth(span(p, opens, OPEN[1]));
    const s = Math.exp(Math.log(grown) * t);
    const along = (s - 1) / (grown - 1);
    let left = lerp(a.x + radius, w / 2, along) - radius * s;
    if (beside) {
      // Side by side, time the left edge to pass the buttons just after they have gone.
      const at = unsmooth(clamp(1 - (words.right + 24) / a.x, 0.05, 0.5));
      const drawn = Math.max(DRAWN, gone + 0.06);
      const start = (gone - at * drawn) / (1 - at);
      left = lerp(a.x, w / 2 - radius * s, smooth(span(p, start, drawn)));
    }
    const top = lerp(a.y + radius + body / 2, h / 2, along) - (radius + body / 2) * s;
    const frame = `translate3d(${(left - a.x).toFixed(2)}px, ${(top - a.y).toFixed(2)}px, 0) scale(${s.toFixed(5)})`;
    windowRef.current.style.transform = frame;
    ringRef.current.style.transform = frame;
    ringRef.current.style.opacity = clamp(1 - t * 2.4).toFixed(3);

    // Photo: grow less, to a plain cover fit, then keep easing in while the proof rises.
    const cover = Math.max(w / i.w, h / i.h);
    let k = lerp(1, cover, along) * (1 + 0.05 * span(p, OPEN[1], 1));
    const endX = (w - i.w * cover) / 2;
    const endY = clamp(h / 2 - i.h * cover * FOCUS, h - i.h * cover, 0);
    let x = lerp(a.x + i.x, endX, along) - (k - lerp(1, cover, along)) * i.w / 2;
    let y = lerp(a.y + i.y, endY, along) - (k - lerp(1, cover, along)) * i.h / 2;
    // Never let the photo's edge show inside the window.
    x = Math.min(x, Math.max(0, left));
    y = Math.min(y, Math.max(0, top));
    k = Math.max(k, (Math.min(w, left + a.w * s) - x) / i.w, (Math.min(h, top + a.h * s) - y) / i.h);
    photoRef.current.style.transform = `translate3d(${((x - left) / s - i.x).toFixed(3)}px, ${((y - top) / s - i.y).toFixed(3)}px, 0) scale(${(k / s).toFixed(5)})`;

    // Words leave at page speed. Beside the window they go a little faster, so it can follow.
    const leave = `translate3d(0, ${(-p * travel * lift).toFixed(1)}px, 0)`;
    copyRef.current.style.transform = leave;
    // Below 1024px the caption passes in front of the photo, so it leaves ahead of the clock,
    // but never so fast that it runs into the buttons.
    const pace = Math.min(1.5, (words.caption - HEADER) / (words.bottom - HEADER));
    captionRef.current.style.transform = beside ? leave : `translate3d(0, ${(-p * travel * pace).toFixed(1)}px, 0)`;

    // Nearest layer, fastest exit.
    const near = span(p, 0, 0.36);
    swansRef.current.style.transform = `translate3d(${(-0.06 * w * near).toFixed(1)}px, ${(1.15 * h * near * near).toFixed(1)}px, 0) scale(${(1 + 0.9 * near).toFixed(4)})`;

    const shown = span(p, 0.37, 0.48);
    clockRef.current.style.opacity = shown.toFixed(3);
    clockRef.current.style.transform = `translate3d(0, ${((1 - smooth(shown)) * 5 * h / 100).toFixed(1)}px, 0)`;
    shadeRef.current.style.opacity = shown.toFixed(3);

    // Hand the butterfly from the crown to the photographed swans to the next section.
    // It leaves the crown before the caption passes, and the bed before the next section's text.
    const captionTop = words.caption - p * travel * pace;
    crownRef.current.style.opacity = t < 0.12 && (beside || captionTop > a.y + 75) ? '1' : '0';
    bedRef.current.style.opacity = t > 0.5 && p < 0.72 ? '1' : '0';
  }, []);

  useEffect(() => {
    const frame = windowRef.current;
    const stage = frame.closest('.scene-stage');
    const observer = new ResizeObserver(() => {
      const image = photoRef.current;
      if (!image || !copyRef.current) return;
      const copyBox = offsetWithin(copyRef.current, stage);
      const call = offsetWithin(copyRef.current.querySelector('#hero-actions').lastElementChild, stage);
      geometry.current = {
        a: offsetWithin(frame, stage),
        i: { x: image.offsetLeft, y: image.offsetTop, w: image.offsetWidth, h: image.offsetHeight },
        words: { right: call.x + call.w, bottom: copyBox.y + copyBox.h, caption: offsetWithin(captionRef.current, stage).y },
      };
      if (last.current) paint(...last.current);
    });
    observer.observe(stage);
    observer.observe(frame);
    observer.observe(copyRef.current);
    return () => observer.disconnect();
  }, [paint]);

  return (
    <Scene
      length={2.05}
      damping={14}
      onProgress={paint}
      className={`${css.hero} bg-slate-900 text-white`}
      stageClassName="flex flex-col"
    >
      <div className="container relative mx-auto flex min-h-0 flex-1 flex-col px-6 pt-[5.5rem] sm:pt-28 lg:grid lg:grid-cols-[1.25fr_1fr] lg:items-center lg:gap-10 lg:pb-16 lg:pt-24">
        <div ref={copyRef} className="relative">{copy}</div>
        <figure className={`${css.figure} relative mt-6 flex min-h-0 flex-1 flex-col items-center sm:mt-12 lg:mb-0 lg:mt-0 lg:flex-none`}>
          <div className={`${css.arch} z-10`}>
            <div ref={windowRef} className={css.window}>
              <div ref={photoRef} className={css.photo}>
                <div className={css.settle}>{photo}</div>
                <span ref={bedRef} className="piece pointer-events-none absolute left-[62%] top-[49.5%]" style={{ opacity: 0 }}>
                  <Perch size={1.1} />
                </span>
              </div>
            </div>
            <div ref={ringRef} className={`${css.ring} pointer-events-none`} />
            <span ref={crownRef} className="piece pointer-events-none absolute left-1/2 top-0"><Perch size={1.35} className="top-3 lg:top-0" /></span>
            <div ref={swansRef} className="pointer-events-none absolute bottom-7 -left-[13%] w-[min(112%,32svh,120cqh)] origin-bottom md:-left-[20%] md:w-[min(112%,40svh,120cqh)] lg:-bottom-[9%] lg:-left-[34%] lg:w-[116%]">
              <div aria-hidden className={css.contact} />
              <div className={css.arrive}>{swans}</div>
            </div>
          </div>
          <figcaption ref={captionRef} className="absolute -bottom-14 z-20 whitespace-nowrap rounded-full bg-slate-900/90 px-4 text-sm lg:relative lg:bottom-auto lg:z-0 lg:mt-10 lg:bg-transparent lg:px-0">{caption}</figcaption>
        </figure>
      </div>
      <div ref={shadeRef} aria-hidden className={`${css.shade} pointer-events-none absolute inset-0 z-20`} style={{ opacity: 0 }} />
      <div ref={clockRef} className={`${css.clock} inset-x-0 top-0 z-20 w-full`}>{clock}</div>
    </Scene>
  );
}
