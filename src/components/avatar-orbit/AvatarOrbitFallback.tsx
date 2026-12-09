import Image from "next/image";
import { assets, profile } from "@/content";
import { cn } from "@/lib/utils";

interface AvatarOrbitFallbackProps {
  statusLabel?: string;
  className?: string;
}

/**
 * Approved static composition fallback matching Sanjay's upright avatar artwork
 * and four procedural-style orbital rings (initial load, WebGL unavailable, or reduced motion).
 */
export function AvatarOrbitFallback({
  statusLabel,
  className,
}: AvatarOrbitFallbackProps) {
  return (
    <div
      data-testid="avatar-orbit-fallback"
      className={cn(
        "relative flex h-full w-full items-center justify-center overflow-hidden rounded-3xl",
        className
      )}
    >
      <Image
        src={assets.heroOrbitFallback}
        alt={`${profile.name} stylized avatar wearing a turquoise shirt with crossed arms surrounded by four metallic and electric-blue orbital rings`}
        fill
        priority
        sizes="(max-width: 768px) 340px, (max-width: 1024px) 340px, 460px"
        className="object-contain p-1.5"
      />
      {statusLabel && <span className="sr-only">{statusLabel}</span>}
    </div>
  );
}
