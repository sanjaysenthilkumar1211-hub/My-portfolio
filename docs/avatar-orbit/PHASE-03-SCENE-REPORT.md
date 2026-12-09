# PHASE 3 — PROCEDURAL 3D ORBITAL CONSTRUCTION REPORT

**Project:** SANJAY ORBIT — Personal Avatar & Procedural 3D Experience  
**Branch:** `feature/sanjay-avatar-orbit`  
**Scope:** Static procedural 3D geometry surrounding `public/images/sanjay-avatar.webp`. Zero Phase 4 animations (`frameloop="demand"`) and zero `HeroSection` homepage integration yet.

---

## 1. Components Created (`src/components/avatar-orbit/`)

| Component | Purpose |
|---|---|
| `OrbitLighting.tsx` | Studio lighting rig (ambient, overhead key, cool fill, back rim, electric-blue point accent) + local `<Environment><Lightformer /></Environment>` reflections (100% CSP compliant). |
| `OrbitalRing.tsx` | Reusable procedural `CatmullRomCurve3` (64-point closed centripetal curve) + `TubeGeometry` ring generator with `MeshPhysicalMaterial` and `dispose()` lifecycle cleanup. |
| `OrbitalAssembly.tsx` | Spatial composition of the four distinct rings (`OuterChromeRing`, `MidnightBlueRing`, `ElectricBlueRing`, `InnerSilverRing`). |
| `AvatarPlane.tsx` | Upright camera-facing textured plane (`796:1024` ratio = `1.9277 × 2.48`), sRGB `useTexture("/images/sanjay-avatar.webp")`, `alphaMap` rounded-corner mask, `toneMapped={false}`, plus a brushed-silver `TubeGeometry` medallion hairline frame (`AvatarFrame`). |
| `AvatarOrbitScene.tsx` | Transparent `@react-three/fiber` `<Canvas>` (`alpha: true`, `dpr={[1, 1.5]}`, `frameloop="demand"`, `camera={{ position: [0, 0.06, 5.55], fov: 36 }}`, `webglcontextlost` recovery). |
| `AvatarOrbitPreview.tsx` | Isolated static preview wrapper pairing `<AvatarOrbitScene />` with `SceneErrorBoundary` and `public/images/sanjay-avatar-orbit-fallback.png` fallback while loading or on WebGL failure. |

No existing pages, resume data, `src/content/*`, or `HeroSection.tsx` were modified.

---

## 2. Four Procedural Orbital Rings — Geometry & Material Details

| Node Name | Elliptical Radii (`rx × rz`) | Tube Radius / Segments | Position `[x, y, z]` | Rotation `[x, y, z]` (rad) | Material & Palette |
|---|---|---|---|---|---|
| `OuterChromeRing` | `1.68 × 1.14` | `0.027` (`144 × 20`) | `[0, -0.14, 0]` | `[0.38, 0.08, 0.30]` | Brushed Chrome `#D1D5DB`, `metalness: 0.94`, `roughness: 0.18`, `clearcoat: 0.7` |
| `MidnightBlueRing` | `1.58 × 0.52` | `0.036` (`144 × 20`) | `[0, 0.06, -0.62]` | `[0.48, -0.10, -0.34]` | Anodized Midnight `#111827` (`emissive: #1e3a5f` @ `0.26`), `metalness: 0.86`, `roughness: 0.26` |
| `ElectricBlueRing` | `1.45 × 1.04` | `0.019` (`144 × 20`) | `[0, -0.26, 0]` | `[0.42, -0.05, -0.17]` | Electric Blue `#315EFB` (`emissive: #2563eb` @ `0.34`), `metalness: 0.52`, `roughness: 0.20`, `clearcoat: 0.85` |
| `InnerSilverRing` | `1.24 × 0.88` | `0.016` (`144 × 20`) | `[0, -0.34, 0]` | `[0.36, 0.06, 0.19]` | Polished Silver `#A5AAB4`, `metalness: 0.92`, `roughness: 0.16`, `clearcoat: 0.72` |

