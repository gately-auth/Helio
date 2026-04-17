import { bn, h2, p, bullet, codeBlock, callout, tabs } from '../../blocks';

export const openSourceVsHostedArticle = {
  id: 'open-source-vs-hosted',
  title: 'Open Source vs Hosted',
  slug: 'open-source-vs-hosted',
  excerpt: 'A detailed comparison of self-hosting Helio versus using the Gately hosted platform.',
  category_id: 'gately',
  is_published: true,
  display_order: 4,
  sidebar_title: 'OSS vs Hosted' as string | null,
  icon: 'hugeicons:cloud-server' as string | null,
  created_at: '2026-04-01T00:00:00Z',
  updated_at: '2026-04-01T00:00:00Z',
  content: bn([
    p('Helio is available in two forms: the open source project you can self-host, and the managed hosted service operated by Gately. This guide helps you decide which is right for your situation.'),

    h2('Self-hosted (open source)'),
    p('The open source version gives you full control over the code, infrastructure, and data. It is free to use under the AGPL v3 license.'),
    bullet('Full source code access — read, modify, and extend anything'),
    bullet('Deploy anywhere — Cloudflare Pages, Vercel, Netlify, or your own server'),
    bullet('Bring your own database — local files, Supabase, D1, or any REST API'),
    bullet('No vendor lock-in — your content and infrastructure are yours'),
    bullet('Community support via GitHub Issues and Discussions'),
    callout('note', 'The AGPL v3 license requires that if you run a modified version as a network service, you must open source your modifications. See the LICENSE file for full details.'),

    h2('Hosted by Gately'),
    p('The hosted version is a fully managed service. Gately handles infrastructure, deployments, updates, and backups. You focus on content.'),
    bullet('No deployment or infrastructure management'),
    bullet('Visual content editor — no code required to add or edit articles'),
    bullet('Custom domain with automatic SSL'),
    bullet('Premium themes not available in the open source version'),
    bullet('Built-in analytics — page views, search queries, article ratings'),
    bullet('Team collaboration with role-based access'),
    bullet('Priority email support'),
    bullet('Automatic updates to the latest Helio version'),

    h2('Decision guide'),
    tabs([
      {
        label: 'Choose self-hosted if...',
        body: 'You are a developer comfortable with Git and deployment. Your content is managed by developers. You want full control over the codebase. You need custom integrations or modifications. You are building an open source project. You want zero ongoing cost.',
      },
      {
        label: 'Choose hosted if...',
        body: 'Non-technical team members need to edit content. You want to be live in minutes without any setup. You need a visual editor, analytics, and team access. You want automatic updates and managed infrastructure. You need premium themes or priority support.',
      },
    ]),

    h2('Licensing for hosted services'),
    p('If you build a commercial hosted service on top of the open source Helio code, the AGPL v3 requires you to open source your modifications. If you want to run a proprietary hosted service without open sourcing your changes, contact us for a commercial license:'),
    codeBlock('support@usegately.com', 'bash'),

    callout('info', 'The Gately hosted service is itself built on Helio. We eat our own cooking.'),
  ]),
};
