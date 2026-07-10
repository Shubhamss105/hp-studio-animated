import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

export const CustomCursor = () => {
  const cursorDotRef = useRef(null);
  const cursorRingRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const [cursorText, setCursorText] = useState('');

  useEffect(() => {
    const cursorDot = cursorDotRef.current;
    const cursorRing = cursorRingRef.current;
    if (!cursorDot || !cursorRing) return;

    // Track mouse coordinates
    const mouse = { x: 0, y: 0 };
    const ring = { x: 0, y: 0 };

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;

      // Immediately place the dot under cursor
      gsap.set(cursorDot, { x: mouse.x, y: mouse.y });
    };

    // Animate trailing outer ring using GSAP quickTo
    const xTo = gsap.quickTo(cursorRing, 'x', { duration: 0.4, ease: 'power3.out' });
    const yTo = gsap.quickTo(cursorRing, 'y', { duration: 0.4, ease: 'power3.out' });

    // Tick function to update trailing position
    const ticker = gsap.ticker.add(() => {
      // Linear interpolation for smooth delay
      ring.x += (mouse.x - ring.x) * 0.15;
      ring.y += (mouse.y - ring.y) * 0.15;

      xTo(ring.x);
      yTo(ring.y);
    });

    // Detect hover events on interactive elements
    const handleMouseOver = (e) => {
      const target = e.target.closest('a, button, [role="button"], .interactive');
      if (target) {
        setIsHovered(true);
        // Expand ring and dot
        gsap.to(cursorRing, {
          scale: 1.8,
          borderColor: 'rgba(228, 192, 122, 0.8)', // Gold accent bright
          backgroundColor: 'rgba(200, 169, 110, 0.05)',
          duration: 0.3,
        });
        gsap.to(cursorDot, {
          scale: 1.5,
          backgroundColor: '#e4c07a',
          duration: 0.3,
        });

        // Set cursor text if defined on element
        const hoverText = target.getAttribute('data-cursor-text');
        if (hoverText) {
          setCursorText(hoverText);
        }
      }
    };

    const handleMouseOut = (e) => {
      const target = e.target.closest('a, button, [role="button"], .interactive');
      if (target) {
        setIsHovered(false);
        setCursorText('');
        // Shrink ring and dot to original size
        gsap.to(cursorRing, {
          scale: 1.0,
          borderColor: 'rgba(200, 169, 110, 0.3)',
          backgroundColor: 'transparent',
          duration: 0.3,
        });
        gsap.to(cursorDot, {
          scale: 1.0,
          backgroundColor: '#c8a96e', // Gold standard
          duration: 0.3,
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);
    window.addEventListener('mouseout', handleMouseOut);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('mouseout', handleMouseOut);
      gsap.ticker.remove(ticker);
    };
  }, []);

  return (
    <>
      <div ref={cursorDotRef} className="custom-cursor pointer-events-none" />
      <div
        ref={cursorRingRef}
        className="custom-cursor-ring pointer-events-none flex items-center justify-center text-center font-mono text-[9px] uppercase tracking-wider text-hp-gold-bright"
      >
        {cursorText && <span className="opacity-0 animate-fade-in">{cursorText}</span>}
      </div>
    </>
  );
};

export default CustomCursor;
