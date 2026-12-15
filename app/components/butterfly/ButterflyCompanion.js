'use client';

import { useEffect, useRef } from 'react';
import Butterfly from './Butterfly';
import { addTicker, clamp, prefersReducedMotion, wakeEngine } from '../motion/engine';

const BASE = 64; // px, the size the artwork is drawn at before perch scaling

/**
 * One butterfly that travels the whole page with the visitor.
 *
 * It flies to whichever [data-perch] is closest to the reading line and settles
 * there. Perches live in normal markup (see Perch.js), so they also work inside
 * pinned scenes. Once landed it rides its perch as the page scrolls, so it
 * never trails across text. With no perch in view it flies off the near side.
 * Decorative only: it ignores the pointer and is hidden from assistive tech.
 */
export default function ButterflyCompanion() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return undefined;
    const body = el.firstElementChild;

    const pos = { x: window.innerWidth + 80, y: window.innerHeight * 0.3 };
    const vel = { x: 0, y: 0 };
    let size = 0.8;
    let clock = 0;
    let spin = 0;
    let state = '';
    let shown = false;
    let held = null; // the perch it is on or heading for, and where that was

    const setState = (next) => {
      if (next === state) return;
      state = next;
      body.dataset.state = next;
    };

    // Only perches within a screen of the viewport are measured each frame. An
    // IntersectionObserver keeps that set, and a MutationObserver hands it
    // perches that mount later (client-side navigation, opened panels). It
    // tracks the perch's real box, so pinned scenes and moving pieces work too.
    const near = new Set();
    const watched = new WeakSet();
    const nearby = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) near.add(entry.target);
        else near.delete(entry.target);
      }
      wakeEngine();
    }, { rootMargin: '100% 0px' });
    const perchesIn = (node) => {
      if (node.nodeType !== 1) return [];
      return node.matches('[data-perch]') ? [node] : node.querySelectorAll('[data-perch]');
    };
    const watch = (perch) => {
      if (watched.has(perch)) return;
      watched.add(perch);
      nearby.observe(perch);
    };
    const forget = (perch) => {
      if (perch.isConnected) return; // moved, not removed
      watched.delete(perch);
      near.delete(perch);
      nearby.unobserve(perch);
    };
    perchesIn(document.body).forEach(watch);
    const mounts = new MutationObserver((records) => {
      for (const record of records) {
        for (const node of record.removedNodes) perchesIn(node).forEach(forget);
        for (const node of record.addedNodes) perchesIn(node).forEach(watch);
      }
    });
    mounts.observe(document.body, { childList: true, subtree: true });

    const findPerch = (vh) => {
      let best = null;
      let bestDistance = Infinity;
      for (const perch of near) {
        if (!perch.isConnected) {
          forget(perch);
          continue;
        }
        const r = perch.getBoundingClientRect();
        if (r.bottom < 70 || r.top > vh - 40 || r.right < 0 || r.left > window.innerWidth) continue;
        // Skip perches on layers that a scene has faded out.
        const layer = perch.closest('.piece');
        if (layer && Number(layer.style.opacity || 1) < 0.5) continue;
        const distance = Math.abs(r.top - vh * 0.42);
        if (distance < bestDistance) {
          bestDistance = distance;
          best = { el: perch, x: r.left + r.width / 2, y: r.top + r.height / 2, size: Number(perch.dataset.perch) || 1 };
        }
      }
      return best;
    };

    const stop = addTicker((dt, _scroll, vh) => {
      clock += dt;
      const vw = window.innerWidth;
      const perch = findPerch(vh);
      if (perch && held?.el === perch.el) {
        // Move with the perch, so scrolling alone never opens a gap.
        pos.x += perch.x - held.x;
        pos.y += perch.y - held.y;
      }
      held = perch;
      const target = perch || {
        x: pos.x > vw / 2 ? vw + BASE : -BASE,
        y: vh * 0.3,
        size: 0.7,
      };
      const dx = target.x - pos.x;
      const dy = target.y - pos.y;
      const distance = Math.hypot(dx, dy);

      // Underdamped spring: a small overshoot reads as flight, not as a tooltip.
      vel.x += (dx * 16 - vel.x * 5.6) * dt;
      vel.y += (dy * 16 - vel.y * 5.6) * dt;
      pos.x += vel.x * dt;
      pos.y += vel.y * dt;
      size += (target.size - size) * (1 - Math.exp(-dt * 4));
      if (spin > 0) spin = Math.max(0, spin - dt * 400);

      const speed = Math.hypot(vel.x, vel.y);
      const airborne = clamp((distance - 4) / 60);
      const bob = Math.sin(clock * 9) * 9 * airborne;
      const sway = Math.cos(clock * 5.3) * 7 * airborne;
      const tilt = clamp(vel.x / 22, -38, 38) + spin;
      el.style.transform = `translate3d(${(pos.x + sway).toFixed(1)}px, ${(pos.y + bob).toFixed(1)}px, 0) rotate(${tilt.toFixed(1)}deg) scale(${size.toFixed(3)})`;
      if (!shown) {
        shown = true;
        el.style.opacity = '1';
      }
      const moving = distance > 1.5 || speed > 6 || spin > 0;
      setState(distance > 26 || spin > 0 ? 'fly' : 'rest');
      return moving;
    });

    // A quote went through: take a victory loop.
    const celebrate = () => {
      spin = 720;
      vel.y -= 900;
      wakeEngine();
    };
    window.addEventListener('dazzle:celebrate', celebrate);
    return () => {
      stop();
      nearby.disconnect();
      mounts.disconnect();
      window.removeEventListener('dazzle:celebrate', celebrate);
    };
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className="bf-companion">
      <Butterfly state="rest" size={`${BASE}px`} />
    </div>
  );
}
