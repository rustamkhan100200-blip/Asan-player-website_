import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { getStaticPlatformData } from '../config/appConfig';
import { UI_TRANSLATIONS, type UiStrings } from '../i18n/translations';
import type { Locale, PublicBootstrapData, ThemeMode } from '../types/platform';

interface PlatformContextValue {
  locale: Locale;
  dir: 'ltr' | 'rtl';
  setLocale: (loc: Locale) => void;
  theme: ThemeMode;
  toggleTheme: () => void;
  t: UiStrings;
  data: PublicBootstrapData;
}

const PlatformContext = createContext<PlatformContextValue | null>(null);

const LOCALE_STORAGE_KEY = 'asan_player_locale';
const THEME_STORAGE_KEY = 'asan_player_theme';
const STATIC_PLATFORM_DATA = getStaticPlatformData();

function readInitialLocale(): Locale {
  try {
    const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (saved === 'en' || saved === 'fa' || saved === 'ps') return saved;
  } catch {
    // ignore storage errors
  }
  return 'en';
}

function readInitialTheme(): ThemeMode {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // ignore storage errors
  }
  return 'dark';
}

export const PlatformProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [locale, setLocaleState] = useState<Locale>(readInitialLocale);
  const [theme, setThemeState] = useState<ThemeMode>(readInitialTheme);

  const dir: 'ltr' | 'rtl' = locale === 'en' ? 'ltr' : 'rtl';

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = dir;
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
    } catch {
      // ignore
    }
  }, [locale, dir]);

  useEffect(() => {
    const isDark = theme === 'dark';
    document.documentElement.classList.toggle('dark', isDark);
    document.documentElement.dataset.theme = theme;
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', isDark ? '#1C1A19' : '#F6F1EA');
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // ignore
    }
  }, [theme]);

  const setLocale = useCallback((loc: Locale) => {
    setLocaleState(loc);
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  return (
    <PlatformContext.Provider
      value={{
        locale,
        dir,
        setLocale,
        theme,
        toggleTheme,
        t: UI_TRANSLATIONS[locale],
        data: STATIC_PLATFORM_DATA,
      }}
    >
      {children}
    </PlatformContext.Provider>
  );
};

export function usePlatform(): PlatformContextValue {
  const ctx = useContext(PlatformContext);
  if (!ctx) throw new Error('usePlatform must be used within PlatformProvider');
  return ctx;
}
