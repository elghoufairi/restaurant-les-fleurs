import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { TRANSLATIONS, type TranslationSchema } from '../data/translations';
import { SEO_METADATA } from '../data/seoMetadata';
import {
  getLanguageDirection,
  getLanguageFromPath,
  getLanguagePath,
  SUPPORTED_LANGUAGES,
} from '../data/languages';
import type { Language } from '../types/restaurant';

const LANGUAGE_STORAGE_KEY = 'restaurant-les-fleurs-language';
const SEO_BASE_URL = 'https://restaurantdesfleurs.com';

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  t: TranslationSchema;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export function LanguageProvider({
  children,
  initialLanguage = 'fr',
}: {
  children: React.ReactNode;
  initialLanguage?: Language;
}) {
  const [lang, setLangState] = useState<Language>(initialLanguage);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    const urlLanguage = getLanguageFromPath(window.location.pathname);
    let savedLanguage: string | null = null;
    try {
      savedLanguage = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    } catch {
      // The selected language still works when browser storage is unavailable.
    }
    const storedLanguage = SUPPORTED_LANGUAGES.some(({ code }) => code === savedLanguage)
      ? (savedLanguage as Language)
      : null;

    setLangState(urlLanguage ?? storedLanguage ?? initialLanguage);
    setIsInitialized(true);

    const handlePopState = () => {
      setLangState(getLanguageFromPath(window.location.pathname) ?? 'fr');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [initialLanguage]);

  const setLang = useCallback((nextLanguage: Language) => {
    setLangState((currentLanguage) =>
      currentLanguage === nextLanguage ? currentLanguage : nextLanguage
    );
    if (window.location.pathname !== getLanguagePath(nextLanguage)) {
      window.history.pushState(
        { language: nextLanguage },
        '',
        `${getLanguagePath(nextLanguage)}${window.location.search}${window.location.hash}`
      );
    }
  }, []);

  useEffect(() => {
    if (!isInitialized) return;

    const metadata = SEO_METADATA[lang];
    const direction = getLanguageDirection(lang);
    const canonicalUrl = `${SEO_BASE_URL}${getLanguagePath(lang)}`;

    document.documentElement.lang = lang;
    document.documentElement.dir = direction;
    document.body.dir = direction;
    document.title = metadata.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', metadata.description);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', metadata.title);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', metadata.description);
    document.querySelector('meta[property="og:locale"]')?.setAttribute('content', metadata.locale);
    document.querySelector('meta[property="og:url"]')?.setAttribute('content', canonicalUrl);
    document.querySelector('meta[name="twitter:title"]')?.setAttribute('content', metadata.title);
    document.querySelector('meta[name="twitter:description"]')?.setAttribute('content', metadata.description);

    const canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    canonicalLink?.setAttribute('href', canonicalUrl);

    for (const { code } of SUPPORTED_LANGUAGES) {
      document
        .querySelector<HTMLLinkElement>(`link[rel="alternate"][hreflang="${code}"]`)
        ?.setAttribute('href', `${SEO_BASE_URL}${getLanguagePath(code)}`);
    }

    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
    } catch {
      // Keep the current page usable when browser storage is unavailable.
    }
    const expectedPath = getLanguagePath(lang);
    if (window.location.pathname !== expectedPath) {
      window.history.replaceState(
        window.history.state,
        '',
        `${expectedPath}${window.location.search}${window.location.hash}`
      );
    }
  }, [isInitialized, lang]);

  const value: LanguageContextValue = {
    lang,
    setLang,
    t: TRANSLATIONS[lang],
  };

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
