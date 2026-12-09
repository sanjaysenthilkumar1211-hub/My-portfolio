import Image from "next/image";
import { ArrowRight, Clock, Download, GraduationCap, MapPin } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { assets, profile } from "@/content";

interface HeroSectionProps {
  hasResumePdf: boolean;
  resumePath: string;
  hasProfilePhoto: boolean;
  profilePhotoPath: string;
}

/**
 * Homepage Section 01 — Two-column editorial hero featuring Sanjay's portrait
 * with Motion entrances and fallback to the brand poster if the photo is absent.
 */
export function HeroSection({
  hasResumePdf,
  resumePath,
  hasProfilePhoto,
  profilePhotoPath,
}: HeroSectionProps) {
  const heroImageSrc = hasProfilePhoto ? profilePhotoPath : assets.heroPoster;
  const heroImageAlt = hasProfilePhoto
    ? `Portrait of ${profile.name} — ${profile.tagline}`
    : "Editorial 3D orbital chrome and architectural glass sculpture representing Ideas into Intelligence";

  return (
    <section className="editorial-grid-bg border-b border-border">
      <div className="mx-auto grid max-w-[1240px] grid-cols-1 items-center gap-12 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-12 lg:gap-12 lg:px-12 lg:py-24">
        <div className="lg:col-span-7">
          <Reveal y={10} delay={0}>
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-semibold tracking-[0.12em] text-primary uppercase shadow-2xs">
              <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
              <span>AI × Engineering × Business</span>
            </div>
          </Reveal>

          <Reveal y={14} delay={0.05}>
            <h1 className="font-display mt-6 text-4xl font-semibold tracking-tight text-primary sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06]">
              Building intelligent products for real-world problems.
            </h1>
          </Reveal>

          <Reveal y={14} delay={0.1}>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
              I&apos;m Sanjay, a Computer Science and Engineering student specialising in
              Artificial Intelligence. I explore software development, automation and
              digital business to build practical solutions.
            </p>
          </Reveal>

          <Reveal y={12} delay={0.15}>
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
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
            <div className="mt-8 inline-flex items-center gap-2.5 rounded-xl border border-border bg-surface/90 px-4 py-2.5 text-xs font-medium text-ink-muted sm:text-sm">
              <GraduationCap className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              <span>
                B.Tech CSE (Artificial Intelligence) · {profile.graduationYears}
              </span>
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-5">
          <Reveal y={16} delay={0.1}>
            <div className="editorial-card relative mx-auto max-w-[400px] overflow-hidden rounded-3xl p-4 sm:p-5 lg:ml-auto">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-border bg-background">
                <Image
                  src={heroImageSrc}
                  alt={heroImageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 400px"
                  className="object-cover object-top"
                />
                <div className="absolute top-3.5 left-3.5 inline-flex items-center gap-2 rounded-xl border border-border bg-surface/90 px-3 py-1.5 backdrop-blur-xs">
                  <Image
                    src={assets.brandEmblem}
                    alt={`${profile.name} emblem`}
                    width={20}
                    height={20}
                    priority
                    className="rounded-xs"
                  />
                  <span className="font-display text-xs font-semibold tracking-tight text-primary">
                    {profile.tagline}
                  </span>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between gap-2 px-1 text-xs text-ink-subtle">
                <span className="font-display font-semibold text-primary">
                  {profile.name}
                </span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  <span>{profile.location}</span>
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
