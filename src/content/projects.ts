import type { ProjectEntry } from "./schema";
import { conceptualProjectVisuals } from "./assets";

/**
 * Project visuals are conceptual 3D renders supplied for the portfolio's visual identity.
 * They must be labelled as conceptual visualizations, never as real product screenshots.
 * Unverified case-study fields, repository links, and live demo URLs intentionally remain null.
 */
export const projects = [
  {
    slug: "dai-2-0",
    number: "01",
    title: "DAI 2.0",
    subtitle: "Behavioral Operating System",
    category: "AI / Digital Wellness",
    format: "Android Application",
    status: "developed",
    statusLabel: "Developed application",
    summary:
      "Developed an Android digital wellness app that analyses smartphone usage, with five behavioural analysis engines, dashboards and risk predictions.",
    technologies: ["Flutter", "Dart", "Kotlin", "Hive"],
    featured: true,
    visual: {
      src: conceptualProjectVisuals.dai,
      alt: "Abstract conceptual 3D artwork for DAI 2.0: five frosted-glass and brushed-silver orbital discs surrounding a midnight-blue core, representing five behavioural analysis engines. This is not an application screenshot.",
      kind: "conceptual-render",
      caption:
        "Conceptual visualization representing the five behavioural analysis layers (illustrative 3D render, not an application screenshot).",
    },
    repositoryUrl: null,
    liveDemoUrl: null,
    caseStudy: {
      problem: null,
      approach: null,
      individualContribution: null,
      architecture: null,
      challenges: null,
      outcomes: null,
      genuineScreenshots: [],
    },
  },
  {
    slug: "cyber-threat-platform",
    number: "02",
    title: "Cyber Threat Simulation and Analysis Platform",
    subtitle: null,
    category: "Cybersecurity",
    format: "Web Platform",
    status: "developed",
    statusLabel: "Developed platform",
    summary:
      "Developed a web platform based on MITRE ATT&CK with threat simulation, maturity scoring and report generation.",
    technologies: ["React", "TypeScript", "Node.js", "MySQL", "JWT"],
    featured: true,
    visual: {
      src: conceptualProjectVisuals.cyberThreat,
      alt: "Abstract conceptual 3D artwork for a cyber threat simulation and analysis platform, showing a midnight-blue architectural lattice, silver nodes and electric-blue analytical traces. This is not a product screenshot.",
      kind: "conceptual-render",
      caption:
        "Conceptual visualization representing threat-mapping and security posture structure (illustrative 3D render, not a product screenshot).",
    },
    repositoryUrl: null,
    liveDemoUrl: null,
    caseStudy: {
      problem: null,
      approach: null,
      individualContribution: null,
      architecture: null,
      challenges: null,
      outcomes: null,
      genuineScreenshots: [],
    },
  },
  {
    slug: "edgefusionnet",
    number: "03",
    title: "EdgeFusionNet",
    subtitle: "ADAS Perception — Simulation Prototype",
    category: "Intelligent Mobility / ADAS",
    format: "Simulation Prototype",
    status: "simulation-prototype",
    statusLabel: "Simulation prototype",
    summary:
      "Simulated multi-sensor fusion for ADAS perception with adaptive sensor weighting and object tracking.",
    technologies: ["Python", "Sensor Fusion", "Kalman Filter"],
    featured: false,
    visual: {
      src: conceptualProjectVisuals.edgeFusion,
      alt: "Abstract conceptual 3D artwork for EdgeFusionNet, with layered optical perception planes converging on a chrome prism and an electric-blue trajectory line. This is not a real sensor output or product screenshot.",
      kind: "conceptual-render",
      caption:
        "Conceptual visualization representing multi-sensor fusion and Kalman trajectory estimation (simulation prototype, not real sensor output).",
    },
    repositoryUrl: null,
    liveDemoUrl: null,
    caseStudy: {
      problem: null,
      approach: null,
      individualContribution: null,
      architecture: null,
      challenges: null,
      outcomes: null,
      genuineScreenshots: [],
    },
  },
  {
    slug: "automation-apps",
    number: "04",
    title: "Automation and App Portfolios",
    subtitle: null,
    category: "Automation / Mobile Applications",
    format: "Automation and App Projects",
    status: "practice-and-apps",
    statusLabel: "Collection of automation and app builds",
    summary:
      "Practised email, Excel/PDF and browser automation, and built Flutter apps including an e-commerce product catalogue.",
    technologies: ["UiPath", "Flutter", "Firebase"],
    featured: false,
    visual: {
      src: conceptualProjectVisuals.automation,
      alt: "Abstract conceptual 3D artwork for automation and app projects, showing connected frosted-glass tiles and brushed-silver blocks along an electric-blue rail. This is not an application screenshot.",
      kind: "conceptual-render",
      caption:
        "Conceptual visualization representing modular automation workflows and mobile app builds (illustrative 3D render, not a screenshot).",
    },
    repositoryUrl: null,
    liveDemoUrl: null,
    caseStudy: {
      problem: null,
      approach: null,
      individualContribution: null,
      architecture: null,
      challenges: null,
      outcomes: null,
      genuineScreenshots: [],
    },
  },
] satisfies readonly ProjectEntry[];

export const featuredProjects = projects.filter((project) => project.featured);

export function getProjectBySlug(slug: string): ProjectEntry | undefined {
  return projects.find((project) => project.slug === slug);
}

