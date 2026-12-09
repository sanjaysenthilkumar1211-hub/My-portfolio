import { ArrowRight, Clock, Download, GraduationCap } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { AvatarOrbitExperience } from "@/components/avatar-orbit/AvatarOrbitExperience";
import { ButtonLink } from "@/components/ui/Button";
import { profile } from "@/content";

interface HeroSectionProps {
  hasResumePdf: boolean;
  resumePath: string;
}

/**
 * Homepage Section 01 — Editorial hero pairing Sanjay's verified identity & CTAs
 * with the SANJAY ORBIT personal avatar and four procedural Three.js orbital rings.
 *
 * Mobile stacks: Eyebrow + Headline + Intro -> Avatar Orbit -> CTAs + Degree Badge.
 * Tablet (md+) & Desktop (lg+) align the two-column editorial grid beside the orbit.
 */
export function HeroSection({ hasResumePdf, resumePath }: HeroSectionProps) {
  return (
    <section className="editorial-grid-bg border-b border-border">
      <div className="mx-auto grid max-w-[1240px] grid-cols-1 items-center gap-y-8 px-5 py-10 sm:px-8 sm:py-14 md:grid-cols-12 md:gap-x-8 md:gap-y-6 md:py-14 lg:gap-x-12 lg:px-12 lg:py-16 xl:py-20">
        {/* Left Upper Block — Eyebrow, Headline & Supporting Introduction */}
        <div className="md:col-span-7 md:col-start-1 md:row-start-1 md:self-end">
          <Reveal y={10} delay={0}>
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-semibold tracking-[0.12em] text-primary uppercase shadow-2xs">
              <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
              <span>AI × Engineering × Business</span>
            </div>
          </Reveal>

          <Reveal y={14} delay={0.05}>
            <h1 className="font-display mt-5 text-[2.125rem] leading-[1.08] font-semibold tracking-tight text-primary sm:mt-6 sm:text-5xl md:text-[2.65rem] lg:text-[3.35rem] lg:leading-[1.06]">
              Building intelligent products for real-world problems.
            </h1>
          </Reveal>

          <Reveal y={14} delay={0.1}>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-muted sm:mt-5 sm:text-lg">
              I&apos;m Sanjay, a Computer Science and Engineering student specialising in
              Artificial Intelligence. I explore software development, automation and
              digital business to build practical solutions.
            </p>
          </Reveal>
        </div>

        {/* Right Column (Mobile positions between intro and CTAs) — SANJAY ORBIT */}
        <div className="md:col-span-5 md:col-start-8 md:row-span-2 md:row-start-1 md:self-center">
          <Reveal y={16} delay={0.1}>
            <AvatarOrbitExperience />
          </Reveal>
        </div>

        {/* Left Lower Block — CTAs & Education Identity Badge */}
        <div className="md:col-span-7 md:col-start-1 md:row-start-2 md:self-start">
          <Reveal y={12} delay={0.15}>
            <div className="flex flex-wrap items-center gap-3.5">
              <ButtonLink href="/work" variant="primary" size="lg">
                <span>Explore My Work</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>

              {hasResumePdf ? (
                <a
                  href={resumePath}
                  download
                  className="inline-flex h-12 items-center justify-center gap-2.5 rounded-xl border border-border-strong bg-surface px-6 text-sm font-medium text-primary transition-colors hover:border-primary hover:bg-surface-muted/50"
                >
                  <Download className="h-4 w-4 text-accent" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
              ) : (
                <ButtonLink href="/resume" variant="secondary" size="lg">
                  <Clock className="h-4 w-4 text-accent" aria-hidden="true" />
                  <span>Resume (PDF Pending)</span>
                </ButtonLink>
              )}
            </div>
          </Reveal>

          <Reveal y={10} delay={0.2}>
            <div className="mt-6 inline-flex items-center gap-2.5 rounded-xl border border-border bg-surface/90 px-4 py-2.5 text-xs font-medium text-ink-muted sm:mt-7 sm:text-sm">
              <GraduationCap className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              <span>
                B.Tech CSE (Artificial Intelligence) · {profile.graduationYears}
              </span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
