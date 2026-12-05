import Image from "next/image";
import Link from "next/link";
import {
  assets,
  caseStudyNavLinks,
  primaryNavLinks,
  profile,
  secondaryNavLinks,
} from "@/content";

/**
 * Shared editorial footer linking all portfolio routes and official contact channels.
 */
export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-[1240px] px-5 py-14 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-3">
              <Image
                src={assets.brandEmblem}
                alt={`${profile.name} geometric orbital emblem`}
                width={32}
                height={32}
                loading="eager"
                className="rounded-lg"
              />
              <div>
                <p className="font-display text-sm font-semibold tracking-tight text-primary uppercase">
                  {profile.name}
                </p>
                <p className="text-xs text-ink-subtle">{profile.tagline}</p>
              </div>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-muted">
              {profile.brandStatement}
            </p>
            <p className="mt-3 text-xs text-ink-subtle">{profile.location}</p>
          </div>

          <div>
            <h2 className="font-display text-xs font-semibold tracking-[0.12em] text-primary uppercase">
              Portfolio
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[...primaryNavLinks, ...secondaryNavLinks].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-ink-muted transition-colors hover:text-accent"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-display text-xs font-semibold tracking-[0.12em] text-primary uppercase">
              Case Studies
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {caseStudyNavLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-ink-muted transition-colors hover:text-accent"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-display text-xs font-semibold tracking-[0.12em] text-primary uppercase">
              Connect
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-muted">
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="break-all transition-colors hover:text-accent"
                >
                  {profile.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${profile.phone.replace(/\s+/g, "")}`}
                  className="transition-colors hover:text-accent"
                >
                  {profile.phone}
                </a>
              </li>
              {profile.socialLinks.map((social) => (
                <li key={social.platform}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-accent"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-border pt-6 text-xs text-ink-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} {profile.name} All rights reserved.</p>
          <p>Next.js App Router · TypeScript · Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
