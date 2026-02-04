# VRability — production-ready Next.js site

Production-ready website for the VRability social project. Built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **MDX**.

## Quick start

```bash
npm install
npm run dev
```

Open http://localhost:3000 (redirects to `/ru`).

## Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
npm run typecheck
```

## Deployment (Vercel)

1. Push the repository to GitHub.
2. Create a new project in Vercel and import the repo.
3. Set environment variables (see below).
4. Deploy.

## Environment variables

Create `.env.local` in the project root:

```bash
NEXT_PUBLIC_DOMAIN=your-domain.com
NEXT_PUBLIC_PAYMENT_URL=https://...
NEXT_PUBLIC_ADDRESS=Сочи, ...
TELEGRAM_BOT_TOKEN=...
TELEGRAM_CHAT_ID=...
```

- `NEXT_PUBLIC_PAYMENT_URL` is optional. If empty, the donate button shows a calm fallback message.
- `TELEGRAM_BOT_TOKEN` + `TELEGRAM_CHAT_ID` are needed to receive form submissions. If not set, the form will return an error state so you can configure them.

## Content updates

### News (MDX)

Add files to `src/content/news/*.mdx` with frontmatter:

```mdx
---
title: "Title"
date: "YYYY-MM-DD"
summary: "Short summary"
tags: ["tag1", "tag2"]
lang: "ru" # or "en"
cover: "/og-default.svg"
---

Your content here...
```

### Donation progress

Edit `src/data/donations.json`:

```json
{
  "goal": 1000000,
  "raised": 250000,
  "updatedAt": "2026-02-01"
}
```

## Localization

- Static copy is stored in `src/messages/ru.json` and `src/messages/en.json`.
- If an EN string is missing, the RU version is used as fallback.
- URL structure: `/ru/...` and `/en/...` with redirect `/` → `/ru`.

## Forms (no database)

Forms are implemented via server actions and send submissions to Telegram:

- Participant application (2-step)
- Partner request
- Contact/feedback

Each form has validation, honeypot, and basic cooldown to reduce duplicates.

## Design system quick guide

- **Theme**: warm tech-minimalism, soft gradients, large spacing, confident typography.
- **Components**: buttons, cards, FAQ accordion, progress bar, timeline, form inputs.
- **Motion**: framer-motion with reduced-motion support; no sharp flashes.

### Considered visual directions (implemented: #1)

1. **Warm tech-minimalism**: sand background, ink typography, aurora accents, soft glow. ✅ Implemented.
2. **Calm monochrome**: graphite + off-white, single accent, ultra-quiet surfaces.
3. **Soft clinical**: cool neutrals + teal accent, grid-forward layout.

## Notes

- The placeholder logo text is used. Replace it with your SVG logo in `src/components/Logo.tsx`, update `src/app/icon.svg`, and optionally replace `public/og-default.svg`.
- Uses `next/font` (Manrope) and `next/image` for optimization.
