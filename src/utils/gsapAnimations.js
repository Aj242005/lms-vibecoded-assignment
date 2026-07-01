/**
 * GSAP Animation Utilities
 *
 * Production-ready GSAP helper functions for complex animations,
 * scroll-triggered effects, and performance-optimized sequences.
 *
 * @module gsapAnimations
 * @requires gsap
 * @requires gsap/ScrollTrigger
 */

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register GSAP plugins
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

// ============================================
// CONSTANTS & DEFAULTS
// ============================================

/**
 * Common easing functions for consistent animations
 */
export const EASING = {
  smooth: 'power2.out',
  snappy: 'power3.out',
  elastic: 'elastic.out(1, 0.5)',
  bounce: 'back.out(1.7)',
  linear: 'none'
};

// ============================================
// SCROLL TRIGGER CONFIGURATION
// ============================================

/**
 * Default ScrollTrigger configuration
 *
 * Optimized settings for LMS content with one-time animations
 * to avoid distracting replays during normal scrolling.
 *
 * @type {Object}
 * @property {string} start - When animation starts (element position)
 * @property {string} end - When animation ends
 * @property {string} toggleActions - onEnter onLeave onEnterBack onLeaveBack
 * @property {boolean} once - Only animate once (no reverse on scroll up)
 * @property {boolean} markers - Show debug markers (dev only)
 */
export const scrollTriggerDefaults = {
  start: 'top 80%',
  end: 'bottom 20%',
  toggleActions: 'play none none reverse',
  once: true,
  markers: false // Set to true for debugging
};

// ============================================
// BATCH ANIMATIONS
// ============================================

/**
 * batchScrollTrigger - Efficiently animate multiple similar elements
 *
 * Uses ScrollTrigger.batch() for optimal performance when animating
 * many elements like course cards, list items, or grid items.
 *
 * @param {string} selector - CSS selector for elements to animate
 * @param {Object} [animationProps={}] - GSAP animation properties
 * @param {Object} [options={}] - ScrollTrigger options
 * @returns {Array} Array of ScrollTrigger instances
 *
 * @example
 * batchScrollTrigger('.course-card', {
 *   y: 60,
 *   opacity: 0,
 *   stagger: 0.15
 * }, {
 *   start: 'top 85%'
 * });
 */
export const batchScrollTrigger = (
  selector,
  animationProps = {},
  options = {}
) => {
  return ScrollTrigger.batch(selector, {
    onEnter: (batch) =>
      gsap.from(batch, {
        opacity: 0,
        y: 40,
        stagger: 0.1,
        duration: 0.6,
        ease: EASING.smooth,
        ...animationProps
      }),
    ...scrollTriggerDefaults,
    ...options
  });
};

// ============================================
// TEXT ANIMATIONS
// ============================================

/**
 * textReveal - Reveal text with staggered character/word animation
 *
 * Splits text into characters or words and animates them in sequence.
 * Alternative to GSAP's paid SplitText plugin using vanilla JS.
 *
 * @param {string|HTMLElement} target - Target element or selector
 * @param {Object} [options={}] - Animation options
 * @param {string} [options.type='chars'] - Split type: 'chars', 'words', or 'lines'
 * @param {number} [options.duration=0.5] - Animation duration per element
 * @param {number} [options.stagger=0.03] - Delay between each element
 * @param {string} [options.ease='power2.out'] - Easing function
 * @param {Object} [options.from] - Starting properties
 * @param {Object} [options.scrollTrigger] - ScrollTrigger options
 * @returns {gsap.core.Timeline} GSAP timeline
 *
 * @example
 * textReveal('.hero-title', {
 *   type: 'chars',
 *   stagger: 0.05,
 *   from: { opacity: 0, y: 50, rotationX: -90 }
 * });
 */
