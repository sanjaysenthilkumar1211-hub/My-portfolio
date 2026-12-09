# PHASE 06 (STAGE 8) — DEPLOYMENT PREVIEW READINESS

**Target Platform:** Vercel (`Next.js 16.5.0` App Router + Node.js Serverless Functions)  
**Branch Ready for Preview:** `feature/sanjay-avatar-orbit` *(not yet pushed/merged/deployed)*

---

## 1. Build, Runtime & Domain Readiness Checklist

- **Build Command:** `npm run build` (`next build`) — **PASSED**
- **Start / Output:** Standard Next.js Vercel preset (`node_modules/next/dist/bin/next start` locally; `/api/contact` & `/api/navigator` run as dynamic serverless functions `ƒ`).
- **Node / Next Compatibility:** Node `v24.12.0`, Next `16.5.0`, React `19.3.1` (`^19.2.0`), Three `0.187.0`.
- **Static Assets (`public/`):** All referenced images (`brand-mark.svg`, `sanjay-avatar.webp`, `sanjay-avatar-orbit-fallback.png`, `profile.jpg`, 4 project visuals) verified present and returning `200`.
- **Preview Indexing Guardrail:** `robots.ts` sets `Disallow: /` whenever `VERCEL_ENV === "preview"`, preventing staging/preview URLs from being indexed before production approval.

## 2. Environment Variable Checklist (Names & Roles Only — Never Commit Secrets)

| Variable Name | Required? | Purpose | Fallback When Unset |
|---|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Recommended (Production) | Canonical URLs, `sitemap.xml`, `og:url` | Falls back to `https://$VERCEL_URL`, then `http://localhost:3000` |
| `ALLOW_INDEXING` | Optional (`true`/`false`) | Overrides crawler indexing | Production allowed unless set to `"false"` |
| `OPENAI_API_KEY` | Optional (Feature-enabling) | Powers live `SANJAY AI` answers server-side | Honest `503 AI_NOT_CONFIGURED` navigation fallback |
| `OPENAI_MODEL` | Optional | Chat completion model ID | Defaults to `"gpt-4o-mini"` |
| `RESEND_API_KEY` | Optional (Feature-enabling) | Server-side Resend email delivery | Honest `503 EMAIL_NOT_CONFIGURED` + `mailto:` draft button |
| `CONTACT_FROM_EMAIL` | Required if Resend enabled | Verified Resend sender address | Triggers `mailto:` fallback |
| `CONTACT_TO_EMAIL` | Optional | Recipient inbox | Defaults to `profile.email` |
| `UPSTASH_REDIS_REST_URL` | Recommended for scale | Distributed serverless rate-limit store | Falls back to process-local memory sliding window |
| `UPSTASH_REDIS_REST_TOKEN` | Required if Upstash enabled | Auth token for Upstash pipeline | Falls back to process-local memory sliding window |

## 3. Feature Readiness Matrix

- **Ready for Deployment Preview Immediately:** All 13 routes, Light/Dark Theme Switcher, `SANJAY ORBIT` WebGL hero + reduced-motion/WebGL/mobile fallbacks, Command Palette, Skill Constellation, security headers, `sitemap.xml`, `robots.txt`.
- **Requires Environment Configuration (Optional on Preview, Required for Live APIs):** `OPENAI_API_KEY` (AI Navigator live chat), `RESEND_API_KEY` + `CONTACT_FROM_EMAIL` (server email delivery), `UPSTASH_REDIS_REST_*` (globally distributed rate limiting), `NEXT_PUBLIC_SITE_URL` (custom production domain).
- **Requires Real-World Integration Verification Once Env Vars Are Added:** End-to-end live OpenAI response smoke check & Resend test email receipt on deployed Preview.
- **Missing User-Supplied Asset:** `public/resume.pdf` is still absent (`assets.resumePdf = null`); `/resume` & Hero CTA handle this gracefully without broken links until you upload a PDF.
