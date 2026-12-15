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

  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) return;
    const rect = el.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
    el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
  };

  const handleLeave = () => {
    if (ref.current) {
      ref.current.style.transform = 'translate3d(0, 0, 0)';
    }
  };

  const shared = {
    ref,
    onMouseMove: handleMove,
    onMouseLeave: handleLeave,
    className: `${className} transition-[transform,color,background-color,border-color,box-shadow] duration-300 ease-out will-change-transform`.trim(),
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
