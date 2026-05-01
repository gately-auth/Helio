export const commonErrorsArticle = {
  id: 'common-errors',
  title: 'Common Errors',
  slug: 'common-errors',
  excerpt: 'Solutions to the most common issues when running Helio 1.1.',
  category_id: 'troubleshooting',
  is_published: true,
  display_order: 1,
  sidebar_title: null as string | null,
  icon: 'hugeicons:alert-circle' as string | null,
  created_at: '2024-01-01T00:00:00Z',
  updated_at: '2024-01-01T00:00:00Z',
  content: `
<h2>Module not found errors</h2>
<p>If you see <code>Cannot find module '@/...'</code>, make sure your <code>tsconfig.json</code> has the path alias configured:</p>
<pre><code class="language-json">{
  "compilerOptions": {
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}</code></pre>

<h2>Hydration mismatch</h2>
<p>If you see a React hydration warning related to the theme, make sure the flash-free theme script in <code>src/app/layout.tsx</code> is present and runs before the body renders.</p>

<h2>Build fails with type errors</h2>
<p>Run <code>npx tsc --noEmit</code> to see all type errors before building. Common causes:</p>
<ul>
  <li>Missing <code>is_published</code> field on an article</li>
  <li>Invalid <code>sidebar_style</code> value in config</li>
  <li>Incorrect <code>folder_id</code> reference in a category</li>
</ul>

<h2>Fonts not loading</h2>
<p>Geist Mono is loaded from <code>/public/Geist_Mono/</code>. Make sure the font files are present in the <code>public</code> folder. Onest is loaded from Google Fonts — check your network connection in dev.</p>
  `.trim(),
};
