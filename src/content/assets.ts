import type { AssetManifest } from "./schema";

/**
 * Verified asset manifest mapped to the actual paths under public/.
 * resumePdf remains null until /resume.pdf is added to public/.
 */
export const assets = {
  brandEmblem: "/images/brand-mark.svg",
  heroModel: "/models/signature-orbital.glb",
  heroPoster: "/images/hero-3d-poster.jpg",
  heroAvatar: "/images/hero-avatar.jpg",
  heroOrbitTexture: "/images/sanjay-avatar.webp",
  heroOrbitFallback: "/images/sanjay-avatar-orbit-fallback.png",
  profilePhoto: "/images/profile.jpg",
  resumePdf: null,
} satisfies AssetManifest;

export const conceptualProjectVisuals = {
  dai: "/projects/dai/dai-concept.jpg",
  cyberThreat: "/projects/cyber/cyber-concept.jpg",
  edgeFusion: "/projects/edgefusion/edgefusion-concept.jpg",
  automation: "/projects/automation/automation-concept.jpg",
} as const;
