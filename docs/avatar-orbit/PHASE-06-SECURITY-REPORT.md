# PHASE 06 (STAGE 5) — SECURITY AND BACKEND REVIEW

---

## 1. Environment Variables & Client Bundle Secret Scan

- **Git Tracking Check:** `.gitignore` excludes `.env` and `.env*.local`; zero secret files exist on disk (`Get-ChildItem -Filter '.env*'`).
- **Client Bundle Scan (`.next/static/**/*.js`):** Scanned all built JS chunks for `OPENAI_API_KEY`, `RESEND_API_KEY`, `UPSTASH_REDIS_REST_TOKEN`, `sk-proj-`, and `re_` prefixes. Only harmless UI status notice labels (`"RESEND_API_KEY"`, `"OPENAI_API_KEY"`) appeared — **zero secret values or `process.env` reads leak to client bundles**.
- **Server-Only Usage:** `OPENAI_API_KEY`, `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL`, `UPSTASH_REDIS_REST_URL`, and `UPSTASH_REDIS_REST_TOKEN` are read exclusively inside server Route Handlers (`src/app/api/navigator/route.ts`, `src/app/api/contact/route.ts`, `src/lib/rate-limit.ts`).

## 2. HTTP Security Headers (`next.config.ts`)

Verified present on all `13` production route responses:
- `Content-Security-Policy`: `default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; connect-src 'self'; worker-src 'self' blob:; object-src 'none'; base-uri 'self'; form-action 'self' mailto:; frame-ancestors 'none'`
- `X-Frame-Options: DENY`
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=(), interest-cohort=()`

## 3. API Routes (`/api/navigator` & `/api/contact`) & Rate Limiting

- **Input Size & Validation (`src/lib/validation.ts`):**
  - `/api/navigator`: Enforces `16,384` byte limit (`413` verified), JSON syntax check (`400` verified), empty/invalid message array check (`400` verified), ASCII control-character sanitization, strict server-only `OPENAI_API_KEY` check returning honest `503 AI_NOT_CONFIGURED` + grounded `suggestedRoutes` when unconfigured.
  - `/api/contact`: Enforces `8,192` byte limit (`413` verified), email regex + length limits (`name <= 100`, `subject <= 160`, `message 10..2000`, `400` verified), returning honest `503 EMAIL_NOT_CONFIGURED` + URL-encoded `mailto:` fallback when Resend credentials are unset.
  - Note: Neither live OpenAI completion nor live Resend email delivery was tested because keys are unconfigured in this workspace (reported honestly rather than assumed working).
- **Rate Limiting (`src/lib/rate-limit.ts`):** Uses shared Upstash Redis REST (`15 req / 10m` Navigator, `8 req / 15m` Contact) if `UPSTASH_REDIS_REST_URL` & `UPSTASH_REDIS_REST_TOKEN` are set; otherwise falls back to process-local in-memory `Map` limiting (per serverless instance only, not globally distributed until Upstash env vars are added).

## 4. Dependency Vulnerability Scan (`npm audit --omit=dev --json`)

- Audited `81` production packages (`514` total packages in lockfile) cleanly without altering `package-lock.json`.
- **Result:** `0` vulnerabilities (`0 info`, `0 low`, `0 moderate`, `0 high`, `0 critical`).
