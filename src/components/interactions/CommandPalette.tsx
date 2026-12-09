"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Command, Search, X } from "lucide-react";
import { allNavRoutes } from "@/content";
import { cn } from "@/lib/utils";

export const COMMAND_PALETTE_OPEN_EVENT = "sanjay-command-palette-open";

function isEditableElement(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return (
    tag === "INPUT" ||
    tag === "TEXTAREA" ||
    tag === "SELECT" ||
    target.isContentEditable
  );
}

/**
 * Global keyboard-accessible command palette triggered via Ctrl+K / Cmd+K or header trigger.
 */
export function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  const dialogRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const filteredRoutes = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allNavRoutes;
    return allNavRoutes.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.href.toLowerCase().includes(q) ||
        (item.description?.toLowerCase().includes(q) ?? false)
    );
  }, [query]);

  const clampedIndex =
    filteredRoutes.length === 0
      ? -1
      : Math.min(activeIndex, filteredRoutes.length - 1);

  const openPalette = () => {
    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setQuery("");
    setActiveIndex(0);
    setOpen(true);
  };

  const closePalette = () => {
    setOpen(false);
    requestAnimationFrame(() => {
      previousFocusRef.current?.focus();
    });
  };

  const navigateTo = (href: string) => {
    setOpen(false);
    router.push(href);
  };

  useEffect(() => {
    const handleGlobalKeyDown = (event: KeyboardEvent) => {
      const isModifierK =
        (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k";

      if (isModifierK) {
        if (!open && isEditableElement(event.target)) {
          return;
        }
        event.preventDefault();
        if (open) {
          closePalette();
        } else {
          openPalette();
        }
        return;
      }

      if (open && event.key === "Escape") {
        event.preventDefault();
        closePalette();
      }
    };

    const handleCustomOpen = () => {
      openPalette();
    };

    window.addEventListener("keydown", handleGlobalKeyDown);
    window.addEventListener(COMMAND_PALETTE_OPEN_EVENT, handleCustomOpen);

    return () => {
      window.removeEventListener("keydown", handleGlobalKeyDown);
      window.removeEventListener(COMMAND_PALETTE_OPEN_EVENT, handleCustomOpen);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const id = requestAnimationFrame(() => {
      inputRef.current?.focus();
    });
    return () => cancelAnimationFrame(id);
  }, [open]);

  const handleDialogKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Tab" && dialogRef.current) {
      const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
      return;
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (filteredRoutes.length > 0) {
        setActiveIndex((prev) => (prev + 1) % filteredRoutes.length);
      }
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      if (filteredRoutes.length > 0) {
        setActiveIndex((prev) => (prev - 1 + filteredRoutes.length) % filteredRoutes.length);
      }
    } else if (event.key === "Enter" && clampedIndex >= 0) {
      const target = filteredRoutes[clampedIndex];
      if (target) {
        event.preventDefault();
        navigateTo(target.href);
      }
    }
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/45 px-4 pt-16 backdrop-blur-xs sm:pt-24 dark:bg-black/70"
      onClick={(e) => {
        if (e.target === e.currentTarget) closePalette();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="Quick navigation command palette"
        onKeyDown={handleDialogKeyDown}
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-border-strong bg-surface shadow-2xl"
      >
        <div className="flex items-center gap-3 border-b border-border px-4 py-3.5">
          <Search className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Jump to a page or case study..."
            aria-label="Search portfolio destinations"
            className="w-full bg-transparent text-sm text-primary placeholder:text-secondary focus:outline-none"
          />
          <button
            type="button"
            onClick={closePalette}
            aria-label="Close command palette"
            className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-border text-ink-subtle transition-colors hover:border-primary hover:text-primary"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <ul
          role="listbox"
          aria-label="Portfolio routes"
          className="max-h-80 overflow-y-auto p-2"
        >
          {filteredRoutes.length === 0 ? (
            <li className="px-4 py-8 text-center text-sm text-ink-subtle">
              No matching routes for &ldquo;{query}&rdquo;.
            </li>
          ) : (
            filteredRoutes.map((route, idx) => {
              const isHighlighted = idx === clampedIndex;
              return (
                <li key={route.href} role="option" aria-selected={isHighlighted}>
                  <button
                    type="button"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => navigateTo(route.href)}
                    className={cn(
                      "flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition-colors",
                      isHighlighted
                        ? "bg-primary text-on-primary"
                        : "text-primary hover:bg-background"
                    )}
                  >
                    <div className="min-w-0">
                      <p className="truncate font-display text-sm font-semibold">
                        {route.label}
                      </p>
                      {route.description && (
                        <p
                          className={cn(
                            "truncate text-xs",
                            isHighlighted ? "text-on-primary/75" : "text-ink-subtle"
                          )}
                        >
                          {route.description}
                        </p>
                      )}
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <span
                        className={cn(
                          "hidden text-[11px] sm:inline",
                          isHighlighted ? "text-on-primary/75" : "text-ink-subtle"
                        )}
                      >
                        {route.href}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </div>
                  </button>
                </li>
              );
            })
          )}
        </ul>

        <div className="flex items-center justify-between border-t border-border bg-background/70 px-4 py-2.5 text-[11px] text-ink-subtle">
          <span className="inline-flex items-center gap-1.5">
            <Command className="h-3 w-3" aria-hidden="true" />
            <span>↑↓ Navigate · Enter Open · Esc Close</span>
          </span>
          <span>{allNavRoutes.length} routes</span>
        </div>
      </div>
    </div>
  );
}

