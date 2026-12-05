import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionContainerProps {
  id?: string;
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  divider?: boolean;
  spacing?: "tight" | "default" | "spacious";
}

const spacingClasses: Record<NonNullable<SectionContainerProps["spacing"]>, string> = {
  tight: "py-10 sm:py-14",
  default: "py-14 sm:py-20 lg:py-24",
  spacious: "py-20 sm:py-24 lg:py-32",
};

/**
 * Consistent editorial section wrapper enforcing horizontal bounds and generous whitespace.
 */
export function SectionContainer({
  id,
  children,
  className,
  innerClassName,
  divider = false,
  spacing = "default",
}: SectionContainerProps) {
  return (
    <section
      id={id}
      className={cn(
        spacingClasses[spacing],
        divider && "border-t border-border",
        className
      )}
    >
      <div className={cn("mx-auto w-full max-w-[1240px] px-5 sm:px-8 lg:px-12", innerClassName)}>
        {children}
      </div>
    </section>
  );
}

