export const themesOverviewArticle = {
  id: 'themes-overview',
  title: 'Themes Overview',
  slug: 'themes-overview',
  excerpt: 'An overview of how theming works in Helio — sidebar styles, colors, fonts, and dark mode.',
  category_id: 'themes',
  is_published: true,
  display_order: 1,
  sidebar_title: 'Overview' as string | null,
  icon: 'hugeicons:view' as string | null,
  created_at: '2026-04-01T00:00:00Z',
  updated_at: '2026-04-01T00:00:00Z',
  content: `
<h2>How theming works</h2>
<p>Helio's theming system is built on three layers that work together:</p>
<ol>
  <li><strong>Configuration</strong> — colors, fonts, and sidebar style set in <code>src/data/config.ts</code></li>
  <li><strong>CSS variables</strong> — injected at runtime from config values into <code>:root</code></li>
  <li><strong>Tailwind utilities</strong> — components use <code>bg-background</code>, <code>text-foreground</code>, <code>border-border</code> and similar semantic tokens that automatically respond to dark mode</li>
</ol>
<p>This means you can change the entire look of your help center by editing a single file — no CSS knowledge required for basic customization.</p>

<h2>Quick customization</h2>
<p>Open <code>src/data/config.ts</code> and update these fields:</p>
<pre><code class="language-ts">export const helpCenterConfig = {
  primary_color: '#FE551B',      // accent color used for links, buttons, highlights
  secondary_color: '#c43d10',    // hover and active states
  heading_font: 'Geist Mono',    // font for headings and code
  body_font: 'Onest',            // font for body text
  sidebar_style: 'default',      // see Sidebar Styles below
  theme_mode: 'auto',            // 'light' | 'dark' | 'auto'
};</code></pre>

<h2>Sidebar styles</h2>
<p>Helio ships with 9 sidebar styles. Change <code>sidebar_style</code> in config to switch between them instantly.</p>
<table>
  <thead><tr><th>Style</th><th>Description</th></tr></thead>
  <tbody>
    <tr><td><code>default</code></td><td>Classic sidebar with category grouping and article list</td></tr>
    <tr><td><code>minimal</code></td><td>Clean, low-contrast design with minimal visual weight</td></tr>
    <tr><td><code>compact</code></td><td>Tighter spacing for dense documentation with many articles</td></tr>
    <tr><td><code>cards</code></td><td>Each category displayed as a card with icon and description</td></tr>
    <tr><td><code>modern</code></td><td>Contemporary design with hover effects and smooth transitions</td></tr>
    <tr><td><code>floating</code></td><td>Sidebar panels appear to float with subtle shadow and border</td></tr>
    <tr><td><code>bordered</code></td><td>Strong borders define each section for a structured look</td></tr>
    <tr><td><code>gradient</code></td><td>Subtle gradient accents using your primary color</td></tr>
    <tr><td><code>accordion</code></td><td>Categories collapse and expand — ideal for large navigation trees</td></tr>
  </tbody>
</table>

<h2>Dark mode</h2>
<p>Dark mode is handled automatically through CSS variables defined in <code>src/styles/globals.css</code>. The <code>.dark</code> class on the <code>&lt;html&gt;</code> element switches the entire variable set.</p>
<pre><code class="language-css">:root {
  --background: 0 0% 100%;
  --foreground: 0 0% 3.9%;
  --border: 0 0% 93%;
}

.dark {
  --background: 0 0% 5%;
  --foreground: 0 0% 98%;
  --border: 0 0% 15%;
}</code></pre>
<p>Set <code>theme_mode</code> in config to control the default:</p>
<ul>
  <li><code>'auto'</code> — follows the user's OS preference, with a manual toggle</li>
  <li><code>'light'</code> — always starts in light mode</li>
  <li><code>'dark'</code> — always starts in dark mode</li>
</ul>

<h2>Fonts</h2>
<p>Helio loads fonts from Google Fonts and falls back to system fonts. You can use any Google Font by name:</p>
<pre><code class="language-ts">heading_font: 'Inter',
body_font: 'DM Sans',</code></pre>
<p>Fonts are injected as CSS variables (<code>--heading-font</code>, <code>--body-font</code>) and applied globally. Geist Mono is also available locally in <code>public/Geist_Mono/</code> for offline use.</p>
  `.trim(),
};
