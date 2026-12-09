# PHASE 4 — ANIMATION AND INTERACTION REPORT

**Project:** SANJAY ORBIT — Personal Avatar & Procedural 3D Experience  
**Branch:** `feature/sanjay-avatar-orbit`  
**Scope:** Delta-time orbital animation, smooth pointer tilt, scroll-linked transformation, visibility/tab suspension, touch/mobile optimization, and reduced-motion degradation. Homepage (`HeroSection.tsx`) remains untouched until Phase 5.

---

## 1. Files Created & Modified (`src/components/avatar-orbit/`)

| File | Action | Role |
|---|---|---|
| `AvatarOrbitFallback.tsx` | Created | Static fallback visual rendering `/images/sanjay-avatar-orbit-fallback.png` (`priority`) with `data-testid="avatar-orbit-fallback"`. |
| `useAvatarOrbitInteraction.ts` | Created | Wraps `useSignatureInteraction` (zero duplicate observer/WebGL code) and adds `hasFinePointer` (`(hover: hover) and (pointer: fine)`) media detection. |
| `AvatarOrbitExperience.tsx` | Created | Idle-deferred lazy WebGL loader (`ssr: false`), `SceneErrorBoundary`, visibility/scroll/pointer orchestration, and accessible reduced-motion / WebGL failure fallbacks. |
| `OrbitalRing.tsx` | Modified | Accepts optional `groupRef` for ref-driven delta-time transforms without React state updates inside `useFrame`. |
| `OrbitalAssembly.tsx` | Modified | Added `useFrame` per-ring animation, pointer parallax, scroll transformation, and rear Z-spin wrapper around `MidnightBlueRing`. |
| `AvatarPlane.tsx` | Modified | Keeps avatar strictly upright and camera-facing; adds damped scroll vertical alignment (`y = -sc * 0.07`) with zero rotation or distortion. |
| `AvatarOrbitScene.tsx` | Modified | Switches `frameloop` dynamically between `"always"` (visible active desktop/tablet) and `"demand"` (offscreen, hidden tab, reduced-motion, or mobile). |
| `AvatarOrbitPreview.tsx` | Modified | Wired to `<AvatarOrbitExperience />` for isolated interactive testing before Phase 5 hero integration. |

---

## 2. Animation Speeds & Directions (Delta-Time `useFrame`)

All animations run inside a single `useFrame` loop clamped to `delta <= 0.05s` without touching React state (`animRef`):

| Component | Primary Direction & Angular Velocity | Secondary Oscillation | Pointer Intensity | Scroll Transformation |
|---|---|---|---|---|
| `OuterChromeRing` | Clockwise `+0.19 rad/s` (`rotation.y`) | `sin(t * 0.42) * 0.045` (`X`), `cos(t * 0.34) * 0.05` (`Z`), `Y` float `±0.025` | `+0.08` Y / `-0.06` X | `+0.22` rad Y |
| `MidnightBlueRing` | Counter-clockwise `-0.24 rad/s` (`midnightSpinRef.rotation.z`, rear `z = -0.78`) | `±0.04` rad `X` tilt, `±0.05` rad `Y`, `Z` breathe `±0.035` | `+0.08` Z / `-0.05` X | `-0.32` rad Z |
| `ElectricBlueRing` | Faster clockwise `+0.44 rad/s` (`rotation.y`) | `±0.055` rad `X`, `±0.045` rad `Z`, `Y` float `±0.022` | `+0.22` Y / `-0.14` X | `+0.45` rad Y |
| `InnerSilverRing` | Gentle counter-clockwise `-0.31 rad/s` (`rotation.y`) | `±0.045` rad `X`, `±0.05` rad `Z`, `Y` float `±0.02` | `-0.16` Y / `-0.11` X | `-0.36` rad Y |
| `OrbitalAssembly` (Root) | Static base `[0, 0, 0]` | None | `+0.14` Y / `-0.10` X | `+0.24` Y, `-0.08` X, `y = -0.14`, `scale = 1 -> 0.91` |
| `AvatarAssembly` (Portrait) | Stationary upright & camera-facing | None (never tilts/deforms) | `0` (stays upright) | `y = -0.07` vertical tracking only |

---

## 3. Depth Guarantee Refinement Caught During Visual Testing

