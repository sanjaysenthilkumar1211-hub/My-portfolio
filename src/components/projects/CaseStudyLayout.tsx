import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Code2, ExternalLink, ImageOff } from "lucide-react";
import type { ProjectEntry } from "@/content";
import { projects } from "@/content";
import { ButtonLink } from "@/components/ui/Button";
import { ConceptualAssetCaption } from "@/components/ui/ConceptualAssetCaption";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionContainer } from "@/components/ui/SectionContainer";

interface CaseStudyLayoutProps {
  project: ProjectEntry;
}

/**
 * Full 10-part editorial case-study template grounded strictly in verified @/content data.
 * Sections for architecture, screenshots, challenges, and results only display verified facts.
 */
export function CaseStudyLayout({ project }: CaseStudyLayoutProps) {
  const fullTitle = project.subtitle
    ? `${project.title} — ${project.subtitle}`
    : project.title;

  const currentIndex = projects.findIndex((item) => item.slug === project.slug);
  const nextProject =
    currentIndex >= 0 ? projects[(currentIndex + 1) % projects.length] : projects[0];
  const prevProject =
    currentIndex >= 0
      ? projects[(currentIndex - 1 + projects.length) % projects.length]
      : projects[projects.length - 1];

  const hasArchitecture = Boolean(project.caseStudy.architecture);
  const hasChallengesOrOutcomes = Boolean(
    project.caseStudy.challenges || project.caseStudy.outcomes
  );
  const hasScreenshots = project.caseStudy.genuineScreenshots.length > 0;

  return (
    <>
      {/* 1 & 2. Project introduction, category, and status */}
      <PageHeader
        eyebrow={`Project ${project.number} · ${project.category}`}
        title={fullTitle}
        description={project.summary}
        badge={`${project.format} · ${project.statusLabel}`}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Work", href: "/work" },
          { label: project.title },
        ]}
      />

      <SectionContainer spacing="default">
        {/* 3. Conceptual hero graphic with explicit disclaimer */}
        <figure className="editorial-card overflow-hidden rounded-2xl p-4 sm:p-6">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-border bg-background">
            <Image
              src={project.visual.src}
              alt={project.visual.alt}
              fill
              priority
              sizes="(max-width: 1240px) 100vw, 1140px"
              className="object-cover"
            />
            <span className="absolute top-3 left-3 rounded-md border border-border bg-surface/95 px-3 py-1 text-[11px] font-medium text-primary backdrop-blur-xs">
              Conceptual project visualization — not a product screenshot.
            </span>
          </div>
          <figcaption className="mt-3">
            <ConceptualAssetCaption caption={project.visual.caption} />
          </figcaption>
        </figure>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">
            {/* 4. Project description */}
            <section className="editorial-card rounded-2xl p-6 sm:p-8">
              <p className="text-xs font-semibold tracking-[0.14em] text-accent uppercase">
                Overview
              </p>
              <h2 className="font-display mt-2 text-2xl font-semibold text-primary">
                Project Scope & Description
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-muted">
                {project.summary}
              </p>
            </section>

            {/* 6. Known implementation details */}
            <section className="editorial-card rounded-2xl p-6 sm:p-8">
              <p className="text-xs font-semibold tracking-[0.14em] text-accent uppercase">
                Verified Facts
              </p>
              <h2 className="font-display mt-2 text-2xl font-semibold text-primary">
                Known Implementation Details
              </h2>

              <dl className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-border bg-background/70 p-4">
                  <dt className="text-xs font-semibold tracking-wider text-ink-subtle uppercase">
                    Classification
                  </dt>
                  <dd className="mt-1.5 text-sm font-medium text-primary">
                    {project.category} · {project.format}
                  </dd>
                </div>

                <div className="rounded-xl border border-border bg-background/70 p-4">
                  <dt className="text-xs font-semibold tracking-wider text-ink-subtle uppercase">
                    Current Status
                  </dt>
                  <dd className="mt-1.5 text-sm font-medium text-primary">
                    {project.statusLabel}
                  </dd>
                </div>

                {project.caseStudy.problem && (
                  <div className="rounded-xl border border-border bg-background/70 p-4 sm:col-span-2">
                    <dt className="text-xs font-semibold tracking-wider text-ink-subtle uppercase">
                      Problem Statement
                    </dt>
                    <dd className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                      {project.caseStudy.problem}
                    </dd>
                  </div>
                )}

                {project.caseStudy.approach && (
                  <div className="rounded-xl border border-border bg-background/70 p-4 sm:col-span-2">
                    <dt className="text-xs font-semibold tracking-wider text-ink-subtle uppercase">
                      Approach
                    </dt>
                    <dd className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                      {project.caseStudy.approach}
                    </dd>
                  </div>
                )}

                {project.caseStudy.individualContribution && (
                  <div className="rounded-xl border border-border bg-background/70 p-4 sm:col-span-2">
                    <dt className="text-xs font-semibold tracking-wider text-ink-subtle uppercase">
                      Individual Contribution
                    </dt>
                    <dd className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                      {project.caseStudy.individualContribution}
                    </dd>
                  </div>
                )}
              </dl>
            </section>

            {/* 7. Architecture section — only rendered when verified details exist */}
            {hasArchitecture && (
              <section className="editorial-card rounded-2xl p-6 sm:p-8">
                <p className="text-xs font-semibold tracking-[0.14em] text-accent uppercase">
                  System Design
                </p>
                <h2 className="font-display mt-2 text-2xl font-semibold text-primary">
                  Verified Architecture
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                  {project.caseStudy.architecture}
                </p>
              </section>
            )}

            {/* 8. Project gallery section for genuine screenshots */}
            <section className="editorial-card rounded-2xl p-6 sm:p-8">
              <p className="text-xs font-semibold tracking-[0.14em] text-accent uppercase">
                Media Gallery
              </p>
              <h2 className="font-display mt-2 text-2xl font-semibold text-primary">
                Application Screenshots
              </h2>

              {hasScreenshots ? (
                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {project.caseStudy.genuineScreenshots.map((src, idx) => (
                    <div
                      key={src}
                      className="relative aspect-[16/10] overflow-hidden rounded-xl border border-border bg-background"
                    >
                      <Image
                        src={src}
                        alt={`${project.title} screenshot ${idx + 1}`}
                        fill
                        sizes="(max-width: 768px) 100vw, 400px"
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="mt-4 flex items-start gap-3 rounded-xl border border-dashed border-border-strong bg-background/70 p-4 text-sm text-ink-muted">
                  <ImageOff className="mt-0.5 h-4 w-4 shrink-0 text-secondary" aria-hidden="true" />
                  <span>
                    No genuine application screenshots have been supplied yet. The header image
                    above is strictly an illustrative 3D conceptual visualization.
                  </span>
                </div>
              )}
            </section>

            {/* 9. Challenges and results — only rendered when supplied */}
            {hasChallengesOrOutcomes && (
              <section className="editorial-card rounded-2xl p-6 sm:p-8">
                <p className="text-xs font-semibold tracking-[0.14em] text-accent uppercase">
                  Reflection
                </p>
                <h2 className="font-display mt-2 text-2xl font-semibold text-primary">
                  Challenges & Results
                </h2>
                <div className="mt-4 space-y-4 text-sm leading-relaxed text-ink-muted sm:text-base">
                  {project.caseStudy.challenges && <p>{project.caseStudy.challenges}</p>}
                  {project.caseStudy.outcomes && <p>{project.caseStudy.outcomes}</p>}
                </div>
              </section>
            )}
          </div>

          {/* 5. Technology stack & links sidebar */}
          <aside className="space-y-6 lg:col-span-4">
            <div className="editorial-card rounded-2xl p-6">
              <h2 className="font-display text-sm font-semibold tracking-[0.12em] text-primary uppercase">
                Technology Stack
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-border bg-background px-3 py-1.5 text-xs font-medium text-primary"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-6 space-y-2.5 border-t border-border pt-5">
                {project.repositoryUrl ? (
                  <ButtonLink
                    href={project.repositoryUrl}
                    external
                    variant="secondary"
                    size="sm"
                    className="w-full"
                  >
                    <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>View Repository</span>
                  </ButtonLink>
                ) : (
                  <p className="text-xs text-ink-subtle">
                    Repository URL: Not publicly linked.
                  </p>
                )}

                {project.liveDemoUrl ? (
                  <ButtonLink
                    href={project.liveDemoUrl}
                    external
                    variant="accent"
                    size="sm"
                    className="w-full"
                  >
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Live Demo</span>
                  </ButtonLink>
                ) : (
                  <p className="text-xs text-ink-subtle">
                    Live Demo URL: Not supplied.
                  </p>
                )}
              </div>

              <div className="mt-6 border-t border-border pt-5">
                <ButtonLink href="/work" variant="secondary" size="sm" className="w-full">
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Back to All Projects</span>
                </ButtonLink>
              </div>
            </div>
          </aside>
        </div>

        {/* 10. Navigation to previous / next project */}
        <nav
          aria-label="Case study pagination"
          className="mt-12 grid grid-cols-1 gap-4 border-t border-border pt-8 sm:grid-cols-2"
        >
          <Link
            href={`/work/${prevProject.slug}`}
            className="editorial-card group flex items-center justify-between rounded-2xl p-5 transition-colors hover:border-border-strong"
          >
            <div>
              <p className="text-xs font-medium text-ink-subtle uppercase">
                Previous Project
              </p>
              <p className="font-display mt-1 text-base font-semibold text-primary group-hover:text-accent">
                {prevProject.number}. {prevProject.title}
              </p>
            </div>
            <ArrowLeft
              className="h-4 w-4 text-secondary transition-transform group-hover:-translate-x-1 group-hover:text-accent"
              aria-hidden="true"
            />
          </Link>

          <Link
            href={`/work/${nextProject.slug}`}
            className="editorial-card group flex items-center justify-between rounded-2xl p-5 text-right transition-colors hover:border-border-strong"
          >
            <ArrowRight
              className="h-4 w-4 text-secondary transition-transform group-hover:translate-x-1 group-hover:text-accent"
              aria-hidden="true"
            />
            <div>
              <p className="text-xs font-medium text-ink-subtle uppercase">
                Next Project
              </p>
              <p className="font-display mt-1 text-base font-semibold text-primary group-hover:text-accent">
                {nextProject.number}. {nextProject.title}
              </p>
            </div>
          </Link>
        </nav>
      </SectionContainer>
    </>
  );
}

