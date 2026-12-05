import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ProjectEntry } from "@/content";
import { ConceptualAssetCaption } from "@/components/ui/ConceptualAssetCaption";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: ProjectEntry;
  headingLevel?: "h2" | "h3";
  className?: string;
}

/**
 * Editorial project card displaying verified resume metadata and conceptual 3D visual.
 */
export function ProjectCard({
  project,
  headingLevel = "h3",
  className,
}: ProjectCardProps) {
  const displayTitle = project.subtitle
    ? `${project.title} — ${project.subtitle}`
    : project.title;
  const HeadingTag = headingLevel;

  return (
    <article
      className={cn(
        "editorial-card group flex flex-col overflow-hidden rounded-2xl transition-all duration-200 hover:-translate-y-0.5 hover:border-border-strong",
        className
      )}
    >
      <Link
        href={`/work/${project.slug}`}
        className="relative block aspect-[16/9] w-full overflow-hidden border-b border-border bg-background"
      >
        <Image
          src={project.visual.src}
          alt={project.visual.alt}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
        <div className="absolute top-3 left-3 flex flex-wrap items-center gap-2">
          <span className="rounded-md border border-border bg-surface/95 px-2.5 py-1 text-[11px] font-semibold text-primary backdrop-blur-xs">
            Project {project.number}
          </span>
          <span className="rounded-md border border-border bg-surface/95 px-2.5 py-1 text-[11px] font-medium text-ink-muted backdrop-blur-xs">
            {project.statusLabel}
          </span>
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <div className="mb-2 flex items-center justify-between gap-2">
          <span className="text-xs font-semibold tracking-wider text-accent uppercase">
            {project.category} · {project.format}
          </span>
        </div>

        <HeadingTag className="font-display text-xl font-semibold text-primary">
          <Link
            href={`/work/${project.slug}`}
            className="transition-colors hover:text-accent"
          >
            {displayTitle}
          </Link>
        </HeadingTag>

        <p className="mt-3 text-sm leading-relaxed text-ink-muted">
          {project.summary}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-border bg-background px-2.5 py-1 text-xs font-medium text-ink-muted"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-6 flex flex-col gap-3 border-t border-border pt-4">
          <ConceptualAssetCaption
            compact
            caption="Conceptual visualization — not an application screenshot."
          />

          <Link
            href={`/work/${project.slug}`}
            className="inline-flex w-fit items-center gap-1.5 text-sm font-medium text-primary transition-colors hover:text-accent"
          >
            <span>View Case Study</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}

