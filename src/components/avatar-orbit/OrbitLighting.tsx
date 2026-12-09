"use client";

import { Environment, Lightformer } from "@react-three/drei";

/**
 * Refined studio lighting rig for SANJAY ORBIT.
 * Uses local Lightformer panels exclusively to stay compliant with connect-src 'self' CSP.
 */
export function OrbitLighting() {
  return (
    <>
      <ambientLight intensity={0.72} color="#f4f5f7" />

      {/* Primary neutral-white overhead key light for metallic chrome speculars */}
      <directionalLight position={[4.5, 5.5, 5.0]} intensity={1.55} color="#ffffff" />

      {/* Cool architectural fill light for silver and midnight blue separation */}
      <directionalLight position={[-4.5, 1.5, 2.5]} intensity={0.75} color="#dbeafe" />

      {/* Back rim light to catch rear Midnight Blue and Outer Chrome edges */}
      <directionalLight position={[0, 3.5, -4.5]} intensity={0.85} color="#a5aab4" />

      {/* Controlled Electric Blue (#315EFB) accent light near lower torso plane */}
      <pointLight position={[0, -0.45, 2.4]} intensity={0.95} distance={6.5} color="#315efb" />

      <Environment resolution={128} frames={1}>
        <Lightformer
          form="rect"
          intensity={2.6}
          color="#ffffff"
          position={[0, 4.2, 3.2]}
          scale={[6.5, 2.4, 1]}
          rotation={[Math.PI / 3, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.65}
          color="#e0e7ff"
          position={[-4.5, 1.2, 2.0]}
          scale={[3.2, 4.5, 1]}
          rotation={[0, Math.PI / 3, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.5}
          color="#a5aab4"
          position={[4.5, -0.8, 1.8]}
          scale={[3.2, 3.8, 1]}
          rotation={[0, -Math.PI / 3, 0]}
        />
        <Lightformer
          form="ring"
          intensity={1.1}
          color="#315efb"
          position={[0, -3.2, 1.0]}
          scale={[3.5, 3.5, 1]}
          rotation={[-Math.PI / 2, 0, 0]}
        />
      </Environment>
    </>
  );
}
