"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type RefObject } from "react";

export interface PointerState {
  x: number;
  y: number;
  active: boolean;
}

export interface SignatureInteractionState {
  reducedMotion: boolean;
  webglSupported: boolean | null;
  isInView: boolean;
  isMobile: boolean;
  pointerRef: RefObject<PointerState>;
  scrollProgressRef: RefObject<number>;
}

let cachedWebGLSupport: boolean | null = null;

function getWebGLSupport(): boolean {
  if (cachedWebGLSupport !== null) return cachedWebGLSupport;
  if (typeof document === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2", { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext("webgl", { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext("experimental-webgl");
    cachedWebGLSupport = Boolean(gl);
  } catch {
    cachedWebGLSupport = false;
  }
  return cachedWebGLSupport;
}

const noopSubscribe = () => () => {};

function subscribeReducedMotion(callback: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function subscribeMobile(callback: () => void) {
  const mq = window.matchMedia("(max-width: 767px)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

/**
 * Manages WebGL detection, prefers-reduced-motion, viewport visibility,
 * pointer damping inputs, and hero scroll progress without triggering React re-renders.
 */
export function useSignatureInteraction(
  containerRef: RefObject<HTMLDivElement | null>
): SignatureInteractionState {
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false
  );

  const isMobile = useSyncExternalStore(
    subscribeMobile,
    () => window.matchMedia("(max-width: 767px)").matches,
    () => false
  );

  const webglSupported = useSyncExternalStore(
    noopSubscribe,
    () => getWebGLSupport(),
    () => null
  );

  const [isInView, setIsInView] = useState(true);

  const pointerRef = useRef<PointerState>({ x: 0, y: 0, active: false });
  const scrollProgressRef = useRef<number>(0);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting && !document.hidden);
      },
      { threshold: 0.05 }
    );

    observer.observe(el);

    const handleVisibility = () => {
      if (document.hidden) {
        setIsInView(false);
      } else {
        const rect = el.getBoundingClientRect();
        setIsInView(rect.bottom > 0 && rect.top < window.innerHeight);
      }
    };

    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [containerRef]);

  useEffect(() => {
    if (reducedMotion) {
      scrollProgressRef.current = 0;
      return;
    }

    const updateScroll = () => {
      const el = containerRef.current;
      if (!el) return;
      const heroSection = el.closest("section") ?? el;
      const rect = heroSection.getBoundingClientRect();
      const total = Math.max(rect.height, 1);
      const raw = Math.min(Math.max(-rect.top / total, 0), 1);
      scrollProgressRef.current = raw;
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
    };
  }, [containerRef, reducedMotion]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || reducedMotion || isMobile) return;

    const heroSection = el.closest("section") ?? el;

    const handlePointerMove = (event: Event) => {
      const ptrEvent = event as globalThis.PointerEvent;
      if (ptrEvent.pointerType === "touch") return;
      const rect = heroSection.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      const nx = ((ptrEvent.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((ptrEvent.clientY - rect.top) / rect.height) * 2 - 1);

      pointerRef.current.x = Math.max(-1, Math.min(1, nx));
      pointerRef.current.y = Math.max(-1, Math.min(1, ny));
      pointerRef.current.active = true;
    };

    const handlePointerLeave = () => {
      pointerRef.current.x = 0;
      pointerRef.current.y = 0;
      pointerRef.current.active = false;
    };

    heroSection.addEventListener("pointermove", handlePointerMove, { passive: true });
    heroSection.addEventListener("pointerleave", handlePointerLeave, { passive: true });

    return () => {
      heroSection.removeEventListener("pointermove", handlePointerMove);
      heroSection.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, [containerRef, reducedMotion, isMobile]);

  return {
    reducedMotion,
    webglSupported,
    isInView,
    isMobile,
    pointerRef,
    scrollProgressRef,
  };
}
