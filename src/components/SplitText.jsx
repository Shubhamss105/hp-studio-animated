import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * SplitText - Reusable component for staggering line reveal animations.
 * Splits text lines into overflow-hidden block boundaries and triggers slide-ups on scroll.
 * 
 * @param {Array<string>} lines - Array of text lines to render and reveal.
 * @param {string} className - Optional Tailwind style classes for wrapper.
 * @param {string} lineClassName - Optional styles to apply to each text span.
 */
export const SplitText = ({ lines = [], className = '', lineClassName = '' }) => {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const spans = container.querySelectorAll('.split-line-span');

    const trigger = gsap.fromTo(spans,
      { y: '115%', opacity: 0 },
      {
        y: '0%',
        opacity: 1,
        duration: 1.4,
        ease: 'power4.out',
        stagger: 0.08,
        scrollTrigger: {
          trigger: container,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        }
      }
    );

    return () => {
      trigger.scrollTrigger?.kill();
      trigger.kill();
    };
  }, [lines]);

  return (
    <div ref={containerRef} className={`flex flex-col ${className}`}>
      {lines.map((line, idx) => (
        <div key={idx} className="overflow-hidden block py-[2px] w-full">
          <span 
            className={`split-line-span block transform translate-y-full opacity-0 ${lineClassName}`}
            style={{ willChange: 'transform, opacity' }}
          >
            {line}
          </span>
        </div>
      ))}
    </div>
  );
};

export default SplitText;
