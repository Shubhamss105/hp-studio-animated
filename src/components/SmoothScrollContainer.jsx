import React from 'react';
import { LenisProvider } from '../hooks/useLenis';

/**
 * SmoothScrollContainer - Layout wrapper initializing Lenis scroll context.
 */
export const SmoothScrollContainer = ({ children }) => {
  return (
    <LenisProvider>
      <div id="smooth-wrapper" className="relative w-full overflow-hidden">
        <div id="smooth-content" className="relative w-full min-h-screen">
          {children}
        </div>
      </div>
    </LenisProvider>
  );
};

export default SmoothScrollContainer;
