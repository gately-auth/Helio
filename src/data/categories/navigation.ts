export const navigationCategory = {
  id: 'navigation',
  name: 'Navigation',
  description: 'Folders, categories, subcategories, and sidebar configuration.',
  icon: 'hugeicons:navigation-03',
  display_order: 2,
  folder_id: 'docs' as string | null,
  parent_category_id: null as string | null,
};

// ── Subcategories ──────────────────────────────────────────────────────────

export const navigationFoldersSubCategory = {
  id: 'navigation-folders',
  name: 'Folders',
  description: 'Top-level navigation sections.',
  icon: 'hugeicons:folder-01',
  display_order: 1,
  folder_id: 'docs' as string | null,
  parent_category_id: 'navigation' as string | null,
};

export const navigationCategoriesSubCategory = {
  id: 'navigation-categories',
  name: 'Categories',
  description: 'Grouping articles into categories and subcategories.',
  icon: 'hugeicons:layers-01',
  display_order: 2,
  folder_id: 'docs' as string | null,
  parent_category_id: 'navigation' as string | null,
};

export const navigationSidebarSubCategory = {
  id: 'navigation-sidebar',
  name: 'Sidebar',
  description: 'Sidebar styles, layout, and customization.',
  icon: 'hugeicons:sidebar-left',
  display_order: 3,
  folder_id: 'docs' as string | null,
  parent_category_id: 'navigation' as string | null,
};
