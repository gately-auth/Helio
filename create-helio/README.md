# create-helio

Scaffold a new [Helio](https://usegately.com) help center and documentation site in seconds.

## Usage

```bash
npm create helio@latest
# or
npm create helio@latest my-docs
# or
pnpm create helio my-docs
# or
yarn create helio my-docs
```

The CLI will ask for a project name, package manager, and whether to install dependencies automatically.

## What you get

A fully working help center built with Astro, React, and Tailwind CSS — ready to customise and deploy to Cloudflare Pages.

- Local file-based content — no database or CMS required
- Full-text search (Cmd+K)
- Dark mode
- Folder navigation (Docs, API Reference, Blog)
- Rich content blocks — callouts, tabs, code groups, steps, cards, accordions
- SEO — sitemap, Open Graph, JSON-LD
- Mobile responsive with drawer navigation
- One-command deploy to Cloudflare Pages

## After scaffolding

```bash
cd my-docs
npm run dev
```

Open [http://localhost:4321](http://localhost:4321) and start editing `src/data/config.ts`.

## Deploying

```bash
npm run build
npm run deploy
```

## Docs

Full documentation at [usegately.com/docs](https://usegately.com/docs)
