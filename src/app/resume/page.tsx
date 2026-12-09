import type { Metadata } from "next";
import { Clock, Download, ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { PageTransitionWrapper } from "@/components/ui/PageTransitionWrapper";
import { SectionContainer } from "@/components/ui/SectionContainer";
import {
  certifications,
  education,
  experience,
  profile,
  projects,
  skillCategories,
} from "@/content";
import { hasPublicAsset } from "@/lib/server-assets";

export const metadata: Metadata = {
  title: "Resume",
  description: `Structured resume and PDF availability for ${profile.name} (${profile.educationLabel}).`,
  alternates: { canonical: "/resume" },
};

export default function ResumePage() {
  const resumePath = profile.resumePdf ?? "/resume.pdf";
  const hasResumePdf = hasPublicAsset(resumePath);

  return (
    <PageTransitionWrapper>
      <PageHeader
        eyebrow="Curriculum Vitae"
        title={`Resume — ${profile.name}`}
        description={profile.professionalSummary}
        badge={hasResumePdf ? "PDF Ready" : "PDF Pending Upload"}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Resume" }]}
      />

      <SectionContainer>
        {/* PDF Status & Optional Preview */}
        <div className="editorial-card rounded-2xl p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-display text-xl font-semibold text-primary">
                Resume PDF Document
              </h2>
              <p className="mt-1.5 text-sm text-ink-muted">
                {hasResumePdf
                  ? "Verified PDF document is available for direct download and preview below."
                  : "No resume PDF file has been uploaded to public/resume.pdf yet. A full structured summary of verified credentials appears below."}
              </p>
            </div>

            {hasResumePdf ? (
              <div className="flex flex-wrap gap-3">
                <a
                  href={resumePath}
                  download
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-medium text-on-primary transition-colors hover:bg-primary-hover"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume PDF</span>
                </a>
                <a
                  href={resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-border-strong bg-surface px-4 text-sm font-medium text-primary transition-colors hover:border-primary"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  <span>Open in New Tab</span>
                </a>
              </div>
            ) : (
              <span className="inline-flex w-fit items-center gap-2 rounded-xl border border-dashed border-border-strong bg-background px-4 py-2.5 text-xs font-medium text-ink-subtle">
                <Clock className="h-4 w-4 text-accent" aria-hidden="true" />
                <span>Resume PDF pending upload</span>
              </span>
            )}
          </div>

          {hasResumePdf && (
            <div className="mt-6 overflow-hidden rounded-xl border border-border bg-background">
              <iframe
                src={resumePath}
                title={`${profile.name} Resume PDF Preview`}
                className="h-[640px] w-full"
              />
            </div>
          )}
        </div>

        {/* Structured Web CV */}
        <div className="editorial-card mt-8 rounded-2xl p-6 sm:p-10">
          <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 md:flex-row md:items-end">
            <div>
              <h2 className="font-display text-2xl font-semibold text-primary sm:text-3xl">
                {profile.name}
              </h2>
              <p className="mt-1 text-sm font-medium text-accent">
                {profile.educationLabel} ({profile.graduationYears})
              </p>
            </div>

            <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-ink-muted">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                <span>{profile.location}</span>
              </span>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-1.5 hover:text-accent"
              >
                <Mail className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                <span>{profile.email}</span>
              </a>
              <a
                href={`tel:${profile.phone.replace(/\s+/g, "")}`}
                className="inline-flex items-center gap-1.5 hover:text-accent"
              >
                <Phone className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                <span>{profile.phone}</span>
              </a>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-7">
              <section>
                <h3 className="font-display text-xs font-semibold tracking-[0.14em] text-accent uppercase">
                  Professional Experience
                </h3>
                <ul className="mt-4 space-y-5">
                  {experience.map((item) => (
                    <li key={item.id} className="border-b border-border pb-4 last:border-b-0 last:pb-0">
                      <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-center">
                        <p className="font-display text-base font-semibold text-primary">
                          {item.role} · {item.organization}
                        </p>
                        <span className="text-xs font-medium text-ink-subtle">
                          {item.displayDate}
                        </span>
                      </div>
                      <p className="text-xs text-ink-subtle">{item.location}</p>
                      <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                        {item.description}
                      </p>
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h3 className="font-display text-xs font-semibold tracking-[0.14em] text-accent uppercase">
                  Projects
                </h3>
                <ul className="mt-4 space-y-4">
                  {projects.map((project) => (
                    <li key={project.slug} className="border-b border-border pb-4 last:border-b-0 last:pb-0">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="font-display text-base font-semibold text-primary">
                          {project.subtitle
                            ? `${project.title}: ${project.subtitle}`
                            : project.title}
                        </p>
                        <span className="text-xs text-ink-subtle">{project.statusLabel}</span>
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                        {project.summary}
                      </p>
                      <p className="mt-1.5 text-xs font-medium text-ink-subtle">
                        {project.technologies.join(" · ")}
                      </p>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            <div className="space-y-8 lg:col-span-5">
              <section>
                <h3 className="font-display text-xs font-semibold tracking-[0.14em] text-accent uppercase">
                  Education & Certification
                </h3>
                <ul className="mt-4 space-y-4">
                  {education.map((edu) => (
                    <li key={edu.id} className="rounded-xl border border-border bg-background/60 p-4">
                      <p className="font-display text-sm font-semibold text-primary">
                        {edu.qualification}
                        {edu.field ? ` — ${edu.field}` : ""}
                      </p>
                      <p className="mt-1 text-xs text-ink-muted">{edu.institution}</p>
                      <p className="mt-0.5 text-xs text-ink-subtle">{edu.period}</p>
                    </li>
                  ))}
                  {certifications.map((cert) => (
                    <li key={cert.id} className="rounded-xl border border-border bg-background/60 p-4">
                      <p className="font-display text-sm font-semibold text-primary">
                        {cert.title} — {cert.provider}
                      </p>
                      <p className="mt-1 text-xs text-ink-muted">
                        {cert.duration} ({cert.period})
                      </p>
                      <p className="mt-1 text-xs font-semibold text-accent">
                        Final assessment score: {cert.assessmentScore} · {cert.recognition}
                      </p>
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h3 className="font-display text-xs font-semibold tracking-[0.14em] text-accent uppercase">
                  Skills
                </h3>
                <ul className="mt-4 space-y-3">
                  {skillCategories.map((cat) => (
                    <li key={cat.id}>
                      <p className="text-xs font-semibold text-primary">{cat.title}</p>
                      <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                        {cat.skills.join(", ")}
                      </p>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3 border-t border-border pt-6">
            <ButtonLink href="/work" variant="primary" size="sm">
              Explore Case Studies
            </ButtonLink>
            <ButtonLink href="/contact" variant="secondary" size="sm">
              Contact Directly
            </ButtonLink>
          </div>
        </div>
      </SectionContainer>
    </PageTransitionWrapper>
  );
}
