import { existsSync } from "node:fs";
import path from "node:path";

/**
 * Checks whether a static file exists inside the repository's public/ folder.
 * Used by Server Components to confirm optional user-supplied assets (e.g. /resume.pdf, /images/profile.jpg)
 * before rendering active download buttons or images.
 */
export function hasPublicAsset(publicRelativePath: string | null | undefined): boolean {
  if (!publicRelativePath) return false;
  const cleaned = publicRelativePath.replace(/^\/+/, "");
  if (!cleaned) return false;
  const fullPath = path.join(process.cwd(), "public", cleaned);
  return existsSync(fullPath);
}

