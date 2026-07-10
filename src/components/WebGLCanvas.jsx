import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Preload, View } from '@react-three/drei';
import CameraPieces from './CameraPieces';

/**
 * WebGLCanvas - Global R3F Canvas overlay.
 * Houses the global Drei View.Port and the persistent 3D deconstruction scene.
 */
export const WebGLCanvas = () => {
  return (
    <div className="fixed inset-0 w-full h-full pointer-events-none z-0 overflow-hidden bg-hp-black">
      <Canvas
        eventSource={document.getElementById('root')} // Route hover/clicks from DOM
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
          stencil: false,
          depth: true,
        }}
        dpr={[1, 2]}
      >
        <Suspense fallback={null}>
          {/* View.Port handles local Three.js portals defined inline inside DOM scenes */}
          <View.Port />

          {/* Persistent global lights for background camera pieces */}
          <ambientLight intensity={0.4} />
          <directionalLight position={[5, 10, 5]} intensity={1.5} color="#ffffff" />
          <directionalLight position={[-5, 5, -5]} intensity={0.5} color="#c8a96e" />
          <pointLight position={[0, 0, 2]} intensity={2.0} color="#e4c07a" distance={10} />

          {/* Persistent camera pieces floating in the background */}
          <CameraPieces />

          <Preload all />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default WebGLCanvas;
