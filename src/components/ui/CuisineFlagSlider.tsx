import { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';
import { SUPPORTED_LANGUAGES } from '../../data/languages';
import { TRANSLATIONS } from '../../data/translations';

const countryFlag = (code: string) =>
  String.fromCodePoint(...Array.from(code, (letter) => 0x1f1e6 + letter.charCodeAt(0) - 65));

const COUNTRIES = [
  'MA', 'FR', 'ES', 'IT', 'PT', 'DE', 'GB', 'NL', 'BE', 'CH', 'AT', 'GR', 'SE', 'NO',
  'DK', 'FI', 'IE', 'PL', 'CZ', 'HR', 'CN', 'JP', 'SN', 'CI', 'EG', 'NG', 'GH', 'ZA',
].map((code) => ({ code, flag: countryFlag(code) }));

const WELCOME_MESSAGES = SUPPORTED_LANGUAGES.map(({ code }) => ({
  language: code,
  text: TRANSLATIONS[code].slider.welcome,
}));

export function CuisineFlagSlider() {
  const { lang, t } = useLanguage();
  const trackRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();
  const [welcomeIndex, setWelcomeIndex] = useState(() =>
    Math.max(0, WELCOME_MESSAGES.findIndex(({ language }) => language === lang))
  );
  const countryNames = useMemo(() => new Intl.DisplayNames([lang], { type: 'region' }), [lang]);
  const activeWelcome = reduceMotion
    ? WELCOME_MESSAGES.find(({ language }) => language === lang) ?? WELCOME_MESSAGES[0]
    : WELCOME_MESSAGES[welcomeIndex];

  useEffect(() => {
    if (reduceMotion) return;
    const interval = window.setInterval(() => {
      setWelcomeIndex((current) => (current + 1) % WELCOME_MESSAGES.length);
    }, 4000);
    return () => window.clearInterval(interval);
  }, [reduceMotion]);

  useEffect(() => {
    const track = trackRef.current;
    const firstSet = track?.querySelector<HTMLElement>('[data-flag-set="first"]');
    if (!track || !firstSet || paused || reduceMotion) return;

    const loopWidth = firstSet.scrollWidth;
    let previousTime = 0;
    let animationFrame = 0;

    const tick = (time: number) => {
      if (previousTime) {
        track.scrollLeft += (time - previousTime) * 0.022;
        if (track.scrollLeft >= loopWidth) track.scrollLeft -= loopWidth;
      }
      previousTime = time;
      animationFrame = window.requestAnimationFrame(tick);
    };

    animationFrame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(animationFrame);
  }, [paused, reduceMotion]);

  const scroll = (direction: -1 | 1) => {
    const inlineDirection = lang === 'ar' ? -1 : 1;
    trackRef.current?.scrollBy({ left: direction * inlineDirection * 220, behavior: 'smooth' });
  };

  return (
    <section
      aria-label={t.slider.countriesLabel}
      className="border-y border-gold-400/10 bg-noir-800/60"
    >
      <div
        className="mx-auto flex max-w-5xl items-center justify-center gap-3 px-4 py-3 sm:gap-5 sm:px-6"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false);
        }}
        onTouchStart={() => setPaused(true)}
        onTouchEnd={() => setPaused(false)}
      >
        <p className="hidden shrink-0 text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-400 sm:block">
          {t.slider.welcomeTravelers}
        </p>

        <button
          type="button"
          onClick={() => scroll(-1)}
          aria-label={t.slider.previousCountries}
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-gold-400/20 text-gold-400 transition-colors hover:border-gold-400/60 hover:bg-gold-400/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
        >
          {lang === 'ar' ? (
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          ) : (
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          )}
        </button>

        <div
          ref={trackRef}
          className="flex min-w-0 max-w-[32rem] flex-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {[0, 1].map((copy) => (
            <div
              key={copy}
              data-flag-set={copy === 0 ? 'first' : 'second'}
              aria-hidden={copy === 1 ? true : undefined}
              className="flex w-max shrink-0 gap-2 pr-2 sm:gap-3"
            >
              {COUNTRIES.map((country) => (
                <div
                  key={`${copy}-${country.code}`}
                  className="flex min-w-[7.5rem] shrink-0 items-center justify-center gap-2 rounded-full border border-gold-400/15 bg-noir-900/75 px-3 py-2 sm:min-w-[10rem] sm:px-4"
                >
                  <span className="text-xl leading-none" aria-hidden="true">{country.flag}</span>
                  <span className="text-xs text-warmgray">
                    {countryNames.of(country.code) ?? country.code}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() => scroll(1)}
          aria-label={t.slider.nextCountries}
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-gold-400/20 text-gold-400 transition-colors hover:border-gold-400/60 hover:bg-gold-400/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
        >
          {lang === 'ar' ? (
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          ) : (
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </div>

      <div className="mx-auto max-w-5xl border-t border-gold-400/10 px-4 py-4 text-center sm:px-6">
        <div className="flex min-h-9 items-center justify-center overflow-hidden">
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={activeWelcome.language}
              aria-hidden="true"
              lang={activeWelcome.language}
              dir={activeWelcome.language === 'ar' ? 'rtl' : 'ltr'}
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: reduceMotion ? 0.15 : 0.35 }}
              className="font-serif text-lg font-light tracking-wide text-white sm:text-xl"
            >
              {activeWelcome.text}
            </motion.p>
          </AnimatePresence>
          <motion.span
            aria-hidden="true"
            animate={reduceMotion ? undefined : { rotate: [0, 18, -8, 18, 0] }}
            transition={reduceMotion ? undefined : { duration: 1.2, repeat: Infinity, repeatDelay: 1.1, ease: 'easeInOut' }}
            className="ml-2 inline-block origin-bottom-right text-lg sm:text-xl"
          >
            👋
          </motion.span>
          <span className="sr-only">{t.slider.welcome}</span>
        </div>
      </div>
    </section>
  );
}
