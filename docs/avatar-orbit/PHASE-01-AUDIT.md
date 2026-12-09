# PHASE 1 — WORKSPACE AUDIT & PREPARATION REPORT

**Project:** SANJAY ORBIT — Personal Avatar & Procedural 3D Experience  
**Workspace:** `c:\Users\sanja\Downloads\SANJAY_PORTFOLIO_`  
**Git Branch:** `feature/sanjay-avatar-orbit` (branched from clean `main` at `52adab1`)  
**Status:** Audit complete; implementation plan generated for review before Phase 2.

---

## 1. Existing Scene Architecture

The repository currently contains **two** distinct hero visual subsystems:

1. **Active Hero Visual (`src/components/sections/InteractiveHeroAvatar.tsx`)**
   - Rendered by `src/components/sections/HeroSection.tsx` inside the right column (`lg:col-span-5`) of Homepage Section 01.
   - Uses `motion/react` (`useMotionValue`, `useSpring`, `useTransform`, `useMotionTemplate`) to apply CSS 3D perspective tilt (`rotateX`, `rotateY`), inner layer parallax, and a cursor-aligned Electric Blue spotlight over `public/images/hero-avatar.jpg` inside an `.editorial-card` frame.
   - Respects `useReducedMotion()`. Does not render WebGL orbital rings.

2. **Preserved Phase 04 Three.js / R3F Subsystem (`src/components/3d/`)**
   - Currently unmounted from `HeroSection.tsx`, left intact on disk:
     - `SignatureExperience.tsx`: Client orchestrator with `next/dynamic(..., { ssr: false })`, idle-deferred mounting (`requestIdleCallback` / `setTimeout`), opacity crossfade from fallback, and `SceneErrorBoundary`.
     - `SignatureScene.tsx`: Transparent `@react-three/fiber` `<Canvas>` (`dpr={isMobile ? 1 : [1, 1.5]}`, `frameloop={isActive && !reducedMotion ? "always" : "demand"}`, `camera={{ position: [0, 0.2, 4.45], fov: 36 }}`, `webglcontextlost` listener) with local Drei `<Environment>` + `<Lightformer>` studio lighting (zero external HDRI requests).
     - `SignatureModel.tsx`: Clones `public/models/signature-orbital.glb` via `useGLTF`, snapshots transforms of 5 nodes (`OuterChromeRing`, `MidnightOrbitalArc`, `InnerElectricRing`, `GlassCorePrism`, `ElectricCoreNode`), and animates them independently with `useFrame` delta-time damping (`THREE.MathUtils.damp`).
     - `SignatureFallback.tsx`: Renders `public/images/hero-3d-poster.jpg` with the `brand-mark.svg` badge pill and screen-reader status text.
     - `useSignatureInteraction.ts`: Shared `useSyncExternalStore` hook for `prefers-reduced-motion`, mobile viewport detection (`max-width: 767px`), WebGL capability detection, `IntersectionObserver` + `document.hidden` visibility pausing, normalized hero pointer tracking (`pointerRef`), and hero scroll progress (`scrollProgressRef`).
     - `SceneErrorBoundary.tsx`: React error boundary isolating WebGL/GLTF runtime failures.

---

## 2. Existing Component & Package Dependencies

Inspected from `package.json`:

| Dependency | Version Spec | Role |
|---|---|---|
| `next` | `^16.2.0` (`16.5.0` installed) | Next.js App Router, Turbopack |
| `react` / `react-dom` | `^19.2.0` | React 19 UI runtime |
| `three` | `^0.187.0` | Procedural Three.js geometry & materials |
| `@types/three` | `^0.187.0` | TypeScript types for Three.js |
| `@react-three/fiber` | `^9.8.2` | React 19-compatible Three.js renderer |
| `@react-three/drei` | `^10.7.9` | Local `<Environment>` & `<Lightformer>` helpers |
| `motion` | `^15.0.1` | `Reveal`, `ScrollProgress`, `MotionProvider`, `PageMotion` |
| `lucide-react` | `^1.0.0` | UI icons |
| `tailwindcss` | `^4.0.0` | Tailwind CSS v4 with Light/Dark `@theme inline` tokens |

