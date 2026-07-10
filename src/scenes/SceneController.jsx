import React, { useRef, useState, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import useImageSequence from '../sequences/useImageSequence';
import ImageSequenceCanvas from '../sequences/ImageSequenceCanvas';
import SequenceLoader from '../sequences/SequenceLoader';

gsap.registerPlugin(ScrollTrigger);

/**
 * SceneController - Orchestrates a scroll-driven image sequence section.
 * Pin-scrolls the container while rendering frames on scroll progress.
 */
export const SceneController = ({
  id,
  basePath = '/hero/',
  prefix = 'ezgif-frame-',
  totalFrames = 222,
  extension = 'jpg',
  padLength = 3,
  
  // Customization
  aspectRatio = 'cover',
  start = 'top top',
  end = '+=200%', // Scroll depth (height) of sequence playback
  pin = true,
  loaderTitle = 'CACHING HIGH-FIDELITY ENGINE',
  className = '',
  children,
}) => {
  const containerRef = useRef(null);
  const triggerRef = useRef(null);
  
  const [shouldLoad, setShouldLoad] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  // 1. Viewport proximity checks (IntersectionObserver) to lazy load frames
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect(); // Once triggered, keep loading
        }
      },
      { rootMargin: '200px' } // Start loading 200px before section enters viewport
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  // 2. Load sequence frames progressively
  const { images, loadingProgress, isLoaded } = useImageSequence({
    basePath,
    prefix,
    totalFrames,
    extension,
    padLength,
    lazy: true,
    shouldLoad,
  });

  // 3. ScrollTrigger to track progress and pin the canvas sequence
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    triggerRef.current = ScrollTrigger.create({
      trigger: container,
      start,
      end,
      pin,
      scrub: true,
      onUpdate: (self) => {
        // Track normal scroll progress (0 to 1) inside container
        setScrollProgress(self.progress);
      },
    });

    return () => {
      if (triggerRef.current) {
        triggerRef.current.kill();
      }
    };
  }, [start, end, pin]);

  return (
    <div
      id={id}
      ref={containerRef}
      className={`relative w-full overflow-hidden bg-hp-black ${className}`}
    >
      {/* 4. Progressive Loader HUD */}
      {!isLoaded && shouldLoad && (
        <SequenceLoader progress={loadingProgress} title={loaderTitle} />
      )}

      {/* 5. Sticky Canvas Renderer */}
      <div className="absolute inset-0 w-full h-full pointer-events-none z-0">
        <ImageSequenceCanvas
          progress={scrollProgress}
          images={images}
          isLoaded={isLoaded}
          aspectRatio={aspectRatio}
        />
      </div>

      {/* 6. Foreground content layout layer */}
      <div className="relative z-10 w-full">
        {/* Pass scroll progress to child layout elements if they want to bind CSS transformations */}
        {typeof children === 'function' ? children({ progress: scrollProgress }) : children}
      </div>
    </div>
  );
};

export default SceneController;
