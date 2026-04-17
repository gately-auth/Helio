import { bn, h2, p, bullet, codeBlock, callout, accordion } from '../../blocks';

export const darkModeIssuesArticle = {
  id: 'dark-mode-issues',
  title: 'Dark Mode Issues',
  slug: 'dark-mode-issues',
  excerpt: 'Fixing white flash on load, theme not persisting, and components not responding to dark mode.',
  category_id: 'troubleshooting',
  is_published: true,
  display_order: 4,
  sidebar_title: 'Dark Mode Issues' as string | null,
  icon: 'hugeicons:moon-cloud' as string | null,
  created_at: '2026-04-01T00:00:00Z',
  updated_at: '2026-04-01T00:00:00Z',
  content: bn([
    h2('White flash on page load'),
    callout('warning', 'The page briefly shows a white background before switching to dark mode.'),
    p('This is a Flash of Unstyled Content (FOUC). It happens when the dark mode class is applied after the browser has already painted the page. Helio prevents this with a blocking inline script in BaseLayout.astro that runs before any content is rendered.'),
    p('If you are seeing a white flash, check that:'),
    bullet('The blocking script in BaseLayout.astro has not been removed or moved below the body tag'),
    bullet('You have not added async or defer to the script tag'),
    bullet('The localStorage key being read matches: help-center-theme'),
    codeBlock(
      `// This script must be in <head>, not deferred\n<script is:inline>\n  (function() {\n    const saved = localStorage.getItem('help-center-theme');\n    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;\n    const isDark = saved === 'dark' || (!saved && prefersDark);\n    if (isDark) {\n      document.documentElement.classList.add('dark');\n      document.documentElement.style.backgroundColor = '#000';\n    }\n  })();\n</script>`,
      'html'
    ),

    h2('Theme not persisting across navigation'),
    callout('warning', 'Dark mode resets to light mode when navigating between pages.'),
    p('Helio uses Astro View Transitions for navigation. The theme must be re-applied to the incoming document before the page swap. Check that the astro:before-swap event listener is present in BaseLayout.astro:'),
    codeBlock(
      `document.addEventListener('astro:before-swap', (e) => {\n  const isDark = sessionStorage.getItem('theme-is-dark') === '1';\n  if (isDark) {\n    e.newDocument.documentElement.classList.add('dark');\n  }\n});`,
      'javascript'
    ),

    h2('Custom component not responding to dark mode'),
    callout('warning', 'A component you added looks correct in light mode but does not change in dark mode.'),
    p('This happens when a component uses hardcoded colors instead of semantic Tailwind tokens. Replace hardcoded color classes with semantic ones:'),
    codeBlock(
      `// Wrong — hardcoded, does not respond to dark mode\n<div className="bg-white text-black border-gray-200">\n\n// Correct — semantic tokens, responds automatically\n<div className="bg-background text-foreground border-border">`,
      'tsx'
    ),
    p('The semantic tokens are defined as CSS variables in src/styles/globals.css and automatically switch values when the .dark class is present.'),

    h2('Dark mode toggle not visible'),
    p('The theme toggle button is only shown when theme_mode is set to auto in config.ts. If you have set it to light or dark, the toggle is hidden intentionally.'),
    codeBlock(`theme_mode: 'auto',  // shows the toggle button`, 'typescript'),

    accordion('The toggle works but the preference is not saved', 'Check that localStorage is available in the browser. Some privacy browsers block localStorage in private mode. The theme preference is stored under the key help-center-theme.'),
    accordion('Dark mode works on the home page but not on article pages', 'This is usually caused by a missing astro:page-load event listener. The applyTheme function must be called on every page load, not just the initial load.'),
    accordion('Images look wrong in dark mode', 'If you have images that look too bright in dark mode, add the dark:opacity-80 or dark:brightness-90 Tailwind class to the img element to reduce their intensity.'),
  ]),
};
