# PHASE 06 (STAGE 4) — SEO AND SOCIAL SHARING AUDIT

---

## 1. Per-Route Metadata Inspection (Production HTML)

Every one of the 13 public routes rendered unique `<title>`, non-empty `<meta name="description">`, canonical `<link rel="canonical">`, `robots: index, follow` (when `VERCEL_ENV !== "preview"` and `ALLOW_INDEXING !== "false"`), Open Graph tags, and `summary_large_image` Twitter metadata:

| Route | Rendered `<title>` | Description Length | Canonical |
|---|---|---|---|
| `/` | `SANJAY S. — Ideas into Intelligence.` | 420 chars | `http://localhost:3000` *(uses `NEXT_PUBLIC_SITE_URL` in prod)* |
| `/about` | `About \| SANJAY S.` | 101 chars | `/about` |
| `/skills` | `Skills \| SANJAY S.` | 104 chars | `/skills` |
| `/experience` | `Experience \| SANJAY S.` | 126 chars | `/experience` |
| `/work` | `Work \| SANJAY S.` | 58 chars | `/work` |
| `/work/dai-2-0` | `DAI 2.0: Behavioral Operating System \| SANJAY S.` | 146 chars | `/work/dai-2-0` |
| `/work/cyber-threat-platform` | `Cyber Threat Simulation and Analysis Platform \| SANJAY S.` | 110 chars | `/work/cyber-threat-platform` |
| `/work/edgefusionnet` | `EdgeFusionNet \| SANJAY S.` | 101 chars | `/work/edgefusionnet` |
| `/work/automation-apps` | `Automation and App Portfolios \| SANJAY S.` | 116 chars | `/work/automation-apps` |
| `/education` | `Education & Certification \| SANJAY S.` | 85 chars | `/education` |
| `/ventures` | `Ventures \| SANJAY S.` | 94 chars | `/ventures` |
| `/contact` | `Contact \| SANJAY S.` | 106 chars | `/contact` |
| `/resume` | `Resume \| SANJAY S.` | 121 chars | `/resume` |

## 2. Sitemap, Robots, Social Cards & Structured Data

- **`/sitemap.xml`:** HTTP `200`, lists all `13` canonical portfolio URLs (`allNavRoutes`).
- **`/robots.txt`:** HTTP `200`, `Allow: /`, `Disallow: /api/` in production (`Disallow: /` automatically when `VERCEL_ENV === "preview"` via `isIndexingAllowed()` in `src/lib/seo.ts`).
- **Social Sharing Fix Applied:** `src/app/layout.tsx` `openGraph.images` and `twitter.images` were updated from the retired `hero-3d-poster.jpg` to `/images/sanjay-avatar-orbit-fallback.png` (`960×960`) so social previews match SANJAY ORBIT.
- **JSON-LD (`buildStructuredData`):** Contains `WebSite` + `Person` nodes strictly backed by `profile.ts`, `education.ts`, and `skillCategories[0]` with zero fabricated awards, ratings, or employers.
- **Note for Production Domain:** Remember to set `NEXT_PUBLIC_SITE_URL` in Vercel Production environment variables so canonical URLs and `sitemap.xml` emit the confirmed production HTTPS domain rather than `http://localhost:3000`.
