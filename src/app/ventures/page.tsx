import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Building2, Calendar, MapPin } from "lucide-react";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { PageHeader } from "@/components/ui/PageHeader";
import { PageTransitionWrapper } from "@/components/ui/PageTransitionWrapper";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { VentureCard } from "@/components/ventures/VentureCard";
import { experience, profile, ventures } from "@/content";

export const metadata: Metadata = {
  title: "Ventures",
  description: `Company profile and entrepreneurial areas for SHASTHI GURU and ${profile.name}'s business interests.`,
  alternates: { canonical: "/ventures" },
};

export default function VenturesPage() {
  const shasthiGuruEmployment = experience.find(
    (entry) => entry.id === "shasthi-guru-admission-consultant"
  );

  return (
    <PageTransitionWrapper>
      <PageHeader
        eyebrow="Ventures & Entrepreneurship"
        title="SHASTHI GURU & Business Interests"
        description="Editorial overview of Sanjay's entrepreneurial areas of interest, clearly distinguished from the formal Admission Consultant role recorded on the resume."
        badge="Entrepreneurial Profile"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Ventures" }]}
      />

      <SectionContainer>
        <SectionHeading
          eyebrow="Areas of Activity"
          title="Entrepreneurial Direction"
          description="Focused across education support, real estate research, IT solutions, and digital business presence — presented honestly without fabricated corporate metrics."
        />

        <div className="space-y-6">
          {ventures.map((venture) => (
            <VentureCard key={venture.id} venture={venture} />
          ))}
        </div>
      </SectionContainer>

      {shasthiGuruEmployment && (
        <SectionContainer divider className="bg-surface">
          <SectionHeading
            eyebrow="Verified Employment Boundary"
            title="Resume-Listed Role at SHASTHI GURU"
            description="Kept explicitly separate from broader entrepreneurial interests in line with content integrity guidelines."
          />

          <article className="editorial-card rounded-2xl p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-accent uppercase">
                  <Building2 className="h-4 w-4" aria-hidden="true" />
                  <span>{shasthiGuruEmployment.category}</span>
                </span>
                <h3 className="font-display mt-2 text-xl font-semibold text-primary">
                  {shasthiGuruEmployment.role} — {shasthiGuruEmployment.organization}
                </h3>
              </div>

              <div className="flex flex-col gap-1 text-xs text-ink-muted sm:items-end">
                <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1 font-medium text-primary">
                  <Calendar className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  <span>{shasthiGuruEmployment.displayDate}</span>
                </span>
                <span className="inline-flex items-center gap-1 text-ink-subtle">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{shasthiGuruEmployment.location}</span>
                </span>
              </div>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
              {shasthiGuruEmployment.description}
            </p>

            <Link
              href="/experience"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
            >
              <span>View full Professional Experience timeline</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </article>
        </SectionContainer>
      )}

      <ContactCTA />
    </PageTransitionWrapper>
  );
}
