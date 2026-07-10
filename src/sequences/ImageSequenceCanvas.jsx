import React, { useRef, useEffect } from 'react';
import useImageSequence from './useImageSequence';

/**
 * ImageSequenceCanvas - Highly optimized canvas-based player for sequential images.
 * Only redraws when sizes change or frame index shifts, minimizing GPU layout/draw calls.
 */
export const ImageSequenceCanvas = ({
  progress = 0,
  images: propImages = null,
  isLoaded: propIsLoaded = false,
  
  // Loader fallbacks
  basePath = '/hero/',
  prefix = 'ezgif-frame-',
  totalFrames = 222,
  extension = 'jpg',
  padLength = 3,
  lazy = false,
  shouldLoad = true,
  
  // Customizations
  aspectRatio = 'cover', // 'cover' | 'contain' | 'fill'
  className = '',
}) => {
  const canvasRef = useRef(null);
  
  // Load sequence internally if not supplied by parent
  const loaderData = useImageSequence({
    basePath,
    prefix,
    totalFrames,
    extension,
    padLength,
    lazy,
    shouldLoad: shouldLoad && !propImages,
  });

  const images = propImages || loaderData.images;
  const isLoaded = propIsLoaded || loaderData.isLoaded;

  // Store last rendered values to throttle unnecessary repaints
  const renderStateRef = useRef({
    lastFrameIndex: -1,
    lastWidth: 0,
    lastHeight: 0,
    animationFrameId: null,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !isLoaded || !images || images.length === 0) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Calculate frame index based on scroll progress (0.0 to 1.0)
    const frameIndex = Math.min(
      images.length - 1,
      Math.max(0, Math.floor(progress * (images.length - 1)))
    );

    // Find the closest preloaded frame to display if the target frame isn't fully loaded yet
    let img = images[frameIndex];
    if (!img) {
      // Find nearest loaded frame (progressive fallback)
      let left = frameIndex;
      let right = frameIndex;
      while (left >= 0 || right < images.length) {
        if (left >= 0 && images[left]) {
          img = images[left];
          break;
        }
        if (right < images.length && images[right]) {
          img = images[right];
          break;
        }
        left--;
        right++;
      }
    }

    if (!img) return;

    const drawFrame = () => {
      const dpr = window.devicePixelRatio || 1;
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      const state = renderStateRef.current;

      // Detect sizing changes to resize canvas backbuffer
      const sizeChanged = canvas.width !== width * dpr || canvas.height !== height * dpr;
      
      // Throttle draw calls if frame and size are identical to last tick
      if (state.lastFrameIndex === frameIndex && !sizeChanged) return;

      if (sizeChanged) {
        canvas.width = width * dpr;
        canvas.height = height * dpr;
        ctx.scale(dpr, dpr);
        state.lastWidth = width;
        state.lastHeight = height;
      }

      ctx.clearRect(0, 0, width, height);

      const iw = img.width;
      const ih = img.height;

      if (aspectRatio === 'fill') {
        // Stretch fit
        ctx.drawImage(img, 0, 0, width, height);
      } else {
        // Maintain aspect ratio logic
        const r = Math.min(width / iw, height / ih);
        let nw = iw * r;
        let nh = ih * r;
        let cx = 0, cy = 0, cw = iw, ch = ih;

        if (aspectRatio === 'cover') {
          let ar = 1;
          if (nw < width) ar = width / nw;
          if (Math.abs(ar - 1) < 1e-14 && nh < height) ar = height / nh;
          nw *= ar;
          nh *= ar;

          cw = iw / (nw / width);
          ch = ih / (nh / height);
          cx = (iw - cw) * 0.5;
          cy = (ih - ch) * 0.5;

          // Clamping limits
          cx = Math.max(0, cx);
          cy = Math.max(0, cy);
          cw = Math.min(iw, cw);
          ch = Math.min(ih, ch);
        } else {
          // Contain fit
          ctx.translate((width - nw) * 0.5, (height - nh) * 0.5);
          ctx.drawImage(img, 0, 0, nw, nh);
          ctx.setTransform(1, 0, 0, 1, 0, 0); // Restore identity matrix
          state.lastFrameIndex = frameIndex;
          return;
        }

        ctx.drawImage(img, cx, cy, cw, ch, 0, 0, width, height);
      }

      state.lastFrameIndex = frameIndex;
    };

    // Queue render in next requestAnimationFrame tick for smooth 60 FPS
    if (renderStateRef.current.animationFrameId) {
      cancelAnimationFrame(renderStateRef.current.animationFrameId);
    }
    renderStateRef.current.animationFrameId = requestAnimationFrame(drawFrame);

    return () => {
      if (renderStateRef.current.animationFrameId) {
        cancelAnimationFrame(renderStateRef.current.animationFrameId);
      }
    };
  }, [progress, images, isLoaded, aspectRatio]);

  return (
    <canvas
      ref={canvasRef}
      className={`w-full h-full block ${className}`}
      style={{ willChange: 'transform' }}
    />
  );
};

export default ImageSequenceCanvas;
