import { education, profile, skillCategories } from "@/content";

export function getSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) return configured.replace(/\/+$/, "");

  const vercelUrl = process.env.VERCEL_URL?.trim();
  if (vercelUrl) return `https://${vercelUrl.replace(/\/+$/, "")}`;

  return "http://localhost:3000";
}

export function isIndexingAllowed(): boolean {
  if (process.env.VERCEL_ENV === "preview") return false;
  if (process.env.ALLOW_INDEXING === "false") return false;
  return true;
}

/**
 * Generates strictly verified Schema.org Person + WebSite structured data
 * using only approved facts from src/content/.
 */
export function buildStructuredData() {
  const siteUrl = getSiteUrl();
  const university = education[0];
  const primarySkills = skillCategories[0]?.skills ?? [];

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: `${profile.name.toUpperCase()} — ${profile.tagline}`,
        description: profile.professionalSummary,
        inLanguage: "en",
      },
      {
        "@type": "Person",
        "@id": `${siteUrl}/#person`,
        name: profile.name,
        url: siteUrl,
        email: `mailto:${profile.email}`,
        description: profile.professionalSummary,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Udumalpet",
          addressRegion: "Tamil Nadu",
          addressCountry: "IN",
        },
        sameAs: [profile.linkedin, profile.github],
        alumniOf: university
          ? {
              "@type": "CollegeOrUniversity",
              name: university.institution,
            }
          : undefined,
        knowsAbout: [...primarySkills],
      },
    ],
  };
}

