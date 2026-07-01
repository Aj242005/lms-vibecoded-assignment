/**
 * Custom Animation Hooks
 *
 * Production-ready React hooks for animations, respecting user preferences
 * and providing smooth, accessible interactions.
 *
 * @module hooks
 */

import { useState, useEffect, useRef, useCallback } from 'react';
import { useMotionValue, useSpring, useTransform } from 'framer-motion';

// ============================================
// ACCESSIBILITY & USER PREFERENCES
// ============================================

/**
 * useReducedMotion - Respects user's prefers-reduced-motion setting
 *
 * Checks the user's system preference for reduced motion and updates
 * when the preference changes. Use this to disable or simplify animations
 * for users with vestibular disorders or motion sensitivity.
 *
 * @returns {boolean} True if user prefers reduced motion
 *
 * @example
 * const prefersReducedMotion = useReducedMotion();
 * const animationProps = prefersReducedMotion
 *   ? { animate: { opacity: 1 } }
 *   : { animate: { opacity: 1, y: 0 } };
 */
export const useReducedMotion = () => {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => {
    // Initialize with current preference
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    return mediaQuery.matches;
  });

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const handleChange = (event) => {
      setPrefersReducedMotion(event.matches);
    };

    // Modern browsers support addEventListener
    mediaQuery.addEventListener('change', handleChange);

    return () => {
      mediaQuery.removeEventListener('change', handleChange);
    };
  }, []);

  return prefersReducedMotion;
};

// ============================================
// ANIMATED COUNTERS
// ============================================

/**
 * useCountUp - Animated number counter with easing
 *
 * Smoothly animates a number from 0 to target value using requestAnimationFrame
 * for 60fps performance. Supports decimal values and custom easing.
 *
 * @param {number} target - Target number to count up to
 * @param {number} [duration=2000] - Animation duration in milliseconds
 * @param {number} [delay=0] - Delay before starting animation (ms)
 * @param {Object} [options] - Additional options
 * @param {number} [options.decimals=0] - Number of decimal places
 * @param {Function} [options.easing] - Custom easing function (progress => eased)
 * @returns {number} Current count value
 *
 * @example
 * const count = useCountUp(1250, 2000, 0, { decimals: 0 });
 * return <div>{count}</div>;
 *
 * @example
 * // With custom easing
 * const count = useCountUp(100, 1500, 0, {
 *   decimals: 1,
 *   easing: (t) => t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t
 * });
 */
export const useCountUp = (target, duration = 2000, delay = 0, options = {}) => {
  const { decimals = 0, easing } = options;
  const [count, setCount] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    // Skip animation if user prefers reduced motion
    if (prefersReducedMotion) {
      setCount(target);
      return;
    }

    let timeoutId;
    let rafId;

    const startAnimation = () => {
      const startTime = Date.now();
      const endTime = startTime + duration;

      const updateCount = () => {
        const now = Date.now();
        const progress = Math.min((now - startTime) / duration, 1);

        // Apply easing function
        const easingFn = easing || ((t) => 1 - Math.pow(1 - t, 3)); // Default: ease-out cubic
        const easedProgress = easingFn(progress);
        const currentCount = easedProgress * target;

        // Round to specified decimal places
        const roundedCount = decimals > 0
          ? Math.round(currentCount * Math.pow(10, decimals)) / Math.pow(10, decimals)
          : Math.floor(currentCount);

        setCount(roundedCount);

        if (progress < 1) {
          rafId = requestAnimationFrame(updateCount);
        } else {
          setCount(target); // Ensure we hit exact target
        }
      };

      rafId = requestAnimationFrame(updateCount);
    };

    if (delay > 0) {
      timeoutId = setTimeout(startAnimation, delay);
    } else {
      startAnimation();
    }

    return () => {
      if (timeoutId) clearTimeout(timeoutId);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [target, duration, delay, decimals, easing, prefersReducedMotion]);

  return count;
};

// ============================================
// 3D EFFECTS
// ============================================

/**
 * use3DTilt - Mouse-based 3D tilt effect for interactive cards
 *
 * Creates a smooth 3D tilt effect that follows the mouse position.
 * Perfect for hero cards, course cards, and interactive panels.
 * Automatically disables for users with reduced motion preference.
 *
 * @param {Object} [options] - Configuration options
 * @param {number} [options.maxRotation=15] - Maximum rotation in degrees
 * @param {number} [options.stiffness=300] - Spring stiffness
 * @param {number} [options.damping=25] - Spring damping
 * @returns {Object} Props to spread on the target element
 *
 * @example
 * function Card() {
 *   const tiltProps = use3DTilt({ maxRotation: 10 });
 *   return (
 *     <motion.div {...tiltProps} style={{ ...tiltProps.style }}>
 *       Card Content
 *     </motion.div>
 *   );
 * }
 */
export const use3DTilt = (options = {}) => {
  const {
    maxRotation = 15,
    stiffness = 300,
    damping = 25
  } = options;

  const prefersReducedMotion = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Transform mouse position to rotation angles
  const rotateX = useSpring(
    useTransform(y, [-0.5, 0.5], [maxRotation, -maxRotation]),
    { stiffness, damping }
  );

  const rotateY = useSpring(
    useTransform(x, [-0.5, 0.5], [-maxRotation, maxRotation]),
    { stiffness, damping }
  );

  const handleMouseMove = useCallback((event) => {
    if (prefersReducedMotion) return;

    const rect = event.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    // Normalize to -0.5 to 0.5 range
    const normalizedX = (event.clientX - centerX) / rect.width;
    const normalizedY = (event.clientY - centerY) / rect.height;

    x.set(normalizedX);
    y.set(normalizedY);
  }, [x, y, prefersReducedMotion]);

  const handleMouseLeave = useCallback(() => {
    x.set(0);
    y.set(0);
  }, [x, y]);

  // Return disabled state for reduced motion users
  if (prefersReducedMotion) {
    return {
      style: {},
      onMouseMove: undefined,
      onMouseLeave: undefined
    };
  }

  return {
    style: {
      rotateX,
      rotateY,
      transformStyle: 'preserve-3d',
      transformPerspective: 1000
    },
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave
  };
};

