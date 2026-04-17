import { bn, h2, h3, p, bullet, codeBlock, callout, step, accordion, expandable } from '../../blocks';

export const subcategoriesArticle = {
  id: 'subcategories',
  title: 'Subcategories',
  slug: 'subcategories',
  excerpt: 'How to nest categories inside parent categories to create a multi-level sidebar hierarchy.',
  category_id: 'navigation-categories',
  is_published: true,
  display_order: 2,
  sidebar_title: 'Subcategories' as string | null,
  icon: 'hugeicons:hierarchy' as string | null,
  created_at: '2026-04-01T00:00:00Z',
  updated_at: '2026-04-01T00:00:00Z',
  content: bn([
    p('Subcategories let you nest categories inside a parent category, creating a two-level hierarchy in the sidebar. This is useful for large documentation sets where a single category would have too many articles to scan easily.'),

    h2('How subcategories work'),
    p('A subcategory is just a regular category with parent_category_id set to the id of its parent. The sidebar renders subcategories indented under their parent, with a vertical guide line connecting them.'),
    codeBlock(
      `// Parent category
export const integrationsCategory = {
  id: 'integrations',
  name: 'Integrations',
  description: 'Connect your product with third-party tools.',
  icon: 'hugeicons:plug-socket',
  display_order: 4,
  folder_id: 'docs',
  parent_category_id: null,   // top-level
};

// Subcategory — nested under 'integrations'
export const paymentIntegrationsCategory = {
  id: 'payment-integrations',
  name: 'Payments',
  description: 'Stripe, Paddle, and other payment providers.',
  icon: 'hugeicons:credit-card',
  display_order: 1,
  folder_id: 'docs',
  parent_category_id: 'integrations',  // nested under integrations
};

// Another subcategory
export const authIntegrationsCategory = {
  id: 'auth-integrations',
  name: 'Authentication',
  description: 'OAuth, SSO, and identity providers.',
  icon: 'hugeicons:shield-key',
  display_order: 2,
  folder_id: 'docs',
  parent_category_id: 'integrations',  // also nested under integrations
};`,
      'typescript'
    ),

    h2('Registering subcategories'),
    p('Import and register all categories — parent and subcategories — in src/data/index.ts:'),
    codeBlock(
      `import { integrationsCategory } from './categories/integrations';
import { paymentIntegrationsCategory } from './categories/payment-integrations';
import { authIntegrationsCategory } from './categories/auth-integrations';

export const categories = [
  // ... other categories
  integrationsCategory,
  paymentIntegrationsCategory,
  authIntegrationsCategory,
];`,
      'typescript'
    ),
    callout('info', 'The order in the categories array does not matter for rendering — the sidebar uses display_order to sort both parent categories and their subcategories independently.'),

    h2('Assigning articles to subcategories'),
    p('Articles are assigned to subcategories exactly the same way as top-level categories — set category_id to the subcategory\'s id:'),
    codeBlock(
      `export const stripeArticle = {
  id: 'stripe',
  title: 'Stripe',
  slug: 'stripe',
  category_id: 'payment-integrations',  // subcategory id
  // ...
};`,
      'typescript'
    ),

    h2('Sidebar rendering'),
    p('In the sidebar, subcategories appear indented under their parent with a vertical guide line. The parent category header is collapsible — clicking it expands or collapses all its subcategories and their articles.'),
    p('The visual hierarchy looks like this:'),
    codeBlock(
      `Integrations                    ← parent category header
  ├── Payments                    ← subcategory header
  │   ├── Stripe                  ← article
  │   ├── Paddle                  ← article
  │   └── Lemon Squeezy           ← article
  └── Authentication              ← subcategory header
      ├── OAuth Setup             ← article
      └── SSO Configuration       ← article`,
      'bash'
    ),

    h2('Nesting depth'),
    callout('warning', 'Helio supports one level of nesting — subcategories inside a parent. Sub-subcategories (three levels deep) are not supported and will not render correctly.'),
    p('If you need more than two levels, consider splitting your content into separate folders instead.'),

    accordion('Can a subcategory have its own icon?', 'Yes — each subcategory has its own icon field. The icon appears in the sidebar next to the subcategory name.'),
    accordion('Can I move a subcategory to a different parent?', 'Yes — change parent_category_id to the new parent\'s id. The subcategory will appear under the new parent immediately.'),
    accordion('What happens if the parent category has no articles of its own?', 'That\'s fine and common. Parent categories often act as section headers with no articles directly assigned — all articles live in the subcategories. The parent header still renders and is collapsible.'),
    expandable('Can subcategories belong to different folders than their parent?', 'Technically yes, but it is not recommended. The folder_id on a subcategory should match its parent\'s folder_id to avoid confusing URL structures.'),
  ]),
};
