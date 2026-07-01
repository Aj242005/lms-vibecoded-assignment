/**
 * Test file to verify all imports work correctly
 * Run this file to check for any import/export issues
 */

// Test animations.js imports
import {
  springConfig,
  fadeInUp,
  fadeInDown,
  fadeIn,
  scaleIn,
  scaleUp,
  slideInLeft,
  slideInRight,
  staggerContainer,
  cardHover,
  shimmer,
  pulse,
  float,
  pageTransition,
  withDelay,
  createStaggerDelays,
  combineVariants
} from './animations.js';

// Test hooks.js imports
import {
  useReducedMotion,
  useScrollProgress,
  useCountUp,
  use3DTilt,
  useIntersectionObserver,
  useDebounce,
  useHover,
  useMediaQuery,
  useAnimationFrame
} from './hooks.js';

// Test gsapAnimations.js imports
import {
  EASING,
  scrollTriggerDefaults,
  batchScrollTrigger,
  textReveal,
  counterAnimation,
  progressRing,
  progressRingAnimation,
  staggerFadeIn,
  parallaxEffect,
  horizontalScroll,
  fadeInUpOnScroll,
  cardFlip,
  achievementUnlock,
  shakeAnimation,
  pulseAnimation,
  skeletonShimmer,
  cleanupScrollTriggers,
  refreshScrollTriggers,
  responsiveAnimation,
  killAnimation,
  createScrollContext
} from './gsapAnimations.js';

// Test barrel exports from index.js
import * as allUtils from './index.js';

console.log('✅ All imports successful!');
console.log('Animation utilities:', {
  springConfig,
  fadeInUp,
  staggerContainer,
  cardHover
});
console.log('Hooks:', {
  useReducedMotion,
  useCountUp,
  use3DTilt,
  useScrollProgress
});
console.log('GSAP utilities:', {
  EASING,
  textReveal,
  progressRing,
  batchScrollTrigger
});

export default {
  animations: { springConfig, fadeInUp, scaleIn, cardHover },
  hooks: { useReducedMotion, useCountUp, use3DTilt },
  gsap: { textReveal, progressRing, batchScrollTrigger }
};
