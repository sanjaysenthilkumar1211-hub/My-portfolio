"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import type { ExperienceEntry, ProjectEntry, SkillCategory } from "@/content";
import { getSupportedSkillEvidence } from "@/lib/skill-evidence";
import { cn } from "@/lib/utils";

interface SkillConstellationProps {
  categories: readonly SkillCategory[];
  projects?: readonly ProjectEntry[];
  experiences?: readonly ExperienceEntry[];
}

interface NodeCoordinate {
  x: number; // percentage 0..100
  y: number; // percentage 0..100
  shortLabel: string;
}

const NODE_COORDINATES: readonly NodeCoordinate[] = [
  { x: 50, y: 18, shortLabel: "Engineering" },
  { x: 82, y: 42, shortLabel: "Data & RPA" },
  { x: 70, y: 80, shortLabel: "Marketing" },
  { x: 30, y: 80, shortLabel: "Office Tools" },
  { x: 18, y: 42, shortLabel: "Professional" },
];

const CONSTELLATION_EDGES: ReadonlyArray<[number, number]> = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [4, 0],
  [0, 2],
  [0, 3],
  [1, 4],
];

/**
 * Interactive five-node skill constellation connected to verified portfolio evidence.
 * Preserves full keyboard navigation and clean mobile legibility without invented ratings.
 */
