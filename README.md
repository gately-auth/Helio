# Helio

<div align="center">

![Gately Logo](public/gately_logo_acent.svg)

**Modern Help Center & Documentation Template**

*Built by [Gately](https://usegately.com) (kayodecreative) and open sourced for the community*

[![MIT License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![GitHub Stars](https://img.shields.io/github/stars/kayodeDcreative/Helio-by-Gately?style=social)](https://github.com/kayodeDcreative/Helio-by-Gately)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

[Demo](https://helio-demo.pages.dev) · [Documentation](https://usegately.com/docs) · [Report Bug](https://github.com/kayodeDcreative/Helio-by-Gately/issues) · [Request Feature](https://github.com/kayodeDcreative/Helio-by-Gately/issues)

</div>

---

Helio is a modern, fast, and fully customizable help center template for startups, SaaS products, and developer tools. Get a professional support site — like Stripe, Vercel, or Notion docs — without the complexity of a CMS or third-party platform.

Built with Astro, React, Tailwind CSS, and ready to deploy to Cloudflare Pages.

## ⚡ Quick Start

```bash
npm create helio@latest my-docs
cd my-docs
npm run dev
```

Open [http://localhost:4321](http://localhost:4321) and start customizing!

## ✨ Why Helio?

- **🚀 Fast** - Built on Astro for lightning-fast page loads
- **📝 File-based** - No database required, content lives in TypeScript files
- **🎨 Customizable** - 9 built-in themes, easy to extend
- **🔍 Search** - Full-text client-side search (Cmd+K)
- **🤖 AI Ready** - Built-in AI chat panel for content assistance
- **📱 Responsive** - Mobile-first design with drawer navigation
- **🌙 Dark Mode** - System-aware with manual toggle
- **♿ Accessible** - Built with Radix UI primitives
- **🎯 SEO Optimized** - Sitemap, Open Graph, JSON-LD out of the box
- **☁️ Edge Ready** - Deploy to Cloudflare Pages in one command

## 🎯 Perfect For

- SaaS product documentation
- API references
- Knowledge bases
- Developer tools docs
- Startup help centers
- Internal wikis

## 🌟 Origin Story

Helio was originally built as the internal documentation platform for [Gately](https://usegately.com), a modern authentication and user management platform. After using it successfully for our own docs, we decided to open source it so the entire developer community could benefit from a fast, flexible, and beautiful documentation solution.

Read more in [ABOUT.md](ABOUT.md).

---

## Features

- Local file-based content — no database or API required out of the box
- Full-text client-side search (Cmd+K / Ctrl+K)
- Ask AI panel — local keyword search, no API key needed
- Dark mode — system-aware with manual toggle, flash-free
- Folder navigation — group categories into top-level sections (Docs, API Reference, Blog)
- 9 sidebar styles — default, minimal, compact, cards, modern, floating, bordered, gradient, accordion
- Rich content blocks — callout, tabs, code group, steps, cards, accordion, expandable, param/response fields
- Responsive — mobile drawer navigation, consistent padding across breakpoints
- SEO — canonical URLs, Open Graph, Twitter cards, JSON-LD structured data, sitemap.xml, robots.txt
- Fonts — Onest (body) + Geist Mono (headings + code), loaded locally and from Google Fonts
- Copy as Markdown — one-click copy of any article
- Deploy to Cloudflare Pages in one command

---

## Quick Start

```bash
git clone https://github.com/your-org/helio.git
cd helio
npm install
npm run dev
```

Open [http://localhost:4321](http://localhost:4321).

---

## Project Structure

```
src/
  data/
    index.ts          # central registry — import all content here
    config.ts         # branding, fonts, colors, SEO
    faqs.ts           # home page FAQ accordion
    blocks.ts         # block builder helpers (callout, tabs, steps, etc.)
    folders.ts        # top-level nav sections (Docs, API Reference, Blog)
    categories/       # one .ts file per category
    articles/         # one folder per category, one .ts file per article
  components/         # React UI components
  pages/              # Astro SSR pages
  lib/
    localData.ts      # data layer — swap this to use a CMS or database
  hooks/
    useFolderSync.ts  # cross-component folder state sync
  styles/
    globals.css       # Tailwind base + font declarations
```

---

## Managing Content

### Configuration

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
  sidebar_style: 'default',    // see Sidebar Styles below
  logo_url: '/Helio_logo.png',
  show_search: true,
  show_primary_button: true,
  primary_button_label: 'Get Started',
  primary_button_url: 'https://your-app.com',
  header_links: [
    { label: 'Home', url: '/' },
    { label: 'GitHub', url: 'https://github.com' },
    { label: 'Website', url: 'https://usegately.com' },
  ],
  meta_title: 'Helio — Help Center',
  meta_description: 'Fast, clean documentation template built with Astro.',
};
```

### Adding a folder

Folders appear in the secondary nav bar under the header. Edit `src/data/folders.ts`:

```ts
export const folders = [
  { id: 'docs', name: 'Docs', slug: 'docs', icon: 'hugeicons:book-open-01', is_default: true, display_order: 1 },
  { id: 'api',  name: 'API Reference', slug: 'api-reference', icon: 'hugeicons:code', is_default: false, display_order: 2 },
  { id: 'blog', name: 'Blog', slug: 'blog', icon: 'hugeicons:quill-write-01', is_default: false, display_order: 3 },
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
  folder_id: 'docs',   // must match a folder id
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

## Switching to a CMS or Database

The entire data layer is in `src/lib/localData.ts`. It exports these functions:

```ts
getArticles()
getCategories()
getHelpCenterConfig()
getFaqs()
getFolders()
getArticleBySlug(projectId, slug)
getOpenApiSpec()
```

To switch to any data source, replace the implementations in `localData.ts`. The pages and components don't change — they only call these functions.

### Option 1 — Supabase

Install the client:

```bash
npm install @supabase/supabase-js
```

Create a `.env` file:

```bash
PUBLIC_SUPABASE_URL=https://your-project.supabase.co
PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

Replace `localData.ts`:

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

export async function getCategories() {
  const { data } = await supabase
    .from('categories')
    .select('*')
    .order('display_order');
  return data ?? [];
}

export async function getHelpCenterConfig() {
  const { data } = await supabase
    .from('config')
    .select('*')
    .single();
  return data;
}

export async function getFaqs() {
  const { data } = await supabase
    .from('faqs')
    .select('*')
    .eq('is_published', true);
  return data ?? [];
}

export async function getFolders() {
  const { data } = await supabase
    .from('folders')
    .select('*')
    .order('display_order');
  return data ?? [];
}

export async function getArticleBySlug(_projectId: string, slug: string) {
  const { data } = await supabase
    .from('articles')
    .select('*')
    .eq('slug', slug)
    .eq('is_published', true)
    .single();
  return data ?? null;
}

export async function getOpenApiSpec() {
  return null;
}
```

Suggested Supabase table schemas:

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
  description text,
  is_default boolean default false,
  display_order int default 0
);

create table faqs (
  id text primary key,
  question text not null,
  answer text not null,
  is_published boolean default true
);
```

### Option 2 — Cloudflare D1

D1 is Cloudflare's serverless SQLite database. It runs at the edge alongside your Pages deployment.

Create a D1 database:

```bash
npx wrangler d1 create helio-db
```

Add it to `wrangler.toml`:

```toml
[[d1_databases]]
binding = "DB"
database_name = "helio-db"
database_id = "your-database-id"
```

Update `astro.config.mjs` to expose the D1 binding:

```js
import cloudflare from '@astrojs/cloudflare';

export default defineConfig({
  adapter: cloudflare({ mode: 'directory' }),
});
```

Access D1 in your Astro pages via `Astro.locals.runtime.env.DB`, then pass it into your data functions. Replace `localData.ts`:

```ts
// localData.ts — D1 version
// Call these with the D1 binding from Astro.locals.runtime.env.DB

export async function getArticles(db: D1Database) {
  const { results } = await db
    .prepare('SELECT * FROM articles WHERE is_published = 1 ORDER BY display_order')
    .all();
  return results;
}

export async function getCategories(db: D1Database) {
  const { results } = await db
    .prepare('SELECT * FROM categories ORDER BY display_order')
    .all();
  return results;
}

export async function getFolders(db: D1Database) {
  const { results } = await db
    .prepare('SELECT * FROM folders ORDER BY display_order')
    .all();
  return results;
}

export async function getHelpCenterConfig(db: D1Database) {
  return db.prepare('SELECT * FROM config LIMIT 1').first();
}

export async function getFaqs(db: D1Database) {
  const { results } = await db
    .prepare('SELECT * FROM faqs WHERE is_published = 1')
    .all();
  return results;
}

export async function getArticleBySlug(db: D1Database, slug: string) {
  return db
    .prepare('SELECT * FROM articles WHERE slug = ? AND is_published = 1')
    .bind(slug)
    .first();
}

export async function getOpenApiSpec() {
  return null;
}
```

In your Astro pages, pass the binding:

```ts
// src/pages/index.astro
const db = Astro.locals.runtime.env.DB;
const [articles, categories, config, faqs, folders] = await Promise.all([
  getArticles(db),
  getCategories(db),
  getHelpCenterConfig(db),
  getFaqs(db),
  getFolders(db),
]);
```

Create the D1 schema:

```bash
npx wrangler d1 execute helio-db --file=./SCHEMA.sql
```

```sql
-- SCHEMA.sql
CREATE TABLE IF NOT EXISTS articles (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  content TEXT,
  excerpt TEXT,
  category_id TEXT,
  is_published INTEGER DEFAULT 1,
  display_order INTEGER DEFAULT 0,
  sidebar_title TEXT,
  icon TEXT,
  created_at TEXT DEFAULT (datetime('now')),
  updated_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS categories (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  icon TEXT,
  display_order INTEGER DEFAULT 0,
  folder_id TEXT,
  parent_category_id TEXT
);

CREATE TABLE IF NOT EXISTS folders (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  icon TEXT,
  description TEXT,
  is_default INTEGER DEFAULT 0,
  display_order INTEGER DEFAULT 0
);

CREATE TABLE IF NOT EXISTS faqs (
  id TEXT PRIMARY KEY,
  question TEXT NOT NULL,
  answer TEXT NOT NULL,
  is_published INTEGER DEFAULT 1
);
```

---

## Deploy

```bash
npm run build
npm run deploy
```

Or connect your GitHub repo to Cloudflare Pages:

- Build command: `npm run build`
- Output directory: `dist`
- Node version: `18`

No environment variables are required for local data mode.

---

## Tech Stack

- [Astro 5](https://astro.build) — SSR framework, edge-ready
- [React 18](https://react.dev) — interactive components
- [Tailwind CSS 3](https://tailwindcss.com) — utility-first styling
- [BlockNote](https://www.blocknotejs.org) — rich content viewer with custom block specs
- [Radix UI](https://www.radix-ui.com) — accessible primitives
- [Cloudflare Pages](https://pages.cloudflare.com) — hosting and edge rendering




## 📦 What's Included

### Core Features

- **Local file-based content** — No database or API required out of the box
- **Full-text search** — Client-side search with Cmd+K / Ctrl+K
- **AI chat panel** — Local keyword search, no API key needed
- **Dark mode** — System-aware with manual toggle, flash-free
- **Folder navigation** — Group categories into sections (Docs, API Reference, Blog)
- **9 sidebar styles** — Choose from default, minimal, compact, cards, modern, floating, bordered, gradient, accordion
- **Rich content blocks** — Callout, tabs, code group, steps, cards, accordion, expandable, param/response fields
- **Responsive design** — Mobile drawer navigation, consistent padding
- **SEO optimized** — Canonical URLs, Open Graph, Twitter cards, JSON-LD, sitemap.xml, robots.txt
- **Custom fonts** — Onest (body) + Geist Mono (headings + code)
- **Copy as Markdown** — One-click copy of any article
- **Deploy ready** — Cloudflare Pages deployment in one command

### Content Blocks

Build rich documentation with these blocks:

- Headings (h2, h3) with auto-generated table of contents
- Paragraphs and lists (bullet, numbered)
- Callouts (info, tips, warning, error, success, check, note)
- Code blocks with syntax highlighting
- Multi-tab code groups
- Numbered steps with connecting lines
- Tabbed panels
- Accordions and expandables
- Cards and card grids
- API parameter/response fields
- Checklists, quotes, dividers

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18 or higher
- npm, pnpm, or yarn

### Installation

**Option 1: Use the CLI (Recommended)**

```bash
npm create helio@latest my-docs
cd my-docs
npm install
npm run dev
```

**Option 2: Clone the repository**

```bash
git clone https://github.com/kayodeDcreative/Helio-by-Gately.git
cd helio
npm install
npm run dev
```

Open [http://localhost:4321](http://localhost:4321) to see your site.

---

## 📚 Documentation

### Project Structure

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
    localData.ts      # Data layer — swap this to use a CMS
  hooks/
    useFolderSync.ts  # Cross-component folder state sync
  styles/
    globals.css       # Tailwind base + font declarations
```

### Configuration

Edit `src/data/config.ts` to customize your help center:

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
  logo_url: '/Helio_logo.png',
  show_search: true,
  // ... more options
};
```

### Adding Content

**1. Add a folder** (top-level navigation)

Edit `src/data/folders.ts`:

```ts
export const folders = [
  { 
    id: 'docs', 
    name: 'Docs', 
    slug: 'docs', 
    icon: 'hugeicons:book-open-01', 
    is_default: true, 
    display_order: 1 
  },
];
```

**2. Add a category**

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

Register in `src/data/index.ts`:

```ts
import { myCategoryCategory } from './categories/my-category';
export const categories = [...existingCategories, myCategoryCategory];
```

**3. Add an article**

Create `src/data/articles/my-category/my-article.ts`:

```ts
import { bn, h2, p, callout, codeBlock } from '../../blocks';

export const myArticle = {
  id: 'my-article',
  title: 'My Article',
  slug: 'my-article',
  excerpt: 'Short description for search and SEO.',
  category_id: 'my-category',
  is_published: true,
  display_order: 1,
  content: bn([
    h2('Getting Started'),
    p('Your content here.'),
    callout('info', 'This is an info callout.'),
    codeBlock('npm install helio', 'bash'),
  ]),
};
```

Register in `src/data/index.ts`:

```ts
import { myArticle } from './articles/my-category/my-article';
export const articles = [...existingArticles, myArticle];
```

### Themes

Helio includes 9 built-in sidebar styles. See [THEMES.md](THEMES.md) for details.

Premium themes are available for hosted customers. [Learn more →](https://usegately.com/themes)

---

## 🗄️ Using a CMS or Database

The entire data layer is in `src/lib/localData.ts`. To switch to any data source, replace the implementations in that file.

### Supported Backends

- **Supabase** - PostgreSQL database
- **Cloudflare D1** - Edge SQLite database
- **Any REST API** - Fetch from your backend
- **Any CMS** - Contentful, Sanity, Strapi, etc.

See the [full README](README.md) for detailed integration guides.

---

## 🚢 Deployment

### Cloudflare Pages (Recommended)

```bash
npm run build
npm run deploy
```

Or connect your GitHub repo to Cloudflare Pages:
- Build command: `npm run build`
- Output directory: `dist`
- Node version: `18`

### Other Platforms

Helio works on any platform that supports Astro:
- Vercel
- Netlify
- AWS Amplify
- Railway
- Render

---

## 🛠️ Tech Stack

- [Astro 5](https://astro.build) — SSR framework, edge-ready
- [React 18](https://react.dev) — Interactive components
- [Tailwind CSS 3](https://tailwindcss.com) — Utility-first styling
- [BlockNote](https://www.blocknotejs.org) — Rich content viewer
- [Radix UI](https://www.radix-ui.com) — Accessible primitives
- [Cloudflare Pages](https://pages.cloudflare.com) — Hosting

---

## 🤝 Contributing

We welcome contributions! Please see [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

### Ways to Contribute

- 🐛 Report bugs
- 💡 Suggest features
- 📝 Improve documentation
- 🎨 Create themes
- 🔧 Submit pull requests

---

## 💰 Commercial Use & Premium Features

Helio is **MIT licensed** and free for commercial use. You can:
- Use it for client projects
- Build SaaS products with it
- Modify and redistribute it
- Keep your modifications private

### Premium Offerings

While the core is free, we offer premium features for teams:

**Hosted Helio** (Coming Soon)
- Managed hosting on global edge network
- Premium themes and templates
- Advanced analytics
- Custom domain with SSL
- Priority support
- Team collaboration features

[Learn more about Helio hosted →](https://usegately.com/pricing)

---

## 📄 License

MIT License - see [LICENSE](LICENSE) for details.

Copyright (c) 2026 Helio by Gately (kayodecreative)

Free for personal and commercial use. Attribution appreciated but not required.

Third-party licenses: See [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md)

---

## 🙏 Acknowledgments

Built with amazing open source tools:
- Astro team for the incredible framework
- Radix UI for accessible components
- Tailwind Labs for Tailwind CSS
- The entire open source community

---

## 📞 Support & Community

- 📖 [Documentation](https://usegately.com/docs)
- 💬 [GitHub Discussions](https://github.com/kayodeDcreative/Helio-by-Gately/discussions)
- 🐛 [Issue Tracker](https://github.com/kayodeDcreative/Helio-by-Gately/issues)
- 🐦 [Twitter](https://twitter.com/kayodecreative)

---

<div align="center">

**[⭐ Star us on GitHub](https://github.com/kayodeDcreative/Helio-by-Gately)** — it helps!

Made with ❤️ by the Helio team

</div>
