# Animation Utilities Library

Production-ready animation utilities for the LMS application, featuring Framer Motion variants, custom React hooks, and GSAP helpers.

## Files Created

### 1. `animations.js` - Framer Motion Variants
Reusable animation presets and configurations for Framer Motion.

**Key Exports:**
- **Spring Configs**: `springConfig.gentle`, `springConfig.bouncy`, `springConfig.snappy`, `springConfig.smooth`, `springConfig.stiff`
- **Fade Animations**: `fadeIn`, `fadeInUp`, `fadeInDown`
- **Scale Animations**: `scaleIn`, `scaleUp`
- **Slide Animations**: `slideInLeft`, `slideInRight`
- **Stagger**: `staggerContainer()`, `staggerItem`
- **Special Effects**: `cardHover`, `shimmer`, `pulse`, `float`
- **Page Transitions**: `pageTransition`, `modalVariants`, `backdropVariants`
- **Utilities**: `withDelay()`, `createStaggerDelays()`, `combineVariants()`

### 2. `hooks.js` - Custom Animation Hooks
React hooks for animations with accessibility support.

**Key Exports:**
- `useReducedMotion()` - Respects prefers-reduced-motion setting
- `useScrollProgress(ref)` - Track scroll position (element or page)
- `useCountUp(target, duration, delay, options)` - Animated number counter
- `use3DTilt(options)` - Mouse-based 3D tilt effect
- `useIntersectionObserver(ref, options)` - Viewport detection
- `useDebounce(value, delay)` - Debounce values
- `useHover()` - Track hover state
- `useMediaQuery(query)` - Responsive hooks
- `useAnimationFrame(callback)` - RAF hook

### 3. `gsapAnimations.js` - GSAP Utilities
Helper functions for complex GSAP animations and scroll effects.

**Key Exports:**
- **Constants**: `EASING`, `scrollTriggerDefaults`
- **Text**: `textReveal()` - Character/word/line reveal animation
- **Progress**: `progressRing()` - Circular progress animation
- **Counters**: `counterAnimation()` - Number counting with formatting
- **Batch**: `batchScrollTrigger()` - Efficient multi-element animations
- **Scroll Effects**: `parallaxEffect()`, `horizontalScroll()`, `fadeInUpOnScroll()`
- **Interactive**: `cardFlip()`, `achievementUnlock()`, `shakeAnimation()`, `pulseAnimation()`
- **Utilities**: `cleanupScrollTriggers()`, `refreshScrollTriggers()`, `responsiveAnimation()`, `createScrollContext()`

### 4. `index.js` - Barrel Export
Central export point for clean imports.

```javascript
// Import individual utilities
import { fadeInUp, useCountUp, textReveal } from '@/utils';

// Or import by category
import { animations, hooks, gsap } from '@/utils';
```

## Quick Start

### Example 1: Animated Card with Framer Motion

```jsx
import { motion } from 'framer-motion';
import { fadeInUp, cardHover } from '@/utils/animations';

function CourseCard({ course }) {
  return (
    <motion.div
      variants={fadeInUp}
      initial="hidden"
      animate="visible"
      whileHover="hover"
    >
      <h3>{course.title}</h3>
      <p>{course.description}</p>
    </motion.div>
  );
}
```

### Example 2: Animated Counter Hook

```jsx
import { useCountUp } from '@/utils/hooks';

function StatsDisplay({ enrollments }) {
  const count = useCountUp(enrollments, 2000);
  return <h2>{count.toLocaleString()} Students</h2>;
}
```

### Example 3: GSAP Text Reveal

```jsx
import { useEffect, useRef } from 'react';
import { textReveal, cleanupScrollTriggers } from '@/utils/gsapAnimations';

function HeroTitle() {
  const titleRef = useRef(null);

  useEffect(() => {
    textReveal(titleRef.current, {
      type: 'chars',
      stagger: 0.05
    });
    return () => cleanupScrollTriggers();
  }, []);

  return <h1 ref={titleRef}>Welcome to LogicMojo</h1>;
}
```

### Example 4: Accessible Animations

```jsx
import { motion } from 'framer-motion';
import { useReducedMotion } from '@/utils/hooks';

function AccessibleCard() {
  const prefersReducedMotion = useReducedMotion();
  
  const animation = prefersReducedMotion
    ? { opacity: 1 }
    : { opacity: 1, y: 0, scale: 1 };

  return <motion.div animate={animation}>Content</motion.div>;
}
```

## Best Practices

1. **Always cleanup GSAP animations** in React useEffect cleanup
2. **Respect user preferences** with `useReducedMotion()`
3. **Use intersection observer** for performance-optimized scroll animations
4. **Batch similar animations** with `batchScrollTrigger()`
5. **Test on mobile devices** - reduce complexity if needed
6. **Use appropriate tools**: Framer Motion for UI, GSAP for complex sequences

## Dependencies

Required packages (already installed):
- `framer-motion` (^11.0.5)
- `gsap` (^3.12.5)
- `react` (^18.2.0)

## File Sizes

- `animations.js`: ~11 KB (30+ animation variants)
- `hooks.js`: ~13 KB (9 custom hooks)
- `gsapAnimations.js`: ~16 KB (20+ helper functions)
- `index.js`: ~850 B (barrel exports)

## Documentation

See `USAGE_EXAMPLES.md` for comprehensive usage examples and patterns.

## Support

All utilities are:
- Production-ready
- Well-documented with JSDoc
- Accessibility-compliant
- Performance-optimized
- TypeScript-friendly (with JSDoc types)

---

**Created for LogicMojo LMS** - Modern, performant, accessible animations
