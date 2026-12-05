"use client";

import { Suspense, type RefObject } from "react";
import { Environment, Lightformer } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { SignatureModel } from "./SignatureModel";
import type { PointerState } from "./useSignatureInteraction";

interface SignatureSceneProps {
  isActive: boolean;
  reducedMotion: boolean;
  isMobile: boolean;
  pointerRef: RefObject<PointerState>;
  scrollProgressRef: RefObject<number>;
  onReady: () => void;
  onWebGLError: () => void;
}

/**
 * Transparent WebGL studio scene with local Lightformer reflections (no external HDRI network calls).
 */
export function SignatureScene({
  isActive,
  reducedMotion,
  isMobile,
  pointerRef,
  scrollProgressRef,
  onReady,
  onWebGLError,
}: SignatureSceneProps) {
  return (
    <Canvas
      dpr={isMobile ? 1 : [1, 1.5]}
      frameloop={isActive && !reducedMotion ? "always" : "demand"}
      camera={{ position: [0, 0.2, 4.45], fov: 36 }}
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
            onWebGLError();
          },
          { once: true }
        );
      }}
      className="h-full w-full touch-pan-y"
    >
      <ambientLight intensity={0.65} color="#f4f5f7" />
      <directionalLight position={[5, 6, 5]} intensity={1.45} color="#ffffff" />
      <directionalLight position={[-4, -2, -3]} intensity={0.5} color="#dbeafe" />
      <pointLight position={[0, 0.2, 2.2]} intensity={0.65} distance={6} color="#315efb" />

      <Environment resolution={isMobile ? 64 : 128} frames={1}>
        <Lightformer
          form="rect"
          intensity={2.4}
          color="#ffffff"
          position={[0, 4, 3]}
          scale={[6, 2.5, 1]}
          rotation={[Math.PI / 3, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.5}
          color="#e0e7ff"
          position={[-4, 1, 2]}
          scale={[3, 4, 1]}
          rotation={[0, Math.PI / 3, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.2}
          color="#a5aab4"
          position={[4, -1, 1]}
          scale={[3, 3, 1]}
          rotation={[0, -Math.PI / 3, 0]}
        />
      </Environment>

      <Suspense fallback={null}>
        <SignatureModel
          isActive={isActive}
          reducedMotion={reducedMotion}
          isMobile={isMobile}
          pointerRef={pointerRef}
          scrollProgressRef={scrollProgressRef}
          onReady={onReady}
        />
      </Suspense>
    </Canvas>
  );
}
