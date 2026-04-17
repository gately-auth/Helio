export const supabaseArticle = {
  id: 'supabase',
  title: 'Connecting Supabase',
  slug: 'supabase',
  excerpt: 'How to replace the local file data layer with a Supabase PostgreSQL database.',
  category_id: 'data-sources',
  is_published: true,
  display_order: 2,
  sidebar_title: 'Supabase' as string | null,
  icon: 'hugeicons:database-02' as string | null,
  created_at: '2026-04-01T00:00:00Z',
  updated_at: '2026-04-01T00:00:00Z',
  content: `
<h2>Overview</h2>
<p>Supabase is an open source Firebase alternative built on PostgreSQL. It provides a hosted database, a REST and realtime API, authentication, and a web dashboard for managing your data. It's a great choice if you want a visual interface for managing your help center content without writing SQL.</p>

<h2>Prerequisites</h2>
<ul>
  <li>A Supabase account — <a href="https://supabase.com">supabase.com</a></li>
  <li>A Supabase project created</li>
  <li>Your project URL and anon key from the Supabase dashboard</li>
</ul>

<h2>Step 1 — Install the client</h2>
<pre><code class="language-bash">npm install @supabase/supabase-js</code></pre>

<h2>Step 2 — Add environment variables</h2>
<p>Create a <code>.env</code> file in the project root (copy from <code>.env.example</code>):</p>
<pre><code class="language-bash">PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here</code></pre>
<p>For Cloudflare Pages deployments, add these as environment variables in the Cloudflare dashboard under Settings → Environment Variables.</p>

<h2>Step 3 — Create the database schema</h2>
<p>Run this SQL in the Supabase SQL editor:</p>
<pre><code class="language-sql">create table articles (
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

create table config (
  id text primary key default 'default',
  portal_name text,
  primary_color text,
  secondary_color text,
  welcome_title text,
  welcome_subtitle text,
  theme_mode text default 'auto',
  logo_url text,
  sidebar_style text default 'default',
  heading_font text,
  body_font text,
  meta_title text,
  meta_description text
);</code></pre>

<h2>Step 4 — Enable Row Level Security</h2>
<p>Enable RLS on all tables and add a public read policy so your help center can fetch data without authentication:</p>
<pre><code class="language-sql">alter table articles enable row level security;
alter table categories enable row level security;
alter table folders enable row level security;
alter table faqs enable row level security;
alter table config enable row level security;

create policy "Public read" on articles for select using (is_published = true);
create policy "Public read" on categories for select using (true);
create policy "Public read" on folders for select using (true);
create policy "Public read" on faqs for select using (is_published = true);
create policy "Public read" on config for select using (true);</code></pre>

<h2>Step 5 — Replace localData.ts</h2>
<p>Replace the contents of <code>src/lib/localData.ts</code> with:</p>
<pre><code class="language-ts">import { createClient } from '@supabase/supabase-js';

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

export async function getFolders() {
  const { data } = await supabase
    .from('folders')
    .select('*')
    .order('display_order');
  return data ?? [];
}

export async function getHelpCenterConfig() {
  const { data } = await supabase
    .from('config')
    .select('*')
    .eq('id', 'default')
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
}</code></pre>

<h2>Step 6 — Seed your data</h2>
<p>You can seed your Supabase tables by inserting your existing TypeScript content via the Supabase dashboard, the Supabase CLI, or a one-time migration script.</p>
<p>Alternatively, use the Supabase Table Editor to add content directly through the web UI.</p>

<h2>Caching</h2>
<p>For production deployments, consider adding a caching layer to avoid hitting Supabase on every request. Cloudflare Pages automatically caches static assets, but SSR responses are not cached by default. You can add edge caching using Cloudflare Cache API or use Supabase's built-in CDN for public data.</p>
  `.trim(),
};
