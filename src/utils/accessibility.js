/**
 * Accessibility Utilities for Animations
 * Respects user preferences for reduced motion
 */

/**
 * Get reduced motion configuration for animations
 * Returns appropriate animation config based on user's preference
 */
export const getReducedMotionConfig = () => {
  if (typeof window === 'undefined') {
    return { shouldReduceMotion: false };
  }

  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  return {
    shouldReduceMotion: prefersReducedMotion,
    // Reduced motion animation config
    transition: prefersReducedMotion
      ? { duration: 0.01 }
      : { type: 'spring', stiffness: 300, damping: 25 },
    // Safe animations for reduced motion (opacity only)
    safeInitial: { opacity: 0 },
    safeAnimate: { opacity: 1 },
    safeExit: { opacity: 0 }
  };
};

/**
 * Conditionally apply animations based on user preference
 * @param {Object} normalAnimation - Full animation config
 * @param {Object} reducedAnimation - Simplified animation config
 */
export const conditionalAnimation = (
  normalAnimation,
  reducedAnimation = { opacity: 1 }
) => {
  const { shouldReduceMotion } = getReducedMotionConfig();
  return shouldReduceMotion ? reducedAnimation : normalAnimation;
};

/**
 * Get safe transition config (respects reduced motion)
 */
export const getSafeTransition = (customTransition = {}) => {
  const { shouldReduceMotion } = getReducedMotionConfig();

  if (shouldReduceMotion) {
    return { duration: 0.01, ...customTransition };
  }

  return {
    type: 'spring',
    stiffness: 300,
    damping: 25,
    ...customTransition
  };
};

/**
 * Check if user prefers reduced motion
 */
export const prefersReducedMotion = () => {
  if (typeof window === 'undefined') return false;

  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

/**
 * Listen to changes in motion preference
 * @param {Function} callback - Function to call when preference changes
 */
export const onMotionPreferenceChange = (callback) => {
  if (typeof window === 'undefined') return () => {};

  const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

  const handleChange = (event) => {
    callback(event.matches);
  };

  mediaQuery.addEventListener('change', handleChange);

  return () => {
    mediaQuery.removeEventListener('change', handleChange);
  };
};

/**
 * Animation variants that respect reduced motion
 */
export const accessibleVariants = {
  // Fade animations (safe for reduced motion)
  fade: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 }
  },

  // Scale with fallback to fade
  scale: {
    initial: (shouldReduce) =>
      shouldReduce ? { opacity: 0 } : { opacity: 0, scale: 0.9 },
    animate: (shouldReduce) =>
      shouldReduce ? { opacity: 1 } : { opacity: 1, scale: 1 },
    exit: (shouldReduce) =>
      shouldReduce ? { opacity: 0 } : { opacity: 0, scale: 0.9 }
  },

  // Slide with fallback to fade
  slideUp: {
    initial: (shouldReduce) =>
      shouldReduce ? { opacity: 0 } : { opacity: 0, y: 20 },
    animate: (shouldReduce) =>
      shouldReduce ? { opacity: 1 } : { opacity: 1, y: 0 },
    exit: (shouldReduce) =>
      shouldReduce ? { opacity: 0 } : { opacity: 0, y: -20 }
  }
};
