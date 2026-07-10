import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';

/**
 * Magnetic - Reusable physics layout wrapper.
 * Attracts the wrapped element toward the mouse pointer when inside the hover range.
 * 
 * @param {React.ReactNode} children - Component to apply magnetic attraction to.
 * @param {number} range - Active radius in pixels to trigger magnet behavior.
 * @param {string} className - Optional styling classes.
 */
export const Magnetic = ({ children, range = 100, className = '' }) => {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      // Calculate vector offset
      const dx = e.clientX - centerX;
      const dy = e.clientY - centerY;
      const distance = Math.hypot(dx, dy);

      if (distance < range) {
        // Move container towards cursor (30% magnetic pull)
        gsap.to(container, {
          x: dx * 0.3,
          y: dy * 0.3,
          duration: 0.3,
          ease: 'power2.out',
        });
      } else {
        resetPosition();
      }
    };

    const resetPosition = () => {
      // Elastic spring back on release
      gsap.to(container, {
        x: 0,
        y: 0,
        duration: 0.8,
        ease: 'elastic.out(1, 0.3)',
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('mouseleave', resetPosition);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (container) {
        container.removeEventListener('mouseleave', resetPosition);
      }
    };
  }, [range]);

  return (
    <div 
      ref={containerRef} 
      className={`inline-block pointer-events-auto ${className}`}
    >
      {children}
    </div>
  );
};

export default Magnetic;