All required 3D and motion libraries are already installed and compatible. **No new npm dependencies are required** for the procedural 3D orbital experience.

Other inspected architectural files:
- `next.config.ts`: Enforces `Content-Security-Policy` with `connect-src 'self'`, `img-src 'self' data: blob:`, `worker-src 'self' blob:`. All textures and lighting environments must remain self-hosted (`<Lightformer>`, no external HDRI downloads).
- `src/app/layout.tsx`: Wraps all 13 routes in `ThemeProvider` (Light/Dark toggle persisted via `sanjay-portfolio-theme`), `MotionProvider`, `ScrollProgress`, `CommandPalette`, `SiteHeader`, `SiteFooter`, and `SanjayNavigator`.
- `src/app/page.tsx`: Server Component rendering `HeroSection`, identity pillars, About preview, Featured projects, Capabilities, Experience, Education/Certifications, Ventures, and Contact CTA.

---

## 3. Asset Inspection

### A. Supplied Avatar Artwork
Inspected both the existing workspace avatar (`public/images/hero-avatar.jpg`) and the user-uploaded attachment (`media_1796813688313_c81076f1.jpg`):

- **File equivalence:** Both files are identical (`318,787` bytes, JPEG header `ffd8ffe000104a464946000101000001`).
- **Missing expected WebP source path:** `public/images/sanjay-avatar-source.webp` does **not** currently exist in `public/images/`. Only `brand-mark.svg`, `hero-3d-poster.jpg`, `hero-avatar.jpg`, and `profile.jpg` exist under `public/images/`. In Phase 2, we will save/convert the verified uploaded artwork losslessly (or high quality) to `public/images/sanjay-avatar-source.webp` while preserving the original framing and identity.
- **Dimensions & Aspect Ratio:** `796 × 1024` px (aspect ratio `0.7773`, upper-body portrait).
- **Color & Transparency:** `Format24bppRgb` (opaque RGB, no alpha channel).
- **Background Characteristics:** Dark deep-space starfield (`TL RGB(4,5,9)`, `TR RGB(6,7,12)`, `BL RGB(6,5,10)`, `BR RGB(17,16,24)`) with subtle scattered star specks and a tiny corner watermark mark at bottom-right.
- **Subject Boundaries & Lighting:** Stylized 3D-rendered Sanjay bust/torso centered horizontally, dark textured hair near top edge against dark starfield, ears and eyebrows clear, neat moustache, turquoise collared button-up shirt with crossed arms cleanly filling the lower frame.
- **Available Imaging Tooling:** Python `Pillow` (`PIL`) is available locally; `rembg` and `sharp` are **not** installed. Because dark hair sits against a dark starfield (`RGB ~25–40` vs `RGB ~4–24`), naive threshold/floodfill background removal risks clipping hair edges or leaving halo artifacts. Phase 2 will carefully evaluate clean edge preservation and fall back to an intentional framed/soft-vignette starfield treatment if hard cutout quality degrades hair or sleeve silhouettes.

### B. Existing GLB Inspection (`public/models/signature-orbital.glb`)
Inspected binary glTF v2 JSON chunk directly:
- **Size:** `260,996` bytes (`magic: 'glTF'`, `version: 2`, `animations: 0`).
- **Nodes:** `SignatureAssembly`, `OuterChromeRing`, `MidnightOrbitalArc`, `InnerElectricRing`, `GlassCorePrism`, `ElectricCoreNode`.
- **Materials:** `BrushedChrome`, `AnodizedMidnightBlue`, `ElectricBlueAccent`, `FrostedArchitecturalGlass`.
- **Disposition:** Kept intact in `public/models/signature-orbital.glb` for reference/preservation, not used by the new procedural `SANJAY ORBIT` scene.

---

## 4. Existing Animation & Theme Strategy

- **Motion & Reduced Motion:** `MotionProvider`, `Reveal`, and `useSignatureInteraction` all honor OS `prefers-reduced-motion`.
- **Visibility & Idle Deferral:** `useSignatureInteraction` already combines `IntersectionObserver`, `document.visibilitychange`, hero-bound scroll progress (`0..1`), desktop-only pointer normalization (`[-1, 1]`), and WebGL capability checks without React state churn inside `useFrame`.
- **Light / Dark Theme Integration:** `globals.css` uses `:root` (`#F4F5F7` background, `#111827` primary) and `html.dark` (`#0B1120` background, `#F4F5F7` primary). The new `AvatarOrbit` container and procedural metallic/electric rings must maintain strong visual contrast on **both** Porcelain White (`#F4F5F7`) and Midnight Dark (`#0B1120`) backgrounds.

