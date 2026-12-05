import type { SkillCategory } from "./schema";

/** Skill names transcribed directly from the approved profile without invented mastery levels. */
export const skillCategories = [
  {
    id: "programming-development",
    title: "Programming and Development",
    description: "Languages, frameworks and application development technologies.",
    skills: ["Python", "Java", "Dart", "TypeScript", "Flutter", "React", "Node.js", "Express.js"],
  },
  {
    id: "data-automation",
    title: "Data and Automation",
    description: "Database and workflow automation tools.",
    skills: ["MySQL", "Firebase", "UiPath Studio", "UiPath Orchestrator"],
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing",
    description: "Search, campaign and digital communication skills.",
    skills: [
      "SEO",
      "Keyword Research",
      "Social Media Marketing",
      "Email Marketing",
      "Google Ads",
      "Google Analytics",
    ],
  },
  {
    id: "office-tools",
    title: "Office Tools",
    description: "Productivity and documentation tools.",
    skills: ["MS Word", "MS Excel", "MS PowerPoint"],
  },
  {
    id: "professional-skills",
    title: "Professional Skills",
    description: "Communication, collaboration and workplace capabilities.",
    skills: [
      "Verbal and Written Communication",
      "Active Listening",
      "Problem-Solving",
      "Teamwork",
      "Time Management",
      "Adaptability",
    ],
  },
] satisfies readonly SkillCategory[];

