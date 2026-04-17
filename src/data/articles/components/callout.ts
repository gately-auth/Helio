import { bn, h2, p, bullet, codeBlock, callout, tabs, accordion } from '../../blocks';

export const calloutArticle = {
  id: 'callout-block',
  title: 'Callout',
  slug: 'callout-block',
  excerpt: 'Draw attention to important information with 7 callout variants — info, tips, warning, error, success, check, and note.',
  category_id: 'components',
  is_published: true,
  display_order: 2,
  sidebar_title: 'Callout' as string | null,
  icon: 'hugeicons:alert-circle' as string | null,
  created_at: '2026-04-01T00:00:00Z',
  updated_at: '2026-04-01T00:00:00Z',
  content: bn([
    p('Callouts draw attention to important information. They have a colored border, background, and icon that varies by type. Use them sparingly — too many callouts on one page reduces their impact.'),

    h2('Live examples'),
    callout('info', 'info — General information, context, or background knowledge the reader should be aware of.'),
    callout('tips', 'tips — Helpful hints, shortcuts, and best practices that make the reader\'s life easier.'),
    callout('warning', 'warning — Something that could go wrong or needs careful attention before proceeding.'),
    callout('error', 'error — Destructive actions, breaking changes, or critical errors that must not be ignored.'),
    callout('success', 'success — Confirmation that something worked or a positive outcome to highlight.'),
    callout('check', 'check — Checklists, requirements, or completed steps in a process.'),
    callout('note', 'note — Neutral side notes and supplementary information that is useful but not critical.'),

    h2('Usage'),
    codeBlock(
      `import { bn, callout } from '../../blocks';

content: bn([
  callout('info', 'This feature requires Node.js 18 or later.'),
  callout('warning', 'This action cannot be undone.'),
  callout('tips', 'You can skip this step if you already have an API key.'),
])`,
      'typescript'
    ),

    h2('When to use each variant'),
    tabs([
      { label: 'info', body: 'Use for context the reader needs but might not know. "This endpoint requires authentication." "This feature is only available on Pro plans."' },
      { label: 'warning', body: 'Use when something could break or cause data loss. "Changing this setting will log out all active sessions." "This will permanently delete your data."' },
      { label: 'tips', body: 'Use for shortcuts and best practices. "You can use the Cmd+K shortcut to open search from anywhere." "Set display_order to 0 to pin an article to the top."' },
      { label: 'error', body: 'Use for breaking changes, deprecated features, or critical errors. "This API endpoint was removed in v2.0." "Do not commit your API key to version control."' },
    ]),

    h2('Signature'),
    codeBlock(
      `callout(
  type: 'info' | 'tips' | 'warning' | 'error' | 'success' | 'check' | 'note',
  text: string
)`,
      'typescript'
    ),

    accordion('Can I put rich content inside a callout?', 'The callout block accepts a plain string. For rich content (code, links, lists), use a regular paragraph or a different block type before or after the callout.'),
    accordion('Can I change the callout colors?', 'Yes — the colors are defined in CALLOUT_STYLES in src/components/help-center/viewer-block-specs.tsx. Update the border, bg, darkBorder, and darkBg values for any variant.'),
  ]),
};
