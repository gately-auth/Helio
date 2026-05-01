export const themingArticle = {
  id: 'theming',
  title: 'Theming',
  slug: 'theming',
  excerpt: 'Customize colors, fonts, and sidebar styles to match your brand.',
  category_id: 'guides',
  is_published: true,
  display_order: 2,
  sidebar_title: null as string | null,
  icon: 'hugeicons:paint-board' as string | null,
  created_at: '2024-01-01T00:00:00Z',
  updated_at: '2024-01-01T00:00:00Z',
  content: `
<h2>Colors</h2>
<p>Set <code>primary_color</code> and <code>secondary_color</code> in <code>config.ts</code>. These are injected as CSS custom properties (<code>--helio-primary</code>, <code>--helio-secondary</code>) and used throughout the UI.</p>

<pre><code class="language-ts">primary_color: '#6366f1',   // indigo
secondary_color: '#4f46e5', // darker indigo</code></pre>

<h2>Dark mode</h2>
<p>Set <code>theme_mode</code> to <code>'light'</code>, <code>'dark'</code>, or <code>'auto'</code> (follows the OS preference). Users can always toggle manually — the preference is saved in <code>localStorage</code>.</p>

<h2>Fonts</h2>
<p>Helio 1.1 ships with two fonts:</p>
<ul>
  <li><strong>Geist Mono</strong> — headings, uppercase, tight letter-spacing</li>
  <li><strong>Onest</strong> — body text, loaded from Google Fonts</li>
</ul>
<p>To change fonts, update <code>heading_font</code> and <code>body_font</code> in <code>config.ts</code> and add the corresponding <code>@import</code> or <code>@font-face</code> in <code>src/app/globals.css</code>.</p>

<h2>Sidebar styles</h2>
<p>Set <code>sidebar_style</code> in <code>config.ts</code> to one of:</p>
<table>
  <thead><tr><th>Value</th><th>Description</th></tr></thead>
  <tbody>
    <tr><td>default</td><td>Sticky category headers with nested articles</td></tr>
    <tr><td>minimal</td><td>Compact text-only list</td></tr>
    <tr><td>compact</td><td>Small padding, icon-forward</td></tr>
    <tr><td>cards</td><td>Card-based with subtle shadows</td></tr>
    <tr><td>modern</td><td>Rounded full-width buttons</td></tr>
    <tr><td>floating</td><td>Elevated card sections</td></tr>
    <tr><td>bordered</td><td>Left border accent on active item</td></tr>
    <tr><td>gradient</td><td>Gradient backgrounds on active items</td></tr>
    <tr><td>accordion</td><td>Collapsible category sections</td></tr>
  </tbody>
</table>

<h2>CSS variables</h2>
<p>All theme tokens are defined as CSS variables in <code>src/app/globals.css</code>. You can override any of them:</p>
<pre><code class="language-css">:root {
  --radius: 0.75rem;   /* rounder corners */
  --border: 220 13% 91%;
}</code></pre>
  `.trim(),
};
