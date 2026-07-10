import { useState, useEffect, useRef } from 'react';
import SequenceCache from './SequenceCache';

/**
 * Generates an array of indices sorted by loading priority.
 * Prioritizes first, middle, last, then progressively smaller steps.
 */
const getSteppedIndices = (total) => {
  const indices = new Set();
  
  // Step 1: Always load first, middle, and last frames
  indices.add(0);
  indices.add(Math.floor(total / 2));
  indices.add(total - 1);

  // Step 2: Binary subdivision steps
  const steps = [64, 32, 16, 8, 4, 2, 1];
  for (const step of steps) {
    for (let i = 0; i < total; i += step) {
      if (i < total) {
        indices.add(i);
      }
    }
  }

  // Backfill any missed index (should be none, but safe fallback)
  for (let i = 0; i < total; i++) {
    indices.add(i);
  }

  return Array.from(indices);
};

/**
 * useImageSequence - Reusable hook for loading and caching image sequences.
 * 
 * @param {object} params
 * @param {string} params.basePath - Path to directory (e.g. '/hero/')
 * @param {string} params.prefix - File name prefix (e.g. 'ezgif-frame-')
 * @param {number} params.totalFrames - Number of frames
 * @param {string} params.extension - File extension (e.g. 'jpg')
 * @param {number} params.padLength - Leading zero padding size (e.g. 3)
 * @param {boolean} params.lazy - Delay loading until shouldLoad becomes true
 * @param {boolean} params.shouldLoad - External trigger (e.g. intersection or active state)
 */
export const useImageSequence = ({
  basePath = '/hero/',
  prefix = 'ezgif-frame-',
  totalFrames = 222,
  extension = 'jpg',
  padLength = 3,
  lazy = false,
  shouldLoad = true,
}) => {
  const [progress, setProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [loadedFrames, setLoadedFrames] = useState([]);
  
  const cacheKey = `${basePath}${prefix}`;
  const loadingRef = useRef(false);

  useEffect(() => {
    // If lazy loading is enabled and we aren't triggered to load, skip
    if (lazy && !shouldLoad) return;
    if (loadingRef.current) return;

    loadingRef.current = true;
    let active = true;

    // Pad frame numbers: e.g. 5 -> '005'
    const padNumber = (num, size) => {
      let s = num + '';
      while (s.length < size) s = '0' + s;
      return s;
    };

    // Construct full URLs
    const urls = Array.from({ length: totalFrames }, (_, i) => {
      const frameNum = padNumber(i + 1, padLength);
      return `${basePath}${prefix}${frameNum}.${extension}`;
    });

    // Acquire cached images array or empty slots
    const { images: cachedImages, isCached } = SequenceCache.acquire(cacheKey, urls);
    setLoadedFrames(cachedImages);

    if (isCached) {
      setProgress(100);
      setIsLoaded(true);
      loadingRef.current = false;
      return;
    }

    // Determine loading order (progressive stepped priority list)
    const loadOrder = getSteppedIndices(totalFrames);
    let loadedCount = 0;

    const loadSingleImage = (index) => {
      return new Promise((resolve) => {
        const img = new Image();
        img.src = urls[index];

        img.onload = () => {
          if (!active) return resolve();
          cachedImages[index] = img;
          loadedCount++;
          setProgress(Math.round((loadedCount / totalFrames) * 100));
          resolve();
        };

        img.onerror = () => {
          if (!active) return resolve();
          console.warn(`[ImageSequence] Failed to load frame: ${urls[index]}`);
          // Insert a fallback (use adjacent loaded frame or empty)
          loadedCount++;
          setProgress(Math.round((loadedCount / totalFrames) * 100));
          resolve();
        };
      });
    };

    // Load images sequentially in priority order
    const loadAll = async () => {
      // Chunk concurrent loads to not choke the browser network stack
      const concurrency = 6;
      for (let i = 0; i < loadOrder.length; i += concurrency) {
        if (!active) break;
        const chunk = loadOrder.slice(i, i + concurrency);
        await Promise.all(chunk.map((idx) => loadSingleImage(idx)));
      }

      if (active) {
        setIsLoaded(true);
        loadingRef.current = false;
      }
    };

    loadAll();

    // Release cache reference on unmount (triggers Garbage Collection if refCount === 0)
    return () => {
      active = false;
      SequenceCache.release(cacheKey);
    };
  }, [cacheKey, totalFrames, lazy, shouldLoad]);

  return {
    images: loadedFrames,
    loadingProgress: progress,
    isLoaded,
  };
};

export default useImageSequence;
