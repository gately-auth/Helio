import { bn, h2, p, bullet, codeBlock, callout, cardGroup, accordion } from '../../blocks';

export const navigationOverviewArticle = {
  id: 'navigation-overview',
  title: 'Navigation Overview',
  slug: 'navigation-overview',
  excerpt: 'How the Helio navigation system works — folders, categories, subcategories, and the sidebar working together.',
  category_id: 'navigation',
  is_published: true,
  display_order: 1,
  sidebar_title: 'Overview' as string | null,
  icon: 'hugeicons:view' as string | null,
  created_at: '2026-04-01T00:00:00Z',
  updated_at: '2026-04-01T00:00:00Z',
  content: bn([
    p('Helio\'s navigation system has three levels that work together to organise your content — folders, categories, and subcategories. Understanding how they relate to each other makes it easy to structure even large documentation sets.'),

    h2('The three levels'),
    codeBlock(
      `Folder: Docs                        ← top-level tab in the nav bar
  Category: Getting Started           ← section in the sidebar
    Article: Welcome                  ← individual page
    Article: Installation
  Category: Integrations              ← another section
    Subcategory: Payments             ← nested section
      Article: Stripe
      Article: Paddle
    Subcategory: Authentication
      Article: OAuth Setup`,
      'bash'
    ),

    h2('Folders'),
    p('Folders are the top-level tabs in the secondary nav bar below the header. They separate major sections of your documentation — for example, Docs, API Reference, and Blog. Each folder has its own URL prefix (except the default folder).'),
    bullet('Defined in src/data/folders.ts'),
    bullet('One folder can be the default — it shows at the root path with no URL prefix'),
    bullet('The nav bar only appears when there are two or more folders'),

    h2('Categories'),
    p('Categories group related articles together. They appear as collapsible sections in the sidebar and as cards on the home page. Each category belongs to a folder.'),
    bullet('Defined in src/data/categories/'),
    bullet('Assigned to a folder via folder_id'),
    bullet('Can be top-level or nested under a parent category'),
    bullet('Sorted by display_order'),

    h2('Subcategories'),
    p('Subcategories are categories with a parent_category_id set. They appear indented under their parent in the sidebar with a vertical guide line. Use them when a category would otherwise have too many articles to scan easily.'),
    bullet('Same structure as a regular category — just with parent_category_id set'),
    bullet('One level of nesting supported'),
    bullet('Parent category acts as a collapsible section header'),

    h2('Articles'),
    p('Articles are the individual pages. Each article belongs to exactly one category (or subcategory) via category_id. Articles are sorted by display_order within their category.'),

    h2('Quick reference'),
    cardGroup(2, [
      { icon: 'hugeicons:folder-01', title: 'Folders', body: 'Top-level nav tabs. Defined in folders.ts. One is the default (no URL prefix).', href: '/article/folders' },
      { icon: 'hugeicons:layers-01', title: 'Categories', body: 'Sidebar sections. Defined in categories/. Assigned to a folder via folder_id.', href: '/article/categories' },
      { icon: 'hugeicons:git-branch', title: 'Subcategories', body: 'Nested categories. Set parent_category_id to create a two-level hierarchy.', href: '/article/subcategories' },
      { icon: 'hugeicons:sidebar-left', title: 'Sidebar', body: 'The navigation panel. 9 built-in styles, custom links, and mobile drawer support.', href: '/article/sidebar-overview' },
    ]),

    accordion('How many folders can I have?', 'There is no hard limit. In practice, 2–4 folders works well. More than that can make the nav bar feel crowded on smaller screens.'),
    accordion('How many categories can I have per folder?', 'No hard limit. The sidebar scrolls independently, so even 20+ categories work fine. Use subcategories to group related categories and reduce visual noise.'),
    accordion('Can an article appear in multiple categories?', 'No — each article has a single category_id. If you need the same content in multiple places, create separate articles or use cross-links between articles.'),
  ]),
};
