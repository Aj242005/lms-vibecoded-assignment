/**
 * Framer Motion Animation Utilities
 *
 * Reusable animation variants and spring configurations for consistent
 * animations across the LMS application.
 *
 * @module animations
 */

// ============================================
// SPRING CONFIGURATIONS
// ============================================

/**
 * Spring animation presets for different use cases
 */
export const springConfig = {
  // Gentle, natural feeling - good for page transitions
  gentle: {
    type: "spring",
    stiffness: 100,
    damping: 15,
    mass: 0.8
  },

  // Bouncy and playful - good for buttons and interactive elements
  bouncy: {
    type: "spring",
    stiffness: 400,
    damping: 10,
    mass: 0.5
  },

  // Snappy and responsive - good for micro-interactions
  snappy: {
    type: "spring",
    stiffness: 300,
    damping: 20,
    mass: 0.6
  },

  // Smooth and slow - good for large elements and sections
  smooth: {
    type: "spring",
    stiffness: 80,
    damping: 20,
    mass: 1
  },

  // Stiff - minimal bounce, quick response
  stiff: {
    type: "spring",
    stiffness: 500,
    damping: 30,
    mass: 0.5
  }
};

// Legacy naming support
export const springConfigs = springConfig;

// ============================================
// FADE ANIMATIONS
// ============================================

/**
 * Fade in from bottom with slide up
 * Common use: Cards, sections entering viewport
 */
export const fadeInUp = {
  hidden: {
    opacity: 0,
    y: 60
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1]
    }
  },
  exit: {
    opacity: 0,
    y: -60,
    transition: {
      duration: 0.4
    }
  }
};

/**
 * Fade in from top with slide down
 * Common use: Headers, navigation, notifications
 */
export const fadeInDown = {
  hidden: {
    opacity: 0,
    y: -60
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1]
    }
  },
  exit: {
    opacity: 0,
    y: 60,
    transition: {
      duration: 0.4
    }
  }
};

/**
 * Simple fade in/out without movement
 * Common use: Overlays, modals, subtle transitions
 */
export const fadeIn = {
  hidden: {
    opacity: 0
  },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.4,
      ease: "easeOut"
    }
  },
  exit: {
    opacity: 0,
    transition: {
      duration: 0.3,
      ease: "easeIn"
    }
  }
};

// ============================================
// SCALE ANIMATIONS
// ============================================

/**
 * Scale in from center (pop effect)
 * Common use: Modals, popovers, tooltips
 */
export const scaleIn = {
  hidden: {
    opacity: 0,
    scale: 0.8
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.3,
      ease: [0.22, 1, 0.36, 1]
    }
  },
  exit: {
    opacity: 0,
    scale: 0.8,
    transition: {
      duration: 0.2
    }
  }
};

/**
 * Scale up on hover/tap
 * Common use: Buttons, cards, interactive elements
 */
export const scaleUp = {
  rest: {
    scale: 1
  },
  hover: {
    scale: 1.05,
    transition: springConfig.snappy
  },
  tap: {
    scale: 0.95,
    transition: springConfig.snappy
  }
};

// ============================================
// SLIDE ANIMATIONS
// ============================================

/**
 * Slide in from left
 * Common use: Side panels, drawer menus
 */
export const slideInLeft = {
  hidden: {
    x: -100,
    opacity: 0
  },
  visible: {
    x: 0,
    opacity: 1,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1]
    }
  },
  exit: {
    x: -100,
    opacity: 0,
    transition: {
      duration: 0.3
    }
  }
};

/**
 * Slide in from right
 * Common use: Side panels, drawer menus
 */
export const slideInRight = {
  hidden: {
    x: 100,
    opacity: 0
  },
  visible: {
    x: 0,
    opacity: 1,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1]
    }
  },
  exit: {
    x: 100,
    opacity: 0,
    transition: {
      duration: 0.3
    }
  }
};

// ============================================
// STAGGER ANIMATIONS
// ============================================

/**
 * Container for staggered children animations
 * Common use: Lists, grids, multiple elements entering together
 *
 * @param {number} staggerChildren - Delay between each child (seconds)
 * @param {number} delayChildren - Initial delay before first child (seconds)
 *
 * @example
 * <motion.div variants={staggerContainer(0.1, 0.2)}>
 *   <motion.div variants={fadeInUp}>Child 1</motion.div>
 *   <motion.div variants={fadeInUp}>Child 2</motion.div>
 * </motion.div>
 */
export const staggerContainer = (staggerChildren = 0.1, delayChildren = 0) => ({
  hidden: {
    opacity: 0
  },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren,
      delayChildren,
      when: "beforeChildren"
    }
  },
  exit: {
    opacity: 0,
    transition: {
      staggerChildren: 0.05,
      staggerDirection: -1,
      when: "afterChildren"
    }
  }
});

// Stagger item variants
export const staggerItem = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: springConfig.snappy
  }
};

// ============================================
// SPECIAL EFFECTS
// ============================================

/**
 * 3D card hover effect with tilt and shadow
 * Common use: Course cards, feature cards, interactive panels
 *
 * @example
 * <motion.div
 *   variants={cardHover}
 *   initial="rest"
 *   whileHover="hover"
 *   whileTap="tap"
 * >
 *   Card Content
 * </motion.div>
 */
