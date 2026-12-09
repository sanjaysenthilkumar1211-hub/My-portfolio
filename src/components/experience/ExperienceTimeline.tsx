import { Calendar, MapPin } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import type { ExperienceEntry } from "@/content";

interface ExperienceTimelineProps {
  items: readonly ExperienceEntry[];
  headingLevel?: "h2" | "h3";
}

/**
 * Vertical editorial timeline presenting verified roles with progressive scroll reveals.
 */
export function ExperienceTimeline({
  items,
  headingLevel = "h3",
}: ExperienceTimelineProps) {
  const HeadingTag = headingLevel;
  return (
    <ol className="relative space-y-6 border-l border-border-strong pl-6 sm:pl-8">
      {items.map((item, idx) => (
        <li key={item.id} className="relative">
          <span
            aria-hidden="true"
            className={`absolute -left-[31px] top-6 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-surface sm:-left-[39px] ${
              idx === 0 ? "bg-accent ring-4 ring-accent/15" : "bg-primary"
            }`}
          />

          <Reveal delay={idx * 0.05} y={12}>
            <article className="editorial-card rounded-2xl p-6 transition-colors hover:border-border-strong sm:p-7">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                <div>
                  <span className="inline-block rounded-md border border-border bg-background px-2.5 py-0.5 text-[11px] font-semibold tracking-wider text-ink-subtle uppercase">
                    {item.category}
                  </span>
                  <HeadingTag className="font-display mt-2.5 text-xl font-semibold text-primary">
                    {item.role}
                  </HeadingTag>
                  <p className="mt-1 text-sm font-medium text-accent">
                    {item.organization}
                  </p>
                </div>

                <div className="flex flex-col gap-1.5 text-xs text-ink-muted sm:items-end">
                  <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1 font-medium text-primary">
                    <Calendar className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                    <span>{item.displayDate}</span>
                  </span>
                  <span className="inline-flex items-center gap-1 text-ink-subtle">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{item.location}</span>
                  </span>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
                {item.description}
              </p>
            </article>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
