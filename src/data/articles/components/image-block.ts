import { bn, h2, p, bullet, codeBlock, callout, accordion } from '../../blocks';

export const imageBlockArticle = {
  id: 'image-block',
  title: 'Image',
  slug: 'image-block',
  excerpt: 'Embed images in your articles with optional captions, custom width, and border radius control.',
  category_id: 'components',
  is_published: true,
  display_order: 9,
  sidebar_title: 'Image' as string | null,
  icon: 'hugeicons:image-01' as string | null,
  created_at: '2026-04-01T00:00:00Z',
  updated_at: '2026-04-01T00:00:00Z',
  content: bn([
    p('The Image block embeds an image in your article with a subtle border, optional caption, and configurable border radius. Place images in the public/ folder and reference them by path.'),

    h2('Usage'),
    codeBlock(
      `import { bn, image } from '../../blocks';

content: bn([
  image({
    url: '/screenshots/dashboard.png',
    caption: 'The main dashboard showing all active projects.',
    width: '100%',
    borderRadius: 12,
  }),
])`,
      'typescript'
    ),

    h2('Signature'),
    codeBlock(
      `image({
  url: string,           // path to image in public/ or a full URL
  caption?: string,      // optional caption shown below the image
  width?: string,        // CSS width value — default '100%'
  borderRadius?: number  // border radius in px — default 12
})`,
      'typescript'
    ),

    h2('Where to put images'),
    p('Place images in the public/ folder. They are served at the root path:'),
    codeBlock(
      `public/
  screenshots/
    dashboard.png     → url: '/screenshots/dashboard.png'
    sidebar.png       → url: '/screenshots/sidebar.png'
  diagrams/
    architecture.svg  → url: '/diagrams/architecture.svg'`,
      'bash'
    ),
    callout('tips', 'Use PNG for screenshots and diagrams. Use SVG for icons and illustrations. Use WebP for photographs. Keep images under 500KB for fast page loads.'),

    h2('Recommended dimensions'),
    bullet('Full-width article images — 1440×900px or 1200×750px'),
    bullet('Screenshots — capture at 2x resolution for retina displays, then scale down in CSS'),
    bullet('Diagrams — use SVG where possible for crisp rendering at any size'),

    accordion('Can I use external image URLs?', 'Yes — pass a full URL as the url prop. The image is loaded directly from the external source. Be aware that external images may be slow or unavailable if the source goes down.'),
    accordion('Can I add a link to an image?', 'Not directly via the image block. Wrap the image in a card block with an href, or add a link in the caption text.'),
  ]),
};
