import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

type Theme = 'dark' | 'light';

interface ThemeContextValue {
  theme: Theme;
  toggle: () => void;
}

const ThemeContext = createContext<ThemeContextValue>({ theme: 'dark', toggle: () => {} });

function applyTheme(theme: Theme, root: HTMLElement) {
  if (theme === 'dark') {
    root.classList.add('dark');
    // Surfaces — pure black
    root.style.setProperty('--surface-base',    '#000000');
    root.style.setProperty('--surface-raised',  '#0a0a0a');
    root.style.setProperty('--surface-overlay', '#141414');
    root.style.setProperty('--surface-border',  '#1f1f1f');
    // Content
    root.style.setProperty('--content-primary',   '#ffffff');
    root.style.setProperty('--content-secondary', '#a3a3a3');
    root.style.setProperty('--content-muted',     '#525252');
    // Primary button — white on black
    root.style.setProperty('--brand',        '#ffffff');
    root.style.setProperty('--brand-fg',     '#000000');
    root.style.setProperty('--brand-hover',  '#e5e5e5');
    root.style.setProperty('--brand-shadow', 'rgba(255,255,255,0.6)');
  } else {
    root.classList.remove('dark');
    // Surfaces — pure white
    root.style.setProperty('--surface-base',    '#ffffff');
    root.style.setProperty('--surface-raised',  '#ffffff');
    root.style.setProperty('--surface-overlay', '#f5f5f5');
    root.style.setProperty('--surface-border',  '#e5e5e5');
    // Content
    root.style.setProperty('--content-primary',   '#000000');
    root.style.setProperty('--content-secondary', '#404040');
    root.style.setProperty('--content-muted',     '#a3a3a3');
    // Primary button — black on white
    root.style.setProperty('--brand',        '#000000');
    root.style.setProperty('--brand-fg',     '#ffffff');
    root.style.setProperty('--brand-hover',  '#1a1a1a');
    root.style.setProperty('--brand-shadow', 'rgba(0,0,0,0.6)');
  }
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem('neo-chat-theme') as Theme | null;
    return saved ?? 'dark';
  });

  useEffect(() => {
    applyTheme(theme, document.documentElement);
    localStorage.setItem('neo-chat-theme', theme);
  }, [theme]);

  const toggle = () => setTheme(t => (t === 'dark' ? 'light' : 'dark'));

  return (
    <ThemeContext.Provider value={{ theme, toggle }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
