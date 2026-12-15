// Gradients shared by every butterfly on the page. Rendered once in the root
// layout. Do not hide this with display:none: some browsers then drop the paints.
export default function ButterflyDefs() {
  return (
    <svg aria-hidden="true" focusable="false" width="0" height="0" style={{ position: 'absolute' }}>
      <defs>
        <linearGradient id="bf-pink" x1="0.1" y1="0" x2="0.9" y2="1">
          <stop offset="0%" stopColor="#f9a8d4" />
          <stop offset="35%" stopColor="#ec4899" />
          <stop offset="100%" stopColor="#be185d" />
        </linearGradient>
        <linearGradient id="bf-cyan" x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stopColor="#a5f3fc" />
          <stop offset="40%" stopColor="#22d3ee" />
          <stop offset="100%" stopColor="#0891b2" />
        </linearGradient>
        <linearGradient id="bf-gold" x1="0.3" y1="0" x2="0.7" y2="1">
          <stop offset="0%" stopColor="#fde68a" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>
        <linearGradient id="bf-body" x1="0.5" y1="0" x2="0.5" y2="1">
          <stop offset="0%" stopColor="#1e3a5f" />
          <stop offset="100%" stopColor="#0a1628" />
        </linearGradient>
        <linearGradient id="bf-sheen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="white" stopOpacity="0.45" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
}
