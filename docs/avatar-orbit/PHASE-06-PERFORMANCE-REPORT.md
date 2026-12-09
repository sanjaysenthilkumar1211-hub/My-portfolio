# PHASE 06 (STAGE 6) — PERFORMANCE AND LIGHTHOUSE REPORT

**Measurement Mode:** Fresh production Next.js server (`next start -p 3209`), headless Chrome (`--enable-webgl --use-angle=swiftshader`).  
**Lighthouse Tooling Availability:** `lighthouse` CLI is **not** installed locally (`Get-Command lighthouse` and `npx --no-install lighthouse` unavailable; avoided installing external packages per dependency rule #5). Instead of inventing Lighthouse category scores (0–100), genuine browser Core Web Vitals and transferred resource metrics were recorded directly via Chrome `PerformanceObserver` and Navigation/Resource Timing APIs.

---

## 1. Recorded Production Web Vitals & Resource Footprint

| Label | Route | Viewport | FCP | LCP | CLS | TBT | DOM Interactive | JS Transfer | CSS Transfer | Img Transfer |
|---|---|---|---|---|---|---|---|---|---|---|
| `desktop-home` | `/` | `1440×900` | `180 ms` | `180 ms` | `0` | `135 ms` | `47 ms` | `491.7 KB` | `11.2 KB` | `96.2 KB` |
| `mobile-home` | `/` | `375×812` | `136 ms` | `136 ms` | `0` | `61 ms` | `46 ms` | `476.2 KB` | `11.2 KB` | `87.3 KB` |
| `desktop-work` | `/work` | `1440×900` | `200 ms` | `292 ms` | `0` | `0 ms` | `42 ms` | `225.0 KB` | `11.2 KB` | `35.0 KB` |
| `desktop-case-study` | `/work/dai-2-0` | `1440×900` | `204 ms` | `204 ms` | `0` | `0 ms` | `44 ms` | `225.0 KB` | `11.2 KB` | `15.6 KB` |
| `desktop-skills` | `/skills` | `1440×900` | `188 ms` | `188 ms` | `0` | `2 ms` | `46 ms` | `225.0 KB` | `11.2 KB` | `1.4 KB` |
| `desktop-contact` | `/contact` | `1440×900` | `228 ms` | `228 ms` | `0.0012` | `0 ms` | `34 ms` | `225.0 KB` | `11.2 KB` | `1.4 KB` |

*(Laboratory localhost measurements are not identical to throttled 4G Moto G Power field telemetry or formal Chromium Lighthouse runs.)*

## 2. Architecture & SANJAY ORBIT Resource Observations

- **Code Splitting:** Non-hero pages (`/work`, `/work/dai-2-0`, `/skills`, `/contact`) ship `225.0 KB` JS transferred — zero Three.js/R3F code is loaded outside the homepage.
- **Idle-Deferred WebGL Mount:** `HeroSection` renders lightweight `AvatarOrbitFallback` immediately for `180 ms` desktop / `136 ms` mobile LCP with **`0` layout shift (`CLS = 0`)**, deferring the WebGL canvas load cleanly (`requestIdleCallback` / `setTimeout`) without delaying text paint.
- **Texture Optimization:** `sanjay-avatar.webp` (`76.5 KB`, `-76.0%` vs `hero-avatar.jpg`) uploads once (`clone()` preserves cached texture, `dispose()` runs on unmount), and local `<Environment><Lightformer /></Environment>` prevents network HDRI stalls.
- **GPU & Battery Safeguards:** `frameloop="always"` runs strictly while visible on active desktop/tablet tabs; switches to `"demand"` when offscreen (`IntersectionObserver`), tab-hidden (`visibilitychange`), under `prefers-reduced-motion`, or on mobile (`dpr={1}`).
- **Known Observation:** Desktop WebGL startup creates `135 ms` TBT (`61 ms` on mobile) due to procedural `TubeGeometry` generation + shader compile under SwiftShader software WebGL (well under `200 ms`, faster on hardware GPUs). Lighthouse CLI category scores remain **NOT TESTED** until run against a Chrome/Lighthouse runner or deployed Vercel preview URL.
