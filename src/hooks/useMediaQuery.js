import { useState, useEffect } from 'react';

/**
 * Returns whether a CSS media query matches.
 * @param {string} query - CSS media query string (e.g. "(min-width: 768px)")
 * @returns {boolean} - Matches query or not
 */
export const useMediaQuery = (query) => {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(query);
    if (media.matches !== matches) {
      setMatches(media.matches);
    }
    const listener = () => setMatches(media.matches);
    media.addEventListener('change', listener);
    return () => media.removeEventListener('change', listener);
  }, [matches, query]);

  return matches;
};
export default useMediaQuery;
