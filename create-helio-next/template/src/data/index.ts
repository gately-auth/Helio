/**
 * Central data registry
 * Import categories, articles, and folders from their individual files.
 * localData.ts consumes these exports.
 *
 * To add content:
 *   1. Create a file in src/data/categories/ or src/data/articles/<category>/
 *   2. Import and add it to the arrays below
 */

// ─── Folders ──────────────────────────────────────────────────────────────────
export { folders } from './folders';

// ─── Categories ───────────────────────────────────────────────────────────────
import { gettingStartedCategory } from './categories/getting-started';
import { guidesCategory } from './categories/guides';
import { apiReferenceCategory } from './categories/api-reference';
import { troubleshootingCategory } from './categories/troubleshooting';
import { blogCategory } from './categories/blog';

export const categories = [
  gettingStartedCategory,
  guidesCategory,
  apiReferenceCategory,
  troubleshootingCategory,
  blogCategory,
];

// ─── Articles: Getting Started ────────────────────────────────────────────────
import { welcomeArticle } from './articles/getting-started/welcome';
import { installationArticle } from './articles/getting-started/installation';
import { quickStartArticle } from './articles/getting-started/quick-start';

// ─── Articles: Guides ─────────────────────────────────────────────────────────
import { configurationArticle } from './articles/guides/configuration';
import { themingArticle } from './articles/guides/theming';

// ─── Articles: API Reference ──────────────────────────────────────────────────
import { apiIntroductionArticle } from './articles/api-reference/introduction';

// ─── Articles: Troubleshooting ────────────────────────────────────────────────
import { commonErrorsArticle } from './articles/troubleshooting/common-errors';

// ─── Articles: Blog ───────────────────────────────────────────────────────────
import { introducingHelioNextArticle } from './articles/blog/introducing-helio-next';

export const articles = [
  // Getting Started
  welcomeArticle,
  installationArticle,
  quickStartArticle,
  // Guides
  configurationArticle,
  themingArticle,
  // API Reference
  apiIntroductionArticle,
  // Troubleshooting
  commonErrorsArticle,
  // Blog
  introducingHelioNextArticle,
];
