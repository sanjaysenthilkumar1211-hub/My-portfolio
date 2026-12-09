"use client";

import { useSyncExternalStore, type RefObject } from "react";
import {
  useSignatureInteraction,
  type PointerState,
  type SignatureInteractionState,
} from "@/components/3d/useSignatureInteraction";

export type { PointerState };

export interface AvatarOrbitInteractionState extends SignatureInteractionState {
  hasFinePointer: boolean;
}

function subscribeFinePointer(callback: () => void) {
  const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

/**
 * Reuses the verified Phase 04 visibility, WebGL capability, reduced-motion,
 * pointer, and hero-scroll interaction primitives while adding fine-pointer
 * detection so touch tablets/phones avoid pointer-only tilt logic.
 */
export function useAvatarOrbitInteraction(
  containerRef: RefObject<HTMLDivElement | null>
): AvatarOrbitInteractionState {
  const base = useSignatureInteraction(containerRef);

  const hasFinePointer = useSyncExternalStore(
    subscribeFinePointer,
    () => window.matchMedia("(hover: hover) and (pointer: fine)").matches,
    () => false
  );

  return {
    ...base,
    hasFinePointer,
  };
}
