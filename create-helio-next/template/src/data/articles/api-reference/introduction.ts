export const apiIntroductionArticle = {
  id: 'api-introduction',
  title: 'API Introduction',
  slug: 'api-introduction',
  excerpt: 'Overview of the Helio API — base URL, authentication, and response format.',
  category_id: 'api-reference',
  is_published: true,
  display_order: 1,
  sidebar_title: null as string | null,
  icon: 'hugeicons:api' as string | null,
  created_at: '2024-01-01T00:00:00Z',
  updated_at: '2024-01-01T00:00:00Z',
  content: `
<h2>Base URL</h2>
<pre><code class="language-bash">https://api.example.com/v1</code></pre>

<h2>Authentication</h2>
<p>All API requests require a Bearer token in the <code>Authorization</code> header:</p>
<pre><code class="language-bash">curl https://api.example.com/v1/articles \\
  -H "Authorization: Bearer YOUR_API_KEY"</code></pre>

<h2>Response format</h2>
<p>All responses are JSON. Successful responses follow this shape:</p>
<pre><code class="language-json">{
  "data": { ... },
  "meta": {
    "total": 42,
    "page": 1,
    "per_page": 20
  }
}</code></pre>

<h2>Error format</h2>
<pre><code class="language-json">{
  "error": {
    "code": "not_found",
    "message": "The requested resource was not found."
  }
}</code></pre>

<h2>Rate limits</h2>
<p>The API is rate-limited to <strong>100 requests per minute</strong> per API key. Rate limit headers are included in every response:</p>
<pre><code class="language-bash">X-RateLimit-Limit: 100
X-RateLimit-Remaining: 97
X-RateLimit-Reset: 1700000000</code></pre>
  `.trim(),
};
