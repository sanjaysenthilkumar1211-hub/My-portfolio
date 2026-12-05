import type { Metadata } from "next";
import { Reveal } from "@/components/animations/Reveal";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { SkillCategorySelector } from "@/components/skills/SkillCategorySelector";
import { SkillConstellation } from "@/components/skills/SkillConstellation";
import { Grid } from "@/components/ui/Grid";
import { PageHeader } from "@/components/ui/PageHeader";
import { PageTransitionWrapper } from "@/components/ui/PageTransitionWrapper";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { experience, profile, projects, skillCategories } from "@/content";

export const metadata: Metadata = {
  title: "Skills",
  description: `Programming, data and automation, digital marketing, office tools, and professional skills of ${profile.name}.`,
  alternates: { canonical: "/skills" },
};

export default function SkillsPage() {
  return (
    <PageTransitionWrapper>
      <PageHeader
        eyebrow="Capabilities"
        title="Technical & Professional Skills"
        description="Explore all five verified capability categories via the interactive skill constellation or the accessible tab explorer. No fabricated proficiency scores are used."
        badge={`${skillCategories.length} Categories`}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Skills" }]}
      />

      <SectionContainer>
        <Reveal>
          <SectionHeading
            eyebrow="Connected Network"
            title="Skill Constellation"
            description="Select any domain node to examine its verified skills and supported portfolio evidence."
          />
        </Reveal>

        <Reveal delay={0.05}>
          <SkillConstellation
            categories={skillCategories}
            projects={projects}
            experiences={experience}
          />
        </Reveal>
      </SectionContainer>

      <SectionContainer divider className="bg-surface">
        <Reveal>
          <SectionHeading
            eyebrow="Accessible Tab Explorer"
            title="Browse by Category"
            description="Keyboard-accessible tablist alternative across all five skill categories."
          />
        </Reveal>

        <SkillCategorySelector
          categories={skillCategories}
          projects={projects}
          experiences={experience}
        />
      </SectionContainer>

      <SectionContainer divider>
        <Reveal>
          <SectionHeading
            eyebrow="Complete Index"
            title="All Skill Categories at a Glance"
            description="Full structured inventory transcribed directly from Sanjay's profile."
          />
        </Reveal>

        <Grid cols={2} gap="md">
          {skillCategories.map((group) => (
            <div
              key={group.id}
              className="rounded-2xl border border-border bg-surface p-6"
            >
              <h3 className="font-display text-lg font-semibold text-primary">
                {group.title}
              </h3>
              <p className="mt-1.5 text-sm text-ink-subtle">{group.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-border bg-background px-3 py-1.5 text-xs font-medium text-primary"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </Grid>
      </SectionContainer>

      <ContactCTA />
    </PageTransitionWrapper>
  );
}
