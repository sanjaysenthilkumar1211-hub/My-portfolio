import type { ReactNode } from "react";
import { PageMotion } from "@/components/animations/PageMotion";

interface PageTransitionWrapperProps {
  children: ReactNode;
  className?: string;
}

/**
 * Route-level entrance wrapper backed by Motion with reduced-motion fallback.
 */
export function PageTransitionWrapper({
  children,
  className,
}: PageTransitionWrapperProps) {
  return <PageMotion className={className}>{children}</PageMotion>;
}
