"use client";

import { useMemo, useState } from "react";
import type { ProjectEntry } from "@/content";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { cn } from "@/lib/utils";

interface ProjectGridProps {
  projects: readonly ProjectEntry[];
  enableFilter?: boolean;
  headingLevel?: "h2" | "h3";
}

/**
 * Responsive project gallery with accessible category filter controls.
 */
export function ProjectGrid({
  projects,
  enableFilter = true,
  headingLevel = "h3",
}: ProjectGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.category)));
    return ["All", ...unique];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "All") return projects;
    return projects.filter((project) => project.category === selectedCategory);
  }, [projects, selectedCategory]);

  return (
    <div>
      {enableFilter && (
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {categories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedCategory(category)}
                  className={cn(
                    "cursor-pointer rounded-xl border px-3.5 py-2 text-xs font-medium transition-colors sm:text-sm",
                    active
                      ? "border-primary bg-primary text-on-primary"
                      : "border-border-strong bg-surface text-ink-muted hover:border-primary hover:text-primary"
                  )}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <p className="text-xs font-medium text-ink-subtle" aria-live="polite">
            Showing {filteredProjects.length} of {projects.length} projects
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-10">
        {filteredProjects.map((project) => (
          <ProjectCard
            key={project.slug}
            project={project}
            headingLevel={headingLevel}
          />
        ))}
      </div>
    </div>
  );
}

