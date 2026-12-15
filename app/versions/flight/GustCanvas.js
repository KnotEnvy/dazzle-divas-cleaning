'use client';

import { useEffect, useImperativeHandle, useRef } from 'react';
import { clamp } from '../../components/motion/engine';
import { GUST, frontAt } from './gustPath';

// Same numbers every time, so scrolling back replays the same gust.
const noise = (i, salt) => {
  const v = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453;
  return v - Math.floor(v);
};
const SAND = ['#f6e3bd', '#e8c88f', '#d3a865', '#fdf3dc'];

/**
 * Sand and wind streaks carried by the gust, on one canvas. draw(p) is a pure
 * function of scene progress. Nothing is drawn outside the gust.
 */
export default function GustCanvas({ ref, className = '' }) {
  const canvasRef = useRef(null);
  const api = useRef({ draw: () => {} });
  useImperativeHandle(ref, () => ({ draw: (p) => api.current.draw(p) }), []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    const handle = api.current;
    let w = 0;
    let h = 0;
    let dpr = 1;
    let live = false;
    let grains = [];

    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      const count = w < 768 ? 130 : 380;
      grains = Array.from({ length: count }, (_, i) => ({
        x: noise(i, 1) ** 0.8 * 100,
        y: 100 - noise(i, 2) ** 1.7 * 78,
        lift: 12 + noise(i, 3) * 55,
        speed: 1.1 + noise(i, 4) * 1.5,
        size: 1 + noise(i, 5) ** 3 * 3.6,
        colour: SAND[i % SAND.length],
      }));
    };

    handle.draw = (p) => {
      const active = p > GUST[0] - 0.01 && p < 0.97;
      if (active !== live) {
        live = active;
        canvas.style.visibility = active ? 'visible' : 'hidden';
      }
      if (!active || !w) return;
      const front = frontAt(p);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      context.clearRect(0, 0, w, h);

      context.lineCap = 'round';
      for (let i = 0; i < 9; i += 1) {
        const lead = 6 + noise(i, 6) * 26;
        const length = 16 + noise(i, 7) * 34;
        const head = ((front + lead) / 100) * w;
        const tail = head - (length / 100) * w;
        const y = (0.1 + noise(i, 8) * 0.8) * h;
        const bend = (noise(i, 9) - 0.5) * h * 0.16;
        const streak = context.createLinearGradient(tail, 0, head, 0);
        streak.addColorStop(0, 'rgb(255 255 255 / 0)');
        streak.addColorStop(1, 'rgb(255 255 255 / 0.75)');
        context.strokeStyle = streak;
        context.lineWidth = 1 + noise(i, 10) * 2.4;
        context.beginPath();
        context.moveTo(tail, y);
        context.bezierCurveTo(tail + (head - tail) * 0.35, y - bend, tail + (head - tail) * 0.7, y + bend, head, y);
        context.stroke();
      }

      for (const g of grains) {
        const age = front + 12 - g.x; // how far past the front already is, in %
        if (age <= 0) continue;
        const x = ((g.x + age * g.speed) / 100) * w;
        if (x > w + 20) continue;
        const rise = g.lift * (1 - Math.exp(-age / 26));
        const y = ((g.y - rise) / 100) * h;
        context.globalAlpha = clamp(age / 3) * 0.95;
        context.fillStyle = g.colour;
        // Faster grains smear into short dashes.
        context.fillRect(x, y, g.size * (1 + g.speed * 1.4), g.size);
      }
      context.globalAlpha = 1;
    };

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    return () => {
      observer.disconnect();
      handle.draw = () => {};
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} style={{ visibility: 'hidden' }} />;
}
