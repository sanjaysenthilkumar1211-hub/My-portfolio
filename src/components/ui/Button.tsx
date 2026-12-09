import type { ButtonHTMLAttributes, ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "accent" | "secondary" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface SharedButtonStyles {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-primary text-on-primary border border-primary hover:bg-primary-hover shadow-xs",
  accent:
    "bg-accent text-white border border-accent hover:bg-accent-hover shadow-xs",
  secondary:
    "bg-surface text-primary border border-border-strong hover:border-primary hover:bg-surface-muted/50",
  ghost:
    "bg-transparent text-primary border border-transparent hover:bg-primary/5",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-9 px-3.5 text-xs font-medium rounded-lg gap-1.5",
  md: "h-11 px-5 text-sm font-medium rounded-xl gap-2",
  lg: "h-12 px-6 text-sm font-medium rounded-xl gap-2.5",
};

const baseButtonClasses =
  "inline-flex items-center justify-center whitespace-nowrap transition-colors duration-150 disabled:pointer-events-none disabled:opacity-50 cursor-pointer";

type ButtonProps = SharedButtonStyles & ButtonHTMLAttributes<HTMLButtonElement>;

/**
 * Reusable interactive button following the portfolio's editorial design tokens.
 */
export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(baseButtonClasses, variantClasses[variant], sizeClasses[size], className)}
      {...props}
    >
      {children}
    </button>
  );
}

interface ButtonLinkProps extends SharedButtonStyles {
  href: string;
  external?: boolean;
  ariaLabel?: string;
}

/**
 * Reusable navigation/anchor button styled identically to Button.
 */
export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  className,
  children,
  external = false,
  ariaLabel,
}: ButtonLinkProps) {
  const classes = cn(baseButtonClasses, variantClasses[variant], sizeClasses[size], className);

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ariaLabel}
        className={classes}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} aria-label={ariaLabel} className={classes}>
      {children}
    </Link>
  );
}

