import type { Metadata } from "next";
import { CertificationCard } from "@/components/education/CertificationCard";
import { EducationCard } from "@/components/education/EducationCard";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { Grid } from "@/components/ui/Grid";
import { PageHeader } from "@/components/ui/PageHeader";
import { PageTransitionWrapper } from "@/components/ui/PageTransitionWrapper";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { certifications, education, profile } from "@/content";

export const metadata: Metadata = {
  title: "Education & Certification",
  description: `Academic qualifications and Internshala Digital Marketing certification of ${profile.name}.`,
  alternates: { canonical: "/education" },
};

export default function EducationPage() {
  return (
    <PageTransitionWrapper>
      <PageHeader
        eyebrow="Education & Credentials"
        title="Academic Foundation & Certification"
        description="Formal Computer Science and Engineering (Artificial Intelligence) studies paired with certified digital marketing training."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Education" }]}
      />

      <SectionContainer>
        <SectionHeading
          eyebrow="Academic Timeline"
          title="Degrees & Schooling"
          description="Chronological academic qualifications from 2021 through 2027."
        />

        <Grid cols={2} gap="lg">
          {education.map((entry) => (
            <EducationCard key={entry.id} entry={entry} />
          ))}
        </Grid>
      </SectionContainer>

      <SectionContainer divider className="bg-surface">
        <SectionHeading
          eyebrow="Certified Training"
          title="Digital Marketing Achievement"
          description="Assessment score applies strictly to the Internshala Trainings eight-week programme."
        />

        <div className="space-y-6">
          {certifications.map((cert) => (
            <CertificationCard key={cert.id} certification={cert} />
          ))}
        </div>
      </SectionContainer>

      <ContactCTA />
    </PageTransitionWrapper>
  );
}
