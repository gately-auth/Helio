import { bn, h2, p, bullet, codeBlock, callout, tabs, accordion, expandable } from '../../blocks';

export const sidebarOverviewArticle = {
  id: 'sidebar-overview',
  title: 'Sidebar Overview',
  slug: 'sidebar-overview',
  excerpt: 'How the Helio sidebar works — structure, scroll behaviour, sticky headers, and mobile drawer.',
  category_id: 'navigation-sidebar',
  is_published: true,
  display_order: 1,
  sidebar_title: 'Overview' as string | null,
  icon: 'hugeicons:sidebar-right' as string | null,
  created_at: '2026-04-01T00:00:00Z',
  updated_at: '2026-04-01T00:00:00Z',
  content: bn([
    p('The Helio sidebar is the primary navigation surface. It shows all categories and articles for the current folder, highlights the active article, and supports collapsing categories to reduce visual noise.'),

    h2('Structure'),
    p('The sidebar is built from three layers:'),
    bullet('Folder nav bar — the horizontal tab bar below the header that switches between folders (Docs, API Reference, Blog)'),
    bullet('Category headers — collapsible section headers with icons, one per top-level category'),
    bullet('Article links — the list of articles under each category, with the active article highlighted'),
    p('Subcategories add a fourth layer — they appear indented under their parent category with a vertical guide line.'),

    h2('Sticky category headers'),
    p('Category headers are sticky — as you scroll down through a long list of articles, the current category header stays pinned at the top of the sidebar so you always know which section you\'re in. When you scroll into the next category, its header takes over.'),

    h2('Collapsing categories'),
    p('Click any category header to collapse or expand it. The collapsed state is stored in component memory — it resets when you navigate to a new page. The active category is always expanded automatically.'),

    h2('Active state'),
    p('The currently viewed article is highlighted in the sidebar using your primary_color. The parent category of the active article is always expanded, even if you had previously collapsed it.'),

    h2('Scroll behaviour'),
    p('The sidebar has its own independent scroll container. It scrolls separately from the article content — so you can scroll to the bottom of a long article without losing your place in the sidebar. The sidebar has pb-24 (96px) bottom padding so the last item is never flush against the bottom of the viewport.'),

    h2('Mobile drawer'),
    p('On mobile and tablet, the sidebar is hidden and replaced with a drawer that opens from the left. The drawer is triggered by the menu button in the header. It contains the full sidebar including the folder nav, categories, and articles.'),
    callout('info', 'The mobile drawer uses the same HelpCenterSidebar component as the desktop sidebar — it\'s the same content, just presented differently.'),

    h2('Sidebar width'),
    p('The sidebar is fixed at 256px (w-64) on desktop. It cannot be resized by the user. If you need a wider sidebar for long category names, you can change the width in HelpCenterSidebar.tsx and ArticlePageWrapper.tsx.'),

    accordion('Why does the sidebar not show on some pages?', 'The sidebar only appears on article pages and the home page. It is hidden on the search results page and any custom pages you add.'),
    accordion('Can I add custom links to the sidebar?', 'Yes — the sidebar supports a links prop that renders a list of external links at the bottom. Pass them via the config or directly to the HelpCenterSidebar component.'),
    expandable('How do I change the sidebar background color?', 'The sidebar uses bg-transparent by default, inheriting the page background. To give it a distinct background, update the aside className in HelpCenterSidebar.tsx — for example, add bg-muted/30 for a subtle tinted background.'),
  ]),
};
