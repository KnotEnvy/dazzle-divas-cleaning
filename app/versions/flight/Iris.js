'use client';

import { useEffect, useImperativeHandle, useRef } from 'react';
import { INK, WINGS } from '../../components/butterfly/wings';
import { clamp, lerp, span } from '../../components/motion/engine';

const AXIS = 80; // the wings hinge on x = 80 in the mascot's 160 x 148 artwork
const WING_HEART = { left: [40, 41], right: [120, 41] }; // middle of an upper wing
const WING_RADIUS = 21; // artwork units that stay inside the wing around it

const ease = (t) => t * t * (3 - 2 * t);

function linear(context, box, stops) {
  const [x0, y0, x1, y1] = box;
  const gradient = context.createLinearGradient(x0, y0, x1, y1);
  for (const [at, colour] of stops) gradient.addColorStop(at, colour);
  return gradient;
}

/**
 * The butterfly iris between dawn and checkout, on one canvas.
 *
 * draw(t, from): the mascot flies at the lens until its pink wing fills the
 * screen (t 0 to 0.48), then a butterfly-shaped hole opens in the pink and shows
 * whatever the page has underneath. `from` is where the DOM butterfly was:
 * { x, y, size, tilt } in px and degrees. Nothing is drawn at t <= 0 or t >= 1.
 */
