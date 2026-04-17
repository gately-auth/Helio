export const restApiArticle = {
  id: 'rest-api',
  title: 'Connecting a REST API',
  slug: 'rest-api',
  excerpt: 'How to fetch content from any REST API or headless CMS by replacing the localData.ts data layer.',
  category_id: 'data-sources',
  is_published: true,
  display_order: 4,
  sidebar_title: 'REST API' as string | null,
  icon: 'hugeicons:api' as string | null,
  created_at: '2026-04-01T00:00:00Z',
  updated_at: '2026-04-01T00:00:00Z',
  content: `
<h2>Overview</h2>
<p>If you have an existing backend, a headless CMS, or any service that exposes a REST API, you can connect it to Helio by replacing the data functions in <code>src/lib/localData.ts</code>. The pages and components don't need to change — they only call the data functions and render whatever they return.</p>

<h2>The pattern</h2>
<p>Each data function fetches from your API and maps the response to the shape Helio expects:</p>
<pre><code class="language-ts">export async function getArticles() {
  const res = await fetch('https://your-api.com/articles?published=true');
  if (!res.ok) return [];
  const data = await res.json();

  // Map your API's shape to Helio's Article type
  return data.map((item: any) => ({
    id: item.id,
    title: item.title,
    slug: item.slug,
    excerpt: item.summary ?? null,
    content: item.body,
    category_id: item.category,
    is_published: item.published,
    display_order: item.order ?? 0,
    sidebar_title: null,
    icon: null,
    created_at: item.createdAt,
    updated_at: item.updatedAt,
  }));
}</code></pre>

<h2>Authentication</h2>
<p>If your API requires authentication, use environment variables to store credentials:</p>
<pre><code class="language-bash"># .env
API_BASE_URL=https://your-api.com
API_SECRET_KEY=your-secret-key</code></pre>
<pre><code class="language-ts">const headers = {
  'Authorization': \`Bearer \${import.meta.env.API_SECRET_KEY}\`,
  'Content-Type': 'application/json',
};

export async function getArticles() {
  const res = await fetch(\`\${import.meta.env.API_BASE_URL}/articles\`, { headers });
  const data = await res.json();
  return data;
}</code></pre>
<p>Use <code>import.meta.env.API_SECRET_KEY</code> (without the <code>PUBLIC_</code> prefix) for server-side secrets that should never be exposed to the browser.</p>

<h2>Contentful example</h2>
<pre><code class="language-ts">const SPACE = import.meta.env.CONTENTFUL_SPACE_ID;
const TOKEN = import.meta.env.CONTENTFUL_ACCESS_TOKEN;
const BASE  = \`https://cdn.contentful.com/spaces/\${SPACE}/environments/master\`;

export async function getArticles() {
  const res = await fetch(
    \`\${BASE}/entries?content_type=article&fields.isPublished=true\`,
    { headers: { Authorization: \`Bearer \${TOKEN}\` } }
  );
  const { items } = await res.json();

  return items.map((item: any) => ({
    id: item.sys.id,
    title: item.fields.title,
    slug: item.fields.slug,
    excerpt: item.fields.excerpt ?? null,
    content: item.fields.body,
    category_id: item.fields.category?.sys.id ?? null,
    is_published: item.fields.isPublished,
    display_order: item.fields.displayOrder ?? 0,
    sidebar_title: null,
    icon: null,
    created_at: item.sys.createdAt,
    updated_at: item.sys.updatedAt,
  }));
}</code></pre>

<h2>Sanity example</h2>
<pre><code class="language-ts">import { createClient } from '@sanity/client';

const sanity = createClient({
  projectId: import.meta.env.SANITY_PROJECT_ID,
  dataset: 'production',
  apiVersion: '2024-01-01',
  useCdn: true,
});

export async function getArticles() {
  const items = await sanity.fetch(\`
    *[_type == "article" && isPublished == true] | order(displayOrder asc) {
      "id": _id,
      title,
      slug,
      excerpt,
      "content": body,
      "category_id": category->_id,
      isPublished,
      displayOrder,
      _createdAt,
      _updatedAt
    }
  \`);

  return items.map((item: any) => ({
    id: item.id,
    title: item.title,
    slug: item.slug.current,
    excerpt: item.excerpt ?? null,
    content: item.content,
    category_id: item.category_id,
    is_published: item.isPublished,
    display_order: item.displayOrder ?? 0,
    sidebar_title: null,
    icon: null,
    created_at: item._createdAt,
    updated_at: item._updatedAt,
  }));
}</code></pre>

<h2>Error handling</h2>
<p>Always handle fetch errors gracefully so a failed API call doesn't crash the entire page:</p>
<pre><code class="language-ts">export async function getArticles() {
  try {
    const res = await fetch('https://your-api.com/articles');
    if (!res.ok) {
      console.error('Failed to fetch articles:', res.status);
      return [];
    }
    return await res.json();
  } catch (err) {
    console.error('Error fetching articles:', err);
    return [];
  }
}</code></pre>
  `.trim(),
};
