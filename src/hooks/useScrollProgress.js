import { useEffect, useState, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Tracks the scroll progress of a target element.
 * @param {React.RefObject} targetRef - The element to track.
 * @param {string} start - ScrollTrigger start trigger.
 * @param {string} end - ScrollTrigger end trigger.
 * @returns {number} progress - A value between 0 and 1 representing scroll progress.
 */
export const useScrollProgress = (targetRef, start = 'top bottom', end = 'bottom top') => {
  const [progress, setProgress] = useState(0);
  const triggerRef = useRef(null);

  useEffect(() => {
    if (!targetRef.current) return;

    triggerRef.current = ScrollTrigger.create({
      trigger: targetRef.current,
      start: start,
      end: end,
      scrub: true,
      onUpdate: (self) => {
        setProgress(self.progress);
      },
    });

    return () => {
      if (triggerRef.current) {
        triggerRef.current.kill();
      }
    };
  }, [targetRef, start, end]);

  return progress;
};
export default useScrollProgress;