export const textReveal = (target, options = {}) => {
  const {
    type = 'chars',
    duration = 0.5,
    stagger = 0.03,
    ease = EASING.smooth,
    from = { opacity: 0, y: 20 },
    scrollTrigger = null
  } = options;

  const element = typeof target === 'string' ? document.querySelector(target) : target;
  if (!element) return null;

  const originalText = element.textContent;
  element.innerHTML = '';

  let splits = [];

  if (type === 'chars') {
    // Split into characters
    splits = originalText.split('').map(char => {
      const span = document.createElement('span');
      span.textContent = char === ' ' ? ' ' : char; // Preserve spaces
      span.style.display = 'inline-block';
      element.appendChild(span);
      return span;
    });
  } else if (type === 'words') {
    // Split into words
    splits = originalText.split(' ').map(word => {
      const span = document.createElement('span');
      span.textContent = word;
      span.style.display = 'inline-block';
      span.style.marginRight = '0.25em';
      element.appendChild(span);
      return span;
    });
  } else if (type === 'lines') {
    // Split into lines (simple approach - splits on <br> if present)
    const lines = originalText.split('\n');
    splits = lines.map(line => {
      const div = document.createElement('div');
      div.textContent = line;
      element.appendChild(div);
      return div;
    });
  }

  // Create timeline
  const tl = gsap.timeline({
    scrollTrigger: scrollTrigger ? {
      trigger: element,
      ...scrollTriggerDefaults,
      ...scrollTrigger
    } : null
  });

  // Animate splits
  tl.from(splits, {
    ...from,
    duration,
    stagger,
    ease
  });

  return tl;
};

// ============================================
// NUMBER ANIMATIONS
// ============================================

/**
 * counterAnimation - Animate number counting up
 *
 * Smoothly animates a number from 0 to target value with optional
 * formatting and suffix. Great for statistics and metrics.
 *
 * @param {HTMLElement} element - Target element to update
 * @param {number} endValue - Final number value
 * @param {number} [duration=2] - Animation duration in seconds
 * @param {string} [suffix=''] - Optional suffix (e.g., "+", "%", "K")
 * @param {Object} [options={}] - Additional options
 * @param {number} [options.startValue=0] - Starting value
 * @param {Function} [options.formatter] - Custom formatter function
 * @returns {gsap.core.Tween} GSAP tween
 *
 * @example
 * counterAnimation(element, 1250, 2, '+', {
 *   formatter: (val) => val.toLocaleString()
 * });
 */
export const counterAnimation = (
  element,
  endValue,
  duration = 2,
  suffix = '',
  options = {}
) => {
  const { startValue = 0, formatter = Math.round } = options;
  const obj = { val: startValue };

  return gsap.to(obj, {
    val: endValue,
    duration,
    ease: 'power1.out',
    onUpdate: () => {
      if (element) {
        const formatted = formatter(obj.val);
        element.textContent = formatted + suffix;
      }
    }
  });
};

// ============================================
// PROGRESS ANIMATIONS
// ============================================

/**
 * progressRing - Animate circular progress indicator
 *
 * Animates an SVG circle using stroke-dasharray for smooth progress
 * visualization. Perfect for course completion, skill levels, etc.
 *
 * @param {SVGCircleElement} circleElement - SVG circle element
 * @param {number} progress - Progress percentage (0-100)
 * @param {number} [duration=1.5] - Animation duration in seconds
 * @param {Object} [options={}] - Additional options
 * @param {string} [options.ease='power2.inOut'] - Easing function
 * @param {number} [options.delay=0] - Animation delay
 * @param {Function} [options.onUpdate] - Update callback
 * @returns {gsap.core.Tween} GSAP tween
 *
 * @example
 * // HTML: <svg><circle r="50" ... /></svg>
 * const circle = document.querySelector('circle');
 * progressRing(circle, 75, 2);
 */
export const progressRing = (
  circleElement,
  progress,
  duration = 1.5,
  options = {}
) => {
  if (!circleElement) return null;

  const { ease = 'power2.inOut', delay = 0, onUpdate } = options;

  const radius = circleElement.r.baseVal.value;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (progress / 100) * circumference;

  // Initialize circle
  gsap.set(circleElement, {
    strokeDasharray: `${circumference} ${circumference}`,
    strokeDashoffset: circumference
  });

  // Animate to target progress
  return gsap.to(circleElement, {
    strokeDashoffset: offset,
    duration,
    ease,
    delay,
    onUpdate
  });
};

