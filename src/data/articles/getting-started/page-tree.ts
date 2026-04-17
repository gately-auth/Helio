import { bn, h2, p, bullet, codeBlock, callout, accordion, step } from '../../blocks';

export const pageTreeArticle = {
  id: 'page-tree',
  title: 'Page Tree',
  slug: 'page-tree',
  excerpt: 'How the Helio page tree works — the hierarchy of folders, categories, subcategories, and articles that drives the sidebar and navigation.',
  category_id: 'getting-started',
  is_published: true,
  display_order: 6,
  sidebar_title: 'Page Tree' as string | null,
  icon: 'hugeicons:hierarchy-square-01' as string | null,
  created_at: '2026-04-01T00:00:00Z',
  updated_at: '2026-04-01T00:00:00Z',
  content: bn([
    p('The page tree is the complete hierarchy of your documentation — folders at the top, then categories, then articles. Everything in the sidebar, home page, and sitemap is derived from this tree.'),

    h2('Tree structure'),
    codeBlock(
`Folder: docs (default, display_order: 1)
├── Category: Getting Started (display_order: 1)
│   ├── Article: Welcome (display_order: 1)
│   ├── Article: Installation (display_order: 2)
│   └── Article: Quick Start (display_order: 3)
├── Category: Guides (display_order: 3)
│   ├── Article: Configuration (display_order: 1)
│   └── Article: Deploying (display_order: 4)
└── Category: Integrations (display_order: 4)
    ├── Subcategory: Payments (display_order: 1)
    │   ├── Article: Stripe (display_order: 1)
    │   └── Article: Paddle (display_order: 2)
    └── Subcategory: Auth (display_order: 2)
        └── Article: OAuth Setup (display_order: 1)

Folder: api-reference (display_order: 2)
└── Category: API Reference (display_order: 1)
    ├── Article: Introduction (display_order: 1)
    └── Article: Authentication (display_order: 2)`,
      'bash'
    ),

    h2('How display_order works'),
    p('Every node in the tree has a display_order number. Lower numbers appear first. This applies independently at each level:'),
    bullet('Folders — sorted by display_order in the nav bar (left to right)'),
    bullet('Categories — sorted by display_order in the sidebar (top to bottom)'),
    bullet('Subcategories — sorted by display_order within their parent'),
    bullet('Articles — sorted by display_order within their category'),
    callout('info', 'If two items have the same display_order, they are sorted alphabetically by name as a tiebreaker.'),

    h2('Where the tree is defined'),
    p('The tree is assembled in src/data/index.ts from three sources:'),
    codeBlock(
`// src/data/index.ts

export { folders } from './folders';          // folder definitions

export const categories = [                   // all categories + subcategories
  gettingStartedCategory,
  guidesCategory,
  integrationsCategory,
  paymentsSubCategory,    // parent_category_id: 'integrations'
  authSubCategory,        // parent_category_id: 'integrations'
];

export const articles = [                     // all articles
  welcomeArticle,
  installationArticle,
  stripeArticle,          // category_id: 'payments'
  // ...
];`,
      'typescript'
    ),

    h2('How the sidebar renders the tree'),
    p('The sidebar reads the tree for the current folder and renders it as a collapsible list. The active article is highlighted and its parent category is always expanded.'),
    p('The rendering logic:'),
    bullet('Filter categories by the current folder_id'),
    bullet('For each top-level category, find its subcategories (parent_category_id matches)'),
    bullet('For each category/subcategory, find its articles (category_id matches)'),
    bullet('Sort everything by display_order'),
    bullet('Render with collapsible headers and sticky category titles'),

    h2('Updating the tree'),
    step(1, 'Add a new node', 'Create the file (category or article) in src/data/'),
    step(2, 'Register it', 'Import and add it to the appropriate array in src/data/index.ts', {
      calloutType: 'warning',
      calloutText: 'Forgetting to register is the most common mistake. If something is not showing up, check index.ts first.',
    }),
    step(3, 'Set display_order', 'Choose a number that places it in the right position relative to its siblings'),
    step(4, 'Save and check', 'The dev server hot-reloads — the sidebar updates immediately'),

    h2('Sitemap'),
    p('The page tree is also used to generate /sitemap.xml. Every published article (is_published: true) is included with its canonical URL and last-modified date. The sitemap is regenerated on every build.'),

    accordion('Can I have articles at the folder level without a category?', 'No — every article must belong to a category. Categories are required to organise articles in the sidebar and home page.'),
    accordion('What happens to the tree if I delete a category that has articles?', 'The articles become orphaned — they still exist and are accessible by direct URL, but they will not appear in the sidebar or home page. Always reassign articles to a new category before deleting the old one.'),
    accordion('Can I reorder the tree without changing display_order values?', 'No — display_order is the only way to control ordering. There is no drag-and-drop reordering in the open source version. The hosted Gately version includes a visual tree editor.'),
  ]),
};
