// Geometry for the Coast chart: one stylised Volusia shoreline, north at the top.
// Everything derives from two small tables, so the land, water, traced line, city
// markers and butterfly perches can never drift apart.

// Row heights in rem. The first holds the heading, then one per city, north to south.
export const ROWS = {
  wide: [29, 14, 15.5, 11, 11, 14.5, 14.5, 15],
  narrow: [23, 10.5, 10.5, 10.5, 10.5, 13.5, 11, 18],
};

// Where the open-ocean shoreline crosses the top of each row, in % of the width.
const CROSSING = {
  wide: [53, 55.5, 58, 62, 65, 68, 72, 76.5, 79],
  narrow: [138, 74, 75.5, 77, 78, 79, 80, 80.5, 86],
};

const MARKER = 1.15; // rem from the top of a row down to its city marker
// The Halifax River runs west of the beachside strip, and swings wide behind the lighthouse.
const RIVER = { wide: [-4.6, -8], narrow: [-8, -15] };

const total = (view) => ROWS[view].reduce((sum, rem) => sum + rem, 0);

const rowTop = (view, row) => ROWS[view].slice(0, row).reduce((sum, rem) => sum + rem, 0);

/** Catmull-Rom through the crossings, plus a little hand-drawn wobble. */
function shoreAt(view, rem) {
  const xs = CROSSING[view];
  let row = 0;
  while (row < ROWS[view].length - 1 && rem >= rowTop(view, row + 1)) row += 1;
  const t = (rem - rowTop(view, row)) / ROWS[view][row];
  const [a, b, c, d] = [xs[row - 1] ?? xs[row], xs[row], xs[row + 1], xs[row + 2] ?? xs[row + 1]];
  const smooth = 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3);
  return smooth + Math.sin(rem * 0.62) * 0.32 + Math.sin(rem * 1.7 + 1) * 0.13;
}

/** City markers: x in % of the width. The row sets their height. */
export const markerX = (view, city) => shoreAt(view, rowTop(view, city + 1) + MARKER);

// Ponce Inlet is the sixth row: the beachside strip ends a little below its marker.
const inlet = (view) => rowTop(view, 6) + MARKER + (view === 'wide' ? 3.6 : 3);

const xy = (view, rem, offset = 0) => [shoreAt(view, rem) + offset, (rem / total(view)) * 1000];
const print = ([x, y]) => `${x.toFixed(2)} ${y.toFixed(1)}`;
const point = (view, rem, offset) => print(xy(view, rem, offset));

/** A smooth curve: each sample is a control point, joined halfway to the next. */
function run(view, from, to, offset = () => 0, step = 1.7) {
  let path = point(view, from, offset(from));
  for (let rem = from + step; rem < to - step; rem += step) {
    const here = xy(view, rem, offset(rem));
    const next = xy(view, rem + step, offset(rem + step));
    path += `Q${print(here)} ${print([(here[0] + next[0]) / 2, (here[1] + next[1]) / 2])}`;
  }
  return `${path}L${point(view, to, offset(to))}`;
}

function riverAt(view, rem) {
  const [west, swing] = RIVER[view];
  const away = (rem - rowTop(view, 6) - MARKER + 1.5) / 5;
  return west + swing * Math.exp(-away * away) + Math.sin(rem * 0.4) * 0.4;
}

/** Water from the shoreline to the right edge, pushed `offset` % out to sea. */
export function sea(view, offset) {
  const end = total(view);
  // Deeper water follows the coast more loosely.
  const drift = (rem) => offset + Math.sin(rem * 0.21 + offset) * offset * 0.16;
  return `M${run(view, 0, end, drift)}L130 1000L130 0Z`;
}

/** The river, then the inlet where it meets the sea. Stroked, not filled. */
export function river(view) {
  const mouth = inlet(view);
  const west = riverAt(view, mouth);
  return [
    `M${run(view, 0, total(view), (rem) => riverAt(view, rem))}`,
    `M${point(view, mouth, west)}C${point(view, mouth + 0.5, west * 0.6)} ${point(view, mouth + 0.2, west * 0.3)} ${point(view, mouth, 1)}`,
  ].join('');
}

/** The ocean shoreline in two strokes, each curling into the inlet. */
export function shore(view) {
  const mouth = inlet(view);
  const west = RIVER[view][0];
  return [
    `M${run(view, 0, mouth - 1.5)}Q${point(view, mouth - 0.7, 0)} ${point(view, mouth - 0.8, west * 0.35)}`,
    `M${point(view, mouth + 0.9, west * 0.4)}Q${point(view, mouth + 0.8, 0)} ${point(view, mouth + 1.7)}L${run(view, mouth + 1.7, total(view))}`,
  ].join('');
}

/** How far west of the shoreline the river runs beside a city, in %. */
export const riverGap = (view, city) => -riverAt(view, rowTop(view, city + 1) + MARKER);

/** The same marker as a share of the chart's height. */
export const markerAt = (view, city) => ((rowTop(view, city + 1) + MARKER) / total(view)).toFixed(4);

/** Rows grow if text needs it, so enlarged type pushes the chart rather than overlapping. */
export const rowTemplate = (view) => ROWS[view].map((rem) => `minmax(${rem}rem, auto)`).join(' ');
