# Krishnendu Mondal — Portfolio & Services Website

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Motion · React Hook Form + Zod · Resend.

The hero is a pendulum: a rope swings across the screen and its edge wipes the page into the next service's colour and headline (`components/sections/hero-pendulum.tsx`, themes in `data/themes.ts`). It pauses when off-screen, has a pause/play button, and is static under `prefers-reduced-motion`.

## Run it

```bash
pnpm install        # creates pnpm-lock.yaml — commit it
cp .env.example .env.local
pnpm dev
```

Checks: `pnpm typecheck && pnpm lint && pnpm test && pnpm build && pnpm test:e2e` (Playwright needs `pnpm exec playwright install` once).

## What you must provide (owner checklist)

| Item | Where |
| --- | --- |
| Real email, WhatsApp number, LinkedIn, GitHub | `.env.local` (`NEXT_PUBLIC_*`). Any link left empty is hidden, never shown dead. |
| Resend API key, verified sender, inbox | `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL` |
| Production URL | `NEXT_PUBLIC_SITE_URL` (canonical URLs, sitemap, Open Graph) |
| Resume | Put `resume.pdf` in `public/`. The Download button appears only if the file exists. |
| Career journey, education, experience | `data/profile.ts` (arrays are empty; sections hide until filled — nothing is invented) |
| Project screenshots, demo and source links | `data/projects.ts` (`screenshots`, `demoUrl`, `sourceUrl`). Without screenshots a neutral generated frame is shown. |
| Exact tech stack for DSC Suite, Invoice Manager | `data/projects.ts` — current entries only repeat what the brief states |
| Legal review | `/privacy` and `/terms` are plain-language templates |
| Open Graph image | add `app/opengraph-image.png` (1200×630) |

## Deploy (Vercel)

1. Push to GitHub, import the repo in Vercel (Node 24, pnpm detected automatically).
2. Add every variable from `.env.example` under Project Settings → Environment Variables.
3. Verify your sending domain in Resend, then deploy.

## Notes

- Spam protection: honeypot field, minimum fill time, per-IP rate limit, duplicate-message suppression, server-side Zod validation, HTML-escaped email body. No message content is logged.
- The rate limiter is in-memory, so on Vercel it is per instance. For strict limits swap `lib/rate-limit.ts` for Upstash Redis.
- Supabase is not used: leads go to email only, so no database is required.
- Security headers are set in `next.config.ts`. A strict CSP is not included because of the inline theme script; add a nonce-based CSP if you need one.
- Package versions in `package.json` are ranges. After `pnpm install`, check that the resolved versions are the latest stable and compatible, then commit the lockfile.

## Testing report

Not executed. This project was written in a sandbox without network access, so dependencies could not be installed. The only check run was a TypeScript syntax-only parse of all source files, which found no syntax errors. Type checking, linting, unit tests, the production build, Playwright tests and the Lighthouse and accessibility audits still need to be run on your machine using the commands above. Expect to fix a few small type or version issues on the first run.
