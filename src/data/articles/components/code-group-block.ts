import { bn, h2, p, bullet, codeBlock, callout, codeGroup, accordion } from '../../blocks';

export const codeGroupBlockArticle = {
  id: 'code-group-block',
  title: 'Code Group',
  slug: 'code-group-block',
  excerpt: 'Multi-tab code blocks with syntax highlighting, language labels, and a copy button — perfect for SDK examples in multiple languages.',
  category_id: 'components',
  is_published: true,
  display_order: 6,
  sidebar_title: 'Code Group' as string | null,
  icon: 'hugeicons:code-folder' as string | null,
  created_at: '2026-04-01T00:00:00Z',
  updated_at: '2026-04-01T00:00:00Z',
  content: bn([
    p('The Code Group block renders a tabbed code block with syntax highlighting. Each tab shows the same snippet in a different language or framework. A copy button lets readers copy the active tab\'s code with one click.'),

    h2('Live example'),
    codeGroup([
      { label: 'TypeScript', language: 'typescript', code: `import { HelioClient } from '@helio/sdk';

const client = new HelioClient({
  apiKey: process.env.HELIO_API_KEY,
});

const articles = await client.articles.list();` },
      { label: 'Python', language: 'python', code: `from helio import HelioClient

client = HelioClient(api_key=os.environ["HELIO_API_KEY"])

articles = client.articles.list()` },
      { label: 'cURL', language: 'bash', code: `curl https://api.helio.dev/v1/articles \\
  -H "Authorization: Bearer $HELIO_API_KEY"` },
    ]),

    h2('Usage'),
    codeBlock(
      `import { bn, codeGroup } from '../../blocks';

content: bn([
  codeGroup([
    {
      label: 'TypeScript',
      language: 'typescript',
      code: 'const client = new Client({ apiKey });',
    },
    {
      label: 'Python',
      language: 'python',
      code: 'client = Client(api_key=api_key)',
    },
    {
      label: 'cURL',
      language: 'bash',
      code: 'curl https://api.example.com -H "Authorization: Bearer $KEY"',
    },
  ]),
])`,
      'typescript'
    ),

    h2('Signature'),
    codeBlock(
      `codeGroup(
  tabList: Array<{
    label: string,     // tab button label — e.g. 'TypeScript', 'Python'
    language: string,  // syntax highlighting language — e.g. 'typescript', 'bash'
    code: string,      // the code content
  }>
)`,
      'typescript'
    ),

    h2('Supported languages'),
    bullet('typescript / javascript'),
    bullet('python'),
    bullet('bash / shell'),
    bullet('json'),
    bullet('sql'),
    bullet('go'),
    bullet('ruby'),
    bullet('php'),
    bullet('java'),
    bullet('css / html'),
    callout('info', 'Language names are passed to the syntax highlighter. Use lowercase names. If a language is not recognised, the code renders without highlighting.'),

    h2('Single code block'),
    p('For a single snippet without tabs, use codeBlock instead:'),
    codeBlock(
      `import { codeBlock } from '../../blocks';

codeBlock('npm install helio', 'bash')`,
      'typescript'
    ),

    accordion('How many tabs can a Code Group have?', 'There is no hard limit. In practice, 2–4 tabs works best. More than 4 can make the tab bar overflow on small screens.'),
    accordion('Can I show line numbers?', 'Not currently. Line numbers are not supported in the Code Group block. For complex code that needs line references, consider adding comments in the code itself.'),
  ]),
};
