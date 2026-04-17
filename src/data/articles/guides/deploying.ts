import { bn, h2, h3, p, bullet, numbered, codeBlock, callout, step, tabs, codeGroup } from '../../blocks';

export const deployingArticle = {
  id: 'deploying',
  title: 'Deploying Helio',
  slug: 'deploying',
  excerpt: 'How to deploy Helio to Cloudflare Pages, Vercel, Netlify, and other platforms.',
  category_id: 'guides',
  is_published: true,
  display_order: 4,
  sidebar_title: null as string | null,
  icon: 'hugeicons:rocket-02' as string | null,
  created_at: '2026-04-01T00:00:00Z',
  updated_at: '2026-04-01T00:00:00Z',
  content: bn([
    p('Helio is built with Astro in SSR mode and is optimised for Cloudflare Pages. It can also be deployed to Vercel, Netlify, and any platform that supports Node.js server rendering.'),

    h2('Cloudflare Pages (recommended)'),
    p('Cloudflare Pages is the recommended deployment target. It runs Helio at the edge globally, has a generous free tier, and integrates natively with Wrangler for D1 database access.'),

    h3('One-command deploy'),
    codeBlock('npm run build && npx wrangler pages deploy dist', 'bash'),

    h3('Connect via GitHub'),
    step(1, 'Push your repo to GitHub', 'Make sure your code is pushed to a GitHub repository.'),
    step(2, 'Create a Pages project', 'Go to Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git.'),
    step(3, 'Configure build settings', 'Set the build command to npm run build and the output directory to dist.'),
    step(4, 'Set Node version', 'Add an environment variable: NODE_VERSION = 18'),
    step(5, 'Deploy', 'Click Save and Deploy. Cloudflare will build and deploy your project automatically on every push to main.'),

    callout('info', 'Cloudflare Pages automatically provisions an SSL certificate and a *.pages.dev subdomain. You can add a custom domain in the Pages project settings.'),

    h2('Custom domain'),
    step(1, 'Open your Pages project', 'Go to Cloudflare Dashboard → Workers & Pages → your project → Custom Domains.'),
    step(2, 'Add your domain', 'Enter your domain (e.g. docs.yourproduct.com) and click Continue.'),
    step(3, 'Update DNS', 'Add a CNAME record pointing to your *.pages.dev domain, or let Cloudflare manage DNS automatically if your domain is on Cloudflare.'),

    h2('Environment variables'),
    p('Add environment variables in the Cloudflare Pages dashboard under Settings → Environment Variables. These are available to your Astro pages at build time and runtime.'),
    codeBlock(
      `# Example variables for Supabase integration
PUBLIC_SUPABASE_URL=https://your-project.supabase.co
PUBLIC_SUPABASE_ANON_KEY=your-anon-key`,
      'bash'
    ),

    h2('Other platforms'),
    tabs([
      {
        label: 'Vercel',
        body: 'Install the Vercel adapter: npm install @astrojs/vercel. Update astro.config.mjs to use the Vercel adapter. Run vercel deploy from the project root, or connect your GitHub repo in the Vercel dashboard with build command npm run build and output directory dist.',
      },
      {
        label: 'Netlify',
        body: 'Install the Netlify adapter: npm install @astrojs/netlify. Update astro.config.mjs to use the Netlify adapter. Connect your GitHub repo in the Netlify dashboard with build command npm run build and publish directory dist.',
      },
      {
        label: 'Node.js server',
        body: 'Install the Node adapter: npm install @astrojs/node. Update astro.config.mjs to use the Node adapter with mode: standalone. Run npm run build then node dist/server/entry.mjs to start the server.',
      },
    ]),

    h2('Switching adapters'),
    p('To switch from the Cloudflare adapter to another platform, update astro.config.mjs:'),
    codeGroup([
      {
        label: 'Cloudflare',
        language: 'js',
        code: `import cloudflare from '@astrojs/cloudflare';\n\nexport default defineConfig({\n  adapter: cloudflare({ mode: 'directory' }),\n});`,
      },
      {
        label: 'Vercel',
        language: 'js',
        code: `import vercel from '@astrojs/vercel/serverless';\n\nexport default defineConfig({\n  adapter: vercel(),\n});`,
      },
      {
        label: 'Netlify',
        language: 'js',
        code: `import netlify from '@astrojs/netlify';\n\nexport default defineConfig({\n  adapter: netlify(),\n});`,
      },
    ]),

    callout('warning', 'If you switch away from Cloudflare, you will lose access to Cloudflare D1 bindings. Use Supabase or a REST API as your data source instead.'),

    h2('Build output'),
    p('The build command npm run build runs astro check (TypeScript validation) followed by astro build. The output is written to dist/. The dist/ folder is gitignored and should never be committed.'),
    codeBlock('npm run build', 'bash'),
    callout('tips', 'Run npm run build locally before pushing to catch TypeScript errors before they fail your CI pipeline.'),
  ]),
};
