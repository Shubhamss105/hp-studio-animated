import React, { useRef } from 'react';
import { BaseScene } from './BaseScene';
import SplitText from '../components/SplitText';

export const AboutScene = () => {
  const containerRef = useRef(null);

  // 1. Mouse Parallax using custom CSS variables (GPU accelerated, 60 FPS)
  const handleMouseMove = (e) => {
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    
    container.style.setProperty('--mx', x);
    container.style.setProperty('--my', y);
  };

  // 2. Spotlight Hover Glow tracker for glass cards
  const handleCardMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--x', `${x}px`);
    e.currentTarget.style.setProperty('--y', `${y}px`);
  };

  return (
    <div 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative w-full overflow-hidden bg-hp-dark border-t border-hp-white/5"
      style={{
        '--mx': 0,
        '--my': 0,
      }}
    >
      <BaseScene 
        id="about" 
        className="min-h-screen py-32 flex flex-col justify-center bg-transparent" 
        webglContent={null} // Global camera pieces float in the background
      >
        <div className="w-full text-hp-white">
          
          {/* Large Editorial Headline */}
          <div className="mb-20">
            <span className="font-mono text-label-sm text-hp-gold uppercase tracking-[0.25em] block mb-4">
              01 / NARRATIVE ARCHIVE
            </span>
            <h2 className="font-display text-display-md uppercase tracking-tight leading-[0.88]">
              Bending Light <br />
              <span className="text-hp-gold-bright italic font-light">to Capture Time</span>
            </h2>
          </div>

          {/* Asymmetrical Art Installation Layout */}
          <div className="grid grid-cols-12 gap-y-16 md:gap-x-12 relative w-full items-start">
            
            {/* Glassmorphic Panel 1: Technical specs */}
            <div 
              onMouseMove={handleCardMouseMove}
              className="hover-glow col-span-12 md:col-span-4 p-8 rounded-2xl bg-hp-charcoal/10 border border-hp-white/5 backdrop-blur-xl transition-transform duration-300 ease-out flex flex-col gap-6 shadow-2xl shadow-black/80"
              style={{
                transform: 'translate3d(calc(var(--mx) * -35px), calc(var(--my) * -35px), 0) rotate(calc(var(--mx) * -2deg))',
                willChange: 'transform'
              }}
            >
              <div className="flex justify-between items-center border-b border-hp-white/10 pb-4 relative z-10">
                <span className="font-mono text-label-sm text-hp-gold tracking-widest uppercase">System specs</span>
                <span className="font-mono text-[9px] text-hp-subtle">F.L. 85MM</span>
              </div>

              <div className="flex flex-col gap-4 font-mono text-[10px] text-hp-muted leading-relaxed relative z-10">
                <div className="flex justify-between">
                  <span>EXPOSURE</span>
                  <span className="text-hp-white">1/250S SEC</span>
                </div>
                <div className="flex justify-between">
                  <span>ISO LIMIT</span>
                  <span className="text-hp-white">64 - 12800</span>
                </div>
                <div className="flex justify-between">
                  <span>APERTURE</span>
                  <span className="text-hp-white">F/1.2 DUAL</span>
                </div>
                <div className="flex justify-between">
                  <span>FOCAL DIST</span>
                  <span className="text-hp-white">1.2 METERS</span>
                </div>
              </div>

              <div className="border-t border-hp-white/5 pt-4 flex flex-col gap-2 relative z-10">
                <div className="w-full bg-hp-white/5 h-[2px] rounded-full overflow-hidden">
                  <div className="bg-hp-gold h-full w-2/3" />
                </div>
                <span className="font-mono text-[9px] text-hp-subtle uppercase tracking-wider block text-right">
                  Optimal calibration sequence
                </span>
              </div>
            </div>

            {/* Glassmorphic Panel 2: Floating paragraph story with SplitText reveals */}
            <div 
              onMouseMove={handleCardMouseMove}
              className="hover-glow col-span-12 md:col-span-7 md:col-start-6 p-10 rounded-2xl bg-hp-charcoal/15 border border-hp-white/5 backdrop-blur-xl transition-transform duration-300 ease-out flex flex-col gap-8 shadow-2xl shadow-black/80"
              style={{
                transform: 'translate3d(calc(var(--mx) * 25px), calc(var(--my) * 25px), 0) rotate(calc(var(--mx) * 1.5deg))',
                willChange: 'transform'
              }}
            >
              {/* Paragraph Block 1: SplitText lines */}
              <SplitText 
                lines={[
                  "We operate under a simple directive: light is a physical weight.",
                  "It shapes the contours of our stories and colors the textures of memory.",
                  "Every pixel we render acts as an aperture; every scroll, a transition."
                ]}
                lineClassName="text-lg md:text-xl font-light text-hp-cream leading-relaxed font-sans"
              />

              {/* Paragraph Block 2: Secondary SplitText lines */}
              <SplitText 
                lines={[
                  "At HP Studio, we do not build traditional templates. We engineer digital galleries.",
                  "By merging professional cinematography, dynamic layout design, and real-time",
                  "browser shaders, we construct interactive art pieces that linger in the mind."
                ]}
                lineClassName="text-sm text-hp-muted leading-relaxed font-sans"
                className="border-l-2 border-hp-gold/30 pl-6"
              />

              <div className="flex justify-between items-baseline font-mono text-[9px] text-hp-subtle mt-4 uppercase tracking-widest relative z-10">
                <span>Coordinates // 37.7749° N, 122.4194° W</span>
                <span>Module: Narrative_01</span>
              </div>

            </div>

          </div>

        </div>
      </BaseScene>
    </div>
  );
};

export default AboutScene;
