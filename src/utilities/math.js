/**
 * Clamps a number between min and max values.
 */
export const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

/**
 * Linearly interpolates between two values.
 */
export const lerp = (start, end, amt) => (1 - amt) * start + amt * end;

/**
 * Maps a number from one range to another.
 */
export const mapRange = (value, inMin, inMax, outMin, outMax) => {
  return outMin + ((value - inMin) * (outMax - outMin)) / (inMax - inMin);
};

/**
 * Normalizes a value between a min and max to a 0-1 range.
 */
export const normalize = (value, min, max) => (value - min) / (max - min);

/**
 * Calculates distance between two points in 2D space.
 */
export const distance = (x1, y1, x2, y2) => {
  return Math.hypot(x2 - x1, y2 - y1);
};
export default {
  clamp,
  lerp,
  mapRange,
  normalize,
  distance,
};
