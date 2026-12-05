import type { NavRoute } from "./schema";
import { projects } from "./projects";

export const primaryNavLinks: readonly NavRoute[] = [
  { label: "Home", href: "/", description: "Portfolio overview and selected work" },
  { label: "About", href: "/about", description: "Background, identity, and professional summary" },
  { label: "Work", href: "/work", description: "Four engineering project case studies" },
  { label: "Skills", href: "/skills", description: "Technical, automation, marketing, and soft skills" },
  { label: "Experience", href: "/experience", description: "Chronological work and internship timeline" },
  { label: "Ventures", href: "/ventures", description: "SHASTHI GURU and entrepreneurial interests" },
  { label: "Contact", href: "/contact", description: "Email, phone, and social channels" },
];

export const secondaryNavLinks: readonly NavRoute[] = [
  { label: "Education", href: "/education", description: "B.Tech, HSC, and Digital Marketing certification" },
  { label: "Resume", href: "/resume", description: "Resume summary and PDF download status" },
];

export const caseStudyNavLinks: readonly NavRoute[] = projects.map((project) => ({
  label: project.subtitle ? `${project.title}: ${project.subtitle}` : project.title,
  href: `/work/${project.slug}`,
  description: `${project.category} · ${project.format}`,
}));

export const allNavRoutes: readonly NavRoute[] = [
  ...primaryNavLinks,
  ...secondaryNavLinks,
  ...caseStudyNavLinks,
];

