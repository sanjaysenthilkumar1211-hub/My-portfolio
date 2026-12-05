"use client";

import { useEffect, useMemo, useRef, type RefObject } from "react";
import { useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { assets } from "@/content";
import type { PointerState } from "./useSignatureInteraction";

interface SignatureModelProps {
  isActive: boolean;
  reducedMotion: boolean;
  isMobile: boolean;
  pointerRef: RefObject<PointerState>;
  scrollProgressRef: RefObject<number>;
  onReady?: () => void;
}

const EXPECTED_NODES = [
  "OuterChromeRing",
  "MidnightOrbitalArc",
  "InnerElectricRing",
  "GlassCorePrism",
  "ElectricCoreNode",
] as const;

type NodeName = (typeof EXPECTED_NODES)[number];

interface NodeTransformSnapshot {
  object: THREE.Object3D;
  baseQuaternion: THREE.Quaternion;
  basePosition: THREE.Vector3;
  baseScale: THREE.Vector3;
}

/**
 * Clones /models/signature-orbital.glb safely, preserves original materials and transforms,
 * and animates all five named orbital components independently via delta-time.
 */
export function SignatureModel({
  isActive,
  reducedMotion,
  isMobile,
  pointerRef,
  scrollProgressRef,
  onReady,
}: SignatureModelProps) {
  const gltf = useGLTF(assets.heroModel);
  const rootGroupRef = useRef<THREE.Group>(null);

  const clonedScene = useMemo(() => gltf.scene.clone(true), [gltf.scene]);

  const snapshots = useMemo(() => {
    const map = new Map<NodeName, NodeTransformSnapshot>();
    for (const name of EXPECTED_NODES) {
      const found = clonedScene.getObjectByName(name);
      if (found) {
        map.set(name, {
          object: found,
          baseQuaternion: found.quaternion.clone(),
          basePosition: found.position.clone(),
          baseScale: found.scale.clone(),
        });
      }
    }
    return map;
  }, [clonedScene]);

  const animStateRef = useRef({
    elapsed: 0,
    smoothPointerX: 0,
    smoothPointerY: 0,
    smoothScroll: 0,
  });

  const tempEuler = useMemo(() => new THREE.Euler(), []);
  const tempQuat = useMemo(() => new THREE.Quaternion(), []);

  useEffect(() => {
    if (snapshots.size !== EXPECTED_NODES.length) {
      const missing = EXPECTED_NODES.filter((name) => !snapshots.has(name));
      console.warn("SignatureModel missing expected GLB nodes:", missing);
    }
    onReady?.();
  }, [snapshots, onReady]);

  useFrame((_, rawDelta) => {
    if (!isActive || reducedMotion) return;

    const delta = Math.min(rawDelta, 0.05);
    const state = animStateRef.current;
    state.elapsed += delta;
    const t = state.elapsed;

    const targetPtrX = isMobile ? 0 : pointerRef.current.x;
    const targetPtrY = isMobile ? 0 : pointerRef.current.y;
    state.smoothPointerX = THREE.MathUtils.damp(state.smoothPointerX, targetPtrX, 4.5, delta);
    state.smoothPointerY = THREE.MathUtils.damp(state.smoothPointerY, targetPtrY, 4.5, delta);

    const targetScroll = scrollProgressRef.current;
    state.smoothScroll = THREE.MathUtils.damp(state.smoothScroll, targetScroll, 5.5, delta);

    const px = state.smoothPointerX;
    const py = state.smoothPointerY;
    const sc = state.smoothScroll;

    if (rootGroupRef.current) {
      rootGroupRef.current.rotation.y = Math.sin(t * 0.25) * 0.14 + px * 0.24 + sc * 0.55;
      rootGroupRef.current.rotation.x = Math.cos(t * 0.2) * 0.06 - py * 0.18 - sc * 0.18;
      rootGroupRef.current.position.x = px * 0.12;
      rootGroupRef.current.position.y = py * 0.08 - sc * 0.22;
      const targetScale = 1 - sc * 0.12;
      rootGroupRef.current.scale.setScalar(targetScale);
    }

    const outer = snapshots.get("OuterChromeRing");
    if (outer) {
      tempEuler.set(
        Math.sin(t * 0.35) * 0.06 + py * 0.08,
        t * 0.22 + sc * 0.25,
        Math.cos(t * 0.28) * 0.05 + px * 0.08
      );
      tempQuat.setFromEuler(tempEuler);
      outer.object.quaternion.copy(outer.baseQuaternion).multiply(tempQuat);
    }

    const midnight = snapshots.get("MidnightOrbitalArc");
    if (midnight) {
      tempEuler.set(
        t * 0.14 + py * 0.12,
        -t * 0.29 - sc * 0.35,
        Math.sin(t * 0.4 + 0.8) * 0.08
      );
      tempQuat.setFromEuler(tempEuler);
      midnight.object.quaternion.copy(midnight.baseQuaternion).multiply(tempQuat);
    }

    const inner = snapshots.get("InnerElectricRing");
    if (inner) {
      tempEuler.set(
        Math.sin(t * 0.52) * 0.12 - py * 0.18,
        t * 0.46 + px * 0.22 + sc * 0.45,
        t * 0.24
      );
      tempQuat.setFromEuler(tempEuler);
      inner.object.quaternion.copy(inner.baseQuaternion).multiply(tempQuat);
    }

    const glass = snapshots.get("GlassCorePrism");
    if (glass) {
      tempEuler.set(
        Math.sin(t * 0.45) * 0.05,
        t * 0.12 + px * 0.1,
        Math.cos(t * 0.38) * 0.04
      );
      tempQuat.setFromEuler(tempEuler);
      glass.object.quaternion.copy(glass.baseQuaternion).multiply(tempQuat);
      glass.object.position.set(
        glass.basePosition.x,
        glass.basePosition.y + Math.sin(t * 0.9) * 0.045,
        glass.basePosition.z
      );
    }

    const core = snapshots.get("ElectricCoreNode");
    if (core) {
      tempEuler.set(t * 0.18, -t * 0.35, t * 0.12);
      tempQuat.setFromEuler(tempEuler);
      core.object.quaternion.copy(core.baseQuaternion).multiply(tempQuat);
      const pulse = 1 + Math.sin(t * 1.4) * 0.03;
      core.object.scale.copy(core.baseScale).multiplyScalar(pulse);
    }
  });

  return (
    <group ref={rootGroupRef}>
      <primitive object={clonedScene} />
    </group>
  );
}

useGLTF.preload(assets.heroModel);

