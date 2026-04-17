import { bn, h2, p, bullet, codeBlock, callout, divider, quote, accordion } from '../../blocks';

export const dividerQuoteArticle = {
  id: 'divider-quote',
  title: 'Divider & Quote',
  slug: 'divider-quote',
  excerpt: 'Simple utility blocks — horizontal dividers for visual separation and blockquotes for highlighting key statements.',
  category_id: 'components',
  is_published: true,
  display_order: 10,
  sidebar_title: 'Divider & Quote' as string | null,
  icon: 'hugeicons:horizontal-resize' as string | null,
  created_at: '2026-04-01T00:00:00Z',
  updated_at: '2026-04-01T00:00:00Z',
  content: bn([
    h2('Divider'),
    p('The Divider block renders a horizontal rule. Use it to visually separate major sections within an article when a heading would feel too heavy.'),
    divider(),
    p('The line above is a live divider example.'),

    h2('Divider usage'),
    codeBlock(
      `import { bn, divider } from '../../blocks';

content: bn([
  p('End of section one.'),
  divider(),
  p('Start of section two.'),
])`,
      'typescript'
    ),

    h2('Quote'),
    p('The Quote block renders a blockquote with a left border in your primary color. Use it to highlight key statements, pull quotes, or important principles.'),
    quote('Documentation is a love letter that you write to your future self.'),

    h2('Quote usage'),
    codeBlock(
      `import { bn, quote } from '../../blocks';

content: bn([
  quote('The best documentation is the one that answers the question before the reader thinks to ask it.'),
])`,
      'typescript'
    ),

    h2('When to use each'),
    bullet('Divider — between major topic shifts within a long article where a heading would feel too formal'),
    bullet('Quote — for key principles, memorable statements, or important callouts that deserve visual emphasis'),
    callout('note', 'Use dividers and quotes sparingly. Overuse reduces their visual impact. If you find yourself adding many dividers, consider splitting the article into multiple shorter articles instead.'),

    accordion('Can I change the quote border color?', 'The quote border uses your primary_color from config.ts automatically. It updates whenever you change your brand color.'),
  ]),
};
