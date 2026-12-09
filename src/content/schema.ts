/** Shared content contracts for the SANJAY S. portfolio. */

export type SocialPlatform = "linkedin" | "github";

export interface SocialLink {
  readonly platform: SocialPlatform;
  readonly label: string;
  readonly href: string;
}

export interface NavRoute {
  readonly label: string;
  readonly href: string;
  readonly description?: string;
}

export interface ProfileContent {
  readonly name: string;
  readonly location: string;
  readonly phone: string;
  readonly email: string;
  readonly linkedin: string;
  readonly github: string;
  readonly tagline: string;
  readonly brandStatement: string;
  readonly headline: string;
  readonly introduction: string;
  readonly professionalSummary: string;
  readonly educationLabel: string;
  readonly graduationYears: string;
  readonly profileImage: string | null;
  readonly resumePdf: string | null;
  readonly socialLinks: readonly SocialLink[];
}

export interface SkillCategory {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly skills: readonly string[];
}

export interface ExperienceEntry {
  readonly id: string;
  readonly role: string;
  readonly organization: string;
  readonly location: string;
  readonly startDate: string;
  readonly endDate: string;
  readonly displayDate: string;
  readonly description: string;
  readonly category: string;
}

export type ProjectStatus = "developed" | "simulation-prototype" | "practice-and-apps";

export interface ProjectVisual {
  readonly src: string;
  readonly alt: string;
  readonly kind: "conceptual-render";
  readonly caption: string;
}

export interface ProjectCaseStudyDetails {
  /** Populate only when Sanjay supplies and validates project-specific details. */
  readonly problem: string | null;
  readonly approach: string | null;
  readonly individualContribution: string | null;
  readonly architecture: string | null;
  readonly challenges: string | null;
  readonly outcomes: string | null;
  readonly genuineScreenshots: readonly string[];
}

export interface ProjectEntry {
  readonly slug: string;
  readonly number: string;
  readonly title: string;
  readonly subtitle: string | null;
  readonly category: string;
  readonly format: string;
  readonly status: ProjectStatus;
  readonly statusLabel: string;
  readonly summary: string;
  readonly technologies: readonly string[];
  readonly featured: boolean;
  readonly visual: ProjectVisual;
  readonly repositoryUrl: string | null;
  readonly liveDemoUrl: string | null;
  readonly caseStudy: ProjectCaseStudyDetails;
}

export interface EducationEntry {
  readonly id: string;
  readonly qualification: string;
  readonly institution: string;
  readonly period: string;
  readonly field: string | null;
}

export interface CertificationEntry {
  readonly id: string;
  readonly title: string;
  readonly provider: string;
  readonly period: string;
  readonly duration: string;
  readonly assessmentScore: string;
  readonly recognition: string;
}

export interface VentureEntry {
  readonly id: string;
  readonly name: string;
  readonly description: string;
  readonly areas: readonly string[];
  /** The resume records the Admission Consultant role separately in experience.ts. */
  readonly formalRole: string | null;
  readonly formalPeriod: string | null;
  readonly note: string;
}

export interface AssetManifest {
  readonly brandEmblem: string;
  readonly heroModel: string;
  readonly heroPoster: string;
  readonly heroAvatar: string;
  readonly heroOrbitTexture: string;
  readonly heroOrbitFallback: string;
  readonly profilePhoto: string | null;
  readonly resumePdf: string | null;
}

