"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { profile } from "@/content";
import { cn } from "@/lib/utils";
import { SceneErrorBoundary } from "@/components/3d/SceneErrorBoundary";
import { AvatarOrbitFallback } from "./AvatarOrbitFallback";
import { useAvatarOrbitInteraction } from "./useAvatarOrbitInteraction";

const LazyAvatarOrbitScene = dynamic(
  () => import("./AvatarOrbitScene").then((mod) => mod.AvatarOrbitScene),
  { ssr: false }
);

/**
 * Orchestrates the interactive SANJAY ORBIT experience:
 * - Immediate approved static fallback until WebGL mounts
 * - Lazy dynamic WebGL scene loading with DPR & visibility pause/resume
 * - Respects prefers-reduced-motion, touch devices, and WebGL failure fallbacks
 */
export function AvatarOrbitExperience() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [mount3D, setMount3D] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);
  const [renderError, setRenderError] = useState(false);

  const {
    reducedMotion,
    webglSupported,
    isInView,
    isMobile,
    hasFinePointer,
    pointerRef,
    scrollProgressRef,
  } = useAvatarOrbitInteraction(containerRef);

  const handleReady = useCallback(() => {
    setSceneReady(true);
  }, []);

  const handleWebGLError = useCallback(() => {
    setRenderError(true);
  }, []);

  const shouldRenderCanvas =
    webglSupported === true && !reducedMotion && !renderError;
  const allowPointer = hasFinePointer && !isMobile && !reducedMotion;
  const isOrbitLoopActive = shouldRenderCanvas && sceneReady && isInView && !isMobile;

  useEffect(() => {
    if (!shouldRenderCanvas || mount3D) return;

    const activate = () => setMount3D(true);
    const delayMs = isMobile ? 1400 : 250;

    let idleId: number | undefined;
    const timerId = window.setTimeout(() => {
      if (typeof window.requestIdleCallback === "function") {
        idleId = window.requestIdleCallback(activate, { timeout: 800 });
      } else {
        activate();
      }
    }, delayMs);

    return () => {
      window.clearTimeout(timerId);
      if (idleId !== undefined && typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(idleId);
      }
    };
  }, [shouldRenderCanvas, isMobile, mount3D]);

  return (
    <div
      ref={containerRef}
      data-testid="avatar-orbit-experience"
      data-orbit-active={isOrbitLoopActive ? "true" : "false"}
      data-orbit-reduced-motion={reducedMotion ? "true" : "false"}
      data-orbit-fallback={!shouldRenderCanvas || !sceneReady ? "true" : "false"}
      onPointerEnter={() => {
        if (shouldRenderCanvas && !mount3D) setMount3D(true);
      }}
      onTouchStart={() => {
        if (shouldRenderCanvas && !mount3D) setMount3D(true);
      }}
      aria-label={`Interactive orbital visual for ${profile.name}`}
      className="relative mx-auto aspect-square w-full max-w-[330px] overflow-hidden rounded-3xl border border-border bg-surface/65 shadow-2xs sm:max-w-[370px] md:max-w-[330px] lg:ml-auto lg:max-w-[440px] xl:max-w-[460px] dark:border-[#1f2937] dark:bg-[#111827]/75"
    >
      <p className="sr-only">
        Stylized 3D-rendered portrait of {profile.name} wearing a turquoise shirt with crossed arms, framed by four rotating orbital rings in chrome, midnight blue, electric blue, and silver.
      </p>

      {/* Static fallback stays visible on SSR, initial load, reduced-motion, or WebGL unavailability */}
      <div
        aria-hidden={shouldRenderCanvas && sceneReady ? "true" : undefined}
        className={cn(
          "absolute inset-0 transition-opacity duration-500",
          shouldRenderCanvas && sceneReady ? "pointer-events-none opacity-0" : "opacity-100"
        )}
      >
        <AvatarOrbitFallback
          statusLabel={
            reducedMotion
              ? "Static orbital portrait shown for reduced motion."
              : webglSupported === false
                ? "Static orbital portrait shown because WebGL is unavailable."
                : "Loading interactive orbital composition."
          }
        />
      </div>

      {shouldRenderCanvas && mount3D && (
        <SceneErrorBoundary
          fallback={<AvatarOrbitFallback statusLabel="Static orbital fallback active." />}
          onError={handleWebGLError}
        >
          <div
            aria-hidden="true"
            className={cn(
              "absolute inset-0 transition-opacity duration-500",
              sceneReady ? "opacity-100" : "opacity-0"
            )}
          >
            <LazyAvatarOrbitScene
              isActive={isInView}
              reducedMotion={reducedMotion}
              isMobile={isMobile}
              allowPointer={allowPointer}
              pointerRef={pointerRef}
              scrollProgressRef={scrollProgressRef}
              onReady={handleReady}
              onWebGLError={handleWebGLError}
            />
          </div>
        </SceneErrorBoundary>
      )}
    </div>
  );
}
