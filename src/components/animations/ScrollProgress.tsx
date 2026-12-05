"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";

/**
 * Slim electric-blue scroll progress bar fixed to the top viewport edge without layout shift.
 */
export function ScrollProgress() {
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  if (reducedMotion) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX: smoothProgress }}
      className="pointer-events-none fixed top-0 right-0 left-0 z-50 h-[2px] origin-left bg-accent"
    />
  );
}

