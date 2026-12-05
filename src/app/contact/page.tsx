import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact/ContactForm";
import { PageHeader } from "@/components/ui/PageHeader";
import { PageTransitionWrapper } from "@/components/ui/PageTransitionWrapper";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { profile } from "@/content";

export const metadata: Metadata = {
  title: "Contact",
  description: `Direct contact channels, social links, and message composer for ${profile.name} in ${profile.location}.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <PageTransitionWrapper>
      <PageHeader
        eyebrow="Contact"
        title="Have an idea worth building?"
        description="I'm interested in meaningful collaborations, technology opportunities and ambitious projects. Reach out directly via email, phone, or social channels."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />

      <SectionContainer>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="editorial-card rounded-2xl p-6 sm:p-8">
              <h2 className="font-display text-xl font-semibold text-primary">
                Direct Channels
              </h2>
              <ul className="mt-5 space-y-5 text-sm text-ink-muted">
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold text-ink-subtle uppercase">Email</p>
                    <a
                      href={`mailto:${profile.email}`}
                      className="mt-0.5 block break-all font-medium text-primary hover:text-accent"
                    >
                      {profile.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold text-ink-subtle uppercase">Phone</p>
                    <a
                      href={`tel:${profile.phone.replace(/\s+/g, "")}`}
                      className="mt-0.5 block font-medium text-primary hover:text-accent"
                    >
                      {profile.phone}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold text-ink-subtle uppercase">
                      Location
                    </p>
                    <p className="mt-0.5 font-medium text-primary">{profile.location}</p>
                  </div>
                </li>
              </ul>

              <div className="mt-7 border-t border-border pt-6">
                <p className="mb-3 text-xs font-semibold text-ink-subtle uppercase">
                  Social Profiles
                </p>
                <SocialLinks />
              </div>
            </div>
          </div>

          <div className="editorial-card rounded-2xl p-6 sm:p-8 lg:col-span-7">
            <h2 className="font-display text-xl font-semibold text-primary">
              Send a Message
            </h2>
            <p className="mt-1.5 mb-6 text-sm text-ink-muted">
              Validate your enquiry below and open a ready-to-send email draft.
            </p>
            <ContactForm />
          </div>
        </div>
      </SectionContainer>
    </PageTransitionWrapper>
  );
}
