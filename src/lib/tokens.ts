/**
 * Centralized design tokens for SANJAY S. portfolio ("Ideas into Intelligence.").
 * Reflects the Master Prompt's Premium Professional Minimalism palette.
 */
export const DESIGN_TOKENS = {
  colors: {
    primary: "#111827", // Midnight blue
    background: "#F4F5F7", // Porcelain white
    accent: "#315EFB", // Electric blue
    secondary: "#A5AAB4", // Silver
    surface: "#FFFFFF",
    surfaceMuted: "#EBEEF2",
    border: "#E2E5EB",
    borderStrong: "#CBD1DC",
    inkMuted: "#4B5563",
    inkSubtle: "#525A66",
  },
  typography: {
    displayFontVar: "--font-display",
    bodyFontVar: "--font-sans",
  },
  layout: {
    maxWidth: "1240px",
    headerHeight: "72px",
  },
} as const;

export const SITE_META = {
  name: "SANJAY S.",
  brandLine: "Ideas into Intelligence.",
  brandStatement:
    "Building intelligent systems. Creating meaningful experiences. Exploring what's next.",
  titleTemplate: "%s | SANJAY S.",
  defaultTitle: "SANJAY S. — Ideas into Intelligence.",
  description:
    "Personal portfolio of Sanjay S. — B.Tech Computer Science and Engineering (Artificial Intelligence) student, software developer, automation practitioner, and technology creator.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
} as const;

