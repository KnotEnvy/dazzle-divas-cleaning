'use client';

import { useEffect, useImperativeHandle, useRef } from 'react';
import { prefersReducedMotion } from './engine';

const WINDOW = 6; // frames decoded either side of the playhead

/**
 * Film scrubbed by scroll, drawn from an image sequence on a canvas. Sequences
 * seek instantly everywhere, including iOS, where video.currentTime stutters.
 *
 * Call ref.current.draw(progress) from a Scene's onProgress. Frames load coarse to
 * fine once the canvas is within a screen and a half, so early scrubbing works.
 * `still` (1-based) is the only frame loaded for reduced motion or Save-Data.
 */
export default function FrameScrub({ ref, path, narrowPath, count, still = count, className = '' }) {
  const canvasRef = useRef(null);
  const api = useRef({ draw: () => {} });
  useImperativeHandle(ref, () => ({ draw: (p) => api.current.draw(p) }), []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const handle = api.current;
    const context = canvas.getContext('2d');
    const base = narrowPath && window.innerWidth < 768 ? narrowPath : path;
    const blobs = new Array(count);
    const decoded = new Map();
    const lite = prefersReducedMotion() || navigator.connection?.saveData;
    let wanted = lite ? still - 1 : 0;
    let drawn = -1;
    let cancelled = false;

    // Keep compressed blobs for every frame but decode only a window around the
    // playhead: 60 decoded frames at 1280px would hold about 220 MB.
    const decoding = new Set();
    const decodeAround = () => {
      for (const [i, bitmap] of decoded) {
        if (Math.abs(i - wanted) > WINDOW * 2) { bitmap.close(); decoded.delete(i); }
      }
      for (let d = 0; d <= WINDOW; d += 1) {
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

    const render = (force) => {
      let index = -1;
      for (const i of decoded.keys()) {
        if (index < 0 || Math.abs(i - wanted) < Math.abs(index - wanted)) index = i;
      }
      if (index < 0 || (index === drawn && !force)) return;
      drawn = index;
      const image = decoded.get(index);
      const scale = Math.max(canvas.width / image.width, canvas.height / image.height);
      const w = image.width * scale;
      const h = image.height * scale;
      context.drawImage(image, (canvas.width - w) / 2, (canvas.height - h) / 2, w, h);
    };

    const fetchFrame = async (i) => {
      const response = await fetch(`${base}/${String(i + 1).padStart(4, '0')}.webp`);
      if (!response.ok || cancelled) return;
      blobs[i] = await response.blob();
      if (Math.abs(i - wanted) <= WINDOW || !decoded.size) decodeAround();
    };

    const loadAll = async () => {
      if (lite) return fetchFrame(still - 1).catch(() => {});
      const order = [];
      const seen = new Set();
      for (const step of [8, 4, 2, 1]) {
        for (let i = 0; i < count; i += step) if (!seen.has(i)) { seen.add(i); order.push(i); }
      }
      const worker = async () => {
        while (order.length && !cancelled) await fetchFrame(order.shift()).catch(() => {});
      };
      return Promise.all(Array.from({ length: 4 }, worker));
    };

    const resize = new ResizeObserver(() => {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(canvas.clientWidth * ratio);
      canvas.height = Math.round(canvas.clientHeight * ratio);
      render(true);
    });
    resize.observe(canvas);

    const near = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      near.disconnect();
      loadAll();
    }, { rootMargin: '150% 0px' });
    near.observe(canvas);

    handle.draw = (p) => {
      if (lite) return;
      wanted = Math.round(Math.max(0, Math.min(1, p)) * (count - 1));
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
  }, [path, narrowPath, count, still]);

  return <canvas ref={canvasRef} aria-hidden="true" className={className} />;
}
