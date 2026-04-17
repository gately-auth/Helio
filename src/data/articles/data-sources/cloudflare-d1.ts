export const cloudflareD1Article = {
  id: 'cloudflare-d1',
  title: 'Connecting Cloudflare D1',
  slug: 'cloudflare-d1',
  excerpt: 'Use Cloudflare D1 — a serverless SQLite database — as the data source for your Helio deployment.',
  category_id: 'data-sources',
  is_published: true,
  display_order: 3,
  sidebar_title: 'Cloudflare D1' as string | null,
  icon: 'hugeicons:cloud' as string | null,
  created_at: '2026-04-01T00:00:00Z',
  updated_at: '2026-04-01T00:00:00Z',
  content: `
<h2>Overview</h2>
<p>Cloudflare D1 is a serverless SQLite database that runs at the edge alongside your Cloudflare Pages deployment. Because D1 runs in the same data center as your Pages functions, reads are extremely fast — often under 1ms. It's the best choice if you're already deploying to Cloudflare Pages and want zero-latency database access.</p>

<h2>Prerequisites</h2>
<ul>
  <li>A Cloudflare account with Pages enabled</li>
  <li>Wrangler CLI installed: <code>npm install -g wrangler</code></li>
  <li>Logged in to Wrangler: <code>wrangler login</code></li>
</ul>

<h2>Step 1 — Create a D1 database</h2>
<pre><code class="language-bash">npx wrangler d1 create helio-db</code></pre>
<p>Copy the <code>database_id</code> from the output — you'll need it in the next step.</p>

<h2>Step 2 — Bind the database</h2>
<p>Add the binding to <code>wrangler.toml</code>:</p>
<pre><code class="language-toml">name = "helio"
compatibility_date = "2024-01-01"
pages_build_output_dir = "dist"

[[d1_databases]]
binding = "DB"
database_name = "helio-db"
database_id = "your-database-id-here"</code></pre>

<h2>Step 3 — Create the schema</h2>
<p>Create a file <code>schema.sql</code> in the project root:</p>
<pre><code class="language-sql">CREATE TABLE IF NOT EXISTS articles (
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

CREATE TABLE IF NOT EXISTS config (
  id TEXT PRIMARY KEY DEFAULT 'default',
  portal_name TEXT,
  primary_color TEXT,
  secondary_color TEXT,
  welcome_title TEXT,
  welcome_subtitle TEXT,
  theme_mode TEXT DEFAULT 'auto',
  logo_url TEXT,
  sidebar_style TEXT DEFAULT 'default',
  heading_font TEXT,
  body_font TEXT,
  meta_title TEXT,
  meta_description TEXT
);</code></pre>
<p>Apply the schema to your local D1 database:</p>
<pre><code class="language-bash">npx wrangler d1 execute helio-db --local --file=./schema.sql</code></pre>
<p>And to the remote database:</p>
<pre><code class="language-bash">npx wrangler d1 execute helio-db --file=./schema.sql</code></pre>

<h2>Step 4 — Replace localData.ts</h2>
<p>Replace the contents of <code>src/lib/localData.ts</code>:</p>
<pre><code class="language-ts">// D1 binding is accessed via Astro.locals.runtime.env.DB
// Pass it into these functions from your Astro pages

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
  return db
    .prepare("SELECT * FROM config WHERE id = 'default' LIMIT 1")
    .first();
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
}</code></pre>

<h2>Step 5 — Pass the binding in Astro pages</h2>
<p>In each Astro page that calls the data functions, get the D1 binding from the runtime context:</p>
<pre><code class="language-ts">// src/pages/index.astro
---
import { getArticles, getCategories, getHelpCenterConfig, getFaqs, getFolders } from '../lib/localData';

const db = Astro.locals.runtime.env.DB;

const [articles, categories, config, faqs, folders] = await Promise.all([
  getArticles(db),
  getCategories(db),
  getHelpCenterConfig(db),
  getFaqs(db),
  getFolders(db),
]);
---</code></pre>

<h2>Local development</h2>
<p>D1 works locally via Wrangler's local emulation. Run the dev server with:</p>
<pre><code class="language-bash">npx wrangler pages dev -- npm run dev</code></pre>
<p>This starts the Astro dev server proxied through Wrangler, giving you access to the local D1 database.</p>

<h2>Deploying</h2>
<pre><code class="language-bash">npm run build
npx wrangler pages deploy dist</code></pre>
<p>The D1 binding is automatically available in the deployed Pages Functions environment.</p>
  `.trim(),
};
