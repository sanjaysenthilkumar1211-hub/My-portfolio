import type { Metadata } from "next";
import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { PageHeader } from "@/components/ui/PageHeader";
import { PageTransitionWrapper } from "@/components/ui/PageTransitionWrapper";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { profile, projects } from "@/content";

export const metadata: Metadata = {
  title: "Work",
  description: `Project gallery and engineering case studies by ${profile.name}.`,
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <PageTransitionWrapper>
      <PageHeader
        eyebrow="Selected Work"
        title="Projects & Case Studies"
        description="Filter and explore four documented builds across Android digital wellness, MITRE ATT&CK threat simulation, ADAS sensor fusion simulation, and UiPath/Flutter applications."
        badge={`${projects.length} Case Studies`}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Work" }]}
      />

      <SectionContainer>
        <ProjectGrid projects={projects} enableFilter headingLevel="h2" />
      </SectionContainer>

      <ContactCTA />
    </PageTransitionWrapper>
  );
}