// ============================================
// SCROLL TRACKING
// ============================================

/**
 * useScrollProgress - Track scroll progress of an element or page
 *
 * Returns a value between 0 and 1 representing how much of an element
 * is visible in the viewport, or page scroll progress if no ref provided.
 *
 * @param {RefObject} [ref] - Optional React ref to the element to track
 * @returns {number} Progress value between 0 and 1
 *
 * @example
 * // Track element visibility
 * const elementRef = useRef(null);
 * const progress = useScrollProgress(elementRef);
 *
 * // Track page scroll
 * const pageProgress = useScrollProgress();
 */
export const useScrollProgress = (ref) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      if (ref?.current) {
        // Element scroll progress
        const element = ref.current;
        const rect = element.getBoundingClientRect();
        const windowHeight = window.innerHeight;

        // Calculate how much of the element is visible
        const visibleHeight = Math.min(rect.bottom, windowHeight) - Math.max(rect.top, 0);
        const totalHeight = rect.height;
        const scrollProgress = Math.max(0, Math.min(1, visibleHeight / totalHeight));

        setProgress(scrollProgress);
      } else {
        // Page scroll progress
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pageProgress = scrollHeight > 0 ? scrollTop / scrollHeight : 0;

        setProgress(Math.max(0, Math.min(1, pageProgress)));
      }
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);

    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, [ref]);

  return progress;
};

// ============================================
// VIEWPORT DETECTION
// ============================================

/**
 * useIntersectionObserver - Detect when element enters viewport
 *
 * Efficiently tracks when an element enters/exits the viewport using
 * IntersectionObserver API. Great for triggering animations on scroll.
 *
 * @param {RefObject} ref - React ref to the element
 * @param {Object} [options] - IntersectionObserver options
 * @param {number} [options.threshold=0.1] - Visibility threshold (0-1)
 * @param {string} [options.rootMargin='0px'] - Margin around root
 * @param {boolean} [options.triggerOnce=false] - Only trigger once
 * @returns {Object} { isIntersecting, hasIntersected, entry }
 *
 * @example
 * const ref = useRef(null);
 * const { isIntersecting, hasIntersected } = useIntersectionObserver(ref, {
 *   threshold: 0.5,
 *   triggerOnce: true
 * });
 */
export const useIntersectionObserver = (ref, options = {}) => {
  const {
    threshold = 0.1,
    rootMargin = '0px',
    triggerOnce = false,
    ...restOptions
  } = options;

  const [isIntersecting, setIsIntersecting] = useState(false);
  const [hasIntersected, setHasIntersected] = useState(false);
  const [entry, setEntry] = useState(null);

  useEffect(() => {
    if (!ref.current) return;
    if (triggerOnce && hasIntersected) return;

    const observer = new IntersectionObserver(
      ([observerEntry]) => {
        setEntry(observerEntry);
        setIsIntersecting(observerEntry.isIntersecting);

        if (observerEntry.isIntersecting && !hasIntersected) {
          setHasIntersected(true);
        }
      },
      {
        threshold,
        rootMargin,
        ...restOptions
      }
    );

    observer.observe(ref.current);

    return () => observer.disconnect();
  }, [ref, threshold, rootMargin, hasIntersected, triggerOnce, restOptions]);

  return { isIntersecting, hasIntersected, entry };
};

/**
 * useDebounce - Debounce a value
 * @param {any} value - Value to debounce
 * @param {number} delay - Delay in milliseconds (default: 300ms)
 */
export const useDebounce = (value, delay = 300) => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(handler);
  }, [value, delay]);

  return debouncedValue;
};

/**
 * useHover - Track hover state
 */
export const useHover = () => {
  const [isHovered, setIsHovered] = useState(false);
  const ref = useRef(null);

  const handleMouseEnter = () => setIsHovered(true);
  const handleMouseLeave = () => setIsHovered(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    node.addEventListener('mouseenter', handleMouseEnter);
    node.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      node.removeEventListener('mouseenter', handleMouseEnter);
      node.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return [ref, isHovered];
};

/**
 * useMediaQuery - Track media query matches
 * @param {string} query - Media query string
 */
export const useMediaQuery = (query) => {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia(query);
    setMatches(mediaQuery.matches);

    const handleChange = (event) => {
      setMatches(event.matches);
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [query]);

  return matches;
};

/**
 * useAnimationFrame - Run function on every animation frame
 * @param {Function} callback - Function to run on each frame
 */
export const useAnimationFrame = (callback) => {
  const requestRef = useRef();
  const previousTimeRef = useRef();

  useEffect(() => {
    const animate = (time) => {
      if (previousTimeRef.current !== undefined) {
        const deltaTime = time - previousTimeRef.current;
        callback(deltaTime);
      }
      previousTimeRef.current = time;
      requestRef.current = requestAnimationFrame(animate);
    };

    requestRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(requestRef.current);
  }, [callback]);
};
