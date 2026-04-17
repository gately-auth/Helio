import { bn, h2, h3, p, bullet, numbered, codeBlock, callout, expandable } from '../../blocks';

export const localFilesArticle = {
  id: 'local-files',
  title: 'Local File-Based Content',
  slug: 'local-files',
  excerpt: 'How the default file-based content system works — TypeScript files, the data registry, and when to use it.',
  category_id: 'data-sources',
  is_published: true,
  display_order: 5,
  sidebar_title: 'Local Files' as string | null,
  icon: 'hugeicons:folder-02' as string | null,
  created_at: '2026-04-01T00:00:00Z',
  updated_at: '2026-04-01T00:00:00Z',
  content: bn([
    p('By default, Helio stores all content as TypeScript files in src/data/. There is no database, no CMS, and no external API. This is the simplest setup and works well for most projects.'),

    h2('How it works'),
    p('Content is defined as plain TypeScript objects and exported from individual files. The central registry at src/data/index.ts imports all of them and exports two arrays — categories and articles — that the rest of the application reads.'),
    codeBlock(
      `// src/data/articles/guides/my-guide.ts\nimport { bn, h2, p, callout } from '../../blocks';\n\nexport const myGuideArticle = {\n  id: 'my-guide',\n  title: 'My Guide',\n  slug: 'my-guide',\n  excerpt: 'A short description for search and SEO.',\n  category_id: 'guides',\n  is_published: true,\n  display_order: 1,\n  sidebar_title: null as string | null,\n  icon: null as string | null,\n  created_at: '2026-01-01T00:00:00Z',\n  updated_at: '2026-01-01T00:00:00Z',\n  content: bn([\n    h2('Introduction'),\n    p('Your content here.'),\n    callout('info', 'This is an info callout.'),\n  ]),\n};`,
      'typescript'
    ),

    h2('Registering content'),
    p('After creating a file, import it in src/data/index.ts and add it to the appropriate array:'),
    codeBlock(
      `import { myGuideArticle } from './articles/guides/my-guide';\n\nexport const articles = [\n  // ... existing articles\n  myGuideArticle,\n];`,
      'typescript'
    ),
    callout('warning', 'If you forget to register an article in index.ts, it will not appear in the sidebar, search results, or sitemap — even if the file exists.'),

    h2('Content format'),
    p('Article content is built using the block helpers from src/data/blocks.ts. The bn() function wraps an array of blocks into the format the content viewer expects.'),
    p('Available block helpers:'),
    bullet('h2(text), h3(text) — headings that appear in the Table of Contents'),
    bullet('p(text) — paragraph'),
    bullet('bullet(text), numbered(text) — list items'),
    bullet('callout(type, text) — info, tips, warning, error, success, check, note'),
    bullet('codeBlock(code, language) — syntax-highlighted code'),
    bullet('codeGroup([{label, language, code}]) — multi-tab code block'),
    bullet('step(number, title, body) — numbered step'),
    bullet('tabs([{label, body}]) — tabbed panels'),
    bullet('accordion(title, body) — collapsible section'),
    bullet('card({icon, title, body, href}) — linked card'),
    bullet('paramField(name, type, required, desc) — API parameter'),
    bullet('responseField(name, type, required, desc) — API response field'),

    h2('When to use local files'),
    p('Local files are the right choice when:'),
    bullet('You are a developer comfortable editing TypeScript'),
    bullet('Content changes are infrequent and go through a Git workflow'),
    bullet('You want zero external dependencies'),
    bullet('You are building a personal project, open source docs, or a small team site'),

    h2('When to switch to a database'),
    p('Consider switching to a database or CMS when:'),
    bullet('Non-technical team members need to edit content'),
    bullet('You have more than 100 articles and the TypeScript files become unwieldy'),
    bullet('You need real-time content updates without a redeploy'),
    bullet('You need content versioning, approval workflows, or scheduled publishing'),

    expandable('Can I mix local files and a database?', 'Not directly — localData.ts has a single implementation. However, you could use local files for static content (like getting started guides) and fetch dynamic content from an API, by combining both approaches in localData.ts.'),
    expandable('How do I migrate from local files to Supabase?', 'Export your TypeScript content objects as JSON, create the Supabase tables using the schema in the Supabase guide, insert the JSON data, then replace localData.ts with the Supabase implementation.'),
  ]),
};
