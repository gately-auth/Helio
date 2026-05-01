export const welcomeArticle = {
  id: 'welcome',
  title: 'Welcome to Helio 1.1',
  slug: 'welcome',
  excerpt:
    'Helio 1.1 is a modern help center and documentation template built with Next.js. Learn what it includes and how to make it yours.',
  category_id: 'getting-started',
  is_published: true,
  display_order: 1,
  sidebar_title: null as string | null,
  icon: 'hugeicons:star' as string | null,
  created_at: '2024-01-01T00:00:00Z',
  updated_at: '2024-01-01T00:00:00Z',
  content: `
<h2>What is Helio 1.1?</h2>
<p>Helio 1.1 is a help center and documentation template built with <strong>Next.js 15</strong>, <strong>React 19</strong>, and <strong>Tailwind CSS</strong>. It gives startups, SaaS products, and developer tools a fast, clean, and professional support site — without the complexity of a full CMS or a third-party platform.</p>

<blockquote>
  <p><strong>No database. No API. No CMS.</strong> All content lives in TypeScript files in <code>src/data/</code>. Edit a file, save, done.</p>
</blockquote>

<h2>What's included</h2>
<table>
  <thead>
    <tr><th>Feature</th><th>Details</th></tr>
  </thead>
  <tbody>
    <tr><td>Article pages</td><td>Full-width layout with TOC, prev/next navigation, and feedback widget</td></tr>
    <tr><td>Category pages</td><td>Grid of articles grouped by category with icons and descriptions</td></tr>
    <tr><td>Home page</td><td>Hero section, category grid, and FAQ accordion</td></tr>
    <tr><td>Search</td><td>Full-text client-side search — Cmd+K / Ctrl+K</td></tr>
    <tr><td>Dark mode</td><td>System-aware with manual toggle, persisted in localStorage</td></tr>
    <tr><td>SEO</td><td>Canonical URLs, Open Graph, Twitter cards, sitemap.xml, robots.txt</td></tr>
    <tr><td>Fonts</td><td>Onest (body) + Geist Mono (headings + code)</td></tr>
    <tr><td>Sidebar styles</td><td>9 visual variants: default, minimal, compact, cards, modern, floating, bordered, gradient, accordion</td></tr>
    <tr><td>Deploy</td><td>One-click deploy to Vercel, Netlify, or any Node.js host</td></tr>
  </tbody>
</table>

<h2>Project structure</h2>
<pre><code class="language-bash">src/
  app/                  # Next.js App Router pages
  data/
    index.ts            # central registry
    config.ts           # branding, fonts, SEO settings
    faqs.ts             # home page FAQ accordion
    categories/         # one file per category
    articles/           # one folder per category, one file per article
  components/           # React UI components
  lib/
    localData.ts        # data layer
  hooks/                # React hooks
</code></pre>

<h2>Next steps</h2>
<ol>
  <li>Read the <a href="/article/installation">Installation</a> guide to get the project running locally</li>
  <li>Open <code>src/data/config.ts</code> and update <code>portal_name</code>, <code>primary_color</code>, and <code>welcome_title</code></li>
  <li>Replace the template articles in <code>src/data/articles/</code> with your own documentation</li>
  <li>Run <code>npm run build</code> and deploy to Vercel</li>
</ol>
  `.trim(),
};
