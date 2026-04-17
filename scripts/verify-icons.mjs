#!/usr/bin/env node

/**
 * Script to verify all articles have valid icons
 * Usage: node scripts/verify-icons.mjs
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// List of valid Hugeicons (common ones used in the project)
const validIcons = [
  'rocket-01', 'rocket-02', 'download-04', 'star', 'folder-01', 'folder-02', 'folder-03',
  'hierarchy-square-01', 'hierarchy', 'link-01', 'markdown', 'key-01', 'book-open-01',
  'menu-square', 'alert-circle', 'code', 'code-folder', 'cursor-pointer-01', 'horizontal-resize',
  'quote-up', 'arrow-expand-02', 'help-circle', 'layout-top', 'image-01', 'view',
  'settings-02', 'settings-01', 'search-01', 'search-02', 'sidebar-left', 'sidebar-right',
  'task-01', 'tabs', 'text', 'cloud', 'database', 'database-02', 'api', 'file-add',
  'thumbs-up', 'artificial-intelligence-01', 'seo', 'list-view', 'paint-brush-01',
  'paint-brush-02', 'paint-brush-03', 'folder-library', 'navigation-01', 'navigation-02',
  'color-picker', 'moon-02', 'paint-board', 'alert-02', 'bug-01', 'moon-cloud',
  'dashboard-speed-02', 'building-01', 'layout-grid', 'announcement-01', 'pencil-edit-01',
  'shield-user', 'cloud-server', 'github', 'information-circle', 'user-lock-01',
  'shield-blockchain', 'tool-02', 'news', 'book-02', 'file-02'
];

function checkArticleFile(filePath) {
  const content = fs.readFileSync(filePath, 'utf-8');
  const fileName = path.basename(filePath);
  
  // Extract article metadata
  const idMatch = content.match(/id:\s*['"]([^'"]+)['"]/);
  const titleMatch = content.match(/title:\s*['"]([^'"]+)['"]/);
  const iconMatch = content.match(/icon:\s*(?:null|['"]([^'"]*)['"]).*/);
  
  if (!idMatch || !titleMatch) {
    return null;
  }
  
  const slug = idMatch[1];
  const title = titleMatch[1];
  const currentIcon = iconMatch ? iconMatch[1] : null;
  
  // Check if icon is null or empty
  if (!currentIcon || currentIcon === 'null') {
    return {
      file: fileName,
      slug,
      title,
      issue: 'Missing icon (null)',
      icon: null
    };
  }
  
  // Check if icon has correct format
  if (!currentIcon.startsWith('hugeicons:')) {
    return {
      file: fileName,
      slug,
      title,
      issue: 'Invalid icon format (missing hugeicons: prefix)',
      icon: currentIcon
    };
  }
  
  // Extract icon name
  const iconName = currentIcon.replace('hugeicons:', '');
  
  // Check if icon name is in our valid list (optional check)
  // This is just a warning, not an error
  if (!validIcons.includes(iconName)) {
    return {
      file: fileName,
      slug,
      title,
      issue: 'Potentially invalid icon name (not in common list)',
      icon: currentIcon,
      warning: true
    };
  }
  
  return null;
}

function processDirectory(dirPath, issues = []) {
  const entries = fs.readdirSync(dirPath, { withFileTypes: true });
  
  for (const entry of entries) {
    const fullPath = path.join(dirPath, entry.name);
    
    if (entry.isDirectory()) {
      processDirectory(fullPath, issues);
    } else if (entry.isFile() && entry.name.endsWith('.ts')) {
      const issue = checkArticleFile(fullPath);
      if (issue) {
        issues.push({ ...issue, path: fullPath });
      }
    }
  }
  
  return issues;
}

// Main execution
const directories = [
  path.join(__dirname, '..', 'src', 'data', 'articles'),
  path.join(__dirname, '..', 'create-helio', 'template', 'src', 'data', 'articles'),
];

console.log('🔍 Verifying article icons...\n');

let allIssues = [];

for (const articlesDir of directories) {
  if (!fs.existsSync(articlesDir)) {
    console.log(`⚠️  Directory not found: ${articlesDir}\n`);
    continue;
  }
  
  console.log(`📁 Checking: ${articlesDir}`);
  const issues = processDirectory(articlesDir);
  
  if (issues.length === 0) {
    console.log('✅ All articles have valid icons\n');
  } else {
    const errors = issues.filter(i => !i.warning);
    const warnings = issues.filter(i => i.warning);
    
    if (errors.length > 0) {
      console.log(`\n❌ Found ${errors.length} error(s):\n`);
      errors.forEach(issue => {
        console.log(`  ${issue.file}`);
        console.log(`    Title: ${issue.title}`);
        console.log(`    Issue: ${issue.issue}`);
        console.log(`    Current: ${issue.icon || 'null'}\n`);
      });
    }
    
    if (warnings.length > 0) {
      console.log(`\n⚠️  Found ${warnings.length} warning(s):\n`);
      warnings.forEach(issue => {
        console.log(`  ${issue.file}`);
        console.log(`    Title: ${issue.title}`);
        console.log(`    Icon: ${issue.icon}\n`);
      });
    }
    
    allIssues = allIssues.concat(issues);
  }
}

if (allIssues.length === 0) {
  console.log('✨ All articles have valid icons!');
} else {
  const errorCount = allIssues.filter(i => !i.warning).length;
  const warningCount = allIssues.filter(i => i.warning).length;
  console.log(`\n📊 Summary: ${errorCount} error(s), ${warningCount} warning(s)`);
}
