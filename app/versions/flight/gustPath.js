// The gust that clears the mess. One front crosses the stage between these two
// points of scene progress, and everything else is timed from it.
export const GUST = [0.54, 0.84];
const FROM = -22; // where the front starts and ends, in % of the stage width
const TO = 112;

/** Front position, in % of stage width, at progress p. */
export const frontAt = (p) => FROM + ((p - GUST[0]) / (GUST[1] - GUST[0])) * (TO - FROM);
/** Progress at which the front reaches x (% of stage width). */
export const reaches = (x) => GUST[0] + ((x - FROM) / (TO - FROM)) * (GUST[1] - GUST[0]);
