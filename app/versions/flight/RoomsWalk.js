'use client';

import { useEffect, useRef } from 'react';
import { addScene, clamp, prefersReducedMotion, span } from '../../components/motion/engine';
import styles from './Rooms.module.css';

const HALLWAY = '(min-width: 1024px) and (min-height: 600px)';
const ease = (t) => t * t * (3 - 2 * t);
const swing = (t) => 1 - (1 - t) ** 2.4;

function openDoor(door, amount) {
  const turn = swing(amount) * 98;
  door.left.style.transform = `rotateY(${(-turn).toFixed(2)}deg)`;
  door.right.style.transform = `rotateY(${turn.toFixed(2)}deg)`;
  door.glow.style.opacity = amount.toFixed(3);
}

/**
 * Walks past the rooms. On wide screens the wall is one pinned hallway and the
 * camera slows down at every door. Elsewhere the rooms sit in normal flow and each
 * door opens as it scrolls up. Copy and links never fade or hide.
 */
export default function RoomsWalk({ children }) {
  const ref = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const walk = ref.current;
    const [stage] = walk.children;
    const [track] = stage.children;
    const rooms = [...track.querySelectorAll('[data-room]')].map((el) => ({
      el,
      doorway: el.querySelector('[data-doorway]'),
      view: el.querySelector('[data-view]'),
      left: el.querySelector('[data-leaf="left"]'),
      right: el.querySelector('[data-leaf="right"]'),
      glow: el.querySelector('[data-glow]'),
      perch: el.querySelector('[data-perch-spot]'),
    }));
    const query = window.matchMedia(HALLWAY);
    let stops = [];
    let width = 0;
    let host = null;

    const measure = () => {
      width = stage.clientWidth;
      const end = Math.max(0, track.scrollWidth - width);
      for (const room of rooms) {
        const left = room.el.offsetLeft;
        room.center = left + room.doorway.offsetLeft + room.doorway.offsetWidth / 2;
        room.stop = clamp(left + room.el.offsetWidth / 2 - width / 2, 0, end);
      }
      stops = [0, ...rooms.map((room) => room.stop)];
      stops[stops.length - 1] = end;
    };

    const walkHall = (p) => {
      const at = p * (stops.length - 1);
      const i = Math.min(stops.length - 2, Math.floor(at));
      const t = at - i;
      const x = stops[i] + (stops[i + 1] - stops[i]) * (0.3 * t + 0.7 * ease(t));
      track.style.transform = `translate3d(${(-x).toFixed(1)}px, 0, 0)`;
      let closest = rooms[0];
      for (const room of rooms) {
        const offset = room.center - x - width / 2;
        openDoor(room, span(-offset, -width * 0.3, width * 0.05));
        // The room lies behind the wall, so it slides slower than the doorway.
        room.view.style.transform = `translate3d(${clamp(-offset * 0.15, -105, 105).toFixed(1)}px, 0, 0)`;
        if (Math.abs(offset + width * 0.1) < Math.abs(closest.center - x - width / 2 + width * 0.1)) closest = room;
      }
      if (closest !== host) {
        host?.perch.removeAttribute('data-perch');
        closest.perch.dataset.perch = '0.95';
        host = closest;
      }
    };

    let cleanup = [];
    const setUp = () => {
      for (const undo of cleanup) undo();
      cleanup = [];
      for (const el of [track, ...rooms.flatMap((r) => [r.view, r.left, r.right])]) el.style.transform = '';
      if (query.matches) {
        measure();
        const sizes = new ResizeObserver(() => { measure(); });
        sizes.observe(track);
        cleanup.push(() => sizes.disconnect());
        cleanup.push(addScene({ el: walk, stage, mode: 'pin', damping: 8, onProgress: walkHall, pieces: new Set() }));
      } else {
        for (const room of rooms) {
          room.perch.dataset.perch = '0.8';
          cleanup.push(addScene({
            el: room.doorway,
            mode: 'view',
            pieces: new Set(),
            onProgress: (p) => {
              openDoor(room, span(p, 0.2, 0.56));
              room.view.style.transform = `translate3d(${((p - 0.5) * -9).toFixed(2)}%, 0, 0)`;
            },
          }));
        }
      }
    };
    setUp();
    query.addEventListener('change', setUp);

    // Tabbing to a link further down the hallway walks there.
    const follow = (event) => {
      if (!query.matches) return;
      const index = rooms.findIndex((room) => room.el.contains(event.target));
      const box = event.target.getBoundingClientRect();
      if (index < 0 || (box.left > 0 && box.right < width)) return;
      const top = walk.getBoundingClientRect().top + window.scrollY;
      const travel = walk.offsetHeight - stage.offsetHeight;
      window.scrollTo({ top: top + (travel * (index + 1)) / rooms.length, behavior: 'instant' });
    };
    walk.addEventListener('focusin', follow);

    return () => {
      for (const undo of cleanup) undo();
      query.removeEventListener('change', setUp);
      walk.removeEventListener('focusin', follow);
    };
  }, []);

  return (
    <div ref={ref} className={styles.walk}>
      <div className={styles.stage}>
        <div className={styles.track}>{children}</div>
      </div>
    </div>
  );
}
