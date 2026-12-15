'use client';

import { useRef } from 'react';
import { prefersReducedMotion } from './engine';

export default function MagneticButton({
  children,
  strength = 0.25,
  href,
  className = '',
  onClick,
  type,
  ariaLabel,
  ...rest
}) {
  const ref = useRef(null);
  const center = useRef(null);

  // Measured once, at rest: reading it on every move would chase its own transform.
  const handleEnter = () => {
    if (prefersReducedMotion()) return;
    const rect = ref.current.getBoundingClientRect();
    center.current = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
  };

  const handleMove = (e) => {
    if (!center.current) return;
    const dx = (e.clientX - center.current.x) * strength;
    const dy = (e.clientY - center.current.y) * strength;
    ref.current.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
  };

  const handleLeave = () => {
    center.current = null;
    ref.current.style.transform = '';
  };

  const shared = {
    ref,
    onMouseEnter: handleEnter,
    onMouseMove: handleMove,
    onMouseLeave: handleLeave,
    className: `${className} transition-[transform,color,background-color,border-color,box-shadow] duration-300 ease-out`.trim(),
    onClick,
    'aria-label': ariaLabel,
    ...rest,
  };

  if (href) {
    return (
      <a href={href} {...shared}>
        {children}
      </a>
    );
  }
  return (
    <button type={type || 'button'} {...shared}>
      {children}
    </button>
  );
}
