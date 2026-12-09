"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FileText, Menu, Search, X } from "lucide-react";
import { COMMAND_PALETTE_OPEN_EVENT } from "@/components/interactions/CommandPalette";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import {
  assets,
  primaryNavLinks,
  profile,
  secondaryNavLinks,
} from "@/content";
import { cn } from "@/lib/utils";

/**
 * Sticky editorial header with scroll-aware surface polish, quick command-palette trigger,
 * active-route highlighting, and accessible mobile drawer.
 */
export function SiteHeader() {
  const pathname = usePathname();
  const [openPathname, setOpenPathname] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const mobileOpen = openPathname === pathname;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenPathname(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

  const isRouteActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const openCommandPalette = () => {
    window.dispatchEvent(new CustomEvent(COMMAND_PALETTE_OPEN_EVENT));
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b transition-colors duration-200 backdrop-blur-md",
        scrolled
          ? "border-border-strong bg-surface/90 shadow-2xs"
          : "border-border bg-background/85"
      )}
    >
      <div className="mx-auto flex h-[72px] max-w-[1240px] items-center justify-between gap-2 px-4 sm:gap-4 sm:px-8 lg:px-12">
        <Link
          href="/"
          className="group inline-flex min-w-0 items-center gap-2.5 rounded-lg py-1 sm:gap-3"
          aria-label={`${profile.name} Home`}
        >
          <Image
            src={assets.brandEmblem}
            alt={`${profile.name} geometric orbital emblem`}
            width={34}
            height={34}
            priority
            className="rounded-lg transition-transform duration-200 group-hover:scale-105"
          />
          <div className="flex flex-col leading-tight">
            <span className="font-display text-sm font-semibold tracking-tight text-primary uppercase sm:text-base">
              {profile.name}
            </span>
            <span className="hidden text-[11px] font-medium text-ink-subtle sm:block">
              {profile.tagline}
            </span>
          </div>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {primaryNavLinks.map((item) => {
            const active = isRouteActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  active
                    ? "bg-primary/5 text-accent"
                    : "text-ink-muted hover:bg-primary/5 hover:text-primary"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <ThemeToggle />

          <button
            type="button"
            onClick={openCommandPalette}
            aria-label="Open quick navigation command palette"
            aria-keyshortcuts="Control+K Meta+K"
            className="hidden h-9 cursor-pointer items-center gap-2 rounded-lg border border-border-strong bg-surface px-2.5 text-xs font-medium text-ink-muted transition-colors hover:border-primary hover:text-primary min-[370px]:inline-flex"
          >
            <Search className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden xl:inline">Search</span>
            <kbd className="hidden rounded border border-border bg-background px-1.5 py-0.5 font-sans text-[10px] font-semibold text-ink-subtle sm:inline">
              Ctrl K
            </kbd>
          </button>

          <Link
            href="/education"
            className={cn(
              "hidden rounded-lg px-3 py-2 text-sm font-medium transition-colors md:inline-flex",
              isRouteActive("/education")
                ? "bg-primary/5 text-accent"
                : "text-ink-muted hover:bg-primary/5 hover:text-primary"
            )}
          >
            Education
          </Link>

          <Link
            href="/resume"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-primary px-2.5 text-xs font-medium text-on-primary transition-colors hover:bg-primary-hover sm:px-3.5 sm:text-sm"
          >
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Resume</span>
          </Link>

          <button
            type="button"
            onClick={() =>
              setOpenPathname((prev) => (prev === pathname ? null : pathname))
            }
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border-strong bg-surface text-primary transition-colors hover:border-primary lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="border-t border-border bg-surface lg:hidden"
        >
          <nav
            aria-label="Mobile navigation"
            className="mx-auto flex max-w-[1240px] flex-col gap-1 px-5 py-4 sm:px-8"
          >
            {[...primaryNavLinks, ...secondaryNavLinks].map((item) => {
              const active = isRouteActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpenPathname(null)}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors",
                    active
                      ? "bg-accent/10 text-accent"
                      : "text-primary hover:bg-background"
                  )}
                >
                  <span>{item.label}</span>
                  {active && (
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                  )}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
