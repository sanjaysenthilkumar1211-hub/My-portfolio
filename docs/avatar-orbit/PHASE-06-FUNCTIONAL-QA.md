# PHASE 06 (STAGE 2) — FUNCTIONAL QUALITY ASSURANCE

**Test Server:** Production Next.js (`node node_modules/next/dist/bin/next start -p 3209`)  
**Browsers Verified:** Google Chrome + Microsoft Edge (via Playwright)  

---

## 1. All 13 Routes Verification

All 13 routes resolved with HTTP `200`, zero page errors, zero console errors, and zero broken `<img>` elements (`brokenImgs: []` after scroll triggers lazy images):

1. `/` — `200`, SANJAY ORBIT active, Theme Toggle active, Core Disciplines, Projects, Experience, Education, Ventures, Contact CTA.
2. `/about` — `200`, `profile.jpg` verified loaded (`naturalWidth > 0`).
3. `/skills` — `200`, Skill Constellation + accessible SkillCategorySelector tabs verified (`Marketing` node & `Data and Automation` tab).
4. `/experience` — `200`, 4 verified chronological roles (`2024`–`2026`).
5. `/work` — `200`, category filter buttons (`All` -> `4`, `Cybersecurity` -> `1`, back -> `4`) and case-study routing verified.
6. `/work/dai-2-0` — `200`, conceptual caption verified.
7. `/work/cyber-threat-platform` — `200`, conceptual caption verified.
8. `/work/edgefusionnet` — `200`, simulation prototype label & conceptual caption verified.
9. `/work/automation-apps` — `200`, practice collection & conceptual caption verified.
10. `/education` — `200`, B.Tech (`2023–2027`) + HSC (`2021–2023`) + Internshala (`98%` final assessment score).
11. `/ventures` — `200`, SHASTHI GURU company profile separated from Admission Consultant experience entry.
12. `/contact` — `200`, client/server validation & honest `mailto:` fallback when Resend is unconfigured.
13. `/resume` — `200`, honest pending state (`"Resume PDF pending upload"`) with zero broken download URLs.

- **Unknown 404 Route (`/this-route-does-not-exist-qa`):** Returns HTTP `404` and renders custom NotFound page (`26/26` Playwright checks confirm navigation back).

## 2. 7-Viewport Responsive Check (Zero Horizontal Overflow)

Checked across `320×568`, `375×812`, `768×1024`, `1024×768`, `1366×768`, `1440×900`, and `1920×1080` across `/`, `/work`, `/skills`, `/experience`, `/contact`, and `/resume` (**42 viewport-route combinations**):
- **Confirmed horizontal overflows:** **`0 / 42`** (`viewportOverflows: []`).

## 3. Core Interactive Features & API Fallbacks

- **Light/Dark Theme Switcher (`[data-testid="theme-toggle"]`):** Switches `html.dark`, updates `body` background between `rgb(244, 245, 247)` and `rgb(11, 17, 32)`, persists across route navigation and `page.reload()`.
- **SANJAY ORBIT:** WebGL renders 4 rotating rings around upright avatar, responds to pointer tilt, throttles when offscreen/mobile, degrades to `sanjay-avatar-orbit-fallback.png` under `prefers-reduced-motion: reduce` (`canvasCount: 0`, computed `opacity === 1`) and WebGL unavailability (`canvasCount: 0`).
- **Command Palette (`Ctrl+K` / `Cmd+K`):** Opens, filters (`EdgeFusionNet` -> Enter navigates to `/work/edgefusionnet`), restores focus to search trigger on `Escape`.
- **SANJAY AI Navigator & Contact Form:** Both return `503` (`AI_NOT_CONFIGURED` / `EMAIL_NOT_CONFIGURED`) honestly in this unconfigured local environment and provide real navigation suggestions / `mailto:` draft fallbacks — **not** mistaken for configured live external OpenAI/Resend calls.
