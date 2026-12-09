"use client";

import { useRef, type RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { OrbitalRing } from "./OrbitalRing";
import type { PointerState } from "./useAvatarOrbitInteraction";

interface OrbitalAssemblyProps {
  isActive: boolean;
  reducedMotion: boolean;
  allowPointer: boolean;
  pointerRef: RefObject<PointerState>;
  scrollProgressRef: RefObject<number>;
}

const BASE_ROTATIONS = {
  outer: [0.38, 0.08, 0.3] as const,
  midnight: [0.48, -0.1, -0.34] as const,
  electric: [0.42, -0.05, -0.17] as const,
  inner: [0.36, 0.06, 0.19] as const,
};

const BASE_POSITIONS = {
  outer: [0, -0.14, 0] as const,
  midnight: [0, 0.06, -0.78] as const,
  electric: [0, -0.26, 0] as const,
  inner: [0, -0.34, 0] as const,
};

/**
 * Animates the four procedural 3D rings independently around the stationary, upright
 * avatar using delta-time calculations and smooth damped interpolation.
 *
 * Orientation & face-clearance guarantee:
 * - Positive rotation.x keeps foreground (+Z) sections of rings 1, 3, and 4 dipping below
 *   chest height across the crossed arms, never crossing the eyes, nose, or mouth.
 * - MidnightBlueRing sits inside a dedicated outer Z-spin group at z = -0.78 so continuous
 *   counter-clockwise Z rotation leaves world-Z <= -0.06 (strictly behind avatar at all angles).
 */
export function OrbitalAssembly({
  isActive,
  reducedMotion,
  allowPointer,
  pointerRef,
  scrollProgressRef,
}: OrbitalAssemblyProps) {
  const assemblyRef = useRef<THREE.Group>(null);
  const outerRef = useRef<THREE.Group>(null);
  const midnightSpinRef = useRef<THREE.Group>(null);
  const midnightRef = useRef<THREE.Group>(null);
  const electricRef = useRef<THREE.Group>(null);
  const innerRef = useRef<THREE.Group>(null);

  const animRef = useRef({
    elapsed: 0,
    smoothPtrX: 0,
    smoothPtrY: 0,
    smoothScroll: 0,
  });

  useFrame((_, rawDelta) => {
    if (!isActive || reducedMotion) return;

    const delta = Math.min(rawDelta, 0.05);
    const s = animRef.current;
    s.elapsed += delta;
    const t = s.elapsed;

    const targetPtrX = allowPointer ? pointerRef.current.x : 0;
    const targetPtrY = allowPointer ? pointerRef.current.y : 0;
    s.smoothPtrX = THREE.MathUtils.damp(s.smoothPtrX, targetPtrX, 4.5, delta);
    s.smoothPtrY = THREE.MathUtils.damp(s.smoothPtrY, targetPtrY, 4.5, delta);

    const targetScroll = scrollProgressRef.current;
    s.smoothScroll = THREE.MathUtils.damp(s.smoothScroll, targetScroll, 5.2, delta);

    const px = s.smoothPtrX;
    const py = s.smoothPtrY;
    const sc = s.smoothScroll;

    // Gentle whole-assembly pointer parallax and restrained scroll transformation
    if (assemblyRef.current) {
      assemblyRef.current.rotation.y = px * 0.14 + sc * 0.24;
      assemblyRef.current.rotation.x = -py * 0.1 - sc * 0.08;
      assemblyRef.current.position.y = -sc * 0.14;
      assemblyRef.current.scale.setScalar(1 - sc * 0.09);
    }

    // Ring 01 — Outer Chrome Orbit: slow continuous clockwise rotation + subtle oscillation
    if (outerRef.current) {
      outerRef.current.rotation.y = BASE_ROTATIONS.outer[1] + t * 0.19 + px * 0.08 + sc * 0.22;
      outerRef.current.rotation.x = BASE_ROTATIONS.outer[0] + Math.sin(t * 0.42) * 0.045 - py * 0.06;
      outerRef.current.rotation.z = BASE_ROTATIONS.outer[2] + Math.cos(t * 0.34) * 0.05;
      outerRef.current.position.y = BASE_POSITIONS.outer[1] + Math.sin(t * 0.5) * 0.025;
    }

    // Ring 02 — Midnight Blue Orbit: continuous counter-directional Z-spin applied OUTSIDE
    // the ring's local tilt so its Z depth stays strictly behind the avatar at all angles
    if (midnightSpinRef.current) {
      midnightSpinRef.current.rotation.z = -t * 0.24 - sc * 0.32 + px * 0.08;
    }
    if (midnightRef.current) {
      midnightRef.current.rotation.x = BASE_ROTATIONS.midnight[0] + Math.sin(t * 0.38 + 0.7) * 0.04 - py * 0.05;
      midnightRef.current.rotation.y = BASE_ROTATIONS.midnight[1] + Math.cos(t * 0.31) * 0.05;
      midnightRef.current.position.z = BASE_POSITIONS.midnight[2] + Math.sin(t * 0.55) * 0.035;
    }

    // Ring 03 — Electric Blue Orbit: faster controlled rotation + crisp blue accent response
    if (electricRef.current) {
      electricRef.current.rotation.y = BASE_ROTATIONS.electric[1] + t * 0.44 + px * 0.22 + sc * 0.45;
      electricRef.current.rotation.x = BASE_ROTATIONS.electric[0] + Math.sin(t * 0.68) * 0.055 - py * 0.14;
      electricRef.current.rotation.z = BASE_ROTATIONS.electric[2] + Math.cos(t * 0.52) * 0.045;
      electricRef.current.position.y = BASE_POSITIONS.electric[1] + Math.sin(t * 0.72 + 1.1) * 0.022;
    }

    // Ring 04 — Inner Silver Orbit: gentle counter-directional metallic motion around crossed arms
    if (innerRef.current) {
      innerRef.current.rotation.y = BASE_ROTATIONS.inner[1] - t * 0.31 - px * 0.16 - sc * 0.36;
      innerRef.current.rotation.x = BASE_ROTATIONS.inner[0] + Math.cos(t * 0.58) * 0.045 - py * 0.11;
      innerRef.current.rotation.z = BASE_ROTATIONS.inner[2] + Math.sin(t * 0.46) * 0.05;
      innerRef.current.position.y = BASE_POSITIONS.inner[1] + Math.cos(t * 0.62) * 0.02;
    }
  });

  return (
    <group ref={assemblyRef} name="OrbitalAssembly">
      {/* Ring 01 — Outer Chrome Orbit */}
      <OrbitalRing
        groupRef={outerRef}
        name="OuterChromeRing"
        rx={1.68}
        rz={1.14}
        tubeRadius={0.027}
        position={[...BASE_POSITIONS.outer]}
        rotation={[...BASE_ROTATIONS.outer]}
        color="#d1d5db"
        metalness={0.94}
        roughness={0.18}
        clearcoat={0.7}
        clearcoatRoughness={0.14}
        envMapIntensity={1.55}
      />

      {/* Ring 02 — Midnight Blue Orbit (rear-anchored counter-rotation) */}
      <group ref={midnightSpinRef}>
        <OrbitalRing
          groupRef={midnightRef}
          name="MidnightBlueRing"
          rx={1.58}
          rz={0.46}
          tubeRadius={0.036}
          position={[...BASE_POSITIONS.midnight]}
          rotation={[...BASE_ROTATIONS.midnight]}
          color="#111827"
          emissive="#1e3a5f"
          emissiveIntensity={0.26}
          metalness={0.86}
          roughness={0.26}
          clearcoat={0.55}
          clearcoatRoughness={0.22}
          envMapIntensity={1.45}
        />
      </group>

      {/* Ring 03 — Electric Blue Orbit (#315EFB) */}
      <OrbitalRing
        groupRef={electricRef}
        name="ElectricBlueRing"
        rx={1.45}
        rz={1.04}
        tubeRadius={0.019}
        position={[...BASE_POSITIONS.electric]}
        rotation={[...BASE_ROTATIONS.electric]}
        color="#315efb"
        emissive="#2563eb"
        emissiveIntensity={0.34}
        metalness={0.52}
        roughness={0.2}
        clearcoat={0.85}
        clearcoatRoughness={0.12}
        envMapIntensity={1.35}
      />

      {/* Ring 04 — Inner Silver Orbit (#A5AAB4) */}
      <OrbitalRing
        groupRef={innerRef}
        name="InnerSilverRing"
        rx={1.24}
        rz={0.88}
        tubeRadius={0.016}
        position={[...BASE_POSITIONS.inner]}
        rotation={[...BASE_ROTATIONS.inner]}
        color="#a5aab4"
        metalness={0.92}
        roughness={0.16}
        clearcoat={0.72}
        clearcoatRoughness={0.14}
        envMapIntensity={1.45}
      />
    </group>
  );
}
