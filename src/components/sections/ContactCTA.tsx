import { Mail, MapPin, Phone } from "lucide-react";
import { profile } from "@/content";
import { ButtonLink } from "@/components/ui/Button";
import { SectionContainer } from "@/components/ui/SectionContainer";

/**
 * Reusable editorial contact banner (Section 09 on Homepage and shared CTA).
 */
export function ContactCTA() {
  return (
    <SectionContainer id="contact" divider>
      <div className="relative overflow-hidden rounded-3xl border border-[#1f2937] bg-[#111827] p-8 text-white shadow-sm dark:border-[#334155] sm:p-12 lg:p-14">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.14em] text-secondary uppercase">
              Let&apos;s Connect
            </p>
            <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Have an idea worth building?
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-gray-200 sm:text-base">
              I&apos;m interested in meaningful collaborations, technology opportunities and
              ambitious projects.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <ButtonLink href={`mailto:${profile.email}`} variant="accent" size="md">
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Email Me</span>
              </ButtonLink>
              {profile.socialLinks.map((social) => (
                <a
                  key={social.platform}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center justify-center rounded-xl border border-white/20 bg-white/5 px-5 text-sm font-medium text-white transition-colors hover:border-white/40 hover:bg-white/10"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 lg:col-span-5">
            <h3 className="font-display text-xs font-semibold tracking-[0.14em] text-secondary uppercase">
              Direct Contact Details
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm">
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <a
                  href={`mailto:${profile.email}`}
                  className="break-all text-white/90 transition-colors hover:text-white"
                >
                  {profile.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <a
                  href={`tel:${profile.phone.replace(/\s+/g, "")}`}
                  className="text-white/90 transition-colors hover:text-white"
                >
                  {profile.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <span className="text-white/90">{profile.location}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </SectionContainer>
  );
}

