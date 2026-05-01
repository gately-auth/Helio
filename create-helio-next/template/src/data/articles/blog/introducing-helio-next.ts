export const introducingHelioNextArticle = {
  id: 'introducing-helio-next',
  title: 'Introducing Helio 1.1',
  slug: 'introducing-helio-next',
  excerpt: 'Helio 1.1 brings the same clean documentation experience to Next.js 15.',
  category_id: 'blog',
  is_published: true,
  display_order: 1,
  sidebar_title: null as string | null,
  icon: 'hugeicons:news' as string | null,
  created_at: '2024-06-01T00:00:00Z',
  updated_at: '2024-06-01T00:00:00Z',
  content: `
<h2>Why Next.js?</h2>
<p>Helio started as an Astro template. Astro is great for content-heavy sites, but many teams are already deep in the Next.js ecosystem. Helio 1.1 brings the same design, the same content model, and the same developer experience — now powered by <strong>Next.js 15</strong> and the App Router.</p>

<h2>What's new in 1.1</h2>
<ul>
  <li>Full Next.js 15 App Router support</li>
  <li>React 19 compatible</li>
  <li>Static generation for all article and category pages</li>
  <li>Built-in sitemap and robots.txt via Next.js metadata routes</li>
  <li>next-themes for flash-free dark mode</li>
  <li>Same 9 sidebar styles as Helio 1.0</li>
  <li>Same content model — migrate your <code>src/data/</code> folder directly</li>
</ul>

<h2>Migrating from Helio 1.0 (Astro)</h2>
<p>The content model is identical. Copy your <code>src/data/</code> folder from the Astro template into the Next.js template and update <code>src/data/index.ts</code>. No content changes needed.</p>
  `.trim(),
};
