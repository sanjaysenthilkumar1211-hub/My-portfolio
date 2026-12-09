import type { Metadata } from "next";
import { ExperienceTimeline } from "@/components/experience/ExperienceTimeline";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { PageHeader } from "@/components/ui/PageHeader";
import { PageTransitionWrapper } from "@/components/ui/PageTransitionWrapper";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { experience, profile } from "@/content";

export const metadata: Metadata = {
  title: "Experience",
  description: `Professional experience and internships of ${profile.name} across admission consulting, SEO, digital marketing, and web development.`,
  alternates: { canonical: "/experience" },
};

export default function ExperiencePage() {
  return (
    <PageTransitionWrapper>
      <PageHeader
        eyebrow="Experience"
        title="Professional Timeline"
        description="Chronological record of verified consulting and internship roles with exact dates, organizations, and locations."
        badge={`${experience.length} Verified Entries`}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Experience" }]}
      />

      <SectionContainer>
        <ExperienceTimeline items={experience} headingLevel="h2" />
      </SectionContainer>

      <ContactCTA />
    </PageTransitionWrapper>
  );
}
