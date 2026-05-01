import type { Metadata } from 'next';
import { ThemeProvider } from '@/components/ThemeProvider';
import { helpCenterConfig } from '@/data/config';
import './globals.css';

export const metadata: Metadata = {
  title: helpCenterConfig.meta_title,
  description: helpCenterConfig.meta_description,
  openGraph: {
    title: helpCenterConfig.meta_title,
    description: helpCenterConfig.meta_description,
    type: 'website',
    ...(helpCenterConfig.og_image_url && { images: [helpCenterConfig.og_image_url] }),
  },
  twitter: {
    card: 'summary_large_image',
    title: helpCenterConfig.meta_title,
    description: helpCenterConfig.meta_description,
  },
  icons: {
    icon: helpCenterConfig.favicon_url ?? '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { theme_mode, primary_color, secondary_color } = helpCenterConfig;

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={theme_mode === 'dark' ? 'dark' : ''}
    >
      <head>
        <style
          dangerouslySetInnerHTML={{
            __html: `
              :root {
                --helio-primary: ${primary_color};
                --helio-secondary: ${secondary_color};
              }
            `,
          }}
        />
        {/* Flash-free theme init */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                var mode = ${JSON.stringify(theme_mode)};
                var stored = localStorage.getItem('helio-theme');
                var isDark = stored === 'dark' || (!stored && (mode === 'dark' || (mode === 'auto' && window.matchMedia('(prefers-color-scheme: dark)').matches)));
                if (isDark) document.documentElement.classList.add('dark');
                else document.documentElement.classList.remove('dark');
              })();
            `,
          }}
        />
      </head>
      <body>
        <ThemeProvider defaultTheme={theme_mode === 'auto' ? 'system' : theme_mode}>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
