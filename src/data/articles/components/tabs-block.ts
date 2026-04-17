import { bn, h2, p, bullet, codeBlock, callout, tabs, accordion } from '../../blocks';

export const tabsBlockArticle = {
  id: 'tabs-block',
  title: 'Tabs',
  slug: 'tabs-block',
  excerpt: 'Show the same content in multiple contexts — different languages, platforms, or configurations — without repeating yourself.',
  category_id: 'components',
  is_published: true,
  display_order: 4,
  sidebar_title: 'Tabs' as string | null,
  icon: 'hugeicons:layout-02' as string | null,
  created_at: '2026-04-01T00:00:00Z',
  updated_at: '2026-04-01T00:00:00Z',
  content: bn([
    p('The Tabs block lets you present the same information in multiple contexts using a tabbed interface. Readers click a tab to switch between variants. Use it when the same concept has different implementations depending on the reader\'s environment.'),

    h2('Live example'),
    tabs([
      { label: 'macOS', body: 'Install Homebrew first, then run: brew install node. This installs the latest LTS version of Node.js.' },
      { label: 'Windows', body: 'Download the installer from nodejs.org and run it. Choose the LTS version. The installer adds node and npm to your PATH automatically.' },
      { label: 'Linux', body: 'Use your package manager: sudo apt install nodejs npm (Ubuntu/Debian) or sudo dnf install nodejs (Fedora). For the latest version, use nvm.' },
    ]),

    h2('Usage'),
    codeBlock(
      `import { bn, tabs } from '../../blocks';

content: bn([
  tabs([
    { label: 'npm',  body: 'npm install @helio/sdk' },
    { label: 'yarn', body: 'yarn add @helio/sdk' },
    { label: 'pnpm', body: 'pnpm add @helio/sdk' },
  ]),
])`,
      'typescript'
    ),

    h2('Signature'),
    codeBlock(
      `tabs(
  tabList: Array<{
    label: string,  // tab button label
    body: string    // content shown when this tab is active (plain text)
  }>
)

// Supports 2, 3, or 4 tabs`,
      'typescript'
    ),

    h2('When to use tabs'),
    bullet('Package manager variants — npm, yarn, pnpm'),
    bullet('Operating system differences — macOS, Windows, Linux'),
    bullet('Language examples — TypeScript, Python, Go, Ruby'),
    bullet('Framework variants — React, Vue, Svelte'),
    bullet('Plan differences — Free, Pro, Enterprise'),
    callout('tips', 'For code-specific tabs with syntax highlighting, use the Code Group block instead. Tabs are for plain text content — Code Group is for code.'),

    accordion('Can I have more than 4 tabs?', 'No — the Tabs block supports a maximum of 4 tabs. If you need more, consider splitting the content into separate sections with headings, or using multiple Tabs blocks.'),
    accordion('Can I put code inside a tab?', 'The tab body is plain text. For code with syntax highlighting, use the Code Group block instead.'),
  ]),
};
