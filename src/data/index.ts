/**
 * Central data registry
 * Import categories, articles, and folders from their individual files.
 * localData.ts consumes these exports.
 *
 * To add content:
 *   1. Create a file in src/data/categories/, src/data/articles/<category>/, or src/data/folders.ts
 *   2. Import and add it to the arrays below
 */

// ─── Folders ──────────────────────────────────────────────────────────────────
export { folders } from './folders';

// ─── Categories ──────────────────────────────────────────────────────────────
import { gettingStartedCategory } from './categories/getting-started';
import { componentsCategory } from './categories/components';
import { guidesCategory } from './categories/guides';
import { apiReferenceCategory } from './categories/api-reference';
import { troubleshootingCategory } from './categories/troubleshooting';
import { blogCategory } from './categories/blog';
import { themesCategory } from './categories/themes';
import { dataSourcesCategory } from './categories/data-sources';
import { gatelyCategory } from './categories/gately';
import {
  navigationCategory,
  navigationFoldersSubCategory,
  navigationCategoriesSubCategory,
  navigationSidebarSubCategory,
} from './categories/navigation';

export const categories = [
  gettingStartedCategory,
  componentsCategory,
  guidesCategory,
  navigationCategory,
  navigationFoldersSubCategory,
  navigationCategoriesSubCategory,
  navigationSidebarSubCategory,
  dataSourcesCategory,
  themesCategory,
  gatelyCategory,
  apiReferenceCategory,
  troubleshootingCategory,
  blogCategory,
];

// ─── Articles: Getting Started ────────────────────────────────────────────────
import { welcomeArticle } from './articles/getting-started/welcome';
import { installationArticle } from './articles/getting-started/installation';
import { quickStartArticle } from './articles/getting-started/quick-start';
import { projectStructureArticle } from './articles/getting-started/project-structure';
import { pageSlugsArticle } from './articles/getting-started/page-slugs';
import { pageTreeArticle } from './articles/getting-started/page-tree';
import { mdxSupportArticle } from './articles/getting-started/mdx-support';

// ─── Articles: Template Components ───────────────────────────────────────────
import { componentsOverviewArticle } from './articles/components/overview';
import { heroBlockArticle } from './articles/components/hero-block';
import { textBlockArticle } from './articles/components/text-block';
import { codeBlockArticle } from './articles/components/code-block';
import { ctaBlockArticle } from './articles/components/cta-block';
import { faqBlockArticle } from './articles/components/faq-block';
import { sidebarBlockArticle } from './articles/components/sidebar-block';
import { searchBlockArticle } from './articles/components/search-block';
import { calloutArticle } from './articles/components/callout';
import { accordionBlockArticle } from './articles/components/accordion-block';
import { tabsBlockArticle } from './articles/components/tabs-block';
import { stepsBlockArticle } from './articles/components/steps-block';
import { codeGroupBlockArticle } from './articles/components/code-group-block';
import { expandableBlockArticle } from './articles/components/expandable-block';
import { paramFieldsArticle } from './articles/components/param-fields';
import { imageBlockArticle } from './articles/components/image-block';
import { dividerQuoteArticle } from './articles/components/divider-quote';

// ─── Articles: Guides ─────────────────────────────────────────────────────────
import { configurationArticle } from './articles/guides/configuration';
import { themingArticle } from './articles/guides/theming';
import { addingContentArticle } from './articles/guides/adding-content';
import { deployingArticle } from './articles/guides/deploying';
import { seoArticle } from './articles/guides/seo';
import { searchArticle } from './articles/guides/search';
import { tableOfContentsArticle } from './articles/guides/table-of-contents';
import { articleFeedbackArticle } from './articles/guides/article-feedback';
import { askAiArticle } from './articles/guides/ask-ai';
import { searchGuideArticle } from './articles/guides/search-guide';

// ─── Articles: API Reference ──────────────────────────────────────────────────
import { apiIntroductionArticle } from './articles/api-reference/introduction';
import { apiAuthenticationArticle } from './articles/api-reference/authentication';

// ─── Articles: Troubleshooting ────────────────────────────────────────────────
import { commonErrorsArticle } from './articles/troubleshooting/common-errors';
import { performanceArticle } from './articles/troubleshooting/performance';
import { buildErrorsArticle } from './articles/troubleshooting/build-errors';
import { darkModeIssuesArticle } from './articles/troubleshooting/dark-mode-issues';