During the initial Phase 4 pointer-tilt browser test capture, rotating `MidnightBlueRing` directly on its own `rotation.z` inside Three.js default `"XYZ"` Euler order allowed its right/upper arc to pitch past `z = 0` near the collar area. Wrapping `MidnightBlueRing` inside a dedicated outer `midnightSpinRef` group positioned behind the portrait at `z = -0.78` ensures world `Z` remains `<= -0.06` at every spin angle and pointer tilt. Subsequent re-capture confirmed the face, neck, and collar stay completely clear in every state.

---

## 4. Pointer, Scroll, Visibility, Mobile & Reduced-Motion Logic

- **Pointer Interaction:** Enabled only when `hasFinePointer && !isMobile && !reducedMotion` (`useSignatureInteraction` also filters `event.pointerType === "touch"`). Normalized `[-1, 1]` pointer values are smoothed via `THREE.MathUtils.damp(..., 4.5, delta)` and smoothly return to `0` on `pointerleave`.
- **Scroll Interaction:** Connected to hero section scroll progress (`0..1`), applying controlled scale reduction (`1 -> 0.91`), vertical shift (`-0.14`), and relative ring inclination changes with no scroll pinning.
- **Visibility & Rendering Control:**
  - `IntersectionObserver` (`threshold: 0.05`) + `document.visibilitychange` drives `isInView`.
  - `<Canvas frameloop={isActive && !reducedMotion && !isMobile ? "always" : "demand"} dpr={isMobile ? 1 : [1, 1.5]} />` halts continuous GPU frames when scrolled out of view (`data-orbit-active="false"`), when browser tabs are hidden, on mobile viewports, or under reduced motion.
- **Reduced Motion:** `prefers-reduced-motion: reduce` skips WebGL mounting (`canvasCount = 0`) and displays `AvatarOrbitFallback` immediately.
- **Mobile (`375×812`) & Tablet (`768×1024`):** Mobile switches to single-frame `demand` rendering (`data-orbit-active="false"`), `dpr={1}`, and disables pointer-only tilt handlers with `0` horizontal overflow.

---

## 5. Verification Results & Captures

Verified in headless Chrome WebGL (`--enable-webgl --use-angle=swiftshader`):

- **Screenshots Captured:**
  - `docs/avatar-orbit/screenshots/phase4-idle.png` (Desktop `1440×900` continuous motion)
  - `docs/avatar-orbit/screenshots/phase4-pointer.png` (Desktop right-top hover tilt)
  - `docs/avatar-orbit/screenshots/phase4-scroll.png` (Scrolled hero orbital transform)
  - `docs/avatar-orbit/screenshots/phase4-reduced-motion.png` (`prefers-reduced-motion: reduce` fallback)
  - `docs/avatar-orbit/screenshots/phase4-mobile.png` (`375×812` mobile viewport)

| Check | Status | Measured Result |
|---|---|---|
| Idle continuous ring animation | **PASSED** | Pixel buffer changed across 1000ms idle interval (`idleAnimatedChanged: true`, `data-orbit-active: true`) |
| Desktop pointer tilt & reset | **PASSED** | Pixel buffer shifted cleanly on pointer move (`pointerChanged: true`); face & portrait unobstructed |
| Scroll orientation / scale / vertical shift | **PASSED** | Scroll progress `0 -> 1` verified cleanly without clipping or overlapping text |
| Viewport off-screen pause & resume | **PASSED** | `data-orbit-active` toggled `"true"` -> `"false"` at `y = 1200` -> `"true"` on scroll up |
| Reduced-motion fallback | **PASSED** | `data-orbit-reduced-motion="true"`, `canvasCount: 0`, `AvatarOrbitFallback` visible |
| Mobile (`375×812`) & Tablet (`768×1024`) | **PASSED** | `data-orbit-active: "false"` on phone, `mobOverflow: false`, `tabOverflow: false` |
| TypeScript (`npm run typecheck`) | **PASSED** | Exit code `0` after cleanup |
| ESLint (`npm run lint`) | **PASSED** | Exit code `0` after cleanup |
| Production Build (`npm run build`) | **PASSED** | Executed and verified after cleanup (`19/19` entries) |
| Existing 13-route E2E Regression (`npm run test:e2e`) | **PASSED** | `26 passed` (`chrome-desktop` + `edge-desktop`) — homepage untouched until Phase 5 |
| Runtime / WebGL Console Errors | **PASSED** | `0` page errors or console errors |

---

## 6. Known Limitations & Next Step

- Hero visual swap into `src/components/sections/HeroSection.tsx` is intentionally deferred to **Phase 5 — Hero Integration & Responsive Experience**.
