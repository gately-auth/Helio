export const customThemeArticle = {
  id: 'custom-theme',
  title: 'Creating a Custom Theme',
  slug: 'custom-theme',
  excerpt: 'How to build a custom theme for Helio by overriding CSS variables, Tailwind config, and component styles.',
  category_id: 'themes',
  is_published: true,
  display_order: 2,
  sidebar_title: 'Custom Themes' as string | null,
  icon: 'hugeicons:color-picker' as string | null,
  created_at: '2026-04-01T00:00:00Z',
  updated_at: '2026-04-01T00:00:00Z',
  content: `
<h2>Approach</h2>
<p>A custom theme in Helio is a combination of:</p>
<ul>
  <li>Updated CSS variables in <code>src/styles/globals.css</code></li>
  <li>Config values in <code>src/data/config.ts</code></li>
  <li>Optional Tailwind config changes in <code>tailwind.config.mjs</code></li>
</ul>
<p>You don't need to touch any component files for most theme changes.</p>

<h2>Step 1 — Set your brand colors</h2>
<p>In <code>src/data/config.ts</code>:</p>
<pre><code class="language-ts">export const helpCenterConfig = {
  primary_color: '#6366f1',    // indigo
  secondary_color: '#4f46e5',
  // ...
};</code></pre>
<p>These values are injected as <code>--primary-color</code> and <code>--secondary-color</code> CSS variables at runtime.</p>

<h2>Step 2 — Override CSS variables</h2>
<p>In <code>src/styles/globals.css</code>, override the semantic tokens for light and dark mode:</p>
<pre><code class="language-css">@layer base {
  :root {
    --background: 0 0% 99%;
    --foreground: 240 10% 10%;
    --card: 0 0% 100%;
    --border: 240 5% 90%;
    --muted: 240 5% 96%;
    --muted-foreground: 240 4% 46%;
    --radius: 0.75rem;
  }

  .dark {
    --background: 240 10% 4%;
    --foreground: 0 0% 98%;
    --card: 240 10% 6%;
    --border: 240 5% 16%;
    --muted: 240 5% 12%;
    --muted-foreground: 240 5% 65%;
  }
}</code></pre>

<h2>Step 3 — Update Tailwind config (optional)</h2>
<p>If you want to add custom colors to Tailwind's utility classes, edit <code>tailwind.config.mjs</code>:</p>
<pre><code class="language-js">export default {
  theme: {
    extend: {
      colors: {
        brand: {
          50:  '#eef2ff',
          500: '#6366f1',
          900: '#312e81',
        },
      },
      borderRadius: {
        DEFAULT: 'var(--radius)',
      },
    },
  },
};</code></pre>

<h2>Step 4 — Custom fonts</h2>
<p>To use a self-hosted font, place the font files in <code>public/fonts/</code> and declare them in <code>globals.css</code>:</p>
<pre><code class="language-css">@font-face {
  font-family: 'MyFont';
  src: url('/fonts/MyFont-Regular.woff2') format('woff2');
  font-weight: 400;
  font-display: swap;
}

@font-face {
  font-family: 'MyFont';
  src: url('/fonts/MyFont-Bold.woff2') format('woff2');
  font-weight: 700;
  font-display: swap;
}</code></pre>
<p>Then set it in config:</p>
<pre><code class="language-ts">heading_font: 'MyFont',
body_font: 'MyFont',</code></pre>

<h2>Sharing your theme</h2>
<p>If you build a theme you're proud of, consider sharing it with the community:</p>
<ol>
  <li>Export your <code>globals.css</code> overrides and <code>config.ts</code> values as a standalone package</li>
  <li>Publish to npm with the prefix <code>helio-theme-</code> (e.g. <code>helio-theme-midnight</code>)</li>
  <li>Open a discussion on the <a href="https://github.com/kayodeDcreative/Helio-by-Gately/discussions">GitHub repo</a> to share it</li>
</ol>

<h2>Premium themes</h2>
<p>Gately offers premium themes for hosted Helio customers. These include advanced layouts, additional component variants, and dedicated support. See <a href="https://helio.usegately.com/pricing">helio.usegately.com/pricing</a> for details.</p>
  `.trim(),
};
