export const gatelyAuthArticle = {
  id: 'gately-auth',
  title: 'Adding Authentication with Gately',
  slug: 'gately-auth',
  excerpt: 'How to protect your Helio help center with Gately authentication — restrict access to logged-in users or specific plans.',
  category_id: 'gately',
  is_published: true,
  display_order: 3,
  sidebar_title: 'Authentication' as string | null,
  icon: 'hugeicons:shield-user' as string | null,
  created_at: '2026-04-01T00:00:00Z',
  updated_at: '2026-04-01T00:00:00Z',
  content: `
<h2>Overview</h2>
<p>By default, Helio is a public help center — all content is accessible to anyone. If you need to restrict access to authenticated users, specific subscription plans, or internal team members, you can integrate Gately authentication.</p>
<p>This guide covers adding Gately auth to a self-hosted Helio deployment. If you're using Helio Hosted, authentication is configured through the Gately dashboard.</p>

<h2>Use cases</h2>
<ul>
  <li>Internal documentation visible only to your team</li>
  <li>Customer-only documentation restricted to paying users</li>
  <li>Plan-gated content (e.g. only Pro users can see advanced guides)</li>
  <li>Private API reference for authenticated developers</li>
</ul>

<h2>Prerequisites</h2>
<ul>
  <li>A Gately account — <a href="https://usegately.com">usegately.com</a></li>
  <li>A Gately project with your app configured</li>
  <li>Your Gately project ID and public key</li>
</ul>

<h2>Step 1 — Install the Gately SDK</h2>
<pre><code class="language-bash">npm install @gately/sdk</code></pre>

<h2>Step 2 — Add environment variables</h2>
<pre><code class="language-bash"># .env
PUBLIC_GATELY_PROJECT_ID=your-project-id
PUBLIC_GATELY_PUBLIC_KEY=your-public-key</code></pre>

<h2>Step 3 — Add auth middleware</h2>
<p>Create <code>src/middleware.ts</code>:</p>
<pre><code class="language-ts">import { defineMiddleware } from 'astro:middleware';
import { GatelyClient } from '@gately/sdk';

const gately = new GatelyClient({
  projectId: import.meta.env.PUBLIC_GATELY_PROJECT_ID,
  publicKey: import.meta.env.PUBLIC_GATELY_PUBLIC_KEY,
});

export const onRequest = defineMiddleware(async (context, next) => {
  // Allow public routes
  const publicPaths = ['/', '/search'];
  if (publicPaths.includes(context.url.pathname)) {
    return next();
  }

  // Check for a valid session
  const session = await gately.getSession(context.request);

  if (!session) {
    return context.redirect('/login');
  }

  // Attach user to locals for use in pages
  context.locals.user = session.user;

  return next();
});</code></pre>

<h2>Step 4 — Add a login page</h2>
<p>Create <code>src/pages/login.astro</code>:</p>
<pre><code class="language-astro">---
import BaseLayout from '../layouts/BaseLayout.astro';
---

&lt;BaseLayout title="Sign In"&gt;
  &lt;div id="gately-auth"&gt;&lt;/div&gt;
  &lt;script&gt;
    import { GatelyAuth } from '@gately/sdk';
    GatelyAuth.mount('#gately-auth', {
      projectId: import.meta.env.PUBLIC_GATELY_PROJECT_ID,
      redirectUrl: '/',
    });
  &lt;/script&gt;
&lt;/BaseLayout&gt;</code></pre>

<h2>Plan-gated content</h2>
<p>To restrict specific articles to users on a particular plan, check the user's subscription in the middleware or in the page:</p>
<pre><code class="language-ts">// In a page or middleware
const user = context.locals.user;
const hasPro = user?.subscription?.plan === 'pro';

if (!hasPro) {
  return context.redirect('/upgrade');
}</code></pre>

<h2>Further reading</h2>
<ul>
  <li><a href="https://usegately.com/docs">Gately documentation</a></li>
  <li><a href="mailto:support@usegately.com">Contact support</a> for help with custom auth setups</li>
</ul>
  `.trim(),
};
