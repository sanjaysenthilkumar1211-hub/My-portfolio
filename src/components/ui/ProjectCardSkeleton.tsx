import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface ProjectCardSkeletonProps {
  index?: string;
  category?: string;
  title?: string;
  summary?: string;
  href?: string;
  imageSrc?: string;
  imageAlt?: string;
  statusLabel?: string;
  tags?: readonly string[];
  isLoading?: boolean;
  className?: string;
}

/**
 * Editorial project card used in Phase 01–02 foundations and loading skeletons.
 * Labels conceptual renders transparently so they are never mistaken for real screenshots.
 */
export function ProjectCardSkeleton({
  index = "01",
  category,
  title,
  summary,
  href,
  imageSrc,
  imageAlt,
  statusLabel,
  tags = [],
  isLoading = false,
  className,
}: ProjectCardSkeletonProps) {
  if (isLoading || !title || !href) {
    return (
      <div
        aria-hidden="true"
        className={cn(
          "editorial-card flex flex-col overflow-hidden rounded-2xl p-5 sm:p-6",
          className
        )}
      >
        <div className="mb-5 aspect-[16/9] w-full animate-pulse rounded-xl bg-surface-muted" />
        <div className="mb-3 h-3 w-28 animate-pulse rounded bg-surface-muted" />
        <div className="mb-3 h-6 w-3/4 animate-pulse rounded bg-surface-muted" />
        <div className="mb-6 space-y-2">
          <div className="h-3.5 w-full animate-pulse rounded bg-surface-muted" />
          <div className="h-3.5 w-5/6 animate-pulse rounded bg-surface-muted" />
        </div>
        <div className="mt-auto flex gap-2">
          <div className="h-6 w-16 animate-pulse rounded-md bg-surface-muted" />
          <div className="h-6 w-20 animate-pulse rounded-md bg-surface-muted" />
        </div>
      </div>
    );
  }

  return (
    <Link
      href={href}
      className={cn(
        "editorial-card group flex flex-col overflow-hidden rounded-2xl transition-all duration-200 hover:-translate-y-0.5 hover:border-border-strong",
        className
      )}
    >
      <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-border bg-background">
        {imageSrc ? (
          <Image
            src={imageSrc}
            alt={imageAlt ?? `${title} conceptual visualization`}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-xs font-medium tracking-wider text-secondary uppercase">
            Conceptual Visual Slot
          </div>
        )}
        <span className="absolute top-3 left-3 rounded-md border border-border bg-surface/90 px-2.5 py-1 text-[11px] font-medium tracking-wide text-primary backdrop-blur-xs">
          {index} · Conceptual visualization
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="mb-2 flex items-center justify-between gap-2">
          <span className="text-xs font-medium tracking-wider text-accent uppercase">
            {category}
          </span>
          <ArrowUpRight
            className="h-4 w-4 text-secondary transition-colors group-hover:text-accent"
            aria-hidden="true"
          />
        </div>

        <h3 className="font-display mb-1.5 text-xl font-semibold text-primary">
          {title}
        </h3>

        {statusLabel && (
          <p className="mb-2.5 text-xs font-medium text-ink-subtle">{statusLabel}</p>
        )}

        <p className="mb-5 text-sm leading-relaxed text-ink-muted">{summary}</p>

        {tags.length > 0 && (
          <div className="mt-auto flex flex-wrap gap-2 pt-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-border bg-background px-2.5 py-1 text-xs font-medium text-ink-muted"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </Link>
  );
}
