import { bn, h2, p, bullet, codeBlock, callout, accordion, expandable } from '../../blocks';

export const accordionBlockArticle = {
  id: 'accordion-block',
  title: 'Accordion',
  slug: 'accordion-block',
  excerpt: 'Collapsible sections for FAQs, optional detail, and long reference content that would otherwise clutter the page.',
  category_id: 'components',
  is_published: true,
  display_order: 3,
  sidebar_title: 'Accordion' as string | null,
  icon: 'hugeicons:menu-square' as string | null,
  created_at: '2026-04-01T00:00:00Z',
  updated_at: '2026-04-01T00:00:00Z',
  content: bn([
    p('The Accordion block hides content behind a clickable header. Readers expand it when they need the detail. Use it for FAQs, optional configuration, and reference content that would otherwise make the page feel long.'),

    h2('Live example'),
    accordion('What Node.js version does Helio require?', 'Node.js 18 or later. We recommend using the current LTS release. You can check your version with node --version.'),
    accordion('Can I use Helio without Cloudflare?', 'Yes. Helio works on Vercel, Netlify, and any platform that supports Astro SSR. Cloudflare Pages is the recommended default because of its generous free tier and edge performance.'),
    accordion('Is there a visual editor for content?', 'Not in the open source version. Content is managed as TypeScript files. The hosted Gately version includes a visual dashboard editor.'),

    h2('Usage'),
    codeBlock(
      `import { bn, accordion } from '../../blocks';

content: bn([
  accordion('What is the rate limit?', 'The API allows 1000 requests per minute per API key. Exceeding this returns a 429 response with a Retry-After header.'),
  accordion('How do I reset my API key?', 'Go to Settings → API Keys, find the key, and click Revoke. Then create a new key with the same scopes.'),
])`,
      'typescript'
    ),

    h2('Signature'),
    codeBlock(
      `accordion(
  title: string,   // the clickable header text
  body: string     // the content shown when expanded (plain text)
)`,
      'typescript'
    ),

    h2('Best practices'),
    bullet('Use accordions for FAQs at the end of an article — they keep the page scannable'),
    bullet('Keep accordion titles as questions — "How do I...?" or "What is...?"'),
    bullet('Keep body text concise — if the answer needs code blocks or lists, use a separate article instead'),
    bullet('Group related accordions together — don\'t scatter them throughout the page'),
    callout('tips', 'A group of 4–8 accordions at the end of an article is a great pattern for handling common follow-up questions without cluttering the main content.'),

    expandable('Difference between Accordion and Expandable', 'Accordion is a standalone block with a bold header — best for FAQs and distinct questions. Expandable is an inline block with a subtle toggle — best for showing optional properties or nested detail within a flow of content.'),
  ]),
};
