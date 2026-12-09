"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import { MapPin } from "lucide-react";
import { assets, profile } from "@/content";

const SPRING_CONFIG = { stiffness: 200, damping: 20, mass: 0.55 };

/**
 * Interactive 3D-perspective portrait frame that smoothly turns to face the
 * user's pointer direction with layered depth and cursor-aligned rim lighting.
 */
export function InteractiveHeroAvatar() {
  const cardRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  const normX = useMotionValue(0);
  const normY = useMotionValue(0);

  const smoothX = useSpring(normX, SPRING_CONFIG);
  const smoothY = useSpring(normY, SPRING_CONFIG);

  // Rotate toward pointer: right (+x) -> +rotateY, up (-y) -> +rotateX
  const rotateY = useTransform(smoothX, [-1, 1], [-22, 22]);
  const rotateX = useTransform(smoothY, [-1, 1], [17, -17]);

  // Layered inner depth parallax so character & gaze turn toward cursor
  const innerTranslateX = useTransform(smoothX, [-1, 1], [-16, 16]);
  const innerTranslateY = useTransform(smoothY, [-1, 1], [-12, 12]);
  const innerRotateY = useTransform(smoothX, [-1, 1], [-7, 7]);

  // Dynamic cursor spotlight position (%)
  const spotX = useTransform(smoothX, [-1, 1], [10, 90]);
  const spotY = useTransform(smoothY, [-1, 1], [10, 90]);
  const spotlightBackground = useMotionTemplate`radial-gradient(300px circle at ${spotX}% ${spotY}%, rgba(49, 94, 251, 0.26), transparent 68%)`;

  useEffect(() => {
    if (reducedMotion) {
      normX.set(0);
      normY.set(0);
      return;
    }

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const el = cardRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const spanX = Math.max(window.innerWidth * 0.28, rect.width * 0.85);
      const spanY = Math.max(window.innerHeight * 0.28, rect.height * 0.85);

      const dx = Math.max(-1, Math.min(1, (event.clientX - centerX) / spanX));
      const dy = Math.max(-1, Math.min(1, (event.clientY - centerY) / spanY));

      normX.set(dx);
      normY.set(dy);
    };

    const resetPointer = () => {
      normX.set(0);
      normY.set(0);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("pointerleave", resetPointer);
    window.addEventListener("blur", resetPointer);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerleave", resetPointer);
      window.removeEventListener("blur", resetPointer);
    };
  }, [normX, normY, reducedMotion]);

  return (
    <div style={{ perspective: "950px" }} className="mx-auto max-w-[400px] lg:ml-auto">
      <motion.div
        ref={cardRef}
        data-testid="interactive-hero-avatar"
        style={
          reducedMotion
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
              }
        }
        className="editorial-card relative rounded-3xl p-4 will-change-transform sm:p-5"
      >
        <div
          style={reducedMotion ? undefined : { transformStyle: "preserve-3d" }}
          className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-border bg-[#070b14]"
        >
          <motion.div
            style={
              reducedMotion
                ? undefined
                : {
                    x: innerTranslateX,
                    y: innerTranslateY,
                    rotateY: innerRotateY,
                    scale: 1.09,
                  }
            }
            className="relative h-full w-full will-change-transform"
          >
            <Image
              src={assets.heroAvatar}
              alt={`Interactive 3D stylized avatar portrait of ${profile.name}`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 400px"
              className="object-cover object-top"
            />
          </motion.div>

          {!reducedMotion && (
            <motion.div
              aria-hidden="true"
              style={{ background: spotlightBackground }}
              className="pointer-events-none absolute inset-0 mix-blend-screen"
            />
          )}

          <div
            style={reducedMotion ? undefined : { transform: "translateZ(20px)" }}
            className="pointer-events-none absolute top-3.5 left-3.5 inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#0b1120]/85 px-3 py-1.5 text-white backdrop-blur-md"
          >
            <Image
              src={assets.brandEmblem}
              alt={`${profile.name} emblem`}
              width={20}
              height={20}
              priority
              className="rounded-xs"
            />
            <span className="font-display text-xs font-semibold tracking-tight">
              {profile.tagline}
            </span>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between gap-2 px-1 text-xs text-ink-subtle">
          <span className="font-display font-semibold text-primary">
            {profile.name}
          </span>
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            <span>{profile.location}</span>
          </span>
        </div>
      </motion.div>
    </div>
  );
}
