export const darkModeArticle = {
  id: 'dark-mode',
  title: 'Dark Mode',
  slug: 'dark-mode',
  excerpt: 'How dark mode works in Helio — CSS variables, flash prevention, and manual toggle.',
  category_id: 'themes',
  is_published: true,
  display_order: 3,
  sidebar_title: 'Dark Mode' as string | null,
  icon: 'hugeicons:moon-02' as string | null,
  created_at: '2026-04-01T00:00:00Z',
  updated_at: '2026-04-01T00:00:00Z',
  content: `
<h2>How it works</h2>
<p>Helio's dark mode is implemented using a <code>.dark</code> class on the <code>&lt;html&gt;</code> element combined with CSS custom properties. When the class is present, a second set of CSS variable values takes effect, changing backgrounds, text, borders, and all semantic colors across the entire UI.</p>
<p>There is no JavaScript-driven style injection at render time — the CSS handles everything, which means zero flash of unstyled content (FOUC) on page load.</p>

<h2>Configuration</h2>
<p>Set the default mode in <code>src/data/config.ts</code>:</p>
<pre><code class="language-ts">theme_mode: 'auto',   // follows OS preference, user can override
theme_mode: 'light',  // always light, user can still toggle
theme_mode: 'dark',   // always dark, user can still toggle</code></pre>

<h2>Flash prevention</h2>
<p>Helio uses a blocking inline script in <code>BaseLayout.astro</code> that runs before the browser paints the page. It reads the saved preference from <code>localStorage</code> and applies the <code>.dark</code> class synchronously:</p>
<pre><code class="language-html">&lt;script is:inline&gt;
  (function() {
    const saved = localStorage.getItem('help-center-theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const isDark = saved === 'dark' || (!saved && prefersDark);
    if (isDark) {
      document.documentElement.classList.add('dark');
      document.documentElement.style.backgroundColor = '#000';
    }
  })();
&lt;/script&gt;</code></pre>
<p>This script is intentionally render-blocking — it must run before any content is painted to prevent a white flash on dark-mode page loads.</p>

<h2>Persistence across navigation</h2>
<p>Helio uses Astro's View Transitions for SPA-like navigation. The theme is persisted across navigations using <code>sessionStorage</code> and the <code>astro:before-swap</code> event, which applies the theme class to the incoming document before it replaces the current one.</p>

<h2>Customizing dark mode colors</h2>
<p>Edit the <code>.dark</code> block in <code>src/styles/globals.css</code>:</p>
<pre><code class="language-css">.dark {
  --background: 0 0% 5%;        /* page background */
  --foreground: 0 0% 98%;       /* primary text */
  --card: 0 0% 5%;              /* card backgrounds */
  --border: 0 0% 15%;           /* borders and dividers */
  --muted: 0 0% 10%;            /* muted backgrounds */
  --muted-foreground: 0 0% 60%; /* secondary text */
}</code></pre>
<p>All values use HSL format without the <code>hsl()</code> wrapper, which allows Tailwind to apply opacity modifiers like <code>bg-background/50</code>.</p>

<h2>Using dark mode in custom components</h2>
<p>Use the semantic Tailwind tokens rather than hardcoded colors so your components automatically respond to dark mode:</p>
<pre><code class="language-tsx">// Good — responds to dark mode automatically
&lt;div className="bg-background text-foreground border border-border"&gt;

// Avoid — requires manual dark: variants
&lt;div className="bg-white dark:bg-black text-black dark:text-white"&gt;</code></pre>
  `.trim(),
};
