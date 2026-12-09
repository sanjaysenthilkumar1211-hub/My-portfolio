"use client";

import { Suspense, type RefObject } from "react";
import { Canvas } from "@react-three/fiber";
import { AvatarPlane } from "./AvatarPlane";
import { OrbitalAssembly } from "./OrbitalAssembly";
import { OrbitLighting } from "./OrbitLighting";
import type { PointerState } from "./useAvatarOrbitInteraction";

interface AvatarOrbitSceneProps {
  isActive: boolean;
  reducedMotion: boolean;
  isMobile: boolean;
  allowPointer: boolean;
  pointerRef: RefObject<PointerState>;
  scrollProgressRef: RefObject<number>;
  onReady?: () => void;
  onWebGLError?: () => void;
}

/**
 * Interactive procedural Three.js scene for SANJAY ORBIT.
 * Runs continuous animation frames only when visible, active tab, non-reduced-motion, and non-mobile.
 */
export function AvatarOrbitScene({
  isActive,
  reducedMotion,
  isMobile,
  allowPointer,
  pointerRef,
  scrollProgressRef,
  onReady,
  onWebGLError,
}: AvatarOrbitSceneProps) {
  const continuous = isActive && !reducedMotion && !isMobile;

  return (
    <Canvas
      dpr={isMobile ? 1 : [1, 1.5]}
      frameloop={continuous ? "always" : "demand"}
      camera={{ position: [0, 0.06, 5.55], fov: 36 }}
      gl={{
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener(
          "webglcontextlost",
          (event) => {
            event.preventDefault();
            onWebGLError?.();
          },
          { once: true }
        );
      }}
      className="h-full w-full touch-pan-y"
    >
      <OrbitLighting />

      <Suspense fallback={null}>
        <OrbitalAssembly
          isActive={isActive}
          reducedMotion={reducedMotion}
          allowPointer={allowPointer}
          pointerRef={pointerRef}
          scrollProgressRef={scrollProgressRef}
        />
        <AvatarPlane
          onReady={onReady}
          isActive={isActive}
          reducedMotion={reducedMotion}
          scrollProgressRef={scrollProgressRef}
        />
      </Suspense>
    </Canvas>
  );
}