export const cardHover = {
  rest: {
    scale: 1,
    rotateX: 0,
    rotateY: 0,
    boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)"
  },
  hover: {
    scale: 1.02,
    boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
    transition: {
      duration: 0.3,
      ease: "easeOut"
    }
  },
  tap: {
    scale: 0.98,
    transition: {
      duration: 0.1
    }
  }
};

/**
 * Shimmer loading effect
 * Common use: Skeleton loaders, loading states
 */
export const shimmer = {
  animate: {
    backgroundPosition: ["200% 0", "-200% 0"],
    transition: {
      duration: 2,
      ease: "linear",
      repeat: Infinity
    }
  }
};

/**
 * Pulse animation
 * Common use: Notifications, attention-grabbing elements
 */
export const pulse = {
  animate: {
    scale: [1, 1.05, 1],
    opacity: [1, 0.8, 1],
    transition: {
      duration: 2,
      ease: "easeInOut",
      repeat: Infinity
    }
  }
};

/**
 * Float animation (gentle up and down)
 * Common use: Hero elements, illustrations
 */
export const float = {
  animate: {
    y: [-10, 10, -10],
    transition: {
      duration: 3,
      ease: "easeInOut",
      repeat: Infinity
    }
  }
};

// ============================================
// PAGE TRANSITIONS
// ============================================

/**
 * Page transition variants for route changes
 * Common use: React Router AnimatePresence
 */
export const pageTransition = {
  initial: {
    opacity: 0,
    y: 20
  },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: [0.22, 1, 0.36, 1]
    }
  },
  exit: {
    opacity: 0,
    y: -20,
    transition: {
      duration: 0.3
    }
  }
};

// Legacy naming
export const pageVariants = pageTransition;

// ============================================
// ADDITIONAL VARIANTS
// ============================================

// Modal/Dialog variants
export const modalVariants = {
  hidden: {
    opacity: 0,
    scale: 0.95,
    y: 20
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: springConfig.snappy
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    y: 20,
    transition: { duration: 0.2 }
  }
};

// Backdrop variants
export const backdropVariants = {
  hidden: { opacity: 0, backdropFilter: 'blur(0px)' },
  visible: {
    opacity: 1,
    backdropFilter: 'blur(8px)',
    transition: { duration: 0.3 }
  },
  exit: {
    opacity: 0,
    backdropFilter: 'blur(0px)',
    transition: { duration: 0.2 }
  }
};

// Button interaction variants
export const buttonVariants = {
  rest: { scale: 1 },
  hover: {
    scale: 1.04,
    y: -2,
    transition: springConfig.snappy
  },
  tap: {
    scale: 0.98,
    transition: { duration: 0.1 }
  }
};

// Achievement unlock animation
export const achievementUnlock = {
  initial: { scale: 0, rotate: -180, y: 100 },
  animate: {
    scale: 1,
    rotate: 0,
    y: 0,
    transition: springConfig.bouncy
  },
  exit: {
    scale: 0,
    opacity: 0,
    transition: { duration: 0.3 }
  }
};

// Progress bar animation
export const progressBarVariants = {
  initial: { scaleX: 0, transformOrigin: 'left' },
  animate: (progress) => ({
    scaleX: progress / 100,
    transition: { duration: 1, ease: 'easeOut' }
  })
};

// ============================================
// UTILITY FUNCTIONS
// ============================================

/**
 * Creates a custom delay for animations
 *
 * @param {number} delay - Delay in seconds
 * @returns {Object} Transition object with delay
 */
export const withDelay = (delay) => ({
  transition: {
    delay
  }
});

/**
 * Creates a stagger effect for a specific number of items
 *
 * @param {number} count - Number of items
 * @param {number} stagger - Stagger delay between items (seconds)
 * @returns {Array} Array of delay values
 */
export const createStaggerDelays = (count, stagger = 0.1) => {
  return Array.from({ length: count }, (_, i) => i * stagger);
};

/**
 * Combines multiple variants
 * Useful for composing animation behaviors
 *
 * @param {...Object} variants - Variant objects to combine
 * @returns {Object} Combined variants
 */
export const combineVariants = (...variants) => {
  return variants.reduce((acc, variant) => {
    Object.keys(variant).forEach(key => {
      acc[key] = { ...acc[key], ...variant[key] };
    });
    return acc;
  }, {});
};

// ============================================
// DEFAULT EXPORT
// ============================================

export default {
  // Configs
  springConfig,
  springConfigs,

  // Fade animations
  fadeInUp,
  fadeInDown,
  fadeIn,

  // Scale animations
  scaleIn,
  scaleUp,

  // Slide animations
  slideInLeft,
  slideInRight,

  // Container animations
  staggerContainer,
  staggerItem,

  // Special effects
  cardHover,
  shimmer,
  pulse,
  float,

  // Page transitions
  pageTransition,
  pageVariants,

  // Additional variants
  modalVariants,
  backdropVariants,
  buttonVariants,
  achievementUnlock,
  progressBarVariants,

  // Utilities
  withDelay,
  createStaggerDelays,
  combineVariants
};
