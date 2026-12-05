import {
  certifications,
  education,
  experience,
  profile,
  projects,
  skillCategories,
  ventures,
} from "@/content";

export interface KnowledgeChunk {
  readonly id: string;
  readonly title: string;
  readonly route: string;
  readonly routeLabel: string;
  readonly keywords: readonly string[];
  readonly content: string;
}

export interface RouteSuggestion {
  readonly label: string;
  readonly href: string;
}

/**
 * Approved knowledge base generated exclusively from centralized src/content/ modules.
 * Guarantees zero duplicated or fabricated portfolio claims.
 */
export const PORTFOLIO_KNOWLEDGE_BASE: readonly KnowledgeChunk[] = [
  {
    id: "profile-overview",
    title: "Identity, Brand & Background",
    route: "/about",
    routeLabel: "About Sanjay",
    keywords: [
      "sanjay",
      "about",
      "who",
      "background",
      "summary",
      "profile",
      "brand",
      "ideas",
      "intelligence",
      "udumalpet",
      "location",
      "student",
      "btech",
      "ai",
    ],
    content: [
      `Name: ${profile.name}`,
      `Tagline: ${profile.tagline}`,
      `Brand Statement: ${profile.brandStatement}`,
      `Location: ${profile.location}`,
      `Education Label: ${profile.educationLabel} (${profile.graduationYears})`,
      `Introduction: ${profile.introduction}`,
      `Professional Summary: ${profile.professionalSummary}`,
    ].join("\n"),
  },
  {
    id: "contact-details",
    title: "Contact Information & Links",
    route: "/contact",
    routeLabel: "Contact Page",
    keywords: [
      "contact",
      "email",
      "phone",
      "call",
      "reach",
      "linkedin",
      "github",
      "hire",
      "connect",
      "location",
      "udumalpet",
    ],
    content: [
      `Email: ${profile.email}`,
      `Phone: ${profile.phone}`,
      `Location: ${profile.location}`,
      `LinkedIn: ${profile.linkedin}`,
      `GitHub: ${profile.github}`,
      "Resume page: /resume (note: resume PDF download is active only when public/resume.pdf is supplied).",
    ].join("\n"),
  },
  ...skillCategories.map((cat) => ({
    id: `skill-${cat.id}`,
    title: `Skills — ${cat.title}`,
    route: "/skills",
    routeLabel: "Skills & Constellation",
    keywords: [
      "skill",
      "skills",
      "tech",
      "stack",
      "tools",
      cat.title.toLowerCase(),
      ...cat.skills.map((s) => s.toLowerCase()),
    ],
    content: `${cat.title}: ${cat.description} Listed skills (no mastery percentages claimed): ${cat.skills.join(", ")}.`,
  })),
  ...experience.map((exp) => ({
    id: `exp-${exp.id}`,
    title: `Experience — ${exp.role} at ${exp.organization}`,
    route: "/experience",
    routeLabel: "Experience Timeline",
    keywords: [
      "experience",
      "work",
      "intern",
      "internship",
      "job",
      "role",
      exp.role.toLowerCase(),
      exp.organization.toLowerCase(),
      exp.location.toLowerCase(),
      exp.category.toLowerCase(),
    ],
    content: `${exp.role} at ${exp.organization} (${exp.location}) | Dates: ${exp.displayDate} | Category: ${exp.category} | Description: ${exp.description}`,
  })),
  ...projects.map((project) => ({
    id: `project-${project.slug}`,
    title: project.subtitle ? `${project.title}: ${project.subtitle}` : project.title,
    route: `/work/${project.slug}`,
    routeLabel: `Case Study: ${project.title}`,
    keywords: [
      "project",
      "projects",
      "work",
      "case study",
      project.title.toLowerCase(),
      ...(project.subtitle ? [project.subtitle.toLowerCase()] : []),
      project.category.toLowerCase(),
      project.format.toLowerCase(),
      ...project.technologies.map((t) => t.toLowerCase()),
    ],
    content: [
      `Project ${project.number}: ${project.subtitle ? `${project.title}: ${project.subtitle}` : project.title}`,
      `Category: ${project.category} | Format: ${project.format} | Status: ${project.statusLabel}`,
      `Technologies: ${project.technologies.join(", ")}`,
      `Summary: ${project.summary}`,
      `Repository URL: ${project.repositoryUrl ?? "Not publicly linked"} | Live Demo URL: ${project.liveDemoUrl ?? "Not supplied"}`,
    ].join("\n"),
  })),
  {
    id: "education-and-certifications",
    title: "Education & Certification",
    route: "/education",
    routeLabel: "Education & Certification",
    keywords: [
      "education",
      "degree",
      "college",
      "university",
      "karunya",
      "school",
      "hsc",
      "srinivasa",
      "certification",
      "certificate",
      "internshala",
      "98%",
      "score",
      "top performer",
    ],
    content: [
      ...education.map(
        (edu) =>
          `${edu.qualification}${edu.field ? ` — ${edu.field}` : ""} at ${edu.institution} (${edu.period})`
      ),
      ...certifications.map(
        (cert) =>
          `Certification: ${cert.title} from ${cert.provider} (${cert.period}, ${cert.duration}). Final assessment score: ${cert.assessmentScore}. ${cert.recognition}`
      ),
    ].join("\n"),
  },
  ...ventures.map((venture) => ({
    id: `venture-${venture.id}`,
    title: `Ventures — ${venture.name}`,
    route: "/ventures",
    routeLabel: "Ventures Page",
    keywords: [
      "venture",
      "ventures",
      "business",
      "entrepreneur",
      "entrepreneurial",
      "shasthi guru",
      "real estate",
      "consulting",
      "it solutions",
    ],
    content: [
      `Venture Interest: ${venture.name}`,
      `Overview: ${venture.description}`,
      `Focus areas: ${venture.areas.join("; ")}.`,
      `Important boundary: ${venture.note}`,
    ].join("\n"),
  })),
];

