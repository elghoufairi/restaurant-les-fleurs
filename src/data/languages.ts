import type { Language } from '../types/restaurant';

export const SUPPORTED_LANGUAGES: ReadonlyArray<{ code: Language; label: string }> = [
  { code: 'fr', label: 'Français' },
  { code: 'en', label: 'English' },
  { code: 'ar', label: 'العربية' },
  { code: 'es', label: 'Español' },
  { code: 'de', label: 'Deutsch' },
  { code: 'it', label: 'Italiano' },
];

const LANGUAGE_CODES = new Set<Language>(SUPPORTED_LANGUAGES.map(({ code }) => code));

export function getLanguageFromPath(pathname: string): Language | null {
  const firstSegment = pathname.split('/').filter(Boolean)[0];
  return firstSegment && LANGUAGE_CODES.has(firstSegment as Language)
    ? (firstSegment as Language)
    : null;
}

export function getLanguagePath(lang: Language): string {
  return lang === 'fr' ? '/' : `/${lang}/`;
}

export function getLanguageDirection(lang: Language): 'ltr' | 'rtl' {
  return lang === 'ar' ? 'rtl' : 'ltr';
}
