import { bn, h2, p, bullet, codeBlock, callout, step, accordion, expandable, tabs } from '../../blocks';

export const categoriesArticle = {
  id: 'categories',
  title: 'Categories',
  slug: 'categories',
  excerpt: 'How to create, configure, and organise categories in Helio — including icons, ordering, and folder assignment.',
  category_id: 'navigation-categories',
  is_published: true,
  display_order: 1,
  sidebar_title: 'Categories' as string | null,
  icon: 'hugeicons:folder-library' as string | null,
  created_at: '2026-04-01T00:00:00Z',
  updated_at: '2026-04-01T00:00:00Z',
  content: bn([
    p('Categories group related articles together. They appear in the sidebar and on the home page grid. Each category belongs to a folder and can optionally have a parent category (subcategory).'),

    h2('Category structure'),
    codeBlock(
      `// src/data/categories/my-category.ts
export const myCategory = {
  id: 'my-category',          // unique identifier — used in article.category_id
  name: 'My Category',        // display name in sidebar and home page
  description: 'What this category covers.',  // shown on home page card
  icon: 'hugeicons:star',     // icon shown in sidebar and home page
  display_order: 5,           // lower = higher in the list
  folder_id: 'docs',          // which folder this category belongs to
  parent_category_id: null,   // null = top-level, or set to a parent category id
};`,
      'typescript'
    ),

    h2('Registering a category'),
    p('After creating the file, import it in src/data/index.ts:'),
    codeBlock(
      `import { myCategory } from './categories/my-category';

export const categories = [
  // ... existing categories
  myCategory,
];`,
      'typescript'
    ),
    callout('warning', 'A category with no articles assigned to it will not appear in the sidebar. It will still appear on the home page grid if show_categories is true in config.'),

    h2('Assigning articles to a category'),
    p('Set category_id on each article to match the category\'s id:'),
    codeBlock(
      `export const myArticle = {
  id: 'my-article',
  category_id: 'my-category',  // must match the category id exactly
  // ...
};`,
      'typescript'
    ),

    h2('Category icons'),
    p('Icons use the Hugeicons set. Browse at hugeicons.com and use the format hugeicons:icon-name. Icons appear in the sidebar next to the category name and on the home page category cards.'),
    codeBlock(
      `icon: 'hugeicons:rocket-01',      // getting started
icon: 'hugeicons:code',            // API / developer
icon: 'hugeicons:book-open-01',    // guides / docs
icon: 'hugeicons:settings-01',     // configuration
icon: 'hugeicons:shield-key',      // security / auth
icon: 'hugeicons:database-02',     // data / storage
icon: 'hugeicons:paint-board',     // design / themes`,
      'typescript'
    ),

    h2('Ordering'),
    p('Categories are sorted by display_order (ascending). Set lower numbers for categories you want to appear first. Articles within a category are also sorted by their own display_order.'),

    accordion('What happens if two categories have the same display_order?', 'They are sorted alphabetically by name as a tiebreaker.'),
    accordion('Can I hide a category without deleting it?', 'The simplest way is to set is_published: false on all articles in the category — the category will appear empty and be hidden from the sidebar. Alternatively, remove the category from the categories array in index.ts.'),
    expandable('Can I change a category id after articles are assigned to it?', 'Yes, but you must update category_id on every article that references the old id. The id is not stored in a database — it\'s just a string match between the category and its articles.'),
  ]),
};
