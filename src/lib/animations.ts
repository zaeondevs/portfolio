/* ============================================================
   ANIMATION PRESETS — Reusable Framer Motion variants
   Respects prefers-reduced-motion via useReducedMotion hook
   ============================================================ */

import { type Variants } from "framer-motion";

export const MOTION = {
  springSnappy: { type: "spring", stiffness: 320, damping: 24, mass: 0.9 },
  springSmooth: { type: "spring", stiffness: 210, damping: 28, mass: 1 },
  easeCinematic: [0.22, 1, 0.36, 1] as const,
  durationFast: 0.36,
  durationBase: 0.55,
  durationSlow: 0.82,
} as const;

/* Fade up — standard section entrance */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

/* Fade in — no vertical movement */
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.4, ease: "easeOut" },
  },
};

/* Stagger container — wraps children that animate in sequence */
export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

/* Stagger item — used inside staggerContainer */
export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

/* Slide in from left */
export const slideLeft: Variants = {
  hidden: { opacity: 0, x: -32 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

/* Slide in from right */
export const slideRight: Variants = {
  hidden: { opacity: 0, x: 32 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

/* Scale in — for cards and badges */
export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.94 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
  },
};

/* Page transition variants */
export const pageVariants: Variants = {
  initial: { opacity: 0, y: 12 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: { duration: 0.25, ease: "easeIn" },
  },
};

/* Cinematic scene-cut transitions */
export const sceneCutContainer: Variants = {
  hidden: {
    opacity: 0,
    filter: "blur(12px)",
    scale: 0.985,
  },
  visible: {
    opacity: 1,
    filter: "blur(0px)",
    scale: 1,
    transition: {
      duration: MOTION.durationSlow,
      ease: MOTION.easeCinematic,
      staggerChildren: 0.07,
      delayChildren: 0.1,
    },
  },
};

export const sceneCutItem: Variants = {
  hidden: {
    opacity: 0,
    y: 22,
    filter: "blur(8px)",
    scale: 0.985,
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    scale: 1,
    transition: {
      duration: MOTION.durationBase,
      ease: MOTION.easeCinematic,
    },
  },
};

/* Timeline line draw animation */
export const drawLine: Variants = {
  hidden: { scaleY: 0, originY: 0 },
  visible: {
    scaleY: 1,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

/* Dot pop — timeline dots */
export const dotPop: Variants = {
  hidden: { scale: 0, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: { type: "spring", stiffness: 400, damping: 20 },
  },
};

/* Dot bounce sequence for timeline markers */
export const dotBounce: Variants = {
  hidden: { scale: 0, opacity: 0 },
  visible: {
    scale: [0, 1.3, 1],
    opacity: 1,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

/* Nested highlight list stagger */
export const nestedListContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: 0.18,
      staggerChildren: 0.06,
    },
  },
};

export const nestedListItem: Variants = {
  hidden: { opacity: 0, x: -12 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.3, ease: "easeOut" },
  },
};

/* Scale bounce used in stats */
export const bounceIn: Variants = {
  hidden: { opacity: 0, scale: 0.5 },
  visible: {
    opacity: 1,
    scale: [0.5, 1.08, 1],
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

/* Reduced motion fallback — flat, instant */
export const reducedMotionVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0 } },
};

/* Viewport config — trigger when element approaches viewport */
export const viewportConfig = {
  once: true,
} as const;
