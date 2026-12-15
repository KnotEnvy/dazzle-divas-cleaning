'use client';

import { useEffect, useImperativeHandle, useRef } from 'react';
import { prefersReducedMotion } from '../../components/motion/engine';
import { EDGE_UNITS, SHEET_EDGES } from './sheetEdges';

const COUNT = SHEET_EDGES.length;
const WINDOW = 5; // frames decoded either side of the playhead
const ANCHOR_Y = 0.58; // the zoom dives into the cloth, not into the window

/**
 * The sheet-drop film on two canvases with `children` between them. The back canvas
 * holds the whole frame. The front one repeats only the cloth, so anything between
 * them stands in the room and the sheet really passes in front of it.
 *
 * ref.current.draw(progress, zoom) is called from a Scene's onProgress. Loading works
 * like components/motion/FrameScrub: coarse to fine, decoding only near the playhead.
 * Reduced motion loads the last frame alone, and Save-Data loads every eighth one.
 */
export default function SheetFilm({ ref, children }) {
  const roomRef = useRef(null);
  const clothRef = useRef(null);
  const api = useRef({ draw: () => {} });
  useImperativeHandle(ref, () => ({ draw: (p, zoom) => api.current.draw(p, zoom) }), []);

  useEffect(() => {
    const handle = api.current;
    const room = roomRef.current;
    const cloth = clothRef.current;
    const roomContext = room.getContext('2d');
    const clothContext = cloth.getContext('2d');
    const narrow = window.innerWidth < 768;
    const saver = Boolean(navigator.connection?.saveData);
    const still = prefersReducedMotion();
    const base = `/video/frames/sheet-drop${narrow || saver ? '-m' : ''}`;
    // Phones see a quarter of the width, so look at the ocean rather than the curtain.
    const focusX = narrow ? 0.24 : 0.5;
    const blobs = new Array(COUNT);
    const decoded = new Map();
    const decoding = new Set();
    let wanted = still ? COUNT - 1 : 0;
    let zoom = 1;
    let drawn = '';
    let cancelled = false;

    const render = () => {
      let index = -1;
      for (const i of decoded.keys()) {
        if (index < 0 || Math.abs(i - wanted) < Math.abs(index - wanted)) index = i;
      }
      const key = `${index} ${zoom.toFixed(4)} ${room.width} ${room.height}`;
      if (index < 0 || key === drawn) return;
      drawn = key;

      const image = decoded.get(index);
      const { width: cw, height: ch } = room;
      const cover = Math.max(cw / image.width, ch / image.height);
      const w = image.width * cover * zoom;
      const h = image.height * cover * zoom;
      const x = cw / 2 - (cw / 2 - (cw - w / zoom) * focusX) * zoom;
      const y = ch * ANCHOR_Y - (ch * ANCHOR_Y - (ch - h / zoom) / 2) * zoom;
      roomContext.drawImage(image, x, y, w, h);

      const edge = SHEET_EDGES[index];
      clothContext.clearRect(0, 0, cw, ch);
      clothContext.save();
      clothContext.beginPath();
      clothContext.moveTo(x, ch);
      edge.forEach((value, i) => clothContext.lineTo(x + (i / (edge.length - 1)) * w, y + (value / EDGE_UNITS) * h));
      clothContext.lineTo(x + w, ch);
      clothContext.clip();
      clothContext.drawImage(image, x, y, w, h);
      clothContext.restore();
    };

    const decodeAround = () => {
      for (const [i, bitmap] of decoded) {
        if (decoded.size > 1 && Math.abs(i - wanted) > WINDOW * 2) { bitmap.close(); decoded.delete(i); }
      }
      const reach = saver ? 8 : WINDOW;
      for (let d = 0; d <= reach; d += 1) {
        for (const i of d ? [wanted + d, wanted - d] : [wanted]) {
          if (!blobs[i] || decoded.has(i) || decoding.has(i)) continue;
          decoding.add(i);
          createImageBitmap(blobs[i]).then((bitmap) => {
            decoding.delete(i);
            if (cancelled) { bitmap.close(); return; }
            decoded.set(i, bitmap);
            render();
          }, () => decoding.delete(i));
        }
      }
    };

    const load = async () => {
      const order = [];
      if (still) order.push(COUNT - 1);
      else {
        const seen = new Set();
        for (const step of saver ? [8] : [8, 4, 2, 1]) {
          for (let i = 0; i < COUNT; i += step) if (!seen.has(i)) { seen.add(i); order.push(i); }
        }
        if (!seen.has(COUNT - 1)) order.push(COUNT - 1);
      }
      const worker = async () => {
        while (order.length && !cancelled) {
          const i = order.shift();
          try {
            const response = await fetch(`${base}/${String(i + 1).padStart(4, '0')}.webp`);
            if (response.ok) blobs[i] = await response.blob();
          } catch { /* the nearest loaded frame stands in */ }
          if (!cancelled && (!decoded.size || Math.abs(i - wanted) <= 8)) decodeAround();
        }
      };
      await Promise.all(Array.from({ length: 4 }, worker));
    };

    const resize = new ResizeObserver(() => {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      for (const canvas of [room, cloth]) {
        canvas.width = Math.round(room.clientWidth * ratio);
        canvas.height = Math.round(room.clientHeight * ratio);
      }
      drawn = '';
      render();
    });
    resize.observe(room);

    const near = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      near.disconnect();
      load();
    }, { rootMargin: '150% 0px' });
    near.observe(room);

    handle.draw = (p, nextZoom) => {
      if (still) return;
      wanted = Math.round(p * (COUNT - 1));
      zoom = nextZoom;
      decodeAround();
      render();
    };

    return () => {
      cancelled = true;
      handle.draw = () => {};
      resize.disconnect();
      near.disconnect();
      decoded.forEach((bitmap) => bitmap.close());
    };
  }, []);

  return (
    <>
      <canvas ref={roomRef} aria-hidden="true" className="absolute inset-0 h-full w-full" />
      {children}
      <canvas ref={clothRef} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />
    </>
  );
}
