import { bn, h2, p, bullet, codeBlock, callout, step, tabs, accordion, codeGroup } from '../../blocks';

export const mdxSupportArticle = {
  id: 'mdx-support',
  title: 'Markdown & MDX',
  slug: 'mdx-support',
  excerpt: 'How to write articles in Markdown and MDX — syntax, frontmatter, embedded components, and when to use MDX over TypeScript blocks.',
  category_id: 'getting-started',
  is_published: true,
  display_order: 7,
  sidebar_title: 'Markdown & MDX' as string | null,
  icon: 'hugeicons:markdown-01' as string | null,
  created_at: '2026-04-01T00:00:00Z',
  updated_at: '2026-04-01T00:00:00Z',
  content: bn([
    p('Helio is built on Astro, which has first-class support for Markdown (.md) and MDX (.mdx). MDX is Markdown with embedded React components — you get the simplicity of prose writing with the power of interactive blocks wherever you need them.'),

    h2('Why MDX with Helio?'),
    p('The default content format in Helio is TypeScript block builders — great for developers who want autocomplete and type safety. But MDX is a better fit when:'),
    bullet('Your content team writes in Markdown and is not comfortable with TypeScript'),
    bullet('You are migrating from Docusaurus, GitBook, Mintlify, or Notion'),
    bullet('You want to write long-form prose without function call syntax'),
    bullet('You are importing content from a Git-based CMS like Contentlayer or Velite'),
    callout('info', 'MDX and TypeScript blocks can coexist in the same project. Use whichever format makes sense for each article.'),

    h2('Setting up MDX'),
    step(1, 'Install the MDX integration', 'Add @astrojs/mdx to your project.', {
      code: { language: 'bash', code: 'npm install @astrojs/mdx' },
    }),
    step(2, 'Add it to astro.config.mjs', 'Register the integration alongside React and Tailwind.', {
      code: { language: 'js', code: `import mdx from '@astrojs/mdx';

export default defineConfig({
  integrations: [
    react(),
    tailwind(),
    mdx(),   // add this
  ],
});` },
    }),
    step(3, 'Create your first MDX file', 'Add a .mdx file to src/content/ or src/pages/.', {
      code: { language: 'bash', code: 'src/content/docs/my-article.mdx' },
    }),

    h2('MDX frontmatter'),
    p('MDX files use YAML frontmatter to define article metadata — the same fields as TypeScript article objects:'),
    codeBlock(
`---
title: Getting Started with the API
slug: api-getting-started
excerpt: Make your first API request in under 5 minutes.
category_id: api-reference
display_order: 1
is_published: true
sidebar_title: null
icon: null
created_at: 2026-01-01T00:00:00Z
updated_at: 2026-01-01T00:00:00Z
---

# Getting Started

Your article content starts here.`,
      'mdx'
    ),

    h2('Writing Markdown'),
    p('Standard Markdown syntax works in all .md and .mdx files:'),
    codeBlock(
`# Heading 1
## Heading 2
### Heading 3

Regular paragraph text. **Bold**, *italic*, \`inline code\`.

- Bullet item
- Another item
  - Nested item

1. Numbered item
2. Another item

> Blockquote text

[Link text](https://example.com)

![Alt text](/images/screenshot.png)

\`\`\`typescript
const greeting = 'Hello, world!';
console.log(greeting);
\`\`\``,
      'markdown'
    ),

    h2('Embedding Helio components in MDX'),
    p('In .mdx files you can import and use any React component — including Helio\'s block components:'),
    codeBlock(
`---
title: My Article
---

import { Callout } from '@/components/ui/callout';
import { Steps, Step } from '@/components/ui/steps';
import { CodeGroup } from '@/components/ui/code-group';

## Installation

<Callout type="info">
  You need Node.js 18 or later before proceeding.
</Callout>

<Steps>
  <Step number={1} title="Clone the repo">
    Run the command below in your terminal.
  </Step>
  <Step number={2} title="Install dependencies">
    \`\`\`bash
    npm install
    \`\`\`
  </Step>
</Steps>

<CodeGroup>
  \`\`\`typescript TypeScript
  const client = new Client({ apiKey });
  \`\`\`
  \`\`\`python Python
  client = Client(api_key=api_key)
  \`\`\`
</CodeGroup>`,
      'mdx'
    ),

    h2('MDX vs TypeScript blocks — comparison'),
    tabs([
      {
        label: 'MDX',
        body: 'Pros: Familiar Markdown syntax. Easy for non-developers. Works with Git-based CMS tools. Great for long-form prose. Cons: Requires @astrojs/mdx setup. Component imports can be verbose. No TypeScript autocomplete for article fields.',
      },
      {
        label: 'TypeScript blocks',
        body: 'Pros: Full TypeScript autocomplete. All fields are type-checked. No extra setup. Works with the existing data layer. Cons: Requires TypeScript knowledge. Function call syntax feels less natural for prose writing.',
      },
    ]),

    h2('GitHub Flavored Markdown (GFM)'),
    p('Helio supports GFM via remark-gfm, which adds:'),
    bullet('Tables'),
    bullet('Strikethrough (~~text~~)'),
    bullet('Task lists (- [ ] item)'),
    bullet('Autolinks (URLs become clickable automatically)'),
    bullet('Footnotes'),
    codeBlock(
`| Column 1 | Column 2 | Column 3 |
|----------|----------|----------|
| Cell 1   | Cell 2   | Cell 3   |
| Cell 4   | Cell 5   | Cell 6   |

- [x] Completed task
- [ ] Pending task

~~Strikethrough text~~`,
      'markdown'
    ),

    accordion('Can I use MDX and TypeScript blocks in the same article?', 'Not directly — an article uses one format. But you can have some articles as .mdx files and others as TypeScript files in the same project.'),
    accordion('Does MDX work with the existing search index?', 'Yes — as long as the MDX article is registered in src/data/index.ts with the same structure as TypeScript articles, it will be indexed by the client-side search.'),
    accordion('Can I import data from a CMS into MDX?', 'Yes — Astro supports fetching data at build time in MDX files using getStaticPaths and similar patterns. You can pull content from Contentful, Sanity, or any API and render it in MDX.'),
  ]),
};
