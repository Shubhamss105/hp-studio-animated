import React, { useRef, useState, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { View } from '@react-three/drei';
import * as THREE from 'three';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Magnetic from '../components/Magnetic';

gsap.registerPlugin(ScrollTrigger);

// ─── 3D Mesh Components for WebGL View Portals ────────────────────────

const PrismMesh = ({ opacity }) => {
  const meshRef = useRef(null);
  useFrame((state) => {
    if (!meshRef.current) return;
    const time = state.clock.getElapsedTime();
    meshRef.current.rotation.x = time * 0.15;
    meshRef.current.rotation.y = time * 0.2;
  });

  return (
    <mesh ref={meshRef} position={[0, 0, 0]}>
      <dodecahedronGeometry args={[1.3]} />
      <meshPhysicalMaterial
        color="#ffffff"
        transparent
        opacity={opacity * 0.3}
        transmission={0.9}
        thickness={1.5}
        roughness={0.05}
        clearcoat={1.0}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
};

const GoldKnotMesh = ({ opacity }) => {
  const meshRef = useRef(null);
  useFrame((state) => {
    if (!meshRef.current) return;
    const time = state.clock.getElapsedTime();
    meshRef.current.rotation.x = time * 0.2;
    meshRef.current.rotation.y = time * 0.1;
  });

  return (
    <mesh ref={meshRef} position={[0, 0, 0]}>
      <torusKnotGeometry args={[0.75, 0.22, 128, 16]} />
      <meshStandardMaterial
        color="#c8a96e"
        metalness={0.95}
        roughness={0.15}
        transparent
        opacity={opacity * 0.8}
      />
    </mesh>
  );
};

const PixelGridMesh = ({ opacity }) => {
  const pointsRef = useRef(null);
  useFrame((state) => {
    if (!pointsRef.current) return;
    const time = state.clock.getElapsedTime();
    
    const positionAttribute = pointsRef.current.geometry.attributes.position;
    for (let i = 0; i < positionAttribute.count; i++) {
      const x = positionAttribute.getX(i);
      const y = positionAttribute.getY(i);
      const z = Math.sin(x * 1.5 + time) * 0.25 + Math.cos(y * 1.5 + time) * 0.25;
      positionAttribute.setZ(i, z);
    }
    positionAttribute.needsUpdate = true;
    pointsRef.current.rotation.z = time * 0.05;
  });

  return (
    <points ref={pointsRef} rotation={[-Math.PI / 3, 0, 0]}>
      <planeGeometry args={[3, 3, 18, 18]} />
      <pointsMaterial
        color="#8bb2f9"
        size={0.045}
        sizeAttenuation
        transparent
        opacity={opacity * 0.7}
      />
    </points>
  );
};

// ─── Main Services Component ──────────────────────────────────────────

export const ServicesScene = () => {
  const containerRef = useRef(null);
  const innerRef = useRef(null);
  
  const view1Ref = useRef(null);
  const view2Ref = useRef(null);
  const view3Ref = useRef(null);

  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    const inner = innerRef.current;
    if (!container || !inner) return;

    const trigger = ScrollTrigger.create({
      trigger: container,
      start: 'top top',
      end: 'bottom bottom',
      pin: inner,
      pinSpacing: false,
      scrub: true,
      onUpdate: (self) => {
        setScrollProgress(self.progress);
      },
    });

    const colorTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: container,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
      }
    })
    .to(inner, { backgroundColor: '#14100a', ease: 'none' })
    .to(inner, { backgroundColor: '#0b0f17', ease: 'none' });

    return () => {
      trigger.kill();
      colorTimeline.scrollTrigger?.kill();
      colorTimeline.kill();
    };
  }, []);

  // Spotlight Hover Glow tracker for service card items
  const handleCardMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--x', `${x}px`);
    e.currentTarget.style.setProperty('--y', `${y}px`);
  };

  const services = [
    {
      title: 'CINEMATOGRAPHY',
      subtitle: '01 / SENSORY MOTION',
      description: 'We capture light not as a mechanical medium, but as an organic weight, bending around the contours of time.',
      image: '/services/cinematography.png',
      buttonText: 'EXPLORE APERTURE',
      peak: 0.16,
      viewRef: view1Ref,
      webglComponent: (opacity) => <PrismMesh opacity={opacity} />,
    },
    {
      title: 'CREATIVE DIRECTION',
      subtitle: '02 / CONCEPTUAL ARCHITECTURE',
      description: 'Sculpting concepts into cinematic blueprints. Blending classical rules of composition with abstract, geometric digital design.',
      image: '/services/direction.png',
      buttonText: 'VIEW NARRATIVE DIARY',
      peak: 0.50,
      viewRef: view2Ref,
      webglComponent: (opacity) => <GoldKnotMesh opacity={opacity} />,
    },
    {
      title: 'POST PRODUCTION',
      subtitle: '03 / CALIBRATION SUITE',
      description: 'Chronicle finishing. Every frame is calibrated to archival color spectra, balancing raw shader correction and fine grain emulations.',
      image: '/services/editing.png',
      buttonText: 'ENTER FINISHING PIPELINE',
      peak: 0.83,
      viewRef: view3Ref,
      webglComponent: (opacity) => <PixelGridMesh opacity={opacity} />,
    },
  ];

  return (
    <div 
      ref={containerRef} 
      className="relative w-full h-[400vh] bg-hp-black"
    >
      <div 
        ref={innerRef}
        className="w-full h-screen overflow-hidden relative flex items-center bg-[#080808]"
      >
        <div className="w-full max-w-7xl mx-auto px-gutter relative h-full flex items-center">
          
          {services.map((service, idx) => {
            const dist = Math.abs(scrollProgress - service.peak);
            const opacity = Math.max(0, 1 - dist * 4.5);
            
            const zDepth = (scrollProgress - service.peak) * -120;
            const yOffset = (scrollProgress - service.peak) * -150;
            const scale = 1.0 + (scrollProgress - service.peak) * 0.15;
            
            const isVisible = opacity > 0.001;

            return (
              <div
                key={idx}
                className="absolute inset-0 w-full h-full flex flex-col md:flex-row items-center justify-between py-24 gap-12 pointer-events-none select-none transition-opacity duration-300"
                style={{
                  opacity: opacity,
                  visibility: isVisible ? 'visible' : 'hidden',
                  pointerEvents: isVisible && opacity > 0.6 ? 'auto' : 'none',
                }}
              >
                
                {idx % 2 === 0 ? (
                  <>
                    {/* Left: Depth Parallax Image Frame with Hover Glow */}
                    <div 
                      onMouseMove={handleCardMouseMove}
                      className="hover-glow w-full md:w-[48%] aspect-[16/10] bg-hp-charcoal/10 border border-hp-white/5 overflow-hidden rounded-xl shadow-2xl transition-transform duration-100 ease-out pointer-events-auto"
                      style={{
                        transform: `translate3d(0, ${yOffset}px, ${zDepth}px) scale(${scale})`,
                        willChange: 'transform',
                      }}
                    >
                      <img 
                        src={service.image} 
                        alt={service.title} 
                        className="w-full h-full object-cover opacity-85 relative z-10" 
                      />
                    </div>

                    {/* Right: Storytelling content */}
                    <div className="w-full md:w-[42%] flex flex-col gap-6 items-start">
                      <span className="font-mono text-label-sm text-hp-gold tracking-[0.2em]">
                        {service.subtitle}
                      </span>
                      <h3 className="font-display text-display-sm uppercase text-hp-white tracking-tight leading-none">
                        {service.title}
                      </h3>
                      
                      <div className="relative w-full h-48 my-2">
                        <div 
                          ref={service.viewRef} 
                          className="absolute inset-0 w-full h-full pointer-events-none" 
                        />
                        {isVisible && (
                          <View track={service.viewRef}>
                            {service.webglComponent(opacity)}
                          </View>
                        )}
                      </div>

                      <p className="text-hp-muted font-sans text-sm leading-relaxed max-w-md">
                        {service.description}
                      </p>
                      
                      <Magnetic>
                        <button 
                          className="btn-minimal mt-4 interactive"
                          data-cursor-text="Launch"
                        >
                          {service.buttonText}
                        </button>
                      </Magnetic>
                    </div>
                  </>
                ) : (
                  <>
                    {/* Left: Storytelling content */}
                    <div className="w-full md:w-[42%] flex flex-col gap-6 items-start">
                      <span className="font-mono text-label-sm text-hp-gold tracking-[0.2em]">
                        {service.subtitle}
                      </span>
                      <h3 className="font-display text-display-sm uppercase text-hp-white tracking-tight leading-none">
                        {service.title}
                      </h3>

                      <div className="relative w-full h-48 my-2">
                        <div 
                          ref={service.viewRef} 
                          className="absolute inset-0 w-full h-full pointer-events-none" 
                        />
                        {isVisible && (
                          <View track={service.viewRef}>
                            {service.webglComponent(opacity)}
                          </View>
                        )}
                      </div>

                      <p className="text-hp-muted font-sans text-sm leading-relaxed max-w-md">
                        {service.description}
                      </p>

                      <Magnetic>
                        <button 
                          className="btn-minimal mt-4 interactive"
                          data-cursor-text="Open"
                        >
                          {service.buttonText}
                        </button>
                      </Magnetic>
                    </div>

                    {/* Right: Depth Parallax Image Frame with Hover Glow */}
                    <div 
                      onMouseMove={handleCardMouseMove}
                      className="hover-glow w-full md:w-[48%] aspect-[16/10] bg-hp-charcoal/10 border border-hp-white/5 overflow-hidden rounded-xl shadow-2xl transition-transform duration-100 ease-out pointer-events-auto"
                      style={{
                        transform: `translate3d(0, ${yOffset * -1}px, ${zDepth}px) scale(${scale})`,
                        willChange: 'transform',
                      }}
                    >
                      <img 
                        src={service.image} 
                        alt={service.title} 
                        className="w-full h-full object-cover opacity-85 relative z-10" 
                      />
                    </div>
                  </>
                )}

              </div>
            );
          })}

        </div>
      </div>
    </div>
  );
};

export default ServicesScene;
