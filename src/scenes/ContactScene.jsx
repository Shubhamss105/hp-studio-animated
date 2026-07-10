import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { BaseScene } from './BaseScene';

// ─── High Performance Magnetic Button Component ──────────────────────

const MagneticButton = ({ children, mailTo = 'mailto:hello@hpstudio.com' }) => {
  const buttonRef = useRef(null);
  const textRef = useRef(null);

  const handleMouseMove = (e) => {
    const btn = buttonRef.current;
    const text = textRef.current;
    if (!btn || !text) return;

    // Get button dimensions and centers
    const rect = btn.getBoundingClientRect();
    const btnCenterX = rect.left + rect.width / 2;
    const btnCenterY = rect.top + rect.height / 2;

    // Calculate relative distance vectors
    const distanceX = e.clientX - btnCenterX;
    const distanceY = e.clientY - btnCenterY;

    // Check if pointer is within active magnet radius (150px)
    const distance = Math.hypot(distanceX, distanceY);
    
    if (distance < 150) {
      // Pull container towards pointer with 35% magnetic factor
      gsap.to(btn, {
        x: distanceX * 0.35,
        y: distanceY * 0.35,
        duration: 0.3,
        ease: 'power2.out',
      });
      
      // Pull text inside slightly less (15% factor) to create parallax depth
      gsap.to(text, {
        x: distanceX * 0.15,
        y: distanceY * 0.15,
        duration: 0.3,
        ease: 'power2.out',
      });
    } else {
      resetMagnet();
    }
  };

  const resetMagnet = () => {
    const btn = buttonRef.current;
    const text = textRef.current;
    if (!btn || !text) return;

    // Spring release back to coordinates
    gsap.to(btn, {
      x: 0,
      y: 0,
      duration: 0.8,
      ease: 'elastic.out(1, 0.3)',
    });
    gsap.to(text, {
      x: 0,
      y: 0,
      duration: 0.8,
      ease: 'elastic.out(1, 0.3)',
    });
  };

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <a
      href={mailTo}
      ref={buttonRef}
      onMouseLeave={resetMagnet}
      className="w-48 h-48 rounded-full border border-hp-white/10 hover:border-hp-gold bg-hp-charcoal/10 backdrop-blur-md flex items-center justify-center transition-colors duration-500 shadow-xl shadow-black/20 pointer-events-auto select-none interactive"
      data-cursor-text="Get In Touch"
    >
      <span 
        ref={textRef}
        className="font-mono text-label-sm uppercase tracking-[0.25em] text-hp-white hover:text-hp-gold-bright transition-colors duration-300 pointer-events-none block"
      >
        {children}
      </span>
    </a>
  );
};

// ─── Main Contact / Ending Scene Component ─────────────────────────────

export const ContactScene = () => {
  return (
    <BaseScene 
      id="contact" 
      className="bg-hp-void min-h-screen relative flex flex-col justify-between" 
      webglContent={null}
    >
      {/* 1. Fullscreen dark backdrop fading all background visuals to pitch black */}
      <div className="absolute inset-0 bg-hp-void z-0 pointer-events-none" />

      <div className="relative z-10 w-full min-h-screen flex flex-col justify-between pt-40 pb-12 select-none">
        
        {/* Large Typography Call To Action */}
        <div className="flex flex-col items-center justify-center text-center gap-12 my-auto">
          <span className="font-mono text-label-sm text-hp-gold uppercase tracking-[0.3em]">
            04 / CONTACT INVITATION
          </span>
          
          <h2 className="font-display text-display-xl uppercase tracking-tight leading-[0.85] text-hp-white">
            Let's Create <br />
            <span className="text-hp-gold-bright italic font-light">History.</span>
          </h2>

          {/* Luxury Magnetic CTA Button */}
          <div className="mt-6">
            <MagneticButton>Start Project</MagneticButton>
          </div>
        </div>

        {/* Minimalist Elegant Footer */}
        <div className="w-full border-t border-hp-white/5 pt-12 mt-20 flex flex-col md:flex-row justify-between items-center gap-8">
          
          {/* Left Block */}
          <div className="flex flex-col items-center md:items-start gap-2">
            <span className="font-mono text-label-sm text-hp-white font-bold tracking-[0.25em]">
              HP STUDIO
            </span>
            <span className="font-mono text-[9px] text-hp-subtle uppercase tracking-wider">
              Bespoke cinematic digital agency.
            </span>
          </div>

          {/* Coordinates Block */}
          <div className="hidden lg:flex flex-col items-center font-mono text-[9px] text-hp-subtle gap-1 text-center">
            <span>SFT_REG_CALIBRATED_04 // GPU ACTIVE</span>
            <span>INDEX: OK_FILM_AWRD</span>
          </div>

          {/* Navigation Links Block */}
          <div className="flex items-center gap-8 font-mono text-label-sm text-hp-muted">
            <a 
              href="#hero-sequence" 
              className="hover:text-hp-gold transition-colors duration-300 interactive"
              data-cursor-text="Top"
            >
              Back to top
            </a>
            <span className="text-hp-subtle font-light">
              All rights reserved 2026 ©
            </span>
          </div>

        </div>

      </div>
    </BaseScene>
  );
};

export default ContactScene;