// ─── Articles: Navigation ─────────────────────────────────────────────────────
import { navigationOverviewArticle } from './articles/navigation/navigation-overview';
import { foldersArticle } from './articles/navigation/folders';
import { categoriesArticle } from './articles/navigation/categories';
import { subcategoriesArticle } from './articles/navigation/subcategories';
import { sidebarOverviewArticle } from './articles/navigation/sidebar-overview';
import { sidebarCustomizationArticle } from './articles/navigation/sidebar-customization';

// ─── Articles: Themes ─────────────────────────────────────────────────────────
import { themesOverviewArticle } from './articles/themes/overview';
import { customThemeArticle } from './articles/themes/custom-theme';
import { darkModeArticle } from './articles/themes/dark-mode';
import { sidebarStylesArticle } from './articles/themes/sidebar-styles';

// ─── Articles: Data Sources ───────────────────────────────────────────────────
import { dataSourcesOverviewArticle } from './articles/data-sources/overview';
import { supabaseArticle } from './articles/data-sources/supabase';
import { cloudflareD1Article } from './articles/data-sources/cloudflare-d1';
import { restApiArticle } from './articles/data-sources/rest-api';
import { localFilesArticle } from './articles/data-sources/local-files';

// ─── Articles: Gately ─────────────────────────────────────────────────────────
import { whatIsGatelyArticle } from './articles/gately/what-is-gately';
import { hostedHelioArticle } from './articles/gately/hosted-helio';
import { gatelyAuthArticle } from './articles/gately/gately-auth';
import { openSourceVsHostedArticle } from './articles/gately/open-source-vs-hosted';

// ─── Articles: Blog ───────────────────────────────────────────────────────────
import { introducingHelioArticle } from './articles/blog/introducing-helio';
import { buildingDocsWithBlocksArticle } from './articles/blog/building-docs-with-blocks';
import { seoForDocsArticle } from './articles/blog/seo-for-docs';
import { deployingToCloudflareArticle } from './articles/blog/deploying-to-cloudflare';
import { darkModeThemingArticle } from './articles/blog/dark-mode-theming';
import { writingGreatDocsArticle } from './articles/blog/writing-great-docs';

export const articles = [
  // Getting Started
  welcomeArticle,
  installationArticle,
  quickStartArticle,
  projectStructureArticle,
  pageSlugsArticle,
  pageTreeArticle,
  mdxSupportArticle,
  // Components
  componentsOverviewArticle,
  heroBlockArticle,
  textBlockArticle,
  codeBlockArticle,
  ctaBlockArticle,
  faqBlockArticle,
  sidebarBlockArticle,
  searchBlockArticle,
  calloutArticle,
  accordionBlockArticle,
  tabsBlockArticle,
  stepsBlockArticle,
  codeGroupBlockArticle,
  expandableBlockArticle,
  paramFieldsArticle,
  imageBlockArticle,
  dividerQuoteArticle,
  // Guides
  configurationArticle,
  themingArticle,
  addingContentArticle,
  deployingArticle,
  seoArticle,
  searchArticle,
  tableOfContentsArticle,
  articleFeedbackArticle,
  askAiArticle,
  searchGuideArticle,
  // API Reference
  apiIntroductionArticle,
  apiAuthenticationArticle,
  // Troubleshooting
  commonErrorsArticle,
  performanceArticle,
  buildErrorsArticle,
  darkModeIssuesArticle,
  // Navigation
  navigationOverviewArticle,
  foldersArticle,
  categoriesArticle,
  subcategoriesArticle,
  sidebarOverviewArticle,
  sidebarCustomizationArticle,
  // Themes
  themesOverviewArticle,
  customThemeArticle,
  darkModeArticle,
  sidebarStylesArticle,
  // Data Sources
  dataSourcesOverviewArticle,
  supabaseArticle,
  cloudflareD1Article,
  restApiArticle,
  localFilesArticle,
  // Gately
  whatIsGatelyArticle,
  hostedHelioArticle,
  gatelyAuthArticle,
  openSourceVsHostedArticle,
  // Blog
  introducingHelioArticle,
  buildingDocsWithBlocksArticle,
  seoForDocsArticle,
  deployingToCloudflareArticle,
  darkModeThemingArticle,
  writingGreatDocsArticle,
];
