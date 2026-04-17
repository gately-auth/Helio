export const dataSourcesOverviewArticle = {
  id: 'data-sources-overview',
  title: 'Data Sources Overview',
  slug: 'data-sources-overview',
  excerpt: 'How the Helio data layer works and how to swap it for any database, CMS, or API.',
  category_id: 'data-sources',
  is_published: true,
  display_order: 1,
  sidebar_title: 'Overview' as string | null,
  icon: 'hugeicons:view' as string | null,
  created_at: '2026-04-01T00:00:00Z',
  updated_at: '2026-04-01T00:00:00Z',
  content: `
<h2>The data layer</h2>
<p>All data access in Helio goes through a single file: <code>src/lib/localData.ts</code>. This file exports a set of functions that the Astro pages call to fetch articles, categories, folders, config, and FAQs.</p>
<p>By default, these functions read from the TypeScript files in <code>src/data/</code>. To connect a database or CMS, you replace the implementations in <code>localData.ts</code> — the pages and components don't change at all.</p>

<h2>The data functions</h2>
<pre><code class="language-ts">// src/lib/localData.ts — the full interface

export async function getArticles(): Promise&lt;Article[]&gt;
export async function getCategories(): Promise&lt;Category[]&gt;
export async function getFolders(): Promise&lt;Folder[]&gt;
export async function getHelpCenterConfig(): Promise&lt;Config&gt;
export async function getFaqs(): Promise&lt;Faq[]&gt;
export async function getArticleBySlug(projectId: string, slug: string): Promise&lt;Article | null&gt;
export async function getOpenApiSpec(): Promise&lt;object | null&gt;</code></pre>

<h2>Data types</h2>
<pre><code class="language-ts">type Article = {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string;
  category_id: string;
  is_published: boolean;
  display_order: number;
  sidebar_title: string | null;
  icon: string | null;
  created_at: string;
  updated_at: string;
};

type Category = {
  id: string;
  name: string;
  description: string | null;
  icon: string | null;
  display_order: number;
  folder_id: string | null;
  parent_category_id: string | null;
};

type Folder = {
  id: string;
  name: string;
  slug: string;
  icon: string | null;
  description: string | null;
  is_default: boolean;
  display_order: number;
};

type Config = {
  portal_name: string;
  primary_color: string;
  secondary_color: string;
  welcome_title: string;
  welcome_subtitle: string;
  theme_mode: 'light' | 'dark' | 'auto';
  logo_url: string | null;
  sidebar_style: string;
  heading_font: string | null;
  body_font: string | null;
  // ... more fields
};</code></pre>

<h2>Available integrations</h2>
<table>
  <thead><tr><th>Source</th><th>Best for</th></tr></thead>
  <tbody>
    <tr><td>Local files (default)</td><td>Simple projects, static sites, developer-managed content</td></tr>
    <tr><td>Supabase</td><td>Teams who want a hosted Postgres database with a dashboard</td></tr>
    <tr><td>Cloudflare D1</td><td>Edge deployments on Cloudflare Pages with zero-latency reads</td></tr>
    <tr><td>Gately (hosted)</td><td>Fully managed — no database setup, content managed via the Gately dashboard</td></tr>
    <tr><td>Any REST API</td><td>Existing backend or headless CMS with an HTTP API</td></tr>
    <tr><td>Contentful / Sanity</td><td>Teams with a dedicated content team using a visual CMS</td></tr>
  </tbody>
</table>
<p>See the individual guides in this section for step-by-step setup instructions for each option.</p>
  `.trim(),
};
