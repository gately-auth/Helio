# Helio

<div align="center">

**Help Center & Documentation Template**

Built by [Gately](https://usegately.com) · Open sourced for the community

[![AGPL License](https://img.shields.io/badge/license-AGPL%20v3-blue.svg)](LICENSE)
[![GitHub Stars](https://img.shields.io/github/stars/kayodeDcreative/Helio-by-Gately?style=social)](https://github.com/kayodeDcreative/Helio-by-Gately)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

[Website](https://helio.usegately.com) · [Demo](https://helio.usegately.com) · [Documentation](https://helio.usegately.com/docs) · [Report Bug](https://github.com/kayodeDcreative/Helio-by-Gately/issues) · [Sponsor](https://helio.usegately.com/pricing)

</div>

---

Helio is a fast, fully customizable help center and documentation template for startups, SaaS products, and developer tools. Built with Astro, React, and Tailwind CSS — deploy to Cloudflare Pages in a single command.

Originally built as the internal documentation platform for [Gately](https://usegately.com), then open sourced for the community. Read more in [ABOUT.md](ABOUT.md).

---

## Quick Start

```bash
npm create helio@latest my-docs
cd my-docs
npm run dev
```

Open [http://localhost:4321](http://localhost:4321) and start customizing.

Or clone directly:

```bash
git clone https://github.com/kayodeDcreative/Helio-by-Gately.git
cd Helio-by-Gately
npm install
npm run dev
```

---

## Features

- **File-based content** — No database or CMS required. Content lives in TypeScript files.
- **Full-text search** — Client-side search with Cmd+K / Ctrl+K shortcut.
- **AI chat panel** — Local keyword search, no API key needed.
- **Dark mode** — System-aware with manual toggle, flash-free on navigation.
- **Folder navigation** — Group categories into top-level sections (Docs, API Reference, Blog).
- **9 sidebar styles** — default, minimal, compact, cards, modern, floating, bordered, gradient, accordion.
- **Rich content blocks** — Callouts, tabs, code groups, steps, cards, accordions, param/response fields, and more.
- **Responsive** — Mobile drawer navigation, consistent layout across breakpoints.
- **SEO** — Canonical URLs, Open Graph, Twitter cards, JSON-LD structured data, sitemap.xml, robots.txt.
- **Custom fonts** — Onest (body) + Geist Mono (headings + code).
- **Copy as Markdown** — One-click copy of any article.
- **Edge ready** — Deploys to Cloudflare Pages in one command.

---

## Project Structure

```
src/
  data/
    index.ts          # Central registry — import all content here
    config.ts         # Branding, fonts, colors, SEO
    faqs.ts           # Home page FAQ accordion
    blocks.ts         # Block builder helpers
    folders.ts        # Top-level nav sections
    categories/       # One .ts file per category
    articles/         # One folder per category, one .ts file per article
  components/         # React UI components
  pages/              # Astro SSR pages
  lib/
    localData.ts      # Data layer — swap this to connect a CMS or database
  hooks/
    useFolderSync.ts  # Cross-component folder state sync
  styles/
    globals.css       # Tailwind base + font declarations
```

---

## Configuration

All branding and portal settings live in `src/data/config.ts`:

```ts
export const helpCenterConfig = {
  portal_name: 'Helio',
  primary_color: '#ea4e1e',
  welcome_title: 'How can we help you?',
  welcome_subtitle: 'Search our docs or browse categories below.',
  theme_mode: 'auto',          // 'light' | 'dark' | 'auto'
  heading_font: 'Geist Mono',
  body_font: 'Onest',
  sidebar_style: 'default',
  logo_url: '/your-logo.png',
  show_search: true,
  show_primary_button: true,
  primary_button_label: 'Get Started',
  primary_button_url: 'https://your-app.com',
  header_links: [
    { label: 'Home', url: '/' },
    { label: 'GitHub', url: 'https://github.com' },
    { label: 'Website', url: 'https://your-site.com' },
  ],
  meta_title: 'Your Product — Help Center',
  meta_description: 'Documentation and support for Your Product.',
};
```

---

## Managing Content

### Adding a folder

Folders appear in the secondary nav bar under the header. Edit `src/data/folders.ts`:

```ts
export const folders = [
  { id: 'docs', name: 'Docs', slug: 'docs', icon: 'hugeicons:book-open-01', is_default: true, display_order: 1 },
  { id: 'api',  name: 'API Reference', slug: 'api-reference', icon: 'hugeicons:code', is_default: false, display_order: 2 },
];
```

### Adding a category

Create `src/data/categories/my-category.ts`:

```ts
export const myCategoryCategory = {
  id: 'my-category',
  name: 'My Category',
  description: 'What this category covers.',
  icon: 'hugeicons:star',
  display_order: 5,
  folder_id: 'docs',
  parent_category_id: null,
};
```

Register it in `src/data/index.ts`:

```ts
import { myCategoryCategory } from './categories/my-category';
export const categories = [...existingCategories, myCategoryCategory];
```

### Adding an article

Create `src/data/articles/my-category/my-article.ts`:

```ts
import { bn, h2, p, callout, codeGroup, step } from '../../blocks';

export const myArticle = {
  id: 'my-article',
  title: 'My Article',
  slug: 'my-article',
  excerpt: 'Short description shown in search and SEO.',
  category_id: 'my-category',
  is_published: true,
  display_order: 1,
  sidebar_title: null,
  icon: null,
  created_at: '2024-01-01T00:00:00Z',
  updated_at: '2024-01-01T00:00:00Z',
  content: bn([
    h2('Overview'),
    p('Your content here.'),
    callout('info', 'This feature requires Node.js 18+.'),
    step(1, 'Install', 'npm install my-package'),
    step(2, 'Configure', 'Add your API key to .env'),
    codeGroup([
      { label: 'TypeScript', language: 'typescript', code: 'const client = new Client({ apiKey });' },
      { label: 'Python',     language: 'python',     code: 'client = Client(api_key=api_key)' },
    ]),
  ]),
};
```

Register it in `src/data/index.ts`:

```ts
import { myArticle } from './articles/my-category/my-article';
export const articles = [...existingArticles, myArticle];
```

### Content blocks

All blocks are composed using helpers from `src/data/blocks.ts`:

| Helper | Block |
|---|---|
| `h2(text)`, `h3(text)` | Headings (appear in Table of Contents) |
| `p(text)` | Paragraph |
| `bullet(text)`, `numbered(text)` | List items |
| `callout(type, text)` | Callout — `info`, `tips`, `warning`, `error`, `success`, `check`, `note` |
| `codeBlock(code, language)` | Syntax-highlighted code with copy button |
| `codeGroup([{label, language, code}])` | Multi-tab code block |
| `step(number, title, body)` | Numbered step with connecting line |
| `tabs([{label, body}])` | Tabbed panels (up to 4) |
| `accordion(title, body)` | Collapsible section |
| `expandable(title, body)` | Inline expandable for nested detail |
| `card({icon, title, body, href})` | Linked or static card |
| `cardGroup(columns, cards[])` | 2 or 3 column card grid |
| `paramField(name, type, required, desc)` | API parameter field |
| `responseField(name, type, required, desc)` | API response field |
| `checkItem(text, checked?)` | Checklist item |
| `quote(text)` | Blockquote with primary color border |
| `divider()` | Horizontal rule |

### Sidebar styles

Set `sidebar_style` in `config.ts` to one of:
`default` · `minimal` · `compact` · `cards` · `modern` · `floating` · `bordered` · `gradient` · `accordion`

---

## Connecting a CMS or Database

The entire data layer lives in `src/lib/localData.ts` and exports these functions:

```ts
getArticles()
getCategories()
getHelpCenterConfig()
getFaqs()
getFolders()
getArticleBySlug(projectId, slug)
getOpenApiSpec()
```

To switch data sources, replace the implementations in `localData.ts`. Pages and components remain unchanged.

### Supabase

```bash
npm install @supabase/supabase-js
```

```bash
# .env
PUBLIC_SUPABASE_URL=https://your-project.supabase.co
PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

```ts
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  import.meta.env.PUBLIC_SUPABASE_URL,
  import.meta.env.PUBLIC_SUPABASE_ANON_KEY
);

export async function getArticles() {
  const { data } = await supabase
    .from('articles')
    .select('*')
    .eq('is_published', true)
    .order('display_order');
  return data ?? [];
}
```

Suggested table schema:

```sql
create table articles (
  id text primary key,
  title text not null,
  slug text unique not null,
  content text,
  excerpt text,
  category_id text,
  is_published boolean default true,
  display_order int default 0,
  sidebar_title text,
  icon text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table categories (
  id text primary key,
  name text not null,
  description text,
  icon text,
  display_order int default 0,
  folder_id text,
  parent_category_id text
);

create table folders (
  id text primary key,
  name text not null,
  slug text unique not null,
  icon text,
  is_default boolean default false,
  display_order int default 0
);
```

### Cloudflare D1

```bash
npx wrangler d1 create helio-db
```

```toml
# wrangler.toml
[[d1_databases]]
binding = "DB"
database_name = "helio-db"
database_id = "your-database-id"
```

```ts
// localData.ts — D1 version
export async function getArticles(db: D1Database) {
  const { results } = await db
    .prepare('SELECT * FROM articles WHERE is_published = 1 ORDER BY display_order')
    .all();
  return results;
}
```

Access the binding in Astro pages via `Astro.locals.runtime.env.DB`.

---

## Deployment

### Cloudflare Pages

```bash
npm run build
npm run deploy
```

Or connect your GitHub repo to Cloudflare Pages with these settings:

| Setting | Value |
|---|---|
| Build command | `npm run build` |
| Output directory | `dist` |
| Node version | `18` |

### Other Platforms

Helio works on any platform that supports Astro: Vercel, Netlify, AWS Amplify, Railway, Render.

---

## Tech Stack

| Package | Purpose |
|---|---|
| [Astro 5](https://astro.build) | SSR framework, edge-ready |
| [React 18](https://react.dev) | Interactive components |
| [Tailwind CSS 3](https://tailwindcss.com) | Utility-first styling |
| [BlockNote](https://www.blocknotejs.org) | Rich content viewer |
| [Radix UI](https://www.radix-ui.com) | Accessible UI primitives |
| [Cloudflare Pages](https://pages.cloudflare.com) | Hosting and edge rendering |

---

## Contributing

Contributions are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) before submitting a pull request.

---

## License

This project is licensed under the **GNU Affero General Public License v3 (AGPL-3.0)**.

The AGPL requires that if you run a modified version of Helio as a network service (e.g. a hosted SaaS product), you must make your modifications available under the same license.

### What you can do

- Use Helio for personal and commercial projects
- Modify the source code
- Self-host and deploy your own instance
- Distribute copies of the software

### What you cannot do

- Sublicense or relicense the software under different terms
- Run a hosted/SaaS version based on Helio without open sourcing your modifications
- Use the **Gately name, logo, or branding** in your product, domain, or marketing materials
- Imply official affiliation with or endorsement by Gately

### Branding

The Gately name and logo are trademarks of Gately (kayodecreative) and are **not covered by the AGPL license**. If you fork or redistribute this project you must remove all Gately branding from the UI and codebase before distribution. You may retain the attribution line "Based on Helio by Gately (https://usegately.com)".

See [LICENSE](LICENSE) for the full license text and additional branding terms.

---

## Support

- [Website](https://helio.usegately.com)
- [Documentation](https://helio.usegately.com/docs)
- [GitHub Discussions](https://github.com/kayodeDcreative/Helio-by-Gately/discussions)
- [Issue Tracker](https://github.com/kayodeDcreative/Helio-by-Gately/issues)
- [Sponsor this project](https://helio.usegately.com/pricing)
