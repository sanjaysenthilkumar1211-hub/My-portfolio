import type { Metadata } from "next";
import Image from "next/image";
import { Award, Briefcase, Compass, Cpu, GraduationCap } from "lucide-react";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { ButtonLink } from "@/components/ui/Button";
import { Grid } from "@/components/ui/Grid";
import { PageHeader } from "@/components/ui/PageHeader";
import { PageTransitionWrapper } from "@/components/ui/PageTransitionWrapper";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { SocialLinks } from "@/components/ui/SocialLinks";
import {
  certifications,
  education,
  experience,
  profile,
  projects,
  ventures,
} from "@/content";
import { hasPublicAsset } from "@/lib/server-assets";

export const metadata: Metadata = {
  title: "About",
  description: `Personal introduction, academic foundation, engineering mindset, and business interests of ${profile.name}.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  const profilePhotoPath = profile.profileImage ?? "/images/profile.jpg";
  const hasProfilePhoto = hasPublicAsset(profilePhotoPath);
  const primaryVenture = ventures[0];
  const topCert = certifications[0];

  return (
    <PageTransitionWrapper>
      <PageHeader
        eyebrow="About Sanjay"
        title={`${profile.name} — ${profile.tagline}`}
        description={profile.professionalSummary}
        badge={`${profile.educationLabel} · ${profile.graduationYears}`}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
      />

      <SectionContainer>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <article className="editorial-card rounded-2xl p-6 sm:p-8">
              <p className="text-xs font-semibold tracking-[0.14em] text-accent uppercase">
                Personal Introduction
              </p>
              <h2 className="font-display mt-2 text-2xl font-semibold text-primary">
                Building with technical discipline and practical curiosity.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
                {profile.introduction}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
                &ldquo;{profile.brandStatement}&rdquo;
              </p>
            </article>

            <article className="editorial-card rounded-2xl p-6 sm:p-8">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-accent uppercase">
                <Cpu className="h-4 w-4" aria-hidden="true" />
                <span>Engineering Mindset & Areas of Interest</span>
              </div>
              <h2 className="font-display mt-2 text-2xl font-semibold text-primary">
                How I approach systems and products
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
                Across Android digital wellness (DAI 2.0), cybersecurity tooling (MITRE
                ATT&amp;CK threat simulation), ADAS sensor fusion simulation
                (EdgeFusionNet), and UiPath workflow automation, my focus is turning clear
                problem statements into structured software builds.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-border bg-background/70 p-4">
                  <h3 className="font-display text-sm font-semibold text-primary">
                    Personal Philosophy
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                    Combine clear communication, active listening, and adaptability with
                    steady hands-on software engineering.
                  </p>
                </div>
                <div className="rounded-xl border border-border bg-background/70 p-4">
                  <h3 className="font-display text-sm font-semibold text-primary">
                    Business Interests
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                    {primaryVenture.areas.join(" · ")}.
                  </p>
                </div>
              </div>
            </article>
          </div>

          <aside className="space-y-6 lg:col-span-5">
            <div className="editorial-card rounded-2xl p-6 sm:p-8">
              {hasProfilePhoto ? (
                <div className="relative mb-6 aspect-[4/5] w-full overflow-hidden rounded-xl border border-border bg-background">
                  <Image
                    src={profilePhotoPath}
                    alt={`Portrait of ${profile.name}`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 420px"
                    className="object-cover object-top"
                  />
                </div>
              ) : (
                <div className="mb-6 rounded-xl border border-dashed border-border-strong bg-background/70 p-4 text-xs text-ink-subtle">
                  Profile portrait optional — add{" "}
                  <code className="text-primary">public/images/profile.jpg</code> to
                  display a genuine photograph.
                </div>
              )}

              <h2 className="font-display text-lg font-semibold text-primary">
                Quick Facts
              </h2>
              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex justify-between gap-4 border-b border-border pb-2.5">
                  <dt className="text-ink-subtle">Location</dt>
                  <dd className="text-right font-medium text-primary">{profile.location}</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-border pb-2.5">
                  <dt className="text-ink-subtle">Projects</dt>
                  <dd className="font-medium text-primary">{projects.length} documented</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-border pb-2.5">
                  <dt className="text-ink-subtle">Roles & Internships</dt>
                  <dd className="font-medium text-primary">{experience.length} entries</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-ink-subtle">Certification</dt>
                  <dd className="text-right font-medium text-primary">
                    {topCert.title} ({topCert.assessmentScore} score)
                  </dd>
                </div>
              </dl>

              <div className="mt-6">
                <SocialLinks includeDirectContact size="sm" />
              </div>
            </div>

            <div className="editorial-card rounded-2xl p-6 sm:p-8">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-accent uppercase">
                <GraduationCap className="h-4 w-4" aria-hidden="true" />
                <span>Education</span>
              </div>
              <ul className="mt-4 space-y-4">
                {education.map((edu) => (
                  <li key={edu.id} className="border-b border-border pb-3 last:border-b-0 last:pb-0">
                    <p className="font-display text-sm font-semibold text-primary">
                      {edu.qualification}
                      {edu.field ? ` — ${edu.field}` : ""}
                    </p>
                    <p className="mt-1 text-xs text-ink-muted">{edu.institution}</p>
                    <p className="mt-0.5 text-xs text-ink-subtle">{edu.period}</p>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </SectionContainer>

      {/* Selected Highlights */}
      <SectionContainer divider className="bg-surface">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-accent uppercase">
              Selected Highlights
            </p>
            <h2 className="font-display mt-2 text-2xl font-semibold text-primary sm:text-3xl">
              Experience, Ventures & Certification
            </h2>
          </div>
          <ButtonLink href="/resume" variant="secondary" size="sm">
            View Full Resume
          </ButtonLink>
        </div>

        <Grid cols={3} gap="md">
          <div className="rounded-2xl border border-border bg-background/60 p-6">
            <Briefcase className="h-5 w-5 text-accent" aria-hidden="true" />
            <h3 className="font-display mt-3 text-lg font-semibold text-primary">
              Four Applied Roles
            </h3>
            <p className="mt-2 text-sm text-ink-muted">
              Admission consulting at SHASTHI GURU alongside internships in SEO, digital
              marketing, and web development.
            </p>
            <ButtonLink href="/experience" variant="ghost" size="sm" className="mt-4 px-0 text-accent">
              View Experience
            </ButtonLink>
          </div>

          <div className="rounded-2xl border border-border bg-background/60 p-6">
            <Award className="h-5 w-5 text-accent" aria-hidden="true" />
            <h3 className="font-display mt-3 text-lg font-semibold text-primary">
              Top Performer · {topCert.assessmentScore}
            </h3>
            <p className="mt-2 text-sm text-ink-muted">
              Completed the eight-week {topCert.provider} {topCert.title} programme with a{" "}
              {topCert.assessmentScore} final assessment score.
            </p>
            <ButtonLink href="/education" variant="ghost" size="sm" className="mt-4 px-0 text-accent">
              View Education
            </ButtonLink>
          </div>

          <div className="rounded-2xl border border-border bg-background/60 p-6">
            <Compass className="h-5 w-5 text-accent" aria-hidden="true" />
            <h3 className="font-display mt-3 text-lg font-semibold text-primary">
              {primaryVenture.name}
            </h3>
            <p className="mt-2 text-sm text-ink-muted">
              Entrepreneurial interests spanning education consulting, real estate research,
              IT solutions, and digital business presence.
            </p>
            <ButtonLink href="/ventures" variant="ghost" size="sm" className="mt-4 px-0 text-accent">
              Explore Ventures
            </ButtonLink>
          </div>
        </Grid>
      </SectionContainer>

      <ContactCTA />
    </PageTransitionWrapper>
  );
}
