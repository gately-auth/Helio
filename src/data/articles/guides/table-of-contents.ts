import { bn, h2, p, bullet, codeBlock, callout, accordion } from '../../blocks';

export const tableOfContentsArticle = {
  id: 'table-of-contents',
  title: 'Table of Contents',
  slug: 'table-of-contents',
  excerpt: 'How the automatic Table of Contents works in Helio — what gets included, how it scrolls, and how to control it.',
  category_id: 'guides',
  is_published: true,
  display_order: 7,
  sidebar_title: 'Table of Contents' as string | null,
  icon: 'hugeicons:list-view' as string | null,
  created_at: '2026-04-01T00:00:00Z',
  updated_at: '2026-04-01T00:00:00Z',
  content: bn([
    p('Helio automatically generates a Table of Contents (TOC) for every article and displays it in the right sidebar on desktop. It updates as you scroll and highlights the currently visible section.'),

    h2('How it works'),
    p('The TOC is built by scanning the rendered article for h2 and h3 heading elements. It runs after the article content mounts in the browser, so it always reflects the actual rendered output — not the raw source.'),
    p('Each heading becomes a TOC entry with a smooth-scroll anchor link. Clicking an entry scrolls the article to that heading and updates the URL hash.'),

    h2('What gets included'),
    bullet('h2 headings — top-level TOC entries'),
    bullet('h3 headings — indented sub-entries under their parent h2'),
    bullet('h1 headings — not included (used for the article title only)'),
    bullet('h4 and below — not included'),
    callout('tips', 'Keep your h2 headings short and descriptive — they become the TOC labels. Aim for 3–6 words per heading.'),

    h2('Active section highlighting'),
    p('As the reader scrolls, the TOC highlights the heading that is currently in view. This uses an IntersectionObserver that watches each heading element and updates the active TOC entry when a heading enters the top portion of the viewport.'),

    h2('Controlling TOC visibility'),
    p('The TOC is shown by default on all article pages. It is hidden on mobile and tablet — only visible on desktop (lg breakpoint and above). It is also hidden on API reference articles, which use a Code Examples panel in the right sidebar instead.'),
    p('To hide the TOC on a specific article, there is currently no per-article toggle — the TOC renders for all standard articles. To suppress it, you would need to modify ArticlePageWrapper.tsx.'),

    h2('Using headings effectively'),
    p('The TOC is only as useful as your headings. Good heading structure:'),
    codeBlock(
`## Overview              ← h2 — top-level TOC entry
## Prerequisites         ← h2
### Node.js              ← h3 — indented under Prerequisites
### npm or yarn          ← h3
## Installation          ← h2
## Configuration         ← h2
### Environment variables ← h3
### Config file          ← h3`,
      'markdown'
    ),
    callout('note', 'Do not skip heading levels — jumping from h2 to h4 breaks the visual hierarchy and makes the TOC harder to scan.'),

    accordion('Why is my TOC empty?', 'The TOC only includes h2 and h3 headings. If your article uses only h1 or h4+ headings, the TOC will be empty. Use h2() and h3() block helpers, or ## and ### in Markdown.'),
    accordion('Can I add a TOC to the article body?', 'Not as a built-in block. The TOC is rendered in the right sidebar only. For a manual in-article navigation list, use a cardGroup or bullet list with anchor links.'),
  ]),
};