// Legacy name support
export const progressRingAnimation = progressRing;

/**
 * Stagger Fade In - Animate elements in sequence
 * @param {string} selector - CSS selector
 * @param {Object} options - Animation options
 */
export const staggerFadeIn = (selector, options = {}) => {
  return gsap.from(selector, {
    opacity: 0,
    y: 30,
    duration: 0.6,
    stagger: 0.1,
    ease: 'power2.out',
    ...options
  });
};

/**
 * Parallax Effect - Create depth with scroll
 * @param {string} selector - CSS selector for element
 * @param {number} speed - Parallax speed multiplier (0.5 = slower, 1.5 = faster)
 */
export const parallaxEffect = (selector, speed = 0.7) => {
  return gsap.to(selector, {
    y: (i, target) => (1 - speed) * ScrollTrigger.maxScroll(window),
    ease: 'none',
    scrollTrigger: {
      start: 0,
      end: 'max',
      invalidateOnRefresh: true,
      scrub: 0
    }
  });
};

/**
 * Horizontal Scroll - Create horizontal scrolling section
 * @param {string} containerSelector - Container element selector
 * @param {string} itemsSelector - Items selector
 */
export const horizontalScroll = (containerSelector, itemsSelector) => {
  const sections = gsap.utils.toArray(itemsSelector);

  if (sections.length === 0) return null;

  return gsap.to(sections, {
    xPercent: -100 * (sections.length - 1),
    ease: 'none',
    scrollTrigger: {
      trigger: containerSelector,
      pin: true,
      scrub: 1,
      snap: 1 / (sections.length - 1),
      end: () =>
        '+=' + document.querySelector(containerSelector).offsetWidth
    }
  });
};

/**
 * Card Flip Animation - Flip card on interaction
 * @param {HTMLElement} card - Card element
 * @param {boolean} isFlipped - Flip state
 */
export const cardFlip = (card, isFlipped) => {
  return gsap.to(card, {
    rotationY: isFlipped ? 180 : 0,
    duration: 0.6,
    ease: 'power2.inOut'
  });
};

/**
 * Achievement Unlock - Celebration animation for achievements
 * @param {HTMLElement} element - Achievement element
 * @param {Function} onComplete - Callback after animation
 */
export const achievementUnlock = (element, onComplete) => {
  const tl = gsap.timeline({ onComplete });

  tl.from(element, {
    scale: 0,
    rotation: -180,
    duration: 0.6,
    ease: 'back.out(2)'
  })
    .from(
      element.querySelector('.icon'),
      {
        scale: 0,
        opacity: 0,
        duration: 0.4,
        ease: 'back.out(3)'
      },
      '-=0.3'
    )
    .from(
      element.querySelector('.confetti'),
      {
        scale: 0,
        opacity: 0,
        stagger: 0.02,
        duration: 0.5
      },
      '-=0.3'
    );

  return tl;
};

/**
 * Shake Animation - Error feedback animation
 * @param {HTMLElement} element - Element to shake
 */
export const shakeAnimation = (element) => {
  return gsap.to(element, {
    x: [-10, 10, -10, 10, 0],
    duration: 0.4,
    ease: 'power1.inOut'
  });
};

/**
 * Pulse Animation - Draw attention to element
 * @param {HTMLElement} element - Element to pulse
 * @param {number} repeat - Number of times to repeat (-1 for infinite)
 */
export const pulseAnimation = (element, repeat = 2) => {
  return gsap.to(element, {
    scale: [1, 1.05, 1],
    duration: 0.6,
    repeat,
    ease: 'power1.inOut'
  });
};

/**
 * Loading Skeleton Shimmer
 * @param {string} selector - Skeleton element selector
 */
export const skeletonShimmer = (selector) => {
  return gsap.to(selector, {
    backgroundPosition: '200% 0',
    duration: 1.5,
    repeat: -1,
    ease: 'none'
  });
};

/**
 * Timeline Sequence - Create complex animation sequences
 * @param {Array} animations - Array of {target, props, position} objects
 */
