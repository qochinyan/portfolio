# Aren Qochinyan — Portfolio

Personal portfolio site built with **Next.js 15 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, and **next-themes**.

## Stack

- Next.js 15 / React 19 / TypeScript
- Tailwind CSS v4 (with shadcn-style design tokens)
- Motion (Framer Motion) for animations
- next-themes for light/dark
- Lucide icons
- Geist font

## Sections

- Hero with animated background and CTAs
- About with stats and highlights
- Selected work (project case studies)
- Experience timeline
- Tech stack (grouped)
- Testimonials
- Contact CTA

## Local development

```bash
npm install
npm run dev   # http://localhost:3000
```

Other scripts:

```bash
npm run build      # production build
npm run start      # serve production build
npm run typecheck  # tsc --noEmit
npm run lint       # eslint
```

## Editing content

All copy lives in two files:

- `src/lib/site.ts` — name, role, social, nav
- `src/lib/data.ts` — projects, experience, stack, testimonials, stats

Each placeholder is marked with a `// TODO` comment. Replace before going live.

The CV PDF lives at `public/Aren_Qochinyan_Resume_2026.pdf`.

## Deployment

Recommended: **Vercel** (one-click). For a custom domain set `site.url` in `src/lib/site.ts`.