const STOPWORDS = new Set([
  "about",
  "tell",
  "me",
  "what",
  "which",
  "where",
  "when",
  "who",
  "how",
  "does",
  "do",
  "did",
  "have",
  "has",
  "can",
  "could",
  "the",
  "and",
  "for",
  "with",
  "from",
  "this",
  "that",
  "are",
  "was",
  "were",
  "his",
  "her",
  "your",
  "you",
]);

function tokenize(input: string): string[] {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9%+\s.-]/g, " ")
    .split(/\s+/)
    .filter((token) => token.length >= 2 && !STOPWORDS.has(token));
}

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/**
 * Retrieves the highest-scoring approved knowledge chunks and unique route links for a query.
 */
export function retrieveKnowledge(
  query: string,
  topK = 6
): {
  chunks: readonly KnowledgeChunk[];
  suggestedRoutes: readonly RouteSuggestion[];
} {
  const tokens = tokenize(query);

  const scored = PORTFOLIO_KNOWLEDGE_BASE.map((chunk) => {
    const titleLower = chunk.title.toLowerCase();
    const contentLower = chunk.content.toLowerCase();
    let score = 0;

    for (const token of tokens) {
      const wordRegex = new RegExp(`\\b${escapeRegex(token)}\\b`, "i");

      if (chunk.keywords.some((kw) => kw === token || wordRegex.test(kw))) {
        score += 6;
      } else if (wordRegex.test(titleLower)) {
        score += 5;
      } else if (wordRegex.test(contentLower)) {
        score += 3;
      } else if (
        token.length >= 4 &&
        (chunk.keywords.some((kw) => kw.includes(token)) || contentLower.includes(token))
      ) {
        score += 2;
      }
    }

    return { chunk, score };
  });

  scored.sort((a, b) => b.score - a.score);

  const matched = scored.filter((item) => item.score > 0);
  const finalChunks =
    matched.length > 0
      ? matched.slice(0, topK).map((item) => item.chunk)
      : PORTFOLIO_KNOWLEDGE_BASE.slice(0, 4);

  const seenRoutes = new Set<string>();
  const suggestedRoutes: RouteSuggestion[] = [];

  for (const chunk of finalChunks) {
    if (!seenRoutes.has(chunk.route)) {
      seenRoutes.add(chunk.route);
      suggestedRoutes.push({ label: chunk.routeLabel, href: chunk.route });
    }
    if (suggestedRoutes.length >= 4) break;
  }

  return { chunks: finalChunks, suggestedRoutes };
}
