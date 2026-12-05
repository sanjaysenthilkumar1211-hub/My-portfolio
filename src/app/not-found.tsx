import { ButtonLink } from "@/components/ui/Button";
import { SectionContainer } from "@/components/ui/SectionContainer";

export default function NotFound() {
  return (
    <SectionContainer spacing="spacious">
      <div className="editorial-card mx-auto max-w-xl rounded-2xl p-8 text-center sm:p-12">
        <p className="text-xs font-semibold tracking-[0.14em] text-accent uppercase">
          404 · Route Not Found
        </p>
        <h1 className="font-display mt-3 text-3xl font-semibold text-primary sm:text-4xl">
          This page does not exist.
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
          The route you requested could not be located. Return to the portfolio home or browse the project case studies.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <ButtonLink href="/" variant="primary">
            Back to Home
          </ButtonLink>
          <ButtonLink href="/work" variant="secondary">
            Explore Work
          </ButtonLink>
        </div>
      </div>
    </SectionContainer>
  );
}

