"use client";

import { useEffect } from "react";
import { Button, ButtonLink } from "@/components/ui/Button";
import { SectionContainer } from "@/components/ui/SectionContainer";

interface ErrorBoundaryProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalError({ error, reset }: ErrorBoundaryProps) {
  useEffect(() => {
    console.error("Portfolio route error:", error);
  }, [error]);

  return (
    <SectionContainer spacing="spacious">
      <div className="editorial-card mx-auto max-w-xl rounded-2xl p-8 text-center sm:p-12">
        <p className="text-xs font-semibold tracking-[0.14em] text-accent uppercase">
          Application Error
        </p>
        <h1 className="font-display mt-3 text-3xl font-semibold text-primary">
          Something went wrong.
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-ink-muted">
          An unexpected rendering error occurred while loading this view. You can retry or return to the homepage.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Button onClick={reset} variant="primary">
            Try Again
          </Button>
          <ButtonLink href="/" variant="secondary">
            Return Home
          </ButtonLink>
        </div>
      </div>
    </SectionContainer>
  );
}

