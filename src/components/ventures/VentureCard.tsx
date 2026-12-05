import { Compass } from "lucide-react";
import type { VentureEntry } from "@/content";

interface VentureCardProps {
  venture: VentureEntry;
}

/**
 * Editorial company-interest card for SHASTHI GURU and entrepreneurial areas.
 */
export function VentureCard({ venture }: VentureCardProps) {
  return (
    <article className="editorial-card rounded-2xl p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.14em] text-accent uppercase">
          <Compass className="h-4 w-4" aria-hidden="true" />
          <span>Entrepreneurial Focus</span>
        </span>
        <span className="rounded-md border border-border bg-background px-2.5 py-1 text-xs font-medium text-ink-muted">
          Business Interests
        </span>
      </div>

      <h3 className="font-display mt-3 text-2xl font-semibold text-primary sm:text-3xl">
        {venture.name}
      </h3>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
        {venture.description}
      </p>

      <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        {venture.areas.map((area, idx) => (
          <div
            key={area}
            className="flex items-start gap-3 rounded-xl border border-border bg-background/70 p-4"
          >
            <span className="font-display text-xs font-semibold text-accent">
              0{idx + 1}
            </span>
            <p className="text-sm font-medium text-primary">{area}</p>
          </div>
        ))}
      </div>

      <p className="mt-6 rounded-xl border border-border bg-background px-4 py-3 text-xs leading-relaxed text-ink-subtle">
        {venture.note}
      </p>
    </article>
  );
}

