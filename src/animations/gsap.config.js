import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register GSAP plugins globally
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

// Custom cinematic easing curve constants
export const EASING = {
  // Cubic Bezier 0.16, 1, 0.3, 1 (Vite/Tailwind expo-out)
  expoOut: 'power4.out',
  expoIn: 'power4.in',
  expoInOut: 'power4.inOut',
  
  // Custom custom ease names
  epicEase: 'customEase',
  
  // Smooth curve for R3F mesh movement
  meshSmooth: 0.08,
};

// Set global defaults
gsap.defaults({
  duration: 1.2,
  ease: EASING.expoOut,
});

export { gsap, ScrollTrigger };
