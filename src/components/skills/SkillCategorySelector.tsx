"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ExperienceEntry, ProjectEntry, SkillCategory } from "@/content";
import { getSupportedSkillEvidence } from "@/lib/skill-evidence";
import { cn } from "@/lib/utils";

interface SkillCategorySelectorProps {
  categories: readonly SkillCategory[];
  projects?: readonly ProjectEntry[];
  experiences?: readonly ExperienceEntry[];
}

/**
 * Interactive, keyboard-accessible category selector for all five skill categories.
 * Intentionally avoids invented proficiency scores or mastery percentages.
 */
export function SkillCategorySelector({
  categories,
  projects = [],
  experiences = [],
}: SkillCategorySelectorProps) {
  const [activeId, setActiveId] = useState<string>(categories[0]?.id ?? "");

  const activeCategory = useMemo(
    () => categories.find((cat) => cat.id === activeId) ?? categories[0],
    [categories, activeId]
  );

  const evidence = useMemo(() => {
    if (!activeCategory) {
      return { matchedProjects: [], matchedExperiences: [] };
    }
    return getSupportedSkillEvidence(activeCategory.skills, projects, experiences);
  }, [activeCategory, projects, experiences]);

  if (!activeCategory) return null;

  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      const next = categories[(index + 1) % categories.length];
      if (next) setActiveId(next.id);
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      const prev = categories[(index - 1 + categories.length) % categories.length];
      if (prev) setActiveId(prev.id);
    }
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <div
        role="tablist"
        aria-label="Skill categories"
        className="flex flex-row gap-2 overflow-x-auto pb-1 lg:col-span-4 lg:flex-col lg:overflow-visible lg:pb-0"
      >
        {categories.map((category, index) => {
          const isSelected = category.id === activeCategory.id;
          return (
            <button
              key={category.id}
              id={`tab-${category.id}`}
              role="tab"
              type="button"
              aria-selected={isSelected}
              aria-controls={`panel-${category.id}`}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => setActiveId(category.id)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className={cn(
                "shrink-0 cursor-pointer rounded-xl border px-4 py-3.5 text-left transition-all lg:shrink",
                isSelected
                  ? "border-primary bg-primary text-on-primary shadow-xs"
                  : "border-border bg-surface text-primary hover:border-border-strong hover:bg-background"
              )}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="font-display text-sm font-semibold">
                  {category.title}
                </span>
                <span
                  className={cn(
                    "rounded-md px-2 py-0.5 text-[11px] font-medium",
                    isSelected
                      ? "bg-on-primary/15 text-on-primary"
                      : "bg-background text-ink-subtle"
                  )}
                >
                  {category.skills.length}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      <div
        id={`panel-${activeCategory.id}`}
        role="tabpanel"
        aria-labelledby={`tab-${activeCategory.id}`}
        className="editorial-card rounded-2xl p-6 sm:p-8 lg:col-span-8"
      >
        <p className="text-xs font-semibold tracking-[0.14em] text-accent uppercase">
          Capability Domain
        </p>
        <h3 className="font-display mt-2 text-2xl font-semibold text-primary">
          {activeCategory.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-ink-muted">
          {activeCategory.description}
        </p>

        <div className="mt-6 flex flex-wrap gap-2.5">
          {activeCategory.skills.map((skill) => (
            <span
              key={skill}
              className="rounded-xl border border-border bg-background px-3.5 py-2 text-sm font-medium text-primary transition-colors hover:border-accent/40 hover:bg-accent/5"
            >
              {skill}
            </span>
          ))}
        </div>

        {(evidence.matchedProjects.length > 0 || evidence.matchedExperiences.length > 0) && (
          <div className="mt-8 border-t border-border pt-6">
            <p className="text-xs font-semibold tracking-[0.12em] text-ink-subtle uppercase">
              Related Portfolio Evidence
            </p>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {evidence.matchedProjects.map((project) => (
                <Link
                  key={project.slug}
                  href={`/work/${project.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border-strong bg-surface px-3 py-1.5 text-xs font-medium text-primary transition-colors hover:border-accent hover:text-accent"
                >
                  <span>
                    Project {project.number}: {project.title}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              ))}
              {evidence.matchedExperiences.map((exp) => (
                <Link
                  key={exp.id}
                  href="/experience"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border-strong bg-surface px-3 py-1.5 text-xs font-medium text-primary transition-colors hover:border-accent hover:text-accent"
                >
                  <span>
                    {exp.role} · {exp.organization}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
