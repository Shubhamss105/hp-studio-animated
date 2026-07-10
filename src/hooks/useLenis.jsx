import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

const LenisContext = createContext({
  lenis: null,
  isScrolling: false,
});

export const LenisProvider = ({ children }) => {
  const [lenisInstance, setLenisInstance] = useState(null);
  const [isScrolling, setIsScrolling] = useState(false);
  const lenisRef = useRef(null);

  useEffect(() => {
    // Disable lag smoothing to prevent animation jump during heavy frames
    gsap.ticker.lagSmoothing(0);

    // Initialize Lenis with premium physics configurations
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Premium expo-out curve
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.0,
      
      // Touch/Mobile optimization
      syncTouch: true,          // Sync touch scrolling with animation loop
      syncTouchLerp: 0.075,     // Inertia for touch devices
      touchMultiplier: 1.2,     // Control sensitivity of touch scroll
      
      infinite: false,
    });

    lenisRef.current = lenis;
    setLenisInstance(lenis);

    // Synchronize GSAP ScrollTrigger updates with Lenis scrolling
    lenis.on('scroll', (e) => {
      ScrollTrigger.update();
      setIsScrolling(e.velocity !== 0);
    });

    // Link GSAP ticker to update Lenis RAF
    const tickHandler = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickHandler);

    // Force ScrollTrigger to refresh when window resizes
    const handleResize = () => {
      lenis.resize();
      ScrollTrigger.refresh();
    };
    window.addEventListener('resize', handleResize);

    // Initial tick to refresh metrics
    ScrollTrigger.refresh();

    // Clean up
    return () => {
      window.removeEventListener('resize', handleResize);
      lenis.destroy();
      gsap.ticker.remove(tickHandler);
    };
  }, []);

  return (
    <LenisContext.Provider value={{ lenis: lenisInstance, isScrolling }}>
      {children}
    </LenisContext.Provider>
  );
};

export const useLenis = () => {
  return useContext(LenisContext);
};
