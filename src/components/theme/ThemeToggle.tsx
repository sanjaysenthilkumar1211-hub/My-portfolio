"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/theme/ThemeProvider";
import { cn } from "@/lib/utils";

interface ThemeToggleProps {
  compact?: boolean;
  className?: string;
}

/**
 * Accessible switch toggling the entire portfolio between Light and Dark themes.
 */
export function ThemeToggle({ compact = false, className }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={toggleTheme}
      data-testid="theme-toggle"
      className={cn(
        "inline-flex h-9 cursor-pointer items-center gap-2 rounded-lg border border-border-strong bg-surface px-2.5 text-xs font-medium text-primary transition-colors hover:border-primary",
        className
      )}
    >
      <span
        aria-hidden="true"
        className="relative inline-flex h-4.5 w-8 items-center rounded-full bg-surface-muted p-0.5 transition-colors"
      >
        <span
          className={cn(
            "flex h-3.5 w-3.5 items-center justify-center rounded-full bg-primary text-on-primary shadow-2xs transition-transform duration-200",
            isDark ? "translate-x-3.5" : "translate-x-0"
          )}
        >
          {isDark ? (
            <Moon className="h-2.5 w-2.5" aria-hidden="true" />
          ) : (
            <Sun className="h-2.5 w-2.5" aria-hidden="true" />
          )}
        </span>
      </span>

      {!compact && (
        <span className="hidden xl:inline">{isDark ? "Dark" : "Light"}</span>
      )}
    </button>
  );
}