export function SkillConstellation({
  categories,
  projects = [],
  experiences = [],
}: SkillConstellationProps) {
  const reducedMotion = useReducedMotion();
  const [selectedId, setSelectedId] = useState<string>(categories[0]?.id ?? "");

  const selectedIndex = useMemo(
    () => Math.max(0, categories.findIndex((cat) => cat.id === selectedId)),
    [categories, selectedId]
  );

  const selectedCategory = categories[selectedIndex] ?? categories[0];

  const evidence = useMemo(() => {
    if (!selectedCategory) {
      return { matchedProjects: [], matchedExperiences: [] };
    }
    return getSupportedSkillEvidence(selectedCategory.skills, projects, experiences);
  }, [selectedCategory, projects, experiences]);

  if (!selectedCategory) return null;

  const handleNodeKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      const next = categories[(index + 1) % categories.length];
      if (next) setSelectedId(next.id);
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      const prev = categories[(index - 1 + categories.length) % categories.length];
      if (prev) setSelectedId(prev.id);
    }
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Connected Constellation Network */}
      <div className="editorial-card relative overflow-hidden rounded-2xl p-5 sm:p-6 lg:col-span-6">
        <div className="mb-3 flex items-center justify-between gap-2">
          <p className="text-xs font-semibold tracking-[0.14em] text-accent uppercase">
            Skill Network
          </p>
          <span className="text-[11px] font-medium text-ink-subtle">
            Select or arrow-navigate nodes
          </span>
        </div>

        {/* Desktop & Tablet Graph Canvas */}
        <div
          role="group"
          aria-label="Interactive skill category constellation"
          className="relative hidden aspect-[5/4] w-full rounded-xl border border-border bg-background/70 sm:block"
        >
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            {CONSTELLATION_EDGES.map(([a, b]) => {
              const p1 = NODE_COORDINATES[a];
              const p2 = NODE_COORDINATES[b];
              if (!p1 || !p2) return null;
              const isConnected = a === selectedIndex || b === selectedIndex;

              return (
                <line
                  key={`${a}-${b}`}
                  x1={p1.x}
                  y1={p1.y}
                  x2={p2.x}
                  y2={p2.y}
                  stroke={
                    isConnected
                      ? "var(--portfolio-accent)"
                      : "var(--portfolio-border-strong)"
                  }
                  strokeOpacity={isConnected ? 0.75 : 0.65}
                  strokeWidth={isConnected ? 0.55 : 0.35}
                />
              );
            })}
            <circle
              cx="50"
              cy="52"
              r="14"
              fill="none"
              stroke="var(--portfolio-border)"
              strokeDasharray="1.5 1.5"
              strokeWidth="0.35"
            />
          </svg>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[52%] left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-border bg-surface/90 px-3 py-1 text-[10px] font-semibold tracking-wider text-ink-subtle uppercase"
          >
            5 Domains
          </div>

          {categories.slice(0, 5).map((category, idx) => {
            const coord = NODE_COORDINATES[idx];
            if (!coord) return null;
            const isSelected = category.id === selectedCategory.id;

            return (
              <motion.button
                key={category.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedId(category.id)}
                onKeyDown={(e) => handleNodeKeyDown(e, idx)}
                style={{ left: `${coord.x}%`, top: `${coord.y}%` }}
                animate={
                  reducedMotion
                    ? undefined
                    : {
                        scale: isSelected ? 1.06 : 1,
                      }
                }
                transition={{ duration: 0.2 }}
                className={cn(
                  "absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-xl border px-3.5 py-2 text-center shadow-xs transition-colors",
                  isSelected
                    ? "z-10 border-accent bg-primary text-on-primary ring-4 ring-accent/15"
                    : "border-border-strong bg-surface text-primary hover:border-accent/60"
                )}
              >
                <span className="block font-display text-xs font-semibold whitespace-nowrap">
                  {coord.shortLabel}
                </span>
                <span
                  className={cn(
                    "mt-0.5 block text-[10px]",
                    isSelected ? "text-on-primary/80" : "text-ink-subtle"
                  )}
                >
                  {category.skills.length} skills
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* Mobile Readable Node Grid */}
        <div
          role="group"
          aria-label="Skill category nodes"
          className="grid grid-cols-1 gap-2 sm:hidden"
        >
          {categories.map((category, idx) => {
            const isSelected = category.id === selectedCategory.id;
            return (
              <button
                key={category.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedId(category.id)}
                onKeyDown={(e) => handleNodeKeyDown(e, idx)}
                className={cn(
                  "flex items-center justify-between rounded-xl border px-4 py-3 text-left text-sm font-medium transition-colors",
                  isSelected
                    ? "border-accent bg-primary text-on-primary"
                    : "border-border bg-background text-primary"
                )}
              >
                <span>{category.title}</span>
                <span
                  className={cn(
                    "text-xs",
                    isSelected ? "text-on-primary/80" : "text-ink-subtle"
                  )}
                >
                  {category.skills.length}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Node Details */}
      <div
        aria-live="polite"
        className="editorial-card flex flex-col justify-between rounded-2xl p-6 sm:p-8 lg:col-span-6"
      >
        <div>
          <span className="text-xs font-semibold tracking-[0.14em] text-accent uppercase">
            Selected Node · 0{selectedIndex + 1}
          </span>
          <h3 className="font-display mt-2 text-2xl font-semibold text-primary">
            {selectedCategory.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
            {selectedCategory.description}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {selectedCategory.skills.map((skill) => (
              <span
                key={skill}
                className="rounded-lg border border-border bg-background px-3 py-1.5 text-xs font-medium text-primary sm:text-sm"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {(evidence.matchedProjects.length > 0 || evidence.matchedExperiences.length > 0) && (
          <div className="mt-8 border-t border-border pt-5">
            <p className="text-xs font-semibold tracking-[0.12em] text-ink-subtle uppercase">
              Supported Projects & Roles
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {evidence.matchedProjects.map((project) => (
                <Link
                  key={project.slug}
                  href={`/work/${project.slug}`}
                  className="inline-flex items-center gap-1 rounded-lg border border-border-strong bg-surface px-3 py-1.5 text-xs font-medium text-primary transition-colors hover:border-accent hover:text-accent"
                >
                  <span>{project.title}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              ))}
              {evidence.matchedExperiences.map((exp) => (
                <Link
                  key={exp.id}
                  href="/experience"
                  className="inline-flex items-center gap-1 rounded-lg border border-border-strong bg-surface px-3 py-1.5 text-xs font-medium text-primary transition-colors hover:border-accent hover:text-accent"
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

