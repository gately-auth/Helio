/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        surface: {
          base:    'var(--surface-base)',
          raised:  'var(--surface-raised)',
          overlay: 'var(--surface-overlay)',
          border:  'var(--surface-border)',
        },
        content: {
          primary:   'var(--content-primary)',
          secondary: 'var(--content-secondary)',
          muted:     'var(--content-muted)',
        },
        primary: {
          DEFAULT: 'var(--brand)',
          fg:      'var(--brand-fg)',
          hover:   'var(--brand-hover)',
        },
        accent: {
          DEFAULT: '#6C63FF',
          hover:   '#5a52e0',
          muted:   'rgba(108,99,255,0.12)',
        },
      },
      // ── Rounder radius scale ───────────────────────────────
      borderRadius: {
        none:  '0',
        sm:    '0.5rem',    // 8px
        DEFAULT:'0.75rem',  // 12px
        md:    '1rem',      // 16px
        lg:    '1.25rem',   // 20px
        xl:    '1.5rem',    // 24px
        '2xl': '2rem',      // 32px
        '3xl': '2.5rem',    // 40px
        full:  '9999px',
      },
      // ── Button shadow: 4px offset, no blur, 60% brand color ─
      boxShadow: {
        'btn':      '4px 4px 0px 0px var(--brand-shadow)',
        'btn-sm':   '3px 3px 0px 0px var(--brand-shadow)',
        'btn-hover':'2px 2px 0px 0px var(--brand-shadow)',
      },
      fontFamily: {
        sans:  ['Geist Mono', 'JetBrains Mono', 'ui-monospace', 'monospace'],
        mono:  ['Geist Mono', 'JetBrains Mono', 'ui-monospace', 'monospace'],
        geist: ['Geist Mono', 'JetBrains Mono', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};
