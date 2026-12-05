"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

interface PageMotionProps {
  children: ReactNode;
  className?: string;
}

/**
 * Controlled route entrance transition honoring prefers-reduced-motion.
 */
export function PageMotion({ children, className }: PageMotionProps) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

