/**
 * Frame-rate independent linear interpolation.
 * Prevents animations from running faster or slower depending on the device's refresh rate.
 * 
 * @param {number} start - Current value
 * @param {number} end - Target value
 * @param {number} speed - Interpolation speed factor (0 to 1)
 * @param {number} dt - Delta time (typically in seconds, standard defaults to ~16.67ms)
 */
export const lerp = (start, end, speed, dt = 16.67) => {
  const lambda = 1 - Math.exp(-speed * (dt / 16.67));
  return start + (end - start) * lambda;
};

/**
 * Basic linear interpolation
 */
export const basicLerp = (start, end, amt) => {
  return (1 - amt) * start + amt * end;
};

export default lerp;
