import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import globalScrollState from '../utilities/globalState';

/**
 * CameraPieces - Procedural 3D camera lens assembly that deconstructs on scroll,
 * responds to mouse movement parallax, and continues floating past the hero section.
 */
export const CameraPieces = () => {
  const groupRef = useRef(null);
  
  // Smoothly interpolated tracking refs
  const smoothProgressRef = useRef(0);
  const smoothMouseX = useRef(0);
  const smoothMouseY = useRef(0);

  // Generate initial settings for the 18 shards
  const pieces = useMemo(() => {
    const list = [];
    const count = 18;

    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      const radius = 0.6 + Math.random() * 0.4;
      
      const dirX = Math.cos(angle) * radius;
      const dirY = Math.sin(angle) * radius;
      const dirZ = (Math.random() - 0.5) * 3.0;

      const rotX = (Math.random() - 0.5) * 3.5;
      const rotY = (Math.random() - 0.5) * 3.5;
      const rotZ = (Math.random() - 0.5) * 3.5;

      const type = i % 3; // 0 = Glass, 1 = Gold metal, 2 = Dark casing
      const baseOpacity = type === 0 ? 0.35 : 0.9;

      list.push({
        dirX,
        dirY,
        dirZ,
        rotX,
        rotY,
        rotZ,
        type,
        baseOpacity,
        scale: 0.35 + Math.random() * 0.55,
        initialPos: [
          Math.cos(angle) * 0.12,
          Math.sin(angle) * 0.12,
          (i - count / 2) * 0.1 // Compact assembly initially
        ],
        initialRot: [
          Math.random() * 0.15,
          Math.random() * 0.15,
          angle
        ]
      });
    }
    return list;
  }, []);

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    const scrollProgress = globalScrollState.heroProgress;
    const scrollVal = globalScrollState.globalScroll;
    const windowH = typeof window !== 'undefined' ? window.innerHeight : 1080;

    // 1. Lerp scroll progress for smooth deconstruction updates (60 FPS)
    const dt = delta * 1000;
    smoothProgressRef.current += (scrollProgress - smoothProgressRef.current) * (1 - Math.exp(-0.005 * dt));
    const p = smoothProgressRef.current;

    // 2. Continuous floating animation (gentle sine wave drift)
    const time = state.clock.getElapsedTime();
    const floatOffset = Math.sin(time * 0.8) * 0.08;
    const floatRotate = Math.cos(time * 0.4) * 0.04;

    // 3. Mouse Parallax with inertia
    smoothMouseX.current += (globalScrollState.mouseX - smoothMouseX.current) * (1 - Math.exp(-0.004 * dt));
    smoothMouseY.current += (globalScrollState.mouseY - smoothMouseY.current) * (1 - Math.exp(-0.004 * dt));
    
    // Parallax scales up when deconstructed
    const parallaxAmt = 0.3 + p * 0.5; 
    groupRef.current.position.x = smoothMouseX.current * parallaxAmt;
    groupRef.current.position.y = -smoothMouseY.current * parallaxAmt + floatOffset;
    groupRef.current.rotation.z = floatRotate;

    // 4. Global scene rotation
    groupRef.current.rotation.y = time * 0.04 + p * 0.6 + smoothMouseX.current * 0.1;
    groupRef.current.rotation.x = Math.sin(time * 0.02) * 0.04 + p * 0.25 - smoothMouseY.current * 0.1;

    // 5. Opacity transitions (fade in overlaying final frames, fade out deep scroll)
    // Fades in between 0.70 and 0.85 scroll progress
    let opacityFactor = 0;
    if (scrollProgress >= 0.7) {
      opacityFactor = Math.min(1.0, (scrollProgress - 0.7) / 0.15);
    }
    
    // Fades out as user scrolls past the About section (3.8 screen heights)
    const deepScrollFade = 1.0 - Math.min(1.0, Math.max(0, (scrollVal - windowH * 3.8) / windowH));
    const finalOpacityScale = opacityFactor * deepScrollFade;


    // Cull drawing entirely if invisible to save GPU cycles
    groupRef.current.visible = finalOpacityScale > 0.001;

    if (groupRef.current.visible) {
      const children = groupRef.current.children;
      pieces.forEach((piece, idx) => {
        const mesh = children[idx];
        if (!mesh) return;

        // Position deconstruction relative to scroll progress
        mesh.position.x = piece.initialPos[0] + piece.dirX * p * 3.2;
        mesh.position.y = piece.initialPos[1] + piece.dirY * p * 3.2;
        mesh.position.z = piece.initialPos[2] + piece.dirZ * p * 2.2;

        // Piece rotations
        mesh.rotation.x = piece.initialRot[0] + piece.rotX * p;
        mesh.rotation.y = piece.initialRot[1] + piece.rotY * p;
        mesh.rotation.z = piece.initialRot[2] + piece.rotZ * p;

        // Apply dynamically scaled opacity
        if (mesh.material) {
          mesh.material.opacity = piece.baseOpacity * finalOpacityScale;
          mesh.material.transparent = true;
        }
      });
    }
  });

  return (
    <group ref={groupRef}>
      {pieces.map((piece, idx) => {
        if (piece.type === 0) {
          // Glass Lens
          return (
            <mesh key={idx} scale={[piece.scale, piece.scale, 0.15]}>
              <cylinderGeometry args={[1.2, 1.2, 0.4, 32]} />
              <meshPhysicalMaterial
                color="#ffffff"
                transparent
                opacity={0.35}
                roughness={0.03}
                metalness={0.05}
                transmission={0.9}
                thickness={0.6}
                clearcoat={1.0}
                clearcoatRoughness={0.05}
                side={THREE.DoubleSide}
              />
            </mesh>
          );
        } else if (piece.type === 1) {
          // Gold Aperture Ring
          return (
            <mesh key={idx} scale={[piece.scale, piece.scale, piece.scale]}>
              <torusGeometry args={[1.15, 0.07, 16, 64]} />
              <meshStandardMaterial
                color="#c8a96e"
                metalness={0.95}
                roughness={0.1}
                transparent
                opacity={0.9}
              />
            </mesh>
          );
        } else {
          // Graphite Casing Shard
          return (
            <mesh key={idx} scale={[piece.scale, piece.scale, piece.scale]}>
              <cylinderGeometry args={[1.4, 1.45, 0.25, 8, 1, true, 0, Math.PI * 0.4]} />
              <meshStandardMaterial
                color="#141414"
                metalness={0.8}
                roughness={0.2}
                side={THREE.DoubleSide}
                transparent
                opacity={0.9}
              />
            </mesh>
          );
        }
      })}
    </group>
  );
};

export default CameraPieces;
