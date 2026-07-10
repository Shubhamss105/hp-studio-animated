// Cinematic transition constants for Framer Motion

export const EXPO_OUT = [0.16, 1, 0.3, 1];
export const EXPO_IN_OUT = [0.87, 0, 0.13, 1];

export const pageTransition = {
  initial: {
    opacity: 0,
  },
  animate: {
    opacity: 1,
    transition: {
      duration: 1.0,
      ease: EXPO_OUT,
    },
  },
  exit: {
    opacity: 0,
    transition: {
      duration: 0.8,
      ease: EXPO_IN_OUT,
    },
  },
};

export const fadeUp = {
  initial: {
    opacity: 0,
    y: 40,
  },
  animate: (customDelay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 1.2,
      ease: EXPO_OUT,
      delay: customDelay,
    },
  }),
};

export const revealParent = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.2,
    },
  },
};

export const revealChild = {
  initial: {
    y: '105%',
  },
  animate: {
    y: 0,
    transition: {
      duration: 1.2,
      ease: EXPO_OUT,
    },
  },
};

export const subtleScale = {
  initial: {
    scale: 1.05,
    opacity: 0,
  },
  animate: (customDelay = 0) => ({
    scale: 1,
    opacity: 1,
    transition: {
      duration: 1.8,
      ease: EXPO_OUT,
      delay: customDelay,
    },
  }),
};
