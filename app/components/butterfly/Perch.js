// A landing spot for ButterflyCompanion. Put it inside a positioned parent, in
// empty space: never over text, form fields, or buttons. size 1 is 64px wide.
export default function Perch({ size = 1, className = '' }) {
  return <span aria-hidden="true" data-perch={size} className={`pointer-events-none absolute block h-px w-px ${className}`} />;
}
