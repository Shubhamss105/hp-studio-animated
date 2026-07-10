/**
 * SequenceCache - Global memory manager for image sequences.
 * Prevents loading duplicate image folders and manages automatic garbage
 * collection when scenes unmount to optimize GPU and RAM memory.
 */
class SequenceCacheManager {
  constructor() {
    this.cache = new Map(); // folderPath -> { images: Array, refCount: number, urls: Array }
  }

  /**
   * Registers a sequence request and returns the cached image list if available.
   * @param {string} key - Unique key/folder path for this sequence.
   * @param {Array<string>} urls - Array of full URLs to load.
   */
  acquire(key, urls) {
    if (this.cache.has(key)) {
      const entry = this.cache.get(key);
      entry.refCount++;
      return {
        images: entry.images,
        isCached: true,
      };
    }

    // Create a new entry in the cache
    const images = new Array(urls.length).fill(null);
    this.cache.set(key, {
      images,
      urls,
      refCount: 1,
    });

    return {
      images,
      isCached: false,
    };
  }

  /**
   * Release reference of a sequence. If refCount reaches 0, clear it from memory.
   * @param {string} key - Unique key/folder path to release.
   */
  release(key) {
    if (!this.cache.has(key)) return;

    const entry = this.cache.get(key);
    entry.refCount--;

    if (entry.refCount <= 0) {
      // Release references to allow garbage collection to reclaim memory
      entry.images.forEach((img, idx) => {
        if (img) {
          img.onload = null;
          img.onerror = null;
          img.src = '';
          entry.images[idx] = null;
        }
      });
      this.cache.delete(key);
      console.log(`[SequenceCache] Garbage Collected sequence: ${key}`);
    }
  }

  /**
   * Force clears the entire cache.
   */
  clearAll() {
    for (const key of this.cache.keys()) {
      this.release(key);
    }
  }
}

export const SequenceCache = new SequenceCacheManager();
export default SequenceCache;