---

## 3. Scene Hierarchy & Depth Layering

```text
AvatarOrbitScene (Canvas frameloop="demand", alpha: true)
├── OrbitLighting
│   ├── ambientLight (#f4f5f7, intensity 0.72)
│   ├── directionalLight key ([4.5, 5.5, 5], intensity 1.55)
│   ├── directionalLight fill ([-4.5, 1.5, 2.5], #dbeafe, 0.75)
│   ├── directionalLight back rim ([0, 3.5, -4.5], #a5aab4, 0.85)
│   ├── pointLight electric accent ([0, -0.45, 2.4], #315efb, 0.95)
│   └── Environment (resolution 128, frames 1) + 4x Lightformer
└── Suspense
    ├── OrbitalAssembly
    │   ├── OuterChromeRing
    │   ├── MidnightBlueRing (wholly z < -0.15 behind avatar)
    │   ├── ElectricBlueRing
    │   └── InnerSilverRing
    └── AvatarAssembly (z = 0)
        ├── AvatarTexturePlane (796:1024 WebP + rounded alphaMask + depthWrite)
        └── AvatarFrame (rounded TubeGeometry border at z = -0.008)
```

**Depth Separation Verification:**
- Positive pitch (`rotation[0] > 0`) tilts the front (`+Z`) halves of `OuterChromeRing`, `ElectricBlueRing`, and `InnerSilverRing` strictly downward across the crossed-arms lower torso (`y < -0.25`), while their rear (`-Z`) halves rise cleanly **behind** the `depthWrite`-enabled `AvatarTexturePlane`.
- `MidnightBlueRing` sits entirely at `z <= -0.15` behind the medallion for strong architectural silhouette separation.
- **Zero ring geometry crosses the face, eyes, nose, mouth, or hair.**

---

## 4. Browser Inspection & Visual Screenshots

Rendered in headless Chrome (`--enable-webgl --use-angle=swiftshader`) on an isolated verification harness testing both `#F4F5F7` Light and `#0B1120` Dark surfaces, then removed the temporary route so no extra public routes remain:

- Dual-theme capture: `docs/avatar-orbit/screenshots/phase3-static-dual-theme.png`
- Light surface panel: `docs/avatar-orbit/screenshots/phase3-static-light.png`
- Dark surface panel: `docs/avatar-orbit/screenshots/phase3-static-dark.png`

During initial browser inspection, the outer chrome tips slightly touched the horizontal viewport edge at `z = 4.95`; camera distance was adjusted to `[0, 0.06, 5.55]` (`fov: 36`) and re-captured, giving balanced margin on all four edges with zero clipping and zero browser/page console errors.

---

## 5. Verification Status

| Check | Status | Notes |
|---|---|---|
| Avatar texture (`sanjay-avatar.webp`) loads upright (`796:1024`) | **PASSED** | Exact sRGB fidelity (`toneMapped={false}`), rounded frame |
| All 4 procedural rings render with distinct materials | **PASSED** | Chrome, Midnight Blue, Electric Blue `#315EFB`, Polished Silver `#A5AAB4` |
| Back & front depth occlusion / face unobstructed | **PASSED** | Visually verified in Chrome WebGL screenshot (Light & Dark panels) |
| Static mode only (`frameloop="demand"`, no Phase 4 motion) | **PASSED** | Zero `useFrame` loops, zero pointer/scroll handlers |
| TypeScript (`npm run typecheck`) | **PASSED** | Exit code `0` after cleanup |
| ESLint (`npm run lint`) | **PASSED** | Exit code `0` after cleanup |
| Production Build (`npm run build`) | **PASSED** | Exit code `0` after cleanup; 13 routes intact |

---

## 6. Known Limitations / Ready for Phase 4

- No idle animation, pointer parallax, scroll response, or intersection-based frame pausing is wired yet (reserved for **Phase 4**).
- `AvatarOrbitPreview` remains isolated; homepage `HeroSection` still mounts `InteractiveHeroAvatar` until **Phase 5**.
