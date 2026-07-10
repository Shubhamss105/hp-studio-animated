import React, { useRef, useEffect, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { View } from '@react-three/drei';
import * as THREE from 'three';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, Film, Sparkles, Activity } from 'lucide-react';
import { BaseScene } from './BaseScene';

gsap.registerPlugin(ScrollTrigger);

// ─── WebGL Particle Field & Waving Wireframe Components ───────────────

const WavingGrid = () => {
  const meshRef = useRef(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    const time = state.clock.getElapsedTime();
    
    // Waving terrain animation in GPU coordinates
    meshRef.current.position.y = Math.sin(time * 0.15) * 0.12;
    meshRef.current.rotation.z = Math.cos(time * 0.1) * 0.04;
    meshRef.current.rotation.x = -Math.PI / 3.5 + Math.sin(time * 0.08) * 0.02;
  });

  return (
    <mesh ref={meshRef} position={[0, -0.5, -2]} rotation={[-Math.PI / 3.5, 0, 0]}>
      <planeGeometry args={[18, 12, 16, 16]} />
      <meshStandardMaterial
        color="#1a1815"
        wireframe
        roughness={0.9}
        metalness={0.1}
      />
    </mesh>
  );
};

const FloatingParticles = () => {
  const pointsRef = useRef(null);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const time = state.clock.getElapsedTime();
    pointsRef.current.rotation.y = time * 0.03;
    pointsRef.current.rotation.x = time * 0.015;
    
    // Gentle sine drift
    pointsRef.current.position.y = Math.sin(time * 0.3) * 0.08;
  });

  const positions = useMemo(() => {
    const arr = new Float32Array(250 * 3);
    for (let i = 0; i < 250 * 3; i++) {
      arr[i] = (Math.random() - 0.5) * 7;
    }
    return arr;
  }, []);

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#c8a96e" // Gold
        size={0.035}
        sizeAttenuation
        transparent
        opacity={0.5}
      />
    </points>
  );
};

// ─── Individual Counter Component ─────────────────────────────────────

const StatCounter = ({ targetValue, suffix = '' }) => {
  const textRef = useRef(null);

  useEffect(() => {
    const textEl = textRef.current;
    if (!textEl) return;

    const countObj = { value: 0 };
    
    const tween = gsap.to(countObj, {
      value: targetValue,
      duration: 2.2,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: textEl,
        start: 'top 85%',
        toggleActions: 'play none none reverse',
      },
      onUpdate: () => {
        if (textEl) {
          textEl.innerText = Math.floor(countObj.value).toString() + suffix;
        }
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [targetValue, suffix]);

  return (
    <span 
      ref={textRef} 
      className="font-display text-display-2xl text-hp-white select-none leading-none block"
    >
      0
    </span>
  );
};

// ─── Main Statistics Component ────────────────────────────────────────

export const StatsScene = () => {
  const containerRef = useRef(null);
  const viewRef = useRef(null);

  // Staggered reveal of stats cards
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const revealCards = container.querySelectorAll('.stat-card');

    const trigger = gsap.fromTo(revealCards,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.2,
        ease: 'power3.out',
        stagger: 0.15,
        scrollTrigger: {
          trigger: container,
          start: 'top 75%',
          toggleActions: 'play none none reverse',
        }
      }
    );

    return () => {
      trigger.scrollTrigger?.kill();
      trigger.kill();
    };
  }, []);

  const stats = [
    {
      value: 12,
      suffix: '',
      label: 'AWWWARDS S.D.',
      description: 'Awards capturing conceptual styling, layout balance, and high-DPR browser integrations.',
      icon: <Award size={18} className="text-hp-gold" />,
    },
    {
      value: 185,
      suffix: '',
      label: 'DELIVERED REELS',
      description: 'Cinematic shorts, fashion reels, and interactive campaigns broadcast on global stages.',
      icon: <Film size={18} className="text-hp-gold" />,
    },
    {
      value: 99,
      suffix: '%',
      label: 'FRAME COMPLIANCE',
      description: 'Targeted GPU code optimization maintaining responsive interaction loops.',
      icon: <Activity size={18} className="text-hp-gold" />,
    },
  ];

  return (
    <div 
      ref={containerRef}
      className="relative w-full bg-hp-dark border-t border-hp-white/5"
    >
      {/* 3D Particle Field and Panning Grid viewport */}
      <div 
        ref={viewRef} 
        className="absolute inset-0 w-full h-full pointer-events-none z-0" 
      />
      <View track={viewRef}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[0, 5, 2]} intensity={0.8} color="#e4c07a" />
        <FloatingParticles />
        <WavingGrid />
      </View>

      <BaseScene 
        id="stats" 
        className="min-h-screen py-32 bg-transparent relative flex flex-col justify-center"
        webglContent={null}
      >
        <div className="w-full text-hp-white relative z-10">
          
          {/* Section Editorial Header */}
          <div className="mb-20">
            <span className="font-mono text-label-sm text-hp-gold uppercase tracking-[0.25em] block mb-4">
              03 / METRIC LOGS
            </span>
            <h2 className="font-display text-display-md uppercase tracking-tight leading-[0.88]">
              Calibrated <br />
              <span className="text-hp-gold-bright italic font-light">to Precision</span>
            </h2>
          </div>

          {/* Asymmetrical Stats Columns (Art installation format, no traditional grid) */}
          <div className="flex flex-col md:flex-row justify-between items-start gap-16 md:gap-8 w-full mt-12">
            {stats.map((stat, idx) => (
              <div 
                key={idx}
                className="stat-card flex flex-col items-start gap-6 w-full md:w-[30%] bg-hp-charcoal/10 border border-hp-white/5 backdrop-blur-md p-8 rounded-2xl shadow-xl shadow-black/30 hover:border-hp-gold/30 transition-colors duration-600 ease-expo-out group"
              >
                {/* Metric Icon & Label */}
                <div className="flex justify-between items-center w-full border-b border-hp-white/10 pb-4">
                  <div className="flex items-center gap-3">
                    {stat.icon}
                    <span className="font-mono text-[10px] text-hp-gold uppercase tracking-widest">
                      {stat.label}
                    </span>
                  </div>
                  <span className="font-mono text-[9px] text-hp-subtle">
                    REG_0{idx + 1}
                  </span>
                </div>

                {/* Huge Animating Counter Number */}
                <div className="my-2 group-hover:scale-105 transition-transform duration-600 ease-expo-out origin-left">
                  <StatCounter targetValue={stat.value} suffix={stat.suffix} />
                </div>

                {/* Description */}
                <p className="font-sans text-xs text-hp-muted leading-relaxed">
                  {stat.description}
                </p>

                {/* Subtle Technical Frame Border */}
                <div className="w-full text-[8px] font-mono text-hp-subtle text-right mt-2 uppercase tracking-wider">
                  STATUS: OPERATIONAL
                </div>
              </div>
            ))}
          </div>

        </div>
      </BaseScene>
    </div>
  );
};

export default StatsScene;
