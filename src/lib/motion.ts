import type { Transition, Variants } from "framer-motion";

/**
 * Editorial deceleration curve tuned for calm, intentional studio motion
 * (zero cartoon overshoot or spring wobble).
 */
export const STUDIO_EASE: readonly [number, number, number, number] = [0.22, 1, 0.36, 1];

export const STUDIO_TRANSITION: Transition = {
  duration: 0.72,
  ease: STUDIO_EASE,
};

export const STUDIO_FAST: Transition = {
  duration: 0.4,
  ease: STUDIO_EASE,
};

export const STUDIO_VIEWPORT = {
  once: true,
  amount: 0.16,
} as const;

export const fadeUpVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 22,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.72,
      ease: STUDIO_EASE,
    },
  },
};

export const lineMaskVariants: Variants = {
  hidden: {
    y: "105%",
    opacity: 0,
  },
  visible: {
    y: "0%",
    opacity: 1,
    transition: {
      duration: 0.85,
      ease: STUDIO_EASE,
    },
  },
};

export function createStaggerVariants(stagger = 0.08, delayChildren = 0.05): Variants {
  return {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: stagger,
        delayChildren,
      },
    },
  };
}
