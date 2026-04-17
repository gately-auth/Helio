export const hostedHelioArticle = {
  id: 'hosted-helio',
  title: 'Helio Hosted by Gately',
  slug: 'hosted-helio',
  excerpt: 'What the hosted version of Helio includes, how it differs from self-hosting, and how to get started.',
  category_id: 'gately',
  is_published: true,
  display_order: 2,
  sidebar_title: 'Hosted by Gately' as string | null,
  icon: 'hugeicons:cloud-server' as string | null,
  created_at: '2026-04-01T00:00:00Z',
  updated_at: '2026-04-01T00:00:00Z',
  content: `
<h2>What is Helio Hosted?</h2>
<p>Helio Hosted is a fully managed version of Helio, operated by Gately. Instead of deploying and maintaining the project yourself, Gately handles hosting, deployments, database management, and updates — so you can focus on writing documentation.</p>
<p>It's available at <a href="https://helio.usegately.com">helio.usegately.com</a>.</p>

<h2>Self-hosted vs. Hosted</h2>
<table>
  <thead>
    <tr><th></th><th>Self-hosted (open source)</th><th>Hosted by Gately</th></tr>
  </thead>
  <tbody>
    <tr><td>Cost</td><td>Free</td><td>Paid plans</td></tr>
    <tr><td>Hosting</td><td>You manage</td><td>Gately manages</td></tr>
    <tr><td>Content management</td><td>TypeScript files or your own DB</td><td>Visual dashboard</td></tr>
    <tr><td>Custom domain</td><td>You configure</td><td>Included</td></tr>
    <tr><td>SSL</td><td>You configure</td><td>Automatic</td></tr>
    <tr><td>Updates</td><td>Manual (pull from GitHub)</td><td>Automatic</td></tr>
    <tr><td>Premium themes</td><td>Not included</td><td>Included</td></tr>
    <tr><td>Analytics</td><td>Not included</td><td>Included</td></tr>
    <tr><td>Support</td><td>Community (GitHub)</td><td>Priority email support</td></tr>
    <tr><td>Team collaboration</td><td>Via Git</td><td>Multi-user dashboard</td></tr>
    <tr><td>Source code required</td><td>Yes</td><td>No</td></tr>
  </tbody>
</table>

<h2>What's included in Hosted</h2>
<ul>
  <li><strong>Visual content editor</strong> — Create and edit articles, categories, and folders through a web dashboard. No code required.</li>
  <li><strong>Custom domain</strong> — Connect your own domain (e.g. <code>docs.yourproduct.com</code>) with automatic SSL.</li>
  <li><strong>Global edge hosting</strong> — Deployed on Cloudflare's global network for fast load times worldwide.</li>
  <li><strong>Premium themes</strong> — Access to exclusive themes not available in the open source version.</li>
  <li><strong>Analytics</strong> — Page views, search queries, article ratings, and user feedback.</li>
  <li><strong>Team access</strong> — Invite team members to manage content with role-based permissions.</li>
  <li><strong>Automatic updates</strong> — Always running the latest version of Helio.</li>
  <li><strong>Priority support</strong> — Email support with guaranteed response times.</li>
</ul>

<h2>Getting started</h2>
<ol>
  <li>Sign up at <a href="https://helio.usegately.com">helio.usegately.com</a></li>
  <li>Create a new help center project</li>
  <li>Configure your branding, colors, and domain</li>
  <li>Start adding content through the dashboard</li>
  <li>Publish — your help center is live</li>
</ol>

<h2>Migrating from self-hosted</h2>
<p>If you're currently running a self-hosted Helio instance and want to migrate to the hosted version:</p>
<ol>
  <li>Export your content from <code>src/data/</code> as JSON</li>
  <li>Create a hosted project at <a href="https://helio.usegately.com">helio.usegately.com</a></li>
  <li>Import your content via the dashboard or the Gately API</li>
  <li>Update your DNS to point to the hosted instance</li>
</ol>
<p>Contact <a href="mailto:support@usegately.com">support@usegately.com</a> for migration assistance.</p>

<h2>Pricing</h2>
<p>See current pricing at <a href="https://helio.usegately.com/pricing">helio.usegately.com/pricing</a>.</p>
  `.trim(),
};
