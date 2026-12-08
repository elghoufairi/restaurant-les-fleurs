import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, CalendarDays } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { FloralHeroCanvas } from '../three/FloralHeroCanvas';
import { ClocheIcon } from '../ui/LuxuryIcons';

interface HeroSectionProps {
  onOpenReserve: () => void;
}

export function HeroSection({ onOpenReserve }: HeroSectionProps) {
  const { t } = useLanguage();
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 700], [0, 140]);
  const bgScale = useTransform(scrollY, [0, 700], [1.02, 1.12]);

  return (
    <section
      id="accueil"
      className="relative flex min-h-screen items-center overflow-hidden bg-noir-900 pt-24 pb-16"
    >
      {/* Dark Cinematic Background Photography with Black Vignette & Parallax */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 z-0"
        aria-hidden="true"
      >
        <img
          src="/images/real-exterior-night.jpg"
          alt=""
          className="h-full w-full object-cover object-center opacity-50 contrast-110 brightness-90"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-noir-900 via-noir-900/85 to-noir-900/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-noir-900 via-transparent to-noir-900/75" />
        {/* Subtle warm orange & gold radial ambiance */}
        <div
          className="absolute inset-0 opacity-35"
          style={{
            background:
              'radial-gradient(circle at 75% 40%, rgba(212, 175, 55, 0.22), rgba(232, 117, 50, 0.08) 38%, transparent 68%)',
          }}
        />
      </motion.div>

      {/* Interactive 3D Gold & Cream Floral Experience */}
      <FloralHeroCanvas />

      {/* Foreground Editorial Content */}
      <div className="section-container relative z-20">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="inline-flex items-center gap-3 rounded-full border border-gold-400/45 bg-noir-900/75 px-4 py-1.5 backdrop-blur-md"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-flame-400" />
            <span className="text-[11px] font-medium uppercase tracking-[0.3em] text-gold-400">
              {t.hero.eyebrow}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 font-serif text-5xl font-light leading-[1.03] tracking-tight text-white sm:text-6xl lg:text-7xl"
          >
            {t.hero.title}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-4 font-serif text-2xl italic font-normal text-gold-400 sm:text-3xl"
          >
            « {t.hero.tagline} »
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.65 }}
            className="mt-5 max-w-xl text-base leading-relaxed text-warmgray sm:text-lg"
          >
            {t.hero.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#menu"
              className="group inline-flex items-center gap-3 rounded-full border border-gold-400 bg-gold-400 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-noir-900 transition-all duration-300 hover:bg-gold-300 hover:shadow-goldGlow"
            >
              <ClocheIcon
                size={17}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-110"
              />
              <span>{t.hero.ctaMenu}</span>
            </a>

            <button
              type="button"
              onClick={onOpenReserve}
              className="group inline-flex items-center gap-3 rounded-full border border-gold-400/55 bg-noir-900/75 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-white backdrop-blur-md transition-all duration-300 hover:border-gold-400 hover:bg-noir-800 hover:text-gold-300 hover:shadow-goldGlow"
            >
              <CalendarDays
                className="h-4 w-4 text-flame-400 transition-transform duration-300 group-hover:scale-110"
                strokeWidth={1.4}
                aria-hidden="true"
              />
              <span>{t.hero.ctaReserve}</span>
            </button>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.1 }}
            className="mt-8 hidden items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-warmgray/75 md:inline-flex"
          >
            <span className="h-px w-6 bg-gradient-to-r from-gold-400 to-flame-400" />
            {t.hero.interactiveHint}
          </motion.p>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.a
        href="#histoire"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-7 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.28em] text-warmgray transition hover:text-gold-400"
      >
        <span>{t.hero.scrollLabel}</span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="h-4 w-4 text-gold-400" strokeWidth={1.4} />
        </motion.span>
      </motion.a>
    </section>
  );
}
