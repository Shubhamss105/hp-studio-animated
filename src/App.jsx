import React from 'react';
import WebGLCanvas from './components/WebGLCanvas';
import SmoothScrollContainer from './components/SmoothScrollContainer';
import SceneManager from './scenes/SceneManager';
import CustomCursor from './components/CustomCursor';
import Noise from './components/Noise';
import Magnetic from './components/Magnetic';

function App() {
  return (
    <div className="relative w-full min-h-screen bg-hp-black selection:bg-hp-gold selection:text-hp-black overflow-x-hidden">
      {/* Dynamic Noise Film Grain Overlay */}
      <Noise opacity={0.04} />

      {/* Modern Interactive Custom Cursor */}
      <CustomCursor />

      {/* Global React Three Fiber WebGL Canvas Layer */}
      <WebGLCanvas />

      {/* Smooth Scroll DOM Layer powered by Lenis and GSAP ScrollTrigger */}
      <SmoothScrollContainer>
        {/* Glass floating navigation pill */}
        <header className="fixed top-6 left-0 w-full z-50 flex justify-center px-6 pointer-events-none">
          <div className="w-full max-w-7xl px-8 py-4 rounded-full bg-hp-black/30 border border-hp-white/5 backdrop-blur-xl flex justify-between items-center pointer-events-auto shadow-2xl shadow-black/50">
            <Magnetic>
              <div 
                className="font-mono text-label-md font-bold tracking-[0.25em] text-hp-white cursor-pointer interactive hover:text-hp-gold transition-colors duration-300" 
                data-cursor-text="HP Studio"
              >
                HP STUDIO
              </div>
            </Magnetic>
            
            <nav className="hidden sm:flex gap-8 font-mono text-label-sm text-hp-muted">
              <Magnetic>
                <a href="#about" className="hover:text-hp-white transition-colors duration-300 interactive px-2 py-1" data-cursor-text="About">01 / Narrative</a>
              </Magnetic>
              <Magnetic>
                <a href="#projects" className="hover:text-hp-white transition-colors duration-300 interactive px-2 py-1" data-cursor-text="Projects">02 / Works</a>
              </Magnetic>
              <Magnetic>
                <a href="#contact" className="hover:text-hp-white transition-colors duration-300 interactive px-2 py-1" data-cursor-text="Contact">03 / Contact</a>
              </Magnetic>
            </nav>
            
            <div className="sm:hidden font-mono text-[9px] text-hp-gold uppercase tracking-wider">
              Menu
            </div>
          </div>
        </header>

        {/* Scrollable Scene Sections */}
        <SceneManager />
      </SmoothScrollContainer>
    </div>
  );
}

export default App;
