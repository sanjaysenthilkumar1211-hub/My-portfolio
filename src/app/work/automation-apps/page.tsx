import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyLayout } from "@/components/projects/CaseStudyLayout";
import { PageTransitionWrapper } from "@/components/ui/PageTransitionWrapper";
import { getProjectBySlug } from "@/content";

const PROJECT_SLUG = "automation-apps";

export function generateMetadata(): Metadata {
  const project = getProjectBySlug(PROJECT_SLUG);
  if (!project) return { title: "Project Not Found" };
  return { title: project.title, description: project.summary, alternates: { canonical: `/work/${PROJECT_SLUG}` } };
}

export default function AutomationAppsCaseStudyPage() {
  const project = getProjectBySlug(PROJECT_SLUG);
  if (!project) notFound();
  return (
    <PageTransitionWrapper>
      <CaseStudyLayout project={project} />
    </PageTransitionWrapper>
  );
}
