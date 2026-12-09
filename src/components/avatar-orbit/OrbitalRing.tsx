"use client";

import { useEffect, useMemo, type RefObject } from "react";
import * as THREE from "three";

export interface OrbitalRingProps {
  groupRef?: RefObject<THREE.Group | null>;
  name: string;
  rx: number;
  rz: number;
  tubeRadius: number;
  position?: [number, number, number];
  rotation?: [number, number, number];
  color: string;
  emissive?: string;
  emissiveIntensity?: number;
  metalness: number;
  roughness: number;
  clearcoat?: number;
  clearcoatRoughness?: number;
  envMapIntensity?: number;
  tubularSegments?: number;
  radialSegments?: number;
}

/**
 * Generates a real procedural elliptical 3D ring using CatmullRomCurve3 + TubeGeometry.
 */
export function OrbitalRing({
  groupRef,
  name,
  rx,
  rz,
  tubeRadius,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  color,
  emissive = "#000000",
  emissiveIntensity = 0,
  metalness,
  roughness,
  clearcoat = 0.5,
  clearcoatRoughness = 0.2,
  envMapIntensity = 1.35,
  tubularSegments = 144,
  radialSegments = 20,
}: OrbitalRingProps) {
  const geometry = useMemo(() => {
    const sampleCount = 64;
    const points: THREE.Vector3[] = [];

    for (let i = 0; i < sampleCount; i++) {
      const theta = (i / sampleCount) * Math.PI * 2;
      points.push(
        new THREE.Vector3(Math.cos(theta) * rx, 0, Math.sin(theta) * rz)
      );
    }

    const curve = new THREE.CatmullRomCurve3(points, true, "centripetal");
    return new THREE.TubeGeometry(curve, tubularSegments, tubeRadius, radialSegments, true);
  }, [rx, rz, tubularSegments, tubeRadius, radialSegments]);

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  return (
    <group ref={groupRef} name={name} position={position} rotation={rotation}>
      <mesh geometry={geometry}>
        <meshPhysicalMaterial
          color={color}
          emissive={emissive}
          emissiveIntensity={emissiveIntensity}
          metalness={metalness}
          roughness={roughness}
          clearcoat={clearcoat}
          clearcoatRoughness={clearcoatRoughness}
          envMapIntensity={envMapIntensity}
        />
      </mesh>
    </group>
  );
}
