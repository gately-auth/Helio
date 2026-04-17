import { bn, h2, h3, p, bullet, codeBlock, callout, accordion } from '../../blocks';

export const sidebarStylesArticle = {
  id: 'sidebar-styles',
  title: 'Sidebar Styles',
  slug: 'sidebar-styles',
  excerpt: 'A detailed guide to all 9 built-in sidebar styles in Helio — when to use each one and how to switch between them.',
  category_id: 'themes',
  is_published: true,
  display_order: 4,
  sidebar_title: 'Sidebar Styles' as string | null,
  icon: 'hugeicons:paint-board' as string | null,
  created_at: '2026-04-01T00:00:00Z',
  updated_at: '2026-04-01T00:00:00Z',
  content: bn([
    p('Helio ships with 9 sidebar styles. Switching between them takes one line in config.ts — no CSS knowledge required.'),
    codeBlock(`sidebar_style: 'default',  // change this to any style below`, 'typescript'),

    h2('Available styles'),

    accordion('default', 'The standard sidebar. Categories are shown as collapsible groups with icons. The active article has a subtle background fill using your primary color. Best for most documentation sites.'),
    accordion('minimal', 'No icons, tighter spacing, and a lower-contrast active state. Puts maximum focus on the content. Best for text-heavy documentation where the sidebar should feel secondary.'),
    accordion('compact', 'Reduced padding and smaller font size. Fits more items in the sidebar without scrolling. Best for large documentation sets with many categories and articles.'),
    accordion('cards', 'Each category is displayed as a card with its icon, name, and description. Articles within a category are shown as a list below the card. Best for help centers where categories are the primary navigation unit.'),
    accordion('modern', 'Pill-shaped active state with a background fill. Smooth hover transitions. Feels like a native macOS or iOS sidebar. Best for product documentation targeting a technical audience.'),
    accordion('floating', 'The sidebar appears to float with a subtle shadow and rounded corners. Creates visual separation between the sidebar and the content area. Best for sites with a light background.'),
    accordion('bordered', 'A left border accent on the active item using your primary color. Clean and structured. Best for enterprise or B2B documentation where a professional appearance is important.'),
    accordion('gradient', 'Subtle gradient accents on active items and category headers using your primary color. Adds visual interest without being distracting. Best for consumer-facing help centers.'),
    accordion('accordion', 'Categories collapse and expand. Only the active category is open by default. Best when you have many categories (10+) and want to reduce visual noise in the sidebar.'),

    h2('Switching styles'),
    p('Change the sidebar_style value in src/data/config.ts and save. The dev server will hot-reload and you will see the new style immediately.'),
    codeBlock(
      `export const helpCenterConfig = {\n  sidebar_style: 'modern',  // try: default, minimal, compact, cards, modern, floating, bordered, gradient, accordion\n};`,
      'typescript'
    ),

    h2('Customizing a style'),
    p('Each sidebar style is implemented as a variant in src/components/HelpCenterSidebar.tsx. To customize a style, find the relevant className strings for that variant and update them.'),
    callout('tips', 'The easiest way to customize is to start with the style closest to what you want, then override specific classes. Use the browser DevTools to inspect the sidebar elements and identify which classes to change.'),

    h2('Premium sidebar styles'),
    p('Additional sidebar styles are available for Gately hosted customers, including styles optimized for API reference documentation, changelog pages, and multi-product portals. See helio.usegately.com/pricing for details.'),
  ]),
};
