import React from 'react';

/**
 * SequenceLoader - Minimalist premium loader overlay.
 * Renders a clean loading HUD with Gold accents.
 * 
 * @param {number} progress - Loader progress percentage (0 - 100).
 * @param {string} title - Custom label to display.
 */
export const SequenceLoader = ({ progress = 0, title = 'SYNCING SEQUENTIAL SENSORS' }) => {
  return (
    <div className="absolute inset-0 w-full h-full bg-hp-black z-50 flex flex-col justify-center items-center gap-6">
      {/* Cinematic Center Loading HUD */}
      <div className="relative w-32 h-32 flex items-center justify-center">
        {/* Ring Track */}
        <div className="absolute inset-0 rounded-full border border-hp-white/5" />
        
        {/* Rotating Segment indicator */}
        <div 
          className="absolute inset-0 rounded-full border border-transparent border-t-hp-gold border-r-hp-gold/30 animate-spin" 
          style={{ animationDuration: '1.5s' }}
        />
        
        {/* Loading percentage text */}
        <div className="flex flex-col items-center">
          <span className="font-mono text-xs text-hp-muted tracking-widest uppercase">Progress</span>
          <span className="font-mono text-xl font-bold text-hp-gold-bright mt-1">
            {progress}%
          </span>
        </div>
      </div>

      {/* Editorial loader title */}
      <div className="flex flex-col items-center gap-1">
        <span className="font-mono text-[10px] text-hp-gold uppercase tracking-[0.25em] animate-pulse">
          {title}
        </span>
        <span className="font-mono text-[9px] text-hp-subtle uppercase tracking-wider">
          Caching frame layers to GPU memory
        </span>
      </div>
    </div>
  );
};

export default SequenceLoader;
