import { bn, h2, h3, p, bullet, codeBlock, callout, expandable, tabs } from '../../blocks';

export const seoArticle = {
  id: 'seo-guide',
  title: 'SEO Guide',
  slug: 'seo-guide',
  excerpt: 'How Helio handles SEO — meta tags, Open Graph, JSON-LD structured data, sitemap, and robots.txt.',
  category_id: 'guides',
  is_published: true,
  display_order: 5,
  sidebar_title: 'SEO' as string | null,
  icon: 'hugeicons:seo' as string | null,
  created_at: '2026-04-01T00:00:00Z',
  updated_at: '2026-04-01T00:00:00Z',
  content: bn([
    p('Helio generates a full set of SEO tags for every page automatically. Most of it works out of the box — you just need to fill in the right fields in config.ts and your article files.'),

    h2('What gets generated'),
    p('Every page in Helio generates the following:'),
    bullet('title and meta description'),
    bullet('Canonical URL'),
    bullet('Open Graph tags (og:title, og:description, og:image, og:type, og:url)'),
    bullet('Twitter card tags'),
    bullet('JSON-LD structured data (WebSite, Article, BreadcrumbList, Organization)'),
    bullet('sitemap.xml listing all published articles'),
    bullet('robots.txt allowing all crawlers'),

    h2('Global SEO settings'),
    p('Set fallback values in src/data/config.ts. These are used on the home page and as fallbacks for any page that does not have its own values:'),
    codeBlock(
      `export const helpCenterConfig = {\n  portal_name: 'Your Product',\n  meta_title: 'Your Product — Help Center',\n  meta_description: 'Get help and support for Your Product.',\n  og_image_url: '/og-image.png',   // 1200×630px recommended\n};`,
      'typescript'
    ),

    h2('Per-article SEO'),
    p('Each article uses its own title and excerpt for meta tags. Make sure every article has a meaningful excerpt — it becomes the meta description and the og:description for that page.'),
    codeBlock(
      `export const myArticle = {\n  title: 'Getting Started with the API',\n  slug: 'getting-started-api',\n  excerpt: 'Learn how to authenticate and make your first API request in under 5 minutes.',\n  // excerpt → meta description, og:description\n  // title   → <title>, og:title, twitter:title\n};`,
      'typescript'
    ),
    callout('tips', 'Write excerpts as complete sentences between 120 and 160 characters. This is the optimal length for search engine result snippets.'),

    h2('Open Graph image'),
    p('Set a global OG image in config.ts. Place the image in the public/ folder:'),
    codeBlock(`og_image_url: '/og-image.png',`, 'typescript'),
    p('Recommended dimensions: 1200×630px. Use PNG or JPG. The image is used for social sharing previews on Twitter, LinkedIn, Slack, and other platforms.'),

    h2('Sitemap'),
    p('Helio automatically generates a sitemap.xml at /sitemap.xml. It includes all published articles with their last-modified dates. The sitemap is regenerated on every build.'),
    p('Submit your sitemap to Google Search Console after deploying:'),
    bullet('Go to Google Search Console → Sitemaps'),
    bullet('Enter https://yourdomain.com/sitemap.xml'),
    bullet('Click Submit'),

    h2('Canonical URLs'),
    p('Helio sets a canonical URL on every page to prevent duplicate content issues. The canonical URL is derived from the request URL, with support for custom domains and sub-path deployments.'),
    p('If you are deploying at a sub-path (e.g. yourproduct.com/docs), set sub_path in config.ts:'),
    codeBlock(`sub_path: '/docs',`, 'typescript'),

    h2('JSON-LD structured data'),
    p('Helio generates three JSON-LD schemas on article pages:'),
    tabs([
      { label: 'Article', body: 'Includes headline, datePublished, dateModified, author, publisher, and image. Helps Google display rich results for documentation articles.' },
      { label: 'BreadcrumbList', body: 'Includes Home → Category → Article. Helps Google display breadcrumb navigation in search results.' },
      { label: 'Organization', body: 'Includes name, url, logo, and description. Helps Google associate your help center with your brand.' },
    ]),

    expandable('How do I verify my structured data?', 'Use the Google Rich Results Test at https://search.google.com/test/rich-results. Paste your article URL and Google will show you which schemas were detected and whether they are valid.'),
    expandable('Why is my page not indexed yet?', 'New pages can take days to weeks to be indexed by Google. Speed up indexing by submitting your sitemap to Google Search Console and using the URL Inspection tool to request indexing for individual pages.'),

    callout('note', 'Helio does not add noindex tags to any pages. If you want to exclude specific pages from search engines, add a custom robots meta tag in the page frontmatter or via config.custom_head_html.'),
  ]),
};