---

## 5. Files Scheduled for Modification / Addition (Phases 2–6)

### Unchanged / Preserved
- All centralized data files in `src/content/` except `src/content/assets.ts` (adding the new avatar/fallback asset keys while keeping `heroModel`, `heroPoster`, `brandEmblem`, `profilePhoto`).
- All 12 non-home routes, `SanjayNavigator`, `CommandPalette`, `SkillConstellation`, `ContactForm`, API routes, `SiteHeader`, `SiteFooter`, and `src/components/3d/*`.

### Planned Additions & Updates
- **Phase 2:** `public/images/sanjay-avatar-source.webp`, `public/images/sanjay-avatar.webp` (or verified cutout if edge quality passes), `public/images/sanjay-avatar-orbit-fallback.png` (or vector SVG overlay + matched fallback), `src/content/assets.ts`, `docs/avatar-orbit/PHASE-02-ASSET-REPORT.md`.
- **Phase 3:** `src/components/avatar-orbit/` (`AvatarOrbitExperience.tsx`, `AvatarOrbitScene.tsx`, `AvatarPlane.tsx`, `OrbitalAssembly.tsx`, `OrbitalRing.tsx`, `OrbitLighting.tsx`, `AvatarOrbitFallback.tsx`, `useAvatarOrbitInteraction.ts` reusing clean interaction primitives without duplicating scroll logic), `docs/avatar-orbit/PHASE-03-SCENE-REPORT.md`.
- **Phase 4:** Delta-time per-ring rotation, counter-rotation, multi-intensity pointer tilt + damping, hero scroll response, visibility/tab pause, reduced-motion mode, `docs/avatar-orbit/PHASE-04-INTERACTIONS.md`.
- **Phase 5:** Integrate `AvatarOrbitExperience` into `src/components/sections/HeroSection.tsx` cleanly across desktop (`1440×900`), tablet (`768×1024`), and mobile (`375×812`), preserving all hero copy, CTAs, and theme styling; `docs/avatar-orbit/PHASE-05-INTEGRATION-REPORT.md`.
- **Phase 6:** Update Playwright suite (`tests/portfolio.spec.ts`), run `typecheck` / `lint` / `build` / E2E regressions, capture visual comparisons, prepare preview on approval, `docs/avatar-orbit/FINAL-AVATAR-ORBIT-REPORT.md`.

---

## 6. Integration Risks & Mitigations

| Risk | Mitigation |
|---|---|
| **Dark hair vs. dark starfield edge degradation during cutout** | Test Pillow segmentation carefully; if hair/collar halos or clipping appear, retain the intentional starfield vignette portal so facial identity and silhouette stay sharp. |
| **Foreground orbital arcs crossing the eyes/face** | Arrange Rings 01 & 02 (`OuterChromeRing`, `MidnightOrbitalArc`) predominantly behind the avatar (`z < 0` / inclined planes) and use tilted/partial lower-torso arcs for foreground accents so the head/face window stays completely clear. |
| **Light & Dark theme contrast on hero canvas** | Give the avatar backdrop subtle Midnight Glass framing and tune chrome/silver/electric-blue `MeshPhysicalMaterial` / `MeshStandardMaterial` reflections with local `<Lightformer>` rigs so edges pop against both `#F4F5F7` and `#0B1120`. |
| **CSP blocking external HDRI presets** | Use local `<Environment resolution={...} frames={1}><Lightformer ... /></Environment>` (verified pattern in `SignatureScene.tsx`) to avoid external fetches. |
| **Mobile GPU / WebGL / Reduced-Motion overhead** | Lazy-load Canvas (`ssr: false`), cap DPR (`[1, 1.5]` desktop, `1` mobile), suspend `frameloop` when out-of-view or hidden, and render the lightweight `AvatarOrbitFallback` immediately on SSR, reduced-motion, or WebGL failure. |
