# SANJAY PORTFOLIO — WORKSPACE RULES

- This is an existing completed six-phase Next.js portfolio. Never restart or rebuild it from scratch.
- Preserve all 13 routes, centralized content modules, AI Navigator, contact functionality, command palette, skill constellation, Light/Dark theme switcher, and navigation.
- This task is exclusively a hero avatar and orbital visual enhancement.
- Use the supplied `public/images/sanjay-avatar-source.webp` as the central character artwork.
- The supplied WebP is a 2D image, not a volumetric GLB. Do not claim otherwise.
- Generate real 3D orbital geometry procedurally using the existing Three.js and React Three Fiber stack.
- Do not use generated static ring images as the primary interactive orbital system.
- Use four rings: brushed silver, midnight blue, electric blue, and polished chrome.
- Keep the avatar upright, recognizable, and proportionally correct.
- Keep the existing premium palette:
  - Midnight Blue: `#111827`
  - Porcelain White: `#F4F5F7`
  - Electric Blue: `#315EFB`
  - Silver: `#A5AAB4`
- Preserve the avatar's turquoise clothing.
- Never reconstruct or alter the avatar's facial identity.
- Do not destructively modify shared GLTF resources.
- Maintain reduced-motion, WebGL failure, and mobile fallbacks.
- Do not change verified resume details, projects, skills, education, experience, or contact data.
- Inspect existing components before editing and avoid duplicate animation systems.
- Never install unnecessary dependencies.
- Run TypeScript, ESLint, and production build checks.
- Do not report untested functionality as passed.
- Do not automatically deploy to production. Preview deployment requires authorization.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
