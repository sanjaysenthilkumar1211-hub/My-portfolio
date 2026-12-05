import Image from "next/image";
import { assets, profile } from "@/content";
import { cn } from "@/lib/utils";

interface SignatureFallbackProps {
  statusLabel?: string;
  className?: string;
}

/**
 * Static poster fallback for the 3D hero sculpture (initial load, WebGL unavailable, or reduced motion).
 */
export function SignatureFallback({
  statusLabel,
  className,
}: SignatureFallbackProps) {
  return (
    <div
      className={cn(
        "relative h-full w-full overflow-hidden rounded-2xl border border-border bg-background",
        className
      )}
    >
      <Image
        src={assets.heroPoster}
        alt="Editorial 3D orbital chrome and architectural glass sculpture representing Ideas into Intelligence"
        fill
        priority
        sizes="(max-width: 1024px) 100vw, 480px"
        className="object-cover"
      />
      <div className="absolute top-3.5 left-3.5 inline-flex items-center gap-2 rounded-xl border border-border bg-surface/90 px-3 py-1.5 backdrop-blur-xs">
        <Image
          src={assets.brandEmblem}
          alt={`${profile.name} emblem`}
          width={20}
          height={20}
          priority
          className="rounded-xs"
        />
        <span className="font-display text-xs font-semibold tracking-tight text-primary">
          {profile.tagline}
        </span>
      </div>
      {statusLabel && (
        <span className="sr-only">{statusLabel}</span>
      )}
    </div>
  );
}

