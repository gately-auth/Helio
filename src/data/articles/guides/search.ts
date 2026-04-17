import { bn, h2, p, bullet, codeBlock, callout, expandable } from '../../blocks';

export const searchArticle = {
  id: 'search-guide',
  title: 'Search',
  slug: 'search-guide',
  excerpt: 'How full-text search works in Helio — the search index, keyboard shortcut, and customization options.',
  category_id: 'guides',
  is_published: true,
  display_order: 6,
  sidebar_title: 'Search' as string | null,
  icon: 'hugeicons:search-02' as string | null,
  created_at: '2026-04-01T00:00:00Z',
  updated_at: '2026-04-01T00:00:00Z',
  content: bn([
    p('Helio includes a built-in full-text search that works entirely in the browser — no search service, no API key, and no external dependency required.'),

    h2('How it works'),
    p('When the page loads, Helio builds a search index in memory from all published articles. The index includes each article\'s title, excerpt, and content. When a user types a query, the index is searched client-side and results are ranked by relevance.'),
    p('Because the index is built from the same data that renders the page, search results are always in sync with your content — no re-indexing step required.'),

    h2('Opening search'),
    bullet('Press Cmd+K on macOS or Ctrl+K on Windows and Linux'),
    bullet('Click the search bar in the header'),
    bullet('Click the search bar in the home page hero section'),
    p('The search modal opens with an input field. Start typing to see results immediately.'),

    h2('Enabling and disabling search'),
    p('Search is enabled by default. To hide the search bar from the UI, set show_search to false in config.ts:'),
    codeBlock(`show_search: false,`, 'typescript'),
    callout('note', 'Setting show_search to false hides the search bar from the header and home page, but the Cmd+K shortcut still works. To fully disable search, you would need to remove the SearchModal component from the layout.'),

    h2('What gets indexed'),
    p('The search index includes all articles where is_published is true. For each article, the following fields are indexed:'),
    bullet('title — highest weight'),
    bullet('excerpt — medium weight'),
    bullet('content — lower weight (full text)'),
    p('Categories and folder names are not indexed directly, but articles are tagged with their category so results can show the category name.'),

    h2('Search result ranking'),
    p('Results are ranked by a combination of:'),
    bullet('Exact match in title — highest score'),
    bullet('Partial match in title'),
    bullet('Match in excerpt'),
    bullet('Match in content body'),
    p('The top 8 results are shown. Results include the article title, excerpt, and category name.'),

    h2('Ask AI panel'),
    p('In addition to keyword search, Helio includes an AI-powered search panel. Enable it in config.ts:'),
    codeBlock(`ai_answer_enabled: true,`, 'typescript'),
    p('The AI panel uses the same local search index but generates a natural language summary of the top results. No API key or external service is required — it runs entirely in the browser.'),
    callout('info', 'The AI panel is best for conversational queries like "how do I add a category?" rather than keyword searches. For exact term lookups, the standard search is faster.'),

    expandable('Can I connect an external search service like Algolia?', 'Yes. The SearchModal component in src/components/SearchModal.tsx handles all search logic. You can replace the local search implementation with an Algolia, Typesense, or MeiliSearch client by updating the search function in that component.'),
    expandable('Why are some articles not appearing in search results?', 'Check that is_published is set to true on the article and that the article is registered in src/data/index.ts. Unpublished articles are excluded from the search index.'),
  ]),
};
