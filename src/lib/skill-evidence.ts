import type { ExperienceEntry, ProjectEntry } from "@/content";

export interface SkillEvidence {
  readonly matchedProjects: readonly ProjectEntry[];
  readonly matchedExperiences: readonly ExperienceEntry[];
}

/**
 * Computes supported portfolio evidence for a set of skill names by matching
 * strictly against verified project technologies/summaries and experience entries.
 */
export function getSupportedSkillEvidence(
  skills: readonly string[],
  projects: readonly ProjectEntry[],
  experiences: readonly ExperienceEntry[]
): SkillEvidence {
  const normalizedSkills = skills.map((s) => s.toLowerCase());

  const matchedProjects = projects.filter((project) => {
    const techText = project.technologies.join(" ").toLowerCase();
    const summaryText = project.summary.toLowerCase();
    return normalizedSkills.some((skill) => {
      const token = skill.replace(" studio", "").replace(" orchestrator", "");
      return techText.includes(token) || summaryText.includes(token);
    });
  });

  const matchedExperiences = experiences.filter((exp) => {
    const expText = `${exp.role} ${exp.category} ${exp.description}`.toLowerCase();
    return normalizedSkills.some((skill) => {
      if (skill.length < 3) return false;
      return expText.includes(skill);
    });
  });

  return { matchedProjects, matchedExperiences };
}

