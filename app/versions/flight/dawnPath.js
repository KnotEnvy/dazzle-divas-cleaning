// Where the large hero butterfly hovers, and where the canvas takes it over.
// Shared by the CSS layout, the keyframes and the iris, so the swap is seamless.
// x, y: centre in % of the stage. Width is the smaller of vw and svh.
export const HOVER = {
  wide: { x: 86, y: 53, vw: 15, svh: 26, tilt: 14, meetY: 47, meetScale: 1.5, meetTilt: -6 },
  narrow: { x: 76, y: 49, vw: 31, svh: 18, tilt: 12, meetY: 45, meetScale: 1.5, meetTilt: -6 },
};
export const IRIS_FROM = 0.42;

/** Keyframes from the hover spot to the middle of the lens. */
export function approach({ x, y, meetY, meetScale, meetTilt }) {
  const dx = 50 - x;
  const dy = meetY - y;
  return [
    [0, {}],
    [IRIS_FROM * 0.35, { x: dx * 0.05 + 4, y: -9, s: 1.06, r: 16 }],
    [IRIS_FROM * 0.7, { x: dx * 0.62, y: dy + 7, s: 1.22, r: -12 }],
    [IRIS_FROM, { x: dx, y: dy, s: meetScale, r: meetTilt, e: 'out' }],
    [IRIS_FROM + 0.004, { o: 0 }],
  ];
}
