# SANJAY S. — Personal Portfolio (`Ideas into Intelligence.`)

> *"Building intelligent systems. Creating meaningful experiences. Exploring what's next."*

A production-oriented editorial technology portfolio for **Sanjay S.** — B.Tech Computer Science and Engineering (Artificial Intelligence) student, software developer, automation practitioner, and technology creator.

## Architecture & Tech Stack

- **Framework:** Next.js `16.5.0` (App Router, Server Components by default)
- **Language:** TypeScript `5.x` (strict mode)
- **Styling:** Tailwind CSS v4 with centralized design tokens
- **Typography:** Space Grotesk (display/headings) & Inter (body) via `next/font/google`
- **3D & Motion:** Three.js (`^0.187.0`), `@react-three/fiber` (`^9.8.2`), `@react-three/drei` (`^10.7.9`), `motion` (`^15.0.1`)
- **AI & Backend:** Server-side Route Handlers (`/api/navigator`, `/api/contact`) with input sanitization, payload size limits, rate limiting, and optional Upstash Redis / Resend / OpenAI integrations
- **Automated Testing:** Playwright (`@playwright/test`) across Google Chrome & Microsoft Edge

## Design System Tokens

| Token | Hex | Role |
| --- | --- | --- |
| Midnight Blue | `#111827` | Primary ink, structural surfaces, dark accents |
| Porcelain White | `#F4F5F7` | Editorial canvas background |
| Electric Blue | `#315EFB` | Interactive highlights, links, focus states |
| Silver | `#A5AAB4` | Muted metadata, hairlines, secondary text |

## Six-Phase Build Roadmap

1. **Phase 01 — Foundation & Design System** (Completed)
2. **Phase 02 — Resume Integration & Content Architecture** (Completed)
3. **Phase 03 — Complete UI/UX & Website Development** (Completed)
4. **Phase 04 — 3D Experience, Animations & Interactions** (Completed)
5. **Phase 05 — AI Navigator, Backend & Functionality** (Completed)
6. **Phase 06 — Testing, Optimization & Deployment** (Completed — Local verification complete; Vercel deployment ready)

## Local Development & Verification

1. Install dependencies:
   ```bash
   npm install
   ```
2. Configure environment variables (optional; AI and Resend fall back transparently when omitted):
   ```bash
   cp .env.example .env.local
   ```
3. Run development server:
   ```bash
   npm run dev
   ```
4. Run full quality & browser checks:
   ```bash
   npm run typecheck
   npm run lint
   npm run build
   npm run test:e2e
   ```

## Environment Variables

See [`.env.example`](./.env.example) (never commit `.env.local` or real API keys):

| Variable | Required | Scope | Purpose |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Public | Canonical URLs, `sitemap.xml`, `robots.txt`, Open Graph |
| `ALLOW_INDEXING` | Optional | Server | Set `"false"` to disable search indexing |
| `OPENAI_API_KEY` | Optional | Server only | Enables live `SANJAY AI` answers (`503 AI_NOT_CONFIGURED` fallback if unset) |
| `OPENAI_MODEL` | Optional | Server only | Model override (defaults to `gpt-4o-mini`) |
| `RESEND_API_KEY` | Optional | Server only | Enables direct `/contact` email delivery |
| `CONTACT_FROM_EMAIL` | Optional | Server only | Verified Resend sender address |
| `CONTACT_TO_EMAIL` | Optional | Server only | Destination inbox (defaults to `sanjaysenthilkumar1211@gmail.com`) |
| `UPSTASH_REDIS_REST_URL` | Recommended for prod | Server only | Shared distributed rate-limit store across serverless instances |
| `UPSTASH_REDIS_REST_TOKEN` | Recommended for prod | Server only | Upstash REST auth token |

## Vercel Deployment Guide

1. **Initialize Git & verify clean status:**
   ```bash
   git init
   git status
   ```
   Confirm `.env.local` is ignored by `.gitignore` and no API keys exist in tracked files.
2. **Push to GitHub** (when authorized):
   ```bash
   git add .
   git commit -m "Complete SANJAY S. portfolio (Phases 01-06)"
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```
3. **Connect to Vercel & configure Preview first:**
   - Import the repository in the Vercel dashboard (Framework Preset: `Next.js`, Node.js `22.x`/`24.x`).
   - Add **Preview** environment variables in Vercel Project Settings (`OPENAI_API_KEY`, optional `RESEND_API_KEY` + `CONTACT_FROM_EMAIL`, `UPSTASH_REDIS_REST_*`). Note: `VERCEL_ENV=preview` automatically outputs `noindex` / `Disallow: /` in `robots.txt`.
   - Deploy a **Preview** build and verify all routes, `/api/navigator`, `/api/contact`, WebGL 3D, and responsive views.
4. **Promote to Production:**
   - Set **Production** environment variables including `NEXT_PUBLIC_SITE_URL=https://<your-confirmed-domain>`.
   - Trigger a **new Production deployment** so updated environment variables take effect, then verify live sitemap, robots, AI Navigator, and contact delivery.

## Optional User-Supplied Assets

- `public/resume.pdf` — Add your PDF resume to activate direct download & inline PDF preview on `/resume`.
- `public/images/profile.jpg` — Add your portrait photograph to display it in `/about` and Homepage About Preview.
