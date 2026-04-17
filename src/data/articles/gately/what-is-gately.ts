export const whatIsGatelyArticle = {
  id: 'what-is-gately',
  title: 'What is Gately?',
  slug: 'what-is-gately',
  excerpt: 'An introduction to Gately — the authentication and user management platform that powers the hosted version of Helio.',
  category_id: 'gately',
  is_published: true,
  display_order: 1,
  sidebar_title: 'What is Gately?' as string | null,
  icon: 'hugeicons:shield-user' as string | null,
  created_at: '2026-04-01T00:00:00Z',
  updated_at: '2026-04-01T00:00:00Z',
  content: `
<h2>About Gately</h2>
<p><a href="https://usegately.com">Gately</a> is a modern authentication and user management platform built for SaaS products and developer tools. It provides drop-in auth, user dashboards, subscription management, and a suite of tools for managing your product's users — all without building it yourself.</p>
<p>Helio was originally built as Gately's own internal documentation platform. After using it to power the Gately help center, the team decided to open source the core so other developers could benefit from it.</p>

<h2>Gately and Helio</h2>
<p>There are two ways Gately and Helio relate to each other:</p>
<ol>
  <li><strong>Helio is open source</strong> — you can self-host it completely independently of Gately. No Gately account required.</li>
  <li><strong>Helio hosted is powered by Gately</strong> — the managed cloud version of Helio uses Gately for authentication, user management, and the content management dashboard.</li>
</ol>

<h2>What Gately provides</h2>
<table>
  <thead><tr><th>Feature</th><th>Description</th></tr></thead>
  <tbody>
    <tr><td>Authentication</td><td>Email/password, magic link, OAuth (Google, GitHub, etc.)</td></tr>
    <tr><td>User management</td><td>User dashboard, roles, permissions, team management</td></tr>
    <tr><td>Subscription billing</td><td>Stripe integration, plan management, usage limits</td></tr>
    <tr><td>Help center hosting</td><td>Managed Helio deployments with custom domains</td></tr>
    <tr><td>Content dashboard</td><td>Visual editor for managing articles, categories, and config</td></tr>
    <tr><td>Analytics</td><td>Page views, search queries, article feedback</td></tr>
  </tbody>
</table>

<h2>Do I need Gately to use Helio?</h2>
<p>No. Helio is fully functional as a standalone open source project. You can:</p>
<ul>
  <li>Self-host on Cloudflare Pages, Vercel, Netlify, or any Astro-compatible platform</li>
  <li>Manage content via TypeScript files in <code>src/data/</code></li>
  <li>Connect your own database (Supabase, D1, or any REST API)</li>
  <li>Use your own authentication if you need protected content</li>
</ul>
<p>Gately is only required if you want to use the <strong>hosted Helio service</strong> at <a href="https://helio.usegately.com">helio.usegately.com</a>.</p>

<h2>Getting started with Gately</h2>
<p>If you're interested in the hosted version of Helio or want to use Gately for authentication in your own project:</p>
<ul>
  <li>Sign up at <a href="https://usegately.com">usegately.com</a></li>
  <li>Read the Gately documentation at <a href="https://helio.usegately.com/docs">helio.usegately.com/docs</a></li>
  <li>Contact the team at <a href="mailto:support@usegately.com">support@usegately.com</a></li>
</ul>
  `.trim(),
};
