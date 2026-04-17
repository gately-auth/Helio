import { bn, h2, p, bullet, codeBlock, callout, step, accordion, tabs } from '../../blocks';

export const sidebarCustomizationArticle = {
  id: 'sidebar-customization',
  title: 'Customizing the Sidebar',
  slug: 'sidebar-customization',
  excerpt: 'How to customize sidebar width, add custom links, change the active style, and control collapse behaviour.',
  category_id: 'navigation-sidebar',
  is_published: true,
  display_order: 2,
  sidebar_title: 'Customization' as string | null,
  icon: 'hugeicons:paint-brush-02' as string | null,
  created_at: '2026-04-01T00:00:00Z',
  updated_at: '2026-04-01T00:00:00Z',
  content: bn([
    p('The sidebar is highly configurable — from the style preset in config.ts to custom links, width overrides, and component-level changes.'),

    h2('Changing the sidebar style'),
    p('The quickest customization is switching the sidebar_style in src/data/config.ts:'),
    codeBlock(
      `export const helpCenterConfig = {
  sidebar_style: 'modern',
  // Options: default | minimal | compact | cards | modern
  //          floating | bordered | gradient | accordion
};`,
      'typescript'
    ),
    p('Each style changes the visual treatment of category headers, active states, and article links. See the Sidebar Styles article for a full breakdown of each option.'),

    h2('Adding custom links'),
    p('You can add a list of custom links that appear at the bottom of the sidebar. These are useful for linking to external resources, your main website, or a changelog.'),
    p('Pass them via the config object:'),
    codeBlock(
      `export const helpCenterConfig = {
  sidebar_links: [
    { label: 'GitHub', url: 'https://github.com/kayodeDcreative/Helio-by-Gately', icon: 'hugeicons:github' },
    { label: 'Changelog', url: 'https://helio.usegately.com/changelog', icon: 'hugeicons:clock-rewind' },
    { label: 'Status', url: 'https://status.usegately.com', icon: 'hugeicons:checkmark-circle-01' },
  ],
};`,
      'typescript'
    ),
    callout('info', 'Custom links appear below all categories, separated by a subtle divider. They use the same text style as article links.'),

    h2('Controlling default collapse state'),
    p('By default, all categories are expanded when the page loads. To start with all categories collapsed (except the active one), you can modify the initial state in HelpCenterSidebar.tsx:'),
    codeBlock(
      `// In HelpCenterSidebar.tsx — change the initial collapsedCategories state
const [collapsedCategories, setCollapsedCategories] = useState<Set<string>>(
  () => new Set(categories.map(c => c.id))  // start all collapsed
);`,
      'typescript'
    ),
    callout('note', 'The active category is always expanded regardless of the initial state — the sidebar automatically expands the category containing the current article.'),

    h2('Changing sidebar width'),
    p('The sidebar is w-64 (256px) by default. To change it, update the width in two places:'),
    step(1, 'HelpCenterSidebar.tsx', 'Change w-full lg:w-64 on the aside element to your desired width, e.g. lg:w-72 for 288px.'),
    step(2, 'ArticlePageWrapper.tsx and HelpCenterHome.tsx', 'Update the sidebar wrapper div width to match — look for the hidden lg:block wrapper around the HelpCenterSidebar component.'),

    h2('Hiding the sidebar on specific pages'),
    p('To hide the sidebar on a specific Astro page, pass an empty categories array to the layout component. The sidebar renders nothing when there are no categories to show.'),

    accordion('Can I add a search box inside the sidebar?', 'Not by default, but you can add one by modifying HelpCenterSidebar.tsx. Add an input element above the category list and filter the displayed categories and articles based on the input value.'),
    accordion('Can I pin specific articles to the top of the sidebar?', 'Yes — set display_order: 0 (or a negative number) on the articles you want to appear first within their category.'),
    accordion('Can I show article counts next to category names?', 'The sidebar already supports this via the getArticleCount prop. It\'s passed from the page wrapper and displayed as a small badge next to the category name in some sidebar styles.'),
  ]),
};
