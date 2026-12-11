import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';

const countryFlag = (code: string) =>
  String.fromCodePoint(...Array.from(code, (letter) => 0x1f1e6 + letter.charCodeAt(0) - 65));

const COUNTRIES = [
  { code: 'MA', fr: 'Maroc', en: 'Morocco' },
  { code: 'FR', fr: 'France', en: 'France' },
  { code: 'ES', fr: 'Espagne', en: 'Spain' },
  { code: 'IT', fr: 'Italie', en: 'Italy' },
  { code: 'PT', fr: 'Portugal', en: 'Portugal' },
  { code: 'DE', fr: 'Allemagne', en: 'Germany' },
  { code: 'GB', fr: 'Royaume-Uni', en: 'United Kingdom' },
  { code: 'NL', fr: 'Pays-Bas', en: 'Netherlands' },
  { code: 'BE', fr: 'Belgique', en: 'Belgium' },
  { code: 'CH', fr: 'Suisse', en: 'Switzerland' },
  { code: 'AT', fr: 'Autriche', en: 'Austria' },
  { code: 'GR', fr: 'Grèce', en: 'Greece' },
  { code: 'SE', fr: 'Suède', en: 'Sweden' },
  { code: 'NO', fr: 'Norvège', en: 'Norway' },
  { code: 'DK', fr: 'Danemark', en: 'Denmark' },
  { code: 'FI', fr: 'Finlande', en: 'Finland' },
  { code: 'IE', fr: 'Irlande', en: 'Ireland' },
  { code: 'PL', fr: 'Pologne', en: 'Poland' },
  { code: 'CZ', fr: 'Tchéquie', en: 'Czechia' },
  { code: 'HR', fr: 'Croatie', en: 'Croatia' },
  { code: 'CN', fr: 'Chine', en: 'China' },
  { code: 'JP', fr: 'Japon', en: 'Japan' },
  { code: 'SN', fr: 'Sénégal', en: 'Senegal' },
  { code: 'CI', fr: 'Côte d’Ivoire', en: 'Côte d’Ivoire' },
  { code: 'EG', fr: 'Égypte', en: 'Egypt' },
  { code: 'NG', fr: 'Nigeria', en: 'Nigeria' },
  { code: 'GH', fr: 'Ghana', en: 'Ghana' },
  { code: 'ZA', fr: 'Afrique du Sud', en: 'South Africa' },
].map((country) => ({ ...country, flag: countryFlag(country.code) }));

const WELCOME_MESSAGES = [
  { language: 'العربية', text: 'مرحبًا بكم في ليه فلور' },
  { language: 'Français', text: 'Bienvenue chez Les Fleurs' },
  { language: 'English', text: 'Welcome to Les Fleurs' },
  { language: 'Español', text: 'Bienvenidos a Les Fleurs' },
  { language: 'Italiano', text: 'Benvenuti a Les Fleurs' },
  { language: 'Português', text: 'Bem-vindos ao Les Fleurs' },
  { language: 'Deutsch', text: 'Willkommen bei Les Fleurs' },
  { language: '中文', text: '欢迎来到 Les Fleurs' },
  { language: '日本語', text: 'Les Fleursへようこそ' },
  { language: 'Nederlands', text: 'Welkom bij Les Fleurs' },
  { language: 'Ελληνικά', text: 'Καλώς ήρθατε στο Les Fleurs' },
  { language: 'Svenska', text: 'Välkommen till Les Fleurs' },
  { language: 'Norsk', text: 'Velkommen til Les Fleurs' },
  { language: 'Dansk', text: 'Velkommen til Les Fleurs' },
  { language: 'Suomi', text: 'Tervetuloa Les Fleursiin' },
  { language: 'Polski', text: 'Witamy w Les Fleurs' },
  { language: 'Čeština', text: 'Vítejte v Les Fleurs' },
  { language: 'Hrvatski', text: 'Dobro došli u Les Fleurs' },
  { language: 'Wolof', text: 'Dalal ak jàmm ci Les Fleurs' },
  { language: 'Yorùbá', text: 'Ẹ káàbọ̀ sí Les Fleurs' },
  { language: 'isiZulu', text: 'Siyakwamukela e-Les Fleurs' },
];

export function CuisineFlagSlider() {
  const { lang } = useLanguage();
  const trackRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [welcomeIndex, setWelcomeIndex] = useState(0);
  const reduceMotion = useReducedMotion();
  const isFrench = lang === 'fr';

  useEffect(() => {
    const interval = window.setInterval(() => {
      setWelcomeIndex((current) => (current + 1) % WELCOME_MESSAGES.length);
    }, 2600);

    return () => window.clearInterval(interval);
  }, []);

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
    trackRef.current?.scrollBy({ left: direction * 220, behavior: 'smooth' });
  };

  return (
    <section
      aria-label={isFrench ? 'Drapeaux des visiteurs internationaux' : 'Flags of international visitors'}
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
          {isFrench ? 'Bienvenue aux voyageurs' : 'Welcome, travelers'}
        </p>

        <button
          type="button"
          onClick={() => scroll(-1)}
          aria-label={isFrench ? 'Pays précédents' : 'Previous countries'}
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-gold-400/20 text-gold-400 transition-colors hover:border-gold-400/60 hover:bg-gold-400/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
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
                  <span className="text-xs text-warmgray">{isFrench ? country.fr : country.en}</span>
                </div>
              ))}
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() => scroll(1)}
          aria-label={isFrench ? 'Pays suivants' : 'Next countries'}
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-gold-400/20 text-gold-400 transition-colors hover:border-gold-400/60 hover:bg-gold-400/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
        >
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <div className="mx-auto max-w-5xl border-t border-gold-400/10 px-4 py-4 text-center sm:px-6">
        <div className="flex min-h-9 items-center justify-center overflow-hidden">
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={welcomeIndex}
              aria-hidden="true"
              dir="auto"
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: reduceMotion ? 0.15 : 0.35 }}
              className="font-serif text-lg font-light tracking-wide text-white sm:text-xl"
            >
              {WELCOME_MESSAGES[welcomeIndex].text}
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
          <span className="sr-only">{isFrench ? 'Bienvenue chez Les Fleurs' : 'Welcome to Les Fleurs'}</span>
        </div>
      </div>
    </section>
  );
}
