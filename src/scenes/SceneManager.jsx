import React from 'react';
import HeroScene from './HeroScene';
import AboutScene from './AboutScene';
import ServicesScene from './ServicesScene';
import ProjectsScene from './ProjectsScene';
import StatsScene from './StatsScene';
import ContactScene from './ContactScene';

/**
 * SceneManager - Combines and sequences all portfolio scenes.
 * Since each scene implements its own Drei View tracking element,
 * they automatically portal their WebGL elements into the global Canvas.
 */
export const SceneManager = () => {
  return (
    <div className="relative w-full z-10">
      <HeroScene />
      <AboutScene />
      <ServicesScene />
      <ProjectsScene />
      <StatsScene />
      <ContactScene />
    </div>
  );
};



export default SceneManager;
