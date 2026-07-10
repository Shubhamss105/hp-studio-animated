import React, { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { X, Film, Eye, Maximize2 } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

// Projects Data System
const projectsData = [
  {
    id: 'project-1',
    title: 'AURA',
    category: 'CINEMATOGRAPHY / SHORT',
    image: '/services/cinematography.png',
    description: 'An exploration of tactile shadow and raw aperture. Captured on 70mm anamorphic film in natural light.',
    color: '#080808',
    specs: {
      director: 'HECTOR PEREZ',
      dp: 'SARA KREUZ',
      lens: 'PANAVISION E-SERIES',
      location: 'REYKJAVIK, IS',
    }
  },
  {
    id: 'project-2',
    title: 'KINETIC KNOT',
    category: 'CONCEPT ART / MOTION',
    image: '/services/direction.png',
    description: 'Dynamic interactive visual installation exploring geometric lines and physics-bound mesh noise.',
    color: '#14100a',
    specs: {
      director: 'HP STUDIO',
      dp: 'GLSL CORE',
      lens: 'DIGITAL RENDER',
      location: 'TOKYO, JP',
    }
  },
  {
    id: 'project-3',
    title: 'SPECTRUM',
    category: 'COLOR GRADING',
    image: '/services/editing.png',
    description: 'Sartorial color science calibrated for premium global fashion campaigns, balancing cold and gold spectra.',
    color: '#0b0f17',
    specs: {
      director: 'ELENA VOGUE',
      dp: 'HP FINISH',
      lens: 'COOKE S7/I',
      location: 'PARIS, FR',
    }
  },
  {
    id: 'project-4',
    title: 'CHRONOS',
    category: 'NARRATIVE / FILM',
    image: '/services/narrative.png',
    description: 'A narrative short film chronicling mechanical time dilation inside a vintage mechanical clock tower.',
    color: '#0e0e0e',
    specs: {
      director: 'HECTOR PEREZ',
      dp: 'ALEXANDER DUST',
      lens: 'ARRI SIGNATURE PRIMES',
      location: 'MUNICH, DE',
    }
  }
];

export const ProjectsScene = () => {
  const containerRef = useRef(null);
  const trackRef = useRef(null);

  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [activeProject, setActiveProject] = useState(null);

  // 1. Horizontal Scroll Trigger Initialization
  useEffect(() => {
    const container = containerRef.current;
    const track = trackRef.current;
    if (!container || !track) return;

    // Calculate maximum horizontal travel distance
    const getScrollAmount = () => {
      return track.scrollWidth - window.innerWidth;
    };

    const scrollTween = gsap.to(track, {
      x: () => -getScrollAmount(),
      ease: 'none',
      scrollTrigger: {
        trigger: container,
        pin: true,
        scrub: 1.0, // Smooth inertia
        start: 'top top',
        end: () => `+=${getScrollAmount()}`,
        invalidateOnRefresh: true, // Recalculate positions on window resize
      }
    });

    return () => {
      scrollTween.scrollTrigger?.kill();
      scrollTween.kill();
    };
  }, []);

  // Listen to Escape key to close the fullscreen overlay
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div 
      ref={containerRef} 
      className="relative w-full bg-hp-black overflow-hidden"
    >
      {/* 2. Pinned Horizontal Scrolling Track */}
      <div 
        ref={trackRef}
        className="h-screen flex items-center px-[10vw] gap-[8vw] w-fit min-w-max"
      >
        {/* Editorial Introductory Column */}
        <div className="w-[30vw] flex flex-col justify-center text-hp-white select-none">
          <span className="font-mono text-label-sm text-hp-gold uppercase tracking-[0.25em] block mb-4">
            02 / WORKS GALLERY
          </span>
          <h2 className="font-display text-display-md uppercase tracking-tight leading-[0.88] mb-6">
            Selected <br />
            <span className="text-hp-gold-bright italic font-light">Artworks</span>
          </h2>
          <p className="font-sans text-hp-muted text-sm leading-relaxed max-w-xs">
            A curated index of film reels, WebGL shaders, and photographic installations crafted for global brand stages.
          </p>
        </div>

        {/* Project Items Map */}
        {projectsData.map((project, idx) => {
          const isHovered = hoveredIndex === idx;
          const isAnotherHovered = hoveredIndex !== null && hoveredIndex !== idx;

          return (
            <div
              key={project.id}
              className="relative w-[65vw] md:w-[45vw] flex flex-col justify-center select-none"
            >
              {/* Blur-out class applied to background cards when hovering over another card */}
              <div
                className="group cursor-pointer relative w-full aspect-[16/10] bg-hp-charcoal/20 rounded-2xl overflow-hidden border border-hp-white/5 shadow-2xl transition-all duration-800 ease-expo-out pointer-events-auto"
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
                onClick={() => setActiveProject(project)}
                style={{
                  filter: isAnotherHovered ? 'blur(8px) brightness(0.4)' : 'none',
                  transform: isHovered ? 'scale(1.03) translateY(-10px)' : 'scale(1.0)',
                }}
              >
                {/* Framer Motion Shared Element Image */}
                <motion.img
                  layoutId={`img-${project.id}`}
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-[1.2s] ease-expo-out group-hover:scale-105"
                  style={{
                    filter: isHovered ? 'brightness(0.9)' : 'brightness(0.7)',
                  }}
                />

                {/* Technical Calibration Overlay (Preview HUD revealed on Hover) */}
                <div 
                  className="absolute inset-0 bg-hp-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center pointer-events-none"
                >
                  <div className="absolute top-6 left-6 font-mono text-[9px] text-hp-gold-bright uppercase tracking-widest flex items-center gap-2">
                    <Maximize2 size={10} className="animate-pulse" />
                    <span>Click to expand</span>
                  </div>
                  <div className="absolute bottom-6 right-6 font-mono text-[8px] text-hp-subtle uppercase tracking-wider">
                    CALIBRATION: OK_0{idx + 1}
                  </div>
                </div>

                {/* Frosted details bar on card footer */}
                <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-hp-black/80 to-transparent flex justify-between items-end">
                  <div className="flex flex-col gap-1">
                    <span className="font-mono text-[10px] text-hp-gold uppercase tracking-wider">
                      {project.category}
                    </span>
                    <h3 className="font-display text-2xl md:text-3xl text-hp-white uppercase tracking-wide">
                      {project.title}
                    </h3>
                  </div>
                  <div className="w-10 h-10 rounded-full border border-hp-white/20 bg-hp-charcoal/20 backdrop-blur-md flex items-center justify-center text-hp-white group-hover:border-hp-gold group-hover:text-hp-gold transition-colors duration-300">
                    <Maximize2 size={14} />
                  </div>
                </div>

              </div>
            </div>
          );
        })}
      </div>

      {/* 3. Luxurious Fullscreen Shared Element Overlay */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-hp-black/95 backdrop-blur-3xl p-6 md:p-12 overflow-y-auto"
          >
            {/* Esc indicator / Close button */}
            <button
              onClick={() => setActiveProject(null)}
              className="absolute top-8 right-8 w-12 h-12 rounded-full border border-hp-white/10 hover:border-hp-gold bg-hp-charcoal/30 flex items-center justify-center text-hp-white hover:text-hp-gold transition-all duration-300 interactive z-50 shadow-lg"
              data-cursor-text="Close"
            >
              <X size={20} />
            </button>

            <div className="w-full max-w-7xl mx-auto grid grid-cols-12 gap-y-8 md:gap-x-12 items-center">
              
              {/* Left: Expanded image with Framer Motion Shared Element transition */}
              <div className="col-span-12 md:col-span-7 aspect-[16/10] overflow-hidden rounded-2xl border border-hp-white/10 shadow-2xl relative">
                <motion.img
                  layoutId={`img-${activeProject.id}`}
                  src={activeProject.image}
                  alt={activeProject.title}
                  className="w-full h-full object-cover"
                />
                
                {/* Cinematic visual badge inside overlay */}
                <div className="absolute top-6 left-6 px-4 py-2 rounded-full bg-hp-black/40 border border-hp-white/10 backdrop-blur-md flex items-center gap-2 font-mono text-[9px] uppercase tracking-wider text-hp-gold">
                  <Film size={10} />
                  <span>Cinematic Master</span>
                </div>
              </div>

              {/* Right: Technical specifications and narrative details */}
              <div className="col-span-12 md:col-span-5 flex flex-col justify-center text-hp-white gap-8 pr-4">
                
                {/* Title and Category */}
                <div className="flex flex-col gap-2">
                  <span className="font-mono text-xs text-hp-gold uppercase tracking-[0.2em]">
                    {activeProject.category}
                  </span>
                  <h2 className="font-display text-4xl md:text-5xl uppercase tracking-wider leading-none">
                    {activeProject.title}
                  </h2>
                </div>

                {/* Description */}
                <p className="font-sans text-hp-muted text-sm md:text-base leading-relaxed">
                  {activeProject.description}
                </p>

                {/* Technical Film Credits Panel (Luxury style) */}
                <div className="border-y border-hp-white/10 py-6 flex flex-col gap-4 font-mono text-xs text-hp-muted">
                  <div className="flex justify-between">
                    <span>DIRECTOR</span>
                    <span className="text-hp-white uppercase">{activeProject.specs.director}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>CINEMATOGRAPHY</span>
                    <span className="text-hp-white uppercase">{activeProject.specs.dp}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>OPTICAL LENS</span>
                    <span className="text-hp-white uppercase">{activeProject.specs.lens}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>LOCATION</span>
                    <span className="text-hp-white uppercase">{activeProject.specs.location}</span>
                  </div>
                </div>

                {/* Call to action */}
                <div className="flex gap-4">
                  <button 
                    onClick={() => setActiveProject(null)}
                    className="btn-minimal interactive"
                    data-cursor-text="Return"
                  >
                    Return to gallery
                  </button>
                </div>

              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default ProjectsScene;
