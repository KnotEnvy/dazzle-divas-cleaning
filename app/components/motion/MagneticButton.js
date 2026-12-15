'use client';

import { useRef } from 'react';
import { prefersReducedMotion } from './engine';

// The label leans toward the pointer. The button itself stays put, so the click
// target never moves away from a person or a browsing agent.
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
  const label = useRef(null);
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
    label.current.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
  };

  const handleLeave = () => {
    center.current = null;
    label.current.style.transform = '';
  };

  const shared = {
    ref,
    onMouseEnter: handleEnter,
    onMouseMove: handleMove,
    onMouseLeave: handleLeave,
    className: `${className} transition-[color,background-color,border-color,box-shadow] duration-300 ease-out`.trim(),
    onClick,
    'aria-label': ariaLabel,
    ...rest,
  };

  const content = (
    <span
      ref={label}
      className="transition-transform duration-300 ease-out"
      style={{ display: 'inherit', alignItems: 'inherit', justifyContent: 'inherit', gap: 'inherit' }}
    >
      {children}
    </span>
  );

  if (href) {
    return (
      <a href={href} {...shared}>
        {content}
      </a>
    );
  }
  return (
    <button type={type || 'button'} {...shared}>
      {content}
    </button>
  );
}
