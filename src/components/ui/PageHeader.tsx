import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbs?: BreadcrumbItem[];
  badge?: string;
}

/**
 * Shared editorial page header used across interior portfolio routes.
 */
export function PageHeader({
  eyebrow,
  title,
  description,
  breadcrumbs,
  badge,
}: PageHeaderProps) {
  return (
    <header className="border-b border-border bg-surface/70">
      <div className="mx-auto max-w-[1240px] px-5 pt-12 pb-12 sm:px-8 sm:pt-16 sm:pb-14 lg:px-12">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-ink-subtle">
            {breadcrumbs.map((crumb, idx) => (
              <span key={`${crumb.label}-${idx}`} className="inline-flex items-center gap-1.5">
                {idx > 0 && <ChevronRight className="h-3.5 w-3.5 text-secondary" aria-hidden="true" />}
                {crumb.href ? (
                  <Link href={crumb.href} className="transition-colors hover:text-primary">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="font-medium text-primary">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        <div className="flex flex-wrap items-center gap-3">
          <span className="text-xs font-semibold tracking-[0.14em] text-accent uppercase">
            {eyebrow}
          </span>
          {badge && (
            <span className="rounded-full border border-border bg-background px-2.5 py-0.5 text-[11px] font-medium text-ink-muted">
              {badge}
            </span>
          )}
        </div>

        <h1 className="font-display mt-3 max-w-3xl text-3xl font-semibold tracking-tight text-primary sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
          {description}
        </p>
      </div>
    </header>
  );
}

