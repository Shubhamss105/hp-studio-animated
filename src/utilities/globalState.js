/**
 * globalScrollState - A mutable single-source-of-truth object for high-frequency events.
 * Allows R3F useFrame loop to poll values directly to maintain 60 FPS,
 * completely bypassing React component state updates and rendering cycles.
 */
export const globalScrollState = {
  heroProgress: 0, // Scroll progress of the Hero section (0.0 to 1.0)
  globalScroll: 0, // General scroll position
  mouseX: 0,       // Normalized mouse X (-1.0 to 1.0)
  mouseY: 0,       // Normalized mouse Y (-1.0 to 1.0)
};

if (typeof window !== 'undefined') {
  const handleMouseMove = (e) => {
    // Convert mouse coordinates to normalized coordinates (-1 to 1)
    globalScrollState.mouseX = (e.clientX / window.innerWidth) * 2 - 1;
    globalScrollState.mouseY = (e.clientY / window.innerHeight) * 2 - 1;
  };

  const handleScroll = () => {
    globalScrollState.globalScroll = window.scrollY;
  };

  window.addEventListener('mousemove', handleMouseMove);
  window.addEventListener('scroll', handleScroll);
}

export default globalScrollState;
