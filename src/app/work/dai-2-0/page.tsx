import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyLayout } from "@/components/projects/CaseStudyLayout";
import { PageTransitionWrapper } from "@/components/ui/PageTransitionWrapper";
import { getProjectBySlug } from "@/content";

const PROJECT_SLUG = "dai-2-0";

export function generateMetadata(): Metadata {
  const project = getProjectBySlug(PROJECT_SLUG);
  if (!project) return { title: "Project Not Found" };
  const title = project.subtitle ? `${project.title}: ${project.subtitle}` : project.title;
  return { title, description: project.summary, alternates: { canonical: `/work/${PROJECT_SLUG}` } };
}

export default function DaiCaseStudyPage() {
  const project = getProjectBySlug(PROJECT_SLUG);
  if (!project) notFound();
  return (
    <PageTransitionWrapper>
      <CaseStudyLayout project={project} />
    </PageTransitionWrapper>
  );
}
