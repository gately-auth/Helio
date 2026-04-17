import { bn, h2, h3, p, bullet, codeBlock, callout, step, accordion, expandable } from '../../blocks';

export const foldersArticle = {
  id: 'folders',
  title: 'Folders',
  slug: 'folders',
  excerpt: 'How folders work in Helio — creating top-level navigation sections like Docs, API Reference, and Blog.',
  category_id: 'navigation-folders',
  is_published: true,
  display_order: 1,
  sidebar_title: 'Folders' as string | null,
  icon: 'hugeicons:folder-03' as string | null,
  created_at: '2026-04-01T00:00:00Z',
  updated_at: '2026-04-01T00:00:00Z',
  content: bn([
    p('Folders are the top-level navigation sections in Helio. They appear as tabs in the secondary nav bar below the header — Docs, API Reference, Blog, and so on. Each folder groups a set of categories.'),

    h2('How folders work'),
    p('Folders are defined in src/data/folders.ts. Each folder has a slug that becomes part of the URL for non-default folders. The folder marked is_default: true is shown at the root path (/).'),
    codeBlock(
      `// src/data/folders.ts
export const folders = [
  {
    id: 'docs',
    name: 'Docs',
    slug: 'docs',
    icon: 'hugeicons:book-open-01',
    description: 'Guides and documentation.',
    is_default: true,   // shown at / — no /docs prefix in URLs
    display_order: 1,
  },
  {
    id: 'api-reference',
    name: 'API Reference',
    slug: 'api-reference',
    icon: 'hugeicons:code',
    description: 'Full API documentation.',
    is_default: false,  // articles at /api-reference/article/:slug
    display_order: 2,
  },
];`,
      'typescript'
    ),

    h2('Adding a folder'),
    step(1, 'Open src/data/folders.ts', 'Add a new entry to the folders array with a unique id, name, slug, and display_order.'),
    step(2, 'Set folder_id on categories', 'For each category that belongs to this folder, set folder_id to the new folder\'s id.'),
    step(3, 'Save and check', 'The new folder tab appears in the nav bar immediately. Click it to see the categories assigned to it.'),

    h2('URL structure'),
    p('The default folder has no prefix — articles are at /article/:slug. All other folders prefix their article URLs with the folder slug:'),
    codeBlock(
      `// Default folder (is_default: true)
/article/getting-started
/article/installation

// Non-default folder (slug: 'api-reference')
/api-reference/article/authentication
/api-reference/article/rate-limits`,
      'bash'
    ),
    callout('info', 'Only one folder can be the default. If you set is_default: true on multiple folders, the first one in display_order wins.'),

    h2('Folder icons'),
    p('Icons use the Hugeicons set. Browse available icons at hugeicons.com and use the name in the format hugeicons:icon-name. Icons appear in the folder tab in the nav bar.'),

    h2('Hiding the folder nav bar'),
    p('If you only have one folder, the nav bar is hidden automatically — there\'s nothing to switch between. The nav bar only appears when there are two or more folders.'),

    accordion('Can I nest folders?', 'No — folders are always top-level. For hierarchical navigation within a folder, use categories and subcategories instead.'),
    accordion('Can I reorder folders?', 'Yes — change the display_order values. Lower numbers appear first (left to right in the nav bar).'),
    expandable('Can I add a description to a folder?', 'Yes — the description field is optional and currently used as a tooltip or subtitle in some sidebar styles. It does not appear in the nav bar tab itself.'),
  ]),
};
