import Image from "next/image";
import { ArrowRight, Briefcase, Code2, Cpu, Globe } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { StaggerContainer, StaggerItem } from "@/components/animations/StaggerContainer";
import { CertificationCard } from "@/components/education/CertificationCard";
import { EducationCard } from "@/components/education/EducationCard";
import { ExperienceTimeline } from "@/components/experience/ExperienceTimeline";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { HeroSection } from "@/components/sections/HeroSection";
import { SkillConstellation } from "@/components/skills/SkillConstellation";
import { ButtonLink } from "@/components/ui/Button";
import { Grid } from "@/components/ui/Grid";
import { PageTransitionWrapper } from "@/components/ui/PageTransitionWrapper";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { VentureCard } from "@/components/ventures/VentureCard";
import {
  certifications,
  education,
  experience,
  profile,
  projects,
  skillCategories,
  ventures,
} from "@/content";
import { hasPublicAsset } from "@/lib/server-assets";

const IDENTITY_PILLARS = [
  {
    icon: Cpu,
    title: "Artificial Intelligence",
    summary:
      "B.Tech specialisation in AI with practical work on behavioural analysis systems and multi-sensor ADAS perception prototypes.",
  },
  {
    icon: Code2,
    title: "Software Development",
    summary:
      "Full-stack web and Android mobile development across React, TypeScript, Node.js, Flutter, Kotlin, MySQL, and Firebase.",
  },
  {
    icon: Briefcase,
    title: "Automation",
    summary:
      "Process automation workflows built with UiPath Studio and UiPath Orchestrator across email, Excel/PDF, and browser tasks.",
  },
  {
    icon: Globe,
    title: "Digital Business",
    summary:
      "Hands-on exposure to SEO, campaign operations, student consulting, and entrepreneurial interests around SHASTHI GURU.",
  },
];

