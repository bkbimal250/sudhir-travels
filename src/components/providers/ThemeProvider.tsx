'use client';

import * as React from 'react';
import type { ThemeId } from '@/types/theme';

const STORAGE_KEY = 'ntt-theme';

export interface ThemeContextValue {
  theme: ThemeId;
  setTheme: (theme: ThemeId) => void;
  toggleTheme: () => void;
  mounted: boolean;
}

export const ThemeContext = React.createContext<ThemeContextValue | null>(null);

function applyThemeToDocument(theme: ThemeId): void {
  const root = document.documentElement;
  root.setAttribute('data-theme', theme);
  if (theme === 'royal-midnight') {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = React.useState<ThemeId>('incredible-india');
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'royal-midnight' || saved === 'incredible-india') {
        setThemeState(saved);
        applyThemeToDocument(saved);
      } else {
        applyThemeToDocument('incredible-india');
      }
    } catch {
      applyThemeToDocument('incredible-india');
    }
    setMounted(true);
  }, []);

  const setTheme = React.useCallback((next: ThemeId) => {
    setThemeState(next);
    applyThemeToDocument(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage errors in restricted browsing contexts
    }
  }, []);

  const toggleTheme = React.useCallback(() => {
    setTheme(theme === 'incredible-india' ? 'royal-midnight' : 'incredible-india');
  }, [theme, setTheme]);

  const value = React.useMemo<ThemeContextValue>(
    () => ({ theme, setTheme, toggleTheme, mounted }),
    [theme, setTheme, toggleTheme, mounted]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
