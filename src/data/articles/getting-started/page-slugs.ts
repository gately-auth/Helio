import { bn, h2, p, bullet, codeBlock, callout, accordion, expandable } from '../../blocks';

export const pageSlugsArticle = {
  id: 'page-slugs',
  title: 'Page Slugs & URLs',
  slug: 'page-slugs',
  excerpt: 'How article slugs become URLs in Helio — naming rules, folder prefixes, and what happens when you change a slug.',
  category_id: 'getting-started',
  is_published: true,
  display_order: 5,
  sidebar_title: 'Page Slugs & URLs' as string | null,
  icon: 'hugeicons:link-01' as string | null,
  created_at: '2026-04-01T00:00:00Z',
  updated_at: '2026-04-01T00:00:00Z',
  content: bn([
    p('Every article in Helio has a slug — a URL-friendly string that becomes the article\'s path in the browser. Slugs must be unique across all articles in your project.'),

    h2('How slugs become URLs'),
    p('The URL structure depends on which folder the article\'s category belongs to:'),
    codeBlock(
`// Default folder (is_default: true) — no folder prefix
slug: 'installation'        →  /article/installation
slug: 'quick-start'         →  /article/quick-start
slug: 'configuration-guide' →  /article/configuration-guide

// Non-default folder (slug: 'api-reference')
slug: 'authentication'      →  /api-reference/article/authentication
slug: 'rate-limits'         →  /api-reference/article/rate-limits

// Non-default folder (slug: 'blog')
slug: 'introducing-helio'   →  /blog/article/introducing-helio`,
      'bash'
    ),

    h2('Slug naming rules'),
    bullet('Lowercase only — no uppercase letters'),
    bullet('Hyphens to separate words — not underscores or spaces'),
    bullet('No special characters — only a-z, 0-9, and hyphens'),
    bullet('No leading or trailing hyphens'),
    bullet('Must be unique across all articles in the project'),
    codeBlock(
`// Good slugs
slug: 'getting-started'
slug: 'api-authentication'
slug: 'cloudflare-d1-setup'
slug: 'v2-migration-guide'

// Bad slugs
slug: 'Getting Started'      // uppercase and spaces
slug: 'api_authentication'   // underscores
slug: 'setup!'               // special characters`,
      'typescript'
    ),

    h2('Slug vs ID'),
    p('Articles have both an id and a slug. They serve different purposes:'),
    codeBlock(
`export const myArticle = {
  id: 'my-article',     // internal key — used in code references, never changes
  slug: 'my-article',   // URL path — shown in the browser address bar
  // ...
};`,
      'typescript'
    ),
    bullet('id — used internally to link articles to categories and in any code that references the article. Keep it stable.'),
    bullet('slug — used in the URL. Can be different from id if needed (e.g. for SEO-friendly URLs).'),
    callout('warning', 'Changing a slug after publishing breaks existing links, bookmarks, and search engine rankings. Treat slugs as permanent once an article is live.'),

    h2('Canonical URLs'),
    p('Helio generates a canonical URL tag for every article page. The canonical URL is the full URL including the domain, folder prefix, and slug. It is used by search engines to identify the authoritative version of a page.'),
    codeBlock(
`<!-- Generated automatically for each article -->
<link rel="canonical" href="https://docs.yourproduct.com/article/installation" />`,
      'html'
    ),

    h2('Redirects for changed slugs'),
    p('If you must change a slug, add a redirect in your Cloudflare Pages configuration to preserve existing links:'),
    codeBlock(
`# _redirects file in public/
/article/old-slug  /article/new-slug  301`,
      'bash'
    ),

    accordion('Can two articles have the same slug in different folders?', 'No — slugs must be unique across all articles regardless of folder. The routing system matches slugs globally, so duplicates would cause one article to shadow the other.'),
    accordion('Can I use numbers in slugs?', 'Yes — numbers are allowed. For example: v2-migration, api-v3-reference, step-1-install.'),
    expandable('How does Helio handle slug conflicts?', 'If two articles have the same slug, the one that appears first in the articles array in index.ts will be served. The second article will be unreachable. Always check for duplicate slugs before publishing.'),
  ]),
};
