import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwind from '@astrojs/tailwind';
import cloudflare from '@astrojs/cloudflare';
// The helpcenter is always deployed at root on Cloudflare Pages.
// Sub-path support (e.g. usegately.com/docs) is handled entirely by the
// Cloudflare Worker proxy which strips the prefix before forwarding here.
// No base path needed in the build.

// https://astro.build/config
export default defineConfig({
  output: 'server',
  adapter: cloudflare({
    mode: 'directory',
    functionPerRoute: false,
    imageService: 'compile',
    sessions: false
  }),
  build: {
    assets: '_helio',
  },
  integrations: [
    react(),
    tailwind({
      applyBaseStyles: false,
    }),
  ],
  devToolbar: {
    enabled: false
  },
  prefetch: {
    prefetchAll: false,
    defaultStrategy: 'tap'
  },
  vite: {
    ssr: {
      noExternal: ['@iconify/react'],
      external: ['react-syntax-highlighter']
    },
    resolve: {
      alias: {
        '@': '/src',
      }
    },
    // Pre-bundle client-only and dynamically imported packages up front.
    // Without this, Vite discovers them on the first page visit, re-optimizes,
    // and the client:only islands fail to load ("504 Outdated Optimize Dep"),
    // leaving the page blank until a reload.
    optimizeDeps: {
      include: [
        'react',
        'react-dom',
        'react-dom/client',
        'webfontloader',
        'framer-motion',
        'lucide-react',
        'react-markdown',
        'remark-gfm',
        'clsx',
        'tailwind-merge',
        'class-variance-authority',
        '@iconify/react',
        '@radix-ui/react-accordion',
        '@radix-ui/react-dropdown-menu',
        '@radix-ui/react-popover',
        '@radix-ui/react-scroll-area',
        '@radix-ui/react-slot',
        '@radix-ui/react-tabs',
        '@radix-ui/react-tooltip',
        '@blocknote/core',
        '@blocknote/react',
        '@blocknote/shadcn',
        '@blocknote/xl-multi-column',
        '@scalar/api-reference',
      ],
    },
    logLevel: 'error',
    server: {
      hmr: {
        overlay: false
      }
    }
  }
});
