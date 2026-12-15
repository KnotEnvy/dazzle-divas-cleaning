import { INK, VIEWBOX, WINGS } from './wings';

function Wing({ side }) {
  const w = WINGS[side];
  return (
    <svg viewBox={VIEWBOX} className={`bf-part bf-wing bf-wing-${side}`} focusable="false">
      <path d={w.lower} fill="url(#bf-pink)" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      <path d={w.lowerInner} fill="url(#bf-gold)" />
      <path d={w.upper} fill="url(#bf-pink)" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      <path d={w.upperInner} fill="url(#bf-cyan)" />
      <path d={w.sheen} fill="url(#bf-sheen)" />
    </svg>
  );
}

/**
 * The Dazzle Divas mascot. Works in server and client components.
 *
 * Each wing is its own <svg>, so it can hinge on the body in real 3D
 * (CSS 3D transforms do not apply inside a single <svg>).
 *
 * state: 'fly' (full beat), 'glide' (slow beat), 'rest' (breathing wings), 'still'
 * size:  any CSS length. Height follows the artwork.
 * label: pass only when the butterfly carries meaning; it is decorative otherwise.
 */
export default function Butterfly({ state = 'rest', size = '4rem', className = '', style, label }) {
  return (
    <span
      className={`bf ${className}`}
      data-state={state}
      style={{ '--bf-size': size, ...style }}
      {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
    >
      <Wing side="left" />
      <Wing side="right" />
      <svg viewBox={VIEWBOX} className="bf-part" focusable="false">
        <ellipse cx="80" cy="72" rx="4.5" ry="22" fill="url(#bf-body)" stroke="#0a2240" strokeWidth="1.5" />
        <g fill="none" stroke={INK} strokeWidth="2.5" strokeLinecap="round">
          <path d="M77,52 C71,36 56,18 46,10" />
          <path d="M83,52 C89,36 104,18 114,10" />
          <circle cx="46" cy="10" r="3" strokeWidth="2" />
          <circle cx="114" cy="10" r="3" strokeWidth="2" />
        </g>
      </svg>
    </span>
  );
}
