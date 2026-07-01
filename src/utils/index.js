/**
 * Animation Utilities - Main Export
 *
 * Central export point for all animation utilities in the LMS application.
 * Import from this file for clean, organized access to all animation tools.
 *
 * @module utils
 */

// Export all from animations (Framer Motion utilities)
export * from './animations.js';

// Export all from hooks (Custom React hooks)
export * from './hooks.js';

// Export all from gsapAnimations (GSAP utilities)
export * from './gsapAnimations.js';

// Re-export as named groups for organized imports
export * as animations from './animations.js';
export * as hooks from './hooks.js';
export * as gsap from './gsapAnimations.js';

// Default export with categorized utilities
export default {
  animations: () => import('./animations.js'),
  hooks: () => import('./hooks.js'),
  gsap: () => import('./gsapAnimations.js')
};
