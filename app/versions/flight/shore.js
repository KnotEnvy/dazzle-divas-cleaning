// The shoreline, shared by the shader (as GLSL) and the butterfly (in JavaScript),
// so the mascot really does follow the water's edge. Units are view heights of 900px.
const WAVES = [[0.62, 0.0, 1.0], [1.37, 1.9, 0.46], [2.9, 4.1, 0.17]];

export const shoreCurve = (y) => WAVES.reduce((sum, [f, o, a]) => sum + Math.sin(y * f + o) * a, 0);
export const SHORE_GLSL = `float shoreCurve(float y) { return ${WAVES.map(([f, o, a]) => `sin(y * ${f.toFixed(2)} + ${o.toFixed(1)}) * ${a.toFixed(2)}`).join(' + ')}; }`;

/** Where the water starts, as a share of the width, and how far it wanders. */
export const shoreLayout = (width) => (width < 768 ? { base: 0.74, sway: 0.075 } : { base: 0.64, sway: 0.062 });
/** View heights of 900px keep the sand grain the same size on every screen. */
export const UNIT = 900;
