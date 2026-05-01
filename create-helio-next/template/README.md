# Helio 1.1 — Help Center & Documentation Template

A modern help center and documentation template built with **Next.js 15**, **React 19**, and **Tailwind CSS**.

## Features

- **Next.js 15 App Router** — static generation for all pages
- **9 sidebar styles** — default, minimal, compact, cards, modern, floating, bordered, gradient, accordion
- **Full-text search** — client-side, Cmd+K / Ctrl+K
- **Dark mode** — system-aware, flash-free, persisted in localStorage
- **SEO** — sitemap.xml, robots.txt, Open Graph, Twitter cards
- **Fonts** — Geist Mono (headings) + Onest (body)
- **No database** — all content in TypeScript files in `src/data/`

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Configuration

Edit `src/data/config.ts` to update branding, colors, fonts, and SEO settings.

## Adding content

1. Create a category in `src/data/categories/`
2. Create articles in `src/data/articles/<category>/`
3. Register them in `src/data/index.ts`

See the [Quick Start](http://localhost:3000/article/quick-start) article for a step-by-step guide.

## Deploy

### Vercel (recommended)

```bash
# Push to GitHub, then import at vercel.com/new
# Set NEXT_PUBLIC_SITE_URL to your production domain
```

### Other hosts

```bash
npm run build
npm run start
```

## Migrating from Helio 1.0 (Astro)

The content model is identical. Copy your `src/data/` folder from the Astro template and update `src/data/index.ts`. No content changes needed.

---

Built with ❤️ by [Gately](https://usegately.com)
