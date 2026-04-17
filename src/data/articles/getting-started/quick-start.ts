import { bn, h2, p, bullet, codeBlock, callout, codeGroup, tabs, accordion, step, cardGroup } from '../../blocks';

export const quickStartArticle = {
  id: 'quick-start',
  title: 'Quick Start',
  slug: 'quick-start',
  excerpt: 'Get Helio running and write your first article in under 5 minutes — using Markdown, MDX, or TypeScript blocks.',
  category_id: 'getting-started',
  is_published: true,
  display_order: 3,
  sidebar_title: null as string | null,
  icon: 'hugeicons:rocket-01' as string | null,
  created_at: '2024-01-03T00:00:00Z',
  updated_at: '2026-04-01T00:00:00Z',
  content: bn([
    p('Helio supports three ways to write content — Markdown (.md), MDX (.mdx), and TypeScript block builders. This guide walks you through all three so you can pick the approach that fits your workflow.'),

    callout('tips', 'Keep the dev server running while you follow this guide. Every file save triggers a hot reload — you see changes instantly at http://localhost:4321.'),

    h2('Option 1 — Markdown & MDX'),
    p('Markdown is the fastest way to write documentation. Helio supports standard Markdown (.md) and MDX (.mdx) — Markdown with embedded React components.'),

    h2('Why use MDX with Helio?'),
    p('MDX lets you drop any Helio block component directly into your Markdown. This means you get the simplicity of writing prose in Markdown with the power of rich interactive blocks — callouts, code groups, tabs, steps — wherever you need them.'),
    codeBlock(
`---
title: Getting Started with the API
slug: api-getting-started
category_id: api-reference
display_order: 1
---

# Getting Started

This guide walks you through making your first API request.

<Callout type="info">
  You need an API key before proceeding. Get one from your dashboard.
</Callout>

## Install the SDK

\`\`\`bash
npm install @your-product/sdk
\`\`\`

<Steps>
  <Step number={1} title="Create a client">
    Import and initialise the client with your API key.
  </Step>
  <Step number={2} title="Make your first request">
    Call any endpoint — the client handles auth automatically.
  </Step>
</Steps>`,
      'mdx'
    ),
    callout('note', 'MDX support requires the @astrojs/mdx integration. See the MDX Setup guide for installation steps.'),

    h2('Option 2 — TypeScript block builders'),
    p('The default approach in Helio. You compose content using typed helper functions from src/data/blocks.ts. This gives you full TypeScript autocomplete, refactoring support, and no build step for content.'),
    codeBlock(
`import { bn, h2, p, callout, step, codeGroup } from '../../blocks';

export const myArticle = {
  id: 'my-article',
  title: 'My Article',
  slug: 'my-article',
  excerpt: 'Short description for search and SEO.',
  category_id: 'guides',
  is_published: true,
  display_order: 1,
  sidebar_title: null,
  icon: null,
  created_at: '2026-01-01T00:00:00Z',
  updated_at: '2026-01-01T00:00:00Z',
  content: bn([
    h2('Overview'),
    p('Your content here.'),
    callout('info', 'This feature requires Node.js 18+.'),
    step(1, 'Install', 'Run the command below.', {
      code: { language: 'bash', code: 'npm install my-package' },
    }),
    codeGroup([
      { label: 'TypeScript', language: 'typescript', code: 'const client = new Client({ apiKey });' },
      { label: 'Python',     language: 'python',     code: 'client = Client(api_key=api_key)' },
    ]),
  ]),
};`,
      'typescript'
    ),

    h2('Choosing between Markdown and TypeScript blocks'),
    tabs([
      {
        label: 'Use Markdown / MDX when',
        body: 'Your content team writes in Markdown. You want to import .md files from a CMS or Git-based workflow. You prefer prose-first writing without TypeScript syntax. You are migrating from Docusaurus, GitBook, or Mintlify.',
      },
      {
        label: 'Use TypeScript blocks when',
        body: 'You want full autocomplete and type safety. Your content is developer-authored and lives in the same repo as the code. You want to use the full range of rich blocks (steps with images, code groups, param fields). You prefer a single source of truth in TypeScript.',
      },
    ]),

    h2('Page slugs and URLs'),
    p('Every article has a slug that becomes its URL path. Slugs must be unique across all articles.'),
    codeBlock(
`// Article slug → URL
slug: 'getting-started'   →  /article/getting-started
slug: 'api-authentication' →  /article/api-authentication  (default folder)
slug: 'rate-limits'        →  /api-reference/article/rate-limits  (non-default folder)`,
      'bash'
    ),
    callout('warning', 'Changing a slug after publishing breaks existing links and bookmarks. Set slugs carefully and treat them as permanent.'),

    h2('Page tree'),
    p('The page tree is the hierarchy of folders → categories → articles. It is built automatically from the data in src/data/index.ts. The sidebar renders the tree for the current folder.'),
    codeBlock(
`Folder: docs (default)
  Category: getting-started  (display_order: 1)
    Article: welcome          (display_order: 1)
    Article: installation     (display_order: 2)
    Article: quick-start      (display_order: 3)
  Category: guides            (display_order: 3)
    Article: configuration    (display_order: 1)
    Article: deploying        (display_order: 4)

Folder: api-reference
  Category: api-reference     (display_order: 1)
    Article: introduction     (display_order: 1)
    Article: authentication   (display_order: 2)`,
      'bash'
    ),
    p('Control the order of everything with display_order — lower numbers appear first. Articles within a category, categories within a folder, and folders in the nav bar are all sorted this way.'),

    h2('Your first article — step by step'),
    step(1, 'Create the file', 'Create a new .ts file in src/data/articles/<your-category>/', {
      code: { language: 'bash', code: 'src/data/articles/guides/my-first-article.ts' },
    }),
    step(2, 'Write the article', 'Export an article object with the required fields.', {
      code: { language: 'typescript', code: `export const myFirstArticle = {
  id: 'my-first-article',
  title: 'My First Article',
  slug: 'my-first-article',
  excerpt: 'A short description for search and SEO.',
  category_id: 'guides',
  is_published: true,
  display_order: 10,
  sidebar_title: null,
  icon: null,
  created_at: '2026-01-01T00:00:00Z',
  updated_at: '2026-01-01T00:00:00Z',
  content: bn([
    h2('Introduction'),
    p('Your content here.'),
  ]),
};` },
    }),
    step(3, 'Register it in index.ts', 'Import and add it to the articles array.', {
      code: { language: 'typescript', code: `import { myFirstArticle } from './articles/guides/my-first-article';

export const articles = [
  // ... existing articles
  myFirstArticle,
];` },
      calloutType: 'info',
      calloutText: 'If you skip this step, the article will not appear in the sidebar, search, or sitemap — even if the file exists.',
    }),
    step(4, 'View it in the browser', 'Open http://localhost:4321/article/my-first-article', {
      calloutType: 'success',
      calloutText: 'Your article is live. It appears in the sidebar, home page, and search automatically.',
    }),

    accordion('What is the difference between id and slug?', 'id is the internal identifier used to reference the article in code (e.g. in category_id lookups). slug is the URL path. They are often the same string but do not have to be. Keep id stable — it is used as a key. Keep slug URL-friendly — lowercase, hyphens, no spaces.'),
    accordion('Can I have articles without a category?', 'No — every article must have a category_id. If you want a standalone article, create a category for it even if it only contains one article.'),
    accordion('How do I hide an article without deleting it?', 'Set is_published: false. The article will not appear in the sidebar, search, or sitemap, but the file remains in the repo.'),
  ]),
};
