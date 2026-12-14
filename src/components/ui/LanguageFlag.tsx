import type { Language } from '../../types/restaurant';

interface LanguageFlagProps {
  language: Language;
}

export function LanguageFlag({ language }: LanguageFlagProps) {
  return (
    <svg
      viewBox="0 0 24 16"
      className="h-5 w-[1.875rem] shrink-0 rounded-[2px] border border-white/25"
      aria-hidden="true"
    >
      {language === 'fr' && (
        <>
          <rect width="8" height="16" fill="#002395" />
          <rect x="8" width="8" height="16" fill="#fff" />
          <rect x="16" width="8" height="16" fill="#ED2939" />
        </>
      )}
      {language === 'en' && (
        <>
          <rect width="24" height="16" fill="#012169" />
          <path d="M0 0 24 16M24 0 0 16" stroke="#fff" strokeWidth="4" />
          <path d="M0 0 24 16M24 0 0 16" stroke="#C8102E" strokeWidth="1.5" />
          <path d="M12 0v16M0 8h24" stroke="#fff" strokeWidth="6" />
          <path d="M12 0v16M0 8h24" stroke="#C8102E" strokeWidth="2.5" />
        </>
      )}
      {language === 'ar' && (
        <>
          <rect width="24" height="16" fill="#C1272D" />
          <path
            d="M12 1.5 18.5 14.5 3.25 6.25h17.5L5.5 14.5 12 1.5Z"
            fill="none"
            stroke="#006233"
            strokeWidth="1.8"
            strokeLinejoin="miter"
          />
        </>
      )}
      {language === 'es' && (
        <>
          <rect width="24" height="16" fill="#AA151B" />
          <rect y="4" width="24" height="8" fill="#F1BF00" />
        </>
      )}
      {language === 'de' && (
        <>
          <rect width="24" height="5.34" fill="#000" />
          <rect y="5.33" width="24" height="5.34" fill="#DD0000" />
          <rect y="10.66" width="24" height="5.34" fill="#FFCE00" />
        </>
      )}
      {language === 'it' && (
        <>
          <rect width="8" height="16" fill="#009246" />
          <rect x="8" width="8" height="16" fill="#fff" />
          <rect x="16" width="8" height="16" fill="#CE2B37" />
        </>
      )}
    </svg>
  );
}
