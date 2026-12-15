'use client';

import { createContext, useContext, useEffect, useMemo, useRef } from 'react';
import { prefersReducedMotion } from './engine';

const OFFSETS = {
  up: ['0px', '20px'],
  down: ['0px', '-20px'],
  left: ['20px', '0px'],
  right: ['-20px', '0px'],
  none: ['0px', '0px'],
};

// Single shared IntersectionObserver + single rAF batch queue so multiple
// Reveal / StaggerItem mounts never cause forced synchronous layout thrashing.
let sharedObserver = null;
const observedCallbacks = new WeakMap();
const pendingQueue = new Map();
let batchRafId = 0;

function getObserver() {
  if (sharedObserver || typeof IntersectionObserver === 'undefined') return sharedObserver;
  sharedObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          const cb = observedCallbacks.get(entry.target);
          if (cb) {
            cb();
            observedCallbacks.delete(entry.target);
          }
          sharedObserver.unobserve(entry.target);
        }
      }
    },
    { rootMargin: '0px 0px -6% 0px', threshold: 0.05 }
  );
  return sharedObserver;
}

function flushBatch() {
  batchRafId = 0;
  const items = Array.from(pendingQueue.entries());
  pendingQueue.clear();
  if (items.length === 0) return;

  const observer = getObserver();
  if (!observer) return;

  // Only hide elements strictly below the viewport so visible elements never flash out.
  const vhThreshold = window.innerHeight;

  // Phase 1: Pure DOM reads (single layout pass for all items on the page)
  const belowFold = [];
  for (const [el, staggerConfig] of items) {
    if (!el.isConnected) continue;
    if (el.getBoundingClientRect().top >= vhThreshold) {
      let delayMs = null;
      if (staggerConfig && el.parentElement) {
        const siblings = el.parentElement.querySelectorAll(':scope > [data-stagger-item]');
        const idx = Array.prototype.indexOf.call(siblings, el);
        delayMs = Math.round(
          (staggerConfig.delayChildren + Math.max(0, idx) * staggerConfig.stagger) * 1000
        );
      }
      belowFold.push({ el, delayMs });
    }
  }

  // Phase 2: Pure DOM writes (zero interleaved layout reads)
  for (const { el, delayMs } of belowFold) {
    if (delayMs !== null) {
      el.style.setProperty('--reveal-delay', `${delayMs}ms`);
    }
    el.classList.add('reveal-pending');
    observedCallbacks.set(el, () => {
      el.classList.add('reveal-entering');
      el.classList.remove('reveal-pending');
      const cleanup = () => {
        el.classList.remove('reveal-entering');
      };
      el.addEventListener('transitionend', cleanup, { once: true });
    });
    observer.observe(el);
  }
}

function useRevealRef(ref, staggerConfig = null) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) return;

    pendingQueue.set(el, staggerConfig);
    if (!batchRafId) {
      batchRafId = window.requestAnimationFrame(flushBatch);
    }

    return () => {
      pendingQueue.delete(el);
      if (sharedObserver) sharedObserver.unobserve(el);
      observedCallbacks.delete(el);
    };
  }, [ref, staggerConfig]);
}

const StaggerContext = createContext({ stagger: 0.08, delayChildren: 0 });

export default function Reveal({
  children,
  direction = 'up',
  delay = 0,
  duration = 0.55,
  amount: _amount,
  className = '',
  style,
  ...rest
}) {
  const ref = useRef(null);
  useRevealRef(ref);
  const [rx, ry] = OFFSETS[direction] || OFFSETS.up;

  return (
    <div
      ref={ref}
      style={{
        '--reveal-x': rx,
        '--reveal-y': ry,
        '--reveal-delay': `${Math.round(delay * 1000)}ms`,
        '--reveal-duration': `${Math.round(duration * 1000)}ms`,
        ...style,
      }}
      className={className}
      {...rest}
    >
      {children}
    </div>
  );
}

export function StaggerGroup({
  children,
  stagger = 0.08,
  delayChildren = 0,
  className = '',
  amount: _amount,
}) {
  const value = useMemo(() => ({ stagger, delayChildren }), [stagger, delayChildren]);
  return (
    <StaggerContext.Provider value={value}>
      <div className={className}>{children}</div>
    </StaggerContext.Provider>
  );
}

// Grouped items slide in from the side, one after another, as if dealt.
export function StaggerItem({ children, direction = 'left', className = '', style }) {
  const ctx = useContext(StaggerContext);
  const ref = useRef(null);
  useRevealRef(ref, ctx);

  const [rx, ry] = OFFSETS[direction] || OFFSETS.up;

  return (
    <div
      ref={ref}
      data-stagger-item=""
      style={{
        '--reveal-x': rx,
        '--reveal-y': ry,
        '--reveal-duration': '550ms',
        ...style,
      }}
      className={className}
    >
      {children}
    </div>
  );
}
