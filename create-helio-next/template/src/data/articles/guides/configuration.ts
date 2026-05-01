export const configurationArticle = {
  id: 'configuration',
  title: 'Configuration',
  slug: 'configuration',
  excerpt: 'All available config options in src/data/config.ts explained.',
  category_id: 'guides',
  is_published: true,
  display_order: 1,
  sidebar_title: null as string | null,
  icon: 'hugeicons:settings-01' as string | null,
  created_at: '2024-01-01T00:00:00Z',
  updated_at: '2024-01-01T00:00:00Z',
  content: `
<h2>config.ts reference</h2>
<p>All site-wide settings live in <code>src/data/config.ts</code>. Here's a full reference:</p>

<h3>Branding</h3>
<table>
  <thead><tr><th>Key</th><th>Type</th><th>Description</th></tr></thead>
  <tbody>
    <tr><td>portal_name</td><td>string</td><td>Site name shown in the header and page titles</td></tr>
    <tr><td>primary_color</td><td>string</td><td>Hex color used for links, buttons, and accents</td></tr>
    <tr><td>secondary_color</td><td>string</td><td>Hover/active state color</td></tr>
    <tr><td>welcome_title</td><td>string</td><td>Hero heading on the home page</td></tr>
    <tr><td>welcome_subtitle</td><td>string</td><td>Hero subheading on the home page</td></tr>
    <tr><td>theme_mode</td><td>'light' | 'dark' | 'auto'</td><td>Default color scheme</td></tr>
    <tr><td>logo_url</td><td>string | null</td><td>Path to logo image in /public</td></tr>
    <tr><td>favicon_url</td><td>string | null</td><td>Path to favicon in /public</td></tr>
  </tbody>
</table>

<h3>Layout</h3>
<table>
  <thead><tr><th>Key</th><th>Type</th><th>Description</th></tr></thead>
  <tbody>
    <tr><td>show_search</td><td>boolean</td><td>Show the search button in the header</td></tr>
    <tr><td>show_categories</td><td>boolean</td><td>Show the category grid on the home page</td></tr>
    <tr><td>sidebar_style</td><td>string</td><td>One of: default, minimal, compact, cards, modern, floating, bordered, gradient, accordion</td></tr>
  </tbody>
</table>

<h3>Header</h3>
<table>
  <thead><tr><th>Key</th><th>Type</th><th>Description</th></tr></thead>
  <tbody>
    <tr><td>header_links</td><td>array</td><td>Nav links shown in the header</td></tr>
    <tr><td>show_primary_button</td><td>boolean</td><td>Show the CTA button in the header</td></tr>
    <tr><td>primary_button_label</td><td>string</td><td>CTA button text</td></tr>
    <tr><td>primary_button_url</td><td>string</td><td>CTA button URL</td></tr>
  </tbody>
</table>

<h3>SEO</h3>
<table>
  <thead><tr><th>Key</th><th>Type</th><th>Description</th></tr></thead>
  <tbody>
    <tr><td>meta_title</td><td>string</td><td>Default page title</td></tr>
    <tr><td>meta_description</td><td>string</td><td>Default meta description</td></tr>
    <tr><td>og_image_url</td><td>string | null</td><td>Default Open Graph image</td></tr>
  </tbody>
</table>
  `.trim(),
};