export default function HomePage() {
  const resumePath = profile.resumePdf ?? "/resume.pdf";
  const hasResumePdf = hasPublicAsset(resumePath);
  const profilePhotoPath = profile.profileImage ?? "/images/profile.jpg";
  const hasProfilePhoto = hasPublicAsset(profilePhotoPath);
  const primaryDegree = education[0];

  return (
    <PageTransitionWrapper>
      {/* Section 01 — Hero */}
      <HeroSection hasResumePdf={hasResumePdf} resumePath={resumePath} />

      {/* Section 02 — Professional Identity */}
      <SectionContainer spacing="tight" className="bg-surface">
        <Reveal>
          <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <p className="text-xs font-semibold tracking-[0.14em] text-accent uppercase">
              Core Disciplines
            </p>
            <p className="text-xs text-ink-subtle">
              {profile.location} · {profile.tagline}
            </p>
          </div>
        </Reveal>

        <StaggerContainer className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {IDENTITY_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <StaggerItem key={pillar.title}>
                <div className="h-full rounded-2xl border border-border bg-background/60 p-5 transition-colors hover:border-border-strong">
                  <Icon className="h-5 w-5 text-accent" aria-hidden="true" />
                  <h2 className="font-display mt-3.5 text-lg font-semibold text-primary">
                    {pillar.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {pillar.summary}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </SectionContainer>

      {/* Section 03 — About Preview */}
      <SectionContainer id="about" divider>
        <Reveal>
          <SectionHeading
            eyebrow="About Sanjay"
            title="Engineering craft paired with business perspective."
            description={profile.professionalSummary}
            action={
              <ButtonLink href="/about" variant="secondary" size="sm">
                <span>Full Profile</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </ButtonLink>
            }
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <div className="editorial-card h-full rounded-2xl p-6 sm:p-8">
              <h3 className="font-display text-xl font-semibold text-primary">
                Introduction & Direction
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                {profile.introduction}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-4 border-t border-border pt-6 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-semibold tracking-wider text-accent uppercase">
                    Academic Background
                  </p>
                  <p className="mt-1.5 text-sm font-medium text-primary">
                    {primaryDegree.qualification} — {primaryDegree.field}
                  </p>
                  <p className="mt-1 text-xs text-ink-subtle">
                    {primaryDegree.institution} ({primaryDegree.period})
                  </p>
                </div>

                <div>
                  <p className="text-xs font-semibold tracking-wider text-accent uppercase">
                    Technical & Entrepreneurial Focus
                  </p>
                  <p className="mt-1.5 text-sm text-ink-muted">
                    Software systems, RPA workflows, digital marketing, and business
                    development initiatives.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-5">
            <div className="editorial-card flex h-full flex-col justify-between rounded-2xl p-6 sm:p-8">
              {hasProfilePhoto ? (
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-border bg-background">
                  <Image
                    src={profilePhotoPath}
                    alt={`Portrait of ${profile.name}`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 420px"
                    className="object-cover"
                  />
                </div>
              ) : (
                <div className="rounded-xl border border-dashed border-border-strong bg-background/70 p-6">
                  <p className="text-xs font-semibold tracking-[0.12em] text-accent uppercase">
                    Brand Statement
                  </p>
                  <p className="font-display mt-3 text-xl font-semibold leading-snug text-primary">
                    &ldquo;{profile.brandStatement}&rdquo;
                  </p>
                  <p className="mt-4 text-xs text-ink-subtle">
                    Portrait photograph optional — add{" "}
                    <code className="text-primary">public/images/profile.jpg</code> when
                    ready.
                  </p>
                </div>
              )}

              <div className="mt-6 flex flex-wrap gap-3">
                <ButtonLink href="/about" variant="primary" size="sm">
                  Read About Page
                </ButtonLink>
                <ButtonLink href="/contact" variant="secondary" size="sm">
                  Contact Sanjay
                </ButtonLink>
              </div>
            </div>
          </Reveal>
        </div>
      </SectionContainer>

      {/* Section 04 — Featured Projects */}
      <SectionContainer id="selected-work" divider className="bg-surface">
        <Reveal>
          <SectionHeading
            eyebrow="Selected Work"
            title="Projects & Engineering Case Studies"
            description="Four documented builds spanning Android digital wellness, MITRE ATT&CK cybersecurity simulation, ADAS sensor fusion simulation, and UiPath/Flutter applications."
            action={
              <ButtonLink href="/work" variant="secondary" size="sm">
                <span>Explore All Projects</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </ButtonLink>
            }
          />
        </Reveal>

        <StaggerContainer className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-10">
          {projects.map((project) => (
            <StaggerItem key={project.slug}>
              <ProjectCard project={project} className="h-full" />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </SectionContainer>

      {/* Section 05 — Capabilities & Skill Constellation */}
      <SectionContainer id="capabilities" divider>
        <Reveal>
          <SectionHeading
            eyebrow="Capabilities"
            title="Interactive Skill Constellation"
            description="Select any of the five domain nodes to inspect verified skills and supported portfolio evidence."
            action={
              <ButtonLink href="/skills" variant="secondary" size="sm">
                <span>Open Skills Page</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </ButtonLink>
            }
          />
        </Reveal>

        <Reveal delay={0.06}>
          <SkillConstellation
            categories={skillCategories}
            projects={projects}
            experiences={experience}
          />
        </Reveal>
      </SectionContainer>

      {/* Section 06 — Experience */}
      <SectionContainer id="experience" divider className="bg-surface">
        <Reveal>
          <SectionHeading
            eyebrow="Experience"
            title="Professional Timeline"
            description="Roles and internships across student admission consulting, SEO, digital marketing, and web development."
            action={
              <ButtonLink href="/experience" variant="secondary" size="sm">
                <span>Full Timeline</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </ButtonLink>
            }
          />
        </Reveal>

        <ExperienceTimeline items={experience} />
      </SectionContainer>

      {/* Section 07 — Education and Certification */}
      <SectionContainer id="education" divider>
        <Reveal>
          <SectionHeading
            eyebrow="Academic & Credentials"
            title="Education & Certification"
            description="Formal computer science studies paired with certified digital marketing training."
            action={
              <ButtonLink href="/education" variant="secondary" size="sm">
                <span>View Education</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </ButtonLink>
            }
          />
        </Reveal>

        <Grid cols={2} gap="lg">
          {education.map((entry) => (
            <Reveal key={entry.id}>
              <EducationCard entry={entry} />
            </Reveal>
          ))}
        </Grid>

        <div className="mt-6 space-y-6">
          {certifications.map((cert) => (
            <Reveal key={cert.id} delay={0.06}>
              <CertificationCard certification={cert} />
            </Reveal>
          ))}
        </div>
      </SectionContainer>

      {/* Section 08 — Ventures */}
      <SectionContainer id="ventures" divider className="bg-surface">
        <Reveal>
          <SectionHeading
            eyebrow="Ventures"
            title="SHASTHI GURU & Business Interests"
            description="Entrepreneurial focus areas maintained separately from the formal Admission Consultant role recorded on the resume."
            action={
              <ButtonLink href="/ventures" variant="secondary" size="sm">
                <span>Explore Ventures</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </ButtonLink>
            }
          />
        </Reveal>

        <div className="space-y-6">
          {ventures.map((venture) => (
            <Reveal key={venture.id}>
              <VentureCard venture={venture} />
            </Reveal>
          ))}
        </div>
      </SectionContainer>

      {/* Section 09 — Contact */}
      <Reveal>
        <ContactCTA />
      </Reveal>
    </PageTransitionWrapper>
  );
}
