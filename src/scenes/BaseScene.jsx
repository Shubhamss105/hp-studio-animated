import React, { useRef, useEffect } from 'react';
import { View } from '@react-three/drei';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * BaseScene - Reusable layout block linking a DOM tracking element to a WebGL View portal.
 *
 * @param {string} id - Unique identifier.
 * @param {React.ReactNode} children - DOM content (text, UI, layouts).
 * @param {React.ReactNode} webglContent - 3D components, lights, materials to render in WebGL.
 * @param {string} className - Optional Tailwind classes.
 * @param {object} scrollTriggerOptions - Override parameters for GSAP ScrollTrigger.
 */
export const BaseScene = ({
  id,
  children,
  webglContent,
  className = '',
  scrollTriggerOptions = {},
}) => {
  const containerRef = useRef(null);
  const viewRef = useRef(null);
  const timelineRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Create a local GSAP timeline for this scene
    const tl = gsap.timeline({
      paused: true,
      defaults: { ease: 'none' } // Linear interpolation for scrubbed timelines
    });
    timelineRef.current = tl;

    // Create ScrollTrigger tied to this section
    const trigger = ScrollTrigger.create({
      trigger: container,
      start: 'top bottom',
      end: 'bottom top',
      scrub: true,
      animation: tl,
      ...scrollTriggerOptions,
    });

    return () => {
      trigger.kill();
      tl.kill();
    };
  }, [scrollTriggerOptions]);

  return (
    <section
      id={id}
      ref={containerRef}
      className={`relative min-h-screen w-full flex flex-col justify-center items-center overflow-hidden ${className}`}
    >
      {/* 3D WebGL Track Area */}
      <div
        ref={viewRef}
        className="absolute inset-0 w-full h-full pointer-events-none z-0"
      />

      {/* Portal 3D elements inside WebGL View */}
      {webglContent && (
        <View track={viewRef}>
          {webglContent}
        </View>
      )}

      {/* DOM UI layer (positioned above WebGL layer) */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-gutter py-12">
        {children}
      </div>
    </section>
  );
};

export default BaseScene;
