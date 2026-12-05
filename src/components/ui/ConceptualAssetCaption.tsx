import { Layers } from "lucide-react";
import { cn } from "@/lib/utils";

interface ConceptualAssetCaptionProps {
  caption?: string;
  compact?: boolean;
  className?: string;
}

/**
 * Transparent caption identifying conceptual 3D visuals so they are never mistaken for screenshots.
 */
export function ConceptualAssetCaption({
  caption = "Conceptual project visualization — not a product screenshot.",
  compact = false,
  className,
}: ConceptualAssetCaptionProps) {
  return (
    <p
      className={cn(
        "inline-flex items-start gap-2 text-xs leading-relaxed text-ink-subtle",
        compact && "text-[11px]",
        className
      )}
    >
      <Layers
        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent"
        aria-hidden="true"
      />
      <span>{caption}</span>
    </p>
  );
}