export const timelineSequence = (animations) => {
  const tl = gsap.timeline({
    defaults: {
      ease: 'power3.out',
      duration: 0.7
    }
  });

  animations.forEach(({ target, props, position = '>' }) => {
    tl.from(target, props, position);
  });

  return tl;
};

/**
 * Scroll Progress Bar
 * @param {HTMLElement} progressBar - Progress bar element
 */
export const scrollProgressBar = (progressBar) => {
  return gsap.to(progressBar, {
    scaleX: 1,
    ease: 'none',
    scrollTrigger: {
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.3
    }
  });
};

/**
 * Fade In Up on Scroll - Common pattern for content reveals
 * @param {string} selector - Element selector
 * @param {Object} options - Custom options
 */
export const fadeInUpOnScroll = (selector, options = {}) => {
  return gsap.from(selector, {
    opacity: 0,
    y: 50,
    duration: 0.8,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: selector,
      ...scrollTriggerDefaults,
      ...options
    }
  });
};

// ============================================
// LIFECYCLE & UTILITIES
// ============================================

/**
 * cleanupScrollTriggers - Kill all ScrollTriggers
 *
 * IMPORTANT: Always call this in React's useEffect cleanup to prevent
 * memory leaks and stale triggers.
 *
 * @example
 * useEffect(() => {
 *   const animation = fadeInUpOnScroll('.element');
 *   return () => cleanupScrollTriggers();
 * }, []);
 */
export const cleanupScrollTriggers = () => {
  ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
};

/**
 * refreshScrollTriggers - Recalculate all trigger positions
 *
 * Call this after dynamic content changes, window resize, or
 * when element positions have changed.
 */
export const refreshScrollTriggers = () => {
  ScrollTrigger.refresh();
};

/**
 * responsiveAnimation - Create responsive animation breakpoints
 *
 * Uses ScrollTrigger.matchMedia() to run different animations based
 * on screen size or other media queries.
 *
 * @param {Object} queries - Media queries with animation functions
 * @returns {gsap.core.Context} GSAP context
 *
 * @example
 * responsiveAnimation({
 *   "(min-width: 768px)": () => {
 *     gsap.to('.element', { x: 100 });
 *   },
 *   "(max-width: 767px)": () => {
 *     gsap.to('.element', { y: 100 });
 *   }
 * });
 */
export const responsiveAnimation = (queries) => {
  return ScrollTrigger.matchMedia(queries);
};

/**
 * killAnimation - Kill a specific animation or timeline
 *
 * @param {gsap.core.Animation} animation - GSAP animation instance
 */
export const killAnimation = (animation) => {
  if (animation) {
    animation.kill();
  }
};

/**
 * createScrollContext - Create a scoped animation context
 *
 * Useful for component-level animations that need to be cleaned up together.
 * Works great with React components.
 *
 * @returns {gsap.core.Context} GSAP context
 *
 * @example
 * useEffect(() => {
 *   const ctx = createScrollContext();
 *   ctx.add(() => {
 *     gsap.from('.item', { opacity: 0, y: 50 });
 *     ScrollTrigger.create({ ... });
 *   });
 *   return () => ctx.revert(); // Cleanup
 * }, []);
 */
export const createScrollContext = () => {
  return gsap.context(() => {});
};

// ============================================
// DEFAULT EXPORT
// ============================================

/**
 * Default export with all animation utilities
 */
export default {
  // Constants
  EASING,
  scrollTriggerDefaults,

  // Batch animations
  batchScrollTrigger,

  // Text animations
  textReveal,

  // Number animations
  counterAnimation,

  // Progress animations
  progressRing,
  progressRingAnimation,

  // Scroll effects
  staggerFadeIn,
  parallaxEffect,
  horizontalScroll,
  fadeInUpOnScroll,
  scrollProgressBar,

  // Interactive animations
  cardFlip,
  achievementUnlock,
  shakeAnimation,
  pulseAnimation,

  // Loading effects
  skeletonShimmer,

  // Utilities
  timelineSequence,
  responsiveAnimation,
  cleanupScrollTriggers,
  refreshScrollTriggers,
  killAnimation,
  createScrollContext
};
