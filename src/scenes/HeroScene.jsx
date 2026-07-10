import React from 'react';
import { BaseScene } from './BaseScene';
import { SceneController } from './SceneController';
import globalScrollState from '../utilities/globalState';

export const HeroScene = () => {
  return (
    <SceneController
      id="hero-sequence"
      basePath="/hero/"
      prefix="ezgif-frame-"
      totalFrames={222}
      aspectRatio="cover"
      end="+=300%" // Scrolls over 3x viewport height (total section scroll height = 400vh)
      loaderTitle="HP STUDIO CINEMATIC PORTFOLIO"
    >
      {({ progress }) => {
        // Sync scroll progress directly to the global state for WebGL rendering
        globalScrollState.heroProgress = progress;

        // Calculate scroll-dependent styles (removed aggressive scaling to prevent layout clutter)
        const textOpacity = Math.max(0, 1 - progress * 2.2);
        const subOpacity = Math.max(0, 1 - progress * 2.8);
        const btnOpacity = Math.max(0, 1 - progress * 3.2);
        const btnPointerEvents = progress > 0.25 ? 'none' : 'auto';
        
        // Background turns black between 50% and 95% scroll progress
        const darkenOpacity = Math.min(1.0, Math.max(0, (progress - 0.5) * 2.1));

        return (
          <BaseScene
            id="hero"
            className="min-h-screen bg-transparent"
            webglContent={null} // Camera pieces are rendered globally in WebGLCanvas
          >
            {/* Dark overlay fading in to transition naturally into About Scene */}
            <div 
              className="absolute inset-0 bg-hp-black pointer-events-none z-0"
              style={{ opacity: darkenOpacity }}
            />

            {/* DOM Foreground Copy & Action UI */}
            <div className="relative min-h-screen flex flex-col justify-between pt-32 pb-16 text-hp-white z-10">
              
              {/* Refined Headline Block with Staggered Mask Reveals */}
              <div 
                className="flex flex-col gap-3 mt-12 select-none"
                style={{ 
                  opacity: textOpacity,
                  transform: `translateY(${-progress * 100}px)`,
                  willChange: 'transform, opacity'
                }}
              >
                <div className="overflow-hidden py-1">
                  <span 
                    className="font-mono text-label-sm text-hp-gold uppercase tracking-[0.25em] font-medium block animate-fade-up"
                    style={{ animationDelay: '0.1s', animationFillMode: 'both' }}
                  >
                    HP Studio / Visual Artistry
                  </span>
                </div>
                
                <h1 className="font-display text-display-xl uppercase leading-[0.84] tracking-tighter">
                  <div className="overflow-hidden py-2 block">
                    <span 
                      className="block animate-fade-up"
                      style={{ animationDelay: '0.3s', animationFillMode: 'both' }}
                    >
                      Cinematic
                    </span>
                  </div>
                  <div className="overflow-hidden py-2 block -mt-2">
                    <span 
                      className="block italic font-light text-hp-gold-bright animate-fade-up"
                      style={{ animationDelay: '0.5s', animationFillMode: 'both' }}
                    >
                      Film & Photo
                    </span>
                  </div>
                </h1>
              </div>

              {/* Subtitle & Actions Block */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-8 mt-auto">
                <p 
                  className="max-w-md font-sans text-hp-muted text-base leading-relaxed"
                  style={{ 
                    opacity: subOpacity,
                    transform: `translateY(${progress * 40}px)`
                  }}
                >
                  Capturing Stories. Engineering high-performance visual mediums that blur the lines between technology and emotion.
                </p>

                {/* Glassmorphic Minimalist Buttons */}
                <div 
                  className="flex gap-4"
                  style={{ 
                    opacity: btnOpacity,
                    pointerEvents: btnPointerEvents,
                    transform: `translateY(${progress * 60}px)`
                  }}
                >
                  <a 
                    href="#projects" 
                    className="btn-minimal interactive" 
                    data-cursor-text="Gallery"
                  >
                    View Work
                  </a>
                  <a 
                    href="#contact" 
                    className="btn-minimal interactive border-hp-gold text-hp-gold hover:bg-hp-gold hover:text-hp-black"
                    data-cursor-text="Connect"
                  >
                    Book a Shoot
                  </a>
                </div>
              </div>
            </div>
          </BaseScene>
        );
      }}
    </SceneController>
  );
};

export default HeroScene;
