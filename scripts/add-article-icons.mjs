#!/usr/bin/env node

/**
 * Script to add appropriate icons to articles based on their titles and categories
 * Usage: node scripts/add-article-icons.mjs
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Icon mapping based on keywords and categories
const iconMappings = {
  // Getting Started
  'quick-start': 'hugeicons:rocket-01',
  'installation': 'hugeicons:download-04',
  'welcome': 'hugeicons:star',
  'project-structure': 'hugeicons:folder-01',
  'page-tree': 'hugeicons:hierarchy-square-01',
  'page-slugs': 'hugeicons:link-01',
  'mdx-support': 'hugeicons:markdown-01',
  'mdx': 'hugeicons:markdown-01',
  'markdown': 'hugeicons:markdown-01',
  
  // API Reference
  'authentication': 'hugeicons:key-01',
  'introduction': 'hugeicons:book-open-01',
  
  // Components
  'accordion': 'hugeicons:menu-square',
  'callout': 'hugeicons:alert-circle',
  'code-block': 'hugeicons:code',
  'code-group': 'hugeicons:code-folder',
  'cta': 'hugeicons:cursor-pointer-01',
  'divider': 'hugeicons:horizontal-resize',
  'quote': 'hugeicons:quote-up',
  'expandable': 'hugeicons:arrow-expand-02',
  'faq': 'hugeicons:help-circle',
  'hero': 'hugeicons:layout-top',
  'image': 'hugeicons:image-01',
  'overview': 'hugeicons:view',
  'param-field': 'hugeicons:settings-02',
  'search': 'hugeicons:search-01',
  'sidebar': 'hugeicons:sidebar-left',
  'steps': 'hugeicons:task-01',
  'tabs': 'hugeicons:layout-02',
  'text': 'hugeicons:text',
  
  // Data Sources
  'cloudflare': 'hugeicons:cloud',
  'd1': 'hugeicons:database',
  'local-files': 'hugeicons:folder-02',
  'rest-api': 'hugeicons:api',
  'supabase': 'hugeicons:database-02',
  
  // Guides
  'adding-content': 'hugeicons:file-add',
  'article-feedback': 'hugeicons:thumbs-up',
  'ask-ai': 'hugeicons:artificial-intelligence-01',
  'configuration': 'hugeicons:settings-01',
  'deploying': 'hugeicons:rocket-02',
  'deploy': 'hugeicons:rocket-02',
  'search-guide': 'hugeicons:search-02',
  'search': 'hugeicons:search-01',
  'seo': 'hugeicons:seo',
  'table-of-contents': 'hugeicons:list-view',
  'theming': 'hugeicons:paint-brush-01',
  
  // Navigation
  'categories': 'hugeicons:folder-library',
  'folders': 'hugeicons:folder-03',
  'navigation': 'hugeicons:navigation-01',
  'sidebar-customization': 'hugeicons:paint-brush-02',
  'sidebar-overview': 'hugeicons:sidebar-right',
  'subcategories': 'hugeicons:hierarchy',
  
  // Themes
  'custom-theme': 'hugeicons:color-picker',
  'dark-mode': 'hugeicons:moon-02',
  'sidebar-styles': 'hugeicons:paint-board',
  
  // Troubleshooting
  'build-errors': 'hugeicons:alert-02',
  'common-errors': 'hugeicons:bug-01',
  'dark-mode-issues': 'hugeicons:moon-cloud',
  'performance': 'hugeicons:dashboard-speed-02',
  
  // Blog
  'building': 'hugeicons:building-01',
  'blocks': 'hugeicons:layout-grid',
  'deploying': 'hugeicons:rocket-02',
  'introducing': 'hugeicons:announcement-01',
  'writing': 'hugeicons:pencil-edit-01',
  
  // Gately
  'gately': 'hugeicons:shield-user',
  'auth': 'hugeicons:user-lock-01',
  'hosted': 'hugeicons:cloud-server',
  'open-source': 'hugeicons:github',
  'what-is': 'hugeicons:information-circle',
};

// Category-based default icons
const categoryDefaults = {
  'getting-started': 'hugeicons:rocket-01',
  'api-reference': 'hugeicons:api',
  'components': 'hugeicons:layout-grid',
  'data-sources': 'hugeicons:database',
  'guides': 'hugeicons:book-02',
  'navigation': 'hugeicons:navigation-02',
  'themes': 'hugeicons:paint-brush-03',
  'troubleshooting': 'hugeicons:tool-02',
  'blog': 'hugeicons:news',
  'gately': 'hugeicons:shield-blockchain',
};

function getIconForArticle(slug, categoryId, title) {
  // First, try exact slug match
  if (iconMappings[slug]) {
    return iconMappings[slug];
  }
  
  // Try matching keywords in slug
  const slugLower = slug.toLowerCase();
  for (const [keyword, icon] of Object.entries(iconMappings)) {
    if (slugLower.includes(keyword)) {
      return icon;
    }
  }
  
  // Try matching keywords in title
  const titleLower = title.toLowerCase();
  for (const [keyword, icon] of Object.entries(iconMappings)) {
    if (titleLower.includes(keyword)) {
      return icon;
    }
  }
  
  // Fall back to category default
  if (categoryDefaults[categoryId]) {
    return categoryDefaults[categoryId];
  }
  
  // Ultimate fallback
  return 'hugeicons:file-02';
}

function updateArticleFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf-8');
  
  // Extract article metadata
  const idMatch = content.match(/id:\s*['"]([^'"]+)['"]/);
  const titleMatch = content.match(/title:\s*['"]([^'"]+)['"]/);
  const categoryMatch = content.match(/category_id:\s*['"]([^'"]+)['"]/);
  const iconMatch = content.match(/icon:\s*(?:null|['"]([^'"]*)['"]).*/);
  
  if (!idMatch || !titleMatch || !categoryMatch) {
    console.log(`⚠️  Skipping ${path.basename(filePath)} - missing required fields`);
    return false;
  }
  
  const slug = idMatch[1];
  const title = titleMatch[1];
  const categoryId = categoryMatch[1];
  const currentIcon = iconMatch ? iconMatch[1] : null;
  
  // Skip if already has an icon
  if (currentIcon && currentIcon !== 'null') {
    console.log(`✓ ${path.basename(filePath)} already has icon: ${currentIcon}`);
    return false;
  }
  
  // Get appropriate icon
  const newIcon = getIconForArticle(slug, categoryId, title);
  
  // Replace the icon line
  if (iconMatch) {
    content = content.replace(
      /icon:\s*(?:null|['"][^'"]*['"])\s*as\s*string\s*\|\s*null,?/,
      `icon: '${newIcon}' as string | null,`
    );
  } else {
    // If icon field doesn't exist, add it after sidebar_title
    content = content.replace(
      /(sidebar_title:\s*(?:null|['"][^'"]*['"])\s*as\s*string\s*\|\s*null,)/,
      `$1\n  icon: '${newIcon}' as string | null,`
    );
  }
  
  fs.writeFileSync(filePath, content, 'utf-8');
  console.log(`✅ Updated ${path.basename(filePath)} with icon: ${newIcon}`);
  return true;
}

function processDirectory(dirPath) {
  const entries = fs.readdirSync(dirPath, { withFileTypes: true });
  let updatedCount = 0;
  
  for (const entry of entries) {
    const fullPath = path.join(dirPath, entry.name);
    
    if (entry.isDirectory()) {
      updatedCount += processDirectory(fullPath);
    } else if (entry.isFile() && entry.name.endsWith('.ts')) {
      if (updateArticleFile(fullPath)) {
        updatedCount++;
      }
    }
  }
  
  return updatedCount;
}

// Main execution
const directories = [
  path.join(__dirname, '..', 'src', 'data', 'articles'),
  path.join(__dirname, '..', 'create-helio', 'template', 'src', 'data', 'articles'),
];

console.log('🎨 Adding icons to articles...\n');

let totalUpdated = 0;

for (const articlesDir of directories) {
  if (!fs.existsSync(articlesDir)) {
    console.log(`⚠️  Directory not found: ${articlesDir}`);
    continue;
  }
  
  console.log(`\n📁 Processing: ${articlesDir}`);
  const updatedCount = processDirectory(articlesDir);
  totalUpdated += updatedCount;
}

console.log(`\n✨ Done! Updated ${totalUpdated} article(s) with icons across all directories.`);
