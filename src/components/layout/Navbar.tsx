import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Phone, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { RESTAURANT_CONFIG } from '../../data/restaurantData';
import { getRestaurantText } from '../../data/visualLocalization';
import { SUPPORTED_LANGUAGES } from '../../data/languages';
import { BotanicalLogo } from '../ui/BotanicalLogo';
import { LanguageFlag } from '../ui/LanguageFlag';
import { BackgroundMusicControl } from '../ui/BackgroundMusicControl';

export function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const restaurantText = getRestaurantText(RESTAURANT_CONFIG, lang);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [languageMenuOpen, setLanguageMenuOpen] = useState(false);
  const mobileTriggerRef = useRef<HTMLButtonElement>(null);
  const languageTriggerRef = useRef<HTMLButtonElement>(null);
  const languageMenuRef = useRef<HTMLDivElement>(null);
  const selectedLanguage = SUPPORTED_LANGUAGES.find(({ code }) => code === lang);
  const phoneHref = RESTAURANT_CONFIG.phoneDisplay
    ? `tel:${RESTAURANT_CONFIG.phoneDisplay.replace(/\s+/g, '')}`
    : '#contact';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  useEffect(() => {
    const desktopQuery = window.matchMedia('(min-width: 1360px)');
    const closeOnDesktop = () => {
      if (desktopQuery.matches) setMobileOpen(false);
    };

    desktopQuery.addEventListener('change', closeOnDesktop);
    return () => desktopQuery.removeEventListener('change', closeOnDesktop);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        mobileTriggerRef.current?.focus();
      }
    };

    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [mobileOpen]);

  useEffect(() => {
    if (!languageMenuOpen) return;

    const closeOnOutsideClick = (event: PointerEvent) => {
      if (!languageMenuRef.current?.contains(event.target as Node)) {
        setLanguageMenuOpen(false);
      }
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLanguageMenuOpen(false);
        languageTriggerRef.current?.focus();
      }
    };

    document.addEventListener('pointerdown', closeOnOutsideClick);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('pointerdown', closeOnOutsideClick);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [languageMenuOpen]);

  const navItems = [
    { href: '#histoire', label: t.nav.story },
    { href: '#menu', label: t.nav.menu },
    { href: '#specialites', label: t.nav.specialities },
    { href: '#couscous', label: t.nav.couscous },
    { href: '#galerie', label: t.nav.gallery },
    { href: '#avis', label: t.nav.reviews },
    { href: '#tourism', label: t.nav.tourism },
    { href: '#localisation', label: t.nav.location },
    { href: '#contact', label: t.nav.contact },
  ];

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <>
      <header
        className={`site-header fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled ? 'px-4 sm:px-8' : 'px-4 sm:px-10'
        }`}
      >
        <nav
          aria-label={t.common.primaryNavigation}
          className={`mx-auto flex max-w-7xl items-center justify-between rounded-full transition-all duration-500 ${
            scrolled
              ? 'border border-gold-400/35 bg-noir-900/90 px-5 py-3 shadow-luxury backdrop-blur-xl'
              : 'border border-gold-400/20 bg-noir-900/45 px-5 py-3.5 backdrop-blur-md'
          }`}
        >
          {/* Logo */}
          <a
            href="#accueil"
            className="rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
            aria-label={t.common.homeLink}
          >
            <BotanicalLogo />
          </a>

          {/* Desktop Navigation */}
          <ul className="hidden items-center gap-2.5 min-[1360px]:flex min-[1360px]:gap-3">
            {navItems.map((item) => (
              <li key={item.href}>
                <motion.a
                  href={item.href}
                  whileHover={{ y: -2 }}
                  transition={{ duration: 0.2, ease: 'easeOut' }}
                  className="group relative whitespace-nowrap py-1 text-[11px] font-medium uppercase tracking-[0.1em] text-white/90 transition-colors hover:text-gold-400 focus:outline-none focus-visible:text-gold-400"
                >
                  {item.label}
                  <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-gradient-to-r from-gold-400 to-flame-400 transition-transform duration-300 group-hover:scale-x-100 group-focus-visible:scale-x-100" />
                </motion.a>
              </li>
            ))}
          </ul>

          {/* Actions: Language Selector + Reserve CTA + Mobile Hamburger */}
          <div className="flex items-center gap-3">
            <BackgroundMusicControl
              playLabel={
                lang === 'fr' ? 'Activer la musique'
                  : lang === 'ar' ? 'تشغيل الموسيقى'
                  : lang === 'es' ? 'Activar música'
                  : lang === 'de' ? 'Musik einschalten'
                  : lang === 'it' ? 'Attiva la musica'
                  : 'Enable background music'
              }
              pauseLabel={
                lang === 'fr' ? 'Mettre la musique en pause'
                  : lang === 'ar' ? 'إيقاف الموسيقى مؤقتا'
                  : lang === 'es' ? 'Pausar música'
                  : lang === 'de' ? 'Musik pausieren'
                  : lang === 'it' ? 'Metti in pausa la musica'
                  : 'Pause background music'
              }
            />
            <div className="relative" ref={languageMenuRef}>
              <button
                ref={languageTriggerRef}
                type="button"
                aria-label={`${t.common.languageSelector}: ${selectedLanguage?.label ?? lang}`}
                aria-expanded={languageMenuOpen}
                aria-controls="language-options"
                onClick={() => setLanguageMenuOpen((open) => !open)}
                className="inline-flex h-11 w-14 items-center justify-center rounded-full border border-gold-400/35 bg-noir-800/90 px-2.5 transition-colors hover:border-gold-400 focus:border-gold-400 focus:outline-none focus:ring-1 focus:ring-gold-400/50"
              >
                <LanguageFlag language={lang} />
              </button>
              {languageMenuOpen && (
                <div
                  id="language-options"
                  role="group"
                  aria-label={t.common.languageSelector}
                  className="language-menu-popover absolute top-full z-[60] mt-2 w-44 overflow-hidden rounded-2xl border border-gold-400/35 bg-noir-900/98 p-1.5 shadow-luxury backdrop-blur-xl"
                >
                  {SUPPORTED_LANGUAGES.map(({ code, label }) => (
                    <button
                      key={code}
                      type="button"
                      aria-label={label}
                      aria-pressed={lang === code}
                      lang={code}
                      onClick={() => {
                        setLang(code);
                        setLanguageMenuOpen(false);
                        languageTriggerRef.current?.focus();
                      }}
                      className={`flex min-h-11 w-full items-center gap-3 rounded-xl px-3 py-2 text-start text-sm transition-colors ${
                        lang === code
                          ? 'bg-gold-400/15 font-semibold text-gold-300'
                          : 'text-white hover:bg-white/10'
                      }`}
                    >
                      <LanguageFlag language={code} />
                      <span>{label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Reserve CTA (Desktop/Tablet) */}
            <a
              href={phoneHref}
              className="group hidden items-center gap-2 rounded-full border border-gold-400 bg-gold-400 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-noir-900 transition-all duration-300 hover:bg-gold-300 hover:shadow-goldGlow md:inline-flex"
            >
              <Phone
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:scale-110"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <span>{t.nav.reserve}</span>
            </a>

            {/* Mobile Hamburger */}
            <button
              ref={mobileTriggerRef}
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
              aria-expanded={mobileOpen}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold-400/35 bg-noir-800/85 text-white transition-colors hover:border-gold-400 hover:text-gold-400 min-[1360px]:hidden"
            >
              <AnimatePresence mode="wait" initial={false}>
                {mobileOpen ? (
                  <motion.span
                    key="close"
                    initial={{ opacity: 0, rotate: -90, scale: 0.7 }}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={{ opacity: 0, rotate: 90, scale: 0.7 }}
                    transition={{ duration: 0.2 }}
                  >
                    <X className="h-5 w-5" strokeWidth={1.4} />
                  </motion.span>
                ) : (
                  <motion.span
                    key="open"
                    initial={{ opacity: 0, rotate: 90, scale: 0.7 }}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={{ opacity: 0, rotate: -90, scale: 0.7 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Menu className="h-5 w-5" strokeWidth={1.4} />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="mobile-nav-drawer fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto overscroll-contain bg-noir-950/95 px-5 backdrop-blur-2xl min-[1360px]:hidden"
          >
            <nav aria-label={t.common.mobileNavigation}>
              <motion.ul
                initial="hidden"
                animate="visible"
                exit="hidden"
                variants={{
                  hidden: {},
                  visible: {
                    transition: { delayChildren: 0.08, staggerChildren: 0.07 },
                  },
                }}
                className="space-y-4"
              >
                {navItems.map((item, index) => (
                  <motion.li
                    key={item.href}
                    variants={{
                      hidden: { opacity: 0, x: -18 },
                      visible: {
                        opacity: 1,
                        x: 0,
                        transition: {
                          duration: 0.35,
                          delay: index * 0.015,
                          ease: [0.22, 1, 0.36, 1],
                        },
                      },
                    }}
                  >
                    <a
                      href={item.href}
                      onClick={handleLinkClick}
                      className="block border-b border-gold-400/20 py-3 font-serif text-3xl text-white transition-colors hover:text-gold-400"
                    >
                      {item.label}
                    </a>
                  </motion.li>
                ))}
              </motion.ul>
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.35 }}
              className="space-y-4"
            >
              <a
                href={phoneHref}
                onClick={handleLinkClick}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-gold-400 px-6 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-noir-900 transition hover:bg-gold-300"
              >
                <Phone className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                <span>{t.nav.reserve}</span>
              </a>
              <p className="text-center text-xs tracking-[0.2em] text-warmgray">
                Restaurant Les Fleurs · {restaurantText.city}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
