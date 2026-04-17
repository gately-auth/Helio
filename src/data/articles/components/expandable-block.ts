import { bn, h2, p, bullet, codeBlock, callout, expandable, accordion } from '../../blocks';

export const expandableBlockArticle = {
  id: 'expandable-block',
  title: 'Expandable',
  slug: 'expandable-block',
  excerpt: 'Inline expandable sections for optional detail, nested properties, and supplementary content that would clutter the main flow.',
  category_id: 'components',
  is_published: true,
  display_order: 7,
  sidebar_title: 'Expandable' as string | null,
  icon: 'hugeicons:arrow-expand-02' as string | null,
  created_at: '2026-04-01T00:00:00Z',
  updated_at: '2026-04-01T00:00:00Z',
  content: bn([
    p('The Expandable block is a lightweight inline toggle. It sits in the flow of content with a subtle arrow and label. Readers click it to reveal additional detail without leaving the page. Use it for optional properties, advanced options, and supplementary notes.'),

    h2('Live example'),
    expandable('Show advanced configuration options', 'You can pass a custom fetch function to override the default HTTP client. This is useful for adding request interceptors, custom headers, or routing requests through a proxy. Pass it as the httpClient option when initialising the SDK.'),
    expandable('What happens if the request times out?', 'The SDK retries the request up to 3 times with exponential backoff. After 3 failures, it throws a TimeoutError. You can configure the timeout and retry count in the client options.'),

    h2('Usage'),
    codeBlock(
      `import { bn, expandable } from '../../blocks';

content: bn([
  expandable(
    'Show optional parameters',
    'timeout: number — request timeout in milliseconds (default: 10000). retries: number — number of retry attempts (default: 3).'
  ),
])`,
      'typescript'
    ),

    h2('Signature'),
    codeBlock(
      `expandable(
  title: string,  // the clickable label shown when collapsed
  body: string    // the content revealed when expanded (plain text)
)`,
      'typescript'
    ),

    h2('Expandable vs Accordion'),
    bullet('Expandable — subtle, inline, left-bordered. Best for optional detail within a content flow.'),
    bullet('Accordion — prominent, standalone, full-width. Best for FAQs and distinct question/answer pairs.'),
    callout('tips', 'Use Expandable for "Show more" patterns within a list of properties or parameters. Use Accordion for standalone FAQ sections at the end of an article.'),

    accordion('Can I nest expandables?', 'Not directly — the body is plain text. For nested expandable content, consider using a separate article and linking to it.'),
  ]),
};
