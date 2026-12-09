"use client";

import { useEffect, useMemo, useRef, type RefObject } from "react";
import { useTexture } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { assets } from "@/content";

const AVATAR_TEXTURE_PATH = assets.heroOrbitTexture;
// Verified aspect ratio of 796 x 1024 prepared WebP texture
const AVATAR_ASPECT = 796 / 1024;
const PLANE_HEIGHT = 2.48;
const PLANE_WIDTH = PLANE_HEIGHT * AVATAR_ASPECT; // ~1.9277
const CORNER_RADIUS = 0.145;

function createRoundedAlphaMask(): THREE.CanvasTexture {
  const width = 512;
  const height = 658;
  const radius = Math.round((CORNER_RADIUS / PLANE_WIDTH) * width);

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#000000";
    ctx.fillRect(0, 0, width, height);

    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.moveTo(radius, 0);
    ctx.lineTo(width - radius, 0);
    ctx.quadraticCurveTo(width, 0, width, radius);
    ctx.lineTo(width, height - radius);
    ctx.quadraticCurveTo(width, height, width - radius, height);
    ctx.lineTo(radius, height);
    ctx.quadraticCurveTo(0, height, 0, height - radius);
    ctx.lineTo(0, radius);
    ctx.quadraticCurveTo(0, 0, radius, 0);
    ctx.closePath();
    ctx.fill();
  }

  const mask = new THREE.CanvasTexture(canvas);
  mask.minFilter = THREE.LinearFilter;
  mask.magFilter = THREE.LinearFilter;
  mask.needsUpdate = true;
  return mask;
}

function createRoundedRimGeometry(w: number, h: number, r: number, tube: number): THREE.TubeGeometry {
  const hw = w / 2;
  const hh = h / 2;
  const pts: THREE.Vector3[] = [];

  const arcSteps = 10;
  const corners = [
    { cx: hw - r, cy: hh - r, start: 0, end: Math.PI / 2 },
    { cx: -hw + r, cy: hh - r, start: Math.PI / 2, end: Math.PI },
    { cx: -hw + r, cy: -hh + r, start: Math.PI, end: Math.PI * 1.5 },
    { cx: hw - r, cy: -hh + r, start: Math.PI * 1.5, end: Math.PI * 2 },
  ];

  for (const c of corners) {
    for (let i = 0; i <= arcSteps; i++) {
      const a = c.start + (c.end - c.start) * (i / arcSteps);
      pts.push(new THREE.Vector3(c.cx + Math.cos(a) * r, c.cy + Math.sin(a) * r, 0));
    }
  }

  const curve = new THREE.CatmullRomCurve3(pts, true, "catmullrom", 0.05);
  return new THREE.TubeGeometry(curve, 128, tube, 12, true);
}

interface AvatarPlaneProps {
  onReady?: () => void;
  isActive?: boolean;
  reducedMotion?: boolean;
  scrollProgressRef?: RefObject<number>;
}

/**
 * Upright camera-facing textured plane preserving Sanjay's verified 2D WebP artwork,
 * exact 796:1024 proportions, sRGB color fidelity, and rounded cosmic medallion framing.
 * Never rotates, stretches, or tilts with orbital rings.
 */
export function AvatarPlane({
  onReady,
  isActive = true,
  reducedMotion = false,
  scrollProgressRef,
}: AvatarPlaneProps) {
  const invalidate = useThree((state) => state.invalidate);
  const avatarGroupRef = useRef<THREE.Group>(null);
  const smoothScrollRef = useRef(0);
  const rawTexture = useTexture(AVATAR_TEXTURE_PATH);
  const texture = useMemo(() => {
    const cloned = rawTexture.clone();
    cloned.colorSpace = THREE.SRGBColorSpace;
    cloned.anisotropy = 8;
    cloned.needsUpdate = true;
    return cloned;
  }, [rawTexture]);

  const alphaMask = useMemo(() => createRoundedAlphaMask(), []);
  const rimGeometry = useMemo(
    () => createRoundedRimGeometry(PLANE_WIDTH + 0.012, PLANE_HEIGHT + 0.012, CORNER_RADIUS + 0.006, 0.011),
    []
  );

  useEffect(() => {
    invalidate();
    onReady?.();
  }, [invalidate, onReady]);

  useFrame((_, rawDelta) => {
    if (!isActive || reducedMotion || !scrollProgressRef || !avatarGroupRef.current) return;
    const delta = Math.min(rawDelta, 0.05);
    smoothScrollRef.current = THREE.MathUtils.damp(
      smoothScrollRef.current,
      scrollProgressRef.current,
      5.2,
      delta
    );
    // Slight vertical stability adjustment only during scroll; stays upright and camera-facing
    avatarGroupRef.current.position.y = -smoothScrollRef.current * 0.07;
  });

  useEffect(() => {
    return () => {
      texture.dispose();
      alphaMask.dispose();
      rimGeometry.dispose();
    };
  }, [texture, alphaMask, rimGeometry]);

  return (
    <group ref={avatarGroupRef} name="AvatarAssembly" position={[0, 0, 0]}>
      {/* Central upright avatar artwork */}
      <mesh name="AvatarTexturePlane" position={[0, 0, 0]}>
        <planeGeometry args={[PLANE_WIDTH, PLANE_HEIGHT]} />
        <meshBasicMaterial
          map={texture}
          alphaMap={alphaMask}
          transparent
          alphaTest={0.1}
          depthWrite
          toneMapped={false}
        />
      </mesh>

      {/* Subtle architectural brushed-silver hairline frame enclosing the rounded portrait */}
      <mesh name="AvatarFrame" position={[0, 0, -0.008]} geometry={rimGeometry}>
        <meshPhysicalMaterial
          color="#a5aab4"
          metalness={0.85}
          roughness={0.28}
          clearcoat={0.5}
          envMapIntensity={1.2}
        />
      </mesh>
    </group>
  );
}
