export const installationArticle = {
  id: 'installation',
  title: 'Installation',
  slug: 'installation',
  excerpt: 'How to install and run Helio 1.1 locally.',
  category_id: 'getting-started',
  is_published: true,
  display_order: 2,
  sidebar_title: null as string | null,
  icon: 'hugeicons:download-01' as string | null,
  created_at: '2024-01-01T00:00:00Z',
  updated_at: '2024-01-01T00:00:00Z',
  content: `
<h2>Requirements</h2>
<ul>
  <li>Node.js 18.17 or later</li>
  <li>npm, yarn, or pnpm</li>
</ul>

<h2>Clone the template</h2>
<pre><code class="language-bash">git clone https://github.com/your-org/helio-next my-docs
cd my-docs
npm install</code></pre>

<h2>Start the dev server</h2>
<pre><code class="language-bash">npm run dev</code></pre>
<p>Open <a href="http://localhost:3000">http://localhost:3000</a> in your browser.</p>

<h2>Build for production</h2>
<pre><code class="language-bash">npm run build
npm run start</code></pre>

<h2>Deploy to Vercel</h2>
<p>The fastest way to deploy is with Vercel:</p>
<ol>
  <li>Push your repo to GitHub</li>
  <li>Import it at <a href="https://vercel.com/new">vercel.com/new</a></li>
  <li>Vercel auto-detects Next.js — click Deploy</li>
</ol>

<blockquote>
  <p><strong>Tip:</strong> Set <code>NEXT_PUBLIC_SITE_URL</code> in your Vercel environment variables to your production domain so the sitemap generates correct URLs.</p>
</blockquote>
  `.trim(),
};
