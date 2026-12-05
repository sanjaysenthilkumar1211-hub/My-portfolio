import { GraduationCap } from "lucide-react";
import type { EducationEntry } from "@/content";

interface EducationCardProps {
  entry: EducationEntry;
}

/**
 * Editorial academic card displaying verified degree/school details.
 */
export function EducationCard({ entry }: EducationCardProps) {
  return (
    <article className="editorial-card flex flex-col justify-between rounded-2xl p-6 sm:p-7">
      <div>
        <div className="flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-accent uppercase">
            <GraduationCap className="h-4 w-4" aria-hidden="true" />
            <span>{entry.period}</span>
          </span>
          <span className="rounded-md border border-border bg-background px-2.5 py-0.5 text-xs font-medium text-ink-muted">
            {entry.qualification}
          </span>
        </div>

        <h3 className="font-display mt-3 text-xl font-semibold text-primary">
          {entry.qualification}
          {entry.field ? ` — ${entry.field}` : ""}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-ink-muted">
          {entry.institution}
        </p>
      </div>
    </article>
  );
}

