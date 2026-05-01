export const quickStartArticle = {
  id: 'quick-start',
  title: 'Quick Start',
  slug: 'quick-start',
  excerpt: 'Make your first content change in under 5 minutes.',
  category_id: 'getting-started',
  is_published: true,
  display_order: 3,
  sidebar_title: null as string | null,
  icon: 'hugeicons:lightning-02' as string | null,
  created_at: '2024-01-01T00:00:00Z',
  updated_at: '2024-01-01T00:00:00Z',
  content: `
<h2>1. Update your branding</h2>
<p>Open <code>src/data/config.ts</code> and change these fields:</p>
<pre><code class="language-ts">export const helpCenterConfig = {
  portal_name: 'My Docs',
  primary_color: '#6366f1',   // your brand color
  welcome_title: 'Welcome to My Docs',
  welcome_subtitle: 'Find answers, guides, and API references.',
};</code></pre>

<h2>2. Add a category</h2>
<p>Create a file in <code>src/data/categories/</code>:</p>
<pre><code class="language-ts">// src/data/categories/my-category.ts
export const myCategory = {
  id: 'my-category',
  name: 'My Category',
  slug: 'my-category',
  description: 'A short description.',
  icon: 'hugeicons:folder-01',
  display_order: 1,
  folder_id: 'docs',
  parent_category_id: null,
};</code></pre>

<h2>3. Add an article</h2>
<pre><code class="language-ts">// src/data/articles/my-category/my-article.ts
export const myArticle = {
  id: 'my-article',
  title: 'My First Article',
  slug: 'my-article',
  excerpt: 'A short description shown in search results.',
  category_id: 'my-category',
  is_published: true,
  display_order: 1,
  sidebar_title: null,
  icon: null,
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString(),
  content: \`
&lt;h2&gt;Introduction&lt;/h2&gt;
&lt;p&gt;Write your content here as HTML.&lt;/p&gt;
  \`.trim(),
};</code></pre>

<h2>4. Register in the index</h2>
<p>Open <code>src/data/index.ts</code> and add your imports:</p>
<pre><code class="language-ts">import { myCategory } from './categories/my-category';
import { myArticle } from './articles/my-category/my-article';

export const categories = [
  // ...existing categories
  myCategory,
];

export const articles = [
  // ...existing articles
  myArticle,
];</code></pre>

<p>Save the file — your new category and article appear in the sidebar, search, and sitemap automatically.</p>
  `.trim(),
};
