import { bn, h2, h3, p, bullet, codeBlock, callout, step, accordion } from '../../blocks';

export const buildErrorsArticle = {
  id: 'build-errors',
  title: 'Build Errors',
  slug: 'build-errors',
  excerpt: 'How to diagnose and fix the most common build errors in Helio — TypeScript errors, missing imports, and Astro check failures.',
  category_id: 'troubleshooting',
  is_published: true,
  display_order: 3,
  sidebar_title: 'Build Errors' as string | null,
  icon: 'hugeicons:alert-02' as string | null,
  created_at: '2026-04-01T00:00:00Z',
  updated_at: '2026-04-01T00:00:00Z',
  content: bn([
    p('Most build errors in Helio fall into a small number of categories. This guide covers the most common ones and how to fix them.'),

    h2('Running the build'),
    p('The build command runs TypeScript checking followed by the Astro build:'),
    codeBlock('npm run build', 'bash'),
    p('If the build fails, the error output will tell you the file and line number. Fix the error and run the build again.'),

    h2('TypeScript errors'),
    callout('error', 'Type \'string\' is not assignable to type \'string | null\''),
    p('This usually happens when a field that expects string | null receives a plain string without the type annotation. Fix it by adding the type cast:'),
    codeBlock(
      `// Before\nsidebar_title: 'My Title',\n\n// After\nsidebar_title: 'My Title' as string | null,`,
      'typescript'
    ),

    h2('Missing import in index.ts'),
    callout('error', 'Module not found: Cannot find module \'./articles/my-category/my-article\''),
    p('You created an article file but forgot to import it in src/data/index.ts. Add the import and add the article to the articles array:'),
    codeBlock(
      `import { myArticle } from './articles/my-category/my-article';\n\nexport const articles = [\n  // ... existing articles\n  myArticle,\n];`,
      'typescript'
    ),

    h2('Duplicate slug'),
    callout('error', 'Two articles have the same slug: \'getting-started\''),
    p('Every article must have a unique slug. Slugs are used as URL paths — duplicates cause routing conflicts. Check your articles for duplicate slug values and rename one of them.'),

    h2('Astro check failures'),
    p('astro check runs TypeScript validation across all .astro files. Common failures:'),
    accordion('Property does not exist on type', 'You are accessing a property that is not defined in the component\'s Props interface. Add the property to the interface or check for a typo in the property name.'),
    accordion('Cannot find name \'Astro\'', 'You are using Astro globals outside of a .astro file. Astro.props, Astro.url, and similar are only available in .astro files, not in .ts or .tsx files.'),
    accordion('Type \'undefined\' is not assignable', 'A value that could be undefined is being used where a defined value is expected. Add a null check or provide a default value.'),

    h2('Wrangler build errors'),
    callout('warning', 'Error: No such file or directory: dist/'),
    p('Wrangler deploy requires the project to be built first. Run the build before deploying:'),
    codeBlock('npm run build && npx wrangler pages deploy dist', 'bash'),

    h2('Out of memory during build'),
    p('Large projects with many articles can sometimes exhaust Node\'s default memory limit. Increase it with the NODE_OPTIONS environment variable:'),
    codeBlock('NODE_OPTIONS=--max-old-space-size=4096 npm run build', 'bash'),

    h2('Getting more help'),
    step(1, 'Read the full error message', 'Astro and TypeScript errors include the file path, line number, and a description. Read the full message before searching for a fix.'),
    step(2, 'Check the GitHub issues', 'Search the Helio GitHub issues for the error message — someone may have encountered it before.'),
    step(3, 'Open a discussion', 'If you cannot find a solution, open a GitHub Discussion with the full error output and your Node.js version.'),
    step(4, 'Contact support', 'For hosted Helio customers, email support@usegately.com with the error output.'),
  ]),
};
