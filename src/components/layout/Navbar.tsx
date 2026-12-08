import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CalendarDays, Menu, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { BotanicalLogo } from '../ui/BotanicalLogo';

interface NavbarProps {
  onOpenReserve: () => void;
}

export function Navbar({ onOpenReserve }: NavbarProps) {
  const { lang, setLang, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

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

  const navItems = [
    { href: '#accueil', label: t.nav.home },
    { href: '#histoire', label: t.nav.story },
    { href: '#menu', label: t.nav.menu },
    { href: '#galerie', label: t.nav.gallery },
    { href: '#chefs', label: t.nav.chefs },
    { href: '#avis', label: t.nav.reviews },
    { href: '#contact', label: t.nav.contact },
  ];

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled ? 'px-4 pt-3 sm:px-8' : 'px-4 pt-5 sm:px-10'
        }`}
      >
        <nav
          aria-label="Navigation principale"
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
            aria-label="Restaurant Les Fleurs — Accueil"
          >
            <BotanicalLogo />
          </a>

          {/* Desktop Navigation */}
          <ul className="hidden items-center gap-7 lg:flex">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="group relative py-1 text-xs font-medium uppercase tracking-[0.2em] text-white/90 transition-colors hover:text-gold-400 focus:outline-none focus-visible:text-gold-400"
                >
                  {item.label}
                  <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-gradient-to-r from-gold-400 to-flame-400 transition-transform duration-300 group-hover:scale-x-100" />
                </a>
              </li>
            ))}
          </ul>

          {/* Actions: Language Selector + Reserve CTA + Mobile Hamburger */}
          <div className="flex items-center gap-3">
            {/* FR / EN Toggle */}
            <div
              role="group"
              aria-label="Language selector"
              className="flex items-center rounded-full border border-gold-400/35 bg-noir-800/85 p-0.5"
            >
              {(['fr', 'en'] as const).map((code) => {
                const active = lang === code;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setLang(code)}
                    className={`relative rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider transition-colors ${
                      active ? 'text-noir-900' : 'text-warmgray hover:text-white'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="lang-pill"
                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-gold-400"
                      />
                    )}
                    <span className="relative z-10">{code.toUpperCase()}</span>
                  </button>
                );
              })}
            </div>

            {/* Reserve CTA (Desktop/Tablet) */}
            <button
              type="button"
              onClick={onOpenReserve}
              className="group hidden items-center gap-2 rounded-full border border-gold-400 bg-gold-400 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-noir-900 transition-all duration-300 hover:bg-gold-300 hover:shadow-goldGlow sm:inline-flex"
            >
              <CalendarDays
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:scale-110"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <span>{t.nav.reserve}</span>
            </button>

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold-400/35 bg-noir-800/85 text-white transition-colors hover:border-gold-400 hover:text-gold-400 lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" strokeWidth={1.4} />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={1.4} />
              )}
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
            transition={{ duration: 0.28 }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-noir-950/95 px-6 pb-10 pt-28 backdrop-blur-2xl lg:hidden"
          >
            <nav aria-label="Navigation mobile">
              <ul className="space-y-4">
                {navItems.map((item, index) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * index }}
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
              </ul>
            </nav>

            <div className="space-y-4">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenReserve();
                }}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-gold-400 px-6 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-noir-900 transition hover:bg-gold-300"
              >
                <CalendarDays className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                <span>{t.nav.reserve}</span>
              </button>
              <p className="text-center text-xs tracking-[0.2em] text-warmgray">
                Restaurant Les Fleurs · Casablanca
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
