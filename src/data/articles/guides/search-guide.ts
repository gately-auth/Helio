import { bn, h2, p, bullet, codeBlock, callout, accordion, step } from '../../blocks';

export const searchGuideArticle = {
  id: 'search-guide-features',
  title: 'Search',
  slug: 'search-guide-features',
  excerpt: 'How full-text search works in Helio — the search index, keyboard shortcut, result ranking, and customization.',
  category_id: 'guides',
  is_published: true,
  display_order: 10,
  sidebar_title: 'Search' as string | null,
  icon: 'hugeicons:search-01' as string | null,
  created_at: '2026-04-01T00:00:00Z',
  updated_at: '2026-04-01T00:00:00Z',
  content: bn([
    p('Helio includes full-text client-side search across all published articles. It works entirely in the browser — no search service, no API key, and no external dependency.'),

    h2('Opening search'),
    bullet('Press Cmd+K on macOS'),
    bullet('Press Ctrl+K on Windows and Linux'),
    bullet('Click the search bar in the header'),
    bullet('Click the search bar in the home page hero section'),
    p('The search modal opens instantly. Start typing to see results — there is no submit button.'),

    h2('How the search index works'),
    p('When the page loads, Helio builds a search index in memory from all published articles. The index is built once and reused for every query during the session. It includes:'),
    bullet('Article title — highest weight'),
    bullet('Article excerpt — medium weight'),
    bullet('Article content — lower weight (full text)'),
    p('The index is rebuilt on every page load, so it is always in sync with your content — no re-indexing step required.'),

    h2('Result ranking'),
    p('Results are ranked by a relevance score based on:'),
    bullet('Exact phrase match in title — highest score'),
    bullet('All query words present in title'),
    bullet('Partial word match in title'),
    bullet('Match in excerpt'),
    bullet('Match in content body'),
    p('The top 8 results are shown. Each result displays the article title, excerpt, and category name.'),

    h2('Enabling and disabling search'),
    codeBlock(
`// src/data/config.ts
export const helpCenterConfig = {
  show_search: true,   // set to false to hide the search bar
};`,
      'typescript'
    ),
    callout('note', 'Setting show_search to false hides the search bar from the UI, but the Cmd+K shortcut still works. The search index is always built regardless of this setting.'),

    h2('Writing content that searches well'),
    bullet('Put the most important keywords in the article title'),
    bullet('Write a clear excerpt — it appears in search results and is indexed'),
    bullet('Use the exact terms your readers will search for — not internal jargon'),
    bullet('Avoid vague titles like "Overview" — prefer "API Authentication Overview"'),
    callout('tips', 'Think about what a reader would type to find this article. If you would search "how to add a category", make sure those words appear in the title or excerpt.'),

    h2('Connecting an external search service'),
    p('For large documentation sets (500+ articles), client-side search can become slow. You can replace the local search with Algolia, Typesense, or MeiliSearch:'),
    step(1, 'Install the search client', 'Add the search service SDK to your project.', {
      code: { language: 'bash', code: 'npm install algoliasearch' },
    }),
    step(2, 'Update SearchModal.tsx', 'Replace the local search function with an API call to your search service.', {
      calloutType: 'info',
      calloutText: 'The SearchModal component in src/components/SearchModal.tsx handles all search logic. Replace the search function there — the UI stays the same.',
    }),
    step(3, 'Index your content', 'Push your articles to the search service index on each build.', {
      code: { language: 'bash', code: 'node scripts/index-search.mjs' },
    }),

    accordion('Why are some articles not appearing in search?', 'Check that is_published is true and the article is registered in src/data/index.ts. Unpublished articles are excluded from the search index.'),
    accordion('Can I search across multiple Helio projects?', 'Not with the built-in search — it only indexes the current project. For cross-project search, use an external service like Algolia with a shared index.'),
    accordion('Does search work offline?', 'Yes — the search index is built in memory from the page data. Once the page has loaded, search works without a network connection.'),
  ]),
};