export default function Iris({ ref, className = '' }) {
  const canvasRef = useRef(null);
  const api = useRef({ draw: () => {} });
  useImperativeHandle(ref, () => ({ draw: (t, from) => api.current.draw(t, from) }), []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    const handle = api.current;
    const art = Object.fromEntries(
      Object.entries(WINGS).map(([side, paths]) => [
        side,
        Object.fromEntries(Object.entries(paths).map(([name, d]) => [name, new Path2D(d)])),
      ]),
    );
    const body = new Path2D();
    body.ellipse(80, 72, 4.5, 22, 0, 0, Math.PI * 2);
    const pink = linear(context, [8, 0, 70, 120], [[0, '#f9a8d4'], [0.35, '#ec4899'], [1, '#be185d']]);
    const pinkRight = linear(context, [152, 0, 90, 120], [[0, '#f9a8d4'], [0.35, '#ec4899'], [1, '#be185d']]);
    const cyan = linear(context, [30, 8, 70, 74], [[0, '#a5f3fc'], [0.4, '#22d3ee'], [1, '#0891b2']]);
    const gold = linear(context, [40, 80, 60, 118], [[0, '#fde68a'], [1, '#f59e0b']]);

    let w = 0;
    let h = 0;
    let dpr = 1;
    let cover = null;
    let shade = null;
    let last = null;
    let live = false;

    // place() puts artwork point (ax, ay) at screen point (x, y).
    const place = (x, y, scale, tilt, ax, ay) => {
      context.setTransform(dpr, 0, 0, dpr, x * dpr, y * dpr);
      context.rotate((tilt * Math.PI) / 180);
      context.scale(scale, scale);
      context.translate(-ax, -ay);
    };
    // Squeezing a wing toward the body is the flat picture of it folding.
    const wing = (fold, paint, side) => {
      context.save();
      context.translate(AXIS, 0);
      context.scale(1 - fold, 1);
      context.translate(-AXIS, 0);
      paint(art[side], side);
      context.restore();
    };

    const drawArt = (fold, cells) => {
      for (const side of ['left', 'right']) {
        wing(fold, (paths) => {
          context.lineJoin = 'round';
          context.lineWidth = 2.5;
          context.strokeStyle = INK;
          context.fillStyle = side === 'left' ? pink : pinkRight;
          for (const name of ['lower', 'upper']) {
            context.fill(paths[name]);
            context.stroke(paths[name]);
          }
          context.globalAlpha = cells;
          context.fillStyle = gold;
          context.fill(paths.lowerInner);
          context.fillStyle = cyan;
          context.fill(paths.upperInner);
          context.globalAlpha = 1;
        }, side);
      }
      context.fillStyle = '#12294a';
      context.fill(body);
    };

    const drawHole = (fold) => {
      const each = (paint) => ['left', 'right'].forEach((side) => wing(fold, paint, side));
      // Rim first, hole second, so only the outside half of each line is left.
      const rim = (width, colour) => {
        context.lineWidth = width;
        context.strokeStyle = colour;
        context.lineJoin = 'round';
        each((paths) => { context.stroke(paths.upper); context.stroke(paths.lower); });
        context.stroke(body);
      };
      rim(20, '#f472b6');
      rim(9, '#fbcfe8');
      rim(4, INK);
      context.globalCompositeOperation = 'destination-out';
      context.fillStyle = '#000';
      each((paths) => { context.fill(paths.upper); context.fill(paths.lower); });
      context.fill(body);
      context.globalCompositeOperation = 'source-over';
    };

    const flat = () => {
      context.fillStyle = cover;
      context.fillRect(0, 0, w, h);
      // The header is untinted and its links are pink, so shade the top edge.
      context.fillStyle = shade;
      context.fillRect(0, 0, w, 150);
    };

    const paint = (t, from) => {
      const active = t > 0 && t < 1;
      if (active !== live) {
        live = active;
        canvas.style.visibility = active ? 'visible' : 'hidden';
      }
      if (!active || !w) return;
      context.setTransform(1, 0, 0, 1, 0, 0);
      context.clearRect(0, 0, canvas.width, canvas.height);
      const full = (Math.hypot(w, h) / 2 / WING_RADIUS) * 1.06;
      const [lx, ly] = WING_HEART.left;
      const [rx, ry] = WING_HEART.right;

      if (t < 0.5) {
        // Constant zoom speed feels like flight, so scale grows exponentially.
        const u = span(t, 0, 0.46);
        const start = from.size / 160;
        const scale = start * (full / start) ** u;
        const aim = ease(span(u, 0, 0.75));
        const fold = 0.5 * Math.abs(Math.sin(u * Math.PI * 3)) * (1 - span(u, 0.6, 0.95));
        place(lerp(from.x, w / 2, aim), lerp(from.y, h / 2, aim), scale, lerp(from.tilt, -12, u), lerp(80, lx, aim), lerp(74, ly, aim));
        drawArt(fold, 1 - span(u, 0.72, 0.95));
        const flood = span(u, 0.8, 1);
        if (flood > 0) {
          context.setTransform(dpr, 0, 0, dpr, 0, 0);
          context.globalAlpha = flood;
          flat();
          context.globalAlpha = 1;
        }
        return;
      }

      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      flat();
      const u = span(t, 0.5, 1);
      const small = (Math.min(w, h) * 0.07) / 160;
      const scale = small * ((full * 1.12) / small) ** u * clamp(u * 12);
      if (scale <= 0) return;
      const aim = ease(span(u, 0.35, 1));
      const fold = 0.62 * Math.abs(Math.sin(u * Math.PI * 3.5)) * (1 - span(u, 0.55, 0.85));
      place(w / 2, h / 2, scale, lerp(-16, 10, u), lerp(80, rx, aim), lerp(68, ry, aim));
      drawHole(fold);
    };

    handle.draw = (t, from) => {
      last = [t, from];
      paint(t, from);
    };

    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      context.setTransform(1, 0, 0, 1, 0, 0);
      cover = context.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, Math.hypot(w, h) / 2);
      cover.addColorStop(0, '#ec4899');
      cover.addColorStop(1, '#be185d');
      shade = context.createLinearGradient(0, 0, 0, 150);
      shade.addColorStop(0, 'rgb(59 7 33 / 0.96)');
      shade.addColorStop(0.45, 'rgb(59 7 33 / 0.86)');
      shade.addColorStop(1, 'rgb(59 7 33 / 0)');
      if (last) paint(...last);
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
