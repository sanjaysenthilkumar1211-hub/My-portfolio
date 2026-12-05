"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { assets, profile } from "@/content";
import { cn } from "@/lib/utils";
import { SceneErrorBoundary } from "./SceneErrorBoundary";
import { SignatureFallback } from "./SignatureFallback";
import { useSignatureInteraction } from "./useSignatureInteraction";

const LazySignatureScene = dynamic(
  () => import("./SignatureScene").then((mod) => mod.SignatureScene),
  { ssr: false }
);

/**
 * Orchestrates idle-deferred lazy-loaded 3D rendering, static poster fallback,
 * WebGL capability checks, reduced-motion handling, and viewport-aware pause/resume.
 */
export function SignatureExperience() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [mount3D, setMount3D] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);
  const [renderError, setRenderError] = useState(false);

  const {
    reducedMotion,
    webglSupported,
    isInView,
    isMobile,
    pointerRef,
    scrollProgressRef,
  } = useSignatureInteraction(containerRef);

  const handleReady = useCallback(() => {
    setSceneReady(true);
  }, []);

  const handleWebGLError = useCallback(() => {
    setRenderError(true);
  }, []);

  const shouldRenderCanvas =
    webglSupported === true && !reducedMotion && !renderError;

  useEffect(() => {
    if (!shouldRenderCanvas || mount3D) return;

    const activate = () => setMount3D(true);
    const delayMs = isMobile ? 2200 : 1200;

    let idleId: number | undefined;
    const timerId = window.setTimeout(() => {
      if (typeof window.requestIdleCallback === "function") {
        idleId = window.requestIdleCallback(activate, { timeout: 1000 });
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
      onPointerEnter={() => {
        if (shouldRenderCanvas && !mount3D) setMount3D(true);
      }}
      onTouchStart={() => {
        if (shouldRenderCanvas && !mount3D) setMount3D(true);
      }}
      aria-label="Interactive 3D orbital signature sculpture"
      className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-border bg-gradient-to-b from-surface to-background"
    >
      {/* Static poster remains visible until WebGL scene is ready, or permanently under fallback/reduced-motion */}
      <div
        className={cn(
          "absolute inset-0 transition-opacity duration-500",
          shouldRenderCanvas && sceneReady ? "pointer-events-none opacity-0" : "opacity-100"
        )}
      >
        <SignatureFallback
          statusLabel={
            reducedMotion
              ? "Static sculptural preview shown for reduced motion."
              : webglSupported === false
                ? "Static sculptural preview shown because WebGL is unavailable."
                : "Loading interactive 3D sculpture."
          }
        />
      </div>

      {shouldRenderCanvas && mount3D && (
        <SceneErrorBoundary
          fallback={<SignatureFallback statusLabel="Fallback poster active." />}
          onError={handleWebGLError}
        >
          <div
            className={cn(
              "absolute inset-0 transition-opacity duration-500",
              sceneReady ? "opacity-100" : "opacity-0"
            )}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-10 bottom-4 h-6 rounded-full bg-primary/10 blur-xl"
            />
            <LazySignatureScene
              isActive={isInView}
              reducedMotion={reducedMotion}
              isMobile={isMobile}
              pointerRef={pointerRef}
              scrollProgressRef={scrollProgressRef}
              onReady={handleReady}
              onWebGLError={handleWebGLError}
            />
          </div>

          {sceneReady && (
            <div className="pointer-events-none absolute top-3.5 left-3.5 inline-flex items-center gap-2 rounded-xl border border-border bg-surface/85 px-3 py-1.5 backdrop-blur-xs">
              <Image
                src={assets.brandEmblem}
                alt={`${profile.name} emblem`}
                width={20}
                height={20}
                className="rounded-xs"
              />
              <span className="font-display text-xs font-semibold tracking-tight text-primary">
                {profile.tagline}
              </span>
            </div>
          )}
        </SceneErrorBoundary>
      )}
    </div>
  );
}
