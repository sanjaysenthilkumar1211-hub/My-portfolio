import { Award } from "lucide-react";
import type { CertificationEntry } from "@/content";

interface CertificationCardProps {
  certification: CertificationEntry;
}

/**
 * Certification highlight card keeping the 98% metric explicitly tied to the final assessment score.
 */
export function CertificationCard({ certification }: CertificationCardProps) {
  return (
    <article className="editorial-card rounded-2xl p-6 sm:p-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.12em] text-accent uppercase">
            <Award className="h-4 w-4" aria-hidden="true" />
            <span>Certification · {certification.period}</span>
          </span>
          <h3 className="font-display mt-2 text-xl font-semibold text-primary sm:text-2xl">
            {certification.title} — {certification.provider}
          </h3>
        </div>

        <span className="inline-flex w-fit items-center rounded-full border border-accent/30 bg-accent/10 px-3.5 py-1.5 text-xs font-semibold text-accent">
          Final Assessment Score: {certification.assessmentScore}
        </span>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
        {certification.duration}. {certification.recognition}
      </p>
    </article>
  );
}

