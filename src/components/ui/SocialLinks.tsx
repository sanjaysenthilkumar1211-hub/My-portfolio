import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { profile } from "@/content";
import { cn } from "@/lib/utils";

interface SocialLinksProps {
  includeDirectContact?: boolean;
  size?: "sm" | "md";
  className?: string;
}

/**
 * Reusable link row for Sanjay's verified social profiles and optional direct contact links.
 */
export function SocialLinks({
  includeDirectContact = false,
  size = "md",
  className,
}: SocialLinksProps) {
  const pillClasses = cn(
    "inline-flex items-center gap-1.5 rounded-xl border border-border-strong bg-surface font-medium text-primary transition-colors hover:border-primary hover:bg-background",
    size === "sm" ? "px-3 py-1.5 text-xs" : "px-4 py-2.5 text-sm"
  );

  return (
    <div className={cn("flex flex-wrap items-center gap-2.5", className)}>
      {includeDirectContact && (
        <>
          <a href={`mailto:${profile.email}`} className={pillClasses}>
            <Mail className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            <span>Email</span>
          </a>
          <a
            href={`tel:${profile.phone.replace(/\s+/g, "")}`}
            className={pillClasses}
          >
            <Phone className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            <span>Call</span>
          </a>
        </>
      )}

      {profile.socialLinks.map((social) => (
        <a
          key={social.platform}
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          className={pillClasses}
        >
          <span>{social.label}</span>
          <ArrowUpRight className="h-3.5 w-3.5 text-ink-subtle" aria-hidden="true" />
        </a>
      ))}
    </div>
  );
}

